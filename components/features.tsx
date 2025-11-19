export default function Features() {
  const features = [
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'On orders over ₹2,000',
    },
    {
      icon: '↩️',
      title: 'Easy Returns',
      description: '30-day return guarantee',
    },
    {
      icon: '🔒',
      title: 'Secure Checkout',
      description: 'SSL encrypted payments',
    },
  ]

  return (
    <section className="bg-charcoal text-cream py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-cream/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
