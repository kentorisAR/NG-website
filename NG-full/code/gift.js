(()=>{
const dir=id=>id.startsWith('y-')?'Yuno-06/':id.startsWith('h-')?'Hinata-03/':id.startsWith('a-')?'Asuna-02/':id.startsWith('k-')?'Kirito-04/':id.startsWith('p-')?'Pikachu-05/':'nanachi-01/';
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
const K=[
['k-manna',{ru:["Бутылочка эликсира маны","Небольшой запас маны для следующего приключения. В игре иногда важна не только сила меча, но и немного магии!"],uk:["Пляшечка еліксиру мани","Невеликий запас мани для наступної пригоди. У грі іноді важлива не лише сила меча, а й трохи магії!"],en:["Bottle of mana","A small reserve of mana for your next adventure. Sometimes an adventure needs more than a strong sword — a little magic helps too!"],ja:["マナの小瓶","次の冒険に役立つ、少しのマナだ。冒険では剣の強さだけじゃなく、ちょっとした魔法も大切だからな！"]},"a bottle of manna.png"],
['k-history',{ru:["Книга истории","Книга о событиях и приключениях прошлого. Кирито решил, что некоторые истории стоит сохранить, чтобы они не затерялись со временем."],uk:["Книга історії","Книга про події та пригоди минулого. Кіріто вирішив, що деякі історії варто зберегти, щоб вони не загубилися з часом."],en:["Book of history","A book about the events and adventures of the past. Kirito thought some stories were worth keeping so they would not be lost with time."],ja:["歴史の本","昔の出来事や冒険について書かれた本だ。忘れ去られてしまわないように、残しておきたい物語もあるからな！"]},"book of history.png"],
['k-memory-crystal',{ru:["Кристалл воспоминаний","Небольшой кристалл, который символизирует дорогие воспоминания. Пусть он напоминает о хороших моментах и людях, которых ты встретил."],uk:["Кристал спогадів","Невеликий кристал, що символізує дорогі спогади. Нехай він нагадує про хороші миті та людей, яких ти зустрів."],en:["Memory crystal","A small crystal that represents treasured memories. May it remind you of good moments and the people you have met along the way."],ja:["思い出のクリスタル","大切な思い出を象徴する小さなクリスタルだ。楽しかった時間や、これまで出会った人たちを思い出せるといいな。"]},"memory crystal.png"],
['k-scarf',{ru:["Тёплый шарф","Кирито выбрал для тебя тёплый шарф. Зимой даже самым опытным игрокам нужно не забывать о защите от холода!"],uk:["Теплий шарф","Кіріто обрав для тебе теплий шарф. Узимку навіть найдосвідченішим гравцям не слід забувати про захист від холоду!"],en:["Warm scarf","Kirito picked out a warm scarf for you. Even the most experienced players should remember to stay warm in winter!"],ja:["あたたかいマフラー","キリトが選んだあたたかいマフラーだ。どんなに熟練したプレイヤーでも、冬の寒さには気をつけないとな！"]},"scarf.png"],
['k-soft-kirito',{ru:["Мягкая игрушка Кирито","Теперь у тебя есть маленький плюшевый Кирито! Пусть этот мягкий напарник напоминает о приключениях и хороших друзьях."],uk:["М’яка іграшка Кіріто","Тепер у тебе є маленький плюшевий Кіріто! Нехай цей м’який напарник нагадує про пригоди та хороших друзів."],en:["Soft Kirito plush","Now you have a little plush Kirito! May this soft companion remind you of adventures and good friends."],ja:["キリトのぬいぐるみ","小さなキリトのぬいぐるみだ！冒険や大切な仲間のことを思い出させてくれる相棒になるといいな。"]},"soft Kirito.png"],
['k-swords',{ru:["Мечи дружбы","Пара мечей в знак дружбы и взаимовыручки. Самые важные победы не всегда достигаются в одиночку."],uk:["Мечі дружби","Пара мечів на знак дружби та взаємодопомоги. Найважливіших перемог не завжди досягають наодинці."],en:["Swords of friendship","A pair of swords to represent friendship and helping one another. The most meaningful victories are not always won alone."],ja:["友情の剣","友情と助け合いの証として贈る二本の剣だ。一番大切な勝利は、いつも一人で勝ち取るものとは限らない。"]},"swords of friendship.png"]
];
const P=[
['p-energy-drink',{ru:["Энергетик «Pika Pika»","Особенный бодрящий напиток от компании Pika Pika! Пикачу уверяет, что после него настроение сразу становится электрическим."],uk:["Енергетик «Pika Pika»","Особливий бадьорий напій від компанії Pika Pika! Пікачу запевняє, що після нього настрій одразу стає електричним."],en:["Pika Pika energy drink","A special energy drink from the Pika Pika company! Pikachu promises it will give your mood an electric spark."],ja:["Pika Pikaのエナジードリンク","Pika Pika社の特別なエナジードリンク！飲めば気分までピカピカになる、とピカチュウは言っている。"]},"An awesome energy drink from the company Pika Pika.png"],
['p-pickaball',{ru:["Пикабол","Особенный шар для приключений Пикачу. Похоже, он приготовил его как маленький сувенир для своего нового друга!"],uk:["Пікабол","Особлива куля для пригод Пікачу. Схоже, він приготував її як маленький сувенір для свого нового друга!"],en:["Pickaball","A special ball for Pikachu’s adventures. Looks like he prepared it as a little souvenir for his new friend!"],ja:["ピカボール","ピカチュウの冒険で使う特別なボールだ。新しい友達への小さなお土産として用意してくれたみたい！"]},"Pickaball.png"],
['p-z-crystals',{ru:["Z-кристаллы Пикачу","Набор Z-кристаллов — необычный подарок для настоящего поклонника электрических приключений!"],uk:["Z-кристали Пікачу","Набір Z-кристалів — незвичайний подарунок для справжнього шанувальника електричних пригод!"],en:["Pikachu Z-Crystals","A set of Z-Crystals — an unusual gift for a true fan of electric adventures!"],ja:["ピカチュウのZクリスタル","Zクリスタルのセットだ！電気タイプの冒険が好きな人には、たまらない贈り物だな！"]},"Pikachu Z-Crystals.png"],
['p-batteries',{ru:["Набор батареек Пикачу","Запас энергии на случай, если вокруг станет слишком темно. Пикачу говорит, что с электричеством шутки плохи!"],uk:["Набір батарейок Пікачу","Запас енергії на випадок, якщо навколо стане надто темно. Пікачу каже, що з електрикою жарти погані!"],en:["Pikachu battery set","A little reserve of power for when things get too dark. Pikachu says electricity is serious business!"],ja:["ピカチュウの電池セット","周りが暗くなったときのための電力の запасだ。ピカチュウいわく、電気を甘く見ちゃいけないぞ！"]},"a set of Pikachu batteries.png"],
['p-lightning-icon',{ru:["Металлический значок-молния","Небольшой металлический значок в форме молнии — символ энергии и хорошего настроения."],uk:["Металевий значок-блискавка","Невеликий металевий значок у формі блискавки — символ енергії та гарного настрою."],en:["Metal lightning bolt badge","A small metal lightning-bolt badge — a symbol of energy and a cheerful spirit."],ja:["金属製の稲妻バッジ","稲妻の形をした小さな金属バッジ。元気と明るい気持ちのしるしだ！"]},"metal lightning bolt icon.png"],
['p-soft-pika',{ru:["Мягкая игрушка Пикачу","Плюшевый Пикачу! Теперь у тебя есть мягкий электрический друг, который всегда готов поднять настроение."],uk:["М’яка іграшка Пікачу","Плюшевий Пікачу! Тепер у тебе є м’який електричний друг, який завжди готовий підняти настрій."],en:["Soft Pikachu plush","A plush Pikachu! Now you have a soft electric friend who is always ready to cheer you up."],ja:["ピカチュウのぬいぐるみ","ピカチュウのぬいぐるみだ！いつでも元気をくれる、ふわふわの電気タイプの友達だぞ。"]},"soft pika.png"]
];
const Y=[
['y-diary',{ru:["Дневник нашего будущего", "Маленький дневник, в который можно записывать самые важные моменты жизни."],uk:["Щоденник нашого майбутнього", "Маленький щоденник, у який можна записувати найважливіші моменти життя."],en:["Diary of our future", "A little diary for writing down the most important moments of your life."],ja:["未来の日記帳", "人生の大切な瞬間を書き留められる小さな日記帳。"]}],
['y-ribbon',{ru:["Красная лента для волос", "Украшение с бантом, похожее на аксессуары Юно."],uk:["Червона стрічка для волосся", "Прикраса з бантом, схожа на аксесуари Юно."],en:["Red hair ribbon", "A bow ornament like the ones Yuno wears."],ja:["赤いヘアリボン", "ユノのアクセサリーに似たリボン飾り。"]}],
['y-bunny',{ru:["Розовый плюшевый зайчик", "Милый мягкий друг с красным бантом."],uk:["Рожевий плюшевий зайчик", "Милий мʼякий друг із червоним бантом."],en:["Pink plush bunny", "A cute soft friend with a red bow."],ja:["ピンクのうさぎのぬいぐるみ", "赤いリボンをつけた、かわいいふわふわの友達。"]}],
['y-keys',{ru:["Парные брелоки-сердечки", "Два маленьких брелока, символизирующих особенную связь."],uk:["Парні брелоки-сердечка", "Два маленькі брелоки, що символізують особливий звʼязок."],en:["Matching heart keychains", "Two little keychains that stand for a special bond."],ja:["おそろいのハートキーホルダー", "特別なつながりを表す二つの小さなキーホルダー。"]}],
['y-umbrella',{ru:["Красный зонтик", "Чтобы никакой дождь не испортил твои прогулки."],uk:["Червона парасолька", "Щоб жоден дощ не зіпсував твої прогулянки."],en:["Red umbrella", "So that no rain can spoil your walks."],ja:["赤い傘", "雨でお散歩が台なしにならないように。"]}],
['y-sweets',{ru:["Коробочка сладостей", "Клубничные конфеты и шоколадные сердечки."],uk:["Коробочка солодощів", "Полуничні цукерки та шоколадні сердечка."],en:["Box of sweets", "Strawberry candies and chocolate hearts."],ja:["お菓子の箱", "いちごのキャンディーとハートのチョコレート。"]}],
['y-santa-finger',{ru:["Сувенир от Санты","Хе-хе~ Я тренировалась метать ножи и случайно попала в Санту. Честно-честно, я не вру! Он оказался не в том месте и не в то время. Но Новый год же нельзя отменять из-за такой мелочи, правда? Я позаимствовала его костюм и сама развезла подарки. А это — маленький сувенир с того вечера. Я сохранила его специально для тебя, дорогой~ 💗"],uk:["Сувенір від Санти","Хе-хе~ Я тренувалася метати ножі й випадково влучила в Санту. Чесно-чесно, я не брешу! Він просто опинився не в тому місці й не в той час. Але ж не скасовувати Новий рік через таку дрібницю, правда? Я позичила його костюм і сама розвезла подарунки. А це — маленький сувенір із того вечора. Я зберегла його спеціально для тебе, любий~ 💗"],en:["A Little Souvenir from Santa","Hehe~ I was practising my knife throwing and accidentally hit Santa. I promise, I’m telling the truth! He was simply in the wrong place at the wrong time. But we couldn’t cancel New Year over a tiny mishap, could we? So I borrowed his outfit and delivered the presents myself. And this is a little souvenir from that evening. I saved it especially for you, dear~ 💗"],ja:["サンタさんからの小さなお土産","えへへ〜、ナイフ投げの練習をしていたら、うっかりサンタさんに当たっちゃったの。ほんとうだよ、嘘じゃないよ！サンタさんがたまたま悪い場所にいただけなの。だからって新年を中止にはできないでしょ？それで衣装をちょっと借りて、私がみんなにプレゼントを届けたんだ。これはその夜の小さなお土産。あなたのために取っておいたんだよ〜💗"]},"yuno-santa.png"]];

let currentLang='ru',textHandler=null,audioFailureHandler=null;
let bag=[];
try{
  const saved=JSON.parse(localStorage.getItem('bag'));
  bag=Array.isArray(saved)?saved.filter(id=>typeof id==='string'): [];
  let claimed=false;
  try{claimed=localStorage.getItem('yunoSantaGiftClaimed')==='1'}catch(e){}
  // Старый тестовый предмет не должен появляться на полке до получения через новую пасхалку.
  if(!claimed&&bag.includes('y-santa-finger')){
    bag=bag.filter(id=>id!=='y-santa-finger');
    localStorage.setItem('bag',JSON.stringify(bag));
  }
}catch(e){}
let pending={};
try{const saved=JSON.parse(localStorage.getItem('giftPending'));if(saved&&typeof saved==='object'&&!Array.isArray(saved))pending=saved}catch(e){}
function savePending(){try{localStorage.setItem('giftPending',JSON.stringify(pending))}catch(e){}}
document.head.insertAdjacentHTML('beforeend',`<style>
#bk .gb{margin-left:auto;background:linear-gradient(#ffdf8a,#f3a93c);animation:pulse 1.4s infinite}
@keyframes pulse{50%{transform:scale(1.07);box-shadow:0 0 18px #ffb83c}}
#gf{position:fixed;inset:0;z-index:50;background:#0b0d22ee;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:20px;overflow:auto;box-sizing:border-box;text-align:center}
#gbox{position:relative;width:180px;height:150px;margin-top:80px;animation:shake .4s 4}
#gbox i{position:absolute;bottom:0;left:10px;width:160px;height:115px;background:linear-gradient(90deg,#d63a57 43%,#ffd25e 43% 57%,#a3203f 57%);border-radius:8px}
#gbox b{position:absolute;top:8px;left:0;width:180px;height:36px;background:linear-gradient(90deg,#ee5470 43%,#ffe08a 43% 57%,#c22e50 57%);border-radius:8px}
#gbox b::before{content:'🎀';position:absolute;top:-38px;left:64px;font-size:44px}
#gbox.open b{transition:.6s;transform:translate(90px,-190px) rotate(55deg);opacity:0}
@keyframes shake{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
#gf>img{max-width:min(80vw,380px);max-height:46vh;object-fit:contain;animation:pop .7s cubic-bezier(.2,1.6,.4,1);filter:drop-shadow(0 0 28px #ffd98a)}
@keyframes pop{from{transform:scale(0) rotate(-20deg)}}
#gf div.card{max-width:520px;background:#fff6e0;border-radius:14px;padding:14px 20px;line-height:1.5;color:#4a2b18}
#gf .card p{white-space:pre-wrap;margin:10px 0 14px}
#gf .card button{font:inherit;color:#4a2b18;background:#f6e3b8;border:2px solid #b98a45;border-radius:10px;padding:7px 16px;cursor:pointer}
#gf.yuno-reveal{gap:10px;background:radial-gradient(ellipse at 50% 40%,#302052aa 0%,#090b20f2 72%);padding:24px}
#gf.yuno-reveal .yuno-art-frame{width:min(44vw,320px);height:min(42vh,300px);min-height:190px;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:flex-start;filter:drop-shadow(0 10px 28px #b78aff77);border-radius:18px}
#gf.yuno-reveal .yuno-art-frame img{height:100%;width:100%;max-width:100%;max-height:100%;object-fit:contain;object-position:center;flex:none}
@media(max-width:600px){#gf.yuno-reveal .yuno-art-frame{width:min(72vw,300px);height:min(34vh,250px)}}
#gf.yuno-reveal .card{max-width:min(780px,90vw);padding:0;background:transparent;border:0;border-radius:0;color:#fff1ff;line-height:1.65;text-shadow:0 2px 3px #17052d,0 0 14px #bd83ff;font-family:'Palatino Linotype','Book Antiqua',Georgia,serif}
#gf.yuno-reveal .card b{display:block;font-family:'Palatino Linotype','Book Antiqua',Georgia,serif;font-size:clamp(22px,3vw,34px);font-weight:700;letter-spacing:.04em;color:#ffe3a8;text-shadow:0 2px 3px #32134c,0 0 18px #d9a4ff}
#gf.yuno-reveal .card p{font-size:clamp(16px,1.8vw,21px);margin:10px 0 12px;white-space:pre-wrap}
#gf.yuno-reveal .card button{font-family:inherit;font-size:17px;color:#fff1ff;background:linear-gradient(135deg,#6f35a7aa,#32145faa);border:1px solid #e3baff;border-radius:24px;padding:8px 24px;box-shadow:0 0 16px #b879ff66}
#gf.yuno-reveal .card button:hover{background:linear-gradient(135deg,#9a5bd0,#55217e)}
.sp{position:fixed;left:50%;top:40%;font-size:22px;color:#ffd25e;pointer-events:none;animation:fly 1.2s ease-out forwards}
@keyframes fly{to{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}
</style>`);
let revealTimer=null,lidTimer=null;
function open(lang,who){
  const sets={1:G,2:A,3:H,4:K,5:P,6:Y};
  const set=who===6?Y.filter(g=>g[0]!=='y-santa-finger'):sets[who];
  const messages={
    ru:{done:'Ты уже собрал все подарки от этого персонажа! Загляни к другим друзьям.',close:'Закрыть'},
    uk:{done:'Ти вже зібрав усі подарунки від цього персонажа! Завітай до інших друзів.',close:'Закрити'},
    en:{done:'You have collected every gift from this character! Visit your other friends.',close:'Close'},
    ja:{done:'このキャラクターからのプレゼントは全部集めたよ！ほかの友達にも会いに行ってね。',close:'閉じる'}
  };
  if(!set)return;
  const available=set.filter(g=>!bag.includes(g[0]));
  if(!available.length){
    document.getElementById('gf')?.remove();
    const o=document.createElement('div');o.id='gf';
    o.innerHTML=`<div class="card"><b>${messages[lang].done}</b><p><button>${messages[lang].close}</button></p></div>`;
    o.querySelector('button').onclick=()=>o.remove();
    document.body.append(o);
    return;
  }
  let id=pending[who];
  if(!available.some(g=>g[0]===id)){id=available[Math.floor(Math.random()*available.length)][0];pending[who]=id;savePending()}
  revealGift(id,lang,true,()=>{delete pending[who];savePending()});
}
const find=id=>[...G,...A,...H,...K,...P,...Y].find(g=>g[0]===id);
const giftImage=id=>{const entry=find(id);const filename=entry?.[2]||`gift-${id}.png`;return dir(id)+encodeURI(filename)};
function revealGift(id,lang=currentLang,collect=false,onCollected=null){
  clearTimeout(revealTimer);clearTimeout(lidTimer);
  const entry=find(id);if(!entry)return;
  const info=entry[1][lang]||entry[1].ru;
  const messages={ru:'Закрыть',uk:'Закрити',en:'Close',ja:'閉じる'};
  document.getElementById('gf')?.remove();
  document.getElementById('big')?.remove();
  const o=document.createElement('div');o.id='gf';if(id==='y-santa-finger')o.classList.add('yuno-reveal');
  const show=()=>{
    if(!o.isConnected)return;
    if(collect)add(id);
    if(onCollected)onCollected();
    o.innerHTML='';
    const img=document.createElement('img');img.src=giftImage(id);img.alt=info[0];img.loading='lazy';img.decoding='async';if(id==='y-santa-finger')img.className='yuno-gift-art';
    img.onerror=()=>{img.remove();const fallback=document.createElement('div');fallback.className='gift-image-fallback';fallback.textContent='🎁';o.prepend(fallback)};
    const card=document.createElement('div');card.className='card';
    const title=document.createElement('b');title.textContent=info[0];
    const desc=document.createElement('p');desc.textContent=info[1];
    const close=document.createElement('button');close.textContent=messages[lang]||messages.ru;close.onclick=()=>o.remove();
    card.append(title,desc,close);if(id==='y-santa-finger'){const frame=document.createElement('div');frame.className='yuno-art-frame';frame.append(img);o.append(frame,card)}else{o.append(img,card)}
    for(let i=0;i<18;i++){const spark=document.createElement('span');spark.className='sp';spark.textContent=i%2?'✦':'❄';spark.style.setProperty('--x',Math.cos(i)*(120+i*6)+'px');spark.style.setProperty('--y',Math.sin(i)*(120+i*6)+'px');o.append(spark)}
  };
  document.body.append(o);
  o.innerHTML='<div id="gbox"><i></i><b></b></div>';
  lidTimer=setTimeout(()=>o.querySelector('#gbox')?.classList.add('open'),700);
  revealTimer=setTimeout(show,1150);
  o.addEventListener('click',e=>{if(e.target===o)o.remove()});
}
const sh=document.createElement('div');document.body.append(sh);
document.head.insertAdjacentHTML('beforeend',`<style>
#shelf button,#all button{border:0;background:none;padding:0;cursor:pointer}
#shelf button{position:fixed;z-index:1;filter:drop-shadow(0 4px 4px #000a)}
#shelf img,#all img{width:100%;height:100%;object-fit:contain}
#shelf img.yuno-gift-art,#all img.yuno-gift-art{object-fit:contain;object-position:center}
#gf>img.yuno-gift-art{width:min(76vw,380px);height:min(76vw,380px);max-width:min(76vw,380px);max-height:min(76vw,380px);aspect-ratio:1;object-fit:contain;object-position:center}
#gift-reset{position:fixed;z-index:12;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));width:42px;height:42px;border:1px solid #d9c7ef88;border-radius:50%;background:#211934b8;color:#f4eaff;font-size:19px;cursor:pointer;box-shadow:0 3px 12px #0007;opacity:.72;transition:opacity .18s,background .18s}
#gift-reset:hover{opacity:1;background:#493264}
#gift-reset:focus-visible{outline:2px solid #f4eaff;outline-offset:3px}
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
const resetButton=document.createElement('button');
resetButton.id='gift-reset';
resetButton.type='button';
resetButton.textContent='🗑';
resetButton.title='Сбросить подарки под ёлкой';
resetButton.setAttribute('aria-label','Сбросить все полученные подарки');
resetButton.onclick=()=>{
  const prompts={
    ru:'Удалить все подарки под ёлкой? Их можно будет получить заново.',
    uk:'Видалити всі подарунки під ялинкою? Їх можна буде отримати знову.',
    en:'Remove all gifts under the tree? You can collect them again.',
    ja:'ツリーの下のプレゼントをすべてリセットしますか？もう一度受け取れます。'
  };
  if(!confirm(prompts[currentLang]||prompts.ru))return;
  bag=[];
  pending={};
  try{
    localStorage.setItem('bag','[]');
    localStorage.removeItem('giftPending');
    localStorage.removeItem('yunoSantaGiftClaimed');
    localStorage.removeItem('yunoGiftTaps');
  }catch(e){}
  document.getElementById('gf')?.remove();
  document.getElementById('all')?.remove();
  document.getElementById('big')?.remove();
  draw();
};
document.body.append(resetButton);
function view(id){
  if(!find(id))return;
  revealGift(id,currentLang,false);
}
function item(id){const b=document.createElement('button'),g=find(id)[1].ru[0];b.title=g;b.innerHTML=`<img loading="lazy" decoding="async" class="${id==='y-santa-finger'?'yuno-gift-art':''}" src="${giftImage(id)}" alt="${g}">`;b.onclick=()=>view(id);return b}
function all(){const o=document.createElement('div');o.id='all';o.onclick=e=>{if(e.target===o)o.remove()};o.append(...bag.map(item));document.body.append(o)}
function draw(){
  sh.textContent='';
  const put=(b,i)=>{Object.assign(b.style,{left:OX+(52+(i%5)*84)*S+'px',top:OY+(i<5?746:676)*S+'px',width:44*S+'px',height:44*S+'px'});sh.append(b)};
  bag.slice(-8).forEach((id,i)=>put(item(id),i));
  if(bag.length>8){const m=document.createElement('button');m.className='more';m.textContent='+'+(bag.length-8);m.onclick=all;put(m,8)}
}
function add(id){if(!bag.includes(id)){bag.push(id);try{localStorage.setItem('bag',JSON.stringify(bag))}catch(e){}draw()}}
bag=[...new Set(bag.filter(id=>find(id)))];addEventListener('resize',draw);
addEventListener('storage',e=>{if(e.key==='bag'){try{const v=JSON.parse(e.newValue||'[]');bag=Array.isArray(v)?v.filter(find):[];draw()}catch(err){}}});
draw();
window.setGiftLanguage=lang=>{if(U[lang])currentLang=lang};
window.showSecretYunoGift=()=>{
  let unlocked=false,claimed=false;
  try{unlocked=sessionStorage.getItem('yunoGreetingComplete')==='1'}catch(e){}
  if(!unlocked)return;
  try{claimed=localStorage.getItem('yunoSantaGiftClaimed')==='1'}catch(e){}
  if(claimed||bag.includes('y-santa-finger')){
    try{localStorage.setItem('yunoSantaGiftClaimed','1')}catch(e){}
    return;
  }
  add('y-santa-finger');
  try{localStorage.setItem('yunoSantaGiftClaimed','1')}catch(e){}
  revealGift('y-santa-finger',currentLang,false);
};
window.giftHook=(lang,v,page,who)=>{
  currentLang=lang;
  if(textHandler)window.removeEventListener('greeting:text-complete',textHandler);
  if(audioFailureHandler)window.removeEventListener('greeting:audio-failed',audioFailureHandler);
  v.onended=null;v.onerror=null;
  document.getElementById('gf')?.remove();
  const b=document.createElement('button');b.className='gb';b.textContent='🎁 '+U[lang][0];b.hidden=true;
  b.onclick=()=>{v.pause();open(lang,who)};
  page.querySelector('.row').append(b);
  let textDone=false,audioDone=!page.querySelector('[data-play]'),audioFailed=false,completed=false;
  const check=()=>{
    if(!textDone||!audioDone||!b.isConnected||completed)return;
    completed=true;b.hidden=false;
    if(who===6)window.dispatchEvent(new CustomEvent('greeting:complete',{detail:{who}}));
  };
  textHandler=e=>{if(e.detail?.who===who){textDone=true;check()}};
  audioFailureHandler=e=>{if(e.detail?.who===who){audioFailed=true;audioDone=true;check()}};
  window.addEventListener('greeting:text-complete',textHandler);
  window.addEventListener('greeting:audio-failed',audioFailureHandler);
  v.onended=()=>{audioDone=true;check()};
  v.onerror=()=>{audioFailed=true;audioDone=true;check()};
};
})();
