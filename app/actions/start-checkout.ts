'use server'

import type Stripe from 'stripe'
import { ADD_ON_PRODUCTS, DEPARTURE_WINDOWS, EXPEDITION_PRODUCTS, MAX_BOOKING_CLIMBERS, PERMIT_FEE } from '@/lib/products'
import { stripe } from '@/lib/stripe'

interface CheckoutRequest {
  requestId: string
  productId: string
  departureId: string
  quantity: number
  addOnIds: string[]
  paymentSchedule: 'full' | 'deposit'
  fullName: string
  email: string
  phone: string
  citizenship: string
  emergencyContact: string
  climbingResume: string
}

function cleanText(value: unknown, field: string, maxLength = 200) {
  if (typeof value !== 'string') throw new Error(`Invalid ${field}.`)
  const cleaned = value.trim()
  if (!cleaned || cleaned.length > maxLength) throw new Error(`Please provide a valid ${field}.`)
  return cleaned
}

export async function startStripeCheckout(request: CheckoutRequest) {
  const requestId = cleanText(request?.requestId, 'request identifier', 80)
  if (!/^[0-9a-f-]{36}$/i.test(requestId)) throw new Error('Invalid checkout request identifier.')

  const productId = cleanText(request?.productId, 'expedition selection', 80)
  const product = EXPEDITION_PRODUCTS.find((item) => item.id === productId)
  if (!product) throw new Error('Please select an available expedition.')

  const departureId = cleanText(request?.departureId, 'departure window', 100)
  const departure = (DEPARTURE_WINDOWS[product.id] ?? []).find((window) => window.id === departureId)
  if (!departure || departure.availability === 'sold-out' || departure.availability === 'pending') {
    throw new Error('That departure is unavailable. Please choose another window.')
  }

  const quantity = Number(request?.quantity)
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_BOOKING_CLIMBERS) {
    throw new Error(`A booking may include 1–${MAX_BOOKING_CLIMBERS} climbers.`)
  }
  if (quantity > departure.slotsRemaining) {
    throw new Error('The selected departure has fewer listed spaces than your booking quantity. Please contact operations to confirm availability.')
  }

  if (!Array.isArray(request?.addOnIds) || request.addOnIds.length > ADD_ON_PRODUCTS.length) {
    throw new Error('Invalid add-on selection.')
  }
  const addOnIds = [...new Set(request.addOnIds.map((id) => cleanText(id, 'add-on selection', 80)))]
  const addOns = addOnIds.map((id) => ADD_ON_PRODUCTS.find((item) => item.id === id))
  if (addOns.some((item) => !item)) throw new Error('One or more selected add-ons are unavailable.')

  const paymentSchedule = request?.paymentSchedule
  if (paymentSchedule !== 'full' && paymentSchedule !== 'deposit') throw new Error('Invalid payment schedule.')

  const fullName = cleanText(request?.fullName, 'full legal name', 120)
  const email = cleanText(request?.email, 'email address', 200).toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please provide a valid email address.')
  const phone = cleanText(request?.phone, 'phone number', 40)
  const citizenship = cleanText(request?.citizenship, 'country of citizenship', 80)
  const emergencyContact = cleanText(request?.emergencyContact, 'emergency contact', 160)
  const climbingResume = cleanText(request?.climbingResume, 'climbing resume', 500)

  const selectedAddOns = addOns as (typeof ADD_ON_PRODUCTS)[number][]
  const fullSubtotal = (product.priceInCents + PERMIT_FEE.priceInCents + selectedAddOns.reduce((sum, item) => sum + item.priceInCents, 0)) * quantity
  const dueNow = paymentSchedule === 'deposit' ? Math.round(fullSubtotal * 0.25) : fullSubtotal
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = []

  if (paymentSchedule === 'deposit') {
    lineItems.push({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `25% booking deposit — ${product.name}`,
          description: `Deposit toward ${quantity} climber(s) for ${departure.date}. Remaining balance: $${((fullSubtotal - dueNow) / 100).toFixed(2)} USD.`,
        },
        unit_amount: dueNow,
      },
      quantity: 1,
    })
  } else {
    lineItems.push({
      price_data: { currency: 'usd', product_data: { name: product.name, description: product.description }, unit_amount: product.priceInCents },
      quantity,
    })
    for (const addOn of selectedAddOns) {
      lineItems.push({
        price_data: { currency: 'usd', product_data: { name: addOn.name, description: addOn.description }, unit_amount: addOn.priceInCents },
        quantity,
      })
    }
    lineItems.push({
      price_data: { currency: 'usd', product_data: { name: PERMIT_FEE.name, description: PERMIT_FEE.description }, unit_amount: PERMIT_FEE.priceInCents },
      quantity,
    })
  }

  const session = await stripe.checkout.sessions.create({
    ui_mode: 'embedded_page',
    redirect_on_completion: 'never',
    mode: 'payment',
    allow_promotion_codes: true,
    customer_email: email,
    client_reference_id: requestId,
    line_items: lineItems,
    metadata: {
      request_id: requestId,
      product_id: product.id,
      departure_id: departure.id,
      departure_date: departure.date.slice(0, 490),
      climber_count: String(quantity),
      payment_schedule: paymentSchedule,
      full_package_total_cents: String(fullSubtotal),
      balance_due_later_cents: String(fullSubtotal - dueNow),
      add_on_ids: addOnIds.join(',').slice(0, 490) || 'none',
      candidate_name: fullName.slice(0, 490),
      candidate_phone: phone.slice(0, 490),
      citizenship: citizenship.slice(0, 490),
      emergency_contact: emergencyContact.slice(0, 490),
      climbing_resume: climbingResume.slice(0, 490),
    },
  }, { idempotencyKey: requestId })

  if (!session.client_secret) throw new Error('Stripe did not return an embedded checkout session.')
  return session.client_secret
}
