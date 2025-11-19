export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Shop',
      links: ['New Arrivals', 'Sale', 'Collections', 'About'],
    },
    {
      title: 'Support',
      links: ['Contact', 'FAQs', 'Shipping', 'Returns'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Sustainability', 'Press', 'Careers'],
    },
  ]

  return (
    <footer className="bg-charcoal text-cream py-12 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Aster & Co.</h3>
            <p className="text-cream/70 text-sm">Ethically crafted fashion for the modern soul.</p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cream/70 hover:text-coral transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social and Copyright */}
        <div className="border-t border-cream/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream/60 text-sm">
              © {currentYear} Aster & Co. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-cream/70 hover:text-coral transition-colors"
                aria-label="Instagram"
              >
                <span className="text-sm">Instagram</span>
              </a>
              <a
                href="#"
                className="text-cream/70 hover:text-coral transition-colors"
                aria-label="Pinterest"
              >
                <span className="text-sm">Pinterest</span>
              </a>
              <a
                href="#"
                className="text-cream/70 hover:text-coral transition-colors"
                aria-label="Email"
              >
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
