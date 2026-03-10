export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="heroGrid">

          {/* ── Left: Content ── */}
          <div className="heroContent">
            <div className="heroEyebrow">
              <span className="heroEyebrowDot" />
              <span>Home Learning Platform</span>
            </div>

            <h1 className="heroH1">
              Structured Home <em>Learning</em> for Classes 6–12
            </h1>

            <p className="heroSub">
              Personalised home tutoring and competitive prep for JEE, NEET &amp; CUET — with
              verified edutors, structured plans, and transparent oversight.
            </p>

            <div className="heroActions">
              <a href="#how" className="btnPrimary">
                How Mentora Works
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#book" className="btnSecondary">
                Book Free Intro Session
              </a>
            </div>

            <div className="heroStats">
              <div>
                <div className="heroStatVal">600+</div>
                <div className="heroStatLabel">Verified Edutors</div>
              </div>
              <div className="statDivider" />
              <div>
                <div className="heroStatVal">98%</div>
                <div className="heroStatLabel">Parent Satisfaction</div>
              </div>
              <div className="statDivider" />
              <div>
                <div className="heroStatVal">7</div>
                <div className="heroStatLabel">Subjects Covered</div>
              </div>
            </div>
          </div>

          {/* ── Right: Card Stack ── */}
          <div className="heroVisual">
            <div className="heroCardStack">
              {/* Back card */}
              <div className="heroCard heroCardBack">
                <div className="cardSessionLabel">Next Session</div>
                <div className="cardSessionTitle">NEET — Human Physiology</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--slate)' }}>
                  Tomorrow · 4:00 PM with Dr. Priya R.
                </div>
              </div>

              {/* Main card */}
              <div className="heroCard heroCardMain">
                <div className="cardSessionLabel">Active Session Plan</div>
                <div className="cardSessionTitle">Mathematics · Class 11</div>
                <div className="cardProgressRow">
                  <span className="cardProgressLabel">Monthly Progress</span>
                  <span className="cardProgressPct">72%</span>
                </div>
                <div className="cardProgressBar">
                  <div className="cardProgressFill" />
                </div>
                <div className="cardEducator">
                  <div className="cardEducatorAvatar">AK</div>
                  <div>
                    <div className="cardEducatorName">Arjun Khanna</div>
                    <div className="cardEducatorRole">IIT Bombay · 6 yrs exp</div>
                  </div>
                </div>
              </div>

              <div className="cardBadge">
                <div className="cardBadgeDot" />
                Session in progress
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
