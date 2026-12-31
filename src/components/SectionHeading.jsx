/**
 * Consistent editorial section header: numbered eyebrow, serif headline and
 * optional supporting copy.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  dark = false,
  className = '',
}) {
  return (
    <div className={className}>
      <p
        className={`flex items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.24em] ${
          dark ? 'text-teal-light' : 'text-teal'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-8 shrink-0 ${dark ? 'bg-teal-light/60' : 'bg-teal/50'}`}
        />
        {eyebrow}
      </p>

      <h2
        id={id}
        className={`mt-4 font-display text-[2.15rem] font-medium leading-[1.08] tracking-[-0.022em] sm:text-5xl lg:text-[3.35rem] ${
          dark ? 'text-white' : 'text-navy-ink'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-8 sm:text-[1.05rem] ${
            dark ? 'text-white/70' : 'text-body'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
