import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GENERAL_MESSAGE, waLink } from '../lib/whatsapp'
import { LinkButton, WhatsAppIcon } from './Button'

const LINKS = [
  { href: '#katalog', label: 'Katalog' },
  { href: '#portofolio', label: 'Koleksi Terjual' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-paper">
      <nav aria-label="Utama" className="mx-auto flex h-16 max-w-[1320px] items-center gap-6 px-5 sm:gap-8 sm:px-8">
        <a href="#top" className="text-[19px] font-semibold tracking-[-0.02em] text-ink" aria-label="FinchDiecast, ke atas">
          Finch<span className="text-accent">Diecast</span>
        </a>

        <ul className="hidden items-center gap-7 sm:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[15px] font-medium text-ink-2 transition-colors duration-150 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <LinkButton href={waLink(GENERAL_MESSAGE)} external size="sm" className="max-[379px]:w-11 max-[379px]:px-0">
            <WhatsAppIcon className="size-4" />
            <span className="max-[379px]:sr-only">WhatsApp</span>
          </LinkButton>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[10px] text-ink transition-colors duration-150 hover:bg-sweep sm:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <div id="menu-mobile" hidden={!open} className="border-t border-ink/8 sm:hidden">
        <ul className="mx-auto flex max-w-[1320px] flex-col px-5 py-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center text-[16px] font-medium text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
