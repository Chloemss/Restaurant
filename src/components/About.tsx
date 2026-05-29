import './About.css'

const PILLARS = [
  { num: '01', label: 'Manger', video: '/videos/hotel.mp4'      },
  { num: '02', label: 'Jouer',  video: '/videos/restaurant.mp4' },
  { num: '03', label: 'Boire',  video: '/videos/cocktail.mp4'   },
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
      <div className="About__strip" aria-hidden="true">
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
      </div>

      {/* ── Trois piliers vidéo ── */}
      <div className="About__pillars">
        {PILLARS.map(p => (
          <div className="About__pillar" key={p.label}>
            <video
              className="About__pillar-video"
              src={p.video}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="About__pillar-overlay" />
            <div className="About__pillar-text">
              <span className="About__pillar-num">{p.num}</span>
              <span className="About__pillar-label">{p.label}</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}
