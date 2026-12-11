/* 🔍 ニュアンスクイズ：同じような意味の2つ（3つ）を比べて、ニュアンスの違いを見分ける
   [id, 問い（どんなニュアンスの方を選ぶか）, [選択肢…], 正解の番号(0はじまり), 解説]
   選択肢はどれも「だいたい同じ意味」の言い方にする（意味がまったく違うものは並べない）。
   足すときは id を重ならないように（q01〜）。 */
window.NUANCE_QUIZ = [
  /* ---------- 切り出す・説明する ---------- */
  ['q01', '「僕の側の話を説明したい」。相手が怒っているので、許可を求めて控えめに言うなら？', ["Can I explain my side?", "Let me explain my side."], 0, 'Can I ～? は疑問文なので「もしよかったら聞いてくれる？」というクッションが入る。Let me ～ は「説明させて」と自分から進める形で、前のめり・必死な響き。'],
  ['q02', '「説明させて」。誤解が膨らむ前に、割って入ってでも話したい熱量を出すなら？', ["Can I explain my side?", "Let me explain my side."], 1, 'Let me ～ は「とにかく聞いてほしい」という切迫感が伝わる。親しい間柄なら「ちゃんと話したい！」という真剣さとして自然。'],
  ['q03', '「そういう意味じゃなかった」。言葉の内容（意味）を訂正したいのは？', ["That's not what I meant.", "That came out wrong."], 0, 'That\'s not what I meant. は「意味が違う」と内容の訂正。That came out wrong. は「口から出た言い方がまずかった」と自分の伝え方を認める。'],
  ['q04', '「言い方がまずかった」。自分の伝え方のせいだと認めるなら？', ["That's not what I meant.", "That came out wrong."], 1, 'came out wrong は「言葉が変な形で出てしまった」。相手の受け取り方を責めず、自分の言い方を引き受ける。'],
  ['q05', '「そういうつもりじゃなかった」。過去に言ったことの「意図」を否定するのは？', ["I'm not trying to judge you.", "I didn't mean to judge you."], 1, 'didn\'t mean to ～ は「（あのとき）そういう意図じゃなかった」と過去の言動について。not trying to ～ は「今そうしようとしているわけじゃない」と今の話。'],
  ['q06', '「ジャッジするつもりはないよ」。今話している最中に、先回りして伝えるなら？', ["I'm not trying to judge you.", "I didn't mean to judge you."], 0, 'not trying to ～ は今の行動について「～しようとしているわけじゃない」。話の途中で誤解されそうなときのクッション。'],
  ['q07', '「別の言い方をさせて」。ネイティブがより自然によく使うのは？', ["Let me put it another way.", "Let me say it another way."], 0, 'どちらも通じるが、put（言葉にする）のほうが定番。say it another way は少し直訳っぽい。'],
  ['q08', '「ちょっと誤解があったと思う」。いちばんやわらかく、責めずに切り出せるのは？', ["There's been a misunderstanding.", "I think there's been a bit of a misunderstanding."], 1, 'I think と a bit of a で二重にやわらげている。There\'s been a misunderstanding. は事務的で、少しかたく聞こえる。'],

  /* ---------- 意見・反対 ---------- */
  ['q09', '「それには賛成できない」。角を立てず、いちばんやわらかく反対するなら？', ["I don't agree with that.", "I'm not sure I agree with that.", "I disagree."], 1, 'I\'m not sure ～ は「賛成かどうか自信がない」という形のやんわり反対。I don\'t agree. / I disagree. ははっきりした反対。'],
  ['q10', '「僕は少し違うふうに感じる」。まず相手の言い分を受け止めてから言うのは？', ["I see your point, but I feel a bit differently.", "I feel a bit differently."], 0, 'I see your point（言い分はわかる）を先に置くと、否定ではなく「違いを話したい」という姿勢になる。'],
  ['q11', '「それが僕の見方ってだけ」。押しつけない言い方はどっち？', ["That's just how I see it.", "That's how it is."], 0, 'That\'s just how I see it. は「あくまで自分の見方」。That\'s how it is. は「そういうものだ」と事実として言い切るので押しつけに聞こえる。'],
  ['q12', '「理解したかったから聞いたんだ」。落ち着いて、ていねいに理由を説明するなら？', ["The reason I asked is that I wanted to understand.", "Because I wanted to understand."], 0, 'The reason ～ is that … は理由を整理して伝える形。Because ～ だけだと短く、言い訳っぽく聞こえることもある。'],

  /* ---------- 聞く・確かめる ---------- */
  ['q13', '「どうしてそう感じたの？」。責めずに、原因を一緒に探す聞き方は？', ["Why do you feel that way?", "What made you feel that way?"], 1, 'Why ～? は言い方によって「なんでそんなふうに感じるの？」と責めて聞こえる。What made you ～? は「何があってそう感じたの？」とやわらかい。'],
  ['q14', '「伝わってる？」。相手の理解力を問わずに、自分の説明を確かめるなら？', ["Do you understand?", "Am I making sense?"], 1, 'Do you understand? は相手の理解力を問うように聞こえることがある。Am I making sense? は自分の説明を問題にするので失礼にならない。'],
  ['q15', '相手の話を言い直したあと「合ってる？」。自分の理解に焦点を当てて謙虚に聞くのは？', ["Is that right?", "Did I get that right?"], 1, 'Did I get that right? は「僕の理解、合ってる？」。Is that right? は「それって正しい？」と内容を疑うようにも聞こえる。'],
  ['q16', '「その言葉、どういう意味だったの？」。やわらかく、自分の理解の問題として聞くなら？', ["What did you mean by that?", "I'm not sure what you meant by that."], 1, 'I\'m not sure ～ で「よくわからなくて」とやわらかくなる。What did you mean by that? は言い方によって問い詰めているように聞こえる。'],
  ['q17', '「本当に思ってること、教えて」。詰問に聞こえにくいのは？', ["Why don't you tell me what you're actually thinking?", "I'd love to know what you're actually thinking."], 1, 'Why don\'t you ～? は本来「～したら？」だが、強く言うと「なんで言わないの？」と責めて聞こえる。I\'d love to know ～ は気持ちとして伝えるのでやさしい。'],
  ['q18', '「直接聞いてくれたらいいのに」。やさしく伝えるなら？', ["Why don't you just ask me directly?", "You can always ask me directly."], 1, 'You can always ～ は「いつでも～していいよ」と安心させる言い方。Why don\'t you just ～? は just があると不満がにじみやすい。'],
  ['q19', '「もう少し聞かせて」。いちばん温かく、ていねいに聞くなら？', ["Tell me more.", "I'd love to hear more."], 1, 'I\'d love to ～ は「ぜひ～したい」と気持ちがこもる。Tell me more. は短く気軽。'],

  /* ---------- 謝る ---------- */
  ['q20', '相手が傷ついている。「そう思わせてしまったならごめん」と、相手の気持ちを受け止めて謝るのは？', ["I'm sorry if I made you feel that way.", "I'm sorry you feel that way."], 0, 'I\'m sorry you feel that way. は「あなたがそう感じるのは残念」と、自分は悪くないように聞こえて冷たい。'],
  ['q21', '「気を悪くさせてごめん」。言い訳っぽさがなく、はっきり認めて謝るのは？', ["I'm sorry if I upset you.", "I'm sorry I upset you."], 1, 'if がないと「気を悪くさせた」とはっきり認める謝り方。if 付きは「もしそうなら」とやわらかいが、場合によって言い訳っぽく聞こえる。'],
  ['q22', '「もっと早く言えばよかった」。自分の後悔の気持ちを言うのは？', ["I should have told you sooner.", "Sorry I didn't tell you sooner."], 0, 'should have は「すればよかった」と自分の反省。Sorry ～ は相手への謝罪に重点がある。どちらも使えるが、伝わる気持ちの重点が違う。'],

  /* ---------- 誘う・断る ---------- */
  ['q23', '「今夜は出かけたくない」。やんわり断るなら？', ["I don't want to go out tonight.", "I'd rather not go out tonight."], 1, 'I\'d rather not ～ は「できれば～したくない」とやわらかい。I don\'t want to ～ ははっきりしていて強く聞こえる。'],
  ['q24', '「また今度ね」。断るだけでなく、次の機会があることを伝えるのは？', ["Can we take a rain check?", "Maybe next time."], 0, 'take a rain check は「今回はパスだけど、また誘って」と延期の気持ちがはっきり。Maybe next time. は軽い断りで、社交辞令のことも。'],
  ['q25', '「ご飯行かない？」。友達同士の気軽な誘いは？', ["Do you want to grab dinner?", "Would you like to have dinner with me?"], 0, 'grab dinner は「軽くご飯でも」と気軽。Would you like to have dinner with me? はていねいで、デートの誘いのように聞こえる。'],
  ['q26', '「行けない」。予定に都合がつかないことを、角を立てずに言うなら？', ["I can't go.", "I can't make it."], 1, 'I can\'t make it. は「都合がつかない・間に合わない」で角が立たない。I can\'t go. は「行けない」とそっけなく聞こえることがある。'],
  ['q27', '「急かしたくない」。時間の面（早く決めてと言わない）に寄った言い方は？', ["I don't want to rush you.", "I don't want to put pressure on you."], 0, 'rush は「急かす」で時間の面。put pressure on は「プレッシャーをかける」で気持ちの面の圧。'],
  ['q28', '「急がなくていいよ」。もっと短く、気軽に言うなら？', ["Take your time.", "No rush."], 1, 'どちらも「急がなくていい」。No rush. はより短くくだけた言い方、Take your time. は相手のペースを尊重する気持ちがやや強い。'],

  /* ---------- 好き嫌い・気持ち ---------- */
  ['q29', '「辛いものが苦手」。いちばんやわらかく言うなら？', ["I'm not a big fan of spicy food.", "I don't like spicy food.", "I can't stand spicy food."], 0, 'not a big fan of ～ は「あまり好きじゃない」のやんわり版。don\'t like は普通の「好きじゃない」、can\'t stand は「耐えられない・大嫌い」と強い。'],
  ['q30', '「ホラー映画は好きじゃない」。「本当に嫌い」と強く言うのは？', ["I don't really like horror movies.", "I really don't like horror movies."], 1, 'really の位置で意味が変わる。don\'t really like＝あまり好きじゃない（弱い）、really don\'t like＝本当に好きじゃない（強い）。'],
  ['q31', '「楽しみ！」。気持ちが高ぶっていて、待ちきれない感じを出すなら？', ["I'm looking forward to it.", "I can't wait!"], 1, 'I can\'t wait! は「待ちきれない」と感情的。I\'m looking forward to it. は落ち着いた「楽しみにしてる」。'],
  ['q32', '「すごく楽しかった」。いちばん強く気持ちを伝えるのは？', ["It was fun.", "It was so much fun!", "I had a nice time."], 1, 'so much fun が最も強い。It was fun. はシンプル、I had a nice time. は落ち着いたていねいな言い方。'],
  ['q33', '「心配」。いちばん軽い心配は？', ["I'm a bit worried.", "I'm really worried.", "I'm worried sick."], 0, 'a bit worried＜really worried＜worried sick（心配でたまらない）の順に強くなる。'],
  ['q34', '「大変だった」。いちばん強いのは？', ["It was pretty hard.", "It was really hard.", "It was way too hard."], 2, 'a little ＜ pretty（けっこう）＜ really（すごく）＜ way too（大変すぎ）の順。way が too を強める。'],
  ['q35', '「誇りに思う」。目上の人にも使える、対等にたたえる言い方は？', ["I'm proud of you.", "You should be proud of yourself."], 1, 'I\'m proud of you. は親しい間柄なら温かいが、少し上からに聞こえることもある。You should be proud of yourself. は対等。'],
  ['q36', '「ありがとう」。いちばん深く、改まった感謝は？', ["Thanks.", "I owe you one.", "I'm truly grateful."], 2, 'grateful は Thank you より深い感謝。I owe you one. は「借りができたね」と軽いお礼。Thanks. は軽い「ありがと」。'],
  ['q37', '「わかるよ」。相手の立場や背景まで理解していると伝えるのは？', ["I see.", "I get where you're coming from."], 1, 'I see. は「なるほど」と受け取るだけ。I get where you\'re coming from. は「あなたがそう考える背景がわかる」。'],
  ['q38', '「それもそうだね」。全面的な賛成ではなく、納得して引き下がる感じは？', ["I agree.", "Fair enough."], 1, 'Fair enough. は「まあ、それもそうだね」と納得して認める。I agree. は「賛成」とはっきり同意する。'],

  /* ---------- 迷う・決める・願う ---------- */
  ['q39', '「パスタにしようかな」。まだ決め切っていない（気持ちが傾いている）のは？', ["I think I'll go with the pasta.", "I'm leaning toward the pasta."], 1, 'lean toward は「～に気持ちが傾いてる」で決定前。go with は「～に決める」で、ほぼ決めたとき。'],
  ['q40', '「行けたらいいのに」。実際には行けないと分かっているのは？', ["I wish I could go.", "I hope I can go."], 0, 'wish は実現しない・難しい願い。hope は実現しそうな願い（行けるかも）。'],
  ['q41', '「最近ずっと忙しい」。自然なのは？', ["I've been busy lately.", "I'm busy recently."], 0, 'lately は「ここ最近ずっと」で have been と一緒に。recently は「最近～した（1回）」で過去形と使う。I\'m busy recently は不自然。'],
  ['q42', '「久しぶり！」。2週間ぶりの相手に自然なのは？', ["It's so good to see you!", "Long time no see!"], 0, 'Long time no see! は何か月〜何年ぶりに使うので、2週間だと大げさ。'],
  ['q43', '「ちょっと考えさせて」。「ほんの一瞬だけ」と軽く言うのは？', ["Let me think for a second.", "I need some time to think."], 0, 'for a second は「ちょっとだけ」。I need some time to think. は「考える時間がほしい」と、もっと長く・重い。']
];
