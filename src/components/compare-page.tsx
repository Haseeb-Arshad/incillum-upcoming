import { PageFrame } from '#/components/page-frame.tsx'
import { ButtonLink, Container } from '#/components/primitives.tsx'
import { SceneStage } from '#/components/product-scenes.tsx'
import { Reveal } from '#/components/reveal.tsx'
import {
  PageClose,
  PageHero,
  PageQuestions,
  SectionTitle,
} from '#/components/site-pages.tsx'
import { audienceSection, menu, questions } from '#/content/site.ts'

import type { Comparison } from '#/content/site.ts'

/**
 * How Charlie sits beside a tool the desk already has, drawn rather than
 * listed: the same work done both ways, side by side, each picture playing as
 * it comes into view with one line under it; then why both, the questions and
 * one invitation. Fair to the tool and named by its kind, never by a brand
 * (AGENTS.md §5), and no claim of time saved, because there is none to make.
 */
export function ComparePage({ comparison }: { comparison: Comparison }) {
  const { tool, charlie } = comparison.split
  return (
    <PageFrame>
      <PageHero
        id="compare-title"
        eyebrow={comparison.name}
        headline={comparison.headline}
        lede={comparison.lede}
        actions={
          <>
            <ButtonLink href="/contact" arrow className="desk-cta">
              {menu.cta}
            </ButtonLink>
            <ButtonLink href="/how-it-works" tone="secondary">
              {audienceSection.how}
            </ButtonLink>
          </>
        }
      />

      <section aria-labelledby="compare-split-tool" className="sp-section">
        <Container>
          <div className="sp-split">
            {[
              { key: 'tool', side: tool },
              { key: 'charlie', side: charlie },
            ].map(({ key, side }, index) => (
              <div key={key} className="sp-split-col" data-side={key}>
                <Reveal delay={index * 80} className="sp-split-copy">
                  <h2 id={`compare-split-${key}`} className="sp-split-label">
                    {side.label}
                  </h2>
                  <p className="sp-split-line">{side.line}</p>
                </Reveal>
                <SceneStage name={side.scene} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="compare-both-title" className="sp-section sp-band">
        <Container>
          <SectionTitle
            id="compare-both-title"
            headline={comparison.both.headline}
            lede={comparison.both.body}
          />
        </Container>
      </section>

      <PageQuestions headline={questions.headline} items={comparison.questions} />
      <PageClose />
    </PageFrame>
  )
}
