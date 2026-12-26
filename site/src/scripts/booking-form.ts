import { CONSENT_VERSION } from '@/config/api';
import { ApiError, loadApi, type Api } from '@/lib/api';
import type { CreateBookingRequest } from '@/lib/api/contracts';
import { getAttribution } from '@/lib/attribution';
import { bogotaDay, formatDay } from '@/lib/format';
import { requireElement, sendToWhatsApp } from './form-fields';
import { OrderForm } from './order-form';
import { SlotPicker } from './slot-picker';

const order = new OrderForm(requireElement(document, '[data-form="booking"]'));
const { messages } = order;
const dateInput = requireElement<HTMLInputElement>(order.form, 'input[name="date"]');

const showRequestedDate = () =>
  order.setSummary('date', dateInput.value ? formatDay(dateInput.value, order.locale) : '');

function useRequestMode(): void {
  order.setMode('request');
  showRequestedDate();
}

function sendRequest(): void {
  sendToWhatsApp(messages.waBooking, [
    [messages.waOffer, order.offerLabel],
    [messages.waDate, formatDay(dateInput.value, order.locale)],
    [messages.waSeats, String(order.seats)],
    [messages.waName, order.value('name')],
  ]);
}

function useLiveMode(api: Api): SlotPicker {
  const picker = new SlotPicker(
    order,
    async (month) => (await api.getAvailability({ offer: order.offer, month })).slots,
    () => {
      useRequestMode();
      order.showAlert(messages.fallback);
    },
  );
  order.onChange = (change) => {
    if (order.mode !== 'live') return;
    if (change === 'offer') void picker.load();
    else picker.render();
  };
  order.setMode('live');
  void picker.load();
  return picker;
}

async function book(api: Api, picker: SlotPicker): Promise<void> {
  if (!picker.selected) {
    order.showAlert(messages.pickSlot);
    return;
  }
  const body: CreateBookingRequest = {
    offer: order.offer,
    slotId: picker.selected.id,
    seats: order.seats,
    customer: order.customer,
    locale: order.locale,
    meetsRequirements: true,
    consent: { accepted: true, version: CONSENT_VERSION },
    attribution: getAttribution(),
  };
  try {
    order.complete(await api.createBooking(body, order.idempotencyKey(body)));
  } catch (error) {
    if (error instanceof ApiError && error.code === 'slot_unavailable') void picker.load();
    throw error;
  }
}

dateInput.min = bogotaDay(new Date());
dateInput.addEventListener('change', showRequestedDate);

const api = await loadApi();
const picker = api && useLiveMode(api);
if (!api) useRequestMode();

order.onSubmit(() => (order.mode === 'live' && api && picker ? book(api, picker) : sendRequest()));
