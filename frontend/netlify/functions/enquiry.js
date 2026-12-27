import crypto from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { Resend } from 'resend'

// Rate-limit & anti-spam constants
const IP_WINDOW_LIMIT = 3
const IP_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const IP_DAILY_LIMIT = 10
const EMAIL_DAILY_LIMIT = 3
const PHONE_DAILY_LIMIT = 3
const DAY_MS = 24 * 60 * 60 * 1000
const EMAIL_COOLDOWN_MS = 2 * 60 * 1000 // 2 minutes
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000 // 24 hours
const MIN_FILL_TIME_MS = 3000 // 3 seconds

const COMPANY_PUBLIC_PHONE = '+91-888 555 6565'
const COMPANY_PUBLIC_EMAIL = 'tradingastron@gmail.com'

const REQUIRED_ENV_VARS = [
  'RESEND_API_KEY',
  'ENQUIRY_TO',
  'FROM_EMAIL',
  'HASH_SALT',
]

export const config = {
  path: '/api/enquiry',
}

function getMissingEnvVar() {
  for (const name of REQUIRED_ENV_VARS) {
    if (!process.env[name] || !process.env[name].trim()) {
      return name
    }
  }
  return null
}

function stripLineBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim()
}

function sanitizeField(value, maxLength, { singleLine = true } = {}) {
  if (typeof value !== 'string') return ''
  const trimmed = singleLine ? stripLineBreaks(value) : value.trim()
  return trimmed.slice(0, maxLength)
}

function normalizePhone(rawPhone) {
  const trimmed = String(rawPhone ?? '').trim()
  if (!trimmed) return ''
  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return ''
  return `${hasPlus ? '+' : ''}${digits}`
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function countLinks(text) {
  const matches = text.match(/(?:https?:\/\/|www\.)\S+/gi)
  return matches ? matches.length : 0
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function hashValue(value, salt) {
  return crypto.createHmac('sha256', salt).update(String(value)).digest('hex')
}

function getClientIp(req, context) {
  const nfIp = req.headers.get('x-nf-client-connection-ip')
  if (nfIp) return nfIp.trim()
  if (context?.ip) return String(context.ip).trim()
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return 'unknown'
}

async function saveEnquiryRecord(enquiriesStore, { id, timestamp, fields, ipHash, status, resendEmailId = null }) {
  const datePart = new Date(timestamp).toISOString().slice(0, 10)
  const key = `${datePart}/${id}`
  await enquiriesStore.setJSON(key, {
    id,
    timestamp: new Date(timestamp).toISOString(),
    fields,
    ipHash,
    status,
    ...(resendEmailId ? { resendEmailId } : {}),
  })
}

async function getTimestamps(rateStore, key, now, windowMs) {
  const data = await rateStore.get(key, { type: 'json' })
  if (!Array.isArray(data)) return []
  return data.filter((ts) => typeof ts === 'number' && now - ts < windowMs)
}

function buildNotificationHtml(fields) {
  const rows = [
    ['Name', fields.name],
    ['Email', fields.email],
    ['Company', fields.company || '—'],
    ['Phone', fields.phone || '—'],
    ['Country', fields.country || '—'],
    ['Product', fields.product || '—'],
    ['Quantity', fields.quantity || '—'],
    ['Packaging', fields.packaging || '—'],
    ['Message', fields.message],
  ]

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #DDE3EA;background:#F6F9FD;font-weight:600;color:#0B2A5B;width:160px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #DDE3EA;color:#161C21;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('')

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#161C21;">
      <div style="background:#0B2A5B;color:#FFFFFF;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h2 style="margin:0;font-size:18px;">New Website Enquiry — Astron Trading Co</h2>
      </div>
      <div style="padding:20px 24px;border:1px solid #DDE3EA;border-top:none;border-radius:0 0 8px 8px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>
  `
}

function buildAutoReplyHtml(name) {
  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#161C21;line-height:1.6;">
      <div style="background:#0B2A5B;color:#FFFFFF;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h2 style="margin:0;font-size:18px;">Astron Trading Co</h2>
      </div>
      <div style="padding:24px;border:1px solid #DDE3EA;border-top:none;border-radius:0 0 8px 8px;">
        <p>Dear ${escapeHtml(name)},</p>
        <p>Thank you for contacting <strong>Astron Trading Co</strong>. We have received your enquiry and our export team in Hyderabad will respond shortly.</p>
        <p>If your request is urgent, you can reach us directly:</p>
        <p style="margin:12px 0;">
          <strong>Phone / WhatsApp:</strong> ${escapeHtml(COMPANY_PUBLIC_PHONE)}<br/>
          <strong>Email:</strong> ${escapeHtml(COMPANY_PUBLIC_EMAIL)}
        </p>
        <p style="color:#41484D;font-size:13px;margin-top:24px;">One World, One Standard — Astron Trading Co</p>
      </div>
    </div>
  `
}

export default async (req, context) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 })
  }

  // Fail closed if any required environment variable is missing
  const missingEnv = getMissingEnvVar()
  if (missingEnv) {
    console.error(`Missing required environment variable: ${missingEnv}`)
    return Response.json(
      { error: 'Service is temporarily unavailable. Please try again later.' },
      { status: 500 }
    )
  }

  const {
    RESEND_API_KEY,
    ENQUIRY_TO,
    FROM_EMAIL,
    HASH_SALT,
    AUTO_REPLY_ENABLED,
  } = process.env

  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const now = Date.now()
  const enquiryId = crypto.randomUUID()
  const clientIp = getClientIp(req, context)
  const ipHash = hashValue(clientIp, HASH_SALT)

  const enquiriesStore = getStore('enquiries')
  const rateStore = getStore('enquiry-rate-limits')

  // 1. Honeypot check: hidden "website" field must be empty
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields: {
        name: sanitizeField(body.name, 120),
        email: sanitizeField(body.email, 254).toLowerCase(),
      },
      ipHash,
      status: 'spam_blocked',
    })
    // Silently return success without sending
    return Response.json({
      ok: true,
      message: 'Thank you for your enquiry. Our export team in Hyderabad will respond shortly.',
    })
  }

  // 2. Minimum fill time check (3 seconds)
  const loadedAt = Number(body.formLoadedAt)
  if (!Number.isFinite(loadedAt) || loadedAt <= 0 || now - loadedAt < MIN_FILL_TIME_MS) {
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields: {
        name: sanitizeField(body.name, 120),
        email: sanitizeField(body.email, 254).toLowerCase(),
      },
      ipHash,
      status: 'spam_blocked',
    })
    return Response.json(
      { error: 'Please take a moment to review your enquiry before submitting.' },
      { status: 400 }
    )
  }

  // 3. Server-side field sanitization & validation
  const fields = {
    name: sanitizeField(body.name, 120),
    email: sanitizeField(body.email, 254).toLowerCase(),
    company: sanitizeField(body.company, 160),
    phone: normalizePhone(sanitizeField(body.phone, 30)),
    country: sanitizeField(body.country, 100),
    product: sanitizeField(body.product, 160),
    quantity: sanitizeField(body.quantity, 160),
    packaging: sanitizeField(body.packaging, 160),
    message: sanitizeField(body.message, 2000, { singleLine: false }),
  }

  if (!fields.name) {
    return Response.json({ error: 'Please enter your full name.' }, { status: 400 })
  }
  if (!fields.email || !isValidEmail(fields.email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (fields.phone && fields.phone.replace(/\D/g, '').length < 6) {
    return Response.json({ error: 'Please enter a valid phone number.' }, { status: 400 })
  }
  if (!fields.message || fields.message.length < 10) {
    return Response.json(
      { error: 'Please provide at least 10 characters in your message.' },
      { status: 400 }
    )
  }
  if (countLinks(fields.message) > 2) {
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'spam_blocked',
    })
    return Response.json(
      { error: 'Messages cannot contain more than 2 links.' },
      { status: 400 }
    )
  }

  // 4. Duplicate protection (24h fingerprint)
  const normalizedMsg = fields.message.toLowerCase().replace(/\s+/g, ' ').trim()
  const fingerprint = hashValue(`${fields.email}|${fields.phone}|${normalizedMsg}`, HASH_SALT)
  const dupKey = `dup/${fingerprint}`
  const existingDup = await rateStore.get(dupKey, { type: 'json' })

  if (existingDup && typeof existingDup.timestamp === 'number' && now - existingDup.timestamp < DUPLICATE_WINDOW_MS) {
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'duplicate',
    })
    return Response.json({
      ok: true,
      duplicate: true,
      message: 'We have already received your enquiry and will reply soon.',
    })
  }

  // 5. Rate limiting (IP, email, phone, and 2-min email cooldown)
  const ipKey = `ip/${ipHash}`
  const emailHash = hashValue(fields.email, HASH_SALT)
  const emailKey = `email/${emailHash}`
  const phoneKey = fields.phone ? `phone/${hashValue(fields.phone, HASH_SALT)}` : null

  const [ipTimestamps, emailTimestamps, phoneTimestamps] = await Promise.all([
    getTimestamps(rateStore, ipKey, now, DAY_MS),
    getTimestamps(rateStore, emailKey, now, DAY_MS),
    phoneKey ? getTimestamps(rateStore, phoneKey, now, DAY_MS) : Promise.resolve([]),
  ])

  const ipRecent10m = ipTimestamps.filter((ts) => now - ts < IP_WINDOW_MS)
  if (ipRecent10m.length >= IP_WINDOW_LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((ipRecent10m[0] + IP_WINDOW_MS - now) / 1000))
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'rate_limited',
    })
    return Response.json(
      { error: 'Too many enquiries submitted. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    )
  }

  if (ipTimestamps.length >= IP_DAILY_LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((ipTimestamps[0] + DAY_MS - now) / 1000))
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'rate_limited',
    })
    return Response.json(
      { error: 'Daily enquiry limit reached. Please try again tomorrow or contact us via WhatsApp.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    )
  }

  const lastEmailTs = emailTimestamps[emailTimestamps.length - 1]
  if (lastEmailTs && now - lastEmailTs < EMAIL_COOLDOWN_MS) {
    const retryAfterSec = Math.max(1, Math.ceil((lastEmailTs + EMAIL_COOLDOWN_MS - now) / 1000))
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'rate_limited',
    })
    return Response.json(
      { error: 'Please wait 2 minutes before sending another enquiry.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    )
  }

  if (emailTimestamps.length >= EMAIL_DAILY_LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((emailTimestamps[0] + DAY_MS - now) / 1000))
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'rate_limited',
    })
    return Response.json(
      { error: 'Daily enquiry limit reached for this email address.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    )
  }

  if (phoneKey && phoneTimestamps.length >= PHONE_DAILY_LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((phoneTimestamps[0] + DAY_MS - now) / 1000))
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'rate_limited',
    })
    return Response.json(
      { error: 'Daily enquiry limit reached for this phone number.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
    )
  }

  // 6. Send email via Resend with idempotency key
  const resend = new Resend(RESEND_API_KEY)
  const productLabel = stripLineBreaks(fields.product || 'General')
  const safeName = stripLineBreaks(fields.name)
  const subject = `New enquiry: ${productLabel} - ${safeName}`.slice(0, 200)
  const recipients = ENQUIRY_TO.split(',').map((s) => s.trim()).filter(Boolean)

  const idempotencyBase = sanitizeField(req.headers.get('x-idempotency-key') || enquiryId, 128)

  const { data: emailData, error: emailError } = await resend.emails.send(
    {
      from: FROM_EMAIL,
      to: recipients,
      replyTo: fields.email,
      subject,
      html: buildNotificationHtml(fields),
    },
    {
      idempotencyKey: `notify/${idempotencyBase}`,
    }
  )

  if (emailError) {
    console.error('Resend send failed:', emailError.name || 'RESEND_ERROR')
    await saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'send_failed',
    })
    return Response.json(
      { error: 'Unable to send your enquiry right now. Please try again or contact us on WhatsApp.' },
      { status: 500 }
    )
  }

  // Optional auto-reply to buyer
  if (String(AUTO_REPLY_ENABLED).toLowerCase() === 'true') {
    const { error: autoReplyError } = await resend.emails.send(
      {
        from: FROM_EMAIL,
        to: [fields.email],
        subject: 'We received your enquiry - Astron Trading Co',
        html: buildAutoReplyHtml(fields.name),
      },
      {
        idempotencyKey: `autoreply/${idempotencyBase}`,
      }
    )
    if (autoReplyError) {
      console.error('Auto-reply failed:', autoReplyError.name || 'RESEND_AUTO_REPLY_ERROR')
    }
  }

  // 7. Save enquiry as sent & update rate-limit / duplicate stores
  await Promise.all([
    saveEnquiryRecord(enquiriesStore, {
      id: enquiryId,
      timestamp: now,
      fields,
      ipHash,
      status: 'sent',
      resendEmailId: emailData?.id || null,
    }),
    rateStore.setJSON(dupKey, { timestamp: now }),
    rateStore.setJSON(ipKey, [...ipTimestamps, now]),
    rateStore.setJSON(emailKey, [...emailTimestamps, now]),
    phoneKey ? rateStore.setJSON(phoneKey, [...phoneTimestamps, now]) : Promise.resolve(),
  ])

  return Response.json({
    ok: true,
    id: enquiryId,
    message: 'Thank you for your enquiry. Our export team in Hyderabad will respond shortly.',
  })
}
