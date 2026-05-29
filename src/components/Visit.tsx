import './Visit.css'

export default function Visit() {
  return (
    <section className="Visit" id="nous-trouver">

      {/* ── En-tête ── */}
      {/* <div className="Visit__intro">
        <span className="Visit__label">Notre adresse</span>
        <h2 className="Visit__title">
          Venez nous<br />
          rendre visite
        </h2>
      </div> */}

      {/* ── Grille : carte + contact ── */}
      <div className="Visit__grid">

        {/* Colonne gauche : carte Google Maps */}
        <div className="Visit__map">
          <iframe
            title="Lucky Folks — carte"
            src="https://maps.google.com/maps?q=5-7+All%C3%A9e+du+Trait+d%27Union+77127+Lieusaint&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-hidden="true"
          />
        </div>

        {/* Colonne droite : infos contact */}
        <div className="Visit__contact">

          {/* Nom & adresse */}
          <div className="Visit__contact-title">
            <h3>Lucky Folks</h3>
            <h2>Carré Sénart</h2>
            <p>
              Zone d'activités commerciales Carré Sénart<br />
              5-7 Allée du Trait d'Union<br />
              77127 Lieusaint<br />
              01 64 13 13 04
            </p>
          </div>

          {/* Icônes de contact */}
          <div className="Visit__icons">

            {/* Itinéraire */}
            <a
              href="https://goo.gl/maps/LuckyFolksLieusaint"
              target="_blank"
              rel="noopener noreferrer"
              className="Visit__icon-link"
              aria-label="Itinéraire"
            >
              <span className="Visit__icon-circle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                </svg>
              </span>
              <span>Itinéraire</span>
            </a>

            {/* Téléphone */}
            <a
              href="tel:+33164131304"
              className="Visit__icon-link"
              aria-label="Nous appeler"
            >
              <span className="Visit__icon-circle">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </span>
              <span>Nous appeler</span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="Visit__icon-link"
              aria-label="Instagram"
            >
              <span className="Visit__icon-circle">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
              </span>
              <span>Instagram</span>
            </a>

          </div>

          {/* Bouton CTA */}
          <div className="Visit__cta">
            <a href="#reserver" className="Visit__btn">
              Réserver
            </a>
          </div>

        </div>
      </div>

    </section>
  )
}
