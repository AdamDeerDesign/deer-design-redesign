/* Deer Design 2027 – wspólne zachowania podstron */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const arr='<svg class="arrow"><use href="#i-arr"/></svg>';

/* nagłówek: przezroczysty na zdjęciu, czarny po ~22% przewinięcia */
const hd=$('#hd'),top=$('.ph');
const onS=()=>{if(!hd)return;if(!top){hd.classList.add('solid');return}hd.classList.toggle('on',scrollY>top.offsetHeight*0.22)};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();

/* menu boczne */
const menu=$('#menu'),burger=$('#burger'),scrim=$('#scrim');
const setMenu=o=>{if(!menu)return;menu.classList.toggle('open',o);scrim.classList.toggle('open',o);menu.setAttribute('aria-hidden',!o);burger&&burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger&&(burger.onclick=()=>setMenu(true));$('#menuX')&&($('#menuX').onclick=()=>setMenu(false));scrim&&(scrim.onclick=()=>setMenu(false));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* komunikat dla ekranów, których jeszcze nie ma */
const toast=$('#toast');let tt;
const say=t=>{toast.innerHTML='<b>Kolejny etap projektu</b>'+t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2800)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-next]');if(!a)return;e.preventDefault();say(a.dataset.next)});

/* pojawianie się zdjęć */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.reveal').forEach(el=>io.observe(el));
$$('.sec-h,.ch-h,.facts,.intro,.quote blockquote,.gal-h,.grid,.more h2,.rail,.steps,.roles,.progs,.pillars,.adv,.svc,.coop,.seg,.sr,.kgrid>*,.cat .inner>*,.filters,.book,.cta .wrap>*').forEach(el=>{if(el.classList.contains('reveal')||el.getBoundingClientRect().top<innerHeight)return;el.classList.add('reveal');io.observe(el)});

/* stopka: rozwinięta na desktopie */
const desk=matchMedia('(min-width:1000px)');const ftO=()=>$$('.ft details').forEach(d=>d.open=desk.matches);desk.addEventListener('change',ftO);ftO();

/* film */
const pv=$('#pv'),pvb=$('#pvb');
if(pv){new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?pv.play().catch(()=>{}):pv.pause()}),{threshold:.4}).observe(pv);
 pvb.onclick=()=>{pv.muted=false;pv.play().catch(()=>{});pvb.style.display='none'}}

/* galeria z podglądem */
const grid=$('#grid'),lb=$('#lb'),lbR=$('#lbR');
if(grid&&lb){const imgs=[...grid.querySelectorAll('img')].map(i=>i.getAttribute('src'));
 lbR.innerHTML=imgs.map(s=>`<figure><img src="${s}" alt="" loading="lazy"></figure>`).join('');
 const cur=()=>Math.round(lbR.scrollLeft/lbR.clientWidth),upd=()=>$('#lbN').textContent=`${cur()+1} / ${imgs.length}`;
 lbR.addEventListener('scroll',upd,{passive:true});
 const open=i=>{lb.classList.add('open');document.body.style.overflow='hidden';lbR.scrollTo({left:i*lbR.clientWidth,behavior:'instant'});upd();$('#lbX').focus()};
 const close=()=>{lb.classList.remove('open');document.body.style.overflow=''};
 grid.onclick=e=>{const b=e.target.closest('[data-i]');if(b)open(+b.dataset.i)};$('#lbX').onclick=close;
 lb.querySelector('.lb-nav').onclick=e=>{const b=e.target.closest('[data-l]');if(b)lbR.scrollTo({left:(cur()+ +b.dataset.l)*lbR.clientWidth,behavior:'smooth'})};
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')lbR.scrollBy({left:lbR.clientWidth,behavior:'smooth'});if(e.key==='ArrowLeft')lbR.scrollBy({left:-lbR.clientWidth,behavior:'smooth'})})}

/* filtry realizacji (lista) */
const fl=$('#filters'),list=$('#rzList');
if(fl&&list){const cards=[...list.children];
 const apply=f=>{[...fl.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));let n=0;cards.forEach(c=>{const ok=f==='all'||c.dataset.tags.split(' ').includes(f);c.hidden=!ok;if(ok)n++});$('#rzEmpty').hidden=n>0;try{history.replaceState(null,'',f==='all'?location.pathname:'#'+f)}catch(e){}};
 fl.onclick=e=>{const b=e.target.closest('[data-f]');if(b)apply(b.dataset.f)};
 const h=location.hash.slice(1);apply([...fl.children].some(b=>b.dataset.f===h)?h:'all')}

/* showroomy (kontakt) */
const city=$('#city');
if(city&&window.SHOWROOMS){const S=window.SHOWROOMS,info=$('#showInfo'),img=$('#showImg');
 const show=i=>{const s=S[i];[...city.children].forEach((b,k)=>b.setAttribute('aria-selected',k===i));img.style.opacity=0;setTimeout(()=>{img.src=s.img;img.style.opacity=1},180);
  info.innerHTML=`<span class="lbl">${s.n}</span><h3>${s.a1}</h3><p class="adr">${s.a2}</p><div class="hours"><b>Godziny otwarcia</b><span>${s.h.join('<br>')}</span></div><div class="cnt"><a href="tel:+48883555647">+48 883 555 647</a><a href="mailto:pracownia@deerdesign.pl">pracownia@deerdesign.pl</a></div><div class="acts"><button class="btn btn-go" data-book data-city="${i}">Umów spotkanie w showroomie ${arr}</button><a class="btn btn-s" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}">Jak dojechać</a></div>`};
 city.onclick=e=>{const b=e.target.closest('button');if(b)show([...city.children].indexOf(b))};
 const h=location.hash.slice(1),idx={warszawa:0,krakow:1,trojmiasto:2}[h];show(idx??0)}

/* formularz kontaktowy */
const form=$('form.kf');
if(form){form.addEventListener('input',e=>e.target.closest('.f,fieldset,.con')?.classList.remove('bad'));form.addEventListener('change',e=>e.target.closest('fieldset,.con')?.classList.remove('bad'));
 form.addEventListener('submit',e=>{e.preventDefault();let first=null;
  form.querySelectorAll('fieldset[data-req]').forEach(f=>{const ok=f.querySelector('input:checked');f.classList.toggle('bad',!ok);if(!ok)first??=f});
  form.querySelectorAll('.f').forEach(f=>{const i=f.querySelector('input,textarea');const ok=i.value.trim()&&i.checkValidity();f.classList.toggle('bad',!ok);if(!ok)first??=f});
  const c=form.querySelector('.con[data-req]');if(c){const ok=c.querySelector('input').checked;c.classList.toggle('bad',!ok);if(!ok)first??=c}
  if(first){first.scrollIntoView({block:'center',behavior:'smooth'});return}
  form.style.display='none';$('#sent').classList.add('show');$('#sent').scrollIntoView({block:'center',behavior:'smooth'})})}

/* rezerwacja – ten sam panel co na stronie głównej (terminy przykładowe) */
document.body.insertAdjacentHTML('beforeend',`<div class="sh-bg" id="shBg"></div><div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="shT" aria-hidden="true"><div class="sh-h"><h3 id="shT">Zarezerwuj spotkanie</h3><button class="sh-x" id="shX" aria-label="Zamknij">×</button></div><div class="steps2"><b>1. Termin</b><span>2. Podsumowanie</span></div><span class="sh-l">Showroom</span><div class="bk-seg" id="bkCity"></div><span class="sh-l">Rodzaj spotkania</span><div class="bk-seg" id="bkType"><button aria-pressed="true" data-t="showroom">W showroomie</button><button aria-pressed="false" data-t="online">Online</button></div><p class="bk-where" id="bkWhere"></p><span class="sh-l">Dzień</span><div class="days" id="bkDays"></div><span class="sh-l" id="bkSlotsL">Godzina</span><div class="slots" id="bkSlots"></div><div class="sh-f"><div class="sh-sum" id="bkSum"></div><button class="sh-go" id="bkGo" disabled>Dalej: podsumowanie ${arr}</button><p class="sh-note">Prototyp – terminy są przykładowe. W gotowej stronie pochodzą z kalendarza rezerwacji Deer Design.</p></div></div>`);
const CITIES=[['Warszawa','Showroom · ul. Skierniewicka 16/20, Warszawa'],['Kraków','Showroom · ul. Józefa Marcika 4A, Kraków'],['Trójmiasto','Showroom · ul. J. Słowackiego 19, bud. 6, Gdańsk']];
const DN=['niedz.','pon.','wt.','śr.','czw.','pt.','sob.'],MF=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const TIMES=[];for(let m=540;m<=960;m+=30)TIMES.push(`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`);
const bk={c:0,t:'showroom',d:null,h:null},days=[];{const d=new Date();d.setHours(12,0,0,0);while(days.length<12){d.setDate(d.getDate()+1);if(d.getDay()%6)days.push(new Date(d))}}
const seed=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
const free=(di,c,t)=>TIMES.map((_,ti)=>seed(days[di].getDate()+c*31+(t==='online'?7:0),ti)>.42);
const dayFree=(di,c,t)=>seed(days[di].getDate()*3+c,t==='online'?2:1)>.18?free(di,c,t).filter(Boolean).length:0;
const firstFree=(c,t)=>{for(let i=0;i<days.length;i++){if(!dayFree(i,c,t))continue;const k=free(i,c,t).indexOf(true);if(k>=0)return i}return 0};
const R=()=>{$('#bkCity').innerHTML=CITIES.map((c,i)=>`<button aria-pressed="${i===bk.c}" data-c="${i}">${c[0]}</button>`).join('');
 [...$('#bkType').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===bk.t));
 $('#bkWhere').innerHTML=`<svg><use href="#i-pin"/></svg>${bk.t==='online'?'Rozmowa wideo z Ekspertem Wnętrz – link wyślemy e-mailem':CITIES[bk.c][1]}`;
 if(bk.d===null||!dayFree(bk.d,bk.c,bk.t)){bk.d=firstFree(bk.c,bk.t);bk.h=null}
 $('#bkDays').innerHTML=days.map((d,i)=>{const n=dayFree(i,bk.c,bk.t);return `<button class="day" data-d="${i}" aria-pressed="${i===bk.d}" ${n?'':'disabled'}><small>${DN[d.getDay()]}</small><b>${d.getDate()}</b><i>${n?n+' wolne':'brak'}</i></button>`}).join('');
 const f=free(bk.d,bk.c,bk.t),d=days[bk.d];$('#bkSlotsL').textContent=`Godzina – ${DN[d.getDay()]} ${d.getDate()} ${MF[d.getMonth()]}`;
 $('#bkSlots').innerHTML=TIMES.map((t,i)=>`<button class="slot" data-h="${i}" aria-pressed="${i===bk.h}" ${f[i]?'':'disabled'}>${t}</button>`).join('');
 $('#bkSum').innerHTML=bk.h===null?'Wybierz godzinę.':`<b>${DN[d.getDay()]} ${d.getDate()} ${MF[d.getMonth()]}, ${TIMES[bk.h]}</b> · ${bk.t==='online'?'online':CITIES[bk.c][0]+', showroom'}`;$('#bkGo').disabled=bk.h===null};
const sheet=$('#sheet'),shBg=$('#shBg');
const openSh=o=>{sheet.classList.toggle('open',o);shBg.classList.toggle('open',o);sheet.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':'';if(o){R();$('#shX').focus()}};
sheet.addEventListener('click',e=>{const c=e.target.closest('[data-c]'),t=e.target.closest('[data-t]'),d=e.target.closest('[data-d]'),h=e.target.closest('[data-h]');
 if(c){bk.c=+c.dataset.c;bk.h=null;R()}if(t){bk.t=t.dataset.t;bk.h=null;R()}if(d&&!d.disabled){bk.d=+d.dataset.d;bk.h=null;R()}if(h&&!h.disabled){bk.h=+h.dataset.h;R()}});
$('#shX').onclick=()=>openSh(false);shBg.onclick=()=>openSh(false);addEventListener('keydown',e=>{if(e.key==='Escape'){openSh(false);setMenu(false)}});
$('#bkGo').onclick=()=>{openSh(false);const d=days[bk.d];say(`Krok 2: podsumowanie i dane kontaktowe – ${DN[d.getDay()]} ${d.getDate()} ${MF[d.getMonth()]}, ${TIMES[bk.h]}`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;e.preventDefault();if(b.dataset.city)bk.c=+b.dataset.city;setMenu(false);openSh(true)});
}

/* Raty – rysunek architektoniczny rysuje się „na żywo”, gdy sekcja wejdzie na ekran */
(()=>{const s=document.querySelector('[data-draw]');if(!s)return;const svg=s.querySelector('.plan'),li=[...s.querySelectorAll('.r-steps li')];if(!svg)return;
let t=0;const groups=['.d1','.d2','.d3'];groups.forEach((g,gi)=>{svg.querySelectorAll(g+' path').forEach(p=>{const L=p.getTotalLength?p.getTotalLength():300;const dur=Math.min(1.5,Math.max(.4,L/(gi?420:320)));p.style.setProperty('--d',t.toFixed(2)+'s');p.style.setProperty('--t',dur.toFixed(2)+'s');t+=dur*.31});li[gi]&&(li[gi]._at=gi?t*0.85:0)});
const d4=svg.querySelector('.d4'),d5=svg.querySelector('.d5');d4&&d4.style.setProperty('--d',t.toFixed(2)+'s');d5&&d5.style.setProperty('--d',(t+.6).toFixed(2)+'s');if(li[3])li[3]._at=t+.6;
let timers=[];const run=()=>{svg.classList.add('go');li.forEach(l=>timers.push(setTimeout(()=>l.classList.add('on'),(l._at||0)*1000)))};
const reset=()=>{timers.forEach(clearTimeout);timers=[];svg.classList.remove('go');li.forEach(l=>l.classList.remove('on'))};
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)run();else if(e.boundingClientRect.top>0)reset()}),{threshold:.35}).observe(s)})();

/* Skok do kotwicy z innej strony – element pod nagłówkiem, możliwie na środku ekranu */
(()=>{const go=()=>{const h=location.hash;if(!h||h.length<2)return;let el;try{el=document.querySelector(h)}catch(e){return}if(!el)return;const hd=(document.querySelector('.hd')||{}).offsetHeight||64,vh=innerHeight-hd,r=el.getBoundingClientRect(),top=r.top+scrollY-hd-Math.max(16,(vh-r.height)/2);scrollTo({top:Math.max(0,top),behavior:'instant'})};
if(location.hash){addEventListener('load',()=>setTimeout(go,60));setTimeout(go,300)}})();

/* Deer Connect – liczba od 0 i wjazd grafiki */
(()=>{const n=document.querySelector('[data-count]');const im=document.querySelector('.cat-img');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
 if(e.target===im){im.classList.add('in');return}
 const to=+n.dataset.count,suf=n.dataset.suf||'',t0=performance.now(),fmt=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
 const st=now=>{const x=Math.min(1,(now-t0)/2000),k=1-Math.pow(1-x,3);n.textContent=fmt(Math.round(to*k))+suf;if(x<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.3});
if(n){n.textContent='0'+(n.dataset.suf||'');io.observe(n)}if(im)io.observe(im)})();

/* Zalety – slider z licznikiem (mobile) */
(()=>{const l=document.getElementById('advList');if(!l)return;const num=document.getElementById('advNum'),c=[...l.children];
const up=()=>{const w=c[0].offsetWidth+10,end=l.scrollLeft+l.clientWidth>=l.scrollWidth-6,i=end?c.length-1:Math.min(c.length-1,Math.round(l.scrollLeft/w));num.textContent=String(i+1).padStart(2,'0')+' / '+String(c.length).padStart(2,'0')};
l.addEventListener('scroll',()=>requestAnimationFrame(up),{passive:true});
document.querySelectorAll('.adv-ctl button').forEach(b=>b.addEventListener('click',()=>l.scrollBy({left:(+b.dataset.dir)*(c[0].offsetWidth+10),behavior:'smooth'})));up()})();

/* Deer Connect (mobile) – telefon obok liczby i listy */
(()=>{const im=document.querySelector('.cat-img'),n=document.querySelector('.cat-n');if(!im||!n)return;const up=()=>{if(innerWidth>=1000){im.style.removeProperty('--ct');return}const p=im.parentElement.getBoundingClientRect(),r=n.getBoundingClientRect();im.style.setProperty('--ct',(r.top-p.top-30)+'px')};addEventListener('resize',up);addEventListener('load',up);up()})();
