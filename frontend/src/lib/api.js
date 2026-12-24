/**
 * MOCK API MODULE — No backend connected yet.
 * All functions simulate async network requests with validation and latency.
 */

const MOCK_DELAY_MS = 650

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/**
 * MOCK API: Submit main Home "Request a Quote" enquiry form.
 * @param {{ name: string, company: string, email: string, phone: string, country: string, product: string, quantity: string, message: string }} payload
 */
export async function submitQuoteEnquiry(payload) {
  await wait(MOCK_DELAY_MS)

  if (!payload.name?.trim()) {
    throw new Error('Please enter your full name.')
  }
  if (!payload.company?.trim()) {
    throw new Error('Please enter your company name.')
  }
  if (!payload.email?.trim() || !isValidEmail(payload.email)) {
    throw new Error('Please enter a valid email address.')
  }
  if (!payload.phone?.trim()) {
    throw new Error('Please enter your phone or WhatsApp number.')
  }
  if (!payload.country?.trim()) {
    throw new Error('Please enter your destination country.')
  }
  if (!payload.product?.trim()) {
    throw new Error('Please select a product category.')
  }
  if (!payload.quantity?.trim()) {
    throw new Error('Please enter the required quantity.')
  }
  if (!payload.message?.trim() || payload.message.trim().length < 10) {
    throw new Error('Please provide at least 10 characters in your message.')
  }

  return {
    ok: true,
    mock: true,
    referenceId: `AT-${Date.now().toString().slice(-6)}`,
    message: 'Thank you for your enquiry. Our export team in Hyderabad will respond shortly.',
  }
}

/**
 * MOCK API: Submit category-specific enquiry form (Sea & Aquatic Foods / Horticultural Products).
 * @param {{ name: string, email: string, product: string, destination: string, categoryGroup: string }} payload
 */
export async function submitCategoryEnquiry(payload) {
  await wait(MOCK_DELAY_MS)

  if (!payload.name?.trim()) {
    throw new Error('Please enter your full name.')
  }
  if (!payload.email?.trim() || !isValidEmail(payload.email)) {
    throw new Error('Please enter a valid email address.')
  }
  if (!payload.product?.trim()) {
    throw new Error('Please select a product line.')
  }
  if (!payload.destination?.trim()) {
    throw new Error('Please specify your destination port or order volume.')
  }

  return {
    ok: true,
    mock: true,
    referenceId: `AT-${Date.now().toString().slice(-6)}`,
    message:
      payload.categoryGroup === 'seafood'
        ? 'Thank you for your enquiry. Our seafood export desk will respond shortly.'
        : 'Thank you for your enquiry. Our spices & dry fruits export desk will respond shortly.',
  }
}
