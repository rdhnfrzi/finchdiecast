const STEPS = [
  { title: 'Pilih item di katalog', text: 'Buka detail untuk cek merk, skala, warna dan status stok.' },
  { title: 'Tekan Order via WhatsApp', text: 'Pesan sudah terisi nama item dan harganya. Tinggal kirim.' },
  { title: 'Konfirmasi stok dan ongkir', text: 'Kami balas dengan total harga dan pilihan pengiriman ke kotamu.' },
  { title: 'Bayar, lalu barang dikirim', text: 'Setelah pembayaran masuk, item dipacking dan nomor resi kami kirim lewat chat.' },
]

export function HowToOrder() {
  return (
    <section id="cara-order" aria-labelledby="cara-order-title" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <h2 id="cara-order-title" className="section-title">
          Cara order
        </h2>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-ink/12 pt-5">
              <p className="flex items-baseline gap-3 text-[18px] font-medium leading-snug">
                <span className="font-mono text-[14px] tabular-nums text-ink-3">{i + 1}.</span>
                {s.title}
              </p>
              <p className="mt-2 pl-[26px] text-[15px] leading-[1.6] text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
