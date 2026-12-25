import type { Product } from '../data/products'
import { GENERAL_MESSAGE, rupiah, waLink } from '../lib/whatsapp'
import { LinkButton, WhatsAppIcon } from './Button'
import { ProductPhoto } from './ProductPhoto'
import { StatusLabel } from './StatusLabel'

interface Props {
  featured: Product
  onOpen: (p: Product) => void
}

export function Hero({ featured, onOpen }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-[1320px] px-5 pb-16 pt-6 sm:px-8 sm:pt-10 lg:pb-20">
      <div className="hero">
        <div className="hero-copy rise-in">
          <h1 id="hero-title" className="hero-title max-w-[12ch]">
            Diecast mint untuk rak kamu
          </h1>
          <p className="lead mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-ink-2 sm:text-[19px]">
            Skala 1:64 dan 1:18 dari Mini GT, Tarmac Works, Hot Wheels RLC dan merk lainnya. Cek stok di katalog, lalu order langsung lewat WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="#katalog">Lihat katalog</LinkButton>
            <LinkButton href={waLink(GENERAL_MESSAGE)} variant="secondary" external>
              <WhatsAppIcon />
              Chat WhatsApp
            </LinkButton>
          </div>
        </div>

        <figure className="hero-work rise-in-late">
          <button
            type="button"
            onClick={() => onOpen(featured)}
            aria-haspopup="dialog"
            aria-label={`Lihat detail ${featured.name} ${featured.variant}`}
            className="group block w-full rounded-2xl"
          >
            <ProductPhoto
              product={featured}
              loading="eager"
              className="aspect-[4/3] rounded-2xl transition-[filter] duration-150 group-hover:brightness-[0.97]"
            />
          </button>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="text-[15px] text-ink">
              <span className="font-medium">
                {featured.name} {featured.variant}
              </span>
              <span className="text-ink-3"> · {featured.brand}</span>
            </span>
            <span className="flex items-center gap-4 text-[14px] text-ink-3">
              <StatusLabel status={featured.status} />
              <span className="tabular-nums text-ink">{rupiah(featured.price)}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
