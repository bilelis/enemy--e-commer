"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { X } from "lucide-react"

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  selectedProduct?: string | null
}

const products: Record<string, { name: string; price: number }> = {
  "bundle-3in1": { name: "The Discipline Bundle: 3-IN-1", price: 99 },
  "3in1": { name: "3 IN 1 Anti-Dandruff", price: 79 },
  "prime-curl": { name: "Prime Curl - Styling Cream", price: 89 },
  "ame-parfum": { name: "Âme – Eau de Parfum", price: 99 },
  "hair-fortifying": { name: "Hair Fortifying Set", price: 149 },
  "beard-treatment": { name: "Beard Treatment Kit", price: 119 },
  "dandruff-pack": { name: "Dandruff Control Pack", price: 139 },
}

export default function OrderModal({ isOpen, onClose, selectedProduct }: OrderModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    city: "",
    productId: selectedProduct || "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentProduct = useMemo(() => {
    if (formData.productId && products[formData.productId]) {
      return products[formData.productId]
    }
    return null
  }, [formData.productId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!formData.fullName || !formData.phoneNumber || !formData.city || !formData.productId) {
      alert("Veuillez remplir tous les champs")
      setIsSubmitting(false)
      return
    }

    const product = products[formData.productId]
    if (!product) {
      alert("Produit invalide")
      setIsSubmitting(false)
      return
    }

    const message = `New Order: ${product.name} | Customer: ${formData.fullName} | Phone: ${formData.phoneNumber} | City: ${formData.city} | Price: ${product.price} DT`
    const encodedMessage = encodeURIComponent(message)

    // Send data to our email API instead of WhatsApp
    const response = await fetch('/api/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.fullName,
        phone: formData.phoneNumber,
        city: formData.city,
        address: "Not specified", // Address is not collected in this modal
        total: `${currentProduct?.price || 0}`
      }),
    });

    if (response.ok) {
      alert("Commande Envoyée !");
    } else {
      alert("Erreur lors de l'envoi de la commande. Veuillez réessayer.");
    }

    setIsSubmitting(false)
    onClose()
    setFormData({ fullName: "", phoneNumber: "", city: "", productId: "" })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-card max-w-md w-full border border-white/10 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="sticky top-6 right-6 float-right text-white/60 hover:text-accent transition z-10 bg-card p-2"
        >
          <X size={24} />
        </button>

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-2">Commandez Maintenant</h2>
          <p className="text-white/60 font-medium mb-6 uppercase text-xs tracking-wider">ENEMY COSMETICS</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <select
                name="productId"
                value={formData.productId}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background border border-white/10 text-foreground placeholder-white/40 font-medium text-sm uppercase tracking-wide focus:outline-none focus:border-accent transition"
              >
                <option value="">Sélectionner Produit</option>
                {Object.entries(products).map(([key, product]) => (
                  <option key={key} value={key}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            {currentProduct && (
              <div className="p-3 bg-accent/10 border border-accent/30 text-accent text-sm font-medium uppercase tracking-wide">
                {currentProduct.name} - {currentProduct.price} DT
              </div>
            )}

            <div>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Nom Complet"
                className="w-full px-4 py-3 bg-background border border-white/10 text-foreground placeholder-white/40 font-medium text-sm uppercase tracking-wide focus:outline-none focus:border-accent transition"
              />
            </div>

            <div>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Numéro de Téléphone"
                className="w-full px-4 py-3 bg-background border border-white/10 text-foreground placeholder-white/40 font-medium text-sm uppercase tracking-wide focus:outline-none focus:border-accent transition"
              />
            </div>

            <div>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background border border-white/10 text-foreground font-medium text-sm uppercase tracking-wide focus:outline-none focus:border-accent transition"
              >
                <option value="">Sélectionner Ville</option>
                <option value="Tunis">Tunis</option>
                <option value="Ariana">Ariana</option>
                <option value="Ben Arous">Ben Arous</option>
                <option value="Manouba">Manouba</option>
                <option value="Nabeul">Nabeul</option>
                <option value="Zaghouan">Zaghouan</option>
                <option value="Sousse">Sousse</option>
                <option value="Monastir">Monastir</option>
                <option value="Mahdia">Mahdia</option>
                <option value="Sfax">Sfax</option>
                <option value="Gabès">Gabès</option>
                <option value="Médenine">Médenine</option>
                <option value="Tataouine">Tataouine</option>
                <option value="Gafsa">Gafsa</option>
                <option value="Tozeur">Tozeur</option>
                <option value="Kébili">Kébili</option>
                <option value="Kairouan">Kairouan</option>
                <option value="Kasserine">Kasserine</option>
                <option value="Sidi Bouzid">Sidi Bouzid</option>
                <option value="Siliana">Siliana</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-accent text-background font-black uppercase tracking-wider text-sm hover:opacity-90 transition disabled:opacity-50"
            >
              {isSubmitting ? "Envoi..." : "Confirmer la commande"}
            </button>
          </form>

          <p className="text-white/40 text-xs font-medium mt-4 text-center uppercase tracking-wide">
            Votre commande sera envoyée par email
          </p>
        </div>
      </div>
    </div>
  )
}
