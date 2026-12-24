import { IMAGES } from '../../assets/assets'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { DOSAGE_FORMS, NUTRITION_PRODUCTS } from './nutritionData'

export function NutritionPage() {
  const dosageAndPackagingSection = (
    <section className="bg-surface py-4xl">
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
        <div className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-primary">Available Dosage Forms</h2>
          <div className="flex flex-wrap items-center gap-sm">
            {DOSAGE_FORMS.map((form) => (
              <span
                key={form}
                className="px-lg py-sm rounded-full bg-surface-alt border border-outline-variant/60 text-primary font-label text-label-md"
              >
                {form}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface-container rounded-lg p-xl border border-outline-variant/60 flex flex-col sm:flex-row items-start gap-md">
          <div className="w-11 h-11 rounded-lg bg-primary-tint text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              inventory_2
            </span>
          </div>
          <div className="flex flex-col gap-xs">
            <h3 className="font-title text-title-lg text-primary">Packaging and Private Label</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Packaging and private-label possibilities, subject to product and market
              requirements. Export documentation and destination-market compliance are confirmed
              product by product and shipment by shipment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )

  return (
    <CategoryPageLayout
      seoTitle="Nutrition & Healthcare — ASTRON TRADING CO"
      seoDescription="Nutraceutical and wellness products for evolving consumer needs, supplied for international markets by Astron Trading Co."
      activeProductKey="nutrition"
      heroImage={IMAGES.heroNutrition}
      heroAlt="Supplement bottles, capsules, and green botanical leaves in a clean laboratory setting"
      heroOverlayClass="bg-primary/75"
      breadcrumbLabel="Nutrition & Healthcare"
      title="Nutrition & Healthcare"
      subtitle="Nutraceutical and wellness products for evolving consumer needs, supplied for international markets."
      primaryCtaLabel="Request a Quote"
      secondaryCtaLabel="Contact Us"
      secondaryCtaHref="#enquiry"
      gridSubtitle="Nine nutraceutical and wellness lines supplied in bulk and retail-ready formats for global distribution."
      products={NUTRITION_PRODUCTS}
      afterGridSection={dosageAndPackagingSection}
      enquiryHeading="Request a Nutrition Products Quote"
      enquiryDescription="Share your target product line, dosage form, packaging format, and destination market. Our export desk will respond with availability and quotation details."
      selectLabel="Product Line"
      selectPlaceholder="Select nutrition category"
      destinationLabel="Destination Market / Volume"
      destinationPlaceholder="e.g. UAE, 5,000 bottles / MOQ"
      categoryGroup="nutrition"
    />
  )
}
