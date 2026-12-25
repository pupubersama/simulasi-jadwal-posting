// Visual interaktif halaman modul. Hitungan memakai mesin.js, isi teks dari modul-data.js.
{
const $=i=>document.getElementById(i),rb=(n,d=0)=>n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}),rp=n=>'Rp'+rb(n);
const NM={brand:'Brand',visit:'Acara',pribadi:'Pribadi'},ASLI={...M};

// 1. Dapur: satu minggu
const dp={b:1,v:0};
function dapur(){
  for(const [id,k] of [['pb','b'],['pv','v']]){$(id).querySelectorAll('button').forEach(b=>b.remove());$(id).insertAdjacentHTML('beforeend',[0,1,2].map(n=>`<button data-k="${k}" data-n="${n}" aria-pressed="${dp[k]===n}">${n}</button>`).join(''))}
  const b=dp.b,v=Math.min(dp.v,2-b),p=dp.v?0:Math.min(1,2-b),isi=[...Array(b).fill('brand'),...Array(v).fill('visit'),...Array(p).fill('pribadi')];
  const z=b*M.brand+v*M.visit+p*M.pribadi,suku=[b&&`${b} × 1.828,2`,v&&`${v} × 746,7`,p&&`${p} × 1.601`].filter(Boolean).join(' + ');
  const gug=[];if(dp.v>v)gug.push(`${dp.v-v} reel acara tidak kebagian tungku.`);if(b===2&&!dp.v)gug.push('Masakan rumah tidak kebagian tungku.');if(dp.v&&b<2)gug.push('Konten pribadi libur karena minggu ini ada acara.');
  if(isi.length<2)gug.push('Masih ada satu tungku kosong. Boleh untuk istirahat.');
  $('tungku').innerHTML=`<div class="kompor">${[0,1].map(i=>isi[i]?`<div class="sl ${isi[i]}">${NM[isi[i]]}</div>`:'<div class="sl no">kosong</div>').join('')}</div><p class="hitung">Z = ${suku} = ${rb(z)}</p><p>${gug.join(' ')||'Dua tungku terpakai, dan tidak ada yang tergeser.'}</p>`}
for(const id of ['pb','pv'])$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dp[b.dataset.k]=+b.dataset.n;dapur();$(id).querySelector(`[data-n="${b.dataset.n}"]`).focus()});
dapur();

// 2. Peta sistem
const tb=(k,id='')=>`<button data-p="${k}" ${id?`id="${id}"`:''}>${PETA[k][0]}</button>`;
$('peta').innerHTML=`<small>Lingkungan: tidak bisa kamu atur</small><div class="env">${tb('brand')}${tb('acara')}</div><div class="pn">↓</div><div class="dlm"><small>Sistem: bisa kamu atur</small>${tb('rencana')}<div class="pn">↓</div>${tb('tayang')}<div class="pn">↓</div>${tb('catat')}${tb('balik','bk')}</div><div class="pn">↕</div><div class="env t">${tb('audiens')}${tb('ig')}${tb('lain')}</div>`;
function peta(k){$('peta').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));const p=PETA[k];$('petaket').innerHTML=`<small>${p[1]}</small><h3>${p[0]}</h3><p>${p[2]}</p><p class="ibarat">${p[3]}</p>`}
$('peta').addEventListener('click',e=>{const b=e.target.closest('button');if(b)peta(b.dataset.p)});peta('rencana');

// 3. Parameter dan 8. Peta keilmuan: daftar dengan saringan
function saring(el,opsi,gambar,awal){const g=k=>{$(el).innerHTML=Object.entries(opsi).map(([a,b])=>`<button data-s="${a}" aria-pressed="${a===k}">${b}</button>`).join('');gambar(k)};$(el).addEventListener('click',e=>{const b=e.target.closest('button');if(b){g(b.dataset.s);$(el).querySelector('[aria-pressed=true]').focus()}});g(awal)}
saring('psar',{semua:'Semua',p:'Parameter',v:'Variabel keputusan',h:'Hasil'},k=>{$('plist').innerHTML=Object.keys(JENIS).filter(j=>k==='semua'||k===j).map(j=>`<h2>${JENIS[j]}</h2>`+PAR.filter(r=>r[0]===j).map(r=>`<div class="par ${j}"><div class="sim">${r[1]}</div><div><h3>${r[2]}</h3><p class="nl">${r[3]}</p></div><div><p>${r[4]}</p><p><b>Ibaratnya:</b> ${r[5]}</p></div><div><p class="s">${r[6]}</p><p><b>Kalau berubah:</b> ${r[7]}</p></div></div>`).join('')).join('')},'p');
saring('isar',{semua:'Semua',...BID,tidak:'Yang tidak dipakai'},k=>{$('ilist').innerHTML=Object.keys(BID).map(b=>{const r=ILMU.filter(x=>x[0]===b&&(k==='semua'||k===b||(k==='tidak'&&!x[1])));return r.length?`<h2>${BID[b]}</h2>`+r.map(x=>`<div class="il"><div><h3>${x[2]}</h3><span class="st ${x[1]?'':'x'}">${x[1]?'Dipakai':'Tidak dipakai'}</span></div><p>${x[3]}</p><p><b>Ibaratnya:</b> ${x[4]}</p></div>`).join(''):''}).join('')},'semua');

// 5. Branch-and-bound pada bulan contoh. Batas atas = deal yang sudah ditempatkan + isian terbaik untuk tempat sisanya.
const PIL=[[1],[1,2],[2,3],[3,4]],HU='ABCD';
function batas(c){let z=4*M.brand;for(let t=1;t<=4;t++)if(c[t-1]<2)z+=t===3?M.visit:M.pribadi;return z}
const SIM=[],buat=(lv,c,ortu,jejak)=>{PIL[lv].forEach(t=>{const d=[...c];d[t-1]++;const n={id:SIM.length,lv,t,ub:batas(d),ortu,anak:[],jejak:[...jejak,t]};SIM.push(n);if(ortu!==null)SIM[ortu].anak.push(n.id);if(lv<3)buat(lv+1,d,n.id,n.jejak)})};
buat(0,[0,0,0,0],null,[]);
let baris=0;const letak=n=>{if(!n.anak.length)n.y=baris++;else{n.anak.forEach(i=>letak(SIM[i]));n.y=n.anak.reduce((s,i)=>s+SIM[i].y,0)/n.anak.length}};letak(SIM[0]);
// urutan langkah: masuk ke cabang dengan batas tertinggi dulu
const LG=[];{let inc=-1;const nama=n=>`Brand ${HU[n.lv]} di minggu ${n.t}`;const semua=n=>[n.id,...n.anak.flatMap(i=>semua(SIM[i]))];
  const buka=n=>{if(n.lv===3){inc=n.ub;LG.push({st:{[n.id]:'best'},j:'Jadwal lengkap pertama ditemukan',t:`${nama(n)}. Jadwalnya A, B, C, D di minggu ${n.jejak.join(', ')}, dengan nilai ${rb(n.ub)}. Simpan sebagai yang terbaik sejauh ini.`});return}
    LG.push({st:Object.fromEntries([[n.id,'buka'],...n.anak.map(i=>[i,'cek'])]),j:nama(n),t:`Cabang berikutnya: ${n.anak.map(i=>`Brand ${HU[n.lv+1]} di minggu ${SIM[i].t} (paling tinggi ${rb(SIM[i].ub)})`).join(' atau ')}. Masuk ke yang batasnya paling tinggi dulu.`});
    [...n.anak].sort((a,b)=>SIM[b].ub-SIM[a].ub).forEach(i=>{const s=SIM[i];if(s.ub<=inc+1e-6)LG.push({st:Object.fromEntries(semua(s).map(k=>[k,'potong'])),j:`Potong cabang ${nama(s)}`,t:`Paling tinggi hanya ${rb(s.ub)}, tidak mungkin mengalahkan ${rb(inc)}. ${s.anak.length?'Semua jadwal di bawahnya tidak perlu diperiksa.':'Jadwal ini gugur.'}`});else buka(s)})};
  buka(SIM[0]);const lengkap=SIM.filter(n=>n.lv===3&&LG.some(l=>l.st[n.id]==='best'||l.st[n.id]==='cek')).length;
  LG.push({st:{},j:'Selesai',t:`Hanya ${lengkap} dari 8 jadwal lengkap yang sempat dihitung nilainya, dan jawabannya dijamin terbaik. Pada masalah sekecil ini hematnya tidak terasa. Pada masalah besar, cabang yang dipotong bisa menghemat waktu sangat banyak.`})}
let lg=0;
function pohon(){const stt={};LG.slice(0,lg).forEach(l=>Object.assign(stt,l.st));const X=l=>6+l*86,Y=n=>30+n.y*44,W=74;
  const gaya={buka:['var(--ink)','var(--btt)'],best:['var(--pr)','#08221c'],cek:['var(--pap)','var(--ink)'],potong:['none','var(--mut)'],'':['none','var(--mut)']};
  $('pohon').innerHTML=`<svg viewBox="0 0 346 ${36+8*44}" role="img" aria-label="Pohon branch-and-bound">${[...HU].map((h,l)=>`<text x="${X(l)+W/2}" y="16" text-anchor="middle">Brand ${h}</text>`).join('')}${SIM.map(n=>n.ortu===null?'':`<path d="M${X(n.lv-1)+W} ${Y(SIM[n.ortu])+17}C${X(n.lv)-6} ${Y(SIM[n.ortu])+17} ${X(n.lv-1)+W+6} ${Y(n)+17} ${X(n.lv)} ${Y(n)+17}" fill="none" stroke="var(--mut)" stroke-width="${stt[n.id]&&stt[n.id]!=='potong'?2.5:1}" ${stt[n.id]==='potong'?'stroke-dasharray="3 4"':''}/>`).join('')}${SIM.map(n=>{const s=stt[n.id]||'',[f,c]=gaya[s];return `<g><rect x="${X(n.lv)}" y="${Y(n)}" width="${W}" height="36" rx="9" fill="${f}" stroke="${s==='potong'?'var(--bad)':'var(--ink)'}" stroke-width="${s?1.6:.7}" ${s==='potong'||!s?'stroke-dasharray="4 4"':''}/><text x="${X(n.lv)+W/2}" y="${Y(n)+(s?15:22)}" text-anchor="middle" style="fill:${c}">Minggu ${n.t}</text>${s?`<text x="${X(n.lv)+W/2}" y="${Y(n)+30}" text-anchor="middle" style="fill:${s==='potong'?'var(--bad)':c}">${s==='potong'?'dipotong':(s==='best'?'':'≤ ')+rb(n.ub)}</text>`:''}</g>`}).join('')}</svg>`;
  const l=LG[lg-1];$('bbket').innerHTML=l?`<small>Langkah ${lg} dari ${LG.length}</small><h3>${l.j}</h3><p>${l.t}</p>`:'<h3>Pohon keputusan</h3><p>Setiap kotak adalah satu pilihan minggu. Angka di dalamnya adalah nilai tertinggi yang masih mungkin dicapai dari cabang itu. Tekan “Langkah berikutnya”.</p>';
  $('bbn').disabled=lg>=LG.length}
$('bbn').onclick=()=>{lg++;pohon()};$('bbu').onclick=()=>{lg=0;pohon()};lg=1;pohon();

// 6. Laboratorium sensitivitas
const BD=[[1],[1,2],[2,3],[3,4]],BV=[[3]],dasar=hitung(BD,BV).x.join();
function lab(){const K=+$('lk').value,p=+$('lp').value,v=+$('lv').value,g=+$('lg').value,atur=!$('lr').checked;
  $('ok').textContent=K+' reel';$('op').textContent=rb(p);$('ov').textContent=rb(v);$('og').textContent=rp(g);
  M.pribadi=p===1601?ASLI.pribadi:p;M.visit=v===747?ASLI.visit:v;const s=hitung(BD,BV,K,atur);Object.assign(M,ASLI);
  const w=[1,2,3,4].map(t=>[...s.x.flatMap((q,j)=>q===t?[['brand','Brand '+HU[j]]]:[]),...s.z.flatMap(q=>q===t?[['visit','Acara']]:[]),...(s.y[t-1]?[['pribadi','Pribadi']]:[])]);
  const sama=s.x.join()===dasar;let t=[sama?'<b>Minggu tayang keempat deal tidak berubah.</b>':'<b>Minggu tayang deal berubah.</b>'];
  if(K===1)t.push('Dengan satu tempat, semua tempat habis untuk brand. Acara dan konten pribadi tidak tayang sama sekali.');
  else if(!atur&&K===2)t.push(p>v?'Setelah aturannya dilonggarkan, konten pribadi menggantikan acara karena nilainya lebih tinggi.':p<v?'Acara tetap dipilih karena sekarang nilainya lebih tinggi.':'Nilai keduanya sama, jadi pilihannya bebas.');
  else if(K===3&&!atur)t.push('Di minggu 3, tempat ketiga terpakai karena konten pribadi sekarang boleh menemani acara.');
  else if(K===3)t.push('Tempat ketiga menganggur, karena belum ada konten lain yang antre.');
  if(p===0&&K>1)t.push('Kalau konten pribadi tidak mendapat interaksi, saran menyebar deal kehilangan sebagian besar alasannya.');
  if(g!==36000)t.push('Tarif iklan hanya mengubah biaya, bukan jadwal.');
  $('labout').innerHTML=`<div class="cal"><div class="wk">${w.map((l,i)=>`<div><span><b>Minggu ${i+1}</b></span>${[...Array(K).keys()].map(k=>l[k]?`<div class="sl ${l[k][0]}">${l[k][1]}</div>`:'<div class="sl no">kosong</div>').join('')}</div>`).join('')}</div><div class="fig"><div><b>${rb(s.Z)}</b>interaksi</div><div><b>${rp(4*g)}</b>iklan paling hemat</div></div></div><p style="margin-top:22px">${t.join(' ')}</p>`}
$('lab').addEventListener('input',lab);$('lu').onclick=()=>{$('lk').value=2;$('lp').value=1601;$('lv').value=747;$('lg').value=36000;$('lr').checked=false;lab()};lab();

// 7. Salin kode
document.querySelectorAll('.kd button').forEach(b=>b.onclick=async()=>{const p=b.parentElement.querySelector('pre');try{await navigator.clipboard.writeText(p.textContent);b.textContent='Tersalin';setTimeout(()=>b.textContent='Salin',1500)}catch(e){getSelection().selectAllChildren(p)}});

// 9. Kuis
let jw=[];
function kuis(){$('soal').innerHTML=KUIS.map((q,i)=>`<div class="q"><h3>${i+1}. ${q[0]}</h3><div class="op">${q[1].map((o,k)=>`<button data-q="${i}" data-o="${k}" ${jw[i]!==undefined?'disabled':''} class="${jw[i]===undefined?'':k===q[2]?'bn':k===jw[i]?'sl2':''}">${o}${jw[i]!==undefined&&k===q[2]?' (benar)':jw[i]===k?' (jawabanmu)':''}</button>`).join('')}</div>${jw[i]!==undefined?`<p>${jw[i]===q[2]?'<b>Benar.</b>':'<b>Belum tepat.</b>'} ${q[3]}</p>`:''}</div>`).join('');
  const n=jw.filter(x=>x!==undefined).length,b=KUIS.filter((q,i)=>jw[i]===q[2]).length;$('skor').textContent=n?`${b} benar dari ${n} yang dijawab`:''}
$('soal').addEventListener('click',e=>{const b=e.target.closest('button');if(b){jw[+b.dataset.q]=+b.dataset.o;kuis()}});$('kul').onclick=()=>{jw=[];kuis()};kuis();
}
