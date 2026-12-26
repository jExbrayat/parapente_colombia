/** Données fictives, en développement seulement (PUBLIC_API_MODE=mock). Horaires inventés. */
import { bogotaDay } from '../format';
import type { Api } from './index';
import type { Slot } from './contracts';

const wait = () => new Promise((resolve) => setTimeout(resolve, 400));
const TIMES = ['09:00', '10:30', '13:00', '15:00'];

export const mockApi: Api = {
  async getAvailability({ offer, month }) {
    await wait();
    const [year = 0, monthNumber = 1] = month.split('-').map(Number);
    const days = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
    const slots: Slot[] = [];
    for (let day = 1; day <= days; day++) {
      const date = `${month}-${String(day).padStart(2, '0')}`;
      if (date <= bogotaDay(new Date()) || day % 6 === 0) continue;
      TIMES.forEach((time, index) => {
        slots.push({
          id: `${date}-${time}`,
          startsAt: new Date(`${date}T${time}:00-05:00`).toISOString(),
          remaining: (day + index) % 3,
        });
      });
    }
    return { offer, month, slots };
  },
  async createBooking() {
    await wait();
    return { publicToken: 'MOCK', status: 'pending_confirmation', totalCents: 0 };
  },
  async createGiftCard() {
    await wait();
    return { publicToken: 'MOCK', status: 'pending_payment', totalCents: 0 };
  },
};
