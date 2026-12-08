import { useRef, useState } from 'react'

import { CountUp } from '#/components/count-up.tsx'
import { FileIcon } from '#/components/file-icon.tsx'
import { SourceDocument } from '#/components/glass-documents.tsx'
import { Icon, showcaseIcons, sourceIcons } from '#/components/icons.tsx'
import { OrbitMark } from '#/components/orbit-mark.tsx'
import { at, Swap } from '#/components/scene.tsx'
import {
  ApprovalScene,
  FloorScene,
  PickupScene,
  SourcesScene,
} from '#/components/showcase.tsx'
import { evidence, glass, home, productScenes, showcase } from '#/content/site.ts'
import { useScene } from '#/lib/motion.ts'

import type { ProductSceneKey } from '#/content/site.ts'
import type { Scene } from '#/lib/motion.ts'
import type { ReactNode } from 'react'

/**
 * The product, shown working: every picture on the pages behind the menus.
 *
 * ── One request, again ─────────────────────────────────────────────────────
 *
 * Every scene is RFQ 8841. Four are the showcase's own (the pickup, a figure
 * back to its clause, the floor, the approval), exported rather than drawn
 * twice; the rest are built from the same documents, matrix and confirmation
 * (`glass.sources.documents`, `home.matrix`, `evidence`). No part number,
 * price, supplier or margin is written for these pages.
 *
 * ── How they move ──────────────────────────────────────────────────────────
 *
 * Like the showcase: each plays once as it comes into view (`useScene`), on
 * one clock of `--at` steps the stylesheet runs, and rests at its last frame,
 * which is also what the server, a page with no script and reduced motion
 * draw. Nothing loops (AGENTS.md §4). Once a scene has played, a small
 * *Play again* under it runs it again from its first frame, for the reader who
 * wants to watch it twice: the reader starts it, never the page.
 *
 * ── Ink and paper ──────────────────────────────────────────────────────────
 *
 * None of the signal's four places is on these pages, so a held line is a
 * filled ink chip beside a hand, as it is in the showcase. Depth is the
 * frame, the sunken stage, hairlines and layering; there is no shadow.
 */

const documents = glass.sources.documents
const { matrix } = home
const { visual } = evidence

/** A scene in its frame: a thin title bar naming what it shows, the stage, and the way to watch it again. */
export function SceneStage({ name, label }: { name: ProductSceneKey; label?: string }) {
  const ref = useRef<HTMLElement>(null)
  const first = useScene(ref)
  const [replays, setReplays] = useState(0)
  const scene: Scene = replays > 0 ? 'playing' : first
  const copy = productScenes[name]
  return (
    <figure ref={ref} className="sp-stage" data-stage={name}>
      <figcaption className="sp-frame-bar">
        <span className="sp-frame-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{label ?? copy.bar}</span>
      </figcaption>
      <div
        key={replays}
        className="sp-stage-art"
        data-scene={scene}
        role="img"
        aria-label={copy.alt}
      >
        <div aria-hidden="true">{draw(name, scene)}</div>
      </div>
      {first !== 'still' || replays > 0 ? (
        <button
          type="button"
          className="sp-replay"
          onClick={() => setReplays((count) => count + 1)}
        >
          <Icon icon={showcaseIcons.replay} />
          {productScenes.replay}
        </button>
      ) : null}
    </figure>
  )
}

function draw(name: ProductSceneKey, scene: Scene): ReactNode {
  switch (name) {
    case 'pickup':
      return <PickupScene />
    case 'sources':
      return <SourcesScene />
    case 'floor':
      return <FloorScene scene={scene} />
    case 'approval':
      return <ApprovalScene />
    case 'lines':
      return <LinesScene />
    case 'counts':
      return <CountsScene scene={scene} />
    case 'drawing':
      return <DrawingScene />
    case 'match':
      return <MatchScene />
    case 'spreadsheet':
      return <SpreadsheetScene />
    case 'charlie-sheet':
      return <CharlieSheetScene />
    case 'configure':
      return <ConfigureScene />
    case 'request':
      return <RequestScene />
  }
}

/** The request's lines filling in one by one, each with the page it came from; the two that need a person held. */
function LinesScene() {
  return (
    <div className="ps-card ps-lines">
      <p className="ps-card-head">
        <span className="ps-mark">
          <OrbitMark />
        </span>
        <strong>{matrix.title}</strong>
        <span className="ps-muted">{matrix.due}</span>
      </p>
      <ol className="ps-rows">
        {matrix.rows.map((row, index) => (
          <li key={row.line} data-step="" style={at(200 + index * 260)}>
            <span className="scene-line">{row.line}</span>
            <span className="ps-row-main">
              <span className="scene-item">{row.item}</span>
              <span className="ps-source" data-step="" style={at(420 + index * 260)}>
                <Icon icon={showcaseIcons.source} />
                {row.evidence}
              </span>
            </span>
            <Status status={row.status} start={380 + index * 260} />
          </li>
        ))}
      </ol>
      <p className="ps-more" data-step="" style={at(200 + matrix.rows.length * 260)}>
        {matrix.more.count} {matrix.more.text}
      </p>
    </div>
  )
}

function Status({
  status,
  start,
}: {
  status: (typeof matrix.rows)[number]['status']
  start: number
}) {
  const icon =
    status === 'held'
      ? showcaseIcons.held
      : status === 'changed'
        ? showcaseIcons.falling
        : showcaseIcons.check
  return (
    <span
      className="scene-chip"
      data-tone={status === 'held' ? 'held' : undefined}
      data-pop=""
      style={at(start)}
    >
      <Icon icon={icon} />
      {matrix.statusLabels[status]}
    </span>
  )
}

/** The request's three counts, counted up: read, priced, held. */
function CountsScene({ scene }: { scene: Scene }) {
  const { lines, summary } = matrix
  const figures = [
    { key: 'total', value: lines.total, label: productScenes.counts.read },
    { key: 'priced', value: lines.priced, label: summary.priced },
    { key: 'held', value: lines.held, label: summary.held },
  ]
  return (
    <div className="ps-card ps-counts">
      <p className="ps-card-head">
        <span className="ps-mark">
          <OrbitMark />
        </span>
        <strong>{matrix.title}</strong>
      </p>
      <dl className="ps-count-grid">
        {figures.map((figure, index) => (
          <div key={figure.key} data-step="" style={at(index * 220)}>
            <dt>{figure.label}</dt>
            <dd>
              <CountUp
                value={String(figure.value)}
                scene={scene}
                delay={300 + index * 220}
                duration={1100}
              />
            </dd>
          </div>
        ))}
      </dl>
      <div className="ps-bar" data-step="" style={at(900)}>
        <span
          className="ps-bar-fill"
          style={{ ['--share' as string]: lines.priced / lines.total }}
        />
      </div>
      <p className="ps-muted" data-step="" style={at(1300)}>
        {productScenes.counts.note}
      </p>
    </div>
  )
}

/** The drawing on the desk, read into a line; the revision cell is empty, so the line is held. */
function DrawingScene() {
  const { drawing } = documents
  const held = matrix.rows.find((row) => row.line === '11')
  return (
    <div className="ps-layers">
      <div className="ps-doc" data-step="" style={at(0)}>
        <SourceDocument source="drawing" floor="" />
      </div>
      <div className="ps-card ps-float" data-step="" style={at(700)}>
        <p className="ps-card-head">
          <span className="ps-mark">
            <OrbitMark />
          </span>
          <strong>
            {productScenes.drawing.line} {held?.line}
          </strong>
          <span className="ps-muted">{held?.item}</span>
        </p>
        <dl className="ps-fields">
          {[
            { term: productScenes.drawing.number, value: drawing.number, start: 1000 },
            {
              term: productScenes.drawing.material,
              value: drawing.material,
              start: 1250,
            },
            {
              term: productScenes.drawing.holes,
              value: `${drawing.dimensions.count} ${drawing.dimensions.hole}`,
              start: 1500,
            },
          ].map((field) => (
            <div key={field.term} data-step="" style={at(field.start)}>
              <dt>{field.term}</dt>
              <dd>
                <span className="ps-tick" data-pop="" style={at(field.start + 200)}>
                  <Icon icon={showcaseIcons.check} />
                </span>
                {field.value}
              </dd>
            </div>
          ))}
          <div data-step="" style={at(1850)}>
            <dt>{drawing.revision}</dt>
            <dd>
              <span className="scene-chip" data-tone="held" data-pop="" style={at(2200)}>
                <Icon icon={showcaseIcons.held} />
                {drawing.question}
              </span>
            </dd>
          </div>
        </dl>
        <p className="ps-note" data-step="" style={at(2500)}>
          {held?.evidence}
        </p>
      </div>
    </div>
  )
}

/** One part number, three catalogue entries a tolerance apart: nothing is chosen, the line waits. */
function MatchScene() {
  const { catalogue } = documents
  const held = matrix.rows.find((row) => row.line === '04')
  return (
    <div className="ps-layers">
      <div className="ps-doc" data-step="" style={at(0)}>
        <SourceDocument source="catalogue" floor="" />
      </div>
      <div className="ps-card ps-float" data-step="" style={at(600)}>
        <p className="ps-card-head">
          <span className="ps-mark">
            <OrbitMark />
          </span>
          <strong>
            {productScenes.drawing.line} {held?.line}
          </strong>
          <span className="ps-muted">{held?.item}</span>
        </p>
        <p className="ps-muted">
          {productScenes.match.candidates} {catalogue.title}, {catalogue.page}
        </p>
        <ul className="ps-candidates">
          {catalogue.entries.map((entry, index) => (
            <li key={entry.part} data-step="" style={at(900 + index * 300)}>
              <span className="ps-part">{entry.part}</span>
              <span>{entry.name}</span>
              <span className="ps-fit">{entry.fit}</span>
            </li>
          ))}
        </ul>
        <p className="ps-row-end" data-step="" style={at(2000)}>
          <span className="scene-chip" data-tone="held">
            <Icon icon={showcaseIcons.held} />
            {catalogue.question}
          </span>
        </p>
        <p className="ps-note" data-step="" style={at(2300)}>
          {held?.evidence}
        </p>
      </div>
    </div>
  )
}

/** The lines Charlie prices in the comparison, with the document each cost is read from. */
const pricesRow = (part: string) => documents.prices.rows.find((row) => row.part === part)
const rate = documents.agreement.clauses.find((clause) => 'rates' in clause)
const agreed = rate && 'rates' in rate ? rate.rates[0] : undefined
const sheet = [
  {
    line: '01',
    item: agreed?.item ?? '',
    old: agreed?.rate ?? '',
    now: agreed?.rate ?? '',
    source: `${documents.agreement.title}, ${rate?.number ?? ''}`,
    status: 'priced' as const,
  },
  {
    line: '02',
    item: pricesRow('CH-A380')?.description ?? '',
    old: pricesRow('CH-A380')?.cost ?? '',
    now: pricesRow('CH-A380')?.cost ?? '',
    source: matrix.rows.find((row) => row.line === '02')?.evidence ?? '',
    status: 'priced' as const,
  },
  {
    line: '06',
    item: pricesRow('CP-LC3')?.description ?? '',
    old: pricesRow('CP-LC3')?.cost ?? '',
    now: pricesRow('CP-LC3')?.cost ?? '',
    source: matrix.rows.find((row) => row.line === '06')?.evidence ?? '',
    status: 'priced' as const,
  },
  {
    line: '14',
    item: documents.supplier.item,
    old: visual.unitCostBefore.toFixed(2),
    now: visual.unitCostAfter.toFixed(2),
    source: documents.supplier.title,
    status: 'changed' as const,
  },
  {
    line: '04',
    item: matrix.rows.find((row) => row.line === '04')?.item ?? '',
    old: '',
    now: '',
    source: documents.catalogue.question,
    status: 'held' as const,
  },
]

/** The desk today: the request in a thread of replies, and a workbook carrying last month's cost. */
function SpreadsheetScene() {
  const { spreadsheet } = productScenes
  return (
    <div className="ps-split-side">
      <ul className="ps-thread">
        {spreadsheet.thread.map((subject, index) => (
          <li key={subject} data-step="" style={at(index * 260)}>
            <FileIcon kind="mail" className="ps-thread-icon" />
            <span>{subject}</span>
          </li>
        ))}
      </ul>
      <div className="ps-grid" data-step="" style={at(900)}>
        <p className="ps-grid-file">
          <FileIcon kind="sheet" className="ps-thread-icon" />
          {spreadsheet.file}
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">{spreadsheet.columns.line}</th>
              <th scope="col">{spreadsheet.columns.item}</th>
              <th scope="col">{spreadsheet.columns.cost}</th>
              <th scope="col">{spreadsheet.columns.source}</th>
            </tr>
          </thead>
          <tbody>
            {sheet.map((row, index) => (
              <tr key={row.line} data-step="" style={at(1100 + index * 200)}>
                <td>{row.line}</td>
                <td>{row.item}</td>
                <td>{row.old}</td>
                <td className="ps-empty" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** The same lines with Charlie: each cost read from its document, the moved one caught, the open one held. */
function CharlieSheetScene() {
  const { spreadsheet } = productScenes
  return (
    <div className="ps-split-side">
      <div className="ps-card">
        <p className="ps-card-head">
          <span className="ps-mark">
            <OrbitMark />
          </span>
          <strong>{matrix.title}</strong>
        </p>
        <ol className="ps-rows">
          {sheet.map((row, index) => (
            <li key={row.line} data-step="" style={at(300 + index * 380)}>
              <span className="scene-line">{row.line}</span>
              <span className="ps-row-main">
                <span className="scene-item">{row.item}</span>
                <span className="ps-source" data-step="" style={at(520 + index * 380)}>
                  <Icon icon={showcaseIcons.source} />
                  {row.source}
                </span>
              </span>
              <span className="ps-cost">
                {row.status === 'changed' ? (
                  <Swap start={1900} before={row.old} after={row.now} />
                ) : (
                  row.now
                )}
              </span>
              <Status status={row.status} start={600 + index * 380} />
            </li>
          ))}
        </ol>
        <p className="ps-more" data-step="" style={at(2400)}>
          <FileIcon kind="sheet" className="ps-thread-icon" />
          {spreadsheet.workbook}
        </p>
      </div>
    </div>
  )
}

/** Configure, price, quote: a product built from known options, step by step. No figure, because none is ours. */
function ConfigureScene() {
  const { configure } = productScenes
  return (
    <div className="ps-split-side">
      <div className="ps-card">
        <p className="ps-card-head">
          <strong>{configure.title}</strong>
        </p>
        <ol className="ps-config">
          {configure.steps.map((step, index) => (
            <li key={step.label} data-step="" style={at(200 + index * 380)}>
              <span className="ps-config-number">{index + 1}</span>
              <span className="ps-config-label">{step.label}</span>
              <span className="ps-options">
                {step.options.map((option, choice) => (
                  <span
                    key={option}
                    className="ps-option"
                    data-picked={choice === 0 ? '' : undefined}
                  >
                    {option}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ol>
        <p className="ps-row-end" data-step="" style={at(1900)}>
          <span className="scene-chip">
            <Icon icon={showcaseIcons.check} />
            {configure.done}
          </span>
        </p>
      </div>
    </div>
  )
}

/** The request as it arrives: a PDF and a drawing pack, read into lines Charlie can price. */
function RequestScene() {
  const { request } = documents
  return (
    <div className="ps-split-side">
      <div className="ps-card">
        <p className="ps-card-head">
          <FileIcon kind="mail" className="ps-thread-icon" />
          <strong>{request.subject}</strong>
        </p>
        <ul className="ps-attachments">
          {request.attachments.map((file, index) => (
            <li key={file.name} data-step="" style={at(200 + index * 200)}>
              <FileIcon kind={file.format === 'PDF' ? 'pdf' : 'archive'} />
              {file.name}
            </li>
          ))}
        </ul>
        <ol className="ps-rows">
          {matrix.rows.slice(0, 5).map((row, index) => (
            <li key={row.line} data-step="" style={at(800 + index * 260)}>
              <span className="scene-line">{row.line}</span>
              <span className="ps-row-main">
                <span className="scene-item">{row.item}</span>
              </span>
              <Status status={row.status} start={1000 + index * 260} />
            </li>
          ))}
        </ol>
        <p className="ps-more" data-step="" style={at(2200)}>
          <Icon icon={sourceIcons.drawing} />
          {showcase.pickup.title}
        </p>
      </div>
    </div>
  )
}
