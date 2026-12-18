/* 🔀 言い換えチャレンジ（iikae.html）のお題
   日本語を見て、同じ気持ちを「3通り」の英語で言う練習。1つが出てこなくても、別の言い方で伝えられるようにする。
   1件 = [id, 場面, 日本語, [[英語, ニュアンス], ...], 💡ポイント]
   英語はぜんぶ話し言葉。どれも正解で、ニュアンスの違いを見る */
window.IIKAE_SCENES = { talk: '💬 あいづち・返し', food: '🍽 食事', out: '🗺 おでかけ', home: '🏠 家', feel: '💗 気持ち' };
window.IIKAE = [
  // 💬 あいづち・返し
  ['t01', 'talk', 'しかたないね', [["It can't be helped.", '少しかためで、あきらめのひびき'], ["That's just how it is.", 'そういうものだよね'], ['Oh well.', '軽く流すときのひとこと'], ["There's nothing we can do about it.", '相手に寄りそう、やさしい言い方']], '「Oh well.」だけでも十分伝わります。短い言い方を1つ持っておくと、会話が止まりません。'],
  ['t02', 'talk', 'それはちょっと違うと思う', [["I don't think that's quite right.", 'やわらかく反対する'], ['I see your point, but I think differently.', '相手を認めてから、自分の意見'], ["Hmm, I'm not so sure about that.", 'いちばんやわらかい'], ["That's not exactly what I mean.", '自分の話が誤解されたとき']], '反対するときは「I see your point, but…」のように、先に相手を受けとめると角が立ちません。'],
  ['t03', 'talk', 'どっちでもいいよ', [["I don't mind either way.", '気にしないよ（やさしい）'], ['Either one is fine with me.', 'どっちでも大丈夫'], ["It's up to you.", 'あなたが決めていいよ'], ["I'm okay with that.", 'それで大丈夫だよ']], '「I don\'t care.」は「どうでもいい」と冷たく聞こえることがあるので、ここでは使わないのが安心です。'],
  ['t04', 'talk', 'なるほどね', [['I see.', 'いちばん基本'], ['That makes sense.', '理由を聞いて納得した'], ['Oh, I get it now.', 'やっとわかった'], ['Got it.', 'わかった（軽い・了解）']], 'ずっと「I see.」だけだと、聞き流している感じになりがち。「That makes sense.」をまぜると、ちゃんと聞いている感じが出ます。'],
  ['t05', 'talk', 'わかる！（共感）', [['I know, right?', 'でしょ？わかる！（ノリがいい）'], ['I totally get that.', 'すごくわかる'], ['Same here.', '私も同じ'], ['I feel the same way.', '同じ気持ち（少しまじめ）']], '共感はリアクションの速さが大事。「I know, right?」は考えずに出せるようにしておくと便利です。'],
  ['t06', 'talk', '本当に？（びっくり）', [['Really?', '基本'], ['No way!', 'うそでしょ！（びっくり大）'], ['Are you serious?', 'まじで？'], ["Wait, what?", 'え、ちょっと待って？']], '同じ「本当に？」でも、声のトーンで「うれしい驚き」にも「あきれた」にもなります。笑顔で言うのがコツ。'],
  ['t07', 'talk', 'たぶんね', [['Probably.', '8割くらいそう'], ['Maybe.', '半々くらい'], ['I think so.', 'そう思う'], ['I guess so.', 'まあ、そうかな（少し消極的）']], '「Maybe.」は確率が半々くらい。行く気があるなら「Probably!」のほうが前向きに伝わります。'],
  ['t08', 'talk', 'いいね！（さそわれて）', [['Sounds good!', 'いいね（定番）'], ["I'm in!", '乗った！'], ['That sounds great.', 'すごくいいね'], ["Let's do it!", 'やろう！']], 'さそわれたら、まず「Sounds good!」。そのあとに「What time?」などを続けると会話が続きます。'],
  // 🍽 食事
  ['f01', 'food', 'おなかすいた', [["I'm hungry.", '基本'], ["I'm starving.", 'おなかぺこぺこ（大げさ）'], ['I could eat.', 'ちょっと食べたいかも（ゆるい）'], ['My stomach is growling.', 'おなかが鳴ってる']], '「I could eat.」は「食べてもいいかな」くらいのゆるい言い方。さそわれたときの返事にも使えます。'],
  ['f02', 'food', 'これおいしい', [['This is good.', '基本'], ['This is so good!', 'すごくおいしい'], ['I love this.', 'これ大好き'], ['This is amazing.', '最高においしい']], '「delicious」は少しかため。会話では「This is so good!」がいちばんよく使われます。'],
  ['f03', 'food', 'もうおなかいっぱい', [["I'm full.", '基本'], ["I'm stuffed.", 'もうパンパン'], ["I can't eat another bite.", 'もうひと口も食べられない'], ["I'm good, thanks.", 'すすめられて、やんわり断る']], 'すすめられて断るときは「I\'m good, thanks.」がやさしい言い方。「No.」だけより、ずっと感じがいいです。'],
  ['f04', 'food', '何食べたい？', [['What do you want to eat?', '基本'], ['What are you in the mood for?', '何の気分？'], ['What do you feel like eating?', '何が食べたい気分？'], ['Any ideas for dinner?', '夜ごはん、何かアイデアある？']], '「in the mood for」は「〜の気分」。食べ物以外にも使えます（What are you in the mood for today?）。'],
  ['f05', 'food', 'ちょっと辛すぎる', [["It's a bit too spicy for me.", 'ていねいに伝える'], ['This is really spicy!', 'すごく辛い！'], ["It's hotter than I expected.", '思ったより辛い'], ["I can't handle this much spice.", 'この辛さは無理']], '「for me」をつけると、料理を否定せずに「私には」と伝えられます。'],
  ['f06', 'food', 'おごるよ', [["It's on me.", '私のおごり'], ['Let me get this.', 'ここは払わせて'], ['My treat.', 'ごちそうするよ'], ["I'll pay this time.", '今回は払うね']], '「this time」をつけると「次はお願いね」の感じも出て、相手が気をつかいにくくなります。'],
  // 🗺 おでかけ
  ['o01', 'out', 'ちょっと休もう', [["Let's take a break.", '基本'], ["Let's rest for a bit.", '少し休もう'], ['Can we sit down for a minute?', 'ちょっと座れる？'], ['I need a little break.', '少し休みたい']], '自分が疲れたときは「I need…」、相手を気づかうときは「Do you want to take a break?」が使えます。'],
  ['o02', 'out', '道に迷ったかも', [["I think we're lost.", '迷ったかも'], ["I'm not sure where we are.", 'ここどこだろう'], ['I think we took a wrong turn.', '曲がるところをまちがえたかも'], ['Let me check the map.', '地図を見てみるね']], '迷ったときは「I think…」をつけて、やわらかく言うと相手もあせりません。'],
  ['o03', 'out', '混んでるね', [["It's so crowded.", '基本'], ['There are so many people.', '人がすごく多い'], ["It's packed!", 'ぎゅうぎゅう！'], ["This place is busy today.", '今日はにぎわってるね']], '「busy」はお店や場所が混んでいるときにも使えます（The restaurant is busy.）。'],
  ['o04', 'out', 'どこ行きたい？', [['Where do you want to go?', '基本'], ['Is there anywhere you want to go?', 'どこか行きたいところある？'], ["Anywhere you'd like to see?", '見たいところある？'], ['What do you want to do today?', '今日何したい？']], '「Is there anywhere…?」は相手が答えやすい、やさしい聞き方です。'],
  ['o05', 'out', '疲れた', [["I'm tired.", '基本'], ["I'm exhausted.", 'くたくた'], ["I'm worn out.", 'へとへと'], ['My feet are killing me.', '足が痛くて死にそう（歩き疲れ）']], '「My feet are killing me.」は大げさに聞こえますが、よく使う冗談まじりの言い方です。'],
  ['o06', 'out', '楽しかった', [['That was fun.', '基本'], ['I had a great time.', 'すごく楽しかった'], ['I really enjoyed it.', '本当に楽しめた'], ['Today was perfect.', '今日は最高だった']], '別れぎわは「I had a great time.」＋「Thank you for today.」で気持ちがしっかり伝わります。'],
  // 🏠 家
  ['h01', 'home', 'ゆっくりしてて', [['Make yourself at home.', '自分の家だと思ってね'], ['Just relax.', 'リラックスしてて'], ['Take it easy.', 'のんびりしてて'], ['Feel free to sit down.', '自由に座ってね']], '家に来た人には「Make yourself at home.」が定番。歓迎している気持ちが伝わります。'],
  ['h02', 'home', '寒くない？', [['Are you cold?', '基本'], ['Is it too cold in here?', 'この部屋、寒すぎない？'], ['Do you want me to turn up the heat?', '暖房上げようか？'], ['Do you need a blanket?', 'ブランケットいる？']], '聞くだけでなく「〜しようか？」まで言うと、気づかいがもっと伝わります。'],
  ['h03', 'home', '何か手伝おうか？', [['Can I help?', '基本'], ['Do you need a hand?', '手を貸そうか？'], ['Let me help you.', '手伝わせて'], ['Is there anything I can do?', '何かできることある？']], '「Let me help you.」は少し積極的。相手が遠慮しそうなときに使えます。'],
  ['h04', 'home', '映画でも見る？', [['Do you want to watch a movie?', '基本'], ['How about a movie?', '映画はどう？'], ['Shall we watch something?', '何か見ようか？'], ['Want to watch something?', '何か見る？（軽い）']], '話し言葉では「Do you want to」を省いて「Want to…?」とよく言います。'],
  ['h05', 'home', '眠い', [["I'm sleepy.", '基本'], ["I'm getting tired.", 'だんだん疲れてきた'], ['I can barely keep my eyes open.', 'まぶたが重い'], ["I think I'll go to bed.", 'そろそろ寝ようかな']], '「I think I\'ll…」は「〜しようかな」。いきなり「I\'m going to bed.」より、やわらかく伝わります。'],
  // 💗 気持ち
  ['e01', 'feel', '会いたい', [['I miss you.', '会えなくてさみしい'], ["I can't wait to see you.", '会えるのが待ちきれない（前向き）'], ['I wish you were here.', 'ここにいてくれたらいいのに'], ["I've been thinking about you.", 'ずっと考えてた']], '「I can\'t wait to see you.」は会う予定があるときに。さみしさより楽しみな気持ちが伝わります。'],
  ['e02', 'feel', '心配したよ', [['I was worried about you.', '基本'], ['You had me worried.', '心配させられたよ（少し軽い）'], ['I was a little worried.', 'ちょっと心配だった（重くしない）'], ["I'm glad you're okay.", '無事でよかった']], '責める感じを出したくないときは「I\'m glad you\'re okay.」が一番やさしいです。'],
  ['e03', 'feel', 'ごめんね', [["I'm sorry.", '基本'], ['Sorry about that.', 'さっきのはごめん（軽め）'], ["I didn't mean to.", 'わざとじゃなかった'], ['My bad.', 'ごめん、私のミス（とても軽い）']], '「My bad.」は小さなミス用。気持ちを傷つけたときは「I\'m sorry. I didn\'t mean to hurt you.」のようにしっかり。'],
  ['e04', 'feel', '本当にありがとう', [['Thank you so much.', '基本'], ['I really appreciate it.', '本当に感謝してる'], ['That means a lot to me.', 'すごくうれしい（心に響いた）'], ["You're so sweet.", 'やさしいね']], '「That means a lot to me.」は、気持ちがこもったことをしてもらったときにぴったりです。'],
  ['e05', 'feel', '緊張してる', [["I'm nervous.", '基本'], ["I'm a bit nervous.", 'ちょっと緊張'], ['I have butterflies in my stomach.', 'ドキドキしてる（わくわくもまじる）'], ["I'm kind of anxious about it.", 'ちょっと不安']], '「butterflies」はいい意味のドキドキにも使えます。初めて会う前などにぴったり。'],
  ['e06', 'feel', '気にしないで', [["Don't worry about it.", '基本'], ['No worries.', '大丈夫だよ（軽い）'], ["It's fine, really.", '本当に大丈夫'], ["It's no big deal.", 'たいしたことじゃないよ']], '相手があやまってきたら、まず「No worries.」。すぐ言えると、相手がほっとします。'],
  ['e07', 'feel', 'うれしい', [["I'm so happy.", '基本'], ["I'm so glad.", 'よかった、うれしい'], ['That makes me so happy.', 'それがすごくうれしい'], ['That made my day.', 'おかげで今日いい日になった']], '「That made my day.」は、ちょっとしたことでうれしくなったときに使える、気持ちのいい言い方です。'],
  ['e08', 'feel', '無理しないで', [["Don't push yourself.", 'がんばりすぎないで'], ['Take it easy.', 'ゆっくりね'], ["Don't overdo it.", 'やりすぎないで'], ['Take care of yourself.', '体を大事にしてね']], '「無理しないで」はそのまま訳せない言葉。状況に合わせて、この4つから選べると便利です。']
];
