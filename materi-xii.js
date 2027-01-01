// Materi interaktif kelas XII. Berkas ini hanya memuat kelas XII, jadi aman diganti tanpa menyentuh kelas lain.
//
// Satu materi = satu bagian  'KODE': { html: () => ..., pasang() { ... } }
//   KODE    harus sama dengan kode materi di server.
//   html    isi tab Materi. pasang() dijalankan setelah html tampil, untuk tombol dan gambar (boleh tidak ada).
// Alat yang tersedia:
//   bag(judul, isi)                 satu kotak bagian
//   mat('teks $rumus$')             teks dengan rumus KaTeX
//   langkah([...])                  contoh soal yang dibuka langkah demi langkah
//   cek(soal, [pilihan], nomorBenar mulai 0, alasan)   cek pemahaman
//   chip([[nilai, tulisan], ...], nama)   tombol pilihan, geser(id, label, min, maks, awal, langkah)   penggeser
//   tx, ga   tulisan dan garis di gambar SVG. MRH, BRU, HIJ, NV   warna merah, biru, hijau, hitam
// Soal latihan dan tes TIDAK ditulis di sini. Soal dan kuncinya disimpan di server lewat halaman admin.
(window.MATERI ||= {}).XII = ({$,app,mat,bag,cek,langkah,chip,geser,rad,nk,tx,ga,MRH,BRU,HIJ,NV}) => {
return {

};
};
