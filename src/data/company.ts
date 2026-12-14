// ============================================================
// D.S. Construction - Company Data
// ============================================================

export const company = {
  name: "D.S. Construction",
  shortName: "D.S. Construction",
  tagline: "Building Quality. Delivering Excellence.",
  subtitle:
    "Professional Civil, Mechanical & Decoration Work with Quality, Safety and Reliability.",
  description:
    "D.S. Construction is a trusted construction company based in Jamshedpur, Jharkhand, India, providing civil construction, mechanical work, interior decoration, renovation, and maintenance services with quality, safety, and reliability.",

  // Official Contact Information
  contact: {
    person: "Kaushik Kumar Pramanik",
    phone: ["+91 8093882705", "+91 9431117554"],
    whatsapp: "918093882705",
    email: "kaushik.dsconstruction@gmail.com",
    address: "Jamshedpur, Jharkhand, India",
    fullAddress: "H. No. 98, Lane No 5, Parsudih, Agrico, Jamshedpur, Jharkhand 831009, India",
    city: "Jamshedpur",
    state: "Jharkhand",
    country: "India",
    pincode: "831009",
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    google_reviews: "",
  },
} as const;

export const services = [
  {
    id: "civil",
    title: "Civil Construction",
    shortTitle: "Civil Construction",
    icon: "Building2",
    description:
      "Site development, structural concrete work, masonry, flooring, and complete civil execution.",
    features: [
      "Structural & Foundation Work",
      "Masonry & Concrete Work",
      "Floor Tiling & Paving",
      "Site Planning & Execution",
    ],
    image: "/images/projects/civil-front-work.jpg",
  },
  {
    id: "residential",
    title: "Residential Construction",
    shortTitle: "Residential",
    icon: "Home",
    description:
      "End-to-end residential building construction, extensions, and home structural upgrades.",
    features: [
      "New Home Construction",
      "Floor & Room Extensions",
      "Waterproofing & Tiling",
      "Exterior & Boundary Work",
    ],
    image: "/images/projects/civil-floor-tiling.jpg",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    shortTitle: "Commercial",
    icon: "Briefcase",
    description:
      "Offices, showrooms, cabins, and commercial premises built for durability and clean presentation.",
    features: [
      "Office & Cabin Fit-Outs",
      "Modular Frontage & Framing",
      "Commercial Flooring",
      "Utility & Lighting Setup",
    ],
    image: "/images/projects/decoration-ceiling-lights.jpg",
  },
  {
    id: "industrial",
    title: "Industrial Construction",
    shortTitle: "Industrial",
    icon: "Factory",
    description:
      "Industrial sheds, plant utility civil pads, and safety-compliant site infrastructure.",
    features: [
      "Industrial Shed & Frontage",
      "Heavy-Duty Flooring",
      "Safety Zone Demarcation",
      "Site Briefing Compliance",
    ],
    image: "/images/team/safety-team-site.jpg",
  },
  {
    id: "mechanical",
    title: "Mechanical Work",
    shortTitle: "Mechanical Work",
    icon: "Wrench",
    description:
      "Mechanical installations, industrial fabrication, heavy-duty drilling, and utility setup.",
    features: [
      "Mechanical Installation",
      "Industrial Fabrication",
      "Core & Rotary Drilling",
      "Pipeline & Support Work",
    ],
    image: "/images/projects/mechanical-drilling.jpg",
  },
  {
    id: "decoration",
    title: "Interior Decoration",
    shortTitle: "Interior Decoration",
    icon: "Paintbrush",
    description:
      "Marble-pattern wall coverings, grid false ceilings, LED lighting, and modern room finishes.",
    features: [
      "Wall Coverings & Paneling",
      "Modular Grid Ceilings",
      "Door & Trim Finishing",
      "Office Interior Styling",
    ],
    image: "/images/projects/decoration-door-wall.jpg",
  },
  {
    id: "renovation",
    title: "Renovation and Remodeling",
    shortTitle: "Renovation",
    icon: "Hammer",
    description:
      "Upgrading existing offices, rooms, and buildings with modern layouts, flooring, and finishes.",
    features: [
      "Complete Space Remodeling",
      "Tile & Floor Replacement",
      "Partition & Layout Changes",
      "Structural Strengthening",
    ],
    image: "/images/projects/civil-tile-grouting.jpg",
  },
  {
    id: "painting",
    title: "Painting and Finishing",
    shortTitle: "Painting",
    icon: "PaintBucket",
    description:
      "Clean interior and exterior painting, surface preparation, putty, primer, and texture finishes.",
    features: [
      "Surface Prep & Putty",
      "Interior & Exterior Painting",
      "Textured Wall Finishes",
      "Protective Coatings",
    ],
    image: "/images/projects/decoration-door-wall.jpg",
  },
  {
    id: "maintenance",
    title: "Maintenance Services",
    shortTitle: "Maintenance",
    icon: "Settings",
    description:
      "Ongoing civil, mechanical, and interior repair and upkeep for commercial and industrial sites.",
    features: [
      "Civil Repair & Grouting",
      "Mechanical Upkeep",
      "Ceiling & Panel Servicing",
      "Preventive Site Checks",
    ],
    image: "/images/projects/civil-front-work.jpg",
  },
] as const;

export const whyChooseUs = [
  {
    icon: "ShieldCheck",
    title: "Quality Materials",
    description:
      "We use carefully selected, high-quality materials to ensure durability and long-lasting results in every project.",
  },
  {
    icon: "Users",
    title: "Experienced Workforce",
    description:
      "Our skilled team of professionals brings expertise and dedication to deliver outstanding construction work.",
  },
  {
    icon: "Clock",
    title: "On-Time Delivery",
    description:
      "We plan and execute projects efficiently to meet deadlines and deliver results on schedule.",
  },
  {
    icon: "IndianRupee",
    title: "Affordable Pricing",
    description:
      "We offer competitive and transparent pricing without compromising on quality or workmanship.",
  },
] as const;

export const projectCategories = [
  "All",
  "Civil Work",
  "Mechanical Work",
  "Decoration Work",
] as const;

export const projects = [
  {
    id: 1,
    slug: "premises-front-paving-work",
    title: "Premises Front & Paving Work",
    category: "Civil Work",
    constructionType: "Commercial / Site Frontage",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Interlocking paver courtyard, site frontage paneling, and safety demarcation",
    image: "/images/projects/civil-front-work.jpg",
    description: "Paved front courtyard with safety cones and paneled site frontage.",
    details:
      "Complete premises frontage work featuring modular blue-and-white paneled facade framing, interlocking brick courtyard paving, and demarcated safety cones for controlled site access.",
  },
  {
    id: 2,
    slug: "floor-tiling-pipe-setup",
    title: "Floor Tiling & Pipe Setup",
    category: "Civil Work",
    constructionType: "Interior Civil & Utility",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Sub-floor leveling, utility pipe outlet alignment, and stone tile laying",
    image: "/images/projects/civil-floor-tiling.jpg",
    beforeImage: "/images/projects/civil-floor-tiling.jpg",
    afterImage: "/images/projects/civil-tile-grouting.jpg",
    description: "Interior floor tile laying and utility pipe outlet preparation.",
    details:
      "Interior floor preparation with aligned utility pipe outlets along the perimeter walls, followed by precision stone tile laying and level checking.",
  },
  {
    id: 3,
    slug: "tile-grouting-finishing",
    title: "Tile Grouting & Finishing",
    category: "Civil Work",
    constructionType: "Floor Finishing",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Joint grouting, floor leveling, and drainage collar sealing",
    image: "/images/projects/civil-tile-grouting.jpg",
    beforeImage: "/images/projects/civil-floor-tiling.jpg",
    afterImage: "/images/projects/civil-tile-grouting.jpg",
    description: "Precision tile grouting and floor leveling by our civil team.",
    details:
      "Thorough mortar grouting across tiled utility rooms, ensuring sealed joints around drainage outlets and a uniform, durable floor surface.",
  },
  {
    id: 4,
    slug: "rotary-drilling-utility-work",
    title: "Rotary Drilling & Utility Work",
    category: "Mechanical Work",
    constructionType: "Mechanical Installation",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Heavy-duty rotary hammer drilling and mechanical utility mounting",
    image: "/images/projects/mechanical-drilling.jpg",
    description: "Heavy-duty drilling and mechanical installation at site.",
    details:
      "On-site mechanical drilling into concrete flooring and wall junctions for utility routing, equipment anchoring, and industrial fitting support.",
  },
  {
    id: 5,
    slug: "marble-wall-covering-door",
    title: "Marble Wall Covering & Door",
    category: "Decoration Work",
    constructionType: "Interior Decoration",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Marble-pattern wall paneling, door finishing, and electrical switch integration",
    image: "/images/projects/decoration-door-wall.jpg",
    beforeImage: "/images/projects/civil-floor-tiling.jpg",
    afterImage: "/images/projects/decoration-door-wall.jpg",
    description: "Marble-finish wall covering and door finishing work.",
    details:
      "Clean interior wall covering in a marble-vein finish paired with matching door paneling, vision-panel frame, door closer installation, and surface-mounted electrical conduit.",
  },
  {
    id: 6,
    slug: "grid-ceiling-led-panel-lights",
    title: "Grid Ceiling & LED Panel Lights",
    category: "Decoration Work",
    constructionType: "Office Interior Finishing",
    completionStatus: "Completed",
    location: "Jamshedpur, Jharkhand",
    scope: "Modular grid false ceiling, recessed LED panel lights, and AC wall finishing",
    image: "/images/projects/decoration-ceiling-lights.jpg",
    beforeImage: "/images/projects/civil-floor-tiling.jpg",
    afterImage: "/images/projects/decoration-ceiling-lights.jpg",
    description: "Modular grid false ceiling with recessed LED panel lighting.",
    details:
      "Complete office interior ceiling upgrade featuring a suspended modular grid false ceiling, recessed LED panel lighting, and coordinated marble-pattern wall finishes.",
  },
] as const;

export const teamImages = [
  {
    src: "/images/team/safety-team-site.jpg",
    alt: "D.S. Construction team in safety helmets and high-visibility vests at industrial site",
    caption: "Industrial site safety & team briefing",
  },
  {
    src: "/images/projects/civil-front-work.jpg",
    alt: "Site safety cones and demarcated work zone",
    caption: "Demarcated site safety zone",
  },
  {
    src: "/images/projects/mechanical-drilling.jpg",
    alt: "Workers executing mechanical drilling on site",
    caption: "On-site mechanical execution",
  },
] as const;
