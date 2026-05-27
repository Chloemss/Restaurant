import './Footer.css'

export default function Footer() {
  return (
    <footer className="Footer">
      <div className="Footer__inner">

        {/* Logo */}
        <div className="Footer__logo">
          <span className="Footer__lucky">Lucky</span>
          <span className="Footer__folks">Folks</span>
          <span className="Footer__tag">Eat · Drink · Play</span>
        </div>

        {/* Adresse + horaires */}
        <div className="Footer__infos">
          <address className="Footer__address">
            <p>Zone d'activités commerciales Carré Sénart</p>
            <p>5-7 Allée du Trait d'Union</p>
            <p>77127 Lieusaint</p>
          </address>
          <a href="tel:+33164131304" className="Footer__phone">
            01 64 13 13 04
          </a>
          <p className="Footer__hours">
            Ouvert du mardi au dimanche<br />
            Services midis et soirs
          </p>
        </div>

        {/* Liens */}
        <div className="Footer__links">
          <a href="#">Manger</a>
          <a href="#">Jouer</a>
          <a href="#">Offres groupes</a>
          <a href="#">Ambiance</a>
          <a href="#">Évènements</a>
          <a href="#">Mentions légales</a>
        </div>

        {/* Réseaux sociaux */}
        <div className="Footer__socials">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
        </div>

      </div>

      {/* Barre de bas de page */}
      <div className="Footer__bottom">
        <p>©{new Date().getFullYear()} Lucky Folks — Tous droits réservés</p>
        <div className="Footer__bottom-links">
          <a href="#">Mentions légales</a>
          <span>·</span>
          <a href="https://wokine.com" target="_blank" rel="noopener noreferrer">
            Made by Wokine, Agence Digitale
          </a>
        </div>
      </div>
    </footer>
  )
}
