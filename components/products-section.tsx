"use client"

import { useState } from "react"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"
import CheckoutModal from "@/components/checkout-modal"

// Get products from data file
import { PRODUCTS } from "@/lib/products-data"

export default function ProductsSection() {
  const { addToCart, items } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const handleAddToCart = (product: (typeof PRODUCTS)[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    })
  }

  const handleViewCartCheckout = () => {
    setShowCheckout(true)
  }

  return (
    <section id="products" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-wider mb-4 text-center">
          Notre Collection Complète
        </h2>
        <p className="text-sm sm:text-base text-foreground/70 text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
          Découvrez tous nos produits premium pour la groomage discipliné. Chaque produit est conçu avec précision pour
          l'homme moderne.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className={`group relative bg-card border border-white/10 hover:border-accent/50 transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer ${product.id === 'curly-cream' ? 'ring-2 ring-accent ring-offset-2 ring-offset-background' : ''}`}>
              {product.badge && (
                <div className="absolute top-4 right-4 z-10 bg-accent text-background text-xs font-black uppercase px-3 py-1 tracking-wider">
                  {product.badge}
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 sm:h-80 bg-background/50 overflow-hidden flex items-center justify-center">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <span className="text-xs text-accent font-black uppercase tracking-wider mb-2">
                  {product.category}
                </span>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-wider mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-xs sm:text-sm text-foreground/60 mb-4 flex-grow">{product.description}</p>

                {/* Pricing */}
                <div className="mb-6 space-y-1">
                  {product.originalPrice && (
                    <p className="text-xs text-foreground/50 line-through">{product.originalPrice} DT</p>
                  )}
                  <p className="text-xl sm:text-2xl font-black text-accent">{product.price} DT</p>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full border-2 border-accent text-accent font-black uppercase tracking-wider py-3 hover:bg-accent hover:text-background transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Ajouter au Panier
                  </button>
                  <Link href={`/product/${product.id}`}>
                    <button
                      className="w-full border-2 border-white/10 text-foreground font-black uppercase tracking-wider py-3 hover:border-accent hover:text-accent transition"
                    >
                      Voir Produit
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout Button for Cart Items */}
        {items.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={handleViewCartCheckout}
              className="px-8 py-4 bg-accent text-background font-black uppercase tracking-wider text-lg hover:opacity-90 transition flex items-center gap-3"
            >
              <ShoppingCart size={24} />
              Passer Commande ({items.length} {items.length > 1 ? 'produits' : 'produit'})
            </button>
          </div>
        )}

        {/* Checkout Modal for Cart Items */}
        {showCheckout && (
          <CheckoutModal 
            isOpen={showCheckout} 
            onClose={() => setShowCheckout(false)} 
            onSuccess={() => {}}
          />
        )}
      </div>
    </section>
  )
}