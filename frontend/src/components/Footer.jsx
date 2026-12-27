import { Link } from 'react-router-dom'
import { IMAGES } from '../assets/assets'
import { COMPANY } from '../config/company'

export function Footer({ activeProduct = '', onSocialClick }) {
  function handleSocial(e, network, url) {
    if (!url) {
      e.preventDefault()
      onSocialClick?.(network)
    }
  }

  return (
    <>
      <footer className="bg-primary text-on-primary pt-4xl pb-xl border-t border-on-primary/15">
        <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
          <div className="grid grid-cols-12 gap-xl">
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-md items-start">
              <div className="bg-surface rounded-lg p-4 inline-flex items-center justify-center shrink-0">
                <img
                  src={IMAGES.logoFooter}
                  alt="Astron Trading Co logo"
                  className="h-16 w-auto object-contain"
                />
              </div>
              <span className="font-label text-label-md text-on-primary">
                {COMPANY.tagline}
              </span>
              <p className="font-body text-body-sm text-on-primary/80 max-w-xs text-pretty">
                {COMPANY.description}
              </p>
              <div className="flex items-center gap-md pt-xs">
                <a
                  href={COMPANY.social.linkedin || '#linkedin'}
                  target={COMPANY.social.linkedin ? '_blank' : undefined}
                  rel={COMPANY.social.linkedin ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, 'LinkedIn', COMPANY.social.linkedin)}
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-primary-hover flex items-center justify-center text-on-primary hover:bg-gold-accent hover:text-on-gold-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={COMPANY.social.instagram || '#instagram'}
                  target={COMPANY.social.instagram ? '_blank' : undefined}
                  rel={COMPANY.social.instagram ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, 'Instagram', COMPANY.social.instagram)}
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-primary-hover flex items-center justify-center text-on-primary hover:bg-gold-accent hover:text-on-gold-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </a>
                <a
                  href={COMPANY.social.facebook || '#facebook'}
                  target={COMPANY.social.facebook ? '_blank' : undefined}
                  rel={COMPANY.social.facebook ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, 'Facebook', COMPANY.social.facebook)}
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-primary-hover flex items-center justify-center text-on-primary hover:bg-gold-accent hover:text-on-gold-accent transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="col-span-6 lg:col-span-2 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary mb-xs">Quick Links</h3>
              <Link to="/#home" className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent">
                Home
              </Link>
              <Link to="/#about" className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent">
                About Us
              </Link>
              <Link to="/#products" className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent">
                Products
              </Link>
              <Link to="/#why-us" className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent">
                Why Us
              </Link>
              <Link to="/#contact" className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent">
                Contact
              </Link>
            </div>

            <div className="col-span-6 lg:col-span-3 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary mb-xs">Products</h3>
              <Link
                to="/steel-straps"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'steel' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                High Tensile Steel Straps
              </Link>
              <Link
                to="/fertilizers-agri-inputs"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'fertilizers' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                Fertilizers &amp; Agri Inputs
              </Link>
              <Link
                to="/nutrition-healthcare"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'nutrition' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                Nutrition &amp; Healthcare
              </Link>
              <Link
                to="/sea-aquatic-foods"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'seafood' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                Sea &amp; Aquatic Foods
              </Link>
              <Link
                to="/horticultural-products"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'horticulture' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                Horticultural Products
              </Link>
              <Link
                to="/processed-agri-foods"
                className={`font-body text-body-sm hover:text-gold-accent ${
                  activeProduct === 'agrifoods' ? 'text-gold-accent' : 'text-on-primary/80'
                }`}
              >
                Processed &amp; Agri Foods
              </Link>
            </div>

            <div className="col-span-12 lg:col-span-3 flex flex-col gap-sm">
              <h3 className="font-title text-title-md text-on-primary mb-xs">Contact</h3>
              <p className="font-body text-body-sm text-on-primary/80 text-pretty">
                {COMPANY.address}
              </p>
              <a
                href={COMPANY.phoneHref}
                className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent tabular-nums"
              >
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.emailHref}
                className="font-body text-body-sm text-on-primary/80 hover:text-gold-accent"
              >
                {COMPANY.email}
              </a>
            </div>
          </div>

          <div className="pt-lg border-t border-on-primary/15 flex flex-col sm:flex-row items-center justify-between gap-sm">
            <p className="font-body text-body-sm text-on-primary/70">
              {COMPANY.copyright}
            </p>
          </div>
        </div>
      </footer>

      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Astron Trading Co on WhatsApp"
        className="fixed bottom-lg right-lg z-50 w-14 h-14 rounded-full bg-whatsapp text-on-primary shadow-[0_8px_24px_rgba(11,42,91,0.22)] flex items-center justify-center hover:scale-105 transition-transform duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.69 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
        </svg>
      </a>
    </>
  )
}
