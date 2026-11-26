import type { Metadata } from 'next'
import { ExpeditionCheckout } from '@/components/expedition-checkout'
import { ExpeditionHeader, LandingFooter } from '@/components/site-chrome'
import { EXPEDITION_PRODUCTS } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Secure Expedition Checkout | Himalayan Zen',
  description: 'Review an expedition booking, select a departure, and complete payment securely through Stripe.',
}

type CheckoutPageProps = {
  searchParams: Promise<{ product?: string | string[]; session?: string | string[] }>
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams
  const requestedProduct = Array.isArray(params.product) ? params.product[0] : params.product
  const requestedSession = Array.isArray(params.session) ? params.session[0] : params.session
  const defaultProductId = EXPEDITION_PRODUCTS.some((product) => product.id === requestedProduct) ? requestedProduct! : 'rainier'

  return <><ExpeditionHeader /><ExpeditionCheckout defaultProductId={defaultProductId} defaultDepartureId={requestedSession ?? ''} /><LandingFooter /></>
}
