export type Treatment = {
  id: string;
  name: string;
  duration?: string;
  price: number;
  description: string;
  icon: TreatmentIconName;
};

export type TreatmentIconName =
  | "waves"
  | "focus"
  | "leaf"
  | "flower"
  | "droplets"
  | "map"
  | "circle"
  | "layers"
  | "sparkles"
  | "blend"
  | "footprints";

export type PackageOption = {
  sessions: number;
  price: number;
  savings?: number;
};

export const massages: Treatment[] = [
  {
    id: "klasiczna",
    name: "Klasična masaža",
    duration: "60 min",
    price: 60,
    description:
      "Masaža cijelog tijela koja pomaže u opuštanju mišića, smanjenju napetosti i poboljšanju cirkulacije.",
    icon: "waves",
  },
  {
    id: "parcijalna",
    name: "Parcijalna masaža",
    duration: "30 min",
    price: 35,
    description:
      "Ciljana masaža odabranog dijela tijela, poput leđa, vrata i ramena ili nogu, sa fokusom na opuštanje napetih mišića.",
    icon: "focus",
  },
  {
    id: "relax",
    name: "Relax masaža",
    duration: "30 min",
    price: 30,
    description:
      "Nježna masaža sporim i prijatnim pokretima, namijenjena smanjenju stresa, opuštanju tijela i postizanju osjećaja duboke relaksacije.",
    icon: "leaf",
  },
  {
    id: "glava-lice",
    name: "Masaža glave i lica",
    duration: "20 min",
    price: 25,
    description:
      "Nježna masaža lica, glave i područja vrata koja pruža osjećaj opuštenosti i rasterećenja od svakodnevne napetosti.",
    icon: "flower",
  },
];

export const hijamaTreatments: Treatment[] = [
  {
    id: "hidjama",
    name: "Hidžama",
    price: 50,
    description: "Tretman hidžame na području leđa.",
    icon: "droplets",
  },
  {
    id: "hidjama-parcijalno",
    name: "Hidžama — parcijalno",
    price: 40,
    description:
      "Tretman odabrane regije prema individualnim potrebama: ruke, noge, prednja strana tijela, glava i druge regije.",
    icon: "map",
  },
  {
    id: "suha-hidjama",
    name: "Suha hidžama — leđa",
    price: 45,
    description:
      "Tretman vakuumskim čašicama bez površinskih rezova kože, usmjeren na područje leđa.",
    icon: "circle",
  },
  {
    id: "kombinovana",
    name: "Kombinovana hidžama",
    price: 55,
    description:
      "Kombinacija suhe i vlažne hidžame u jednom tretmanu, prilagođena individualnim potrebama.",
    icon: "layers",
  },
];

export const cuppingTreatments: Treatment[] = [
  {
    id: "cupping-ledja",
    name: "Cupping masaža leđa",
    price: 25,
    description: "Vakuumske čašice uz nježnu masažu leđa, za osjećaj rasterećenja i topline.",
    icon: "sparkles",
  },
  {
    id: "cupping-hidjama",
    name: "Cupping leđa + hidžama",
    price: 70,
    description: "Spojena njega leđa koja kombinuje cupping i hidžamu u jednom dolasku.",
    icon: "blend",
  },
  {
    id: "cupping-noge",
    name: "Cupping nogu + hidžama",
    price: 60,
    description: "Tretman nogu vakuumskim čašicama, uz hidžamu prema dogovoru.",
    icon: "footprints",
  },
];

export const royalTreatment = {
  name: "Kraljevski tretman",
  price: 100,
  duration: "90 min",
  includes: [
    "Klasičnu masažu leđa",
    "Masažu nogu ili ruku",
    "Cupping",
    "Hidžamu",
  ],
};

export const antiCellulite = [
  {
    id: "cijelo-tijelo",
    title: "Cijelo tijelo",
    packages: [
      { sessions: 1, price: 80 },
      { sessions: 5, price: 350, savings: 50 },
      { sessions: 10, price: 650, savings: 150 },
    ] satisfies PackageOption[],
  },
  {
    id: "noge-gluteus",
    title: "Noge i gluteus",
    packages: [
      { sessions: 1, price: 60 },
      { sessions: 5, price: 250, savings: 50 },
      { sessions: 10, price: 450, savings: 150 },
    ] satisfies PackageOption[],
  },
];
