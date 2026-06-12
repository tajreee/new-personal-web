# Personal Web — Dashboard gaya sosial media

Situs personal bergaya LinkedIn/sosial media: sidebar profil di kiri (banner, avatar, navigasi), feed konten di tengah, dan widget di kanan. Halaman utama berupa **dashboard** dengan grafik pengunjung dan feed aktivitas GitHub.

Tema: gelap elegan + aksen merah (`#E24B4A`), flat design.

## Menjalankan

```bash
npm install      # sekali saja
npm run dev      # mode pengembangan → http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
```

## Menyesuaikan (mulai dari sini)

Hampir semua data ada di satu file: **`config/profile.ts`**.

- `name`, `headline`, `location`, `bio`, `status`
- **`github`** — username GitHub Anda. Ini yang menggerakkan feed & statistik realtime di dashboard. **Ganti dengan milik Anda.**
- `socials` — tautan GitHub, LinkedIn, X, email
- `skills` — daftar tech stack (tampil sebagai badge)
- `experience` — timeline pengalaman (halaman Tentang)
- `projects` — daftar proyek (halaman Proyek)

Gambar `banner` & `avatar` ada di folder `public/` (saat ini placeholder SVG — ganti dengan milik Anda).

## Struktur

```
app/            Halaman: / (dashboard), /about, /projects, /contact
components/
  shell/        AppShell 3 kolom, sidebar profil, nav, mobile drawer, right rail
  dashboard/    StatCard, VisitorChart, GitHubFeed, ReferrerList
  widgets/      Widget right rail (GitHub, tech stack, status)
  projects/     ProjectCard
  contact/      ContactForm
  ui/           Primitives (Card, Badge, SectionHeader) + ikon brand
lib/
  github.ts          Helper GitHub public API (fetch saat load via SWR)
  analytics-mock.ts  Data pengunjung simulasi (lihat di bawah)
config/profile.ts    Sumber data tunggal
```

## Data pengunjung (analytics)

Saat ini memakai **data simulasi** dari `lib/analytics-mock.ts`. Strukturnya dipisah lewat interface `AnalyticsSource`, jadi untuk memakai data nyata nanti (Vercel Analytics / Umami / Plausible / counter sendiri) cukup ganti implementasi di file itu tanpa menyentuh komponen dashboard.

## Catatan

- Feed GitHub memakai API publik tanpa token (cukup untuk data publik; ada batas rate limit per IP). Jika username salah, feed menampilkan pesan error yang ramah.
- Tema warna mengikuti token di `app/globals.css` (`@theme`). Ubah di sana untuk menyetel palet.
