"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart, Facebook, Instagram } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { items } = useCart()
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo with Founder */}
          <div className="hidden md:block flex-shrink-0">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-accent">ENEMY</span>
              <span className="text-xs text-foreground/60 tracking-wider">by Oussema Triter</span>
            </div>
          </div>

          {/* Centered Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <span className="text-xl sm:text-2xl font-black tracking-wider text-accent">ENEMY.</span>
          </div>

          {/* Right side with Cart */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://www.facebook.com/people/ENEMYtn/61568153217856/?locale=fr_CA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-accent transition p-2"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/enemy.tn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-accent transition p-2"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>

            <a
              href="#cart"
              className="relative px-4 sm:px-6 py-2 bg-accent text-background font-black uppercase tracking-wider text-xs sm:text-sm hover:opacity-90 transition flex items-center gap-2"
            >
              <ShoppingCart size={18} />
              Panier
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-background text-xs font-black rounded-full w-6 h-6 flex items-center justify-center border-2 border-background">
                  {cartCount}
                </span>
              )}
            </a>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-accent p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 bg-background/50">
            <a
              href="#hero"
              className="block py-2 px-4 text-xs font-medium uppercase tracking-wider hover:text-accent transition"
            >
              Accueil
            </a>
            <a
              href="#products"
              className="block py-2 px-4 text-xs font-medium uppercase tracking-wider hover:text-accent transition"
            >
              Produits
            </a>
            <a
              href="#features"
              className="block py-2 px-4 text-xs font-medium uppercase tracking-wider hover:text-accent transition"
            >
              Caractéristiques
            </a>

            <div className="flex gap-4 px-4 py-3 border-t border-white/10">
              <a
                href="https://www.facebook.com/people/ENEMYtn/61568153217856/?locale=fr_CA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-accent transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/enemy.tn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-accent transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>

            <a
              href="#cart"
              className="relative flex items-center gap-2 w-[calc(100%-2rem)] mx-4 mt-4 px-6 py-2 bg-accent text-background font-black uppercase tracking-wider text-xs"
            >
              <ShoppingCart size={16} />
              Panier {cartCount > 0 && `(${cartCount})`}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}