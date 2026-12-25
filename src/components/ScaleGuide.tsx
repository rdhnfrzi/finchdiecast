import { CarSilhouette } from './CarSilhouette'

/*
 * Perbandingan ukuran berdasarkan panjang Porsche 911 GT3 RS (992) asli: 4.572 mm.
 * 4.572 / 64 = 71,4 mm  dan  4.572 / 18 = 254 mm.
 */
const REAL_MM = 4572
const RULER_CM = 30
const MODELS = [
  { scale: '1:64', mm: REAL_MM / 64, note: 'Muat di telapak tangan. Enak dikoleksi banyak dan dipajang berjajar di rak akrilik.' },
  { scale: '1:18', mm: REAL_MM / 18, note: 'Detail bodi, velg dan interior jauh lebih kelihatan. Cocok jadi pajangan utama.' },
]

const cm = (mm: number) => (mm / 10).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export function ScaleGuide() {
  return (
    <section id="skala" aria-labelledby="skala-title" className="bg-night text-on-night">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:py-28">
        <div className="max-w-[40rem]">
          <h2 id="skala-title" className="section-title">
            Seberapa besar 1:64 dan 1:18
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-on-night-2">
            Porsche 911 GT3 RS asli panjangnya 4,57 meter. Begini ukurannya setelah diperkecil, digambar sesuai proporsi di atas penggaris 30 cm.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-12">
          {MODELS.map((m) => (
            <div key={m.scale} className="grid gap-5 md:grid-cols-[minmax(0,1fr)_16rem] md:items-end md:gap-10">
              <div>
                <div className="relative" style={{ width: `${(m.mm / 10 / RULER_CM) * 100}%` }}>
                  <CarSilhouette variant="coupe" tight tone="light" className="block w-full" />
                </div>
                <Ruler />
              </div>
              <div>
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-[15px] text-on-night-2">{m.scale}</span>
                  <span className="text-[32px] font-medium tabular-nums leading-none">± {cm(m.mm)} cm</span>
                </p>
                <p className="mt-3 text-[15px] leading-[1.55] text-on-night-2">{m.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ruler() {
  const ticks = Array.from({ length: RULER_CM + 1 }, (_, i) => i)
  return (
    <div className="relative mt-3 h-8 border-t border-on-night/40" aria-hidden="true">
      {ticks.map((i) => (
        <span
          key={i}
          className="absolute top-0 w-px bg-on-night/40"
          style={{ left: `${(i / RULER_CM) * 100}%`, height: i % 5 === 0 ? 12 : 6 }}
        />
      ))}
      {ticks
        .filter((i) => i % 10 === 0)
        .map((i) => (
          <span
            key={`l${i}`}
            className="absolute top-3.5 font-mono text-[11px] text-on-night-2"
            style={{ left: `${(i / RULER_CM) * 100}%`, transform: i === 0 ? 'none' : i === RULER_CM ? 'translateX(-100%)' : 'translateX(-50%)' }}
          >
            {i} cm
          </span>
        ))}
    </div>
  )
}
