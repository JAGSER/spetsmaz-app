/* Кнопка "Советы и игры" для spetzmaz.ru и shuster-foods.ru
   Подключение: <script src="https://shuster.pomoshnik.ai/widget/knopka.js" data-site="spetzmaz" defer></script>
   data-site: spetzmaz | shuster. Необязательно: data-href (по умолчанию /sovety/), data-text, data-hint, data-popup */
(function(){
if(window.__spKnopka)return;window.__spKnopka=1;
var me=document.currentScript||document.querySelector('script[src*="widget/knopka.js"]');
var D=function(k,v){return (me&&me.getAttribute('data-'+k))||v};
var site=D('site','spetzmaz')==='shuster'?'sh':'sp';
var href=D('href','/sovety/');
try{var hp=new URL(href,location.href).pathname.replace(/\/+$/,'');if(hp&&location.pathname.replace(/\/+$/,'')===hp)return}catch(e){}
var B=(me&&me.src?me.src.replace(/[^\/]*$/,''):'https://shuster.pomoshnik.ai/widget/');
var C=site==='sp'?{acc:'#D7141A',acc2:'#a50e12',head:'man',ar:'183/172',
  text:D('text','Сыграй и получи скидку до 15%'),hint:D('hint','Где болит? Подскажу!'),
  eyes:[[31.15,44.19,8.2,11.63],[61.2,45.35,8.2,11.05]]}
 :{acc:'#1E7A45',acc2:'#145a32',head:'panda',ar:'1/1',
  text:D('text','Игры с призами'),popup:D('popup','Крутани колесо и забери подарок'),
  eyes:[[23.44,42.19,16.41,17.97],[60.94,42.19,15.62,17.97]]};
var css=':host{all:initial}*{box-sizing:border-box}'+
'.w{position:fixed;right:20px;bottom:20px;z-index:2147483000;font:700 15px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-tap-highlight-color:transparent}'+
'a{text-decoration:none}'+
'.bt{position:relative;z-index:2;display:flex;align-items:center;gap:8px;border-radius:28px;padding:14px 22px;color:#fff;background:'+C.acc+';box-shadow:0 6px 18px rgba(0,0,0,.22);overflow:hidden;white-space:nowrap;animation:pulse 1.8s cubic-bezier(.45,0,.55,1) infinite;cursor:pointer}'+
'.bt:hover{background:'+C.acc2+'}'+
'.bt:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}'+
'.pk{position:absolute;right:30px;bottom:100%;width:60px;height:60px;overflow:hidden;pointer-events:none;z-index:1}'+
'.hd{position:relative;width:60px;margin-top:2px;transform:translateY(64px);animation:peek 5s infinite}'+
'.hd img{position:absolute;display:block}.hd .eb{left:0;top:0;width:100%;height:100%}'+
'.hd .ee{animation:look 5s cubic-bezier(.45,0,.55,1) infinite}'+
'@keyframes peek{0%,50%,100%{transform:translateY(64px)}60%,88%{transform:translateY(5px)}}'+
'@keyframes look{0%,55%{transform:translate(0,0)}63%,70%{transform:translate(-1.6px,.3px)}77%,84%{transform:translate(1.6px,.3px)}90%,100%{transform:translate(0,0)}}'+
'.sh{position:absolute;top:0;bottom:0;width:40px;left:-70px;background:rgba(255,255,255,.45);transform:skewX(-20deg);animation:shine 3.4s infinite}'+
'@keyframes shine{0%,65%{left:-70px}100%{left:120%}}'+
'.fl{display:none;position:relative;width:66px;height:66px;border-radius:50%;background:'+C.acc+';box-shadow:0 6px 18px rgba(0,0,0,.25);place-items:center;cursor:pointer}'+
'.fl::before{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid '+C.acc+';animation:ring 3.2s ease-out infinite}'+
'.fl img{width:50px;height:auto;animation:hop 3.2s cubic-bezier(.3,0,.3,1) infinite;transform-origin:50% 90%}'+
'@keyframes ring{0%{transform:scale(1);opacity:.7}60%,100%{transform:scale(1.55);opacity:0}}'+
'@keyframes hop{0%,40%,100%{transform:translateY(0) scale(1)}10%{transform:translateY(1px) scale(1.06,.94)}22%{transform:translateY(-7px) scale(.97,1.03)}32%{transform:translateY(0) scale(1.03,.97)}}'+
'.bb{position:absolute;right:80px;bottom:14px;background:#fff;color:#1b1a19;border:1px solid #e6e1dc;border-radius:14px;padding:10px 14px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.15);animation:bub 6.4s cubic-bezier(.3,0,.3,1) infinite;transform-origin:100% 50%}'+
'@keyframes bub{0%,8%{opacity:0;transform:translateX(16px) scale(.85)}18%,80%{opacity:1;transform:none}90%,100%{opacity:0;transform:translateX(10px) scale(.92)}}'+
'.po{position:absolute;right:0;bottom:calc(100% + 76px);width:290px;max-width:calc(100vw - 28px);display:flex;gap:10px;align-items:center;background:#fff;color:#1b1a19;border-radius:16px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.25);transform:translateX(calc(100% + 40px));opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .3s}'+
'.po.on{transform:none;opacity:1}'+
'.po img{width:54px;height:54px;flex:none}.po p{margin:0 0 8px;font-size:15px;line-height:1.3}'+
'.po .go{display:inline-block;background:'+C.acc+';color:#fff;border-radius:20px;padding:9px 16px;font-size:14px}'+
'.px{align-self:flex-start;border:0;background:none;color:#888;font:400 20px/1 system-ui;width:32px;height:32px;cursor:pointer;flex:none}'+
'@media (max-width:699px){.w{right:14px;bottom:14px}.bt{padding:12px 18px;font-size:14px}'+(site==='sp'?'.bt,.pk{display:none}.fl{display:grid}':'')+'}'+
(site==='sh'?'.bt{animation:none}.po{bottom:calc(100% + 14px)}':'')+'@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
var head='<div class="hd" style="aspect-ratio:'+C.ar+'"><img class="eb" alt="" src="'+B+C.head+'_ne.png">'+C.eyes.map(function(e,i){return '<img class="ee" alt="" src="'+B+C.head+'_e'+(i+1)+'.png" style="left:'+e[0]+'%;top:'+e[1]+'%;width:'+e[2]+'%;height:'+e[3]+'%">'}).join('')+'</div>';
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var html='<div class="w">'+(site==='sp'?'<div class="pk">'+head+'</div>':'')+'<a class="bt" href="'+esc(href)+'">'+(site==='sh'?'<span class="sh"></span>':'')+esc(C.text)+'</a>';
if(site==='sp')html+='<a class="fl" href="'+esc(href)+'" aria-label="Советы и игры"><img alt="" src="'+B+'man_r.png"></a><div class="bb fl2">'+esc(C.hint)+'</div>';
if(site==='sh')html+='<div class="po" role="dialog" aria-label="Предложение"><img alt="" src="'+B+'panda.png"><div style="flex:1"><p>'+esc(C.popup)+'</p><a class="go" href="'+esc(href)+'">Играть</a></div><button class="px" aria-label="Закрыть">✕</button></div>';
html+='</div>';
function mount(){
 var host=document.createElement('div');host.id='sp-knopka';document.body.appendChild(host);
 var r=host.attachShadow?host.attachShadow({mode:'open'}):host;
 r.innerHTML='<style>'+css+(site==='sp'?'.fl2{display:none}@media (max-width:699px){.fl2{display:block}}':'')+'</style>'+html;
 var po=r.querySelector('.po');
 if(po){var k='spk_pop';var seen=0;try{seen=sessionStorage.getItem(k)}catch(e){}
  if(!seen)setTimeout(function(){po.classList.add('on');try{sessionStorage.setItem(k,1)}catch(e){}},3000);
  r.querySelector('.px').addEventListener('click',function(){po.classList.remove('on')});}
}
document.body?mount():document.addEventListener('DOMContentLoaded',mount);
})();
