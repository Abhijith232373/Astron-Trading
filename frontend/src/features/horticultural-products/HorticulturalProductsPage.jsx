import { IMAGES } from '../../assets/assets'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { HORTICULTURE_PRODUCTS } from './horticultureData'

export function HorticulturalProductsPage() {
  return (
    <CategoryPageLayout
      seoTitle="Horticultural Products — ASTRON TRADING CO"
      seoDescription="Export-grade dry fruits, whole spices, and aromatic seeds from established Indian growing regions by Astron Trading Co."
      activeProductKey="horticulture"
      heroImage={IMAGES.heroHorticulture}
      heroAlt="Indian spices and dry fruits export grading warehouse"
      breadcrumbLabel="Horticultural Products"
      title="Horticultural Products"
      subtitle="Dry fruits, whole spices, and aromatic seeds sourced directly from established Indian growing regions with machine-cleaned grading and moisture-controlled export packaging."
      gridSubtitle="Fifteen dry fruit, whole spice, and seed varieties graded for international wholesale, retail, and food processing buyers."
      products={HORTICULTURE_PRODUCTS}
      enquiryHeading="Request a Horticultural Products Quote"
      enquiryDescription="Share your target dry fruit, spice, or seed grade, pack size, and destination port. Our Hyderabad trade desk will reply promptly with FOB/CIF pricing."
      selectLabel="Product Item"
      selectPlaceholder="Select horticultural item"
      destinationPlaceholder="e.g. Rotterdam, 1x20ft FCL"
      categoryGroup="horticulture"
    />
  )
}
