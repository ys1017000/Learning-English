/* 📰 長文を読む（DM風の練習用の長文）のデータ
   マルちゃんのDMの書き方（Heyy・soo・!!・絵文字・自分の話のあとに相手のことを聞く・ドイツ語っぽい言い方）をまねて作った練習文。
   実際に届いたDMではない。実際のDMは DMノートに保存したものを reading.html で読み直せる。
   s: 文 [英語, 日本語, ひとことメモ]  英語の [[ ]] は大事な言い方（③で太字になる）／ '¶' は段落の区切り
      メモの 🇩🇪 はドイツ語っぽい言い方（読めればOK・まねしなくてよい）
   q: 内容チェック [質問, [選択肢], 正解の番号, 解説]
   re: 返すならこの一言 [英語, 日本語]
   flow: 文の流れ（読んだあとに見せる） */
(function () {
  window.READING = [
    { id: 'r01', lv: 1, title: '予定を変えたい（課題で忙しい）', flow: '謝る → 理由（課題・プレゼン）→ 代わりの日の提案 → もう一度謝る',
      s: [
        ['Heyy ようちゃん! ☺️', 'やっほー、ようちゃん！', 'Heyy のように文字を重ねるのは、明るい気持ちの書き方。'],
        ["I'm so sorry, but [[I can't make it]] on Friday. 😔", '本当にごめん、金曜は行けなくなっちゃった。', "can't make it＝都合がつかない・行けない。"],
        ['I have [[a lot to do]] for university this week.', '今週は大学の課題がたくさんあるの。', 'a lot to do＝やることがたくさん。🇩🇪 for university はドイツ語 für die Uni の感覚（英語なら for school / for uni）。'],
        ["My presentation is on Monday, and I'm [[not ready yet]]. 😣", '月曜にプレゼンがあって、まだ準備ができてないの。', ''],
        '¶',
        ['[[Would Sunday afternoon work for you?]]', '日曜の午後はどう？', 'Would ～ work for you?＝〜は都合いい？ 日にちを提案するときの定番。'],
        ["[[I'd love to]] try that ramen place you told me about! 🍜", '前に教えてくれたラーメン屋さんに行ってみたいな！', 'the place you told me about＝あなたが話してくれた店（you told me about が後ろから説明している）。'],
        ['Sorry again! 💕', '本当にごめんね！', '最初と最後で2回謝るのは、マルちゃんのいつもの書き方。']
      ],
      q: [
        ['なぜ金曜に会えない？', ['大学の課題が多いから', '体調が悪いから', '友達が来るから'], 0, 'I have a lot to do for university ＝大学のことでやることがたくさん。'],
        ['代わりに提案している日は？', ['土曜の夜', '日曜の午後', '月曜の朝'], 1, 'Would Sunday afternoon work for you? ＝日曜の午後は都合いい？'],
        ['日曜にしたいことは？', ['映画を見る', 'ラーメン屋さんに行く', '買い物に行く'], 1, 'try that ramen place you told me about ＝話してくれたラーメン屋に行ってみる。']
      ],
      re: [['No worries at all!', '全然気にしないで！'], ['Sunday afternoon works for me!', '日曜の午後、大丈夫だよ！'], ['Good luck with your presentation!', 'プレゼン頑張ってね！']] },

    { id: 'r02', lv: 1, title: '週末の写真（クリスマスマーケット）', flow: '写真を送る → 週末の話（楽しかった・地元を思い出した）→ 相手の週末を聞く',
      s: [
        ['Heyy! [[These are some pictures of]] my weekend! 📸', 'やっほー！週末の写真だよ！', 'These are some pictures of ～＝〜の写真だよ。マルちゃんがよく使う。'],
        ['On Saturday, I went to a Christmas market with my friend.', '土曜は友達とクリスマスマーケットに行ったの。', ''],
        ['It was [[soo cozy]]!! 😍', 'すっごく居心地よかった！！', 'soo は so を伸ばした書き方。cozy＝あったかくて居心地がいい。'],
        ['We had [[mulled wine]] and some sausages. 🍷', 'ホットワインとソーセージを食べたよ。', 'mulled wine＝ホットワイン（ドイツ語で Glühwein）。クリスマスマーケットの定番。'],
        ['It [[reminded me of home]] a little. ☺️', 'ちょっと地元（ドイツ）を思い出した。', 'remind me of ～＝〜を思い出させる。'],
        '¶',
        ['[[How was your weekend?]]', 'ようちゃんの週末はどうだった？', '自分の話のあとに、必ず相手のことを聞くのもいつもの書き方。'],
        ['[[Did you get some rest?]]', 'ちゃんと休めた？', 'get some rest＝ゆっくり休む。']
      ],
      q: [
        ['土曜に行ったところは？', ['クリスマスマーケット', '美術館', '海'], 0, 'I went to a Christmas market with my friend.'],
        ['マーケットでどう感じた？', ['寒すぎた', '地元を少し思い出した', '人が多すぎた'], 1, 'It reminded me of home a little. ＝少し地元を思い出した。'],
        ['最後に聞いていることは？', ['写真の感想', 'ようちゃんの週末と、休めたか', '次に会う日'], 1, 'How was your weekend? / Did you get some rest?']
      ],
      re: [['The pictures look so nice!', '写真すごくいいね！'], ["I'm glad you had a cozy weekend.", '居心地のいい週末でよかったね。'], ['I just relaxed at home.', '家でゆっくりしてたよ。']] },

    { id: 'r03', lv: 2, title: 'プレゼン続きの近況と「木曜空いてる」', flow: '連絡できなかったお詫び → 近況（プレゼン2つ終わった・あと1つ）→ 相手への質問 → 空いている日',
      s: [
        ['Heyy ようちゃん! ☺️', 'やっほー、ようちゃん！', ''],
        ['[[Sorry for not texting much]] the last few days.', 'ここ数日あまり連絡できなくてごめんね。', 'sorry for not ～ing＝〜しなくてごめん。🇩🇪 マルちゃんは the last days と書くことも（英語なら the last few days）。'],
        ['[[The last few days have been]] really busy.', 'ここ数日は本当に忙しかった。', 'have been＝（今まで）ずっと〜だった。🇩🇪 The last days were ... と書くのはドイツ語の言い方。'],
        ['I finished two presentations, but [[I still have]] one more next week. 😵‍💫', 'プレゼンを2つ終えたけど、来週もう1つあるの。', '🇩🇪 I have still one more と書くことも（ドイツ語 ich habe noch）。英語では still を have の前に。'],
        ['[[The worst part is over]], though!', 'でも一番大変なところは終わったよ！', '～, though＝でもね（文の最後につける）。'],
        '¶',
        ['[[How is your work going?]]', '仕事はどう？', ''],
        ['[[I hope you had fun with]] your coworkers on Saturday!', '土曜日、同僚の人たちと楽しめたかな？', 'I hope you had fun ～＝楽しめたならいいな。相手の予定を覚えていて聞いてくれる。'],
        '¶',
        ["By the way, [[I'm free this Thursday night]].", 'ところで、今週の木曜の夜は空いてるよ。', '会う日はいつもマルちゃんから出してくれる。'],
        ['[[Let me know if]] you want to meet! 💕', '会いたかったら教えてね！', 'Let me know if ～＝〜なら教えてね。']
      ],
      q: [
        ['ここ数日はどうだった？', ['のんびりしていた', 'とても忙しかった', '旅行していた'], 1, 'The last few days have been really busy.'],
        ['プレゼンは今どうなっている？', ['全部終わった', '2つ終わって、来週もう1つある', 'まだ1つも終わっていない'], 1, 'I finished two presentations, but I still have one more next week.'],
        ['最後に伝えていることは？', ['木曜の夜が空いているので、会いたければ教えて', '木曜は会えない', '週末に電話したい'], 0, "I'm free this Thursday night. Let me know if you want to meet!"]
      ],
      re: [['No worries! Great job on your presentations!', '気にしないで！プレゼンお疲れさま！'], ["Work has been busy, but I'm doing well.", '仕事は忙しいけど元気だよ。'], ["Thursday night works for me! I'd love to see you.", '木曜の夜大丈夫！会いたいな。']] },

    { id: 'r04', lv: 2, title: '年末の予定（ドイツの友達が来る）', flow: 'ニュース（友達が来る）→ クリスマスのころは忙しい → その前に会いたい・日にちの提案 → 相手のお正月を聞く',
      s: [
        ['Heyy! I have some news! 🎉', 'やっほー！ニュースがあるの！', ''],
        ['My friend from Germany [[is coming to visit]] me on December 20th.', 'ドイツの友達が12月20日に遊びに来るの。', 'is coming＝（予定として）来ることになっている。'],
        ["[[She's staying for]] about ten days.", '10日くらい滞在するんだ。', ''],
        ["I want to show her Tokyo, so [[I'll be pretty busy]] around Christmas.", '東京を案内したいから、クリスマスのあたりはけっこう忙しくなりそう。', 'pretty＝けっこう（話し言葉）。'],
        '¶',
        ['But [[I really want to see you before that]]! ☺️', 'でも、その前にようちゃんに会いたい！', ''],
        ['[[Are you free]] next week Thursday or Saturday?', '来週の木曜か土曜は空いてる？', '🇩🇪 next week Thursday はドイツ語 nächste Woche Donnerstag の言い方。英語なら next Thursday。'],
        ['[[We could]] go see the illuminations together! ✨', '一緒にイルミネーションを見に行けたらいいな！', 'We could ～＝〜するのもいいね（やわらかい提案）。'],
        '¶',
        ["Also, [[I'd love to hear about]] your plans for New Year's.", 'それと、ようちゃんのお正月の予定も聞きたいな。', ''],
        ['[[Do you usually spend it with]] your family?', 'いつも家族と過ごすの？', 'it＝New Year\'s（お正月）。']
      ],
      q: [
        ['12月20日に何がある？', ['ドイツに帰る', 'ドイツの友達が来る', '試験がある'], 1, 'My friend from Germany is coming to visit me on December 20th.'],
        ['会う日として聞いているのは？', ['クリスマスイブ', '来週の木曜か土曜', '大晦日'], 1, 'Are you free next week Thursday or Saturday?'],
        ['お正月について聞いていることは？', ['ようちゃんの予定・家族と過ごすか', 'おせちの作り方', '初詣の場所'], 0, "your plans for New Year's / Do you usually spend it with your family?"]
      ],
      re: [["That's great news! I'm happy for you.", 'いいニュースだね！よかったね。'], ["Saturday works for me! Let's go see the illuminations.", '土曜大丈夫！イルミネーション見に行こう。'], ["I usually spend New Year's with my family.", 'お正月はたいてい家族と過ごすよ。']] },

    { id: 'r05', lv: 2, title: '2回目のオーディション', flow: 'ニュース（またオーディション）→ 正直な気持ち（緊張）→ 先生の言葉・自分に言い聞かせる → 応援してね・相手を気遣う',
      s: [
        ['Heyy ようちゃん! ☺️', 'やっほー、ようちゃん！', ''],
        ['[[Guess what?]] I have another audition next week! 😵‍💫', '聞いて！来週またオーディションがあるの！', 'Guess what?＝ねえ聞いて！（ニュースの前置き）。'],
        ["[[To be honest]], I'm [[really nervous]] again.", '正直、また本当に緊張してる。', ''],
        ["Last time [[I almost didn't go]], but [[I'm glad I did]].", '前回は行くのをやめそうになったけど、行ってよかった。', "I'm glad I did＝（実際に）やってよかった。did は went の代わり。"],
        ['[[This time]], I want to [[enjoy it more]].', '今回はもっと楽しみたい。', ''],
        '¶',
        ["My acting teacher said [[it's okay to make mistakes]].", '演技の先生は、間違えても大丈夫って言ってくれた。', ''],
        ['[[I keep telling myself]] that, too. 😅', '私も自分にそう言い聞かせてる。', 'keep ～ing＝〜し続ける／tell myself＝自分に言い聞かせる。'],
        ["I'll practice my lines every day [[until then]].", 'それまで毎日セリフを練習するね。', 'lines＝セリフ。until＝〜まで（ずっと）。'],
        '¶',
        ['[[Wish me luck!]] 🍀', '応援してね！', 'Wish me luck!＝うまくいくように祈ってて。'],
        ['And [[how are you doing]]?', 'ようちゃんは元気？', '']
      ],
      q: [
        ['来週何がある？', ['舞台の本番', 'オーディション', '演技の授業'], 1, 'I have another audition next week!'],
        ['演技の先生は何と言った？', ['間違えても大丈夫', 'もっと練習しなさい', '今回は受けないほうがいい'], 0, "it's okay to make mistakes"],
        ['今回の目標は？', ['合格すること', 'もっと楽しむこと', 'セリフを全部覚えること'], 1, 'This time, I want to enjoy it more.']
      ],
      re: [["You've got this! I'm rooting for you.", '君ならできる！応援してるよ。'], ["I'm so proud of you for trying again.", 'また挑戦するの、すごいよ。'], ['Just enjoy it!', '楽しんでね！']] },

    { id: 'r06', lv: 3, title: 'ドイツのクリスマスの過ごし方', flow: '聞かれたことに答える → ドイツのクリスマス（家族・教会・母の料理）→ 日本との違い・最近の変化 → 日本のお正月を聞く',
      s: [
        ["Heyy! You asked me about Christmas in Germany, so [[here's a long answer]]! 😂", 'ドイツのクリスマスについて聞いてくれたから、長めに答えるね！', ''],
        ['In Germany, Christmas is [[mostly a family holiday]].', 'ドイツでは、クリスマスは主に家族と過ごす日なの。', 'mostly＝主に・ほとんど。'],
        ['On Christmas Eve, [[we usually]] go to church, have dinner together, and open presents. 🎁', 'イブはたいてい教会に行って、一緒に夕食を食べて、プレゼントを開けるの。', 'A, B, and C の並び。we usually で「いつもの習慣」を言う。'],
        ['My mom always makes [[the same dish every year]].', '母は毎年同じ料理を作るんだ。', ''],
        ["It's [[not fancy at all]], but it [[means a lot to me]]. ☺️", '全然豪華じゃないけど、私にとってはすごく大切。', 'not ～ at all＝全然〜ない／mean a lot to me＝私にとって大事。'],
        '¶',
        ["[[I've heard that]] in Japan, Christmas Eve is [[more like]] a day for couples.", '日本ではイブはカップルの日みたいな感じって聞いた。', "I've heard that ～＝〜って聞いたことがある／more like＝どちらかというと〜みたいな。"],
        ["[[That's so interesting]]!", 'すごく面白いね！', ''],
        ['[[In the recent years]], some young people in Germany also go out with friends after dinner.', '最近は、ドイツの若い人も夕食のあと友達と出かけたりするよ。', '🇩🇪 in the recent years はドイツ語 in den letzten Jahren の言い方。英語なら in recent years。'],
        ["But [[for most people]], it's still a quiet night at home.", 'でもほとんどの人にとっては、今でも家で過ごす静かな夜。', ''],
        '¶',
        ["[[What about]] New Year's in Japan?", '日本のお正月はどう？', 'What about ～?＝〜はどう？（話題を相手に渡す）。'],
        ["[[I'd love to know]] what people usually do! 💕", 'みんなが普通何をするのか知りたい！', '']
      ],
      q: [
        ['ドイツのクリスマスは主に誰と過ごす？', ['恋人', '家族', '職場の人'], 1, 'Christmas is mostly a family holiday.'],
        ['お母さんの料理について何と言っている？', ['毎年違う料理を作る', '豪華なごちそう', '豪華じゃないけど大切'], 2, "It's not fancy at all, but it means a lot to me."],
        ['最近のドイツの若い人は？', ['夕食のあと友達と出かける人もいる', 'イブは仕事をする', '日本のようにカップルで過ごす'], 0, 'some young people ... go out with friends after dinner'],
      ],
      re: [['Thank you for explaining! That sounds really warm.', '説明してくれてありがとう！あったかい感じだね。'], ["In Japan, many people visit a shrine on New Year's Day.", '日本では元日に神社に行く人が多いよ。'], ['We eat special food called osechi.', 'おせちっていう特別な料理を食べるよ。']] },

    { id: 'r07', lv: 3, title: '気持ちを言葉で説明する', flow: 'メッセージへのお礼 → まず相手の気持ちを認める → However で自分の考え → これからどうしたいか → 気持ちは大切・会って話そう',
      s: [
        ['Hey ようちゃん, thank you for your message last night. ☺️', 'ようちゃん、昨日の夜はメッセージありがとう。', ''],
        ['[[I read it a few times]] [[to make sure]] I understood everything.', 'ちゃんと全部分かるように、何回か読んだよ。', 'to make sure ～＝ちゃんと〜するために。'],
        ['[[I completely understand]] why you felt that way.', 'ようちゃんがそう感じた理由、すごく分かる。', ''],
        ["[[However, I would also like you to understand]] that I just get quiet when I'm stressed.", 'でも、私はストレスがたまると静かになっちゃうだけだってことも分かってほしいな。', 'I completely understand ～. However, ～＝まず相手を認めてから自分の考え。マルちゃんの話し合いの型。'],
        ["[[It's not because of you]].", 'ようちゃんのせいじゃないよ。', 'because of ～＝〜のせいで・〜が理由で。'],
        '¶',
        ['[[In the future]], if something [[bothers]] you, [[please just tell me]].', 'これからは、何か気になることがあったら、そのまま言ってね。', 'bother＝気にさせる・モヤモヤさせる。'],
        ["[[I'd rather]] talk about it [[than]] guess.", '推測するより、話したいな。', "I'd rather A than B＝BよりAのほうがいい。"],
        ["[[I'll try to]] do the same.", '私もそうするようにするね。', ''],
        '¶',
        ['[[Your feelings are important to me]]. 💕', 'ようちゃんの気持ちは私にとって大切だよ。', ''],
        ["[[Let's talk more]] when we meet on Saturday!", '土曜に会ったら、もっと話そうね！', '']
      ],
      q: [
        ['メッセージを何回か読んだのはなぜ？', ['全部ちゃんと分かるため', '返事に困ったから', '翻訳が難しかったから'], 0, 'to make sure I understood everything'],
        ['分かってほしいと言っていることは？', ['ストレスがあると静かになるだけで、ようちゃんのせいではない', 'しばらく連絡したくない', '忙しいので会えない'], 0, "I just get quiet when I'm stressed. It's not because of you."],
        ['これからどうしてほしい？', ['気になることはそのまま言ってほしい', '毎日連絡してほしい', '自分で考えて察してほしい'], 0, "if something bothers you, please just tell me / I'd rather talk about it than guess."]
      ],
      re: [['Thank you for explaining. Now I understand.', '説明してくれてありがとう。分かったよ。'], ["I'll tell you directly if something bothers me.", '気になることがあったら直接言うね。'], ["Let's talk more on Saturday.", '土曜にもっと話そう。']] },

    { id: 'r08', lv: 3, title: '来年やりたいこと', flow: '今年をふり返る → 来年やりたいこと（First / Second / And）→ 相手の目標を聞く',
      s: [
        ['Can you believe [[this year is almost over]]? 😳', '今年がもう終わりなんて信じられる？', ''],
        ['[[So much has happened]] since I came to Japan.', '日本に来てから、本当にいろいろあった。', 'so much has happened＝いろんなことがあった（今までのことを言う現在完了）。'],
        ["[[I've been thinking about]] what I want to do next year.", '来年何をしたいか考えてたの。', "I've been thinking about ～＝（最近ずっと）〜について考えてた。"],
        '¶',
        ['[[First]], I want to [[get better at]] Japanese.', 'まず、日本語がもっと上手になりたい。', 'get better at ～＝〜が上手になる。'],
        ['[[Maybe you could teach me]] a little? ☺️', 'ようちゃん、ちょっと教えてくれない？', 'Maybe you could ～?＝〜してくれない？（やわらかいお願い）。'],
        ['[[Second]], I want to go to more auditions.', '次に、もっとオーディションを受けたい。', ''],
        ["[[Even if]] I fail, I'll learn something.", '落ちても、何か学べるから。', 'even if ～＝たとえ〜でも。'],
        ["And I'd love to travel somewhere [[outside of Tokyo]].", 'それに、東京の外のどこかに旅行したいな。', ''],
        '¶',
        ['[[What are your goals]] for next year?', 'ようちゃんの来年の目標は？', ''],
        ["[[I'm curious]]! 💕", '気になる！', "I'm curious＝知りたい・気になる。"]
      ],
      q: [
        ['来年やりたいことに入っていないのは？', ['日本語が上手になる', 'オーディションを受ける', '引っ越す'], 2, 'Japanese / auditions / travel の3つ。引っ越しの話はない。'],
        ['ようちゃんにお願いしていることは？', ['日本語を少し教えてほしい', '旅行の計画を立ててほしい', '写真を送ってほしい'], 0, 'Maybe you could teach me a little?'],
        ['オーディションについての考えは？', ['もう受けない', '落ちても何か学べる', '合格するまで休む'], 1, "Even if I fail, I'll learn something."]
      ],
      re: [["Of course! I'd be happy to teach you Japanese.", 'もちろん！日本語教えるよ。'], ['My goal is to speak English more naturally.', '目標は英語をもっと自然に話すこと。'], ["Let's travel somewhere together!", '一緒にどこか旅行しよう！']] },
    { id: 'r09', lv: 2, title: '補足と「分からなかったら言ってね」', flow: '補足（ドイツの大晦日）→ お願い（分からないときは正直に）→ 理由（言葉どおりに受け取って）→ 相手への質問',
      s: [
        ['Hey ようちゃん! [[Just a small clarification]]:', 'ようちゃん！ちょっと補足だけど：', 'clarification＝はっきりさせること。説明を足すときの書き出し。'],
        ["In Germany, we celebrate New Year's Eve with fireworks, not with a shrine visit.", 'ドイツでは大晦日は花火でお祝いするの。初詣じゃなくて。', "New Year's Eve＝大晦日（ドイツ語では Silvester）。"],
        ["It's [[pretty]] loud and chaotic, but I love it! 😂", 'けっこううるさくてめちゃくちゃだけど、大好き！', 'chaotic＝ごちゃごちゃした。マルちゃんが自分のことを言うときにも使う。'],
        '¶',
        ['Also, when I explain something in English, [[please don\'t just say "I understand."]]', 'それと、私が英語で何か説明したときは、「分かった」とだけ言わないでね。', 'just＝ただ〜だけ。'],
        ["[[If you didn't quite understand]], just tell me!", 'よく分からなかったら、そう言って！', 'not quite＝あまり〜ない（やわらかい言い方）。'],
        ["[[I'd much rather]] explain it again [[than]] have a misunderstanding.", '誤解したままより、もう一回説明したい。', "I'd much rather A than B＝BよりAのほうがずっといい。"],
        ["[[You don't need to read between the lines]], because [[I mean what I say]]. ☺️", '行間は読まなくていいよ。思ったことをそのまま言ってるから。', 'read between the lines＝行間を読む（日本語の「察する」に近い）。'],
        '¶',
        ["[[One more thing I wonder about]]: what do you usually do on New Year's Day?", 'もう一つ気になってるのは、元日はいつも何してるの？', 'I wonder ～＝〜かなと思う・気になる。'],
        ["Do you eat special food? [[I'm curious]]!", '特別なもの食べるの？気になる！', ''],
        ['[[I hope this makes sense]]! 💕', '伝わってるといいな！', 'make sense＝意味が通じる。長い説明の最後によく使う。']
      ],
      q: [
        ['ドイツの大晦日は？', ['花火でお祝いする', '神社に行く', '静かに家で過ごす'], 0, "we celebrate New Year's Eve with fireworks"],
        ['分からないとき、どうしてほしい？', ['「分かった」で終わらせず、分からないと言ってほしい', '翻訳アプリを使ってほしい', 'あとでまとめて聞いてほしい'], 0, "please don't just say \"I understand.\" / If you didn't quite understand, just tell me!"],
        ['最後に聞いていることは？', ['元日に何をするか', '大晦日の予定', '好きな食べ物'], 0, "what do you usually do on New Year's Day?"]
      ],
      re: [["Sorry, I didn't quite understand that part.", 'ごめん、そこがよく分からなかった。'], ['Let me check if I understood you correctly.', 'ちゃんと分かってるか確認させて。'], ["On New Year's Day, I usually eat osechi with my family.", '元日はたいてい家族とおせちを食べるよ。']] },
    {"id": "r10", "lv": 2, "title": "思いつきのお出かけと、正直な気持ち", "flow": "うれしい報告 → 提案（思いつきのお出かけ）→ 正直な気持ち（急すぎたらごめん）→ 感謝・楽しみ", "s": [["Hey! Guess what? I'm [[so excited]] right now! 😆", "ねえ、聞いて！今すごくわくわくしてるの！", "Guess what?＝ねえ聞いて（ニュースの前置き）。"], ["My boss gave me Friday off, so I have a long weekend.", "上司が金曜を休みにしてくれたから、連休なの。", "give 人 a day off＝休みをくれる。"], ["I [[spontaneously]] looked up trains to Kyoto last night. 😂", "昨日の夜、思いつきで京都行きの電車を調べちゃった。", "spontaneously＝思いつきで・その場の勢いで（スパンテイニアスリィ）。"], "¶", ["[[Honestly]], it's [[a little bit]] [[expensive]], but I think it would be [[incredibly]] [[beautiful]] in winter.", "正直ちょっと高いけど、冬はすごくきれいだと思うの。", "incredibly＝信じられないくらい。beautiful を強める。"], ["Would you [[consider]] coming with me? No pressure at all!", "一緒に来るのを考えてみてくれない？無理しなくていいからね！", "consider -ing＝〜することを検討する。No pressure＝無理しないで。"], ["I know I can be [[pretty]] [[spontaneous]], and I [[notice]] that it sometimes makes people [[anxious]].", "私けっこう思いつきで動くタイプで、それがときどき人を不安にさせるのも分かってる。", "spontaneous＝その場のノリの・思いつきで動く（スパンテイニアス）。notice＝気づく。"], "¶", ["So please be [[honest]] with me. If it's [[too sudden]], that's [[completely]] fine.", "だから正直に言ってね。急すぎたら、全然大丈夫だから。", "completely fine＝まったく問題ない。"], ["I'm [[genuinely]] [[grateful]] that you always listen to my crazy ideas. 💕", "いつも私のむちゃなアイデアを聞いてくれて、心から感謝してる。", "genuinely＝心から。grateful＝感謝している。"], ["[[Either way]], I'm [[really]] [[looking forward to]] seeing you soon!", "どっちにしても、早く会えるのを本当に楽しみにしてる！", "look forward to -ing＝〜を楽しみにする（to のあとは -ing）。"]], "q": [["なぜわくわくしている？", ["金曜が休みになって連休だから", "旅行が当たったから", "新しい仕事が決まったから"], 0, "My boss gave me Friday off"], ["何を提案している？", ["一緒に京都に行くこと", "家で映画を見ること", "ドイツに行くこと"], 0, "Would you consider coming with me?"], ["相手にお願いしていることは？", ["急すぎたら正直に言ってほしい", "電車を予約してほしい", "すぐに返事してほしい"], 0, "please be honest with me. If it's too sudden, that's completely fine."]], "re": [["I'd love to come! That sounds so fun.", "ぜひ行きたい！すごく楽しそう。"], ["Honestly, it's a bit sudden for me. Can I check my schedule first?", "正直ちょっと急かな。先に予定を確認してもいい？"], ["I like how spontaneous you are.", "あなたの思いつきで動くところ、好きだよ。"]]},
    {"id": "r11", "lv": 2, "title": "ちょっと落ち込んだ日", "flow": "返信が遅れたおわび → 今日あったこと（落ち込んだ）→ 理由（はっきり言ってほしい）→ 感謝・相手への質問", "s": [["Hey, sorry I didn't reply earlier.", "ねえ、返信遅くなってごめんね。", ""], ["Today was [[really]] [[stressful]] and [[busy]] at work.", "今日は仕事がすごくストレスで、忙しかったの。", ""], ["[[Actually]], I felt [[a little bit]] [[depressed]] this afternoon. 😔", "実は、午後ちょっと落ち込んでた。", "Actually＝実は（本音の前置き）。depressed＝落ち込んだ（軽い意味でもよく使う）。"], "¶", ["My manager was [[annoyed]] with me, but he didn't say [[specifically]] what was wrong.", "上司にイラッとされたんだけど、何が悪かったのか具体的に言ってくれなかったの。", "specifically＝具体的に。"], ["That's [[so]] [[difficult]] for me, because I prefer people to be [[direct]].", "それがすごくつらくて。はっきり言ってくれるほうがいいから。", "direct＝率直な。ドイツの話し方らしいところ。"], ["I [[guess]] I'm just [[emotional]] because I'm tired.", "たぶん疲れてて気持ちが揺れてるだけだと思う。", "I guess＝たぶん〜だと思う。emotional＝感情が動きやすい。"], "¶", ["Thank you for always being so [[open]] with me.", "いつも隠さず話してくれてありがとう。", "open＝オープンな・隠さない。"], ["[[It's important to me that]] we can talk about bad days too.", "嫌な日のことも話せるのが、私には大切なの。", "It's important to me that ～＝〜が私には大切。"], ["I'm [[still]] a bit tired, but talking to you makes me feel better. ☺️", "まだちょっと疲れてるけど、話してたら元気になってきた。", "still＝まだ。"], ["How was your day? I [[miss]] you! 💕", "そっちはどうだった？会いたいな！", "miss＝会えなくてさびしい。"]], "q": [["今日はどんな日だった？", ["仕事がストレスで忙しかった", "休みでゆっくりした", "旅行に行っていた"], 0, "Today was really stressful and busy at work."], ["何がつらかった？", ["上司が何が悪いか具体的に言わなかったこと", "仕事が少なかったこと", "電車が遅れたこと"], 0, "he didn't say specifically what was wrong"], ["最後はどんな気持ち？", ["まだ疲れているけど、話して元気になってきた", "もっと落ち込んだ", "早く寝たい"], 0, "talking to you makes me feel better"]], "re": [["I'm sorry you had a hard day.", "大変な一日だったね。"], ["Do you want to talk about it?", "そのこと話したい？"], ["You can always tell me about bad days.", "嫌な日のことも、いつでも話してね。"]]}
  ];
})();


/* 🎧 長文リスニング（longlisten.html）のデータ
   マルちゃんがDMでよく使う形容詞・副詞・動詞を、話し言葉の長文にたくさん入れたもの（作った文。実際のDMではない）。
   s: [英語, 日本語]  英語の {{語}} が聞き取りのターゲット。{{表示|辞書の形}} のときは LISTEN_WORDS の「辞書の形」を見る
   LISTEN_WORDS: { 語: [種類 adj|adv|verb, 意味, カタカナの目安, DMに出たら1] } */
(function () {
  window.LISTEN_WORDS = {
    // 形容詞
    'stressful': ['adj', 'ストレスの多い', 'ストレスフル', 1], 'exhausted': ['adj', 'くたくたの', 'イグゾースティッド', 0], 'busy': ['adj', '忙しい', 'ビズィ', 1],
    'relieved': ['adj', 'ほっとした', 'リリーヴド', 0], 'beautiful': ['adj', 'きれいな', 'ビューティフル', 1], 'festive': ['adj', 'お祭りっぽい・華やかな', 'フェスティヴ', 1],
    'crowded': ['adj', '混んでいる', 'クラウディッド', 0], 'delicious': ['adj', 'とてもおいしい', 'ディリシャス', 0], 'expensive': ['adj', '高い（値段）', 'イクスペンスィヴ', 1],
    'cozy': ['adj', 'あったかくて居心地がいい', 'コウズィ', 0], 'anxious': ['adj', '不安な', 'アンクシャス', 1], 'nervous': ['adj', '緊張した', 'ナーヴァス', 0],
    'disappointed': ['adj', 'がっかりした', 'ディサポインティッド', 0], 'proud': ['adj', '誇らしい', 'プラウド', 0], 'emotional': ['adj', '気持ちが動く・感情的な', 'イモウショナル', 1],
    'important': ['adj', '大切な', 'インポータント', 1], 'meaningful': ['adj', '意味のある・大切な', 'ミーニングフル', 1], 'depressed': ['adj', '落ち込んだ', 'ディプレスト', 1],
    'homesick': ['adj', 'ホームシックの', 'ホウムスィック', 0], 'lonely': ['adj', 'さびしい', 'ロウンリィ', 0], 'grateful': ['adj', '感謝している', 'グレイトフル', 1],
    'honest': ['adj', '正直な', 'オネスト', 1], 'open': ['adj', 'オープンな・隠さない', 'オウプン', 1], 'direct': ['adj', '率直な・はっきり言う', 'ダイレクト', 1],
    'annoyed': ['adj', 'イラッとした', 'アノイド', 1], 'awkward': ['adj', '気まずい', 'オークワード', 0], 'comfortable': ['adj', '気楽な・安心できる', 'カンフタブル', 1],
    'excited': ['adj', 'わくわくした', 'イクサイティッド', 1], 'difficult': ['adj', '難しい', 'ディフィカルト', 1], 'overwhelmed': ['adj', 'いっぱいいっぱいの', 'オウヴァーウェルムド', 0],
    'amazing': ['adj', 'すごくいい', 'アメイズィング', 0], 'romantic': ['adj', 'ロマンチックな', 'ロウマンティック', 1], 'cultural': ['adj', '文化の', 'カルチャラル', 1],
    'close': ['adj', '親しい・近い', 'クロウス', 1],
    // 副詞
    'really': ['adv', '本当に・すごく', 'リアリィ', 1], 'so': ['adv', 'すごく・とても', 'ソウ', 1], 'usually': ['adv', 'ふだんは', 'ユージュアリィ', 0],
    'completely': ['adv', '完全に・すっかり', 'コンプリートリィ', 1], 'finally': ['adv', 'やっと', 'ファイナリィ', 0], 'pretty': ['adv', 'けっこう', 'プリティ', 0],
    'incredibly': ['adv', '信じられないくらい', 'インクレディブリィ', 1], 'a little bit': ['adv', 'ちょっとだけ', 'ア・リル・ビット', 1], 'especially': ['adv', '特に', 'イスペシャリィ', 0],
    'actually': ['adv', '実は', 'アクチュアリィ', 1], 'definitely': ['adv', '絶対に・間違いなく', 'デフィニットリィ', 0], 'honestly': ['adv', '正直に言うと', 'オネストリィ', 0],
    'seriously': ['adv', '本気で・真剣に', 'スィリアスリィ', 1], 'luckily': ['adv', '運よく', 'ラッキリィ', 0], 'still': ['adv', 'それでも・まだ', 'スティル', 1],
    'unfortunately': ['adv', '残念ながら', 'アンフォーチュネットリィ', 0], 'specifically': ['adv', '特に・具体的には', 'スペスィフィカリィ', 1], 'probably': ['adv', 'たぶん', 'プラバブリィ', 1],
    'genuinely': ['adv', '心から', 'ジェニュインリィ', 1], 'already': ['adv', 'もう・すでに', 'オールレディ', 0], 'slowly': ['adv', 'ゆっくり', 'スロウリィ', 0],
    'hopefully': ['adv', 'うまくいけば', 'ホウプフリィ', 0], 'quickly': ['adv', '速く・すぐに', 'クウィックリィ', 1], 'almost': ['adv', 'ほとんど・もう少しで', 'オールモウスト', 0],
    'totally': ['adv', 'まったく・完全に', 'トウタリィ', 0],
    // 動詞
    'consider': ['verb', 'よく考える・検討する', 'コンスィダー', 1], 'realize': ['verb', '気づく・分かる', 'リーアライズ', 0], 'miss': ['verb', '〜がいなくてさびしい', 'ミス', 1],
    'guess': ['verb', '推測する・当てる', 'ゲス', 1], 'notice': ['verb', '気づく', 'ノウティス', 1], 'appreciate': ['verb', 'ありがたく思う', 'アプリーシエイト', 0],
    'figure out': ['verb', '考えて分かる・答えを見つける', 'フィギュア・アウト', 0], 'manage': ['verb', 'なんとかやる', 'マネッジ', 0], 'look forward to': ['verb', '楽しみにする', 'ルック・フォーワード・トゥ', 1],
    // 12月上旬のDMから
    'unfamiliar': ['adj', 'なじみがない', 'アンファミリア', 1], 'confusing': ['adj', 'ややこしい・混乱させる', 'コンフューズィング', 1], 'explicit': ['adj', 'はっきりした・明確な', 'イクスプリスィット', 1],
    'casual': ['adj', 'くだけた・気楽な', 'キャジュアル', 1], 'chaotic': ['adj', 'ごちゃごちゃした・大雑把な', 'ケイアティック', 1], 'polite': ['adj', '礼儀正しい', 'ポライト', 1],
    'compatible': ['adj', '相性がいい', 'コンパティブル', 1], 'patient': ['adj', '根気強い・気長な', 'ペイシェント', 0],
    'openly': ['adv', 'オープンに・隠さずに', 'オウプンリィ', 1], 'directly': ['adv', '率直に・直接', 'ダイレクトリィ', 1], 'clearly': ['adv', 'はっきりと', 'クリアリィ', 1],
    'exactly': ['adv', '正確に・ちょうど', 'イグザクトリィ', 1], 'necessarily': ['adv', '必ずしも（〜ない）', 'ネセセラリィ', 1], 'eventually': ['adv', '最終的に・いつか', 'イヴェンチュアリィ', 1],
    'explicitly': ['adv', 'はっきりと・明確に', 'イクスプリスィットリィ', 1], 'unintentionally': ['adv', 'うっかり・意図せずに', 'アンインテンショナリィ', 1], 'fully': ['adv', '十分に・完全に', 'フリィ', 1],
    'wonder': ['verb', '〜かなと思う・気になる', 'ワンダー', 1], 'struggle': ['verb', '苦労する・悩む', 'ストラグル', 1],
    'spontaneous': ['adj', 'その場のノリの・思いつきで動く', 'スパンテイニアス', 1], 'spontaneously': ['adv', '思いつきで・その場の勢いで', 'スパンテイニアスリィ', 1],
    // 💬 会話（D01〜D07）で使う語（DMの語ではない）
    'unfair': ['adj', '不公平な', 'アンフェア', 0], 'unfairly': ['adv', '不公平に', 'アンフェアリィ', 0], 'frustrating': ['adj', '悔しい・イライラさせる', 'フラストレイティング', 0], 'frustrated': ['adj', 'もどかしい・イライラした', 'フラストレイティッド', 0], 'uncomfortable': ['adj', '居心地が悪い', 'アンカムフタブル', 0], 'curious': ['adj', '興味がある・知りたがる', 'キュリアス', 0], 'strict': ['adj', '厳しい', 'ストリクト', 0], 'worried': ['adj', '心配な', 'ウォーリィド', 0], 'popular': ['adj', '人気がある', 'パピュラー', 0], 'shocking': ['adj', '衝撃的な', 'ショッキング', 0], 'angry': ['adj', '怒った', 'アングリィ', 0], 'scary': ['adj', '怖い', 'スケアリィ', 0], 'peaceful': ['adj', '平和的な・穏やかな', 'ピースフル', 0], 'extremely': ['adv', 'ものすごく', 'イクストリームリィ', 0], 'violent': ['adj', '暴力的な', 'ヴァイオレント', 0], 'relaxed': ['adj', 'リラックスした', 'リラックスト', 0], 'formal': ['adj', 'かしこまった・正式な', 'フォーマル', 0], 'judge': ['verb', '決めつける・判断する', 'ジャッジ', 0], 'naturally': ['adv', '自然に', 'ナチュラリィ', 0], 'personally': ['adv', '個人的には', 'パーソナリィ', 0], 'mature': ['adj', '大人の・しっかりした', 'マチュア', 0], 'embarrassing': ['adj', '恥ずかしい（ことが）', 'インバラスィング', 0], 'serious': ['adj', '本気の・真剣な', 'スィリアス', 0], 'clear': ['adj', 'はっきりした・分かりやすい', 'クリア', 0], 'prefer': ['verb', '〜のほうが好き', 'プリファー', 0], 'overreact': ['verb', '大げさに反応する', 'オウヴァリアクト', 0], 'upset': ['adj', '動揺した・気持ちが乱れた', 'アプセット', 0], 'calmly': ['adv', '落ち着いて', 'カームリィ', 0]
  };

  window.LISTEN_LONG = [
    { id: 'L01', lv: 1, title: 'すごく忙しかった一週間', q: [['今どんな気分？', ['くたくただけど、ほっとしている', 'まだ課題が残っていて不安', '元気いっぱい'], 0], ['今夜は何をする？', ['友達と出かける', '家でゆっくりする', 'また課題をする'], 1]],
      s: [
        ['Hey! This week was {{really}} {{stressful}}.', 'ねえ！今週は本当にストレスがたまった。'],
        ['I had three assignments, and I was {{so}} {{busy}} every day.', '課題が3つあって、毎日すごく忙しかった。'],
        ['I {{usually}} go to bed at midnight, but this week I went to bed at three.', 'ふだんは夜12時に寝るけど、今週は3時に寝てた。'],
        ["I'm {{completely}} {{exhausted}} now.", '今はもう完全にくたくた。'],
        ['But I {{finally}} finished everything this morning!', 'でも今朝、やっと全部終わったの！'],
        ['I feel {{so}} {{relieved}}.', 'すごくほっとしてる。'],
        ["Tonight I'm just going to relax at home.", '今夜は家でゆっくりするだけ。'],
        ["It's {{pretty}} cold outside, so I'll make some tea.", '外はけっこう寒いから、紅茶をいれるね。'],
        ['How was your week?', 'ようちゃんの一週間はどうだった？']
      ] },
    { id: 'L02', lv: 1, title: 'クリスマスマーケット', q: [['ホットワインはどうだった？', ['安かった', 'けっこう高かった（1杯600円）', '売り切れだった'], 1], ['いちばんおいしかったのは？', ['ソーセージ', 'ケーキ', 'パン'], 0]],
      s: [
        ['Last weekend, I went to a Christmas market with my friend.', '先週末、友達とクリスマスマーケットに行ったの。'],
        ['It was {{so}} {{festive}}!', 'すごく華やかだった！'],
        ['There were lights everywhere, and it looked {{incredibly}} {{beautiful}}.', 'あちこちにライトがあって、信じられないくらいきれいだった。'],
        ['It was {{a little bit}} {{crowded}}, but that was okay.', 'ちょっと混んでたけど、大丈夫だった。'],
        ['The food was {{really}} {{delicious}}, {{especially}} the sausages.', '食べ物が本当においしかった。特にソーセージ。'],
        ['The mulled wine was {{pretty}} {{expensive}}, {{actually}}.', '実は、ホットワインはけっこう高かった。'],
        ['Six hundred yen for one cup!', '1杯600円！'],
        ['But it was warm and {{cozy}}, and it reminded me of home.', 'でもあったかくて居心地がよくて、地元を思い出した。'],
        ['I {{definitely}} want to go again before Christmas.', 'クリスマスの前に絶対もう一回行きたい。']
      ] },
    { id: 'L03', lv: 2, title: 'オーディションの日', q: [['行く前の晩はどうだった？', ['すごく不安で、行かないことも本気で考えた', '楽しみで眠れなかった', '何も感じなかった'], 0], ['結果について、今どう思っている？', ['もう受けたくない', '少しがっかりしたけど、行った自分を誇りに思う', '合格してうれしい'], 1]],
      s: [
        ['I want to tell you about my audition.', 'オーディションのこと話したいな。'],
        ['{{Honestly}}, I was {{really}} {{anxious}} the night before.', '正直、前の晩は本当に不安だった。'],
        ['I {{seriously}} {{considered|consider}} not going.', '行かないことを本気で考えた。'],
        ['But my friend called me and said, "You can do it."', 'でも友達が電話してきて「あなたならできる」って言ってくれた。'],
        ['So I went.', 'だから行ったの。'],
        ['I was {{so}} {{nervous}} that my hands were shaking.', '緊張しすぎて手がふるえてた。'],
        ["{{Luckily}}, I didn't forget my lines.", '運よく、セリフは忘れなかった。'],
        ["They didn't choose me, so I was {{a little bit}} {{disappointed}}.", '選ばれなかったから、ちょっとがっかりした。'],
        ["But I'm {{still}} {{proud}} of myself for going.", 'それでも、行った自分を誇りに思ってる。'],
        ['It was a very {{emotional}} day for me.', '私にとって、すごく気持ちが動いた一日だった。']
      ] },
    { id: 'L04', lv: 2, title: '今年のクリスマスと家族', q: [['今年帰れない理由は？', ['飛行機が高すぎるから', '仕事があるから', '家族が旅行中だから'], 0], ['さびしくならないと言っている理由は？', ['ようちゃんと過ごすから', 'ドイツの友達が来るから', '大学のパーティーがあるから'], 1]],
      s: [
        ['Christmas is {{really}} {{important}} to me.', 'クリスマスは私にとってすごく大切なの。'],
        ["In Germany, it's a {{meaningful}} time for families.", 'ドイツでは、家族にとって意味のある時間なんだ。'],
        ["{{Unfortunately}}, I can't go home this year, because the flights are too {{expensive}}.", '残念だけど、今年は飛行機が高すぎて帰れない。'],
        ['When I {{realized|realize}} that, I felt {{pretty}} {{depressed}}.', 'それが分かったとき、けっこう落ち込んだ。'],
        ['I {{actually}} cried a little.', '実は、ちょっと泣いちゃった。'],
        ["I {{miss}} my family, {{specifically}} my mom's cooking.", '家族が恋しい。特にお母さんの料理。'],
        ["I'll {{probably}} feel {{a little bit}} {{homesick}} on Christmas Eve.", 'イブはたぶん、ちょっとホームシックになると思う。'],
        ["But my friend is coming from Germany, so I won't be {{lonely}}.", 'でもドイツから友達が来るから、さびしくはならないよ。'],
        ["I'm {{genuinely}} {{grateful}} for that.", 'それには心から感謝してる。']
      ] },
    { id: 'L05', lv: 3, title: '正直に話すことについて', q: [['推測しなきゃいけないとき、どう感じる？', ['ちょっとイラッとする', 'とても楽しい', '何とも思わない'], 0], ['ようちゃんにどうしてほしい？', ['気楽に何でも話してほしい', 'もっと察してほしい', '連絡を減らしてほしい'], 0]],
      s: [
        ["I think it's {{really}} {{important}} to be {{honest}} and {{open}} with each other.", 'お互いに正直でオープンでいることが、すごく大切だと思う。'],
        ['In my culture, people tend to be {{pretty}} {{direct}}.', '私の文化では、みんなけっこうはっきり言うの。'],
        ['So when I have to {{guess}} what someone is thinking, I get {{a little bit}} {{annoyed}}.', 'だから、相手が何を考えているか推測しなきゃいけないと、ちょっとイラッとしちゃう。'],
        ["It's not a big problem, but it can feel {{awkward}}.", '大きな問題じゃないけど、気まずく感じることもある。'],
        ["I {{completely}} understand that it's different in Japan.", '日本では違うっていうのは、すごく分かってる。'],
        ['I want you to feel {{comfortable}} telling me anything.', 'ようちゃんには、何でも気楽に話してほしい。'],
        ['I {{notice}} all the small things you do for me, and I {{genuinely}} {{appreciate}} them.', 'してくれる小さなこと、全部気づいてるし、心からありがたいと思ってる。'],
        ["Let's {{figure out}} how to talk to each other better.", 'もっといい話し方を、一緒に見つけていこうね。']
      ] },
    { id: 'L06', lv: 3, title: '来年の目標', q: [['日本語の勉強はどう？', ['難しいけど、ゆっくり上達している', 'もうやめた', 'とても簡単'], 0], ['行ってみたいところは？', ['冬の北海道', '夏の沖縄', '京都'], 0]],
      s: [
        ["I'm {{so}} {{excited}} about next year.", '来年がすごく楽しみ。'],
        ['I {{already}} have a lot of plans.', 'もう計画がたくさんあるの。'],
        ['First, I want to improve my Japanese.', 'まず、日本語を上達させたい。'],
        ["It's {{incredibly}} {{difficult}}, but I'm learning {{slowly}}.", '信じられないくらい難しいけど、ゆっくり覚えてる。'],
        ['Second, I want to go to more auditions.', '次に、もっとオーディションを受けたい。'],
        ['Sometimes I feel {{overwhelmed}}, but I always {{manage}} somehow.', 'ときどきいっぱいいっぱいになるけど、いつもなんとかやってる。'],
        ['{{Hopefully}}, I can travel somewhere outside of Tokyo, too.', 'うまくいけば、東京の外のどこかにも旅行したい。'],
        ['Hokkaido looks {{amazing}} in winter.', '冬の北海道、すごくよさそう。'],
        ["I'm {{really}} {{looking forward to|look forward to}} it.", 'すごく楽しみにしてる。'],
        ['What about you? Do you have any goals?', 'ようちゃんは？目標ある？']
      ] },
    { id: 'L07', lv: 3, title: '話し方の文化の違い', q: [['ドイツでは気持ちをどう話す？', ['けっこうオープンに話す', 'ほとんど話さない', '手紙で伝える'], 0], ['最後にお願いしていることは？', ['分からなかったら正直に言ってほしい', 'もっとドイツ語を勉強してほしい', '毎日電話してほしい'], 0]],
      s: [
        ['In Germany, people usually talk about their feelings {{pretty}} {{openly}}.', 'ドイツでは、みんな気持ちをけっこうオープンに話すの。'],
        ['We say things {{directly}} and {{clearly}}, even with people we just met.', '知り合ったばかりの人にも、はっきり率直に言う。'],
        ['So reading between the lines is {{completely}} {{unfamiliar}} to me.', 'だから行間を読むのは、私には全然なじみがない。'],
        ["When someone doesn't say what they {{exactly}} mean, it gets {{a little bit}} {{confusing}}.", '相手が何を言いたいのかはっきり言わないと、ちょっと混乱しちゃう。'],
        ["That doesn't {{necessarily}} mean one way is better.", 'どっちのやり方がいいってわけじゃないけどね。'],
        ['Japanese people are often very {{polite}}, and I {{genuinely}} like that.', '日本の人はとても礼儀正しいことが多くて、それは本当にいいなと思う。'],
        ["But with my friends, I'm {{pretty}} {{casual}} and a bit {{chaotic}}.", 'でも友達といるときは、けっこうくだけてて、ちょっと大雑把なの。'],
        ['I {{wonder}} which style feels more {{comfortable}} for you.', 'ようちゃんにとっては、どっちが気楽なのかな。'],
        ['I hope we can {{eventually}} find a way that works for both of us.', 'いつか、二人に合うやり方を見つけられたらいいな。'],
        ["If you don't understand me, just tell me {{honestly}}.", '分からなかったら、正直に言ってね。']
      ] },
    {"id": "L08", "lv": 3, "title": "思いつきで動くタイプ", "q": [["自分をどんな人だと言っている？", ["思いつきで動くタイプ", "計画をしっかり立てるタイプ", "家にいるのが好きなタイプ"], 0], ["お願いしていることは？", ["好みや計画があるならはっきり言ってほしい", "旅行の計画を全部立ててほしい", "ドイツ語で話してほしい"], 0]], "s": [["I'm a pretty {{spontaneous}} person, to be honest.", "正直、私けっこう思いつきで動くタイプなの。"], ["Sometimes I decide {{spontaneously}} to go somewhere for the weekend.", "ときどき、週末どこかに行くのをその場で決めちゃう。"], ["I think surprise trips are really {{romantic}}.", "サプライズ旅行って本当にロマンチックだと思う。"], ["But I know planning ahead is a big {{cultural}} thing in Japan.", "でも日本では、前もって計画するのが大事な文化なのは知ってる。"], ["My {{close}} friends always laugh because I decide things so {{quickly}}.", "親しい友達は、私が何でもすぐ決めるからいつも笑うの。"], ["So if you prefer a plan, please be {{explicit}} about it.", "だから計画があるほうがいいなら、はっきり言ってね。"], ["I sometimes rush people {{unintentionally}}, and I don't want to do that to you.", "ときどき意図せず人を急かしちゃうから、あなたにはそうしたくない。"], ["I'm still {{struggling|struggle}} a bit with planning everything in advance.", "何でも前もって計画するのは、まだちょっと苦手。"], ["I don't {{fully}} understand the Japanese way yet, but I want to learn.", "日本のやり方はまだ完全には分かってないけど、知りたいな。"], ["Just tell me {{explicitly}} what you like, okay?", "何が好きか、はっきり教えてね。"], ["I really think we're {{compatible}}, even if our styles are different.", "スタイルは違っても、私たち相性いいって本当に思う。"]]},
    // 💬 A と B の会話（s の3つ目＝話す人。who＝それぞれの立場）
    {"id": "D01", "lv": 2, "title": "💬 差別について", "who": {"A": "日本に住む日本人（あなた）", "B": "日本に住むドイツ人"}, "q": [["B が経験した不公平なことは？", ["外国人を受け入れないアパートがあった", "仕事をやめさせられた", "電車に乗れなかった"], 0], ["A の考えは？", ["多くの人はただ興味があるだけで、悪気はない", "日本人はみんな冷たい", "この話はしないほうがいい"], 0]], "s": [["Have you ever been treated {{unfairly}} in Japan because you're a foreigner?", "外国人だからって、日本で不公平な扱いを受けたことある？", "A"], ["{{Honestly}}, sometimes. Some apartments don't accept foreigners at all.", "正直、ときどきね。外国人をまったく受け入れないアパートもあるの。", "B"], ["Really? That's {{completely}} {{unfair}}.", "本当に？それは完全に不公平だね。", "A"], ["It was {{pretty}} {{frustrating}}. I felt like I wasn't welcome.", "けっこう悔しかった。歓迎されてない気がしたの。", "B"], ["I'm sorry. I didn't {{realize}} it still happens so often.", "ごめんね。今でもそんなによくあるなんて気づかなかった。", "A"], ["Most people are {{really}} kind, though. It's usually just a few.", "でも、ほとんどの人は本当に親切だよ。だいたい一部の人だけ。", "B"], ["Do people stare at you on the train?", "電車でじろじろ見られたりする？", "A"], ["Sometimes. It makes me feel {{a little bit}} {{uncomfortable}}.", "ときどきね。ちょっと居心地が悪くなる。", "B"], ["I think many people are just {{curious}}. They don't mean anything bad.", "たぶん多くの人はただ興味があるだけで、悪気はないと思う。", "A"], ["I know. But it's still {{important}} to talk about it {{openly}}.", "分かってる。でも、ちゃんと話すことは大事だと思う。", "B"], ["I agree. Thank you for telling me {{honestly}}.", "同感。正直に話してくれてありがとう。", "A"]]},
    {"id": "D02", "lv": 3, "title": "💬 日本の選挙と右派の政党", "who": {"A": "日本に住む日本人（あなた）", "B": "日本に住むドイツ人"}, "q": [["B はなぜ少し心配している？", ["日本に住む外国人だから", "選挙に行けなかったから", "物価が下がったから"], 0], ["2人の考えは？", ["不安の理由も聞きつつ、不公平な扱いはなくすべき", "その政党は全部正しい", "政治の話はしたくない"], 0]], "s": [["Did you see the news about the election in February?", "2月の選挙のニュース見た？", "A"], ["Yes. A new right-wing party won a lot more seats, right?", "うん。新しい右派の政党が議席をかなり増やしたんだよね？", "B"], ["Right. Their slogan is \"Japanese First.\" They want {{stricter|strict}} rules on immigration.", "そう。スローガンは「日本人ファースト」。移民のルールをもっと厳しくしたいんだって。", "A"], ["{{Honestly}}, that makes me {{a little bit}} {{worried}}, as a foreigner living here.", "正直、ここに住む外国人としては、ちょっと心配になる。", "B"], ["I understand. Some people say their message is {{unfair}} to foreigners.", "分かるよ。その主張は外国人に不公平だと言う人もいる。", "A"], ["But their supporters say they're mainly {{worried}} about the economy and rising prices.", "でも支持する人たちは、主に経済や物価の上昇を心配してるんだって。", "A"], ["I can understand that part. Life is {{definitely}} getting more {{expensive}}.", "その部分は分かる。生活は確かに高くなってるもんね。", "B"], ["We have a similar party in Germany, too. It's become {{pretty}} {{popular}}.", "ドイツにも似た政党があるよ。けっこう人気が出てきてる。", "B"], ["{{Really}}? I didn't know that.", "本当に？知らなかった。", "A"], ["I think it's {{important}} to listen to why people feel {{anxious}}, not just {{judge}} them.", "なぜ人が不安に思うのかを聞くのが大事だと思う。決めつけるだけじゃなくてね。", "B"], ["I agree. But we should also make sure no one is treated {{unfairly}}.", "同感。でも、誰も不公平に扱われないようにもしないとね。", "A"]]},
    {"id": "D03", "lv": 3, "title": "💬 フランスの暴動のニュース", "who": {"A": "日本に住む日本人（あなた）", "B": "日本に住むドイツ人"}, "q": [["最初のきっかけは？", ["学校の環境についての生徒の抗議", "サッカーの試合", "選挙の結果"], 0], ["A の気持ちは？", ["怒る理由は分かるけど、暴力は怖い", "抗議に参加したい", "ニュースを見ていない"], 0]], "s": [["Have you been following the news from France?", "フランスのニュース、追ってる？", "A"], ["Yes, it's {{shocking}}. The riots in October were the worst in years.", "うん、衝撃的だよね。10月の暴動はここ数年で最悪だったって。", "B"], ["I saw that a historic city hall was set on fire.", "歴史ある市庁舎が燃やされたって見た。", "A"], ["It started with student protests about school conditions.", "最初は、学校の環境についての生徒たちの抗議だったの。", "B"], ["Then it turned into big protests against the high cost of living.", "それが、生活費の高さに反対する大きな抗議に変わったんだよ。", "B"], ["I can understand why people are {{angry}}. But the violence is {{scary}}.", "みんなが怒る理由は分かる。でも暴力は怖いよね。", "A"], ["{{Exactly}}. I think most protesters were {{peaceful}}, though.", "そうなの。でも、ほとんどの参加者は平和的だったと思う。", "B"], ["{{Unfortunately}}, some people made it {{extremely}} {{violent}}.", "残念ながら、一部の人たちがものすごく暴力的にしちゃった。", "B"], ["Do people in Germany talk about it, too?", "ドイツでも話題になってる？", "A"], ["{{Definitely}}. Prices are going up everywhere in Europe, so many people feel {{frustrated}}.", "もちろん。ヨーロッパ中で物価が上がってるから、もどかしく思ってる人が多いの。", "B"], ["I hope things calm down soon.", "早く落ち着くといいね。", "A"]]},
    {"id": "D04", "lv": 2, "title": "💬 もっとフランクに話したい", "who": {"A": "あなた", "B": "恋人（ドイツ人）"}, "q": [["A の悩みは？", ["彼女の前で礼儀正しくしすぎてしまう", "英語がまったく話せない", "会う時間がない"], 0], ["B のアドバイスは？", ["自分らしくいて。間違えても大丈夫", "もっと丁寧に話して", "日本語で話して"], 0]], "s": [["Can I tell you something? I always try to be {{polite}} around you.", "ちょっと言ってもいい？君の前だと、いつも礼儀正しくしようとしちゃうんだ。", "A"], ["Really? Why?", "本当に？どうして？", "B"], ["I {{guess}} I'm {{nervous}}. I don't want to say something wrong.", "たぶん緊張してるんだと思う。変なことを言いたくなくて。", "A"], ["But I want to be more {{casual}} and {{relaxed}} with you.", "でも、君とはもっと気楽に、リラックスして話したいんだ。", "A"], ["I'd love that! You don't have to be so {{formal}} with me.", "それ、うれしい！私にはそんなにかしこまらなくていいよ。", "B"], ["{{Honestly}}, sometimes it feels like there's a wall between us.", "正直、ときどき私たちの間に壁があるみたいに感じるの。", "B"], ["Sorry. It's not because I don't like you. It's the opposite.", "ごめん。君のことが好きじゃないからじゃないんだ。逆なんだよ。", "A"], ["That's {{so}} sweet. Just be yourself.", "すごくうれしい。自分らしくいてね。", "B"], ["If you make a mistake, I won't {{judge}} you.", "もし間違えても、決めつけたりしないから。", "B"], ["Okay. I'll try to talk more {{naturally}}, like with my friends.", "分かった。友達と話すみたいに、もっと自然に話すようにする。", "A"], ["And tell me when you're tired or {{annoyed}}, too.", "疲れてるときやイラッとしたときも言ってね。", "B"], ["Deal. Thanks for being so {{patient}} with me.", "約束する。いつも気長に付き合ってくれてありがとう。", "A"]]},
    {"id": "D05", "lv": 3, "title": "💬 身長差と年の差", "who": {"A": "あなた", "B": "恋人（ドイツ人）"}, "q": [["A が少し心配していることは？", ["君には年上すぎるように見えないか", "背が高すぎること", "家族に会うこと"], 0], ["B が大事だと思っていることは？", ["オープンに話せること", "年齢が近いこと", "身長が同じくらいなこと"], 0]], "s": [["Can I ask you something? Does our height difference bother you?", "聞いてもいい？私たちの身長差、気になる？", "B"], ["Not at all. {{Honestly}}, I don't really think about it.", "全然。正直、あまり考えたことないよ。", "A"], ["Really? In Germany, people sometimes make jokes about it.", "本当に？ドイツでは、それで冗談を言う人もいるの。", "B"], ["I think it's {{totally}} fine. What matters is how we feel together.", "全然いいと思う。大事なのは、一緒にいてどう感じるかだよ。", "A"], ["What about our age difference?", "年の差はどう？", "B"], ["{{Personally}}, I'm {{a little bit}} {{worried}} that I seem too old for you.", "個人的には、君には年上すぎるように見えないか、ちょっと心配。", "A"], ["I don't think so. You're {{mature}}, but you're still fun.", "そうは思わないよ。大人だけど、ちゃんと楽しい人だもん。", "B"], ["For me, it's more {{important}} that we can talk {{openly}}.", "私にとっては、オープンに話せることのほうが大事。", "B"], ["That makes me feel {{relieved}}.", "それを聞いて安心した。", "A"], ["Would your family care about the age difference?", "君の家族は、年の差を気にするかな？", "A"], ["{{Probably}} not. They just want me to be happy.", "たぶん気にしないよ。私が幸せならそれでいいの。", "B"], ["Then I'll {{definitely}} try my best.", "じゃあ、絶対にがんばるね。", "A"]]},
    {"id": "D06", "lv": 3, "title": "💬 付き合う前にはっきりさせる？", "who": {"A": "あなた", "B": "恋人（ドイツ人）"}, "q": [["B が好きなのは？", ["2人がどういう関係か分かっていること", "なんとなく自然に付き合うこと", "気持ちを言わないこと"], 0], ["恥ずかしくても言ったほうがいい理由は？", ["本気だという意味になるから", "早く話が終わるから", "友達に聞かれるから"], 0]], "s": [["In Japan, people often say \"Will you go out with me?\" before they start dating.", "日本では、付き合う前に「付き合ってください」って言うことが多いんだ。", "A"], ["Really? That's actually {{clear}}. I like it.", "そうなの？それ、はっきりしてていいね。", "B"], ["In Germany, it's similar. We usually talk about it {{directly}}.", "ドイツも似てるよ。たいてい、はっきり話すの。", "B"], ["Oh, I thought people in Europe just started dating {{naturally}}.", "え、ヨーロッパの人は自然に付き合い始めるんだと思ってた。", "A"], ["Maybe in some countries. But I {{prefer}} to know where we stand.", "国によるかもね。でも私は、2人がどういう関係か分かっていたいな。", "B"], ["Me too. Not knowing makes me {{anxious}}.", "僕も。分からないと不安になる。", "A"], ["So if you have feelings for someone, just say it {{clearly}}.", "だから、誰かに気持ちがあるなら、はっきり言えばいいの。", "B"], ["Even if it's {{embarrassing}}?", "恥ずかしくても？", "A"], ["{{Especially}} if it's embarrassing! It shows you're {{serious}}.", "恥ずかしいならなおさら！本気だってことが伝わるから。", "B"], ["Okay. I'll remember that.", "分かった。覚えておくね。", "A"]]},
    {"id": "D07", "lv": 2, "title": "💬 けんかのあとで", "who": {"A": "あなた", "B": "恋人（ドイツ人）"}, "q": [["A が謝ったことは？", ["大げさに反応したこと", "遅刻したこと", "約束を忘れたこと"], 0], ["これからどうすることにした？", ["落ち着いて、気持ちをはっきり伝える", "しばらく会わない", "メッセージだけで話す"], 0]], "s": [["Hey, about yesterday... I'm sorry I {{overreacted|overreact}}.", "ねえ、昨日のことだけど…大げさに反応してごめん。", "A"], ["Thanks for saying that. I was {{a little bit}} {{upset}}, too.", "言ってくれてありがとう。私もちょっと気持ちが乱れてた。", "B"], ["I was tired, but that's not an excuse.", "疲れてたけど、それは言い訳にならないよね。", "A"], ["I {{appreciate}} that. I {{probably}} said it too {{directly}}.", "そう言ってくれてうれしい。私もたぶん、はっきり言いすぎた。", "B"], ["No, I want you to be {{direct}}. I just needed time to think.", "ううん、はっきり言ってほしいんだ。ただ考える時間が必要だっただけ。", "A"], ["Next time, can you tell me {{calmly}} when you need some space?", "次からは、一人の時間が必要なとき、落ち着いて言ってくれる？", "B"], ["Of course. I'll try to explain my feelings more {{clearly}}.", "もちろん。気持ちをもっとはっきり説明するようにする。", "A"], ["And I'll try to be more {{patient}}.", "私も、もっと気長に待つようにするね。", "B"], ["So... are we okay?", "じゃあ…仲直りできたかな？", "A"], ["{{Totally}}. Let's get dinner tonight.", "もちろん。今夜ごはん行こう。", "B"]]}
  ];
})();

/* 💬 彼女がよく使う形容詞・副詞の例文（listen.html の「彼女の形容詞・副詞」で流す）。{ 語: [英文, 日本語] } */
(function () {
  window.DM_WORD_EX = {
   "stressful": [
    "This week was really stressful.",
    "今週は本当にストレスがたまった。"
   ],
   "busy": [
    "I've been so busy with work lately.",
    "最近、仕事ですごく忙しかった。"
   ],
   "beautiful": [
    "The view is so beautiful at night.",
    "夜の景色がすごくきれい。"
   ],
   "festive": [
    "The city looks so festive in December.",
    "12月の街はすごく華やか。"
   ],
   "expensive": [
    "It's a little expensive, but it's worth it.",
    "ちょっと高いけど、その価値はある。"
   ],
   "anxious": [
    "I was a little anxious before the meeting.",
    "会議の前、ちょっと不安だった。"
   ],
   "emotional": [
    "I got a bit emotional when I read your message.",
    "メッセージを読んで、ちょっとうるっときた。"
   ],
   "important": [
    "It's important to me that we're honest.",
    "正直でいることが、私には大切。"
   ],
   "meaningful": [
    "That was a really meaningful conversation.",
    "本当に意味のある会話だった。"
   ],
   "depressed": [
    "I felt a little depressed this afternoon.",
    "午後、ちょっと落ち込んでた。"
   ],
   "grateful": [
    "I'm really grateful for your help.",
    "助けてくれて本当に感謝してる。"
   ],
   "honest": [
    "Please be honest with me.",
    "正直に言ってね。"
   ],
   "open": [
    "I want to be open with you.",
    "あなたには隠さず話したい。"
   ],
   "direct": [
    "I prefer people to be direct.",
    "はっきり言ってくれる人のほうがいい。"
   ],
   "annoyed": [
    "I was a bit annoyed, but I'm fine now.",
    "ちょっとイラッとしたけど、もう大丈夫。"
   ],
   "comfortable": [
    "I feel really comfortable with you.",
    "あなたといると本当に安心する。"
   ],
   "excited": [
    "I'm so excited to see you!",
    "会えるのがすごく楽しみ！"
   ],
   "difficult": [
    "It's difficult to put it into words.",
    "言葉にするのは難しい。"
   ],
   "romantic": [
    "That's such a romantic idea.",
    "すごくロマンチックなアイデアだね。"
   ],
   "cultural": [
    "I think it's a cultural difference.",
    "それは文化の違いだと思う。"
   ],
   "close": [
    "She's one of my close friends.",
    "彼女は親しい友達の一人。"
   ],
   "really": [
    "I really appreciate it.",
    "本当にありがたい。"
   ],
   "so": [
    "That's so sweet of you.",
    "すごく優しいね。"
   ],
   "completely": [
    "I completely understand.",
    "すごくよく分かるよ。"
   ],
   "incredibly": [
    "The food was incredibly good.",
    "料理が信じられないくらいおいしかった。"
   ],
   "a little bit": [
    "I'm a little bit tired today.",
    "今日はちょっとだけ疲れてる。"
   ],
   "actually": [
    "Actually, I've never been there.",
    "実は、そこに行ったことがないの。"
   ],
   "seriously": [
    "I'm seriously thinking about it.",
    "本気で考えてる。"
   ],
   "still": [
    "I'm still thinking about it.",
    "まだ考えてるところ。"
   ],
   "specifically": [
    "What specifically did you like?",
    "具体的にどこが気に入った？"
   ],
   "probably": [
    "I'll probably be home by seven.",
    "たぶん7時までには家にいる。"
   ],
   "genuinely": [
    "I genuinely care about you.",
    "心から大切に思ってる。"
   ],
   "quickly": [
    "I decide things too quickly sometimes.",
    "ときどき物事をすぐ決めすぎちゃう。"
   ],
   "consider": [
    "Would you consider coming with me?",
    "一緒に来ることを考えてみてくれる？"
   ],
   "miss": [
    "I miss you so much.",
    "すごく会いたい。"
   ],
   "guess": [
    "I guess I'm just tired.",
    "たぶん疲れてるだけだと思う。"
   ],
   "notice": [
    "I noticed you seemed a bit quiet.",
    "ちょっと静かだなって気づいたよ。"
   ],
   "look forward to": [
    "I'm looking forward to seeing you.",
    "会えるのを楽しみにしてる。"
   ],
   "unfamiliar": [
    "This is completely unfamiliar to me.",
    "これは私には全然なじみがない。"
   ],
   "confusing": [
    "It's a little confusing for me.",
    "私にはちょっとややこしい。"
   ],
   "explicit": [
    "Please be explicit about what you want.",
    "どうしたいか、はっきり言ってね。"
   ],
   "casual": [
    "I'm pretty casual with my friends.",
    "友達とはけっこうくだけてる。"
   ],
   "chaotic": [
    "My week was a bit chaotic.",
    "今週はちょっとバタバタだった。"
   ],
   "polite": [
    "Japanese people are very polite.",
    "日本の人はとても礼儀正しい。"
   ],
   "compatible": [
    "I think we're really compatible.",
    "私たち、すごく相性いいと思う。"
   ],
   "openly": [
    "We can talk openly about anything.",
    "何でも隠さず話せるね。"
   ],
   "directly": [
    "If something bothers me, I'll tell you directly.",
    "何か気になったら、はっきり言うね。"
   ],
   "clearly": [
    "Could you say it more clearly?",
    "もう少しはっきり言ってくれる？"
   ],
   "exactly": [
    "That's exactly what I meant.",
    "まさにそういう意味。"
   ],
   "necessarily": [
    "That's not necessarily a bad thing.",
    "それは必ずしも悪いことじゃない。"
   ],
   "eventually": [
    "I'm sure we'll figure it out eventually.",
    "最後にはきっと分かり合えるよ。"
   ],
   "explicitly": [
    "We usually ask explicitly.",
    "ふつうは、はっきり聞くの。"
   ],
   "unintentionally": [
    "I don't want to hurt you unintentionally.",
    "意図せずあなたを傷つけたくない。"
   ],
   "fully": [
    "I don't fully understand it yet.",
    "まだ完全には分かってない。"
   ],
   "wonder": [
    "I wonder what you're doing now.",
    "今何してるのかなあ。"
   ],
   "struggle": [
    "I'm struggling a bit with planning.",
    "計画を立てるのがちょっと苦手。"
   ],
   "spontaneous": [
    "I'm a pretty spontaneous person.",
    "私けっこう思いつきで動くタイプ。"
   ],
   "spontaneously": [
    "We decided to go spontaneously.",
    "思いつきで行くことにしたの。"
   ]
  };
})();
