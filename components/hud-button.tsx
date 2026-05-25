'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'

type CornerPos = 'tl' | 'tr' | 'bl' | 'br'

interface HUDButtonProps {
  children: ReactNode
  primary?: boolean
  onClick?: () => void
  href?: string
}

function cornerStyle(pos: CornerPos, hovered: boolean): CSSProperties {
  const base: CSSProperties = {
    position: 'absolute',
    width: '10px',
    height: '10px',
    borderColor: '#AAFF4D',
    borderStyle: 'solid',
    opacity: hovered ? 1 : 0,
    transition: 'opacity 200ms ease, transform 300ms ease',
    zIndex: 2,
  }

  switch (pos) {
    case 'tl':
      return {
        ...base,
        top: hovered ? '-3px' : '0px',
        left: hovered ? '-3px' : '0px',
        borderWidth: '1px 0 0 1px',
        transform: hovered ? 'translate(-2px,-2px)' : 'translate(0,0)',
      }
    case 'tr':
      return {
        ...base,
        top: hovered ? '-3px' : '0px',
        right: hovered ? '-3px' : '0px',
        borderWidth: '1px 1px 0 0',
        transform: hovered ? 'translate(2px,-2px)' : 'translate(0,0)',
      }
    case 'bl':
      return {
        ...base,
        bottom: hovered ? '-3px' : '0px',
        left: hovered ? '-3px' : '0px',
        borderWidth: '0 0 1px 1px',
        transform: hovered ? 'translate(-2px,2px)' : 'translate(0,0)',
      }
    case 'br':
      return {
        ...base,
        bottom: hovered ? '-3px' : '0px',
        right: hovered ? '-3px' : '0px',
        borderWidth: '0 1px 1px 0',
        transform: hovered ? 'translate(2px,2px)' : 'translate(0,0)',
      }
  }
}

export function HUDButton({ children, primary = false, onClick, href }: HUDButtonProps) {
  const [hovered, setHovered] = useState(false)

  const containerStyle: CSSProperties = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '14px 32px',
    cursor: 'pointer',
    background: primary ? (hovered ? '#88CC22' : '#AAFF4D') : 'transparent',
    border: primary ? 'none' : '1px solid rgba(170,255,77,0.3)',
    borderRadius: '4px',
    overflow: 'hidden',
    transition: 'background 300ms ease, border-color 300ms ease',
    borderColor: hovered && !primary ? 'rgba(170,255,77,0.8)' : 'rgba(170,255,77,0.3)',
  }

  const fillStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(170,255,77,0.06)',
    transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
    transformOrigin: 'left center',
    transition: 'transform 350ms cubic-bezier(0.25,0,0,1)',
    zIndex: 0,
  }

  const textStyle: CSSProperties = {
    position: 'relative',
    zIndex: 1,
    fontFamily: 'var(--font-jetbrains-mono), JetBrains Mono, monospace',
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.05em',
    color: primary ? '#0E0E0E' : hovered ? '#AAFF4D' : '#6E6E73',
    transition: 'color 300ms ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }

  const dotStyle: CSSProperties = {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    background: '#AAFF4D',
    opacity: hovered ? 1 : 0,
    transition: 'opacity 300ms ease',
    flexShrink: 0,
  }

  const content = (
    <div
      style={containerStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      role={href ? undefined : 'button'}
    >
      {!primary && <div style={fillStyle} />}
      {!primary && (
        <>
          <div style={cornerStyle('tl', hovered)} />
          <div style={cornerStyle('tr', hovered)} />
          <div style={cornerStyle('bl', hovered)} />
          <div style={cornerStyle('br', hovered)} />
        </>
      )}
      <div style={textStyle}>
        {!primary && <div style={dotStyle} />}
        {children}
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} style={{ textDecoration: 'none' }}>
        {content}
      </a>
    )
  }
  return content
}
