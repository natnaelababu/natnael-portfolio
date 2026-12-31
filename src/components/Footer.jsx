import { MapPin } from 'lucide-react'
import { contactMethods, navLinks, profile } from '../data/portfolio.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-[#071a2d] pb-8 pt-16 text-white sm:pt-20">
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-top pointer-events-none absolute inset-0 opacity-25"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={`${profile.name} — back to top`}
              className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-teal-light"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-[0.8rem] bg-teal text-sm font-extrabold text-white shadow-lg shadow-teal/25 ring-1 ring-inset ring-white/15 transition-colors duration-200 group-hover:bg-teal-bright"
              >
                N
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-extrabold tracking-[-0.015em] text-white">
                  {profile.name}
                </span>
                <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-teal-light/80">
                  Portfolio
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Full Stack Web Developer, AI Trainer &amp; Evaluator,
              Amharic/English Transcription Contributor, and IT Support.
            </p>

            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/50">
              <MapPin
                size={15}
                strokeWidth={2}
                aria-hidden="true"
                className="shrink-0 text-teal-light"
              />
              {profile.location}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-teal-light">
              Explore
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md text-sm font-semibold text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline-teal-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="md:col-span-4">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-teal-light">
              Connect
            </h2>
            <ul className="mt-5 space-y-3">
              {contactMethods.map((method) => {
                const Icon = method.icon
                return (
                  <li key={method.id}>
                    <a
                      href={method.href}
                      {...(method.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group inline-flex items-start gap-3 rounded-md text-sm font-semibold text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline-teal-light"
                    >
                      <Icon
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-light"
                      />
                      <span className="break-words">
                        <span className="sr-only">{method.label}: </span>
                        {method.value}
                        {method.external ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pr-14 pt-6 text-xs leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between sm:pr-16">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, Vite, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
