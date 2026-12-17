const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const bar=q('.kop'),navMenu=q('#nav'),sub=all('.subnav button');
function compact(){bar.classList.toggle('scrolled',scrollY>84)}compact();addEventListener('scroll',compact,{passive:true});
function closeAll(){sub.forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})}
sub.forEach(b=>b.onclick=()=>{let open=b.nextElementSibling.hidden;closeAll();b.setAttribute('aria-expanded',open);b.nextElementSibling.hidden=!open});
document.addEventListener('click',e=>{if(!e.target.closest('.subnav'))closeAll();if(!e.target.closest('header')||e.target.closest('nav a')){navMenu.classList.remove('show');q('.toggle').setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();navMenu.classList.remove('show');q('.toggle').setAttribute('aria-expanded',false)}});
q('.wipe input').oninput=e=>q('.wipe').style.setProperty('--x',e.target.value+'%');
const motion=matchMedia('(prefers-reduced-motion: no-preference)');

const track=q('.rail'),viewport=q('.venster'),items=Array.from(track.children);
let moving=false,commands=[];
function updateReviews(){
 const count=Number(getComputedStyle(track).getPropertyValue('--count'));
 Array.from(track.children).forEach((el,i)=>el.setAttribute('aria-hidden',i>=count?'true':'false'));
 q('.positie').textContent=String(items.indexOf(track.firstElementChild)+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');
}
function slide(dir){
 if(moving){commands.push(dir);return}
 moving=true;
 const distance=track.children[1].getBoundingClientRect().left-track.children[0].getBoundingClientRect().left;
 if(dir<0)track.prepend(track.lastElementChild);
 function finish(){
  if(dir>0)track.append(track.firstElementChild);
  updateReviews();moving=false;
  if(commands.length)slide(commands.shift());
 }
 if(!motion.matches||!track.animate){finish();return}
 const offset='translateX(-'+distance+'px)';
 const anim=track.animate([{transform:dir>0?'none':offset},{transform:dir>0?offset:'none'}],{duration:460,easing:'cubic-bezier(.24,.74,.18,1)'});
 anim.onfinish=anim.oncancel=finish;
}
all('.controls button').forEach(button=>button.onclick=()=>slide(Number(button.dataset.dir)));
q('#ervaringen').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();slide(e.key==='ArrowRight'?1:-1)}});
let touch;
viewport.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null;
viewport.ontouchcancel=()=>touch=null;
viewport.ontouchend=e=>{if(!touch)return;const t=e.changedTouches[0],x=touch.clientX-t.clientX,y=touch.clientY-t.clientY;touch=null;if(Math.abs(x)>42&&Math.abs(x)>Math.abs(y)*1.3)slide(Math.sign(x))};
updateReviews();window.addEventListener('resize',updateReviews);
if(motion.matches&&'IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('showup');obs.unobserve(e.target)}}),{threshold:.04});all('.v .duo,.projectkop,.werken,.reviewsTitle,.proces h2,.area,.diensten-links').forEach(el=>obs.observe(el))}
if(motion.matches&&'IntersectionObserver' in window){const counter=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;counter.disconnect();all('.cijfers div b').forEach(el=>{const amount=parseInt(el.textContent),start=performance.now();function count(t){let p=Math.max(0,Math.min(1,(t-start)/850));el.textContent=Math.round(amount*(1-(1-p)**3))+'+';if(p<1)requestAnimationFrame(count)}requestAnimationFrame(count)})});counter.observe(q('.cijfers'))}
q('.toggle').onclick=()=>{closeAll();q('.toggle').setAttribute('aria-expanded',String(navMenu.classList.toggle('show')))};
bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget)&&e.relatedTarget)closeAll()});
all('.keuzes details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)all('.keuzes details').forEach(other=>{if(other!==el)other.open=false})}));

;(()=>{
function getPageIntent(){
    var path = window.location.pathname.toLowerCase();
    var title = (document.querySelector('h1') || {}).textContent || '';
    var intent = {
      key: 'default',
      tone: 'green',
      kicker: 'Dakvraag laten beoordelen',
      stickyLabel: 'Direct hulp nodig?',
      stickyBadge: 'Gratis',
      stickyButton: 'Dakinspectie aanvragen',
      modalTitle: 'Vertel kort wat er aan de hand is',
      modalText: 'Beschrijf wat u ziet of vermoedt. We beoordelen of inspectie, opsporing, spoedherstel of een gerichte reparatie de logische vervolgstap is.',
      aanvraag: 'Gratis dakinspectie',
      urgentie: 'Ik twijfel en wil advies',
      stripTitle: 'Niet zeker welke vervolgstap past?',
      stripText: 'Kies niet op gevoel. Laat kort meekijken, dan weet u of inspectie, opsporing of gericht herstel logisch is.',
      primary: 'Situatie laten beoordelen',
      secondary: 'Bel direct'
    };

    if(path.indexOf('spoed') !== -1 || path.indexOf('nood') !== -1){
      return Object.assign(intent, {
        key: 'spoed',
        tone: 'orange',
        kicker: 'Spoed of actieve lekkage',
        stickyLabel: 'Water komt binnen?',
        stickyBadge: 'Spoed',
        stickyButton: 'Schade beperken',
        modalTitle: 'Laat snel inschatten wat nodig is',
        modalText: 'Bij actieve lekkage draait het eerst om schade beperken. Beschrijf kort wat er gebeurt, dan bepalen we of noodreparatie of directe opvolging verstandig is.',
        aanvraag: 'Spoed of noodreparatie',
        urgentie: 'Er komt nu water binnen',
        stripTitle: 'Komt er nu water binnen?',
        stripText: 'Dan is eerst schade beperken belangrijker dan uitgebreid vergelijken. Geef kort door wat er gebeurt of bel direct.',
        primary: 'Spoedhulp aanvragen'
      });
    }

    if(path.indexOf('lekkage') !== -1 || path.indexOf('lekkages') !== -1){
      return Object.assign(intent, {
        key: 'lekkage',
        kicker: 'Oorzaak laten bepalen',
        stickyLabel: 'Lekkage of vocht?',
        stickyButton: 'Oorzaak laten bepalen',
        modalTitle: 'Laat de lekkage gericht beoordelen',
        modalText: 'Water wordt vaak ergens anders zichtbaar dan waar het binnenkomt. Beschrijf het symptoom, dan helpen we kiezen tussen opsporen, inspectie of herstel.',
        aanvraag: 'Daklekkage of vochtplek',
        urgentie: 'Ik zie vocht of schade',
        stripTitle: 'Ziet u vocht, schimmel of druppelsporen?',
        stripText: 'Start met de oorzaak. Dat voorkomt gokreparaties en maakt duidelijk welke lekkagepagina of dienst past.',
        primary: 'Oorzaak laten bepalen'
      });
    }

    if(path.indexOf('dakinspectie') !== -1 || path.indexOf('gratis-dakinspectie') !== -1){
      return Object.assign(intent, {
        key: 'inspectie',
        kicker: 'Rustig laten beoordelen',
        stickyLabel: 'Twijfel over uw dak?',
        stickyButton: 'Inspectie aanvragen',
        modalTitle: 'Vraag een dakinspectie aan',
        modalText: 'Beschrijf waarom u twijfelt. We kijken of inspectie genoeg is of dat lekkage opsporen of gericht herstel logischer is.',
        aanvraag: 'Gratis dakinspectie',
        urgentie: 'Preventieve inspectie',
        stripTitle: 'Twijfel hoeft geen gok te blijven',
        stripText: 'Een inspectie geeft duidelijkheid over de staat van het dak en voorkomt onnodig herstel.',
        primary: 'Dak laten beoordelen'
      });
    }

    if(path.indexOf('kennisbank') !== -1 || path.indexOf('/blog/') !== -1){
      return Object.assign(intent, {
        key: 'kennisbank',
        kicker: 'Twijfel laten meekijken',
        stickyLabel: 'Twijfelt u nog?',
        stickyButton: 'Laat meekijken',
        modalTitle: 'Laat uw situatie kort beoordelen',
        modalText: 'Heeft u na het lezen nog twijfel? Beschrijf uw situatie, dan helpen we bepalen of inspectie, afwachten of herstel logisch is.',
        aanvraag: 'Gratis dakinspectie',
        urgentie: 'Ik twijfel en wil advies',
        stripTitle: 'Van informatie naar zekerheid',
        stripText: 'Herkent u uw situatie in dit artikel? Laat kort meekijken voordat u conclusies trekt.',
        primary: 'Twijfel laten beoordelen'
      });
    }

    if(path.indexOf('diensten') !== -1 || title.toLowerCase().indexOf('dienst') !== -1){
      return Object.assign(intent, {
        key: 'diensten',
        kicker: 'Juiste dakdienst kiezen',
        stickyLabel: 'Welke dienst past?',
        stickyButton: 'Route laten kiezen',
        modalTitle: 'Welke dakdienst past bij uw situatie?',
        modalText: 'Beschrijf het dakdeel en wat u ziet. We helpen kiezen tussen inspectie, lekkage opsporen, schoorsteenwerk, loodwerk, renovatie of spoedherstel.',
        aanvraag: 'Dakrenovatie of ander dakwerk',
        urgentie: 'Ik twijfel en wil advies',
        stripTitle: 'Niet zeker welke dienst u nodig heeft?',
        stripText: 'Vertel welk dakdeel speelt. Wij sturen u naar de juiste route of adviseren eerst een inspectie.',
        primary: 'Dienst laten kiezen'
      });
    }

    return intent;
  }
function initStickyCTA(){
    var cta = document.querySelector('.sticky-cta');
    var hideSentinel = document.getElementById('hideStickySentinel');
    var isNearBottomCTA = false;
    var intent = getPageIntent();
    var path = window.location.pathname.toLowerCase();
    var isContactPage = path.indexOf('/contact') !== -1 || path === '/contact/' || path === '/contact';
    var isHomePage = document.querySelector('.home-main') || path === '/' || path.endsWith('/index.html');
    var isContextPage = path.indexOf('/kennisbank/') !== -1 || path.indexOf('/blog/') !== -1 || path.indexOf('/over-ons/uitgevoerde-projecten/') !== -1;
    var isPremiumServicePage = !!document.querySelector('main.premium-page') && path.indexOf('/diensten/') !== -1;

    document.documentElement.classList.toggle('sticky-contextual-enabled', (isContextPage || isPremiumServicePage) && !isContactPage);

    if(cta){
      var box = cta.querySelector('.sticky-cta__box');
      var label = cta.querySelector('.sticky-cta__label');
      var badge = cta.querySelector('.sticky-cta__free-badge');
      var primary = cta.querySelector('.sticky-cta__inspect');

      cta.dataset.intent = intent.key;
      if(box) box.dataset.tone = intent.tone;
      if(label) label.innerHTML = '<span class="dot"></span> ' + intent.stickyLabel;
      if(badge) badge.textContent = intent.stickyBadge;
      if(primary){
        primary.innerHTML = '<span class="sticky-cta__free-badge">' + intent.stickyBadge + '</span>' + intent.stickyButton;
        primary.setAttribute('data-contact-intent', intent.key);
      }
    }

    function toggleCTA(){
      if(!cta) return;
      var showMobile = false;
      if(window.innerWidth <= 760 && !isContactPage && !isNearBottomCTA){
        if(isHomePage){
          var hero = document.querySelector('.hero');
          var heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 520;
          showMobile = window.scrollY > Math.max(280, heroBottom - window.innerHeight + 120);
        } else {
          showMobile = window.scrollY > 180;
        }
      }

      document.documentElement.classList.toggle('sticky-mobile-visible', showMobile);

      var desktopMinWidth = (isContextPage || isPremiumServicePage) ? 1024 : 1200;
      var desktopScrollY = isPremiumServicePage ? -1 : (isContextPage ? 120 : 300);

      if(window.innerWidth > desktopMinWidth && window.scrollY > desktopScrollY && !isNearBottomCTA && !isContactPage){
        cta.classList.add('is-visible');
      } else {
        cta.classList.remove('is-visible');
      }
    }

    if(!cta) return;
    window.addEventListener('scroll', toggleCTA, { passive: true });
    window.addEventListener('resize', toggleCTA);

    if(hideSentinel && 'IntersectionObserver' in window){
      var stickyObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          isNearBottomCTA = entry.isIntersecting;
          toggleCTA();
        });
      }, { rootMargin: '0px 0px -35% 0px' });
      stickyObserver.observe(hideSentinel);
    }

    toggleCTA();
  }

  
initStickyCTA();})();
;(()=>{
 const line=q('.leeslijn');
 let queued=false;
 function paint(){
  queued=false;
  const max=document.documentElement.scrollHeight-innerHeight;
  line.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 for(const name of ['scroll','resize','pageshow','load'])addEventListener(name,schedule,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
 paint();
 if(motion.matches && 'IntersectionObserver' in window){
  const stamps=new IntersectionObserver(entries=>{
   let order=0;
   for(const e of entries)if(e.isIntersecting){
    e.target.style.setProperty('--delay',order++*240+'ms');
    e.target.classList.add('inkt');
    stamps.unobserve(e.target);
   }
  },{threshold:.55});
  all('.step').forEach(card=>{
   const el=card.querySelector('.stempel');
   if(!el)return;
   stamps.observe(el);
   function replay(){
    if(!motion.matches)return;
    stamps.unobserve(el);
    el.style.setProperty('--delay','0ms');
    el.classList.remove('inkt');
    void el.offsetWidth;
    el.classList.add('inkt');
   }
   card.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')replay()});
   card.addEventListener('click',e=>{if(e.pointerType==='touch')replay()});
  });
 }
})();