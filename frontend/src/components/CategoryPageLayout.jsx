import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { EnquiryStrip } from './EnquiryStrip'
import { PageMeta } from './PageMeta'

export function CategoryPageLayout({
  seoTitle,
  seoDescription,
  activeProductKey,
  heroImage,
  heroAlt,
  heroOverlayClass = 'bg-primary/85',
  breadcrumbLabel,
  title,
  subtitle,
  primaryCtaLabel = 'Enquire About This Category',
  secondaryCtaLabel = 'Browse Range',
  secondaryCtaHref = '#products-grid',
  gridSubtitle,
  products,
  gridExtra,
  gridFooterNote,
  afterGridSection,
  enquiryHeading,
  enquiryDescription,
  selectLabel,
  selectPlaceholder,
  destinationLabel = 'Destination Port / Volume',
  destinationPlaceholder,
  categoryGroup,
  customEnquirySection,
  onSelectProduct,
}) {
  const [selectedProduct, setSelectedProduct] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  function handleEnquireClick(productTitle) {
    if (onSelectProduct) {
      onSelectProduct(productTitle)
    } else {
      setSelectedProduct(productTitle)
    }
    const el = document.getElementById('enquiry')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  function showToast(network) {
    setToastMsg(`${network} profile link will be connected soon.`)
    setTimeout(() => setToastMsg(''), 3000)
  }

  return (
    <>
      <PageMeta title={seoTitle} description={seoDescription} />
      <Navbar activeKey="products" quoteHref="#enquiry" />

      <main className="flex-1">
        {/* CATEGORY HERO WITH NAVY OVERLAY */}
        <section className="relative bg-primary overflow-hidden">
          <img
            src={heroImage}
            alt={heroAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${heroOverlayClass}`} />
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-primary/55 to-transparent pointer-events-none z-[5]" />

          <div className="relative z-10 max-w-[1680px] mx-auto px-lg lg:px-xl pt-32 pb-4xl lg:pt-36 lg:pb-5xl">
            <div className="grid grid-cols-12 gap-lg">
              <div className="col-span-12 lg:col-span-9 flex flex-col gap-md">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs text-on-primary/80">
                  <Link
                    to="/#home"
                    className="font-label text-label-md hover:text-gold-accent transition-colors duration-state-change"
                  >
                    Home
                  </Link>
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    chevron_right
                  </span>
                  <Link
                    to="/#products"
                    className="font-label text-label-md hover:text-gold-accent transition-colors duration-state-change"
                  >
                    Products
                  </Link>
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    chevron_right
                  </span>
                  <span className="font-label text-label-md text-on-primary">{breadcrumbLabel}</span>
                </nav>

                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                  {title}
                </h1>
                <p className="font-body text-body-lg text-on-primary/90 max-w-prose text-pretty">
                  {subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-md pt-sm">
                  <a
                    href="#enquiry"
                    className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover transition-colors duration-state-change ease-state-change shadow-md"
                  >
                    <span className="font-label text-label-lg">{primaryCtaLabel}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-on-primary text-on-primary hover:bg-surface/10 transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg">{secondaryCtaLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT CARDS GRID */}
        <section id="products-grid" className="bg-surface-alt py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="max-w-2xl flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                Export Product Range
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {gridSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {products.map((item) => (
                <article
                  key={item.title}
                  className="bg-surface rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col h-full transition-transform duration-state-change ease-state-change hover:-translate-y-xs"
                >
                  <img src={item.image} alt={item.alt} className="w-full h-56 object-cover" />
                  <div className="p-lg flex flex-col flex-1 gap-md">
                    <header className="flex flex-col gap-xs">
                      <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </header>
                    <div className="flex flex-wrap gap-sm mt-auto">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-md py-xs rounded-full bg-surface-alt text-primary font-label text-label-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <footer className="pt-md border-t border-outline-variant/50">
                      <button
                        type="button"
                        onClick={() => handleEnquireClick(item.title)}
                        className="inline-flex items-center gap-xs text-primary font-label text-label-md hover:underline cursor-pointer"
                      >
                        <span>Enquire</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              ))}
            </div>

            {gridExtra}

            {gridFooterNote && (
              <p className="font-body text-body-md text-primary font-medium text-center pt-sm">
                {gridFooterNote}
              </p>
            )}
          </div>
        </section>

        {afterGridSection}

        {customEnquirySection || (
          <EnquiryStrip
            heading={enquiryHeading}
            description={enquiryDescription}
            selectLabel={selectLabel}
            selectPlaceholder={selectPlaceholder}
            options={products.map((p) => p.title)}
            destinationLabel={destinationLabel}
            destinationPlaceholder={destinationPlaceholder}
            selectedProduct={selectedProduct}
            onProductChange={setSelectedProduct}
            categoryGroup={categoryGroup}
          />
        )}
      </main>

      <Footer activeProduct={activeProductKey} onSocialClick={showToast} />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-lg left-lg z-50 bg-primary text-on-primary px-lg py-md rounded shadow-lg"
        >
          <span className="font-body text-body-sm">{toastMsg}</span>
        </div>
      )}
    </>
  )
}
