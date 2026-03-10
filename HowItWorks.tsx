'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Select Class & Subject',
    desc: "Tell us about your child's grade, subjects, and learning goals. We map it to the right program type.",
  },
  {
    num: '02',
    title: 'Get a Structured Session Plan',
    desc: 'Our team builds a weekly session plan aligned to the school syllabus or competitive exam roadmap.',
  },
  {
    num: '03',
    title: 'Free Intro Session',
    desc: 'A no-cost introductory session with a matched edutor — evaluate fit before committing.',
  },
  {
    num: '04',
    title: 'Continue with Assigned Edutor',
    desc: 'Ongoing home sessions with a dedicated, verified edutor. Track progress every month.',
  },
]

export default function HowItWorks() {
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="how" id="how">
      <div className="container howInner">
        <div className="howHeader">
          <span className="section-label">The Process</span>
          <h2>How Mentora Works</h2>
        </div>

        <div className="howSteps">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`howStep fadeUp fadeUpD${i + 1}`}
              ref={(el) => { refs.current[i] = el }}
            >
              <div className="howStepNum">{step.num}</div>
              <div className="howStepTitle">{step.title}</div>
              <div className="howStepDesc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
