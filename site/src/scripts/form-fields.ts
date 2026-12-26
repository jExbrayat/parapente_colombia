/** Validation accessible des champs et envoi par WhatsApp. */
import type { UiDictionary } from '@/i18n/ui/es';
import { attributionNote } from '@/lib/attribution';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export type FormMessages = UiDictionary['formMessages'];
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function requireElement<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Élément introuvable : ${selector}`);
  return element;
}

/** Garde uniquement `+` et les chiffres : « +57 300 123 4567 » → « +573001234567 ». */
export const normalizePhone = (value: string): string => value.replace(/[^\d+]/g, '');

export function setFieldError(form: HTMLFormElement, name: string, message: string): boolean {
  const field = form.elements.namedItem(name);
  const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  if (!(field instanceof HTMLElement) || !slot) return false;
  slot.textContent = message;
  slot.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return true;
}

function messageFor(field: Field, messages: FormMessages): string {
  if (field instanceof HTMLInputElement && field.type === 'checkbox') {
    return field.required && !field.checked ? messages.checkbox : '';
  }
  if (field.required && !field.value.trim()) return messages.required;
  if (!(field instanceof HTMLInputElement) || !field.value) return '';
  if (field.type === 'email' && !field.validity.valid) return messages.email;
  if (field.type === 'tel' && !/^\+[1-9]\d{7,14}$/.test(normalizePhone(field.value))) return messages.phone;
  if (field.type === 'date' && !field.validity.valid) return messages.dateMin;
  return '';
}

/** Affiche les erreurs et place le focus sur la première. */
export function validate(form: HTMLFormElement, messages: FormMessages): boolean {
  let firstInvalid: Field | undefined;
  for (const field of form.querySelectorAll<Field>('input[name], select[name], textarea[name]')) {
    if (field.matches(':disabled')) continue;
    const message = messageFor(field, messages);
    setFieldError(form, field.name, message);
    if (message) firstInvalid ??= field;
  }
  firstInvalid?.focus();
  return !firstInvalid;
}

/** Efface l'erreur d'un champ dès qu'il est corrigé. */
export function clearErrorsOnInput(form: HTMLFormElement): void {
  form.addEventListener('input', ({ target }) => {
    if (target instanceof HTMLElement && 'name' in target) setFieldError(form, String(target.name), '');
  });
}

/** Ouvre WhatsApp avec le message prêt. C'est le client qui l'envoie : ne jamais annoncer de réservation. */
export function sendToWhatsApp(intro: string, lines: readonly (readonly [string, string])[]): void {
  const details = lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  location.href = buildWhatsAppUrl([intro, ...details, attributionNote()].filter(Boolean).join('\n'));
}
