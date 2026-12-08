import { createFileRoute } from '@tanstack/react-router'

import { HowPage } from '#/components/how-page.tsx'
import { howPage } from '#/content/site.ts'
import { seoTags } from '#/lib/seo.ts'

/** /how-it-works — one request, from the inbox to a quotation, and where it stops. */
export const Route = createFileRoute('/how-it-works')({
  head: () => {
    const base = seoTags({
      path: howPage.path,
      title: howPage.title,
      description: howPage.description,
    })
    return { meta: base.meta, links: base.links }
  },
  component: HowPage,
})
