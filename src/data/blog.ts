export const blogCategories = [
  "All",
  "Construction Tips",
  "Civil Engineering",
  "Mechanical Work",
  "Interior Decoration",
  "Home Renovation",
  "Construction Safety",
  "Material Guides",
] as const;

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<(typeof blogCategories)[number], "All">;
  publishedAt: string;
  readingTime: string;
  image: string;
  featured?: boolean;
  content: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "essential-checklist-before-starting-building-renovation",
    title: "Essential Checklist Before Starting a Building or Office Renovation",
    excerpt:
      "Planning a civil renovation or office upgrade? Here is a practical checklist covering site inspection, material planning, and budget estimation.",
    category: "Home Renovation",
    publishedAt: "2026-11-10",
    readingTime: "4 min read",
    image: "/images/projects/civil-front-work.jpg",
    featured: true,
    content: [
      "Renovating an office, commercial premise, or home requires careful planning before any civil or decoration work begins. Skipping early site checks often leads to unexpected delays and material waste.",
      "Start with a thorough site inspection. Check existing flooring levels, drainage outlets, wall dampness, and electrical conduits. Addressing moisture or structural cracks before applying new tiles or wall coverings ensures your finish lasts.",
      "Define your scope clearly across Civil, Mechanical, and Decoration work. Separating structural repairs, utility drilling, and final interior finishing helps you schedule teams in the right sequence without rework.",
      "Finally, calculate an approximate budget using your total area in square feet and expected material rates, and keep a small buffer for unforeseen site repairs. You can use our interactive Cost Calculator or request a site visit in Jamshedpur for an accurate quotation.",
    ],
  },
  {
    slug: "worksite-safety-practices-for-construction-and-mechanical-teams",
    title: "Why Daily Site Briefings and PPE Matter on Construction Sites",
    excerpt:
      "How simple daily safety briefings, proper helmets, high-visibility vests, and demarcated work zones prevent worksite incidents.",
    category: "Construction Safety",
    publishedAt: "2026-11-04",
    readingTime: "3 min read",
    image: "/images/team/safety-team-site.jpg",
    content: [
      "Safety on a construction or industrial mechanical site starts before the first tool is picked up. Daily toolbox talks and site briefings align every worker on the day's tasks and potential hazards.",
      "Personal Protective Equipment (PPE) such as safety helmets, high-visibility vests, safety shoes, and eye protection are non-negotiable in active work zones. Proper barricading and safety cones also protect pedestrians and visitors near site frontages.",
      "At D.S. Construction, our team conducts regular site briefings and awareness sessions so that quality workmanship and worker safety always go hand in hand.",
    ],
  },
  {
    slug: "choosing-wall-coverings-and-grid-ceilings-for-offices",
    title: "Choosing Wall Coverings and Grid Ceilings for Modern Offices",
    excerpt:
      "A practical guide to marble-pattern wall coverings, modular grid false ceilings, and recessed LED lighting for commercial interiors.",
    category: "Interior Decoration",
    publishedAt: "2026-10-22",
    readingTime: "4 min read",
    image: "/images/projects/decoration-ceiling-lights.jpg",
    content: [
      "Commercial offices and workspaces need interior finishes that look clean, resist daily wear, and are easy to maintain over time.",
      "Marble-pattern wall coverings offer a refined appearance without the heavy weight or installation time of natural stone slabs. When paired with clean door framing and concealed wiring, they give rooms a crisp, professional look.",
      "Modular grid false ceilings are another practical choice for offices. They conceal overhead ductwork and cabling while allowing easy integration of recessed LED panel lights and quick access for future maintenance.",
    ],
  },
  {
    slug: "floor-tiling-and-grouting-best-practices",
    title: "Floor Tiling and Grouting: Key Steps for a Long-Lasting Floor",
    excerpt:
      "Proper sub-floor preparation, pipe outlet alignment, and precision grouting make the difference between an uneven floor and a durable finish.",
    category: "Civil Engineering",
    publishedAt: "2026-10-12",
    readingTime: "3 min read",
    image: "/images/projects/civil-floor-tiling.jpg",
    content: [
      "A durable tiled floor depends heavily on what happens underneath the tiles. Before laying tiles, the sub-floor must be leveled, cleaned, and checked for slope—especially around drainage and utility pipe outlets.",
      "Using consistent spacers and properly mixed mortar prevents hollow spots that can crack under heavy foot traffic or equipment.",
      "Once tiles are set, thorough grouting seals the joints against moisture and dirt, leaving a clean, uniform surface.",
    ],
  },
  {
    slug: "mechanical-drilling-and-utility-installation-tips",
    title: "Planning Mechanical Drilling and Utility Setup in Existing Premises",
    excerpt:
      "What to check before heavy-duty rotary drilling and mechanical installations inside commercial or industrial buildings.",
    category: "Mechanical Work",
    publishedAt: "2026-10-01",
    readingTime: "3 min read",
    image: "/images/projects/mechanical-drilling.jpg",
    content: [
      "Installing new mechanical equipment, supports, or utility lines inside an existing structure requires careful coordination.",
      "Before drilling into concrete floors or walls, verify the location of existing water lines, electrical conduits, and structural beams.",
      "Using the right rotary hammer drill bit and anchoring hardware ensures mechanical fixtures remain secure under vibration and daily industrial use.",
    ],
  },
];
