import type { OfferingCat } from "@/data/site";

// PAGE BOUTIQUE : un article = un bloc ci-dessous.
//
// POUR FIXER UN PRIX : remplace  prix: null  par le montant en FCFA, sans espace.
//   Exemple prix ferme       ->  prix: 5000,
//   Exemple « à partir de »  ->  prix: 5000, aPartirDe: true,
// Tant que prix vaut null, la page affiche « Prix sur demande ».
//
// POUR AJOUTER UN ARTICLE : copie un bloc, change ref, titre, src (fichier dans public/media), alt.
// POUR MASQUER UN ARTICLE : supprime son bloc (la photo reste dans la page Réalisations).
export type Article = {
  ref: string;
  cat: OfferingCat;
  titre: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  prix: number | null;
  aPartirDe?: boolean;
};

export const boutique: Article[] = [
  {
    ref: "A012",
    cat: "sacs",
    titre: "Cabas wax jaune et marron",
    src: "/media/atelier-cabas-wax.jpg",
    alt: "Cabas en tissu wax jaune et marron, anses bleues, fermeture zippée, fabriqué à l'atelier",
    w: 1000,
    h: 1033,
    prix: null,
  },
  {
    ref: "B001",
    cat: "textile",
    titre: "Gilet de sécurité",
    src: "/media/atelier-gilet.jpg",
    alt: "Gilet de sécurité jaune fluo à bandes réfléchissantes, fabriqué à l'atelier",
    w: 1000,
    h: 1000,
    prix: null,
  },
  {
    ref: "A019",
    cat: "sacs",
    titre: "Sac shopping bandes wax",
    src: "/media/shopping.jpg",
    alt: "Deux sacs shopping bleus à bandes wax, marque JMH Pro'Sign",
    w: 1088,
    h: 656,
    prix: null,
  },
  {
    ref: "A020",
    cat: "sacs",
    titre: "Pochette porte-documents bleue",
    src: "/media/atelier-pochette-bleue.jpg",
    alt: "Pochette porte-documents bleue à rabat et bouton pression, vue fermée, ouverte et de côté, fabriquée à l'atelier",
    w: 1400,
    h: 1050,
    prix: null,
  },
  {
    ref: "A021",
    cat: "sacs",
    titre: "Sac de voyage violet",
    src: "/media/atelier-sac-voyage.jpg",
    alt: "Sac de voyage en tissu à carreaux violet, anses noires et fermeture zippée, fabriqué à l'atelier",
    w: 1000,
    h: 841,
    prix: null,
  },
  {
    ref: "A022",
    cat: "sacs",
    titre: "Sac cabas en pagne",
    src: "/media/atelier-cabas-pagne.jpg",
    alt: "Cabas en pagne rose et vert, anses noires, fabriqué à l'atelier",
    w: 1000,
    h: 1020,
    prix: null,
  },
  {
    ref: "A023",
    cat: "sacs",
    titre: "Sac isotherme rouge",
    src: "/media/atelier-isotherme.jpg",
    alt: "Sac isotherme rouge et bleu marine à bretelle noire, fabriqué à l'atelier",
    w: 960,
    h: 1694,
    prix: null,
  },
  {
    ref: "A024",
    cat: "sacs",
    titre: "Housse à vêtements bordeaux",
    src: "/media/atelier-housse.jpg",
    alt: "Housse à vêtements bordeaux à liseré noir, avec poche zippée, fabriquée à l'atelier",
    w: 960,
    h: 2044,
    prix: null,
  },
  {
    ref: "A025",
    cat: "sacs",
    titre: "Housse à vêtements bleu pagne",
    src: "/media/atelier-housse-bleu.jpg",
    alt: "Housse à vêtements bleu marine avec rabat et poche en pagne vert et blanc, fabriquée à l'atelier",
    w: 1000,
    h: 1326,
    prix: null,
  },
  {
    ref: "A026",
    cat: "sacs",
    titre: "Trousse de maquillage grise",
    src: "/media/atelier-trousse.jpg",
    alt: "Trousse de maquillage grise zippée avec poche plaquée, fabriquée à l'atelier",
    w: 1000,
    h: 1000,
    prix: null,
  },
  {
    ref: "A027",
    cat: "sacs",
    titre: "Sac pagne kenté vert",
    src: "/media/atelier-sac-kente.jpg",
    alt: "Porte-document en pagne kenté jaune, bleu et rouge, bordure verte, fermeture à clé, fabriqué à l'atelier",
    w: 1000,
    h: 750,
    prix: null,
  },
  {
    ref: "A028",
    cat: "sacs",
    titre: "Sac cabas batik",
    src: "/media/atelier-cabas-a001.jpg",
    alt: "Sac cabas en tissu batik brun, jaune et noir, anses noires, fabriqué à l'atelier",
    w: 1000,
    h: 929,
    prix: null,
  },
  {
    ref: "A056",
    cat: "sacs",
    titre: "Sac bandoulière motif africain",
    src: "/media/atelier-bandouliere-kente.jpg",
    alt: "Sac bandoulière noir avec liseré et bande de pagne kenté jaune, violet et vert, vue de face et de dos, fabriqué à l'atelier",
    w: 1000,
    h: 1000,
    prix: null,
  },
  {
    ref: "A057",
    cat: "sacs",
    titre: "Sac bandoulière wax rouge et jaune",
    src: "/media/atelier-bandouliere-wax.jpg",
    alt: "Sac bandoulière en tissu wax rouge et jaune avec dos noir zippé, fabriqué à l'atelier",
    w: 1000,
    h: 1000,
    prix: null,
  },
  {
    ref: "A058",
    cat: "sacs",
    titre: "Trousse motif africain",
    src: "/media/atelier-trousse-africaine.jpg",
    alt: "Trousse noire zippée avec panneau en tissu kenté jaune, vert et bleu, vue de face et de dos, fabriquée à l'atelier",
    w: 1000,
    h: 625,
    prix: null,
  },
  {
    ref: "A059",
    cat: "sacs",
    titre: "Sac bandoulière noir, motif africain",
    src: "/media/atelier-bandouliere-noire.jpg",
    alt: "Sac bandoulière noir avec pointe en tissu kenté jaune, vert et violet, vue de face et de dos, fabriqué à l'atelier",
    w: 1000,
    h: 1250,
    prix: null,
  },
  {
    ref: "A060",
    cat: "sacs",
    titre: "Conférencier",
    src: "/media/atelier-conferencier.jpg",
    alt: "Conférencier (porte-document) gris-bleu avec bande blanche et fermeture à languette, fabriqué à l'atelier, logo ou nom du client en façade",
    w: 1000,
    h: 1286,
    prix: null,
  },
];
