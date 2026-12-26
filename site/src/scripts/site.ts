import { captureAttribution } from '@/lib/attribution';

captureAttribution();

const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const setOpen = (open: boolean) => toggle?.setAttribute('aria-expanded', String(open));

toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || toggle?.getAttribute('aria-expanded') !== 'true') return;
  setOpen(false);
  toggle.focus();
});
