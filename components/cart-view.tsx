"use client"

import { useState } from "react"
import { Trash2, Minus, Plus } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import CheckoutModal from "./checkout-modal"

export default function CartView() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart()
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  if (items.length === 0) {
    return (
      <section id="cart" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-wider mb-4">Mon Panier</h2>
          <p className="text-base sm:text-lg text-foreground/70">
            Votre panier est vide. Commencez par ajouter des produits!
          </p>
        </div>
      </section>
    )
  }

  return (
    <>
      <section id="cart" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-wider mb-12">
            Mon Panier ({items.length} article{items.length > 1 ? "s" : ""})
          </h2>

          {/* Cart Items */}
          <div className="space-y-4 sm:space-y-6 mb-12">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6"
              >
                {/* Image */}
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full sm:w-32 h-40 sm:h-32 object-cover flex-shrink-0"
                />

                {/* Details */}
                <div className="flex-grow">
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider mb-1">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-foreground/60 mb-4">{item.category}</p>
                  <p className="text-lg sm:text-xl font-black text-accent mb-4">
                    {item.price} DT x {item.quantity} = {item.price * item.quantity} DT
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center bg-background border border-white/10 hover:bg-white/5 transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-black">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-background border border-white/10 hover:bg-white/5 transition"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto px-4 py-2 bg-background border border-red-500/30 text-red-400 hover:bg-red-500/10 transition flex items-center gap-2"
                    >
                      <Trash2 size={16} />
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-card border border-white/10 p-6 sm:p-8 mb-8">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base uppercase tracking-wider">Sous-total:</span>
                <span className="text-lg sm:text-xl font-black">{total} DT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base uppercase tracking-wider">Livraison:</span>
                <span className="text-lg sm:text-xl font-black">7 DT</span>
              </div>
              <div className="border-t border-white/10 pt-3 sm:pt-4 flex justify-between items-center">
                <span className="text-base sm:text-lg font-black uppercase tracking-wider">TOTAL:</span>
                <span className="text-2xl sm:text-3xl font-black text-accent">{total + 7} DT</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="flex-grow bg-accent text-background font-black uppercase tracking-wider py-4 hover:opacity-90 transition text-sm sm:text-base"
              >
                Passer Commande
              </button>
              <button
                onClick={clearCart}
                className="px-6 py-4 bg-background border border-white/10 font-black uppercase tracking-wider hover:bg-white/5 transition text-sm sm:text-base"
              >
                Vider le Panier
              </button>
            </div>
          </div>
        </div>
      </section>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={items}
        total={total + 7}
        onSuccess={clearCart}
      />
    </>
  )
}
