{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rb=n=>Math.round(n).toLocaleString('id-ID'),rp=n=>'Rp'+rb(n);
const BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],HR=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const tgl=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),beda=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pdk=d=>`${d.getDate()} ${BL[d.getMonth()]}`,rent=(a,b)=>beda(a,b)===0?`${HR[a.getDay()]} ${pdk(a)}`:`${HR[a.getDay()]} ${a.getMonth()===b.getMonth()?a.getDate():pdk(a)} s.d. ${HR[b.getDay()]} ${pdk(b)}`;
const NM={brand:'Brand',visit:'Acara',pribadi:'Pribadi'};
function kal(judul,mulai,isi,K,kaki=''){return `<div class="cal"><b>${esc(judul)}</b><div class="wk">${isi.map((s,t)=>{const a=plus(mulai,7*t),b=plus(a,6);return `<div><span><b>Minggu ${t+1}</b><br>${a.getMonth()===b.getMonth()?a.getDate():pdk(a)}–${pdk(b)}</span>${[...Array(Math.max(K,s.length)).keys()].map(i=>s[i]?`<div class="sl ${s[i].k}">${esc(s[i].n)}${s[i].d?`<small>${esc(s[i].d)}</small>`:''}</div>`:'<div class="sl no">kosong</div>').join('')}</div>`}).join('')}</div>${kaki}</div>`}

// ===== Cerita =====
const S0=new Date(2027,0,4);let st={i:0,p:[]};
// p: [minggu B, minggu C, 'acara'|'pribadi', 'isi'|'kosong', minggu D, hari iklan]
function susun(p,n){ // n = jumlah momen yang sudah terjadi
  const w=[[],[],[],[]],taruh=(t,k,nm)=>w[t-1].length<2&&w[t-1].push({k,n:nm});
  taruh(1,'brand','Brand A');if(p[0])taruh(p[0],'brand','Brand B');if(n>1&&p[1])taruh(p[1],'brand','Brand C');if(n>4&&p[4])taruh(p[4],'brand','Brand D');
  if(n>2&&p[2]==='acara')taruh(3,'visit','Acara');if(n>2&&p[2]==='pribadi')taruh(3,'pribadi','Pribadi');
  if(n>3&&p[3]==='isi')[1,2,3,4].forEach(t=>{if(t!==3)taruh(t,'pribadi','Pribadi')});
  return w}
const nilai=w=>w.flat().reduce((z,s)=>z+M[s.k],0);
// nilai sementara: sebelum momen 4, tempat kosong dianggap akan diisi konten pribadi
function potensi(p,n){const q=[...p];if(n<4)q[3]='isi';const w=susun(q,Math.max(n,1));if(n<4)[1,2,3,4].forEach(t=>{if(w[t-1].length<2&&!(n>2&&t===3))w[t-1].push({k:'pribadi',n:''})});return nilai(w)}
const penuh=(p,n,t)=>susun(p,n)[t-1].filter(s=>s.k==='brand').length===2;
const CR=[
{j:'Senin pagi, dua pesan masuk',m:[['Brand A','Kak, reel-nya tayang antara 5 sampai 9 Januari ya.'],['Brand B','Halo Kak! Kami fleksibel, 5 sampai 16 Januari boleh.']],t:'Brand A cuma bisa minggu 1. Brand B kamu taruh di mana?',o:[[1,'Minggu 1 juga, sekalian beres'],[2,'Minggu 2, biar tidak numpuk']],
 f:p=>p[0]===1?'Rasanya lega karena cepat selesai. Tapi minggu 1 langsung penuh oleh dua kerja sama, dan konten pribadimu minggu itu tidak kebagian tempat.':'Minggu 1 dan minggu 2 sama-sama masih punya satu tempat untuk ceritamu sendiri.'},
{j:'Brand C ikut mengantre',m:[['Brand C','Kak, bisa tayang antara 11 sampai 24 Januari?']],t:'Brand C bisa minggu 2 atau 3.',o:[[2,'Minggu 2'],[3,'Minggu 3']],
 f:p=>penuh(p,2,p[1])?'Minggu 2 jadi berisi dua kerja sama. Followermu tidak melihat konten pribadimu minggu itu.':`Minggu ${p[1]} baru berisi satu deal, jadi masih ada satu tempat lagi.`},
{j:'Ada undangan acara',m:[['Panitia acara','Kak, kami undang ke acara ibu dan anak, Sabtu 23 Januari.']],t:'Tempat kedua di minggu 3 kamu pakai untuk apa?',o:[['acara','Unggah reel acaranya'],['pribadi','Unggah konten pribadi saja']],
 f:p=>p[2]==='acara'?'Ini sesuai kebiasaanmu: kalau ada acara, konten pribadi libur dulu. Di data 10 reel, acara juga membawa lebih banyak follower baru (2,3 dibanding 0,5 per reel).':'Interaksinya memang cenderung lebih tinggi. Tapi di data 10 reel, acara membawa lebih banyak follower baru. Jadi ini soal tujuanmu, bukan soal benar atau salah.'},
{j:'Masih ada tempat kosong',m:[],t:'Beberapa minggu masih punya tempat. Mau diisi konten pribadi?',o:[['isi','Isi satu konten pribadi per minggu'],['kosong','Biarkan kosong, aku butuh istirahat']],
 f:p=>p[3]==='isi'?'Satu saja per minggu sudah cukup, sesuai kebiasaanmu. Tidak perlu kejar setoran.':'Istirahat juga pilihan yang sah. Angka di atas hanya menunjukkan kira-kira harganya, supaya kamu memilih dengan sadar.'},
{j:'Selasa siang, Brand D mendadak',m:[['Brand D','Kak maaf mendadak, bisa tayang antara 18 sampai 31 Januari?']],t:'Fee-nya cocok dan kamu mau ambil. Taruh di minggu mana?',o:[[3,'Minggu 3'],[4,'Minggu 4']],
 f:p=>{const s=[...p];s[4]=0;const seb=susun(s,4),ses=susun(p,5),h=seb.flat().length+1-ses.flat().length;return h?`Minggu ${p[4]} sudah terisi, jadi ada ${h} reel lain yang harus mengalah.`:`Minggu ${p[4]} masih punya tempat, jadi tidak ada konten lain yang harus mengalah.`}},
{j:'Waktunya pasang iklan',m:[],t:'Empat deal perlu iklan, dan anggaranmu Rp150.000. Berapa hari per deal?',o:[[1,'1 hari untuk tiap deal'],[2,'2 hari untuk tiap deal']],
 f:p=>p[5]===1?'Empat hari iklan, dan anggaranmu cukup dengan sisa Rp6.000. Sebar atau tumpuk, biayanya sama karena jumlah deal-nya sama.':'Anggaranmu kurang Rp138.000. Di data 10 reel, dua reel yang diiklankan 2 hari juga tidak lebih tinggi daripada tiga reel yang 1 hari. Datanya masih sedikit, jadi anggap hari kedua sebagai percobaan.'}];
const SOL=hitung([[1],[1,2],[2,3],[3,4]],[[3]]);
function lihat(){
  const i=st.i,p=st.p,akhir=i===CR.length,n=akhir?6:i+1,w=susun(p,p[i]===undefined&&!akhir?i:n);
  const Z=nilai(w),adB=n>=6&&p[5]?biaya([1,1,1,1].map(()=>p[5]),[]):null;
  $('cal1').innerHTML=kal('Januari 2027',S0,w,2,`<div class="fig"><div><b>${w.flat().length} reel</b>sejauh ini</div><div><b>${rb(Z)}</b>perkiraan interaksi</div>${adB?`<div><b>${rp(adB)}</b>biaya iklan</div>`:''}</div>`);
  const dots=`<div class="dots">${[...CR,0].map((c,k)=>`<button data-go="${k}" class="${k<=i?'on':''}" ${k&&p[k-1]===undefined?'disabled':''} aria-label="${c?'Momen '+(k+1)+': '+c.j:'Hasil sebulan'}"></button>`).join('')}</div>`;
  if(akhir)return $('step').innerHTML=dots+hasil(p,Z,adB);
  const c=CR[i],pil=p[i];let fb='';
  if(pil!==undefined){let kep;
    if(i===5)kep=pil===1?'Rp144.000, cukup':'<span class="neg">Rp288.000, kurang</span>';
    else{const v=c.o.map(o=>{const q=[...p];q[i]=o[0];return potensi(q,n)}),me=potensi(p,n),d=me-(v[0]===me?v[1]:v[0]);
      kep=Math.abs(d)<1?'Dua-duanya sama baik':d>0?`Sekitar ${rb(d)} interaksi lebih banyak`:`<span class="${i===2||i===3?'':'neg'}">Sekitar ${rb(-d)} interaksi lebih sedikit</span>`}
    fb=`<div class="fb"><strong>${kep}</strong><p>${c.f(p)}</p></div>`}
  $('step').innerHTML=dots+`<h2>${c.j}</h2>${c.m.map(m=>`<div class="msg"><b>${m[0]}</b>${m[1]}</div>`).join('')}<p>${c.t}</p><div class="op">${c.o.map((o,k)=>`<button data-op="${k}" aria-pressed="${pil===o[0]}">${o[1]}</button>`).join('')}</div>${fb}<div class="rowb"><button data-go="${i-1}" ${i?'':'disabled'}>Kembali</button><button class="k" data-go="${i+1}" ${pil===undefined?'disabled':''}>${i===5?'Lihat hasil sebulan':'Lanjut'}</button></div>`}
function hasil(p,Z,B){
  const tum=4*M.brand+2*M.pribadi,mx=Math.max(Z,SOL.Z,tum),bar=(k,n,z,r,b)=>`<div class="bar ${k}"><div><span>${n}</span><span>${rb(z)}</span></div><i style="width:${100*z/mx}%"></i><span class="s">${r} reel, iklan ${rp(b)}</span></div>`;
  const d=Z-SOL.Z,ak=[];
  if(p[0]===1)ak.push('Dua deal di minggu 1 menggeser satu konten pribadi.');
  if(p[1]===2&&p[0]===2)ak.push('Dua deal di minggu 2 menggeser satu konten pribadi.');
  if(p[3]==='kosong')ak.push('Tempat kosong sengaja dibiarkan untuk istirahat.');
  if(penuh(p,5,3))ak.push('Brand C dan D sama-sama di minggu 3, jadi '+(p[2]==='acara'?'reel acaranya':'konten pribadinya')+' tidak tayang.');
  const jd=Math.abs(d)<1?'Rencanamu sama baiknya dengan hitungan model':d>0?'Rencanamu lebih tinggi, karena aturanmu sendiri kamu longgarkan':p[3]==='kosong'?`Rencanamu lebih ringan, dengan sekitar ${rb(-d)} interaksi lebih sedikit`:`Masih ada sekitar ${rb(-d)} interaksi yang bisa diselamatkan`;
  return `<h2>${jd}</h2>${bar('','Rencanamu',Z,susun(p,6).flat().length,B)}${bar('m','Saran model',SOL.Z,8,144000)}${bar('t','Kalau semua deal ditumpuk',tum,6,288000)}
  ${ak.length&&d<-1?`<ul>${ak.map(x=>`<li>${x}</li>`).join('')}</ul>`:d>1?'<p>Model mengikuti kebiasaanmu: ada acara berarti konten pribadi libur. Kamu memilih konten pribadi, dan itu boleh kalau tujuanmu interaksi.</p>':'<p>Kuncinya satu: sebar deal, sisakan satu tempat tiap minggu untuk hal lain.</p>'}
  <p class="s">Baris “ditumpuk” menaruh dua deal di minggu 1 dan dua di minggu 3, dengan iklan 2 hari. Ini contoh terburuk, bukan kebiasaanmu.</p>
  <div class="rowb"><button data-go="0" data-ul="1">Ulangi dari awal</button><button class="k" data-pl="1">Isi kalenderku sendiri</button></div>`}
$('step').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.op!==undefined){st.p[st.i]=CR[st.i].o[+b.dataset.op][0];lihat();$('step').querySelector(`[data-op="${b.dataset.op}"]`).focus({preventScroll:true})}
  else if(b.dataset.pl)$('kalenderku').scrollIntoView();
  else{if(b.dataset.ul)st.p=[];st.i=+b.dataset.go;lihat();const t=$('step').getBoundingClientRect().top;if(t<240)$('step').scrollIntoView()}
  simpan()});

// ===== Perencana =====
const CONTOH=()=>({mulai:'2027-01-04',angg:'150000',tarif:'36000',k3:false,lon:false,d:[['Brand A','2027-01-05','2027-01-09',1],['Brand B','2027-01-05','2027-01-16',1],['Brand C','2027-01-11','2027-01-24',1],['Brand D','2027-01-18','2027-01-31',1]],v:[['Acara ibu dan anak','2027-01-23',0]]});
let pl=CONTOH(),hist=[];
const KUNCI='simulasi-jadwal-v04';
function simpan(){try{localStorage.setItem(KUNCI,JSON.stringify({st,pl}))}catch(e){}}
function ingat(){hist.push(JSON.stringify(pl));if(hist.length>40)hist.shift();$('undo').disabled=false}
function senin(){const d=tgl(pl.mulai);return d?plus(d,-((d.getDay()+6)%7)):null}
function gambarIsian(){
  $('mulai').value=pl.mulai;$('angg').value=pl.angg;$('tarif').value=pl.tarif;$('k3').checked=pl.k3;$('lon').checked=pl.lon;
  const sel=(id,v,o)=>`<select id="${id}">${o.map(([a,b])=>`<option value="${a}" ${a==v?'selected':''}>${b}</option>`).join('')}</select>`;
  $('deals').innerHTML=pl.d.map((r,j)=>`<div class="it"><label>Nama<input id="d${j}-0" value="${esc(r[0])}" maxlength="24"></label><label>Iklan${sel(`d${j}-3`,r[3],[[1,'1 hari'],[2,'2 hari']])}</label><button data-del="d${j}" aria-label="Hapus ${esc(r[0])}">✕</button><label>Paling cepat<input type="date" id="d${j}-1" value="${esc(r[1])}"></label><label>Paling lambat<input type="date" id="d${j}-2" value="${esc(r[2])}"></label><em id="de${j}"></em></div>`).join('')||'<p class="s">Belum ada deal.</p>';
  $('visits').innerHTML=pl.v.map((r,j)=>`<div class="it v"><label>Nama<input id="v${j}-0" value="${esc(r[0])}" maxlength="24"></label><label>Iklan${sel(`v${j}-2`,r[2],[[0,'Tanpa iklan'],[1,'1 hari']])}</label><button data-del="v${j}" aria-label="Hapus ${esc(r[0])}">✕</button><label>Tanggal<input type="date" id="v${j}-1" value="${esc(r[1])}"></label><em id="ve${j}"></em></div>`).join('')||'<p class="s">Belum ada undangan.</p>';
  $('addD').disabled=pl.d.length>=8;$('addV').disabled=pl.v.length>=6}
let salinan=[];
function hasilRencana(){
  const s0=senin(),K=pl.k3?3:2,g=Math.max(0,+pl.tarif||0),D=[],V=[];let salah=0;
  if(!s0){$('out').innerHTML='<p class="neg">Isi dulu tanggal mulainya.</p>';return}
  pl.d.forEach((r,j)=>{const a=tgl(r[1]),b=tgl(r[2]);let m='',w=[];if(!a||!b)m='Isi dua tanggalnya.';else if(beda(a,b)<0)m='Tanggal paling lambat lebih awal dari tanggal paling cepat.';else{for(let t=1;t<=T;t++){const p=plus(s0,7*t-7);if(beda(a,plus(p,6))>=0&&beda(p,b)>=0)w.push(t)}if(!w.length)m='Di luar 4 minggu ini, jadi tidak dihitung.'}$('de'+j).textContent=m;if(m)salah++;else D.push({r,w,a,b})});
  pl.v.forEach((r,j)=>{const h=tgl(r[1]);let m='',w=[];if(!h)m='Isi tanggalnya.';else{const n=beda(s0,h),t=Math.floor(n/7)+1;if(n<0||t>T)m='Di luar 4 minggu ini, jadi tidak dihitung.';else{w=[t];if(h.getDay()===0&&t<T)w.push(t+1)}}$('ve'+j).textContent=m;if(m)salah++;else V.push({r,w,h})});
  const dw=D.map(x=>x.w),vw=V.map(x=>x.w),best=hitung(dw,vw,K,!pl.lon),semua=[1,2,3,4];
  // Deal mana yang paling berguna bila digeser?
  let geser=null;D.forEach((x,j)=>{if(x.w.length===T)return;const h=hitung(dw.map((w,k)=>k===j?semua:w),vw,K,!pl.lon);if(!h)return;const u=best?h.Z-best.Z:1e9;if(u>1&&(!geser||u>geser.u+1e-6))geser={j,u,t:h.x[j]}});
  salinan=[];const tb=(txt,l)=>`<button data-sal="${salinan.push(txt)-1}">${l}</button>`;
  const pesan=()=>{const n=D[geser.j].r[0]||'deal ini',a=plus(s0,7*geser.t-7);const t=`Halo Kak, minggu itu saya sudah ada konten kerja sama lain. Supaya reel-nya dapat perhatian penuh, apakah boleh tayang antara ${pdk(a)} sampai ${pdk(plus(a,6))}? Terima kasih ya.`;
    return `<div class="tip"><h3>Coba geser ${esc(n)} ke minggu ${geser.t}</h3><p>${best?`Kalau brand setuju, perkiraan interaksimu naik sekitar ${rb(geser.u)}.`:'Dengan itu jadwalnya jadi muat.'} Pesan yang bisa kamu kirim:</p><q>${t}</q>${tb(t,'Salin pesan')}</div>`};
  if(!best){$('out').innerHTML=`<h3 class="neg">Belum muat</h3><p>Ada minggu yang pasti berisi lebih dari 2 deal. Itu di luar batasmu, jadi salah satu brand perlu digeser.</p>${geser?pesan():'<p>Menggeser satu deal saja belum cukup. Pertimbangkan menolak atau menunda satu deal.</p>'}`;return}
  const isi=[[],[],[],[]],ls=[[],[],[],[]],P=t=>plus(s0,7*t-7),mk=(a,b)=>beda(a,b)>0?b:a,mn=(a,b)=>beda(a,b)>0?a:b;
  best.x.forEach((t,j)=>{const x=D[j],h=rent(mk(P(t),x.a),mn(plus(P(t),6),x.b)),n=x.r[0]||'Brand';isi[t-1].push({k:'brand',n,d:`iklan ${x.r[3]} hr`});ls[t-1].push(`${n}: ${h}, iklan ${x.r[3]} hari`)});
  best.z.forEach((t,e)=>{if(!t)return;const x=V[e],n=x.r[0]||'Acara',h1=plus(x.h,1),h=x.w.length>1?(t===x.w[0]?rent(x.h,x.h):rent(h1,h1)):rent(x.h,h1.getDay()===1?x.h:h1);isi[t-1].push({k:'visit',n,d:+x.r[2]?'iklan 1 hr':''});ls[t-1].push(`${n} (acara): ${h}${+x.r[2]?', iklan 1 hari':''}`)});
  best.y.forEach((n,t)=>{if(n){isi[t].push({k:'pribadi',n:'Pribadi'});ls[t].push(`Konten pribadi: ${rent(plus(P(t+1),4),plus(P(t+1),6))}, sore ke malam`)}});
  const gug=V.filter((x,e)=>!best.z[e]),B=biaya(D.map(x=>+x.r[3]),V.filter((x,e)=>best.z[e]).map(x=>+x.r[2]),g),Bm=g*D.length,ada=pl.angg!=='',A=+pl.angg;
  let ik=`Biaya iklan ${rp(B)}. `;
  if(ada)ik+=B<=A?`Anggaranmu cukup, sisa ${rp(A-B)}. `:`Anggaranmu kurang ${rp(B-A)}. `;
  if(B>Bm)ik+=ada&&B>A&&Bm>A?`Paling hemat pun ${rp(Bm)} (1 hari per deal), jadi anggarannya perlu ditambah.`:`Paling hemat ${rp(Bm)}, yaitu 1 hari per deal dan acara tanpa iklan.`;else if(ada&&B>A)ik+='Ini sudah paling hemat, jadi anggarannya perlu ditambah.';else if(D.length)ik+='Ini sudah biaya paling hemat untuk jadwal ini.';
  const teks=ls.map((l,t)=>`Minggu ${t+1} (${pdk(P(t+1))} - ${pdk(plus(P(t+1),6))})\n${l.map(x=>'- '+x).join('\n')||'- kosong'}`).join('\n\n')+`\n\nBiaya iklan: ${rp(B)}`;
  $('out').innerHTML=kal('Rencana 4 minggu',s0,isi,K,`<div class="fig"><div><b>${isi.flat().length} reel</b>dalam 4 minggu</div><div><b>${rb(best.Z)}</b>perkiraan interaksi</div></div>`)+
   `<div style="margin-top:22px">${gug.length?`<p><b>${gug.map(x=>esc(x.r[0]||'Acara')).join(', ')}</b> tidak kebagian tempat. Kamu tetap bisa datang, hanya reel-nya tidak dijadwalkan.</p>`:''}${salah?`<p class="neg">${salah} isian belum dihitung, lihat catatan merahnya.</p>`:''}<p>${ik}</p></div>
   <ol class="do">${ls.map((l,t)=>`<li><b>Minggu ${t+1}</b><br>${l.map(esc).join('<br>')||'Tidak ada jadwal'}</li>`).join('')}</ol>
   <p class="s">Konten pribadi digeser bila akhir pekan itu dipakai endorse. Harinya mengikuti kebiasaanmu, bukan hasil hitungan.</p>
   <div class="rowb">${tb(teks,'Salin ke Notes')}</div>${geser?pesan():''}`}
function perbarui(penuh){if(penuh)gambarIsian();hasilRencana();simpan()}
$('pl').addEventListener('change',e=>{const i=e.target.id,v=e.target.type==='checkbox'?e.target.checked:e.target.value;if(!i)return;ingat();
  const m=/^([dv])(\d+)-(\d)$/.exec(i);if(m)pl[m[1]][+m[2]][+m[3]]=v;else pl[i]=v;
  if(i==='mulai'&&senin()){pl.mulai=iso(senin());$('mulai').value=pl.mulai}perbarui()});
$('pl').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sal!==undefined){const t=salinan[+b.dataset.sal],l=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Tersalin';setTimeout(()=>b.textContent=l,1500)}catch(x){const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.setAttribute('aria-label','Teks untuk disalin');b.replaceWith(a);a.select()}return}
  if(b.id==='undo'){if(hist.length)pl=JSON.parse(hist.pop());b.disabled=!hist.length;return perbarui(1)}
  ingat();const s=senin()||S0;
  if(b.id==='addD')pl.d.push([`Brand ${String.fromCharCode(65+pl.d.length)}`,iso(s),iso(plus(s,13)),1]);
  else if(b.id==='addV')pl.v.push(['Acara',iso(plus(s,5)),0]);
  else if(b.id==='kos'){pl.d=[];pl.v=[]}else if(b.id==='con')pl=CONTOH();
  else if(b.dataset.del)pl[b.dataset.del[0]].splice(+b.dataset.del.slice(1),1);
  perbarui(1)});


const sah=o=>o&&o.st&&Array.isArray(o.st.p)&&o.pl&&Array.isArray(o.pl.d)&&Array.isArray(o.pl.v);
function mulai(){let o;try{o=JSON.parse(localStorage.getItem(KUNCI))}catch(e){}
  if(sah(o)){st=o.st;pl=o.pl}lihat();perbarui(1)}
mulai();
}
