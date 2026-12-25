import { BadgeCheck, Package, Users } from 'lucide-react'

const POINTS = [
  {
    icon: BadgeCheck,
    title: 'Kondisi mint dan segel',
    text: 'Item ready stock dijual dalam kondisi mint dan masih segel. Kalau ada catatan kondisi di box atau blister, kami foto dan infokan sebelum kamu bayar.',
  },
  {
    icon: Package,
    title: 'Packing aman',
    text: 'Box dan blister dilapis bubble wrap, lalu masuk kardus tebal supaya sudutnya tetap rapi sampai di tanganmu.',
  },
  {
    icon: Users,
    title: 'Komunitas kolektor',
    text: 'Kami ngobrol bareng sesama kolektor soal casting, varian dan rilis baru. Mau tanya-tanya dulu sebelum beli juga boleh.',
  },
]

export function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="border-t border-ink/8">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:py-24">
        <div>
          <h2 id="tentang-title" className="section-title">
            Tentang FinchDiecast
          </h2>
          <p className="mt-4 max-w-[30rem] text-[17px] leading-[1.6] text-ink-2">
            Toko diecast dari kolektor, untuk kolektor. Kami jual model yang kami sendiri mau pajang di rak.
          </p>
        </div>

        <dl className="flex flex-col">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="grid gap-2 border-t border-ink/12 py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8 last:border-b">
              <dt className="flex items-center gap-2.5 text-[17px] font-medium">
                <Icon className="size-[18px] shrink-0 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
                {title}
              </dt>
              <dd className="max-w-[38rem] text-[15px] leading-[1.6] text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
