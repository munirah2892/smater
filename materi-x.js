// Materi interaktif kelas X. Berkas ini hanya memuat kelas X, jadi aman diganti tanpa menyentuh kelas lain.
//
// Satu materi = satu bagian  'KODE': { html: () => ..., pasang() { ... } }
//   KODE    harus sama dengan kode materi di server, misalnya X-TRI-01.
//   html    isi tab Materi. pasang() dijalankan setelah html tampil, untuk tombol dan gambar (boleh tidak ada).
// Alat yang tersedia:
//   bag(judul, isi)                 satu kotak bagian
//   mat('teks $rumus$')             teks dengan rumus KaTeX
//   langkah([...])                  contoh soal yang dibuka langkah demi langkah
//   cek(soal, [pilihan], nomorBenar mulai 0, alasan)   cek pemahaman
//   chip([[nilai, tulisan], ...], nama)   tombol pilihan, geser(id, label, min, maks, awal, langkah)   penggeser
//   tx, ga   tulisan dan garis di gambar SVG. MRH, BRU, HIJ, NV   warna merah, biru, hijau, hitam
// Soal latihan dan tes TIDAK ditulis di sini. Soal dan kuncinya disimpan di server lewat halaman admin.
(window.MATERI ||= {}).X = ({$,app,mat,bag,cek,langkah,chip,geser,rad,nk,tx,ga,MRH,BRU,HIJ,NV}) => {
function segitiga(t,u,f,sisi){ const H=236*u,x=70,y=258,X=x+H*Math.cos(rad(t)),Y=y-H*Math.sin(rad(t)),A=f=='A',d=A?MRH:BRU,s=A?BRU:MRH;
  const r=30,ar=A?`M${x+r},${y}A${r},${r} 0 0 0 ${x+r*Math.cos(rad(t))},${y-r*Math.sin(rad(t))}L${x},${y}z`:`M${X},${Y+r}A${r},${r} 0 0 1 ${X-r*Math.cos(rad(t))},${Y+r*Math.sin(rad(t))}L${X},${Y}z`;
  return `<path d="M${x},${y}H${X}V${Y}z" fill="#edf3ff"/><path d="${ar}" fill="#ffd43a" stroke="${NV}" stroke-width="2.5"/><path d="M${X-17},${y}v-17h17" fill="none" stroke="${NV}" stroke-width="2.5"/>${ga(x,y,X,y,s)}${ga(X,y,X,Y,d)}${ga(x,y,X,Y,HIJ)}
  ${tx(x-18,y+8,'A')}${tx(X+15,y+20,'B')}${tx(X+6,Y-13,'C')}${tx((x+X)/2,y+27,sisi[1],s)}${tx(X+14,(y+Y)/2+6,sisi[0],d,17,'start')}${tx((x+X)/2-13,(y+Y)/2-13,sisi[2],HIJ,17,'end')}`}
return {
'X-TRI-01':{ html:()=>
 bag('Kenali tiga sisinya',`<p>Nama sisi segitiga siku-siku bergantung pada sudut yang kita perhatikan. Pilih sudutnya, lalu lihat sisi mana yang bertukar nama.</p><div style="margin:14px 0">${chip([['A','Lihat dari sudut A'],['C','Lihat dari sudut C']],'sd')}</div><svg id="s1" class="gbr" viewBox="0 75 400 220" role="img" aria-label="Segitiga siku-siku ABC dengan nama sisi"></svg><ul class="ttk"><li><span><b style="color:${MRH}">Depan</b>: sisi di hadapan sudut.</span></li><li><span><b style="color:${BRU}">Samping</b>: sisi di dekat sudut, tetapi bukan sisi miring.</span></li><li><span><b style="color:${HIJ}">Miring</b>: sisi terpanjang, selalu di hadapan sudut siku-siku.</span></li></ul>`)
 +bag('Tiga perbandingan',`<div class="g3 tiga"><div>${mat('$\\sin\\alpha=\\frac{\\text{depan}}{\\text{miring}}$')}<small>sin-de-mi</small></div><div>${mat('$\\cos\\alpha=\\frac{\\text{samping}}{\\text{miring}}$')}<small>cos-sa-mi</small></div><div>${mat('$\\tan\\alpha=\\frac{\\text{depan}}{\\text{samping}}$')}<small>tan-de-sa</small></div></div>`)
 +bag('Coba geser',`<p>Ubah ukuran segitiganya. Apakah nilai sin, cos, dan tan ikut berubah? Setelah itu, ubah besar sudutnya.</p><svg id="s2" class="gbr" viewBox="0 15 400 280" role="img" aria-label="Segitiga yang sudut dan ukurannya dapat diubah"></svg>${geser('gu','Ukuran',4,10,9)}${geser('gt','Sudut A',15,70,37)}<div class="g3 tiga" id="n2" aria-live="polite"></div><div class="simp">Ukuran segitiga tidak mengubah perbandingannya. Yang mengubah nilai sin, cos, dan tan hanya besar sudutnya.</div>`)
 +bag('Contoh',`<p>${mat('Segitiga $ABC$ siku-siku di $B$ dengan $AB=12$ cm dan $BC=5$ cm. Tentukan $\\sin A$, $\\cos A$, dan $\\tan A$.')}</p>${langkah(['Cari sisi miring dengan Teorema Pythagoras. $\\begin{aligned}AC&=\\sqrt{12^2+5^2}\\\\&=\\sqrt{169}\\\\&=13\\text{ cm}\\end{aligned}$','Dari sudut $A$, sisi depannya $BC=5$ dan sisi sampingnya $AB=12$.','$\\begin{aligned}\\sin A&=\\frac{5}{13}\\\\\\cos A&=\\frac{12}{13}\\\\\\tan A&=\\frac{5}{12}\\end{aligned}$'])}`)
 +bag('Cek pemahaman',cek('Pada segitiga ABC yang siku-siku di B, sisi manakah yang berada di depan sudut C?',['AB','BC','AC'],0,'Sudut C berhadapan dengan sisi AB.')+cek('Sisi segitiga 3, 4, dan 5. Berapa cos sudut di antara sisi 4 dan sisi 5?',['$\\frac{3}{5}$','$\\frac{4}{5}$','$\\frac{3}{4}$'],1,'Sisi 4 di dekat sudut itu, dan sisi miringnya 5.')+cek('Raka menghitung sin sebuah sudut dan mendapat 1,2. Apa kesimpulannya?',['Benar kalau segitiganya besar','Pasti keliru'],1,'Sisi miring selalu terpanjang, jadi sin tidak mungkin lebih dari 1.')),
 pasang(){ const a=f=>{$('#s1').innerHTML=segitiga(37,1,f,f=='A'?['depan','samping','miring']:['samping','depan','miring'])};a('A');
  app.querySelectorAll('[data-sd]').forEach(b=>b.addEventListener('click',()=>{app.querySelectorAll('[data-sd]').forEach(x=>{x.classList.toggle('pil',x==b);x.setAttribute('aria-pressed',x==b)});a(b.dataset.sd)}));
  const g=()=>{const t=+$('#gt').value,u=+$('#gu').value,d=u*Math.sin(rad(t)),s=u*Math.cos(rad(t));$('#gto').textContent=t+'°';$('#guo').textContent='sisi miring '+u+' cm';$('#s2').innerHTML=segitiga(t,u/10,'A',[nk(d)+' cm',nk(s)+' cm',u+' cm']);
   $('#n2').innerHTML=[['sin',d,u,d/u],['cos',s,u,s/u],['tan',d,s,d/s]].map(([n,p,q,h])=>`<div><small>${n} ${t}°</small><span>${nk(p)} : ${nk(q)}</span><strong>${nk(h)}</strong></div>`).join('')};
  $('#gt').oninput=$('#gu').oninput=g;g() }}
};
};
