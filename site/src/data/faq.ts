/** Fuente: scrapping/04. Las reglas contradictorias (anticipo, multas, vigencia) remiten a WhatsApp hasta validarlas. */
import type { Localized } from '@/i18n/locales';

export interface FaqItem {
  question: Localized<string>;
  answer: Localized<string>;
  /** También en la página de inicio. */
  featured?: boolean;
}
export interface FaqSection {
  /** Ancla de la sección. */
  id: Localized<string>;
  title: Localized<string>;
  items: readonly FaqItem[];
}

export const faqSections: readonly FaqSection[] = [
  {
    id: { es: 'vuelo', en: 'flight' },
    title: { es: 'El vuelo', en: 'The flight' },
    items: [
      {
        featured: true,
        question: { es: '¿Qué debo tener en cuenta para volar?', en: 'What should I keep in mind before flying?' },
        answer: {
          es: 'Trae tu documento, ropa cómoda y protección para el sol y el viento. Debes pesar entre 25 y 120 kg y no estar en estado de embriaguez, embarazo ni incapacidad médica.',
          en: 'Bring your ID, comfortable clothes and protection from sun and wind. You must weigh between 25 and 120 kg and not be intoxicated, pregnant or on medical leave.',
        },
      },
      {
        featured: true,
        question: { es: '¿Los niños y los adultos mayores pueden volar?', en: 'Can children and seniors fly?' },
        answer: {
          es: 'Sí. Los niños deben pesar al menos 25 kg y estar acompañados de su padre o madre. Los adultos mayores deben estar en buenas condiciones de salud, sin incapacidad médica ni problemas cardíacos.',
          en: 'Yes. Children must weigh at least 25 kg and be accompanied by a parent. Seniors must be in good health, not on medical leave and without heart conditions.',
        },
      },
      {
        question: { es: '¿Cuánto tiempo debo reservar?', en: 'How much time should I set aside?' },
        answer: {
          es: 'Dependemos por completo del clima: ven con 1 a 3 horas disponibles para toda la actividad.',
          en: 'We depend entirely on the weather: allow 1 to 3 hours for the whole activity.',
        },
      },
      {
        question: { es: '¿Dónde es el vuelo?', en: 'Where does the flight take place?' },
        answer: {
          es: 'En el Parque Internacional de Parapente, Local 1, Ruitoque, Floridablanca, a 10 minutos de Bucaramanga. En la página de contacto te explicamos cómo llegar.',
          en: 'At the Parque Internacional de Parapente, Local 1, Ruitoque, Floridablanca, 10 minutes from Bucaramanga. Our contact page explains how to get here.',
        },
      },
      {
        question: { es: '¿A qué hora es mi vuelo?', en: 'What time is my flight?' },
        answer: {
          es: 'Llega a la hora acordada. La hora exacta del vuelo depende del clima, y el piloto decide el orden de los pasajeros según el viento y la seguridad.',
          en: 'Please arrive at the agreed time. The exact flight time depends on the weather, and the pilot decides the passenger order based on wind and safety.',
        },
      },
      {
        question: { es: '¿Puedo tomar fotos o grabar mientras vuelo?', en: 'Can I take photos or videos while flying?' },
        answer: {
          es: 'Sí, con el dispositivo que quieras y bajo tu responsabilidad en caso de pérdida. Pregúntanos también por las fotos y el video que toma el piloto.',
          en: 'Yes, with any device you like and at your own risk of loss. Ask us too about photos and video taken by your pilot.',
        },
      },
      {
        question: { es: '¿Puedo llevar mi mascota?', en: 'Can I bring my pet?' },
        answer: {
          es: '¡Claro! Somos pet friendly. Por seguridad, las mascotas se quedan fuera de la zona de despegue.',
          en: 'Of course! We are pet friendly. For safety, pets stay outside the takeoff area.',
        },
      },
    ],
  },
  {
    id: { es: 'clima', en: 'weather' },
    title: { es: 'El clima', en: 'The weather' },
    items: [
      {
        featured: true,
        question: { es: '¿Qué pasa si no se puede volar por el clima?', en: 'What if we cannot fly because of the weather?' },
        answer: {
          es: 'Esperamos de 2 a 3 horas a que mejore. Si no se puede volar, reprogramas sin costo adicional, avisando con 2 días de anticipación la nueva fecha.',
          en: 'We wait 2 to 3 hours for it to improve. If we still cannot fly, you reschedule at no extra cost, giving us 2 days’ notice of the new date.',
        },
      },
    ],
  },
  {
    id: { es: 'condiciones', en: 'terms' },
    title: { es: 'Reservas, pagos y cambios', en: 'Bookings, payments and changes' },
    items: [
      {
        featured: true,
        question: { es: '¿Cómo reservo?', en: 'How do I book?' },
        answer: {
          es: 'Completa la solicitud en la página de reservas o escríbenos por WhatsApp con la fecha y los nombres de quienes van a volar. Tu vuelo queda reservado cuando te lo confirmamos.',
          en: 'Fill in the request on our booking page or message us on WhatsApp with the date and the names of everyone flying. Your flight is booked once we confirm it.',
        },
      },
      {
        question: { es: '¿Qué medios de pago reciben?', en: 'Which payment methods do you accept?' },
        answer: {
          es: 'Efectivo y transferencia por Nequi, Bancolombia o Daviplata, sin recargo. El pago con tarjeta en datáfono tiene un recargo del 5 %.',
          en: 'Cash and transfers via Nequi, Bancolombia or Daviplata, with no surcharge. Card payments on our terminal carry a 5% surcharge.',
        },
      },
      {
        question: { es: '¿Puedo cambiar la fecha?', en: 'Can I change the date?' },
        answer: {
          es: 'Sí, según disponibilidad. Avísanos por WhatsApp lo antes posible y te contamos las condiciones. Si el cambio es por el clima, no tiene costo.',
          en: 'Yes, subject to availability. Tell us on WhatsApp as early as possible and we will explain the conditions. Changes due to weather are free.',
        },
      },
      {
        question: { es: '¿Puedo pasarle mi reserva a otra persona?', en: 'Can I transfer my booking to someone else?' },
        answer: {
          es: 'Sí. El cambio de nombre cuesta el 20 % del valor del vuelo. Escríbenos para hacerlo.',
          en: 'Yes. Changing the name costs 20% of the flight price. Message us to arrange it.',
        },
      },
      {
        question: { es: '¿Puedo cancelar y pedir un reembolso?', en: 'Can I cancel and get a refund?' },
        answer: {
          es: 'Sí, si nos avisas antes de la fecha de tu vuelo. Del reembolso se descuenta el 30 % del valor del vuelo.',
          en: 'Yes, if you let us know before your flight date. We keep 30% of the flight price from the refund.',
        },
      },
    ],
  },
];

export const featuredFaq = faqSections.flatMap((section) => section.items).filter((item) => item.featured);
