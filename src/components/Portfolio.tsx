import { useState } from 'react'
import type { Product } from '../data/products'
import { orderMessage, rupiah, waLink } from '../lib/whatsapp'
import { ProductPhoto } from './ProductPhoto'

interface Props {
  sold: Product[]
  onShowAllSold: () => void
}

export function Portfolio({ sold, onShowAllSold }: Props) {
  const [activeId, setActiveId] = useState(sold[0]?.id)
  const active = sold.find((p) => p.id === activeId) ?? sold[0]
  if (!active) return null

  return (
    <section id="portofolio" aria-labelledby="portofolio-title" className="border-t border-ink/8">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:pt-2">
            <h2 id="portofolio-title" className="section-title">
              Koleksi yang sudah pindah rak
            </h2>
            <p className="mt-4 max-w-[30rem] text-[17px] leading-[1.6] text-ink-2">
              Item yang sudah terjual. Simpan sebagai referensi, atau minta kami carikan unit serupa.
            </p>

            <ul className="mt-8 flex flex-col" aria-label="Pilih item terjual">
              {sold.map((p) => {
                const isActive = p.id === active.id
                return (
                  <li key={p.id} className="border-t border-ink/10 last:border-b">
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(p.id)}
                      className="flex w-full items-center gap-4 py-3 text-left"
                    >
                      <ProductPhoto
                        product={p}
                        showScale={false}
                        className={`aspect-[4/3] w-20 shrink-0 rounded-lg transition-opacity duration-150 [&_span.font-mono]:hidden ${isActive ? '' : 'opacity-60'}`}
                      />
                      <span className="min-w-0">
                        <span className={`block text-[15px] font-medium leading-snug ${isActive ? 'text-ink' : 'text-ink-2'}`}>
                          {p.name} {p.variant}
                        </span>
                        <span className="mt-0.5 block text-[13px] text-ink-3">
                          {p.brand} · <span className="font-mono tabular-nums">{p.scale}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <button
              type="button"
              onClick={onShowAllSold}
              className="mt-6 text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              Lihat semua yang terjual di katalog
            </button>
          </div>

          <figure>
            <ProductPhoto key={active.id} product={active} className="aspect-[16/10] rounded-2xl" />
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="text-[15px]">
                <span className="font-medium text-ink">
                  {active.name} {active.variant}
                </span>
                <span className="text-ink-3">
                  {' '}
                  · {active.brand} · {active.color} · terjual {rupiah(active.price)}
                </span>
              </span>
              <a
                href={waLink(orderMessage(active))}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                Tanya unit serupa
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
