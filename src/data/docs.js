import data from './docs.json' with { type: 'json' }

export const profile = data.profile
export const resume = data.resume
export const groups = data.groups

export const docs = [...data.docs].sort((a, b) => b.date.localeCompare(a.date))

const docsById = new Map(docs.map((doc) => [doc.id, doc]))

export function getGroup(slug) {
  return groups.find((group) => group.slug === slug) ?? null
}

export function getDocsByGroup(slug) {
  return docs.filter((doc) => doc.group === slug)
}

export function getPinnedDocs() {
  return data.pinned.map((id) => docsById.get(id)).filter(Boolean)
}
