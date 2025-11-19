'use client'

import { useState } from 'react'

export default function Products({ onAddToCart }: { onAddToCart: () => void }) {
  const [addedIds, setAddedIds] = useState<number[]>([])

  const products = [
    { id: 1, name: 'Linen Relaxed Shirt', price: '₹1,899', image: '/linen-shirt-clothing.jpg' },
    { id: 2, name: 'Organic Cotton Tee', price: '₹799', image: '/organic-cotton-tee.jpg' },
    { id: 3, name: 'Tailored Trousers', price: '₹2,299', image: '/tailored-trousers.jpg' },
    { id: 4, name: 'Silk Blend Dress', price: '₹3,499', image: '/silk-blend-dress.jpg' },
    { id: 5, name: 'Cashmere Knit', price: '₹4,199', image: '/cashmere-knit-sweater.jpg' },
    { id: 6, name: 'Linen Blend Blazer', price: '₹3,899', image: '/linen-blazer.jpg' },
    { id: 7, name: 'Bamboo Slip', price: '₹1,299', image: '/bamboo-slip.jpg' },
    { id: 8, name: 'Hemp Cargo Pants', price: '₹2,599', image: '/hemp-cargo-pants.jpg' },
  ]

  const handleAdd = (id: number) => {
    setAddedIds([...addedIds, id])
    onAddToCart()
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((item) => item !== id))
    }, 2000)
  }

  return (
    <section className="py-16 md:py-24 px-4 bg-white" id="products">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal text-center mb-4 font-light">
          Featured Collection
        </h2>
        <p className="text-center text-charcoal/70 mb-12 text-sm md:text-base">
          Handpicked pieces for the modern wardrobe
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden rounded-lg bg-gray-100 mb-4 h-60 md:h-80">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-sm md:text-base font-medium text-charcoal mb-1 truncate">
                {product.name}
              </h3>
              <p className="text-sm md:text-base font-semibold text-charcoal mb-3">{product.price}</p>
              <button
                onClick={() => handleAdd(product.id)}
                className={`w-full py-2 text-sm font-medium transition-all duration-200 ${
                  addedIds.includes(product.id)
                    ? 'bg-charcoal text-cream'
                    : 'bg-charcoal/10 text-charcoal hover:bg-charcoal hover:text-cream'
                }`}
              >
                {addedIds.includes(product.id) ? '✓ Added' : 'Add to Cart'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
