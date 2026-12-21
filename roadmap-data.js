/* 心をつなぐ英語表現 - 3か月ロードマップ（内容データと計算ロジック） */
(function (root) {
  'use strict';

  var WEEKS = [
    { n: 1, theme: '会話を止めない型', focus: '時間稼ぎ、聞き返し、相づち、共感、基本の感情、気遣い（50枚）' },
    { n: 2, theme: '感情を強弱と理由で言う', focus: '嬉しい／楽しい／最高、不安／怖い／焦り、「〜だから」と理由を添える、好き嫌い、お願い' },
    { n: 3, theme: '日常のやりとり', focus: '「今日どうだった？」、近況、予定の誘い、受ける・断る、食事・仕事・休日の話' },
    { n: 4, theme: 'バッファー週（1か月目）', focus: '第1〜3週のカード復習、録音の聞き返し、月末チェック', buffer: true },
    { n: 5, theme: '気持ちを伝える', focus: '好意、会いたい、寂しい、ありがとう、会えてよかった' },
    { n: 6, theme: '気遣い・不安・すれ違い', focus: 'やわらかい断り方、ごめんの言い方、不安や遠慮の伝え方、相手のペースを尊重する表現' },
    { n: 7, theme: '価値観・将来の質問', focus: '大切にしていること、家族、仕事、日本とドイツの違い、「あなたはどう思う？」' },
    { n: 8, theme: 'バッファー週（2か月目）', focus: '復習、録音の聞き返し、彼女宛てメッセージの書き直し', buffer: true },
    { n: 9, theme: '意見を述べる', focus: 'I think … because …、例を挙げる、理由を2つ言う' },
    { n: 10, theme: '保留・同意・やわらげる反論', focus: 'It depends on …、I see your point, but …、政治の入口になる話題' },
    { n: 11, theme: '宗教・価値観', focus: '相手の考えを聞く質問、違いを認める表現、踏み込みすぎない言い方' },
    { n: 12, theme: 'バッファー週＋総まとめ', focus: '3か月の総復習、録音で3か月前と比べる', buffer: true }
  ];

  var MONTHS = [
    { n: 1, name: '感情と日常の土台', goal: '月末チェック：お題を見て3秒以内に最初の一文が出るか（カード全体の7割以上を目標）' },
    { n: 2, name: '気遣いと恋愛', goal: '月末チェック：恋愛・気遣いの話題を3〜5文で言えるか（カードは7割以上を目標）' },
    { n: 3, name: '深い話題', goal: '3か月の総まとめ：意見か「保留の型」が言えるか。政治・宗教は結論より、相手の考えを聞く表現を優先' }
  ];

  var PASS_RATE = 70;   // 週末・月末の合格ライン（%）

  var LINKS = {
    voa: { label: 'VOA Learning English', href: 'https://learningenglish.voanews.com/', ext: true },
    levels: { label: 'News in Levels', href: 'https://www.newsinlevels.com/', ext: true },
    bbc: { label: 'BBC 6 Minute English', href: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', ext: true },
    addword: { label: '➕ 表現を追加', href: 'addword.html' },
    writing: { label: '✍️ 英作文で練習', href: 'writing.html' },
    speaking: { label: '🎙️ 発音・シャドーイング', href: 'speaking.html' },
    diary: { label: '📔 英語日記に書く', href: 'diary.html?mode=write' },
    letter: { label: '💌 メッセージを書く', href: 'letter.html' },
    quiz: { label: '❓ クイズで確認', href: 'quiz.html' },
    weak: { label: '🎯 弱点を復習', href: 'quiz.html?mode=weak' },
    chunk: { label: '🧩 今日の3文を始める', href: 'chunk.html?daily=1' },
    kc: { label: '🧩 かたまりで言うを始める', href: 'katamari.html?daily=1' },
    kobun1: { label: '🗣 構文暗唱（中学レベル・10文）', href: 'quiz.html?format=drill&genre=' + encodeURIComponent('構文暗唱・中学レベル') },
    kobun2: { label: '🗣 構文暗唱（高校基礎・10文）', href: 'quiz.html?format=drill&genre=' + encodeURIComponent('構文暗唱・高校基礎') }
  };

  var DEEP = {
    steps: [
      '入門レベルの記事を読み、頻出語彙を10個だけ拾う',
      '日本語で「私の考え・理由・迷い」を3行書く',
      '簡単な英語にして、型で磨く'
    ],
    patterns: [
      ['意見', 'I think … because …'],
      ['保留', 'It depends on …'],
      ['共感して反論', 'I see your point, but …'],
      ['好奇心で聞く', "I'm curious how you see it."],
      ['気遣い', 'Take your time. / No pressure.']
    ]
  };

  var WEEK1_CARDS = [["Let me think for a second.", "ちょっと考えさせて。", "時間稼ぎ"], ["Hmm, how can I say this?", "えっと、どう言えばいいかな。", "時間稼ぎ"], ["It may not come out right, but...", "うまく言えないかもしれないけど。", "時間稼ぎ"], ["Could you speak a little slower?", "もう少しゆっくり話してもらえる？", "聞き返し"], ["Could you say that again?", "もう一度言ってもらえる？", "聞き返し"], ["What do you mean by ...?", "〜ってどういう意味？", "聞き返し"], ["So you mean ...?", "つまり〜ということ？", "確認"], ["Do you mean ...?", "それは〜のことかな？", "確認"], ["Let me say it another way.", "言い換えるとね。", "言い換え"], ["Wait, let me organize my thoughts.", "ちょっと待って、整理させて。", "時間稼ぎ"], ["I see.", "なるほど。", "相づち"], ["That sounds hard.", "それは大変だったね。", "共感"], ["I get it.", "わかるよ。", "共感"], ["Really?", "本当に？", "相づち"], ["So what happened?", "それで、どうなったの？", "相づち"], ["Tell me more.", "もっと聞かせて。", "相づち"], ["That sounds great!", "それはいいね！", "共感"], ["That's an interesting idea.", "面白い考えだね。", "共感"], ["I feel the same way.", "私も同じ気持ちだよ。", "共感"], ["That's surprising.", "それは意外だった。", "相づち"], ["I'm really happy.", "すごく嬉しい。", "ポジティブな気持ち"], ["I'm glad I met you.", "会えてよかった。", "ポジティブな気持ち"], ["I had a great time.", "楽しかった。", "ポジティブな気持ち"], ["Talking with you makes me feel better.", "あなたと話すと元気になる。", "ポジティブな気持ち"], ["I'm excited.", "ワクワクしてる。", "ポジティブな気持ち"], ["I'm relieved.", "ほっとした。", "ポジティブな気持ち"], ["I was really moved.", "感動した。", "ポジティブな気持ち"], ["I'm proud of it.", "誇りに思う。", "ポジティブな気持ち"], ["Thank you, that really helped.", "ありがとう、助かった。", "感謝"], ["I like that about you.", "あなたのそういうところが好き。", "好意"], ["I'm a little nervous.", "ちょっと不安。", "不安・ネガティブ"], ["I feel nervous.", "緊張してる。", "不安・ネガティブ"], ["I'm tired.", "疲れてる。", "不安・ネガティブ"], ["I'm disappointed.", "がっかりした。", "不安・ネガティブ"], ["I feel a little lonely.", "ちょっと寂しい。", "不安・ネガティブ"], ["I'm frustrated.", "イライラしてる。", "不安・ネガティブ"], ["I don't know what to do.", "どうしていいかわからない。", "不安・ネガティブ"], ["I'm not confident.", "自信がない。", "不安・ネガティブ"], ["I'm still sorting out my feelings.", "気持ちを整理中。", "不安・ネガティブ"], ["Maybe I'm overthinking.", "気にしすぎかも。", "不安・ネガティブ"], ["Don't push yourself.", "無理しないでね。", "気遣い"], ["Take your time.", "急がなくていいよ。", "気遣い"], ["Are you okay?", "大丈夫？", "気遣い"], ["If you want to talk, I'm here to listen.", "話したくなったら、聞くよ。", "気遣い"], ["I don't want to put pressure on you.", "プレッシャーをかけたくない。", "気遣い"], ["We can go at your pace.", "あなたのペースでいいよ。", "気遣い"], ["Thank you for telling me.", "話してくれてありがとう。", "気遣い"], ["I'm sorry if I upset you.", "気を悪くしたらごめんね。", "気遣い"], ["I'm sorry if I made you feel that way.", "そう思わせてしまったならごめん。", "気遣い"], ["Your feelings matter to me.", "あなたの気持ちは、私にとって大事だよ。", "気遣い"]];   // [英語, 日本語, 分類]

  /* ---------- 日付 ---------- */
  function parseKey(k) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(k || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3], 12);
    return isNaN(d.getTime()) ? null : d;
  }
  function keyOf(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dowOf(d) { return ((d.getDay() + 6) % 7) + 1; }              // 月=1 … 日=7
  function mondayOf(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); x.setDate(x.getDate() - (dowOf(x) - 1)); return x; }
  function dayDiff(a, b) { return Math.round((b.getTime() - a.getTime()) / 86400000); }
  function addDaysKey(k, n) { var d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); }
  function nextMondayKey(todayKey) { var d = parseKey(todayKey); d.setDate(d.getDate() + (8 - dowOf(d))); return keyOf(d); }
  var DOW_JA = ['月', '火', '水', '木', '金', '土', '日'];

  // 今日が第何週の何曜日か。state: unset / before（開始前）/ active / done（12週を終えた）
  function position(startKey, todayKey) {
    var s = parseKey(startKey), t = parseKey(todayKey);
    if (!t) return { state: 'unset' };
    if (!s) return { state: 'unset' };
    if (t < s) return { state: 'before', daysUntil: dayDiff(t, s) };
    var diff = dayDiff(mondayOf(s), t), week = Math.floor(diff / 7) + 1, dow = dowOf(t);
    if (week > 12) return { state: 'done', week: 12, dow: dow };
    return { state: 'active', week: week, dow: dow, month: Math.ceil(week / 4), buffer: !!WEEKS[week - 1].buffer, key: todayKey };
  }
  function weekDates(startKey, week) {
    var m = mondayOf(parseKey(startKey)), out = [];
    for (var i = 0; i < 7; i++) { var d = new Date(m.getFullYear(), m.getMonth(), m.getDate() + (week - 1) * 7 + i, 12); out.push(keyOf(d)); }
    return out;
  }
  function monthWeeks(month) { var a = 4 * (month - 1) + 1; return [a, a + 1, a + 2]; }

  /* ---------- カード ---------- */
  var TAG_RE = /^第(\d+)週カード(\d+)(?:[（(](.*?)[）)])?/;
  // 週ごとのカード。内蔵の第1週 + マイ単語（例文欄が「第N週カードM」）から集める
  function cardsByWeek(customPhrases) {
    var by = {};
    function put(w, num, en, ja, tag) {
      (by[w] = by[w] || []).push({ en: en, ja: ja, tag: tag || '', w: w, num: num });
    }
    WEEK1_CARDS.forEach(function (c, i) { put(1, i + 1, c[0], c[1], c[2]); });
    (customPhrases || []).forEach(function (p) {
      var m = TAG_RE.exec(String(p[3] || ''));
      if (!m) return;
      var w = +m[1], num = +m[2];
      if (w < 1 || w > 12) return;
      var list = by[w] = by[w] || [];
      // 同じ英文、または同じ番号のカードがあれば、後から読み込んだ方で置き換える（カードの差し替え用）
      var i = -1; list.forEach(function (c, k) { if (c.en.toLowerCase() === String(p[1]).toLowerCase() || c.num === num) i = k; });
      var card = { en: p[1], ja: p[2], tag: m[3] || '', w: w, num: num };
      if (i >= 0) list[i] = card; else list.push(card);
    });
    Object.keys(by).forEach(function (w) { by[w].sort(function (a, b) { return a.num - b.num; }); });
    return by;
  }
  function splitEven(list, parts) {
    var out = [], per = Math.ceil(list.length / Math.max(1, parts));
    for (var i = 0; i < parts; i++) out.push(list.slice(i * per, (i + 1) * per));
    return out;
  }
  // 第1週の途中から始めた場合は、残りの平日で均等に分ける
  function firstDow(startKey, week) {
    if (week !== 1) return 1;
    var s = parseKey(startKey);
    return Math.min(5, dowOf(s));
  }
  /* ---------- 期間限定の差し替え（その期間だけ、昼の型カードを別のカードにする） ----------
     期間を日数で分けて1日ずつ出す。finalAll なら最終日は全部を通しで（言えなかったものから）。
     ロードマップの週・日の進み方や、それまでの記録（cardLog・done）はそのまま */
  var SPECIAL = [
    { id: 'sunday-talk', from: '2026-12-10', to: '2026-12-13', finalAll: true,
      // 日ごとに出す種類（木：誤解を解く／金：考えを説明する／土：相手の考えを聞く＋これからの話／日：全部）
      dayTags: [['誤解を解く'], ['考えを説明する'], ['相手の考えを聞く', 'これからの話']],
      title: '🗣 日曜の話し合いカード', detail: '日本語を見て3秒以内に英語で言う → 音読×3。この期間は、いつもの型カードの代わりにこのカードが出ます。',
      cards: [
      ["It wasn't about their skin color at all.", "肌の色のことでは全くなかったんだ。", "誤解を解く"],
      ["I was asking about the flags and the hat.", "旗と帽子のことを聞いてたんだ。", "誤解を解く"],
      ["That's not what I meant.", "そういう意味じゃなかったんだ。", "誤解を解く"],
      ["I can see why it sounded that way.", "そう聞こえたのはわかるよ。", "誤解を解く"],
      ["I didn't explain it well.", "うまく説明できてなかった。", "誤解を解く"],
      ["I should have explained it right then.", "その場で説明すればよかった。", "誤解を解く"],
      ["Let me explain what I was thinking.", "何を考えてたか説明させて。", "考えを説明する"],
      ["I don't judge people by their race or looks.", "人種や見た目で人を判断しないよ。", "考えを説明する"],
      ["I work with people from many countries.", "いろんな国の人と一緒に働いてるよ。", "考えを説明する"],
      ["I just wondered why they stay if they don't like the country.", "その国が嫌なら、なぜそこにいるんだろうと思っただけなんだ。", "考えを説明する"],
      ["Honestly, I still see it a little differently.", "正直、まだ少し違う見方をしてる。", "考えを説明する"],
      ["How do you see it?", "マルちゃんはどう見てる？", "相手の考えを聞く"],
      ["Can you tell me more about that?", "それについてもう少し教えて。", "相手の考えを聞く"],
      ["Which part bothered you?", "どの部分が引っかかった？", "相手の考えを聞く"],
      ["So you mean they're German too, right?", "つまり、彼らもドイツ人だってことだよね？", "相手の考えを聞く"],
      ["Sorry, I didn't understand. Can you say it another way?", "ごめん、わからなかった。別の言い方で言ってくれる？", "相手の考えを聞く"],
      ["Next time, could you ask me right away?", "次は、その場ですぐ聞いてくれる？", "これからの話"],
      ["We haven't talked much face to face.", "直接はあまり話せてないよね。", "これからの話"],
      ["We don't have to agree on everything.", "全部の意見が同じじゃなくてもいいと思う。", "これからの話"],
      ["Do you feel you need to decide now?", "今決めなきゃって感じてる？", "これからの話"],
      ["We could just be friends for now.", "今は友だちでもいいと思う。", "これからの話"],
      ["Thanks for being honest with me.", "正直に言ってくれてありがとう。", "これからの話"],
      // ↓ 12/10 追加（4つめ＝出す日。0：木／1：金）
      ["I think there's been a bit of a misunderstanding.", "ちょっと誤解があったと思う。（there's been：〜があった／a bit of a ～：ちょっとした～）", "誤解を解く", 0],
      ["That came out wrong.", "言い方がまずかった。（思ったのと違う伝わり方になったとき）", "誤解を解く", 0],
      ["I didn't mean it that way.", "そういう意味で言ったんじゃないんだ。", "誤解を解く", 0],
      ["Let me put it another way.", "別の言い方をさせて。（put：言い表す）", "誤解を解く", 0],
      ["What I'm trying to say is, I was just curious.", "僕が言いたいのは、ただ気になっただけってこと。（What I'm trying to say is ～：言いたいのは～）", "誤解を解く", 0],
      ["I wasn't trying to criticize anyone.", "誰かを批判するつもりはなかった。（wasn't trying to ～：～するつもりじゃなかった）", "誤解を解く", 0],
      ["I get why you were upset.", "君が嫌な気持ちになった理由はわかるよ。（upset：動揺した・嫌な気持ちの）", "誤解を解く", 0],
      ["Can I explain my side?", "僕の側の話を説明してもいい？（my side：自分の言い分）", "誤解を解く", 0],
      ["I'm not saying you're wrong.", "君が間違ってるって言いたいんじゃないよ。", "誤解を解く", 0],
      ["Here's what I mean.", "つまり、こういうことなんだ。（説明を始める合図）", "考えを説明する", 1],
      ["The reason I asked is that I wanted to understand.", "聞いたのは、理解したかったからなんだ。（The reason ～ is that …：～の理由は…）", "考えを説明する", 1],
      ["I see your point, but I feel a bit differently.", "言いたいことはわかるけど、僕は少し違うふうに感じるんだ。（I see your point：言い分はわかる）", "自分の意見を言う", 1],
      ["I agree with you on that part.", "その部分は君に賛成だよ。（agree with 人 on こと）", "自分の意見を言う", 1],
      ["I'm not sure I agree with that.", "それには賛成できるか、ちょっとわからないな。（やわらかく反対する）", "自分の意見を言う", 1],
      ["In my opinion, it's more complicated than that.", "僕の考えでは、それはもっと複雑なことだと思う。", "自分の意見を言う", 1],
      ["It's not black and white for me.", "僕にとっては、白黒はっきりした話じゃないんだ。", "自分の意見を言う", 1],
      ["For me, the most important thing is respect.", "僕にとって一番大事なのは、お互いを尊重することなんだ。", "自分の意見を言う", 1],
      ["That's just how I see it.", "それが僕の見方ってだけだよ。（押しつけない言い方）", "自分の意見を言う", 1],
      ["I'd like to hear your opinion too.", "君の意見も聞きたいな。", "自分の意見を言う", 1],
      // ↓ 土曜（2）の分
      ["What made you feel that way?", "どうしてそう感じたの？（What made you ～：何があなたを～させた）", "相手の考えを聞く", 2],
      ["Did I get that right?", "僕の理解、合ってる？（相手の話を言い直したあとに）", "相手の考えを聞く", 2],
      ["Let's keep talking about this.", "このことは、これからも話していこうよ。", "これからの話", 2],
      ["I'm glad we could talk about this.", "このことを話せてよかった。", "これからの話", 2],
      // ↓ 土曜（2）：Gemini の解説から（12/11）
      ["I think maybe it's because we haven't learned enough about each other's culture yet.", "たぶん、まだお互いの文化を十分知れていないからだと思う。（I think it's because ～：～だからだと思う。because の前に it's が必要）", "考えを説明する", 2],
      ["I'm not trying to force anything on you.", "何かを押しつけようとしてるわけじゃないよ。（force ～ on 人：人に～を押しつける）", "誤解を解く", 2],
      ["I didn't mean to sound like I was judging you.", "ジャッジしてるみたいに聞こえたなら、そういうつもりじゃなかったんだ。（didn't mean to ～：～するつもりはなかった）", "誤解を解く", 2],
      ["Why don't you just ask me directly?", "直接聞いてくれたらいいのに。（Why don't you ～?：～したら？ 強く言うと責めて聞こえるので、やさしく）", "これからの話", 2],
      ["Why don't you tell me what you're actually thinking?", "本当に思ってること、教えてくれない？（what you're thinking：平叙文の語順）", "相手の考えを聞く", 2],
      ["Instead of assuming, just ask me.", "決めつける代わりに、聞いてくれたらいいよ。（instead of ～ing：～する代わりに）", "これからの話", 2],
      ["Instead of overthinking it, let's talk it through.", "考えすぎる代わりに、ちゃんと話そう。（talk ～ through：じっくり話し合う）", "これからの話", 2],
      ["I'm not sure what you meant by that.", "その言葉でどういう意味だったのか、ちょっとよくわからなくて。（what you meant：平叙文の語順）", "相手の考えを聞く", 2],
      ["I don't know if we're on the same page.", "同じ認識で話せてるのか、ちょっとわからないな。（on the same page：認識が合っている）", "相手の考えを聞く", 2],
      // ↓ 金（1）・土（2）：彼女のDMに出てきた形容詞・副詞・熟語を例文で（12/11）
      ["I think we have similar values.", "僕たちは似た価値観を持ってると思う。（similar：似た）", "彼女のDMの言葉・形容詞", 1],
      ["Our cultures are completely different.", "僕たちの文化はまったく違う。（completely different：まったく違う）", "彼女のDMの言葉・形容詞", 1],
      ["In Japan, people try to be polite all the time.", "日本では、みんないつも礼儀正しくしようとする。（polite：礼儀正しい）", "彼女のDMの言葉・形容詞", 1],
      ["I feel completely comfortable with you.", "君といると、すごく気楽でいられる。（comfortable with ～：～に気楽でいられる）", "彼女のDMの言葉・形容詞", 1],
      ["I didn't want to sound insincere.", "不誠実に聞こえたくなかったんだ。（insincere：不誠実な／sincere：誠実な）", "彼女のDMの言葉・形容詞", 1],
      ["Sometimes polite words can sound fake.", "ていねいな言葉が、うそっぽく聞こえることもあるよね。（sound fake：うそっぽく聞こえる）", "彼女のDMの言葉・形容詞", 1],
      ["I want to be more relaxed with you.", "君の前では、もっとリラックスしていたい。（relaxed：くつろいだ）", "彼女のDMの言葉・形容詞", 1],
      ["You're more spontaneous than me.", "君は僕より思いつきで動くタイプだね。（spontaneous：思いつきで動く・自然体の）", "彼女のDMの言葉・形容詞", 1],
      ["I like that you're direct.", "君がはっきり言ってくれるところが好き。（direct：率直な）", "彼女のDMの言葉・形容詞", 1],
      ["I'm quite conscious of how I behave.", "自分の振る舞いをけっこう意識してるんだ。（conscious of ～：～を意識している）", "彼女のDMの言葉・形容詞", 1],
      ["I want you to feel free to be yourself.", "君には、ありのままでいてほしい。（free to be yourself：自由に自分らしくいられる）", "彼女のDMの言葉・形容詞", 1],
      ["Maybe I was a little narrow-minded.", "僕がちょっと視野が狭かったのかも。（narrow-minded：視野が狭い）", "彼女のDMの言葉・形容詞", 1],
      ["Was that question uncomfortable for you?", "あの質問、居心地悪かった？（uncomfortable：居心地が悪い・気まずい）", "彼女のDMの言葉・形容詞", 1],
      ["I felt uncertain about your views.", "君の考えがよくわからなくて、不安になってた。（uncertain about ～：～がはっきりせず不安）", "彼女のDMの言葉・形容詞", 1],
      ["That's completely normal.", "それはまったく普通のことだよ。（normal：普通の）", "彼女のDMの言葉・形容詞", 1],
      ["Being polite and being close are not mutually exclusive.", "礼儀正しいことと親しいことは、両立できる。（not mutually exclusive：両立する）", "彼女のDMの言葉・形容詞", 1],
      ["Distance can make a relationship challenging.", "距離があると、関係は大変になることもある。（challenging：大変だけどやりがいのある）", "彼女のDMの言葉・形容詞", 1],
      ["It takes a considerable amount of effort.", "かなりの努力が必要だよね。（a considerable amount of ～：かなりの量の～）", "彼女のDMの言葉・形容詞", 1],
      ["I'm still unsure about some things.", "まだいくつかのことに確信が持てない。（unsure：確信がない）", "彼女のDMの言葉・形容詞", 1],
      ["I want us to be compatible in the long run.", "長い目で見て、相性がいい二人でいたい。（compatible：相性がいい）", "彼女のDMの言葉・形容詞", 1],
      ["Sometimes I'm not sure what you mean.", "ときどき、君の言いたいことがわからないことがある。（sometimes：ときどき）", "彼女のDMの言葉・副詞", 2],
      ["I'm trying to consciously adapt to your style.", "君のスタイルに、意識して合わせようとしてる。（consciously：意識的に）", "彼女のDMの言葉・副詞", 2],
      ["In Japan, we naturally try to be polite.", "日本では、自然とていねいにしようとするんだ。（naturally：自然に・本来）", "彼女のDMの言葉・副詞", 2],
      ["However, I want to be more open with you.", "でも、君にはもっと心を開きたい。（however：でも・とはいえ）", "彼女のDMの言葉・副詞", 2],
      ["I'd rather talk openly than guess.", "推測するより、率直に話したい。（rather than ～：～よりむしろ）", "彼女のDMの言葉・副詞", 2],
      ["To be honest, I was a little confused.", "正直に言うと、ちょっと混乱してた。（to be honest：正直に言うと）", "彼女のDMの言葉・副詞", 2],
      ["I always took it for granted.", "ずっとそれを当たり前だと思ってた。（always：いつも・ずっと）", "彼女のDMの言葉・副詞", 2],
      ["I only feel that way when I'm tired.", "そう感じるのは、疲れてるときだけだよ。（only：～だけ）", "彼女のDMの言葉・副詞", 2],
      ["Your reaction was perfectly normal.", "君の反応はまったく普通だったよ。（perfectly：完全に・まったく）", "彼女のDMの言葉・副詞", 2],
      ["I was getting increasingly unsure.", "だんだん自信がなくなってきてた。（increasingly：ますます・だんだん）", "彼女のDMの言葉・副詞", 2],
      ["I agree with you on some things.", "いくつかの点では君に賛成だよ。（agree with 人 on ～：～の点で人に賛成）", "彼女のDMの言葉・熟語", 2],
      ["I wasn't sure if you were upset.", "君が怒ってるのかどうか、わからなかった。（not sure if ～：～かどうかわからない）", "彼女のDMの言葉・熟語", 2],
      ["I don't want it to come across the wrong way.", "間違った意味で伝わってほしくない。（come across the wrong way：誤解される伝わり方をする）", "彼女のDMの言葉・熟語", 2],
      ["I'm still getting to know you.", "まだ君のことを知っていく途中なんだ。（get to know：知っていく・仲良くなる）", "彼女のDMの言葉・熟語", 2],
      ["I take good care of my things.", "自分の持ち物を大事にしてる。（take care of ～：～を大切にする）", "彼女のDMの言葉・熟語", 2],
      ["I don't mean to sound rude.", "失礼に聞こえたらごめん、そういうつもりじゃないんだ。（don't mean to ～：～するつもりはない）", "彼女のDMの言葉・熟語", 2],
      ["I'm not used to talking about politics.", "政治の話をするのに慣れてないんだ。（be used to ～ing：～に慣れている）", "彼女のDMの言葉・熟語", 2],
      ["This is something I've always taken for granted.", "これは、ずっと当たり前だと思ってたことなんだ。（take ～ for granted：～を当たり前だと思う）", "彼女のDMの言葉・熟語", 2],
      ["I want to be in a relationship with someone I can trust.", "信頼できる人と付き合いたい。（be in a relationship with ～：～と付き合っている）", "彼女のDMの言葉・熟語", 2],
      ["I find it hard to relate to that idea.", "その考えには、ちょっと共感しにくいな。（relate to ～：～に共感する）", "彼女のDMの言葉・熟語", 2],
      ["Long distance can make things hard.", "遠距離だと、いろいろ大変になることもある。（make ～ 形容詞：～を…にする）", "彼女のDMの言葉・熟語", 2],
      ["I'm not saying you're wrong, but I see it differently.", "君が間違ってるって言ってるわけじゃないけど、僕は違う見方をしてる。（I'm not saying ～, but …）", "彼女のDMの言葉・熟語", 2],
      ["I think we'll be fine in the long run.", "長い目で見れば、僕たちは大丈夫だと思う。（in the long run：長い目で見ると）", "彼女のDMの言葉・熟語", 2],
      ["I'd like to talk about this in person.", "このことは、直接会って話したい。（in person：直接・対面で）", "彼女のDMの言葉・熟語", 2],
      ["Can you be more explicit?", "もう少しはっきり言ってくれる？（explicit：はっきりした・明確な）", "彼女のDMの言葉・ほか", 2],
      ["You didn't say it explicitly, so I wasn't sure.", "はっきりとは言ってなかったから、わからなかった。（explicitly：はっきりと）", "彼女のDMの言葉・ほか", 2],
      ["Let's keep it casual.", "気楽な感じでいこう。（casual：気楽な・くだけた）", "彼女のDMの言葉・ほか", 2],
      ["Everything was unfamiliar to me at first.", "最初は何もかも慣れないことばかりだった。（unfamiliar：なじみのない）", "彼女のDMの言葉・ほか", 2],
      ["Your message was a little confusing.", "君のメッセージ、ちょっとわかりにくかった。（confusing：わかりにくい・混乱させる）", "彼女のDMの言葉・ほか", 2],
      ["I want us to talk openly and directly.", "率直に、はっきり話し合いたい。（openly：隠さずに／directly：直接・はっきりと）", "彼女のDMの言葉・ほか", 2],
      ["That's not necessarily a problem.", "それは必ずしも問題じゃないよ。（not necessarily：必ずしも～ではない）", "彼女のDMの言葉・ほか", 2],
      ["I think we'll understand each other eventually.", "いずれはお互いをわかり合えると思う。（eventually：いずれ・最終的に）", "彼女のDMの言葉・ほか", 2],
      ["I hurt you unintentionally.", "わざとじゃないけど、傷つけてしまった。（unintentionally：意図せずに）", "彼女のDMの言葉・ほか", 2],
      ["I noticed you seemed a bit quiet.", "君がちょっと静かだったのに気づいたよ。（notice：気づく）", "彼女のDMの言葉・ほか", 2],
      ["I was wondering how you felt about it.", "君がそれをどう感じたのかなって思ってた。（I was wondering ～：～かなと思っていた）", "彼女のDMの言葉・ほか", 2],
      ["I struggle to express my feelings in English.", "英語で気持ちを伝えるのに苦労してる。（struggle to ～：～するのに苦労する）", "彼女のDMの言葉・ほか", 2],
      // ↓ 12/11 追加：自分が送ったDMの言葉（土）
      ["Thank you for trying to meet me halfway.", "歩み寄ってくれてありがとう。（meet 人 halfway：歩み寄る）", "自分のDMの言葉", 2],
      ["I was afraid to ask you directly.", "直接聞くのが怖かったんだ。", "自分のDMの言葉", 2],
      ["I couldn't bring myself to ask.", "どうしても聞けなかった。（can't bring oneself to ～：どうしても～できない）", "自分のDMの言葉", 2],
      ["Looking back, that was my own weakness.", "振り返ると、それは自分の弱さだった。（looking back：振り返ると）", "自分のDMの言葉", 2],
      ["I had mistakenly thought we were already together.", "もう付き合ってると勘違いしてたんだ。（mistakenly：誤って）", "自分のDMの言葉", 2],
      ["I'd like to add a little more context.", "もう少し補足させて。（context：背景）", "自分のDMの言葉", 2],
      ["I'll ask you directly instead of making assumptions.", "決めつけずに、直接聞くようにするね。（make assumptions：思い込む）", "自分のDMの言葉", 2],
      ["I sometimes interpreted things in my own way.", "ときどき自分なりに解釈しちゃってた。（interpret：解釈する）", "自分のDMの言葉", 2],
      ["The image you have of me is a little different from who I am.", "君が持ってる僕のイメージは、本当の僕と少し違うんだ。", "自分のDMの言葉", 2],
      ["That's largely due to my lack of communication.", "それは僕のコミュニケーション不足が大きいと思う。（due to ～：～のせい）", "自分のDMの言葉", 2],
      ["I haven't communicated my thoughts clearly enough.", "自分の考えを十分に伝えられてなかった。", "自分のDMの言葉", 2],
      ["I don't want to control how you spend your time.", "君の時間の使い方をコントロールしたいわけじゃない。", "自分のDMの言葉", 2],
      ["I want to respect your choices.", "君の選択を尊重したい。（respect：尊重する）", "自分のDMの言葉", 2],
      ["I never intended to put pressure on you.", "プレッシャーをかけるつもりはなかった。（intend to ～：～するつもり）", "自分のDMの言葉", 2],
      ["I've become more conscious of how you see me.", "君にどう思われてるか、前より気にするようになった。（conscious of ～）", "自分のDMの言葉", 2],
      ["I feel frustrated when I can't express myself.", "うまく伝えられないと、もどかしいんだ。（frustrated：もどかしい）", "自分のDMの言葉", 2],
      ["Is it something about the atmosphere I create?", "僕の雰囲気がそうさせてるのかな？", "自分のDMの言葉", 2],
      ["You don't have to be so polite with me.", "僕にはそんなに丁寧にしなくていいよ。", "自分のDMの言葉", 2],
      ["I'm far from perfect.", "僕は全然完璧じゃないよ。（far from ～：～にはほど遠い）", "自分のDMの言葉", 2],
      ["I don't think we need to rush.", "急がなくていいと思う。", "自分のDMの言葉", 2],
      ["Neither of us knows what will happen.", "これからどうなるかは、お互い分からない。（neither of us：二人とも～ない）", "自分のDMの言葉", 2],
      ["I'm not expecting anything in return.", "見返りを求めてるわけじゃないよ。（in return：お返しに）", "自分のDMの言葉", 2],
      ["If you want more distance, please tell me honestly.", "距離を置きたくなったら、正直に教えてね。", "自分のDMの言葉", 2],
      ["It's really sincere of you to tell me that.", "そう話してくれるのは、すごく誠実だと思う。（It's ～ of you to …）", "自分のDMの言葉", 2]
      ] }
  ];
  // 🔁 先週のカード（2026-12-14〜20）：第6週カード（後半は日曜の話し合いで出せなかった）＋日曜の話し合いカードを、
  // 種類が偏らないように混ぜて月〜土に同じくらいずつ。日曜は全部を通しで（言えなかったものから）
  var W6_CARDS = [
      ["I wasn't sure how to act around you.", "どう接したらいいか分からなかった（act around 人：〜の前でふるまう）", "第6週・不安を伝える"],
      ["I felt like you were keeping some distance.", "距離を置かれている気がした（keep distance：距離を置く）", "第6週・不安を伝える"],
      ["I didn't want to get my hopes up.", "期待しすぎないようにしてた（get one's hopes up：期待をふくらませる）", "第6週・不安を伝える"],
      ["I was a little anxious about it.", "それがちょっと不安だった（anxious：アンクシャス）", "第6週・不安を伝える"],
      ["I guess I got ahead of myself.", "早とちりしちゃったみたい（get ahead of oneself：先走る）", "第6週・すれ違いを防ぐ"],
      ["I might have misunderstood you.", "私が誤解してたかも（might have＋過去分詞：〜したかも）", "第6週・すれ違いを防ぐ"],
      ["Sorry, I didn't quite get that.", "ごめん、ちょっとよく分からなかった（get：理解する／not quite：完全には〜ない）", "第6週・すれ違いを防ぐ"],
      ["It's difficult to keep guessing what you're thinking.", "何を考えてるか推測し続けるのはしんどい（keep -ing：〜し続ける）", "第6週・すれ違いを防ぐ"],
      ["I'd rather you tell me directly.", "はっきり言ってくれるほうがいい（I'd rather you ～：あなたに〜してほしい）", "第6週・すれ違いを防ぐ"],
      ["That's not necessarily a bad thing.", "それは必ずしも悪いことじゃないよ（necessarily：ネセセラリィ）", "第6週・すれ違いを防ぐ"],
      ["I'm sorry if that caused any misunderstandings.", "誤解させていたらごめん（cause：引き起こす）", "第6週・謝る"],
      ["I'm sorry if I hurt your feelings unintentionally.", "意図せず傷つけていたらごめん（unintentionally：アンインテンショナリィ）", "第6週・謝る"],
      ["Sorry, I can be a bit too spontaneous sometimes.", "ごめん、ときどき思いつきで動きすぎちゃうんだ（spontaneous：スパンテイニアス）", "第6週・謝る"],
      ["I genuinely care about you.", "心から大切に思ってる（genuinely：ジェニュインリィ）", "第6週・気遣う"],
      ["I totally get why you feel that way.", "そう感じる理由、すごくよく分かる（get：分かる／totally：完全に）", "第6週・気遣う"],
      ["You can be honest with me.", "正直に言っていいよ（be honest with 人）", "第6週・気遣う"],
      ["I want to share my feelings without holding back.", "遠慮せずに気持ちを伝えたい（hold back：遠慮する・抑える）", "第6週・気遣う"],
      ["I'll try to be more open with you.", "もっとオープンに話すようにするね（open：隠さない）", "第6週・気遣う"],
      ["Honestly, I'm not completely comfortable with that.", "正直、それはあまり気が進まないかな（やわらかく断る）", "第6週・やわらかく断る"],
      ["It's totally fine if you're busy.", "忙しかったら全然大丈夫だよ（相手の断りを受け止める）", "第6週・やわらかく断る"],
      ["Maybe another time?", "また今度にしない？（やわらかく断る・延期）", "第6週・やわらかく断る"],
      ["Take your time.", "ゆっくりでいいよ（急がなくていい）", "第6週・ペースを尊重"],
      ["I don't want to put pressure on you.", "プレッシャーをかけたくない（put pressure on 人）", "第6週・ペースを尊重"],
      ["I don't want to rush you.", "急かしたくないんだ（rush：急かす）", "第6週・ペースを尊重"]
  ];
  (function () {
    var seen = {}, groups = [], gi = {};
    W6_CARDS.concat(SPECIAL[0].cards).forEach(function (c) {
      var k = String(c[0]).toLowerCase(); if (seen[k]) return; seen[k] = 1;
      var g = c[2] || '';
      if (!(g in gi)) { gi[g] = groups.length; groups.push([]); }
      groups[gi[g]].push([c[0], c[1], c[2]]);
    });
    // 種類ごとに、その種類のカードを期間全体に等間隔でばらまく（どの日にも、いろいろな種類が同じ割合で入る）
    var keyed = [];
    groups.forEach(function (g, gn) { g.forEach(function (c, i) { keyed.push({ c: c, k: (i + 0.5) / g.length, gn: gn }); }); });
    keyed.sort(function (a, b) { return a.k - b.k || a.gn - b.gn; });
    var mixed = keyed.map(function (x) { return x.c; });
    SPECIAL.push({ id: 'lastweek-review', from: '2026-12-14', to: '2026-12-20', finalAll: true,
      title: '🔁 先週のカード', detail: '第6週カードと日曜の話し合いカードを、種類を混ぜて毎日同じくらいずつ。日本語を見て3秒以内に英語で言う → 音読×3。',
      cards: mixed });
    // 12/21〜：同じカードをもう一度、軽めに（1日15枚くらい・前日分の復習なし）
    SPECIAL.push({ id: 'lastweek-again', from: '2026-12-21', to: '2026-12-31', noReview: true,
      title: '🔁 先週のカード（軽め）', detail: '先週と同じカードを、1日15枚くらいに減らしてもう一度。前日分の復習はなし。日本語を見て3秒以内に英語で言う → 音読×3。',
      cards: mixed });
  })();
  function specialFor(k) { for (var i = 0; i < SPECIAL.length; i++) if (k && k >= SPECIAL[i].from && k <= SPECIAL[i].to) return SPECIAL[i]; return null; }
  function specialDays(sp) { var out = [], k = sp.from; while (k <= sp.to && out.length < 60) { out.push(k); k = addDaysKey(k, 1); } return out; }
  // その日の差し替えカード（期間外は null）
  function specialCards(k) {
    var sp = specialFor(k); if (!sp) return null;
    var days = specialDays(sp), idx = days.indexOf(k);
    // DMから作ったかための文は、話し言葉にして出す（書き言葉は答えの下に「✉️ DM・書き言葉なら」で出る。EA.spokenOf）
    var spoken = function (en) { try { return (root.EA && root.EA.spokenOf && root.EA.spokenOf(en)) || en; } catch (e) { return en; } };
    var cards = sp.cards.map(function (c, i) { return { en: spoken(c[0]), ja: c[1], tag: c[2] || '', day: c[3], w: 0, num: i + 1, sp: sp.id }; });
    if (sp.finalAll && idx === days.length - 1) return cards;
    if (sp.dayTags) return cards.filter(function (c) { return c.day != null ? c.day === idx : (sp.dayTags[idx] || []).indexOf(c.tag) >= 0; });
    return splitEven(cards, days.length - (sp.finalAll ? 1 : 0))[idx] || [];
  }
  // 期間の初日〜その日までの差し替えカード（同じ文は1枚に）。金曜夜の「今週のカードを通しで」に使う
  function specialUpTo(k) {
    var sp = specialFor(k); if (!sp) return null;
    var out = [], seen = {};
    specialDays(sp).forEach(function (d) { if (d <= k) specialCards(d).forEach(function (c) { if (!seen[c.en]) { seen[c.en] = 1; out.push(c); } }); });
    return out;
  }
  function dateOf(startKey, week, dow) { return weekDates(startKey, week)[dow - 1]; }
  function dayCards(by, startKey, week, dow) {
    var cards = by[week] || [];
    var sc = startKey ? specialCards(dateOf(startKey, week, dow)) : null;
    if (sc) return sc;
    if (dow > 5) return [];
    var f = firstDow(startKey, week);
    if (dow < f) return [];
    return splitEven(cards, 5 - f + 1)[dow - f] || [];
  }
  function lastOk(log, en) { var e = log && log[en]; return e ? e : null; }
  // 最後に言えなかった／初回で言えなかったカードは「あやしい」とみなす
  function shaky(e) { return !!e && (e.ok === false || e.f === false); }

  // 昼のカード暗唱で出す組み合わせ
  function lunchDeck(pos, by, startKey, log, todayKey) {
    var week = pos.week, dow = pos.dow, out = { new: [], review: [], carry: [], title: '' };
    log = log || {};
    // 期間限定の差し替え：その日の分＋前日の分（スッと言えたものは外す）。最終日の「全部」は言えなかったものから
    var spk = dateOf(startKey, week, dow), sc = specialCards(spk);
    if (sc) {
      var sp = specialFor(spk), days = specialDays(sp), di = days.indexOf(spk);
      if (sp.finalAll && di === days.length - 1) {
        out.new = sc.slice().sort(function (a, b) { var ra = shaky(log[a.en]) ? 0 : (log[a.en] ? 2 : 1), rb = shaky(log[b.en]) ? 0 : (log[b.en] ? 2 : 1); return ra - rb || a.num - b.num; });
        out.title = sp.title + '（全部を通しで）';
      } else {
        out.new = sc;
        if (di > 0 && !sp.noReview) out.review = specialCards(days[di - 1]).filter(function (c) { var e = log[c.en]; return !(e && e.f === true); });
        out.title = sp.title;
      }
      return out;
    }
    if (WEEKS[week - 1].buffer) {
      var all = [];
      monthWeeks(pos.month).forEach(function (w) { all = all.concat(by[w] || []); });
      all = all.map(function (c, i) { return { c: c, i: i }; });
      all.sort(function (a, b) {
        var la = lastOk(log, a.c.en), lb = lastOk(log, b.c.en);
        var ra = !la ? 1 : (shaky(la) ? 0 : 2), rb = !lb ? 1 : (shaky(lb) ? 0 : 2);
        if (ra !== rb) return ra - rb;
        var da = la ? la.d : '', db = lb ? lb.d : '';
        if (da !== db) return da < db ? -1 : 1;
        return ((a.i + dow * 7) % 97) - ((b.i + dow * 7) % 97);
      });
      out.review = all.slice(0, 12).map(function (x) { return x.c; });
      out.title = '今月のカードの復習（言えなかったものから）';
      return out;
    }
    out.new = dayCards(by, startKey, week, dow);
    var f = firstDow(startKey, week);
    // 前日の分は「軽く復習」：前回、初回でスッと言えたカードは外す
    if (dow > f && dow <= 5) out.review = dayCards(by, startKey, week, dow - 1).filter(function (c) { var e = log[c.en]; return !(e && e.f === true); });
    var seen = {};
    out.new.concat(out.review).forEach(function (c) { seen[c.en] = 1; });
    // 言えなかった／初回で言えなかったカードは、翌日の昼にもう一度出る（初回で言えるまで）
    var cand = [];
    Object.keys(log).forEach(function (en) {
      var e = log[en];
      if (!e || seen[en] || !shaky(e) || (todayKey && e.d >= todayKey)) return;
      cand.push({ en: en, pri: e.ok === false ? 0 : 1, d: e.d });
    });
    cand.sort(function (a, b) { return a.pri - b.pri || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0); });
    cand.forEach(function (x) {
      if (out.carry.length >= 8) return;
      var card = null;
      Object.keys(by).forEach(function (w) { by[w].forEach(function (c) { if (c.en === x.en) card = c; }); });
      if (card) out.carry.push(card);
    });
    out.title = out.new.length ? '今日の新しいカード' : '';
    return out;
  }
  function weekDeck(by, week) { return (by[week] || []).slice(); }
  function weakDeck(by, log, week) {
    var out = [];
    Object.keys(by).forEach(function (w) {
      if (+w > week) return;
      by[w].forEach(function (c) { var e = log && log[c.en]; if (shaky(e)) out.push(c); });
    });
    return out;
  }
  function checkDeck(by, month, seedKey) {
    var all = [];
    monthWeeks(month).forEach(function (w) { all = all.concat(by[w] || []); });
    if (month === 3) all = all.concat(by[12] || []);
    var seed = 0; String(seedKey || '').split('').forEach(function (ch) { seed = (seed * 31 + ch.charCodeAt(0)) % 9973; });
    var pool = all.map(function (c, i) { return { c: c, r: (i * 7919 + seed) % 10007 }; });
    pool.sort(function (a, b) { return a.r - b.r; });
    return pool.slice(0, 10).map(function (x) { return x.c; });
  }
  // 今週の「3秒以内に言えた枚数」（各カードの直近の結果で数える）
  function weekScore(by, week, log) {
    var cards = by[week] || [], said = 0, tried = 0;
    cards.forEach(function (c) { var e = log && log[c.en]; if (e) { tried++; if (e.f !== undefined ? e.f : e.ok) said++; } });
    return { said: said, tried: tried, total: cards.length, pct: tried ? Math.round(said * 100 / tried) : 0 };
  }

  /* ---------- 1日のメニュー ---------- */
  var EVENING = {
    1: { title: '読解', detail: 'B1〜B2前半の素材を1本。「自分も言いたい」表現を3つだけ拾う。彼女のDMも素材にしてOK。', links: ['voa', 'levels', 'addword'] },
    2: { title: '構文暗唱', detail: null, links: ['kobun1'] },
    3: { title: 'リスニング', detail: 'スクリプト付き音源を1本。聞く → スクリプトで確認 → シャドーイング×3。', links: ['bbc', 'speaking'] },
    4: { title: 'ライティング', detail: null, links: ['diary'] },
    5: { title: '復習', detail: 'その週のカードを通しで言い、3秒以内に出なかったものに印をつける。', links: ['weak'], deck: 'week' }
  };
  var BUFFER_EVENING = {
    1: { title: '録音の聞き返し', detail: '今月の独り言の録音を聞き返し、言い直したいところをメモする。', links: [] },
    2: { title: 'カードの通し', detail: '言えなかったカードを中心に、日本語 → 英語で即答する。', links: ['weak'], deck: 'weak' },
    3: { title: 'リスニングの復習', detail: '今月聞いた音源を1本選び、もう一度シャドーイング×3。', links: ['bbc', 'speaking'] },
    4: { title: '書き直し', detail: '今月のライティングを1本選び、型を使って書き直す。', links: ['diary'] },
    5: { title: '月末チェック', detail: 'カードからランダムに10枚。日本語を見て3秒以内に言えるか確かめる。', links: [], deck: 'check' }
  };


  // 🌱 日常会話カード：マイ単語の〔他アプリ・…〕〔Gemini〕から毎朝5枚。
  // 復習の時期が来た文・苦手な文 → まだやっていない文 → 時期が近い文の順。お休み中は除く。
  // その日の5枚は保存して、夜の復習・日記でも同じものを使う（english_app_daily：{ d, ens }）
  var DAILY_RE = /^〔(他アプリ|Gemini)/, DAILY_KEY = 'english_app_daily', DAILY_N = 5;
  function dailyPool(custom, st) {
    var rest = {}; (st.resting || []).forEach(function (e) { rest[e] = 1; });
    return (custom || []).filter(function (p) { return DAILY_RE.test(String(p[3] || '')) && !rest[p[1]]; });
  }
  function dailyPick(custom, st, today) {
    var pool = dailyPool(custom, st), byEn = {};
    pool.forEach(function (p) { byEn[p[1]] = p; });
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null'); } catch (e) {}
    if (saved && saved.d === today && Array.isArray(saved.ens)) {
      var got = saved.ens.map(function (e) { return byEn[e]; }).filter(Boolean);
      if (got.length) return got.map(function (p) { return { en: p[1], ja: p[2], tag: String(p[3] || '').replace(/^〔([^〕]*)〕.*$/, '$1') }; });
    }
    var srs = st.srs || {}, weak = st.weakPhrases || {};
    var seed = Math.floor(Date.parse(today + 'T00:00:00') / 86400000);
    function rank(p) { var e = srs[p[1]]; if (weak[p[1]] || (e && e.due <= today)) return 0; if (!e) return 1; return 2; }
    var list = pool.map(function (p, i) { var r = rank(p); return { p: p, r: r, k: r === 2 ? srs[p[1]].due : String((i * 7919 + seed * 31) % 10007 + 100000) }; });
    list.sort(function (a, b) { return a.r - b.r || (a.r === 0 ? (weak[b.p[1]] || 0) - (weak[a.p[1]] || 0) : 0) || (a.k < b.k ? -1 : a.k > b.k ? 1 : 0); });
    var out = list.slice(0, DAILY_N);
    try { if (out.length) localStorage.setItem(DAILY_KEY, JSON.stringify({ d: today, ens: out.map(function (x) { return x.p[1]; }) })); } catch (e) {}
    return out.map(function (x) { return { en: x.p[1], ja: x.p[2], tag: String(x.p[3] || '').replace(/^〔([^〕]*)〕.*$/, '$1'), t: x.r === 0 ? '復習' : (x.r === 1 ? 'はじめて' : 'もう一度') }; });
  }

  function planFor(pos, by, startKey) {
    var week = pos.week, dow = pos.dow, W = WEEKS[week - 1], buffer = !!W.buffer, slots = [];
    var am = { id: 'am', when: '朝', min: true, title: '単語35個の復習＋単語アプリ5分', detail: '今まで通り。', links: [] };
    slots.push(am);
    // 🌱 日常会話カード（毎日・おまけ枠。1日の達成判定には入れない）
    slots.push({ id: 'daily', when: '朝（2〜3分）', extra: true, title: '🌱 日常会話カード（5枚）',
      detail: '他のアプリやGeminiで覚えた表現から5枚。日本語を見て3秒以内に英語で言う → 音読×1。言えなかった文は次の日の朝にまた出ます。',
      links: [], deck: 'daily' });
    var spk = dateOf(startKey, week, dow), sp = specialFor(spk), sc = sp ? specialCards(spk) : null;
    // 土日も、期間中は「日曜の話し合いカード」の枠を出す（1日の達成判定には入れない）
    if (sp && dow > 5) {
      var dd = specialDays(sp), last = sp.finalAll && dd.indexOf(spk) === dd.length - 1;
      slots.push({ id: 'noon', when: '昼', extra: true, title: sp.title + sc.length + '枚' + (last ? '（全部を通しで）' : ''), detail: sp.detail + (last ? '今日は全部を、言えなかったものから。' : ''), links: [], deck: 'lunch' });
    }
    if (dow <= 5) {
      var cnt = buffer ? 12 : dayCards(by, startKey, week, dow).length;
      slots.push({
        id: 'noon', when: '昼', min: true,
        title: buffer ? '今月のカード復習（12枚）' : (cnt ? '型カード' + cnt + '枚' : '型カード'),
        detail: buffer ? '言えなかったものから優先して、日本語を見て3秒以内に英語で言う → 音読×3。' : '日本語を見て3秒以内に英語で言う → 音読×3。言えなかった分だけ、最大3回まで繰り返す。' + (dow > firstDow(startKey, week) ? '前日の分も軽く復習。' : ''),
        links: [], deck: 'lunch'
      });
      if (sp) { slots[slots.length - 1].title = sp.title + sc.length + '枚'; slots[slots.length - 1].detail = sp.detail + (dow > 1 && !sp.noReview && specialDays(sp).indexOf(spk) > 0 ? '前日の分も軽く復習。' : ''); }
      // 🧩 かたまりで言う（毎日3分）：今日のカードのうち、まだスッと出ない文を、かたまりに分けて言ってからつなげる（katamari.html が終わったら完了にする）
      if (!buffer) slots.push({ id: 'kc', when: '昼のあと（3分）', title: '🧩 かたまりで言う（5文）',
        detail: '今日のカードから、まだスッと出ない文を5つ。日本語のかたまり → 英語のかたまりを1つずつ言ってから、つなげて全部。',
        links: ['kc'] });
      // カードで一言日記（毎日5分）。木曜は夜のライティングがあるので出さない
      if (dow !== 4) slots.push({
        id: 'diary1', when: '夜（5分）', title: '✍ カードで一言日記',
        detail: (buffer ? '今月のカード' : '今日のカード') + 'を1つ以上使って、今日のことを2〜3文。書いたら声に出して1回読む。（日記の画面に今日のカードが出ます）',
        links: ['diary']
      });
      var ev = (buffer ? BUFFER_EVENING : EVENING)[dow];
      var detail = ev.detail;
      var links = ev.links;
      if (!buffer && dow === 2) {
        detail = '日本語 → 英語を3秒以内に声で即答（' + (pos.month === 1 ? '中学レベル' : '高校基礎') + 'の例文10文）。終わったら、言えなかった文を🔊で聞いて音読×3。';
        links = [pos.month === 1 ? 'kobun1' : 'kobun2'];
      }
      if (!buffer && dow === 4) detail = '今週のテーマ「' + W.theme + '」で3〜5文。型カードの表現を使う。';
      if (buffer && dow === 5) detail = 'カードからランダムに10枚。日本語を見て3秒以内に言えるか確かめる。' + (pos.month === 3 ? '（総まとめ）' : '');
      if (sp && ev.deck === 'week') detail = '今週は「日曜の話し合いカード」（ここまでの分）を通しで言い、3秒以内に出なかったものに印をつける。';
      slots.push({ id: 'night', when: '夜', title: ev.title, detail: detail, links: links, deck: ev.deck || null });
    } else if (dow === 6) {
      if (buffer) {
        slots.push({ id: 'p1', when: '午前', title: '今月のカードの復習（60分）', detail: '印がついたカードを中心に、日本語 → 英語で言う。', links: ['weak'], deck: 'weak' });
        slots.push({ id: 'p2', when: '午後', title: '書き直し・読み返し（60分）', detail: '今月書いたものを、型を使って直す。', links: ['diary'] });
        slots.push({ id: 'p3', when: '夕方', title: 'カードの暗唱（30分）', detail: '言えなかったカードをもう一度。', links: [], deck: 'week' });
      } else {
        slots.push({ id: 'p1', when: '①', title: '読解1本＋表現抽出（60分）', detail: '気になった表現を拾って「単語」に追加。', links: ['voa', 'levels', 'addword'] });
        slots.push({ id: 'p2', when: '②', title: '「今週の気持ち」を日本語3行 → 型で英語に（60分）', detail: 'まず日本語で気持ち・理由・迷いを3行。それをカードの型で英語にする。', links: ['diary'] });
        slots.push({ id: 'p3', when: '③', title: '印をつけたカードの暗唱（30分）', detail: '3秒以内に出なかったカードを、もう一度。', links: [], deck: 'weak' });
      }
    } else {
      if (buffer) {
        slots.push({ id: 'p1', when: '①', title: '30秒の独り言を録音して聞き返す', detail: pos.week === 12 ? '3か月前の録音と聞き比べて、変わったところを書き留める。' : '今月の変化を聞いて、言い直したいところをメモ。', links: [] });
        slots.push({ id: 'p2', when: '②', title: '彼女宛てメッセージの書き直し', detail: '送らなくてよい。英語日記に、型を使って前より短く自然に書く。', links: ['diary'] });
      } else {
        slots.push({ id: 'p1', when: '①', title: '30秒の独り言を録音して聞き返す', detail: '今週のテーマで。聞き返して、詰まったところにメモ。', links: [] });
        slots.push({ id: 'p2', when: '②', title: '彼女宛ての短いメッセージを書く', detail: '実際に送らなくてよい。英語日記に書く（「メッセージの一言」のカードも参考に）。', links: ['diary'] });
      }
    }
    // 🔁 夜：今朝の日常会話カード＋今日の昼のカード（言えなかったもの優先）を軽く復習（おまけ枠）
    slots.push({ id: 'nightrev', when: '夜（2分）', extra: true, title: '🔁 今日のカードを軽く復習',
      detail: '今朝の日常会話カードと、今日の昼のカードから。1回ずつ言うだけでOK（ロードマップの記録には入りません）。',
      links: [], deck: 'nightrev' });
    // 🧩 長い文の練習（毎日・別メニュー）：主語のかたまり＋is/will/would/could を聞き分け、短い文から足して言う
    slots.push({ id: 'chunk', when: '夜（3分）', extra: true, title: '🧩 長い文の練習（3文）',
      detail: '動詞（is / will / would / could）を見つけて区切る → 短い文から足して長い文を言う。言えなかった文は次の日にまた出ます。',
      links: ['chunk'] });
    // 🌙 親密な時間のフレーズ（毎日・別メニュー）。1日の達成判定（full/min）には入れない
    slots.push({ id: 'close', when: '寝る前（3分）', extra: true, title: '🌙 親密な時間のフレーズ',
      detail: 'マイ単語の「親密な時間」から5つ。日本語を見て3秒以内に英語で言う → 音読×1。言えなかった文は次の日にまた出ます。',
      links: [], deck: 'close' });
    return slots;
  }

  // 1日の状態: full（全部できた）/ min（最低ライン＝朝＋昼）/ skip（捨てた）/ none
  function dayStatus(pos, doneIds, skipped) {
    var d = {}; (doneIds || []).forEach(function (x) { d[x] = 1; });
    var isWk = pos.dow <= 5;
    var ids = isWk ? ['am', 'noon', 'night'] : (pos.dow === 6 ? ['am', 'p1', 'p2', 'p3'] : ['am', 'p1', 'p2']);
    var all = ids.every(function (i) { return d[i]; });
    if (all) return 'full';
    var min = isWk ? (d.am && d.noon) : d.am;
    if (min) return 'min';
    if (skipped) return 'skip';
    return 'none';
  }

  var RM = {
    WEEKS: WEEKS, MONTHS: MONTHS, PASS_RATE: PASS_RATE, LINKS: LINKS, DEEP: DEEP, WEEK1_CARDS: WEEK1_CARDS, DOW_JA: DOW_JA, TAG_RE: TAG_RE,
    parseKey: parseKey, keyOf: keyOf, dowOf: dowOf, mondayOf: mondayOf, nextMondayKey: nextMondayKey, addDaysKey: addDaysKey,
    position: position, weekDates: weekDates, monthWeeks: monthWeeks,
    cardsByWeek: cardsByWeek, dailyPick: dailyPick, dailyPool: dailyPool, dayCards: dayCards, lunchDeck: lunchDeck, weekDeck: weekDeck, weakDeck: weakDeck, checkDeck: checkDeck, weekScore: weekScore,
    planFor: planFor, dayStatus: dayStatus, firstDow: firstDow, specialCards: specialCards, specialFor: specialFor, specialUpTo: specialUpTo,
    // 内蔵のカード全部（[英文, 日本語, タグ]）。単語タップの熟語さがし・チャンク練習などで使う
    allCards: function () { var out = WEEK1_CARDS.slice(); SPECIAL.forEach(function (sp) { out = out.concat(sp.cards); }); return out; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = RM; else root.RM = RM;
})(typeof window !== 'undefined' ? window : this);
