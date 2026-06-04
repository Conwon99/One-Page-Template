export type Service = {
  title: string;
  description: string;
  features: string[];
  image: string;
  /** Smaller overlapping image on service page split intro (optional) */
  splitSecondaryImage?: string;
  href: string;
};

export const SERVICES: Service[] = [
  {
    title: "Roof Cleaning",
    description:
      "Safe roof steam cleaning and Ayrshire roof cleaning services. Professional moss removal from roof and algae removal from roof tiles. Roof cleaning and moss treatment for lasting results.",
    features: [
      "Moss removal from roof",
      "Algae & lichen removal",
      "Low-pressure steam cleaning",
      "Moss treatment for lasting results",
    ],
    image: "/Services/roof-steam-cleaning.png",
    splitSecondaryImage: "/Services/roof-steam-cleaning.png",
    href: "/contact/",
  },
  {
    title: "Driveway Cleaning",
    description:
      "Driveway cleaning, pressure washing and driveway restoration. Professional patio and driveway cleaning with pressure washing services.",
    features: [
      "Pressure washing",
      "Driveway restoration",
      "Patio cleaning",
      "Block paving & paths",
    ],
    image: "/Services/driveway-cleaning.png",
    splitSecondaryImage: "/Services/driveway-cleaning.png",
    href: "/contact/",
  },
  {
    title: "Patio Cleaning",
    description:
      "Professional patio cleaning and pressure washing across Ayrshire. We remove dirt, moss, and algae to restore your patio, slabs, and paving.",
    features: [
      "Patio pressure washing",
      "Slab & paving cleaning",
      "Weed & moss removal",
      "Restored, clean finish",
    ],
    image: "/Services/patio-cleaning.png",
    splitSecondaryImage: "/Services/patio-cleaning.png",
    href: "/contact/",
  },
  {
    title: "Gutter Cleaning",
    description:
      "Gutter cleaning Ayrshire and gutter maintenance. Expert gutter clearing service and gutter inspection and cleaning.",
    features: [
      "Gutter clearing service",
      "Gutter maintenance",
      "Gutter inspection & cleaning",
      "Downpipe checks",
    ],
    image: "/Services/gutter-cleaning.png",
    splitSecondaryImage: "/Services/gutter-cleaning.png",
    href: "/contact/",
  },
  {
    title: "PVC White Cleaning",
    description:
      "PVC white cleaning specialists: PVC fascias, soffit and gutter cleaning. Professional fascia and soffit cleaning and PVC restoration.",
    features: [
      "Fascia cleaning",
      "Soffit cleaning",
      "Exterior gutter cleaning",
      "PVC restoration",
    ],
    image: "/Services/pvc-white-cleaning.png",
    splitSecondaryImage: "/Services/pvc-white-cleaning.png",
    href: "/contact/",
  },
  {
    title: "Window Cleaning",
    description:
      "Residential and commercial window cleaning. Professional window washing for sparkling results every time.",
    features: [
      "Residential window cleaning",
      "Commercial window cleaning",
      "Frames & sills cleaned",
      "Streak-free finish",
    ],
    image: "/Services/window-cleaning.png",
    splitSecondaryImage: "/Services/window-cleaning.png",
    href: "/contact/",
  },
];
