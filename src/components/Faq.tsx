import { Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'Bedanya Ready Stock dan Pre-Order apa?',
    a: 'Ready Stock berarti barang sudah ada di tangan kami dan bisa langsung dikirim setelah pembayaran. Pre-Order berarti kamu booking dulu sebelum barang datang. Besaran DP dan estimasi kedatangan kami infokan per item lewat chat.',
  },
  {
    q: 'Item yang sold out masih bisa dicari?',
    a: 'Bisa ditanyakan. Buka item di bagian Sold Out, tekan Tanya unit serupa, dan pesan WhatsApp akan terisi nama itemnya. Kami cek dan kabari kalau ketemu.',
  },
  {
    q: 'Harga di katalog sudah termasuk ongkir?',
    a: 'Belum. Ongkir dihitung sesuai kota tujuan dan kami kirim bersama total harga saat konfirmasi di chat.',
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-ink/8">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-24">
        <h2 id="faq-title" className="section-title">
          Yang sering ditanyakan
        </h2>
        <div className="flex flex-col">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-t border-ink/12 last:border-b">
              <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-[17px] font-medium">
                {f.q}
                <Plus className="faq-icon size-[18px] shrink-0 text-ink-3 transition-transform duration-200 ease-(--ease-out)" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p className="max-w-[40rem] pb-6 text-[15px] leading-[1.6] text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
