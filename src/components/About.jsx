import { ArrowUpRight, Briefcase } from 'lucide-react'
import { aboutParagraphs, timeline } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-16 h-72 w-72 rounded-full bg-teal-soft opacity-80 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow="01 — About"
            title={
              <>
                Equal parts builder,{' '}
                <span className="italic text-teal">reviewer</span>, and
                problem-solver.
              </>
            }
            className="max-w-4xl"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Story */}
          <Reveal className="lg:col-span-6">
            <div className="space-y-5 text-base leading-[1.9] text-body sm:text-[1.03rem]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-navy/15 transition duration-200 hover:bg-navy-dark focus-visible:outline-teal-bright"
              >
                Let&apos;s work together
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#cv"
                className="rounded-md text-sm font-extrabold text-teal underline decoration-teal/30 decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-teal"
              >
                Or download a CV
              </a>
            </div>
          </Reveal>

          {/* Timeline */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-[1.85rem] border border-line bg-mist p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="bg-grid-light mask-fade pointer-events-none absolute inset-0 opacity-70"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-teal">
                      At a glance
                    </p>
                    <h3 className="mt-2 font-display text-[1.75rem] font-medium leading-tight text-navy-ink sm:text-[1.95rem]">
                      Experience &amp; education
                    </h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-teal shadow-sm ring-1 ring-line">
                    <Briefcase size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>

                <ol className="relative mt-7">
                  {timeline.map((entry, index) => (
                    <li
                      key={`${entry.period}-${entry.title}`}
                      className="relative grid grid-cols-[1.25rem_1fr] gap-3 pb-6 last:pb-0 sm:grid-cols-[1.5rem_1fr] sm:gap-4"
                    >
                      {index < timeline.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="absolute left-[0.34rem] top-3 h-[calc(100%-0.65rem)] w-px bg-[#c9d8e5]"
                        />
                      ) : null}

                      <span
                        aria-hidden="true"
                        className="relative z-10 mt-1.5 h-3 w-3 rounded-full border-2 border-teal bg-white shadow-[0_0_0_4px_rgba(31,122,140,0.09)]"
                      />

                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-teal sm:text-[11px]">
                          {entry.period}
                        </p>
                        <h4 className="mt-1.5 text-[0.95rem] font-extrabold leading-snug text-navy-ink sm:text-base">
                          {entry.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-body">
                          {entry.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
