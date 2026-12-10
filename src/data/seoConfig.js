export const ROUTE_SEO = {
  '/': {
    title: 'Coorg Ply Industries | Calibrated Plywood, Marine IS:710 & Veneers',
    description:
      'Coorg Ply Industries (Est. 1958, Virajpet, Kodagu) crafts ISO 9001:2015 certified IS:303 MR/BWR, IS:710 BWP Marine, ±0.2mm Calibrated Plywood, Block Boards, Flush Doors & Decorative Veneers.',
    keywords:
      'Coorg Ply, calibrated plywood, marine plywood IS 710, Gurjan face plywood, Neem wood plywood, Kodagu plywood manufacturer',
    image: '/hero_plywood.jpeg',
  },
  '/story': {
    title: 'Our Story & Heritage Since 1958 | Coorg Ply Industries',
    description:
      'Discover the legacy of Coorg Ply Industries (Hi Tech Wood Industries), founded by Mr. A. A. Chandy in Kodagu — combining ethical timber sourcing with modern calibrated plywood manufacturing.',
    keywords:
      'Coorg Ply story, Hi Tech Wood Industries, A A Chandy, Virajpet plywood heritage, Kodagu wood industry',
    image: '/sawmill_woodmizer.jpg',
  },
  '/products': {
    title: 'Plywood Grades, Veneers, Block Boards & Doors | Coorg Ply',
    description:
      'Explore Coorg Ply’s full 2026 range: MR Grade Crystal, BWR Grade Diamond, BWP Grade Platinum (IS:710), Calibrated Plywood (±0.2mm), Film Face Shuttering, Decorative Veneers, Block Boards & Flush Doors.',
    keywords:
      'MR Crystal plywood, BWR Diamond plywood, BWP Platinum IS 710, calibrated plywood, film face shuttering, decorative veneers, flush doors IS 2202, block boards IS 1659',
    image: '/finished_showcase.webp',
  },
  '/manufacturing': {
    title: '10-Stage Plywood Manufacturing Process | Coorg Ply Industries',
    description:
      'See how Coorg Ply manufactures precision plywood across 10 controlled stages — from timber selection, rotary veneer peeling, kiln drying, and cross-lamination to hydraulic hot pressing and ±0.2mm calibration.',
    keywords:
      'plywood manufacturing process, rotary veneer peeling, hot pressing plywood, calibrated plywood factory Virajpet',
    image: '/manufacturing_facility.webp',
  },
  '/technical-specs': {
    title: 'Technical Specifications & 2026 Rate Card | Coorg Ply',
    description:
      'View Coorg Ply’s 2026 brochure price list (6mm–25mm), IS:303 & IS:710 compliance, Film Face Shuttering rates (25/30/34 KG), ±0.2mm calibration tolerance, and 25-year guarantee terms.',
    keywords:
      'Coorg Ply price list, plywood technical specs, IS 303 IS 710 rate card, calibrated plywood thickness 6mm to 25mm, IS 4990 shuttering',
    image: '/quality_grade.png',
  },
  '/careers': {
    title: 'Careers at Coorg Ply Industries | Join Our Virajpet Team',
    description:
      'Build your career with Coorg Ply Industries in Virajpet, Kodagu across sales, marketing, plant QA/QC, manufacturing operations, timber procurement, and administration.',
    keywords:
      'Coorg Ply careers, plywood factory jobs Virajpet, Kodagu jobs, timber QA QC jobs',
    image: '/team/member-1.jpg',
  },
  '/contact': {
    title: 'Contact Coorg Ply Industries | Quotes, Sample Kits & Factory HQ',
    description:
      'Contact Coorg Ply Industries at Madikeri–Virajpet Rd, Kadanur, Virajpet, Karnataka 571218. Request plywood quotes, IS:303/IS:710 guidance, or sample kits via inquiry form, phone, or WhatsApp.',
    keywords:
      'contact Coorg Ply, plywood quote Karnataka, Coorg Ply Virajpet address, plywood dealer inquiry',
    image: '/hero_plywood.jpeg',
  },
};

export function getProductSeo(product) {
  return {
    title: `${product.name} (${product.standard}) | Coorg Ply Industries`,
    description: `${product.name} — ${product.face} (${product.thickness}, ${product.priceRange}/sq.ft). ${product.summary} Ideal for ${product.applications.toLowerCase()}.`,
    keywords: `${product.name}, ${product.grade} grade plywood, ${product.standard}, ${product.face}, Coorg Ply`,
    image: product.image || '/hero_plywood.jpeg',
  };
}
