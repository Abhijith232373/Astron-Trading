import { IMAGES } from '../../assets/assets'

export const QUICK_LINKS = [
  {
    href: '#cat-steel',
    icon: 'precision_manufacturing',
    title: 'Steel Straps',
    subtitle: 'High-tensile bundling',
  },
  {
    href: '#cat-fertilizers',
    icon: 'eco',
    title: 'Fertilizers',
    subtitle: 'Crop nutrition inputs',
  },
  {
    href: '#cat-nutrition',
    icon: 'medication',
    title: 'Nutrition and Healthcare',
    subtitle: 'Nutraceuticals & wellness',
  },
  {
    href: '#cat-seafood',
    icon: 'restaurant',
    title: 'Food and Agri Products',
    subtitle: 'Seafood, spices & grains',
  },
]

export const PRODUCT_PORTFOLIO = [
  {
    id: 'cat-steel',
    title: 'High Tensile Steel Straps',
    description: 'Industrial-grade strapping for secure bundling and transport.',
    image: IMAGES.prodSteelStraps,
    alt: 'High tensile steel strapping coils',
    tags: ['High strength', 'Durable', 'Reliable performance'],
    route: '/steel-straps',
  },
  {
    id: 'cat-fertilizers',
    title: 'Fertilizers & Agri Inputs',
    description: 'Agricultural inputs supporting crop nutrition and productivity.',
    image: IMAGES.prodFertilizers,
    alt: 'Fertilizer granules in export sacks',
    tags: ['Urea', 'DAP and NPK', 'Organic and bio-fertilizers', 'Micronutrients'],
    route: '/fertilizers-agri-inputs',
  },
  {
    id: 'cat-nutrition',
    title: 'Nutrition & Healthcare',
    description: 'Nutraceutical and wellness products for evolving consumer needs.',
    image: IMAGES.prodNutrition,
    alt: 'Nutraceutical bottles, tablets and capsules',
    tags: ['Vitamins and minerals', 'Sports nutrition', 'Immunity support', 'Tablets and capsules'],
    route: '/nutrition-healthcare',
  },
  {
    id: 'cat-seafood',
    title: 'Sea & Aquatic Foods',
    description: 'Seafood and aquatic products handled with care across the supply chain.',
    image: IMAGES.prodSeafood,
    alt: 'Fresh shrimp and fish fillets on crushed ice',
    tags: ['Shrimp', 'Fish and fillets', 'Crab', 'Squid', 'Frozen and value-added'],
    route: '/sea-aquatic-foods',
  },
  {
    id: 'cat-horticulture',
    title: 'Horticultural Products',
    description: 'Dry fruits, spices and fruit products sourced from growing regions.',
    image: IMAGES.prodHorticulture,
    alt: 'Almonds, cashews, cardamom, black pepper and turmeric',
    tags: ['Almonds and cashews', 'Cardamom', 'Black pepper', 'Turmeric'],
    route: '/horticultural-products',
  },
  {
    id: 'cat-agrifoods',
    title: 'Processed & Agri Foods',
    description: 'Selected processed foods and agricultural commodities for global trade.',
    image: IMAGES.prodAgriFoods,
    alt: 'Basmati rice, pulses, lentils and edible oils',
    tags: ['Rice', 'Pulses', 'Edible oils', 'Pickles and ready-to-eat'],
    route: '/processed-agri-foods',
  },
]

export const MOSAIC_IMAGES = [
  { src: IMAGES.prodSteelStraps, alt: 'Steel strapping coils' },
  { src: IMAGES.prodFertilizers, alt: 'Fertilizer sacks' },
  { src: IMAGES.prodSeafood, alt: 'Fresh seafood on ice' },
  { src: IMAGES.prodHorticulture, alt: 'Dry fruits and spices' },
  { src: IMAGES.prodAgriFoods, alt: 'Rice and grains' },
  { src: IMAGES.mosaicContainers, alt: 'Stacked shipping containers' },
  { src: IMAGES.aboutPortShip, alt: 'Port gantry cranes and vessel' },
  { src: IMAGES.mosaicCargoPlane, alt: 'Cargo freighter aircraft' },
]

export const PACKAGING_QUALITY_CARDS = [
  {
    icon: 'fact_check',
    title: 'Inspection',
    description: 'Quality checks before dispatch',
  },
  {
    icon: 'inventory_2',
    title: 'Protective Packing',
    description: 'Packing chosen for the product and journey',
  },
  {
    icon: 'description',
    title: 'Labelling and Documents',
    description: 'Correct labelling and export paperwork',
  },
  {
    icon: 'sell',
    title: 'Custom and Private Label',
    description: 'Packaging options on request, subject to product and market requirements',
  },
]

export const WHY_CHOOSE_US = [
  {
    icon: 'verified',
    title: 'Consistent Quality',
    description: 'Pre-shipment checks and specification alignment on every consignment.',
  },
  {
    icon: 'schedule',
    title: 'Reliable Supply',
    description: 'Coordinated sourcing schedules built to keep your supply chain moving.',
  },
  {
    icon: 'language',
    title: 'Global Reach',
    description: 'Seamless sea and air freight coordination to international destination ports.',
  },
  {
    icon: 'category',
    title: 'Diverse Product Range',
    description: 'Six specialized export verticals managed under one accountable partner.',
  },
  {
    icon: 'spa',
    title: 'Sustainable Sourcing',
    description: 'Responsible procurement directly from established Indian producing regions.',
  },
  {
    icon: 'support_agent',
    title: 'Customer-Centric Service',
    description: 'Responsive communication from initial enquiry through final delivery.',
  },
]

export const HOW_WE_WORK = [
  {
    icon: 'mail',
    title: 'Enquiry',
    description:
      'Share your product requirements, target quantities, packaging needs, and destination port.',
  },
  {
    icon: 'fact_check',
    title: 'Sourcing and Quality Check',
    description:
      'We coordinate with vetted Indian producers and verify batch quality against your specifications.',
  },
  {
    icon: 'inventory_2',
    title: 'Documentation and Packing',
    description:
      'Export-grade packaging, customs clearance paperwork, and destination compliance documentation.',
  },
  {
    icon: 'local_shipping',
    title: 'Shipment and Delivery',
    description:
      'Reliable container or air cargo dispatch with clear tracking through to final delivery.',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'What products do you export?',
    answer:
      'We export across six core categories: High Tensile Steel Straps, Fertilizers & Agri Inputs, Nutrition & Healthcare products, Sea & Aquatic Foods, Horticultural Products (dry fruits, spices, and fruit products), and Processed & Agri Foods including rice, pulses, and edible oils.',
  },
  {
    question: 'Can I get samples?',
    answer:
      'Yes. We arrange product samples for quality evaluation prior to bulk orders, subject to product category and destination import regulations.',
  },
  {
    question: 'Do you support private labelling and custom packaging?',
    answer:
      'Yes, we coordinate private-label branding and custom export packaging formats—including retail packs, bulk sacks, and palletized containers—according to your market requirements.',
  },
  {
    question: 'Which documents do you provide for export?',
    answer:
      'We provide complete standard export documentation including Commercial Invoice, Packing List, Bill of Lading or Airway Bill, Certificate of Origin, and category-specific phytosanitary or inspection certificates.',
  },
  {
    question: 'How do I request a quotation?',
    answer:
      'Use the enquiry form below or message us directly on WhatsApp with your product category, approximate order volume, and destination port. Our team responds promptly with pricing and lead times.',
  },
]
