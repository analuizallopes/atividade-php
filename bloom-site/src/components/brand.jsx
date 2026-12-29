import { useId } from 'react'

/* Formas do beija-flor (viewBox 0 0 200 200) — reutilizadas no logo, no hero e no 3D */
export const BIRD = {
  body: 'M78 92C78 82 92 78 100 86C108 94 112 104 116 116C120 128 122 140 118 152L110 162L108 146C100 140 92 130 88 118C84 110 80 104 78 98Z',
  beak: 'M80 95L38 112L82 101Z',
  wing: 'M104 98C120 80 140 64 174 54C162 70 150 86 134 100C126 106 116 108 108 106Z',
  wingTip: 'M146 72C156 64 165 58 174 54C166 66 158 76 148 86C144 81 144 76 146 72Z',
  crown: 'M83 76L85 63L91 70L95 58L99 70L105 63L107 76Z',
}

export function BirdShape({ flap = false, navy = '#1B2A5C', accent = '#E0394A', eye = '#fff' }) {
  return (
    <g>
      <g className={flap ? 'wing-flap' : undefined}>
        <path d={BIRD.wing} fill={navy} />
        <path d={BIRD.wingTip} fill={accent} />
      </g>
      <path d={BIRD.body} fill={navy} />
      <path d={BIRD.beak} fill={navy} />
      <path d={BIRD.crown} fill={navy} />
      <circle cx="91" cy="90" r="2.6" fill={eye} />
    </g>
  )
}

export function Logo({ size = 48, className = '', title = 'Bloom Language School' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role={title ? 'img' : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <defs>
        <path id={`t${id}`} d="M100 100m-72 0a72 72 0 1 1 144 0" />
        <path id={`b${id}`} d="M100 100m-80 0a80 80 0 0 0 160 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="#fff" />
      <circle cx="100" cy="100" r="92" fill="none" stroke="#1B2A5C" strokeWidth="5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#1B2A5C" strokeOpacity=".15" strokeWidth="1.5" />
      <text fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="17" letterSpacing="1.6" fill="#1B2A5C">
        <textPath href={`#t${id}`} startOffset="50%" textAnchor="middle">BLOOM LANGUAGE SCHOOL</textPath>
      </text>
      <text fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="15" letterSpacing="1.6" fill="#E0394A">
        <textPath href={`#b${id}`} startOffset="50%" textAnchor="middle">· GOIATUBA · GO ·</textPath>
      </text>
      <g transform="translate(100 104) scale(.62) translate(-108 -106)">
        <BirdShape />
      </g>
    </svg>
  )
}

export function Hummingbird({ className = "", style, flap = false }) {
  return (
    <svg viewBox="30 40 150 130" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="hb-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2E7DD7" />
          <stop offset=".5" stopColor="#6D4AFF" />
          <stop offset="1" stopColor="#E0394A" />
        </linearGradient>
      </defs>
      <BirdShape flap={flap} navy="url(#hb-grad)" accent="#E0394A" />
    </svg>
  )
}
