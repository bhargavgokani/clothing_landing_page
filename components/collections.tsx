'use client'

import { useState } from 'react'

export default function Collections() {
  const [activeIndex, setActiveIndex] = useState(0)

  const collections = [
    {
      name: 'Summer',
      image: '/summer-collection-clothing.jpg',
      description: 'Light, breathable fabrics',
    },
    {
      name: 'Fall',
      image: '/fall-collection-clothing.jpg',
      description: 'Layered essentials',
    },
    {
      name: 'Winter',
      image: '/winter-collection-clothing.jpg',
      description: 'Cozy luxe pieces',
    },
    {
      name: 'Spring',
      image: '/spring-collection-clothing.jpg',
      description: 'Fresh and vibrant',
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 bg-cream" id="collections">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal text-center mb-12 font-light">
          Collections
        </h2>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden rounded-lg mb-6">
            <img
              src={collections[activeIndex].image || "/placeholder.svg"}
              alt={collections[activeIndex].name}
              className="w-full h-80 object-cover"
            />
          </div>
          <h3 className="text-xl font-semibold text-charcoal mb-2">
            {collections[activeIndex].name}
          </h3>
          <p className="text-charcoal/70 text-sm mb-6">{collections[activeIndex].description}</p>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {collections.map((col, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeIndex === idx
                    ? 'bg-coral text-cream'
                    : 'bg-charcoal/10 text-charcoal hover:bg-charcoal/20'
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          {collections.map((col, idx) => (
            <div
              key={idx}
              className="group cursor-pointer"
              onClick={() => setActiveIndex(idx)}
            >
              <div className="overflow-hidden rounded-lg mb-4 h-72">
                <img
                  src={col.image || "/placeholder.svg"}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-charcoal">{col.name}</h3>
              <p className="text-charcoal/70 text-sm">{col.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
