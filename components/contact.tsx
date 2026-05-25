'use client'

import { useEffect, useRef } from 'react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Ayush22608' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ayush-singh-b10bb3215/' },
  {
    name: 'Resume',
    href: 'https://drive.google.com/file/d/1RGyWa90NdAKZA6K4amHdvvcuWfFEymrh/view?usp=sharing',
  },
]

export function Contact() {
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
      id="contact"
      className="relative border-t border-[#2A2A2A] px-6 py-24 md:px-12 md:py-32"
    >
      {/* Large Background Number */}
      <span className="pointer-events-none absolute left-[-10px] top-[-20px] select-none font-[family-name:var(--font-instrument-sans)] text-[200px] font-bold text-white/[0.02]">
        04
      </span>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="reveal mb-16 md:mb-24">
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] uppercase tracking-[0.08em] text-[#F0EEE6]/50">
            04 — Contact
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left - Main Content */}
          <div className="lg:col-span-8">
            <h2 className="reveal font-[family-name:var(--font-instrument-sans)] text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#F0EEE6] md:text-[56px] lg:text-[72px]">
              Let&apos;s build something worth shipping.
            </h2>

            <p className="reveal mt-6 max-w-[560px] font-[family-name:var(--font-inter)] text-[16px] font-light leading-relaxed text-[#6E6E73] md:text-[17px]">
              I&apos;m finishing my degree at IIIT Delhi in 2026 and actively looking for full-time engineering
              roles. If your team needs someone who ships and stays up at 2am — let&apos;s talk.
            </p>

            <div className="contact-stack reveal mt-8 flex flex-col">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1E1E1E] px-4 py-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#AAFF4D]" aria-hidden="true" />
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#6E6E73]">
                  Open to full-time · Graduating 2026
                </span>
              </div>

              <a
                href="https://mail.google.com/mail/?view=cm&to=ayushsingh050803@gmail.com&su=Hello from your Portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-block cursor-pointer pb-1 font-[family-name:var(--font-instrument-sans)] text-[#AAFF4D] no-underline"
                style={{
                  fontSize: 'clamp(18px, 2.5vw, 32px)',
                  paddingBottom: '4px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.8'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                ayushsingh050803@gmail.com
              </a>
            </div>

            <div
              className="reveal contact-social flex flex-wrap items-center"
              style={{ marginTop: '32px', gap: '32px' }}
            >
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[12px] uppercase tracking-[0.08em] text-[#6E6E73] no-underline transition-colors duration-200 hover:text-[#AAFF4D]"
                >
                  {link.name}
                  <span>→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right - Location */}
          <div className="reveal flex items-end justify-start lg:col-span-4 lg:justify-end">
            <div className="text-left lg:text-right">
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.08em] text-[#F0EEE6]/40">
                Based in New Delhi, India
              </p>
              <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.08em] text-[#F0EEE6]/40">
                Available Globally
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
