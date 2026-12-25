import { useState } from 'react'
import type { Product } from '../data/products'
import { CarSilhouette } from './CarSilhouette'

interface Props {
  product: Product
  className?: string
  showScale?: boolean
  loading?: 'eager' | 'lazy'
}

/**
 * Foto produk. Jika product.image kosong atau gagal dimuat, tampil slot foto
 * dengan siluet mobil di atas latar sweep, siap diganti foto asli.
 */
export function ProductPhoto({ product, className = '', showScale = true, loading = 'lazy' }: Props) {
  const [failed, setFailed] = useState(false)
  const alt = `${product.name} ${product.variant}, ${product.brand} skala ${product.scale}`
  const hasImage = Boolean(product.image) && !failed

  return (
    <div className={`photo-sweep relative overflow-hidden ${className}`}>
      {hasImage ? (
        <img
          src={product.image}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div role="img" aria-label={`Slot foto: ${alt}`} className="absolute inset-0 flex items-center justify-center px-[9%] pt-[6%]">
          <CarSilhouette variant={product.silhouette} className="w-full" />
          <span className="absolute bottom-3 right-3 font-mono text-[11px] leading-none text-ink-2">Slot foto</span>
        </div>
      )}
      {showScale && <span className="scale-tag absolute left-3 top-3">{product.scale}</span>}
    </div>
  )
}
