'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { startStripeCheckout } from '@/app/actions/start-checkout'
import { EmbeddedStripeCheckout } from '@/components/embedded-stripe-checkout'
import { ADD_ON_PRODUCTS, DEPARTURE_WINDOWS, EXPEDITION_PRODUCTS, MAX_BOOKING_CLIMBERS, PERMIT_FEE, type DepartureWindow } from '@/lib/products'

type PaymentSchedule = 'full' | 'deposit'

function formatUSD(cents: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100)
}

function firstAvailableWindow(productId: string) {
  return (DEPARTURE_WINDOWS[productId] ?? []).find((window) => window.availability === 'open' || window.availability === 'confirmed')
}

export function ExpeditionCheckout({ defaultProductId = 'rainier', defaultDepartureId = '' }: { defaultProductId?: string; defaultDepartureId?: string }) {
  const initialProductId = EXPEDITION_PRODUCTS.some((product) => product.id === defaultProductId) ? defaultProductId : 'rainier'
  const initialWindow = DEPARTURE_WINDOWS[initialProductId]?.find((window) => window.id === defaultDepartureId && (window.availability === 'open' || window.availability === 'confirmed')) ?? firstAvailableWindow(initialProductId)
  const [productId, setProductId] = useState(initialProductId)
  const [departureId, setDepartureId] = useState(initialWindow?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [addOnIds, setAddOnIds] = useState<string[]>(['insurance'])
  const [paymentSchedule, setPaymentSchedule] = useState<PaymentSchedule>('full')
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const requestId = useRef<string | null>(null)

  const product = EXPEDITION_PRODUCTS.find((item) => item.id === productId) ?? EXPEDITION_PRODUCTS[0]
  const departures = DEPARTURE_WINDOWS[productId] ?? []
  const selectedDeparture = departures.find((item) => item.id === departureId)
  const selectedAddOns = ADD_ON_PRODUCTS.filter((item) => addOnIds.includes(item.id))
  const baseCents = product.priceInCents * quantity
  const addOnsCents = selectedAddOns.reduce((total, item) => total + item.priceInCents * quantity, 0)
  const permitCents = PERMIT_FEE.priceInCents * quantity
  const orderTotal = baseCents + addOnsCents + permitCents
  const dueNow = paymentSchedule === 'deposit' ? Math.round(orderTotal * 0.25) : orderTotal
  const balanceLater = orderTotal - dueNow
  const maximumQuantity = Math.min(MAX_BOOKING_CLIMBERS, selectedDeparture?.slotsRemaining ?? 0)

  function changeProduct(nextProductId: string) {
    const nextDeparture = firstAvailableWindow(nextProductId)
    setProductId(nextProductId)
    setDepartureId(nextDeparture?.id ?? '')
    setQuantity(1)
    setClientSecret(null)
    setError('')
    requestId.current = null
  }

  function selectDeparture(window: DepartureWindow) {
    setDepartureId(window.id)
    setQuantity((current) => Math.min(current, window.slotsRemaining))
    setError('')
  }

  function toggleAddOn(addOnId: string) {
    setAddOnIds((current) => current.includes(addOnId) ? current.filter((id) => id !== addOnId) : [...current, addOnId])
  }

  async function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedDeparture || (selectedDeparture.availability !== 'open' && selectedDeparture.availability !== 'confirmed')) {
      setError('Select an available departure window to continue.')
      return
    }
    const values = new FormData(event.currentTarget)
    requestId.current ??= window.crypto.randomUUID()
    setSubmitting(true)
    setError('')
    try {
      const secret = await startStripeCheckout({
        requestId: requestId.current,
        productId,
        departureId,
        quantity,
        addOnIds,
        paymentSchedule,
        fullName: String(values.get('fullName') ?? ''),
        email: String(values.get('email') ?? ''),
        phone: String(values.get('phone') ?? ''),
        citizenship: String(values.get('citizenship') ?? ''),
        emergencyContact: String(values.get('emergencyContact') ?? ''),
        climbingResume: String(values.get('climbingResume') ?? ''),
      })
      setClientSecret(secret)
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Unable to start secure checkout. Contact the expedition desk for help.')
    } finally {
      setSubmitting(false)
    }
  }

  return <main className="checkout-page"><section className="checkout-topline"><div className="checkout-shell"><div><span>PDX &amp; KTM DUAL-BASE OPERATIONS</span><i>•</i><span>EXPEDITION INTAKE</span><i>•</i><strong>SEASON 2026–2027</strong></div><span className="checkout-encryption"><ShieldCheck size={13} /> STRIPE SECURE CHECKOUT</span></div></section><div className="checkout-shell checkout-main"><header className="checkout-page-title"><div><span className="checkout-kicker">TRANSACTION CLEARANCE · STEP 01 OF 03</span><h1>EXPEDITION ROSTER<br /><em>CHECKOUT.</em></h1><p>Confirm your objective and candidate details. Product prices and quantities are validated server-side before Stripe’s secure payment screen opens.</p></div><div className="checkout-package-select"><label htmlFor="package-select">SELECT ALPINE OBJECTIVE / COURSE</label><select id="package-select" value={productId} onChange={(event) => changeProduct(event.target.value)} disabled={Boolean(clientSecret)}>{EXPEDITION_PRODUCTS.map((item) => <option key={item.id} value={item.id}>{item.name} — {formatUSD(item.priceInCents)}</option>)}</select></div></header>
    <div className="checkout-layout"><div className="checkout-main-column"><form className="checkout-form" onSubmit={handleCheckout}><fieldset className="checkout-fieldset" disabled={Boolean(clientSecret)}>
      <section className="checkout-panel"><div className="checkout-step-heading"><div><span>01</span><h2>SELECT A VERIFIED DEPARTURE</h2></div><small>REQUIRED</small></div><p className="checkout-section-note">Choose an available session. Final roster availability is confirmed by operations.</p><div className="checkout-session-list">{departures.map((departure) => <label className={`checkout-session${departure.availability === 'sold-out' || departure.availability === 'pending' ? ' unavailable' : ''}`} key={departure.id}><input type="radio" name="departure" value={departure.id} checked={departureId === departure.id} disabled={departure.availability === 'sold-out' || departure.availability === 'pending'} onChange={() => selectDeparture(departure)} /><span className="checkout-session-detail"><strong>{departure.date}</strong><small>{departure.description}</small></span><span className={`checkout-session-status ${departure.availability}`}>{departure.availability === 'sold-out' ? 'SOLD OUT · WAITLIST' : departure.availability === 'pending' ? 'PENDING RELEASE' : `${departure.slotsRemaining} SPACES LISTED`}</span></label>)}</div><div className="checkout-availability-note"><span>ROSTER STATUS</span><p>Listed availability is subject to final operations review; payment receipts are issued by Stripe.</p></div><div className="checkout-climber-count"><div><label htmlFor="climber-count">NUMBER OF REGISTERED CLIMBERS</label><small>Maximum {MAX_BOOKING_CLIMBERS} participants per booking.</small></div><div><button type="button" aria-label="Remove a climber" onClick={() => setQuantity((count) => Math.max(1, count - 1))} disabled={quantity <= 1}>−</button><output id="climber-count" aria-live="polite">{quantity}</output><button type="button" aria-label="Add a climber" onClick={() => setQuantity((count) => Math.min(maximumQuantity, count + 1))} disabled={quantity >= maximumQuantity}>+</button></div></div></section>
      <section className="checkout-panel"><div className="checkout-step-heading"><div><span>02</span><h2>CLIMBER CREDENTIALS</h2></div><small>CONFIDENTIAL</small></div><p className="checkout-section-note">Use passport-matching details for the manifest. Keep medical information for the confidential follow-up with the expedition team.</p><div className="checkout-field-grid"><label>FULL LEGAL NAME *<input name="fullName" autoComplete="name" placeholder="As shown on passport" required /></label><label>EMAIL ADDRESS *<input name="email" type="email" autoComplete="email" placeholder="climber@domain.com" required /></label><label>PHONE / WHATSAPP *<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (503) 000-0000" required /></label><label>COUNTRY OF CITIZENSHIP *<input name="citizenship" autoComplete="country-name" placeholder="United States" required /></label><label className="checkout-field-wide">EMERGENCY CONTACT (NAME &amp; PHONE) *<input name="emergencyContact" placeholder="Name, relation, phone number" required /></label><label className="checkout-field-wide">TECHNICAL MOUNTAINEERING RESUME *<textarea name="climbingResume" placeholder="List relevant summits, route grades, and completion years." rows={3} required /></label></div></section>
      <section className="checkout-panel"><div className="checkout-step-heading"><div><span>03</span><h2>GEAR &amp; PROTECTION ADD-ONS</h2></div><small>OPTIONAL</small></div><p className="checkout-section-note">Add-ons are priced from the server-side catalog and scaled by climber count.</p><div className="checkout-addon-list">{ADD_ON_PRODUCTS.map((addOn) => <label className="checkout-addon" key={addOn.id}><input type="checkbox" checked={addOnIds.includes(addOn.id)} onChange={() => toggleAddOn(addOn.id)} /><span><strong>{addOn.name}</strong><small>{addOn.description}</small></span><b>+{formatUSD(addOn.priceInCents)}</b></label>)}</div><p className="checkout-promo-note">Promotion codes can be entered securely in the Stripe checkout panel.</p></section>
      <section className="checkout-panel"><div className="checkout-step-heading"><div><span>04</span><h2>PAYMENT SCHEDULE</h2></div><small>CHOOSE ONE</small></div><div className="checkout-payment-plans"><label className={paymentSchedule === 'full' ? 'selected' : ''}><input type="radio" name="paymentSchedule" value="full" checked={paymentSchedule === 'full'} onChange={() => setPaymentSchedule('full')} /><span><strong>PAY IN FULL TODAY</strong><small>Pay the full order total at confirmation.</small></span><b>{formatUSD(orderTotal)}</b></label><label className={paymentSchedule === 'deposit' ? 'selected' : ''}><input type="radio" name="paymentSchedule" value="deposit" checked={paymentSchedule === 'deposit'} onChange={() => setPaymentSchedule('deposit')} /><span><strong>25% DEPOSIT</strong><small>Remaining balance due 30 days before departure.</small></span><b>{formatUSD(paymentSchedule === 'deposit' ? dueNow : Math.round(orderTotal * 0.25))}</b></label></div><button className="checkout-continue" type="submit" disabled={submitting || Boolean(clientSecret) || !selectedDeparture || quantity > maximumQuantity}>{submitting ? 'CREATING SECURE SESSION…' : 'CONTINUE TO STRIPE CHECKOUT'} <ArrowRight size={15} /></button>{error && <p className="checkout-error" role="alert">{error}</p>}<p className="checkout-secure-note"><ShieldCheck size={14} /> Card details are entered in Stripe’s secure payment frame; this site never receives or stores card numbers.</p></section>
    </fieldset></form>
    {clientSecret && <section className="checkout-stripe-panel"><div><span className="checkout-kicker">STEP 05 · SECURE PAYMENT</span><h2>COMPLETE PAYMENT WITH STRIPE</h2><p>Your order has been validated. Complete payment in the secure embedded checkout below.</p></div><EmbeddedStripeCheckout clientSecret={clientSecret} /></section>}
    </div><aside className="checkout-summary"><div className="checkout-summary-card"><div className="checkout-summary-tag"><span>AMGA / IFMGA ACCREDITED</span><small>MAX 4,392M</small></div><h2>{product.name}</h2><p>{selectedDeparture?.description ?? 'Select an available departure.'}</p><div className="checkout-summary-facts"><div><span>DEPARTURE</span><strong>{selectedDeparture?.date ?? 'Select a date'}</strong></div><div><span>GUIDE RATIO</span><strong>COURSE-SPECIFIC</strong></div><div><span>CLIMBERS</span><strong>{quantity}</strong></div></div><div className="checkout-line-items"><div><span>BASE TUITION ({quantity}×)</span><strong>{formatUSD(baseCents)}</strong></div>{selectedAddOns.map((item) => <div key={item.id}><span>{item.name}</span><strong>{formatUSD(item.priceInCents * quantity)}</strong></div>)}<div><span>PERMIT &amp; ENVIRONMENTAL LEVY</span><strong>{formatUSD(permitCents)}</strong></div><div className="checkout-order-total"><span>FULL ORDER VALUE</span><strong>{formatUSD(orderTotal)}</strong></div><div className="checkout-due"><span>TOTAL DUE NOW</span><strong>{formatUSD(dueNow)}</strong></div>{paymentSchedule === 'deposit' && <div className="checkout-balance"><span>BALANCE DUE LATER</span><strong>{formatUSD(balanceLater)}</strong></div>}</div><p className="checkout-summary-foot">Prices, quantities, and selected products are revalidated on the server before checkout. Applicable promo codes are applied by Stripe.</p></div><div className="checkout-policy-card"><ShieldCheck size={17} /><div><strong>PAYMENT &amp; WEATHER POLICY</strong><p>Review the expedition agreement for deposit, cancellation, and weather-transfer terms before confirming.</p></div></div><div className="checkout-contact-card"><span>QUESTIONS BEFORE BOOKING?</span><a href="tel:+15039982034">+1-503-998-2034</a><Link href="/inquire">CONTACT THE EXPEDITION DESK <ArrowRight size={13} /></Link></div></aside></div>
    </div>
  </main>
}
