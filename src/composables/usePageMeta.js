import { computed, toValue } from 'vue'
import { useHead } from '@unhead/vue'

export const SITE_URL = 'https://hadinata.me'
const DEFAULT_IMAGE = `${SITE_URL}/images/og-hadinata-jenta.jpg`

/**
 * The one place a view sets its SEO tags: title, description, Open Graph,
 * Twitter card, canonical and optional JSON-LD. Every argument may be a
 * plain value, a ref or a getter. Site-wide defaults live in index.html.
 *
 * @param {object} meta
 * @param {string|(() => string)} meta.title        full <title>, e.g. 'Projects — Hadinata Jenta'
 * @param {string|(() => string)} meta.description  150–160 characters
 * @param {string|(() => string)} meta.path         route path, e.g. '/projects'
 * @param {string} [meta.type]                       og:type, default 'website'
 * @param {boolean|(() => boolean)} [meta.noindex]   true for error pages: no canonical, robots noindex
 * @param {object|(() => object|null)} [meta.schema] JSON-LD object for this page
 */
export function usePageMeta({ title, description, path, type = 'website', noindex = false, schema = null }) {
  const pageTitle = computed(() => toValue(title))
  const pageUrl = computed(() => `${SITE_URL}${toValue(path)}`)
  const isNoindex = computed(() => Boolean(toValue(noindex)))

  useHead({
    title: pageTitle,
    meta: computed(() => {
      const t = pageTitle.value
      const d = toValue(description)
      return [
        { name: 'description', content: d },
        { property: 'og:type', content: type },
        { property: 'og:title', content: t },
        { property: 'og:description', content: d },
        { property: 'og:url', content: pageUrl.value },
        { property: 'og:image', content: DEFAULT_IMAGE },
        { name: 'twitter:title', content: t },
        { name: 'twitter:description', content: d },
        { name: 'twitter:image', content: DEFAULT_IMAGE },
        ...(isNoindex.value ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
      ]
    }),
    link: computed(() => (isNoindex.value ? [] : [{ rel: 'canonical', href: pageUrl.value }])),
    script: computed(() => {
      const ld = toValue(schema)
      return ld ? [{ key: 'page-schema', type: 'application/ld+json', innerHTML: JSON.stringify(ld) }] : []
    }),
  })
}
