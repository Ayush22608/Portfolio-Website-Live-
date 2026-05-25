'use client'

import { useEffect, useRef } from 'react'

const projects = [
  {
    number: '01',
    year: '2025',
    title: 'FlavorDB',
    description:
      'Flavor chemistry platform. 25K+ molecules, 900+ food entities, SMILES molecular search.',
    tags: ['Django', 'D3.js', 'SQLite'],
    href: 'https://cosylab.iiitd.edu.in/flavordb/',
  },
  {
    number: '02',
    year: '2025',
    title: 'CocktailDB',
    description: 'Recipe discovery for 117K+ cocktails with ingredient-based recommendations.',
    tags: ['React.js', 'Node.js', 'MySQL', 'Docker'],
    href: 'https://cosylab.iiitd.edu.in/cocktaildb/',
  },
  {
    number: '03',
    year: '2024',
    title: 'Railway Management System',
    description: 'IRCTC-inspired booking with concurrent seat allocation and race-condition handling.',
    tags: ['React.js', 'Django', 'PostgreSQL'],
    href: '#',
  },
]

export function SelectedWork() {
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
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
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
      id="work"
      className="work-section relative border-t border-[#2A2A2A] px-6 py-24 md:px-12 md:py-32"
    >
      <span className="pointer-events-none absolute left-[-10px] top-[-20px] select-none font-[family-name:var(--font-instrument-sans)] text-[200px] font-bold text-white/[0.02]">
        01
      </span>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="reveal mb-12 md:mb-16">
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.1em] text-[#AAFF4D]">
            // section.work
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-instrument-sans)] text-[36px] font-medium tracking-[-0.02em] text-[#F0EEE6] md:text-[48px]">
            Featured Work
          </h2>
        </div>

        <div className="reveal border-t border-[#1E1E1E]">
          {projects.map((project) => (
            <a
              key={project.number}
              href={project.href}
              target={project.href.startsWith('http') ? '_blank' : undefined}
              rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="work-row group grid cursor-pointer grid-cols-[40px_1fr_auto] items-center gap-4 border-b border-[#1E1E1E] py-7 transition-[background] duration-200 ease-out hover:bg-[rgba(170,255,77,0.025)] md:grid-cols-[60px_40px_1fr_auto_auto] md:gap-6"
            >
              <span className="work-row-year hidden font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#6E6E73] transition-colors duration-200 group-hover:text-[#F0EEE6] min-[768px]:block">
                {project.year}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#AAFF4D]">
                {project.number}
              </span>
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-instrument-sans)] text-[20px] font-medium text-[#F0EEE6] transition-colors duration-200 group-hover:text-[#AAFF4D] md:text-[22px]">
                  {project.title}
                </h3>
                <p className="mt-1 font-[family-name:var(--font-inter)] text-[14px] font-light text-[#6E6E73]">
                  {project.description}
                </p>
              </div>
              <div className="work-row-tags hidden flex-wrap gap-2 min-[768px]:flex">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#1E1E1E] px-2.5 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#6E6E73]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="work-row-link font-[family-name:var(--font-jetbrains-mono)] text-[12px] text-[#6E6E73] transition-[color,transform] duration-200 group-hover:text-[#AAFF4D]">
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  View →
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a
            href="https://github.com/Ayush22608"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link group inline-flex items-center gap-1 font-[family-name:var(--font-jetbrains-mono)] text-[12px] text-[#6E6E73] transition-colors hover:text-[#AAFF4D]"
          >
            All projects on GitHub
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
