(()=>{
const dir=id=>id.startsWith('y-')?'Yuno-06/':id.startsWith('h-')?'Hinata-03/':id.startsWith('a-')?'Asuna-02/':'nanachi-01/';
const U={ru:['Открыть подарок','Закрыть'],uk:['Відкрити подарунок','Закрити'],en:['Open your gift','Close'],ja:['プレゼントを開ける','閉じる']};
const G=[
['scarf',{ru:['Тёплый шарфик','Ннаа~! Я приготовила его специально для тебя! Надеюсь, он согреет тебя в холодные дни. Береги себя, мяш!'],uk:['Теплий шарфик','Ннаа~! Я приготувала його спеціально для тебе! Сподіваюся, він зігріє тебе в холодні дні. Бережи себе, мʼяш!'],en:['Warm scarf','Nnaa~! I got this ready just for you! I hope it keeps you warm on cold days. Take care of yourself, mya!'],ja:['あったかいマフラー','んなぁ～！お前のために用意したんだぞ！寒い日にあったまれるといいな。体を大事にするんだぞ！']}],
['tea',{ru:['Набор травяного чая','Хех, этот чай из моих запасов! Завари себе чашечку, устройся поудобнее и немного отдохни. Ты ведь заслужил передышку, мяш!'],uk:['Набір травʼяного чаю','Хех, цей чай з моїх запасів! Завари собі чашечку, влаштуйся зручніше й трохи відпочинь. Ти ж заслужив перепочинок, мʼяш!'],en:['Herbal tea set','Heh, this tea is from my own stash! Brew yourself a cup, get comfy and rest a little. You have earned a break, mya!'],ja:['ハーブティーセット','へへ、オイラの取っておきのお茶だぞ！一杯いれて、ゆっくりくつろいで休むといい。お前は休んでいいくらい頑張ったからな！']}],
['amulet',{ru:['Талисман удачи','Вот, держи! Это маленький талисман, который я подготовила для тебя. Пусть он приносит удачу и помогает обходить неприятности стороной!'],uk:['Талісман удачі','Ось, тримай! Це маленький талісман, який я підготувала для тебе. Нехай він приносить удачу й допомагає оминати неприємності!'],en:['Lucky charm','Here, take it! It is a little charm I made ready for you. May it bring you luck and keep trouble away!'],ja:['幸運のお守り','ほら、受け取れ！お前のために用意した小さなお守りだ。幸運を運んで、災いから守ってくれるといいな！']}],
['plaid',{ru:['Мягкий плед','Ннаа~! Выглядит уютно, правда? Надеюсь, он согреет тебя зимними вечерами. Только не забывай иногда выбираться из-под него, хех!'],uk:['Мʼякий плед','Ннаа~! Виглядає затишно, правда? Сподіваюся, він зігріє тебе зимовими вечорами. Тільки не забувай інколи вилазити з-під нього, хех!'],en:['Soft blanket','Nnaa~! Looks cozy, right? I hope it keeps you warm on winter evenings. Just do not forget to crawl out from under it sometimes, heh!'],ja:['ふわふわ毛布','んなぁ～！ぬくそうだろ？冬の夜にあったまれるといいな。たまにはちゃんと出てくるんだぞ、へへ！']}],
['plush',{ru:['Плюшевая Наначи — особенный подарок','Ого, тебе достался особенный подарок! Хех, теперь у тебя есть собственная маленькая Наначи. Надеюсь, она будет поднимать тебе настроение и составит компанию в новом году!'],uk:['Плюшева Наначі — особливий подарунок','Ого, тобі дістався особливий подарунок! Хех, тепер у тебе є власна маленька Наначі. Сподіваюся, вона підніматиме тобі настрій і складе компанію в новому році!'],en:['Plush Nanachi — a special gift','Whoa, you got the special gift! Heh, now you have your very own little Nanachi. I hope she cheers you up and keeps you company in the new year!'],ja:['ナナチのぬいぐるみ（特別なプレゼント）','おお、特別なプレゼントが当たったな！へへ、これでお前だけのちびナナチができたぞ。元気をくれて、新しい年も一緒にいてくれるといいな！']}]];
const A=[
['a-doll',{ru:['Мягкая игрушка','Вот, держи! Я выбрала эту игрушку специально для тебя. Пусть она станет твоим маленьким другом и напоминает, что ты никогда не один. ❤️'],uk:['Мʼяка іграшка','Ось, тримай! Я обрала цю іграшку спеціально для тебе. Нехай вона стане твоїм маленьким другом і нагадує, що ти ніколи не один. ❤️'],en:['Soft toy','Here, take it! I picked this toy just for you. May it be your little friend and remind you that you are never alone. ❤️'],ja:['ぬいぐるみ','はい、どうぞ！あなたのためにこの子を選んだの。小さなお友達になって、あなたは一人じゃないって思い出させてくれますように。❤️']}],
['a-book',{ru:['Книга рецептов','Здесь собраны мои любимые рецепты! Надеюсь, ты найдёшь среди них что-нибудь вкусное. Готовь с улыбкой!'],uk:['Книга рецептів','Тут зібрані мої улюблені рецепти! Сподіваюся, ти знайдеш серед них щось смачненьке. Готуй з усмішкою!'],en:['Recipe book','My favourite recipes are all in here! I hope you find something tasty. Cook with a smile!'],ja:['レシピブック','私のお気に入りのレシピを集めたの！おいしいものが見つかるといいな。笑顔で作ってね！']}],
['a-rapier',{ru:['Миниатюрная рапира','Пусть этот маленький клинок напоминает тебе о смелости и о том, что ты способен преодолеть любые трудности. Я верю в тебя!'],uk:['Мініатюрна рапіра','Нехай цей маленький клинок нагадує тобі про сміливість і про те, що ти здатен подолати будь-які труднощі. Я вірю в тебе!'],en:['Miniature rapier','May this little blade remind you to be brave, and that you can overcome any hardship. I believe in you!'],ja:['ミニチュアのレイピア','この小さな剣を見て、勇気を思い出してね。あなたならどんな困難も乗り越えられる。信じてる！']}],
['a-bento',{ru:['Домашний бэнто','Я приготовила этот бэнто специально для тебя! Надеюсь, тебе понравится. Приятного аппетита и не забывай хорошо кушать!'],uk:['Домашній бенто','Я приготувала це бенто спеціально для тебе! Сподіваюся, тобі сподобається. Смачного й не забувай добре їсти!'],en:['Homemade bento','I made this bento just for you! I hope you like it. Enjoy, and remember to eat well!'],ja:['手作り弁当','あなたのためにお弁当を作ったの！気に入ってくれるといいな。召し上がれ、ちゃんと食べるのを忘れないでね！']}],
['a-rice',{ru:['Горячий рис','Я только что приготовила рис для тебя! Ешь, пока тёплый, и береги себя.'],uk:['Гарячий рис','Я щойно приготувала для тебе рис! Їж, поки теплий, і бережи себе.'],en:['Warm rice','I have just cooked some rice for you! Eat it while it is warm, and take care of yourself.'],ja:['あつあつのご飯','あなたのためにご飯を炊いたの！温かいうちに食べてね。体を大事にしてね。']}],
['a-globe',{ru:['Снежный шар','Я подумала, что тебе понравится этот маленький снежный мирок! Пусть он напоминает тебе о тёплых и счастливых моментах, даже в самые холодные дни. ♡'],uk:['Снігова куля','Я подумала, що тобі сподобається цей маленький сніговий світ! Нехай він нагадує тобі про теплі й щасливі миті навіть у найхолодніші дні. ♡'],en:['Snow globe','I thought you would like this little snowy world! May it remind you of warm, happy moments, even on the coldest days. ♡'],ja:['スノードーム','この小さな雪の世界、気に入ってくれると思ったの！寒い日でも、あたたかくて幸せな時間を思い出せますように。♡']}]];
const H=[
['h-buns',{ru:['Домашние булочки с корицей','Я... испекла для тебя булочки с корицей. Надеюсь, тебе понравится. Ешь, пока тёплые!'],uk:['Домашні булочки з корицею','Я... спекла для тебе булочки з корицею. Сподіваюся, тобі сподобається. Їж, поки теплі!'],en:['Homemade cinnamon rolls','I... baked some cinnamon rolls for you. I hope you like them. Eat them while they are warm!'],ja:['手作りシナモンロール','あの…シナモンロールを焼きました。気に入ってもらえたらうれしいです。温かいうちにどうぞ！']}],
['h-scarf',{ru:['Лавандовый шарфик','Это шарфик для тебя. Пусть он согревает тебя в холодные дни. Береги себя, хорошо?'],uk:['Лавандовий шарфик','Це шарфик для тебе. Нехай він гріє тебе в холодні дні. Бережи себе, добре?'],en:['Lavender scarf','This scarf is for you. May it keep you warm on cold days. Take care of yourself, okay?'],ja:['ラベンダー色のマフラー','このマフラーはあなたに。寒い日にあたためてくれますように。体を大事にしてくださいね。']}],
['h-amulet',{ru:['Талисман удачи','Возьми этот талисман. Пусть удача всегда будет рядом с тобой. Я верю в тебя!'],uk:['Талісман удачі','Візьми цей талісман. Нехай удача завжди буде поруч із тобою. Я вірю в тебе!'],en:['Lucky charm','Please take this charm. May luck always stay by your side. I believe in you!'],ja:['幸運のお守り','このお守りを受け取ってください。いつも幸運がそばにありますように。あなたを信じています！']}],
['h-clip',{ru:['Заколка с цветком','Мне показалось, что этот цветок очень красивый... Пусть он напоминает тебе о тёплых днях.'],uk:['Заколка з квіткою','Мені здалося, що ця квітка дуже гарна... Нехай вона нагадує тобі про теплі дні.'],en:['Flower hair clip','I thought this flower was really pretty... May it remind you of warm days.'],ja:['お花の髪飾り','このお花、とてもきれいだと思って…。あたたかい日を思い出せますように。']}],
['h-bunny',{ru:['Белый плюшевый зайчик','Этот зайчик теперь твой. Когда станет грустно, обними его. Ты не один.'],uk:['Білий плюшевий зайчик','Цей зайчик тепер твій. Коли стане сумно, обійми його. Ти не один.'],en:['White plush bunny','This bunny is yours now. Hug it when you feel sad. You are not alone.'],ja:['白いうさぎのぬいぐるみ','このうさぎは今日からあなたのものです。さみしいときは抱きしめてください。一人じゃありません。']}]];
const Y=[
['y-diary',{ru:["Дневник нашего будущего", "Маленький дневник, в который можно записывать самые важные моменты жизни."],uk:["Щоденник нашого майбутнього", "Маленький щоденник, у який можна записувати найважливіші моменти життя."],en:["Diary of our future", "A little diary for writing down the most important moments of your life."],ja:["未来の日記帳", "人生の大切な瞬間を書き留められる小さな日記帳。"]}],
['y-ribbon',{ru:["Красная лента для волос", "Украшение с бантом, похожее на аксессуары Юно."],uk:["Червона стрічка для волосся", "Прикраса з бантом, схожа на аксесуари Юно."],en:["Red hair ribbon", "A bow ornament like the ones Yuno wears."],ja:["赤いヘアリボン", "ユノのアクセサリーに似たリボン飾り。"]}],
['y-bunny',{ru:["Розовый плюшевый зайчик", "Милый мягкий друг с красным бантом."],uk:["Рожевий плюшевий зайчик", "Милий мʼякий друг із червоним бантом."],en:["Pink plush bunny", "A cute soft friend with a red bow."],ja:["ピンクのうさぎのぬいぐるみ", "赤いリボンをつけた、かわいいふわふわの友達。"]}],
['y-keys',{ru:["Парные брелоки-сердечки", "Два маленьких брелока, символизирующих особенную связь."],uk:["Парні брелоки-сердечка", "Два маленькі брелоки, що символізують особливий звʼязок."],en:["Matching heart keychains", "Two little keychains that stand for a special bond."],ja:["おそろいのハートキーホルダー", "特別なつながりを表す二つの小さなキーホルダー。"]}],
['y-umbrella',{ru:["Красный зонтик", "Чтобы никакой дождь не испортил твои прогулки."],uk:["Червона парасолька", "Щоб жоден дощ не зіпсував твої прогулянки."],en:["Red umbrella", "So that no rain can spoil your walks."],ja:["赤い傘", "雨でお散歩が台なしにならないように。"]}],
['y-sweets',{ru:["Коробочка сладостей", "Клубничные конфеты и шоколадные сердечки."],uk:["Коробочка солодощів", "Полуничні цукерки та шоколадні сердечка."],en:["Box of sweets", "Strawberry candies and chocolate hearts."],ja:["お菓子の箱", "いちごのキャンディーとハートのチョコレート。"]}]];
let currentLang='ru',textHandler=null,audioFailureHandler=null;
let bag=[];
try{const saved=JSON.parse(localStorage.getItem('bag'));bag=Array.isArray(saved)?saved.filter(id=>typeof id==='string'):[]}catch(e){}
let pending={};
try{const saved=JSON.parse(localStorage.getItem('giftPending'));if(saved&&typeof saved==='object'&&!Array.isArray(saved))pending=saved}catch(e){}
function savePending(){try{localStorage.setItem('giftPending',JSON.stringify(pending))}catch(e){}}
document.head.insertAdjacentHTML('beforeend',`<style>
#bk .gb{margin-left:auto;background:linear-gradient(#ffdf8a,#f3a93c);animation:pulse 1.4s infinite}
@keyframes pulse{50%{transform:scale(1.07);box-shadow:0 0 18px #ffb83c}}
#gf{position:fixed;inset:0;z-index:5;background:#0b0d22ee;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:20px;overflow:auto;box-sizing:border-box;text-align:center}
#gbox{position:relative;width:180px;height:150px;margin-top:80px;animation:shake .4s 4}
#gbox i{position:absolute;bottom:0;left:10px;width:160px;height:115px;background:linear-gradient(90deg,#d63a57 43%,#ffd25e 43% 57%,#a3203f 57%);border-radius:8px}
#gbox b{position:absolute;top:8px;left:0;width:180px;height:36px;background:linear-gradient(90deg,#ee5470 43%,#ffe08a 43% 57%,#c22e50 57%);border-radius:8px}
#gbox b::before{content:'🎀';position:absolute;top:-38px;left:64px;font-size:44px}
#gbox.open b{transition:.6s;transform:translate(90px,-190px) rotate(55deg);opacity:0}
@keyframes shake{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
#gf img{max-width:min(80vw,380px);max-height:46vh;animation:pop .7s cubic-bezier(.2,1.6,.4,1);filter:drop-shadow(0 0 28px #ffd98a)}
@keyframes pop{from{transform:scale(0) rotate(-20deg)}}
#gf div.card{max-width:520px;background:#fff6e0;border-radius:14px;padding:14px 20px;line-height:1.5}
.sp{position:fixed;left:50%;top:40%;font-size:22px;color:#ffd25e;pointer-events:none;animation:fly 1.2s ease-out forwards}
@keyframes fly{to{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}
</style>`);
function open(lang,who){
  const sets={1:G,2:A,3:H,6:Y};
  const set=sets[who];
  const messages={
    ru:{done:'Ты уже собрал все подарки от этого персонажа! Загляни к другим друзьям.',close:'Закрыть'},
    uk:{done:'Ти вже зібрав усі подарунки від цього персонажа! Завітай до інших друзів.',close:'Закрити'},
    en:{done:'You have collected every gift from this character! Visit your other friends.',close:'Close'},
    ja:{done:'このキャラクターからのプレゼントは全部集めたよ！ほかの友達にも会いに行ってね。',close:'閉じる'}
  };
  if(!set)return;
  let id=pending[who];
  let entry=set.find(g=>g[0]===id&&!bag.includes(id));
  if(!entry){
    const available=set.filter(g=>!bag.includes(g[0]));
    if(!available.length){
      const o=document.createElement('div');o.id='gf';
      o.innerHTML=`<div class="card"><b>${messages[lang].done}</b><p><button>${messages[lang].close}</button></p></div>`;
      o.querySelector('button').onclick=()=>o.remove();
      document.getElementById('bk').append(o);
      return;
    }
    entry=available[Math.floor(Math.random()*available.length)];
    id=entry[0];pending[who]=id;savePending();
  }
  const [name,description]=entry[1][lang]||entry[1].ru;
  const o=document.createElement('div');o.id='gf';
  const show=()=>{
    add(id);
    delete pending[who];savePending();
    o.innerHTML=`<img src="${dir(id)}gift-${id}.png" alt=""><div class="card"><b></b><p></p><button>${messages[lang].close}</button></div>`;
    o.querySelector('img').alt=name;
    o.querySelector('.card b').textContent=name;
    o.querySelector('.card p').textContent=description;
    o.querySelector('button').onclick=()=>o.remove();
    for(let i=0;i<28;i++){
      const s=document.createElement('span');s.className='sp';s.textContent=i%2?'✦':'❄';
      s.style.setProperty('--x',Math.cos(i)*(150+i*8)+'px');
      s.style.setProperty('--y',Math.sin(i)*(150+i*8)+'px');o.append(s);
    }
  };
  document.getElementById('bk').append(o);
  o.innerHTML='<div id="gbox"><i></i><b></b></div>';
  setTimeout(()=>o.querySelector('#gbox')?.classList.add('open'),1600);
  setTimeout(()=>{if(o.isConnected)show()},2100);
}

const find=id=>[...G,...A,...H,...Y].find(g=>g[0]===id);
const sh=document.createElement('div');document.body.append(sh);
document.head.insertAdjacentHTML('beforeend',`<style>
#shelf button,#all button{border:0;background:none;padding:0;cursor:pointer}
#shelf button{position:fixed;z-index:1;filter:drop-shadow(0 4px 4px #000a)}
#shelf img,#all img{width:100%;height:100%;object-fit:contain}
#shelf .more{background:#ffd25e;border-radius:50%;font:bold 14px Georgia,serif;color:#4a2b18}
#all,#big{position:fixed;inset:0;z-index:6;background:#0b0d22ee;display:flex;flex-wrap:wrap;gap:14px;align-content:safe center;justify-content:center;overflow:auto;padding:20px;box-sizing:border-box}
#all button{width:90px;height:90px}
#big img{max-width:min(42vw,360px);max-height:65vh;object-fit:contain}
#big .gift-detail{display:flex;align-items:center;justify-content:center;gap:22px;max-width:min(900px,94vw);max-height:88vh;padding:20px;background:#fff6e0;border-radius:16px;color:#4a2b18;box-sizing:border-box}
#big .gift-copy{max-width:380px;line-height:1.5;text-align:center}
#big .gift-copy b{font-size:1.2rem}
#big .gift-copy p{white-space:pre-wrap}
#big .gift-copy small{display:block;margin:12px 0;color:#795b39}
#big .gift-copy button{font:inherit;color:#4a2b18;background:#f6e3b8;border:2px solid #b98a45;border-radius:10px;padding:7px 14px;cursor:pointer}
@media(max-width:650px){#big .gift-detail{flex-direction:column;gap:8px;overflow:auto}#big img{max-width:72vw;max-height:38vh}}
</style>`);
sh.id='shelf';
function view(id){
  const entry=find(id);if(!entry)return;
  const info=entry[1][currentLang]||entry[1].ru;
  const owner=id.startsWith('y-')?6:id.startsWith('h-')?3:id.startsWith('a-')?2:1;
  const names={
    ru:{1:'Наначи',2:'Асуна',3:'Хината',6:'Юно',from:'Подарок от'},
    uk:{1:'Наначі',2:'Асуна',3:'Хіната',6:'Юно',from:'Подарунок від'},
    en:{1:'Nanachi',2:'Asuna',3:'Hinata',6:'Yuno',from:'Gift from'},
    ja:{1:'ナナチ',2:'アスナ',3:'ヒナタ',6:'ユノ',from:'プレゼントをくれた人'}
  };
  const labels={ru:'Закрыть',uk:'Закрити',en:'Close',ja:'閉じる'};
  const o=document.createElement('div');o.id='big';
  const card=document.createElement('div');card.className='gift-detail';
  const img=document.createElement('img');img.src=`${dir(id)}gift-${id}.png`;img.alt=info[0];
  const body=document.createElement('div');body.className='gift-copy';
  const title=document.createElement('b');title.textContent=info[0];
  const desc=document.createElement('p');desc.textContent=info[1];
  const giver=document.createElement('small');giver.textContent=`${names[currentLang].from}: ${names[currentLang][owner]}`;
  const close=document.createElement('button');close.textContent=labels[currentLang];
  close.onclick=()=>o.remove();
  body.append(title,desc,giver,close);card.append(img,body);o.append(card);
  o.onclick=e=>{if(e.target===o)o.remove()};
  document.body.append(o);
}
function item(id){const b=document.createElement('button'),g=find(id)[1].ru[0];b.title=g;b.innerHTML=`<img src="${dir(id)}gift-${id}.png" alt="${g}">`;b.onclick=()=>view(id);return b}
function all(){const o=document.createElement('div');o.id='all';o.onclick=e=>{if(e.target===o)o.remove()};o.append(...bag.map(item));document.body.append(o)}
function draw(){
  sh.textContent='';
  const put=(b,i)=>{Object.assign(b.style,{left:OX+(40+(i%5)*84)*S+'px',top:OY+(i<5?738:668)*S+'px',width:68*S+'px',height:60*S+'px'});sh.append(b)};
  bag.slice(-8).forEach((id,i)=>put(item(id),i));
  if(bag.length>8){const m=document.createElement('button');m.className='more';m.textContent='+'+(bag.length-8);m.onclick=all;put(m,8)}
}
function add(id){if(!bag.includes(id)){bag.push(id);try{localStorage.setItem('bag',JSON.stringify(bag))}catch(e){}draw()}}
bag=[...new Set(bag.filter(id=>find(id)))];addEventListener('resize',draw);
addEventListener('storage',e=>{if(e.key==='bag'){try{const v=JSON.parse(e.newValue||'[]');bag=Array.isArray(v)?v.filter(find):[];draw()}catch(err){}}});
draw();
window.setGiftLanguage=lang=>{if(U[lang])currentLang=lang};
window.giftHook=(lang,v,page,who)=>{
  currentLang=lang;
  if(textHandler)window.removeEventListener('greeting:text-complete',textHandler);
  if(audioFailureHandler)window.removeEventListener('greeting:audio-failed',audioFailureHandler);
  v.onended=null;v.onerror=null;
  document.getElementById('gf')?.remove();
  const b=document.createElement('button');b.className='gb';b.textContent='🎁 '+U[lang][0];b.hidden=true;
  b.onclick=()=>{v.pause();open(lang,who)};
  page.querySelector('.row').append(b);
  let textDone=false,audioDone=!page.querySelector('[data-play]');
  const check=()=>{if(textDone&&audioDone&&b.isConnected)b.hidden=false};
  textHandler=e=>{if(e.detail?.who===who){textDone=true;check()}};
  audioFailureHandler=e=>{if(e.detail?.who===who){audioDone=true;check()}};
  window.addEventListener('greeting:text-complete',textHandler);
  window.addEventListener('greeting:audio-failed',audioFailureHandler);
  v.onended=()=>{audioDone=true;check()};
  v.onerror=()=>{audioDone=true;check()};
};
})();
