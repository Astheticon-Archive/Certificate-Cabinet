import ThemeToggle from './ThemeToggle.jsx'

export default function Header({ profile, groups }) {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border-subtle bg-surface-page">
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-[1100px] items-center justify-between gap-4 px-5 sm:px-8"
      >
        <div className="flex items-center gap-8">
          <a
            href="#top"
            className="shrink-0 rounded-sm font-display text-[20px] font-semibold text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring"
          >
            {profile.name}
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {groups.map((group) => (
              <li key={group.slug}>
                <a
                  href={`#${group.slug}`}
                  className="rounded-sm font-sans text-[15px] font-medium text-text-secondary transition-colors hover:text-text-primary hover:underline hover:decoration-accent-highlight hover:decoration-2 hover:underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring motion-reduce:transition-none"
                >
                  {group.plate}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <a
            href={profile.projectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Projects (opens in a new tab)"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm font-sans text-[15px] font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring motion-reduce:transition-none"
          >
            <span>Projects</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M4 10L10 4M10 4H5.5M10 4V8.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
