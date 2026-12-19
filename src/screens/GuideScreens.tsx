import { Link, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { HealthCallout } from '../components/HealthCallout'
import { TabHero } from '../components/TabHero'
import { KNOWLEDGE_GUIDES, TAMING_GUIDES, TRAINING_GUIDES } from '../data/guides'
import type { GuideArticle } from '../types'

function GuideList({
  title,
  lead,
  basePath,
  articles,
  heroSrc,
  heroAlt,
}: {
  title: string
  lead: string
  basePath: string
  articles: GuideArticle[]
  heroSrc: string
  heroAlt: string
}) {
  return (
    <div className="stack">
      <TabHero src={heroSrc} alt={heroAlt} />
      <div>
        <h2 className="page-title">{title}</h2>
        <p className="lead">{lead}</p>
      </div>
      {articles.map((article) => (
        <Link key={article.slug} className="guide-card" to={`${basePath}/${article.slug}`}>
          <div>
            <h2>{article.title}</h2>
            <p className="muted">{article.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

function GuideDetail({
  articles,
  fallback,
}: {
  articles: GuideArticle[]
  fallback: string
}) {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)

  if (!article) {
    return (
      <div>
        <BackButton fallback={fallback} />
        <p>Dieser Beitrag wurde nicht gefunden.</p>
      </div>
    )
  }

  return (
    <article className="stack guide-body">
      <BackButton fallback={fallback} />
      <h2 className="page-title">{article.title}</h2>
      <p className="lead">{article.summary}</p>
      {article.sections.map((section) => (
        <section key={section.heading} className="card">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets ? (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      {article.healthCallout ? <HealthCallout /> : null}
    </article>
  )
}

export function TamingListScreen() {
  return (
    <GuideList
      title="Zähmen"
      lead="In kleinen Schritten, ohne Druck. Dein Vogel bestimmt das Tempo."
      basePath="/zaehmen"
      articles={TAMING_GUIDES}
      heroSrc="./images/zaehmen.webp"
      heroAlt="Eine Hand bietet einem blauen Wellensittich Kolbenhirse an"
    />
  )
}

export function TamingDetailScreen() {
  return <GuideDetail articles={TAMING_GUIDES} fallback="/zaehmen" />
}

export function TrainingListScreen() {
  return (
    <GuideList
      title="Training"
      lead="Kurze, freundliche Übungen. Belohnung und Ruhe sind wichtiger als Tempo."
      basePath="/training"
      articles={TRAINING_GUIDES}
      heroSrc="./images/training.webp"
      heroAlt="Ein Wellensittich steigt ruhig auf einen Finger"
    />
  )
}

export function TrainingDetailScreen() {
  return <GuideDetail articles={TRAINING_GUIDES} fallback="/training" />
}

export function KnowledgeScreen() {
  return (
    <div className="stack">
      <TabHero
        src="./images/wissen.webp"
        alt="Ein Wellensittich sitzt auf einem Stapel Naturbücher"
      />
      <div>
        <h2 className="page-title">Wissen</h2>
        <p className="lead">Kurze Texte zum Nachlesen, in ruhiger Sprache.</p>
      </div>
      {KNOWLEDGE_GUIDES.map((article) => (
        <Link key={article.slug} className="guide-card" to={`/wissen/${article.slug}`}>
          <div>
            <h2>{article.title}</h2>
            <p className="muted">{article.summary}</p>
          </div>
        </Link>
      ))}
      <Link className="guide-card" to="/einstellungen">
        <div>
          <h2>Einstellungen & Datensicherung</h2>
          <p className="muted">Schriftgröße, Sicherung und Datenschutz.</p>
        </div>
      </Link>
    </div>
  )
}

export function KnowledgeDetailScreen() {
  return <GuideDetail articles={KNOWLEDGE_GUIDES} fallback="/wissen" />
}
