
import { Link } from "react-router-dom";
import { ArrowUp, Mail, ShoppingBag } from "lucide-react";

function Footer({ onWishlistClick, onOrdersClick }) {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-950 text-gray-300 mt-12 sm:mt-16">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 py-12 sm:py-14">

          {/* Brand */}
          <div>
            <Link
              to="/"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2.5 text-2xl font-bold text-white mb-5"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600">
                <ShoppingBag size={21} />
              </span>

              <span>
                Shop<span className="text-blue-400">Now</span>
              </span>
            </Link>

            <p className="text-sm text-gray-400 leading-7 max-w-xs">
              Discover quality products at great prices.
              Your everyday shopping, made simple,
              convenient and reliable.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              Your trusted shopping destination
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  onClick={handleBackToTop}
                  className="hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/#products"
                  className="hover:text-blue-400 transition-colors"
                >
                  Explore Products
                </Link>
              </li>

              <li>
                <button
                  onClick={onWishlistClick}
                  className="hover:text-blue-400 transition-colors"
                >
                  My Wishlist
                </button>
              </li>

              <li>
                <button
                  onClick={onOrdersClick}
                  className="hover:text-blue-400 transition-colors"
                >
                  My Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="mailto:your-email@example.com?subject=Help%20%26%20Support"
                  className="hover:text-white transition-colors"
                >
                  Help & Support
                </a>
              </li>

              <li>
                <a
                  href="mailto:your-email@example.com?subject=Shipping%20Information"
                  className="hover:text-white transition-colors"
                >
                  Shipping Information
                </a>
              </li>

              <li>
                <a
                  href="mailto:your-email@example.com?subject=Returns%20%26%20Refunds"
                  className="hover:text-white transition-colors"
                >
                  Returns & Refunds
                </a>
              </li>

              <li>
                <a
                  href="mailto:your-email@example.com"
                  className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
                >
                  <Mail size={15} />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Follow Us
            </h3>

            <p className="text-sm text-gray-400 mb-5 leading-6">
              Stay connected with ShopNow for the latest updates.
            </p>

            <div className="flex items-center gap-3">

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.7"
                    fill="currentColor"
                  />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-700 hover:border-gray-600 hover:text-white transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[18px] h-[18px]"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.699-2.782.604-3.369-1.342-3.369-1.342-.455-1.155-1.11-1.463-1.11-1.463-.908-.621.069-.608.069.069.608 1.003.07 1.531 1.029 1.531 1.029.892 1.528 2.341 1.087 2.912.831.091-.647.35-1.087.636-1.337-2.221-.253-4.555-1.111-4.555-4.943 0-1.091.39-1.984 1.029-2.682-.103-.253-.446-1.269.097-2.645 0 0 .839-.268 2.75 1.025A9.56 9.56 0 0 1 12 6.832c.85.004 1.705.115 2.504.338 1.91-1.293 2.748-1.025 2.748-1.025.544 1.376.202 2.392.1 2.645.64.698 1.028 1.591 1.028 2.682 0 3.842-2.338 4.687-4.566 4.935.359.31.678.921.678 1.856 0 1.341-.012 2.423-.012 2.754 0 .267.18.579.688.48C19.141 20.162 22 16.416 22 12c0-5.523-4.477-10-10-10Z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 border border-gray-800 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[18px] h-[18px]"
                >
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.339 18H5.667v-8.59H8.34V18ZM7.003 8.238a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.333 18h-2.67v-4.186c0-.998-.018-2.28-1.39-2.28-1.39 0-1.602 1.085-1.602 2.206V18H8v-8.59h2.564v1.174h.037c.357-.677 1.23-1.39 2.53-1.39 2.704 0 3.202 1.779 3.202 4.092V18Z" />
                </svg>
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} ShopNow. All rights reserved.
          </p>

          <button
            onClick={handleBackToTop}
            className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Back to Top

            <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-900 border border-gray-800 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
