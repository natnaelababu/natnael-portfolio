import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { profile, projects } from '../data/portfolio.js'
import { GitHubIcon } from './icons/BrandIcons.jsx'
import ProjectVisual from './visuals/ProjectVisual.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const isRealUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url)

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-teal-soft opacity-80 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.62fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionHeading
              id="projects-title"
              eyebrow="03 — Projects"
              title={
                <>
                  Selected work and{' '}
                  <span className="italic text-teal">hands-on practice.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-base leading-8 text-body lg:pb-1 lg:text-[1.03rem]">
              A mix of full-stack builds and a practical IT home lab. Each card
              links to the code and, where available, a live demo.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-[1.85rem] border border-line bg-white p-2.5 shadow-[0_1px_2px_rgba(10,32,56,0.04)] transition duration-300 hover:-translate-y-1.5 hover:border-teal/30 hover:shadow-lift">
                <ProjectVisual variant={project.visual} />

                <div className="flex flex-1 flex-col px-4 pb-5 pt-6 sm:px-5 sm:pb-6 sm:pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-teal sm:text-[11px]">
                      Project {project.number}
                    </span>
                    <span className="rounded-full bg-mist px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-muted ring-1 ring-line">
                      {project.type}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[1.7rem] font-medium leading-[1.1] tracking-[-0.015em] text-navy-ink sm:text-[1.95rem]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[0.95rem] leading-7 text-body">
                    {project.description}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`Technologies used in ${project.title}`}
                  >
                    {project.tech.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-teal-soft px-3 py-1.5 text-[0.74rem] font-extrabold leading-[1.3] text-teal"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                      <a
                        href={project.github}
                        aria-label={`${project.title} — GitHub repository`}
                        data-placeholder={isRealUrl(project.github) ? undefined : 'true'}
                        {...(isRealUrl(project.github)
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="group/link inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[0.8rem] font-extrabold text-navy transition duration-200 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-teal-bright"
                      >
                        <GitHubIcon size={15} aria-hidden="true" />
                        GitHub
                        <ArrowUpRight
                          size={13}
                          strokeWidth={2.3}
                          aria-hidden="true"
                          className="opacity-60 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>

                      {project.demo ? (
                        <a
                          href={project.demo}
                          aria-label={`${project.title} — live demo`}
                          data-placeholder={isRealUrl(project.demo) ? undefined : 'true'}
                          {...(isRealUrl(project.demo)
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="group/link inline-flex items-center gap-2 rounded-full border border-transparent bg-teal px-4 py-2.5 text-[0.8rem] font-extrabold text-white shadow-lg shadow-teal/20 transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-bright"
                        >
                          <ExternalLink size={15} strokeWidth={2.1} aria-hidden="true" />
                          Live demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-3 text-sm font-extrabold text-navy transition duration-200 hover:border-teal/40 hover:bg-teal-soft hover:text-teal focus-visible:outline-teal-bright"
          >
            <GitHubIcon size={17} aria-hidden="true" />
            More code on GitHub
            <ArrowUpRight
              size={16}
              strokeWidth={2.3}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
