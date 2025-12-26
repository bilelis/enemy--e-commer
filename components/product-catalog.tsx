"use client"

import { useState } from "react"
import { ShoppingCart, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

interface Product {
  id: string
  name: string
  arName: string
  price: string
  image: string
  category: string
  features: string[]
  isBundle?: boolean
}

const products: Product[] = [
  {
    id: "3in1",
    name: "3 IN 1 Anti-Dandruff",
    arName: "ضد القشرة 3 في 1",
    price: "79 DT",
    image: "/images/3-20in-201-20thind-20l9ichra.webp",
    category: "Hair Care",
    features: ["Scalp Cleansing", "Dandruff Control", "Silicon Free"],
  },
  {
    id: "prime-curl",
    name: "Prime Curl - Styling Cream",
    arName: "Prime Curl - كريم التصفيف",
    price: "89 DT",
    image: "/images/curly-20creme.webp",
    category: "Styling",
    features: ["24-Hour Hold", "Matte Finish", "Non-Greasy"],
  },
  {
    id: "ame-parfum",
    name: "Âme – Eau de Parfum",
    arName: "آمي - أو دو بارفوم",
    price: "99 DT",
    image: "/images/c3-82me-20-e2-80-93-20eau-20de-20parfum.webp",
    category: "Fragrance",
    features: ["Long Lasting", "Premium Notes", "Signature Scent"],
  },
  {
    id: "hair-fortifying",
    name: "Hair Fortifying Set",
    arName: "مجموعة تقوية الشعر",
    price: "149 DT",
    image:
      "/images/d8-b6-d8-af-20-d8-aa-d8-b3-d8-a7-d9-82-d8-b7-20-d8-a7-d9-84-d8-b4-d8-b9-d8-b1-20hair-20fortifying.webp",
    category: "Anti-Loss",
    features: ["Strengthens Roots", "Prevents Hair Loss", "Silicon Free"],
  },
  {
    id: "beard-treatment",
    name: "Beard Treatment Kit",
    arName: "مجموعة العناية باللحية",
    price: "119 DT",
    image:
      "/images/d8-a7-d9-84-d8-b9-d9-86-d8-a7-d9-8a-d8-a9-20-d8-a8-d8-a7-d9-84-d9-84-d8-ad-d9-8a-d8-a9-20enemy-20beard-20treatment.webp",
    category: "Beard Care",
    features: ["Clear Wash", "Beard Elixir", "Natural Ingredients"],
  },
  {
    id: "dandruff-pack",
    name: "Dandruff Control Pack",
    arName: "مجموعة ضد القشرة",
    price: "139 DT",
    image: "/images/pack-20dandruff-20control.webp",
    category: "Hair Care",
    features: ["Shampoo + Conditioner", "Complete Solution", "Hydrating"],
  },
  {
    id: "bundle-3in1",
    name: "The Discipline Bundle: 3-IN-1",
    arName: "حزمة الانضباط: 3 في 1",
    price: "99 DT",
    image: "/images/3-20in-201-20thind-20l9ichra.webp",
    category: "Bundles",
    features: ["Prime Curl", "The Cleanser", "Texture Spray"],
    isBundle: true,
  },
]

interface ProductCatalogProps {
  onProductSelect: (id: string) => void
  onOrderClick: () => void
}

export default function ProductCatalog({ onProductSelect, onOrderClick }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))]
  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="products" className="py-20 px-4 bg-background relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Our Collection
          </h2>
          <p className="text-white/60 font-medium uppercase tracking-wide text-sm mb-8">
            Engineered for Tunisian Excellence
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 sm:px-6 py-2 text-xs sm:text-sm font-black uppercase tracking-wider transition duration-300 ${
                  selectedCategory === cat
                    ? "bg-accent text-background"
                    : "border border-white/20 text-white/70 hover:border-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className={`group relative overflow-hidden border transition duration-500 cursor-pointer transform hover:scale-105 ${
                product.isBundle
                  ? "lg:col-span-1 sm:col-span-2 border-accent bg-accent/5"
                  : "border-white/10 bg-card/50"
              } backdrop-blur-sm hover:border-accent`}
            >
              <div className="relative h-64 sm:h-80 overflow-hidden bg-black/30">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className={`w-full h-full object-cover transition duration-500 transform ${
                    hoveredProduct === product.id ? "scale-110" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="mb-3 inline-block">
                  <span
                    className={`text-xs uppercase tracking-widest font-bold ${
                      product.isBundle ? "text-accent" : "text-accent/70"
                    }`}
                  >
                    {product.category}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider mb-1">{product.name}</h3>
                <p className="text-sm text-white/60 mb-4 font-medium">{product.arName}</p>

                {/* Features */}
                <div className="mb-6 space-y-1">
                  {product.features.map((feature, idx) => (
                    <p key={idx} className="text-xs text-white/50 font-medium">
                      • {feature}
                    </p>
                  ))}
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-accent">{product.price}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onOrderClick()
                      onProductSelect(product.id)
                    }}
                    className="p-2 sm:p-3 border border-accent text-accent hover:bg-accent hover:text-background transition duration-300 group/btn"
                  >
                    <ShoppingCart size={20} className="group-hover/btn:scale-110 transition" />
                  </button>
                </div>
              </div>

              {hoveredProduct === product.id && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-end justify-center p-4 sm:p-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onOrderClick()
                      onProductSelect(product.id)
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-accent text-background font-black uppercase tracking-wider text-sm hover:opacity-90 transition"
                  >
                    Commander <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
