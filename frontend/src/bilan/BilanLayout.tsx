import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
// Ancienne bannière cookies (grand bandeau vert) remplacée par une information sobre.
// import { CookieConsent } from '../components/CookieConsent'
import { CookieNotice } from './CookieNotice'
import { BrandLogo } from '../components/layout/Mark'
import { CONTACTS, EVENT_INFO, ORGANIZER } from './content'

const WRAP = 'mx-auto w-full max-w-6xl px-4 md:px-8 lg:px-12'

/* En-tête blanc, logo centré (comme le site PPP). */
function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-white" style={{ boxShadow: scrolled ? '0 1px 8px rgba(0,0,0,0.06)' : 'none' }}>
      <div className="mx-auto flex min-h-[5.5rem] max-w-5xl items-center justify-center px-4 py-3 md:min-h-[6.5rem]">
        <Link to="/" aria-label="Retour en haut">
          <BrandLogo className="h-14 w-auto md:h-[4.5rem]" />
        </Link>
      </div>
    </header>
  )
}

/* Pied de page : ministère, contacts, événement (comme le site PPP). */
function Footer() {
  return (
    <footer className="bg-[#013a2f] text-white">
      <div className={`${WRAP} py-12 md:py-14`}>
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div>
            <img src="/brand/mdpise-blanc.png" alt={ORGANIZER.logo.alt} width={1080} height={1133} loading="lazy" className="mb-4 h-24 w-auto object-contain md:h-28" />
            <p className="max-w-xs text-sm leading-relaxed text-white/85 md:text-base">{ORGANIZER.name.replace(/\.$/, '')}</p>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-wider text-white/55">Contact</p>
            <ul className="space-y-3">
              {CONTACTS.map(({ label, value, href }) => (
                <li key={label}>
                  <p className="mb-0.5 text-xs text-white/50">{label}</p>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-white underline underline-offset-2 hover:text-white/80">
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-wider text-white/55">Événement</p>
            <dl className="space-y-3">
              {EVENT_INFO.map(({ label, value }) => (
                <div key={label}>
                  <dt className="mb-0.5 text-xs text-white/50">{label}</dt>
                  <dd className="text-sm text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className={`${WRAP} py-4 text-center`}>
          <p className="text-xs text-white/55 sm:text-sm">
            © 2026 — Semaine de l’industrie. Tous droits réservés. ·{' '}
            <Link to="/confidentialite" className="underline underline-offset-2 hover:text-white/80">Confidentialité</Link>
          </p>
          <p className="mt-2 text-xs text-white/35">Powered by DEKA Éditions</p>
        </div>
      </div>
    </footer>
  )
}

/* Layout public après l'événement (page bilan et confidentialité). */
export function BilanLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <Header />
      <div className="flex flex-1 flex-col [&>main]:flex-1">
        <Outlet />
      </div>
      <Footer />
      {/* <CookieConsent /> */}
      <CookieNotice />
    </div>
  )
}
