import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-white focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-blue-700 focus-visible:shadow"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-2" aria-label="Civic Voice home">
              <div className="h-9 w-9">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 3L3 9V15C3 22 8 28 16 29C24 28 29 22 29 15V9L16 3Z" fill="#0078d4" />
                  <path d="M16 8L9 11V15C9 19 11.5 23 16 24C20.5 23 23 19 23 15V11L16 8Z" fill="white" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-neutral-900">Civic Voice</span>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link
                to="/"
                className={`transition-colors ${
                  isActive('/') ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Latest Issues
              </Link>
              <Link
                to="/categories"
                className={`transition-colors ${
                  isActive('/categories') ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Categories
              </Link>
              <Link
                to="/about"
                className={`transition-colors ${
                  isActive('/about') ? 'text-blue-600' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                How It Works
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                className="hidden md:inline-flex h-10 w-10"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button asChild className="hidden md:inline-flex bg-blue-600 hover:bg-blue-700">
                <Link to="/post">Report Issue</Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-10 w-10"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4">
              <label htmlFor="global-search" className="sr-only">
                Search issues
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <Input
                  id="global-search"
                  type="search"
                  placeholder="Search issues by keyword, location, or category..."
                  className="pl-10 pr-12"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white/95">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-1">
              <nav className="flex flex-col text-base font-medium">
                <Link
                  to="/"
                  className={`rounded-lg px-4 py-2 ${
                    isActive('/') ? 'bg-blue-50 text-blue-700' : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Latest Issues
                </Link>
                <Link
                  to="/categories"
                  className={`rounded-lg px-4 py-2 ${
                    isActive('/categories')
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Categories
                </Link>
                <Link
                  to="/about"
                  className={`rounded-lg px-4 py-2 ${
                    isActive('/about')
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How It Works
                </Link>
              </nav>
              <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                <Link to="/post" onClick={() => setMobileMenuOpen(false)}>
                  Report Issue
                </Link>
              </Button>
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className="w-full rounded-lg border border-dashed border-neutral-300 px-4 py-2 text-left text-sm text-neutral-600"
              >
                {searchOpen ? 'Hide search' : 'Search issues'}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
