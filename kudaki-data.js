/* 🔄 かみくだき英語（日本語の細かいニュアンスを、かんたんな英語で伝える練習）
   KUDAKI: お題
     id: 記録用 / cat: 分類 / ja: お題の日本語 / scene: 場面 / ng: 使わない単語（直訳で出がちな難しい語）
     easy: つまりどういうこと？（日本語をかみくだいたもの）/ hint: 主語・視点のヒント
     stiff: 🤖 直訳っぽい英語（通じるけど硬い）/ natural: 🧑 会話で自然（いちばんのおすすめ）/ simple: 🐣 超シンプル（単語が出ないときの逃げ道）
     tone: { 友達: , 恋人: , ていねい: }（温度感で変わるもの。無くても可）/ point: ポイント
   EASY_WORDS: 「人間味メーター」で、かんたんな語として数える単語
   STIFF_WORDS: 硬い・書き言葉っぽい語（ロボット度が上がる） */
(function () {
  window.KUDAKI_CATS = ['💗 気持ちの機微', '🤝 クッション言葉', '💑 恋人との会話', '🍱 体・状態', '🗾 日本らしい言い方'];
  window.KUDAKI = [
    // ---- 💗 気持ちの機微 ----
    { id: 'k-hurt', cat: '💗 気持ちの機微', ja: '（あなたは）私を傷つけないようにしてくれたんだね', scene: '相手がはっきり言わなかった理由が分かったとき',
      ng: ['avoid'], easy: '私を傷つけたくなかったんだね', hint: '主語は You。「〜しないようにした」→「〜したくなかった」',
      stiff: 'You tried to avoid hurting me.', natural: "You didn't want to hurt me.", simple: 'You were being kind to me.',
      point: 'avoid -ing は説明っぽくて硬い。didn\'t want to ～ にすると気持ちが伝わる。' },
    { id: 'k-kiwotsukau', cat: '💗 気持ちの機微', ja: '気を使わなくていいよ', scene: '相手が遠慮しているとき',
      ng: ['considerate', 'concern'], easy: '心配しないで。そのままでいいよ', hint: '「気を使う」はそのまま訳さない。「心配しないで」「楽にして」',
      stiff: "You don't need to be so considerate.", natural: "Don't worry about me. Just relax.", simple: "It's okay. Be yourself.",
      tone: { '友達': "Don't worry about it!", '恋人': "You don't have to try so hard with me.", 'ていねい': "Please don't worry about me." },
      point: '「気を使う」に1語でぴったりの英語はない。どうしてほしいか（relax / don\'t worry）を言う。' },
    { id: 'k-sassuru', cat: '💗 気持ちの機微', ja: '察してほしかった', scene: '言わなくても分かってほしかったとき',
      ng: ['infer', 'perceive'], easy: '言わなくても分かってほしかった', hint: '「私が言わなくても」を足す',
      stiff: 'I wanted you to infer my feelings.', natural: "I hoped you'd understand without me saying it.", simple: 'I wanted you to know.',
      point: 'ただし相手（ドイツ）の文化では「察する」より「言葉で言う」が大事。I should have said it.（言えばよかったね）もセットで。' },
    { id: 'k-setsunai', cat: '💗 気持ちの機微', ja: 'なんか切ない', scene: '別れ際や、終わってしまう楽しい時間',
      ng: ['melancholy', 'poignant'], easy: 'うれしいけど、ちょっとさびしい', hint: '2つの気持ちを並べる：happy but sad',
      stiff: 'I feel melancholy.', natural: "It's kind of bittersweet.", simple: "I'm happy, but a little sad.",
      point: 'bittersweet＝うれしくて少しさびしい。出てこなければ happy but sad で十分伝わる。' },
    { id: 'k-bimyou', cat: '💗 気持ちの機微', ja: 'うーん、微妙', scene: 'よくも悪くもない感想を言うとき',
      ng: ['subtle', 'delicate'], easy: 'まあまあ。すごくよくはない', hint: '「微妙」は subtle ではない。so-so / not great',
      stiff: "It's subtle.", natural: "Hmm, it's just okay.", simple: "It's not bad, not great.",
      point: 'subtle は「かすかな・繊細な」で、「微妙（イマイチ）」の意味にはならない。' },
    { id: 'k-kinishinaide', cat: '💗 気持ちの機微', ja: 'ぜんぜん気にしてないよ', scene: '相手が謝ってきたとき',
      ng: ['mind', 'concern'], easy: '大丈夫、怒ってないよ', hint: '「気にする」より「大丈夫」「問題ない」',
      stiff: "I'm not concerned about it at all.", natural: "Don't worry, it's totally fine.", simple: "It's okay! No problem.",
      point: 'concerned は「心配している」で硬い。totally fine が会話ではいちばん自然。' },
    { id: 'k-hottoshita', cat: '💗 気持ちの機微', ja: '肩の荷が下りた', scene: '大きな仕事や心配ごとが終わったとき',
      ng: ['burden', 'shoulder'], easy: 'ほっとした。もう心配しなくていい', hint: '体の言い方はそのまま訳さない。「ほっとした」で',
      stiff: 'A burden has been lifted from my shoulders.', natural: 'What a relief!', simple: "I'm so happy it's over.",
      point: 'What a relief!（あ〜ほっとした）は短くて気持ちが伝わる一言。' },
    { id: 'k-mottainai', cat: '💗 気持ちの機微', ja: 'もったいない！', scene: 'まだ食べられる物を捨てるとき',
      ng: ['wasteful'], easy: 'まだ使えるのに、捨てるのは悪い', hint: 'What a ～! の形で',
      stiff: 'That is wasteful.', natural: "What a waste! It's still good.", simple: "Don't throw it away. We can still eat it.",
      point: 'What a waste! が定番。理由（still good）を足すと伝わりやすい。' },
    { id: 'k-hazukashii', cat: '💗 気持ちの機微', ja: '（ほめられて）照れる', scene: 'ほめられて恥ずかしいけどうれしいとき',
      ng: ['ashamed'], easy: 'うれしいけど、恥ずかしい', hint: 'ashamed（恥じる）はダメ。embarrassed か shy',
      stiff: 'I am ashamed.', natural: "Stop it, you're making me blush!", simple: "Thank you. I'm a little shy now.",
      point: 'ashamed は「（悪いことをして）恥じる」。照れるは blush / shy / embarrassed。' },

    // ---- 🤝 クッション言葉 ----
    { id: 'k-sekkaku', cat: '🤝 クッション言葉', ja: 'せっかく誘ってくれたのに、ごめんね', scene: '誘いを断るとき',
      ng: ['regret', 'unfortunately'], easy: '誘ってくれてうれしい。でも行けない。ごめん', hint: 'お礼 → 理由 → ごめん の順に分ける',
      stiff: 'I regret that I cannot accept your kind invitation.', natural: "Thanks so much for asking, but I can't make it. Sorry!", simple: "Thank you, but I can't go. Sorry.",
      tone: { '友達': "Aw, I wish I could! Next time for sure.", '恋人': "I really want to, but I can't this time... I'm sorry.", 'ていねい': "Thank you for inviting me. Unfortunately, I can't make it." },
      point: '「せっかく」は1語で訳さず、Thanks for asking を前に置くと同じ気持ちになる。' },
    { id: 'k-ichiou', cat: '🤝 クッション言葉', ja: '一応、確認なんだけど', scene: '念のため予定を確かめるとき',
      ng: ['confirm', 'tentatively'], easy: '念のために聞くね', hint: 'just を使う',
      stiff: 'I would like to tentatively confirm.', natural: 'Just to make sure, we meet at seven, right?', simple: 'Just checking. Seven, right?',
      point: 'Just to make sure / Just checking が「一応」。' },
    { id: 'k-nantonaku', cat: '🤝 クッション言葉', ja: 'なんとなく、そんな気がした', scene: '理由はないけど感じたとき',
      ng: ['intuition', 'vaguely'], easy: '理由はないけど、そう思った', hint: 'I had a feeling ～',
      stiff: 'I vaguely sensed it by intuition.', natural: 'I just had a feeling.', simple: "I don't know why, but I thought so.",
      point: 'I just had a feeling.（なんとなくね）は会話でよく使う。' },
    { id: 'k-yokattara', cat: '🤝 クッション言葉', ja: 'もしよかったら、今度一緒に行かない？', scene: '気軽に誘うとき',
      ng: ['convenient', 'possible'], easy: '行きたかったら、一緒に行こう', hint: 'if you want を最後に',
      stiff: 'If it is convenient for you, would it be possible to go together?', natural: 'Want to go together sometime? Only if you want to!', simple: "Let's go together sometime, if you want.",
      point: '最後に if you want / no pressure を足すと「もしよかったら」のやわらかさが出る。' },
    { id: 'k-osoreirimasuga', cat: '🤝 クッション言葉', ja: '言いにくいんだけど…', scene: '言いづらいことを切り出すとき',
      ng: ['difficult to express'], easy: 'ちょっと言いにくいことがある', hint: "This is a little hard to say, but ...",
      stiff: 'It is difficult for me to express this.', natural: "This is a little hard to say, but...", simple: 'Can I be honest with you?',
      point: '前置きを1つ言うだけで、相手も聞く準備ができる。' },
    { id: 'k-shikatanai', cat: '🤝 クッション言葉', ja: 'まあ、しょうがないよ', scene: 'どうにもならないことを受け入れるとき',
      ng: ['unavoidable', 'inevitable'], easy: 'どうにもできない。大丈夫', hint: "It is what it is. / It can't be helped.",
      stiff: 'It was unavoidable.', natural: "Oh well, it is what it is.", simple: "It's okay. We can't change it.",
      point: "Oh well（まあいっか）＋ It is what it is（しょうがない）がセット。" },
    { id: 'k-yoroshiku', cat: '🤝 クッション言葉', ja: '（頼んだあとに）よろしくね', scene: '何かをお願いしたあと',
      ng: ['regards'], easy: 'ありがとう、助かる', hint: '「よろしく」は英語にない。お礼で終える',
      stiff: 'Best regards.', natural: 'Thanks, I really appreciate it!', simple: 'Thank you so much!',
      point: '「よろしく」は場面ごとに言い換える。頼んだあとなら Thanks in advance! もOK。' },

    // ---- 💑 恋人との会話 ----
    { id: 'k-enryo', cat: '💑 恋人との会話', ja: '君の前だと、つい遠慮しちゃう', scene: '自分の気持ちを素直に言えないとき',
      ng: ['reserved', 'restrain'], easy: '君の前だと、言いたいことを言えない', hint: '主語は I。「〜を言わないようにしちゃう」',
      stiff: 'I tend to be reserved in your presence.', natural: "I always hold back around you.", simple: "I can't always say what I think with you.",
      point: 'hold back＝遠慮する・気持ちを抑える。around you＝君の前では。' },
    { id: 'k-sunao', cat: '💑 恋人との会話', ja: 'もっと素直になりたい', scene: '自分の気持ちを話すとき',
      ng: ['obedient', 'docile'], easy: '思ったことをそのまま言いたい', hint: '「素直」は obedient ではない。honest / open',
      stiff: 'I want to be more obedient.', natural: 'I want to be more open about my feelings.', simple: 'I want to say what I really feel.',
      point: 'obedient は「従順な」で意味が変わってしまう。open / honest で。' },
    { id: 'k-aitai', cat: '💑 恋人との会話', ja: '会いたくなっちゃった', scene: 'ふと相手のことを考えたとき',
      ng: ['desire'], easy: '会えなくてさびしい', hint: 'miss を使う',
      stiff: 'I have a desire to see you.', natural: 'I miss you.', simple: 'I want to see you.',
      tone: { '友達': 'Miss you! Let\'s hang out soon.', '恋人': "I miss you so much... I wish you were here.", 'ていねい': 'I hope to see you again soon.' },
      point: 'I miss you. の一言で「会いたい」「さびしい」が両方伝わる。' },
    { id: 'k-anshin', cat: '💑 恋人との会話', ja: '君といると落ち着く', scene: '一緒にいて安心するとき',
      ng: ['tranquil', 'calm down'], easy: '君といると、楽でいられる', hint: 'comfortable を使う',
      stiff: 'I feel tranquil when I am with you.', natural: 'I feel so comfortable with you.', simple: "I'm happy and relaxed with you.",
      point: 'comfortable with 人＝一緒にいて楽・安心。' },
    { id: 'k-kimochi-tsutaetai', cat: '💑 恋人との会話', ja: 'ちゃんと気持ちを伝えたかった', scene: '長文を送ったあと',
      ng: ['convey', 'properly'], easy: '本当の気持ちを言いたかった', hint: 'convey ではなく tell you how I feel',
      stiff: 'I wanted to properly convey my feelings.', natural: 'I just wanted to tell you how I really feel.', simple: 'I wanted you to know my feelings.',
      point: 'convey は書き言葉っぽい。tell you how I feel が話し言葉。' },
    { id: 'k-hayatochiri', cat: '💑 恋人との会話', ja: '勝手に期待しちゃってた', scene: '約束ではなかったと分かったとき',
      ng: ['assume', 'expectation'], easy: '楽しみにしすぎてた', hint: 'get one\'s hopes up / got ahead of myself',
      stiff: 'I had unilateral expectations.', natural: 'I guess I got my hopes up.', simple: 'I was too excited about it.',
      point: 'get my hopes up＝勝手に期待をふくらませる。' },
    { id: 'k-muri-shinaide', cat: '💑 恋人との会話', ja: '無理しないでね', scene: '相手が忙しそうなとき',
      ng: ['impossible', 'overdo'], easy: 'がんばりすぎないで', hint: '「無理」は impossible ではない',
      stiff: "Please don't do the impossible.", natural: "Don't push yourself too hard.", simple: 'Take it easy, okay?',
      point: "push yourself＝自分を追い込む。Take it easy. は「気楽にね」。" },
    { id: 'k-tsuraiomoi', cat: '💑 恋人との会話', ja: 'つらい思いをさせてごめん', scene: '自分のせいで相手が悲しんだとき',
      ng: ['painful experience', 'suffer'], easy: '悲しい気持ちにさせてごめん', hint: 'make you feel ～',
      stiff: "I apologize for causing you a painful experience.", natural: "I'm sorry I made you feel that way.", simple: "I'm sorry I made you sad.",
      point: 'make you feel ～（〜な気持ちにさせる）は謝るときの定番の形。' },

    // ---- 🍱 体・状態 ----
    { id: 'k-imotare', cat: '🍱 体・状態', ja: '胃もたれしてる', scene: '食べすぎた次の日',
      ng: ['indigestion'], easy: '食べすぎて、おなかが重い', hint: 'stomach を主語に',
      stiff: 'I am suffering from indigestion.', natural: 'My stomach feels heavy. I ate too much.', simple: 'I ate too much. My stomach is not good.',
      point: '病名っぽい語より、「どう感じるか（feels heavy）」を言う。' },
    { id: 'k-nebusoku', cat: '🍱 体・状態', ja: '寝不足でぼーっとする', scene: '前の晩あまり寝られなかったとき',
      ng: ['insufficient sleep', 'absent-minded'], easy: 'あまり寝てないから、頭が働かない', hint: "I didn't sleep much ＋ 今の状態",
      stiff: 'I am absent-minded due to insufficient sleep.', natural: "I didn't sleep much, so I'm kind of out of it.", simple: "I'm so sleepy. I didn't sleep well.",
      point: 'out of it＝ぼーっとしている。理由を so でつなぐと自然。' },
    { id: 'k-memawaru', cat: '🍱 体・状態', ja: '目が回るほど忙しい', scene: '仕事が詰まっているとき',
      ng: ['dizzy'], easy: 'すごく忙しくて、休めない', hint: 'crazy busy / swamped',
      stiff: 'I am so busy that I feel dizzy.', natural: "I'm crazy busy this week.", simple: "I'm very, very busy.",
      point: 'crazy busy は会話でよく使う強調。swamped（仕事に埋もれている）も。' },
    { id: 'k-darui', cat: '🍱 体・状態', ja: 'なんかだるい', scene: '熱はないけど元気が出ないとき',
      ng: ['fatigue', 'lethargic'], easy: 'ちょっと疲れてて、元気が出ない', hint: "I feel ＋ 状態",
      stiff: 'I am experiencing fatigue.', natural: "I feel kind of tired today.", simple: "I'm a little tired.",
      point: 'kind of を足すと「なんか」のあいまいさが出る。' },

    // ---- 🗾 日本らしい言い方 ----
    { id: 'k-kentouchuu', cat: '🗾 日本らしい言い方', ja: 'その件は検討中です', scene: 'まだ決めていないことを聞かれたとき',
      ng: ['consider', 'examine', 'discuss'], easy: 'まだ考えてるところ', hint: 'think を使う',
      stiff: 'The matter is currently under consideration.', natural: "I'm still thinking about it.", simple: "I don't know yet.",
      point: '「検討中」は still thinking about it で十分。' },
    { id: 'k-kimazui', cat: '🗾 日本らしい言い方', ja: '気まずい空気になった', scene: '話がとぎれて変な雰囲気になったとき',
      ng: ['atmosphere'], easy: 'みんな黙って、変な感じになった', hint: '空気＝atmosphere と訳さない。様子を言う',
      stiff: 'The atmosphere became uncomfortable.', natural: 'It got really awkward.', simple: 'Everyone got quiet and it felt weird.',
      point: 'awkward を知らなくても、「みんな黙った」と様子を言えば伝わる。' },
    { id: 'k-tsukareta-otsukare', cat: '🗾 日本らしい言い方', ja: 'おつかれさま！', scene: '相手が仕事や大変なことを終えたとき',
      ng: ['tired'], easy: 'よくがんばったね', hint: '「疲れた？」ではなく、ねぎらう',
      stiff: 'You must be tired.', natural: 'Good job today! You must be exhausted.', simple: 'You worked hard today!',
      point: '「おつかれさま」は1語の英語がない。ほめる（Good job）＋気づかう（must be tired）。' },
    { id: 'k-osakini', cat: '🗾 日本らしい言い方', ja: 'お先に失礼します', scene: '先に帰るとき',
      ng: ['excuse', 'rude'], easy: '先に帰るね。またね', hint: '何をするか（leave）＋あいさつ',
      stiff: 'Excuse me for my rudeness of leaving first.', natural: "I'm heading out. See you tomorrow!", simple: "I'm going home now. Bye!",
      point: "head out＝出発する・帰る。謝らなくていい。" },
    { id: 'k-yoroshiku-tsutaete', cat: '🗾 日本らしい言い方', ja: 'ご家族によろしく伝えてね', scene: '相手が家族に会いに行くとき',
      ng: ['regards'], easy: '家族に「こんにちは」と言っておいて', hint: 'say hi to ～',
      stiff: 'Please give my best regards to your family.', natural: 'Say hi to your family for me!', simple: 'Tell your family I said hello.',
      point: 'Say hi to ～ for me. が会話の定番。' }
  ];

  // 人間味メーター用：かんたんな語（中学レベルの基本語）
  window.KUDAKI_EASY = ('a about after again all also am an and any are as ask at away back bad be because been before being best better big bit '
    + 'bye call came can can\'t come could day did didn\'t do does don\'t done down each eat enough even ever every everyone everything feel feeling feelings '
    + 'felt find fine for friend friends from fun get gets getting give go going gone good got great guess had happy hard has have he hear her here hi him '
    + 'his home hope how i i\'d i\'ll i\'m i\'ve if in is it it\'s just keep kind know last later let let\'s like little long look lot love made make '
    + 'many maybe me mean more most much must my need never new next nice no not now of off oh okay on once one only or other our out over people '
    + 'pretty put really right said same say see seem should so some something sometimes soon sorry still stop such sure take talk tell than thank '
    + 'thanks that that\'s the their them then there they thing things think this time tired to today together tomorrow too try trying up us very want '
    + 'wanted was way we well went were what when where which while who why will wish with without won\'t worry would yeah yes yet you you\'re your '
    + 'yourself sad glad shy sleep sleepy eat ate home stomach busy relax easy waste quiet weird hi family hurt honest open miss nice kind tonight week '
    + 'night morning wait sweet cute hold around heading heavy hopes').split(/\s+/);
  // ロボット度が上がる語（硬い・書き言葉っぽい）
  window.KUDAKI_STIFF = ('regarding therefore however currently approximately purchase inform require assist attempt sufficient consider consideration examine '
    + 'convey properly regret unfortunately tentatively confirm convenient possible presence reserved restrain tranquil desire apologize experiencing '
    + 'suffering fatigue indigestion insufficient due avoid unilateral expectations obedient melancholy vaguely intuition unavoidable inevitable '
    + 'matter concerned considerate perceive infer moreover furthermore whereas thus hence').split(/\s+/);
})();

/* 📖 説明チャレンジ：その単語を使わずに、かんたんな英語で説明する */
(function () {
  window.KUDAKI_EXPLAIN = [
    { id: 'x-jealous', w: 'jealous', ja: '嫉妬している・やきもちを焼いている', ng: ['jealous', 'jealousy', 'envy'], hint: '好きな人が、ほかの人と…', ex: "You feel bad when someone you like spends time with someone else." },
    { id: 'x-considerate', w: 'considerate', ja: '思いやりがある', ng: ['considerate', 'kind'], hint: '人の気持ちを考える人', ex: "Someone who thinks about other people's feelings." },
    { id: 'x-reliable', w: 'reliable', ja: '頼りになる', ng: ['reliable', 'trust'], hint: '約束をいつも…', ex: 'Someone who always does what they say. You can count on them.' },
    { id: 'x-awkward', w: 'awkward', ja: '気まずい', ng: ['awkward', 'uncomfortable'], hint: 'だれも話さなくて…', ex: "When nobody knows what to say, and everyone feels a little strange." },
    { id: 'x-frustrated', w: 'frustrated', ja: 'もどかしい・イライラする', ng: ['frustrated', 'annoyed'], hint: 'がんばっても、うまくいかない', ex: "You feel upset because you try hard, but things don't go well." },
    { id: 'x-homesick', w: 'homesick', ja: 'ホームシック', ng: ['homesick'], hint: '遠くにいて、家族を…', ex: 'You miss your family and your home because you are far away.' },
    { id: 'x-stubborn', w: 'stubborn', ja: '頑固な', ng: ['stubborn'], hint: '考えを…しない', ex: "Someone who doesn't change their mind, even when they are wrong." },
    { id: 'x-nostalgic', w: 'nostalgic', ja: '懐かしい', ng: ['nostalgic', 'memories'], hint: '昔のことを思い出して…', ex: 'You think about good old days and feel warm, but a little sad.' },
    { id: 'x-independent', w: 'independent', ja: '自立している', ng: ['independent'], hint: '人に頼らずに…', ex: "Someone who can do things by themselves without help." },
    { id: 'x-misunderstood', w: 'misunderstood', ja: '誤解されている', ng: ['misunderstood', 'misunderstand'], hint: '本当の気持ちが…', ex: "People think something wrong about you. They don't see the real you." },
    { id: 'x-generous', w: 'generous', ja: '気前がいい・寛大な', ng: ['generous'], hint: '人によく…あげる', ex: 'Someone who is happy to give things or time to other people.' },
    { id: 'x-overwhelmed', w: 'overwhelmed', ja: 'いっぱいいっぱい', ng: ['overwhelmed', 'stressed'], hint: 'やることが多すぎて…', ex: "You have too many things to do, and you don't know where to start." },
    { id: 'x-patient', w: 'patient', ja: '我慢強い・気長な', ng: ['patient'], hint: '待つのが…', ex: "Someone who can wait for a long time without getting angry." },
    { id: 'x-shy', w: 'shy', ja: '人見知り・恥ずかしがり', ng: ['shy'], hint: '知らない人と話すのが…', ex: "Someone who feels nervous when they talk to new people." },
    { id: 'x-spontaneous', w: 'spontaneous', ja: '思いつきで動く', ng: ['spontaneous'], hint: '計画しないで…', ex: "Someone who does things suddenly, without making a plan." }
  ];

  /* ⚖️ 表現比較：場面にいちばん合う言い方を選ぶ。opts: [英語, 伝わる印象] / best: いちばん合う番号 / why: 理由 */
  window.KUDAKI_COMPARE = [
    { id: 'c-hurt', ja: '傷つけたくなかったんだ', scene: 'はっきり言わなかった理由を、恋人に気持ちとして伝えたい',
      opts: [['I tried to avoid hurting you.', '少し硬い・説明的。「避けようと努力した」という行動に焦点'], ["I didn't want to hurt you.", '自然・気持ちが伝わる。「傷つけたくなかった」という気持ちに焦点'], ['I was just trying not to hurt you.', '事情の説明・少し言い訳っぽい']],
      best: 1, why: '日本語の「〜しないようにした」は行動の言い方だけど、英語では「〜したくなかった」と気持ちで言うほうが伝わる。' },
    { id: 'c-dontworry', ja: '気にしないで', scene: '相手が申し訳なさそうに謝ってきた',
      opts: [["Don't worry.", '心配しないで（いちばん短い）'], ["It's totally fine, don't worry about it!", '大丈夫だよ、と安心させる（いちばんやさしい）'], ["You don't have to worry about that.", 'それは心配する必要ない（少し説明っぽい）']],
      best: 1, why: '謝られたときは「大丈夫」を先に言って安心させるのが自然。' },
    { id: 'c-kiwotsukau', ja: '気を遣わせたくなかった', scene: '体調が悪いことを言わなかった理由を説明する',
      opts: [["I didn't want you to worry about me.", '心配させたくなかった（気持ちが伝わる）'], ["I didn't want to make things difficult for you.", '面倒をかけたくなかった（負担の話）'], ["I didn't want you to feel pressured.", 'プレッシャーをかけたくなかった（予定や返事の話向き）']],
      best: 0, why: '体調のことなら「心配させたくない」。どれも正しいので、場面に合わせて選ぶのがポイント。' },
    { id: 'c-shikatanai', ja: 'しょうがないね', scene: '雨で花火大会が中止になった',
      opts: [["That's too bad.", '残念だね（相手の気持ちに寄りそう）'], ["It can't be helped.", '仕方ない（少しかしこまった言い方）'], ['Oh well. Maybe next time!', 'まあいっか、また今度！（前向き・会話向き）']],
      best: 2, why: '会話では Oh well が気楽。It can\'t be helped. は日本語の直訳っぽく、少し硬い。' },
    { id: 'c-saw', ja: 'ちょっと寂しかった', scene: '数日会えなかったあと、会えたとき',
      opts: [['I felt a little lonely.', '一人でさびしかった（相手と関係ない寂しさ）'], ['I missed you a little.', 'あなたに会えなくてさびしかった（相手への気持ち）'], ['I was sad.', '悲しかった（意味がずれる）']],
      best: 1, why: '「あなたがいなくて寂しい」は miss you。lonely は「孤独」で、相手への気持ちにはならない。' },
    { id: 'c-ichiriaru', ja: 'それも一理あるね', scene: '意見が違ったけど、相手の言うことも分かる',
      opts: [['You have a point.', '一理あるね（相手の言い分を認める）'], ["You're right.", 'あなたが正しい（全面的に同意）'], ['I see.', 'なるほど（聞いただけ）']],
      best: 0, why: 'You have a point. は「全部ではないけど、その点は分かる」。You\'re right. は全部認めてしまう。' },
    { id: 'c-enryo', ja: '（お誘いを）遠慮しておくね', scene: '飲み会にやんわり行かないと伝える',
      opts: [["I'll pass this time.", '今回はやめておくね（軽く断る）'], ["I don't want to go.", '行きたくない（はっきりしすぎ）'], ["I don't want to impose.", '迷惑をかけたくない（「遠慮」でも意味が違う）']],
      best: 0, why: '断る「遠慮しておく」は I\'ll pass。impose は「押しつける・迷惑をかける」で別の遠慮。' },
    { id: 'c-natsukashii', ja: '懐かしい！', scene: '昔よく聞いた曲が流れてきた',
      opts: [['That brings back memories!', '思い出がよみがえる（いちばん自然）'], ["I'm nostalgic.", '懐かしい気持ち（少し硬い・説明的）'], ['I remember it.', '覚えてる（気持ちが伝わらない）']],
      best: 0, why: '物を見て・聞いて「懐かしい！」は That brings back memories!' },
    { id: 'c-kodawari', ja: '私のこだわりなんだ', scene: 'コーヒーの入れ方について話す',
      opts: [["It's something I really care about.", 'すごく大事にしていること（自然）'], ["It's my obsession.", 'とりつかれている（大げさ・マイナスにも）'], ["It's my rule.", '私のルール（少し固い・冷たい）']],
      best: 0, why: '「こだわり」は care about で言うと、いい意味で伝わる。obsession は強すぎる。' },
    { id: 'c-amaeru', ja: 'たまには甘えてもいい？', scene: '疲れた日に、恋人に頼りたい',
      opts: [['Can I rely on you a little today?', '今日はちょっと頼ってもいい？（素直）'], ['Can you spoil me today?', '今日は甘やかして？（かわいく甘える）'], ['Please take care of me.', '世話をして（重く聞こえることも）']],
      best: 0, why: 'どれも使えるが、rely on you がいちばん素直で重くない。spoil me は冗談っぽく甘えるとき。' }
  ];
})();
