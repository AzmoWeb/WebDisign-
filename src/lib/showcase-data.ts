import type { Product } from "./types";
import { DEFAULT_CATEGORIES } from "./categories";

/**
 * VITRINE — vrais modèles photographiés au magasin le 28/11/2026.
 * Prix et pointures pas encore communiqués : ces articles sont présentés avec la mention
 * « Prix en magasin » et ne peuvent pas être commandés en ligne.
 * Ils s'affichent tant que la base de données ne contient aucun produit.
 * Marque laissée vide lorsqu'elle n'a pas pu être lue avec certitude sur la boîte.
 */
type Seed = { n: string; name: string; brand: string; gender: "femme" | "homme"; cat: string; color: string; hex: string; desc: string; isNew?: boolean };

const SEEDS: Seed[] = [
  { n: "01", name: "Derby Taylor en cuir marine", brand: "Fluchos", gender: "homme", cat: "chaussures-de-ville", color: "Marine", hex: "#1f2a3a", desc: "Derby à lacets en cuir bleu marine, lacets écrus et semelle blanche contrastée. Une chaussure de ville décontractée, à porter avec un jean comme avec un chino. Modèle Taylor, référence 503862." },
  { n: "02", name: "Derby confort en cuir noir à zip", brand: "Fluchos", gender: "homme", cat: "chaussures-de-ville", color: "Noir", hex: "#141210", desc: "Derby en cuir noir à lacets, avec fermeture éclair latérale pour se chausser facilement. Une chaussure confortable pour tous les jours." },
  { n: "03", name: "Derby Taylor en cuir cognac perforé", brand: "Fluchos", gender: "homme", cat: "chaussures-de-ville", color: "Cognac", hex: "#8a5432", desc: "Derby en cuir cognac à fines perforations, lacets écrus et semelle blanche. Une touche chaleureuse et élégante pour la belle saison. Modèle Taylor, référence 503879." },
  { n: "05", name: "Mule en cuir marron", brand: "Moran's", gender: "homme", cat: "mocassins", color: "Marron", hex: "#5b3a26", desc: "Mule à enfiler en cuir marron, sur une semelle épaisse et souple. Pratique et confortable au quotidien." },
  { n: "07", name: "Chelsea boot en cuir cognac", brand: "", gender: "homme", cat: "bottines", color: "Cognac", hex: "#8a5432", desc: "Boots chelsea en cuir lisse cognac, élastiques latéraux et bout légèrement effilé. Un classique facile à associer." },
  { n: "08", name: "Derby habillé en cuir noir", brand: "Arima", gender: "homme", cat: "chaussures-habillees", color: "Noir", hex: "#141210", desc: "Derby habillé en cuir noir brillant, bout fin et semelle discrète. Pour les cérémonies comme pour le bureau." },
  { n: "09", name: "Basket en cuir noir à zip", brand: "Altex", gender: "femme", cat: "baskets", color: "Noir", hex: "#141210", desc: "Basket en cuir noir à lacets avec fermeture éclair latérale, finitions perforées. Confortable et facile à enfiler. Nouvelle collection.", isNew: true },
  { n: "10", name: "Basket blanche à motif fleuri", brand: "Altex", gender: "femme", cat: "baskets", color: "Blanc", hex: "#f1ede6", desc: "Basket blanche en cuir à lacets et zip, empiècement à petit motif fleuri sur l'avant. Une note printanière pour vos tenues. Nouvelle collection.", isNew: true },
  { n: "12", name: "Basket blanche à scratch, motif fleuri", brand: "Altex", gender: "femme", cat: "baskets", color: "Blanc", hex: "#f1ede6", desc: "Basket blanche en cuir à fermeture par scratchs, empiècement fleuri sur l'avant. Se chausse en un geste. Nouvelle collection.", isNew: true },
  { n: "13", name: "Botte haute en cuir cognac", brand: "", gender: "femme", cat: "bottes", color: "Cognac", hex: "#8a5432", desc: "Botte haute en cuir cognac, zip intérieur et talon bas. Une botte cavalière intemporelle pour l'automne et l'hiver." },
  { n: "14", name: "Botte mi-haute en cuir cognac à boucle", brand: "", gender: "femme", cat: "bottes", color: "Cognac", hex: "#8a5432", desc: "Botte mi-haute en cuir cognac, bride à boucle sur la cheville et talon carré confortable." },
  { n: "15", name: "Botte en daim camel à talon carré", brand: "", gender: "femme", cat: "bottes", color: "Camel", hex: "#a86a3a", desc: "Botte mi-haute en daim camel, tige souple et talon carré. Une teinte chaude pour la saison froide." },
  { n: "17", name: "Bottine Arwen en cuir tricolore", brand: "Dorking", gender: "femme", cat: "bottines", color: "Marine et cognac", hex: "#3a2a22", desc: "Bottine en cuir associant bleu marine, cognac et bordeaux, bout effilé et talon de hauteur moyenne. Une pièce forte au style western chic. Modèle Arwen, référence 102561." },
  { n: "18", name: "Bottine en cuir camel à boucle", brand: "Dorking", gender: "femme", cat: "bottines", color: "Camel", hex: "#8f6a45", desc: "Bottine en cuir camel, bride à boucle et talon carré. Confortable et élégante au quotidien." },
  { n: "19", name: "Chelsea boot en cuir cognac", brand: "Patricia Miller", gender: "femme", cat: "bottines", color: "Cognac", hex: "#8a5432", desc: "Bottine chelsea en cuir lisse cognac, élastiques latéraux et talon bas. Facile à porter avec un jean comme avec une robe." },
  { n: "20", name: "Bottine noire à brides croisées", brand: "Esprit", gender: "femme", cat: "bottines", color: "Noir", hex: "#141210", desc: "Bottine noire à bout pointu, ornée de brides croisées à la cheville, petit talon." },
  { n: "21", name: "Bottine noire à talon et boucle", brand: "", gender: "femme", cat: "bottines", color: "Noir", hex: "#141210", desc: "Bottine noire à talon, bout effilé et bride métallique à boucle sur la tige." },
  { n: "22", name: "Bottine en cuir noir effet reptile", brand: "", gender: "femme", cat: "bottines", color: "Noir", hex: "#141210", desc: "Bottine en cuir noir au grain effet reptile, petit talon. Une touche de caractère sur une base sobre." },
  { n: "23", name: "Bottine en daim camel à talon", brand: "Tamaris", gender: "femme", cat: "bottines", color: "Camel", hex: "#a0764a", desc: "Bottine en daim camel, zip intérieur et talon carré. Douce, chaleureuse et facile à associer." },
  { n: "24", name: "Bottine lacée noire pailletée", brand: "Tamaris", gender: "femme", cat: "bottines", color: "Noir", hex: "#141210", desc: "Bottine lacée noire à l'avant pailleté, doublure chaude. Un style rock et lumineux pour l'hiver." },
  { n: "25", name: "Bottine lacée effet croco", brand: "Tamaris", gender: "femme", cat: "bottines", color: "Marron", hex: "#5b3a26", desc: "Bottine lacée marron à l'effet croco brillant, semelle crantée. Une bottine de caractère pour toute la saison." },
  { n: "26", name: "Bottine lacée dorée à col fourré", brand: "Tamaris", gender: "femme", cat: "bottines", color: "Doré", hex: "#a8875a", desc: "Bottine lacée en finition dorée métallisée, col doublé de fourrure synthétique. Chaude et lumineuse." },
  { n: "27", name: "Bottine lacée vernie à col fourré", brand: "", gender: "femme", cat: "bottines", color: "Noir", hex: "#141210", desc: "Bottine lacée en vernis noir, crochets dorés et col doublé de fourrure synthétique. Idéale par temps froid." },
  { n: "28", name: "Chaussure fermée grise à talon", brand: "Dorking", gender: "femme", cat: "chaussures-de-ville", color: "Gris", hex: "#7d7f82", desc: "Chaussure fermée en cuir gris, bride décorative et talon carré. Confortable pour la journée." },
];

const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const SHOWCASE_PRODUCTS: Product[] = SEEDS.map((s, i) => {
  const cat = DEFAULT_CATEGORIES.find((c) => c.slug === s.cat && c.gender === s.gender);
  return {
    id: `vitrine-${s.n}`,
    slug: `${slugify(s.name)}-${s.gender}${s.brand ? `-${slugify(s.brand)}` : ""}-${s.n}`,
    name: s.name,
    brand: s.brand,
    description: s.desc,
    gender: s.gender,
    categorySlug: s.cat,
    categoryName: cat?.name ?? "",
    priceCents: 0,
    salePriceCents: null,
    isNew: Boolean(s.isNew),
    isBestseller: false,
    isFeatured: false,
    active: true,
    images: [{ url: `/produits/brouillon-${s.n}.webp`, alt: `${s.name}${s.brand ? ` ${s.brand}` : ""} — photo du magasin Aux Jolis Pas`, color: s.color }],
    variants: [{ id: `vitrine-${s.n}-v`, color: s.color, colorHex: s.hex, size: "", stock: 0, sku: null }],
    createdAt: new Date(Date.UTC(2026, 10, 28) - i * 60000).toISOString(),
    isDemo: false,
    isShowcase: true,
  };
});
