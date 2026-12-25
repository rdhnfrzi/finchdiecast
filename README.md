# FinchDiecast

Landing page portofolio dan katalog diecast. React + TypeScript + Tailwind CSS (Vite).

```powershell
npm.cmd install
npm.cmd run dev      # http://localhost:5173
npm.cmd run build    # hasil di dist/
```

## Sebelum dipublikasikan

1. **Nomor WhatsApp**: ganti `WA_NUMBER` di `src/lib/whatsapp.ts` (format `62812...`, tanpa + dan spasi).
2. **Data produk**: semua item, harga, warna dan status di `src/data/products.ts` masih contoh. Ganti dengan stok asli.
3. **Foto**: taruh foto di `public/foto/`, lalu isi `image: '/foto/nama-file.jpg'` pada item terkait. Selama kosong, tampil slot foto dengan siluet mobil. Rasio yang dipakai 4:3 (katalog, hero) dan 16:10 (portofolio).
4. **Copy kebijakan toko**: cek teks di `About.tsx`, `HowToOrder.tsx` dan `Faq.tsx` (packing, ongkir, DP pre-order) supaya sesuai cara kerja toko.

Filter katalog tersimpan di URL, contoh `/?status=preorder&skala=1-64&merk=Mini+GT`.

Font Figtree berlisensi SIL Open Font License (`src/fonts/OFL.txt`).
