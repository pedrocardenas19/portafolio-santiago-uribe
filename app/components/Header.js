'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/cortometrajes', label: 'Cortometrajes' },
    { href: '/cuentos', label: 'Cuentos' },
    { href: '/guiones', label: 'Guiones' },
    { href: '/dibujo', label: 'Dibujo' },
    { href: '/sobre-mi', label: 'Sobre Mí' },
  ]
  
  return (
    <header className="bg-gothic-darker border-b border-gothic-mid sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gothic-text hover:text-gothic-accent transition-colors">
            Santiago Uribe
          </Link>
          
          <ul className="hidden md:flex space-x-8">
            {links.map(link => (
              <li key={link.href}>
                <Link 
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors ${
                    pathname === link.href 
                      ? 'text-gothic-accent' 
                      : 'text-gothic-textMuted hover:text-gothic-text'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gothic-text"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gothic-mid pt-4">
            <ul className="space-y-3">
              {links.map(link => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block text-base transition-colors ${
                      pathname === link.href 
                        ? 'text-gothic-accent' 
                        : 'text-gothic-textMuted hover:text-gothic-text'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
