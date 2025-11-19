'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Features from '@/components/features'
import Collections from '@/components/collections'
import Products from '@/components/products'
import Testimonials from '@/components/testimonials'
import Newsletter from '@/components/newsletter'
import Footer from '@/components/footer'

export default function Home() {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // Load cart count from localStorage on mount
    const saved = localStorage.getItem('cartCount')
    if (saved) setCartCount(parseInt(saved))
  }, [])

  const handleAddToCart = () => {
    const newCount = cartCount + 1
    setCartCount(newCount)
    localStorage.setItem('cartCount', newCount.toString())
  }

  return (
    <main className="min-h-screen bg-cream">
      <Navigation cartCount={cartCount} />
      <Hero />
      <Features />
      <Collections />
      <Products onAddToCart={handleAddToCart} />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
