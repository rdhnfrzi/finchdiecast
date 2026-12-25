import { useState } from 'react'
import { About } from './components/About'
import { Catalog } from './components/Catalog'
import { ClosingCta, Footer } from './components/ClosingCta'
import { Faq } from './components/Faq'
import { Hero } from './components/Hero'
import { HowToOrder } from './components/HowToOrder'
import { Navbar } from './components/Navbar'
import { Portfolio } from './components/Portfolio'
import { ProductDialog } from './components/ProductDialog'
import { ScaleGuide } from './components/ScaleGuide'
import { FEATURED_ID, PRODUCTS, type Product } from './data/products'
import { useCatalogFilters } from './lib/useCatalogFilters'

const featured = PRODUCTS.find((p) => p.id === FEATURED_ID) ?? PRODUCTS[0]
const sold = PRODUCTS.filter((p) => p.status === 'sold')

export default function App() {
  const [selected, setSelected] = useState<Product | null>(null)
  const { filters, update, reset, results, counts } = useCatalogFilters()

  const showAllSold = () => {
    update({ status: 'sold', scale: 'all', brand: 'all' })
    document.getElementById('katalog')?.scrollIntoView()
  }

  return (
    <>
      <a
        href="#katalog"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Langsung ke katalog
      </a>
      <Navbar />
      <main>
        <Hero featured={featured} onOpen={setSelected} />
        <Catalog filters={filters} results={results} counts={counts} onChange={update} onReset={reset} onOpen={setSelected} />
        <Portfolio sold={sold} onShowAllSold={showAllSold} />
        <ScaleGuide />
        <HowToOrder />
        <About />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </>
  )
}
