import './Events.css'

type EventColor = 'amber' | 'red' | 'green'

interface EventCard {
  color:   EventColor
  emoji:   string
  tag:     string
  freq:    string
  title:   string
  desc:    string
  img:     string
  isNew?:  boolean
  cta:     string
}

const EVENTS: EventCard[] = [
  {
    color: 'amber',
    emoji: '🎤',
    tag:   'Karaoké',
    freq:  'Chaque vendredi soir',
    title: 'Soirée Karaoké Privé',
    desc:  'Privatisez notre cabine — jusqu\'à 12 personnes, micro en main, playlist sans limite.',
    img:   '/event-karaoke.jpg',
    isNew: true,
    cta:   'Réserver',
  },
  {
    color: 'red',
    emoji: '🧠',
    tag:   'Quiz Night',
    freq:  'Chaque samedi · 20h',
    title: 'Lucky Quiz Night',
    desc:  'Formez votre équipe et partez à la conquête du tableau d\'honneur. Culture générale, musique, sport.',
    img:   '/event-quiz.jpg',
    cta:   'Rejoindre',
  },
  {
    color: 'green',
    emoji: '🎯',
    tag:   'Tournoi',
    freq:  'Chaque dimanche · 15h',
    title: 'Tournoi de Fléchettes',
    desc:  'Élimination directe, cadeaux pour les finalistes. Inscription sur place ou en ligne.',
    img:   '/event-darts.jpg',
    isNew: true,
    cta:   'S\'inscrire',
  },
  {
    color: 'amber',
    emoji: '🍻',
    tag:   'Afterwork',
    freq:  'Chaque jeudi · 18h – 21h',
    title: 'Happy Hour Lucky',
    desc:  'Cocktails à prix doux, bonne humeur garantie. Le meilleur moyen de finir sa semaine.',
    img:   '/event-happy-hour.jpg',
    cta:   'En savoir +',
  },
]

const RECURRING = [
  { label: 'Afterwork Happy Hour',  freq: 'Chaque jeudi · 18h – 21h' },
  { label: 'Brunch du Dimanche',    freq: 'Chaque dimanche · 10h – 14h' },
  { label: 'Jeux de Société',       freq: 'Chaque lundi · 19h' },
  { label: 'Apéro Pétanque',        freq: 'Chaque samedi · 17h' },
]

export default function Events() {
  return (
    <section className="Events">

      {/* ── En-tête ── */}
      <div className="Events__header">
        <div className="Events__header-left">
          <span className="Events__label">Agenda</span>
          <h2 className="Events__title">Ne manquez<br />rien.</h2>
        </div>
        <p className="Events__subtitle">
          Soirées, tournois, animations —<br />
          il se passe toujours quelque chose.
        </p>
      </div>

      {/* ── Galerie horizontale ── */}
      <div className="Events__gallery" role="list">
        {EVENTS.map((ev, i) => (
          <div className="Events__card" role="listitem" key={i}>

            {/* Bloc image haut */}
            <div className={`Events__card-top Events__card-top--${ev.color}`}>
              <img src={ev.img} alt="" aria-hidden="true" className="Events__card-top-img" />
              {ev.isNew && <span className="Events__card-new">Nouveau</span>}
              <span className="Events__card-tag">{ev.tag}</span>
              {/* <span className="Events__card-emoji" aria-hidden="true">{ev.emoji}</span> */}
            </div>

            {/* Bloc info bas */}
            <div className="Events__card-bottom">
              <span className="Events__card-freq">{ev.freq}</span>
              <h3 className="Events__card-title">{ev.title}</h3>
              <p className="Events__card-desc">{ev.desc}</p>
              <a href="#reservation" className={`Events__card-cta Events__card-cta--${ev.color}`}>
                {ev.cta}
                <span aria-hidden="true"> →</span>
              </a>
            </div>

          </div>
        ))}
      </div>

      {/* ── Récurrents ── */}
      <div className="Events__recurring">
        <span className="Events__recurring-eyebrow">Chaque semaine</span>
        <div className="Events__recurring-list">
          {RECURRING.map((r, i) => (
            <div className="Events__recurring-item" key={i}>
              <span className="Events__recurring-dot" aria-hidden="true" />
              <div className="Events__recurring-text">
                <span className="Events__recurring-name">{r.label}</span>
                <span className="Events__recurring-freq">{r.freq}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
