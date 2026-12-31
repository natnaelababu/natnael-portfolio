import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { contactMethods, profile } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-deep px-6 py-12 text-white shadow-soft sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            {/* Panel background */}
            <div
              aria-hidden="true"
              className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-teal/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-bright/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/[0.06]"
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-14">
              {/* Invitation */}
              <div>
                <p className="flex items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.24em] text-teal-light">
                  <span aria-hidden="true" className="h-px w-8 shrink-0 bg-teal-light/60" />
                  06 — Contact
                </p>

                <h2
                  id="contact-title"
                  className="mt-4 font-display text-[2.25rem] font-medium leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.75rem] lg:text-[3.1rem]"
                >
                  Have a role or project in mind?{' '}
                  <span className="block italic text-teal-light">
                    Let&apos;s talk.
                  </span>
                </h2>

                <p className="mt-5 max-w-md text-[0.98rem] leading-8 text-white/65">
                  Whether it&apos;s a web build, an AI evaluation task, a
                  transcription project, or IT support, I&apos;d be glad to
                  hear from you. You can reach me by email, phone, LinkedIn, or
                  GitHub.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-teal px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_20px_40px_-18px_rgba(31,122,140,0.95)] transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light sm:w-auto"
                  >
                    <Mail size={17} strokeWidth={2.1} aria-hidden="true" />
                    Send an email
                    <ArrowUpRight
                      size={16}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>

                  <a
                    href={profile.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.055] px-6 py-3.5 text-sm font-extrabold text-white transition duration-200 hover:border-white/35 hover:bg-white/10 focus-visible:outline-teal-light sm:w-auto"
                  >
                    <Phone size={16} strokeWidth={2.1} aria-hidden="true" />
                    Call {profile.phone}
                  </a>
                </div>

                <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-white/60">
                  <MapPin
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 text-teal-light"
                  />
                  {profile.location}
                </p>
              </div>

              {/* Direct links */}
              <div className="grid gap-3">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Reveal key={method.id} delay={0.08 + index * 0.06}>
                      <a
                        href={method.href}
                        {...(method.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-light/40 hover:bg-white/[0.095] focus-visible:outline-teal-light sm:gap-4 sm:p-5"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.08] text-teal-light transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                          <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/45">
                            {method.label}
                          </span>
                          <span className="mt-1 block break-words text-[0.92rem] font-bold leading-snug text-white sm:text-[0.98rem]">
                            {method.value}
                          </span>
                          {method.external ? (
                            <span className="sr-only"> (opens in a new tab)</span>
                          ) : null}
                        </span>

                        <ArrowUpRight
                          size={17}
                          strokeWidth={2.1}
                          aria-hidden="true"
                          className="shrink-0 text-white/30 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-light"
                        />
                      </a>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
