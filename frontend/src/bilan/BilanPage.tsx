import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { publicSeo } from '../lib/seo'
import { ARTICLE, GALLERY, GALLERY_CTA, GALLERY_INTRO, GALLERY_TITLE, GALLERY_URL, HERO, KEY_FIGURES, ORGANIZER, photo, type ArticleBlock, type BilanImage } from './content'

/* Même gabarit que le site de la conférence PPP : sobre, photos et texte. */
const WRAP = 'mx-auto w-full max-w-6xl px-4 md:px-8 lg:px-12'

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

/* Grande photo, titre et accroche. */
function Hero() {
  return (
    <section id="apercu" className="relative min-h-[72vh] overflow-hidden bg-forest md:min-h-[85vh]">
      <Picture image={HERO.image} eager className="absolute inset-0 h-full w-full object-cover object-center" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(1,42,34,0.94) 0%, rgba(1,42,34,0.72) 35%, rgba(1,42,34,0.35) 65%, rgba(1,42,34,0.18) 100%)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className={`${WRAP} pb-6 pt-8 sm:pb-8 md:pb-10 lg:pb-12`}>
          <p className="mb-2 text-base font-medium text-white/80 md:text-lg">{HERO.kicker}</p>
          <h1 className="mb-3 max-w-5xl font-display text-[1.75rem] font-bold leading-tight text-white sm:text-4xl md:mb-4 md:text-5xl lg:text-[3.5rem] xl:text-6xl">
            {HERO.headline}
          </h1>
          <p className="max-w-3xl text-lg font-semibold leading-snug text-white sm:text-xl md:text-2xl">{HERO.lead}</p>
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
        {KEY_FIGURES.map((f) => (
          <div key={f.label}>
            <p className="font-display text-5xl font-bold leading-none text-white md:text-6xl">{f.value}</p>
            <p className="mt-2 text-[15px] leading-snug text-white/80">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Citation et portrait côte à côte, comme sur le site PPP. */
function QuoteWithPortrait({ block }: { block: Extract<ArticleBlock, { type: 'quote' }> }) {
  return (
    <div className="my-10 flex justify-center md:my-12">
      <div className="flex w-fit max-w-full flex-col items-stretch gap-6 md:flex-row md:gap-8">
        <blockquote className="order-2 flex w-full shrink-0 items-center md:order-1 md:w-[26rem] lg:w-[30rem]">
          <p className="text-xl italic leading-[1.65] text-ink/85 md:text-2xl">« {block.text} »</p>
        </blockquote>
        <aside className="order-1 mx-auto w-full max-w-[300px] md:order-2 md:mx-0 md:w-[300px] md:shrink-0">
          <Picture image={block.photo} className="block aspect-[3/4] w-full object-cover" />
          <p className="mt-3 text-base font-bold leading-snug text-forest md:text-lg">{block.author}</p>
          <p className="mt-1 text-sm italic leading-snug text-muted">{block.role}</p>
        </aside>
      </div>
    </div>
  )
}

/* Un bloc du récit. */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'section':
      return (
        <div className="pt-8">
          <p className="text-[15px] font-medium text-muted">{block.label}</p>
          <h3 className="mt-1 font-display text-2xl font-bold leading-snug text-ink md:text-3xl">{block.title}</h3>
        </div>
      )
    case 'closing':
      return (
        <div className="pt-8">
          <h3 className="font-display text-2xl font-bold leading-snug text-ink md:text-3xl">{block.title}</h3>
        </div>
      )
    case 'quote':
      return <QuoteWithPortrait block={block} />
    case 'image':
      return (
        <figure className="my-8 md:my-10">
          <Picture image={block.image} className="block max-h-[32rem] w-full object-cover" />
          {block.image.caption && <figcaption className="mt-2 text-center text-sm text-[#555]">{block.image.caption}</figcaption>}
        </figure>
      )
    case 'images':
      return (
        <figure className="my-8 md:my-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {block.images.map((image) => (
              <div key={image.name}>
                <Picture image={image} className="block aspect-[4/3] w-full object-cover" />
              </div>
            ))}
          </div>
          <figcaption className="mt-2 text-center text-sm text-[#555]">{block.caption}</figcaption>
        </figure>
      )
    case 'tagline':
      return <p className="text-base font-bold leading-[1.8] text-forest md:text-lg">{block.text}</p>
    default:
      return <p className="text-base leading-[1.8] text-ink/85 md:text-lg">{block.text}</p>
  }
}

/* Récit de la semaine. */
function Article() {
  return (
    <section id="recit" className="bg-white py-14 md:py-16">
      <article className={`${WRAP} max-w-4xl`}>
        <h2 className="mb-2 text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-ink md:text-base">{ARTICLE.title}</h2>
        <p className="mx-auto mb-3 max-w-4xl text-center font-display text-2xl font-bold leading-snug text-ink md:text-3xl">{ARTICLE.theme}</p>
        <div className="mx-auto mb-8 h-0.5 w-12 bg-forest" />
        <p className="mb-8 text-lg font-semibold leading-relaxed text-ink md:text-xl">{ARTICLE.lead}</p>
        <div className="space-y-5">
          {ARTICLE.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </article>
    </section>
  )
}

/* Carrousel des photos, comme sur le site PPP. */
function Gallery() {
  const [index, setIndex] = useState(0)
  const count = GALLERY.length
  const go = (n: number) => setIndex((n + count) % count)

  return (
    <section id="galerie" className="bg-white py-14 md:py-16">
      <div className={WRAP}>
        <h2 className="mb-2 font-display text-xl font-bold text-ink md:text-2xl">{GALLERY_TITLE}</h2>
        <div className="mb-5 h-0.5 w-12 bg-forest" />
        <p className="mb-8 max-w-3xl text-sm leading-snug text-[#2a2a2a] md:text-[15px]">{GALLERY_INTRO}</p>

        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#eee]">
            {GALLERY.map((image, i) => (
              <figure
                key={image.name}
                className={`absolute inset-0 transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden={i !== index}
              >
                <Picture image={image} className="absolute inset-0 h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-black/55 px-4 py-2.5 text-sm text-white">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-[#111] shadow-sm hover:bg-white"
            aria-label="Photo précédente"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/90 text-[#111] shadow-sm hover:bg-white"
            aria-label="Photo suivante"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {GALLERY.map((image, i) => (
            <button
              key={image.name}
              type="button"
              onClick={() => go(i)}
              className={`h-1.5 transition-all ${i === index ? 'w-6 bg-[#111]' : 'w-1.5 bg-[#111]/25'}`}
              aria-label={`Aller à : ${image.caption}`}
              aria-current={i === index ? 'true' : undefined}
            />
          ))}
        </div>

        <p className="mt-8 text-center">
          <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold text-forest underline underline-offset-4 hover:text-ink">
            {GALLERY_CTA}
          </a>
        </p>
      </div>
    </section>
  )
}

/* Institution organisatrice. */
function Organizer() {
  return (
    <section className="bg-[#f8f6ef] pb-16 pt-12">
      <div className={`${WRAP} text-center`}>
        <h2 className="font-display text-xl font-bold text-ink md:text-2xl">{ORGANIZER.title}</h2>
        <div className="mx-auto mb-10 mt-3 h-0.5 w-12 bg-forest" />
        <img src={ORGANIZER.logo.src} alt={ORGANIZER.logo.alt} width={270} height={230} loading="lazy" className="mx-auto h-28 w-auto object-contain md:h-32" />
      </div>
    </section>
  )
}

/* Page unique « après l'événement » : récit et photos. */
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
