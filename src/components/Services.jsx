import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { services } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-teal-bright/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionHeading
              id="services-title"
              dark
              eyebrow="04 — Services"
              title={
                <>
                  Four ways I can{' '}
                  <span className="italic text-teal-light">contribute.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-base leading-8 text-white/65 lg:pb-1 lg:text-[1.03rem]">
              From a full web application to a line-by-line transcript review,
              here is where I can help — with the same care for accuracy and
              clarity.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.id} delay={index * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-teal-light/35 hover:bg-white/[0.075] sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-teal-light/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/25 text-teal-light ring-1 ring-inset ring-teal-light/20 transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-[1.9rem] italic leading-none text-white/25"
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-[1.55rem] font-medium leading-[1.15] text-white sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.94rem] leading-7 text-white/65">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm font-semibold leading-6 text-white/80"
                      >
                        <CheckCircle2
                          size={16}
                          strokeWidth={2.1}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-teal-light"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] px-6 py-6 backdrop-blur-sm sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-display text-[1.55rem] font-medium leading-tight text-white sm:text-[1.7rem]">
                Not sure which service fits?
              </p>
              <p className="mt-1.5 text-sm leading-6 text-white/60">
                Send a short note and I&apos;ll point you in the right direction.
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-teal/25 transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light"
            >
              Start a conversation
              <ArrowUpRight
                size={16}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
