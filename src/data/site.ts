export const company = {
  name: "JMH Pro'Sign",
  city: "Abidjan",
  country: "Côte d'Ivoire",
  line: "Votre image, notre mission.",
  promise: "La qualité qui vous représente.",
  email: "jmhprosign@gmail.com",
  phones: [
    { display: "07 07 16 46 14", tel: "+2250707164614" },
    { display: "07 09 30 81 62", tel: "+2250709308162" },
  ],
  whatsapp: "2250143728777",
  whatsappDisplay: "+225 01 43 72 87 77",
} as const;

export const legal = {
  name: "JMH PROSIGN",
  form: "SARL",
  capital: "1 000 000 FCFA",
  rccm: "CI-ABJ-03-2021-B12-05601",
  ncc: "2196055K",
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  hostSite: "https://vercel.com",
} as const;

export const services = [
  {
    id: "sacs",
    index: "01",
    title: "Fabrication de sacs",
    lead: "Des sacs durables et personnalisés, pour le bureau, la boutique, la cérémonie ou l'événement.",
    points: [
      "Sacs en matière résistante, plastique ou papier",
      "Impression ou marquage à votre image",
      "Formats boutiques, entreprises, cérémonies et événements",
      "Conférenciers, sacs à main, sacs à dos, sacs de voyage, sport et shopping",
    ],
  },
  {
    id: "impression",
    index: "02",
    title: "Impression sur tout support",
    lead: "Une impression nette, durable et lisible, du textile au grand format.",
    points: [
      "T-shirts et polos personnalisés",
      "Bâches et kakemonos",
      "Flyers et affiches",
      "Stickers, cartes PVC, agendas et documents",
    ],
  },
  {
    id: "graphisme",
    index: "03",
    title: "Conception graphique",
    lead: "Du premier croquis à la pièce livrée, le design est tenu dans le même atelier.",
    points: [
      "Logos",
      "Flyers et affiches d'événements",
      "Cartes de visite",
      "Identité visuelle complète",
    ],
  },
] as const;

export type OfferingCat = "sacs" | "textile" | "papeterie" | "signaletique";

export const categories: { id: "tout" | OfferingCat; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "sacs", label: "Sacs" },
  { id: "textile", label: "Textile" },
  { id: "papeterie", label: "Papeterie" },
  { id: "signaletique", label: "Signalétique" },
];

export const offerings: { cat: OfferingCat; title: string; detail: string }[] = [
  {
    cat: "sacs",
    title: "Conférencier",
    detail: "Rabat sombre et tissu wax, pour réunions, remises et cadeaux d'entreprise.",
  },
  {
    cat: "sacs",
    title: "Sac à main",
    detail: "Bandoulière ou porté main, motifs wax ou finition unie, logo en façade.",
  },
  {
    cat: "sacs",
    title: "Sac en bandoulière",
    detail: "Format compact, poche zippée, tissu imprimé ou toile unie.",
  },
  {
    cat: "sacs",
    title: "Sac à dos",
    detail: "École, équipe ou terrain. Plusieurs volumes, marquage poitrine ou dos.",
  },
  {
    cat: "sacs",
    title: "Sac de voyage",
    detail: "Souple ou structuré, anses renforcées, grande surface de marquage.",
  },
  {
    cat: "sacs",
    title: "Porte-document",
    detail: "Pour dossiers, ordinateurs et pièces de cérémonie. Toile, simili ou wax.",
  },
  {
    cat: "sacs",
    title: "Sac shopping",
    detail: "Cabas boutique et événement, anses longues, impression grand format.",
  },
  {
    cat: "sacs",
    title: "Sac sport & banane",
    detail: "Sac de sport, sacoche et banane pour clubs, staff et goodies.",
  },
  {
    cat: "sacs",
    title: "Housse",
    detail: "Housse de protection siglée, pour matériel, tenue ou cadeau.",
  },
  {
    cat: "sacs",
    title: "Sac isotherme",
    detail: "Pour repas, boissons et livraisons. Bretelle réglable, fermeture zippée.",
  },
  {
    cat: "sacs",
    title: "Trousse",
    detail: "Trousse zippée avec poche, pour bureau, voyage ou cadeau siglé.",
  },
  {
    cat: "textile",
    title: "T-shirts et polos",
    detail: "Couleurs unies, logo poitrine, dos ou manche. Séries équipes et événements.",
  },
  {
    cat: "textile",
    title: "Casquettes",
    detail: "Casquettes et bob, broderie ou impression du sigle.",
  },
  {
    cat: "papeterie",
    title: "Cartes de visite",
    detail: "Cartes simples, recto verso, papier qui tient en main.",
  },
  {
    cat: "papeterie",
    title: "Stylos de marque",
    detail: "Stylos métal en écrin, gravés ou imprimés.",
  },
  {
    cat: "papeterie",
    title: "Blocs-notes et agendas",
    detail: "Carnets et agendas millésimés, couverture siglée.",
  },
  {
    cat: "signaletique",
    title: "Bâches et kakemonos",
    detail: "Supports grand format pour façade, stand et cérémonie.",
  },
  {
    cat: "signaletique",
    title: "Flyers et affiches",
    detail: "Annonces d'événements, promotions et communications internes.",
  },
  {
    cat: "signaletique",
    title: "Stickers",
    detail: "Autocollants logo, packaging et signalétique de proximité.",
  },
  {
    cat: "signaletique",
    title: "Cartes PVC",
    detail: "Badges et cartes rigides, impression nette et durable.",
  },
];

export type Famille = "atelier" | "personnalisation";

export const familles: { id: Famille; titre: string; texte: string }[] = [
  {
    id: "atelier",
    titre: "Fabriqué à l'atelier",
    texte: "Pièces réalisées par nos soins, du patron à la finition.",
  },
  {
    id: "personnalisation",
    titre: "Personnalisation sur articles sélectionnés",
    texte: "Modèles d'exemple : votre logo, vos couleurs, votre quantité.",
  },
];

// Pour ajouter une vraie photo d'atelier : mets le fichier dans public/media/,
// puis copie un bloc ci-dessous avec famille: "atelier".
// Pour changer le classement d'une photo, modifie seulement le mot après famille:.
// Références : A = sacs, B = textile, C = papeterie, D = signalétique. Le numéro est écrit au début de la légende (caption).
export const lookbook: {
  cats: OfferingCat[];
  famille: Famille;
  src: string;
  alt: string;
  caption: string;
  w?: number;
  h?: number;
}[] = [
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-wax-bogolan.jpg",
    alt: "Cabas et porte-documents en tissu wax, bogolan et kita, sac à dos et sac de sport personnalisés",
    caption: "A001 · Cabas, porte-documents et sacs en wax, bogolan et kita",
    w: 1000,
    h: 1500,
  },
  {
    cats: ["sacs", "papeterie"],
    famille: "atelier",
    src: "/media/atelier-clients.jpg",
    alt: "Pochettes de conférence, cabas, sac de sport et sac à dos réalisés pour des institutions et des associations",
    caption: "A002 · Pochettes, cabas et sacs réalisés pour nos clients",
    w: 1000,
    h: 1500,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-cabas-wax.jpg",
    alt: "Cabas en tissu wax jaune et marron, anses bleues, fermeture zippée, fabriqué à l'atelier",
    caption: "A003",
    w: 1000,
    h: 1033,
  },
  {
    cats: ["textile"],
    famille: "atelier",
    src: "/media/atelier-gilet.jpg",
    alt: "Gilet de sécurité jaune fluo à bandes réfléchissantes, fabriqué à l'atelier",
    caption: "B001",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-planche.jpg",
    alt: "Porte-document marron à rabat imprimé, housse à vêtement orange et noire, sac shopping à motifs colorés, fabriqués à l'atelier",
    caption: "A004 · Porte-document, housse à vêtement et sac shopping",
    w: 1025,
    h: 1535,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/trio-wax.jpg",
    alt: "Conférencier wax et sacs à main en tissu wax siglés JMH Pro'Sign",
    caption: "A005 · Conférencier et sacs à main wax",
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/shopping.jpg",
    alt: "Deux sacs shopping bleus à bandes wax, marque JMH Pro'Sign",
    caption: "A006 · Sacs shopping bandes wax, sur mesure",
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-pochette-bleue.jpg",
    alt: "Pochette porte-documents bleue à rabat et bouton pression, vue fermée, ouverte et de côté, fabriquée à l'atelier",
    caption: "A007 · Pochette porte-documents bleue",
    w: 1400,
    h: 1050,
  },
  {
    cats: ["sacs"],
    famille: "personnalisation",
    src: "/media/porte-voyage.jpg",
    alt: "Porte-document bleu marine à bande wax et sac de voyage, siglés JMH Pro'Sign",
    caption: "A016 · Porte-document et sac de voyage (modèles d'exemple)",
  },
  {
    cats: ["sacs"],
    famille: "personnalisation",
    src: "/media/accessoires.jpg",
    alt: "Sacoche, tote bag, banane et sacs de sport personnalisés",
    caption: "A017 · Sacoches, bananes et sacs de sport (modèles d'exemple)",
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-sac-voyage.jpg",
    alt: "Sac de voyage en tissu à carreaux violet, anses noires et fermeture zippée, fabriqué à l'atelier",
    caption: "A008 · Sac de voyage violet",
    w: 1000,
    h: 841,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-cabas-pagne.jpg",
    alt: "Cabas en pagne rose et vert, anses noires, fabriqué à l'atelier",
    caption: "A009 · Sac cabas en pagne",
    w: 1000,
    h: 1020,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-isotherme.jpg",
    alt: "Sac isotherme rouge et bleu marine à bretelle noire, fabriqué à l'atelier",
    caption: "A010 · Sac isotherme rouge",
    w: 960,
    h: 1694,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-housse.jpg",
    alt: "Housse à vêtements bordeaux à liseré noir, avec poche zippée, fabriquée à l'atelier",
    caption: "A011 · Housse à vêtements bordeaux",
    w: 960,
    h: 2044,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-housse-bleu.jpg",
    alt: "Housse à vêtements bleu marine avec rabat et poche en pagne vert et blanc, fabriquée à l'atelier",
    caption: "A012 · Housse à vêtements bleu pagne",
    w: 1000,
    h: 1326,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-trousse.jpg",
    alt: "Trousse de maquillage grise zippée avec poche plaquée, fabriquée à l'atelier",
    caption: "A013 · Trousse de maquillage grise",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-sac-kente.jpg",
    alt: "Porte-document en pagne kenté jaune, bleu et rouge, bordure verte, fermeture à clé, fabriqué à l'atelier",
    caption: "A014 · Sac pagne kenté vert",
    w: 1000,
    h: 750,
  },
  {
    cats: ["sacs"],
    famille: "atelier",
    src: "/media/atelier-cabas-a001.jpg",
    alt: "Sac cabas en tissu batik brun, jaune et noir, anses noires, fabriqué à l'atelier",
    caption: "A015 · Sac cabas pagne",
    w: 1000,
    h: 929,
  },
  {
    cats: ["sacs", "textile"],
    famille: "personnalisation",
    src: "/media/personnalisation-planche.jpg",
    alt: "Planche de modèles : sac isotherme, housses à vêtements, tote bag, t-shirts, veste et casquettes à personnaliser",
    caption: "A018 · Isothermes, housses, tote bag, t-shirts et casquettes (modèles d'exemple)",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["sacs", "papeterie"],
    famille: "personnalisation",
    src: "/media/personnalisation-trousse.jpg",
    alt: "Trousse zippée bleu marine avec poche et logo JMH Pro'Sign, avec stylo et porte-clés siglés",
    caption: "A019 · Trousse zippée avec poche et accessoires siglés (modèles d'exemple)",
    w: 1000,
    h: 1250,
  },
  {
    cats: ["sacs"],
    famille: "personnalisation",
    src: "/media/personnalisation-bandouliere.jpg",
    alt: "Sac en bandoulière en tissu wax jaune et bleu, poche zippée, logo JMH Pro'Sign",
    caption: "A020 · Sac en bandoulière wax (modèle d'exemple)",
    w: 1000,
    h: 1250,
  },
  {
    cats: ["sacs"],
    famille: "personnalisation",
    src: "/media/personnalisation-sac-a-dos.jpg",
    alt: "Deux sacs à dos bleu marine, l'un avec logo JMH Pro'Sign sur la poitrine, l'autre avec poche en tissu wax, et vue du marquage au dos",
    caption: "A021 · Sac à dos, marquage poitrine ou dos (modèles d'exemple)",
    w: 1000,
    h: 1247,
  },
  {
    cats: ["sacs"],
    famille: "personnalisation",
    src: "/media/personnalisation-sac-a-main.jpg",
    alt: "Deux sacs à main à rabat avec bandoulière, l'un en tissu wax rouge et jaune, l'autre bleu marine uni, logo JMH Pro'Sign en façade",
    caption: "A022 · Sacs à main wax ou unis, logo en façade (modèles d'exemple)",
    w: 1000,
    h: 1247,
  },
  {
    cats: ["papeterie"],
    famille: "personnalisation",
    src: "/media/personnalisation-papeterie.jpg",
    alt: "Bloc-notes spirale, agenda à couverture bleue et carnet de poche siglés JMH Pro'Sign",
    caption: "C001 · Blocs-notes, agendas et carnets siglés (modèles d'exemple)",
    w: 1000,
    h: 1250,
  },
  {
    cats: ["papeterie"],
    famille: "personnalisation",
    src: "/media/personnalisation-cartes-visite.jpg",
    alt: "Cartes de visite JMH Pro'Sign, recto bleu marine avec logo et espace pour nom et coordonnées, verso blanc avec logo et services",
    caption: "C002 · Cartes de visite recto verso (modèles d'exemple)",
    w: 1000,
    h: 1247,
  },
  {
    cats: ["textile"],
    famille: "personnalisation",
    src: "/media/personnalisation-polo-motifs.jpg",
    alt: "Polo blanc à col bleu nuit et motifs graphiques sur les manches et le bas",
    caption: "B002 · Polo blanc à motifs, col bleu nuit (modèle d'exemple)",
    w: 1000,
    h: 1083,
  },
  {
    cats: ["textile"],
    famille: "personnalisation",
    src: "/media/personnalisation-polo.jpg",
    alt: "Polo bleu marine avec logo JMH Pro'Sign brodé sur la poitrine",
    caption: "B003 · Polo brodé à votre logo (modèle d'exemple)",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["textile"],
    famille: "personnalisation",
    src: "/media/personnalisation-casquettes.jpg",
    alt: "Casquette orange, casquette bleu marine et bob beige avec le sigle JMH, en broderie ou en impression",
    caption: "B004 · Casquettes et bob, broderie ou impression du sigle (modèles d'exemple)",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["textile"],
    famille: "personnalisation",
    src: "/media/textile.jpg",
    alt: "Casquettes, t-shirts et polos aux couleurs JMH Pro'Sign",
    caption: "B005 · T-shirts, polos et casquettes (modèles d'exemple)",
  },
  {
    cats: ["sacs", "papeterie"],
    famille: "personnalisation",
    src: "/media/catalogue.jpg",
    alt: "Planche : blocs-notes, agendas, porte-documents, sacs et housses",
    caption: "A023 · Papeterie, housses et porte-documents (sur demande)",
  },
  {
    cats: ["signaletique"],
    famille: "personnalisation",
    src: "/media/signaletique-bache.jpg",
    alt: "Bâche publicitaire JMH Pro'Sign, fond bleu et motifs wax, logo et mention Confection, Sacs, Vêtements, Accessoires",
    caption: "D001 · Bâche publicitaire (modèle d'exemple)",
    w: 1400,
    h: 659,
  },
  {
    cats: ["signaletique"],
    famille: "personnalisation",
    src: "/media/signaletique-kakemono.jpg",
    alt: "Kakemono JMH Pro'Sign, L'art de la confection personnalisée, sacs, housses, t-shirts et casquettes en motifs wax",
    caption: "D002 · Kakemono (modèle d'exemple)",
    w: 1000,
    h: 2000,
  },
  {
    cats: ["signaletique"],
    famille: "personnalisation",
    src: "/media/personnalisation-carte-pvc.jpg",
    alt: "Cartes professionnelles en PVC JMH Pro'Sign, recto bleu marine avec logo et verso à compléter",
    caption: "D003 · Carte professionnelle PVC (modèle d'exemple)",
    w: 1000,
    h: 1000,
  },
  {
    cats: ["signaletique"],
    famille: "personnalisation",
    src: "/media/personnalisation-stickers.jpg",
    alt: "Planche de stickers et autocollants JMH Pro'Sign : logos ronds et rectangulaires, packaging et vitrine",
    caption: "D004 · Stickers et autocollants (modèles d'exemple)",
    w: 1200,
    h: 1200,
  },
];

export const engagements = [
  {
    title: "Écoute",
    text: "On part du besoin réel : usage, quantité, support et rendu du logo.",
  },
  {
    title: "Délais",
    text: "La date annoncée est la date tenue. Pas de surprise le jour de l'événement.",
  },
  {
    title: "Prix justes",
    text: "Une qualité d'atelier, à des tarifs qui restent accessibles.",
  },
  {
    title: "Après-vente",
    text: "Si une pièce ne convient pas, on reprend le sujet. Le suivi ne s'arrête pas à la livraison.",
  },
] as const;

export const reasons = [
  {
    title: "Une équipe qui fait le métier",
    text: "Sacs fabriqués à l'atelier, textiles et accessoires sélectionnés auprès de nos fournisseurs, personnalisés par JMH.",
  },
  {
    title: "Plusieurs supports",
    text: "Sacs, textiles, rigides, papiers, PVC. Un seul interlocuteur.",
  },
  {
    title: "Des outils nets",
    text: "Couleurs tenues, impression précise, pièces qui durent à l'usage.",
  },
  {
    title: "Accompagnement complet",
    text: "Du premier croquis jusqu'à la série livrée, vous n'êtes pas laissé seul.",
  },
] as const;

export const values = [
  { title: "Intégrité", text: "Transparence sur le prix, le délai et ce qui est faisable." },
  { title: "Innovation", text: "De nouvelles coupes, de nouveaux motifs, de nouvelles idées de marquage." },
  { title: "Excellence", text: "Chaque commande est visée comme une pièce qu'on signerait." },
  { title: "Respect", text: "Du client, de sa marque, et de la parole donnée." },
] as const;

export const besoins = [
  { id: "sacs", label: "Sacs personnalisés" },
  { id: "textile", label: "Textile (t-shirts, polos, casquettes)" },
  { id: "papeterie", label: "Papeterie et goodies" },
  { id: "signaletique", label: "Bâches, flyers, stickers, PVC" },
  { id: "graphisme", label: "Logo et identité visuelle" },
  { id: "autre", label: "Autre besoin" },
] as const;
