"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface HeroSectionProps {
  onOrderClick: () => void
  onBundleClick: () => void
}

export default function HeroSection({ onOrderClick, onBundleClick }: HeroSectionProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen w-full bg-background flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute top-0 left-0 w-96 h-96 bg-accent/5 blur-3xl"
          style={{
            transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`,
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 blur-3xl"
          style={{
            transform: `translate(${-mousePos.x * 0.02}px, ${-mousePos.y * 0.02}px)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-block"
        >
          <span className="text-xs uppercase tracking-widest text-accent/80 font-bold">LIMITED OFFER</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-tight"
        >
          The Discipline
          <br />
          <span className="text-accent">Bundle: 3-IN-1</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/70 font-medium uppercase tracking-wide mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          The ultimate arsenal for self-mastery. Get the Prime Curl, The Cleanser, and The Texture Spray in one elite
          package.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="text-lg sm:text-2xl text-white/50 line-through font-bold">Compare at 267 DT</div>
          <div className="text-4xl sm:text-5xl font-black text-accent">99 DT</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button
            onClick={onBundleClick}
            className="px-6 sm:px-10 py-3 sm:py-4 bg-accent text-background font-black uppercase tracking-wider text-sm hover:opacity-90 transition duration-300 transform hover:scale-105"
          >
            Acheter Maintenant
          </button>
          <a
            href="#products"
            className="px-6 sm:px-10 py-3 sm:py-4 border border-accent text-accent font-black uppercase tracking-wider text-sm hover:bg-accent/10 transition duration-300"
          >
            Voir tous les produits
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xs sm:text-sm uppercase tracking-widest text-white/50 font-bold"
        >
          Driven by Vision. Delivered by Discipline.
        </motion.p>
      </div>
    </section>
  )
}
