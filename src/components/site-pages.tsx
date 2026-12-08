import { ButtonLink, Container } from '#/components/primitives.tsx'
import { Reveal } from '#/components/reveal.tsx'
import { deskTools, pageClose } from '#/content/site.ts'

import type { PageQuestion } from '#/content/site.ts'
import type { ReactNode } from 'react'

/**
 * The pieces the pages behind the menus share: a hero, a scene of the product,
 * the questions, the line that stands where an integrations page would, and
 * the close. Written once so the five pages cannot drift apart.
 *
 * The pictures are `product-scenes.tsx`.
 */

/** A page's opening: a short line saying what it is, the headline, the lede and two ways on. */
export function PageHero({
  id,
  eyebrow,
  headline,
  lede,
  actions,
}: {
  id: string
  eyebrow: string
  headline: string
  lede: string
  actions: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="cp-hero">
      <Container>
        <p className="sp-eyebrow">{eyebrow}</p>
        <h1 id={id} className="cp-title sp-title">
          {headline}
        </h1>
        <div className="cp-hero-foot">
          <p className="cp-lede">{lede}</p>
          <div className="cp-actions">{actions}</div>
        </div>
      </Container>
    </section>
  )
}

/** A section's opening: the heading on the left, its line beside it, as every act on the front page opens. */
export function SectionTitle({
  id,
  headline,
  lede,
}: {
  id: string
  headline: string
  lede?: string
}) {
  return (
    <Reveal className="glass-act-title">
      <h2 id={id} className="glass-heading">
        {headline}
      </h2>
      {lede ? <p className="glass-sources-lede">{lede}</p> : null}
    </Reveal>
  )
}

/** Questions, answered in full: a real `<dl>`, nothing folded away, the first sentence in ink. */
export function PageQuestions({
  headline,
  items,
}: {
  headline: string
  items: ReadonlyArray<PageQuestion>
}) {
  return (
    <section aria-labelledby="page-questions-title" className="sp-section">
      <Container className="sp-questions">
        <Reveal className="sp-questions-head">
          <h2 id="page-questions-title" className="glass-heading">
            {headline}
          </h2>
          <DeskTools />
        </Reveal>
        <Reveal delay={80}>
          <dl className="questions-cards">
            {items.map((item) => {
              const [lead = item.answer, ...rest] = item.answer.split(/(?<=[.?!])\s+/)
              return (
                <div key={item.key} className="question-card">
                  <dt className="question-title">{item.question}</dt>
                  <dd className="questions-answer">
                    <strong className="question-lead">{lead}</strong>
                    {rest.length ? ` ${rest.join(' ')}` : null}
                  </dd>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}

/** Where an integrations page would stand: the question asked, not answered. */
export function DeskTools() {
  return (
    <aside className="questions-more">
      <p className="questions-more-title">{deskTools.title}</p>
      <p className="questions-more-body">{deskTools.body}</p>
      <ButtonLink href="/contact" arrow tone="secondary">
        {deskTools.action}
      </ButtonLink>
    </aside>
  )
}

/** One invitation, to the contact memo. */
export function PageClose() {
  return (
    <section aria-labelledby="page-close-title" className="page-close">
      <Container>
        <Reveal className="glass-close-grid">
          <h2 id="page-close-title" className="glass-close-title">
            {pageClose.headline}
          </h2>
          <div className="glass-close-side">
            <p className="glass-close-body">{pageClose.body}</p>
            <div className="glass-close-actions">
              <ButtonLink href="/contact" arrow className="desk-cta">
                {pageClose.action}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
