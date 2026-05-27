'use client'

import { useEffect, useRef, useState } from 'react'

const PHOTO_URL =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_2g4scw2g4scw2g4s.png-umyQPk8Ot9kFft9UhutqpytbZmpxc0.jpeg'

const stats = [
  { value: '20+', label: 'apps shipped' },
  { value: '2 yrs', label: 'production exp.' },
  { value: '35+', label: 'production services' },
  { value: 'IIIT', label: 'Delhi · CSE · 2026' },
]

function LazySpline({ scene }: { scene: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [SplineComponent, setSplineComponent] = useState<any>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      import('@splinetool/react-spline').then((mod) => {
        setSplineComponent(() => mod.default)
      })
    }
  }, [isVisible])

  const handleLoad = (_splineApp: any) => {
    const canvas = document.querySelector('canvas[data-engine]')
    if (canvas) {
      ;(canvas as HTMLElement).style.pointerEvents = 'none'
    }
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        willChange: 'transform',
        transform: 'translateZ(0)',
        isolation: 'isolate',
      }}
    >
      {isVisible && SplineComponent && <SplineComponent scene={scene} onLoad={handleLoad} />}
    </div>
  )
}

export function About() {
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
      id="about"
      className="about-section relative border-t border-[#2A2A2A] px-6 pt-24 pb-20 md:px-12 md:pt-32 md:pb-20"
    >
      <span className="pointer-events-none absolute left-[-10px] top-[-20px] select-none font-[family-name:var(--font-instrument-sans)] text-[200px] font-bold text-white/[0.02]">
        03
      </span>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="reveal mb-12 md:mb-16">
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.1em] text-[#AAFF4D]">
            // section.about
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-instrument-sans)] text-[36px] font-medium tracking-[-0.02em] text-[#F0EEE6] md:text-[48px]">
            Who I Am
          </h2>
        </div>

        <div className="about-grid reveal grid grid-cols-1 items-start gap-12 lg:grid-cols-[45%_30%_25%] lg:gap-10">
          {/* Left — bio + photo strip */}
          <div className="about-bio flex flex-col">
            <div className="flex flex-col gap-5">
              <p className="font-[family-name:var(--font-inter)] text-[17px] font-light leading-[1.8] text-[#6E6E73]">
                I&apos;m a final-year CSE student at IIIT Delhi, where I spent two years as a Software Engineer at
                CoSyLab — the Computational Systems Lab. I built and shipped 20+ production web applications that
                researchers worldwide depend on daily.
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[17px] font-light leading-[1.8] text-[#6E6E73]">
                I don&apos;t just build features — I own the full lifecycle. Database design, API development, server
                configuration, and keeping things running when they break. Most of my work lives in production, not
                prototypes.
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[17px] font-light leading-[1.8] text-[#6E6E73]">
                Outside of work I&apos;m into music, art, and anything that sits at the edge of technology and
                creativity. I believe the best engineers are curious about everything — not just code.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3.5">
              <img
                src={PHOTO_URL}
                alt="Ayush Vikram Singh"
                className="h-14 w-14 shrink-0 rounded-full border border-[#AAFF4D]/30 object-cover object-top"
                style={{ filter: 'grayscale(10%) contrast(1.05)' }}
              />
              <div>
                <p className="font-[family-name:var(--font-instrument-sans)] text-[14px] font-medium text-[#F0EEE6]">
                  Ayush Vikram Singh
                </p>
                <p className="mt-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#6E6E73]">
                  New Delhi · Graduating 2026 · Open to roles
                </p>
              </div>
            </div>
          </div>

          {/* Center — Spline robot */}
          <div
            className="about-spline-column hidden md:block"
            style={{
              position: 'relative',
              width: '100%',
              height: '480px',
              overflow: 'hidden',
            }}
          >
            <div
              className="about-spline-scene"
              style={{
                position: 'absolute',
                top: '-180px',
                left: '-15%',
                width: '130%',
                height: '800px',
                pointerEvents: 'none',
              }}
            >
              <LazySpline scene="https://prod.spline.design/Rr1a5ObuPFXqiIqr/scene.splinecode" />
            </div>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '100px',
                background: 'linear-gradient(to bottom, transparent, #0E0E0E)',
                zIndex: 15,
                pointerEvents: 'none',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '240px',
                height: '56px',
                background: '#0E0E0E',
                zIndex: 20,
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Right — stats */}
          <div className="about-stats flex flex-col overflow-hidden rounded-xl border border-[#1E1E1E]">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-5 py-6 ${i < stats.length - 1 ? 'border-b border-[#1E1E1E]' : ''}`}
              >
                <p className="font-[family-name:var(--font-instrument-sans)] text-[36px] font-medium leading-none text-[#F0EEE6] md:text-[42px]">
                  {stat.value}
                </p>
                <p className="mt-2 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#6E6E73]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
