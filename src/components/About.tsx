import './About.css'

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
              Situé au cœur du Carré Sénart, près de Paris, ce lieu de vie original mêle cuisine maison, ambiance chaleureuse et jeux à partager entre amis, en famille ou entre collègues.{' '}
              <strong>Fléchettes, shuffleboard, jeux de société, terrains de pétanque, karaoké privatif, ou tout simplement verre en terrasse…</strong>{' '}
              il y en a pour tous les goûts !<br />
              Côté cuisine, place à la générosité : des plats faits maison, des produits frais, et une carte gourmande préparée par notre équipe.<br />
              <strong>Venez jouer, manger et vous détendre chez Lucky Folks, à Sénart !</strong>
            </p>
          </div>
        </div>

        {/* Visuel avec texte flottant animé */}
        <div className="About__visual">
          <div className="About__visual-bg" />

          {/* "Aimer la vie et tout ce qui va avec" — texte sur courbe animé */}
          <div className="About__floating">
            <svg className="About__svgDefs" style={{ display: 'none' }}>
              <defs>
                <path id="wavePath"
                  d="M0.22,72.76c0,0,372.37-181.35,1029.63,30.52S2070.7,72.76,2070.7,72.76" />
              </defs>
            </svg>
            <div className="About__floating-inner">
              {[0, 1, 2].map(i => (
                <svg key={i} className={`About__svgText About__svgText--${i}`}
                  width="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 1400 190">
                  <text>
                    <textPath xlinkHref="#wavePath" href="#wavePath">
                      {'Aimer la vie et tout ce qui va avec Aimer la vie et tout ce qui va avec '}
                    </textPath>
                  </text>
                </svg>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
