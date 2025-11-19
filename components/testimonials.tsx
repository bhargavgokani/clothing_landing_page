'use client'

import { useState } from 'react'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'The quality is unmatched. Every piece feels luxurious and lasts forever.',
      image: '/woman-avatar.png',
    },
    {
      name: 'Priya K.',
      text: 'Finally found a brand that cares about sustainability without compromising style.',
      image: '/woman-avatar-2.png',
    },
    {
      name: 'Emma L.',
      text: 'Customer service is exceptional. Returns were hassle-free and fast.',
      image: '/woman-avatar-3.png',
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 bg-cream">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal text-center mb-12 font-light">
          What Our Customers Say
        </h2>

        <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm">
          <div className="text-center">
            <img
              src={testimonials[currentIndex].image || "/placeholder.svg"}
              alt={testimonials[currentIndex].name}
              className="w-16 h-16 rounded-full mx-auto mb-6 object-cover"
            />
            <blockquote className="text-lg md:text-xl text-charcoal/90 mb-6 italic font-light">
              "{testimonials[currentIndex].text}"
            </blockquote>
            <p className="font-semibold text-charcoal mb-8">
              {testimonials[currentIndex].name}
            </p>

            <div className="flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    idx === currentIndex ? 'bg-coral' : 'bg-charcoal/20'
                  }`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-charcoal/70 text-sm">Trusted by thousands of fashion enthusiasts</p>
          <div className="flex justify-center items-center gap-8 flex-wrap text-sm text-charcoal/60">
            <span>🏆 Certified Sustainable</span>
            <span>✓ GDPR Compliant</span>
            <span>🔒 Secure Payments</span>
          </div>
        </div>
      </div>
    </section>
  )
}
