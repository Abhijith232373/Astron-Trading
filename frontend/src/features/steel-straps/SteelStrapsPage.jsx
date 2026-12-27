import { useEffect, useState } from 'react'
import { IMAGES } from '../../assets/assets'
import { COMPANY } from '../../config/company'
import { CategoryPageLayout } from '../../components/CategoryPageLayout'
import { submitSteelEnquiry } from '../../lib/api'
import {
  STEEL_KEY_BENEFITS,
  STEEL_SPECIFICATIONS,
  STEEL_STRAPS_PRODUCTS,
} from './steelStrapsData'

export function SteelStrapsPage() {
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
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (status !== 'success') return undefined
    const timer = setTimeout(() => {
      setStatus('idle')
      setFeedback('')
    }, 10000)
    return () => clearTimeout(timer)
  }, [status])

  function handleSelectSteelItem(productTitle) {
    setForm((prev) => ({
      ...prev,
      message: prev.message
        ? prev.message
        : `Enquiring about ${productTitle}. Please share available sizes and pricing.`,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    setFeedback('')
    try {
      const res = await submitSteelEnquiry({
        ...form,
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
      setFormLoadedAt(Date.now())
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Unable to submit enquiry. Please try again.')
    }
  }

  const specificationsCard = (
    <div className="bg-surface rounded-lg p-xl shadow-[0_8px_30px_rgba(11,42,91,0.06)] border border-outline-variant/50 flex flex-col gap-lg">
      <div className="flex flex-col gap-xs">
        <h3 className="font-headline text-headline-md text-primary">Specifications</h3>
        <p className="font-body text-body-sm text-on-surface-variant">
          Standard export dimensions and finishes tailored to your load requirements.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-xl gap-y-md">
        {STEEL_SPECIFICATIONS.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center justify-between py-sm border-b border-outline-variant/50 gap-md"
          >
            <span className="font-label font-medium text-label-lg text-primary">{spec.label}</span>
            <span className="font-body text-body-md text-on-surface-variant">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  )

  const keyBenefitsSection = (
    <section className="bg-surface py-4xl lg:py-5xl">
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl flex flex-col gap-2xl">
        <div className="max-w-2xl flex flex-col gap-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
            Key Benefits
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Engineered for heavy industrial bundling, sea freight stability, and dependable
            international supply.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {STEEL_KEY_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-surface-container rounded-lg p-lg border border-outline-variant/50 flex flex-col gap-md"
            >
              <span className="w-12 h-12 rounded-md bg-surface-alt text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {benefit.icon}
                </span>
              </span>
              <h3 className="font-title text-title-md text-primary">{benefit.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )

  const steelEnquirySection = (
    <section id="enquiry" className="bg-primary text-on-primary py-4xl">
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-12 gap-xl items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              Request a Steel Strapping Quote
            </h2>
            <p className="font-body text-body-md text-on-primary/85 text-pretty">
              Share your required strap dimensions, coating preference, quantity, and destination
              port. Our export team will reply with pricing and dispatch timelines.
            </p>
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-surface text-primary hover:bg-surface-alt transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-md">WhatsApp Export Desk</span>
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface text-on-surface rounded-lg p-xl shadow-[0_12px_36px_rgba(0,0,0,0.18)] flex flex-col gap-md"
            >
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
                  <span className="font-label text-label-md text-primary">Name</span>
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
                  <span className="font-label text-label-md text-primary">Company</span>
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
                  <span className="font-label text-label-md text-primary">Phone</span>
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
                  <span className="font-label text-label-md text-primary">Quantity</span>
                  <input
                    type="text"
                    name="quantity"
                    required
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g. 1x20ft FCL / 10 MT"
                    className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-primary">Message</span>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share strap width, thickness, coating, seal requirements, and destination port..."
                  className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover disabled:opacity-60 transition-colors duration-state-change ease-state-change shadow-sm cursor-pointer"
                >
                  <span className="font-label text-label-lg">
                    {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
                  </span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Direct desk: {COMPANY.phoneDisplay}
                </span>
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
    </section>
  )

  return (
    <CategoryPageLayout
      seoTitle="High Tensile Steel Straps — ASTRON TRADING CO"
      seoDescription="Industrial-grade strapping solutions for secure bundling and transport, supplied for export by Astron Trading Co."
      activeProductKey="steel"
      heroImage={IMAGES.heroSteelStraps}
      heroAlt="High tensile steel strapping coils in an export warehouse with container port in background"
      breadcrumbLabel="High Tensile Steel Straps"
      title="High Tensile Steel Straps"
      subtitle="Industrial-grade strapping solutions for secure bundling and transport, supplied for export."
      primaryCtaLabel="Request a Quote"
      secondaryCtaLabel="Contact Us"
      secondaryCtaHref="#enquiry"
      gridSubtitle="Heavy-duty steel strapping coils, compatible seals, and export-packed bundling solutions for industrial logistics."
      products={STEEL_STRAPS_PRODUCTS}
      gridExtra={specificationsCard}
      afterGridSection={keyBenefitsSection}
      customEnquirySection={steelEnquirySection}
      onSelectProduct={handleSelectSteelItem}
    />
  )
}
