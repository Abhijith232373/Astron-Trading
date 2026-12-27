import { useEffect, useState } from 'react'
import { COMPANY } from '../config/company'
import { submitCategoryEnquiry } from '../lib/api'

export function EnquiryStrip({
  heading,
  description,
  selectLabel = 'Product Line',
  selectPlaceholder,
  options,
  destinationLabel = 'Destination Port / Volume',
  destinationPlaceholder,
  selectedProduct = '',
  onProductChange,
  categoryGroup,
}) {
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now())
  const [form, setForm] = useState({
    name: '',
    email: '',
    destination: '',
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
      const res = await submitCategoryEnquiry({
        ...form,
        product: selectedProduct,
        categoryGroup,
        formLoadedAt,
      })
      setStatus('success')
      setFeedback(res.message)
      setForm({ name: '', email: '', destination: '', website: '' })
      onProductChange?.('')
      setFormLoadedAt(Date.now())
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Unable to submit enquiry. Please try again.')
    }
  }

  return (
    <section id="enquiry" className="bg-primary text-on-primary py-4xl">
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl">
        <div className="grid grid-cols-12 gap-xl items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              {heading}
            </h2>
            <p className="font-body text-body-md text-on-primary/85 text-pretty">{description}</p>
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-primary">{selectLabel}</span>
                  <select
                    name="product"
                    required
                    value={selectedProduct}
                    onChange={(e) => onProductChange?.(e.target.value)}
                    className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">{selectPlaceholder}</option>
                    {options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-primary">
                    {destinationLabel}
                  </span>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    placeholder={destinationPlaceholder}
                    className="w-full px-md py-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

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
}
