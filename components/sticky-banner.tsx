"use client"

import { Truck, CreditCard } from "lucide-react"

export default function StickyBanner() {
  return (
    <div className="sticky top-0 z-40 bg-accent text-background py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider">
          <Truck size={16} />
          Livraison 24/48h sur toute la Tunisie
        </div>
        <div className="h-4 w-px bg-background/30 hidden sm:block" />
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider">
          <CreditCard size={16} />
          Paiement à la livraison
        </div>
      </div>
    </div>
  )
}
