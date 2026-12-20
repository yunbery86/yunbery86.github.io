// 추천 엔진: 답변(ans) + 제품 DB → 취향 유형 1종 + 추천 3종. ans[id] = 선택값 배열, 빈 배열이면 '잘 모르겠음'
const REL={yakju:{pyakju:.75,cheongju:.6,takju:.3},pyakju:{yakju:.75,cheongju:.6},cheongju:{yakju:.6,pyakju:.6},soju:{spirit:.5,whisky:.25},spirit:{soju:.5,liqueur:.3,whisky:.3},whisky:{brandy:.5,spirit:.3},brandy:{whisky:.5,soju:.2},takju:{yakju:.35,etc:.2},fruit:{liqueur:.35,etc:.25},liqueur:{fruit:.35,spirit:.2},etc:{takju:.2,fruit:.3}};
const rng=s=>s.split('-').map(Number);
const has=(a,k)=>a[k]&&a[k].length;
const near=(x,y,s=4)=>Math.max(0,1-Math.abs(x-y)/s);
// 복수 응답: 고른 값 중 가장 잘 맞는 값으로 본다
const best=(L,fn)=>Math.max(...L.map(fn));
const avg=L=>L.reduce((t,x)=>t+x,0)/L.length;
const spk=v=>v<.25?0:v<1.75?1:2; // 탄산 답 → 술의 탄산 단계(0 스틸·1 세미·2 스파클링)
function finSim(v,f){const u=f.umami==null?1:f.umami,A=f.aroma||{},e=A.earth||0;
  if(v==='umami')return u/4;if(v==='mineral')return e;
  if(v==='sweet')return Math.min(1,(f.sweet==null?.4:f.sweet/4)*.6+Math.max(A.honey||0,A.dried||0,A.stone||0)*.4);
  if(v==='spice')return Math.max(A.hotspice||0,A.licorice||0,A.herb||0)*.7+(f.heat==null?.2:f.heat/4*.3);
  if(v==='roast')return Math.max(A.nut||0,A.roast||0,A.smoke||0,A.toastoak||0);
  return (1-u/4)*.6+(f.finish==null?.2:(1-f.finish/4)*.4)}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)/4294967296}
function rangeSim(x,[lo,hi],over,under){if(x==null)return .3;if(x>=lo&&x<=hi)return 1;return x>hi?Math.exp(-Math.log(x/Math.max(hi,1))/over):Math.exp(-Math.log(Math.max(lo,1)/Math.max(x,.5))/under)}
function wants(a){ // 원하는 향 {코드:가중치}
  const w={};for(const g of a.group||[]){const G=GROUPS.find(x=>x.k===g);if(G)for(const c of G.a)w[c]=.45}
  for(const c of a.detail||[])w[c]=1;return w}
function aromaSim(p,a){const w=wants(a),f=(p.flavor&&p.flavor.aroma)||{};
  if(!Object.keys(w).length)return null;
  if(has(a,'detail')){let s=0;for(const c of a.detail)s+=Math.min(1,f[c]||0);s/=a.detail.length;
    let g=0;for(const c in w)if(w[c]<1)g=Math.max(g,f[c]||0);return Math.min(1,.92*s+.1*g)}
  let s=0;for(const k of a.group){const G=GROUPS.find(x=>x.k===k);if(G)s+=Math.max(0,...G.a.map(c=>f[c]||0))}return Math.min(1,s/a.group.length)}
// 기분·음식 등 상황(v)과 술의 어울림 0~1
function fit(p,v){const f=p.flavor||{};let n=0,w=0;const add=(x,k)=>{n+=x*k;w+=k};
  if(v.a)add(Math.max(0,...v.a.map(c=>(f.aroma||{})[c]||0)),1);
  if(v.f){const K=Object.keys(v.f);add(K.reduce((t,k)=>t+(f[k]==null?.4:near(f[k],v.f[k],k==='sparkle'?2:3)),0)/K.length,1.2)}
  if(v.c)add(v.c[p.cat]||0,1.2);
  if(v.abv)add(rangeSim(p.abv,v.abv,.3,.4),.8);
  if(v.ml)add(rangeSim(p.ml,v.ml,.4,.4),.8);
  if(v.price)add(rangeSim(p.price,v.price,.4,.4),.8);
  return w?Math.min(1,n/w*1.15):.5}
const pickV=(L,ks)=>L.filter(x=>ks.includes(x.k));
const menus=a=>has(a,'menu')?a.menu.map(MENU).filter(Boolean):[];
function scoreProduct(p,a){
  const f=p.flavor||{},parts=[];const conf=/추정/.test(p.flavor_basis||'')?.8:1;
  const add=(k,w,s,soft)=>parts.push({k,w,s:soft?.45+(s-.45)*conf:s});
  // 점수 비중(2026-12-20): ①단맛 ②도수 ③주원료 ④가격 ⑤용량 ⑥탄산 ⑦페어링 음식 → 주종·나라·세부 맛 → 향·여운 → 생활 취향
  if(has(a,'cat'))add('cat',18,Math.max(...a.cat.map(c=>c===p.cat?1:((REL[c]||{})[p.cat]||0))));
  if(has(a,'price'))add('price',18,best(a.price,x=>rangeSim(p.price,rng(x),.18,.5)));
  if(has(a,'ml'))add('ml',12,best(a.ml,x=>rangeSim(p.ml,rng(x),.4,.4)));
  const abvS=has(a,'abv')?best(a.abv,x=>rangeSim(p.abv,rng(x),.3,.4)):null;
  if(abvS!=null)add('abv',24,abvS);
  const ingS=has(a,'ingr')?best(a.ingr,k=>(p.main||[])[0]===k?1:(p.main||[]).includes(k)?.55:0):null;
  if(ingS!=null)add('ingr',20,ingS);
  const as=aromaSim(p,a);if(as!=null)add('aroma',10,as,1);
  const num=(id,key,w)=>{if(has(a,id))add(id,w,f[key]==null?.4:best(a[id],x=>near(+x,f[key],3.2)),1)};
  num('sweet','sweet',26);num('acid','acid',10);num('heat','heat',4);
  if(has(a,'bitter')){const b=Math.max(f.bitter||0,f.tannin||0);add('bitter',8,best(a.bitter,x=>near(+x,b,3.2)),1)}
  if(has(a,'umami'))add('umami',6,best(a.umami,v=>finSim(v,f)),1);
  if(has(a,'body'))add('body',5,best(a.body,x=>{const[b,t]=x.split('|');return(f.body==null?.4:near(+b,f.body,3))*.65+(f.texture===t?.35:0)}),1);
  const spx=f.sparkle||0,spD=has(a,'sparkle')?Math.min(...a.sparkle.map(v=>Math.abs(+v-spx))):null;
  if(spD!=null)add('sparkle',14,best(a.sparkle,v=>{const c=spk(+v);return c===spx?1:Math.abs(c-spx)===1&&c>0&&spx>0?.7:0}));
  if(has(a,'finish'))add('finish',4,f.finish==null?.4:best(a.finish,x=>near(+x,(f.finish+(f.complexity==null?f.finish:f.complexity))/2,3.2)),1);
  const ctx=(id,w,L)=>{if(has(a,id)){const vs=pickV(L,a[id]);if(vs.length)add(id,w,vs.reduce((t,v)=>t+fit(p,v),0)/vs.length,1)}};
  ctx('mood',2,MOODS);ctx('who',2,WHOS);ctx('crave',2,CRAVES);
  for(const k in VIBES)ctx(k,{serve:2,dessert:1.5,fruit:1.5,scent:1.5,role:1}[k]||1.5,VIBES[k]);
  const okOrigin=!has(a,'origin')||a.origin.some(k=>k==='etc'?!Object.values(REGION).flat().includes(p.country):REGION[k].includes(p.country));
  if(has(a,'origin'))add('origin',10,+okOrigin);
  const ms=menus(a);const menuS=ms.length?best(ms,v=>fit(p,v)):null;
  if(menuS!=null)add('menu',12,menuS,1);
  else if(has(a,'food')){const Fs=pickV(FOODS,a.food);if(Fs.length)add('menu',8,Math.min(1,best(Fs,F=>F.m.reduce((t,v)=>t+fit(p,v),0)/F.m.length*1.2)),1)}
  const W=parts.reduce((n,x)=>n+x.w,0);
  const s=W?parts.reduce((n,x)=>n+x.w*x.s,0)/W:.5;
  // 꼭 지켜야 할 조건(주종·예산 상한·탄산)을 어기면 순위를 크게 낮춘다. 조건에 맞는 술이 모자랄 때만 올라온다
  let pen=0;
  if(has(a,'cat')&&!a.cat.includes(p.cat))pen+=.3;
  if(ingS!=null)pen+=ingS===0?.2:ingS<1?.04:0; // 고른 주원료가 아니면 뒤로
  if(menuS!=null&&menuS<.35)pen+=.06; // 페어링 음식과 어울림이 낮으면 살짝 뒤로
  if(!okOrigin)pen+=.12;
  if(has(a,'price')){const hi=Math.max(...a.price.map(x=>rng(x)[1]));if(p.price>hi*1.03)pen+=.2+Math.min(.4,(p.price/hi-1)*.4)}
  else if(p.price>70000&&!(has(a,'who')&&a.who.includes('gift')))pen+=Math.min(.2,Math.log(p.price/70000)*.1); // 예산을 안 골랐으면 지나치게 비싼 술은 뒤로
  let hard=false; // 최우선 조건(탄산·단맛·도수)을 어겼는지. 모험파 자리에도 쓰지 않는다
  if(spD!=null&&spD>.6){pen+=.5;hard=true} // 고른 탄산 단계에서 멀면(스틸↔탄산) 크게 뒤로
  if(abvS!=null&&abvS<.3){pen+=.24;hard=true}else if(abvS!=null&&abvS<.6)pen+=.08;
  if(has(a,'ml')){const mS=best(a.ml,x=>rangeSim(p.ml,rng(x),.4,.4));if(mS<.3)pen+=.1;else if(mS<.6)pen+=.03}
  // 단맛: 고른 단계보다 확실히 달거나(드라이를 골랐는데 단 술) 확실히 덜 단 술은 뒤로
  if(has(a,'sweet')&&f.sweet!=null){const sv=a.sweet.map(Number),hi=Math.max(...sv)+.7,lo=Math.min(...sv)-1.2;
    if(f.sweet>hi){pen+=Math.min(.6,.25*(f.sweet-hi)+.2);if(f.sweet-hi>=.8)hard=true}else if(f.sweet<lo)pen+=Math.min(.3,.14*(lo-f.sweet)+.05)}
  // 신맛·쓴맛도 고른 단계에서 크게 벗어나면 뒤로
  const gap=(id,x)=>has(a,id)&&x!=null?Math.min(...a[id].map(v=>Math.abs(+v-x))):0;
  {const g=gap('acid',f.acid);if(g>1.6)pen+=Math.min(.15,.1*(g-1.6)+.03)}
  {const g=gap('bitter',Math.max(f.bitter||0,f.tannin||0));if(g>1.8)pen+=Math.min(.12,.08*(g-1.8)+.03)}
  // 짠맛: 짭짤함·감칠맛을 고른 사람에게 그 맛이 전혀 없는 술은 뒤로, 깨끗함만 고른 사람에게 감칠맛이 진한 술은 뒤로
  if(has(a,'umami')&&!a.umami.some(v=>['sweet','spice','roast'].includes(v))){const sc=best(a.umami,v=>finSim(v,f));if(sc<.2)pen+=.04}
  return{p,s,parts,W,pen,hard}}
const SUP={takju:'ferm',yakju:'ferm',pyakju:'ferm',cheongju:'ferm',soju:'dist',spirit:'dist',whisky:'dist',brandy:'dist',fruit:'fruit',liqueur:'fruit',etc:'etc'};
function recommend(a,db,n=5){
  const key=QUESTIONS.map(q=>(a[q.id]||[]).join(',')).join('|')+(a.salt||'');
  if(!QUESTIONS.some(q=>has(a,q.id))){const easy=db.filter(p=>p.price<=30000&&p.abv<=20);if(easy.length>=20)db=easy}
  const L=db.map(p=>{const r=scoreProduct(p,a);const jit=hash(key+p.id);r.rank=r.s-r.pen+jit*(r.W?.012:.4)-(/추정/.test(p.flavor_basis||'')?.01:0);return r});
  const out=[];L.sort((x,y)=>y.rank-x.rank);
  const rest=L.slice();
  while(out.length<n&&rest.length){let bi=0,bv=-9;const N=Math.min(rest.length,120);
    for(let i=0;i<N;i++){const r=rest[i];let v=r.rank;
      for(const o of out){if(o.p.maker&&o.p.maker===r.p.maker)v-=.08;if(o.p.name.slice(0,3)===r.p.name.slice(0,3))v-=.06;
        if(!has(a,'cat')&&o.p.cat===r.p.cat)v-=.05;else if(has(a,'cat')&&a.cat.length>1&&o.p.cat===r.p.cat)v-=.03;
        if(!has(a,'cat')&&SUP[o.p.cat]===SUP[r.p.cat])v-=.02}
      if(v>bv){bv=v;bi=i}}
        // 모험파: 마지막 자리는 고른 주종 밖에서 예산·탄산 조건을 지키는 술 하나를 소개
    if(out.length===n-1&&has(a,'brave')&&a.brave.includes('new')&&has(a,'cat')){const j=rest.findIndex(r=>!a.cat.includes(r.p.cat)&&!r.hard&&r.pen<.3&&!out.some(o=>o.p.cat===r.p.cat));if(j>=0){const x=rest.splice(j,1)[0];x.wild=true;out.push(x);break}}
    out.push(rest.splice(bi,1)[0])}
  return out.sort((x,y)=>!!x.wild-!!y.wild||(y.s-y.pen)-(x.s-x.pen))}
function typeScores(a){
  const w=wants(a),v={};
  for(const k of['sweet','acid','bitter','heat','finish'])if(has(a,k))v[k]=avg(a[k].map(Number));
  if(has(a,'sparkle')){v.sparkle=avg(a.sparkle.map(x=>spk(+x)));v.still=a.sparkle.every(x=>+x===0)}
  if(has(a,'body'))v.body=avg(a.body.map(x=>+x.split('|')[0]));
  if(has(a,'umami'))v.umami=avg(a.umami.map(x=>x==='umami'?4:x==='mineral'?1:x==='roast'?2:x==='clean'?0:1.5));
  if(has(a,'abv'))v.abv=avg(a.abv.map(x=>({0:0,6:.5,9:1,15:2,21:3,40:4}[rng(x)[0]]??2)));
  const W=(c,x)=>{w[c]=Math.max(w[c]||0,x)};
  if(has(a,'umami')){if(a.umami.includes('mineral'))W('earth',.7);if(a.umami.includes('sweet'))W('honey',.35);if(a.umami.includes('spice'))W('hotspice',.5);if(a.umami.includes('roast')){W('roast',.4);W('nut',.35);W('smoke',.35)}}
  if(has(a,'body')&&a.body.some(x=>/creamy/.test(x)))W('dairy',.35);
  if(has(a,'mood'))for(const m of pickV(MOODS,a.mood))for(const c of m.a||[])w[c]=Math.max(w[c]||0,.15);
  for(const[k,x]of[['fruit',.3],['scent',.3],['dessert',.2],['coffee',.2],['weather',.12]])if(has(a,k))for(const m of pickV(VIBES[k],a[k]))for(const c of m.a||[])w[c]=Math.max(w[c]||0,x);
  return TYPES.map(t=>{
    if(t.id==='t20')return{t,s:-1};
    if(t.r.sparkle>=2&&v.still)return{t,s:-9}; // 탄산이 없는 게 좋다면 탄산 유형(톡 쏘는 수달)은 나오지 않는다
    let s=0,top=0;for(const c in t.a){const x=(w[c]||0)*t.a[c];top=Math.max(top,x);s+=x*.35}
    s+=top*1.6;
    let n=0,r=0;for(const k in t.r){n++;if(v[k]!=null)r+=(near(v[k],t.r[k],k==='sparkle'?2:4)-.6)}
    s+=r/Math.max(n,3)*4.6;
    if(has(a,'cat')){const b=Math.max(...a.cat.map(c=>t.c[c]||0));s+=b*1.1/Math.sqrt(a.cat.length)}
    if(t.id==='t18'&&v.abv===4&&v.heat>3)s+=.7;
    if(!has(a,'detail'))s+=hash(JSON.stringify(a.mood||0)+(a.food||'')+(a.group||'')+(a.abv||'')+(a.cat||'')+t.id)*.4; // 상세 향을 모르면 비슷한 유형 중 하나를 고른다
    return{t,s:s+(TYPE_BIAS[t.id]||0)}})}
const TYPE_BIAS={t18:.75,t19:.8,t01:.5,t02:.4,t05:.4,t03:.4,t04:.35,t09:.2,t15:.15,t12:.15,t13:-.2,t17:-.2,t07:-.15,t08:-.15,t06:-.12,t11:-.1};
function pickType(a){
  const asked=QUESTIONS.filter(q=>q.s!=='오늘의 나'&&Array.isArray(a[q.id])),unk=asked.filter(q=>!has(a,q.id)).length;
  const S=typeScores(a).sort((x,y)=>y.s-x.s);
  if(!asked.length||unk/asked.length>=.64||S[0].s<.75)return TYPES[19];
  return S[0].t}
if(typeof module!=='undefined')module.exports={recommend,pickType,typeScores,scoreProduct};
