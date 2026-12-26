/** Fotos del sitio con su texto alternativo. `focus`: punto que debe quedar visible al recortar. */
import type { ImageMetadata } from 'astro';
import type { Localized } from '@/i18n/locales';
import sunset from '@/assets/images/atardecer-silueta.jpg';
import skyOfWings from '@/assets/images/cielo-lleno-de-velas.jpg';
import schoolBlueWing from '@/assets/images/escuela-control-vela-azul.jpg';
import schoolCity from '@/assets/images/escuela-inflado-sobre-bucaramanga.jpg';
import schoolValley from '@/assets/images/escuela-inflado-valle.jpg';
import schoolWideSky from '@/assets/images/escuela-practica-cielo-amplio.jpg';
import tricolorWing from '@/assets/images/hero-vela-tricolor-santander.jpg';
import shop from '@/assets/images/local-vitrina-y-bandera.jpg';
import paramotor from '@/assets/images/paramotor-sobre-bucaramanga.jpg';
import infoTent from '@/assets/images/punto-de-informacion-carpa.jpg';
import chicamocha from '@/assets/images/sitio-chicamocha-tandem.jpg';
import workshopSeam from '@/assets/images/taller-revision-costura.jpg';
import workshopWing from '@/assets/images/taller-vela-extendida.jpg';
import flightForest from '@/assets/images/vuelo-ruitoque-bosque-cenital.jpg';
import flightOpenArms from '@/assets/images/vuelo-ruitoque-brazos-abiertos.jpg';
import flightWave from '@/assets/images/vuelo-ruitoque-saludo.jpg';
import flightOverPark from '@/assets/images/vuelo-ruitoque-sobre-el-parque.jpg';
import flightSmile from '@/assets/images/vuelo-ruitoque-sonrisa.jpg';
import flightParkView from '@/assets/images/vuelo-ruitoque-vista-parque.jpg';

export interface PhotoData {
  src: ImageMetadata;
  alt: Localized<string>;
  focus?: string;
}

export const photos = {
  tricolorWing: {
    src: tricolorWing,
    focus: '50% 38%',
    alt: {
      es: 'Parapente biplaza con vela amarilla, azul y roja sobre las montañas de Santander',
      en: 'Tandem paraglider with a yellow, blue and red wing over the mountains of Santander',
    },
  },
  flightSmile: {
    src: flightSmile,
    alt: {
      es: 'Pasajera sonriente en pleno vuelo biplaza sobre Ruitoque',
      en: 'Smiling passenger on a tandem flight over Ruitoque',
    },
  },
  flightParkView: {
    src: flightParkView,
    alt: {
      es: 'Piloto y pasajera miran el parque de vuelo de Ruitoque desde el aire',
      en: 'Pilot and passenger looking down at the Ruitoque flight park',
    },
  },
  flightOpenArms: {
    src: flightOpenArms,
    alt: {
      es: 'Pasajera con los brazos abiertos sobre Bucaramanga',
      en: 'Passenger with arms outstretched above Bucaramanga',
    },
  },
  flightOverPark: {
    src: flightOverPark,
    focus: '50% 45%',
    alt: {
      es: 'Pasajera y piloto sobre el parque de vuelo de Ruitoque',
      en: 'Passenger and pilot above the Ruitoque flight park',
    },
  },
  flightWave: {
    src: flightWave,
    alt: { es: 'Pasajera saluda durante el vuelo sobre el valle', en: 'Passenger waving during a flight over the valley' },
  },
  flightForest: {
    src: flightForest,
    alt: { es: 'Vuelo biplaza visto desde arriba, sobre el bosque', en: 'Tandem flight seen from above, over the forest' },
  },
  skyOfWings: {
    src: skyOfWings,
    alt: { es: 'Decenas de parapentes entre las nubes', en: 'Dozens of paragliders among the clouds' },
  },
  schoolCity: {
    src: schoolCity,
    alt: {
      es: 'Alumno practica el inflado de la vela, con Bucaramanga al fondo',
      en: 'Student practising wing inflation, with Bucaramanga behind',
    },
  },
  schoolValley: {
    src: schoolValley,
    focus: '50% 25%',
    alt: {
      es: 'Práctica de inflado con una vela azul frente a las montañas',
      en: 'Ground handling with a blue wing in front of the mountains',
    },
  },
  schoolWideSky: {
    src: schoolWideSky,
    alt: {
      es: 'Vela extendida en el despegue, con la ciudad al fondo',
      en: 'Wing laid out at takeoff, with the city beyond',
    },
  },
  schoolBlueWing: {
    src: schoolBlueWing,
    alt: { es: 'Piloto controla una vela azul en tierra', en: 'Pilot controlling a blue wing on the ground' },
  },
  chicamocha: {
    src: chicamocha,
    alt: {
      es: 'Selfi en vuelo biplaza sobre el Cañón del Chicamocha',
      en: 'Selfie on a tandem flight over the Chicamocha Canyon',
    },
  },
  paramotor: {
    src: paramotor,
    alt: { es: 'Dos personas en paramotor sobre Bucaramanga', en: 'Two people on a paramotor over Bucaramanga' },
  },
  sunset: {
    src: sunset,
    alt: { es: 'Silueta de un parapente al atardecer', en: 'Silhouette of a paraglider at sunset' },
  },
  shop: {
    src: shop,
    alt: { es: 'Local de Parapente Colombia con su bandera', en: 'Parapente Colombia shop and its flag' },
  },
  infoTent: {
    src: infoTent,
    alt: { es: 'Carpa de información de Parapente Colombia', en: 'Parapente Colombia information tent' },
  },
  workshopWing: {
    src: workshopWing,
    alt: { es: 'Vela naranja y azul extendida en el taller', en: 'Orange and blue wing hung up in the workshop' },
  },
  workshopSeam: {
    src: workshopSeam,
    alt: { es: 'Manos revisan una costura de la vela', en: 'Hands checking a seam on a wing' },
  },
} satisfies Record<string, PhotoData>;

export type PhotoId = keyof typeof photos;
