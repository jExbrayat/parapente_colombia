/** Coordonnées de l'agence : source unique pour l'affichage, WhatsApp et le JSON-LD. */
export const site = {
  name: 'Parapente Colombia',
  whatsapp: '573204545467',
  phone: '+573204545467',
  phoneLabel: '+57 320 454 5467',
  email: 'parapentecolombia@hotmail.com',
  address: {
    street: 'Parque Internacional de Parapente, Local 1, Ruitoque',
    city: 'Floridablanca',
    region: 'Santander',
    country: 'CO',
  },
  mapsUrl: 'https://maps.google.com/?cid=11655906378642440595',
  social: [
    { icon: 'instagram', label: '@parapente_colombia', url: 'https://www.instagram.com/parapente_colombia/' },
    { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/parapenteencolombia' },
    { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UC5TFiF76AeG8zMmo0ksM4fw' },
  ],
  /** Comptes personnels de la fondatrice. */
  founder: {
    name: 'Nathalia Pinzón',
    instagram: { label: '@nathaliapinzongomez', url: 'https://www.instagram.com/nathaliapinzongomez/' },
    website: 'https://nathaliapinzon.blogspot.com/',
  },
  weightKg: { min: 25, max: 120 },
} as const;
