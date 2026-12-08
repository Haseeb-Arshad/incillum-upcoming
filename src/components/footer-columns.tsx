import { menu } from '#/content/site.ts'

/**
 * The footer's map of the site: one column per menu in the masthead, and the
 * company's own links last. Read from `menu`, so the footer and the masthead
 * cannot list different pages. Plain links in the grotesk at the small size,
 * ink on the footer's paper; nothing here is a heading in the serif.
 */
export function FooterColumns() {
  const columns = [
    ...menu.groups.map((group) => ({
      key: group.key,
      label: group.label,
      items: group.items.map((item) => ({ href: item.href, title: item.title })),
    })),
    { key: 'company', label: menu.company, items: menu.links },
  ]
  return (
    <nav aria-label={menu.footer} className="footer-columns">
      {columns.map((column) => (
        <div key={column.key} className="footer-column">
          <p className="footer-column-label">{column.label}</p>
          <ul>
            {column.items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
