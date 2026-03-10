'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '../app/globals.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 100) current = s.id
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="navInner">
        <Link href="/" className="navLogo">
          <Image src="/logo.jpeg" alt="Mentora Edutors Logo" width={42} height={42} className="navLogoImg" />
          <span className="navLogoWord">Mentora</span>
          <span className="navLogoTag">Edutors</span>
        </Link>

        <ul className="navLinks">
          {[
            { href: '#how',      label: 'How It Works' },
            { href: '#programs', label: 'Programs' },
            { href: '#trust',    label: 'Why Mentora' },
            { href: '#edutors',  label: 'For Edutors' },
          ].map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={activeSection === href.slice(1) ? 'active' : ''}
                onClick={(e) => handleAnchor(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#book" className="navCta" onClick={(e) => handleAnchor(e, '#book')}>
              Book Free Session
            </a>
          </li>
        </ul>

        <button className="navHamburger" aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
