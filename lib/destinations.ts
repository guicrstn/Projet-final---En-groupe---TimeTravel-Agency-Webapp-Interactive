export interface Destination {
  slug: string
  title: string
  era: string
  tagline: string
  highlights: string[]
  activities: string[]
  price: string
  priceNumeric: number
  duration: string
  bestFor: string
  intensity: string
  season: string
  style: "art-culture" | "adventure-nature" | "luxury-urban"
  /** Card & hero image — replace with your CDN URL (Cloudinary, Imgur, etc.) */
  image: string
  /** Detail page hero video */
  video: string
  /** Poster image shown while video loads or if video fails */
  poster: string
  description: string
  itinerary: string[]
  practicalInfo: string[]
}

export const destinations: Destination[] = [
  {
    slug: "paris-1889",
    title: "Paris 1889",
    era: "Belle Epoque",
    tagline: "L'age d'or de la Ville Lumiere, entre fer forge et effervescence culturelle.",
    highlights: ["Exposition Universelle", "Bals & cafes", "Architectures fer & verre"],
    activities: [
      "Visite guidee de la construction de la Tour Eiffel",
      "Croisiere nocturne sur la Seine",
      "Soiree privee dans un salon parisien",
    ],
    price: "A partir de 4 900 EUR / personne",
    priceNumeric: 4900,
    duration: "3 jours",
    bestFor: "Amateurs d'art, d'histoire et de gastronomie",
    intensity: "Moderee",
    season: "Printemps - Ete",
    style: "art-culture",
    image: "/assets/paris-1889.jpg",
    video: "",
    poster: "/assets/paris-1889.jpg",
    description:
      "Plongez au coeur de l'Exposition Universelle de 1889. Decouvrez Paris a l'epoque de sa plus grande transformation architecturale, entre l'inauguration de la Tour Eiffel et les bals de la Belle Epoque. Une experience immersive dans le Paris de Gustave Eiffel, des impressionnistes et des grands cafes litteraires.",
    itinerary: [
      "Jour 1 : Arrivee temporelle, installation a l'Hotel Le Grand, visite guidee du chantier de la Tour Eiffel",
      "Jour 2 : Decouverte de l'Exposition Universelle, dejeuner au Cafe de la Paix, croisiere nocturne sur la Seine",
      "Jour 3 : Visite des ateliers impressionnistes a Montmartre, soiree privee dans un salon parisien, retour temporel",
    ],
    practicalInfo: [
      "Tenue d'epoque fournie a l'arrivee",
      "Guide temporel francophone dedie",
      "Assurance temporelle premium incluse",
      "Kit de communication d'epoque inclus",
    ],
  },
  {
    slug: "cretaceous-65m",
    title: "Cretace -65M",
    era: "Ere des dinosaures",
    tagline: "Les derniers jours des geants. Nature sauvage, grandeur prehistorique.",
    highlights: ["Observation dinosaures", "Expedition nature", "Camp premium securise"],
    activities: [
      "Plateforme d'observation securisee des dinosaures",
      "Sentier des fossiles",
      "Tour panoramique au lever du soleil",
    ],
    price: "A partir de 6 500 EUR / personne",
    priceNumeric: 6500,
    duration: "4 jours",
    bestFor: "Aventuriers, naturalistes et passionnes de prehistoire",
    intensity: "Soutenue",
    season: "Toute l'annee",
    style: "adventure-nature",
    image: "/assets/cretaceous-65m.jpg",
    video: "",
    poster: "/assets/cretaceous-65m.jpg",
    description:
      "Remontez 65 millions d'annees pour vivre une aventure hors du commun. Observez les derniers dinosaures depuis des plateformes securisees, explorez une nature primordiale et dormez dans un camp de luxe au milieu d'une foret prehistorique. Une experience unique pour les vrais explorateurs.",
    itinerary: [
      "Jour 1 : Arrivee temporelle, briefing de securite, installation au Camp Alpha Premium",
      "Jour 2 : Expedition matinale, plateforme d'observation T-Rex, dejeuner en canopee",
      "Jour 3 : Sentier des fossiles, observation des Triceratops, diner etoile au camp",
      "Jour 4 : Tour panoramique au lever du soleil, collecte de souvenirs autorises, retour temporel",
    ],
    practicalInfo: [
      "Equipement de securite temporelle renforce inclus",
      "Guide paleontologue certifie",
      "Camp premium avec bouclier de protection",
      "Vaccination temporelle obligatoire (incluse)",
    ],
  },
  {
    slug: "florence-1504",
    title: "Florence 1504",
    era: "Renaissance",
    tagline: "L'art a son apogee. Michel-Ange, les Medicis et la beaute toscane.",
    highlights: ["Renaissance", "Ateliers d'art", "Architecture"],
    activities: [
      "Visite privee d'un atelier de la Renaissance",
      "Tour architectural du Duomo",
      "Diner chez un mecene florentin",
    ],
    price: "A partir de 5 800 EUR / personne",
    priceNumeric: 5800,
    duration: "3 jours",
    bestFor: "Amateurs d'art, d'architecture et de culture italienne",
    intensity: "Moderee",
    season: "Printemps - Automne",
    style: "art-culture",
    image: "/assets/florence-1504.jpg",
    video: "",
    poster: "/assets/florence-1504.jpg",
    description:
      "Vivez la Renaissance italienne a son apogee. Visitez les ateliers ou Michel-Ange sculpta le David, decouvrez l'architecture de Brunelleschi et partagez un repas avec les mecenes les plus influents de l'Histoire. Florence 1504, c'est l'art, le genie et la beaute a l'etat pur.",
    itinerary: [
      "Jour 1 : Arrivee temporelle, installation au Palazzo Vecchio, visite privee de l'atelier de Michel-Ange",
      "Jour 2 : Tour architectural du Duomo, dejeuner toscan, visite des galeries des Medicis",
      "Jour 3 : Cours de fresque avec un maitre de la Renaissance, diner chez un mecene, retour temporel",
    ],
    practicalInfo: [
      "Tenue Renaissance sur mesure fournie",
      "Guide historien d'art dedie",
      "Traduction temporelle italien-francais incluse",
      "Assurance temporelle premium incluse",
    ],
  },
]

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug)
}
