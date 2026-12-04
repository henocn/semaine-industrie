import { useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { publicSeo } from '../lib/seo'
import { ARTICLE, GALLERY, GALLERY_CTA, GALLERY_INTRO, GALLERY_TITLE, GALLERY_URL, HERO, KEY_FIGURES, ORGANIZER, photo, type ArticleBlock, type BilanImage } from './content'

const WRAP = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

/* Photo webp avec repli jpg. */
function Picture({ image, className, eager = false }: { image: BilanImage; className: string; eager?: boolean }) {
  return (
    <picture className="contents">
      <source srcSet={photo(image.name)} type="image/webp" />
      <img
        src={photo(image.name, 'jpg')}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </picture>
  )
}

/* Grande photo d'ouverture, titre et accroche. */
function Hero() {
  return (
    <section id="apercu" className="relative min-h-[78svh] overflow-hidden bg-forest md:min-h-[88svh]">
      <Picture image={HERO.image} eager className="absolute inset-0 h-full w-full object-cover object-center" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(1,42,34,.96) 0%, rgba(1,42,34,.75) 35%, rgba(1,42,34,.3) 70%, rgba(1,42,34,.15) 100%)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0">
        <div className={`${WRAP} pb-10 pt-10 md:pb-16`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">{HERO.kicker}</p>
          <h1 className="mt-3 max-w-4xl font-display text-[2.4rem] font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {HERO.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium leading-snug text-white/85 sm:text-2xl">{HERO.lead}</p>
        </div>
      </div>
    </section>
  )
}

/* Bandeau des chiffres clés (masqué sur la page en attendant les chiffres officiels). */
export function Figures() {
  return (
    <section aria-label="Chiffres clés" className="bg-forest text-white">
      <div className={`${WRAP} grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:py-12`}>
        {KEY_FIGURES.map((f, i) => (
          <div key={f.label} className={`px-1 md:px-6 ${i > 0 ? 'md:border-l md:border-white/15' : ''}`}>
            <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-sun md:text-6xl">{f.value}</p>
            <p className="mt-2 text-[15px] leading-snug text-white/80">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Un bloc du récit : intertitre, paragraphe, citation, photo(s), conclusion. */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'section':
      return (
        <div className="pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-energy">{block.label}</p>
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-forest md:text-[2rem]">{block.title}</h3>
          <div className="mt-4 h-0.5 w-10 bg-sun" />
        </div>
      )
    case 'closing':
      return (
        <div className="mt-6 border-t border-line pt-12">
          <h3 className="font-display text-2xl font-bold leading-tight text-forest md:text-[2rem]">{block.title}</h3>
          <div className="mt-4 h-0.5 w-10 bg-sun" />
        </div>
      )
    case 'quote':
      return (
        <blockquote className="my-10 border-l-4 border-sun bg-sage/50 px-6 py-7 md:px-9 md:py-9">
          <p className="font-display text-xl font-semibold italic leading-relaxed text-forest md:text-[1.65rem] md:leading-[1.5]">« {block.text} »</p>
          <footer className="mt-5 text-[15px] leading-snug">
            <span className="block font-bold text-ink">{block.author}</span>
            <span className="mt-0.5 block text-muted">{block.role}</span>
          </footer>
        </blockquote>
      )
    case 'image':
      return (
        <figure className="-mx-5 my-8 sm:mx-0">
          <Picture image={block.image} className="block max-h-[32rem] w-full object-cover" />
          {block.image.caption && <figcaption className="mt-2 px-5 text-center text-sm text-muted sm:px-0">{block.image.caption}</figcaption>}
        </figure>
      )
    case 'images':
      return (
        <figure className="-mx-5 my-8 sm:mx-0">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {block.images.map((image) => (
              <div key={image.name}>
                <Picture image={image} className="block aspect-[4/3] w-full object-cover" />
              </div>
            ))}
          </div>
          <figcaption className="mt-2 px-5 text-center text-sm text-muted sm:px-0">{block.caption}</figcaption>
        </figure>
      )
    case 'tagline':
      return <p className="pt-4 text-center font-display text-2xl font-extrabold text-forest md:text-3xl">{block.text}</p>
    default:
      return <p className="text-base leading-[1.8] text-ink/85 md:text-lg">{block.text}</p>
  }
}

/* Récit de la semaine, jour par jour, avec photos. */
function Article() {
  return (
    <section id="recit" className="bg-white py-14 md:py-20">
      <article className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <h2 className="text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">{ARTICLE.title}</h2>
        <p className="mx-auto mt-2 max-w-3xl text-center font-display text-2xl font-bold leading-snug text-ink md:text-3xl">{ARTICLE.theme}</p>
        <div className="mx-auto mb-10 mt-5 h-0.5 w-12 bg-sun" />
        <p className="text-lg font-semibold leading-relaxed text-ink md:text-xl">{ARTICLE.lead}</p>
        <div className="mt-6 space-y-6">
          {ARTICLE.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </article>
    </section>
  )
}

/* Carrousel des photos, avec lien vers la galerie complète. */
function Gallery() {
  const [index, setIndex] = useState(0)
  const count = GALLERY.length
  const go = (n: number) => setIndex((n + count) % count)
  const current = GALLERY[index]

  return (
    <section id="galerie" className="bg-sage/60 py-14 md:py-20">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{GALLERY_TITLE}</h2>
            <div className="mt-3 h-0.5 w-12 bg-sun" />
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75">{GALLERY_INTRO}</p>
          </div>
          <a
            href={GALLERY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-ink"
          >
            {GALLERY_CTA}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative mt-8">
          <figure className="relative aspect-[16/10] overflow-hidden bg-forest/10">
            {GALLERY.map((image, i) => (
              <div
                key={image.name}
                className={`absolute inset-0 transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden={i !== index}
              >
                <Picture image={image} className="h-full w-full object-cover" />
              </div>
            ))}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10 text-[15px] font-medium text-white">
              {current.caption}
              <span className="ml-2 text-white/60">
                {index + 1} / {count}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-ink shadow-sm hover:bg-white"
            aria-label="Photo précédente"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center bg-white/90 text-ink shadow-sm hover:bg-white"
            aria-label="Photo suivante"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-6 gap-2 md:grid-cols-12">
          {GALLERY.map((image, i) => (
            <button
              key={image.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Afficher : ${image.caption}`}
              aria-current={i === index ? 'true' : undefined}
              className={`aspect-[4/3] overflow-hidden transition-opacity ${i === index ? 'opacity-100 ring-2 ring-forest ring-offset-2 ring-offset-sage' : 'opacity-60 hover:opacity-100'}`}
            >
              <Picture image={image} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Institution organisatrice. */
function Organizer() {
  return (
    <section className="bg-white py-14">
      <div className={`${WRAP} text-center`}>
        <h2 className="font-display text-xl font-bold text-ink md:text-2xl">{ORGANIZER.title}</h2>
        <div className="mx-auto mt-3 h-0.5 w-12 bg-sun" />
        <img src={ORGANIZER.logo.src} alt={ORGANIZER.logo.alt} width={270} height={230} loading="lazy" className="mx-auto mt-8 h-32 w-auto object-contain md:h-40" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink/75">{ORGANIZER.name}</p>
      </div>
    </section>
  )
}

/* Page unique « après l'événement » : récit, chiffres, photos. */
export default function BilanPage() {
  return (
    <main>
      <Seo {...publicSeo('/')} />
      <Hero />
      {/* Chiffres clés masqués en attendant les chiffres officiels déjà publiés. */}
      {/* <Figures /> */}
      <Article />
      <Gallery />
      <Organizer />
    </main>
  )
}
