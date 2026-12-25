{
const $=i=>document.getElementById(i),rb=n=>Math.round(n).toLocaleString('id-ID');
// Persamaan 13 sampai 15: N terbanyak = D/2 dibulatkan ke bawah, N paling sedikit = maks(0, D-4)
const H=[2,3,4,5,6,7,8].map(d=>{const tum=Math.floor(d/2),seb=Math.max(0,d-T);return{d,tum,seb,s:tum-seb}});let pilih=4;
function gambar(){$('kol').innerHTML=H.map(h=>`<button data-d="${h.d}" class="${h.s?'':'nol'}" style="height:${Math.max(14,h.s/2*100)}%" aria-pressed="${h.d===pilih}" aria-label="${h.d} deal: ${h.s} konten selamat">${h.s}</button>`).join('');$('kolx').innerHTML=H.map(h=>`<span>${h.d}</span>`).join('');
  const h=H.find(x=>x.d===pilih);
  $('kolket').innerHTML=`<h3>${h.d} deal dalam 4 minggu</h3><div class="angka" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><b>${h.s}</b>konten selamat</div><div><b>${rb(h.s*M.pribadi)}</b>perkiraan interaksi</div></div><p>${h.s?`Kalau ditumpuk, ada ${h.tum} minggu yang penuh oleh dua deal. Kalau disebar, tinggal ${h.seb||'0'}.`:'Hampir semua minggu pasti penuh, jadi menyebar tidak menolong lagi. Di titik ini pertanyaannya bukan jadwal, tetapi apakah kamu sanggup menerima sebanyak ini.'}</p><p>Biaya iklan paling hemat: <b>Rp${rb(36000*h.d)}</b>, sama saja disebar atau ditumpuk.</p><p class="ibarat">${h.s?'Dua katering di hari yang sama berarti keluarga makan mi instan. Kalau beda hari, semua kebagian.':'Kalau katering datang setiap hari, dapurnya memang sudah penuh.'}</p>`}
$('kol').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pilih=+b.dataset.d;gambar();$('kol').querySelector('[aria-pressed=true]').focus()}});gambar();
// [dampak, sebelum dan sesudah, syarat, keyakinan]
$('dmp').innerHTML=[
['Konten pribadi tidak lagi jadi korban','Konten pribadi biasanya mengisi tempat yang tersisa. Dengan rencana, tempatnya dijaga sejak awal, sampai 2 konten per 4 minggu pada kasus 4 deal.','Brand memberi jendela yang bisa digeser, dan batas 2 reel berlaku untuk semua jenis konten.','Tinggi'],
['Punya alasan saat menawar tanggal','Daripada menjawab “bisa” lalu menyesal, kamu bisa menunjukkan minggu mana yang kosong dan menawarkan pengganti.','Kalender dibuka sebelum membalas pesan brand.','Sedang'],
['Biaya iklan ketahuan sejak awal','Kalikan jumlah deal dengan Rp36.000 untuk biaya paling hemat. Empat deal berarti Rp144.000, jadi bisa dimasukkan saat membicarakan budget.','Tarif harian tidak berubah. Pengaruh hari kedua masih perlu diuji.','Tinggi untuk biaya, rendah untuk hasil iklan'],
['Beban kerja lebih rata','Tidak ada minggu dengan dua kerja sama sementara minggu berikutnya kosong. Rencana juga tidak pernah meminta lebih dari dua reel.','Jumlah deal tidak lebih dari 4 dalam 4 minggu.','Sedang'],
['Tahu kapan perlu menambah produksi','Reel ketiga hanya berguna di minggu yang sudah penuh dan masih ada konten antre. Di minggu lain, tenaganya lebih baik disimpan.','Fee-nya sepadan. Model tidak punya data fee.','Tinggi untuk aturannya, belum diketahui untuk untungnya'],
['Catatan berubah menjadi bekal','Dari tulisan seadanya di Notes menjadi data yang bisa menjawab pertanyaan bulan depan, dan bisa ditunjukkan ke calon brand.','Dicatat setiap kali reel tayang, bukan hanya saat hasilnya bagus.','Sedang']
].map(d=>`<div class="dmp"><h3>${d[0]}</h3><div><p>${d[1]}</p><p class="yk" style="margin-top:6px">Keyakinan: ${d[3].toLowerCase()}</p></div><p><b>Syaratnya:</b> ${d[2]}</p></div>`).join('');
}
