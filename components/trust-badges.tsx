"use client"

import { Truck, CreditCard } from "lucide-react"

export default function TrustBadges() {
  return (
    <section className="py-12 sm:py-16 px-4 bg-background border-t border-white/10 relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
          <div className="flex items-start sm:items-center gap-4 p-4 sm:p-6 bg-card border border-white/10 hover:border-accent transition">
            <div className="flex-shrink-0 mt-1 sm:mt-0">
              <Truck size={28} className="text-accent" />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-wider text-sm mb-1">Livraison Rapide</h3>
              <p className="text-white/60 text-xs sm:text-sm font-medium">Sur toute la Tunisie</p>
            </div>
          </div>

          <div className="flex items-start sm:items-center gap-4 p-4 sm:p-6 bg-card border border-white/10 hover:border-accent transition">
            <div className="flex-shrink-0 mt-1 sm:mt-0">
              <CreditCard size={28} className="text-accent" />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-wider text-sm mb-1">Paiement à la Livraison</h3>
              <p className="text-white/60 text-xs sm:text-sm font-medium">Sécurisé et Fiable</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
