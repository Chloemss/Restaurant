import { useState } from 'react'
import './Menu.css'

/* ── Allergènes ── */
type AllergenKey =
  | 'gluten' | 'crustaces' | 'oeufs' | 'poisson'
  | 'arachides' | 'soja' | 'lait' | 'fruits_a_coques'
  | 'celeri' | 'moutarde' | 'sesame' | 'sulfites' | 'mollusques'

const ALLERGEN_META: Record<AllergenKey, { label: string; emoji: string }> = {
  gluten:          { label: 'Gluten',          emoji: '🌾' },
  crustaces:       { label: 'Crustacés',       emoji: '🦐' },
  oeufs:           { label: 'Œufs',            emoji: '🥚' },
  poisson:         { label: 'Poisson',          emoji: '🐟' },
  arachides:       { label: 'Arachides',        emoji: '🥜' },
  soja:            { label: 'Soja',             emoji: '🫘' },
  lait:            { label: 'Lait',             emoji: '🥛' },
  fruits_a_coques: { label: 'Fruits à coques', emoji: '🌰' },
  celeri:          { label: 'Céleri',           emoji: '🥬' },
  moutarde:        { label: 'Moutarde',         emoji: '🟡' },
  sesame:          { label: 'Sésame',           emoji: '✦'  },
  sulfites:        { label: 'Sulfites',         emoji: '🍷' },
  mollusques:      { label: 'Mollusques',       emoji: '🐚' },
}

interface Dish {
  nom: string
  desc: string
  prix: string
  badge?: string
  vege?: boolean
  allergenes?: AllergenKey[]
}

interface Category {
  id: string
  label: string
  color: 'red' | 'amber' | 'green'
  items: Dish[]
}

const CATEGORIES: Category[] = [
  {
    id: 'manger', label: 'Manger', color: 'red',
    items: [
      { nom: 'Lucky Burger',          desc: 'Steak haché charolais, cheddar fondu, oignons caramélisés, sauce secrète',  prix: '16€', badge: 'Best-seller', allergenes: ['gluten','lait','oeufs','sesame'] },
      { nom: 'Planche Charcuterie',   desc: 'Saucisson, jambon de pays, cornichons, moutarde à l\'ancienne',             prix: '14€', allergenes: ['gluten','moutarde','sulfites'] },
      { nom: 'Salade César',          desc: 'Poulet grillé, parmesan, croutons maison, sauce César',                    prix: '13€', allergenes: ['gluten','lait','oeufs','poisson'] },
      { nom: 'Burger Végétarien',     desc: 'Galette de légumes rôtis, avocat, tomates confites, sauce yaourt',         prix: '14€', vege: true, allergenes: ['gluten','lait','sesame'] },
      { nom: 'Pavé de Saumon',        desc: 'Purée maison, légumes de saison, beurre blanc au citron',                  prix: '18€', allergenes: ['poisson','lait'] },
      { nom: 'Soupe du Jour',         desc: 'Préparée chaque matin selon l\'arrivage, pain de campagne',                prix: '7€',  vege: true, allergenes: ['gluten','celeri'] },
      { nom: 'Sticky Toffee Pudding', desc: 'Caramel beurre salé, crème anglaise vanille, glace vanille',              prix: '8€',  badge: 'Coup de cœur', allergenes: ['gluten','lait','oeufs'] },
      { nom: 'Tarte du Moment',       desc: 'Recette du chef — ardoise du jour',                                        prix: '9€',  allergenes: ['gluten','oeufs','lait'] },
    ],
  },
  {
    id: 'boire', label: 'Boire', color: 'amber',
    items: [
      { nom: 'Lucky Sour',          desc: 'Whisky bourbon, citron, sirop de miel, blanc d\'œuf',            prix: '11€', badge: 'Signature', allergenes: ['oeufs','sulfites'] },
      { nom: 'Spritz Foire',        desc: 'Aperol, prosecco, orange, eau gazeuse',                          prix: '10€', allergenes: ['sulfites'] },
      { nom: 'Moscow Mule',         desc: 'Vodka, ginger beer, citron vert, menthe fraîche',                prix: '10€', allergenes: [] },
      { nom: 'Margarita Classique', desc: 'Tequila blanco, Cointreau, citron vert, fleur de sel',           prix: '11€', allergenes: ['sulfites'] },
      { nom: 'Virgin Colada',       desc: 'Ananas, crème de coco, citron vert — sans alcool',               prix: '8€',  badge: 'Mocktail', allergenes: ['fruits_a_coques'] },
      { nom: 'Limonade Maison',     desc: 'Citrons pressés du jour, menthe, eau pétillante',                prix: '6€',  badge: 'Mocktail', vege: true, allergenes: [] },
      { nom: 'Bière Artisanale',    desc: 'Sélection de brasseries locales du moment',                     prix: '6€',  allergenes: ['gluten'] },
      { nom: 'Vin de la Maison',    desc: 'Rouge, blanc ou rosé — ardoise du jour',                        prix: '5€',  allergenes: ['sulfites'] },
    ],
  },
  {
    id: 'snacking', label: 'Snacking', color: 'green',
    items: [
      { nom: 'Frites Maison',   desc: 'Pommes de terre fraîches, sauce au choix',                               prix: '4€', vege: true, allergenes: ['gluten'] },
      { nom: 'Onion Rings',     desc: 'Rondelles d\'oignons panées, sauce ranch',                              prix: '5€', vege: true, allergenes: ['gluten','oeufs','lait'] },
      { nom: 'Nuggets Poulet',  desc: '6 pièces croustillantes, sauce BBQ fumée maison',                       prix: '7€', allergenes: ['gluten','oeufs'] },
      { nom: 'Nachos Festifs',  desc: 'Guacamole, salsa maison, sour cream, jalapeños',                       prix: '9€', badge: 'Best-seller', vege: true, allergenes: ['lait'] },
      { nom: 'Cheese Balls',    desc: 'Cœur de cheddar fondant, enrobage doré',                               prix: '6€', vege: true, allergenes: ['gluten','lait','oeufs'] },
      { nom: 'Mini Sliders ×3', desc: 'Bœuf, comté fondu, cornichon, brioche grillée',                       prix: '10€', allergenes: ['gluten','lait','oeufs','sesame'] },
    ],
  },
]

export default function Menu() {
  const [active, setActive] = useState('manger')
  const cat = CATEGORIES.find(c => c.id === active)!

  return (
    <section className="Menu" id="carte">

      {/* Sélecteur de catégories */}
      <div className="Menu__tabs">
        {CATEGORIES.map(c => (
          <button
            key={c.id}
            className={`Menu__tab Menu__tab--${c.color}${active === c.id ? ' is--active' : ''}`}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Corps principal */}
      <div className="Menu__body" key={active}>

        {/* Colonne liste */}
        <div className="Menu__list">
          <h2 className={`Menu__cat-title Menu__cat-title--${cat.color}`}>
            {cat.label}
          </h2>

          {cat.items.map((dish) => (
            <div className="Menu__dish" key={dish.nom}>
              {/* Ligne nom + tirets + prix */}
              <div className="Menu__dish-row">
                <span className="Menu__dish-name">
                  {dish.nom}
                  {dish.vege   && <span className="Menu__pill Menu__pill--vege">Végé</span>}
                  {dish.badge  && <span className="Menu__pill Menu__pill--badge">{dish.badge}</span>}
                </span>
                <span className="Menu__dish-dots" aria-hidden="true" />
                <span className="Menu__dish-price">{dish.prix}</span>
              </div>

              {/* Description */}
              <p className="Menu__dish-desc">{dish.desc}</p>

              {/* Allergènes */}
              {dish.allergenes && dish.allergenes.length > 0 && (
                <div className="Menu__dish-allergens">
                  {dish.allergenes.map(a => (
                    <span key={a} className="Menu__allergen" title={ALLERGEN_META[a].label}>
                      <span className="Menu__allergen-icon">{ALLERGEN_META[a].emoji}</span>
                      <span className="Menu__allergen-label">{ALLERGEN_META[a].label}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Colonne décorative — grand texte empilé */}
        <div className="Menu__deco" aria-hidden="true">
          {cat.label.split('').map((char, i) => (
            <span key={i} className={`Menu__deco-letter Menu__deco-letter--${cat.color}`}>
              {char}
            </span>
          ))}
          <span className={`Menu__deco-word Menu__deco-word--${cat.color}`}>
            Menu
          </span>
        </div>

      </div>

      {/* Légende allergènes */}
      <div className="Menu__legend">
        <span className="Menu__legend-title">Allergènes :</span>
        {Object.entries(ALLERGEN_META).map(([k, v]) => (
          <span key={k} className="Menu__legend-item" title={v.label}>
            {v.emoji} {v.label}
          </span>
        ))}
        <p className="Menu__legend-note">
          Informez votre serveur de toute allergie ou intolérance avant de commander.
        </p>
      </div>

    </section>
  )
}
