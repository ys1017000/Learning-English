/* 🛟 会話の立て直し（tatenaoshi.html）のお題
   会話で詰まったとき・聞き取れなかったとき・答えにくいときに、止まらずに会話を立て直す練習。
   1件 = [id, 種類, 相手の英語（なければ ''）, その日本語訳, やること（日本語）, [言い方の例], 💡ポイント]
   種類：stuck＝説明に詰まる、lost＝聞き取れない・意味がわからない、hard＝答えにくい質問
   ※ 相手の英文は、会話でよく聞きそうな言い方で作った例です */
window.TATE_TYPES = {
  stuck: { label: '😵 説明に詰まる', tip: 'うまく訳せない言葉は、まず「詰まった」と正直に言ってから、簡単な英語で説明します。' },
  lost: { label: '👂 聞き取れない・わからない', tip: 'わからないところだけを聞き返します。全部聞き返すより、相手も答えやすくなります。' },
  hard: { label: '🤔 答えにくい質問', tip: 'すぐ答えなくてOK。ひとことで時間をかせいでから、短く答えます。' }
};
window.TATE_FORMS = {
  stuck: [["I'm not sure how to say this in English, but…", '英語でどう言えばいいかわからないけど…'], ['How do I explain this…', 'どう説明しよう…'], ["It's kind of like…", '〜みたいな感じ'], ['Let me put it another way.', '言い方を変えるね']],
  lost: [['Sorry, what does "___" mean?', '「___」ってどういう意味？'], ['What do you mean by "___"?', '「___」ってどういうこと？'], ["Sorry, I didn't catch the last part.", '最後のところが聞き取れなかった'], ['You mean ___?', 'つまり___ってこと？']],
  hard: [["That's a big question.", '大きな質問だね'], ['Let me think…', 'ちょっと考えさせて'], ["Hmm, good question.", 'うーん、いい質問'], ["I'm not sure yet, but…", 'まだわからないけど…']]
};
window.TATE = [
  // 😵 説明に詰まる
  ['s01', 'stuck', '', '', '「もったいない」と言いたいけど、英語が出てこない。詰まったことを伝えてから、簡単な英語で説明しよう', ["I'm not sure how to say this in English, but it feels like a waste.", "There's a Japanese word for it. It means you feel bad when something useful is wasted."], '「waste（むだ）」という簡単な単語で十分伝わります。ぴったりの単語を探すより、意味を説明するほうが早いです。'],
  ['s02', 'stuck', '', '', '「空気を読む」を説明したい。ひとこと前置きしてから、どういうことか言ってみよう', ['How do I explain this… It means you understand what people want without them saying it.', "It's kind of like reading the mood of the room."], '「It means…」で説明を始めると、日本語の言葉を英語で説明する形が作りやすいです。'],
  ['s03', 'stuck', '', '', '食べる前の「いただきます」って何？と聞かれた。どういう言葉か説明しよう', ["It's something we say before eating. It's kind of like saying thank you for the food.", "It's hard to translate, but it's like a little thank you before a meal."], '「It\'s something we say when…」は、あいさつや決まり文句の説明にとても便利な形です。'],
  ['s04', 'stuck', '', '', '「お疲れさま」を説明したい。訳しにくいことを伝えてから、使う場面を言ってみよう', ["It's hard to translate. We say it to someone after work.", "It's like saying 'thanks for your hard work' or 'good job today.'"], '訳しにくい言葉は「いつ・だれに言うか」を説明すると、意味がぐっと伝わります。'],
  ['s05', 'stuck', '', '', '「なつかしい」がぴったり言えない。言い方を変えて説明しよう', ["Let me put it another way. It's that warm feeling when you remember the good old days.", 'It reminds me of when I was a kid.'], '「It reminds me of…（〜を思い出す）」は、なつかしい気持ちを伝える定番の形です。'],
  ['s06', 'stuck', '', '', '「微妙」と言いたい。良いでも悪いでもない感じを、簡単な英語で伝えよう', ["It's not bad, but it's not great either.", "Hmm, it's kind of so-so."], '「so-so」や「not bad, but…」でほとんどの「微妙」は伝わります。'],
  ['s07', 'stuck', 'Sorry, I don\'t really get it.', 'ごめん、よくわからないんだけど。', 'こちらの説明が伝わらなかった。あせらずに、言い方を変えてもう一度説明しよう', ['Okay, let me put it another way.', "Sorry, let me try again. It's like…"], '伝わらなかったのはよくあること。「Let me try again.」で何度でも言い直していいんです。'],
  ['s08', 'stuck', '', '', '言いたいことがまとまらない。考えながら話していることを伝えて、少し時間をもらおう', ['Give me a second. I want to say this right.', "I'm trying to find the right words."], '「I want to say this right.」は「ちゃんと伝えたい」という気持ちも伝わる、いい前置きです。'],
  // 👂 聞き取れない・わからない
  ['l01', 'lost', "We should totally grab a bite before the show.", 'ショーの前に何かさっと食べようよ。', '「grab a bite」の意味がわからなかった。その部分だけ聞き返そう', ['Sorry, what does "grab a bite" mean?', 'Grab a bite? You mean get something to eat?'], 'わからない言葉をそのままくり返すだけでも、相手は「そこがわからないんだな」と気づいてくれます。'],
  ['l02', 'lost', "I'm kind of on the fence about it.", 'それ、ちょっと迷ってるんだよね。', '「on the fence」がわからなかった。どういう意味か聞こう', ['On the fence? What do you mean?', 'Sorry, what does "on the fence" mean?'], '「You mean…?」で自分の予想を言ってみるのもOK。合っていればそのまま会話が続きます。'],
  ['l03', 'lost', "Yeah, so I was thinking we could head over to the station first and then figure out lunch on the way?", 'それでさ、先に駅に行って、お昼は途中で決めるのはどうかなって。', '後半が速くて聞き取れなかった。聞き取れなかった部分だけ、もう一度言ってもらおう', ["Sorry, I didn't catch the last part.", 'So we go to the station first, and then…?'], '聞き取れたところまで言って「and then…?」で止めると、相手は続きだけ言い直してくれます。'],
  ['l04', 'lost', "It's a bit of a long shot, but do you wanna try that place?", 'ダメもとだけど、あのお店行ってみる？', '「a long shot」がわからなかった。意味を聞こう', ['A long shot? Sorry, I\'m not sure what that means.', 'What do you mean by "a long shot"?'], '「I\'m not sure what that means.」は、知らないことを正直に、でもやわらかく伝えられます。'],
  ['l05', 'lost', "Honestly, I'm totally beat.", '正直、もうくたくた。', '「beat」の意味が自信ない。予想を言って確かめよう', ['Beat? You mean tired?', 'Oh, beat? Like, really tired?'], '予想があるときは「You mean…?」で確かめるのがいちばん自然です。'],
  ['l06', 'lost', "Let's just play it by ear.", 'その場で決めようよ。', '「play it by ear」がわからなかった。どういうことか聞こう', ['Play it by ear? What do you mean by that?', 'Sorry, what does that mean?'], 'イディオムは知らなくて当然。聞けば、たいてい楽しそうに説明してくれます。'],
  ['l07', 'lost', "Oops, my bad. I totally spaced.", 'あ、ごめん。すっかり忘れてた。', '「spaced」がわからなかった。予想を言って確かめよう', ['Spaced? Do you mean you forgot?', 'Sorry, what does "spaced" mean?'], '話の流れから意味を予想して確かめると、相手も「そうそう！」と返しやすくなります。'],
  // 🤔 答えにくい質問
  ['q01', 'hard', 'What do you think about marriage?', '結婚についてどう思う？', '大きな質問。ひとことで時間をかせいでから、短く答えよう', ["That's a big question. Let me think… I think it's about finding the right person.", "Hmm, good question. I think it's important, but there's no rush."], '「That\'s a big question.」と言うだけで、考える時間ができます。答えは1文で十分。'],
  ['q02', 'hard', 'Why do you want to learn English?', 'どうして英語を勉強したいの？', '理由をきかれた。少し考えるひとことを入れてから、短く答えよう', ['Hmm, good question. Mainly because I want to talk with people from other countries.', 'I want to talk more freely, without a translator.'], '「Mainly because…（主に〜だから）」は、理由をひとつにしぼって答えるのに便利です。'],
  ['q03', 'hard', "What's your biggest dream?", 'いちばん大きな夢は何？', 'すぐには答えにくい。時間をかせいでから答えよう', ["Oh, that's a tough one. Give me a second… I'd love to travel more.", 'Hmm, let me think… Maybe to live somewhere by the sea someday.'], '「That\'s a tough one.」は「むずかしいね」。笑顔で言えば、会話の雰囲気もやわらかくなります。'],
  ['q04', 'hard', 'Do you think you\'ll ever live abroad?', 'いつか海外に住むと思う？', 'まだ決めていないこと。「まだわからない」と言いつつ、少し気持ちを伝えよう', ["Hmm, I'm not sure yet. Maybe, if the timing is right.", "I've thought about it. It depends on a lot of things."], '「It depends on…（〜による）」は、決めていないことを正直に答えるときの定番です。'],
  ['q05', 'hard', 'What do you like most about yourself?', '自分のいちばん好きなところは？', '照れくさい質問。笑ってひとこと入れてから、短く答えよう', ["Ha, that's hard to answer! Maybe that I'm patient?", "Hmm… I guess I'm a good listener."], '最後を「?」で上げると、照れている感じが自然に出せます。'],
  ['q06', 'hard', 'Are you happy with your life right now?', '今の生活に満足してる？', '少しまじめな質問。考えるひとことを入れてから、正直に短く答えよう', ["Hmm, mostly, yes. There are ups and downs, but I'm doing okay.", "That's a big question. I'd say I'm happy, but I want to grow more."], '「ups and downs（いいときも悪いときも）」は、まじめな質問をやわらかく返せる言い方です。'],
  ['q07', 'hard', 'What do people in Japan think about foreigners?', '日本の人は外国人のことをどう思ってるの？', '人によってちがう質問。一般化しすぎないように答えよう', ['It depends on the person, but most people are curious and a little shy.', "That's hard to say for everyone. I think many people want to talk, but they're nervous about English."], '「It depends on the person, but…」で始めると、決めつけずに自分の考えを言えます。']
];
