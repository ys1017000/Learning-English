/* 🔍 ニュアンスクイズ：場面に合うのはどっち？
   [id, 場面（日本語）, [選択肢…], 正解の番号(0はじまり), 解説]
   足すときは id を重ならないように（n01〜）。 */
window.NUANCE_QUIZ = [
  ['n01', '相手が怒っている。慎重に「僕の側の話、説明してもいい？」と切り出したい', ["Can I explain my side?", "Let me explain my side."], 0, '疑問文は「もしよかったら聞いてくれる？」というクッションが入る。Let me ～ は「とにかく聞いて」と前のめりで、怒っている相手には押しつけに聞こえやすい。'],
  ['n02', '誤解が膨らむ前に「ちょっと待って、説明させて！」と割って入りたい', ["Can I explain my side?", "Let me explain my side."], 1, 'Let me ～ は自分から話を進める形で、切迫感が伝わる。親しい間柄なら「ちゃんと話したい！」という真剣さとして自然。'],
  ['n03', '自分の言葉が思った意味で伝わらなかった。「言い方がまずかった」と言いたい', ["That came out wrong.", "That's not what I meant."], 0, 'That came out wrong. は「口から出た言い方がまずかった」と自分の伝え方を認める。That\'s not what I meant. は「そういう意味じゃない」と内容の訂正。'],
  ['n04', '相手の受け取り方を否定せずに「そう聞こえたのもわかる」と認めたい', ["I can see why it sounded that way.", "You misunderstood me."], 0, 'You misunderstood me. は「あなたが誤解した」と相手のせいにする響き。まず受け止めるほうが話し合いがうまくいく。'],
  ['n05', '相手の気持ちを受け止めて謝りたい（相手は傷ついた様子）', ["I'm sorry if I made you feel that way.", "I'm sorry you feel that way."], 0, 'I\'m sorry you feel that way. は「あなたがそう感じるのは残念」と、自分は悪くないように聞こえて冷たい。'],
  ['n06', 'やんわり反対したい（角を立てたくない）', ["I'm not sure I agree with that.", "I don't agree with that."], 0, 'I\'m not sure ～ で「賛成かどうか自信がない」とやわらかく反対できる。I don\'t agree. ははっきりした反対。'],
  ['n07', '相手の意見をまず受け止めてから、自分は少し違うと伝えたい', ["I see your point, but I feel a bit differently.", "You're wrong."], 0, 'I see your point で受け止め、a bit differently で違いをやわらかく。You\'re wrong. は相手を否定する強い言い方。'],
  ['n08', '「どうしてそう感じたの？」と、責めずに理由を聞きたい', ["What made you feel that way?", "Why do you feel that way?"], 0, 'Why ～? は言い方によって「なんでそんなふうに感じるの？」と責めて聞こえる。What made you ～? は原因を一緒に探す聞き方。'],
  ['n09', '自分の説明が伝わっているか確かめたい', ["Am I making sense?", "Do you understand?"], 0, 'Do you understand? は相手の理解力を問うように聞こえることがある。Am I making sense? は自分の説明を問題にするので失礼にならない。'],
  ['n10', '相手の話を言い直したあと「僕の理解、合ってる？」と聞きたい', ["Did I get that right?", "Is that right?"], 0, 'Did I get that right? は「自分の理解」に焦点があって謙虚。Is that right? は「それって正しい？」と内容を疑うようにも聞こえる。'],

  ['n11', 'もう行けないと分かっているイベントに「行けたらいいのに」', ["I wish I could go.", "I hope I can go."], 0, 'wish は実現しない・難しい願い（行けない）。hope は実現しそうな願い（行けるかも）。'],
  ['n12', 'まだ分からないけど、相手が来られそう。「来られるといいね」', ["I wish you could come.", "I hope you can come."], 1, '来られる可能性があるなら hope。wish にすると「来られないのは分かってるけど…」という意味になる。'],
  ['n13', 'メニューを見て迷いながら「パスタにしようかな」', ["I think I'll go with the pasta.", "I'm leaning toward the pasta."], 0, 'go with ～ は「～に決める」。I\'m leaning toward ～ は「～に気持ちが傾いてる」で、まだ決め切っていないとき。'],
  ['n14', 'まだ決めていないけど、パスタのほうに気持ちが傾いている', ["I think I'll go with the pasta.", "I'm leaning toward the pasta."], 1, 'lean toward は「傾く」。決定前の迷いを伝えるのにぴったり。'],
  ['n15', '今夜の誘いを、やんわり断りたい', ["I'd rather not go out tonight.", "I don't want to go out tonight."], 0, 'I\'d rather not ～ は「できれば～したくない」とやわらかい。I don\'t want to ～ ははっきりしていて強く聞こえる。'],
  ['n16', '誘いを断るけど、次の機会があることも伝えたい', ["Can we take a rain check?", "No, thanks."], 0, 'take a rain check は「また今度にしてもいい？」と延期の気持ち。No, thanks. は断りだけで終わる。'],
  ['n17', '待ち合わせに少し遅れそう。先に連絡したい', ["I'm running late.", "I'm late."], 0, 'I\'m running late. は「遅れそう」。I\'m late. は「（もう）遅れてる」。'],
  ['n18', '辛いものが苦手なことを、やわらかく伝えたい', ["I'm not a big fan of spicy food.", "I hate spicy food."], 0, 'not a big fan of ～ は「あまり好きじゃない」のやんわり版。hate は「大嫌い」でかなり強い。'],
  ['n19', '寒さが「本当に耐えられない」くらい嫌いだと強く言いたい', ["I can't stand the cold.", "I'm not good with the cold."], 0, 'can\'t stand は「耐えられない・大嫌い」と強い。I\'m not good with ～ は「苦手」とやわらかい。'],
  ['n20', '相手の「辛いの苦手なんだ（I don\'t like spicy food.）」に「私も」', ["Me too.", "Me neither."], 1, '否定文への「私も（～じゃない）」は Me neither.。肯定文なら Me too.。'],

  ['n21', 'プレゼンを頑張った相手を、対等な立場からたたえたい', ["You should be proud of yourself.", "I'm proud of you."], 0, 'I\'m proud of you. は親しい間柄なら温かいが、少し上からに聞こえることもある。You should be proud of yourself. は対等にたたえる。'],
  ['n22', '相手のうれしい知らせを聞いて「それを聞いてうれしい」', ["I'm glad to hear that.", "That's interesting."], 0, 'That\'s interesting. は言い方によって「ふーん」と興味がなさそうに聞こえる。いい知らせには I\'m glad to hear that.'],
  ['n23', '相手の優しさに感謝。「本当に感謝してる」と深く伝えたい', ["I'm truly grateful.", "Thanks."], 0, 'grateful は Thank you より深い感謝。Thanks. は軽い「ありがと」。'],
  ['n24', '手伝ってもらった軽いお礼。「借りができたね」', ["I owe you one.", "I'm truly grateful."], 0, 'I owe you one. はくだけた軽いお礼で、次にお返しする気持ちが入る。grateful は改まった深い感謝。'],
  ['n25', '相手の性格を「そういうところが好き」とほめたい', ["I like that about you.", "I like you."], 0, 'I like that about you. は具体的なところをほめる。I like you. は好意の告白にも聞こえる。'],

  ['n26', '相手が話したそうにしている。押しつけずに「話したくなったら聞くよ」', ["If you want to talk, I'm here to listen.", "Talk to me."], 0, 'Talk to me. は「話して」と少し踏み込む。If you want to ～ で相手に任せると安心させられる。'],
  ['n27', '相手を急かさず「ゆっくりでいいよ」', ["Take your time.", "Hurry up."], 0, 'Take your time. は相手のペースを尊重する。No rush. も同じ意味で短い。'],
  ['n28', '相手を気づかって「無理しないでね」', ["Don't push yourself.", "Push yourself!"], 0, 'push oneself は「無理をする・自分を追い込む」。Push yourself! は「もっと頑張れ！」と逆の意味になる。Take it easy. も「気楽にね」と近い気持ち。'],
  ['n29', '自分の気持ちを伝えたけど、返事はいらない。「ただ知っておいてほしかった」', ["I just wanted you to know how I feel.", "Please answer me."], 0, 'just で「ただ～だけ」。返事を求めていないことが伝わり、相手にプレッシャーをかけない。'],
  ['n30', '何かあったか気になる。責めずに聞きたい（返事が遅かった）', ["Did something come up?", "Why didn't you reply?"], 0, 'Why ～? は責めて聞こえやすい。Did something come up?（何か急用でもあった？）は相手を気づかう聞き方。'],

  ['n31', '久しぶり（2週間ぶり）に会ったときの第一声', ["It's so good to see you!", "Long time no see!"], 0, 'Long time no see! は何か月〜何年ぶりに使うので、2週間だと大げさ。'],
  ['n32', '「最近ずっと忙しかった」と言いたい', ["I've been busy lately.", "I'm busy recently."], 0, 'lately は「ここ最近ずっと」で have been と一緒に。recently は「最近～した（1回）」で過去形と使う。I\'m busy recently は不自然。'],
  ['n33', '相手の話がつまらなさそうに聞こえないように「面白い考えだね」', ["That's an interesting idea!", "That's interesting..."], 0, '平らな声の That\'s interesting... は遠回しな否定に聞こえることがある。明るく、idea まで言うと本当に興味がある感じになる。'],
  ['n34', '自分が誘いを断ったら、相手が「大丈夫だよ」と言ってくれた。「分かってくれてありがとう」', ["Thank you for understanding.", "Thank you for telling me."], 0, 'Thank you for understanding. はこちらの事情を分かってくれたお礼。Thank you for telling me. は打ち明けてくれたお礼。'],
  ['n35', '相手がサプライズでプレゼントをくれた。嬉しい驚きで「そこまでしなくてよかったのに！」', ["You didn't have to do that!", "You shouldn't have done that."], 0, 'You didn\'t have to do that! は嬉しい驚き。You shouldn\'t have done that. は言い方によって「するべきじゃなかった」と責めて聞こえる。'],
  ['n36', '「ちょっと誤解があったと思う」と責めずに切り出したい', ["I think there's been a bit of a misunderstanding.", "You misunderstood."], 0, 'I think と a bit of a で二重にやわらげている。You misunderstood. は相手のせいにする響き。'],
  ['n37', '相手の言い分を認めて「それもそうだね」と引き下がる', ["Fair enough.", "Whatever."], 0, 'Fair enough. は納得して認める。Whatever. は「どうでもいい」と投げやりに聞こえるので避ける。'],
  ['n38', '「気持ちを整理中」で、今は答えられない', ["I'm still sorting out my feelings.", "I've made up my mind."], 0, 'sort out は「整理する」で、今は答えが出ていないことを正直に伝えられる。I\'ve made up my mind. は「もう決めた」と逆の意味。'],
  ['n39', '相手の考えの背景まで分かると伝えたい（共感）', ["I get where you're coming from.", "I see."], 0, 'I see. は「なるほど」と受け取るだけ。I get where you\'re coming from. は相手の立場や背景まで理解している感じ。'],
  ['n40', '友達同士で軽く「ご飯行かない？」', ["Do you want to grab dinner?", "Would you like to have dinner with me?"], 0, 'grab dinner は気軽な誘い。Would you like to have dinner with me? はていねいで、デートの誘いのように聞こえる。']
];
