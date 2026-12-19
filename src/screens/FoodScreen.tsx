import { useMemo, useState } from 'react'
import { StatusBadge } from '../components/StatusBadge'
import { TabHero } from '../components/TabHero'
import { FOODS } from '../data/foods'
import { filterFoods, type FoodFilter } from '../lib/foodSearch'

const FILTERS: { id: FoodFilter; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'erlaubt', label: '✓ Erlaubt' },
  { id: 'masse', label: '! In Maßen' },
  { id: 'giftig', label: '✕ Giftig' },
]

export function FoodScreen() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FoodFilter>('alle')
  const results = useMemo(() => filterFoods(FOODS, query, filter), [query, filter])

  return (
    <div className="stack">
      <TabHero
        src="./images/futter.webp"
        alt="Ein Wellensittich knabbert Kolbenhirse neben einer Schale mit frischem Gemüse"
      />
      <div>
        <h2 className="page-title">Futterampel</h2>
        <p className="lead">
          Suche ein Lebensmittel oder eine Pflanze. Jeder Eintrag zeigt Zeichen, Wort und Farbe.
        </p>
      </div>

      <label className="field" htmlFor="food-search">
        <span className="label">Suche</span>
        <input
          id="food-search"
          className="search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Zum Beispiel Gurke oder Avocado"
        />
      </label>

      <div className="pills" role="group" aria-label="Futter filtern">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'pill active' : 'pill'}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="muted">{results.length} Einträge</p>

      {results.map((food) => (
        <article key={food.id} className="food-card">
          <header>
            <h2>{food.name}</h2>
            <StatusBadge status={food.status} />
          </header>
          <p>{food.explanation}</p>
          <p className="note" style={{ marginTop: 12 }}>
            Tipp: {food.tip}
          </p>
        </article>
      ))}

      {results.length === 0 ? (
        <p className="note">Dazu habe ich keinen Eintrag gefunden. Im Zweifel bitte weglassen.</p>
      ) : null}

      <section className="card stack">
        <h2>Tägliche Fütterung & Hygiene</h2>
        <p>
          Gib jeden Tag frisches Wasser und eine gute Körnermischung. Frischfutter darf in
          kleinen Mengen dazu, Obst nur sparsam.
        </p>
        <ul>
          <li>Wassernapf täglich leeren, heiß ausspülen und neu füllen.</li>
          <li>Futternäpfe von Spelzen und feuchten Resten befreien.</li>
          <li>Grit oder eine Sepiaschale zur freien Verfügung anbieten.</li>
          <li>Kolbenhirse nur als Leckerli, nicht als Hauptfutter.</li>
          <li>Frisches Grün am Abend aus dem Käfig nehmen, bevor es verdirbt.</li>
        </ul>
        <p className="safety-note">
          Im Zweifel weglassen. Wenn du unsicher bist, ob etwas geeignet ist, füttere es
          lieber nicht.
        </p>
      </section>
    </div>
  )
}
