import { localDb } from '@/data/localDb'

const isPlaceholder = (item) => /placeholder|replace with/i.test(item?.description ?? '')

function linkLabel(url) {
  return /github\.com/i.test(url) ? 'Source code' : 'Live site'
}

/** Every public URL for a project, primary link first, without duplicates. */
function collectLinks(project, artifacts) {
  const seen = new Set()
  const links = []
  const add = (href, label) => {
    if (!href || seen.has(href)) return
    seen.add(href)
    links.push({ href, label })
  }
  add(project.link, linkLabel(project.link ?? ''))
  for (const repo of artifacts.code ?? []) add(repo.repoUrl, 'Source code')
  for (const doc of artifacts.docs ?? []) add(doc.url, doc.title)
  for (const design of artifacts.design ?? []) add(design.figmaUrl, design.title)
  return links
}

function toProject(raw) {
  const artifacts = raw.artifacts ?? {}
  const real = (list) => (Array.isArray(list) ? list.filter((item) => !isPlaceholder(item)) : [])

  return {
    id: raw.id,
    title: raw.title,
    summary: raw.shortDescription,
    description: raw.description,
    year: raw.year,
    type: raw.type,
    domain: raw.domain ?? null,
    status: raw.status,
    isPrivate: Boolean(raw.isPrivate),
    featured: Boolean(raw.featured),
    stack: Array.isArray(raw.stack) ? raw.stack : [],
    role: raw.myRole ?? '',
    whyItMatters: raw.whyItMatters ?? '',
    impact: Array.isArray(raw.impact) ? raw.impact.filter((m) => m && m.result) : [],
    architecture: raw.architecture ?? null,
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    diagrams: real(artifacts.diagrams)
      .filter((d) => d.imageUrl)
      .map((d) => ({
        src: d.imageUrl,
        title: d.title,
        caption: d.description ?? '',
        width: d.width ?? null,
        height: d.height ?? null,
      })),
    links: collectLinks(raw, {
      code: real(artifacts.code),
      docs: real(artifacts.docs),
      design: real(artifacts.design),
    }),
  }
}

// Newest first; the order in db.json breaks ties.
const projects = (Array.isArray(localDb?.projects) ? localDb.projects : [])
  .map((raw, index) => ({ project: toProject(raw), index }))
  .sort((a, b) => b.project.year - a.project.year || a.index - b.index)
  .map(({ project }) => project)

const featuredProjects = projects.filter((project) => project.featured)

/** Projects from db.json, shaped for the list rows and the detail page. Static, so no loading state. */
export function useProjectsData() {
  const getProjectById = (id) => projects.find((project) => project.id === Number(id)) ?? null

  const getNextProject = (id) => {
    const index = projects.findIndex((project) => project.id === Number(id))
    if (index === -1 || projects.length < 2) return null
    return projects[(index + 1) % projects.length]
  }

  return { projects, featuredProjects, getProjectById, getNextProject }
}
