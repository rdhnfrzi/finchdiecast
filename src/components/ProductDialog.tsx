import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CONDITION_LABEL, type Product } from '../data/products'
import { orderLabel, orderMessage, rupiah, waLink } from '../lib/whatsapp'
import { buttonClass } from '../lib/button'
import { LinkButton, WhatsAppIcon } from './Button'
import { ProductPhoto } from './ProductPhoto'
import { StatusLabel } from './StatusLabel'

const STATUS_NOTE = {
  ready: 'Stok dan ongkir ke kotamu kami konfirmasi lagi lewat chat sebelum kamu bayar.',
  preorder: 'Besaran DP dan estimasi kedatangan berbeda tiap item, jadi kami infokan lewat chat.',
  sold: 'Item ini sudah terjual dan masuk portofolio. Kami bisa bantu cek unit serupa.',
} as const

interface Props {
  product: Product | null
  onClose: () => void
}

export function ProductDialog({ product, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (product && !dialog.open) dialog.showModal()
    if (!product && dialog.open) dialog.close()
  }, [product])

  return (
    <dialog
      ref={ref}
      className="product-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        // Klik di area gelap di luar panel menutup modal
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      {product && (
        <div className="relative grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Tutup"
            className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-[10px] bg-paper text-ink transition-colors duration-150 hover:bg-sweep"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>

          <ProductPhoto key={product.id} product={product} loading="eager" className="aspect-[4/3] md:aspect-auto md:min-h-[440px]" />

          <div className="flex flex-col p-6 sm:p-8">
            <StatusLabel status={product.status} className="text-[14px] text-ink-2" />
            <h2 id="dialog-title" className="mt-3 pr-10 text-[28px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[32px]">
              {product.name} <span className="text-ink-2">{product.variant}</span>
            </h2>

            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 border-y border-ink/10 py-5 text-[15px]">
              <dt className="text-ink-3">Merk</dt>
              <dd className="text-ink">{product.brand}</dd>
              <dt className="text-ink-3">Skala</dt>
              <dd className="font-mono text-[14px] tabular-nums text-ink">{product.scale}</dd>
              <dt className="text-ink-3">Warna</dt>
              <dd className="text-ink">{product.color}</dd>
              <dt className="text-ink-3">Kondisi</dt>
              <dd className="text-ink">{CONDITION_LABEL[product.status]}</dd>
            </dl>

            <p className={`mt-6 text-[28px] font-medium tabular-nums leading-none ${product.status === 'sold' ? 'text-ink-3' : 'text-ink'}`}>
              {rupiah(product.price)}
            </p>
            <p className="mt-3 text-[15px] leading-[1.55] text-ink-2">{STATUS_NOTE[product.status]}</p>

            <div className="mt-8 flex flex-wrap gap-3 md:mt-auto md:pt-8">
              <LinkButton href={waLink(orderMessage(product))} external className="grow sm:grow-0">
                <WhatsAppIcon />
                {orderLabel(product)}
              </LinkButton>
              <button type="button" onClick={() => ref.current?.close()} className={`${buttonClass('secondary')} grow sm:grow-0`}>
                Kembali ke katalog
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
