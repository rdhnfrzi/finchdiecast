import { WISHLIST_MESSAGE, waLink } from '../lib/whatsapp'
import { LinkButton, WhatsAppIcon } from './Button'

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="px-5 pb-16 sm:px-8 lg:pb-24">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-8 rounded-2xl bg-night px-6 py-12 text-on-night sm:px-12 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[36rem]">
          <h2 id="cta-title" className="section-title">
            Kirim daftar incaranmu
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-on-night-2">
            Sebutkan model, merk dan skalanya. Kami cek stok dan kabari lewat WhatsApp.
          </p>
        </div>
        <LinkButton href={waLink(WISHLIST_MESSAGE)} variant="light" external>
          <WhatsAppIcon />
          Chat WhatsApp
        </LinkButton>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-ink/8">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-8 text-[14px] text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-semibold text-ink">
            Finch<span className="text-accent">Diecast</span>
          </span>{' '}
          · Diecast 1:64 dan 1:18
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href="#katalog" className="transition-colors duration-150 hover:text-ink">
              Katalog
            </a>
          </li>
          <li>
            <a href="#portofolio" className="transition-colors duration-150 hover:text-ink">
              Koleksi Terjual
            </a>
          </li>
          <li>
            <a href="#tentang" className="transition-colors duration-150 hover:text-ink">
              Tentang
            </a>
          </li>
        </ul>
        <p>© {YEAR} FinchDiecast</p>
      </div>
    </footer>
  )
}
