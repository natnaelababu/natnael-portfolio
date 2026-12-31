import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useScrollThreshold } from '../hooks/useScrollThreshold.js'

const SECTION_IDS = ['about', 'skills', 'projects', 'services', 'cv', 'contact']
const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrollThreshold(16)
  const activeSection = useActiveSection(SECTION_IDS)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  const closeMenu = () => setMenuOpen(false)

  // While the mobile menu is open: lock page scroll, close on Escape or when
  // the viewport grows to desktop, and keep keyboard focus inside the header.
  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !headerRef.current) return

      const focusable = Array.from(
        headerRef.current.querySelectorAll(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const handleViewportChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleViewportChange)
    }
  }, [menuOpen])

  const solidHeader = scrolled || menuOpen

  return (
    // The wrapper holds both the header and the mobile menu (a sibling, not a
    // child) so the header's backdrop-filter never becomes the containing block
    // for the fixed-position menu panel. It is also the focus-trap scope.
    <div ref={headerRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solidHeader
            ? 'border-white/10 bg-navy-deep/90 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.7)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-teal-light"
          aria-label={`${profile.name} — back to top`}
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-[0.7rem] bg-teal font-sans text-sm font-extrabold tracking-[-0.02em] text-white shadow-lg shadow-teal/25 ring-1 ring-inset ring-white/15 transition-colors duration-200 group-hover:bg-teal-bright"
          >
            N
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-[-0.015em] text-white sm:text-[15px]">
              {profile.name}
            </span>
            <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-teal-light/80">
              Portfolio
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.84rem] font-bold transition-colors duration-200 focus-visible:outline-teal-light ${
                      isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-teal-light transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right-side actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-teal px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-teal/25 transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light sm:inline-flex lg:hidden"
          >
            Hire Me
            <ArrowUpRight
              size={16}
              strokeWidth={2.2}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-teal-light lg:hidden"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="group ml-2 hidden items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-teal/25 transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light lg:inline-flex"
          >
            Hire Me
            <ArrowUpRight
              size={16}
              strokeWidth={2.2}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
      </header>

      {/* Mobile menu (a sibling of the header so backdrop-filter cannot clip it) */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain border-t border-white/10 bg-navy-deep lg:hidden"
          >
            <div
              aria-hidden="true"
              className="bg-grid mask-fade-top pointer-events-none absolute inset-0 opacity-50"
            />

            <motion.nav
              aria-label="Mobile"
              className="relative mx-auto flex min-h-full w-full max-w-lg flex-col px-5 pb-10 pt-4 sm:px-8"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.href.slice(1)
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 * index + 0.04,
                        duration: 0.28,
                        ease: 'easeOut',
                      }}
                    >
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-[1.9rem] leading-none transition-colors duration-200 hover:text-teal-light focus-visible:outline-teal-light ${
                          isActive ? 'text-teal-light' : 'text-white'
                        }`}
                      >
                        {link.label}
                        <ChevronRight
                          size={22}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className="text-white/25"
                        />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-7">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-teal/25 transition duration-200 hover:bg-teal-bright focus-visible:outline-teal-light"
                >
                  Hire Me
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <p className="mt-6 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Debre Berhan, Ethiopia
                </p>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
