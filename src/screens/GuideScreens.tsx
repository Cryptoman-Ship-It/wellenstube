import { Link, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { HealthCallout } from '../components/HealthCallout'
import { InfoDisclosure } from '../components/InfoDisclosure'
import { TabHero } from '../components/TabHero'
import { KNOWLEDGE_GUIDES, TAMING_GUIDES, TRAINING_GUIDES } from '../data/guides'
import type { GuideArticle } from '../types'

function hasArticleInfo(article: GuideArticle): boolean {
  return Boolean(article.more?.length || article.disputed || article.source)
}

function GuideCard({ article, to }: { article: GuideArticle; to: string }) {
  const link = (
    <Link className="guide-card-link" to={to}>
      <h2>{article.title}</h2>
      <p className="muted">{article.summary}</p>
    </Link>
  )

  if (!hasArticleInfo(article)) {
    return (
      <article className="guide-card">
        {link}
      </article>
    )
  }

  return (
    <article className="guide-card">
      <InfoDisclosure leading={link} disputed={article.disputed} source={article.source}>
        {article.more?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </InfoDisclosure>
    </article>
  )
}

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
        <GuideCard key={article.slug} article={article} to={`${basePath}/${article.slug}`} />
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
      {hasArticleInfo(article) ? (
        <InfoDisclosure
          leading={<h2 className="page-title">{article.title}</h2>}
          disputed={article.disputed}
          source={article.source}
        >
          {article.more?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </InfoDisclosure>
      ) : (
        <h2 className="page-title">{article.title}</h2>
      )}
      <p className="lead">{article.summary}</p>
      {article.sections.map((section) => {
        const hasMore = Boolean(section.more?.length || section.disputed || section.source)
        return (
          <section key={section.heading} className="card">
            {hasMore ? (
              <InfoDisclosure
                leading={<h2>{section.heading}</h2>}
                disputed={section.disputed}
                source={section.source}
              >
                {section.more?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </InfoDisclosure>
            ) : (
              <h2>{section.heading}</h2>
            )}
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
        )
      })}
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
        <p className="lead">
          Kurze Texte zum Nachlesen. Tippe auf das !, wenn du mehr Hintergrund brauchst.
        </p>
      </div>
      {KNOWLEDGE_GUIDES.map((article) => (
        <GuideCard key={article.slug} article={article} to={`/wissen/${article.slug}`} />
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
