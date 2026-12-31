import {
  CircleCheck,
  CreditCard,
  Film,
  LockKeyhole,
  MessagesSquare,
  Network,
  Play,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  Users,
  Wifi,
} from 'lucide-react'

const SURFACES = {
  forum: 'from-[#0a2038] via-[#102c4b] to-[#1a4a63]',
  ecommerce: 'from-[#0a2038] via-[#12304f] to-[#1f5064]',
  movie: 'from-[#081a2e] via-[#0f2a47] to-[#1c425f]',
  homelab: 'from-[#071a2d] via-[#0b223b] to-[#123a52]',
}

/** Q&A platform: two overlapping chat cards, one light and one dark. */
function ForumVisual() {
  return (
    <div className="relative h-full">
      {/* Question card */}
      <div className="absolute left-[7%] top-[14%] z-10 w-[58%] max-w-[272px] -rotate-[3deg] rounded-2xl bg-white p-3.5 shadow-2xl shadow-black/30 sm:p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-teal-soft text-[11px] font-extrabold text-teal">
            Q
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="block h-1.5 w-3/4 rounded-full bg-navy/25" />
            <span className="block h-1.5 w-1/2 rounded-full bg-navy/10" />
          </div>
          <MessagesSquare
            size={14}
            strokeWidth={2}
            className="shrink-0 text-teal"
          />
        </div>
        <div className="mt-3.5 space-y-2">
          <span className="block h-2 w-full rounded-full bg-navy/10" />
          <span className="block h-2 w-11/12 rounded-full bg-navy/10" />
          <span className="block h-2 w-2/3 rounded-full bg-navy/10" />
        </div>
      </div>

      {/* Answer card */}
      <div className="absolute bottom-[12%] right-[6%] z-20 w-[55%] max-w-[256px] rotate-[2.5deg] rounded-2xl border border-white/15 bg-navy-deep/95 p-3.5 shadow-2xl shadow-black/40 backdrop-blur sm:p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-teal text-[11px] font-extrabold text-white">
            A
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="block h-1.5 w-2/3 rounded-full bg-white/45" />
            <span className="block h-1.5 w-1/3 rounded-full bg-white/15" />
          </div>
          <ShieldCheck
            size={15}
            strokeWidth={2}
            className="shrink-0 text-teal-light"
          />
        </div>
        <div className="mt-3.5 space-y-2">
          <span className="block h-2 w-full rounded-full bg-white/15" />
          <span className="block h-2 w-4/5 rounded-full bg-white/15" />
        </div>
        <p className="mt-3.5 flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-[10px] font-bold text-teal-light">
          <LockKeyhole size={12} strokeWidth={2.2} aria-hidden="true" />
          Role-based login
        </p>
      </div>
    </div>
  )
}

/** E-commerce: a compact order card paired with a floating payment card. */
function EcommerceVisual() {
  return (
    <div className="relative h-full">
      {/* Order summary */}
      <div className="absolute left-[7%] top-[10%] w-[58%] max-w-[270px] -rotate-[2.5deg] rounded-2xl bg-white p-3.5 shadow-2xl shadow-black/30 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-teal-soft text-teal">
              <ShoppingBag size={14} strokeWidth={2.1} />
            </span>
            <span className="text-[11px] font-extrabold text-navy-ink">
              Order summary
            </span>
          </div>
          <LockKeyhole size={13} strokeWidth={2.1} className="text-teal" />
        </div>

        <div className="mt-3 space-y-2">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-2">
              <span className="h-5 w-5 shrink-0 rounded-md bg-mist ring-1 ring-line" />
              <span className="flex-1 space-y-1">
                <span className="block h-1.5 w-2/3 rounded-full bg-navy/20" />
                <span className="block h-1.5 w-1/3 rounded-full bg-navy/10" />
              </span>
              <span className="h-1.5 w-6 rounded-full bg-navy/25" />
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
          <span className="h-1.5 w-9 rounded-full bg-navy/15" />
          <span className="h-2 w-12 rounded-full bg-navy/50" />
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-teal py-1.5 text-[10px] font-extrabold text-white">
          <CreditCard size={12} strokeWidth={2.2} aria-hidden="true" />
          Pay now
        </div>
      </div>

      {/* Payment card */}
      <div className="absolute right-[6%] top-[16%] z-10 w-[37%] max-w-[164px] rotate-[4deg] rounded-2xl border border-white/15 bg-navy-deep/90 p-2.5 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="rounded-xl bg-gradient-to-br from-teal-bright to-teal p-3 text-white shadow-lg shadow-teal/20">
          <div className="flex items-center justify-between">
            <CreditCard size={16} strokeWidth={2} aria-hidden="true" />
            <Wifi
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="rotate-90 opacity-80"
            />
          </div>
          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className="h-1.5 w-1.5 rounded-full bg-white/70" />
            ))}
          </div>
          <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/80">
            Payments
          </p>
        </div>
      </div>

      {/* Confirmation chip */}
      <div className="absolute bottom-[9%] right-[7%] z-20 flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-[10px] font-extrabold text-navy shadow-xl shadow-black/25">
        <CircleCheck size={13} strokeWidth={2.3} className="text-teal" />
        Auth + Payments
      </div>
    </div>
  )
}

/** Movie discovery: a search field above three abstract poster tiles. */
function MovieVisual() {
  return (
    <div className="relative h-full">
      {/* Film perforations */}
      <div
        aria-hidden="true"
        className="absolute inset-y-4 left-2.5 flex flex-col justify-between sm:left-4"
      >
        {[0, 1, 2, 3, 4].map((hole) => (
          <span key={hole} className="h-2.5 w-2 rounded-[3px] bg-white/10" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-4 right-2.5 flex flex-col justify-between sm:right-4"
      >
        {[0, 1, 2, 3, 4].map((hole) => (
          <span key={hole} className="h-2.5 w-2 rounded-[3px] bg-white/10" />
        ))}
      </div>

      {/* Search bar */}
      <div className="absolute left-1/2 top-[13%] flex w-[78%] max-w-[400px] -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-white/20 bg-white/95 px-2.5 py-2 shadow-2xl shadow-black/30">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-teal-soft text-teal">
          <Search size={15} strokeWidth={2.3} aria-hidden="true" />
        </span>
        <span className="flex-1 text-[11px] font-bold text-navy/55">
          Search movies
        </span>
        <span className="rounded-lg bg-mist px-2 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-teal">
          API
        </span>
      </div>

      {/* Poster tiles */}
      <div className="absolute left-1/2 top-[45%] flex -translate-x-1/2 items-end gap-2.5 sm:gap-3">
        <div className="h-[5.1rem] w-[4.1rem] -rotate-6 rounded-xl border border-white/15 bg-gradient-to-b from-[#1d4b70] to-[#0d2945] p-2.5 shadow-xl shadow-black/25 sm:h-24 sm:w-[4.7rem]">
          <span className="block h-1/2 rounded-lg bg-white/10" />
          <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/25" />
          <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-white/15" />
        </div>

        <div className="relative z-10 h-[6.3rem] w-[4.9rem] rounded-xl border border-teal-light/30 bg-gradient-to-b from-teal-bright to-navy-dark p-3 shadow-2xl shadow-black/40 sm:h-[7.2rem] sm:w-[5.6rem]">
          <div className="flex items-center justify-between">
            <Film size={16} strokeWidth={1.9} className="text-white/85" />
            <span className="h-1.5 w-1.5 rounded-full bg-teal-light" />
          </div>
          <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
            <Play
              size={14}
              fill="currentColor"
              aria-hidden="true"
              className="ml-0.5"
            />
          </span>
          <span className="absolute inset-x-3 bottom-3 block">
            <span className="block h-1.5 w-4/5 rounded-full bg-white/65" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-white/30" />
          </span>
        </div>

        <div className="h-[5.1rem] w-[4.1rem] rotate-6 rounded-xl border border-white/15 bg-gradient-to-b from-[#1d4b70] to-[#0d2945] p-2.5 shadow-xl shadow-black/25 sm:h-24 sm:w-[4.7rem]">
          <span className="block h-1/2 rounded-lg bg-white/10" />
          <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/25" />
          <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  )
}

function LabNode({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.065] px-2.5 py-2 backdrop-blur sm:gap-2 sm:px-3">
      <Icon
        size={14}
        strokeWidth={2}
        aria-hidden="true"
        className="shrink-0 text-teal-light"
      />
      <span className="whitespace-nowrap text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-white/85 sm:text-[10px]">
        {label}
      </span>
    </div>
  )
}

/** IT home lab: a small domain topology with a server rack and PowerShell. */
function HomelabVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2.5 px-4">
      {/* Domain nodes */}
      <div className="relative z-10 flex items-center gap-2 sm:gap-3">
        <LabNode icon={Users} label="AD Users" />
        <LabNode icon={ShieldCheck} label="GPO" />
        <LabNode icon={Network} label="DNS" />
      </div>

      <span aria-hidden="true" className="h-3 w-px bg-teal-light/45" />

      {/* Server rack */}
      <div className="relative z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-deep/90 px-3.5 py-2.5 shadow-2xl shadow-black/40 backdrop-blur sm:gap-3.5 sm:px-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal text-white shadow-lg shadow-teal/30">
          <Server size={19} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-teal-light">
            Windows Server
          </p>
          <p className="mt-1 whitespace-nowrap text-[12px] font-bold text-white">
            Active Directory domain
          </p>
        </div>
        <div aria-hidden="true" className="ml-1 flex shrink-0 flex-col gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-light shadow-[0_0_7px_rgba(124,197,207,0.95)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-teal-light/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-teal-light/30" />
        </div>
      </div>

      <span aria-hidden="true" className="h-3 w-px bg-teal-light/45" />

      {/* PowerShell snippet */}
      <div className="relative z-10 flex items-center gap-2 rounded-xl border border-white/12 bg-[#061523]/95 px-3 py-2 font-mono text-[10px] text-teal-pale shadow-xl shadow-black/30">
        <Terminal
          size={13}
          strokeWidth={2}
          aria-hidden="true"
          className="shrink-0 text-teal-light"
        />
        <span className="whitespace-nowrap">
          <span className="text-white/40">PS&gt;</span> Import-Csv .\users.csv
        </span>
      </div>
    </div>
  )
}

const VISUALS = {
  forum: ForumVisual,
  ecommerce: EcommerceVisual,
  movie: MovieVisual,
  homelab: HomelabVisual,
}

/** Decorative, CSS/SVG-only artwork for each project card. */
export default function ProjectVisual({ variant = 'forum' }) {
  const Visual = VISUALS[variant] ?? ForumVisual
  const surface = SURFACES[variant] ?? SURFACES.forum

  return (
    <div
      aria-hidden="true"
      className={`relative h-56 overflow-hidden rounded-[1.3rem] bg-gradient-to-br sm:h-60 ${surface}`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-teal/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-teal-bright/15 blur-3xl" />
      <Visual />
    </div>
  )
}
