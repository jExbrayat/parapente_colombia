import { CONSENT_VERSION } from '@/config/api';
import { loadApi, type Api } from '@/lib/api';
import type { CreateGiftCardRequest } from '@/lib/api/contracts';
import { getAttribution } from '@/lib/attribution';
import { requireElement, sendToWhatsApp } from './form-fields';
import { OrderForm } from './order-form';

const order = new OrderForm(requireElement(document, '[data-form="gift"]'));
const { messages } = order;

function sendRequest(): void {
  sendToWhatsApp(messages.waGift, [
    [messages.waOffer, order.offerLabel],
    [messages.waSeats, String(order.seats)],
    [messages.waRecipient, order.value('recipient')],
    [messages.waMessage, order.value('message')],
    [messages.waName, order.value('name')],
  ]);
}

async function buy(api: Api): Promise<void> {
  const body: CreateGiftCardRequest = {
    offer: order.offer,
    seats: order.seats,
    recipientName: order.value('recipient'),
    message: order.value('message') || undefined,
    buyer: order.customer,
    locale: order.locale,
    consent: { accepted: true, version: CONSENT_VERSION },
    attribution: getAttribution(),
  };
  order.complete(await api.createGiftCard(body, order.idempotencyKey(body)));
}

const api = await loadApi();
order.setMode(api ? 'live' : 'request');
order.onSubmit(() => (api ? buy(api) : sendRequest()));
