export const SITE_URL = "https://boucherie-de-trehuinec.vercel.app";

export const BUSINESS = {
  name: "Boucherie de Tréhuinec",
  legalName: "SARL NIO FRERES",
  siret: "793 833 963 00010",
  owners: "Gérald et Ludovic Nio",
  foundedYear: "2006",
  trainedYear: "1992",
  takeoverYear: "2013",
  ratingValue: "4.8",
  ratingDisplay: "4,8 / 5",
  reviewCount: "69",
  parkingSpots: "172 places",
  category: "Boucherie-charcuterie & traiteur",
  addressLine1: "Centre commercial Les Trois Soleils",
  addressLine2: "ZA de Tréhuinec",
  postalCode: "56890",
  city: "Plescop",
  fullAddress: "Centre commercial Les Trois Soleils, ZA de Tréhuinec, 56890 Plescop",
  phoneDisplay: "02 97 44 46 00",
  phoneHref: "tel:+33297444600",
  phoneSchema: "+33297444600",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Boucherie+de+Tr%C3%A9huinec+Centre+commercial+Les+Trois+Soleils+ZA+de+Tr%C3%A9huinec+56890+Plescop",
  facebookUrl:
    "https://www.facebook.com/pages/category/Grocery-Store/Boucherie-De-Trehuinec-284595935066716/",
  bouchBreizhUrl:
    "https://boucherbreizh.fr/boucheries/boucherie-de-trehuinec/",
} as const;

export const OPENING_HOURS = [
  { day: "Lundi", hours: "Fermé", closed: true },
  { day: "Mardi", hours: "07h30 – 13h00 · 15h00 – 19h30", closed: false },
  { day: "Mercredi", hours: "07h30 – 13h00 · 15h00 – 19h30", closed: false },
  { day: "Jeudi", hours: "07h30 – 13h00 · 15h00 – 19h30", closed: false },
  { day: "Vendredi", hours: "07h30 – 13h00 · 15h00 – 19h30", closed: false },
  { day: "Samedi", hours: "07h30 – 13h00 · 15h00 – 19h30", closed: false },
  { day: "Dimanche", hours: "Fermé", closed: true },
] as const;

export const BUTCHERY_ITEMS = [
  {
    title: "Bœuf Limousin Label Rouge",
    detail: "Viande bovine locale de race limousine Label Rouge uniquement, découpée sur place.",
    availability: "À la découpe",
  },
  {
    title: "Veau, agneau & volaille",
    detail: "Sélection de viandes fraîches préparées selon la saison et vos cuissons.",
    availability: "À la découpe",
  },
  {
    title: "Porc sélectionné",
    detail: "Pièces et morceaux choisis auprès d'artisans éleveurs partenaires (collectif Bouch&Breizh).",
    availability: "À la découpe",
  },
] as const;

export const CHARCUTERIE_ITEMS = [
  {
    title: "Pâté de campagne breton & boudins",
    detail: "Spécialités charcutières élaborées maison dans notre laboratoire.",
    availability: "Fait maison",
  },
  {
    title: "Rôtisserie & plats cuisinés",
    detail: "Préparations prêtes à déguster pour le quotidien et le week-end.",
    availability: "Selon le jour",
  },
] as const;

export const TRAITEUR_ITEMS = [
  {
    title: "Paëlla & plats chauds",
    detail: "Cuisine généreuse préparée pour vos repas de famille ou réunions.",
    availability: "Sur commande",
  },
  {
    title: "Plats froids & buffets",
    detail: "Assortiments de charcuterie et spécialités maison adaptés au nombre de convives.",
    availability: "Sur devis",
  },
  {
    title: "Événements & livraison",
    detail: "Menu complet avec livraison pour réceptions familiales ou professionnelles, dès 10 personnes.",
    availability: "Dès 10 pers.",
  },
] as const;
