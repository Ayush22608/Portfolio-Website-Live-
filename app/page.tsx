'use client'

import { useEffect, useState } from 'react'
import { useLenis } from '@/hooks/useLenis'
import { CustomCursor } from '@/components/custom-cursor'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { SelectedWork } from '@/components/selected-work'
import { HowIHelp } from '@/components/capabilities'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  const [activeSection, setActiveSection] = useState('')

  useLenis()

  useEffect(() => {
    const sections = ['work', 'about', 'contact']
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Grid Overlay */}
      <div className="grid-overlay" aria-hidden="true" />
      
      <CustomCursor />
      <Navbar activeSection={activeSection} />
      <main className="relative z-10">
        <Hero />
        <SelectedWork />
        <HowIHelp />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
