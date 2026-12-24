import { Link } from 'react-router-dom'
import { Navbar } from '../../components/Navbar'
import { Footer } from '../../components/Footer'
import { PageMeta } from '../../components/PageMeta'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found — ASTRON TRADING CO"
        description="The requested page could not be found on Astron Trading Co."
      />
      <Navbar activeKey="" quoteHref="/#contact" />

      <main className="flex-1 bg-primary text-on-primary flex items-center justify-center pt-28 pb-4xl px-lg">
        <div className="max-w-xl text-center flex flex-col items-center gap-lg">
          <span className="font-label text-label-md text-gold-accent uppercase tracking-widest">
            Error 404
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            Page Not Found
          </h1>
          <p className="font-body text-body-lg text-on-primary/85 text-pretty">
            The page you are looking for does not exist or has been moved. Return to our homepage or
            explore our export product categories.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-md pt-sm">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover transition-colors duration-state-change shadow-md"
            >
              <span className="font-label text-label-lg">Back to Home</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-on-primary text-on-primary hover:bg-surface/10 transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Contact Us</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
