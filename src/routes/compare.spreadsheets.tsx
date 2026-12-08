import { createFileRoute } from '@tanstack/react-router'

import { ComparePage } from '#/components/compare-page.tsx'
import { comparisons } from '#/content/site.ts'
import { seoTags } from '#/lib/seo.ts'

const comparison = comparisons.find((entry) => entry.key === 'spreadsheets')!

/** /compare/spreadsheets — Charlie beside a tool the desk already has, in the shared compare template. */
export const Route = createFileRoute('/compare/spreadsheets')({
  head: () => {
    const base = seoTags({
      path: comparison.path,
      title: comparison.title,
      description: comparison.description,
    })
    return { meta: base.meta, links: base.links }
  },
  component: function CompareSpreadsheetsPage() {
    return <ComparePage comparison={comparison} />
  },
})
