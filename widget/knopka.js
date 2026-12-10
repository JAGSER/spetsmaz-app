/* Кнопка "Советы и игры" для spetzmaz.ru и shuster-foods.ru
   1) В меню сайта, там, где должна стоять кнопка: <span data-sp-knopka></span>
   2) Перед </body>: <script src="https://shuster.pomoshnik.ai/widget/knopka.js" data-site="spetzmaz" defer></script>
   data-site: spetzmaz | shuster. Необязательно: data-href (по умолчанию /sovety/), data-text, data-hint, data-popup, data-target (CSS-селектор места в меню) */
(function(){
if(window.__spKnopka)return;window.__spKnopka=1;
var me=document.currentScript||document.querySelector('script[src*="widget/knopka.js"]');
var D=function(k,v){return (me&&me.getAttribute('data-'+k))||v};
var site=D('site','spetzmaz')==='shuster'?'sh':'sp';
var href=D('href','/sovety/');
var onSovety=false;try{var hp=new URL(href,location.href).pathname.replace(/\/+$/,'');onSovety=!!hp&&location.pathname.replace(/\/+$/,'')===hp}catch(e){}
if(onSovety)return;
var B=(me&&me.src?me.src.replace(/[^\/]*$/,''):'https://shuster.pomoshnik.ai/widget/');
var C=site==='sp'?{acc:'#D7141A',acc2:'#a50e12',head:'man',ar:'183/172',text:D('text','Сыграй и получи скидку до 15%'),hint:D('hint','Где болит? Подскажу!'),eyes:[[31.15,44.19,8.2,11.63],[61.2,45.35,8.2,11.05]]}
 :{acc:'#1E7A45',acc2:'#145a32',text:D('text','Игры с призами'),popup:D('popup','Крутани колесо и забери подарок')};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var LS={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var SS={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
var base=':host{all:initial}*{box-sizing:border-box}a{text-decoration:none}'+
'.f{font:700 15px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-tap-highlight-color:transparent}'+
'.bt{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;border-radius:24px;padding:11px 20px;color:#fff;background:'+C.acc+';overflow:hidden;white-space:nowrap;cursor:pointer}'+
'.bt:hover{background:'+C.acc2+'}.bt:focus-visible{outline:3px solid '+C.acc2+';outline-offset:2px}'+
'.pl{animation:pulse 1.8s cubic-bezier(.45,0,.55,1) infinite}@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}'+
'.sh{position:absolute;top:0;bottom:0;width:40px;left:-70px;background:rgba(255,255,255,.45);transform:skewX(-20deg);animation:shine 3.4s infinite}@keyframes shine{0%,65%{left:-70px}100%{left:120%}}'+
'.hd{position:relative}.hd img{position:absolute;display:block}.hd .eb{left:0;top:0;width:100%;height:100%}'+
'.ee{animation:look 6s cubic-bezier(.45,0,.55,1) infinite}@keyframes look{0%,55%{transform:translate(0,0)}63%,70%{transform:translate(-1.6px,.3px)}77%,84%{transform:translate(1.6px,.3px)}90%,100%{transform:translate(0,0)}}'+
'@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
function head(w){return '<div class="hd" style="width:'+w+'px;aspect-ratio:'+C.ar+'"><img class="eb" alt="" src="'+B+C.head+'_ne.png">'+C.eyes.map(function(e,i){return '<img class="ee" alt="" src="'+B+C.head+'_e'+(i+1)+'.png" style="left:'+e[0]+'%;top:'+e[1]+'%;width:'+e[2]+'%;height:'+e[3]+'%">'}).join('')+'</div>'}
function shadow(host,css,html){var r=host.attachShadow?host.attachShadow({mode:'open'}):host;r.innerHTML='<style>'+base+css+'</style>'+html;return r}
function btn(){return '<a class="bt'+(site==='sp'?' pl':'')+'" href="'+esc(href)+'">'+(site==='sh'?'<span class="sh"></span>':'')+esc(C.text)+'</a>'}

/* Кнопка в меню: дед выглядывает сбоку из-за кнопки */
function menuButton(slot){
 var css=':host{display:inline-block;vertical-align:middle}.m{position:relative;display:inline-block;padding-left:'+(site==='sp'?'34px':'0')+'}'+
 '.pk{position:absolute;left:0;top:50%;width:44px;height:44px;margin-top:-22px;overflow:hidden;z-index:1}'+
 '.pk .hd{position:absolute;left:0;top:2px;transform:translateX(46px) rotate(12deg);animation:side 6s infinite}'+
 '@keyframes side{0%,50%,100%{transform:translateX(46px) rotate(12deg)}60%,88%{transform:translateX(2px) rotate(-8deg)}}';
 shadow(slot,css,'<span class="m f">'+(site==='sp'?'<span class="pk">'+head(40)+'</span>':'')+btn()+'</span>');
}

/* Плавающие элементы в углу */
function floating(inMenu){
 var host=document.createElement('div');host.id='sp-knopka';document.body.appendChild(host);
 var css='.w{position:fixed;right:20px;bottom:20px;z-index:2147483000}'+
 '.fb{box-shadow:0 6px 18px rgba(0,0,0,.22);padding:14px 22px;border-radius:28px}'+
 '.tp{position:absolute;right:30px;bottom:100%;width:60px;height:60px;overflow:hidden;pointer-events:none}'+
 '.tp .hd{margin-top:2px;transform:translateY(64px);animation:peek 6s infinite}@keyframes peek{0%,50%,100%{transform:translateY(64px)}60%,88%{transform:translateY(5px)}}'+
 '.bb,.cl{display:none!important}.fl{display:none;position:relative;width:66px;height:66px;border-radius:50%;background:'+C.acc+';box-shadow:0 6px 18px rgba(0,0,0,.25);place-items:center;cursor:pointer}'+
 '.fl::before{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid '+C.acc+';opacity:0}'+
 '.fl img{width:50px;height:auto;transform-origin:50% 90%}'+
 '.w.go .fl::before{animation:ring 1.4s ease-out 2}.w.go .fl img{animation:hop 1.1s cubic-bezier(.3,0,.3,1) 2}'+
 '@keyframes ring{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.55);opacity:0}}'+
 '@keyframes hop{0%,100%{transform:translateY(0) scale(1)}25%{transform:translateY(1px) scale(1.06,.94)}55%{transform:translateY(-7px) scale(.97,1.03)}80%{transform:translateY(0) scale(1.03,.97)}}'+
 '.bb{position:absolute;right:80px;bottom:14px;background:#fff;color:#1b1a19;border:1px solid #e6e1dc;border-radius:14px;padding:10px 14px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.15);opacity:0;transform:translateX(16px) scale(.85);transform-origin:100% 50%;transition:opacity .45s,transform .55s cubic-bezier(.2,.8,.2,1);pointer-events:none}'+
 '.w.hint .bb{opacity:1;transform:none}'+
 '.cl{position:absolute;right:-4px;top:-6px;width:24px;height:24px;border-radius:50%;border:0;background:#fff;color:#555;font:400 14px/24px system-ui;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer;padding:0;display:none}'+
 '.po{position:absolute;right:0;bottom:0;width:300px;max-width:calc(100vw - 28px);display:flex;gap:10px;align-items:center;background:#fff;color:#1b1a19;border-radius:16px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);transform:translateX(calc(100% + 40px));opacity:0;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .4s;pointer-events:none}'+
 '.w.pop .po{transform:none;opacity:1;pointer-events:auto}.w.pop .fb{opacity:0;pointer-events:none}.fb{transition:opacity .3s}'+
 '.po img{width:54px;height:54px;flex:none}.po p{margin:0 0 8px;font-size:15px;line-height:1.3}'+
 '.po .go{display:inline-block;background:'+C.acc+';color:#fff;border-radius:20px;padding:9px 16px;font-size:14px}'+
 '.px{align-self:flex-start;border:0;background:none;color:#888;font:400 20px/1 system-ui;width:32px;height:32px;cursor:pointer;flex:none}'+
 '@media (max-width:699px){.w{right:14px;bottom:14px}'+(site==='sp'?'.fb,.tp{display:none}.fl{display:grid}.cl{display:block!important}.bb{display:block!important}':'.fb{padding:12px 18px;font-size:14px}')+'}'+
 (inMenu?'.fb,.tp{display:none!important}':'');
 var h='<div class="w f">';
 if(site==='sp'){
  if(!inMenu)h+='<div class="tp">'+head(60)+'</div>';
  h+=btn().replace('class="bt','class="bt fb');
  var closed=+LS.get('spk_closed')||0;
  if(Date.now()-closed>3*864e5)h+='<a class="fl" href="'+esc(href)+'" aria-label="Советы и игры"><img alt="" src="'+B+'man_r.png"></a><button class="cl" aria-label="Скрыть">✕</button><div class="bb">'+esc(C.hint)+'</div>';
 }else{
  if(!inMenu)h+=btn().replace('class="bt','class="bt fb');
  h+='<div class="po" role="dialog" aria-label="Предложение"><img alt="" src="'+B+'panda.png"><div style="flex:1"><p>'+esc(C.popup)+'</p><a class="go" href="'+esc(href)+'">Играть</a></div><button class="px" aria-label="Закрыть">✕</button></div>';
 }
 h+='</div>';
 var r=shadow(host,css,h),w=r.querySelector('.w');
 if(site==='sp'&&r.querySelector('.fl')){
  /* подсказка "Где болит?" через 8 с, потом раз в 45 с, держится 6 с; герой подпрыгивает только вместе с ней */
  var show=function(){w.classList.add('hint','go');setTimeout(function(){w.classList.remove('hint')},6000);setTimeout(function(){w.classList.remove('go')},3000)};
  setTimeout(function(){show();setInterval(show,45000)},8000);
  r.querySelector('.cl').addEventListener('click',function(){LS.set('spk_closed',Date.now());host.remove()});
 }
 if(site==='sh'){
  /* окошко "Крутани колесо" через 25 с, один раз за визит */
  if(!SS.get('spk_pop'))setTimeout(function(){w.classList.add('pop');SS.set('spk_pop',1)},25000);
  r.querySelector('.px').addEventListener('click',function(){w.classList.remove('pop')});
 }
}

function mount(){
 var sel=D('target','');var slots=[].slice.call(document.querySelectorAll('[data-sp-knopka]'+(sel?','+sel:'')));
 slots.forEach(menuButton);
 floating(slots.length>0);
}
document.body?mount():document.addEventListener('DOMContentLoaded',mount);
})();
