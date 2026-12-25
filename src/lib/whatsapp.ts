import type { Product } from '../data/products'

/**
 * GANTI dengan nomor WhatsApp FinchDiecast, format internasional tanpa + dan spasi.
 * Contoh: 0812-3456-7890 menjadi 6281234567890.
 */
export const WA_NUMBER = '6281234567890'

const rupiahFormat = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function rupiah(value: number): string {
  return rupiahFormat.format(value)
}

export function waLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}

export function itemTitle(p: Product): string {
  return `${p.name} ${p.variant} (${p.brand}, skala ${p.scale})`
}

export function orderMessage(p: Product): string {
  const item = itemTitle(p)
  switch (p.status) {
    case 'ready':
      return `Halo FinchDiecast, saya mau order ${item} harga ${rupiah(p.price)}. Masih ready?`
    case 'preorder':
      return `Halo FinchDiecast, saya mau ikut pre-order ${item} harga ${rupiah(p.price)}. Boleh info DP dan estimasi datangnya?`
    case 'sold':
      return `Halo FinchDiecast, saya lihat ${item} sudah sold out. Kalau ada unit serupa, tolong kabari saya.`
  }
}

export function orderLabel(p: Product): string {
  return p.status === 'sold' ? 'Tanya unit serupa' : 'Order via WhatsApp'
}

export const GENERAL_MESSAGE = 'Halo FinchDiecast, saya mau tanya soal diecast.'
export const WISHLIST_MESSAGE = 'Halo FinchDiecast, saya lagi cari diecast ini: (model, merk, skala)'
