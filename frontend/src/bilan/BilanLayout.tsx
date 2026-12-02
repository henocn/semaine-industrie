import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { CookieConsent } from '../components/CookieConsent'
import { BrandLogo, BrandLogoWhite } from '../components/layout/Mark'
import { GALLERY_URL } from './content'

const WRAP = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

/* En-tête du site après l'événement : logo, récit, photos. */
function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'border-line shadow-sm' : 'border-transparent'}`}>
      <div className={`${WRAP} flex h-16 items-center justify-between gap-4 md:h-20`}>
        <Link to="/" aria-label="Accueil">
          <BrandLogo className="h-9 w-auto md:h-11" />
        </Link>
        <nav className="flex items-center gap-1 text-[15px] font-semibold text-ink sm:gap-2">
          {/* Liens « Le récit » et « Photos » retirés.
          <a href="/#recit" className="hidden px-3 py-2 hover:text-forest sm:inline">Le récit</a>
          <a href="/#galerie" className="hidden px-3 py-2 hover:text-forest sm:inline">Photos</a>
          */}
          <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className="bg-forest px-4 py-2.5 text-white hover:bg-ink">
            Galerie
          </a>
        </nav>
      </div>
    </header>
  )
}

/* Pied de page sobre. */
function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className={`${WRAP} flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between`}>
        <BrandLogoWhite className="h-10 w-auto" />
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
          {/* Lien de la galerie retiré du pied de page.
          <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">galerie.semaineindustrie.tg</a>
          */}
          <Link to="/confidentialite" className="hover:text-white">Confidentialité</Link>
          <span>© 2026 Semaine de l’industrie · Togo</span>
        </div>
      </div>
      {/* Signature, discrète, sur sa propre ligne en bas. */}
      <div className="border-t border-white/10">
        <p className={`${WRAP} py-4 text-center text-xs text-white/40`}>Powered by DEKA Éditions</p>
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
      <CookieConsent />
    </div>
  )
}
