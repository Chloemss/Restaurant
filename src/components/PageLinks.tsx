import './PageLinks.css'

export default function PageLinks() {
  return (
    <section className="PageLinks">

      {/* Manger */}
      <a className="PageLink PageLink--eat" href="/manger">
        <span className="PageLink__inner">
          {/* <span className="PageLink__text">La salle de jeux parfaite pour</span> */}
          <span className="PageLink__title">Manger.</span>
          <span className="PageLink__title">Boire.</span>

        </span>
        <div className="PageLink__visual" aria-hidden="true" />
      </a>

      {/* Jouer */}
      <a className="PageLink PageLink--play" href="/jouer">
        <span className="PageLink__inner">
          {/* <span className="PageLink__text">Le restaurant idéal pour</span> */}
          <span className="PageLink__title">Se</span>
          <span className="PageLink__title">reposer.</span>
        </span>
        <div className="PageLink__visual" aria-hidden="true" />
      </a>

    </section>
  )
}
