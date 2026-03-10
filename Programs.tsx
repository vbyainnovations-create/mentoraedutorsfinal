'use client'

import { useEffect, useRef } from 'react'

const CheckIcon = () => (
  <svg viewBox="0 0 10 10" fill="none">
    <path d="M2 5L4 7L8 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const programs = [
  {
    variant: '',
    iconClass: 'school',
    tag: 'Grades 6 – 12',
    title: 'School Learning',
    desc: 'Syllabus-aligned home tuition for CBSE, ICSE, and state board students across core subjects.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24, color: 'var(--green)' }}>
        <path d="M12 3L1 9L12 15L23 9L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 11.5V17.5C7 17.5 8.5 19.5 12 19.5C15.5 19.5 17 17.5 17 17.5V11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    features: [
      'Maths, Science, English, Social Studies',
      'Monthly progress reports for parents',
      'Flexible 3–5 session/week schedules',
    ],
  },
  {
    variant: 'featured',
    iconClass: '',
    tag: 'JEE · NEET · CUET',
    title: 'Competitive Preparation',
    desc: "Targeted home coaching for India's most demanding entrance exams — built around individual weak areas.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24, color: 'rgba(255,255,255,.8)' }}>
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    features: [
      'Expert edutors from IITs and top medical colleges',
      'Chapter-wise test tracking & analysis',
      'Dedicated doubt-clearing schedule',
    ],
  },
  {
    variant: '',
    iconClass: 'home',
    tag: 'At Your Doorstep',
    title: 'Home Sessions',
    desc: 'All sessions happen at your home, at a time you choose — no commute, no disruption to routine.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24, color: 'var(--green)' }}>
        <path d="M3 9L12 3L21 9V20C21 20.5523 20.5523 21 20 21H15V16H9V21H4C3.44772 21 3 20.5523 3 20V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    features: [
      'Fully in-person, one-on-one sessions',
      'Verified ID, background-checked edutors',
      'Admin-managed scheduling & substitution',
    ],
  },
]

export default function Programs() {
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
    <section className="programs" id="programs">
      <div className="container">
        <div className="programsHeader">
          <div>
            <span className="section-label">What We Offer</span>
            <h2>Programs Designed Around Your Child</h2>
          </div>
          <p>Every program is structured, supervised, and delivered at home by a qualified edutor.</p>
        </div>

        <div className="programsGrid">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className={`programCard${p.variant ? ' ' + p.variant : ''} fadeUp fadeUpD${i + 1}`}
              ref={(el) => { refs.current[i] = el }}
            >
              <div className={`programIcon${p.iconClass ? ' ' + p.iconClass : ''}`}>
                {p.icon}
              </div>
              <div className="programCardTag">{p.tag}</div>
              <div className="programCardTitle">{p.title}</div>
              <div className="programCardDesc">{p.desc}</div>
              <ul className="programCardFeatures">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="programCheck"><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
