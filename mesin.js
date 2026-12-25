// Mesin hitung: Model 3 (jadwal) lalu tahap 2 (biaya iklan). Nomor persamaan mengikuti laporan.
const M={brand:1828.2,visit:2240/3,pribadi:1601},T=4;
// deals, visits: daftar minggu yang diizinkan. Minggu pertama visit = minggu hari H.
function hitung(deals,visits,K=2,aturan=true){
  const maxB=Math.min(2,K),urut=deals.map((_,j)=>j).sort((a,b)=>Math.max(...deals[a])-Math.max(...deals[b])||deals[a].length-deals[b].length);
  let st=new Map([['0,0,0,0',Array(deals.length).fill(0)]]);
  for(const j of urut){const n=new Map();for(const [k,x] of st){const c=k.split(',').map(Number);for(const t of deals[j])if(c[t-1]<maxB){const d=[...c];d[t-1]++;const q=d.join();if(!n.has(q)){const y=[...x];y[j]=t;n.set(q,y)}}}st=n}
  const a=[0,0,0,0];visits.forEach(w=>a[w[0]-1]=1);let best=null;
  for(const [k,x] of st){const b=k.split(',').map(Number);
    const coba=(e,v,z)=>{if(e===visits.length){const y=b.map((n,t)=>aturan&&a[t]?0:Math.min(1,K-n-v[t]));
        const Z=M.brand*deals.length+M.visit*v.reduce((p,q)=>p+q,0)+M.pribadi*y.reduce((p,q)=>p+q,0),r=b.reduce((p,n)=>p+n*n,0);
        if(!best||Z>best.Z+1e-6||(Math.abs(Z-best.Z)<1e-6&&r<best.r))best={Z,r,x,z:[...z],y};return}
      for(const t of visits[e])if(b[t-1]+v[t-1]<K){v[t-1]++;coba(e+1,v,[...z,t]);v[t-1]--}
      coba(e+1,v,[...z,0])};
    coba(0,[0,0,0,0],[])}
  return best}
function biaya(hariDeal,hariVisitTayang,g=36000){return g*[...hariDeal,...hariVisitTayang].reduce((p,q)=>p+q,0)}
