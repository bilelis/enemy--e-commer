"use client"

import { useState } from "react"
import { CartProvider } from "@/lib/cart-context"
import StickyBanner from "@/components/sticky-banner"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import PhilosophySection from "@/components/philosophy-section"
import ProductsSection from "@/components/products-section"
import CartView from "@/components/cart-view"
import FeatureGrid from "@/components/feature-grid"
import TrustBadges from "@/components/trust-badges"
import CheckoutModal from "@/components/checkout-modal"
import Footer from "@/components/footer"
import Schema from "@/components/schema"

export default function Home() {
  const [showCheckout, setShowCheckout] = useState(false)

  return (
    <CartProvider>
      <main className="bg-background text-foreground">
        <Schema />
        <StickyBanner />
        <Navbar />
        <HeroSection onOrderClick={() => setShowCheckout(true)} onBundleClick={() => setShowCheckout(true)} />
        <PhilosophySection />
        <ProductsSection />
        <CartView />
        <FeatureGrid />
        <TrustBadges />
        <Footer />
      </main>
    </CartProvider>
  )
}