import { useEffect, useState } from 'react'
import { IMAGES } from '../../assets/assets'
import { COMPANY } from '../../config/company'
import { submitQuoteEnquiry } from '../../lib/api'
import { PRODUCT_PORTFOLIO } from './homeData'

export function ContactSection({ selectedCategory = '', onCategoryChange }) {
  const [mapZoom, setMapZoom] = useState(1)
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now())
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    quantity: '',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (status !== 'success') return undefined
    const timer = setTimeout(() => {
      setStatus('idle')
      setFeedback('')
    }, 10000)
    return () => clearTimeout(timer)
  }, [status])

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    setFeedback('')
    try {
      const res = await submitQuoteEnquiry({
        ...form,
        product: selectedCategory,
        formLoadedAt,
      })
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
        website: '',
      })
      onCategoryChange?.('')
      setFormLoadedAt(Date.now())
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Unable to submit enquiry. Please try again.')
    }
  }

  return (
    <section id="contact" className="bg-surface-alt py-4xl lg:py-5xl">
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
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
                    {COMPANY.address}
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
                    href={COMPANY.phoneHref}
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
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
                    href={COMPANY.emailHref}
                    className="font-body text-body-sm text-on-surface-variant hover:text-primary"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="pt-xs border-t border-outline-variant/40">
                <a
                  href={COMPANY.whatsappHref}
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

            <div className="bg-surface rounded-lg overflow-hidden shadow-[0_8px_30px_rgba(11,42,91,0.08)] border border-outline-variant/50 flex flex-col">
              {/* Large Map Area (380px high) */}
              <div className="relative h-[380px] bg-surface-container overflow-hidden select-none">
                <div
                  className="absolute inset-0 transition-transform duration-state-change ease-state-change origin-center"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  <img
                    src={IMAGES.boduppalMap}
                    alt="Map of Boduppal, Hyderabad showing Astron Trading Co location"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle Navy Tint (#0B2A5B at 5%) */}
                  <div className="absolute inset-0 bg-primary/[0.05] pointer-events-none" />

                  {/* Subtle Readable Area & Road Labels */}
                  <span className="pointer-events-none absolute top-[26%] left-[31%] text-[13px] font-headline font-semibold tracking-wide text-primary bg-surface/85 px-1.5 py-0.5 rounded">
                    Boduppal
                  </span>
                  <span className="pointer-events-none absolute bottom-[22%] left-[12%] text-[11px] font-label font-medium text-on-surface-variant bg-surface/85 px-1.5 py-0.5 rounded">
                    Uppal
                  </span>
                  <span className="pointer-events-none absolute top-[18%] right-[16%] text-[11px] font-label font-medium text-on-surface-variant bg-surface/85 px-1.5 py-0.5 rounded">
                    Medipally
                  </span>
                  <span className="pointer-events-none absolute bottom-[14%] right-[24%] text-[11px] font-label font-medium text-on-surface-variant bg-surface/85 px-1.5 py-0.5 rounded">
                    Peerzadiguda
                  </span>

                  {/* Road Name Labels & Highway Shield */}
                  <span className="pointer-events-none absolute top-[24%] left-[4%] text-[10px] font-label text-on-surface-variant bg-surface/90 px-1.5 py-0.5 rounded">
                    Boduppal Rd
                  </span>
                  <span className="pointer-events-none absolute bottom-[26%] left-[40%] text-[10px] font-label text-on-surface-variant bg-surface/90 px-1.5 py-0.5 rounded">
                    Balaji Nagar Main Rd
                  </span>
                  <div className="pointer-events-none absolute top-[43%] right-[24%] flex items-center gap-1 rotate-[32deg]">
                    <span className="text-[9px] font-label font-semibold text-primary bg-surface/95 border border-outline-variant px-1.5 py-0.5 rounded shadow-xs">
                      NH 163
                    </span>
                    <span className="text-[10px] font-label text-on-surface-variant bg-surface/90 px-1.5 py-0.5 rounded">
                      Warangal Hwy
                    </span>
                  </div>
                </div>

                {/* Top-Left: Search-style Location Chip */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-full shadow-[0_2px_10px_rgba(11,42,91,0.12)] border border-outline-variant/60">
                  <span
                    className="material-symbols-outlined text-[16px] text-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span className="font-label text-label-sm text-primary">Boduppal, Hyderabad</span>
                </div>

                {/* Right Side: Zoom Controls (+ / -) & Locate Me */}
                <div className="absolute top-3 right-3 z-20 flex flex-col items-center gap-2">
                  <div className="bg-surface rounded-lg shadow-[0_2px_10px_rgba(11,42,91,0.12)] border border-outline-variant/60 flex flex-col overflow-hidden">
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setMapZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
                      className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-alt transition-colors duration-state-change border-b border-outline-variant/60 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => setMapZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                      className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-alt transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label="Center map on location"
                    onClick={() => setMapZoom(1)}
                    className="w-8 h-8 rounded-full bg-surface shadow-[0_2px_10px_rgba(11,42,91,0.12)] border border-outline-variant/60 flex items-center justify-center text-primary hover:bg-surface-alt transition-colors duration-state-change cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      my_location
                    </span>
                  </button>
                </div>

                {/* Center: Label Bubble + Large Navy Map Pin */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none pb-4">
                  <div className="relative bg-surface px-3.5 py-2 rounded-lg shadow-[0_6px_18px_rgba(11,42,91,0.16)] border border-outline-variant/60 text-center mb-2">
                    <p className="font-headline font-bold text-[12px] text-primary leading-tight tracking-tight">
                      {COMPANY.name}
                    </p>
                    <p className="font-body text-[11px] text-on-surface-variant leading-tight mt-0.5">
                      Boduppal, Hyderabad
                    </p>
                    <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-surface border-r border-b border-outline-variant/60 rotate-45" />
                  </div>
                  <svg
                    className="w-10 h-12 drop-shadow-[0_6px_12px_rgba(11,42,91,0.35)]"
                    viewBox="0 0 36 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 0C8.06 0 0 8.06 0 18C0 30.75 18 44 18 44C18 44 36 30.75 36 18C36 8.06 27.94 0 18 0Z"
                      fill="#0B2A5B"
                    />
                    <circle cx="18" cy="18" r="6.5" fill="#FFFFFF" />
                  </svg>
                </div>

                {/* Bottom-Left: Map Data Attribution */}
                <span className="absolute bottom-2 left-3 z-20 text-[10px] font-body text-on-surface-variant bg-surface/90 px-1.5 py-0.5 rounded">
                  Map data
                </span>
              </div>

              {/* Bottom Bar (16px padding) */}
              <div className="bg-surface p-4 border-t border-outline-variant/50 flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                <div className="flex items-start gap-xs">
                  <span
                    className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <p className="font-body text-body-sm text-primary text-pretty">
                    {COMPANY.shortAddress}
                  </p>
                </div>
                <div className="flex items-center gap-md shrink-0">
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-hover transition-colors duration-state-change shrink-0"
                  >
                    <span>Get Directions</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    href={COMPANY.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-sm text-primary hover:underline whitespace-nowrap"
                  >
                    View larger map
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
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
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
