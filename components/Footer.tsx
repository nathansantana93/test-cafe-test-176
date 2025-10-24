export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-coffee-900 text-cream-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">☕</span>
              Test Cafe
            </h3>
            <p className="text-cream-300">
              Serving the best coffee in town with a warm and welcoming atmosphere.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-cream-300">
              <li>Monday - Friday: 7:00 AM - 8:00 PM</li>
              <li>Saturday: 8:00 AM - 9:00 PM</li>
              <li>Sunday: 8:00 AM - 6:00 PM</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-cream-300">
              <li>123 Coffee Street</li>
              <li>Brewville, BV 12345</li>
              <li>Phone: (555) 123-4567</li>
              <li>Email: hello@testcafe.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-700 mt-8 pt-8 text-center text-cream-400">
          <p>&copy; {currentYear} Test Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
