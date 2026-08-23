export const site = {
  name: "ETEREA",
  tagline: "Masaža & Hidžama",
  logo: "/images/eterea2.png",
  headline: "Dodir koji vraća ravnotežu.",
  description:
    "Masaža i hidžama u Eterei — miran prostor za odmor, njegu tijela i vraćanje ravnoteže.",
  phoneDisplay: "+387 62 683 245",
  phoneHref: "tel:+38762683245",
  instagramHandle: "@eterea.relax",
  instagramUrl: "https://www.instagram.com/eterea.relax/",
} as const;

export const navLinks = [
  { href: "#pocetna", label: "Početna" },
  { href: "#masaze", label: "Masaže" },
  { href: "#hidjama", label: "Hidžama" },
  { href: "#cupping", label: "Cupping" },
  { href: "#tretmani", label: "Tretmani" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

/**
 * Zamijenite `src` lokalnim putanjama kada budete imali vlastite fotografije.
 * Primjer: src: "/images/hero.jpg"
 */
export const media = {
  hero: {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=80",
    alt: "Opuštajuća masaža leđa u mirnoj, toplo osvijetljenoj atmosferi studija",
  },
  about: {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=80",
    alt: "Topli detalji njege: prirodna ulja, laneni ručnici i nježna svjetlost",
  },
  royal: {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
    alt: "Smirena wellness atmosfera namijenjena kraljevskom tretmanu",
  },
} as const;
