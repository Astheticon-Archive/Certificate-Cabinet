import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const docsJsonPath = path.join(rootDir, 'src', 'data', 'docs.json')
const publicDir = path.join(rootDir, 'public')

const DATE_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/
const KEBAB_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MIN_DOCS_PER_GROUP = 2 // Raise to 3 when real documents are added.

function checkPublicAsset(assetPath, label, errors) {
  if (typeof assetPath !== 'string' || !assetPath.startsWith('/docs/')) {
    errors.push(`${label} must start with "/docs/" (got ${JSON.stringify(assetPath)})`)
    return
  }
  const relative = assetPath.slice(1)
  const resolved = path.resolve(publicDir, relative)
  if (!resolved.startsWith(publicDir + path.sep)) {
    errors.push(`${label} resolves outside public/: ${assetPath}`)
    return
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    errors.push(`${label} file does not exist on disk: public/${relative}`)
  }
}

let data
try {
  data = JSON.parse(fs.readFileSync(docsJsonPath, 'utf8'))
} catch (err) {
  console.error(`Data check failed: unable to parse src/data/docs.json (${err.message})`)
  process.exit(1)
}

const errors = []

const groups = Array.isArray(data.groups) ? data.groups : []
if (!Array.isArray(data.groups)) {
  errors.push('Manifest "groups" must be an array')
}

const groupSlugs = new Set()
const groupDocCounts = new Map()
for (const group of groups) {
  if (!group || typeof group.slug !== 'string' || !group.slug) {
    errors.push(`Group is missing a valid "slug": ${JSON.stringify(group)}`)
    continue
  }
  if (groupSlugs.has(group.slug)) {
    errors.push(`Duplicate group slug: "${group.slug}"`)
  }
  groupSlugs.add(group.slug)
  groupDocCounts.set(group.slug, 0)
}

if (!data.profile || typeof data.profile !== 'object') {
  errors.push('Manifest "profile" object is missing')
} else {
  if (
    typeof data.profile.projectsUrl !== 'string' ||
    !data.profile.projectsUrl.startsWith('https://')
  ) {
    errors.push(
      `profile.projectsUrl must be a string starting with "https://" (got ${JSON.stringify(data.profile.projectsUrl)})`,
    )
  }
  if (
    typeof data.profile.cabinetHint !== 'string' ||
    data.profile.cabinetHint.trim().length === 0
  ) {
    errors.push(
      `profile.cabinetHint must be a non-empty string (got ${JSON.stringify(data.profile.cabinetHint)})`,
    )
  }
}

if (data.resume && typeof data.resume === 'object') {
  checkPublicAsset(data.resume.thumb, 'resume.thumb', errors)
  checkPublicAsset(data.resume.file, 'resume.file', errors)
} else {
  errors.push('Manifest "resume" object is missing')
}

const docs = Array.isArray(data.docs) ? data.docs : []
if (!Array.isArray(data.docs)) {
  errors.push('Manifest "docs" must be an array')
}

const docIds = new Set()
docs.forEach((doc, index) => {
  const prefix = `docs[${index}]`
  if (!doc || typeof doc !== 'object') {
    errors.push(`${prefix} must be an object`)
    return
  }

  if (typeof doc.id !== 'string' || !KEBAB_PATTERN.test(doc.id)) {
    errors.push(`${prefix}.id must be a non-empty kebab-case string (got ${JSON.stringify(doc.id)})`)
  } else if (docIds.has(doc.id)) {
    errors.push(`Duplicate doc id: "${doc.id}"`)
  } else {
    docIds.add(doc.id)
  }

  const idLabel = typeof doc.id === 'string' && doc.id ? `"${doc.id}"` : prefix

  if (typeof doc.group !== 'string' || !groupSlugs.has(doc.group)) {
    errors.push(`Doc ${idLabel} has unknown group slug: ${JSON.stringify(doc.group)}`)
  } else {
    groupDocCounts.set(doc.group, (groupDocCounts.get(doc.group) ?? 0) + 1)
  }

  if (typeof doc.date !== 'string' || !DATE_PATTERN.test(doc.date)) {
    errors.push(`Doc ${idLabel} has invalid date (expected YYYY-MM, got ${JSON.stringify(doc.date)})`)
  }

  checkPublicAsset(doc.thumb, `Doc ${idLabel} thumb`, errors)
  checkPublicAsset(doc.file, `Doc ${idLabel} file`, errors)
})

for (const slug of groupSlugs) {
  const count = groupDocCounts.get(slug) ?? 0
  if (count < MIN_DOCS_PER_GROUP) {
    errors.push(`Group "${slug}" has ${count} doc(s); at least ${MIN_DOCS_PER_GROUP} required`)
  }
}

const pinned = Array.isArray(data.pinned) ? data.pinned : null
if (!pinned) {
  errors.push('Manifest "pinned" must be an array')
} else {
  if (pinned.length < 2 || pinned.length > 4) {
    errors.push(`"pinned" must contain between 2 and 4 ids (got ${pinned.length})`)
  }
  const seenPinned = new Set()
  for (const pinnedId of pinned) {
    if (typeof pinnedId !== 'string' || !docIds.has(pinnedId)) {
      errors.push(`Pinned id does not match any doc: ${JSON.stringify(pinnedId)}`)
    } else if (seenPinned.has(pinnedId)) {
      errors.push(`Duplicate pinned id: "${pinnedId}"`)
    } else {
      seenPinned.add(pinnedId)
    }
  }
}

if (errors.length > 0) {
  console.error(`Data check failed with ${errors.length} problem(s):`)
  for (const error of errors) {
    console.error(`- ${error}`)
  }
  process.exit(1)
}

console.log(
  `Data check passed: ${groups.length} groups, ${docs.length} docs, ${pinned.length} pinned, all assets verified.`,
)
