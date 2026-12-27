const ENQUIRY_ENDPOINT = '/api/enquiry'

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/**
 * Submit an enquiry payload to the Netlify Function at POST /api/enquiry.
 */
export async function submitEnquiry(payload) {
  const idempotencyKey =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    data = null
  }

  if (!res.ok) {
    throw new Error(
      data?.error || 'Unable to submit your enquiry right now. Please try again shortly.'
    )
  }

  return data
}

/**
 * Home "Request a Quote" enquiry form submission.
 */
export async function submitQuoteEnquiry(payload) {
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

  return submitEnquiry(payload)
}

/**
 * Steel Straps 7-field enquiry form submission.
 */
export async function submitSteelEnquiry(payload) {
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
    throw new Error('Please enter your phone number.')
  }
  if (!payload.country?.trim()) {
    throw new Error('Please enter your destination country.')
  }
  if (!payload.quantity?.trim()) {
    throw new Error('Please enter the required quantity.')
  }
  if (!payload.message?.trim() || payload.message.trim().length < 10) {
    throw new Error('Please provide at least 10 characters in your message.')
  }

  return submitEnquiry({
    ...payload,
    product: payload.product || 'High Tensile Steel Straps',
  })
}

/**
 * Category-page inline enquiry form submission (Sea & Aquatic, Horticulture, Fertilizers, Nutrition, Agri Foods).
 */
export async function submitCategoryEnquiry(payload) {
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

  return submitEnquiry({
    name: payload.name,
    email: payload.email,
    product: payload.product,
    quantity: payload.destination,
    message: `Category enquiry (${payload.categoryGroup || 'export'}) for ${payload.product.trim()}. Destination / Volume: ${payload.destination.trim()}`,
    website: payload.website,
    formLoadedAt: payload.formLoadedAt,
  })
}
