'use client'

import { useEffect, useRef } from 'react'

const trustItems = [
  {
    title: 'Verified Edutors',
    desc: 'Every edutor on Mentora is identity-verified, degree-checked, and reference-reviewed before their first session.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 22C12 22 4 17.5 4 11V5L12 2L20 5V11C20 17.5 12 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Standardised Pricing',
    desc: 'Transparent, flat-rate pricing with no hidden fees. Every family pays the same for the same tier of service.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Admin-Controlled Allocation',
    desc: 'Our operations team handles edutor matching and scheduling — not an algorithm. Every placement is reviewed by a human.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Progress Tracking',
    desc: "Monthly parent reports with session summaries, topic coverage, and edutor notes — so you're always in the loop.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function Trust() {
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="trust" id="trust">
      <div className="container">
        <div className="trustHeader">
          <span className="section-label">Why Families Choose Us</span>
          <h2>A Platform Built Around Trust</h2>
          <p>We handle the vetting, structure, and accountability — so you can focus on your child&apos;s progress.</p>
        </div>

        <div className="trustGrid">
          {trustItems.map((item, i) => (
            <div
              key={item.title}
              className={`trustCard fadeUp fadeUpD${i + 1}`}
              ref={(el) => { refs.current[i] = el }}
            >
              <div className="trustIcon">{item.icon}</div>
              <div className="trustCardTitle">{item.title}</div>
              <div className="trustCardDesc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
