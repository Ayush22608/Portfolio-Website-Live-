'use client'

import { useEffect, useState } from 'react'

interface NavbarProps {
  activeSection: string
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#0E0E0E]/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex h-20 items-center justify-between">
          <a
            href="#"
            className="font-[family-name:var(--font-instrument-sans)] text-[15px] font-medium tracking-tight text-[#F0EEE6]"
          >
            Ayush Vikram Singh
          </a>
          <div className="flex items-center gap-8">
            {links.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[12px] uppercase tracking-[0.12em] text-[#F0EEE6]"
                >
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: '#AAFF4D' }}
                      aria-hidden="true"
                    />
                  )}
                  {link.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
