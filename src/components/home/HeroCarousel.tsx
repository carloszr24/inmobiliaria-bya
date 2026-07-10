'use client'

import Image from 'next/image'

export function HeroCarousel() {
  return (
    <div className="absolute inset-0 z-0">
      <Image
        src="/images/byainmo1.png"
        alt=""
        fill
        priority
        quality={85}
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-stone-900/35 via-brand-green-dark/40 to-stone-950/60"
        aria-hidden="true"
      />
    </div>
  )
}
