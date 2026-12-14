export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  tagline: string;
  overview: string;
  scope: string[];
  benefits: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  projectCategory: string;
}

const defaultProcess: ServiceProcessStep[] = [
  {
    step: 1,
    title: "Site Inspection & Discussion",
    description:
      "We visit your site in Jamshedpur, understand your requirements, and assess site conditions.",
  },
  {
    step: 2,
    title: "Planning & Quotation",
    description:
      "We prepare a clear scope of work, material plan, timeline, and transparent cost estimate.",
  },
  {
    step: 3,
    title: "Execution & Safety",
    description:
      "Our skilled team executes the work following daily safety briefings and quality checks.",
  },
  {
    step: 4,
    title: "Quality Check & Handover",
    description:
      "We inspect the finished work against project requirements before final handover.",
  },
];

export const servicesDetail: Record<string, ServiceDetail> = {
  civil: {
    slug: "civil",
    title: "Civil Construction Work",
    shortTitle: "Civil Construction",
    metaTitle: "Civil Construction Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Professional civil construction, structural work, renovation, and repair services in Jamshedpur by D.S. Construction.",
    heroImage: "/images/projects/civil-front-work.jpg",
    tagline:
      "Reliable building construction, structural work, paving, tiling, and repair for commercial, industrial, and residential premises.",
    overview:
      "D.S. Construction provides end-to-end civil construction services in Jamshedpur, Jharkhand. From site preparation and foundation work to structural repairs, flooring, tiling, and complete premises renovation, our team executes every stage with quality materials and strict site safety.",
    scope: [
      "Building Construction & Site Development",
      "Structural Work & Reinforcement",
      "Premises Renovation & Remodeling",
      "Repair & Maintenance Work",
      "Construction Planning & Scheduling",
      "Floor Tiling, Paving & Finishing",
    ],
    benefits: [
      "Carefully selected, durable construction materials",
      "Structured planning and clear project execution",
      "Experienced civil workforce with on-site supervision",
      "Strict adherence to worksite safety practices",
      "Transparent and competitive pricing",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "What types of civil construction work do you undertake?",
        answer:
          "We handle building construction, structural work, premises renovation, repair work, floor tiling, paving, and general civil maintenance for commercial, industrial, and residential sites.",
      },
      {
        question: "Do you provide both labour and materials?",
        answer:
          "Yes, we can work on a complete turnkey basis (materials + labour) or labour-only basis depending on your project requirements.",
      },
    ],
    projectCategory: "Civil Work",
  },
  residential: {
    slug: "residential",
    title: "Residential Construction",
    shortTitle: "Residential Construction",
    metaTitle: "Residential Construction Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Trusted residential construction, home building, room extensions, flooring, and finishing in Jamshedpur by D.S. Construction.",
    heroImage: "/images/projects/civil-floor-tiling.jpg",
    tagline:
      "Thoughtful home construction, room extensions, tiling, and durable finishing tailored to your family's needs.",
    overview:
      "D.S. Construction builds and upgrades residential properties in Jamshedpur with clean workmanship, clear budgeting, and dependable timelines.",
    scope: [
      "New Residential Building Work",
      "Room & Floor Extensions",
      "Floor Tiling & Grouting",
      "Boundary Wall & Courtyard Paving",
      "Plumbing & Utility Civil Prep",
      "Interior & Exterior Finishing",
    ],
    benefits: [
      "Transparent square-foot estimates",
      "Clean site management and material quality",
      "Dedicated supervision from start to handover",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Can you help with both new homes and home extensions?",
        answer:
          "Yes, we handle new residential construction as well as single-room extensions, flooring upgrades, and boundary walls.",
      },
    ],
    projectCategory: "Civil Work",
  },
  commercial: {
    slug: "commercial",
    title: "Commercial Construction",
    shortTitle: "Commercial Construction",
    metaTitle: "Commercial Construction & Office Fit-Outs in Jamshedpur | D.S. Construction",
    metaDescription:
      "Commercial building work, office fit-outs, grid ceilings, wall paneling, and frontage construction in Jamshedpur.",
    heroImage: "/images/projects/decoration-ceiling-lights.jpg",
    tagline:
      "Functional, clean, and durable construction and interior fit-outs for offices, showrooms, and commercial spaces.",
    overview:
      "We help businesses in Jamshedpur build and upgrade offices, site cabins, and commercial premises with minimal downtime and clean architectural finishes.",
    scope: [
      "Office & Cabin Construction",
      "Modular Site Frontage & Paneling",
      "Grid False Ceilings & LED Lighting",
      "Commercial Flooring & Tiling",
      "Door Framing & Hardware",
      "Paved Parking & Courtyard Work",
    ],
    benefits: [
      "Scheduled execution to minimize business disruption",
      "Modern office finishes and lighting integration",
      "Single point of contact across civil, mechanical, and decoration",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you undertake complete office interior and frontage upgrades?",
        answer:
          "Yes, we handle everything from paved courtyards and paneled frontages to modular ceilings, lighting, and wall coverings.",
      },
    ],
    projectCategory: "Decoration Work",
  },
  industrial: {
    slug: "industrial",
    title: "Industrial Construction",
    shortTitle: "Industrial Construction",
    metaTitle: "Industrial Construction & Safety-Compliant Site Work | D.S. Construction",
    metaDescription:
      "Industrial site civil work, utility sheds, safety-compliant execution, and mechanical support in Jamshedpur.",
    heroImage: "/images/team/safety-team-site.jpg",
    tagline:
      "Safety-first industrial construction, utility sheds, heavy-duty flooring, and site infrastructure.",
    overview:
      "Our team is experienced in working within active industrial environments in Jamshedpur, following daily safety briefings, PPE requirements, and demarcated work zones.",
    scope: [
      "Industrial Utility Sheds & Enclosures",
      "Equipment Foundation & Civil Pads",
      "Heavy-Duty Flooring & Drainage",
      "Safety Zone Demarcation & Access",
      "Industrial Mechanical Support",
      "Site Maintenance & Repairs",
    ],
    benefits: [
      "Daily toolbox talks and site safety briefings",
      "Strict PPE usage (helmets, high-visibility vests)",
      "Coordinated execution with plant operations",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do your workers follow industrial plant safety protocols?",
        answer:
          "Yes. Our team wears required PPE and conducts regular safety briefings and awareness sessions on site.",
      },
    ],
    projectCategory: "Civil Work",
  },
  mechanical: {
    slug: "mechanical",
    title: "Mechanical Work",
    shortTitle: "Mechanical Work",
    metaTitle: "Mechanical Work & Industrial Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Industrial mechanical installation, fabrication, drilling, utility setup, and maintenance services in Jamshedpur.",
    heroImage: "/images/projects/mechanical-drilling.jpg",
    tagline:
      "Dependable mechanical installation, industrial fabrication, utility setup, and maintenance services.",
    overview:
      "D.S. Construction delivers practical mechanical solutions for industrial and commercial sites in Jamshedpur, covering installations, fabrication, heavy-duty drilling, utility line setup, and ongoing maintenance.",
    scope: [
      "Mechanical Equipment Installation",
      "Industrial Site Mechanical Work",
      "Custom Metal Fabrication",
      "Mechanical Repair & Maintenance",
      "Core Drilling & Utility Setup",
      "Pipeline & Support Structure Work",
    ],
    benefits: [
      "Safety-first execution with PPE and site briefings",
      "Skilled technicians for industrial and commercial environments",
      "Reliable fabrication and installation workmanship",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you handle industrial site mechanical jobs?",
        answer:
          "Yes, we execute mechanical installations, fabrication, drilling, and maintenance work for industrial and commercial sites.",
      },
    ],
    projectCategory: "Mechanical Work",
  },
  decoration: {
    slug: "decoration",
    title: "Interior Decoration",
    shortTitle: "Interior Decoration",
    metaTitle: "Interior Decoration, Wall Covering & Ceilings in Jamshedpur | D.S. Construction",
    metaDescription:
      "Professional wall decoration, marble-pattern wall covering, false ceiling, and interior finishing in Jamshedpur.",
    heroImage: "/images/projects/decoration-door-wall.jpg",
    tagline:
      "Clean, modern wall coverings, false ceilings, LED lighting, and interior finishing for offices and rooms.",
    overview:
      "D.S. Construction transforms offices and residential rooms with durable marble-pattern wall coverings, modular grid false ceilings, recessed LED panel lights, and clean door finishing.",
    scope: [
      "Wall Decoration & Texture Finishes",
      "Marble-Pattern & PVC Wall Coverings",
      "Modular Grid & False Ceiling Work",
      "Door & Surface Finishing",
      "Recessed LED Ceiling Lighting",
      "Office & Room Interior Refurbishment",
    ],
    benefits: [
      "Neat, clean surface preparation and finishing",
      "Modern wall covering and ceiling options",
      "Cost-effective packages tailored to your space",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "What kind of wall decoration and ceiling work do you do?",
        answer:
          "We install marble-pattern and textured wall coverings, modular grid false ceilings with LED panel lights, and complete interior painting and door finishing.",
      },
    ],
    projectCategory: "Decoration Work",
  },
  renovation: {
    slug: "renovation",
    title: "Renovation and Remodeling",
    shortTitle: "Renovation & Remodeling",
    metaTitle: "Building & Office Renovation Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Complete building renovation, office remodeling, floor replacement, and structural upgrades in Jamshedpur.",
    heroImage: "/images/projects/civil-tile-grouting.jpg",
    tagline:
      "Practical renovation and remodeling that turns worn premises into clean, functional spaces.",
    overview:
      "Whether upgrading an older office, re-tiling utility rooms, or remodeling commercial cabins, D.S. Construction coordinates civil repairs, utility updates, and final interior finishes.",
    scope: [
      "Complete Office & Room Remodeling",
      "Floor Tile Removal & Re-Laying",
      "Wall Repair & Paneling",
      "Drainage & Utility Re-Routing",
      "Ceiling & Lighting Modernization",
      "Door & Partition Upgrades",
    ],
    benefits: [
      "Coordinated civil, mechanical, and decoration teams",
      "Clear before-and-after transformation",
      "Minimal disruption to adjacent areas",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Can you renovate an occupied office or building?",
        answer:
          "Yes, we plan phased work and keep work zones demarcated so adjacent areas remain usable.",
      },
    ],
    projectCategory: "Civil Work",
  },
  painting: {
    slug: "painting",
    title: "Painting and Finishing",
    shortTitle: "Painting & Finishing",
    metaTitle: "Painting & Surface Finishing Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Professional interior and exterior painting, wall putty, primer, and texture finishing in Jamshedpur.",
    heroImage: "/images/projects/decoration-door-wall.jpg",
    tagline:
      "Smooth, long-lasting interior and exterior painting with proper surface preparation.",
    overview:
      "Proper surface preparation is the foundation of a clean paint finish. We handle scraping, damp-proofing prep, putty, priming, and final coat application for offices, homes, and industrial buildings.",
    scope: [
      "Interior Wall & Ceiling Painting",
      "Exterior Weather-Coat Painting",
      "Putty & Primer Surface Prep",
      "Door, Window & Metal Painting",
      "Texture & Accent Finishes",
      "Post-Painting Site Cleanup",
    ],
    benefits: [
      "Uniform coverage and crisp edges",
      "Thorough surface prep to prevent peeling",
      "Clean handover with minimal mess",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you include surface preparation and putty before painting?",
        answer:
          "Yes, we inspect walls, repair cracks, apply putty and primer where needed, and then apply final coats.",
      },
    ],
    projectCategory: "Decoration Work",
  },
  maintenance: {
    slug: "maintenance",
    title: "Maintenance Services",
    shortTitle: "Maintenance Services",
    metaTitle: "Civil & Mechanical Maintenance Services in Jamshedpur | D.S. Construction",
    metaDescription:
      "Reliable civil, mechanical, and interior maintenance services for offices and industrial premises in Jamshedpur.",
    heroImage: "/images/projects/civil-front-work.jpg",
    tagline:
      "Prompt repair and preventive upkeep for civil structures, flooring, mechanical fittings, and interiors.",
    overview:
      "D.S. Construction supports commercial offices and industrial sites with timely civil repairs, tile re-grouting, mechanical maintenance, and ceiling/wall upkeep.",
    scope: [
      "Civil & Masonry Repairs",
      "Tile & Grout Maintenance",
      "Mechanical Fitting Servicing",
      "Door Hardware & Closer Repairs",
      "False Ceiling Panel Replacement",
      "Scheduled Preventive Inspections",
    ],
    benefits: [
      "Quick response across Jamshedpur",
      "Multi-trade team for civil, mechanical, and interior issues",
      "Cost-effective upkeep that prevents larger repairs",
    ],
    process: defaultProcess,
    faqs: [
      {
        question: "Do you take one-time repair jobs as well as ongoing maintenance?",
        answer:
          "Yes, you can contact us for single repair tasks or ongoing site maintenance support.",
      },
    ],
    projectCategory: "Civil Work",
  },
};
