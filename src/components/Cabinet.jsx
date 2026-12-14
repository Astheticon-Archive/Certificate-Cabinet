import { useEffect, useState } from 'react'
import { getDocsByGroup, profile } from '../data/docs.js'
import Drawer from './Drawer.jsx'

function resolveInitialOpenSlug(groups) {
  const hashSlug =
    typeof window !== 'undefined' ? window.location.hash.slice(1) : ''
  if (hashSlug && groups.some((group) => group.slug === hashSlug)) {
    return hashSlug
  }
  return groups[0]?.slug ?? null
}

export default function Cabinet({ groups }) {
  const [openSlug, setOpenSlug] = useState(() => resolveInitialOpenSlug(groups))

  useEffect(() => {
    const handleHashChange = () => {
      const hashSlug = window.location.hash.slice(1)
      if (hashSlug && groups.some((group) => group.slug === hashSlug)) {
        setOpenSlug(hashSlug)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [groups])

  const handleToggle = (slug) => {
    const nextSlug = openSlug === slug ? null : slug
    setOpenSlug(nextSlug)

    const nextUrl = nextSlug
      ? `#${nextSlug}`
      : `${window.location.pathname}${window.location.search}`
    window.history.replaceState(null, '', nextUrl)
  }

  const groupDocs = groups.map((group) => ({
    group,
    docs: getDocsByGroup(group.slug),
  }))

  const maxDocs = Math.max(1, ...groupDocs.map((entry) => entry.docs.length))

  return (
    <section aria-labelledby="cabinet-heading" className="pb-16 sm:pb-24">
      <div className="mb-6 sm:mb-8">
        <h2
          id="cabinet-heading"
          className="font-display text-[1.25rem] font-semibold italic text-text-secondary"
        >
          From the cabinet
        </h2>
        <p className="mt-1 font-sans text-base font-normal text-text-secondary">
          {profile.cabinetHint}
        </p>
      </div>

      <div className="cabinet" style={{ '--max-n': maxDocs }}>
        {groupDocs.map(({ group, docs }) => (
          <Drawer
            key={group.slug}
            group={group}
            docs={docs}
            isOpen={openSlug === group.slug}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </section>
  )
}
