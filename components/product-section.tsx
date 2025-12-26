"use client"

interface ProductSectionProps {
  onOrderClick: () => void
}

export default function ProductSection({ onOrderClick }: ProductSectionProps) {
  return (
    <section id="product" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="flex justify-center">
            <img
              src="/premium-men-s-hair-styling-product-prime-curl-matt.jpg"
              alt="Prime Curl - Premium Men's Hair Styling"
              className="w-full max-w-md"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-accent font-black uppercase tracking-widest text-sm mb-4">Prime Collection</p>

            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">Prime Curl</h2>

            <p className="text-white/70 font-medium text-lg mb-8">
              The ultimate premium men's hair styling solution. Engineered with discipline, crafted for performance.
            </p>

            {/* Price */}
            <div className="mb-8">
              <p className="text-accent font-black uppercase tracking-wider text-sm mb-2">Price</p>
              <p className="text-4xl md:text-5xl font-black tracking-tight">99 DT</p>
            </div>

            {/* Key Specs */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                <p className="font-medium uppercase text-sm tracking-wide">24-Hour Superior Hold</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                <p className="font-medium uppercase text-sm tracking-wide">Natural Matte Finish</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                <p className="font-medium uppercase text-sm tracking-wide">Premium Formula</p>
              </div>
            </div>

            <button
              onClick={onOrderClick}
              className="w-full px-8 py-4 bg-accent text-background font-black uppercase tracking-wider text-base hover:opacity-90 transition"
            >
              Commander Maintenant
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
