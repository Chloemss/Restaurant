import './About.css'

const IMAGES = [
  { src: '/ovisconte.jpg',  alt: 'Cocktails chez Lucky Folks' },
  { src: '/terrasse.jpg',  alt: 'Ambiance Lucky Folks'       },
  { src: '/room.jpg',    alt: 'Lucky Folks restaurant'     },
]

export default function About() {
  return (
    <section className="About is--red">
      <div className="About__container">

        <div className="About__row">
          {/* Intro gauche */}
          <div className="About__intro">
            <p>Lucky Folks est une brasserie à jouer, conviviale et ouverte à tous, dans l'esprit fête foraine revisitée.</p>
          </div>

          {/* Contenu droite */}
          <div className="About__content">
            <p>
              <strong>LUCKY FOLKS est restaurant-bar à jeux ludique qui s'inspire de l'univers des fêtes foraines à l'ancienne !</strong><br />
              Situé à Villeneuve-Loubet, ce lieu de vie original mêle cuisine maison, ambiance chaleureuse et jeux à partager entre amis, en famille ou entre collègues.{' '}
              <strong>Fléchettes, shuffleboard, jeux de société, terrains de pétanque, karaoké privatif, ou tout simplement verre en terrasse…</strong>{' '}
              il y en a pour tous les goûts !<br />
              Côté cuisine, place à la générosité : des plats faits maison, des produits frais, et une carte gourmande préparée par notre équipe.<br />
              <strong>Venez jouer, manger et vous détendre chez Lucky Folks !</strong>
            </p>
          </div>
        </div>

      </div>

      {/* ── Marquee animé ── */}
      {/* <div className="About__strip" aria-hidden="true">
        <div className="About__marquee-tilt">
          <div className="About__marquee">
            {[0, 1].map(i => (
              <span key={i} className="About__marquee-run">
                Aimer&nbsp;la&nbsp;vie&nbsp;et&nbsp;tout&nbsp;ce&nbsp;qui&nbsp;va&nbsp;avec
                <span className="About__marquee-star"> ✦ </span>
                Eat&nbsp;·&nbsp;Drink&nbsp;·&nbsp;Play
                <span className="About__marquee-star"> ✦ </span>
              </span>
            ))}
          </div>
        </div>
      </div> */}

      {/* ── Bottom : localisation + horaires + photos ── */}
      <div className="About__bottom">

        {/* Panneau info gauche */}
        <div className="About__info">

          {/* Localisation animée */}
          <div className="About__location">
            <div className="About__location-pin" aria-hidden="true">
              <span className="About__location-dot" />
            </div>
            <div className="About__location-text">
              <span className="About__location-label">Au cœur du village</span>
              <strong className="About__location-name">Villeneuve‑Loubet</strong>
              <span className="About__location-coords">43°37′N · 7°07′E</span>
            </div>
          </div>

          <div className="About__divider" aria-hidden="true" />

          {/* Horaires */}
          <div className="About__hours">
            <span className="About__hours-title">Horaires</span>
            <div className="About__hours-row">
              <span className="About__hours-days">Mar → Dim</span>
              <div className="About__hours-slots">
                <span>Midi &nbsp;·&nbsp; 12h – 14h30</span>
                <span>Soir &nbsp;·&nbsp; 19h – 22h30</span>
              </div>
            </div>
            <span className="About__hours-note">Fermé le lundi</span>
          </div>

        </div>

        {/* Grille photos */}
        <div className="About__images">
          {IMAGES.map((img, i) => (
            <div className="About__img-wrap" key={i}>
              <img src={img.src} alt={img.alt} className="About__img" />
            </div>
          ))}
        </div>

      </div>

    </section>
  )
}
