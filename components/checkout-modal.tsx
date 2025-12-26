"use client"

import type React from "react"

import { useState } from "react"
import { X, Plus, Minus } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { CartItem } from "@/lib/cart-context"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  product?: {
    id: string
    name: string
    price: number
    image: string
    category: string
  }
  items?: CartItem[]
  total?: number
  onSuccess: () => void
}

const TUNISIAN_CITIES = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Nabeul",
  "Sousse",
  "Monastir",
  "Mahdia",
  "Sfax",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gafsa",
  "Tozeur",
  "Kébili",
  "Medenine",
  "Tataouine",
  "Gabès",
  "Djerba",
  "Jendouba",
  "Le Kef",
  "Siliana",
  "Béja",
]

export default function CheckoutModal({ isOpen, onClose, product, items: propItems, total: propTotal, onSuccess }: CheckoutModalProps) {
  const { items: cartItems, total: cartTotal, updateQuantity, removeFromCart } = useCart()
  
  // Use passed props if available, otherwise use cart context
  const items = propItems || cartItems
  const total = propTotal || cartTotal
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    address: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = "Le nom complet est requis"
    if (!formData.phone.trim()) newErrors.phone = "Le numéro de téléphone est requis"
    if (!formData.city) newErrors.city = "Sélectionnez une ville"
    if (!formData.address.trim()) newErrors.address = "L'adresse est requise"

    // Basic phone validation for Tunisia (8 digits)
    if (formData.phone && !/^\d{8}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Numéro invalide (8 chiffres)"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Calculate prices
      // Send data to API
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          phone: formData.phone,
          city: formData.city,
          address: formData.address,
          total: "86.00" // Fixed total as per requirements
        }),
      });

      // Check if response is JSON or HTML
      const contentType = response.headers.get('content-type');
      
      if (response.ok) {
        alert("Commande Envoyée !");
        onSuccess();
        onClose();
      } else {
        let result;
        if (contentType && contentType.includes('application/json')) {
          result = await response.json();
        } else {
          // Handle HTML error response
          console.error("Erreur serveur HTML reçue");
          result = { error: 'Erreur serveur: Veuillez contacter l\'administrateur' };
        }
        console.error("Erreur lors de la commande:", result.error);
        alert("Erreur lors de l'envoi de la commande. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Erreur lors de la commande:", error);
      alert("Erreur réseau. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  }

  if (!isOpen) return null

  // Calculate prices
  const subtotal = total
  const shipping = subtotal > 100 ? 0 : 7
  const finalTotal = subtotal + shipping

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row">
        {/* Left side - Cart items and details */}
        <div className="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-white/10">
          <h3 className="text-xl font-black uppercase tracking-wider mb-6">Votre Panier</h3>
          
          {items.length === 0 ? (
            <p className="text-foreground/70 text-center py-8">Votre panier est vide</p>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 border border-white/10">
                  <div className="w-16 h-16 bg-background border border-white/10 flex items-center justify-center">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-10 h-10 object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-black text-sm uppercase">{item.name}</h4>
                    <p className="text-foreground/70 text-xs">{item.category}</p>
                    <p className="text-foreground/70 text-sm">{item.price} DT x {item.quantity}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="font-black text-sm">{item.price * item.quantity} DT</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 text-xs mt-1"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Order Summary */}
          <div className="mt-6 border border-white/10 p-4">
            <h4 className="font-black uppercase tracking-wider mb-3 text-center">Résumé de la Commande</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Sous-total:</span>
                <span className="font-black">{subtotal.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison:</span>
                <span className="font-black">{shipping.toFixed(2)} DT</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between font-black text-lg text-accent">
                <span>Total:</span>
                <span>{finalTotal.toFixed(2)} DT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="w-full md:w-1/2 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black uppercase tracking-wider">Checkout</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/10 transition">
              <X size={24} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2">Nom Complet *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Votre nom complet"
                className="w-full bg-background border border-white/10 px-4 py-3 text-foreground placeholder:text-foreground/30 focus:border-accent outline-none transition"
                required
              />
              {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2">Numéro de Téléphone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                placeholder="Ex: 95123456"
                maxLength={8}
                className="w-full bg-background border border-white/10 px-4 py-3 text-foreground placeholder:text-foreground/30 focus:border-accent outline-none transition"
                required
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2">Ville *</label>
              <select
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-background border border-white/10 px-4 py-3 text-foreground focus:border-accent outline-none transition"
                required
              >
                <option value="">Sélectionnez une ville</option>
                {TUNISIAN_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
            </div>

            {/* Full Address */}
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2">Adresse Complète *</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Votre adresse complète"
                className="w-full bg-background border border-white/10 px-4 py-3 text-foreground placeholder:text-foreground/30 focus:border-accent outline-none transition"
                required
              />
              {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent text-background font-black uppercase tracking-wider py-4 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLoading ? "Chargement..." : "Buy Now"}
            </button>

            <p className="text-xs text-foreground/60 text-center">
              Votre commande sera envoyée par email.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}