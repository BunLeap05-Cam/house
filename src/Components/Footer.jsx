export default function Footer() {
  return (
    <footer className="w-full fixed bottom-0 bg-gray-900 text-gray-200 py-10 px-6">
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-3 lg:grid-cols-3">
        
        {/* Brand Info */}
        <div>
          <h1 className="text-2xl font-bold text-white">🏠 RentHouse</h1>
          <p className="mt-3 text-gray-400 leading-relaxed">
            Your trusted platform for rental houses and rooms.
          </p>
          <p className="mt-4">📞 +855 12 345 678</p>
          <p>✉️ info@renthouse.com</p>
        </div>

        {/* Social Links */}
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-semibold text-white mb-4">Follow Us</h2>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-blue-400 transition duration-200">
                TikTok
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition duration-200">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition duration-200">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition duration-200">
                Telegram
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Copyright */}
        <div className="text-center lg:text-right">
          <h2 className="text-xl font-semibold text-white mb-4">Contact</h2>
          <p>+855 81 277 517</p>
          <p>+855 81 894 543</p>
          <p className="mt-6 text-sm text-gray-400">
            © {new Date().getFullYear()} RentHouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
