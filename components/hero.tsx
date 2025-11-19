'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative w-full h-screen md:h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src="https://img.businessoffashion.com/resizer/v2/6MOT6C7SK5GWZAJQAGQWFVXJZA.png?auth=1c7f0b5e87ac918fb0594fbc6d74e777fea70de0924b4b0ac5d7cab435ad79d7&width=1440"
        alt="Fall collection hero image"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-[center_20%]"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1
          className={`text-4xl md:text-6xl font-serif text-cream font-light tracking-tight mb-4 md:mb-6 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          style={{ lineHeight: '1.2' }}
        >
          Fall in love with everyday luxury
        </h1>

        <p className="text-base md:text-lg text-cream/90 mb-8 md:mb-12 font-light">
          Ethically made — designed for comfort & style
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#products"
            className="px-8 py-3 bg-coral text-cream font-medium text-sm hover:bg-coral/90 transition-colors duration-200 transform hover:scale-105 active:scale-95"
          >
            Shop New Arrivals
          </a>
          <a
            href="#collections"
            className="px-8 py-3 bg-charcoal/20 text-cream font-medium text-sm border border-cream hover:bg-charcoal/30 transition-colors duration-200"
          >
            Explore Collections
          </a>
        </div>

        {/* USP */}
        <div className="mt-12 md:mt-16 flex flex-col sm:flex-row justify-center items-center gap-6 text-sm text-cream/80">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-coral rounded-full"></span>
            Sustainable fabrics
          </span>
          <span className="hidden sm:flex text-cream/40">•</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-coral rounded-full"></span>
            Free shipping over ₹2,000
          </span>
        </div>
      </div>
    </section>
  )
}
