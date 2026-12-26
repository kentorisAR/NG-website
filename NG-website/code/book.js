(()=>{
const L={
ru:{n:'Русский',who:'Наначи',pick:'Выбери, кто тебя поздравит',back:'Назад',none:'Озвучки на этом языке пока нет',soon:'Это поздравление ещё не готово',
t:`Ннаа! С Новым годом, мяш!
Вот и наступил новый год. Надеюсь, он принесёт тебе побольше радости, приятных встреч и спокойных дней. Не забывай отдыхать, вкусно есть и беречь себя — загонять себя до изнеможения совсем не дело, понял?
Даже если впереди будут трудности, не сдавайся. Ты уже прошёл немалый путь. Пусть рядом будут те, с кем тепло и спокойно.
Хех, что-то я разговорилась. С Новым годом тебя!
Твоя Наначи!`},
uk:{n:'Українська',who:'Наначі',pick:'Обери, хто тебе привітає',back:'Назад',none:'Озвучки цією мовою поки немає',soon:'Це привітання ще не готове',
t:`Ннаа! З Новим роком, мʼяш!
Ось і настав новий рік. Сподіваюся, він принесе тобі побільше радості, приємних зустрічей і спокійних днів. Не забувай відпочивати, смачно їсти й берегти себе — заганяти себе до знемоги зовсім не діло, зрозумів?
Навіть якщо попереду будуть труднощі, не здавайся. Ти вже пройшов чималий шлях. Нехай поруч будуть ті, з ким тепло і спокійно.
Хех, щось я розговорилася. З Новим роком тебе!
Твоя Наначі!`},
en:{n:'English',who:'Nanachi',pick:'Choose who will greet you',back:'Back',none:'No voice in this language yet',soon:'This greeting is not ready yet',
t:`Nnaa! Happy New Year!
The new year is here. I hope it brings you lots of joy, nice meetings and peaceful days. Don't forget to rest, eat tasty food and take care of yourself. Wearing yourself out is no good at all, got it?
Even if there are hard times ahead, don't give up. You've already come a long way. May you have people beside you who make you feel warm and at ease.
Heh, I've been talking too much. Happy New Year to you!
Yours, Nanachi!`},
ja:{n:'日本語',who:'ナナチ',pick:'お祝いしてくれるキャラを選んでね',back:'戻る',none:'この言語の音声はまだありません',soon:'このメッセージは準備中です',
t:`んなぁ！あけましておめでとう！
新しい年が来たぞ。うれしいことや、すてきな出会いや、おだやかな日がたくさんあるといいな。ちゃんと休んで、おいしいものを食べて、体を大事にするんだぞ。へとへとになるまで無理するのはダメだからな、わかったか？
この先つらいことがあっても、あきらめるなよ。お前はもう、ずいぶん長い道を歩いてきたんだ。そばにいてほっとできる人たちがいますように。
へへ、しゃべりすぎたな。今年もよろしくな！
ナナチより！`}};
/* голоса: добавь сюда файлы других языков и персонажей */
const ASUNA={ru:['Асуна',`С Новым годом! ❤️
Желаю тебе много счастья, радостных моментов и исполнения желаний! Не забывай заботиться о себе, отдыхать и дорожить близкими. Пусть новый год принесёт тебе тепло, улыбки и незабываемые воспоминания!
С любовью, Асуна ❤️`],uk:['Асуна',`З Новим роком! ❤️
Бажаю тобі багато щастя, радісних моментів і здійснення бажань! Не забувай дбати про себе, відпочивати й цінувати близьких. Нехай новий рік принесе тобі тепло, усмішки та незабутні спогади!
З любовʼю, Асуна ❤️`],en:['Asuna',`Happy New Year! ❤️
I wish you lots of happiness, joyful moments and wishes come true! Remember to take care of yourself, rest and cherish the people close to you. May the new year bring you warmth, smiles and unforgettable memories!
With love, Asuna ❤️`],ja:['アスナ',`あけましておめでとう！❤️
たくさんの幸せと楽しい時間が訪れて、願いが叶いますように！自分を大事にして、ゆっくり休んで、大切な人たちを大切にしてね。新しい年が、ぬくもりと笑顔と忘れられない思い出を運んでくれますように！
愛を込めて、アスナより ❤️`]};
const VOICE={2:{ru:'Asuna-02/voice/asuna-ru.mp3',uk:'Asuna-02/voice/asuna-uk.mp3',en:'Asuna-02/voice/asuna-en.mp3',ja:'Asuna-02/voice/asuna-ja.mp3'},1:{ru:'nanachi-01/voice/nanachi-ru.mp3',uk:'nanachi-01/voice/nanachi-uk.mp3',en:'nanachi-01/voice/nanachi-en.mp3',ja:'nanachi-01/voice/nanachi-ja.mp3'}};
document.head.insertAdjacentHTML('beforeend',`<style>
#bk{position:fixed;inset:0;z-index:2;background:#0b0d22cc;display:none;place-items:center;font-family:Georgia,serif;color:#4a2b18;perspective:1800px}
#bk.on{display:grid}
#book{position:relative;width:min(94vw,1000px);height:min(82vh,640px);display:grid;grid-template-columns:1fr 1fr;background:#6e2430;padding:12px;border-radius:14px;box-sizing:border-box;box-shadow:0 20px 60px #000a;animation:zoom .6s ease-out;transform-style:preserve-3d}
@keyframes zoom{from{transform:scale(.1) translateY(300%)}}
.pg{background:radial-gradient(#fff8e6,#efdcb4);padding:18px;overflow:auto;box-sizing:border-box;min-height:0;box-shadow:inset 0 0 30px #a9783c55}
#leaf{position:absolute;top:12px;bottom:12px;left:50%;width:calc(50% - 12px);background:linear-gradient(90deg,#d9bd8c,#fff6e0);transform-origin:left;display:none}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:10px}
#bk button{font:inherit;color:inherit;cursor:pointer;background:#f6e3b8;border:2px solid #b98a45;border-radius:10px;padding:6px 10px}
#bk .grid button{aspect-ratio:1;padding:0;font-size:clamp(10px,1.6vw,15px);overflow:hidden}
#bk button[aria-pressed=true]{background:#8f2f45;color:#fff}
#lang{position:fixed;top:40px;right:28px;display:flex;gap:6px;flex-wrap:wrap;justify-content:end}
#x{position:fixed;top:40px;left:28px}
#txt{white-space:pre-wrap;line-height:1.6;font-size:clamp(14px,1.8vw,19px)}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.ic{width:56px;height:56px;border-radius:50%;background:#d8b878;display:grid;place-items:center;font-size:26px}
#art{height:58%;margin:14px 0;border:2px dashed #b98a45;border-radius:12px;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;overflow:hidden}
#art img{width:100%;height:100%;min-height:0;object-fit:contain}
#open{position:fixed;z-index:1;border:0;background:none;cursor:pointer}
@media(max-width:700px){#book{grid-template-columns:1fr;grid-template-rows:1fr 1fr;height:74vh}#leaf{left:12px;width:calc(100% - 24px)}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<button id="open" aria-label="Открыть книгу"></button><div id="bk"><div id="book"><div class="pg" id="a"></div><div class="pg" id="b"></div><div id="leaf"></div></div><button id="x" aria-label="Закрыть книгу">✕</button><div id="lang"></div></div>`);
const $=i=>document.getElementById(i),v=new Audio();
let lang='ru',who=0,timer,wait,fv,fm,busy=false;
function fade(el,to,ms,id){clearInterval(id);const from=el.volume,s=Date.now();const i=setInterval(()=>{const k=Math.min(1,(Date.now()-s)/ms);el.volume=from+(to-from)*k;if(k===1)clearInterval(i)},40);return i}
function stop(){clearInterval(timer);clearTimeout(wait);clearInterval(fv);v.pause()}
function speak(){clearInterval(fv);v.currentTime=0;v.volume=0;v.play().catch(()=>{});fv=fade(v,1,1500)}
const langs=()=>Object.keys(L).map(k=>`<button data-l="${k}" aria-pressed="${k===lang}">${L[k].n}</button>`).join('');
function render(){
  stop();const T=L[lang],name=i=>i===1?T.who:i===2?ASUNA[lang][0]:i;
  $('lang').innerHTML=langs();
  if(!who){
    const g=s=>'<div class="grid">'+Array.from({length:20},(_,i)=>`<button data-c="${s+i}" title="${name(s+i)}">${s+i===1?`<img src="nanachi-01/nanachi.png" alt="${name(1)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%">`:s+i===2?`<img src="Asuna-02/asuna.jpg" alt="${name(2)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 15%">`:name(s+i)}</button>`).join('')+'</div>';
    $('a').innerHTML=g(1);$('b').innerHTML=g(21);
    fm=fade(m,.12,1200,fm);return}
  fm=fade(m,.02,500,fm);
  const file=(VOICE[who]||{})[lang],text=who===1?T.t:who===2?ASUNA[lang][1]:T.soon;
  $('a').innerHTML=`<button data-back>← ${T.back}</button><p id="txt"></p>`;
  $('b').innerHTML=`<div class="row"><div class="ic" style="overflow:hidden">${who===1?'<img src="nanachi-01/nanachi.png" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%">':who===2?'<img src="Asuna-02/asuna.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 15%">':who}</div><b>${name(who)}</b>${file?'<button data-play aria-label="Play">▶</button>':''}</div><div id="art">${who===1?'<img src="nanachi-01/nanachi.png" alt="" onerror="this.parentNode.textContent=\'🖼️\'">':who===2?'<img src="Asuna-02/asuna.jpg" alt="">':'🖼️'}</div><div class="row">${langs()}</div>${!file&&who===1?`<p><small>${T.none}</small></p>`:''}`;
  if((who===1||who===2)&&window.giftHook)giftHook(lang,v,$('b'),who);
  if(window.waveHook)waveHook(v,file,$('b'));
  let n=0;const chars=[...text];
  timer=setInterval(()=>{const p=$('txt');p.textContent=chars.slice(0,++n).join('');$('a').scrollTop=$('a').scrollHeight;if(n>=chars.length)clearInterval(timer)},60);
  if(file){v.src=file;wait=setTimeout(speak,2000)}
}
function flip(next,dir){
  if(busy)return;busy=true;stop();
  if(next)fm=fade(m,.02,500,fm);
  const f=$('leaf');f.style.display='block';
  const a=f.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:800,direction:dir,easing:'ease-in-out'});
  setTimeout(()=>{who=next;render()},400);
  a.onfinish=()=>{f.style.display='none';busy=false};
}
$('open').onclick=()=>{m.play().catch(()=>{});who=0;$('bk').classList.add('on');render()};
const close=()=>{stop();$('bk').classList.remove('on');fm=fade(m,.12,1200,fm)};
$('x').onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('bk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.l){lang=d.l;render()}else if(d.c)flip(+d.c,'normal');else if('back'in d)flip(0,'reverse');else if('play'in d){clearTimeout(wait);speak()}});
function place(){Object.assign($('open').style,{left:OX+470*S+'px',top:OY+735*S+'px',width:130*S+'px',height:62*S+'px'})}
addEventListener('resize',place);place();
})();
