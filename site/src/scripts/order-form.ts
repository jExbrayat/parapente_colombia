/** Base commune à la réservation et à la carte cadeau : offre, personnes, récapitulatif, modes, envoi. */
import { CHECKOUT_HOST } from '@/config/api';
import type { Locale } from '@/i18n/locales';
import type { RouteId } from '@/i18n/routes';
import { ApiError } from '@/lib/api';
import type { Customer } from '@/lib/api/contracts';
import { formatAmount } from '@/lib/format';
import {
  clearErrorsOnInput,
  normalizePhone,
  requireElement,
  setFieldError,
  validate,
  type FormMessages,
} from './form-fields';

const MAX_SEATS = 8;
type Mode = 'request' | 'live';
interface OrderResult {
  status: string;
  checkoutUrl?: string;
}

export class OrderForm {
  readonly messages: FormMessages;
  readonly locale: Locale;
  seats = 1;
  mode: Mode = 'request';
  /** Appelé quand l'offre ou le nombre de personnes change. */
  onChange: (change: 'offer' | 'seats') => void = () => {};

  private readonly submitButton: HTMLButtonElement;
  private idempotency = { payload: '', key: '' };

  constructor(readonly form: HTMLFormElement) {
    this.messages = JSON.parse(form.dataset.messages ?? '{}') as FormMessages;
    this.locale = form.dataset.locale as Locale;
    this.submitButton = requireElement(form, 'button[type="submit"]');

    this.preselectOffer();
    clearErrorsOnInput(form);
    form.addEventListener('change', ({ target }) => {
      if (target instanceof HTMLInputElement && target.name === 'offer') this.update('offer');
    });
    for (const button of form.querySelectorAll<HTMLButtonElement>('[data-seats]')) {
      button.addEventListener('click', () => {
        this.seats = Math.min(MAX_SEATS, Math.max(1, this.seats + Number(button.dataset.seats)));
        this.update('seats');
      });
    }
    this.renderSummary();
  }

  private get selected(): HTMLInputElement {
    return requireElement(this.form, 'input[name="offer"]:checked');
  }
  get offer(): RouteId {
    return this.selected.value as RouteId;
  }
  get offerLabel(): string {
    return this.selected.dataset.label ?? '';
  }

  value(name: string): string {
    const field = this.form.elements.namedItem(name);
    return field && 'value' in field ? String(field.value).trim() : '';
  }
  get customer(): Customer {
    return { name: this.value('name'), email: this.value('email'), phone: normalizePhone(this.value('phone')) };
  }

  setSummary(name: string, text: string): void {
    requireElement(this.form, `[data-summary="${name}"]`).textContent = text || '–';
  }

  /** `request` : demande WhatsApp. `live` : appel au backend. */
  setMode(mode: Mode): void {
    this.mode = mode;
    for (const element of this.form.querySelectorAll<HTMLElement>('[data-mode]')) {
      const active = element.dataset.mode === mode;
      element.hidden = !active;
      if (element instanceof HTMLFieldSetElement) element.disabled = !active;
    }
    this.submitButton.disabled = false;
  }

  showAlert(text: string): void {
    requireElement(this.form, '[data-alert-text]').textContent = text;
    requireElement<HTMLElement>(this.form, '[data-alert]').hidden = !text;
  }

  onSubmit(handler: () => void | Promise<void>): void {
    this.form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (this.submitButton.getAttribute('aria-busy') === 'true') return;
      this.showAlert('');
      if (!validate(this.form, this.messages)) return;
      this.submitButton.setAttribute('aria-busy', 'true');
      try {
        await handler();
      } catch (error) {
        this.showError(error);
      } finally {
        this.submitButton.removeAttribute('aria-busy');
      }
    });
  }

  /** Même contenu, même clé : un nouvel essai ne crée pas de doublon côté backend. */
  idempotencyKey(body: unknown): string {
    const payload = JSON.stringify(body);
    if (payload !== this.idempotency.payload) this.idempotency = { payload, key: crypto.randomUUID() };
    return this.idempotency.key;
  }

  /** N'annonce une confirmation que si le serveur l'a renvoyée. */
  complete({ status, checkoutUrl }: OrderResult): void {
    if (checkoutUrl && isCheckoutUrl(checkoutUrl)) {
      location.assign(checkoutUrl);
      return;
    }
    const { confirmed, issued, pendingPayment, pending } = this.messages;
    const texts: Record<string, string> = { confirmed, issued, pending_payment: pendingPayment };
    const result = requireElement<HTMLElement>(document, '[data-result]');
    result.textContent = texts[status] ?? pending;
    result.hidden = false;
    this.form.hidden = true;
    result.focus();
  }

  private showError(error: unknown): void {
    const { slotTaken, rateLimited, invalid, unknown } = this.messages;
    if (!(error instanceof ApiError)) {
      console.error(error);
      this.showAlert(unknown);
      return;
    }
    for (const [name, message] of Object.entries(error.fields)) setFieldError(this.form, name, String(message));
    // Réseau coupé ou erreur serveur : la demande a pu passer, on n'annonce pas d'échec.
    const texts = { slot_unavailable: slotTaken, rate_limited: rateLimited, validation: invalid } as Partial<
      Record<ApiError['code'], string>
    >;
    this.showAlert(texts[error.code] ?? unknown);
  }

  /** Lien de pub : /reservar/?offer=flight-panoramic */
  private preselectOffer(): void {
    const wanted = new URLSearchParams(location.search).get('offer');
    for (const input of this.form.querySelectorAll<HTMLInputElement>('input[name="offer"]')) {
      if (input.value === wanted) input.checked = true;
    }
  }

  private update(change: 'offer' | 'seats'): void {
    this.renderSummary();
    this.onChange(change);
  }

  private renderSummary(): void {
    this.setSummary('offer', this.offerLabel);
    this.setSummary('seats', String(this.seats));
    this.setSummary('total', formatAmount(Number(this.selected.dataset.cents) * this.seats, this.locale));
    requireElement(this.form, '[data-seats-value]').textContent = String(this.seats);
    requireElement<HTMLButtonElement>(this.form, '[data-seats="-1"]').disabled = this.seats === 1;
    requireElement<HTMLButtonElement>(this.form, '[data-seats="1"]').disabled = this.seats === MAX_SEATS;
  }
}

function isCheckoutUrl(value: string): boolean {
  try {
    const { protocol, host } = new URL(value);
    return protocol === 'https:' && host === CHECKOUT_HOST;
  } catch {
    return false;
  }
}
