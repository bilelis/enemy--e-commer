"use client"

import { motion } from "framer-motion"

export default function PhilosophySection() {
  return (
    <section className="py-20 px-4 bg-card relative border-t border-white/10">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8">
            Our Philosophy
          </h2>

          <p className="text-base sm:text-lg text-white/70 font-medium leading-relaxed mb-6">
            At ENEMY Cosmetics, we believe grooming is not vanity—it's discipline. Every product is engineered for the
            modern Tunisian man who demands excellence in every aspect of his life.
          </p>

          <p className="text-base sm:text-lg text-white/70 font-medium leading-relaxed">
            We stand for vision with purpose, and deliver with unwavering discipline. Because true masculinity is
            measured by the standards you set for yourself.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: "VISION", value: "Clear" },
              { label: "DISCIPLINE", value: "Unwavering" },
              { label: "QUALITY", value: "Uncompromising" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-background border border-white/10 hover:border-accent transition"
              >
                <div className="text-accent font-black text-2xl mb-2">{item.value}</div>
                <div className="text-white/60 uppercase font-bold tracking-wider text-xs">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
