import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#0a1f35] text-white" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-9 w-9">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 3L3 9V15C3 22 8 28 16 29C24 28 29 22 29 15V9L16 3Z" fill="#0078d4" />
                  <path d="M16 8L9 11V15C9 19 11.5 23 16 24C20.5 23 23 19 23 15V11L16 8Z" fill="white" />
                </svg>
              </div>
              <span className="text-lg font-semibold">Civic Voice</span>
            </div>
            <p className="max-w-md text-sm text-neutral-300">
              Empowering residents to speak up about local issues and work together for positive
              change in our community.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-200">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li>
                <Link to="/" className="hover:text-white">
                  Latest Issues
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/post" className="hover:text-white">
                  Report Issue
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-200">
              Resources
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li>
                <a href="#" className="hover:text-white">
                  Community Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6">
          <div className="flex flex-col gap-4 text-sm text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Civic Voice. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:hello@civicvoice.org" className="hover:text-white" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
