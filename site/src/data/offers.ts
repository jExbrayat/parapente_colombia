/** Offres et prix : SEUL endroit à modifier pour changer un tarif. Montants en centimes (130 000 COP = 13_000_000). */
import type { Localized } from '@/i18n/locales';
import type { RouteId } from '@/i18n/routes';
import type { PhotoId } from './photos';

export type OfferKind = 'tandem' | 'site' | 'course';

export interface PriceLine {
  label: Localized<string>;
  /** `null` : prix sur demande. */
  cents: number | null;
}

export interface Offer {
  /** L'ID d'offre est l'ID de sa page. */
  route: RouteId;
  kind: OfferKind;
  /** `online` : réservable avec le calendrier. `whatsapp` : demande directe à l'agence. */
  booking: 'online' | 'whatsapp';
  photo: PhotoId;
  name: Localized<string>;
  summary: Localized<string>;
  description: Localized<readonly string[]>;
  duration: Localized<string>;
  place: Localized<string>;
  includes: Localized<readonly string[]>;
  price: { cents: number; from?: boolean };
  /** Détail affiché sur la page de l'offre, quand il y a plusieurs tarifs ou options. */
  priceList?: readonly PriceLine[];
  /** `true` seulement après validation par la cliente. Bloque le build de production sinon. */
  confirmed: boolean;
  /** Origine de l'information. */
  source: string;
}

const RUITOQUE: Localized<string> = { es: 'Ruitoque, Floridablanca', en: 'Ruitoque, Floridablanca' };

const TANDEM_INCLUDES: Localized<readonly string[]> = {
  es: ['Piloto certificado', 'Equipo profesional biplaza', 'Seguro de vuelo'],
  en: ['Certified pilot', 'Professional tandem gear', 'Flight insurance'],
};

const PHOTO_OPTION: Localized<string> = { es: 'Fotos y video (opcional)', en: 'Photos and video (optional)' };

export const offers: readonly Offer[] = [
  {
    route: 'flight-classic',
    kind: 'tandem',
    booking: 'online',
    photo: 'flightSmile',
    name: { es: 'Vuelo Clásico', en: 'Classic Flight' },
    summary: {
      es: 'El primer vuelo ideal: despegas, planeas sobre el valle y vuelves con ganas de más.',
      en: 'The ideal first flight: take off, glide over the valley and land wanting more.',
    },
    description: {
      es: [
        'No necesitas experiencia. El piloto te da las indicaciones minutos antes del despegue y te acompaña durante todo el vuelo.',
        'Es un vuelo tranquilo, sin mucho movimiento, perfecto para descubrir Ruitoque desde el aire. Puedes hacer preguntas, tomar fotos o simplemente mirar el paisaje.',
      ],
      en: [
        'No experience needed. Your pilot briefs you a few minutes before takeoff and flies with you the whole way.',
        'It is a calm flight with gentle movement, perfect for discovering Ruitoque from the air. Ask questions, take photos or simply enjoy the view.',
      ],
    },
    duration: { es: '15 minutos', en: '15 minutes' },
    place: RUITOQUE,
    includes: TANDEM_INCLUDES,
    price: { cents: 13_000_000 },
    confirmed: false,
    source: 'docs/index.html ; l’ancien site n’a qu’un vol à 150 000 (scrapping/02)',
  },
  {
    route: 'flight-panoramic',
    kind: 'tandem',
    booking: 'online',
    photo: 'flightParkView',
    name: { es: 'Vuelo Panorámico', en: 'Panoramic Flight' },
    summary: {
      es: 'Más tiempo en el aire para recorrer la meseta y ver el valle completo.',
      en: 'More time in the air to follow the plateau and take in the whole valley.',
    },
    description: {
      es: [
        'Un vuelo más largo para disfrutar sin prisa la Mesa de Ruitoque y el valle de Floridablanca.',
        'Tú eliges el ritmo: puedes pedirle al piloto un vuelo suave de principio a fin. No necesitas experiencia previa.',
      ],
      en: [
        'A longer flight to enjoy the Ruitoque plateau and the Floridablanca valley without rushing.',
        'You set the pace: ask your pilot for a smooth ride from start to finish. No previous experience needed.',
      ],
    },
    duration: { es: '25 minutos', en: '25 minutes' },
    place: RUITOQUE,
    includes: {
      es: [...TANDEM_INCLUDES.es, 'Vista completa del valle'],
      en: [...TANDEM_INCLUDES.en, 'Full view of the valley'],
    },
    price: { cents: 15_000_000 },
    confirmed: false,
    source: 'docs/index.html ; durée de 15-20 min sur l’ancien site (scrapping/02)',
  },
  {
    route: 'flight-extreme',
    kind: 'tandem',
    booking: 'online',
    photo: 'flightOpenArms',
    name: { es: 'Vuelo Extremo', en: 'Extreme Flight' },
    summary: {
      es: 'El vuelo más largo, con maniobras si las pides. Tú pones los límites.',
      en: 'The longest flight, with maneuvers if you ask for them. You set the limits.',
    },
    description: {
      es: [
        'Para quienes buscan adrenalina. Hablas con el piloto antes de despegar y eliges la intensidad de las maniobras, siempre dentro del rango de seguridad.',
        'Si en el aire prefieres volver a un vuelo tranquilo, basta con decirlo.',
      ],
      en: [
        'For those after some adrenaline. Talk to your pilot before takeoff and choose how intense the maneuvers get, always within safe limits.',
        'If you would rather go back to a calm flight once in the air, just say so.',
      ],
    },
    duration: { es: '40 minutos', en: '40 minutes' },
    place: RUITOQUE,
    includes: {
      es: [...TANDEM_INCLUDES.es, 'Maniobras a tu elección'],
      en: [...TANDEM_INCLUDES.en, 'Maneuvers if you want them'],
    },
    price: { cents: 18_000_000 },
    confirmed: false,
    source: 'docs/index.html ; absent de l’ancien site (scrapping/02)',
  },
  {
    route: 'site-chicamocha',
    kind: 'site',
    booking: 'whatsapp',
    photo: 'chicamocha',
    name: { es: 'Cañón del Chicamocha', en: 'Chicamocha Canyon' },
    summary: {
      es: 'Uno de los cañones más profundos del mundo, visto desde el aire.',
      en: 'One of the deepest canyons in the world, seen from the air.',
    },
    description: {
      es: [
        'Entre el despegue y el aterrizaje hay unos 1.200 metros de desnivel: el paisaje cambia durante todo el vuelo.',
        'El sitio está en Aratoca, sobre la vía Bucaramanga – San Gil, a 10 minutos de la entrada del Parque Nacional del Chicamocha. Lleva gafas de sol, bloqueador y ropa cómoda.',
      ],
      en: [
        'There is a drop of about 1,200 meters between takeoff and landing, so the landscape keeps changing all the way down.',
        'The site is in Aratoca, on the Bucaramanga – San Gil road, 10 minutes past the entrance to Chicamocha National Park. Bring sunglasses, sunscreen and comfortable clothes.',
      ],
    },
    duration: { es: '20 minutos', en: '20 minutes' },
    place: { es: 'Aratoca, Santander', en: 'Aratoca, Santander' },
    includes: { es: ['Piloto certificado', 'Seguro de vuelo'], en: ['Certified pilot', 'Flight insurance'] },
    price: { cents: 20_000_000 },
    priceList: [
      { label: { es: 'Vuelo de 20 minutos', en: '20-minute flight' }, cents: 20_000_000 },
      { label: PHOTO_OPTION, cents: 5_000_000 },
    ],
    confirmed: false,
    source: 'scrapping/05 (2022)',
  },
  {
    route: 'site-san-gil',
    kind: 'site',
    booking: 'whatsapp',
    photo: 'tricolorWing',
    name: { es: 'San Gil, Las Vueltas', en: 'San Gil, Las Vueltas' },
    summary: {
      es: 'Un vuelo sobre los cultivos de tabaco de Curití, cerca de San Gil.',
      en: 'A flight over the tobacco fields of Curití, close to San Gil.',
    },
    description: {
      es: [
        'Sobrevuela los cultivos tabacaleros de Santander, desconéctate y recárgate de naturaleza.',
        'El sitio queda a 20 minutos de San Gil. Para reservar necesitamos el nombre completo, el número de documento y el peso de cada persona.',
      ],
      en: [
        'Fly over the tobacco fields of Santander, switch off and recharge in nature.',
        'The site is 20 minutes from San Gil. To book, we need the full name, ID number and weight of each person.',
      ],
    },
    duration: { es: 'Según el clima', en: 'Depends on the weather' },
    place: { es: 'Curití, Santander', en: 'Curití, Santander' },
    includes: { es: ['Piloto certificado', 'Pago en el sitio'], en: ['Certified pilot', 'Pay on site'] },
    price: { cents: 10_000_000 },
    priceList: [
      { label: { es: 'Vuelo biplaza', en: 'Tandem flight' }, cents: 10_000_000 },
      { label: PHOTO_OPTION, cents: 5_000_000 },
    ],
    confirmed: false,
    source: 'scrapping/05 (2022)',
  },
  {
    route: 'site-paramotor',
    kind: 'site',
    booking: 'whatsapp',
    photo: 'paramotor',
    name: { es: 'Paramotor', en: 'Paramotor' },
    summary: {
      es: 'Parapente con motor: despegas desde una pista y ves Bucaramanga desde otro ángulo.',
      en: 'Powered paragliding: take off from a runway and see Bucaramanga from another angle.',
    },
    description: {
      es: [
        'Dos recorridos: el valle de Ruitoque, o El Santísimo, a mayor altitud. Las fotos están incluidas.',
        'Volamos sábados, domingos y festivos, de 7:00 a 10:00 y de 17:30 a 18:00. La base está sobre el anillo vial de Bucaramanga.',
      ],
      en: [
        'Two routes: the Ruitoque valley, or El Santísimo at a higher altitude. Photos are included.',
        'We fly on Saturdays, Sundays and public holidays, 7:00 – 10:00 am and 5:30 – 6:00 pm. The base is on the Bucaramanga ring road.',
      ],
    },
    duration: { es: '12 o 25 minutos', en: '12 or 25 minutes' },
    place: { es: 'Bucaramanga, Santander', en: 'Bucaramanga, Santander' },
    includes: { es: ['Piloto certificado', 'Fotos incluidas'], en: ['Certified pilot', 'Photos included'] },
    price: { cents: 15_000_000, from: true },
    priceList: [
      { label: { es: 'Valle de Ruitoque, 12 minutos', en: 'Ruitoque valley, 12 minutes' }, cents: 15_000_000 },
      { label: { es: 'El Santísimo, 25 minutos', en: 'El Santísimo, 25 minutes' }, cents: 28_000_000 },
      { label: { es: 'Grupo de 8 personas', en: 'Group of 8' }, cents: 100_000_000 },
    ],
    confirmed: false,
    source: 'scrapping/06 (2018)',
  },
  {
    route: 'course-day',
    kind: 'course',
    booking: 'whatsapp',
    photo: 'schoolWideSky',
    name: { es: 'Un día como piloto', en: 'Pilot for a day' },
    summary: {
      es: 'Media jornada para manejar la vela en tierra y volar en biplaza con un instructor.',
      en: 'Half a day handling the wing on the ground and flying tandem with an instructor.',
    },
    description: {
      es: [
        'La mejor manera de saber si el parapente es para ti antes de empezar un curso completo.',
        'Elige entre dos horarios: de 9:30 a 12:00 o de 15:30 a 18:00.',
      ],
      en: [
        'The best way to find out whether paragliding is for you before starting a full course.',
        'Choose between two sessions: 9:30 am – 12:00 pm or 3:30 – 6:00 pm.',
      ],
    },
    duration: { es: 'Media jornada', en: 'Half a day' },
    place: RUITOQUE,
    includes: {
      es: ['Prácticas en tierra', 'Vuelo biplaza de inducción'],
      en: ['Ground practice', 'Introductory tandem flight'],
    },
    price: { cents: 45_000_000 },
    confirmed: false,
    source: 'scrapping/03 (04/2024)',
  },
  {
    route: 'course-novice',
    kind: 'course',
    booking: 'whatsapp',
    photo: 'schoolBlueWing',
    name: { es: 'Licencia Piloto Novato', en: 'Novice pilot license' },
    summary: {
      es: 'El programa básico: 12 días de teoría, simulador, prácticas y vuelos pedagógicos.',
      en: 'The core program: 12 days of theory, simulator, practice and training flights.',
    },
    description: {
      es: [
        'Doce días de formación, con descanso los domingos. Empiezas en tierra y con el simulador, y sigues con vuelos pedagógicos acompañado por dos instructores.',
        'Te prestamos equipo nuevo durante todo el curso. Las clases también se dan en inglés.',
      ],
      en: [
        'Twelve days of training, with Sundays off. You start on the ground and in the simulator, then move on to training flights with two instructors.',
        'We lend you new gear for the whole course. Lessons are also available in English.',
      ],
    },
    duration: { es: '12 días', en: '12 days' },
    place: RUITOQUE,
    includes: {
      es: [
        'Clases teóricas y prácticas',
        'Simulador de vuelo',
        'Vuelos pedagógicos',
        'Préstamo de equipo nuevo',
        'Dos instructores personalizados',
      ],
      en: ['Theory and practice', 'Flight simulator', 'Training flights', 'New gear on loan', 'Two dedicated instructors'],
    },
    price: { cents: 500_000_000 },
    confirmed: false,
    source: 'scrapping/03 (04/2024)',
  },
  {
    route: 'course-advanced',
    kind: 'course',
    booking: 'whatsapp',
    photo: 'schoolCity',
    name: { es: 'Piloto intermedio y avanzado', en: 'Intermediate and advanced pilot' },
    summary: {
      es: 'Cursos cortos para pilotos con licencia: térmico, dinámico, cross country, SIV y plegado.',
      en: 'Short courses for licensed pilots: thermals, ridge soaring, cross-country, SIV and reserve packing.',
    },
    description: {
      es: [
        'Para seguir progresando después de la licencia novato, con cursos en Ruitoque, el Cañón del Chicamocha, el Valle del Cauca y Boyacá.',
        'También organizamos salidas para volar en otras zonas del país; el precio depende de los días y los sitios.',
      ],
      en: [
        'Keep progressing after your novice license, with courses in Ruitoque, the Chicamocha Canyon, Valle del Cauca and Boyacá.',
        'We also run trips to fly in other parts of the country; the price depends on the days and sites.',
      ],
    },
    duration: { es: 'De 2 a 4 días por curso', en: '2 to 4 days per course' },
    place: { es: 'Según el curso', en: 'Depends on the course' },
    includes: {
      es: ['Instructores certificados', 'Clases también en inglés'],
      en: ['Certified instructors', 'Lessons also in English'],
    },
    price: { cents: 150_000_000, from: true },
    priceList: [
      { label: { es: 'Vuelo térmico, 4 días', en: 'Thermal flying, 4 days' }, cents: 150_000_000 },
      { label: { es: 'Vuelo dinámico, 4 días', en: 'Ridge soaring, 4 days' }, cents: 150_000_000 },
      { label: { es: 'Cross country, 4 días', en: 'Cross-country, 4 days' }, cents: 150_000_000 },
      { label: { es: 'Plegado de paracaídas, 2 días', en: 'Reserve packing, 2 days' }, cents: 150_000_000 },
      { label: { es: 'SIV, 4 días', en: 'SIV, 4 days' }, cents: null },
      { label: { es: 'Volando en otras zonas', en: 'Flying in other areas' }, cents: null },
    ],
    confirmed: false,
    source: 'scrapping/03 (04/2024), SIV sans prix',
  },
];

export const offersOfKind = (kind: OfferKind) => offers.filter((offer) => offer.kind === kind);
export const onlineOffers = offers.filter((offer) => offer.booking === 'online');

export function getOffer(route: RouteId): Offer {
  const offer = offers.find((candidate) => candidate.route === route);
  if (!offer) throw new Error(`Aucune offre pour la route « ${route} »`);
  return offer;
}
