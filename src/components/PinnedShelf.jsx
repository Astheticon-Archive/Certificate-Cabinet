import { formatMonthYear } from '../lib/format.js'
import { formatNoBreakHyphens } from '../lib/nobreak.jsx'

const SHEET_ROTATIONS = [
  { mobile: '-1deg', desktop: '-3deg' },
  { mobile: '0.75deg', desktop: '1.5deg' },
  { mobile: '-0.5deg', desktop: '-1deg' },
  { mobile: '1deg', desktop: '2deg' },
]

export default function PinnedShelf({ resume, pinnedDocs }) {
  const sheets = [
    {
      key: 'resume',
      title: resume.title,
      thumb: resume.thumb,
      file: resume.file,
      alt: `${resume.title} preview`,
      meta: null,
    },
    ...pinnedDocs.map((doc) => ({
      key: doc.id,
      title: doc.title,
      thumb: doc.thumb,
      file: doc.file,
      alt: `${doc.title} — ${doc.issuer}`,
      meta: `${doc.issuer} · ${formatMonthYear(doc.date)}`,
    })),
  ]

  return (
    <section aria-labelledby="pinned-shelf-heading" className="pb-16 sm:pb-20">
      <h2
        id="pinned-shelf-heading"
        className="mb-6 font-display text-[1.25rem] font-semibold italic text-text-secondary sm:mb-8"
      >
        Pinned, start here
      </h2>

      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:gap-x-6">
        {sheets.map((sheet, index) => {
          const rotation = SHEET_ROTATIONS[index] ?? {
            mobile: '0deg',
            desktop: '0deg',
          }

          return (
            <a
              key={sheet.key}
              href={sheet.file}
              target="_blank"
              rel="noopener noreferrer"
              className="sheet-link block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring"
            >
              <figure>
                <div
                  style={{
                    '--sheet-rotate-mobile': rotation.mobile,
                    '--sheet-rotate-desktop': rotation.desktop,
                  }}
                  className="sheet-paper rounded-[6px] border border-border-subtle bg-surface-elevated p-1.5 shadow-paper"
                >
                  <div className="overflow-hidden rounded-[3px]">
                    <img
                      src={sheet.thumb}
                      alt={sheet.alt}
                      width={1200}
                      height={850}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>

                <figcaption className="mt-3 px-1">
                  <p className="font-display text-[17px] leading-[1.25] font-semibold text-balance text-text-primary">
                    {formatNoBreakHyphens(sheet.title)}
                  </p>
                  {sheet.meta ? (
                    <p className="mt-1 font-sans text-xs text-text-secondary sm:text-sm">
                      {sheet.meta}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            </a>
          )
        })}
      </div>
    </section>
  )
}
