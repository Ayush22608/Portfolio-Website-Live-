'use client'

import { useEffect, useRef } from 'react'
import { HUDButton } from '@/components/hud-button'

function PixelIcon({ color }: { color: string }) {
  return (
    <div className="mb-6 flex flex-col gap-[3px]" aria-hidden="true">
      <div className="flex gap-[3px]">
        <span className="h-2 w-2 rounded-[1px]" style={{ backgroundColor: color }} />
        <span className="h-2 w-2 rounded-[1px]" style={{ backgroundColor: color }} />
      </div>
      <span className="h-2 w-2 rounded-[1px]" style={{ backgroundColor: color }} />
    </div>
  )
}

const cards = [
  {
    color: '#AAFF4D',
    title: 'Full-Stack Development',
    body: 'End-to-end web application development. From database schema to React frontend — I build the whole thing and own every layer.',
  },
  {
    color: '#F59E0B',
    title: 'Deployment & Infrastructure',
    body: 'Nginx, PM2, Docker, Linux servers. I handle the deployment lifecycle most developers hand off — and I keep it running when things break at 2am.',
  },
  {
    color: '#4488FF',
    title: 'Team & Collaboration',
    body: "I've led teams of 4+ developers, managed project allocation, and maintained deployment documentation. I find the structural problems and organize the way forward.",
  },
]

export function HowIHelp() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el, i) => {
      ;(el as HTMLElement).style.transitionDelay = `${i * 80}ms`
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="services-section relative border-t border-[#2A2A2A] px-6 py-24 md:px-12 md:py-32"
    >
      <span className="pointer-events-none absolute left-[-10px] top-[-20px] select-none font-[family-name:var(--font-instrument-sans)] text-[200px] font-bold text-white/[0.02]">
        02
      </span>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="reveal mb-12 md:mb-16">
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.1em] text-[#AAFF4D]">
            // section.services
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-instrument-sans)] text-[36px] font-medium tracking-[-0.02em] text-[#F0EEE6] md:text-[48px]">
            How I Help
          </h2>
          <p className="mt-3 max-w-[480px] font-[family-name:var(--font-inter)] text-[17px] font-light leading-relaxed text-[#6E6E73]">
            Three ways to work together, depending on where your project is right now.
          </p>
        </div>

        <div className="services-cards reveal grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#1E1E1E] bg-[#111111] p-8 transition-[border-color] duration-200 hover:border-[#AAFF4D]"
            >
              <PixelIcon color={card.color} />
              <h3 className="mb-3 font-[family-name:var(--font-instrument-sans)] text-[20px] font-medium text-[#F0EEE6]">
                {card.title}
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-[15px] font-light leading-[1.75] text-[#6E6E73]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center md:mt-12">
          <HUDButton primary href="#contact">
            Let&apos;s Work Together →
          </HUDButton>
        </div>
      </div>
    </section>
  )
}
