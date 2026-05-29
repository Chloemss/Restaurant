import './Reservation.css'

interface ReservationProps {
  panelOpen: boolean
  onOpenPanel: () => void
  onClosePanel: () => void
}

export default function Reservation({ panelOpen, onOpenPanel, onClosePanel }: ReservationProps) {
  return (
    <>
      {/* Section principale rouge */}
      <section className="Reservation is--red" id="reserver">
        <div className="Reservation__inner">
          <h2>
            Alors,{' '}<br />
            on réserve&nbsp;?
          </h2>

          <button className="Reservation__btn" onClick={onOpenPanel}>
            Réserver
          </button>

          <p>
            Ouvert du mardi au dimanche<br />
            Services midis et soirs
          </p>
        </div>
      </section>

      {/* Panneau modal — slide depuis le bas */}
      <div
        className={`ReservationPanel${panelOpen ? ' is--open' : ''}`}
        aria-hidden={!panelOpen}
      >
        {/* Overlay foncé */}
        <div className="ReservationPanel__overlay" onClick={onClosePanel} />

        {/* Bouton fermer */}
        <button className="ReservationPanel__close" onClick={onClosePanel}>
          <span>Annuler</span>
          <span className="ReservationPanel__cross" aria-hidden="true" />
        </button>

        {/* Bloc Manger */}
        <div className="ReservationPanel__block ReservationPanel__block--eat">
          <div className="ReservationPanel__visual" aria-hidden="true">
            <img src="/tablet.jpg" alt="" />
          </div>
          <div className="ReservationPanel__color-overlay" aria-hidden="true" />
          <div className="ReservationPanel__block-inner">
            <h3>
              Vous souhaitez{' '}
              <strong>Manger&nbsp;?</strong>
            </h3>
            <a
              href="https://bookings.zenchef.com/results?rid=354122&pid=1001"
              target="_blank"
              rel="noopener noreferrer"
              className="ReservationPanel__btn is--red"
            >
              Réserver une table*
            </a>
            <span className="ReservationPanel__legend">
              *Mais vous pourrez quand même jouer sur place sans réservation (selon disponibilités)
            </span>
          </div>
        </div>

        {/* Bloc Jouer */}
        <div className="ReservationPanel__block ReservationPanel__block--play">
          <div className="ReservationPanel__visual" aria-hidden="true">
            <img src="/drap.jpg" alt="" />
          </div>
          <div className="ReservationPanel__color-overlay" aria-hidden="true" />
          <div className="ReservationPanel__block-inner">
            <h3>
              Ou plutôt{' '}
              <strong>Jouer&nbsp;?</strong>
            </h3>
            <a
              href="https://www.luckyfolks.fr/jouer/"
              target="_blank"
              rel="noopener noreferrer"
              className="ReservationPanel__btn"
            >
              Réserver un jeu*
            </a>
            <span className="ReservationPanel__legend">
              *Mais vous pourrez quand même manger sur place avant, pendant ou après ! (selon disponibilités)
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
