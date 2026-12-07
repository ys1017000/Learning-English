/* 🔁 カードの「型」と「入れ替える場所」
   re：英文全体に合う正規表現。グループ (型の前)(入れ替える場所)(型の後ろ) の3つ
   alts：入れ替え例 [入れ替える言葉, 日本語]   tip：ひとことポイント
   上から順に調べて、最初に合ったものを使う（具体的な型を上に、広い型を下に） */
(function () {
  var F = [
    // ---- 感謝 ----
    { re: /^(Thank you for )(.+?)([.!?]*)$/i, tip: 'for のあとは「名詞」か「-ing」。お礼の中身だけ変えればいい', alts: [['being so patient with me', 'いつも気長に付き合ってくれて'], ['the lovely gift', 'すてきなプレゼントを'], ['always cheering me up', 'いつも元気づけてくれて']] },
    { re: /^(Thanks for )(.+?)([.!?]*)$/i, tip: 'Thank you for より軽い。for のあとは「名詞」か「-ing」', alts: [['the photos', '写真を'], ['calling me', '電話してくれて'], ['a great day', '楽しい1日を']] },
    { re: /^(Thanks to you, )(.+?)([.!?]*)$/i, tip: 'Thanks to you, ＋文＝あなたのおかげで〜', alts: [['I feel much better', 'すごく元気になった'], ['I wasn\'t lonely', '寂しくなかった'], ['my English is improving', '英語が上達してる']] },
    { re: /^(I'm (?:so |really |incredibly )?grateful for )(.+?)([.!?]*)$/i, tip: 'grateful for ＋名詞／-ing', alts: [['your help', '助けてくれたこと'], ['every moment with you', '一緒のすべての時間'], ['you', 'あなたの存在']] },
    { re: /^(You didn't have to )(.+?)(!*|[.!?]*)$/i, tip: 'うれしい驚き。to のあとに相手がしてくれたこと', alts: [['bring anything', '何も持ってこなくてよかったのに'], ['wait for me', '待たなくてよかったのに'], ['come all the way here', 'わざわざ来なくてよかったのに']] },
    // ---- 会えてよかった・時間 ----
    { re: /^(I'm (?:so |really )?glad )(.+?)([.!?]*)$/i, tip: 'I\'m glad ＋文＝〜でよかった', alts: [['we talked', '話せて'], ['you liked it', '気に入ってくれて'], ['you\'re here', 'いてくれて']] },
    { re: /^(Today was )(.+?)([.!?]*)$/i, tip: '形容詞を変えるだけで感想が変わる', alts: [['so much fun', 'すごく楽しかった'], ['really special', '特別だった'], ['a little tiring', 'ちょっと疲れた']] },
    { re: /^(That was the best )(.+?)( in a while[.!?]*)$/i, tip: 'the best ＋名詞 ＋ in a while＝久しぶりに最高の〜', alts: [['coffee', 'コーヒー'], ['walk', '散歩'], ['movie', '映画']] },
    { re: /^(Time flies when )(.+?)([.!?]*)$/i, tip: 'when のあとに「どんなとき」', alts: [['we\'re talking', '話してると'], ['I\'m having fun', '楽しいと'], ['we\'re together', '一緒にいると']] },
    { re: /^(I didn't want )(.+?)( to end[.!?]*)$/i, tip: 'want ＋もの＋ to end＝〜に終わってほしくない', alts: [['the trip', '旅行'], ['our call', '電話'], ['the weekend', '週末']] },
    { re: /^(You (?:always )?(?:made|make) my )(day|week|month)([.!?]*)$/i, tip: 'make my ～＝〜を最高にしてくれる', alts: [['day', '1日'], ['week', '1週間'], ['whole month', '1ヶ月まるごと']] },
    { re: /^(Seeing you is the best part of )(.+?)([.!?]*)$/i, tip: 'the best part of ～＝〜のいちばんの楽しみ', alts: [['my day', '1日の'], ['my weekend', '週末の'], ['living in Tokyo', '東京に住んでいる中で']] },
    { re: /^(I keep replaying )(.+?)( in my head[.!?]*)$/i, tip: 'replay ＋もの＋ in my head＝何度も思い出す', alts: [['what you said', 'あなたの言葉を'], ['that moment', 'あの瞬間を'], ['our conversation', '会話を']] },
    // ---- 好意・ほめる ----
    { re: /^(I feel (?:so |really )?)(\w+)( around you[.!?]*)$/i, tip: '形容詞（気持ち）だけ変える。around you＝あなたのそばだと', alts: [['relaxed', 'リラックスできる'], ['safe', '安心できる'], ['like myself', '自分らしくいられる']] },
    { re: /^(I feel (?:really )?close )(to you)([.!?]*)$/i, tip: 'close to 人＝〜と親しい（発音はクロウス）', alts: [['to my family', '家族と'], ['to you every day', '日に日にあなたと'], ['to my old friends', '昔の友達と']] },
    { re: /^(I can be )(.+?)( with you[.!?]*)$/i, tip: 'with you＝あなたといると', alts: [['honest', '正直に'], ['relaxed', 'リラックスして'], ['silly', 'ふざけて']] },
    { re: /^(I like the way you )(.+?)([.!?]*)$/i, tip: 'the way you ～＝あなたの〜の仕方', alts: [['laugh', '笑い方'], ['explain things', '説明の仕方'], ['see the world', 'ものの見方']] },
    { re: /^(I love how you )(.+?)([.!?]*)$/i, tip: 'how you ～＝あなたが〜するところ', alts: [['always listen to me', 'いつも話を聞いてくれる'], ['make everyone smile', 'みんなを笑顔にする'], ['remember small things', '小さなことを覚えてる']] },
    { re: /^(I admire how )(.+?)([.!?]*)$/i, tip: 'how ＋形容詞＋ you are：どれだけ〜か', alts: [['kind you are', '優しさ'], ['brave you are', '勇気'], ['positive you are', '前向きさ']] },
    { re: /^(You have a (?:great|beautiful|nice|lovely) )(.+?)([.!?]*)$/i, tip: 'You have a great ＋名詞＝〜がすてき', alts: [['laugh', '笑い声'], ['voice', '声'], ['sense of humor', 'ユーモア']] },
    { re: /^(I smile every time )(.+?)([.!?]*)$/i, tip: 'every time ＋文＝〜するたびに', alts: [['I think of you', 'あなたを思い出すと'], ['you call me', '電話をくれると'], ['I see your photo', '写真を見ると']] },
    { re: /^(You're the first person I want to )(.+?)([.!?]*)$/i, tip: 'the first person I want to ～＝最初に〜したい人', alts: [['call', '電話したい'], ['tell everything to', '何でも話したい'], ['see after work', '仕事のあと会いたい']] },
    { re: /^(Your voice always )(.+?)([.!?]*)$/i, tip: '主語（Your voice）を変えても使える', alts: [['makes me smile', '笑顔にしてくれる'], ['cheers me up', '元気にしてくれる'], ['helps me sleep', 'よく眠れる']] },
    { re: /^(You make me )(.+?)([.!?]*)$/i, tip: 'make me ＋気持ち／動詞＝私を〜にする', alts: [['feel special', '特別な気持ちにさせてくれる'], ['so happy', 'すごく幸せにしてくれる'], ['want to study harder', 'もっと勉強したくさせる']] },
    { re: /^((?:That|It|This) makes me )(.+?)([.!?]*)$/i, tip: 'makes me ＋形容詞＝私を〜にする', alts: [['so happy', 'すごくうれしい'], ['a little sad', 'ちょっと悲しい'], ['want to try it', 'やってみたくなる']] },
    { re: /^(You're )(.+?)([.!?]*)$/i, tip: '形容詞を変えるだけで、いろいろほめられる', alts: [['so sweet', '優しいね'], ['really funny', '本当に面白いね'], ['so easy to be with', '一緒にいて楽だね']] },
    // ---- 会いたい・誘う ----
    { re: /^(I wish we could )(.+?)([.!?]*)$/i, tip: 'I wish we could ～＝〜できたらいいのに', alts: [['talk every day', '毎日話せたら'], ['travel together', '一緒に旅行できたら'], ['stay longer', 'もっと長くいられたら']] },
    { re: /^(I was hoping we could )(.+?)([.!?]*)$/i, tip: 'ひかえめなお願い・誘い', alts: [['have dinner together', '一緒に夕食を'], ['talk tonight', '今夜話せたら'], ['go there together', '一緒に行けたら']] },
    { re: /^(Do you have time for )(.+?)(\?)$/i, tip: 'time for ＋名詞', alts: [['a quick call', 'ちょっと電話'], ['lunch tomorrow', '明日ランチ'], ['a short walk', 'ちょっと散歩']] },
    { re: /^(When can I )(.+?)(\?)$/i, tip: 'When can I ～?＝いつ〜できる？', alts: [['call you', '電話'], ['see you again', 'また会う'], ['meet your friends', '友達に会う']] },
    { re: /^(Can I )(.+?)(\?)$/i, tip: 'Can I ～?＝〜してもいい？（許可・お願い）', alts: [['call you tonight', '今夜電話して'], ['ask you something', 'ひとつ聞いて'], ['see you this weekend', '今週末会って']] },
    { re: /^(Let's )(.+?)([.!?]*)$/i, tip: 'Let\'s ＋動詞の原形', alts: [['take a walk', '散歩しよう'], ['try something new', '何か新しいことしよう'], ['meet halfway', '真ん中あたりで会おう']] },
    { re: /^(I'll miss you while )(.+?)([.!?]*)$/i, tip: 'while ＋文＝〜の間', alts: [['you\'re in Germany', 'ドイツにいる間'], ['you\'re busy', '忙しい間'], ['you\'re on your trip', '旅行中']] },
    { re: /^(Text me when )(.+?)([.!?]*)$/i, tip: 'when ＋文＝〜したら', alts: [['you get home', '家に着いたら'], ['you\'re free', '空いたら'], ['you wake up', '起きたら']] },
    { re: /^(Even )(.+?)( is fine[.!?]*)$/i, tip: 'Even ～ is fine＝〜だけでもいい', alts: [['a short call', '短い電話'], ['ten minutes', '10分'], ['a quick coffee', 'ちょっとお茶']] },
    { re: /^()(.+?)( is enough[.!?]*)$/i, tip: '～ is enough＝〜で十分', alts: [['A quick call', 'ちょっとの電話'], ['Just a photo', '写真だけ'], ['One emoji', '絵文字ひとつ']] },
    { re: /^(I'll come to )(.+?)([.!?]*)$/i, tip: 'come to ＋場所＝（相手のいる所へ）行く', alts: [['the station', '駅まで'], ['your hotel', 'ホテルまで'], ['your neighborhood', '近所まで']] },
    // ---- 時間・続いている気持ち ----
    { re: /^(It's been a while since )(.+?)([.!?]*)$/i, tip: 'since ＋過去の文＝〜してから久しぶり', alts: [['I talked to you', '話してから'], ['we went out', '出かけてから'], ['I had ramen', 'ラーメン食べてから']] },
    { re: /^(I've been looking forward to )(.+?)([.!?]*)$/i, tip: 'to のあとは「名詞」か「-ing」（to see ではなく to seeing）', alts: [['seeing you', '会うのを'], ['this trip', 'この旅行を'], ['December', '12月を']] },
    { re: /^(I've been thinking about )(.+?)([.!?]*)$/i, tip: 'have been ＋ -ing＝ずっと〜している', alts: [['you', 'あなたのこと'], ['what you said', '言ってくれたこと'], ['our next trip', '次の旅行']] },
    { re: /^(It's been )(.+?)([.!?]*)$/i, tip: 'It\'s been ＋様子＝ずっと〜だった', alts: [['a busy day', '忙しい1日'], ['so much fun', 'すごく楽しい'], ['a tough week', '大変な1週間']] },
    { re: /^(The week felt )(.+?)( without you[.!?]*)$/i, tip: 'felt ＋形容詞＝〜に感じた', alts: [['so long', 'すごく長く'], ['a little empty', 'ちょっと物足りなく'], ['quiet', '静かに']] },
    // ---- 本音を伝える・気づかい ----
    { re: /^(I'm not good at )(.+?)(, but.*|[.!?…]*)$/i, tip: 'at のあとは「名詞」か「-ing」', alts: [['cooking', '料理'], ['explaining things in English', '英語で説明すること'], ['waking up early', '早起き']] },
    { re: /^(I'm not asking you to )(.+?)([.!?]*)$/i, tip: 'ask 人 to ～＝人に〜してと頼む', alts: [['decide now', '今決めて'], ['give up anything', '何かをあきらめて'], ['agree with me', '賛成して']] },
    { re: /^(I'm not sure how to )(.+?)([.!?]*)$/i, tip: 'how to ～＝〜の仕方', alts: [['explain it', '説明の仕方'], ['answer that', '答え方'], ['get there', '行き方']] },
    { re: /^(I just wanted you to know )(.+?)([.!?]*)$/i, tip: 'want 人 to know ＋文＝〜を知っておいてほしい', alts: [['I\'m here for you', 'いつでもそばにいるって'], ['I\'m proud of you', '誇りに思ってるって'], ['I had fun', '楽しかったって']] },
    { re: /^(I should have )(.+?)([.!?]*)$/i, tip: 'should have ＋過去分詞＝〜すればよかった', alts: [['asked you first', '先に聞けば'], ['called you', '電話すれば'], ['listened more', 'もっと話を聞けば']] },
    { re: /^(I didn't mean )(.+?)([.!?]*)$/i, tip: 'mean to ～＝わざと〜する', alts: [['to hurt you', '傷つけるつもりは'], ['to be rude', '失礼なつもりは'], ['to make you wait', '待たせるつもりは']] },
    { re: /^(I'm sorry if )(.+?)([.!?]*)$/i, tip: 'I\'m sorry if ＋文＝もし〜だったらごめん', alts: [['I was too quiet', '静かすぎたら'], ['I said something strange', '変なこと言ったら'], ['I made you worry', '心配させたら']] },
    { re: /^(You can tell me )(.+?)([.!?]*)$/i, tip: 'tell me ＋何でも／いつでも', alts: [['anytime', 'いつでも'], ['if something is wrong', '何かあったら'], ['how you really feel', '本当の気持ちを']] },
    { re: /^(How do you feel about )(.+?)(\?)$/i, tip: 'feel about ＋名詞／-ing＝〜をどう思う？', alts: [['the plan', 'その計画'], ['living in Japan', '日本に住むこと'], ['trying it', 'やってみること']] },
    { re: /^(What made you )(.+?)(\?)$/i, tip: 'What made you ～?＝何があなたを〜させた？（理由・きっかけ）', alts: [['smile today', '今日笑顔になったこと'], ['choose Japan', '日本を選んだ理由'], ['laugh so much', 'そんなに笑った理由']] },
    { re: /^(Am I )(.+?)(\?)$/i, tip: 'Am I ～?＝私〜してる？（確認）', alts: [['speaking too fast', '早口すぎ'], ['bothering you', 'じゃましてる'], ['saying it right', '言い方合ってる']] },
    { re: /^(I feel like )(.+?)([.!?]*)$/i, tip: 'I feel like ＋文＝〜な気がする', alts: [['we\'ve met before', '前にも会ったみたい'], ['it\'s going to rain', '雨が降りそう'], ['I understand you better now', '前よりあなたが分かる']] },
    { re: /^(I'm happy just )(.+?)([.!?]*)$/i, tip: 'just ＋ -ing＝〜するだけで', alts: [['talking with you', '話してるだけで'], ['walking with you', '一緒に歩くだけで'], ['being here', 'ここにいるだけで']] },
    { re: /^(I really (?:like|enjoy) )(.+?)([.!?]*)$/i, tip: 'like／enjoy ＋名詞／-ing', alts: [['our walks', '一緒の散歩'], ['cooking with you', '一緒に料理するの'], ['your sense of humor', 'あなたのユーモア']] },
    // ---- 追加（第1週・第5週の残り） ----
    { re: /^(I had (?:such )?a great )(.+?)([.!?]*)$/i, tip: 'a great ＋名詞＝すごくいい〜', alts: [['day', '1日'], ['weekend', '週末'], ['time with you', 'あなたとの時間']] },
    { re: /^(I feel lucky to )(.+?)([.!?]*)$/i, tip: 'feel lucky to ～＝〜できて幸運だと思う', alts: [['know you', 'あなたと知り合えて'], ['have you in my life', 'あなたがいてくれて'], ['live here', 'ここに住めて']] },
    { re: /^(I can't wait (?:for |to ))(.+?)([.!?]*)$/i, tip: 'can\'t wait for ＋名詞／can\'t wait to ＋動詞', alts: [['the holidays', '休み'], ['our trip', '旅行'], ['the Christmas lights', 'イルミネーション']] },
    { re: /^(You look (?:really |so )?)(.+?)( today[.!?]*)$/i, tip: 'look ＋形容詞＝〜に見える', alts: [['happy', 'うれしそう'], ['great', 'すてき'], ['a little tired', 'ちょっと疲れてる']] },
    { re: /^(I'm in a (?:really )?)(.+?)( mood.*)$/i, tip: 'in a ＋形容詞＋ mood＝〜な気分', alts: [['great', '最高の'], ['bad', '悪い'], ['silly', 'ふざけたい']] },
    { re: /^(I was (?:a little |a bit |really |so )?)([a-z]+)(, to be honest[.!?]*|[.!?]*)$/i, tip: '気持ちの形容詞を変える（過去の気持ち）', alts: [['surprised', '驚いた'], ['nervous', '緊張した'], ['relieved', 'ほっとした']] },
    { re: /^(I don't want to pressure you, but )(.+?)([.!?]*)$/i, tip: '前置き（I don\'t want to ～, but）＋本音', alts: [['I\'d love to see you', '会いたいな'], ['I\'m a little curious', 'ちょっと気になってる'], ['I hope you can come', '来てくれたらうれしい']] },
    { re: /^(I don't want to )(.+?)([.!?]*)$/i, tip: 'I don\'t want to ＋動詞＝〜したくない', alts: [['rush you', '急かしたくない'], ['bother you', 'じゃましたくない'], ['make you worry', '心配させたくない']] },
    { re: /^(There's no )(.+?)([.!?]*)$/i, tip: 'There\'s no ＋名詞＝〜はない（〜しなくていい）', alts: [['need to apologize', '謝らなくていい'], ['pressure', 'プレッシャーなし'], ['right answer', '正解はない']] },
    { re: /^(I didn't say it )(.+?)([.!?]*)$/i, tip: 'say it ＋どんなふうに', alts: [['the right way', 'うまく'], ['kindly enough', '十分やさしく'], ['at the right time', 'いいタイミングで']] },
    { re: /^(What was the best )(.+?)(\?)$/i, tip: 'the best ＋名詞', alts: [['part of your trip', '旅行で一番よかったこと'], ['thing you ate', '一番おいしかったもの'], ['moment today', '今日一番の瞬間']] },
    { re: /^(Tell me )(.+?)([.!?]*)$/i, tip: 'Tell me ＋聞きたいこと', alts: [['about your day', '今日のこと'], ['what you think', 'どう思うか'], ['more about your family', '家族のことをもっと']] },
    { re: /^(That's )(.+?)([.!?]*)$/i, tip: 'That\'s ＋感想', alts: [['a great idea', 'いい考え'], ['so sweet', '優しいね'], ['amazing', 'すごい']] },
    { re: /^()(.+?)( makes me feel .+)$/i, tip: '主語（何が）を変える', alts: [['Your message', 'あなたのメッセージ'], ['A warm bath', '温かいお風呂'], ['Seeing you', '会うこと']] },
    { re: /^(I'm proud of )(.+?)([.!?]*)$/i, tip: 'proud of ＋人／こと', alts: [['you', 'あなたを'], ['myself', '自分を'], ['what we did', 'やったことを']] },
    { re: /^(I like )(.+?)( about you[.!?]*)$/i, tip: 'I like ～ about you＝あなたの〜なところが好き', alts: [['your smile', '笑顔'], ['your honesty', '正直さ'], ['how kind you are', '優しさ']] },
    { re: /^(I don't know )(.+?)([.!?]*)$/i, tip: 'what to ～／how to ～＝何を〜すれば／どう〜すれば', alts: [['what to say', '何て言えば'], ['where to go', 'どこに行けば'], ['how to explain it', 'どう説明すれば']] },
    { re: /^(I'm still )(.+?)([.!?]*)$/i, tip: 'still＝まだ（続いている）', alts: [['thinking about it', 'まだ考え中'], ['a bit tired', 'まだちょっと疲れてる'], ['learning', 'まだ勉強中']] },
    { re: /^(Maybe I'm )(.+?)([.!?]*)$/i, tip: 'Maybe I\'m ～＝〜かも（自分のこと）', alts: [['wrong', '間違ってる'], ['just tired', '疲れてるだけ'], ['too worried', '心配しすぎ']] },
    { re: /^(Take )(your time)([.!?]*)$/i, tip: 'Take ＋名詞', alts: [['a break', '休憩して'], ['care', '気をつけて'], ['it easy', '無理しないで']] },
    { re: /^(If you want to )(.+?)(, .+)$/i, tip: 'If you want to ～＝〜したくなったら', alts: [['vent', '愚痴を言いたく'], ['talk about it', 'そのことを話したく'], ['call me', '電話したく']] },
    { re: /^(We can )(.+?)([.!?]*)$/i, tip: 'We can ～＝〜できるよ（提案）', alts: [['take it slow', 'ゆっくりでいい'], ['meet halfway', '真ん中で会える'], ['talk tomorrow', '明日話せる']] },
    { re: /^()(Your feelings)( matter to me[.!?]*)$/i, tip: '主語を変える。matter＝大事である', alts: [['Your opinion', 'あなたの意見'], ['Your happiness', 'あなたの幸せ'], ['You', 'あなた']] },
    { re: /^(So what )(happened)(\?)$/i, tip: 'So what ～?＝それで何が〜？', alts: [['did you do', '何したの'], ['did she say', '彼女は何て'], ['are you going to do', 'どうするの']] },
    { re: /^(Hmm, how can I )(.+?)(\?)$/i, tip: '時間をかせぐ', alts: [['explain this', '説明すれば'], ['put it', '言えば'], ['say it simply', '簡単に言えば']] },
    // ---- 第1週の型（会話を止めない） ----
    { re: /^(Could you )(.+?)(\?)$/i, tip: 'Could you ～?＝〜してもらえる？（ていねい）', alts: [['say that again', 'もう一度言って'], ['write it down', '書いて'], ['show me', '見せて']] },
    { re: /^(What do you mean by )(.+?)(\?)$/i, tip: 'by のあとに分からなかった言葉', alts: [['"cozy"', '「cozy」って'], ['that', 'それって'], ['"later"', '「あとで」って']] },
    { re: /^((?:So you|Do you) mean )(.+?)(\?)$/i, tip: 'mean のあとに自分の理解を入れて確認', alts: [['tomorrow', '明日ってこと'], ['you\'re busy', '忙しいってこと'], ['we can go together', '一緒に行けるってこと']] },
    { re: /^(That sounds )(.+?)([.!?]*)$/i, tip: 'sounds ＋形容詞＝〜そうだね（あいづち）', alts: [['fun', '楽しそう'], ['delicious', 'おいしそう'], ['tough', '大変そう']] },
    { re: /^((?:Wait, )?let me )(.+?)([.!?]*)$/i, tip: 'Let me ＋動詞＝〜させて', alts: [['think about it', '考えさせて'], ['help you', '手伝わせて'], ['check my schedule', '予定を確認させて']] },
    { re: /^(Don't )(.+?)([.!?]*)$/i, tip: 'Don\'t ＋動詞＝〜しないで', alts: [['worry about it', '気にしないで'], ['work too hard', '頑張りすぎないで'], ['forget your umbrella', '傘を忘れないで']] },
    { re: /^(Are you )(.+?)(\?)$/i, tip: 'Are you ＋様子?', alts: [['free tonight', '今夜あいてる'], ['tired', '疲れてる'], ['hungry', 'お腹すいた']] },
    { re: /^(I want to )(.+?)([.!?]*)$/i, tip: 'I want to ＋動詞', alts: [['see you soon', '早く会いたい'], ['try that place', 'あの店に行ってみたい'], ['hear more about it', 'もっと聞きたい']] },
    { re: /^(I'd (?:like|love) to )(.+?)([.!?]*)$/i, tip: 'I\'d like to ～＝〜したい（ていねい）', alts: [['know more about you', 'あなたのことをもっと知りたい'], ['try German food', 'ドイツ料理を食べてみたい'], ['visit your hometown', 'あなたの地元に行きたい']] },
    { re: /^(I feel (?:a little |a bit |so |really )?)([a-z]+)([.!?]*)$/i, tip: '気持ちの形容詞を変える（a little でやわらかく）', alts: [['tired', '疲れてる'], ['nervous', '緊張してる'], ['excited', 'ワクワクしてる']] },
    { re: /^(I'm not )(.+?)([.!?]*)$/i, tip: 'I\'m not ＋様子＝〜じゃない', alts: [['sure', 'よく分からない'], ['ready yet', 'まだ準備できてない'], ['mad at all', '全然怒ってない']] },
    { re: /^(I'm (?:a little |a bit |so |really |kind of )?)([a-z]+)([.!?]*)$/i, tip: '気持ちの形容詞を変える（a little・so で強さも変わる）', alts: [['relieved', 'ほっとした'], ['exhausted', 'くたくた'], ['so excited', 'すごくワクワク']] },
    { re: /^(I'll )(.+?)([.!?]*)$/i, tip: 'I\'ll ＋動詞＝〜するね（その場で決めたこと）', alts: [['call you tonight', '今夜電話する'], ['text you later', 'あとで連絡する'], ['pick you up', '迎えに行く']] },
    // ---- 追加（第2〜6週のカードでよく出る型） ----
    { re: /^(I've been )(.+?)([.!?]*)$/i, tip: 'I\'ve been ＋様子＝最近ずっと〜（今まで続いている）', alts: [['really busy', 'すごく忙しかった'], ['doing well', '元気にしてた'], ['a little tired lately', '最近ちょっと疲れてる']] },
    { re: /^(I've never )(.+?)([.!?]*)$/i, tip: 'I\'ve never ＋過去分詞＝一度も〜したことがない', alts: [['been to Germany', 'ドイツに行った'], ['tried that', 'それを試した'], ['seen snow like this', 'こんな雪を見た']] },
    { re: /^(Have you ever )(.+?)(\?)$/i, tip: 'Have you ever ＋過去分詞?＝〜したことある？', alts: [['been to Kyoto', '京都に行った'], ['tried natto', '納豆を食べた'], ['seen Mt. Fuji', '富士山を見た']] },
    { re: /^(I thought it would )(.+?)([.!?]*)$/i, tip: 'I thought it would ～＝〜だろうと思った（would は過去から見た予想）', alts: [['be fun', '楽しいだろうと'], ['make you smile', '笑顔になってくれると'], ['rain today', '今日は雨だと']] },
    { re: /^(I thought )(.+?)([.!?]*)$/i, tip: 'I thought ＋文＝〜だと思った（思い込み・予想）', alts: [['you were busy', '忙しいと'], ['you\'d like it', '気に入ると'], ['it was tomorrow', '明日だと']] },
    { re: /^(You must have )(.+?)([.!?]*)$/i, tip: 'must have ＋過去分詞＝〜したに違いない（過去の推測）', alts: [['been so tired', 'すごく疲れたでしょう'], ['had a great time', '楽しかったんだね'], ['practiced a lot', 'たくさん練習したんだね']] },
    { re: /^(You must be )(.+?)([.!?]*)$/i, tip: 'must be ＋様子＝きっと〜でしょう（今の推測）', alts: [['so tired', 'すごく疲れてる'], ['excited', 'ワクワクしてる'], ['really busy', 'すごく忙しい']] },
    { re: /^(Was it as )(.+?)( as you expected\?)$/i, tip: 'as ～ as you expected＝思っていたくらい〜', alts: [['fun', '楽しかった'], ['busy', '忙しかった'], ['good', 'よかった']] },
    { re: /^(It was )(.+?)([.!?]*)$/i, tip: 'It was ＋感想＝〜だった', alts: [['so much fun', 'すごく楽しかった'], ['harder than I expected', '思ってたより大変'], ['really beautiful', 'すごくきれい']] },
    { re: /^(It's for )(.+?)([.!?]*)$/i, tip: 'It\'s for ＋人／目的＝〜のためのもの', alts: [['people who love sweets', '甘いもの好きな人のため'], ['my family', '家族へのもの'], ['our trip', '旅行用']] },
    { re: /^(How was )(.+?)(\?)$/i, tip: 'How was ＋名詞?＝〜はどうだった？', alts: [['your day', '今日'], ['the movie', '映画'], ['your trip', '旅行']] },
    { re: /^(Did you )(.+?)(\?)$/i, tip: 'Did you ＋動詞?＝〜した？', alts: [['sleep well', 'よく眠れた'], ['have lunch', 'お昼食べた'], ['get home safely', '無事に帰れた']] },
    { re: /^(Do you want to )(.+?)(\?)$/i, tip: 'Do you want to ～?＝〜しない？（気軽な誘い）', alts: [['grab dinner', 'ごはん行か'], ['take a walk', '散歩し'], ['watch a movie', '映画見']] },
    { re: /^(Would you like to )(.+?)(\?)$/i, tip: 'Would you like to ～?＝〜しませんか（ていねい）', alts: [['come with me', '一緒に来'], ['try some', '少し食べてみ'], ['sit here', 'ここに座り']] },
    { re: /^(How about )(.+?)(\?)$/i, tip: 'How about ＋名詞／-ing?＝〜はどう？', alts: [['ramen', 'ラーメン'], ['meeting at six', '6時に会うの'], ['this weekend', '今週末']] },
    { re: /^(I hope )(.+?)([.!?]*)$/i, tip: 'I hope ＋文＝〜だといいな', alts: [['you had a good day', 'いい1日だったら'], ['you feel better soon', '早くよくなると'], ['we can go together', '一緒に行けると']] },
    { re: /^(I'm sure )(.+?)([.!?]*)$/i, tip: 'I\'m sure ＋文＝きっと〜だよ', alts: [['you\'ll do great', 'うまくいく'], ['she\'ll love it', '彼女は気に入る'], ['it\'ll be fine', '大丈夫']] },
    { re: /^(We should )(.+?)([.!?]*)$/i, tip: 'We should ～＝〜しようよ（提案）', alts: [['go there together', '一緒に行こう'], ['try that café', 'あのカフェに行ってみよう'], ['do this again', 'またやろう']] },
    { re: /^(I used to )(.+?)([.!?]*)$/i, tip: 'used to ＋動詞＝前はよく〜した（今はしない）', alts: [['play soccer', 'サッカーをしてた'], ['live in Osaka', '大阪に住んでた'], ['hate vegetables', '野菜が嫌いだった']] },
    { re: /^(I wonder )(.+?)([.!?]*)$/i, tip: 'I wonder if／what ～＝〜かなあ', alts: [['if it\'ll snow', '雪が降るかな'], ['what you\'re doing now', '今何してるかな'], ['if she liked it', '気に入ったかな']] },
    { re: /^(I'd rather )(.+?)([.!?]*)$/i, tip: 'I\'d rather ～＝どちらかと言えば〜したい', alts: [['stay home tonight', '今夜は家にいたい'], ['walk', '歩きたい'], ['talk in person', '会って話したい']] },
    { re: /^(Is it okay if )(.+?)(\?)$/i, tip: 'Is it okay if ＋文?＝〜してもいい？', alts: [['I call you later', 'あとで電話して'], ['I bring a friend', '友達を連れて行って'], ['we leave early', '早めに出て']] },
    { re: /^(It's not )(.+?)([.!?]*)$/i, tip: 'It\'s not ～＝〜じゃない', alts: [['your fault', 'あなたのせい'], ['a big deal', 'たいしたこと'], ['that far', 'そんなに遠く']] },
    // ---- 第6週（気遣い・不安・すれ違い） ----
    { re: /^(I wasn't sure )(.+?)([.!?]*)$/i, tip: 'I wasn\'t sure ＋ how to／if ～＝〜か分からなかった', alts: [['what to say', '何て言えばいいか'], ['if you were busy', '忙しいかどうか'], ['how to ask you', 'どう聞けばいいか']] },
    { re: /^(I felt like )(.+?)([.!?]*)$/i, tip: 'I felt like ＋文＝〜な気がした（過去の気持ち）', alts: [['you were upset', '怒ってるみたいな'], ['I was bothering you', 'じゃましてるような'], ['I\'d known you for years', 'ずっと前から知ってるような']] },
    { re: /^(I didn't want to )(.+?)([.!?]*)$/i, tip: 'I didn\'t want to ＋動詞＝〜したくなかった', alts: [['bother you', 'じゃましたく'], ['make you worry', '心配させたく'], ['say it the wrong way', '変な言い方をしたく']] },
    { re: /^(I was (?:a little |a bit |really |so )?)([a-z]+)( about .+)$/i, tip: '気持ちの形容詞＋ about ～＝〜について…だった', alts: [['nervous', '緊張してた'], ['worried', '心配してた'], ['excited', 'ワクワクしてた']] },
    { re: /^(I guess )(.+?)([.!?]*)$/i, tip: 'I guess ＋文＝たぶん〜だと思う（やわらかく言う）', alts: [['I was just tired', '疲れてただけ'], ['you\'re right', 'あなたの言う通り'], ['I misunderstood', '誤解してた']] },
    { re: /^(I might have )(.+?)([.!?]*)$/i, tip: 'might have ＋過去分詞＝〜したかも（自信がない過去）', alts: [['misread your message', 'メッセージを読み違えた'], ['said it the wrong way', '言い方を間違えた'], ['forgotten to tell you', '言い忘れてた']] },
    { re: /^(Sorry, )(.+?)([.!?]*)$/i, tip: 'Sorry, ＋理由＝ごめん、〜', alts: [['I\'m running late', '遅れてる'], ['I missed your call', '電話に出られなかった'], ['I forgot to reply', '返信を忘れてた']] },
    { re: /^(It's (?:so |really )?difficult to )(.+?)([.!?]*)$/i, tip: 'It\'s difficult to ＋動詞＝〜するのは難しい', alts: [['explain in English', '英語で説明する'], ['say no', '断る'], ['choose just one', '1つだけ選ぶ']] },
    { re: /^(I (?:genuinely |really )?care about )(.+?)([.!?]*)$/i, tip: 'care about ＋人／こと＝〜を大切に思う', alts: [['your feelings', 'あなたの気持ちを'], ['us', '私たちのことを'], ['what you think', 'あなたの考えを']] },
    { re: /^(I (?:totally |completely )?get )(.+?)([.!?]*)$/i, tip: 'get＝分かる（understand の話し言葉）', alts: [['what you mean', '言いたいことが'], ['how you feel', '気持ちが'], ['why you said that', 'そう言った理由が']] },
    { re: /^(You can be )(.+?)( with me[.!?]*)$/i, tip: 'with me＝私の前では', alts: [['open', '隠さずに'], ['yourself', 'ありのままで'], ['direct', 'はっきり']] },
    { re: /^(Honestly, )(.+?)([.!?]*)$/i, tip: 'Honestly, ＋本音＝正直に言うと〜', alts: [['I\'m a little tired', 'ちょっと疲れてる'], ['I loved it', 'すごく気に入った'], ['I\'m not sure yet', 'まだ分からない']] },
    { re: /^(It's (?:totally |completely )?fine if )(.+?)([.!?]*)$/i, tip: 'It\'s fine if ＋文＝〜でも大丈夫', alts: [['you\'re late', '遅れても'], ['you can\'t come', '来られなくても'], ['you change your mind', '気が変わっても']] },
    { re: /^(Maybe )(another time)(\?)$/i, tip: 'Maybe ＋時？＝〜にしない？（やわらかい延期）', alts: [['next week', '来週'], ['this weekend', '今週末'], ['after work', '仕事のあと']] }
  ];

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(en) { return String(en || '').replace(/[’‘]/g, "'").trim(); }
  function find1(t) {
    for (var i = 0; i < F.length; i++) { var m = F[i].re.exec(t); if (m && m[2] && m[2].trim() && !/[.!?]\s/.test(m[2])) return { f: F[i], m: m, rest: '' }; }
    return null;
  }
  // 文全体で合わなければ、最初の1文だけで探す（2文のカード：Can I walk you home? I won't come in. など）
  function find(en) {
    var t = norm(en), r = find1(t);
    if (r) return r;
    var sp = /^(.+?[.!?])\s+(.+)$/.exec(t);
    if (sp) { r = find1(sp[1]); if (r) { r.rest = ' ' + sp[2]; return r; } }
    return null;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // 英文：型の部分（青・太字）と、入れ替える場所（黄色）に色分け
  function enHtml(en) {
    var r = find(en);
    if (!r) return esc(norm(en));
    var m = r.m;
    return '<span class="fr-fix">' + esc(m[1]) + '</span><span class="fr-slot">' + esc(m[2]) + '</span><span class="fr-fix">' + esc(m[3] || '') + '</span>' + (r.rest ? esc(r.rest) : '');
  }
  // 入れ替え例（同じ型で別のことを言う）
  function altsHtml(en) {
    var r = find(en);
    if (!r) return '';
    var m = r.m, own = m[2].toLowerCase();
    var alts = r.f.alts.filter(function (a) { return a[0].toLowerCase() !== own; }).slice(0, 3);
    return '<div class="fr-box"><div class="fr-head">🔁 <span class="fr-slot">黄色</span>の所を変えると、別のことが言える</div>' +
      (r.f.tip ? '<div class="fr-tip">💡 ' + esc(r.f.tip) + '</div>' : '') +
      alts.map(function (a) {
        var head = m[1]; if (!head) a = [cap(a[0]), a[1]];
        // 「so」「really」などが二重にならないように（You're so ＋ so sweet → You're so sweet）
        var INT = /(?:so|really|a little|a bit|kind of|incredibly) $/i;
        if (INT.test(head) && /^(?:so|really|a little|a bit|kind of|incredibly)\b/i.test(a[0])) head = head.replace(INT, '');
        return '<div class="fr-alt"><span class="fr-fix">' + esc(head) + '</span><span class="fr-slot">' + esc(a[0]) + '</span><span class="fr-fix">' + esc(m[3] || '') + '</span>' +
          '<button class="fr-say" type="button" data-frsay="' + esc(head + a[0] + (m[3] || '')) + '" aria-label="読み上げ">🔊</button><div class="fr-ja">' + esc(a[1]) + '</div></div>';
      }).join('') + '</div>';
  }
  // 見た目（どのページでも同じ）
  if (typeof document !== 'undefined' && !document.getElementById('frStyle')) {
    var st = document.createElement('style'); st.id = 'frStyle';
    st.textContent = '.fr-fix{color:#3730a3;font-weight:700}.fr-slot{background:#fef3c7;border-bottom:2px dashed #f59e0b;border-radius:4px;padding:0 2px}' +
      '.fr-box{background:#f8fafc;border:1px solid var(--border,#e2e8f0);border-radius:10px;padding:0.5rem 0.6rem;margin:0.6rem 0;text-align:left}' +
      '.fr-head{font-size:0.85rem;font-weight:700;margin-bottom:0.3rem}.fr-tip{font-size:0.8rem;color:#475569;margin-bottom:0.4rem}' +
      '.fr-alt{font-size:0.95rem;padding:0.3rem 0;border-top:1px dashed #e2e8f0}.fr-alt:first-of-type{border-top:none}.fr-ja{font-size:0.78rem;color:#64748b}' +
      '.fr-say{background:none;border:none;font-size:0.95rem;cursor:pointer;margin-left:4px;padding:0 2px}';
    (document.head || document.documentElement).appendChild(st);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-frsay]');
      if (b && window.EA && EA.speak) { e.preventDefault(); EA.speak(b.getAttribute('data-frsay'), 'en-US'); }
    });
  }
  window.FR = { FRAMES: F, find: find, enHtml: enHtml, altsHtml: altsHtml };
})();
