import { useState } from 'react'
import { submitQuoteEnquiry } from '../../lib/api'
import { PRODUCT_PORTFOLIO } from './homeData'

export function ContactSection({ selectedCategory = '', onCategoryChange }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    quantity: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setFeedback('')
    try {
      const res = await submitQuoteEnquiry({ ...form, product: selectedCategory })
      setStatus('success')
      setFeedback(res.message)
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        country: '',
        quantity: '',
        message: '',
      })
      onCategoryChange?.('')
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Unable to submit enquiry. Please try again.')
    }
  }

  return (
    <section id="contact" className="bg-surface-alt py-4xl lg:py-5xl">
      <div className="max-w-7xl mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-12 gap-xl items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-lg">
            <div className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                Contact Us
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Reach out to our international trade team in Hyderabad for product specifications,
                samples, and shipment quotations.
              </p>
            </div>

            <div className="bg-surface rounded-lg p-lg shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col gap-lg">
              <div className="flex items-start gap-md">
                <span className="w-10 h-10 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div>
                  <span className="font-label text-label-md text-primary block">Office Address</span>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Plot # 28, Balaji Nagar, Boduppal, Hyderabad - 500 092, Telangana, INDIA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-md">
                <span className="w-10 h-10 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                </span>
                <div>
                  <span className="font-label text-label-md text-primary block">Phone</span>
                  <a
                    href="tel:+918885556565"
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary tabular-nums"
                  >
                    +91-888 555 6565
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-md">
                <span className="w-10 h-10 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div>
                  <span className="font-label text-label-md text-primary block">Email</span>
                  <a
                    href="mailto:tradingastron@gmail.com"
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary"
                  >
                    tradingastron@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-xs border-t border-outline-variant/40">
                <a
                  href="https://wa.me/918885556565"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm rounded border border-whatsapp text-primary bg-surface hover:bg-surface-alt transition-colors duration-state-change shadow-sm"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-whatsapp"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span className="font-label text-label-md">Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-surface rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50">
              <div className="relative h-48 bg-surface-container p-lg flex flex-col justify-between overflow-hidden">
                <svg
                  className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
                  viewBox="0 0 400 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M0 40H400M0 90H400M0 140H400M60 0V200M150 0V200M250 0V200M340 0V200"
                    stroke="#DDE3EA"
                    strokeWidth="1"
                  />
                  <path
                    d="M0 120 Q 150 70 400 105"
                    stroke="#0B2A5B"
                    strokeWidth="2"
                    strokeOpacity="0.25"
                  />
                  <path
                    d="M190 0 L 210 200"
                    stroke="#0B2A5B"
                    strokeWidth="2"
                    strokeOpacity="0.2"
                  />
                </svg>
                <div className="relative z-10 flex items-center gap-xs bg-surface px-md py-xs rounded-full shadow-sm border border-outline-variant/60 w-fit">
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    location_on
                  </span>
                  <span className="font-label text-label-sm text-primary">Boduppal, Hyderabad</span>
                </div>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Telangana, INDIA
                  </span>
                  <a
                    href="https://maps.google.com/?q=Balaji+Nagar+Boduppal+Hyderabad+500092"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-xs px-md py-xs rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-hover transition-colors duration-state-change"
                  >
                    <span>Open Map</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="bg-surface rounded-lg p-xl lg:p-2xl shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50">
              <h3 className="font-headline text-headline-md text-primary mb-xs">Request a Quote</h3>
              <p className="font-body text-body-sm text-on-surface-variant mb-lg">
                Tell us what you are looking to source and our team will prepare a tailored
                quotation.
              </p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Full Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>

                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Company Name</span>
                    <input
                      type="text"
                      name="company"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Your company name"
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>

                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Phone / WhatsApp</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 / +971 / +91 ..."
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Country</span>
                    <input
                      type="text"
                      name="country"
                      required
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      placeholder="Destination country"
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </label>

                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-primary">Product Interest</span>
                    <select
                      id="product-interest"
                      name="product"
                      required
                      value={selectedCategory}
                      onChange={(e) => onCategoryChange?.(e.target.value)}
                      className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">Select a category</option>
                      {PRODUCT_PORTFOLIO.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-primary">Required Quantity</span>
                  <input
                    type="text"
                    name="quantity"
                    required
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g. 1x20ft FCL / 10 MT / Trial order"
                    className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-primary">Message</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share product specifications, packaging requirements, and destination port..."
                    className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <div className="pt-sm flex flex-col gap-xs">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 transition-colors duration-state-change ease-state-change shadow-sm cursor-pointer self-start"
                  >
                    <span className="font-label text-label-lg">
                      {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
                    </span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                  </button>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    We usually reply within 24 hours.
                  </p>
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="p-md rounded bg-surface-alt border border-primary/20 text-primary"
                  >
                    <p className="font-body text-body-sm">{feedback}</p>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-md rounded bg-error/10 border border-error/30 text-error"
                  >
                    <p className="font-body text-body-sm">{feedback}</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
