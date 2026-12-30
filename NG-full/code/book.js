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
const HINATA={ru:['Хината',`С Новым годом! 💜
Я... я очень хочу пожелать тебе счастья, тепла и спокойных дней. Пусть рядом будут люди, которые поддержат тебя, а мечты постепенно сбываются. И, пожалуйста, не забывай верить в себя. У тебя обязательно всё получится!
С теплом, Хината 💜`],uk:['Хіната',`З Новим роком! 💜
Я... я дуже хочу побажати тобі щастя, тепла та спокійних днів. Нехай поруч будуть люди, які підтримають тебе, а мрії поступово здійснюються. І, будь ласка, не забувай вірити в себе. У тебе обов'язково все вийде!
З теплом, Хіната 💜`],en:['Hinata',`Happy New Year! 💜
I... I really want to wish you happiness, warmth and peaceful days. May you have people beside you who support you, and may your dreams come true little by little. And please, don't forget to believe in yourself. You can definitely do it!
Warmly, Hinata 💜`],ja:['ヒナタ',`あけましておめでとうございます！💜
わ、私は…あなたに幸せと、ぬくもりと、おだやかな日々がたくさん訪れますようにって、心から願っています。支えてくれる人がそばにいて、夢が少しずつ叶いますように。それから、どうか自分を信じることを忘れないでください。きっとうまくいきます！
心を込めて、ヒナタより 💜`]};
const KIRITO={ru:['Кирито',`С Новым годом!
Желаю тебе удачи, новых достижений и верных друзей рядом! Пусть впереди ждут интересные приключения, а любые трудности станут лишь очередным испытанием, которое ты сможешь преодолеть.
Увидимся в следующем приключении!`],uk:['Кіріто',`З Новим роком!
Бажаю тобі удачі, нових досягнень і вірних друзів поруч! Нехай попереду чекають цікаві пригоди, а будь-які труднощі стануть лише черговим випробуванням, яке ти зможеш подолати.
Побачимося в наступній пригоді!`],en:['Kirito',`Happy New Year!
I wish you good luck, new achievements and loyal friends by your side! May exciting adventures lie ahead, and may every hardship be just another challenge you can overcome.
See you in the next adventure!`],ja:['キリト',`あけましておめでとう！
幸運と新しい目標の達成、そして信頼できる仲間に恵まれる一年になりますように！この先にはわくわくする冒険が待っていて、どんな困難も乗り越えられる新しい挑戦になりますように。
次の冒険でまた会おう！`]};
const PIKA={ru:['Пикачу',`Пика-пика! С Новым годом! ⚡
Желаю тебе много радости, весёлых приключений и настоящих друзей рядом! Пусть каждый день приносит что-нибудь хорошее, а улыбка никогда не исчезает с твоего лица!
Пика-пика! Удачи тебе! 💛`],uk:['Пікачу',`Піка-піка! З Новим роком! ⚡
Бажаю тобі багато радості, веселих пригод і справжніх друзів поруч! Нехай кожен день приносить щось хороше, а усмішка ніколи не зникає з твого обличчя!
Піка-піка! Удачі тобі! 💛`],en:['Pikachu',`Pika-pika! Happy New Year! ⚡
I wish you lots of joy, fun adventures and true friends by your side! May every day bring something good, and may your smile never fade!
Pika-pika! Good luck! 💛`],ja:['ピカチュウ',`ピカピカ！あけましておめでとう！⚡
たくさんの喜びと楽しい冒険、そして本当の友達に恵まれますように！毎日いいことがあって、笑顔がずっと消えませんように！
ピカピカ！がんばってね！💛`]};
const YUNO={"ru": ["Юно", "С Новым годом! 💗\nХе-хе~ Я так долго ждала этого дня! Уже записала в дневник: этот год будет очень счастливым! Пусть он принесёт тебе много улыбок, верных друзей и исполнение желаний.\nКстати, я оставила для тебя кое-что под ёлкой. Посмотри за сиреневым подарком… Я уверена, ты его найдёшь. 💗\nТвоя подруга Юно~"], "uk": ["Юно", "З Новим роком! 💗\nХе-хе~ Я так довго чекала на цей день! Уже записала у щоденник: цей рік буде дуже щасливим! Нехай він принесе тобі багато усмішок, вірних друзів і здійснення бажань.\nДо речі, я залишила для тебе дещо під ялинкою. Зазирни за бузковий подарунок… Я впевнена, ти його знайдеш. 💗\nТвоя подруга Юно~"], "en": ["Yuno", "Happy New Year! 💗\nHehe~ I have been waiting so long for this day! I have already written in my diary: this year is going to be a very happy one! May it bring you lots of smiles, loyal friends and wishes come true.\nBy the way, I left something for you under the tree. Look behind the lilac present… I know you'll find it. 💗\nYour friend, Yuno~"], "ja": ["ユノ", "あけましておめでとう！💗\nえへへ〜！この日をずっと待ってたの！もう日記に書いておいたよ。今年はとっても幸せな一年になるって！笑顔と、信じられる友達がたくさんできて、願いが叶いますように。\nそうそう、ツリーの下に小さなものを置いておいたの。紫色のプレゼントの後ろを見てね…きっと見つけられるよ。💗\nあなたの友達、ユノより〜"]};
const VOICE={6:{ru:'Yuno-06/voice/yuno-ru.mp3',uk:'Yuno-06/voice/yuno-uk.mp3',en:'Yuno-06/voice/yuno-en.mp3',ja:'Yuno-06/voice/yuno-ja.mp3'},5:{ru:'Pikachu-05/voice/pikachu.mp3',uk:'Pikachu-05/voice/pikachu.mp3',en:'Pikachu-05/voice/pikachu.mp3',ja:'Pikachu-05/voice/pikachu.mp3'},4:{ru:'Kirito-04/voice/kirito-ru.mp3',uk:'Kirito-04/voice/kirito-uk.mp3',en:'Kirito-04/voice/kirito-en.mp3',ja:'Kirito-04/voice/kirito-ja.mp3'},3:{ru:'Hinata-03/voice/hinata-ru.mp3',uk:'Hinata-03/voice/hinata-uk.mp3',en:'Hinata-03/voice/hinata-en.mp3',ja:'Hinata-03/voice/hinata-ja.mp3'},2:{ru:'Asuna-02/voice/asuna-ru.mp3',uk:'Asuna-02/voice/asuna-uk.mp3',en:'Asuna-02/voice/asuna-en.mp3',ja:'Asuna-02/voice/asuna-ja.mp3'},1:{ru:'nanachi-01/voice/nanachi-ru.mp3',uk:'nanachi-01/voice/nanachi-uk.mp3',en:'nanachi-01/voice/nanachi-en.mp3',ja:'nanachi-01/voice/nanachi-ja.mp3'}};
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
function speak(){clearInterval(fv);v.currentTime=0;v.volume=0;v.play().catch(()=>window.dispatchEvent(new CustomEvent('greeting:audio-failed',{detail:{who}})));fv=fade(v,1,1500)}
const langs=()=>Object.keys(L).map(k=>`<button data-l="${k}" aria-pressed="${k===lang}">${L[k].n}</button>`).join('');
function render(){
  stop();const T=L[lang];window.setGiftLanguage?.(lang);const name=i=>i===1?T.who:i===2?ASUNA[lang][0]:i===3?HINATA[lang][0]:i===4?KIRITO[lang][0]:i===5?PIKA[lang][0]:i===6?YUNO[lang][0]:i;
  $('lang').innerHTML=langs();
  if(!who){
    const g=s=>'<div class="grid">'+Array.from({length:20},(_,i)=>`<button data-c="${s+i}" title="${name(s+i)}">${s+i===1?`<img src="nanachi-01/nanachi-newyear.jpg" alt="${name(1)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%">`:s+i===2?`<img src="Asuna-02/asuna.jpg" alt="${name(2)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 15%">`:s+i===3?`<img src="Hinata-03/hinata.jpg" alt="${name(3)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 23%">`:s+i===4?`<img src="Kirito-04/kirito.jpg" alt="${name(4)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 5%">`:s+i===5?`<img src="Pikachu-05/pikachu.jpg" alt="${name(5)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 45%">`:s+i===6?`<img src="Yuno-06/yuno.jpg" alt="${name(6)}" style="width:100%;height:100%;object-fit:cover;object-position:50% 10%">`:name(s+i)}</button>`).join('')+'</div>';
    $('a').innerHTML=g(1);$('b').innerHTML=g(21);
    fm=fade(m,.12,1200,fm);return}
  fm=fade(m,.02,500,fm);
  const file=(VOICE[who]||{})[lang],text=who===1?T.t:who===2?ASUNA[lang][1]:who===3?HINATA[lang][1]:who===4?KIRITO[lang][1]:who===5?PIKA[lang][1]:who===6?YUNO[lang][1]:T.soon;
  $('a').innerHTML=`<button data-back>← ${T.back}</button><p id="txt"></p>`;
  $('b').innerHTML=`<div class="row"><div class="ic" style="overflow:hidden">${who===1?'<img src="nanachi-01/nanachi-newyear.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%">':who===2?'<img src="Asuna-02/asuna.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 15%">':who===3?'<img src="Hinata-03/hinata.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 23%">':who===4?'<img src="Kirito-04/kirito.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 5%">':who===5?'<img src="Pikachu-05/pikachu.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 45%">':who===6?'<img src="Yuno-06/yuno.jpg" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 10%">':who}</div><b>${name(who)}</b>${file?'<button data-play aria-label="Play">▶</button>':''}</div><div id="art">${who===1?'<img src="nanachi-01/nanachi-newyear.jpg" alt="" onerror="this.parentNode.textContent=\'🖼️\'">':who===2?'<img src="Asuna-02/asuna.jpg" alt="">':who===3?'<img src="Hinata-03/hinata.jpg" alt="">':who===4?'<img src="Kirito-04/kirito.jpg" alt="">':who===5?'<img src="Pikachu-05/pikachu.jpg" alt="">':who===6?'<img src="Yuno-06/yuno.jpg" alt="">':'🖼️'}</div><div class="row">${langs()}</div>${!file&&who===1?`<p><small>${T.none}</small></p>`:''}`;
  if(who>=1&&who<=6&&window.giftHook)giftHook(lang,v,$('b'),who);
  if(window.waveHook)waveHook(v,file,$('b'));
  let n=0;const chars=[...text];
  timer=setInterval(()=>{
    const p=$('txt');p.textContent=chars.slice(0,++n).join('');$('a').scrollTop=$('a').scrollHeight;
    if(n>=chars.length){clearInterval(timer);window.dispatchEvent(new CustomEvent('greeting:text-complete',{detail:{who}}))}
  },60);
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

let yunoGreetingUnlocked=false;
// Require completing Yuno's greeting in this page session before the easter egg can be opened.
try{sessionStorage.removeItem('yunoGreetingComplete')}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>
#yuno-secret{position:fixed;inset:0;z-index:30;display:none;place-items:center;background:#100b1dcc;padding:12px;box-sizing:border-box}
#yuno-secret.on{display:grid}
#yuno-secret-card{position:relative;width:min(96vw,1400px);aspect-ratio:1665/937;max-height:92vh;display:block;overflow:hidden}
#yuno-secret-card picture{display:block;width:100%;height:100%}
#yuno-secret-art{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 12px 28px #0009)}
#yuno-secret-open{position:absolute;left:58.8%;top:76.2%;width:25.5%;height:10.5%;padding:0;border:0;border-radius:40px;background:transparent;cursor:pointer;z-index:4;touch-action:manipulation}
#yuno-secret-open:hover{background:#ffffff0a}
#yuno-secret-open:focus-visible{outline:3px solid #fff;outline-offset:3px}
#yuno-secret-close{position:absolute;z-index:5;right:1%;top:1%;width:38px;height:38px;border:1px solid #e9c9ff;border-radius:50%;background:#54236e;color:white;font-size:24px;line-height:1;cursor:pointer}
@media(max-width:600px){#yuno-secret{padding:5px}#yuno-secret-card{width:98vw;max-height:90vh}#yuno-secret-close{width:32px;height:32px;font-size:20px}}
.yuno-tap-burst{position:fixed;z-index:1000;pointer-events:none;width:1px;height:1px}
.yuno-tap-burst span{position:absolute;left:0;top:0;color:#ffe7a0;font-size:20px;font-weight:bold;text-shadow:0 0 8px #d69aff,0 0 16px #ffdc83;animation:yuno-tap-pop .68s ease-out forwards}
.yuno-tap-burst span:nth-child(3n){color:#e6c7ff}
@keyframes yuno-tap-pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.35)}18%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--distance)),calc(-50% - var(--distance))) scale(.8) rotate(70deg)}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="yuno-secret"><div id="yuno-secret-card"><button id="yuno-secret-close" aria-label="Закрыть">×</button><img id="yuno-secret-art" src="Yuno-06/yuno-santa-card.png" alt="Новогоднее послание от Юно" loading="lazy" decoding="async"><button id="yuno-secret-open" aria-label="Посмотреть подарок"></button></div></div>`);
function yunoGiftAlreadyClaimed(){
 try{
  if(localStorage.getItem('yunoSantaGiftClaimed')==='1')return true;
  const saved=JSON.parse(localStorage.getItem('bag')||'[]');
  return Array.isArray(saved)&&saved.includes('y-santa-finger');
 }catch(e){return false}
}
function showYunoSecret(){
 if(!yunoGreetingUnlocked||yunoGiftAlreadyClaimed())return;
 $('yuno-secret').classList.add('on');
}
window.addEventListener('greeting:complete',e=>{
 if(e.detail?.who===6){
  yunoGreetingUnlocked=true;
  try{sessionStorage.setItem('yunoGreetingComplete','1')}catch(err){}
 }
});
$('yuno-secret-close').onclick=()=> $('yuno-secret').classList.remove('on');
$('yuno-secret-open').onclick=()=>{
 $('yuno-secret').classList.remove('on');
 window.showSecretYunoGift?.();
};
$('yuno-secret').addEventListener('click',e=>{if(e.target.id==='yuno-secret')$('yuno-secret').classList.remove('on')});
let yunoGiftTaps=0;
try{localStorage.removeItem('yunoGiftTaps')}catch(e){}
c.addEventListener('click',event=>{
 if($('bk').classList.contains('on')||$('yuno-secret').classList.contains('on')||!yunoGreetingUnlocked||yunoGiftAlreadyClaimed())return;
 const px=(event.clientX-OX)/S,py=(event.clientY-OY)/S;
 // Вся поверхность фиолетовой коробки доступна для поиска пасхалки.
 const giftBox=px>=280&&px<=350&&py>=659&&py<=744;
 if(!giftBox)return;
 yunoGiftTaps++;
 const burst=document.createElement('div');burst.className='yuno-tap-burst';burst.style.left=event.clientX+'px';burst.style.top=event.clientY+'px';
 for(let i=0;i<9;i++){const bit=document.createElement('span');bit.textContent=i%3===0?'✦':(i%3===1?'·':'✧');bit.style.setProperty('--angle',(i*40)+'deg');bit.style.setProperty('--distance',(24+(i%3)*10)+'px');burst.append(bit)}
 document.body.append(burst);setTimeout(()=>burst.remove(),720);
 if(yunoGiftTaps>=27){
  yunoGiftTaps=0;
  try{localStorage.removeItem('yunoGiftTaps')}catch(e){}
  showYunoSecret();
 }
});

})();
