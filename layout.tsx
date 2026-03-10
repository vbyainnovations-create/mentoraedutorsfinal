import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mentora Edutors — Structured Home Learning for Classes 6–12',
  description:
    'Personalised home tutoring and competitive prep for JEE, NEET & CUET — with verified edutors, structured plans, and transparent oversight.',
  keywords: ['home tutoring', 'JEE', 'NEET', 'CUET', 'home learning', 'class 6 to 12', 'edutors'],
  openGraph: {
    title: 'Mentora Edutors',
    description: 'Structured Home Learning for Classes 6–12',
    siteName: 'Mentora Edutors',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
