"use client"

import type React from "react"

import { useState } from "react"
import { ShoppingCart, ArrowLeft } from "lucide-react"
import { CartProvider, useCart } from "@/lib/cart-context"
import { PRODUCTS } from "@/lib/products-data"
import Link from "next/link"
import { useParams } from "next/navigation"
import CheckoutModal from "@/components/checkout-modal"

const CITIES = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Sfax",
  "Sousse",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gabès",
  "Médenine",
  "Tataouine",
  "Gafsa",
  "Tozeur",
  "Kebili",
  "Mahdia",
  "Monastir",
  "Nabeul",
  "Jendouba",
  "Bizerte",
  "Siliana",
  "Zaghouan",
  "Kébili",
]

function ProductPageContent() {
  const params = useParams()
  const productId = params.id as string
  const product = PRODUCTS.find((p) => p.id === productId)

  const { addToCart } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4">Produit Non Trouvé</h1>
          <Link href="/" className="text-accent hover:underline">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    )
  }

  // Generate product schema for current product
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": `https://enemy.tn${product.image}`,
    "description": product.fullDescription || product.description,
    "sku": product.id,
    "brand": {
      "@type": "Brand",
      "name": "ENEMY"
    },

    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "ENEMY"
      }
    },
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "TND",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": product.price,
        "priceCurrency": "TND",
        "valueAddedTaxIncluded": "false"
      },
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "ENEMY Cosmetics"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "7.00",
          "currency": "TND"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "TN"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "businessDays": {
            "@type": "OpeningHoursSpecification",
            "validFrom": "1",
            "validThrough": "2"
          }
        }
      }
    }
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    })
  }

  const handleQuickBuy = () => {
    // Add the current product to cart before showing checkout
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    })
    setShowCheckout(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition">
            <ArrowLeft size={20} />
            <span className="text-sm font-black uppercase">Retour</span>
          </Link>
          <h1 className="font-black text-xl uppercase tracking-wider">ENEMY.</h1>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <div className="flex items-center justify-center bg-card border border-white/10 min-h-96 sm:min-h-[600px] p-6 sm:p-8">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-contain max-w-sm"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              {product.arabicName && (
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-wider mb-2">
                  {product.name}
                </h1>
              )}
              {product.arabicName && (
                <p className="text-xl sm:text-2xl font-black text-accent mb-4">{product.arabicName}</p>
              )}
              {!product.arabicName && (
                <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider mb-4">{product.name}</h1>
              )}

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl sm:text-4xl font-black text-accent">{product.price}DT</span>
                {product.originalPrice && (
                  <span className="text-lg text-foreground/50 line-through">{product.originalPrice}DT</span>
                )}
              </div>

              {product.badge && (
                <div className="inline-block bg-accent text-background px-4 py-2 font-black text-sm uppercase mb-6">
                  {product.badge}
                </div>
              )}
            </div>

            <p className="text-foreground/80 text-sm sm:text-base mb-8 leading-relaxed">{product.fullDescription}</p>

            {product.features && (
              <div className="mb-8 space-y-3">
                <h3 className="font-black uppercase text-sm tracking-wider mb-4">Caractéristiques</h3>
                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-accent" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart and Quick Buy Buttons */}
            <div className="mb-8 space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full border-2 border-accent text-accent font-black uppercase tracking-wider py-4 text-lg hover:bg-accent hover:text-background transition flex items-center justify-center gap-3"
              >
                <ShoppingCart size={24} />
                Ajouter au Panier
              </button>

              <button
                onClick={handleQuickBuy}
                className="w-full bg-accent text-background font-black uppercase tracking-wider py-4 text-lg hover:opacity-90 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal 
          isOpen={showCheckout} 
          onClose={() => setShowCheckout(false)} 
          onSuccess={() => {}}
        />
      )}
    </main>
  )
}

export default function ProductPage() {
  return (
    <CartProvider>
      <ProductPageContent />
    </CartProvider>
  )
}