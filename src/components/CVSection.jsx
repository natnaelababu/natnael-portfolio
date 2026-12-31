import { Download, FileText, Mail } from 'lucide-react'
import { cvs, profile } from '../data/portfolio.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function CVSection() {
  return (
    <section
      id="cv"
      aria-labelledby="cv-title"
      className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="bg-grid-light mask-fade-top pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-teal-soft opacity-90 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Intro */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="cv-title"
              eyebrow="05 — CV"
              title={
                <>
                  One profile,{' '}
                  <span className="italic text-teal">five perspectives.</span>
                </>
              }
              description="Choose the version that fits the role you have in mind. Every file is a PDF and downloads straight to your device."
            />

            <div className="mt-8 rounded-[1.5rem] border border-line bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
                  <FileText size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.35rem] font-medium leading-tight text-navy-ink">
                    PDF downloads
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-body">
                    All five CVs are one-page PDFs. Need a different focus or
                    format? Email me and I&apos;ll send one over.
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${profile.email}?subject=CV%20request`}
                className="mt-5 inline-flex max-w-full items-start gap-2 rounded-md text-sm font-extrabold text-teal underline decoration-teal/30 decoration-2 underline-offset-4 transition-colors hover:decoration-teal"
              >
                <Mail
                  size={15}
                  strokeWidth={2.1}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                />
                <span className="break-all">{profile.email}</span>
              </a>
            </div>
          </Reveal>

          {/* Download list */}
          <div>
            <ul className="space-y-3.5">
              {cvs.map((cv, index) => {
                const Icon = cv.icon
                return (
                  <Reveal as="li" key={cv.id} delay={index * 0.06}>
                    <a
                      href={`/cv/${cv.file}`}
                      download={cv.file}
                      aria-label={`Download ${cv.title} as PDF`}
                      className="group flex items-center gap-4 rounded-[1.4rem] border border-line bg-white p-4 shadow-[0_1px_2px_rgba(10,32,56,0.04)] transition duration-300 hover:-translate-y-1 hover:border-teal/35 hover:shadow-card sm:gap-5 sm:p-5 sm:pr-6"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white sm:h-14 sm:w-14">
                        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[1.25rem] font-medium leading-tight text-navy-ink sm:text-[1.45rem]">
                          {cv.title}
                        </span>
                        <span className="mt-1.5 block text-sm leading-6 text-body">
                          {cv.blurb}
                        </span>
                        <span className="mt-1 block break-all font-mono text-[10px] font-medium tracking-[0.02em] text-muted sm:text-[11px]">
                          {cv.file}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-teal/20 bg-teal-soft text-teal transition duration-300 group-hover:bg-teal group-hover:text-white"
                      >
                        <Download size={18} strokeWidth={2.2} />
                      </span>
                    </a>
                  </Reveal>
                )
              })}
            </ul>

            <p className="mt-5 px-1 text-sm leading-6 text-muted">
              All files are PDF. If a download does not start, right-click the
              button and choose &ldquo;Save link as&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
