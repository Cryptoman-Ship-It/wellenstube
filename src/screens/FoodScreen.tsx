import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { InfoDisclosure } from '../components/InfoDisclosure'
import { StatusBadge } from '../components/StatusBadge'
import { FOODS } from '../data/foods'
import {
  FOOD_SEARCH_BANNER,
  filterFoods,
  foodSummary,
  foodUncertainty,
  searchIgnoresFilter,
  type FoodFilter,
} from '../lib/foodSearch'

const FILTERS: {
  id: FoodFilter
  label: string
  tone?: 'gruen' | 'gelb' | 'orange' | 'rot'
}[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'erlaubt', label: 'Geeignet', tone: 'gruen' },
  { id: 'masse', label: 'Kleine Mengen', tone: 'gelb' },
  { id: 'ungeeignet', label: 'Ungeeignet', tone: 'orange' },
  { id: 'giftig', label: 'Giftig', tone: 'rot' },
]

export function FoodScreen() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FoodFilter>('alle')
  const results = useMemo(() => filterFoods(FOODS, query, filter), [query, filter])
  const searching = query.trim().length > 0
  const showSearchBanner = searchIgnoresFilter(query, filter)

  return (
    <div className={searching ? 'stack food-screen searching' : 'stack food-screen'}>
      <div className="food-ask">
        <h2 className="page-title">Darf ich das füttern?</h2>
        <label className="field" htmlFor="food-search">
          <span className="label">Suche</span>
          <input
            id="food-search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Zum Beispiel Gurke oder Avocado"
            autoComplete="off"
          />
        </label>
      </div>

      {searching ? null : (
        <div className="pills food-pills" role="group" aria-label="Futter filtern">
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
      )}

      {showSearchBanner ? <p className="search-banner">{FOOD_SEARCH_BANNER}</p> : null}

      {searching ? null : (
        <p className="muted">
          {results.length === 1 ? '1 Eintrag' : `${results.length} Einträge`}
        </p>
      )}

      {results.map((food) => (
        <article key={food.id} className={`food-card status-${food.status}`}>
          <InfoDisclosure
            uncertaintyNote={foodUncertainty(food)}
            source={food.source}
            sourceUrl={food.sourceUrl}
            lastReviewed={food.lastReviewed}
            leading={
              <>
                <h2>{food.name}</h2>
                {food.status === 'giftig' ? (
                  <>
                    <div className="food-card-meta">
                      <StatusBadge status={food.status} />
                    </div>
                    <div className="food-urgent stack">
                      <p>Bei Verdacht auf Aufnahme sofort tierärztliche Hilfe holen.</p>
                      <Link className="btn emergency-call" to="/notfall">
                        Notfallhilfe öffnen
                      </Link>
                    </div>
                  </>
                ) : null}
              </>
            }
            footer={
              <>
                {food.status === 'giftig' ? null : (
                  <div className="food-card-meta">
                    <StatusBadge status={food.status} />
                  </div>
                )}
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
          uncertaintyNote="Vogelkundige Tierärzte geben zu Grit und Sand unterschiedliche Ratschläge. Die Universität Leipzig nennt Grit in Fütterungshinweisen, VCA Animal Hospitals rät wegen der Gefahr einer Verstopfung von routinemäßigem Grit ab. Bitte den eigenen vogelkundigen Tierarzt fragen."
          source="Universität Leipzig, VCA Animal Hospitals, Deutscher Tierschutzbund"
          lastReviewed="Dezember 2026"
        >
          <p>
            Jeder Vogel braucht eine eigene Futter- und Wasserstelle. Ob Grit oder Sand
            sinnvoll ist, hängt vom Vogel und vom Rat der Praxis ab. Eine Sepiaschale darf
            bereitstehen.
          </p>
        </InfoDisclosure>
        <p>
          Gib jeden Tag frisches Wasser und eine gute Körnermischung. Frischfutter darf in
          kleinen Mengen dazu, Obst nur sparsam.
        </p>
        <ul>
          <li>Wassernapf täglich leeren, heiß ausspülen und neu füllen.</li>
          <li>Futternäpfe von Spelzen und feuchten Resten befreien.</li>
          <li>Zu Grit oder Sand den vogelkundigen Tierarzt fragen. Eine Sepiaschale darf bereitstehen.</li>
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
