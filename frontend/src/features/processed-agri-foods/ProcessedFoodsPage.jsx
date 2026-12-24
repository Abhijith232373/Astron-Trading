import { IMAGES } from '../../assets/assets'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { PROCESSED_FOODS_PRODUCTS } from './processedFoodsData'

export function ProcessedFoodsPage() {
  return (
    <CategoryPageLayout
      seoTitle="Processed & Agri Foods — ASTRON TRADING CO"
      seoDescription="Selected processed foods and agricultural commodities for global trade by Astron Trading Co."
      activeProductKey="agrifoods"
      heroImage={IMAGES.heroAgriFoods}
      heroAlt="Rice, grains, and pulses in wooden bowls with a sunlit farm field behind"
      breadcrumbLabel="Processed & Agri Foods"
      title="Processed & Agri Foods"
      subtitle="Selected processed foods and agricultural commodities for global trade."
      primaryCtaLabel="Request a Quote"
      secondaryCtaLabel="Contact Us"
      secondaryCtaHref="#enquiry"
      gridSubtitle="Nine staple grain, pantry, and processed food lines graded and packed for wholesale and retail export."
      products={PROCESSED_FOODS_PRODUCTS}
      enquiryHeading="Request a Food Products Quote"
      enquiryDescription="Share your required commodity, grade, packaging format, and destination port. Our export desk will respond with availability and container pricing."
      selectLabel="Product Line"
      selectPlaceholder="Select food category"
      destinationPlaceholder="e.g. Rotterdam, 1x20ft FCL"
      categoryGroup="agrifoods"
    />
  )
}
