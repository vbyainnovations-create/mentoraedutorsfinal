import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footerGrid">

          {/* Brand */}
          <div>
            <div className="footerBrandRow">
              <Image src="/logo.jpeg" alt="Mentora Edutors" width={40} height={40} className="footerLogoImg" />
              <div className="footerBrandName">Mentora Edutors</div>
            </div>
            <p className="footerBrandDesc">
              Structured home learning for Classes 6–12. Personalised tutoring and competitive
              exam preparation delivered at your doorstep.
            </p>
          </div>

          {/* Platform */}
          <div>
            <div className="footerColTitle">Platform</div>
            <ul className="footerLinks">
              <li><a href="#home">About</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#how">How It Works</a></li>
              <li><a href="#trust">Why Mentora</a></li>
            </ul>
          </div>

          {/* Edutors */}
          <div>
            <div className="footerColTitle">Edutors</div>
            <ul className="footerLinks">
              <li><a href="#edutors">For Edutors</a></li>
              <li><a href="#apply">Apply as Edutor</a></li>
              <li><a href="#standards">Our Standards</a></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <div className="footerColTitle">Account</div>
            <ul className="footerLinks">
              <li><a href="#login">Login</a></li>
              <li><a href="#book">Book Free Session</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

        </div>

        <div className="footerBottom">
          <span className="footerBottomCopy">© 2025 Mentora Edutors. All rights reserved.</span>
          <ul className="footerBottomLegal">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
