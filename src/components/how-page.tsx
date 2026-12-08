import { useRef } from 'react'

import { PageFrame } from '#/components/page-frame.tsx'
import { ButtonLink, Container } from '#/components/primitives.tsx'
import { SceneStage } from '#/components/product-scenes.tsx'
import { Reveal } from '#/components/reveal.tsx'
import { at } from '#/components/scene.tsx'
import { PageClose, PageHero, SectionTitle } from '#/components/site-pages.tsx'
import { glass, howPage } from '#/content/site.ts'
import { useScene } from '#/lib/motion.ts'

/**
 * /how-it-works — one request, from the inbox to a quotation.
 *
 * First the film's statements as a stepper: a rule drawn across nine stations,
 * each lighting in turn once as it comes into view (read from
 * `glass.reel.statements`, so the page and the film cannot part). Then the six
 * things Charlie does, each shown by a scene of RFQ 8841 playing as it comes
 * into view (`product-scenes.tsx`), with a title and one sentence. Then one
 * invitation.
 *
 * The four tabs that left the front page on 29 October 2026
 * (`how-it-works.tsx`) stood here at first; the owner asked on 8 December 2026
 * for every step to be shown rather than told, so the scenes replaced them and
 * the tabs are unplaced again.
 */
export function HowPage() {
  const { hero, steps, stages } = howPage
  return (
    <PageFrame>
      <PageHero
        id="how-page-title"
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        lede={hero.lede}
        actions={
          <>
            <ButtonLink href="/contact" arrow className="desk-cta">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href="/charlie" tone="secondary">
              {hero.secondary}
            </ButtonLink>
          </>
        }
      />

      <section aria-labelledby="how-steps-title" className="sp-section">
        <Container>
          <SectionTitle
            id="how-steps-title"
            headline={steps.headline}
            lede={steps.lede}
          />
          <Stepper />
        </Container>
      </section>

      <section aria-label={hero.eyebrow} className="sp-section sp-scenes">
        <Container>
          <ol className="sp-scene-list">
            {stages.map((stage, index) => (
              <li key={stage.key} className="sp-scene" data-flip={index % 2 === 1}>
                <Reveal className="sp-scene-copy">
                  <span className="sp-scene-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="sp-scene-title">{stage.title}</h2>
                  <p className="sp-scene-body">{stage.body}</p>
                </Reveal>
                <div className="sp-scene-art">
                  <SceneStage name={stage.scene} />
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PageClose />
    </PageFrame>
  )
}

/** The film's statements on one rule: each station lights in turn, once, as the rule draws across. */
function Stepper() {
  const ref = useRef<HTMLOListElement>(null)
  const scene = useScene(ref, 0.3)
  // The film's last statement is its sign-off, not a step.
  const statements = glass.reel.statements.slice(0, -1)
  return (
    <ol
      ref={ref}
      className="sp-stepper"
      data-scene={scene}
      style={{ ['--stations' as string]: statements.length }}
    >
      {statements.map((statement, index) => (
        <li key={statement} className="sp-station" data-step="" style={at(index * 220)}>
          <span
            className="sp-station-dot"
            data-pop=""
            style={at(index * 220)}
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span className="sp-station-text">{statement}</span>
        </li>
      ))}
    </ol>
  )
}
