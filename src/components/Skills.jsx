import { skillGroups } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="bg-grid-light mask-fade-top pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionHeading
              id="skills-title"
              eyebrow="02 — Skills"
              title={
                <>
                  A practical toolkit,{' '}
                  <span className="italic text-teal">grounded in real work.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-base leading-8 text-body lg:pb-1 lg:text-[1.03rem]">
              Four areas I work across every day: building interfaces and APIs,
              running Windows systems in a home lab, and reviewing AI and
              language data for accuracy.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <Reveal key={group.id} delay={index * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_1px_2px_rgba(10,32,56,0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-teal/30 hover:shadow-lift sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal to-teal-light transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-soft text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-bold tracking-[0.18em] text-muted/75"
                    >
                      {group.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.7rem] font-medium leading-tight tracking-[-0.01em] text-navy-ink sm:text-[1.85rem]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-body">
                    {group.summary}
                  </p>

                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    aria-label={`${group.title} skills`}
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-line bg-mist/70 px-3 py-1.5 text-[0.78rem] font-bold leading-[1.35] text-navy-dark transition-colors duration-200 group-hover:border-teal/20 group-hover:bg-teal-soft/60"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
