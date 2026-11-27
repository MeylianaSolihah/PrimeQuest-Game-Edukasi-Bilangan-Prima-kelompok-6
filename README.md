# PrimeQuest

Game edukasi berbasis web untuk membantu siswa SMP mempelajari bilangan prima, faktor, Saringan Eratosthenes, dan faktorisasi prima melalui petualangan enam level.

## Menjalankan di VS Code

1. Ekstrak ZIP ini.
2. Buka folder `PrimeQuest` melalui VS Code (**File → Open Folder**).
3. Pastikan Node.js sudah terpasang.
4. Buka terminal VS Code, lalu jalankan:

```bash
npm install
npm run dev
```

5. Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Membuat versi produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist`.

## Struktur

- `src/main.js` — navigasi, level, dan interaksi game.
- `src/style.css` — desain responsif.
- `src/data/levels.js` — materi dan tantangan.
- `src/logic/math.js` — fungsi teori bilangan.

## Catatan

Progres disimpan di Local Storage browser pada perangkat yang digunakan. Versi ini merupakan prototipe edukasional; skor dan progres tidak tersinkron otomatis antarperangkat.
