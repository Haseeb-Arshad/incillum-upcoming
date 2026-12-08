import { PageFrame } from '#/components/page-frame.tsx'
import { ButtonLink, Container } from '#/components/primitives.tsx'
import { SceneStage } from '#/components/product-scenes.tsx'
import { Reveal } from '#/components/reveal.tsx'
import { PageClose, PageHero, PageQuestions } from '#/components/site-pages.tsx'
import { audienceSection, menu, questions } from '#/content/site.ts'

import type { Audience } from '#/content/site.ts'

/**
 * One desk's page: what changes for sales engineers, purchasing or the quoting
 * desk. The same order on all three: the hero, three scenes of RFQ 8841
 * playing as they come into view, each with a headline and one sentence, the
 * desk's questions and one invitation. The owner found lists of what Charlie
 * does and does not do dull (8 December 2026), so the page shows the work
 * instead of listing it.
 */
export function AudiencePage({ audience }: { audience: Audience }) {
  return (
    <PageFrame>
      <PageHero
        id="audience-title"
        eyebrow={audience.name}
        headline={audience.headline}
        lede={audience.lede}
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

      <section
        aria-label={`${audience.name}: three scenes`}
        className="sp-section sp-scenes"
      >
        <Container>
          <ol className="sp-scene-list">
            {audience.scenes.map((scene, index) => (
              <li key={scene.key} className="sp-scene" data-flip={index % 2 === 1}>
                <Reveal className="sp-scene-copy">
                  <span className="sp-scene-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="sp-scene-title">{scene.title}</h2>
                  <p className="sp-scene-body">{scene.body}</p>
                </Reveal>
                <div className="sp-scene-art">
                  <SceneStage name={scene.scene} />
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PageQuestions headline={questions.headline} items={audience.questions} />
      <PageClose />
    </PageFrame>
  )
}
