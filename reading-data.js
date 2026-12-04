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
      re: [["Sorry, I didn't quite understand that part.", 'ごめん、そこがよく分からなかった。'], ['Let me check if I understood you correctly.', 'ちゃんと分かってるか確認させて。'], ["On New Year's Day, I usually eat osechi with my family.", '元日はたいてい家族とおせちを食べるよ。']] }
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
    'wonder': ['verb', '〜かなと思う・気になる', 'ワンダー', 1], 'struggle': ['verb', '苦労する・悩む', 'ストラグル', 1]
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
      ] }
  ];
})();
