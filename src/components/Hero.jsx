import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { heroIntro, profile, roles, toolkit } from '../data/portfolio.js'
import HeroVisual from './visuals/HeroVisual.jsx'

const EASE = [0.22, 1, 0.36, 1]

/** Automatically cycles through the four roles without shifting the layout. */
function RotatingRole() {
  const [index, setIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const reduced = Boolean(prefersReducedMotion)

  useEffect(() => {
    if (reduced) return undefined

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length)
    }, 2900)

    return () => window.clearInterval(timer)
  }, [reduced])

  // The invisible longest role reserves the right amount of space at every
  // breakpoint, so the text below never jumps when the role changes.
  const longestRole = roles.reduce(
    (longest, role) => (role.length > longest.length ? role : longest),
    '',
  )
  const activeRole = roles[reduced ? 0 : index % roles.length]
  const typeClasses =
    'col-start-1 row-start-1 font-display text-[1.55rem] font-normal italic leading-[1.2] sm:text-[1.9rem] lg:text-[2.15rem]'

  return (
    <div className="grid" aria-hidden="true">
      <span className={`${typeClasses} invisible`}>{longestRole}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeRole}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: reduced ? 0 : 0.32, ease: EASE }}
          className={`${typeClasses} text-teal-light`}
        >
          {activeRole}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const reduced = Boolean(prefersReducedMotion)

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.08, delayChildren: 0.08 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.6, ease: EASE },
    },
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="hero-surface relative isolate overflow-hidden text-white"
    >
      {/* Background texture */}
      <div
        aria-hidden="true"
        className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-[26rem] w-[26rem] rounded-full border border-teal-light/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-72 w-72 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1240px] flex-col px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-12 lg:pt-32">
        <div className="grid flex-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          {/* Copy */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.p
              variants={item}
              className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/10 bg-white/[0.045] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-pale sm:text-[11px]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-light opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-light" />
              </span>
              Web Developer
              <span aria-hidden="true" className="text-white/30">
                /
              </span>
              AI Evaluator
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-[2.9rem] font-medium leading-[0.96] tracking-[-0.025em] text-white sm:text-6xl md:text-7xl lg:text-[4.35rem] xl:text-[5.3rem]"
            >
              Natnael Ababu
              <span className="block italic text-teal-pale">Chernet</span>
            </motion.h1>

            <motion.div variants={item} className="mt-6 flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-3.5 hidden h-px w-8 shrink-0 bg-teal-light/70 sm:block"
              />
              <div>
                <p className="sr-only">
                  Full Stack Web Developer, AI Trainer and Evaluator,
                  Amharic/English Transcription Contributor, and IT Support.
                </p>
                <RotatingRole />
              </div>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-5 max-w-[35rem] text-[0.98rem] leading-[1.85] text-white/70 sm:text-[1.05rem]"
            >
              {heroIntro}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-teal px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_20px_40px_-18px_rgba(31,122,140,0.9)] transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light sm:w-auto"
              >
                View Projects
                <ArrowDownRight
                  size={18}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="/cv/Full-Stack-Developer-CV.pdf"
                download="Full-Stack-Developer-CV.pdf"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.055] px-6 py-3.5 text-sm font-extrabold text-white transition duration-200 hover:border-white/35 hover:bg-white/10 focus-visible:outline-teal-light sm:w-auto"
              >
                <Download
                  size={17}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
                Download CV
              </a>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 flex items-center gap-2 text-sm font-semibold text-white/60"
            >
              <MapPin
                size={15}
                strokeWidth={2}
                aria-hidden="true"
                className="shrink-0 text-teal-light"
              />
              {profile.location}
            </motion.p>
          </motion.div>

          {/* CSS/SVG profile card */}
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.22, ease: EASE }}
            className="pb-4 lg:pb-0"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Toolkit strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.65 }}
          className="mt-16 border-t border-white/10 pt-6 lg:mt-12"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-teal-light">
              Toolkit
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {toolkit.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/55 sm:text-[11px]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-teal-light/60"
                  />
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
