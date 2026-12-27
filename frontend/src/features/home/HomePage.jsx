import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../../assets/assets'
import { COMPANY } from '../../config/company'
import { Navbar } from '../../components/Navbar'
import { Footer } from '../../components/Footer'
import { PageMeta } from '../../components/PageMeta'
import { ContactSection } from './ContactSection'
import {
  FAQ_ITEMS,
  HOW_WE_WORK,
  MOSAIC_IMAGES,
  PACKAGING_QUALITY_CARDS,
  PRODUCT_PORTFOLIO,
  QUICK_LINKS,
  WHY_CHOOSE_US,
} from './homeData'

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  function handleSelectCategory(categoryTitle) {
    setSelectedCategory(categoryTitle)
    const el = document.getElementById('contact')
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
      <PageMeta
        title="ASTRON TRADING CO — One World, One Standard"
        description="Astron Trading Co is a diversified export and international trading company based in Hyderabad, India delivering steel straps, fertilizers, nutrition, seafood, horticultural products, and agri foods."
      />
      <Navbar activeKey="home" quoteHref="/#contact" />

      <main className="flex-1">
        {/* 2. HERO SECTION + OVERLAPPING QUICK LINKS STRIP */}
        <section id="home" className="relative bg-primary">
          <div className="relative overflow-hidden">
            <img
              src={IMAGES.heroPortLogistics}
              alt="International container port with cargo ships and gantry cranes"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/80" />
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-primary/55 to-transparent pointer-events-none z-[5]" />

            <svg
              className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
              viewBox="0 0 1440 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M120 420 Q 480 140 880 300 T 1340 160"
                stroke="#EEF4FB"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <path
                d="M220 180 Q 640 380 1080 140"
                stroke="#F5A623"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              <circle cx="880" cy="300" r="4" fill="#F5A623" />
              <circle cx="480" cy="215" r="3" fill="#FFFFFF" />
              <circle cx="1080" cy="140" r="4" fill="#F5A623" />
            </svg>

            <div className="relative z-10 max-w-[1680px] mx-auto px-lg lg:px-xl pt-32 pb-5xl lg:pt-36 lg:pb-5xl">
              <div className="grid grid-cols-12 gap-lg">
                <div className="col-span-12 lg:col-span-9 flex flex-col gap-lg">
                  <p className="font-label text-label-md text-gold-accent uppercase tracking-widest">
                    Hyderabad, India • Global Export Partner
                  </p>
                  <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                    Global Standards. Trusted Quality. Seamless Trade.
                  </h1>
                  <p className="font-body text-body-lg text-on-primary/90 max-w-prose text-pretty">
                    Connecting Indian Products to Global Markets
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-md pt-sm">
                    <a
                      href="#products"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover transition-colors duration-state-change ease-state-change shadow-md"
                    >
                      <span className="font-label text-label-lg">Explore Products</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                    <a
                      href="#contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-on-primary text-on-primary hover:bg-surface/10 transition-colors duration-state-change ease-state-change"
                    >
                      <span className="font-label text-label-lg">Contact Us</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* White Overlapping Strip: 4 Quick Links */}
          <div className="bg-surface pb-xl">
            <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
              <div className="relative z-20 -mt-10 bg-surface rounded-lg shadow-[0_12px_36px_rgba(11,42,91,0.10)] border border-outline-variant/60 p-md lg:p-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
                  {QUICK_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-md p-md rounded-md hover:bg-surface-alt transition-colors duration-state-change ease-state-change group"
                    >
                      <span className="w-12 h-12 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors duration-state-change">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          {item.icon}
                        </span>
                      </span>
                      <div>
                        <span className="font-title text-title-md text-primary block">
                          {item.title}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {item.subtitle}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT US (WHITE BACKGROUND) */}
        <section id="about" className="bg-surface py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="grid grid-cols-12 gap-xl items-center">
              <div className="col-span-12 lg:col-span-6 flex flex-col gap-md">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                  About Us
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  Astron Trading Co is a diversified export and international trading company based
                  in India, delivering high-quality products across industrial, agricultural, food
                  and healthcare segments to global markets. We bring together market understanding,
                  sourcing coordination and supply-chain execution.
                </p>
              </div>

              <div className="col-span-12 lg:col-span-6">
                <div className="rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.08)]">
                  <img
                    src={IMAGES.aboutPortShip}
                    alt="Cargo container ship docked at an international port terminal"
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-lg items-stretch">
              <article className="col-span-12 md:col-span-6 bg-surface-container rounded-lg p-xl shadow-[0_8px_30px_rgba(11,42,91,0.05)] border border-outline-variant/60 flex flex-col gap-md h-full">
                <header className="flex items-center gap-md">
                  <span className="w-11 h-11 rounded-md bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      flag
                    </span>
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">Mission</h3>
                </header>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  To source, trade and export quality products with reliability, transparency and
                  long-term value for our global partners.
                </p>
              </article>

              <article className="col-span-12 md:col-span-6 bg-surface-container rounded-lg p-xl shadow-[0_8px_30px_rgba(11,42,91,0.05)] border border-outline-variant/60 flex flex-col gap-md h-full">
                <header className="flex items-center gap-md">
                  <span className="w-11 h-11 rounded-md bg-surface text-primary flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      public
                    </span>
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">Vision</h3>
                </header>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  To be a trusted global trading partner, known for product excellence, sustainable
                  sourcing and customer-centric service.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. OUR PRODUCT PORTFOLIO (LIGHT BLUE BACKGROUND) */}
        <section id="products" className="bg-surface-alt py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="max-w-2xl flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                Our Product Portfolio
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                A diversified portfolio serving industrial, agricultural, food and wellness markets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {PRODUCT_PORTFOLIO.map((card) => (
                <article
                  key={card.id}
                  id={card.id}
                  className="bg-surface rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col h-full transition-transform duration-state-change ease-state-change hover:-translate-y-xs"
                >
                  <img src={card.image} alt={card.alt} className="w-full h-56 object-cover" />
                  <div className="p-lg flex flex-col flex-1 gap-md">
                    <header className="flex flex-col gap-xs">
                      <h3 className="font-title text-title-lg text-primary">{card.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {card.description}
                      </p>
                    </header>
                    <div className="flex flex-wrap gap-sm mt-auto">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-md py-xs rounded-full bg-surface-alt text-primary font-label text-label-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <footer className="pt-md border-t border-outline-variant/50 flex items-center justify-between gap-md">
                      {card.route ? (
                        <Link
                          to={card.route}
                          className="inline-flex items-center gap-xs text-primary font-label text-label-md hover:underline"
                        >
                          <span>View Range</span>
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSelectCategory(card.title)}
                          className="inline-flex items-center gap-xs text-primary font-label text-label-md hover:underline cursor-pointer"
                        >
                          <span>View Range</span>
                          <span
                            className="material-symbols-outlined text-title-md"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(card.title)}
                        className="font-label text-label-md text-primary/80 hover:text-primary hover:underline cursor-pointer"
                      >
                        Enquire
                      </button>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PHOTO MOSAIC STRIP */}
        <section
          aria-label="Export Commodity and Logistics Gallery"
          className="bg-surface py-2xl border-b border-outline-variant/40 overflow-hidden"
        >
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
            <div className="relative overflow-hidden">
              <div className="flex w-max animate-mosaic-marquee">
                <div className="flex gap-md pr-md shrink-0">
                  {MOSAIC_IMAGES.map((img, idx) => (
                    <div
                      key={`mosaic-a-${idx}`}
                      className="w-36 sm:w-44 lg:w-48 rounded-lg overflow-hidden aspect-square shadow-sm shrink-0"
                    >
                      <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="flex gap-md pr-md shrink-0" aria-hidden="true">
                  {MOSAIC_IMAGES.map((img, idx) => (
                    <div
                      key={`mosaic-b-${idx}`}
                      className="w-36 sm:w-44 lg:w-48 rounded-lg overflow-hidden aspect-square shadow-sm shrink-0"
                    >
                      <img src={img.src} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5B. PACKAGING & QUALITY (LIGHT BLUE #EEF4FB BACKGROUND) */}
        <section id="packaging-quality" className="bg-surface-alt py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="grid grid-cols-12 gap-xl items-center">
              <div className="col-span-12 lg:col-span-6 flex flex-col gap-md">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                  Packaging &amp; Quality
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  We coordinate packing and quality checks to suit each product and destination
                  market, so goods arrive in good condition.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-6">
                <div className="rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.08)] border border-outline-variant/50">
                  <img
                    src={IMAGES.packagingWarehouse}
                    alt="Export cartons and pallets being stretch-wrapped in a clean warehouse with container loading in the background"
                    className="w-full h-64 lg:h-72 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
              {PACKAGING_QUALITY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-surface rounded-lg p-lg shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col gap-sm h-full"
                >
                  <span className="w-11 h-11 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {card.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-primary">{card.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>

            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Packaging specifications, certifications and compliance documents are confirmed product
              by product and shipment by shipment.
            </p>
          </div>
        </section>

        {/* 6. WHY CHOOSE US (WHITE BACKGROUND) */}
        <section id="why-us" className="bg-surface py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="max-w-2xl flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                Why Choose Us
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Built for international procurement teams that value consistency, transparency, and
                dependable execution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              {WHY_CHOOSE_US.map((item) => (
                <article
                  key={item.title}
                  className="bg-surface rounded-lg p-xl shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col gap-md h-full"
                >
                  <span className="w-12 h-12 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. HOW WE WORK (LIGHT BLUE BACKGROUND) */}
        <section className="bg-surface-alt py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
            <div className="max-w-2xl flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                How We Work
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                A clear four-step export workflow from enquiry to arrival at your port.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
              {HOW_WE_WORK.map((step) => (
                <div
                  key={step.title}
                  className="bg-surface rounded-lg p-xl shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col gap-md h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-headline-md"
                        aria-hidden="true"
                      >
                        {step.icon}
                      </span>
                    </span>
                    <span
                      className="material-symbols-outlined text-outline hidden lg:inline-block"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-primary">{step.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ (WHITE BACKGROUND) */}
        <section className="bg-surface py-4xl lg:py-5xl">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
            <div className="grid grid-cols-12 gap-xl">
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-sm">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                  Frequently Asked Questions
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Clear answers on product scope, sampling, private labelling, and export
                  documentation.
                </p>
              </div>

              <div className="col-span-12 lg:col-span-8">
                <div className="flex flex-col gap-md">
                  {FAQ_ITEMS.map((faq, idx) => (
                    <details
                      key={faq.question}
                      name="faq-group"
                      open={idx === 0}
                      className="group bg-surface-container rounded-lg border border-outline-variant/60 overflow-hidden"
                    >
                      <summary className="flex items-center justify-between gap-md p-lg cursor-pointer list-none hover:bg-surface-alt transition-colors duration-state-change">
                        <span className="font-title text-title-md text-primary">{faq.question}</span>
                        <span
                          className="material-symbols-outlined text-primary transition-transform duration-state-change group-open:rotate-180"
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </summary>
                      <div className="px-lg pb-lg pt-sm border-t border-outline-variant/40 bg-surface">
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. CONTACT SECTION */}
        <ContactSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* 10. CLOSING CTA BAND */}
        <section className="bg-primary text-on-primary py-3xl lg:py-4xl border-b border-on-primary/15">
          <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col lg:flex-row items-center justify-between gap-xl text-center lg:text-left">
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
                Ready to source from India?
              </h2>
              <p className="font-body text-body-lg text-on-primary/80 text-pretty">
                Tell us what you need and our team will reply with a quotation.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-md shrink-0">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover transition-colors duration-state-change ease-state-change shadow-md"
              >
                <span className="font-label text-label-lg">Get a Quote</span>
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-on-primary text-on-primary hover:bg-surface/10 transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-lg">WhatsApp Us</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onSocialClick={showToast} />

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
