import { useEffect, useMemo, useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { navLinks } from '../data/portfolioData'
import useActiveSection from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const sectionIds = useMemo(() => navLinks.map((l) => l.href.slice(1)), [])
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever a link is clicked
  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-ink/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-content mx-auto px-6 flex items-center justify-between h-16">
        <a href="#home" className="font-display font-semibold text-lg text-ink dark:text-white">
          Navyanshi Solanki<span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-7 font-body text-sm">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative py-1 transition-colors ${
                      isActive ? 'text-accent' : 'text-slate-650 dark:text-slate-300 hover:text-accent'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-[1.5px] bg-accent transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            className="text-ink dark:text-white text-2xl"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-white dark:bg-ink border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col gap-4 font-body text-sm">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`block transition-colors ${
                    isActive ? 'text-accent font-medium' : 'text-slate-650 dark:text-slate-300 hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}
