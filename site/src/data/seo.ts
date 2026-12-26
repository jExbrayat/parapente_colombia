/** Título y descripción de cada página. Sin precios: viven en offers.ts. */
import type { Localized } from '@/i18n/locales';
import type { RouteId } from '@/i18n/routes';

interface SeoEntry {
  title: string;
  description: string;
}

export const seo: Record<RouteId, Localized<SeoEntry>> = {
  home: {
    es: { title: 'Parapente Colombia · Vuelos en Ruitoque, Bucaramanga', description: 'Vuelos en parapente biplaza, escuela y tarjetas de regalo en Ruitoque, a 10 minutos de Bucaramanga. Pilotos certificados y seguro de vuelo incluido.' },
    en: { title: 'Parapente Colombia · Paragliding in Ruitoque, Bucaramanga', description: 'Tandem paragliding flights, flying school and gift cards in Ruitoque, 10 minutes from Bucaramanga. Certified pilots and flight insurance included.' },
  },
  tandem: {
    es: { title: 'Parapente en Bucaramanga: vuelos en tándem en Ruitoque', description: 'Vuela en parapente biplaza sobre la Mesa de Ruitoque, en Floridablanca. Vuelos, precios, duración y condiciones. Sin experiencia previa.' },
    en: { title: 'Paragliding in Bucaramanga: tandem flights in Ruitoque', description: 'Fly tandem over the Ruitoque plateau in Floridablanca, Santander. Flights, prices, duration and requirements. No experience needed.' },
  },
  'flight-classic': {
    es: { title: 'Vuelo Clásico en parapente · Ruitoque, Bucaramanga', description: 'Un primer vuelo tranquilo en parapente biplaza sobre Ruitoque, con piloto certificado y seguro de vuelo.' },
    en: { title: 'Classic paragliding flight · Ruitoque, Bucaramanga', description: 'A calm first tandem paragliding flight over Ruitoque, with a certified pilot and flight insurance.' },
  },
  'flight-panoramic': {
    es: { title: 'Vuelo Panorámico en parapente · Ruitoque, Bucaramanga', description: 'Más tiempo en el aire para ver la Mesa de Ruitoque y el valle de Floridablanca en parapente biplaza.' },
    en: { title: 'Panoramic paragliding flight · Ruitoque, Bucaramanga', description: 'More time in the air to take in the Ruitoque plateau and the Floridablanca valley on a tandem paraglider.' },
  },
  'flight-extreme': {
    es: { title: 'Vuelo Extremo en parapente · Ruitoque, Bucaramanga', description: 'El vuelo en parapente biplaza más largo, con maniobras a tu elección y siempre dentro del rango de seguridad.' },
    en: { title: 'Extreme paragliding flight · Ruitoque, Bucaramanga', description: 'Our longest tandem paragliding flight, with maneuvers if you want them and always within safe limits.' },
  },
  sites: {
    es: { title: 'Sitios de vuelo en parapente en Santander', description: 'Vuela en parapente en el Cañón del Chicamocha, San Gil y Curití, o en paramotor sobre Bucaramanga.' },
    en: { title: 'Paragliding sites in Santander, Colombia', description: 'Paraglide over the Chicamocha Canyon, San Gil and Curití, or fly a paramotor over Bucaramanga.' },
  },
  'site-chicamocha': {
    es: { title: 'Parapente en el Cañón del Chicamocha', description: 'Vuelo en parapente biplaza sobre el Cañón del Chicamocha, en Aratoca, Santander. Precio, duración y cómo reservar.' },
    en: { title: 'Paragliding over the Chicamocha Canyon', description: 'Tandem paragliding over the Chicamocha Canyon in Aratoca, Santander. Price, duration and how to book.' },
  },
  'site-san-gil': {
    es: { title: 'Parapente en San Gil y Curití', description: 'Vuelo en parapente biplaza en Las Vueltas, Curití, a 20 minutos de San Gil, sobre los cultivos de tabaco.' },
    en: { title: 'Paragliding in San Gil and Curití', description: 'Tandem paragliding at Las Vueltas, Curití, 20 minutes from San Gil, over the tobacco fields.' },
  },
  'site-paramotor': {
    es: { title: 'Paramotor en Bucaramanga, Santander', description: 'Vuelos en paramotor sobre el valle de Ruitoque y El Santísimo, los fines de semana y festivos. Fotos incluidas.' },
    en: { title: 'Paramotor flights in Bucaramanga, Santander', description: 'Paramotor flights over the Ruitoque valley and El Santísimo on weekends and holidays. Photos included.' },
  },
  school: {
    es: { title: 'Escuela y cursos de parapente en Bucaramanga', description: 'Aprende a volar en parapente en Ruitoque: un día como piloto, licencia de piloto novato y cursos avanzados. Clases también en inglés.' },
    en: { title: 'Paragliding school in Bucaramanga, Colombia', description: 'Learn to paraglide in Ruitoque: pilot for a day, novice license and advanced courses. Lessons also in English.' },
  },
  'course-day': {
    es: { title: 'Un día como piloto de parapente · Ruitoque', description: 'Prácticas en tierra y vuelo biplaza de inducción en Ruitoque. Media jornada para descubrir el parapente.' },
    en: { title: 'Paragliding pilot for a day · Ruitoque', description: 'Ground practice and an introductory tandem flight in Ruitoque. Half a day to discover paragliding.' },
  },
  'course-novice': {
    es: { title: 'Curso de parapente: licencia de piloto novato', description: 'Curso de parapente de 12 días en Ruitoque: teoría, simulador, prácticas y vuelos pedagógicos con dos instructores.' },
    en: { title: 'Paragliding course: novice pilot license', description: 'A 12-day paragliding course in Ruitoque: theory, simulator, practice and training flights with two instructors.' },
  },
  'course-advanced': {
    es: { title: 'Cursos avanzados de parapente: térmico, cross country, SIV', description: 'Cursos para pilotos con licencia: vuelo térmico, dinámico, cross country, SIV y plegado de paracaídas.' },
    en: { title: 'Advanced paragliding courses: thermals, XC, SIV', description: 'Courses for licensed pilots: thermal flying, ridge soaring, cross-country, SIV and reserve packing.' },
  },
  gift: {
    es: { title: 'Tarjetas de regalo: vuelo en parapente en Bucaramanga', description: 'Regala un vuelo en parapente en Ruitoque, Bucaramanga. Elige el vuelo y añade tu mensaje.' },
    en: { title: 'Gift cards: paragliding flight in Bucaramanga', description: 'Give a paragliding flight in Ruitoque, Bucaramanga. Choose the flight and add your message.' },
  },
  book: {
    es: { title: 'Reservar un vuelo en parapente en Bucaramanga', description: 'Reserva tu vuelo en parapente en Ruitoque: elige el vuelo, la fecha y el número de personas.' },
    en: { title: 'Book a paragliding flight in Bucaramanga', description: 'Book your paragliding flight in Ruitoque: choose the flight, the date and the number of people.' },
  },
  faq: {
    es: { title: 'Preguntas frecuentes y condiciones · Parapente Colombia', description: 'Peso, edad, clima, pagos, cambios y cancelaciones: todo lo que debes saber antes de volar en parapente.' },
    en: { title: 'FAQ and conditions · Parapente Colombia', description: 'Weight, age, weather, payments, changes and cancellations: everything to know before you go paragliding.' },
  },
  about: {
    es: { title: 'Quiénes somos · Parapente Colombia', description: 'El equipo de Parapente Colombia en Ruitoque, dirigido por la campeona nacional Nathalia Pinzón.' },
    en: { title: 'About us · Parapente Colombia', description: 'The Parapente Colombia team in Ruitoque, led by national champion Nathalia Pinzón.' },
  },
  contact: {
    es: { title: 'Contacto y cómo llegar · Parapente en Ruitoque', description: 'WhatsApp, dirección y cómo llegar en carro o en bus al parque de parapente de Ruitoque, Floridablanca.' },
    en: { title: 'Contact and directions · Paragliding in Ruitoque', description: 'WhatsApp, address and directions by car or bus to the paragliding park in Ruitoque, Floridablanca.' },
  },
  workshop: {
    es: { title: 'Taller de mantenimiento y reparación de parapentes', description: 'Revisión, reparación y certificado de aeronavegabilidad de parapentes en Ruitoque, Santander.' },
    en: { title: 'Paraglider maintenance and repair workshop', description: 'Paraglider inspection, repair and airworthiness certificates in Ruitoque, Santander.' },
  },
};
