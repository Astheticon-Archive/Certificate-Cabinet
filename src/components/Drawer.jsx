import Folder from './Folder.jsx'

export default function Drawer({ group, docs, isOpen, onToggle }) {
  const plateId = `${group.slug}-plate`
  const bodyId = `${group.slug}-body`
  const countLabel = `${docs.length} ${docs.length === 1 ? 'document' : 'documents'}`

  return (
    <div
      id={group.slug}
      className="drawer"
      data-open={isOpen}
      style={{ '--n': docs.length }}
    >
      <div className="drawer-stage">
        <button
          type="button"
          onClick={() => onToggle(group.slug)}
          aria-expanded={isOpen}
          aria-controls={bodyId}
          className="drawer-front focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring"
        >
          <span
            id={plateId}
            className="drawer-plate rounded-[3px] border border-plate-border bg-plate-bg px-4 py-2 font-display text-[15px] font-semibold text-plate-text shadow-plate"
          >
            {group.plate}
          </span>

          <span className="hidden justify-self-start font-sans text-[14px] text-drawer-text sm:inline">
            {countLabel}
          </span>

          <span className="drawer-pull">
            <span>{isOpen ? 'Close' : 'Open'}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d={isOpen ? 'M3 9l4-4 4 4' : 'M3 5l4 4 4-4'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <div className="face face-floor" aria-hidden="true" />
        <div className="face face-back" aria-hidden="true" />
        <div className="face face-left" aria-hidden="true" />
        <div className="rim rim-left" aria-hidden="true" />

        <div
          id={bodyId}
          role="region"
          aria-labelledby={plateId}
          inert={!isOpen}
          className="folders-layer"
        >
          {docs.map((doc, index) => (
            <Folder key={doc.id} doc={doc} index={index} />
          ))}
        </div>

        <div className="shade" aria-hidden="true" />
        <div className="face face-right" aria-hidden="true" />
        <div className="rim rim-right" aria-hidden="true" />
        <div className="lip" aria-hidden="true" />
      </div>
    </div>
  )
}
