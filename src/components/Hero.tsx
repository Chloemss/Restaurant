import './Hero.css'

export default function Hero() {
  return (
    <section className="Hero">
      {/* Fond sombre texturé */}
      <div className="Hero__bg" />

      {/* Texte vertical gauche "EAT" */}
      <span className="Hero__side Hero__side--left" aria-hidden="true">EAT</span>

      {/* Texte vertical droite "PLAY" */}
      <span className="Hero__side Hero__side--right" aria-hidden="true">PLAY</span>

      {/* Contenu central */}
      <div className="Hero__container">
        <h1 className="Hero__title">
          <span>Eat.</span>
          <span>Drink.</span>
          <span>Play.</span>
        </h1>
        <p className="Hero__subtitle">Le restaurant à jouer de KOEZIO</p>
      </div>

      {/* Indicateur scroll vertical */}
      <div className="Hero__scroll" aria-hidden="true">
        <span className="Hero__scroll-line" />
        <span className="Hero__scroll-label">scroll</span>
      </div>

      {/* Cercle rotatif "scroll" bas-droite */}
      <div className="Hero__circular" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="Hero__circular-svg">
          <defs>
            <path id="circleText"
              d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
          </defs>
          <text className="Hero__circular-text">
            <textPath href="#circleText">
              Scroll • Scroll • Scroll • Scroll •{' '}
            </textPath>
          </text>
        </svg>
        {/* Icône main */}
        <div className="Hero__circular-icon">
          <svg viewBox="0 0 30 50" fill="currentColor">
            <path d="M15,0 C12,0 10,2 10,5 L10,25 C10,28 12,30 15,30
                     C18,30 20,28 20,25 L20,5 C20,2 18,0 15,0z
                     M8,15 C5,15 3,17 3,20 L3,35 C3,43 9,49 17,49
                     L18,49 C22,49 26,47 28,44 C30,41 30,38 30,35
                     L30,20 C30,17 28,15 25,15 C23,15 21,16 20,18
                     C19,16 17,15 15,15 C13,15 11,16 10,18
                     C9,16 9,15 8,15z"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
