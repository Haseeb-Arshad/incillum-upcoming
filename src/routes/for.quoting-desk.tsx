import { createFileRoute } from '@tanstack/react-router'

import { AudiencePage } from '#/components/audience-page.tsx'
import { audiences } from '#/content/site.ts'
import { seoTags } from '#/lib/seo.ts'

const audience = audiences.find((entry) => entry.key === 'quoting-desk')!

/** /for/quoting-desk — what changes for this desk, in the shared audience template. */
export const Route = createFileRoute('/for/quoting-desk')({
  head: () => {
    const base = seoTags({
      path: audience.path,
      title: audience.title,
      description: audience.description,
    })
    return { meta: base.meta, links: base.links }
  },
  component: function QuotingDeskPage() {
    return <AudiencePage audience={audience} />
  },
})
