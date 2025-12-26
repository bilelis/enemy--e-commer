"use client"

import { Shield, Zap, Leaf, Award, Droplet, Flame } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "24-Hour Hold",
    description: "Superior grip engineered for discipline and control",
  },
  {
    icon: Zap,
    title: "Matte Finish",
    description: "Natural, non-glossy look for modern men",
  },
  {
    icon: Leaf,
    title: "Natural Formula",
    description: "Premium ingredients, silicon-free craftsmanship",
  },
  {
    icon: Award,
    title: "Tunisian Excellence",
    description: "Crafted with discipline for the modern man",
  },
  {
    icon: Droplet,
    title: "Hydrating",
    description: "Deep hydration for healthy scalp and hair",
  },
  {
    icon: Flame,
    title: "Long Lasting",
    description: "Performance that doesn't fade throughout the day",
  },
]

export default function FeatureGrid() {
  return (
    <section id="features" className="py-16 sm:py-20 px-4 bg-card relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Why Choose ENEMY
          </h2>
          <p className="text-white/60 font-medium uppercase tracking-wide text-sm">
            Engineering Excellence for Tunisia
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group bg-background p-6 sm:p-8 border border-white/10 hover:border-accent transition duration-300 transform hover:scale-105 cursor-default"
              >
                <div className="mb-6 inline-block p-3 bg-accent/10 group-hover:bg-accent group-hover:text-background transition">
                  <Icon size={32} />
                </div>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider mb-3">{feature.title}</h3>
                <p className="text-white/60 font-medium text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
