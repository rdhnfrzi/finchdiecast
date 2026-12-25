import { ChevronDown } from 'lucide-react'
import { PRODUCTS, type Product } from '../data/products'
import { BRANDS, type Filters, type ScaleFilter, type StatusFilter } from '../lib/useCatalogFilters'
import { rupiah } from '../lib/whatsapp'
import { ProductPhoto } from './ProductPhoto'
import { StatusLabel } from './StatusLabel'

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'ready', label: 'Ready Stock' },
  { value: 'preorder', label: 'Pre-Order' },
  { value: 'sold', label: 'Sold Out / Portofolio' },
]

const SCALE_OPTIONS: { value: ScaleFilter; label: string }[] = [
  { value: 'all', label: 'Semua skala' },
  { value: '1:64', label: '1:64' },
  { value: '1:18', label: '1:18' },
]

interface Props {
  filters: Filters
  results: Product[]
  counts: Record<StatusFilter, number>
  onChange: (patch: Partial<Filters>) => void
  onReset: () => void
  onOpen: (p: Product) => void
}

export function Catalog({ filters, results, counts, onChange, onReset, onOpen }: Props) {
  const isFiltered = filters.status !== 'all' || filters.scale !== 'all' || filters.brand !== 'all'

  return (
    <section id="katalog" aria-labelledby="katalog-title" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h2 id="katalog-title" className="section-title">
            Katalog
          </h2>
          <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.6] text-ink-2">
            Pilih item untuk lihat detail. Tombol order langsung mengisi pesan WhatsApp dengan nama itemnya.
          </p>
        </div>
      </div>

      {/* Filter status stok */}
      <div className="mt-10 border-b border-ink/10">
        <div role="group" aria-label="Status stok" className="-mb-px flex gap-6 overflow-x-auto [scrollbar-width:none] sm:gap-8">
          {STATUS_TABS.map((t) => {
            const active = filters.status === t.value
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ status: t.value })}
                className={`flex h-12 shrink-0 items-center gap-2 border-b-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-150 ${
                  active ? 'border-accent text-ink' : 'border-transparent text-ink-3 hover:text-ink'
                }`}
              >
                {t.label}
                <span className="font-mono text-[12px] tabular-nums text-ink-3">{counts[t.value]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Filter kategori: skala dan merk */}
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div role="group" aria-label="Skala" className="flex rounded-[10px] bg-sweep p-0.5">
          {SCALE_OPTIONS.map((o) => {
            const active = filters.scale === o.value
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ scale: o.value })}
                className={`h-11 rounded-[8px] px-4 text-[14px] font-medium transition-colors duration-150 ${
                  active ? 'bg-paper text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)]' : 'text-ink-2 hover:text-ink'
                } ${o.value === 'all' ? '' : 'font-mono tabular-nums'}`}
              >
                {o.label}
              </button>
            )
          })}
        </div>

        <label className="relative flex items-center gap-3 text-[14px] text-ink-2">
          Merk
          <span className="relative">
            <select
              value={filters.brand}
              onChange={(e) => onChange({ brand: e.target.value })}
              className="h-11 appearance-none rounded-[10px] bg-sweep pl-3.5 pr-10 text-[14px] font-medium text-ink outline-offset-2"
            >
              <option value="all">Semua merk</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
          </span>
        </label>

        <p className="text-[14px] text-ink-3 sm:ml-auto" aria-live="polite">
          {results.length} dari {PRODUCTS.length} item
          {isFiltered && (
            <>
              {' · '}
              <button type="button" onClick={onReset} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                Reset filter
              </button>
            </>
          )}
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {results.map((p) => (
            <li key={p.id}>
              <ProductTile product={p} onOpen={onOpen} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-2xl bg-sweep px-6 py-16 text-center">
          <p className="text-[17px] font-medium text-ink">Belum ada item yang cocok</p>
          <p className="mt-2 text-[15px] text-ink-2">Coba ganti skala atau merk, atau tampilkan semua item.</p>
          <button type="button" onClick={onReset} className="mt-6 text-[15px] font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            Tampilkan semua
          </button>
        </div>
      )}
    </section>
  )
}

function ProductTile({ product: p, onOpen }: { product: Product; onOpen: (p: Product) => void }) {
  const sold = p.status === 'sold'
  return (
    <button type="button" onClick={() => onOpen(p)} aria-haspopup="dialog" className="group block w-full rounded-xl text-left">
      <ProductPhoto
        product={p}
        className={`aspect-[4/3] rounded-xl transition-[filter] duration-150 group-hover:brightness-[0.96] ${sold ? 'opacity-80' : ''}`}
      />
      <span className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-3">
        <StatusLabel status={p.status} />
        <span aria-hidden="true">·</span>
        <span>{p.brand}</span>
      </span>
      <span className="mt-1.5 block text-[16px] font-medium leading-snug text-ink decoration-ink/30 underline-offset-4 group-hover:underline sm:text-[17px]">
        {p.name} <span className="text-ink-2">{p.variant}</span>
      </span>
      <span className={`mt-2 block text-[15px] tabular-nums ${sold ? 'text-ink-3' : 'font-medium text-ink'}`}>
        {sold ? `Terjual · ${rupiah(p.price)}` : rupiah(p.price)}
      </span>
    </button>
  )
}
