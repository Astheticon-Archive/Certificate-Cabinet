export default function Hero({ profile, resume }) {
  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-10 sm:pt-14 sm:pb-14">
      <div className="space-y-4">
        <h1
          id="hero-heading"
          className="font-display text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.01em] text-text-primary sm:text-[3.75rem]"
        >
          {profile.name}
        </h1>

        <p className="max-w-2xl font-sans text-[1.125rem] leading-relaxed font-normal text-text-secondary sm:text-[1.25rem]">
          {profile.tagline}
        </p>

        <p className="font-sans text-base font-normal text-text-secondary">
          <a
            href={profile.projectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm underline decoration-border-strong decoration-1 underline-offset-4 transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring motion-reduce:transition-none"
          >
            Looking for my projects? See them here →
          </a>
        </p>

        <div className="pt-3">
          <a
            href={resume.file}
            download
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-action-primary-border bg-action-primary-bg px-6 font-sans text-base font-semibold text-action-primary-text transition-colors hover:border-action-primary-border-hover hover:bg-action-primary-hover focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-focus-ring motion-reduce:transition-none"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
