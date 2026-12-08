import { Icon, showcaseIcons } from '#/components/icons.tsx'
import { ButtonLink, Container } from '#/components/primitives.tsx'
import { Reveal } from '#/components/reveal.tsx'
import { audienceSection, audiences, glass, home } from '#/content/site.ts'

import type { Audience } from '#/content/site.ts'

/**
 * Who it is for, on the front page: three desks, each a card that is one link
 * to its own page (`/for/...`), and the way to the whole request walked
 * through (`/how-it-works`). Each card opens on a glimpse of the work that
 * desk sees first, read from RFQ 8841: the drawing with no revision, the
 * supplier's moved cost, the request's counts. White cards drawn by their
 * hairline on white paper, the desk's headline in the serif, no colour.
 */
export function AudienceCards() {
  return (
    <section
      id={audienceSection.anchor}
      aria-labelledby="audiences-title"
      className="audiences"
    >
      <Container>
        <Reveal className="glass-act-title">
          <h2 id="audiences-title" className="glass-heading">
            {audienceSection.headline}
          </h2>
          <div className="audiences-side">
            <p className="glass-sources-lede">{audienceSection.lede}</p>
            <ButtonLink href="/how-it-works" arrow tone="secondary">
              {audienceSection.how}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <ul className="audiences-grid">
            {audiences.map((audience) => (
              <li key={audience.key}>
                <a href={audience.path} className="audience-card">
                  <Glimpse desk={audience.key} />
                  <span className="audience-name">{audience.name}</span>
                  <span className="audience-headline">{audience.headline}</span>
                  <span className="audience-line">{audience.line}</span>
                  <span className="audience-more">
                    {audienceSection.more}
                    <Icon icon={showcaseIcons.onward} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}

const { drawing, supplier } = glass.sources.documents
const cost = supplier.changes[0]

/** The first thing each desk would look at, as a small piece of the product. Decorative: the card says it in words. */
function Glimpse({ desk }: { desk: Audience['key'] }) {
  return (
    <span className="audience-glimpse" aria-hidden="true">
      {desk === 'sales-engineers' ? (
        <>
          <span className="audience-glimpse-row">
            <span className="audience-glimpse-meta">{drawing.number}</span>
            <span className="scene-item">{drawing.title}</span>
          </span>
          <span className="scene-chip" data-tone="held">
            <Icon icon={showcaseIcons.held} />
            {drawing.question}
          </span>
        </>
      ) : null}
      {desk === 'purchasing' ? (
        <>
          <span className="audience-glimpse-row">
            <span className="scene-item">{supplier.title}</span>
          </span>
          <span className="audience-glimpse-row">
            <span className="audience-glimpse-meta">{cost?.term}</span>
            <span className="audience-glimpse-figure">
              {cost?.was} → {cost?.now}
            </span>
          </span>
        </>
      ) : null}
      {desk === 'quoting-desk' ? (
        <>
          <span className="audience-glimpse-row">
            <span className="scene-item">{home.matrix.title}</span>
          </span>
          <span className="audience-glimpse-row">
            <span className="scene-chip">
              <Icon icon={showcaseIcons.check} />
              {home.matrix.lines.priced} {home.matrix.summary.priced.toLowerCase()}
            </span>
            <span className="scene-chip" data-tone="held">
              <Icon icon={showcaseIcons.held} />
              {home.matrix.lines.held} {home.matrix.summary.held.toLowerCase()}
            </span>
          </span>
        </>
      ) : null}
    </span>
  )
}
