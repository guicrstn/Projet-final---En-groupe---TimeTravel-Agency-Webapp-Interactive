export interface FAQItem {
  question: string
  answer: string
  keywords: string[]
}

export const faqItems: FAQItem[] = [
  {
    question: "Le voyage temporel est-il sur ?",
    answer:
      "Absolument. Notre technologie de deplacement temporel a ete testee et certifiee par le Consortium International du Voyage Temporel (CIVT). Chaque voyageur est equipe d'un bouclier temporel personnel et accompagne par un guide expert. Notre taux de satisfaction securite est de 99,97%.",
    keywords: ["sur", "securite", "danger", "risque", "safe"],
  },
  {
    question: "Comment fonctionne la tarification ?",
    answer:
      "Nos tarifs incluent le transport temporel aller-retour, l'hebergement d'epoque premium, les guides experts, l'equipement temporel et l'assurance. Les prix varient selon la destination et la duree. Des options personnalisees sont disponibles sur demande pour des experiences exclusives.",
    keywords: ["prix", "tarif", "cout", "combien", "price"],
  },
  {
    question: "Comment reserver un voyage ?",
    answer:
      "Reservez directement via notre plateforme en selectionnant votre destination, vos dates et le nombre de voyageurs. Un acompte de 30% est demande a la reservation. Notre equipe vous contacte sous 24h pour finaliser les details et personnaliser votre experience.",
    keywords: ["reserver", "reservation", "booking", "comment"],
  },
  {
    question: "Quelle est la politique d'annulation ?",
    answer:
      "Annulation gratuite jusqu'a 30 jours avant le depart. Entre 30 et 15 jours, 50% du montant est retenu. Moins de 15 jours, le montant total est du. Une assurance annulation optionnelle couvre les cas de force majeure, y compris les paradoxes temporels imprevus.",
    keywords: ["annulation", "annuler", "rembourser", "remboursement", "cancel"],
  },
  {
    question: "Quel equipement dois-je apporter ?",
    answer:
      "Rien de special ! Nous fournissons tout : tenues d'epoque sur mesure, equipement de protection temporelle, kits de communication et tout le materiel necessaire. Nous vous recommandons simplement d'apporter vos medicaments personnels si necessaire.",
    keywords: ["equipement", "apporter", "vetement", "materiel", "equipment"],
  },
  {
    question: "Y a-t-il un age minimum pour voyager ?",
    answer:
      "L'age minimum est de 16 ans, accompagne d'un adulte responsable. Les voyageurs de 18 ans et plus peuvent participer seuls. Certaines destinations a intensite elevee (comme le Cretace) requierent un certificat medical pour les plus de 65 ans.",
    keywords: ["age", "enfant", "minimum", "ans", "mineur"],
  },
]
