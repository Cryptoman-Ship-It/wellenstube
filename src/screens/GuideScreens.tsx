import { useEffect, useId, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { HealthCallout } from '../components/HealthCallout'
import { ReactionCard } from '../components/ReactionCard'
import { InfoDisclosure } from '../components/InfoDisclosure'
import { TabHero } from '../components/TabHero'
import { KNOWLEDGE_GUIDES, TAMING_GUIDES, TRAINING_GUIDES } from '../data/guides'
import { useApp } from '../context/useApp'
import { toggleSection } from '../lib/sectionToggle'
import { sectionImageSrc } from '../lib/sectionImages'
import { topicImageSrc } from '../lib/topicImages'
import type { GuideArticle, GuideSection } from '../types'

function hasArticleInfo(article: GuideArticle): boolean {
  return Boolean(
    article.more?.length ||
      article.disputed ||
      article.uncertaintyNote ||
      article.source ||
      article.sourceUrl,
  )
}

function GuideCard({ article, to }: { article: GuideArticle; to: string }) {
  return (
    <Link className="topic-card" to={to}>
      <img
        className="topic-card-image"
        src={topicImageSrc(article.slug)}
        alt=""
        width={800}
        height={600}
      />
      <span className="topic-card-body">
        <span className="topic-card-title">{article.title}</span>
        <span className="topic-chevron" aria-hidden="true">
          ›
        </span>
      </span>
    </Link>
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
      <div className="topic-grid">
        {articles.map((article) => (
          <GuideCard key={article.slug} article={article} to={`${basePath}/${article.slug}`} />
        ))}
      </div>
    </div>
  )
}

function CollapsibleSection({ section }: { section: GuideSection }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const hasMore = Boolean(
    section.more?.length ||
      section.disputed ||
      section.uncertaintyNote ||
      section.source ||
      section.sourceUrl,
  )

  return (
    <section className={open ? 'section-tile open' : 'section-tile'}>
      <button
        type="button"
        className="section-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => toggleSection(value))}
      >
        <img
          className="section-thumb"
          src={sectionImageSrc(section.image)}
          alt=""
          width={96}
          height={64}
          loading="lazy"
        />
        <span className="section-toggle-title">{section.heading}</span>
        <span className="section-chevron" aria-hidden="true">
          {open ? '⌃' : '⌄'}
        </span>
      </button>
      <div id={panelId} className="section-panel" hidden={!open}>
        <img
          className="section-open-image"
          src={sectionImageSrc(section.image)}
          alt=""
          width={640}
          height={360}
        />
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
        {hasMore ? (
          <InfoDisclosure
            disputed={section.disputed}
            uncertaintyNote={section.uncertaintyNote}
            source={section.source}
            sourceUrl={section.sourceUrl}
            lastReviewed={section.lastReviewed}
          >
            {section.more?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </InfoDisclosure>
        ) : null}
      </div>
    </section>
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
  const { rememberExercise, lastExercise, birds } = useApp()
  const article = articles.find((item) => item.slug === slug)
  const kind = fallback === '/training' ? 'training' : fallback === '/zaehmen' ? 'zaehmen' : null

  useEffect(() => {
    if (!article || !kind) return
    const path = `${fallback}/${article.slug}`
    const rememberedBird =
      lastExercise?.birdId && birds.some((bird) => bird.id === lastExercise.birdId)
        ? lastExercise.birdId
        : undefined
    void rememberExercise({
      path,
      title: article.title,
      kind,
      birdId: rememberedBird,
    })
  }, [article, birds, fallback, kind, lastExercise?.birdId, rememberExercise])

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
      <figure className="detail-hero">
        <img
          src={topicImageSrc(article.slug)}
          alt=""
          width={800}
          height={600}
        />
      </figure>
      {hasArticleInfo(article) ? (
        <InfoDisclosure
          leading={<h2 className="page-title">{article.title}</h2>}
          disputed={article.disputed}
          uncertaintyNote={article.uncertaintyNote}
          source={article.source}
          sourceUrl={article.sourceUrl}
          lastReviewed={article.lastReviewed}
        >
          {article.more?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </InfoDisclosure>
      ) : (
        <h2 className="page-title">{article.title}</h2>
      )}
      <p className="lead">{article.summary}</p>
      {article.sections.map((section) => (
        <CollapsibleSection key={section.heading} section={section} />
      ))}
      {article.healthCallout ? <HealthCallout /> : null}
      {kind ? (
        <ReactionCard
          exercisePath={`${fallback}/${article.slug}`}
          exerciseTitle={article.title}
        />
      ) : null}
    </article>
  )
}

export function TamingListScreen() {
  return (
    <GuideList
      title="Zähmen"
      lead="Tippe auf ein Bild. Dein Vogel bestimmt das Tempo."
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
      lead="Tippe auf ein Bild. Kurze Übungen, ohne Eile."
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
        <p className="lead">Tippe auf ein Bild, um den Text zu öffnen.</p>
      </div>
      <div className="topic-grid">
        {KNOWLEDGE_GUIDES.map((article) => (
          <GuideCard key={article.slug} article={article} to={`/wissen/${article.slug}`} />
        ))}
      </div>
      <Link className="topic-card settings-card" to="/einstellungen">
        <span className="topic-card-body">
          <span className="topic-card-title">Einstellungen & Datensicherung</span>
          <span className="topic-chevron" aria-hidden="true">
            ›
          </span>
        </span>
      </Link>
    </div>
  )
}

export function KnowledgeDetailScreen() {
  return <GuideDetail articles={KNOWLEDGE_GUIDES} fallback="/wissen" />
}
