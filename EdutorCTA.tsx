const perks = ['Structured session plans', 'Timely payments', 'Dedicated support', 'Flexible hours']

export default function EdutorCTA() {
  return (
    <section className="edutorCta" id="edutors">
      <div className="container">
        <div className="edutorCtaInner">

          <div className="edutorCtaText">
            <span className="section-label">For Edutors</span>
            <h2>Join Mentora as an Edutor</h2>
            <p>
              Teach on your schedule, in students&apos; homes. Mentora handles the admin, payments,
              and matching — you focus on teaching.
            </p>
            <div className="edutorPerks">
              {perks.map((perk) => (
                <div key={perk} className="edutorPerk">
                  <span className="edutorPerkDot" />
                  {perk}
                </div>
              ))}
            </div>
          </div>

          <div className="edutorCtaAction">
            <a href="#apply" className="btnGreen">
              Apply as Edutor
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
