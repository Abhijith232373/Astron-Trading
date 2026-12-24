import { IMAGES } from '../../assets/assets'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { SEAFOOD_PRODUCTS } from './seafoodData'

export function SeaAquaticFoodsPage() {
  return (
    <CategoryPageLayout
      seoTitle="Sea & Aquatic Foods — ASTRON TRADING CO"
      seoDescription="Export-grade fresh, chilled, IQF, and value-added seafood and aquatic products from Indian coastal hubs by Astron Trading Co."
      activeProductKey="seafood"
      heroImage={IMAGES.heroSeafood}
      heroAlt="Cold-chain seafood export facility and coastal port"
      breadcrumbLabel="Sea & Aquatic Foods"
      title="Sea & Aquatic Foods"
      subtitle="Seafood and aquatic products handled with care across the supply chain—sourced from Indian coastal hubs with strict temperature control and export-ready packaging."
      gridSubtitle="Nine specialized marine and aquaculture lines available in fresh, chilled, IQF, and custom export packs."
      products={SEAFOOD_PRODUCTS}
      enquiryHeading="Request a Sea & Aquatic Foods Quote"
      enquiryDescription="Specify your preferred species, grade, glazing, and destination port. Our export desk will respond with availability and container pricing."
      selectLabel="Product Line"
      selectPlaceholder="Select seafood category"
      destinationPlaceholder="e.g. Jebel Ali, 1x40ft Reefer"
      categoryGroup="seafood"
    />
  )
}
