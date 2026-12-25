import { useEffect, useMemo, useState } from 'react'
import { PRODUCTS, type Scale, type Status } from '../data/products'

export type StatusFilter = Status | 'all'
export type ScaleFilter = Scale | 'all'

export interface Filters {
  status: StatusFilter
  scale: ScaleFilter
  brand: string
}

const STATUSES: StatusFilter[] = ['all', 'ready', 'preorder', 'sold']
const SCALES: ScaleFilter[] = ['all', '1:64', '1:18']
export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort((a, b) => a.localeCompare(b, 'id'))

/** Baca filter dari URL, supaya pilihan tetap ada saat halaman dibagikan atau dimuat ulang */
function readFromUrl(): Filters {
  const q = new URLSearchParams(window.location.search)
  const status = q.get('status') as StatusFilter | null
  const scale = (q.get('skala') ?? '').replace('-', ':') as ScaleFilter
  const brand = q.get('merk') ?? 'all'
  return {
    status: status && STATUSES.includes(status) ? status : 'all',
    scale: SCALES.includes(scale) ? scale : 'all',
    brand: BRANDS.includes(brand) ? brand : 'all',
  }
}

export function useCatalogFilters() {
  const [filters, setFilters] = useState<Filters>(readFromUrl)

  useEffect(() => {
    const url = new URL(window.location.href)
    const set = (key: string, value: string) => (value === 'all' ? url.searchParams.delete(key) : url.searchParams.set(key, value))
    set('status', filters.status)
    set('skala', filters.scale.replace(':', '-'))
    set('merk', filters.brand)
    window.history.replaceState(null, '', url)
  }, [filters])

  const matchesExceptStatus = useMemo(
    () => PRODUCTS.filter((p) => (filters.scale === 'all' || p.scale === filters.scale) && (filters.brand === 'all' || p.brand === filters.brand)),
    [filters.scale, filters.brand],
  )

  const results = useMemo(
    () => matchesExceptStatus.filter((p) => filters.status === 'all' || p.status === filters.status),
    [matchesExceptStatus, filters.status],
  )

  const counts = useMemo(() => {
    const c: Record<StatusFilter, number> = { all: matchesExceptStatus.length, ready: 0, preorder: 0, sold: 0 }
    for (const p of matchesExceptStatus) c[p.status] += 1
    return c
  }, [matchesExceptStatus])

  const update = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }))
  const reset = () => setFilters({ status: 'all', scale: 'all', brand: 'all' })

  return { filters, update, reset, results, counts }
}
