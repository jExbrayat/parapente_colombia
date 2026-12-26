/** Calendrier et créneaux, à partir des disponibilités du backend. */
import { localeMeta } from '@/i18n/locales';
import type { Slot } from '@/lib/api/contracts';
import { bogotaDay, formatDay, formatTime } from '@/lib/format';
import { requireElement } from './form-fields';
import type { OrderForm } from './order-form';

const MONTHS_AHEAD = 6;
const FEW_SPOTS = 2;

/** `2027-01` + 1 → `2027-02` */
function addMonths(month: string, step: number): string {
  const [year = 0, index = 1] = month.split('-').map(Number);
  return new Date(Date.UTC(year, index - 1 + step, 1)).toISOString().slice(0, 7);
}

export class SlotPicker {
  selected: Slot | undefined;

  private readonly today = bogotaDay(new Date());
  private readonly firstMonth = this.today.slice(0, 7);
  private readonly lastMonth = addMonths(this.firstMonth, MONTHS_AHEAD);
  private month = this.firstMonth;
  private day = '';
  private slotsByDay = new Map<string, Slot[]>();
  /** Ignore la réponse d'un mois ou d'une offre que l'utilisateur a quittés. */
  private request = 0;

  private readonly days: HTMLElement;
  private readonly times: HTMLElement;
  private readonly slots: HTMLElement;
  private readonly status: HTMLElement;

  constructor(
    private readonly order: OrderForm,
    private readonly loadSlots: (month: string) => Promise<Slot[]>,
    private readonly onUnavailable: () => void,
  ) {
    const { form } = order;
    this.days = requireElement(form, '[data-days]');
    this.times = requireElement(form, '[data-times]');
    this.slots = requireElement(form, '[data-slots]');
    this.status = requireElement(form, '[data-calendar-status]');
    for (const button of form.querySelectorAll<HTMLButtonElement>('[data-month-step]')) {
      button.addEventListener('click', () => {
        this.month = addMonths(this.month, Number(button.dataset.monthStep));
        void this.load();
      });
    }
  }

  async load(): Promise<void> {
    const request = ++this.request;
    this.slotsByDay = new Map();
    this.day = '';
    this.select(undefined);
    this.render();
    this.days.setAttribute('aria-busy', 'true');
    this.status.textContent = this.order.messages.loading;
    try {
      const slots = await this.loadSlots(this.month);
      if (request !== this.request) return;
      for (const slot of slots) {
        const day = bogotaDay(slot.startsAt);
        this.slotsByDay.set(day, [...(this.slotsByDay.get(day) ?? []), slot]);
      }
    } catch (error) {
      if (request !== this.request) return;
      console.error(error);
      this.onUnavailable();
      return;
    }
    this.days.removeAttribute('aria-busy');
    this.render();
  }

  /** À rappeler quand le nombre de personnes change. */
  render(): void {
    const { form, locale, messages } = this.order;
    if (this.selected && !this.fits(this.selected)) this.select(undefined);

    const intl = localeMeta[locale].intl;
    const firstDay = new Date(`${this.month}-01T12:00:00Z`);
    requireElement(form, '[data-month]').textContent = new Intl.DateTimeFormat(intl, {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(firstDay);
    requireElement<HTMLButtonElement>(form, '[data-month-step="-1"]').disabled = this.month <= this.firstMonth;
    requireElement<HTMLButtonElement>(form, '[data-month-step="1"]').disabled = this.month >= this.lastMonth;

    const [year = 0, index = 1] = this.month.split('-').map(Number);
    const dayCount = new Date(Date.UTC(year, index, 0)).getUTCDate();
    const dayButtons = Array.from({ length: dayCount }, (_, i) => this.dayButton(i + 1));
    dayButtons[0]?.style.setProperty('--start', String(firstDay.getUTCDay() || 7));
    this.days.replaceChildren(...this.weekdays(intl), ...dayButtons);

    const isEmpty = dayButtons.every((button) => button.disabled);
    this.status.textContent = isEmpty ? messages.noSlots : '';
    this.renderTimes();
  }

  private fits = (slot: Slot): boolean => slot.remaining >= this.order.seats;

  private weekdays(intl: string): HTMLElement[] {
    const format = new Intl.DateTimeFormat(intl, { weekday: 'short', timeZone: 'UTC' });
    // Le 1er janvier 2024 est un lundi.
    return Array.from({ length: 7 }, (_, i) => {
      const label = document.createElement('span');
      label.className = 'calendar__weekday';
      label.textContent = format.format(new Date(Date.UTC(2024, 0, 1 + i)));
      return label;
    });
  }

  private dayButton(number: number): HTMLButtonElement {
    const { locale, messages } = this.order;
    const day = `${this.month}-${String(number).padStart(2, '0')}`;
    const available = (this.slotsByDay.get(day) ?? []).filter(this.fits);
    const isFew = available.length > 0 && available.reduce((sum, slot) => sum + slot.remaining, 0) <= FEW_SPOTS;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar__day';
    button.textContent = String(number);
    button.disabled = available.length === 0;
    button.setAttribute('aria-pressed', String(day === this.day));
    button.setAttribute('aria-label', formatDay(day, locale) + (isFew ? `, ${messages.few}` : ''));
    if (day === this.today) button.setAttribute('aria-current', 'date');
    if (isFew) button.dataset.few = '';
    button.addEventListener('click', () => {
      this.day = day;
      this.select(undefined);
      for (const other of this.days.querySelectorAll('.calendar__day')) {
        other.setAttribute('aria-pressed', String(other === button));
      }
      this.renderTimes();
    });
    return button;
  }

  private renderTimes(): void {
    const slots = [...(this.slotsByDay.get(this.day) ?? [])].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    this.times.hidden = slots.length === 0;
    this.slots.replaceChildren(...slots.map((slot) => this.slotOption(slot)));
  }

  private slotOption(slot: Slot): HTMLElement {
    const { locale, messages } = this.order;
    const label = document.createElement('label');
    const input = document.createElement('input');
    const time = document.createElement('span');
    const left = document.createElement('span');
    label.className = 'slot';
    time.className = 'slot__time';
    left.className = 'slot__left';
    input.type = 'radio';
    input.name = 'slot';
    input.value = slot.id;
    input.disabled = !this.fits(slot);
    input.checked = slot.id === this.selected?.id;
    input.addEventListener('change', () => this.select(slot));
    time.textContent = formatTime(slot.startsAt, locale);
    left.textContent =
      slot.remaining < 1 ? messages.full : `${slot.remaining} ${slot.remaining === 1 ? messages.spot : messages.spots}`;
    label.append(input, time, left);
    return label;
  }

  private select(slot: Slot | undefined): void {
    const { locale } = this.order;
    this.selected = slot;
    this.order.setSummary(
      'date',
      slot ? `${formatDay(bogotaDay(slot.startsAt), locale)}, ${formatTime(slot.startsAt, locale)}` : '',
    );
  }
}
