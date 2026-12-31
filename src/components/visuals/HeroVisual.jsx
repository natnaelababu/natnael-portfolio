import {
  BadgeCheck,
  Code2,
  GraduationCap,
  Languages,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { profile } from '../../data/portfolio.js'

/**
 * Hero "profile card" illustration built from real facts, with Natnael's
 * optimized photo in the avatar slot. Decorative for screen readers because
 * every fact shown here is also available in the surrounding page content.
 */
export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[500px] select-none px-2 sm:px-0"
    >
      {/* Soft halo and orbit lines */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(43,147,166,0.26)_0%,rgba(43,147,166,0.08)_38%,transparent_68%)]" />
      <div className="pointer-events-none absolute -inset-4 rounded-[2.9rem] border border-white/[0.07] sm:-inset-6" />
      <div className="pointer-events-none absolute -right-10 top-10 h-28 w-28 rounded-full border border-teal-light/15" />

      <div className="relative">
        {/* Main card */}
        <div className="relative overflow-hidden rounded-[1.9rem] border border-white/[0.12] bg-white/[0.065] p-2 shadow-[0_40px_90px_-34px_rgba(0,0,0,0.7)] backdrop-blur-md">
          <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#081a2e]/85">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffd166]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#58d68d]/80" />
              </div>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                profile.card
              </span>
              <span className="h-2 w-2 rounded-full bg-teal-light shadow-[0_0_0_4px_rgba(124,197,207,0.12)]" />
            </div>

            <div className="p-4 sm:p-6">
              {/* Identity */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative shrink-0">
                  <div className="h-14 w-14 overflow-hidden rounded-full bg-white shadow-lg shadow-teal/30 ring-2 ring-teal-light/70 ring-offset-2 ring-offset-[#081a2e] min-[370px]:h-16 min-[370px]:w-16 sm:h-[4.5rem] sm:w-[4.5rem]">
                    <picture>
                      <source
                        type="image/webp"
                        srcSet="/images/natnael-avatar-128.webp 128w, /images/natnael-avatar-256.webp 256w"
                        sizes="(min-width: 640px) 72px, (min-width: 370px) 64px, 56px"
                      />
                      <img
                        src="/images/natnael-avatar-256.jpg"
                        srcSet="/images/natnael-avatar-128.jpg 128w, /images/natnael-avatar-256.jpg 256w"
                        sizes="(min-width: 640px) 72px, (min-width: 370px) 64px, 56px"
                        width="256"
                        height="256"
                        alt=""
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </picture>
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-[#081a2e] bg-teal-light text-navy-deep">
                    <ShieldCheck size={12} strokeWidth={2.4} />
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="font-display text-[1.25rem] font-medium leading-[1.08] text-white min-[370px]:text-[1.45rem] sm:text-[1.7rem]">
                    {profile.name}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[0.76rem] font-semibold text-white/55 sm:text-[0.8rem]">
                    <MapPin
                      size={13}
                      strokeWidth={2}
                      className="shrink-0 text-teal-light"
                    />
                    {profile.location}
                  </p>
                </div>
              </div>

              {/* Quick facts */}
              <div className="mt-5 grid gap-2.5">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.045] px-3.5 py-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.08] text-teal-light">
                    <GraduationCap size={16} strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                      Education
                    </p>
                    <p className="mt-0.5 text-[0.8rem] font-bold leading-snug text-white/90">
                      BSc Computer{' '}
                      <span className="whitespace-nowrap">Science · 2022</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.045] px-3.5 py-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.08] text-teal-light">
                    <BadgeCheck size={16} strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                      Training
                    </p>
                    <p className="mt-0.5 text-[0.8rem] font-bold leading-snug text-white/90">
                      Evangadi Full Stack{' '}
                      <span className="whitespace-nowrap">(MERN) · 2023</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Stack snippet */}
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#061523]/90">
                <div className="flex items-center gap-2 border-b border-white/[0.08] px-3.5 py-2 font-mono text-[10px] text-white/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-light" />
                  stack.js
                </div>
                <pre className="overflow-hidden px-4 py-3.5 font-mono text-[10px] leading-[1.8] text-white/70 sm:text-[11.5px]">
                  <code>
                    <span className="text-teal-light">const</span> stack = {'{'}
                    {'\n'} frontend: [<span className="text-teal-pale">'React'</span>,{' '}
                    <span className="text-teal-pale">'Next.js'</span>],
                    {'\n'} backend:{'  '}[<span className="text-teal-pale">'Node.js'</span>,{' '}
                    <span className="text-teal-pale">'Express'</span>],
                    {'\n'} data:{'     '}[<span className="text-teal-pale">'MySQL'</span>,{' '}
                    <span className="text-teal-pale">'REST APIs'</span>],
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Floating fact chips */}
        <div className="animate-float absolute -top-4 right-2 flex items-center gap-2 rounded-2xl border border-white/40 bg-white/95 px-3 py-2 text-navy shadow-xl shadow-black/25 sm:-right-5 sm:gap-2.5 sm:px-3.5 sm:py-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-teal-soft text-teal">
            <Code2 size={15} strokeWidth={2} />
          </span>
          <span className="text-[11px] font-extrabold leading-none">
            React · Node · MySQL
          </span>
        </div>

        <div className="animate-float-delayed absolute -bottom-5 left-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-navy-dark/95 px-3 py-2 text-white shadow-xl shadow-black/30 backdrop-blur sm:-left-6 sm:gap-2.5 sm:px-3.5 sm:py-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-teal/25 text-teal-light">
            <Languages size={15} strokeWidth={2} />
          </span>
          <span className="whitespace-nowrap text-[11px] font-bold leading-none">
            Amharic + English
          </span>
        </div>
      </div>
    </div>
  )
}
