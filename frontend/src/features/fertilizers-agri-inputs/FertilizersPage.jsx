import { IMAGES } from '../../assets/assets'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { FERTILIZERS_PRODUCTS } from './fertilizersData'

export function FertilizersPage() {
  return (
    <CategoryPageLayout
      seoTitle="Fertilizers & Agri Inputs — ASTRON TRADING CO"
      seoDescription="Agricultural inputs supporting crop nutrition and productivity. Urea, DAP, MOP, NPK, organic fertilizers, micronutrients, and crop protection by Astron Trading Co."
      activeProductKey="fertilizers"
      heroImage={IMAGES.heroFertilizers}
      heroAlt="Green agricultural crop fields with fertilizer sacks in the foreground"
      breadcrumbLabel="Fertilizers & Agri Inputs"
      title="Fertilizers & Agri Inputs"
      subtitle="Agricultural inputs supporting crop nutrition and productivity."
      primaryCtaLabel="Request a Quote"
      secondaryCtaLabel="Contact Us"
      secondaryCtaHref="#enquiry"
      gridSubtitle="Nine agricultural nutrition and crop protection lines supplied in export-ready bags, bulk packs, and custom formulations."
      products={FERTILIZERS_PRODUCTS}
      gridFooterNote="Seeds and seed treatment products also available on request."
      enquiryHeading="Request a Fertilizer Quote"
      enquiryDescription="Specify your required grade, bag size, volume, and destination port. Our agricultural export desk will respond with availability and container pricing."
      selectLabel="Product Line"
      selectPlaceholder="Select fertilizer or agri input"
      destinationPlaceholder="e.g. Mombasa, 2x20ft FCL"
      categoryGroup="fertilizers"
    />
  )
}
