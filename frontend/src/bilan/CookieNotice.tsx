import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

/* Même clé que l'ancienne bannière : un visiteur qui a déjà accepté ne la revoit pas. */
const KEY = 'si26_cookie_ok'

/* Information cookies sobre (style site institutionnel) : bandeau blanc, texte court, un bouton. */
export function CookieNotice() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  /* Enregistre l'accord et ferme le bandeau. */
  function accept() {
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      // stockage indisponible : le bandeau se ferme quand même
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-0 bottom-0 z-[80] border-t border-[#d9d9d9] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:px-8 lg:px-12">
        <p className="text-sm leading-relaxed text-[#333]">
          Ce site utilise des cookies pour son fonctionnement et la mesure de son audience.{' '}
          <Link to="/confidentialite" className="text-forest underline underline-offset-2 hover:text-ink">
            En savoir plus
          </Link>
        </p>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 self-start bg-forest px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink sm:self-auto"
        >
          J’ai compris
        </button>
      </div>
    </div>
  )
}
