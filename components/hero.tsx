'use client'

import { useEffect, useRef, useState } from 'react'
import { HUDButton } from '@/components/hud-button'

const PHOTO_URL =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_2g4scw2g4scw2g4s.png-umyQPk8Ot9kFft9UhutqpytbZmpxc0.jpeg'

const ORIGINAL = ['A', 'y', 'u', 's', 'h'] as const

const GLITCH_MAP: Record<(typeof ORIGINAL)[number], string[]> = {
  A: ['4', '@', 'Λ', 'A'],
  y: ['ψ', 'γ', 'y', 'y'],
  u: ['υ', 'μ', 'u', 'u'],
  s: ['5', '$', 'ƨ', 's'],
  h: ['ħ', '#', 'h', 'h'],
}

function AnimatedName() {
  const [letters, setLetters] = useState<string[]>([...ORIGINAL])
  const [loaded, setLoaded] = useState(ORIGINAL.map(() => false))
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const lastTrigger = useRef(0)

  useEffect(() => {
    const timers = ORIGINAL.map((_, i) =>
      setTimeout(() => {
        setLoaded((prev) => {
          const next = [...prev]
          next[i] = true
          return next
        })
      }, 300 + i * 80)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const handleMouseEnter = () => {
    const now = Date.now()
    if (now - lastTrigger.current < 1000) return
    lastTrigger.current = now

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    let iteration = 0

    intervalRef.current = setInterval(() => {
      setLetters((prev) =>
        prev.map((_, i) => {
          if (i < iteration) return ORIGINAL[i]
          const glitches = GLITCH_MAP[ORIGINAL[i]]
          return glitches[Math.floor(Math.random() * glitches.length)]
        })
      )

      if (iteration >= ORIGINAL.length) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setLetters([...ORIGINAL])
      }

      iteration += 0.5
    }, 80)
  }

  const handleMouseLeave = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setLetters([...ORIGINAL])
  }

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="inline-flex font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.04em]"
      style={{ fontSize: 'inherit', cursor: 'default' }}
    >
      {letters.map((letter, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: loaded[i] ? 1 : 0,
            transform: loaded[i] ? 'translateY(0px)' : 'translateY(32px)',
            filter: loaded[i] ? 'blur(0px)' : 'blur(6px)',
            transition: loaded[i]
              ? 'opacity 600ms ease, transform 600ms ease, filter 600ms ease'
              : 'none',
            color: letter !== ORIGINAL[i] ? '#AAFF4D' : 'inherit',
            fontFamily:
              letter !== ORIGINAL[i]
                ? 'var(--font-jetbrains-mono), JetBrains Mono, monospace'
                : 'inherit',
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  )
}

function SystemInitLabel() {
  const fullText = '// SYSTEM.INIT'
  const [text, setText] = useState('')

  useEffect(() => {
    let i = 0
    let intervalId: ReturnType<typeof setInterval> | undefined

    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setText(fullText.slice(0, i + 1))
        i++
        if (i >= fullText.length && intervalId) clearInterval(intervalId)
      }, 50)
    }, 1500)

    return () => {
      clearTimeout(startDelay)
      if (intervalId) clearInterval(intervalId)
    }
  }, [])

  return (
    <p className="mb-4 min-h-[1em] font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.1em] text-[#AAFF4D]">
      {text}
    </p>
  )
}

function AnimatedStatsLine() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <p
      className="mb-8 font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#6E6E73]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(8px)',
        transition: 'opacity 400ms ease, transform 400ms ease',
      }}
    >
      2 years · <span className="text-[#AAFF4D]">20+ apps shipped</span> · IIIT Delhi
    </p>
  )
}

function AnimatedHello() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <span
      className="hero-hello block font-[family-name:var(--font-instrument-sans)] font-normal text-[#6E6E73]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(20px)',
        transition: 'opacity 500ms ease, transform 500ms ease',
      }}
    >
      Hello, I&apos;m{' '}
    </span>
  )
}

function AnimatedEngineer() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <span
      className="hero-engineer-line mt-3 block font-[family-name:var(--font-instrument-sans)] font-medium tracking-[-0.02em] text-[#6E6E73]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(16px)',
        transition: 'opacity 500ms ease, transform 500ms ease',
      }}
    >
      Full-Stack Engineer<span className="text-[#AAFF4D]">.</span>
    </span>
  )
}

function HeroPhoto() {
  const [hovered, setHovered] = useState(false)

  return (
    <div className="hero-photo-wrap relative flex flex-col items-center">
      <div
        className="hero-photo-offset pointer-events-none absolute rounded-2xl border border-[rgba(170,255,77,0.07)]"
        aria-hidden="true"
      />
      <div
        className="relative z-[1] inline-block overflow-hidden rounded-2xl"
        style={{
          width: '360px',
          height: '440px',
          border: `1px solid rgba(170,255,77,${hovered ? 0.5 : 0.12})`,
          transition: 'border-color 400ms ease',
          cursor: 'default',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={PHOTO_URL}
          alt="Ayush Vikram Singh"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            borderRadius: '15px',
            display: 'block',
          }}
        />
      </div>
      <p className="mt-3.5 text-center font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.1em] text-[#6E6E73]">
        Ayush Vikram Singh
      </p>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero-section relative flex min-h-screen w-full flex-col overflow-hidden md:flex-row md:items-center">
      <div className="hero-floaters pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <span className="hero-floater hero-floater-01 absolute font-[family-name:var(--font-instrument-sans)] font-bold text-[rgba(170,255,77,0.03)]">
          01
        </span>
        <span className="hero-floater hero-floater-02 absolute font-[family-name:var(--font-jetbrains-mono)] text-[rgba(240,238,230,0.02)]">
          {'{}'}
        </span>
        <span className="hero-floater hero-floater-03 absolute text-[rgba(170,255,77,0.025)]">→</span>
      </div>

      <div className="hero-layout relative z-[2] mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-stretch px-6 md:flex-row md:items-center md:px-16">
        <div className="hero-left-column flex w-full flex-col justify-center py-24 md:w-[58%] md:py-0">
          <SystemInitLabel />
          <AnimatedStatsLine />

          <h1 className="hero-headline mb-0">
            <AnimatedHello />

            <span className="hero-name-line mt-1 block leading-none text-[#F0EEE6]">
              <AnimatedName />
              <span className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.04em] text-[#AAFF4D]">
                .
              </span>
            </span>

            <AnimatedEngineer />
          </h1>

          <p className="fade-up fade-up-delay-4 hero-description mt-7 max-w-[560px] font-[family-name:var(--font-inter)] font-light leading-[1.75] text-[#6E6E73]">
            Your team feels stuck. Features drag, releases break things, and nobody can explain why. I find the
            structural problems and organize the way forward.
          </p>

          <div className="fade-up fade-up-delay-5 hero-cta mt-10 flex flex-wrap gap-4">
            <HUDButton primary href="#work">
              See My Work →
            </HUDButton>
            <HUDButton href="#contact">Get In Touch →</HUDButton>
          </div>
        </div>

        <div className="hero-photo-column relative hidden h-screen w-[42%] flex-col items-center justify-center md:flex">
          <HeroPhoto />
        </div>
      </div>

      <div className="hero-bottom-strip">
        <div className="fade-up fade-up-delay-6 flex shrink-0 items-center gap-2 whitespace-nowrap">
          <span className="pulse shrink-0 rounded-full bg-[#AAFF4D]" style={{ width: '6px', height: '6px' }} />
          <span className="hero-bottom-strip-label font-[family-name:var(--font-jetbrains-mono)] uppercase whitespace-nowrap">
            Open to opportunities
          </span>
        </div>

        <span className="hero-bottom-strip-role fade-up fade-up-delay-6 shrink-0 font-[family-name:var(--font-jetbrains-mono)] uppercase whitespace-nowrap">
          <span className="md:hidden">Software Engineer · IIIT Delhi</span>
          <span className="hidden md:inline">Software Engineer · Full-Stack Developer · IIIT Delhi</span>
        </span>
      </div>
    </section>
  )
}
