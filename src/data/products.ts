export type Status = 'ready' | 'preorder' | 'sold'
export type Scale = '1:64' | '1:18'
export type Silhouette = 'coupe' | 'wedge' | 'classic'

export interface Product {
  id: string
  name: string
  variant: string
  brand: string
  scale: Scale
  /** Harga dalam Rupiah, tanpa titik */
  price: number
  status: Status
  color: string
  /** Bentuk siluet untuk slot foto selama foto asli belum ada */
  silhouette: Silhouette
  /**
   * Foto produk. Taruh file di public/foto/ lalu isi, misalnya '/foto/r34-autoart.jpg'.
   * Selama kosong, halaman menampilkan slot foto dengan siluet mobil.
   */
  image?: string
}

export const STATUS_LABEL: Record<Status, string> = {
  ready: 'Ready Stock',
  preorder: 'Pre-Order',
  sold: 'Sold Out',
}

export const CONDITION_LABEL: Record<Status, string> = {
  ready: 'Mint, masih segel',
  preorder: 'Baru, unit pre-order',
  sold: 'Terjual',
}

/*
 * CONTOH DATA. Nama item, harga, warna dan status di bawah ini adalah contoh tampilan.
 * Ganti dengan stok asli FinchDiecast sebelum halaman dipublikasikan.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'r34-autoart',
    name: 'Nissan Skyline GT-R R34',
    variant: 'V-Spec II',
    brand: 'AUTOart',
    scale: '1:18',
    price: 3450000,
    status: 'preorder',
    color: 'Bayside Blue',
    silhouette: 'coupe',
  },
  {
    id: 'gt3rs-minigt',
    name: 'Porsche 911 GT3 RS',
    variant: '992',
    brand: 'Mini GT',
    scale: '1:64',
    price: 189000,
    status: 'ready',
    color: 'Putih',
    silhouette: 'coupe',
  },
  {
    id: 'f40-bburago',
    name: 'Ferrari F40',
    variant: 'Signature Series',
    brand: 'Bburago',
    scale: '1:18',
    price: 1250000,
    status: 'ready',
    color: 'Rosso Corsa',
    silhouette: 'wedge',
  },
  {
    id: 'r34-tarmac',
    name: 'Nissan Skyline GT-R R34',
    variant: 'Nür',
    brand: 'Tarmac Works',
    scale: '1:64',
    price: 265000,
    status: 'ready',
    color: 'Millennium Jade',
    silhouette: 'coupe',
  },
  {
    id: 'supra-inno64',
    name: 'Toyota Supra',
    variant: 'A80',
    brand: 'INNO64',
    scale: '1:64',
    price: 279000,
    status: 'preorder',
    color: 'Hitam',
    silhouette: 'coupe',
  },
  {
    id: 'countach-minigt',
    name: 'Lamborghini Countach',
    variant: 'LP5000 QV',
    brand: 'Mini GT',
    scale: '1:64',
    price: 199000,
    status: 'ready',
    color: 'Rosso',
    silhouette: 'wedge',
  },
  {
    id: 'nsx-rlc',
    name: 'Honda NSX Type R',
    variant: 'NA1',
    brand: 'Hot Wheels RLC',
    scale: '1:64',
    price: 750000,
    status: 'sold',
    color: 'Championship White',
    silhouette: 'wedge',
  },
  {
    id: 'rx7-tarmac',
    name: 'Mazda RX-7',
    variant: 'FD3S',
    brand: 'Tarmac Works',
    scale: '1:64',
    price: 259000,
    status: 'sold',
    color: 'Kuning',
    silhouette: 'coupe',
  },
  {
    id: 'datsun510-rlc',
    name: 'Datsun 510',
    variant: 'Wagon',
    brand: 'Hot Wheels RLC',
    scale: '1:64',
    price: 650000,
    status: 'sold',
    color: 'Biru',
    silhouette: 'classic',
  },
]

export const FEATURED_ID = 'r34-autoart'
