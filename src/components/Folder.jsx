import { formatMonthYear } from '../lib/format.js'

export default function Folder({ doc, index }) {
  const formattedDate = formatMonthYear(doc.date)
  const vars = {
    '--i': index,
    '--slot3': index % 3,
    '--slot2': index % 2,
  }

  return (
    <>
      <a
        href={doc.file}
        target="_blank"
        rel="noopener noreferrer"
        style={vars}
        aria-label={`Open ${doc.title}, ${doc.issuer}, ${formattedDate} (opens in a new tab)`}
        className="folder-hit block rounded-t-[8px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring"
      />

      <div
        aria-hidden="true"
        style={{
          ...vars,
          '--folder-bg': `var(--folder-${(index % 4) + 1})`,
        }}
        className="folder"
      >
        <div className="folder-tab">
          <span className="block truncate font-display text-[13px] leading-none font-semibold text-folder-text">
            {doc.title}
          </span>
        </div>

        <div className="doc-pop" aria-hidden="true">
          <img
            src={doc.thumb}
            width={1200}
            height={850}
            alt=""
            decoding="async"
          />
        </div>
      </div>
    </>
  )
}
