import { useMemo, useState } from 'react'
import { InfoDisclosure } from '../components/InfoDisclosure'
import { StatusBadge } from '../components/StatusBadge'
import { TabHero } from '../components/TabHero'
import { FOODS } from '../data/foods'
import { filterFoods, foodSummary, type FoodFilter } from '../lib/foodSearch'

const FILTERS: { id: FoodFilter; label: string; tone?: 'gruen' | 'gelb' | 'rot' }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'erlaubt', label: 'Grün · Erlaubt', tone: 'gruen' },
  { id: 'masse', label: 'Gelb · In Maßen', tone: 'gelb' },
  { id: 'rot', label: 'Rot · Giftig / Ungeeignet', tone: 'rot' },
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
          Grün heißt erlaubt, Gelb heißt in Maßen, Rot heißt giftig oder ungeeignet.
          Tippe auf das !, wenn du mehr lesen möchtest.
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
            className={[
              'pill',
              item.tone ? `pill-${item.tone}` : '',
              filter === item.id ? 'active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.tone ? <span className={`traffic-dot ${item.tone}`} aria-hidden="true" /> : null}
            {item.label}
          </button>
        ))}
      </div>

      <p className="muted">{results.length} Einträge</p>

      {results.map((food) => (
        <article key={food.id} className="food-card">
          <InfoDisclosure
            disputed={food.disputed}
            source={food.source}
            leading={<h2>{food.name}</h2>}
            footer={
              <>
                <div className="food-card-meta">
                  <StatusBadge status={food.status} />
                </div>
                <p className="food-summary">{foodSummary(food)}</p>
              </>
            }
          >
            <p>{food.explanation}</p>
            <p>Tipp: {food.tip}</p>
          </InfoDisclosure>
        </article>
      ))}

      {results.length === 0 ? (
        <p className="note">Dazu habe ich keinen Eintrag gefunden. Im Zweifel bitte weglassen.</p>
      ) : null}

      <section className="card stack">
        <InfoDisclosure
          leading={<h2>Tägliche Fütterung & Hygiene</h2>}
          disputed="Birds-Online hält Grit oder Sand für den Muskelmagen für nötig. Ein „Sandmagen“ durch zu viel Grit wird in Foren behauptet, ist aber umstritten. Kranke oder ausgehungerte Vögel können zu viel aufnehmen; sparsam anbieten."
          source="Birds-Online, Deutscher Tierschutzbund"
        >
          <p>
            Jeder Vogel braucht eine eigene Futter- und Wasserstelle. Grit oder Sand
            sparsam in einem eigenen Napf anbieten, dazu eine Sepiaschale.
          </p>
        </InfoDisclosure>
        <p>
          Gib jeden Tag frisches Wasser und eine gute Körnermischung. Frischfutter darf in
          kleinen Mengen dazu, Obst nur sparsam.
        </p>
        <ul>
          <li>Wassernapf täglich leeren, heiß ausspülen und neu füllen.</li>
          <li>Futternäpfe von Spelzen und feuchten Resten befreien.</li>
          <li>Grit oder Sand sparsam anbieten, eine Sepiaschale darf bereitstehen.</li>
          <li>Kolbenhirse nur als Leckerli, nicht als Hauptfutter.</li>
          <li>Frisches Grün am Abend aus dem Käfig nehmen, bevor es verdirbt.</li>
          <li>Für jeden Vogel eine eigene Futter- und Wasserstelle.</li>
        </ul>
        <p className="safety-note">
          Im Zweifel weglassen. Wenn du unsicher bist, ob etwas geeignet ist, füttere es
          lieber nicht.
        </p>
      </section>
    </div>
  )
}
