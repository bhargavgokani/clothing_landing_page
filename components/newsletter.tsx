'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-16 md:py-24 px-4 bg-charcoal text-cream">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-4 font-light">
          Stay in the Loop
        </h2>
        <p className="text-cream/80 mb-8 text-sm md:text-base">
          Get early access to new collections and exclusive styling tips delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 bg-cream/10 text-cream placeholder-cream/50 border border-cream/20 focus:outline-none focus:border-coral transition-colors"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-coral text-charcoal font-medium hover:bg-coral/90 transition-colors active:scale-95"
          >
            {submitted ? '✓ Subscribed' : 'Subscribe'}
          </button>
        </form>

        <p className="text-cream/60 text-xs">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
