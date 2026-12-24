/* 心をつなぐ英語表現 - 共通スクリプト */
(function () {
  "use strict";
  const BASE_PHRASES = [
      ["恋人・パートナーへの思いやり", "I'm always on your side.", "私はどんな時もあなたの味方だよ。"],
      ["恋人・パートナーへの思いやり", "Take your time, there's no rush.", "焦らなくていいから、あなたのペースで大丈夫だよ。"],
      ["恋人・パートナーへの思いやり", "Thank you for being you.", "そのままのあなたでいてくれてありがとう。"],
      ["恋人・パートナーへの思いやり", "How was your day? I'm here if you want to talk.", "今日はどんな一日だった？ 話したいことがあったらいつでも聞くよ。"],
      ["恋人・パートナーへの思いやり", "You don't have to carry it all by yourself.", "一人で全部抱え込まなくていいんだよ。"],
      ["恋人・パートナーへの思いやり", "You did your best today. Get some good rest.", "今日も一日本当によくがんばったね。ゆっくり休んでね。"],
      ["愛情・絆を深める表現", "I'm so grateful to have you in my life.", "あなたがいてくれて、心から感謝してるよ。"],
      ["愛情・絆を深める表現", "I feel safest when I'm with you.", "あなたと一緒にいる時が一番安心できるよ。"],
      ["愛情・絆を深める表現", "You make every ordinary day feel special.", "あなたといると、何気ない毎日が特別な日になるよ。"],
      ["愛情・絆を深める表現", "I love how we can just be ourselves together.", "お互い素のままでいられる関係がすごく愛おしいよ。"],
      ["愛情・絆を深める表現", "Text me when you get home so I know you're safe.", "無事に着いたか心配だから、家に着いたらLINEしてね。"],
      ["would / could 恋人同士の会話", "Would you like to stay in and relax tonight?", "今夜はお家でまったり過ごさない？"],
      ["would / could 恋人同士の会話", "I would do anything to make you feel better.", "あなたの気持ちが少しでも楽になるなら、何でもするよ。"],
      ["would / could 恋人同士の会話", "Could I get a hug?", "ぎゅーってハグしてもいい？"],
      ["would / could 恋人同士の会話", "Would you mind if I held your hand?", "手を繋いでもいいかな？"],
      ["would / could 恋人同士の会話", "Could you let me know if you need anything?", "何か必要なものがあったら教えてくれる？"],
      ["would / could 恋人同士の会話", "Where would you like to go on our next day off?", "次の休みはどこにお出かけしたい？"],
      ["単語 (単体)", "affection", "愛情、慈しみ"],
      ["単語 (単体)", "intimacy", "親密さ、親交"],
      ["単語 (単体)", "devotion", "献身、深い愛情"],
      ["単語 (単体)", "comfort", "慰め、心地よさ"],
      ["単語 (単体)", "cherish", "大事にする、心に抱く"],
      ["単語 (単体)", "trust", "信頼、信用"],
      ["単語 (単体)", "passion", "情熱、熱中"],
      ["単語 (単体)", "warmth", "温かみ、思いやり"],
      ["熟語 (イディオム)", "back someone up", "（人を）バックアップする、支持する"],
      ["熟語 (イディオム)", "open up", "心を開く、本音を話す"],
      ["熟語 (イディオム)", "lean on", "（人に）頼る、寄りかかる"],
      ["熟語 (イディオム)", "count on", "〜を当てにする、頼りにする"],
      ["熟語 (イディオム)", "get along", "仲良くやっていく"],
      ["熟語 (イディオム)", "fall for", "〜に夢中になる、惚れ込む"],
      ["熟語 (イディオム)", "cuddle up", "寄り添う、抱き合う"],
      ["熟語 (イディオム)", "cheer up", "元気を出す、励ます"],
      ["単語・熟語 (形容詞＋名詞)", "strong coffee", "濃いコーヒー"],
      ["単語・熟語 (形容詞＋名詞)", "difficult decision", "難しい決断"],
      ["単語・熟語 (形容詞＋名詞)", "heavy rain", "激しい雨"],
      ["単語・熟語 (形容詞＋名詞)", "bright idea", "素晴らしい閃き・グッドアイデア"],
      ["単語・熟語 (形容詞＋名詞)", "golden opportunity", "絶好の機会・チャンス"],
      ["単語・熟語 (副詞＋動詞)", "clearly understand", "明確に理解する"],
      ["単語・熟語 (副詞＋動詞)", "deeply regret", "深く後悔する"],
      ["単語・熟語 (副詞＋動詞)", "strongly recommend", "強くお勧めする"],
      ["単語・熟語 (副詞＋動詞)", "sincerely hope", "心から願う"],
      ["友達・カジュアル雑談", "What have you been up to?", "最近どう過ごしてた？"],
      ["友達・カジュアル雑談", "We should totally hang out this weekend!", "今週末、絶対遊びに行こうよ！"],
      ["友達・カジュアル雑談", "That's hilarious!", "それ超ウケる／めちゃくちゃ面白いね！"],
      ["友達・カジュアル雑談", "Let me know when you're free.", "手が空いたら教えてね。"],
      ["共感する・寄り添う", "I understand how you feel.", "あなたの気持ち、すごくよく分かるよ。"],
      ["共感する・寄り添う", "That must have been really hard.", "それは本当につらかったね。"],
      ["共感する・寄り添う", "I'd feel the same way if I were in your shoes.", "もし私があなたの立場でも、きっと同じように感じると思う。"],
      ["励ます・応援する", "Don't be so hard on yourself.", "自分を責めすぎないでね。"],
      ["励ます・応援する", "Take all the time you need.", "焦らず、必要なだけ時間をかけてね。"],
      ["文法・文型", "I've been busy this week.", "今週はバタバタしていて忙しかったよ。（応用: I've been busy with work lately. 最近仕事で忙しいんだ）"],
      ["文法・文型", "I'm glad you got to relax today.", "今日はゆっくりできたみたいでよかった。"],
      ["文法・文型", "I got to talk to her today.", "今日は彼女と話すことができた。（get to + 動詞：〜する機会がある／〜できる）"],
      ["文法・文型", "I got my leg hair removed.", "脚の脱毛をしてもらった。（get + 目的語 + 過去分詞：施術や修理などを受ける）"],
      ["会話フレーズ", "No worries about the late reply!", "返信が遅くなったことは気にしないでね！"],
      ["会話フレーズ", "I hope you can get some rest.", "少しでも休めるといいね。（Make sure to take breaks. などのニュアンス）"],
      ["会話フレーズ", "I'm looking forward to Sunday.", "日曜日を楽しみにしているよ。（look forward to の後は名詞・動名詞）"],
      ["会話フレーズ", "Which burger place should we go to?", "ハンバーガー屋さんはどこにする？"],
      ["会話フレーズ", "One of your favorites?", "あなたのお気に入りのひとつ？（会話中の省略表現）"],
      ["会話フレーズ", "I'm going out for drinks with my coworkers on Friday.", "金曜日に同僚と飲みに行くんだ。（go out for drinks with someone）"],
      ["会話フレーズ", "No, sorry, I didn't mean that. That was a poor choice of words.", "いや、ごめん、そういう意味じゃなくて。言い方が悪かったね。"],
      ["語彙・コロケーション", "I've been doing a lot of overtime this week.", "今週は残業がかなり多いんだ。（overtime: 残業）"],
      ["語彙・コロケーション", "renew my driver's license", "運転免許を更新する"],
      ["語彙・コロケーション", "work on my presentation", "プレゼンの準備に取り組む（work on ～：～に取り組む）", "I'm working on my presentation tonight."],
      ["語彙・コロケーション", "take a break", "休憩する（take a break：休憩を取る）", "Let's take a break for a minute."],
      ["語彙・コロケーション", "take breaks regularly", "こまめに休憩を取る（take breaks：何度も休憩する）", "Try to take breaks regularly while you work."],
      ["語彙・コロケーション", "cheer someone on", "（人を）応援する（cheer someone on）", "I'll be cheering you on all the way."],
      ["語彙・コロケーション", "look for some cafes", "カフェを探す（look for ～：～を探す）", "We're looking for some cafes nearby."],
      ["語彙・コロケーション", "Let me know.", "教えてね。（let me know：私に知らせてね）", "Just let me know when you're ready."],
      ["語彙・コロケーション", "anything you'd like to eat", "食べたいものなんでも（anything you'd like：あなたが～したいもの）", "Is there anything you'd like to eat tonight?"],
      ["文法・表現パターン", "Let's meet in Shibuya.", "渋谷で会おう。（Let's meet in ～：～で会おう）"],
      ["文法・表現パターン", "I'll look for some cafes.", "これからカフェを探すね。（I'll + 動詞：これから～するね）"],
      ["文法・表現パターン", "Let me know if you'd like anything.", "何かほしいものがあったら教えてね。（Let me know if ～：もし～なら教えてね）"],
      ["文法・表現パターン", "I hope you're getting some breaks.", "ちゃんと休憩できてるといいな。（I hope you're ～ing：今～しているといいな）"],
      ["文法・表現パターン", "while working on your presentation", "プレゼンの準備をしている間に（while + ～ing：～している間に）"],
      ["実践フレーズ", "I hope you're getting some breaks while working on your presentation.", "プレゼンの準備中も、ちゃんと休憩できてるといいな。"],
      ["実践フレーズ", "I'll look for some restaurants and cafes.", "レストランやカフェを探してみるね。"],
      ["実践フレーズ", "Let me know if there's anything you'd like to eat!", "何か食べたいものがあったら教えてね！"],
      ["実践フレーズ", "Good luck with your presentation!", "プレゼン頑張ってね！（Good luck with ～：～がうまくいくといいね）"],
      ["文法・表現パターン", "I should've called you last night.", "昨日の夜、電話すればよかった。（should've + 過去分詞：〜すべきだったのに／後悔）", "I should've called you. I'm sorry."],
      ["文法・表現パターン", "I shouldn't have said that.", "あんなこと、言わなければよかった。（shouldn't have + 過去分詞：〜しなければよかった）", "I shouldn't have said that. I'm sorry."],
      ["文法・表現パターン", "I could've helped you. I had time.", "手伝えたのに。時間はあったんだ。（could've + 過去分詞：〜できたのに）", "I could've picked you up if you had told me."],
      ["文法・表現パターン", "I would've gone if I had known.", "知っていたら行ったのに。（would've + 過去分詞：〜しただろう／もしもの想像）", "If it hadn't rained, the game would've started."],
      ["文法・表現パターン", "I would've loved to come.", "行きたかったな。（would've loved to ～：〜したかったのに／残念）", "I would've loved to come, but I had to work."],
      ["文法・表現パターン", "I must've left it at home.", "家に忘れてきたに違いない。（must've + 過去分詞：〜したに違いない／確信）", "She must've loved the gift."],
      ["文法・表現パターン", "He could've been stuck in traffic.", "渋滞にはまっていたのかも。（could've + 過去分詞：〜だった可能性もある／推測）", "He must've had too much to drink last night."],
      ["文法・表現パターン", "I wish I had known.", "知っていたらよかったのに。（I wish I had + 過去分詞：〜だったらよかった）", "I wish I had told you earlier."],
      ["会話フレーズ", "I can't make it.", "行けそうにない。（参加できない／都合がつかないときに）", "Sorry, I can't make it tonight."],
      ["語彙・コロケーション", "two more assignments", "さらに2つの課題（two more ～：あと2つの～）", "I still have two more assignments."],
      ["会話フレーズ", "It's getting a little bit much.", "ちょっと手いっぱいになってきた。（やることや気持ちが多すぎるときに）", "Work is getting a little bit much."],
      ["文法・表現パターン", "I'll keep working on it.", "引き続き取り組むね。（keep working on ～：～に引き続き取り組む）", "I'll keep working on my English."],
      ["単語 (単体)", "otherwise", "そうしないと、さもないと", "Let's go now. Otherwise, we'll be late."],
      ["文法・表現パターン", "I would have liked to come.", "行きたかったんだけどね。（I would have liked to ～：～したかったんだけどね）", "I would have liked to see you this weekend."],
      // ---- 文法ノート「I thought ... would be ... to ～」（2026-11-06） ----
      ["文法・表現パターン", "I thought it would be hard to get used to life in Japan.", "日本の生活に慣れるのは大変だと思っていた。（I thought it would be ＋ 形容詞 ＋ to ～：～するのは…だろうと思っていた）"],
      ["文法・表現パターン", "I thought French would be hard to learn.", "フランス語は覚えるのが難しいと思ってた。（hard to learn のあとに it を付けない）"],
      ["文法・表現パターン", "I thought it would be scary, but it was really fun.", "怖いと思ってたけど、すごく楽しかった。（予想とのギャップ）"],
      ["文法・表現パターン", "I thought it would be stressful to talk in English, but I'm fine with you.", "英語で話すのは緊張すると思ってたけど、あなたとだと平気。"],
      ["文法・表現パターン", "I thought it would be hard to talk about, but I'm glad we did.", "話しにくいと思ってたけど、話せてよかった。（talk about のあとに it を付けない）"],
      ["文法・表現パターン", "I didn't think it would be this fun.", "こんなに楽しいとは思わなかった。（I didn't think ～ would：～とは思わなかった）"],
      ["文法・表現パターン", "I didn't think you would remember my birthday.", "誕生日を覚えててくれるなんて思わなかった。"],
      ["文法・表現パターン", "It was easier than I thought.", "思ったより簡単だった。（比較級 ＋ than I thought：思ったより～）"],
      // ---- 文法ノート「比較級」「頻度」（2026-11-06） ----
      ["文法・表現パターン", "This place is cheaper than the one near the station.", "ここ、駅の近くの店より安いね。（短い形容詞 ＋ -er ＋ than）"],
      ["文法・表現パターン", "This restaurant is more expensive than I expected.", "このレストラン、思ってたより高い。（長い形容詞は more ～）"],
      ["文法・表現パターン", "I feel much better today.", "今日はだいぶ良くなった。（good / well → better）"],
      ["文法・表現パターン", "I like summer better than winter.", "冬より夏の方が好き。（like A better than B）"],
      ["文法・表現パターン", "Your English is much better than my French.", "あなたの英語は、私のフランス語よりずっと上手。（much ＋ 比較級）"],
      ["文法・表現パターン", "It's getting colder and colder.", "だんだん寒くなってきたね。（比較級 and 比較級）"],
      ["文法・表現パターン", "The view here is more beautiful than the one at the temple.", "ここからの景色の方が、お寺からの景色より綺麗。"],
      ["文法・表現パターン", "This cafe isn't as crowded as that one.", "このカフェは、あっちほど混んでない。（not as ～ as：～ほど…ではない）"],
      ["文法・表現パターン", "I usually cook at home on weekdays.", "平日はたいてい家で料理する。（usually：たいてい）"],
      ["文法・表現パターン", "I rarely eat breakfast.", "朝ごはんはめったに食べない。（rarely：めったに〜ない）"],
      ["文法・表現パターン", "I'm usually busy on weekdays.", "平日はたいてい忙しい。（be動詞のあとに頻度の副詞）"],
      ["文法・表現パターン", "I go to the gym twice a week.", "週に2回ジムに行く。（twice：2回）"],
      ["文法・表現パターン", "How often do you talk to your family?", "家族とはどのくらいの頻度で話す？（How often：どのくらいの頻度で）"],
      ["文法・表現パターン", "I sometimes watch French movies.", "ときどきフランスの映画を見る。（sometimes：ときどき）"],
      ["文法・表現パターン", "I never eat spicy food.", "辛いものは全然食べない。（never だけで否定）"],
      ["文法・表現パターン", "Let's go out together every weekend.", "毎週末、一緒に出かけようね。（every ＋ 単数名詞）"],
      // ---- 文法ノート「頻度」その他の言い方・barely（2026-11-06） ----
      ["文法・表現パターン", "I hardly ever eat out.", "外食はほとんどしない。（hardly ever：めったに〜ない）"],
      ["文法・表現パターン", "I barely slept last night.", "昨日はほとんど寝てない。（barely：量が少ない）"],
      ["文法・表現パターン", "I barely made the train.", "ぎりぎり電車に間に合った。（barely：かろうじて）"],
      ["文法・表現パターン", "We text each other all the time.", "しょっちゅうメッセージを送り合ってるね。（all the time：しょっちゅう）"],
      ["文法・表現パターン", "I go to the movies alone once in a while.", "たまに、一人で映画を見に行く。（once in a while：たまに）"],
      ["文法・表現パターン", "I could barely hear you.", "ほとんど聞こえなかった。（could barely：ほとんど〜できなかった）"],
      // ---- 文法ノート「現在完了」「過去完了」「hope / wish」（2026-11-07） ----
      ["文法・表現パターン", "I've never been to France.", "フランスには行ったことがない。（have been to：行ったことがある）"],
      ["文法・表現パターン", "I've just finished work.", "ちょうど仕事が終わったところ。（have just ＋ 過去分詞）"],
      ["文法・表現パターン", "Have you ever tried natto?", "納豆、食べたことある？（Have you ever ～?：〜したことある？）"],
      ["文法・表現パターン", "I've lived in Tokyo for five years.", "東京に5年住んでいる。（for ＋ 期間）"],
      ["文法・表現パターン", "She has lived in Japan since last April.", "彼女は去年の4月から日本に住んでいる。（since ＋ 始まった時点）"],
      ["文法・表現パターン", "I saw the movie yesterday.", "その映画、昨日見たよ。（yesterday があるので過去形）"],
      ["文法・表現パターン", "I haven't had dinner yet.", "まだ夕ごはん食べてない。（not ～ yet：まだ〜していない）"],
      ["文法・表現パターン", "I've been thinking about you a lot lately.", "最近ずっとあなたのことを考えてた。（have been ＋ ～ing）"],
      ["文法・表現パターン", "When I got to the station, the train had already left.", "駅に着いたとき、電車はもう出てしまっていた。（had ＋ 過去分詞）"],
      ["文法・表現パターン", "I had never eaten sushi before I came to Japan.", "日本に来るまで、お寿司を食べたことがなかった。（had never ＋ 過去分詞）"],
      ["文法・表現パターン", "Sorry, I'd forgotten about it.", "ごめん、すっかり忘れてた。（I'd ＝ I had）"],
      ["文法・表現パターン", "If I had known, I would've come earlier.", "知っていたら、もっと早く来たのに。（If I had ＋ 過去分詞）"],
      ["文法・表現パターン", "I hadn't realized it was so late.", "こんなに遅いって気づかなかった。（hadn't realized）"],
      ["文法・表現パターン", "We had known each other for a year before we started dating.", "付き合う前に、1年知り合いだった。（had ＋ 過去分詞 ＋ for）"],
      ["文法・表現パターン", "When I got home, she had already gone to bed.", "家に帰ったとき、彼女はもう寝ていた。（had already ＋ 過去分詞）"],
      ["文法・表現パターン", "The train has left! Let's wait for the next one.", "電車、もう出ちゃった！次のを待とう。（今の話は現在完了）"],
      ["文法・表現パターン", "I hope so!", "そうだといいね！（so＝相手が言った内容）"],
      ["文法・表現パターン", "I hope not.", "そうならないといいな。（I don't hope so. は ×）"],
      ["文法・表現パターン", "I hope so too.", "私もそう願ってる。（too は文末）"],
      ["文法・表現パターン", "I hope you feel better soon.", "早く良くなるといいな。（I hope ＋ 現在形）"],
      ["文法・表現パターン", "I wish you were here.", "あなたがここにいたらいいのに。（I wish ＋ 過去形：無理だけど）"],
      ["文法・表現パターン", "I hope we can go to France together someday.", "いつか一緒にフランスに行けたらいいな。（hope：実現しそうな願い）"],
      ["文法・表現パターン", "I wish I could see you today.", "今日会えたらいいのに。（会えないと分かっている）"],
      ["文法・表現パターン", "I'm hoping we can meet next week.", "来週会えたらいいなと思ってる。（控えめな期待）"],
      ["文法・表現パターン", "Fingers crossed for your presentation!", "プレゼン、うまくいくように祈ってる！"],
      ["文法・表現パターン", "I hope you have a great day!", "素敵な一日になりますように！"],
      ["文法・表現パターン", "I wish you the best of luck.", "幸運を祈ってるよ。（I wish you ＋ 名詞）"],
      ["文法・表現パターン", "I'm sure it will.", "きっとそうなるよ。"],
      ["文法・表現パターン", "Let's hope so.", "そうだといいね。（二人で一緒に願う）"],
      // ---- 文法ノート「get ＋ 形容詞」（2026-11-07） ----
      ["文法・表現パターン", "I'm getting hungry. Let's eat something.", "お腹すいてきた。何か食べよう。（be getting ＋ 形容詞：〜になってきた）"],
      ["文法・表現パターン", "It's getting late. I should go home.", "遅くなってきた。そろそろ帰らなきゃ。（It's getting ＋ 形容詞）"],
      ["文法・表現パターン", "Your English is getting better.", "英語、上手になってきてるね。（get better：良くなる）"],
      ["文法・表現パターン", "Please don't get upset. I just want to talk.", "気を悪くしないでね。ただ話したいだけなの。（get upset）"],
      ["文法・表現パターン", "I always get nervous before I meet your friends.", "あなたの友達に会う前は、いつも緊張しちゃう。（get nervous）"],
      ["文法・表現パターン", "I get lonely when I don't hear from you.", "連絡がないと寂しくなる。（get lonely）"],
      ["文法・表現パターン", "The movie was long, so I got bored.", "映画が長くて、退屈しちゃった。（get bored：人が退屈する）"],
      ["文法・表現パターン", "I got lost on my way to the cafe.", "カフェに行く途中で道に迷った。（get lost）"],
      ["文法・表現パターン", "I'm getting used to life in Japan.", "日本の生活に慣れてきた。（get used to ～：〜に慣れる）"],
      ["文法・表現パターン", "I'm getting ready. I'll be there in 10 minutes.", "今準備中。10分で行くね。（get ready：準備する）"],
      // ---- 文法ノート「There has / have been」（2026-11-07） ----
      ["文法・表現パターン", "There has been a lot of rain this week.", "今週は雨が多いね。（There has been ＋ 数えられない名詞）"],
      ["文法・表現パターン", "There have been some changes at my work.", "職場でいくつか変化があったんだ。（There have been ＋ 複数）"],
      ["文法・表現パターン", "Has there been any news?", "何か知らせはあった？（Has there been ～?）"],
      ["文法・表現パターン", "There have been a lot of tourists in Kyoto lately.", "最近、京都は観光客が多いね。（lately：最近）"],
      ["文法・表現パターン", "There was an accident near the station yesterday.", "昨日、駅の近くで事故があった。（yesterday があるので過去形）"],
      ["文法・表現パターン", "I think there's been a misunderstanding.", "誤解があったみたい。（there's been ＝ there has been）"],
      ["文法・表現パターン", "There haven't been any problems so far.", "今のところ、問題は何もないよ。（so far：今のところ）"],
      ["文法・表現パターン", "There has never been a day I didn't think about you.", "あなたのことを考えなかった日は一日もないよ。"],
      ["文法・表現パターン", "There's been a change of plans.", "予定が変わったんだ。（決まり文句）"],
      // ---- 文法ノート「リンキング（音のつながり）」（2026-11-08） ----
      ["音のつながり（リンキング）", "Check it out!", "見てみて！（チェキラウ：子音＋母音がつながる）"],
      ["音のつながり（リンキング）", "Can I ask you something?", "ちょっと聞いてもいい？（キャナイ・アスキュー）"],
      ["音のつながり（リンキング）", "I'll pick you up at the station.", "駅まで迎えに行くね。（ピッキュアップ）"],
      ["音のつながり（リンキング）", "Did you eat yet?", "もう食べた？（ディジュ：d＋you → ジュ）"],
      ["音のつながり（リンキング）", "Nice to meet you.", "はじめまして。（ミーチュ：t＋you → チュ）"],
      ["音のつながり（リンキング）", "What do you want to do today?", "今日何したい？（ワダヤ ワナ ドゥ）"],
      ["音のつながり（リンキング）", "Let me think.", "ちょっと考えさせて。（レミスィンク）"],
      ["音のつながり（リンキング）", "See you next time!", "また次回ね！（ネクスタイム：前の t が消える）"],
      ["音のつながり（リンキング）", "I have a lot of things to do.", "やることがたくさんある。（アラロヴ）"],
      ["音のつながり（リンキング）", "Can you pass me the salt and pepper?", "塩とこしょう取ってくれる？（ソルトゥンペッパー）"],
      // ---- 文法ノート「よくある小さなミス」（2026-11-09） ----
      ["文法・表現パターン", "I played \"Over the Rainbow\" today.", "今日「虹の彼方に」を弾いた。（過去形・曲名に the を付けない）"],
      ["文法・表現パターン", "My favorite song is \"Let It Be\".", "好きな曲は「レット・イット・ビー」。（曲名に the を付けない）"],
      ["文法・表現パターン", "I still can't play it very well.", "まだうまく弾けない。（still は can't の前）"],
      ["文法・表現パターン", "Thank you for asking.", "聞いてくれてありがとう。（自然な英語）"],
      ["文法・表現パターン", "I like this song, but I can't sing it.", "この曲好きだけど、歌えない。（目的語 it を忘れない）"],
      ["文法・表現パターン", "I'm still practicing.", "まだ練習中なんだ。（still：まだ続いている）"],
      ["文法・表現パターン", "I practiced the piano for two hours yesterday.", "昨日ピアノを2時間練習した。（yesterday → 過去形）"],
      // ---- 文法ノート「for の使い方」（2026-11-10） ----
      ["文法・表現パターン", "I'm staying in Kyoto for three days.", "京都に3日間滞在する。（for ＋ 期間）"],
      ["文法・表現パターン", "I have water for only a week.", "1週間分しか水がない。（for only ＋ 期間：〜分しかない）"],
      ["文法・表現パターン", "Let's go out for dinner.", "夕食を食べに出かけよう。（for ＋ 目的）"],
      ["文法・表現パターン", "This is for you.", "これ、あなたに。（for ＋ 受け取る相手）"],
      ["文法・表現パターン", "English is still hard for me.", "英語はまだ私には難しい。（for ＋ 人：〜にとって）"],
      ["文法・表現パターン", "I'm sorry for being late.", "遅れてごめん。（sorry for ＋ ～ing）"],
      ["文法・表現パターン", "I want to talk to you about our trip.", "旅行のことで話したいことがあるんだ。（to：相手、about：話題）"],
      ["文法・表現パターン", "I'll wait for you at the station.", "駅で待ってるね。（wait for：〜を待つ）"],
      ["文法・表現パターン", "I hope we can live together someday.", "いつか一緒に暮らせたらいいな。（someday：いつか・遠い未来）"],
      ["文法・表現パターン", "I sometimes cook French food.", "ときどきフランス料理を作る。（sometimes：ときどき＝頻度）"],
      ["文法・表現パターン", "Let's have lunch sometime next week.", "来週のどこかでランチしよう。（sometime：〜のどこかで）"],
      ["文法・表現パターン", "One day, I got lost in Kyoto.", "ある日、京都で道に迷ったんだ。（one day：ある日＝過去）"],
      ["文法・表現パターン", "I saw a great movie the other day.", "このあいだ、いい映画を見たよ。（the other day：先日）"],
      ["文法・表現パターン", "Let's do it another day.", "また別の日にしよう。（another day：別の日に＝未来）"],
      ["文法・表現パターン", "One day, I'll visit your hometown.", "いつか、あなたの地元に行くね。（one day：いつか＝未来）"],
      ["文法・表現パターン", "I once lived in Osaka.", "昔、大阪に住んでいたことがある。（once：かつて）"],
      ["文法・表現パターン", "Let's go to France together one of these days.", "近いうちに一緒にフランスに行こうね。（one of these days：近いうちに）"],
      ["文法・表現パターン", "Call me sometime.", "そのうち電話してね。（sometime：そのうち）"],
      ["文法・表現パターン", "It's been a while! How have you been?", "久しぶり！元気にしてた？（It's been a while：久しぶり）"],
      ["文法・表現パターン", "I haven't done this in a while.", "これやるの久しぶりなんだよね。（haven't ＋ 過去分詞 ＋ in a while）"],
      ["文法・表現パターン", "I went back to my hometown for the first time in three years.", "3年ぶりに地元に帰った。（for the first time in ＋ 期間）"],
      ["文法・表現パターン", "It's been five years since I came here.", "ここに来て5年になる。（It's been ＋ 期間 ＋ since ＋ 過去形）"],
      ["文法・表現パターン", "It's been a while since I had sushi.", "お寿司、しばらく食べてないな。（It's been a while since ＋ 過去形）"],
      ["文法・表現パターン", "I had ramen for the first time in a while.", "久しぶりにラーメンを食べた。（for the first time in a while）"],
      ["文法・表現パターン", "How long has it been since we last met?", "最後に会ってからどのくらいぶりだっけ？（How long has it been since ～?）"],
      ["文法・表現パターン", "It's so good to see you again after so long.", "久しぶりに会えて本当にうれしい。（after so long：こんなに長くたって）"],
      ["文法・表現パターン", "I haven't had sushi in ages!", "お寿司、すごく久しぶり！（in ages：ずいぶん長いこと）"],
      ["文法・表現パターン", "I haven't spoken French in years.", "フランス語を話すのは久しぶり。（in years：何年も）"],
      ["文法・表現パターン", "I can't stand the heat in Japan.", "日本の暑さには耐えられない。（hot → heat：名詞）"],
      ["文法・表現パターン", "It's so hot today.", "今日はすごく暑い。（hot：形容詞）"],
      ["文法・表現パターン", "I can't stand the cold.", "寒さが苦手。（cold は形容詞も名詞も同じ形）"],
      ["文法・表現パターン", "I caught a cold.", "風邪をひいた。（a cold：風邪）"],
      ["文法・表現パターン", "The humidity is the worst part of summer here.", "ここの夏は湿気が一番つらい。（humid → humidity）"],
      ["文法・表現パターン", "I'm so hungry. Let's eat.", "すごくお腹すいた。食べよう。（hungry：形容詞／hunger：名詞）"],
      ["文法・表現パターン", "I love the warmth of your hugs.", "あなたのハグのぬくもりが大好き。（warm → warmth）"],
      ["文法・表現パターン", "Your happiness is important to me.", "あなたの幸せは私にとって大切。（happy → happiness）"],
      ["文法・表現パターン", "I'm scared of the dark.", "暗いところが怖い。（the dark：暗やみ）"],
      ["文法・表現パターン", "Tell me the truth.", "本当のことを言って。（true → truth）"],
      ["文法・表現パターン", "I just want some peace and quiet.", "ただ静かに過ごしたい。（peace and quiet：静かな時間）"],
      ["文法・表現パターン", "She's been to Japan twice.", "彼女は日本に2回来たことがある。（She's ＝ She has：後ろが been）"],
      ["文法・表現パターン", "She's busy today.", "彼女は今日忙しい。（She's ＝ She is：後ろが形容詞）"],
      ["文法・表現パターン", "It's been a while.", "しばらくたったね（久しぶり）。（It's ＝ It has：後ろが been）"],
      ["文法・表現パターン", "It's 3 o'clock.", "3時だよ。（It's ＝ It is／o'clock ＝ of the clock）"],
      ["文法・表現パターン", "She's gone.", "彼女はもう行っちゃった。（She's ＝ She has：後ろが gone）"],
      ["文法・表現パターン", "I'd love to meet your family.", "ぜひあなたの家族に会いたい。（I'd ＝ I would：後ろが原形）"],
      ["文法・表現パターン", "I'd never been to Kyoto before.", "それまで京都に行ったことがなかった。（I'd ＝ I had：後ろが been）"],
      ["文法・表現パターン", "You'd better hurry.", "急いだほうがいいよ。（You'd better ＝ You had better）"],
      ["文法・表現パターン", "Where'd you go yesterday?", "昨日どこ行ったの？（Where'd ＝ Where did）"],
      ["文法・表現パターン", "Let's grab lunch.", "お昼食べに行こう。（Let's ＝ Let us）"],
      ["文法・表現パターン", "I won't tell anyone.", "誰にも言わないよ。（won't ＝ will not）"],
      ["文法・表現パターン", "I gotta go. Talk to you later!", "もう行かなきゃ。またあとでね！（gotta ＝ have got to）"],
      ["文法・表現パターン", "I can't think of his name.", "彼の名前が思い出せない。（think of：ポンと浮かぶ）"],
      ["文法・表現パターン", "I need some time to think about it.", "少し考える時間がほしい。（think about：じっくり考える）"],
      ["文法・表現パターン", "I'm thinking of visiting France next year.", "来年フランスに行こうかなと思ってる。（thinking of ～ing：考え中の予定）"],
      ["文法・表現パターン", "What do you think of my English?", "私の英語どう思う？（What do you think of ～?）"],
      ["文法・表現パターン", "What are you thinking about?", "何考えてるの？（thinking about：あれこれ考える）"],
      ["文法・表現パターン", "I can't think of a good idea.", "いい案が思いつかない。（think of：思いつく）"],
      ["文法・表現パターン", "I'm thinking of you.", "あなたのことを想ってるよ。（Thinking of you. だけでもOK）"],
      ["文法・表現パターン", "I'll think about it and let you know.", "考えて、また連絡するね。（think about：検討する）"],
      ["文法・表現パターン", "Of course I remember!", "もちろん覚えてるよ！（覚えてる＝現在形 remember）"],
      ["文法・表現パターン", "Sorry, I don't remember that.", "ごめん、それ覚えてない。（don't remember：記憶にない）"],
      ["文法・表現パターン", "I can't remember the name of the restaurant.", "レストランの名前が思い出せない。（can't remember：出てこない）"],
      ["文法・表現パターン", "Oh, now I remember! It was that small cafe.", "あ、思い出した！あの小さいカフェだ。（Now I remember!：思い出した）"],
      ["文法・表現パターン", "This song reminds me of you.", "この曲を聞くとあなたを思い出す。（remind 人 of ～）"],
      ["文法・表現パターン", "Remember to bring your passport.", "パスポート忘れずに持ってきてね。（remember to ～：忘れずに）"],
      ["文法・表現パターン", "I remember walking by the river with you.", "あなたと川沿いを歩いたのを覚えてる。（remember ～ing：前にしたこと）"],
      ["文法・表現パターン", "Sorry, I forgot to text you.", "ごめん、連絡するの忘れてた。（forget to ～）"],
      ["文法・表現パターン", "It's on the tip of my tongue!", "喉まで出かかってるのに！"],
      ["文法・表現パターン", "That reminds me, are you free tomorrow?", "そういえば、明日って空いてる？（That reminds me：そういえば）"],
      ["文法・表現パターン", "I'd say the second one is better.", "2つ目のほうがいいかな。（I'd say：控えめな意見）"],
      ["文法・表現パターン", "I'd go with the ramen.", "私ならラーメンにするな。（I'd go with：私なら〜にする）"],
      ["文法・表現パターン", "I wouldn't worry about it.", "気にしなくていいと思うよ。（I wouldn't：私なら〜しない）"],
      ["文法・表現パターン", "I could be wrong, but I think it's closed today.", "違うかもしれないけど、今日は休みだと思う。（I could be wrong：間違ってるかも）"],
      ["文法・表現パターン", "Could you take a photo of us?", "写真撮ってもらえますか？（Could you：ていねいなお願い）"],
      ["文法・表現パターン", "Would you like to have dinner with me?", "一緒に夜ごはん食べない？（Would you like to：ていねいな誘い）"],
      ["文法・表現パターン", "I'd love to see you again.", "また会いたいな。（I'd love to：ぜひ〜したい）"],
      ["文法・表現パターン", "It could rain this afternoon.", "午後は雨が降るかもしれない。（could：〜かもしれない）"],
      ["文法・表現パターン", "I'd come if I could, but I have work.", "行けるなら行きたいけど、仕事があるんだ。（仮定法：if I could）"],
      ["文法・表現パターン", "I was able to get tickets!", "チケット取れた！（was able to：1回うまくできた）"],
      ["文法・表現パターン", "If I had known, I would've helped you.", "知ってたら手伝ったのに。（would've：過去のもしも）"],
      ["文法・表現パターン", "I'd rather stay in tonight.", "今夜はどちらかといえば家にいたいな。（I'd rather：やんわり希望）"],
      ["文法・表現パターン", "This ramen is as good as the one in Tokyo.", "このラーメン、東京のと同じくらいおいしい。（as ～ as：同じくらい）"],
      ["文法・表現パターン", "It wasn't as hard as I thought.", "思ったほど難しくなかった。（not as ～ as I thought）"],
      ["文法・表現パターン", "Japanese summer isn't as dry as French summer.", "日本の夏はフランスの夏ほど乾燥してない。（not as ～ as：〜ほどじゃない）"],
      ["文法・表現パターン", "Tokyo is twice as expensive as my hometown.", "東京は地元の2倍物価が高い。（twice as ～ as）"],
      ["文法・表現パターン", "I'll reply as soon as I can.", "できるだけ早く返事するね。（as soon as I can）"],
      ["文法・表現パターン", "I'll text you as soon as I get home.", "家に着いたらすぐ連絡するね。（as soon as ＋ 現在形）"],
      ["文法・表現パターン", "As long as you're happy, I'm happy.", "あなたが幸せなら、私も幸せ。（as long as：〜さえすれば）"],
      ["文法・表現パターン", "As far as I know, the shop is open until nine.", "私の知る限り、そのお店は9時まで開いてる。（as far as I know）"],
      ["文法・表現パターン", "It was as beautiful as I imagined.", "想像してたとおりきれいだった。（as ～ as I imagined）"],
      ["文法・表現パターン", "Eat as much as you want.", "好きなだけ食べてね。（as much as：同じだけ）"],
      ["文法・表現パターン", "I'll have the same as her.", "彼女と同じものをください。（the same as）"],
      ["文法・表現パターン", "I miss you as much as you miss me.", "あなたが会いたいのと同じくらい、私も会いたいよ。（as much as）"],
      ["文法・表現パターン", "I'm going to take a day off on Friday.", "金曜日は休みを取るつもり。（I'm going to：決めている予定）"],
      ["文法・表現パターン", "I was going to call you, but I fell asleep.", "電話するつもりだったんだけど、寝ちゃった。（was going to：つもりだった）"],
      ["文法・表現パターン", "Sorry, I meant to reply earlier.", "ごめん、もっと早く返事するつもりだったんだ。（meant to：しようと思ってたのに）"],
      ["文法・表現パターン", "I meant it as a joke.", "冗談のつもりだったんだ。（meant it as ＋ 名詞）"],
      ["文法・表現パターン", "I was trying to surprise you.", "サプライズのつもりだったんだ。（was trying to：〜しようとしてた）"],
      ["文法・表現パターン", "I didn't mean to hurt you.", "傷つけるつもりはなかったんだ。（didn't mean to）"],
      ["文法・表現パターン", "That's not what I meant. I just wanted to help.", "そういうつもりじゃなくて、ただ手伝いたかったんだ。（That's not what I meant）"],
      ["文法・表現パターン", "I bought this to say thank you.", "お礼のつもりでこれを買ったんだ。（目的の to）"],
      ["文法・表現パターン", "I'm not going to give up.", "あきらめるつもりはないよ。（not going to：意思）"],
      ["文法・表現パターン", "It's just my way of saying thank you.", "ほんのお礼の気持ちだよ。（my way of saying ～）"],
      ["文法・表現パターン", "I've been meaning to text you.", "ずっと連絡しようと思ってたんだ。（have been meaning to）"],
      ["文法・表現パターン", "I don't like being rushed.", "急かされるのは好きじゃない。（being ＋ 過去分詞：〜されること）"],
      ["文法・表現パターン", "I hate being kept waiting.", "待たされるのは大嫌い。（being kept waiting）"],
      ["文法・表現パターン", "I love being spoiled by you.", "あなたに甘やかされるのが好き。（being spoiled）"],
      ["文法・表現パターン", "I love it when you hold my hand.", "手をつないでくれるのが好き。（I love it when you ～）"],
      ["文法・表現パターン", "I don't like it when people stare at me.", "じろじろ見られるのは嫌。（I don't like it when ～）"],
      ["文法・表現パターン", "I hate getting lost.", "道に迷うのは本当に嫌。（get ＋ 過去分詞）"],
      ["文法・表現パターン", "I don't mind being teased by you.", "あなたにからかわれるのは平気だよ。（I don't mind ～ing）"],
      ["文法・表現パターン", "I don't like being told what to do.", "あれこれ指図されるのは苦手。（being told）"],
      ["文法・表現パターン", "I like being called by my nickname.", "あだ名で呼ばれるのが好き。（being called）"],
      ["文法・表現パターン", "I don't mind if you're a little late.", "ちょっと遅れても気にしないよ。（I don't mind if ～）"],
      ["文法・表現パターン", "I like being cooked for.", "ご飯を作ってもらうのが好き。（being cooked for）"],
      ["文法・表現パターン", "I'm a little worried about you.", "あなたのことがちょっと心配。（worried：形容詞・気持ちは -ed）"],
      ["文法・表現パターン", "This street is dangerous at night.", "この道は夜危ない。（dangerous：-ous は形容詞）"],
      ["文法・表現パターン", "I have no confidence in my English.", "自分の英語に自信がない。（confidence：have のあとは名詞）"],
      ["文法・表現パターン", "I'm confident about it.", "それには自信がある。（confident：I'm のあとは形容詞）"],
      ["文法・表現パターン", "What's the difference?", "何が違うの？（difference：the のあとは名詞）"],
      ["文法・表現パターン", "It was so much fun!", "すごく楽しかった！（fun：楽しい／funny は笑える）"],
      ["文法・表現パターン", "I'm bored. Let's go out.", "退屈だな。出かけよう。（bored：気持ちは -ed）"],
      ["文法・表現パターン", "The movie was really interesting.", "その映画、おもしろかった。（interesting：もの・原因は -ing）"],
      ["文法・表現パターン", "I'm so excited about our trip!", "旅行すごく楽しみ！（excited：気持ちは -ed）"],
      ["文法・表現パターン", "Are you staying healthy?", "ちゃんと健康的に過ごしてる？（healthy：形容詞／health：名詞）"],
      ["文法・表現パターン", "I was really lucky to meet you.", "会えて本当にラッキーだった。（lucky：形容詞／luck：名詞）"],
      ["文法・表現パターン", "Could you speak a little more slowly?", "もう少しゆっくり話してもらえる？（slowly：副詞＝「〜に」）"],
      ["文法・表現パターン", "You look beautiful tonight.", "今夜すごくきれいだね。（look ＋ 形容詞。beautifully にしない）"],
      ["文法・表現パターン", "You speak Japanese really well!", "日本語すごく上手だね！（well：副詞／good：形容詞）"],
      ["文法・表現パターン", "You worked harder than usual yesterday.", "昨日はいつもより頑張ってたね。（hard の比較級 harder）"],
      ["文法・表現パターン", "I've hardly slept lately.", "最近ほとんど寝てないの。（hardly：ほとんど〜ない／lately：最近）"],
      ["文法・表現パターン", "That sounds great!", "それ、すごくいいね！（sound ＋ 形容詞）"],
      ["文法・表現パターン", "She's so friendly.", "彼女すごく気さくだね。（friendly：-ly だけど形容詞）"],
      ["文法・表現パターン", "It's so good to see you! How have you been?", "会えてうれしい！元気にしてた？（1〜2週間ぶりの第一声）"],
      ["文法・表現パターン", "Long time no see!", "すっごく久しぶり！（何か月〜何年ぶり）"],
      ["文法・表現パターン", "It's been a while! You look great!", "久しぶり！元気そうだね！（数週間〜数か月ぶり）"],
      ["文法・表現パターン", "I've been good! Work's been busy, but I'm doing well.", "元気だったよ！仕事は忙しかったけど、元気にしてる。"],
      ["文法・表現パターン", "I feel so supported by you.", "あなたにすごく支えられてると感じる。（feel ＋ 過去分詞）"],
      ["文法・表現パターン", "Thank you for your support.", "支えてくれてありがとう。（support：名詞）"],
      ["文法・表現パターン", "You always make me feel special.", "あなたはいつも私を特別な気持ちにしてくれる。（make 人 feel ～）"],
      ["文法・表現パターン", "I feel valued at work.", "職場で大切にされてると感じる。（valued：大切にされている）"],
      ["文法・表現パターン", "I felt a little left out.", "ちょっと仲間外れな気がした。（left out）"],
      ["文法・表現パターン", "I feel loved.", "愛されてると感じる。（loved：過去分詞）"],
      ["文法・表現パターン", "You make me feel at home.", "あなたといると落ち着く。（feel at home：くつろげる）"],
      ["文法・表現パターン", "I feel understood.", "分かってもらえてると感じる。（understood：過去分詞）"],
      ["文法・表現パターン", "I really worry about you.", "本当にあなたのことが心配。（1語の really は動詞の前）"],
      ["文法・表現パターン", "I worry about you too much.", "あなたのことを心配しすぎちゃう。（too much は文の最後）"],
      ["文法・表現パターン", "I like sushi very much.", "お寿司がすごく好き。（very much は文の最後）"],
      ["文法・表現パターン", "I'm always happy when I'm with you.", "あなたといるといつも幸せ。（be動詞のあとに always）"],
      ["文法・表現パターン", "I miss you so much.", "すごく会いたい。（so much は文の最後）"],
      ["文法・表現パターン", "I can't really explain it.", "うまく説明できない。（can't のあとに really）"],
      ["文法・表現パターン", "You speak English very well.", "英語すごく上手だね。（well は目的語のあと）"],
      ["文法・表現パターン", "We met at a cafe in Shibuya yesterday.", "昨日、渋谷のカフェで会った。（場所 → 時の順）"],
      ["文法・表現パターン", "Sometimes I miss Japanese food.", "ときどき日本食が恋しくなる。（sometimes は文頭もOK）"],
      ["文法・表現パターン", "I've already eaten.", "もう食べたよ。（already は have のあと）"],
      ["文法・表現パターン", "I live in Tokyo.", "東京に住んでるよ。（都市は in）"],
      ["文法・表現パターン", "Let's meet on Thursday.", "木曜に会おう。（曜日は on）"],
      ["文法・表現パターン", "I'll meet you at the station at 8:30.", "8時半に駅で会おう。（地点・時刻は at）"],
      ["文法・表現パターン", "I'll go home after dinner.", "夜ごはんのあと家に帰るね。（go home に to はいらない）"],
      ["文法・表現パターン", "Let's discuss it tomorrow.", "明日それについて話し合おう。（discuss に about はいらない）"],
      ["文法・表現パターン", "I bought this for you.", "これ、あなたに買ったんだ。（for：〜のために）"],
      ["文法・表現パターン", "We arrived at the station at nine.", "9時に駅に着いた。（arrive at：地点）"],
      ["文法・表現パターン", "I need to finish it by Friday.", "金曜までに終わらせないと。（by：期限）"],
      ["文法・表現パターン", "I'll see you in three days.", "3日後に会おうね。（in：今から〜後）"],
      ["文法・表現パターン", "Can I eat this with chopsticks?", "これ、お箸で食べてもいい？（with：道具）"],
      ["文法・表現パターン", "She's from France.", "彼女はフランス出身だよ。（from：出身）"],
      ["文法・表現パターン", "I'm on the train.", "今電車に乗ってるよ。（電車・バスは on、車は in）"],
      ["文法・表現パターン", "I slept well last night.", "昨日はよく眠れた。（SV＋どのように＋いつ）"],
      ["文法・表現パターン", "You look tired today.", "今日は疲れてるみたいだね。（SVC：look ＋ 形容詞）"],
      ["文法・表現パターン", "I really love sushi.", "お寿司が本当に大好き。（SVO：really は動詞の前）"],
      ["文法・表現パターン", "She gave me a candle for my birthday.", "彼女が誕生日にキャンドルをくれた。（SVOO：人 → 物）"],
      ["文法・表現パターン", "You always make me happy.", "あなたはいつも私を幸せにしてくれる。（SVOC：make 人 ＋ 形容詞）"],
      ["文法・表現パターン", "I had coffee at a cafe yesterday.", "昨日カフェでコーヒーを飲んだ。（場所 → 時の順）"],
      ["文法・表現パターン", "I always think about you.", "いつもあなたのことを考えてる。（1語の always は動詞の前）"],
      ["文法・表現パターン", "What do you usually do on weekends?", "週末はたいてい何してるの？（疑問詞 → do → 主語 → 動詞）"],
      ["文法・表現パターン", "I didn't sleep much last night.", "昨日はあまり寝なかった。（didn't ＋ 原形）"],
      ["文法・表現パターン", "Thank you for the lovely day.", "素敵な一日をありがとう。（Thank you for ＋ 名詞）"],
      ["文法・表現パターン", "I don't have anyone to talk to openly.", "本音で話せる人がいない。"],
      // ---- as ～ as possible（2026-11-17） ----
      ["文法・表現パターン", "I'll text you as soon as I can.", "できるだけ早く連絡するね。（as soon as I can：できるだけ早く）"],
      ["文法・表現パターン", "Try to speak Japanese as much as possible.", "できるだけたくさん日本語を話してみて。（as much as possible：できるだけたくさん）"],
      ["文法・表現パターン", "I'll be as quiet as possible.", "できるだけ静かにするね。（as ～ as possible の真ん中は形容詞もOK）"],
      ["文法・表現パターン", "Let's walk as fast as we can.", "できるだけ速く歩こう。（as fast as we can：できるだけ速く）"],
      ["文法・表現パターン", "I want to see you as often as I can.", "できるだけたくさん会いたいな。（as often as I can：できるだけ頻繁に）"],
      // ---- SVOC make / find / keep / leave / call（2026-11-17） ----
      ["文法・表現パターン", "You make me happy.", "あなたといると幸せになる。（make ＋ 人 ＋ 状態）"],
      ["文法・表現パターン", "I find Japanese really interesting.", "日本語ってすごく面白いと思う。（find ＋ もの ＋ 状態）"],
      ["文法・表現パターン", "This blanket keeps me warm.", "この毛布があると暖かい。（keep ＋ もの・人 ＋ 状態）"],
      ["文法・表現パターン", "Leave the light on, please.", "電気、つけたままにしておいてね。（leave ＋ もの・人 ＋ 状態）"],
      ["文法・表現パターン", "You can call me Ken.", "ケンって呼んでいいよ。（call ＋ 人 ＋ 名前。自分の呼び名に変えて使う）"],
      ["文法・表現パターン", "I think you're really talented.", "あなたは本当に才能があると思う。（think ＋ もの・人 ＋ 状態）"],
      ["文法・表現パターン", "I need to get my hair cut.", "髪を切ってもらわなきゃ。（get ＋ もの ＋ 状態・過去分詞）"],
      ["文法・表現パターン", "You always make me smile.", "あなたといると、いつも笑顔になっちゃう。（make ＋人＋動詞の原形：〜させる）"],
      ["文法・表現パターン", "I find it hard to wake up early.", "朝早く起きるのって大変だと思う。（find it ＋形容詞＋to ～：〜するのは…だと思う）"],
      ["文法・表現パターン", "I found the coffee here a little bitter.", "ここのコーヒー、ちょっと苦いと思った。（find の過去形 found：飲んでみて感じた）"],
      ["文法・表現パターン", "Keep the door open.", "ドア、開けたままにしておいて。（keep ＋ もの ＋ 状態）"],
      ["文法・表現パターン", "The news made me really sad.", "その知らせで、すごく悲しくなった。（原因が主語の make）"],
      // ---- would＝頭の中の想像（2026-11-20） ----
      ["文法・表現パターン", "I want to see the Christmas lights!", "イルミネーション見たい！（見に行こう！）（I want to ～!＝〜したい！（現実））"],
      ["文法・表現パターン", "I'd love to go, but I have work tomorrow.", "行きたいんだけど、明日仕事なんだ。（I'd love to ～, but ...＝〜したいんだけど…（一歩引く））"],
      ["文法・表現パターン", "I'd like to hear your story.", "あなたの話を聞いてみたいな。（I'd like to ～＝〜したいです（ていねい））"],
      ["文法・表現パターン", "It would be nice to go to France together someday.", "いつか一緒にフランスに行けたら素敵だろうな。（It would be nice to ～＝〜できたら素敵だろうな（想像））"],
      ["文法・表現パターン", "If I were you, I'd take a break.", "俺だったら、ちょっと休むかな。（If I were you, I'd ～＝俺だったら〜かな（想像の中の自分））"],
      ["文法・表現パターン", "I could pick you up at the station.", "よかったら駅まで迎えに行けるよ。（I could ～＝〜できるよ（できなくはない））"],
      ["文法・表現パターン", "I want to run! Let's go!", "走りたい！行こう！（want to＝今すぐ・本当に〜したい）"],
      ["文法・表現パターン", "I would run, but I don't have my shoes.", "走りたいんだけど、靴を持ってないんだよね。（would＝気持ちはあるけど…）"],
      ["文法・表現パターン", "I want to see the Christmas lights! Let's go!", "今すぐイルミネーション見たい！見に行こう！（want to＝今すぐ・本当に）"],
      // ---- 頭につける日本語（2026-11-16） ----
      ["文法・表現パターン", "I would say it's about 30 minutes.", "私としては、30分くらいかな。（I would say ～：私としては〜かな＝意見をやわらげる）"],
      ["文法・表現パターン", "I'd say it's fine.", "私としては大丈夫だと思う。（I'd say ～：言い切りをやわらげる）"],
      ["文法・表現パターン", "If I were you, I would rest at home.", "私なら家で休むかな。（would＝私なら〜する）"],
      ["文法・表現パターン", "We could call it an early night.", "今日は早めに切り上げる（寝る）のもアリだね。（could＝〜するのもアリ）"],
      ["文法・表現パターン", "You should try the ramen here.", "ここのラーメン、食べてみた方がいいよ。（should＝〜した方がいい）"],
      ["文法・表現パターン", "I might be a little late.", "もしかしたら少し遅れるかも。（might＝もしかしたら）"],
      ["文法・表現パターン", "You must be tired.", "きっと疲れてるよね。（must＝きっと〜だ）"],
      ["文法・表現パターン", "I used to play soccer.", "昔はサッカーしてたんだ。（used to＝昔は）"],
      ["文法・表現パターン", "I'm going to visit my parents this weekend.", "今週末は実家に帰るつもり。（be going to＝決めてた予定）"],
      ["文法・表現パターン", "I'll get the check.", "じゃあ、お会計は私が。（I'll＝今決めた「じゃあ〜するね」）"],
      ["文法・表現パターン", "I hope your interview goes well.", "面接うまくいくといいね。（I hope＝ありえることを願う）"],
      ["文法・表現パターン", "Even if it rains, let's go.", "たとえ雨でも行こう。（even if＝たとえ〜でも）"],
      ["文法・表現パターン", "I would stay home.", "私なら家にいるかな。（would＝私なら〜する）"],
      ["文法・表現パターン", "We could go to a cafe.", "カフェに行くのもアリだね。（could＝〜できる・〜するのもアリ）"],
      // ---- 提案の強さ must / should / would / could（2026-11-16） ----
      ["文法・表現パターン", "You must take vitamin A.", "ビタミンA摂らなきゃだめだよ。（must：強い。命令に近い）"],
      ["文法・表現パターン", "You should take vitamin A.", "ビタミンA摂った方がいいよ。（should：中くらいのアドバイス）"],
      ["文法・表現パターン", "Some vitamin A would help.", "ビタミンAを少し摂ったら、役立つと思うよ。（would：やわらかい提案。結果を言う）"],
      ["文法・表現パターン", "You could try vitamin A.", "ビタミンAを試すのもアリだよ。（could：やわらかい提案。選択肢を出す）"],
      ["文法・表現パターン", "A hot bath would help.", "お風呂に入ったら楽になると思うよ。（would：やわらかい提案）"],
      ["文法・表現パターン", "You should go to bed early.", "早く寝た方がいいよ。（should：ふつうのアドバイス）"],
      ["文法・表現パターン", "Some sleep would be good for you.", "ちょっと寝たらいいと思うよ。（would：やわらかい提案）"],
      // ---- 無生物主語・責めない言い方（2026-11-16） ----
      ["文法・表現パターン", "This photo makes me happy.", "この写真を見ると幸せな気持ちになる。（原因を主語に make）"],
      ["文法・表現パターン", "This bus takes you to Shibuya.", "このバスに乗れば渋谷に行けるよ。（乗り物 takes you to ～）"],
      ["文法・表現パターン", "What made you want to come to Japan?", "なんで日本に来たいと思ったの？（What made you ～?）"],
      ["文法・表現パターン", "The rain kept us inside all day.", "雨のせいで一日中家にいたよ。（keep ～ inside）"],
      ["文法・表現パターン", "This app helps me keep studying English.", "このアプリのおかげで英語の勉強が続いてる。（help me ～）"],
      ["文法・表現パターン", "Spicy food makes me sweat.", "辛いものを食べると汗が出る。（make me sweat）"],
      ["文法・表現パターン", "Does this place remind you of France?", "ここ、フランスを思い出す？（remind you of ～）"],
      ["文法・表現パターン", "It's a five-minute walk to the station.", "5分歩けば駅に着くよ。（a five-minute walk）"],
      ["文法・表現パターン", "That makes me feel better.", "その話を聞いて安心した。（That makes me feel better.）"],
      ["文法・表現パターン", "Did something come up?", "何かあった？（急用でもできた？）"],
      ["文法・表現パターン", "Did you get my message?", "メッセージ届いた？（返事の催促をやわらかく）"],
      ["文法・表現パターン", "Is everything OK? I was a little worried.", "大丈夫？ ちょっと心配したよ。"],
      ["文法・表現パターン", "What makes you say that?", "どうしてそう思うの？（興味があって聞く）"],
      ["文法・表現パターン", "I wish you'd told me.", "言ってくれたらよかったのに。"],
      ["文法・表現パターン", "I feel a little lonely when we don't talk.", "話せないと、ちょっと寂しいな。（I メッセージ）"],
      ["文法・表現パターン", "Maybe we could try a different place next time.", "次は違うところにしてみようか。（Maybe we could ～）"],
      ["文法・表現パターン", "Would you mind not doing that?", "それ、やめてもらえる？（ていねいなお願い）"],
      ["文法・表現パターン", "Is something bothering you?", "何か気になってることある？"],
      // ---- 日本語→英語の発想（2026-11-16） ----
      ["文法・表現パターン", "Where am I?", "ここはどこ？（道に迷って。Where is here? は ×）"],
      ["文法・表現パターン", "What time do you close?", "このお店、何時まで？（お店の人 you を主語に）"],
      ["文法・表現パターン", "I have a headache.", "頭が痛い。（体の不調は I have ～）"],
      ["文法・表現パターン", "I'm hungry.", "お腹すいた。（お腹ではなく I が主語）"],
      ["文法・表現パターン", "I'm lost.", "道に迷っちゃった。（lost＝迷っている状態）"],
      ["文法・表現パターン", "I can't find my wallet!", "財布がない！（私が見つけられない、と考える）"],
      ["文法・表現パターン", "Do you speak Japanese?", "日本語話せる？（言語は Do you speak ～?）"],
      ["文法・表現パターン", "I'm off today.", "今日は休みなんだ。（off＝仕事が休み）"],
      ["文法・表現パターン", "You get a great view from here.", "ここ、景色いいね。（you は「人は一般に」の意味）"],
      ["文法・表現パターン", "Do you have Wi-Fi?", "Wi-Fi ありますか？（お店・ホテルには Do you have ～?）"],
      ["文法・表現パターン", "Do you have any siblings?", "兄弟いる？（家族は have。siblings＝兄弟姉妹）"],
      ["文法・表現パターン", "Do you have a minute?", "ちょっと時間ある？（a minute＝ちょっと）"],
      ["文法・表現パターン", "I have plans tonight.", "今夜は予定があるんだ。（予定は I have plans）"],
      ["文法・表現パターン", "I have a fever.", "熱がある。（症状は I have ～）"],
      ["文法・表現パターン", "Do you have any ideas?", "何かいい考えある？"],
      ["文法・表現パターン", "Is there a convenience store nearby?", "近くにコンビニある？（場所にあるかは Is there ～?）"],
      ["文法・表現パターン", "There are so many people here.", "ここ人が多いね。（場所に存在 → there are）"],
      ["文法・表現パターン", "Do you have any vegetarian options?", "ベジタリアンのメニューありますか？（お店には Do you have ～?）"],
      ["文法・表現パターン", "Do you have class tomorrow?", "明日は授業ある？（予定は Do you have ～?）"],
      ["文法・表現パターン", "I don't have much money.", "お金あんまりないんだ。"],
      ["文法・表現パターン", "No, I don't.", "うん、飲まない。（しないなら No）"],
      ["文法・表現パターン", "Welcome back! How was your day?", "おかえり、お疲れさま。（今日どうだった？とねぎらう）"],
      ["文法・表現パターン", "This looks delicious!", "いただきます！（おいしそう！とほめる）"],
      ["文法・表現パターン", "That was delicious, thank you!", "ごちそうさま。（おいしかった、ありがとう）"],
      ["文法・表現パターン", "Have a good day!", "いってらっしゃい。（いい一日を！）"],
      ["文法・表現パターン", "Thank you so much!", "すみません、ありがとうございます。（お礼の「すみません」は Thank you）"],
      ["文法・表現パターン", "I can't wait!", "楽しみ！（待ちきれない）"],
      ["文法・表現パターン", "Oh well, it happens.", "しょうがないね。（まあ、よくあることだよ）"],
      ["文法・表現パターン", "No, I'm good. Thanks.", "大丈夫です（いりません）。（断るときは No を先に）"],
      ["文法・表現パターン", "How was your day?", "おかえり、今日どうだった？"],
      ["文法・表現パターン", "No, I don't drink coffee.", "うん、コーヒーは飲まないんだ。"],
      ["文法・表現パターン", "She's a good cook.", "彼女は料理が上手。（a good cook＝料理上手な人）"],
      ["文法・表現パターン", "I'm shy around new people.", "人見知りなんだ。（知らない人の前だと恥ずかしい）"],
      ["文法・表現パターン", "I made it!", "間に合った！"],
      ["文法・表現パターン", "I overslept.", "寝坊しちゃった。（overslept＝寝すぎた）"],
      ["文法・表現パターン", "Let me think about it.", "ちょっと考えさせて。"],
      ["文法・表現パターン", "How can I put it?", "なんて言えばいいかな。"],
      ["文法・表現パターン", "Be careful!", "気をつけてね。"],
      ["文法・表現パターン", "Sorry I'm late.", "遅れてごめん。"],
      ["文法・表現パターン", "I'm not good at cooking.", "料理は苦手なんだ。"],
      ["文法・表現パターン", "Spring is here!", "春になったね！（季節が「来た」と考える）"],
      ["文法・表現パターン", "It's getting dark.", "暗くなってきたね。（getting＝だんだん〜になってきた）"],
      ["文法・表現パターン", "I'm getting sleepy.", "眠くなってきた。"],
      ["文法・表現パターン", "I'm moving next month.", "来月引っ越すことになったんだ。（決まった予定は進行形）"],
      ["文法・表現パターン", "You can speak Japanese now!", "日本語話せるようになったね！（「今は話せる」と考える）"],
      ["文法・表現パターン", "I've started to like natto.", "納豆、好きになってきた。（start to like）"],
      ["文法・表現パターン", "That'll be 3,000 yen.", "お会計は3000円になります。（That'll be ～）"],
      ["文法・表現パターン", "We've been together for a year.", "付き合って1年になるね。（ずっと一緒にいる＝現在完了）"],
      ["文法・表現パターン", "It's cooler now.", "涼しくなったね。（「今は涼しい」と考える）"],
      ["文法・表現パターン", "We got close really fast.", "すぐ仲良くなったよね。（get close＝仲良くなる）"],
      // ---- 「他・それ以外」else / other / another / except / besides（2026-11-15） ----
      ["文法・表現パターン", "Do you need anything else?", "ほかに何かいる？（anything else：ほかに何か）"],
      ["文法・表現パターン", "Let's go somewhere else.", "ほかの場所に行こう。（somewhere else：ほかの場所）"],
      ["文法・表現パターン", "What else do you want to eat?", "ほかに何食べたい？（what else：ほかに何）"],
      ["文法・表現パターン", "Even my mom knows that song.", "母でさえその曲知ってるよ。（even ＋人＝〜でさえ）"],
      ["文法・表現パターン", "She studies even on weekends.", "彼女は週末でさえ勉強してる。（even ＋時＝〜でさえ）"],
      ["文法・表現パターン", "Should I even tell her?", "そもそも彼女に言うべきなのかな？（疑問文の even＝そもそも）"],
      ["文法・表現パターン", "I didn't even know that.", "それすら知らなかった。（否定の even＝〜すら）"],
      ["文法・表現パターン", "I'm so tired, I can't even think.", "疲れすぎて、考えることすらできない。（can't even ～）"],
      ["文法・表現パターン", "It was even better than I expected.", "思ってたよりさらによかった。（even ＋比較級＝さらに）"],
      ["文法・表現パターン", "It's even colder in Sendai.", "仙台はさらに寒いよ。（even ＋比較級）"],
      ["文法・表現パターン", "Even if it rains, let's go.", "たとえ雨でも行こう。（even if＝たとえ〜でも。中は現在形）"],
      ["文法・表現パターン", "Even though I was tired, I went running.", "疲れてたのに走りに行った。（even though＝〜なのに）"],
      ["文法・表現パターン", "Thank you for coming, even though you were busy.", "忙しかったのに来てくれてありがとう。（even though）"],
      ["文法・表現パターン", "Do you know any other good places?", "ほかにいい場所知ってる？（other ＋ 複数の名詞）"],
      ["文法・表現パターン", "Can I have another beer?", "ビールもう1杯もらえる？（another ＋ 1つ）"],
      ["文法・表現パターン", "Where's the other chopstick?", "もう片方のお箸どこ？（the other：2つのうちもう片方）"],
      ["文法・表現パターン", "Some people like natto, and others don't.", "納豆が好きな人もいれば、そうじゃない人もいる。（others：ほかの人たち）"],
      ["文法・表現パターン", "I eat everything except natto.", "納豆以外は何でも食べるよ。（except：〜を除いて）"],
      ["文法・表現パターン", "I don't have any plans other than work.", "仕事以外、予定はないよ。（other than：〜以外に）"],
      ["文法・表現パターン", "Besides sushi, what do you like?", "お寿司のほかに何が好き？（besides：〜に加えて）"],
      ["文法・表現パターン", "Let's do it another time.", "また今度にしよう。（another time：別のとき）"],
      ["文法・表現パターン", "I'm a little tired, but other than that, I'm fine.", "ちょっと疲れてるけど、それ以外は元気だよ。（other than that：それ以外は）"],
      // ---- 「最近」recently / lately / these days（2026-11-14） ----
      ["文法・表現パターン", "I bought a new watch recently.", "最近、新しい時計を買ったんだ。（recently ＋ 過去形）"],
      ["文法・表現パターン", "I recently started yoga.", "最近ヨガを始めたんだ。（recently は動詞の前にも置ける）"],
      ["文法・表現パターン", "We started dating recently.", "私たち、最近付き合い始めたばかりなの。（recently ＋ 過去形）"],
      ["文法・表現パターン", "Have you seen any good movies recently?", "最近、何かいい映画見た？（recently / lately どちらもOK）"],
      ["文法・表現パターン", "I've been really busy lately.", "最近ずっと忙しくて。（have been ＋ lately）"],
      ["文法・表現パターン", "I haven't slept well lately.", "最近よく眠れてない。（haven't ＋ lately）"],
      ["文法・表現パターン", "How have you been lately?", "最近どうしてた？（久しぶりの相手に）"],
      ["文法・表現パターン", "What have you been up to lately?", "最近、何してたの？（be up to ～：〜をしている）"],
      ["文法・表現パターン", "You've been studying Japanese hard lately.", "最近、日本語の勉強がんばってるね。（have been ～ing ＋ lately）"],
      ["文法・表現パターン", "I go to the gym a lot these days.", "最近はよくジムに行ってる。（現在形 ＋ these days）"],
      ["文法・表現パターン", "It's cold these days.", "最近は寒いね。（現在形 ＋ these days）"],
      // ---- 文法ノートのノート例文・クイズ文で、まだ表現集に無かったもの（2026-11-10） ----
      ["文法・表現パターン", "He must've had too much to drink last night.", "彼、昨日飲みすぎたに違いない。（must've：〜したに違いない）"],
      ["文法・表現パターン", "I should've told you earlier.", "もっと早く言えばよかった。（should've：〜すればよかった）"],
      ["文法・表現パターン", "I could've picked you up if you had told me.", "言ってくれたら迎えに行けたのに。（could've：〜できたのに）"],
      ["文法・表現パターン", "She must've loved the gift.", "彼女、プレゼントを気に入ったに違いない。"],
      ["文法・表現パターン", "If it hadn't rained, the game would've started.", "雨が降っていなければ、試合は始まっていただろう。（would've：〜しただろう）"],
      ["文法・表現パターン", "I thought it would be hard to make friends here, but it was easy.", "ここで友達を作るのは難しいと思っていたけど、簡単だった。"],
      ["文法・表現パターン", "I thought Japanese would be hard to learn.", "日本語は覚えるのが難しいと思ってた。（hard to learn のあとに it を付けない）"],
      ["文法・表現パターン", "I always drink coffee in the morning.", "朝はいつもコーヒーを飲む。（always：いつも）"],
      ["文法・表現パターン", "We often go to that cafe.", "あのカフェにはよく行く。（often：よく）"],
      ["文法・表現パターン", "How long have you lived in Japan?", "日本に住んでどのくらい？（How long have you ～?）"],
      ["文法・表現パターン", "I've been studying English for five years.", "英語を5年間勉強している。（have been ～ing：ずっと〜している）"],
      // ---- 旧アプリ「気持ちを伝える英語」（review.html）から移行（2026-11-06） ----
      ["気持ち・関係を伝える", "I care about you, and I want to be honest with you.", "君のことを大切に思っているし、正直に話したい。"],
      ["気持ち・関係を伝える", "Sometimes I struggle to explain my feelings in English.", "英語で気持ちを説明するのが難しいときがある。"],
      ["話し合い・意見の違い", "I want to understand how you see things.", "君がどう考えているのか理解したい。"],
      ["話し合い・意見の違い", "I don't want to pressure you to give me an answer.", "答えを出すようにプレッシャーをかけたいわけじゃない。"],
      ["話し合い・意見の違い", "I want us to figure out what's best for both of us.", "二人にとって何が一番いいか一緒に考えたい。"],
      ["話し合い・意見の違い", "I'm open to talking about our differences.", "意見の違いについて話し合うことに前向きだよ。"],
      ["話し合い・意見の違い", "I'm not trying to dismiss your point of view.", "君の考えを軽視しようとしているわけじゃない。"],
      ["気持ち・関係を伝える", "I might not always find the right words, but I'm trying to be honest.", "いつも適切な言葉が見つかるとは限らないけど、正直に伝えようとしている。"],
      ["気持ち・関係を伝える", "I don't think we need to have all the answers right now.", "今すべての答えを出す必要はないと思う。"],
      ["気持ち・関係を伝える", "I want to take our relationship seriously.", "僕たちの関係を真剣に考えたい。"],
      ["不安・悩みを受け止める", "Thank you for being honest with me.", "正直に話してくれてありがとう。"],
      ["気持ち・関係を伝える", "We might have things in common, too.", "僕たちには共通点もあるかもしれない。"],
      ["気持ち・関係を伝える", "We can take it one step at a time.", "お互いに一歩ずつ進んでいけばいい。"],
      ["気持ち・関係を伝える", "No one knows for sure what will happen.", "未来に何が起こるかは誰にも確実には分からない。"],
      ["気持ち・関係を伝える", "I think it's worth giving our relationship a chance.", "二人の関係に可能性を与えてみる価値があると思う。"],
      ["気持ち・関係を伝える", "I'd like us to take our time and see how things go.", "焦らずに時間をかけて、これからどうなるか一緒に見ていきたい。"],
      ["差別・人権・文化を話す", "I know these problems exist.", "こうした問題が存在することは分かっているよ。"],
      ["差別・人権・文化を話す", "I take these issues seriously.", "こうした問題を真剣に受け止めているよ。"],
      ["差別・人権・文化を話す", "Asians can face discrimination, too.", "アジア人も差別を受けることがあるよ。"],
      ["差別・人権・文化を話す", "Japan has problems with discrimination, too.", "日本にも差別の問題はあるよ。"],
      ["差別・人権・文化を話す", "I understand why you're worried.", "あなたが心配する理由は分かるよ。"],
      ["話し合い・意見の違い", "I may see things differently, but I want to understand you.", "違う見方をすることもあるけど、あなたを理解したい。"],
      ["話し合い・意見の違い", "Can you tell me more about how you feel?", "どんな気持ちなのか、もう少し聞かせてくれる？"],
      ["自分の経験・自分らしさ", "I don't think our different schedules are a problem.", "二人の生活リズムの違いは、問題じゃないと思う。"],
      ["自分の経験・自分らしさ", "I like you for who you are.", "ありのままのあなたが好きだよ。"],
      ["不安・悩みを受け止める", "You don't have to pretend to be okay.", "平気なふりをしなくていいよ。"],
      ["不安・悩みを受け止める", "I want to understand how you really feel.", "本当はどう感じているのか理解したい。"],
      ["不安・悩みを受け止める", "I might not know what to say, but I want to listen.", "何と言えばいいか分からないこともあるけど、話を聞きたい。"],
      ["不安・悩みを受け止める", "Thank you for telling me.", "話してくれてありがとう。"],
      ["不安・悩みを受け止める", "What feels the hardest for you?", "何が一番つらいと感じる？"],
      ["不安・悩みを受け止める", "I don't think that changes who you are.", "それで、あなた自身が変わるわけではないと思う。"],
      ["不安・悩みを受け止める", "I want to understand what is difficult for you.", "何が大変なのか理解したい。"],
      ["不安・悩みを受け止める", "You can talk to me about it if you want.", "話したかったら、僕に話してくれていいよ。"],
      ["謝る・誤解をとく", "I wasn't trying to make light of your worries.", "あなたの不安を軽く考えていたわけじゃないよ。"],
      ["謝る・誤解をとく", "I wanted to help, but I didn't know what to say.", "力になりたかったけど、何と言えばいいか分からなかったんだ。"],
      ["謝る・誤解をとく", "I'm still learning how to understand you better.", "もっとあなたを理解する方法を、今も学んでいるところだよ。"],
      ["短く言える版", "I care about you.", "君のことを大切に思っているよ。"],
      ["短く言える版", "I want to be honest.", "正直でいたいんだ。"],
      ["短く言える版", "I want to understand.", "理解したいんだ。"],
      ["短く言える版", "I see it differently.", "僕は違う見方をしているよ。"],
      ["短く言える版", "Can you tell me more?", "もう少し聞かせてくれる？"],
      ["短く言える版", "Our different schedules are okay with me.", "生活リズムが違っても、僕は気にしないよ。"],
      ["短く言える版", "I like you as you are.", "今の君のままが好きだよ。"],
      ["短く言える版", "I'm here to listen.", "話を聞くよ。"],
      ["短く言える版", "You can talk to me.", "僕に話していいんだよ。"],
      ["短く言える版", "You don't have to pretend.", "無理に平気なふりをしなくていいよ。"],
      ["短く言える版", "I take this seriously.", "この問題を真剣に受け止めているよ。"],
      ["短く言える版", "That shouldn't happen to anyone.", "誰に対しても、そんなことがあってはいけないよ。"],
      ["短く言える版", "I know this is a real problem.", "これは実際にある問題だと分かっているよ。"],
      ["短く言える版", "I understand your concern.", "君が心配する理由は分かるよ。"],
      ["短く言える版", "I want to hear your view.", "君の見方を聞きたいよ。"],
      ["短く言える版", "I might not know what to say.", "何と言えばいいか分からないかもしれない。"],
      ["短く言える版", "I'm not judging you.", "君を否定したいわけじゃないよ。"],
      ["短く言える版", "We can take our time.", "焦らず進めばいいよ。"],
      ["短く言える版", "One step at a time.", "一歩ずつ進もう。"],
      ["短く言える版", "I'm glad you told me.", "話してくれてうれしいよ。"],
      ["短く言える版", "I want to understand you better.", "もっと君のことを理解したい。"],
      ["短く言える版", "I might not understand everything, but I want to understand you.", "全部は理解できないかもしれないけど、君のことを理解したい。"],
      ["短く言える版", "I don't think our different schedules matter.", "生活リズムの違いは、大したことじゃないと思う。"],
      ["短く言える版", "I want to understand what it's like for you.", "君にとってどんな感じなのか理解したい。"],
      ["短く言える版", "I see your point.", "君の言いたいことは分かるよ。"],
      ["短く言える版", "I see it a little differently.", "僕は少し違う見方をしているよ。"],
      ["短く言える版", "Can you tell me why you feel that way?", "どうしてそう感じるのか教えてくれる？"],
      ["短く言える版", "I understand why that worries you.", "それが心配な理由は分かるよ。"],
      ["短く言える版", "Japan has issues, too.", "日本にも問題はあるよ。"],
      ["短く言える版", "I just want to understand.", "ただ理解したいんだ。"],
      ["短く言える版", "It's okay if we disagree.", "意見が違っていても大丈夫だよ。"],
      ["自分の経験・自分らしさ", "It took me a really long time to accept myself, too.", "僕自身も、自分を受け入れるまでにすごく時間がかかった。"],
      ["不安・悩みを受け止める", "My English isn't perfect yet, but I can listen.", "英語はまだ完璧じゃないけど、話を聞くことはできるよ。"],
      ["不安・悩みを受け止める", "Please feel free to talk to me about how you're feeling.", "どんな気持ちなのか、気軽に話してね。"],
      ["気持ち・関係を伝える", "I really want to understand you better.", "あなたのことをもっと理解したい。"],
      ["不安・悩みを受け止める", "I hope you have people around you who listen to you and support you.", "あなたの周りにも、話を聞いて支えてくれる人たちがいるといいな。"],
      ["話し合い・意見の違い", "Let's talk about these things again sometime.", "またいつか、こういうことについて話そうね。"],
      ["差別・人権・文化を話す", "I'll try to learn more English vocabulary related to racism, discrimination, and other social issues.", "人種差別や差別、社会問題に関する英語の語彙をもっと学ぶね。"],
      ["不安・悩みを受け止める", "It sounds like you went through some really difficult times back then.", "そのころ、とてもつらい時期を経験したんだね。"],
      ["不安・悩みを受け止める", "I might not fully understand your experiences, but I want to understand you better.", "あなたの経験を完全には理解できないかもしれないけど、もっと理解したい。"],
      ["話し合い・意見の違い", "Could you tell me a little more about that?", "それについて、もう少し聞かせてくれる？"],
      ["else / tell you what", "Would you like anything else?", "ほかに何か欲しい？／ほかに何かいる？"],
      ["else / tell you what", "Is anyone else coming?", "ほかに誰か来るの？"],
      ["else / tell you what", "What else do you want to do?", "ほかに何をしたい？"],
      ["else / tell you what", "Let's try somewhere else.", "ほかの場所に行ってみよう。"],
      ["else / tell you what", "We should leave now, or else we'll be late.", "もう出たほうがいいよ。そうしないと遅れるよ。"],
      ["else / tell you what", "You should ask someone else.", "ほかの人に聞いてみたほうがいいよ。"],
      ["else / tell you what", "Is there anything else you want to talk about?", "ほかに話したいことはある？"],
      ["else / tell you what", "Tell you what, let's get some coffee first.", "こうしよう。まずコーヒーでも飲もう。"],
      ["else / tell you what", "Tell you what, we could go hiking this weekend.", "そうだ、今週末ハイキングに行くのはどう？"],
      ["else / tell you what", "Tell you what, I'll cook if you do the dishes.", "こうしない？ 君が皿洗いをしてくれるなら、僕が料理するよ。"],
      ["気持ち・関係を伝える", "The time we spend together means a lot to me.", "一緒に過ごす時間は、僕にとってとても大切だよ。（mean a lot to me：私にとってとても大切）"],
      ["気持ち・関係を伝える", "I can't always explain my feelings well in English, but I want to keep trying.", "英語で気持ちをうまく説明できないこともあるけど、努力し続けたい。（can't always：いつもできるわけではない／keep trying：努力し続ける）"],
      ["話し合い・意見の違い", "I think we can talk things through even when we disagree.", "意見が違っても、話し合うことはできると思う。（talk things through：話し合って整理する／disagree：意見が合わない）"],
      ["気持ち・関係を伝える", "I want you to understand my feelings.", "君に僕の気持ちを理解してほしい。（want + 人 + to do：人に〜してほしい）"],
      ["話し合い・意見の違い", "I'm willing to listen to your opinion, too.", "君の意見も聞くつもりだよ。（be willing to：進んで〜するつもりがある）"],
      ["気持ち・関係を伝える", "I don't know if things will work out between us in the future, either.", "僕も、将来うまくいくかどうかは分からない。（work out：うまくいく／either：否定文で「〜も」）"],
      ["気持ち・関係を伝える", "I'd like us to understand each other better.", "もっとお互いを理解していきたい。（I'd like us to ...：二人で〜したい）"],
      ["気持ち・関係を伝える", "You don't need to promise me anything about the future.", "将来のことについて、僕に何かを約束する必要はないよ。（promise someone something：人に何かを約束する）"],
      ["気持ち・関係を伝える", "Even if things don't work out in the end, I don't think I'll regret trying.", "最後にうまくいかなかったとしても、試してみたことを後悔するとは思わない。（even if：たとえ〜でも／regret -ing：〜したことを後悔する）"],
      ["気持ち・関係を伝える", "I don't want to pressure you to develop romantic feelings.", "君に恋愛感情を持つようにプレッシャーをかけたいわけじゃない。（pressure someone to do：人に〜するようプレッシャーをかける）"],
      ["謝る・誤解をとく", "I'm sorry I dismissed something that matters to you.", "あなたにとって大切なことを軽く扱ってしまってごめんね。（dismiss something：物事を軽く扱う・重要でないとする。謝罪では相手の大切な気持ちを認める表現）"],
      ["差別・人権・文化を話す", "I learned more about French history and culture.", "フランスの歴史や文化について、もっと学んだよ。（learn more about：〜についてもっと学ぶ）"],
      ["差別・人権・文化を話す", "Now I understand why it matters to you.", "今なら、なぜそれがあなたにとって大切なのか分かるよ。（why it matters to you：なぜあなたにとって大切なのか）"],
      ["差別・人権・文化を話す", "I want to understand your background better.", "あなたの背景をもっと理解したい。（understand someone's background：相手の育った環境や背景を理解する）"],
      ["謝る・誤解をとく", "I didn't mean to hurt you, but I'm sorry if I did.", "傷つけるつもりはなかったけど、そう感じさせてしまったならごめんね。（I didn't mean to ...：〜するつもりはなかった。意図と相手への影響を分けて伝える表現）"],
      ["謝る・誤解をとく", "If I come across the wrong way, please tell me.", "もし私の言い方が違う意味に聞こえたら、教えてほしい。（come across the wrong way：意図と違う印象を与える）"],
      ["話し合い・意見の違い", "I'd like to hear more about your point of view.", "あなたの考えをもっと聞きたい。（point of view：視点・考え方。I'd like to は自然でやわらかい希望）"],
      ["話し合い・意見の違い", "Let's take our time and talk it through.", "急いで結論を出さずに、ゆっくり話し合おう。（take our time：焦らず時間をかける／talk it through：話し合って整理する）"],
      ["不安・悩みを受け止める", "Thank you for telling me how you feel.", "あなたの気持ちを聞かせてくれてありがとう。（tell me how you feel：どんな気持ちかを話してくれる）"],
      ["話し合い・意見の違い", "I think we can respect each other even when we disagree.", "同じ意見でなくても、お互いを尊重できると思う。（even when we disagree：意見が違うときでも）"],
      ["話し合い・意見の違い", "I don't want to put pressure on you.", "あなたにプレッシャーをかけたくない。（put pressure on someone：人にプレッシャーをかける）"],
      ["話し合い・意見の違い", "If there's something I don't understand, I'd like to ask you honestly.", "分からないことがあったら、正直に質問したい。（I'd like to ask：質問したい。分からないことを責めずに尋ねる姿勢を伝える）"],
      ["気持ち・関係を伝える", "It felt good talking to you today!", "今日はあなたと話せてよかった。（feel good + -ing：〜してよかった／話せて気持ちがよかった）"],
      ["不安・悩みを受け止める", "Thank you for opening up to me about your family.", "家族のことを打ち明けてくれてありがとう。（open up to someone：人に心を開く・打ち明ける）"],
      ["不安・悩みを受け止める", "Thank you for sharing what's been going on at work.", "仕事で最近何が起きているのか、話してくれてありがとう。（what's been going on：最近何が起きているか・どんな状況か）"],
      ["自分の経験・自分らしさ", "I went through some pretty difficult times myself.", "私自身もかなり大変な時期を経験した。（go through a difficult time：大変な時期を経験する／myself は「私自身も」）"],
      ["自分の経験・自分らしさ", "Life can feel frustrating and overwhelming sometimes.", "人生はときに、もどかしくていっぱいいっぱいに感じられる。（frustrating：もどかしい／overwhelming：圧倒される・いっぱいいっぱい）"],
      ["自分の経験・自分らしさ", "Since changing jobs, I've been feeling much better.", "転職してから、ずっと気持ちがかなり楽になっている。（since + -ing / since + 過去の時点：〜して以来／現在完了進行形で変化が続く）"],
      ["自分の経験・自分らしさ", "Sometimes I still feel very different from other people.", "ときどき、ほかの人たちとすごく違うと感じる。（feel different from ...：〜と違うと感じる）"],
      ["自分の経験・自分らしさ", "I'm trying to figure out how to fit into this world.", "この世界にどうやったら馴染めるのか模索している。（figure out how to ...：どうやって〜するかを考えて見つける／fit into：馴染む）"],
      ["不安・悩みを受け止める", "I really hope things start getting better soon.", "早く状況がよくなるといいな。（hope + 文：〜だといいと願う／get better：よくなる）"],
      ["不安・悩みを受け止める", "I hope you have friends who support and understand you.", "あなたを支え、理解してくれる友達がいるといいな。（who support and understand you：あなたを支え理解してくれる）"],
      ["単語・熟語 (形容詞＋名詞)", "make a difficult decision", "難しい決断をする（形容詞 difficult が名詞 decision を説明する）"],
      ["単語・熟語 (形容詞＋名詞)", "feel comfortable", "安心する・落ち着く（feel ＋ 形容詞：〜と感じる）"],
      ["単語・熟語 (形容詞＋名詞)", "a healthy relationship", "健全な関係"],
      ["単語・熟語 (形容詞＋名詞)", "a tough question", "難しい質問（tough：難しい・手ごわい）"],
      ["単語・熟語 (形容詞＋名詞)", "mixed feelings", "複雑な気持ち（相反する気持ちがまざっている）"],
      ["単語・熟語 (形容詞＋名詞)", "a good chance", "十分な可能性・可能性が高い"],
      ["単語・熟語 (形容詞＋名詞)", "a deep conversation", "深い話（deep は抽象的な内容にも使える）"],
      ["単語・熟語 (形容詞＋名詞)", "a serious mistake", "重大な間違い"],
      ["単語・熟語 (形容詞＋名詞)", "be worried about the future", "将来が心配（be worried about ～：～が心配だ）"],
      ["構文暗唱・中学レベル", "I am tired today.", "今日は疲れている。（be動詞）"],
      ["構文暗唱・中学レベル", "She lives in Tokyo.", "彼女は東京に住んでいる。（三単現の s）"],
      ["構文暗唱・中学レベル", "I don't eat meat.", "肉は食べない。（一般動詞の否定）"],
      ["構文暗唱・中学レベル", "Do you like cats?", "猫は好き？（一般動詞の疑問）"],
      ["構文暗唱・中学レベル", "I went to Kyoto last week.", "先週京都に行った。（過去形）"],
      ["構文暗唱・中学レベル", "I'm going to see a movie tomorrow.", "明日映画を見に行く予定。（be going to）"],
      ["構文暗唱・中学レベル", "I'll call you later.", "あとで電話するね。（will：その場で決めたこと）"],
      ["構文暗唱・中学レベル", "I'm cooking dinner now.", "今、夜ごはんを作ってる。（現在進行形）"],
      ["構文暗唱・中学レベル", "I was sleeping when you called.", "電話をもらったとき寝てた。（過去進行形）"],
      ["構文暗唱・中学レベル", "I can't swim very well.", "泳ぐのはあまり得意じゃない。（can't ＋ 動詞）"],
      ["構文暗唱・中学レベル", "You have to try this!", "これ食べてみて！（have to：〜しなきゃ）"],
      ["構文暗唱・中学レベル", "You don't have to hurry.", "急がなくていいよ。（don't have to：〜しなくていい）"],
      ["構文暗唱・中学レベル", "I want to go to France someday.", "いつかフランスに行きたい。（want to ＋ 動詞）"],
      ["構文暗唱・中学レベル", "I like reading books.", "本を読むのが好き。（動名詞 ～ing）"],
      ["構文暗唱・中学レベル", "I went to the store to buy milk.", "牛乳を買いに店に行った。（目的の to）"],
      ["構文暗唱・中学レベル", "This is the best ramen in Tokyo.", "これは東京で一番おいしいラーメン。（最上級）"],
      ["構文暗唱・中学レベル", "She is taller than me.", "彼女は私より背が高い。（比較級）"],
      ["構文暗唱・中学レベル", "There is a nice cafe near my house.", "家の近くにいいカフェがある。（There is）"],
      ["構文暗唱・中学レベル", "Can you show me the way?", "道を教えてくれる？（show 人 物）"],
      ["構文暗唱・中学レベル", "Your smile makes me happy.", "あなたの笑顔を見ると幸せになる。（make 人 形容詞）"],
      ["構文暗唱・中学レベル", "I have been to Osaka twice.", "大阪には2回行ったことがある。（現在完了・経験）"],
      ["構文暗唱・中学レベル", "I have known her for five years.", "彼女とは5年来の知り合い。（現在完了・継続）"],
      ["構文暗唱・中学レベル", "When I was a child, I lived in Osaka.", "子どものころ大阪に住んでいた。（when ＋ 文）"],
      ["構文暗唱・中学レベル", "If it rains, let's stay home.", "雨が降ったら家にいよう。（if ＋ 現在形）"],
      ["構文暗唱・中学レベル", "I stayed home because I was sick.", "体調が悪かったので家にいた。（because ＋ 理由）"],
      ["構文暗唱・中学レベル", "It's easy to make this.", "これを作るのは簡単。（It is ～ to ...）"],
      ["構文暗唱・中学レベル", "I think that you are right.", "あなたの言う通りだと思う。（I think that ＋ 文）"],
      ["構文暗唱・中学レベル", "Do you know where the station is?", "駅がどこにあるか知ってる？（間接疑問）"],
      ["構文暗唱・中学レベル", "This is the book I bought yesterday.", "これが昨日買った本。（名詞 ＋ 主語 ＋ 動詞）"],
      ["構文暗唱・中学レベル", "I'm looking forward to seeing you.", "会えるのを楽しみにしてる。（look forward to ～ing）"],
      ["構文暗唱・高校基礎", "I wish I could speak French.", "フランス語が話せたらいいのに。（I wish ＋ 過去形）"],
      ["構文暗唱・高校基礎", "If I were you, I would talk to her.", "私があなたなら、彼女と話すよ。（仮定法過去）"],
      ["構文暗唱・高校基礎", "If I had known, I would have helped you.", "知っていたら手伝ったのに。（仮定法過去完了）"],
      ["構文暗唱・高校基礎", "I had my hair cut yesterday.", "昨日髪を切ってもらった。（have ＋ 物 ＋ 過去分詞）"],
      ["構文暗唱・高校基礎", "My mother made me study every day.", "母は私に毎日勉強させた。（make 人 ＋ 動詞）"],
      ["構文暗唱・高校基礎", "Let me help you.", "手伝わせて。（let 人 ＋ 動詞）"],
      ["構文暗唱・高校基礎", "I want you to meet my friends.", "友達に会ってほしい。（want 人 to ～）"],
      ["構文暗唱・高校基礎", "He asked me to wait.", "彼に待つように頼まれた。（ask 人 to ～）"],
      ["構文暗唱・高校基礎", "The man who lives next door is very kind.", "隣に住んでいる男性はとても親切。（関係代名詞 who）"],
      ["構文暗唱・高校基礎", "This is the place where we first met.", "ここは私たちが初めて会った場所。（関係副詞 where）"],
      ["構文暗唱・高校基礎", "What I want is a little more time.", "私がほしいのは、もう少しの時間。（関係代名詞 what）"],
      ["構文暗唱・高校基礎", "I'm used to waking up early.", "早起きには慣れている。（be used to ～ing）"],
      ["構文暗唱・高校基礎", "I used to live in Osaka.", "以前は大阪に住んでいた。（used to：以前は〜だった）"],
      ["構文暗唱・高校基礎", "It's too cold to go outside.", "寒すぎて外に出られない。（too ～ to ...）"],
      ["構文暗唱・高校基礎", "She is kind enough to help everyone.", "彼女はみんなを助けるほど親切だ。（～ enough to ...）"],
      ["構文暗唱・高校基礎", "I was so tired that I fell asleep.", "疲れすぎて寝てしまった。（so ～ that ...）"],
      ["構文暗唱・高校基礎", "The more you practice, the better you get.", "練習すればするほど上手くなる。（the 比較級, the 比較級）"],
      ["構文暗唱・高校基礎", "This bag is twice as big as mine.", "このかばんは私のかばんの2倍の大きさ。（twice as ～ as）"],
      ["構文暗唱・高校基礎", "She speaks not only English but also French.", "彼女は英語だけでなくフランス語も話す。（not only A but also B）"],
      ["構文暗唱・高校基礎", "It was this cafe that we went to first.", "最初に行ったのはこのカフェだった。（強調構文 It is ～ that）"],
      ["構文暗唱・高校基礎", "I have been waiting for an hour.", "1時間ずっと待ってる。（現在完了進行形）"],
      ["構文暗唱・高校基礎", "By the time I arrived, the movie had started.", "着いたときには映画が始まっていた。（過去完了）"],
      ["構文暗唱・高校基礎", "The book was written by a French author.", "その本はフランスの作家によって書かれた。（受け身）"],
      ["構文暗唱・高校基礎", "I'm interested in French culture.", "フランスの文化に興味がある。（be interested in）"],
      ["構文暗唱・高校基礎", "Having finished work, I went home.", "仕事を終えて家に帰った。（分詞構文）"],
      ["構文暗唱・高校基礎", "I don't know whether he will come.", "彼が来るかどうか分からない。（whether：〜かどうか）"],
      ["構文暗唱・高校基礎", "You should have told me.", "言ってくれればよかったのに。（should have ＋ 過去分詞）"],
      ["構文暗唱・高校基礎", "It seems that she is busy.", "彼女は忙しいみたい。（It seems that ＋ 文）"],
      ["構文暗唱・高校基礎", "It is important for us to talk.", "私たちが話し合うことは大切だ。（It is ～ for 人 to ...）"],
      ["構文暗唱・高校基礎", "I'd rather stay home tonight.", "今夜はむしろ家にいたい。（would rather ＋ 動詞）"],
      ["会う直前・会ったときの一言", "I missed you!", "会いたかった！（miss：いなくてさみしい）"],
      ["会う直前・会ったときの一言", "I've been looking forward to seeing you all week.", "今週ずっと会えるのを楽しみにしてたよ。（have been ～ing：ずっと〜してた）"],
      ["会う直前・会ったときの一言", "You look so beautiful tonight.", "今夜すごくきれいだね。（look ＋ 形容詞）"],
      ["会う直前・会ったときの一言", "I love your outfit today!", "今日の服すごくいいね！（outfit：コーディネート）"],
      ["会う直前・会ったときの一言", "That looks great on you.", "それすごく似合ってるね。（look great on 人）"],
      ["会う直前・会ったときの一言", "Your hair looks really nice today.", "今日の髪型すごくいいね。"],
      ["会う直前・会ったときの一言", "You're so cute today.", "今日すごくかわいいね。"],
      ["会う直前・会ったときの一言", "Thank you for making time for me. I know you're busy.", "時間を作ってくれてありがとう。忙しいのに。"],
      ["会う直前・会ったときの一言", "Thanks for coming all the way here.", "わざわざ来てくれてありがとう。（all the way：はるばる）"],
      ["会う直前・会ったときの一言", "I'm so happy we could meet today.", "今日会えて本当にうれしい。"],
      ["会う直前・会ったときの一言", "How was your day today?", "今日はどんな一日だった？"],
      ["会う直前・会ったときの一言", "How did your interview go?", "面接どうだった？"],
      ["会う直前・会ったときの一言", "You must be tired. Thanks for coming anyway.", "疲れてるでしょ。それでも来てくれてありがとう。"],
      ["会う直前・会ったときの一言", "Are you hungry?", "お腹すいてる？"],
      ["会う直前・会ったときの一言", "What do you feel like eating?", "何食べたい気分？（feel like ～ing／名詞：〜したい気分）"],
      ["会う直前・会ったときの一言", "I found a nice place. I think you'll like it.", "いいお店見つけたよ。気に入ると思う。"],
      ["会う直前・会ったときの一言", "I brought you something small.", "ちょっとしたものを持ってきたよ。"],
      ["会う直前・会ったときの一言", "I'm here! Where are you?", "着いたよ！どこにいる？"],
      ["会う直前・会ったときの一言", "I'm right by the ticket gate.", "改札のすぐそばにいるよ。（ticket gate：改札）"],
      ["会う直前・会ったときの一言", "I'll be there in five minutes.", "あと5分で着くよ。（in ＋ 時間：〜後に）"],
      ["会う直前・会ったときの一言", "Sorry I'm late! Thanks for waiting.", "遅れてごめん！待っててくれてありがとう。"],
      ["会う直前・会ったときの一言", "Shall we go?", "じゃあ行こうか？"],
      // ---- 会う前の練習・旧ロールプレイ・旧手紙の文（2026-11-16） ----
      ["会う前：食事", "What are you in the mood for?", "何が食べたい気分？"],
      ["会う前：食事", "Everything looks so good. What do you recommend?", "全部おいしそう。おすすめは何？"],
      ["会う前：食事", "Can I try a bite of yours?", "一口もらってもいい？"],
      ["会う前：食事", "Do you want to share a few dishes?", "いくつかシェアしない？"],
      ["会う前：食事", "This is delicious! Try it.", "これおいしい！食べてみて。"],
      ["会う前：食事", "I'm stuffed. I can't eat another bite.", "もうお腹いっぱい。一口も入らないよ。"],
      ["会う前：食事", "Is there anything you can't eat?", "食べられないものはある？"],
      ["会う前：食事", "I'll get this one. It's on me.", "ここは私が払うよ。ごちそうする。"],
      ["会う前：食事", "Let's split the bill.", "割り勘にしよう。"],
      ["会う前：食事", "Could we get the check, please?", "お会計をお願いします。"],
      ["会う前：食事", "Could I have a glass of water, please?", "お水をいただけますか？"],
      ["会う前：食事", "Is this spicy?", "これは辛いですか？"],
      ["会う前：食事", "What should we order for dessert?", "デザートは何にしよう？"],
      ["会う前：食事", "Thank you for the lovely dinner.", "素敵なディナーをありがとう。"],
      ["会う前：食事", "Cheers! To us!", "乾杯！私たちに！"],
      ["会う前：観光", "Where do you want to go first?", "まずどこに行きたい？"],
      ["会う前：観光", "Let's take a photo together.", "一緒に写真を撮ろう。"],
      ["会う前：観光", "Could you take a picture of us, please?", "私たちの写真を撮っていただけますか？"],
      ["会う前：観光", "How far is it from here?", "ここからどのくらいですか？"],
      ["会う前：観光", "Shall we walk or take the train?", "歩く？それとも電車にする？"],
      ["会う前：観光", "This view is incredible.", "この景色、本当に素敵。"],
      ["会う前：観光", "I've always wanted to come here.", "ずっとここに来たかったんだ。"],
      ["会う前：観光", "Are you getting tired? Let's take a break.", "疲れてない？ちょっと休憩しよう。"],
      ["会う前：観光", "What's that building over there?", "あそこの建物は何？"],
      ["会う前：観光", "Let's pick up a souvenir.", "お土産を買おう。"],
      ["会う前：観光", "Which way is the station?", "駅はどっちですか？"],
      ["会う前：観光", "Hold my hand so we don't get lost.", "はぐれないように手をつないでおこう。"],
      ["会う前：観光", "I'll show you my favorite spot.", "お気に入りの場所を案内するね。"],
      ["会う前：観光", "Do you want to check that out?", "あれ、見に行ってみる？"],
      ["会う前：家で過ごす", "Make yourself at home.", "くつろいでね。"],
      ["会う前：家で過ごす", "Would you like something to drink?", "何か飲む？"],
      ["会う前：家で過ごす", "What do you feel like watching?", "何を観たい気分？"],
      ["会う前：家で過ごす", "Let's cook together tonight.", "今夜は一緒に料理しよう。"],
      ["会う前：家で過ごす", "Can you pass me the salt?", "塩を取ってもらえる？"],
      ["会う前：家で過ごす", "I love just relaxing with you like this.", "こうやってあなたとのんびりするの、大好き。"],
      ["会う前：家で過ごす", "Do you want to play a game?", "ゲームする？"],
      ["会う前：家で過ごす", "Are you comfortable? Do you need a blanket?", "快適？ブランケットいる？"],
      ["会う前：家で過ごす", "Let's do nothing today.", "今日は何もしないで過ごそう。"],
      ["会う前：家で過ごす", "I'll do the dishes.", "洗い物は私がやるね。"],
      ["会う前：家で過ごす", "Stay a little longer.", "もう少しゆっくりしていって。"],
      ["会う前：家で過ごす", "I had such a cozy time with you.", "あなたとすごく心地いい時間を過ごせたよ。"],
      ["会う前：家で過ごす", "Shall we order takeout?", "出前（テイクアウト）を頼もうか？"],
      ["会う前：再会・別れ際", "I missed you so much.", "すごく会いたかったよ。"],
      ["会う前：再会・別れ際", "It's so good to see you.", "会えて本当にうれしい。"],
      ["会う前：再会・別れ際", "How was your trip?", "道中はどうだった？"],
      ["会う前：再会・別れ際", "I can't believe it's already time to go.", "もう帰る時間なんて信じられない。"],
      ["会う前：再会・別れ際", "Text me when you get home.", "家に着いたら連絡してね。"],
      ["会う前：再会・別れ際", "I'll miss you. See you soon!", "寂しくなるよ。また近いうちにね！"],
      ["場面で言う（旧ロールプレイ）", "Not yet, could we have a few more minutes?", "【レストランで注文する】まだ決まっていないので、もう少し時間がほしいと伝える"],
      ["場面で言う（旧ロールプレイ）", "Could we have some water, please?", "【レストランで注文する】お水をお願いする"],
      ["場面で言う（旧ロールプレイ）", "I'll have the pasta. Is it spicy?", "【レストランで注文する】パスタを頼み、辛いかどうか聞く"],
      ["場面で言う（旧ロールプレイ）", "That's all for now. We'll order dessert later.", "【レストランで注文する】それで全部。デザートはあとで頼むと伝える"],
      ["場面で言う（旧ロールプレイ）", "I ordered the pasta. Do you want to try a bite?", "【食事しながらおしゃべり】パスタを頼んだと伝え、一口食べるか聞く"],
      ["場面で言う（旧ロールプレイ）", "Yes, please! Wow, this is really good.", "【食事しながらおしゃべり】ぜひ食べたい、と答える"],
      ["場面で言う（旧ロールプレイ）", "It was busy, but I was looking forward to seeing you today.", "【食事しながらおしゃべり】忙しかったけど、今日会えるのを楽しみにしていたと伝える"],
      ["場面で言う（旧ロールプレイ）", "Let's make a toast. Cheers!", "【食事しながらおしゃべり】乾杯しよう、と言う"],
      ["場面で言う（旧ロールプレイ）", "It was delicious, thank you.", "【お会計をする】とてもおいしかったと伝える"],
      ["場面で言う（旧ロールプレイ）", "Could we have the check, please?", "【お会計をする】お会計をお願いする"],
      ["場面で言う（旧ロールプレイ）", "Thank you too. I had a wonderful evening.", "【お会計をする】こちらこそ、素敵な夜だったと伝える"],
      ["場面で言う（旧ロールプレイ）", "Thank you! Could you take one more?", "【写真をお願いする】お礼を言って、もう一枚お願いする"],
      ["場面で言う（旧ロールプレイ）", "It's our first time here.", "【写真をお願いする】今日が初めてだと答える"],
      ["場面で言う（旧ロールプレイ）", "Thank you, you too!", "【写真をお願いする】お礼を言って返す"],
      ["場面で言う（旧ロールプレイ）", "Let's ask someone for directions.", "【道を尋ねる】誰かに道を聞こうと提案する"],
      ["場面で言う（旧ロールプレイ）", "Excuse me, how do I get to the station?", "【道を尋ねる】駅への行き方を尋ねる"],
      ["場面で言う（旧ロールプレイ）", "Straight two blocks, then left. Is it far?", "【道を尋ねる】確認して、遠いかどうか聞く"],
      ["場面で言う（旧ロールプレイ）", "Thank you so much for your help!", "【道を尋ねる】お礼を言う"],
      ["場面で言う（旧ロールプレイ）", "It's incredible. I'm so glad we came.", "【観光デート中の会話】本当に素晴らしいと同意し、来られてうれしいと伝える"],
      ["場面で言う（旧ロールプレイ）", "A little. Let's take a break.", "【観光デート中の会話】少し疲れたので休みたいと答える"],
      ["場面で言う（旧ロールプレイ）", "Sounds good! I'd love something warm to drink.", "【観光デート中の会話】いいね、温かい飲み物が飲みたいと答える"],
      ["場面で言う（旧ロールプレイ）", "Okay! Let's pick out matching souvenirs.", "【観光デート中の会話】お揃いのお土産を買おうと提案する"],
      ["場面で言う（旧ロールプレイ）", "Thank you! Your place is so nice.", "【家でくつろぐ】お礼を言って、素敵な部屋だと伝える"],
      ["場面で言う（旧ロールプレイ）", "Coffee would be great, thank you.", "【家でくつろぐ】コーヒーをお願いする"],
      ["場面で言う（旧ロールプレイ）", "I feel like watching a comedy.", "【家でくつろぐ】コメディ映画が観たいと答える"],
      ["場面で言う（旧ロールプレイ）", "I'm fine. I just want to sit next to you.", "【家でくつろぐ】大丈夫、あなたの隣にいたいと伝える"],
      ["場面で言う（旧ロールプレイ）", "How about pasta?", "【一緒に料理する】パスタを作ろうと提案する"],
      ["場面で言う（旧ロールプレイ）", "Sure! Where's the knife?", "【一緒に料理する】快く引き受け、包丁はどこか聞く"],
      ["場面で言う（旧ロールプレイ）", "I will. Can you pass me the salt?", "【一緒に料理する】気をつけると言い、塩を取ってもらうよう頼む"],
      ["場面で言う（旧ロールプレイ）", "I can't wait to eat it.", "【一緒に料理する】食べるのが待ちきれないと伝える"],
      ["場面で言う（旧ロールプレイ）", "I missed you too! It's so good to see you.", "【待ち合わせで再会】自分も会いたかったと返す"],
      ["場面で言う（旧ロールプレイ）", "It was a little long, but seeing you made me feel better.", "【待ち合わせで再会】少し長かったけど、会えて元気が出たと答える"],
      ["場面で言う（旧ロールプレイ）", "I'm starving. Let's eat!", "【待ち合わせで再会】お腹ぺこぺこだと答える"],
      ["場面で言う（旧ロールプレイ）", "Me neither. Time went by so fast.", "【別れ際のあいさつ】あっという間だったと同意する"],
      ["場面で言う（旧ロールプレイ）", "Me too. I was so happy to be with you.", "【別れ際のあいさつ】こちらこそ、一緒にいられて幸せだったと伝える"],
      ["場面で言う（旧ロールプレイ）", "I will. I'll text you as soon as I get home.", "【別れ際のあいさつ】着いたらすぐ連絡すると約束する"],
      ["場面で言う（旧ロールプレイ）", "I'll miss you too. See you soon!", "【別れ際のあいさつ】自分も寂しい、また近いうちに会おうと言う"],
      ["メッセージの一言（旧・手紙）", "Happy birthday.", "お誕生日おめでとう。"],
      ["メッセージの一言（旧・手紙）", "I'm so grateful that you were born.", "あなたが生まれてきてくれたことに、心から感謝しています。"],
      ["メッセージの一言（旧・手紙）", "Every day with you is a treasure to me.", "あなたと過ごす毎日が、私の宝物です。"],
      ["メッセージの一言（旧・手紙）", "Let's laugh a lot together this year, too.", "今年も一緒にたくさん笑いましょう。"],
      ["メッセージの一言（旧・手紙）", "Meeting you is the best thing that has ever happened to me.", "あなたに出会えたことが、私の人生で一番うれしいことです。"],
      ["メッセージの一言（旧・手紙）", "Please let me keep supporting you, always by your side.", "これからも、あなたの一番近くで支えさせてください。"],
      ["メッセージの一言（旧・手紙）", "I love you with all my heart.", "心から愛しています。"],
      ["メッセージの一言（旧・手紙）", "Today is our anniversary.", "今日は私たちの記念日ですね。"],
      ["メッセージの一言（旧・手紙）", "Every day since I met you has been so much fun.", "あなたと出会ってから、毎日がとても楽しいです。"],
      ["メッセージの一言（旧・手紙）", "I want to keep making memories with you, always.", "これからもずっと、一緒に思い出を作っていきたいです。"],
      ["メッセージの一言（旧・手紙）", "Happy anniversary.", "記念日おめでとう。"],
      ["メッセージの一言（旧・手紙）", "Your kindness has saved me more times than I can count.", "あなたの優しさに、何度も救われてきました。"],
      ["メッセージの一言（旧・手紙）", "I want to walk into the future with you.", "この先の未来も、あなたと歩んでいきたいです。"],
      ["メッセージの一言（旧・手紙）", "Thank you so much for everything.", "いつも本当にありがとう。"],
      ["メッセージの一言（旧・手紙）", "Your kindness encourages me every day.", "あなたの優しさに、毎日励まされています。"],
      ["メッセージの一言（旧・手紙）", "I can't put it into words, but my heart is full of gratitude.", "うまく言えないけれど、感謝の気持ちでいっぱいです。"],
      ["メッセージの一言（旧・手紙）", "I'm truly grateful to have you by my side.", "あなたがそばにいてくれることに、心から感謝しています。"],
      ["メッセージの一言（旧・手紙）", "Even in hard times, your words kept me going.", "つらいときも、あなたの言葉に支えられました。"],
      ["メッセージの一言（旧・手紙）", "Thank you so much. I love you.", "本当にありがとう。大好きです。"],
      ["メッセージの一言（旧・手紙）", "You seem so busy lately.", "最近、忙しそうですね。"],
      ["メッセージの一言（旧・手紙）", "I'm a little worried you might be pushing yourself too hard.", "無理しすぎていないか、少し心配しています。"],
      ["メッセージの一言（旧・手紙）", "I know you'll be fine. I'm always cheering for you.", "あなたならきっと大丈夫。いつでも応援しています。"],
      ["メッセージの一言（旧・手紙）", "I know how hard you are working.", "あなたが頑張っているのを、ちゃんと知っています。"],
      ["メッセージの一言（旧・手紙）", "Even on days when things don't go well, your worth doesn't change.", "うまくいかない日があっても、あなたの価値は変わりません。"],
      ["メッセージの一言（旧・手紙）", "I'll always be on your side.", "私はずっとあなたの味方です。"],
      ["メッセージの一言（旧・手紙）", "How are you doing?", "元気にしていますか？"],
      ["メッセージの一言（旧・手紙）", "Today, I suddenly thought of you.", "今日はふとした瞬間に、あなたのことを思い出しました。"],
      ["メッセージの一言（旧・手紙）", "I'm doing my best every day, looking forward to seeing you.", "会える日を楽しみに、毎日頑張っています。"],
      ["メッセージの一言（旧・手紙）", "Being apart makes me realize how much you mean to me.", "離れていると、あなたの大切さがよく分かります。"],
      ["メッセージの一言（旧・手紙）", "There are so many nights when I just want to hear your voice.", "声が聞きたくなる夜がたくさんあります。"],
      ["メッセージの一言（旧・手紙）", "When we meet again, please let me hold you tight.", "次に会えたら、強く抱きしめさせてください。"],
      ["メッセージの一言（旧・手紙）", "I'm sorry about the other day.", "このあいだは、ごめんなさい。"],
      ["メッセージの一言（旧・手紙）", "I never meant to hurt you.", "あなたを傷つけるつもりはありませんでした。"],
      ["メッセージの一言（旧・手紙）", "I'd be happy if we could talk again, slowly.", "もう一度、ゆっくり話せたらうれしいです。"],
      ["メッセージの一言（旧・手紙）", "I regret that my words hurt you.", "自分の言葉があなたを傷つけたこと、反省しています。"],
      ["メッセージの一言（旧・手紙）", "I will cherish your feelings more.", "あなたの気持ちを、もっと大切にします。"],
      ["メッセージの一言（旧・手紙）", "If you can forgive me, I'd like to start again.", "許してもらえるなら、もう一度やり直したいです。"],
      ["メッセージの一言（旧・手紙）", "Hey, long time no see! How've you been?", "久しぶり！元気？"],
      ["メッセージの一言（旧・手紙）", "How's everything? I suddenly felt like reaching out.", "最近どう？ふと連絡したくなっちゃった。"],
      ["メッセージの一言（旧・手紙）", "Let's talk again soon.", "またすぐ話そうね。"],
      ["メッセージの一言（旧・手紙）", "Long time no see. How have you been?", "お久しぶりです。元気にしていましたか？"],
      ["メッセージの一言（旧・手紙）", "I'm looking forward to a day when we can talk slowly.", "今度、ゆっくり話せる日を楽しみにしています。"],
      ["メッセージの一言（旧・手紙）", "Good morning! Let's make today a great one.", "おはよう！今日もいい一日にしようね。"],
      ["メッセージの一言（旧・手紙）", "What's on your schedule today?", "今日の予定は？"],
      ["メッセージの一言（旧・手紙）", "Good morning. Did you sleep well?", "おはよう。よく眠れた？"],
      ["メッセージの一言（旧・手紙）", "Don't push yourself today.", "今日も無理しないでね。"],
      ["メッセージの一言（旧・手紙）", "Goodnight! Talk tomorrow.", "おやすみ！また明日ね。"],
      ["メッセージの一言（旧・手紙）", "Sweet dreams!", "いい夢を！"],
      ["メッセージの一言（旧・手紙）", "You worked hard today.", "今日もおつかれさま。"],
      ["メッセージの一言（旧・手紙）", "Get some good rest. Goodnight.", "ゆっくり休んでね。おやすみ。"],
      ["メッセージの一言（旧・手紙）", "Something funny happened today.", "今日ね、ちょっとおもしろいことがあったよ。"],
      ["メッセージの一言（旧・手紙）", "I'll tell you about it later!", "あとで話すね！"],
      ["メッセージの一言（旧・手紙）", "I've been thinking about you all day.", "今日は一日中あなたのことを考えていたよ。"],
      ["メッセージの一言（旧・手紙）", "When can we meet next?", "次はいつ会えるかな？"],
      ["メッセージの一言（旧・手紙）", "I suddenly wanted to see your face.", "今ふと、あなたの顔が見たくなった。"],
      ["メッセージの一言（旧・手紙）", "It'd be nice just to hear your voice.", "声だけでも聞けたらうれしいな。"],
      ["メッセージの一言（旧・手紙）", "Good luck today! You can do it!", "今日の本番、頑張って！"],
      ["メッセージの一言（旧・手紙）", "Let me know how it went.", "終わったら教えてね。"],
      ["メッセージの一言（旧・手紙）", "You'll be fine. I'm cheering for you all the way.", "あなたなら大丈夫。ずっと応援してるよ。"],
      ["メッセージの一言（旧・手紙）", "Don't push yourself. Just do what you always do.", "無理せず、いつも通りでいいからね。"],
      ["メッセージの一言（旧・手紙）", "Sorry for the late reply!", "返信が遅くなってごめんね！"],
      ["メッセージの一言（旧・手紙）", "I was so swamped.", "バタバタしてたんだ。"],
      ["メッセージの一言（旧・手紙）", "I'm sorry for taking so long to reply.", "返事が遅くなってごめんなさい。"],
      ["メッセージの一言（旧・手紙）", "Thank you for waiting for me.", "待っていてくれてありがとう。"],
      ["メッセージの一言（旧・手紙）", "Are you free this weekend?", "今度の週末、空いてる？"],
      ["メッセージの一言（旧・手紙）", "Let's go get something to eat together!", "一緒にご飯に行こうよ！"],
      ["メッセージの一言（旧・手紙）", "I can't wait for the next time we meet.", "次に会える日が待ち遠しいな。"],
      ["メッセージの一言（旧・手紙）", "Could you tell me which days work for you?", "都合のいい日を教えてもらえる？"]
  ];

  const KEY_DATA = 'english_app_data';
  const KEY_CUSTOM = 'english_app_custom_phrases';
  const CUSTOM_CAT = 'マイ単語・フレーズ';
  const BACKUP_APP_ID = 'english-app-backup';

  /* ---------- 基本ユーティリティ ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // 端末のローカル日付 (YYYY-MM-DD)。toISOString() はUTC基準で日本では朝9時まで前日になるため使わない
  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); return true; } catch (e) { return false; } }


  /* ---------- 👆 単語タップで意味（長文リスニングなど） ----------
     EA.wordTap(root)：root の中の .wt-en の英文を単語ごとにタップできるようにする。
     意味は ① word-data.js の熟語（WT_IDIOMS）と、文に入っているマイ単語・フレーズの短い表現 ② LISTEN_WORDS ③ WT_DICT ④ 無ければ翻訳API（端末に保存） */
  const WT_CACHE = 'english_app_wtcache';
  function wtCss() {
    if (document.getElementById('wtStyle')) return;
    const st = document.createElement('style'); st.id = 'wtStyle';
    st.textContent = '.wt{cursor:pointer;border-radius:3px;}.wt:active,.wt.on{background:#fde68a;}' +
      '#wtPop{position:absolute;z-index:9999;max-width:min(320px,92vw);background:#1e293b;color:#fff;border-radius:10px;padding:0.55rem 0.7rem;font-size:0.85rem;line-height:1.5;box-shadow:0 6px 18px rgba(0,0,0,0.25);}' +
      '#wtPop b{color:#fde68a;}#wtPop .id{border-bottom:1px solid #475569;margin-bottom:0.35rem;padding-bottom:0.35rem;}#wtPop .id b{color:#a5f3fc;}#wtPop .id1{font-size:0.95rem;}#wtPop .wd{opacity:0.85;font-size:0.8rem;}' +
      '#wtPop .ps{display:inline-block;font-size:0.68rem;line-height:1.3;padding:0 0.35rem;margin-left:0.3rem;border-radius:4px;background:#475569;color:#e2e8f0;vertical-align:1px;font-weight:normal;}#wtPop .ps.id{background:#0e7490;border:none;margin-bottom:0;padding-bottom:0;}#wtPop .bt{display:flex;gap:6px;margin-top:0.4rem;}#wtPop button{background:#334155;color:#fff;border:none;border-radius:6px;padding:0.2rem 0.5rem;font-size:0.8rem;cursor:pointer;}' +
      '#wtPop .ipa{font-size:0.85rem;color:#cbd5e1;margin-top:0.15rem;}#wtPop .ipa:empty{display:none;}#wtPop .ipa-t{font-family:"Lucida Sans Unicode","Arial Unicode MS","Noto Sans",sans-serif;color:#fde68a;}#wtPop .ipa-r{font-size:0.7rem;opacity:0.7;margin-left:6px;}' +
      '#wtPop .fm,#wtPop .fx{border-top:1px solid #475569;margin-top:0.4rem;padding-top:0.35rem;}#wtPop .fmh{font-size:0.72rem;color:#94a3b8;font-weight:700;}#wtPop .fmi{font-size:0.82rem;padding:1px 0;}#wtPop .fmi b{color:#e2e8f0;}#wtPop .fmi.me b{color:#fde68a;}#wtPop .fmi .ps{margin-left:0;min-width:3.2em;text-align:center;}' +
      '#wtPop .fxe{font-size:0.88rem;color:#fff;}#wtPop .fxj{font-size:0.78rem;color:#cbd5e1;}#wtPop .fxs{padding:0 0.35rem;font-size:0.78rem;}#wtPop{max-height:70vh;overflow-y:auto;}';
    document.head.appendChild(st);
  }
  function wtWrap(el) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walk.nextNode()) {
      const n = walk.currentNode, pe = n.parentElement, okEl = pe.closest('.wt-ok');
      // .wt-ok の中（くわしく の中身など）は .no-wt があってもタップできる。ボタン・カタカナの中はそのまま除く
      const blk = okEl ? pe.closest('button,.wt,.kana-auto,.kana-line,.ll-who') : pe.closest('button,.wt,.no-wt,.kana-auto,.kana-line,.ll-who');
      if (!(blk && (!okEl || okEl.contains(blk))) && /[A-Za-z]/.test(n.nodeValue)) nodes.push(n);
    }
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/([A-Za-z][A-Za-z'’]*)/).forEach((part, i) => {
        if (!part) return;
        if (i % 2) { const sp = document.createElement('span'); sp.className = 'wt'; sp.textContent = part; frag.appendChild(sp); }
        else frag.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(frag, n);
    });
  }
  const wtToks = t => String(t).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
  function wtLemmas(w) {
    w = w.toLowerCase().replace(/[’]/g, "'");
    const out = [w];
    if (/'s$/.test(w)) out.push(w.slice(0, -2));
    if (/ies$/.test(w)) out.push(w.slice(0, -3) + 'y');
    if (/ied$/.test(w)) out.push(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) out.push(w.slice(0, -2));
    if (/s$/.test(w)) out.push(w.slice(0, -1));
    if (/ed$/.test(w)) { out.push(w.slice(0, -2)); out.push(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) out.push(w.slice(0, -3)); }
    if (/ing$/.test(w)) { out.push(w.slice(0, -3)); out.push(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) out.push(w.slice(0, -4)); }
    if (/ly$/.test(w)) out.push(w.slice(0, -2));
    if (WT_IRREG[w]) out.push(WT_IRREG[w]);
    if (/n't$/.test(w)) out.push(w.slice(0, -3));
    return out;
  }
  // 不規則動詞（過去形・過去分詞 → 原形）
  const WT_IRREG = {};
  ('go:went,gone|see:saw,seen|think:thought|feel:felt|get:got,gotten|make:made|take:took,taken|say:said|tell:told|know:knew,known|come:came|give:gave,given|find:found|leave:left|mean:meant|keep:kept|bring:brought|buy:bought|catch:caught|teach:taught|sit:sat|stand:stood|understand:understood|begin:began,begun|become:became|eat:ate,eaten|drink:drank,drunk|write:wrote,written|speak:spoke,spoken|break:broke,broken|choose:chose,chosen|forget:forgot,forgotten|hear:heard|hold:held|lose:lost|meet:met|pay:paid|run:ran|send:sent|sleep:slept|spend:spent|win:won|wear:wore,worn|fall:fell,fallen|hide:hid,hidden|lead:led|sell:sold|do:did,done,does|have:had,has|be:was,were,been,is,am,are|grow:grew,grown|fly:flew,flown|drive:drove,driven|ride:rode,ridden|rise:rose,risen|shake:shook,shaken|steal:stole,stolen|swim:swam,swum|throw:threw,thrown|wake:woke,woken|build:built|feed:fed|fight:fought|hang:hung|lay:laid|lend:lent|light:lit|seek:sought|shoot:shot|shine:shone|sing:sang,sung|sink:sank,sunk|spin:spun|stick:stuck|strike:struck|swear:swore,sworn|tear:tore,torn|bear:bore,born|bite:bit,bitten|blow:blew,blown|draw:drew,drawn|forgive:forgave,forgiven|freeze:froze,frozen|hit:hit|let:let|put:put|set:set|cut:cut|shut:shut|quit:quit|read:read|deal:dealt|dream:dreamt|learn:learnt|mislead:misled|overcome:overcame|undergo:underwent,undergone|withdraw:withdrew,withdrawn|wind:wound|bend:bent|bet:bet|cost:cost|hurt:hurt|spread:spread|split:split|upset:upset')
    .split('|').forEach(x => { const [b, fs] = x.split(':'); fs.split(',').forEach(f => { if (f !== b && !WT_IRREG[f]) WT_IRREG[f] = b; }); });
  // 熟語の型のための集合：be 動詞、所有格（one's）、間に入ってもよい言葉（take good care of の good など）
  const WT_BE = new Set(['be', 'am', 'is', 'are', 'was', 'were', 'been', 'being', "i'm", "you're", "we're", "they're", "he's", "she's", "it's", "that's", "isn't", "aren't", "wasn't", "weren't"]);
  const WT_POSS = new Set(['my', 'your', 'his', 'her', 'our', 'their', 'its', "one's", 'someone\'s']);
  const WT_FILL = new Set(['good', 'great', 'better', 'best', 'really', 'very', 'so', 'extra', 'special', 'more', 'much', 'real', 'close', 'full', 'little', 'quite', 'pretty', 'just', 'all', 'even', 'also', 'still', 'never', 'always', 'too', 'totally', 'completely', 'actually', 'finally', 'a', 'an', 'the', 'some', 'any', 'my', 'your', 'his', 'her', 'our', 'their', 'not', 'n\'t', 'nice', 'huge', 'big', 'lot', 'bit']);
  function wtTokEq(alts, tok) {
    if (alts.includes(tok)) return true;
    if (alts.includes('be') && WT_BE.has(tok)) return true;
    if ((alts.includes("one's") || alts.includes('my')) && WT_POSS.has(tok)) return true;
    return tok.length >= 4 && wtLemmas(tok).some(l => l.length >= 2 && alts.includes(l));
  }
  // 型（"a|b * c"）が単語列のどこかに合えば、その範囲を返す
  function wtMatch(pat, toks) {
    const P = pat.split(' ');
    for (let st = 0; st < toks.length; st++) {
      let ti = st, ok = true;
      for (let k = 0; k < P.length && ok; k++) {
        if (P[k] === '*') {
          const nx = P[k + 1]; if (!nx) break;
          const alts = nx.split('|'); let f = -1;
          for (let g = ti; g <= Math.min(ti + 3, toks.length - 1); g++) if (alts.includes(toks[g])) { f = g; break; }
          if (f < 0) ok = false; else { ti = f + 1; k++; }
        } else if (ti < toks.length && wtTokEq(P[k].split('|'), toks[ti])) ti++;
        else if (k > 0) {
          // 型の途中なら、good / really / a などを2語まで飛ばしてよい（take good care of、make a big decision）
          const alts = P[k].split('|'); let f = -1;
          for (let g = ti; g <= Math.min(ti + 2, toks.length - 1); g++) { if (wtTokEq(alts, toks[g])) { f = g; break; } if (!WT_FILL.has(toks[g])) break; }
          if (f < 0) ok = false; else ti = f + 1;
        } else ok = false;
      }
      if (ok) return [st, ti - 1];
    }
    return null;
  }
  // カードの補足に書いてある「（take good care of：大事にする）」のような英語の言い回しも熟語として使う
  let wtHintIds = null;
  function wtHintIdioms() {
    if (wtHintIds) return wtHintIds;
    const out = [], seen = new Set();
    const add = ja => {
      const re = /[（(]([A-Za-z][^：:（）()]*?)[：:]([^）)]*)[）)]/g; let m;
      while ((m = re.exec(String(ja || '')))) {
        const toks = m[1].toLowerCase().replace(/[’]/g, "'").replace(/[～〜~]\s*ing\b/g, ' * ').replace(/[～〜~…]/g, ' * ')
          .replace(/\b(someone|somebody|something|sb|sth|人|物|もの)\b/g, ' * ').replace(/[^a-z'*| ]/g, ' ').split(/\s+/).filter(Boolean);
        while (toks[0] === '*') toks.shift();
        while (toks[toks.length - 1] === '*') toks.pop();
        const pat = toks.filter((t, i) => !(t === '*' && toks[i - 1] === '*')).join(' ');
        if (pat.split(' ').filter(t => t !== '*').length < 2 || seen.has(pat)) continue;
        seen.add(pat); out.push([pat, m[2].split('／')[0].trim()]);
      }
    };
    try { getAllPhrases().forEach(p => add(p[2])); } catch (e) {}
    try { if (window.RM && RM.allCards) RM.allCards().forEach(c => add(c[1])); } catch (e) {}
    wtHintIds = out;
    return out;
  }
  function wtIdioms(sentence, wi) {
    const toks = wtToks(sentence), out = [], seen = new Set();
    (window.WT_IDIOMS || []).concat(wtHintIdioms()).forEach(([pat, ja]) => {
      const r = wtMatch(pat, toks);
      if (r && wi >= r[0] && wi <= r[1]) { const t = toks.slice(r[0], r[1] + 1).join(' '); if (!seen.has(t)) { seen.add(t); out.push([t, ja, r]); } }
    });
    // 長い熟語の中に入っている短い熟語（take good care of の中の take good care）は出さない
    for (let i = out.length - 1; i >= 0; i--) { const a = out[i][2]; if (out.some((o, j) => j !== i && o[2][0] <= a[0] && o[2][1] >= a[1] && (o[2][1] - o[2][0]) > (a[1] - a[0]))) out.splice(i, 1); }
    // マイ単語・フレーズの短い表現（2〜4語）で、この文に入っているもの
    try {
      getAllPhrases().forEach(p => {
        if (out.length >= 4) return;
        const en = String(p[1] || ''); if (/[～~]/.test(en)) return;
        const pt = wtToks(en); if (pt.length < 2 || pt.length > 4) return;
        const r = wtMatch(pt.join(' '), toks);
        if (r && wi >= r[0] && wi <= r[1] && !seen.has(pt.join(' '))) { seen.add(pt.join(' ')); out.push([en.replace(/[.!?]+$/, ''), splitJa(p[2]).main, r]); }
      });
    } catch (e) {}
    return out.sort((a, b) => b[0].split(' ').length - a[0].split(' ').length).slice(0, 3);
  }
  // 品詞の名前（WT_POS の記号・辞書APIの英語名 → 日本語）
  const WT_POS_JA = { n: '名詞', noun: '名詞', v: '動詞', verb: '動詞', adj: '形容詞', adjective: '形容詞', adv: '副詞', adverb: '副詞',
    prep: '前置詞', preposition: '前置詞', conj: '接続詞', conjunction: '接続詞', pron: '代名詞', pronoun: '代名詞', aux: '助動詞',
    art: '冠詞', article: '冠詞', determiner: '限定詞', int: '間投詞', interjection: '間投詞', num: '数', numeral: '数' };
  function wtPosJa(codes) {
    const out = [];
    String(codes || '').split(/[・,\/]/).forEach(c => { const j = WT_POS_JA[c.trim().toLowerCase()]; if (j && !out.includes(j)) out.push(j); });
    return out.slice(0, 3).join('・');
  }
  function wtLocal(w) {
    const L = window.LISTEN_WORDS || {}, D = window.WT_DICT || {}, P = window.WT_POS || {};
    for (const k of wtLemmas(w)) {
      if (L[k]) return { k, ja: L[k][1] + (L[k][2] ? '（' + L[k][2] + '）' : ''), pos: { adj: '形容詞', adv: '副詞', verb: '動詞' }[L[k][0]] || wtPosJa(P[k]) };
      if (D[k]) return { k, ja: D[k], pos: wtPosJa(P[k]) };
    }
    return null;
  }
  // 辞書にない単語の品詞は、無料の英英辞書（dictionaryapi.dev）から調べて端末に覚えておく
  const WT_POSCACHE = 'english_app_wtpos';
  // 原形をさがす：不規則動詞の表 → -ed / -ing / -s / -ly を外した形を辞書APIで確かめる（結果は端末に保存）
  const WT_BASECACHE = 'english_app_wt_base';
  async function wtBaseForm(w) {
    const key = String(w || '').toLowerCase().replace(/[’]/g, "'").replace(/[^a-z'-]/g, '');
    if (!key) return w;
    if (WT_IRREG[key]) return WT_IRREG[key];
    const cands = wtLemmas(key).filter(x => x !== key && x.length >= 3 && !/'/.test(x));
    if (!cands.length) return key;
    let c = {}; try { c = JSON.parse(localStorage.getItem(WT_BASECACHE) || '{}'); } catch (e) {}
    if (c[key]) return c[key];
    let found = key;
    for (const k of cands.slice(0, 4)) {
      try {
        const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctl ? setTimeout(() => ctl.abort(), 4000) : 0;
        const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(k), ctl ? { signal: ctl.signal } : {});
        if (tm) clearTimeout(tm);
        if (r.ok) { found = k; break; }
      } catch (e) { break; }
    }
    c[key] = found; try { localStorage.setItem(WT_BASECACHE, JSON.stringify(c)); } catch (e) {}
    return found;
  }
  // 🔤 発音記号（IPA）：dictionaryapi.dev の phonetics から。アメリカ英語（音声ファイル名に -us）を優先。端末に保存（english_app_wt_ipa）
  const WT_IPACACHE = 'english_app_wt_ipa';
  async function wtFetchIpa(w) {
    const key = String(w || '').toLowerCase().replace(/[’]/g, "'").replace(/[^a-z'-]/g, '');
    if (!key) return null;
    let c = {}; try { c = JSON.parse(localStorage.getItem(WT_IPACACHE) || '{}'); } catch (e) {}
    if (c[key] !== undefined) return c[key];
    let out = null;
    for (const k of [key].concat(wtLemmas(key).filter(x => x !== key && x.length >= 2)).slice(0, 3)) {
      try {
        const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctl ? setTimeout(() => ctl.abort(), 5000) : 0;
        const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(k), ctl ? { signal: ctl.signal } : {});
        if (tm) clearTimeout(tm);
        if (!r.ok) continue;
        const j = await r.json(), ph = [];
        (Array.isArray(j) ? j : []).forEach(e => { (e.phonetics || []).forEach(x => { if (x && x.text) ph.push(x); }); if (e.phonetic) ph.push({ text: e.phonetic }); });
        if (!ph.length) continue;
        const us = ph.find(x => /-us\./.test(x.audio || '')), uk = ph.find(x => /-uk\./.test(x.audio || ''));
        const pick = us || ph[0];
        out = { ipa: pick.text, w: k, region: us ? 'アメリカ' : (uk && pick === uk ? 'イギリス' : '') };
        break;
      } catch (e) { return null; }
    }
    c[key] = out; try { localStorage.setItem(WT_IPACACHE, JSON.stringify(c)); } catch (e) {}
    return out;
  }
  async function wtFetchPos(w) {
    const key = String(w || '').toLowerCase().replace(/[^a-z'-]/g, '');
    if (!key) return '';
    let c = {}; try { c = JSON.parse(localStorage.getItem(WT_POSCACHE) || '{}'); } catch (e) {}
    if (c[key] !== undefined) return c[key];
    let pos = '';
    for (const k of [key].concat(wtLemmas(key).filter(x => x !== key)).slice(0, 3)) {
      try {
        const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctl ? setTimeout(() => ctl.abort(), 5000) : 0;
        const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(k), ctl ? { signal: ctl.signal } : {});
        if (tm) clearTimeout(tm);
        if (!r.ok) continue;
        const j = await r.json(), list = [];
        (Array.isArray(j) ? j : []).forEach(e => (e.meanings || []).forEach(m => { if (m.partOfSpeech && !list.includes(m.partOfSpeech)) list.push(m.partOfSpeech); }));
        pos = wtPosJa(list.join('・'));
        if (pos) break;
      } catch (e) { return ''; }
    }
    c[key] = pos; try { localStorage.setItem(WT_POSCACHE, JSON.stringify(c)); } catch (e) {}
    return pos;
  }
  function wtClose() { const p = document.getElementById('wtPop'); if (p) p.remove(); document.querySelectorAll('.wt.on').forEach(e => e.classList.remove('on')); }
  // 辞書（word-data.js）を読んでいないページでは、最初のタップで読みこむ
  let wtLoading = null;
  function wtLoad() {
    if (window.WT_DICT && window.WT_IDIOMS) return Promise.resolve();
    if (!wtLoading) wtLoading = new Promise(res => { const sc = document.createElement('script'); sc.src = 'word-data.js?v=4'; sc.onload = res; sc.onerror = res; document.head.appendChild(sc); });
    return wtLoading;
  }
  // 🔤 仲間の言葉（wordfam-data.js の WT_FAM）も最初のタップで読みこむ
  let famLoading = null, famIndex = null;
  function famLoad() {
    if (window.WT_FAM) return Promise.resolve();
    if (!famLoading) famLoading = new Promise(res => { const sc = document.createElement('script'); sc.src = 'wordfam-data.js?v=1'; sc.onload = res; sc.onerror = res; document.head.appendChild(sc); });
    return famLoading;
  }
  const FAM_POS = { n: '名詞', v: '動詞', adj: '形容詞', adv: '副詞' };
  function famFor(word) {
    const src = window.WT_FAM; if (!src) return null;
    if (!famIndex) {
      famIndex = {};
      src.forEach((line, fi) => line.split('|').forEach(x => { const m = /^(\w+):([^=]+)/.exec(x); if (m) { const k = m[2].toLowerCase(); if (!(k in famIndex)) famIndex[k] = fi; } }));
    }
    for (const k of wtLemmas(word)) {
      if (k in famIndex) {
        const items = src[famIndex[k]].split('|').map(x => { const m = /^(\w+):([^=]+)=?([^=]*)=?([^=]*)=?([^=]*)$/.exec(x); return m ? { pos: FAM_POS[m[1]] || m[1], w: m[2], ja: m[3], ex: m[4], exJa: m[5] } : null; }).filter(Boolean);
        return { k, items };
      }
    }
    return null;
  }
  // アプリの中の例文（タップした文以外で、その単語が入っている短い文）
  function famAppExample(word, sentence) {
    try {
      const w = String(word).toLowerCase().replace(/[’]/g, "'"), re = new RegExp("(^|[^a-z'])" + w.replace(/[^a-z']/g, '') + "(?![a-z'])", 'i');
      const cur = String(sentence || '').toLowerCase().replace(/[^a-z' ]/g, '');
      let best = null;
      getAllPhrases().forEach(p => {
        const en = String(p[1] || ''); if (!en || en.length > 70 || !re.test(en.replace(/[’]/g, "'"))) return;
        if (en.toLowerCase().replace(/[^a-z' ]/g, '') === cur) return;
        if (!best || en.length < best[1].length) best = p;
      });
      return best ? { ex: best[1], exJa: splitJa(best[2]).main } : null;
    } catch (e) { return null; }
  }
  function famHtml(word, sentence) {
    const f = famFor(word), lw = String(word).toLowerCase();
    let h = '';
    if (f && f.items.length > 1) {
      h += '<div class="fm">🔤 <span class="fmh">仲間の言葉</span>' + f.items.map(it => '<div class="fmi' + (it.w.toLowerCase() === lw || it.w.toLowerCase() === f.k ? ' me' : '') + '"><span class="ps">' + esc(it.pos) + '</span> <b>' + esc(it.w) + '</b>　' + esc(it.ja) + '</div>').join('') + '</div>';
    }
    // 例文：タップした形 → 同じ家族の別の形 → アプリの中の文
    let ex = null;
    if (f) { const me = f.items.find(it => it.ex && (it.w.toLowerCase() === lw || it.w.toLowerCase() === f.k)); if (me) ex = me; }
    if (!ex) ex = famAppExample(word, sentence);
    if (!ex && f) ex = f.items.find(it => it.ex) || null;
    if (ex && ex.ex) h += '<div class="fx">📝 <span class="fmh">例文</span><div class="fxe">' + esc(ex.ex) + ' <button type="button" class="fxs" data-wtsay="' + esc(ex.ex) + '">🔊</button></div>' + (ex.exJa ? '<div class="fxj">' + esc(ex.exJa) + '</div>' : '') + '</div>';
    return h;
  }
  async function wtShow(span) {
    wtClose(); wtCss(); span.classList.add('on');
    await Promise.all([wtLoad(), famLoad()]);
    if (!span.classList.contains('on')) return;
    const word = span.textContent, host = span.closest('.wt-en');
    const words = Array.from(host.querySelectorAll('.wt')), wi = words.indexOf(span);
    const sentence = words.map(e => e.textContent).join(' ');
    let loc = wtLocal(word); const ids = wtIdioms(sentence, wi);
    // 辞書にない単語でも、仲間の言葉のデータにあればその意味を使う（自動翻訳より正確）
    if (!loc) { const f = famFor(word); const it = f && f.items.find(x => x.w.toLowerCase() === f.k && x.ja); if (it) loc = { k: f.k, ja: it.ja, pos: it.pos }; }
    const pop = document.createElement('div'); pop.id = 'wtPop';
    // 熟語に入っている語なら、熟語の意味を先に大きく出す（単語の意味はその下に）
    const idHtml = ids.map((x, i) => '<div class="id' + (i === 0 ? ' id1' : '') + '">💡 <b>' + esc(x[0]) + '</b><span class="ps id">熟語</span>　' + esc(x[1]) + '</div>').join('');
    let pos = loc && loc.pos ? loc.pos : '';
    let ipaHtml = '';
    const body = mean => (ids.length ? idHtml : '') + '<div' + (ids.length ? ' class="wd"' : '') + '><b>' + esc(word) + '</b>' + (pos ? '<span class="ps">' + esc(pos) + '</span>' : '') + '　' + mean + '</div>' +
      '<div class="ipa">' + ipaHtml + '</div>' + famHtml(word, sentence) + '<div class="bt"><button type="button" data-wtsay="' + esc(word) + '">🔊 単語</button>' + (ids[0] ? '<button type="button" data-wtsay="' + esc(ids[0][0]) + '">🔊 熟語</button>' : '') + '<button type="button" data-wtclose="1">✕</button></div>';
    let mean = loc ? esc(loc.ja) : '<span style="opacity:0.7;">調べています…</span>';
    pop.innerHTML = body(mean);
    document.body.appendChild(pop);
    const place = () => {
      const r = span.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
      let left = r.left + window.scrollX + r.width / 2 - pw / 2;
      left = Math.max(window.scrollX + 8, Math.min(left, window.scrollX + document.documentElement.clientWidth - pw - 8));
      let top = r.bottom + window.scrollY + 6;
      if (r.bottom + ph + 12 > window.innerHeight && r.top > ph + 12) top = r.top + window.scrollY - ph - 6;
      pop.style.left = left + 'px'; pop.style.top = top + 'px';
    };
    place();
    // 発音記号（分かったら出す。原形で見つかったときは「（原形の発音）」と書く）
    wtFetchIpa(word).then(x => {
      if (!x || document.getElementById('wtPop') !== pop) return;
      ipaHtml = '<span class="ipa-r" style="margin:0 6px 0 0;">発音</span><span class="ipa-t">' + esc(x.ipa) + '</span>' + (x.region ? '<span class="ipa-r">' + x.region + '</span>' : '') + (x.w !== word.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z'-]/g, '') ? '<span class="ipa-r">原形 ' + esc(x.w) + '</span>' : '');
      const el = pop.querySelector('.ipa'); if (el) { el.innerHTML = ipaHtml; place(); }
    });
    // 品詞が分からない単語は辞書APIで調べる（分かったら出し直す）
    if (!pos) wtFetchPos(word).then(p => {
      if (!p || document.getElementById('wtPop') !== pop) return;
      pos = p; const m = pop.querySelector('.wd, :scope > div:not(.id):not(.bt)');
      if (m && !m.querySelector('.ps:not(.id)')) { const b = m.querySelector('b'); if (b) b.insertAdjacentHTML('afterend', '<span class="ps">' + esc(p) + '</span>'); place(); }
    });
    if (!loc) {
      // interpreted → interpret のように、原形を辞書APIで確かめてから、原形を翻訳する（活用形のままだと変な訳になりやすい）
      const base = await wtBaseForm(word);
      if (document.getElementById('wtPop') !== pop) return;
      const key = base.toLowerCase();
      let c = {}; try { c = JSON.parse(localStorage.getItem(WT_CACHE) || '{}'); } catch (e) {}
      let ja = c[key];
      if (!ja) { const r = await translate(base, 'en|ja'); ja = r && r.ok ? r.text : ''; if (ja) { c[key] = ja; try { localStorage.setItem(WT_CACHE, JSON.stringify(c)); } catch (e) {} } }
      if (document.getElementById('wtPop') !== pop) return;
      const baseNote = key !== word.toLowerCase() ? ' <span style="opacity:0.75;font-size:0.75rem;">（原形 <b>' + esc(base) + '</b>）</span>' : '';
      pop.innerHTML = body(ja ? esc(ja) + baseNote + ' <span style="opacity:0.6;font-size:0.7rem;">（自動翻訳）</span>' : '<span style="opacity:0.7;">辞書にない単語です（翻訳もできませんでした）</span>');
      place();
    } else if (loc.k && loc.k !== word.toLowerCase().replace(/[’]/g, "'") && !/'/.test(word)) {
      // 辞書で原形が見つかったときは、原形も出す（felt → feel）
      const m = pop.querySelector('.wd, :scope > div:not(.id):not(.bt)');
      if (m) m.insertAdjacentHTML('beforeend', ' <span style="opacity:0.75;font-size:0.75rem;">（原形 <b>' + esc(loc.k) + '</b>）</span>');
    }
  }
  /* ---------- ✂️ チャンク（意味のかたまり）に区切る・音の変化のヒント ----------
     前置詞・接続詞・関係詞（what / who など）の前、カンマのあとで区切る。1語だけのかたまりは隣とくっつける。
     自動なので、たまに不自然な区切りもある */
  const CH_BREAK = new Set(['about', 'at', 'by', 'for', 'from', 'in', 'into', 'on', 'to', 'with', 'without', 'after', 'before', 'during', 'since', 'until', 'than', 'instead', 'because', 'though', 'although', 'if', 'when', 'while', 'unless', 'whether', 'and', 'but', 'or', 'so', 'who', 'which', 'where', 'what', 'why', 'how', 'that']);
  // この語のあとの to / that / like などでは区切らない（want to go, so that, feel like など）
  const CH_GLUE = { to: /^(want|wants|wanted|need|needs|needed|have|has|had|going|got|used|able|try|tried|trying|like|love|'d|would|ought|due|supposed|wanna|plan|hope|seem|seems|started|start|decided|forward|back|next|close|up|go|went|come|came|talk|talked|talking|listen|listening|according|thanks|due)$/i,
    that: /^(so|is|was|think|thought|know|knew|said|say|sure|guess|mean|hope|feel|felt|realized|realize|believe|glad|sorry|like)$/i,
    like: /^(feel|felt|feels|looks|look|looked|sounds|sound|seems|seem|would|'d|just|really|i|you|we|they|don't|didn't)$/i,
    so: /^(not|is|was|i|me|it's|think|hope|and|but|or|really|just)$/i, about: /^(how|what|talk|talked|talking|think|thinking|care|worried|sorry|know)$/i,
    for: /^(thanks|thank|looking|wait|waiting|ready|sorry|good)$/i, of: null, on: /^(depends|depend|focus|count|based|go|going|come|on|set|put|turn|turned|later|early|hold|keep|kept)$/i,
    with: /^(deal|dealing|agree|together|okay|fine|comfortable|wrong|up)$/i, in: /^(interested|believe|live|lived|living|come|get|got)$/i, at: /^(good|bad|look|looked|looking|arrive|arrived)$/i,
    from: /^(different|far|come|comes|came|hear|heard)$/i, what: /^(know|see|mean|understand|get|is|that's|exactly|about|of)$/i, how: /^(know|see|about|understand)$/i, when: /^(like|even|just|especially)$/i };
  function chunkSplit(text) {
    const words = String(text || '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').trim().split(/\s+/).filter(Boolean);
    const out = []; let cur = [];
    const bare = w => w.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
    words.forEach((w, i) => {
      const b = bare(w), prev = i ? bare(words[i - 1]) : '';
      const glue = CH_GLUE[b];
      if (cur.length >= 2 && CH_BREAK.has(b) && !(glue && glue.test(prev)) && !/[,;:.!?]$/.test(words[i - 1] || '')) { out.push(cur); cur = []; }
      cur.push(w);
      if (/[,;:—.!?]$/.test(w) && cur.length >= 1 && i < words.length - 1 && !/^(mr|mrs|ms|dr|st)\.$/i.test(w)) { out.push(cur); cur = []; }
    });
    if (cur.length) out.push(cur);
    // 1語だけのかたまりはくっつける（文頭は後ろへ、それ以外は前へ）
    for (let i = 0; i < out.length; i++) {
      if (out[i].length === 1 && out.length > 1) {
        if (i === 0) { out[1] = out[0].concat(out[1]); out.splice(0, 1); i--; }
        else { out[i - 1] = out[i - 1].concat(out[i]); out.splice(i, 1); i--; }
      }
    }
    // 長すぎるかたまり（6語以上）は、助動詞・be動詞や主語の前（なければ the / a などの前）で、まん中に近いところで分ける
    const AUX = /^(was|were|is|are|am|would|will|can|could|should|might|must|has|had)$/i, SUBJ = /^(i|you|we|they|he|she)$/i, DET = /^(the|a|an|my|your|his|her|our|their|this|these|those)$/i;
    const PREP = /^(to|of|in|on|at|by|for|with|from|about|into|like)$/i;
    const cut = c => {
      if (c.length < 7) return [c];
      const mid = c.length / 2; let best = -1, bd = 99;
      [AUX, SUBJ, DET].some(re => {
        for (let i = 2; i <= c.length - 2; i++) {
          const b = bare(c[i]), prev = bare(c[i - 1]);
          if (!re.test(b) || /[,;:]$/.test(c[i - 1])) continue;
          if (re === DET && PREP.test(prev)) continue;
          if (re === SUBJ && /^(and|or|but|that|if|when|because)$/i.test(prev)) continue;
          if (re === AUX && /^(i|you|we|they|he|she|it|that|this|there|what)$/i.test(prev) && !PREP.test(bare(c[0]))) continue;
          if (Math.abs(i - mid) < bd) { bd = Math.abs(i - mid); best = i; }
        }
        return best > 0;
      });
      return best > 0 ? cut(c.slice(0, best)).concat(cut(c.slice(best))) : [c];
    };
    return [].concat(...out.map(cut)).map(c => c.join(' '));
  }
  // 音の変化のヒント（あるものだけ。最大3つ）[かたまりの中の部分, カタカナの目安, 説明]
  const SOUND_PAT = [
    [/\bgoing to\b/i, 'ゴナ', 'going to は gonna（ゴナ）に縮まりやすい'], [/\bwant to\b/i, 'ワナ', 'want to は wanna（ワナ）に'], [/\bgot to\b/i, 'ガラ', 'got to は gotta（ガラ）に'],
    [/\bhave to\b/i, 'ハフタ', 'have to の v が f の音に'], [/\bhas to\b/i, 'ハスタ', 'has to の s がにごらない'], [/\blet me\b/i, 'レミ', 'let me の t が消えて「レミ」'], [/\bgive me\b/i, 'ギミ', 'give me は gimme（ギミ）に'],
    [/\bkind of\b/i, 'カインダ', 'kind of は kinda（カインダ）に'], [/\bsort of\b/i, 'ソーダ', 'sort of は「ソーダ」っぽく'], [/\ba lot of\b/i, 'アラロヴ', 'a lot of がつながって「アラロヴ」'], [/\bout of\b/i, 'アウラ', 'out of は「アウラ（ヴ）」'],
    [/\bdid you\b/i, 'ディジュ', 'd ＋ you で「ジュ」'], [/\bwould you\b/i, 'ウッジュ', 'd ＋ you で「ジュ」'], [/\bcould you\b/i, 'クッジュ', 'd ＋ you で「ジュ」'], [/\bdon't you\b/i, 'ドンチュ', 't ＋ you で「チュ」'],
    [/\b(meet|get|got|what|that|let) you\b/i, '〜チュ', 't ＋ you で「チュ」になる'], [/\bwhat do you\b/i, 'ワダヤ', 'what do you は「ワダヤ」くらいに縮む'], [/\bwhat are you\b/i, 'ワラユ', 'what are you は「ワラユ」'],
    [/\b(them)\b/i, 'エム', 'them は弱く「(ゼ)ム」、\'em と言うことも'], [/\w (him|her|his)\b/i, 'イム／アー', '文の途中の him / her / his は h が消えやすい'], [/\w and \w/i, 'ン', '文の途中の and は弱く「ン」くらい'],
    [/\b(can't|don't|didn't|won't|isn't|wasn't|doesn't)(?= \w)/i, '〜ン(ト)', 'n\'t の t はほとんど聞こえない。否定は「ン」の後の間で聞き分ける'],
    [/\b(to) (the|a|my|your|be|do|go|see)\b/i, 'タ', '文の途中の to は弱く「タ」']
  ];
  function soundNotes(chunk) {
    const out = [], c = String(chunk || '');
    SOUND_PAT.forEach(p => { const m = p[0].exec(c); if (m && out.length < 3) out.push([m[0], p[1], p[2]]); });
    if (out.length < 3) {
      const ws = c.split(/\s+/);
      for (let i = 0; i < ws.length - 1 && out.length < 3; i++) {
        const a = ws[i].replace(/[^A-Za-z']/g, ''), b = ws[i + 1].replace(/[^A-Za-z']/g, '');
        if (!a || !b || /[,.!?]$/.test(ws[i])) continue;
        const pair = a + ' ' + b;
        if (out.some(o => o[0].toLowerCase().includes(pair.toLowerCase()))) continue;
        if (/[td]$/i.test(a) && /^[aeiou]/i.test(b) && !/^(I|a)$/.test(a)) out.push([pair, '', a.slice(-1) + ' ＋ 母音で、' + a.slice(-1) + ' が「ラ行」っぽく、1語のようにつながる']);
        else if (/[bcdfgklmnprstvxz]$/i.test(a) && /^[aeiou]/i.test(b) && b.toLowerCase() !== 'i') out.push([pair, '', '子音で終わる語 ＋ 母音で始まる語は、つながって1語のように聞こえる']);
        else if (/t$/i.test(a) && /^[bcdfgklmnpstvwy]/i.test(b) && a.length > 1) out.push([pair, '', '語の終わりの t は、次が子音だと飲み込まれてほぼ聞こえない']);
      }
    }
    return out;
  }

  function wordTap(root) {
    if (!root) return;
    root.querySelectorAll('.wt-en').forEach(el => { if (!el.dataset.wt) { el.dataset.wt = '1'; wtWrap(el); } });
    wtListen();
  }
  function wtListen() {
    if (!document.body.dataset.wtOn) {
      document.body.dataset.wtOn = '1';
      document.addEventListener('click', e => {
        const say = e.target.closest('[data-wtsay]');
        if (say) { e.stopPropagation(); speak(say.dataset.wtsay, 'en-US', 0.85); return; }
        if (e.target.closest('[data-wtclose]')) { wtClose(); return; }
        const sp = e.target.closest('.wt');
        if (sp) { e.stopPropagation(); wtShow(sp); return; }
        if (!e.target.closest('#wtPop')) wtClose();
      }, true);
      wtCss();
    }
  }

  /* ---------- 学習データ ---------- */
  function defaultStore() {
    return { studied: [], quizStats: { correct: 0, total: 0 }, speakCount: 0, history: {}, weaknesses: {}, weakPhrases: {}, favorites: [], resting: [], srs: {}, jaEdits: {}, quotes: [], listenFav: [], llFav: [] };
  }
  function normalizeStore(s) {
    const d = defaultStore();
    if (!s || typeof s !== 'object') return d;
    d.studied = Array.isArray(s.studied) ? s.studied.filter(x => typeof x === 'string') : [];
    d.favorites = Array.isArray(s.favorites) ? s.favorites.filter(x => typeof x === 'string') : [];
    d.resting = Array.isArray(s.resting) ? s.resting.filter(x => typeof x === 'string') : [];
    const qs = s.quizStats || {};
    // ✏️ 内蔵フレーズの日本語（補足）を自分で直したもの { 英文: 日本語 }（2026-11-19 追加。無くても可）
    d.jaEdits = {};
    if (s.jaEdits && typeof s.jaEdits === 'object' && !Array.isArray(s.jaEdits)) Object.keys(s.jaEdits).slice(0, 3000).forEach(k => {
      const v = s.jaEdits[k];
      if (typeof k === 'string' && k.length <= 500 && typeof v === 'string' && v.trim()) d.jaEdits[k] = v.slice(0, 3000);
    });
    // ⭐ 保存した名言 [{ en, ja, who, d }]（2026-12-07 追加。無くても可）
    d.quotes = [];
    if (Array.isArray(s.quotes)) s.quotes.slice(0, 500).forEach(q => {
      if (q && typeof q.en === 'string' && q.en.trim() && !d.quotes.some(x => x.en === q.en)) d.quotes.push({ en: q.en.slice(0, 500), ja: String(q.ja || '').slice(0, 500), who: String(q.who || '').slice(0, 100), d: String(q.d || '').slice(0, 10) });
    });
    // 🎧 聞き流しのお気に入り [{ en, ja }] と、☆を付けた長文リスニングの話 [id]（2026-12-09 追加。無くても可）
    d.listenFav = [];
    if (Array.isArray(s.listenFav)) s.listenFav.slice(0, 1000).forEach(q => {
      if (q && typeof q.en === 'string' && q.en.trim() && !d.listenFav.some(x => x.en === q.en)) d.listenFav.push({ en: q.en.slice(0, 500), ja: String(q.ja || '').slice(0, 500) });
    });
    d.llFav = Array.isArray(s.llFav) ? s.llFav.filter(x => typeof x === 'string' && x.length <= 50).slice(0, 300) : [];
    d.quizStats = { correct: Number(qs.correct) || 0, total: Number(qs.total) || 0 };
    d.speakCount = Number(s.speakCount) || 0;
    d.history = (s.history && typeof s.history === 'object') ? s.history : {};
    d.weaknesses = (s.weaknesses && typeof s.weaknesses === 'object') ? s.weaknesses : {};
    d.weakPhrases = (s.weakPhrases && typeof s.weakPhrases === 'object') ? s.weakPhrases : {};
    d.srs = {};
    if (s.srs && typeof s.srs === 'object') {
      Object.keys(s.srs).forEach(k => {
        const e = s.srs[k];
        if (e && typeof e === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(String(e.due))) d.srs[k] = { box: Math.max(0, Math.min(6, Number(e.box) || 0)), due: String(e.due) };
      });
    }
    return d;
  }
  function getStoreRaw() {
    try { return normalizeStore(JSON.parse(safeGet(KEY_DATA))); } catch (e) { return defaultStore(); }
  }
  function saveStoreRaw(store) { return safeSet(KEY_DATA, JSON.stringify(store)); }
  // 英文が変わった文の記録を引き継いだあとは、前の英文の記録を画面に出さない。ただし端末には残す（戻せるように。本番の古い版も使えるように）
  function getStore() {
    const s = getStoreRaw(), old = oldNames(); if (!old.size) return s;
    renames.items.forEach(([a, b]) => { if (old.has(a) && s.studied.includes(a) && !s.studied.includes(b)) s.studied.push(b); });
    ['studied', 'favorites', 'resting'].forEach(k => { s[k] = s[k].filter(x => !old.has(x)); });
    s.listenFav = s.listenFav.filter(q => !old.has(q.en));
    ['srs', 'weakPhrases', 'jaEdits'].forEach(k => Object.keys(s[k]).forEach(x => { if (old.has(x)) delete s[k][x]; }));
    return s;
  }
  function saveStore(store) {
    const old = oldNames(); if (!old.size) return saveStoreRaw(store);
    const raw = getStoreRaw(), out = Object.assign({}, store);
    ['studied', 'favorites', 'resting'].forEach(k => { out[k] = (store[k] || []).filter(x => !old.has(x)).concat(raw[k].filter(x => old.has(x))); });
    out.listenFav = (store.listenFav || []).filter(q => !old.has(q.en)).concat(raw.listenFav.filter(q => old.has(q.en)));
    ['srs', 'weakPhrases', 'jaEdits'].forEach(k => { const o = {}; Object.keys(store[k] || {}).forEach(x => { if (!old.has(x)) o[x] = store[k][x]; }); Object.keys(raw[k]).forEach(x => { if (old.has(x)) o[x] = raw[k][x]; }); out[k] = o; });
    return saveStoreRaw(oneStudied(out, renames.items));
  }

  /* ---------- 英文が変わった文の記録の引き継ぎ ----------
     前の英文と新しい英文の対応表は、公開コードに書かない（ユーザーだけが持つ「引き継ぎファイル」を設定画面から読み込む）。
     表は端末の english_app_renames にだけ保存する：{ v, id, st: 'run'|'done', items: [[前の英文, 新しい英文, 新しい日本語]] }
     st が 'run' のままなら途中で止まった印。次に開いたとき最初からやり直す（何度やっても同じ結果になる足し方だけを使う） */
  const KEY_RENAMES = 'english_app_renames', KEY_REVIEW = 'feelEnglishStore', RENAME_KEYS = [KEY_DATA, KEY_REVIEW];
  function checkRenames(v) {
    if (!v || v.type !== 'renames' || !Array.isArray(v.items) || !v.items.length || v.items.length > 500) return null;
    const ok = v.items.every(it => Array.isArray(it) && it.length >= 3 && it.slice(0, 3).every(x => typeof x === 'string' && x.trim() && x.length <= 500) && it[0] !== it[1]);
    const a = new Set(v.items.map(it => it[0])), b = new Set(v.items.map(it => it[1]));
    if (!ok || a.size !== v.items.length || b.size !== v.items.length || v.items.some(it => a.has(it[1]))) return null;
    return { type: 'renames', v: 1, id: String(v.id || '').slice(0, 60), st: v.st === 'done' ? 'done' : 'run', items: v.items.map(it => it.slice(0, 3)) };
  }
  function readRenames() { try { return checkRenames(JSON.parse(safeGet(KEY_RENAMES))); } catch (e) { return null; } }
  let renames = readRenames(), oldCache = null, oldCacheKey = null;
  // 隠す英文。同じ英文がマイ単語にもあるときは、その文は今も使うので隠さない
  function oldNames() {
    if (!renames || renames.st !== 'done') return new Set();
    const c = safeGet(KEY_CUSTOM);
    if (!oldCache || oldCacheKey !== c) { oldCacheKey = c; const mine = new Set(getCustomPhrases().map(p => p[1])); oldCache = new Set(renames.items.map(it => it[0]).filter(x => !mine.has(x))); }
    return oldCache;
  }
  // 前の英文の記録を、新しい英文に足す（s を書きかえる）。前の記録は消さない。自分で直した日本語（jaEdits）は移さない
  function renameInto(s, items) {
    items.forEach(([a, b, ja]) => {
      const had = s.studied.includes(b) || s.favorites.includes(b) || s.resting.includes(b) || !!s.srs[b] || !!s.weakPhrases[b];
      if (s.resting.includes(a) && !had) s.resting.push(b);
      ['studied', 'favorites'].forEach(k => { if (s[k].includes(a) && !s[k].includes(b)) s[k].push(b); });
      if (s.listenFav.some(q => q.en === a) && !s.listenFav.some(q => q.en === b)) s.listenFav.push({ en: b, ja });
      if (s.weakPhrases[a]) s.weakPhrases[b] = Math.max(Number(s.weakPhrases[b]) || 0, Number(s.weakPhrases[a]) || 0);
      const o = s.srs[a], n = s.srs[b];
      if (o) s.srs[b] = n ? { box: Math.min(o.box, n.box), due: o.due < n.due ? o.due : n.due } : { box: o.box, due: o.due };
    });
    return s;
  }
  // 前の英文が学習済みなら、新しい英文は重ねて書かない（件数が二重にならないように。読むときに新しい英文として数える）
  function oneStudied(s, items) {
    const mine = new Set(getCustomPhrases().map(p => p[1])), done = new Set(s.studied);
    const twin = new Set(items.filter(it => done.has(it[0]) && !mine.has(it[0])).map(it => it[1]));
    s.studied = s.studied.filter(x => !twin.has(x)); return s;
  }
  // 復習クイズ（review.html）の記録。形がちがうので別に足す
  function renameReview(r, items) {
    items.forEach(([a, b]) => {
      ['seen', 'review'].forEach(k => { if (Array.isArray(r[k]) && r[k].includes(a) && !r[k].includes(b)) r[k].push(b); });
      const w = r.weakExpressions, p = r.reviewSchedule;
      if (w && w[a]) w[b] = Math.max(Number(w[b]) || 0, Number(w[a]) || 0);
      if (p && p[a]) {
        const o = p[a], n = p[b];
        if (!n) p[b] = Object.assign({}, o);
        else { const first = String(o.dueDate || '9') < String(n.dueDate || '9') ? o : n; p[b] = Object.assign({}, first, { stage: Math.min(Number(o.stage) || 0, Number(n.stage) || 0) }); }
      }
    });
    return r;
  }
  function runRenames(t) {
    const before = new Map([KEY_RENAMES].concat(RENAME_KEYS).map(k => [k, safeGet(k)]));
    const put = (k, v) => { if (!safeSet(k, v)) throw new Error('full'); };
    try {
      let rv = null; if (before.get(KEY_REVIEW)) { try { rv = JSON.parse(before.get(KEY_REVIEW)); } catch (e) {} }
      const next = JSON.stringify(oneStudied(renameInto(getStoreRaw(), t.items), t.items));
      put(KEY_RENAMES, JSON.stringify(Object.assign({}, t, { st: 'run' })));
      if (before.get(KEY_DATA)) put(KEY_DATA, next);
      if (rv && typeof rv === 'object') put(KEY_REVIEW, JSON.stringify(renameReview(rv, t.items)));
      put(KEY_RENAMES, JSON.stringify(Object.assign({}, t, { st: 'done' })));
    } catch (e) {
      // 途中で書けなかったら全部もとへ。先に消して空きを作ってから書き戻す
      before.forEach((v, k) => { if (safeGet(k) !== v) { try { localStorage.removeItem(k); } catch (x) {} } });
      before.forEach((v, k) => { if (v != null && safeGet(k) !== v) safeSet(k, v); });
      return false;
    }
    renames = Object.assign({}, t, { st: 'done' }); oldCache = null;
    return true;
  }
  // 引き継ぎファイルを読み込む
  function importRenames(obj) {
    const t = checkRenames(obj);
    if (!t) throw new Error('引き継ぎファイルの中身が正しくありません。データは変わっていません。');
    t.st = 'run';
    if (renames && renames.st === 'done' && JSON.stringify(renames.items) === JSON.stringify(t.items)) return Object.assign(renameReport(), { again: true });
    const known = new Set(BASE_PHRASES.map(p => p[1]));
    if (t.items.filter(it => known.has(it[1])).length < t.items.length / 2) throw new Error('このファイルは、いまのアプリの版と合いません。アプリを開き直してからもう一度お試しください。データは変わっていません。');
    if (!runRenames(t)) throw new Error('保存する場所が足りないため、引き継ぎを中止しました。データは引き継ぐ前のままです。');
    return renameReport();
  }
  // 引き継いだ数と、自分で直した日本語があった文（新しい英文には使わない。前の日本語は消さずに見せる）
  function renameReport() {
    if (!renames || renames.st !== 'done') return { total: 0, moved: 0, edits: [] };
    const s = getStoreRaw(), has = a => s.studied.includes(a) || s.favorites.includes(a) || s.resting.includes(a) || !!s.srs[a] || !!s.weakPhrases[a] || s.listenFav.some(q => q.en === a);
    return { total: renames.items.length, moved: renames.items.filter(it => has(it[0])).length, edits: renames.items.filter(it => s.jaEdits[it[0]]).map(it => ({ en: it[1], ja: it[2], before: s.jaEdits[it[0]] })) };
  }

  function getCustomPhrases() {
    try {
      const v = JSON.parse(safeGet(KEY_CUSTOM));
      return Array.isArray(v) ? v.filter(p => Array.isArray(p) && typeof p[1] === 'string') : [];
    } catch (e) { return []; }
  }
  function saveCustomPhrases(list) { return safeSet(KEY_CUSTOM, JSON.stringify(list)); }
  if (renames && renames.st === 'run') runRenames(renames);   // 引き継ぎの途中で閉じたとき：続きからではなく、最初からやり直す

  // アプリに同梱した表現（他アプリから選んだ文など）。初回だけマイ単語へ自動で追加する（読み込み操作は不要）
  // 新しく足すときは BUNDLED_PACKS に別の id で追加する。1度入った id は二度と入れ直さない（消した文が戻らないように）
  const KEY_BUNDLED = 'english_app_bundled';
  const BUNDLED_PACKS = [
   { id: 'others-20261129', items: [
    ["I prefer the one by the window.", "窓ぎわの方がいいな（the one＝〜の方。席・お店選びで）", "〔他アプリ・選ぶ〕"],
    ["Both are good, but this one is amazing!", "どっちもいいけど、こっちは最高！", "〔他アプリ・選ぶ〕"],
    ["I think I'll go with the pasta.", "パスタにしようかな（go with＝〜に決める）", "〔他アプリ・選ぶ〕"],
    ["I'd rather not go out tonight.", "今夜はできれば出かけたくないな（I'd rather not＝やんわり断る）", "〔他アプリ・選ぶ〕"],
    ["Would you rather stay in or go out?", "家にいる？それとも出かける？（stay in＝家で過ごす）", "〔他アプリ・選ぶ〕"],
    ["Let's compromise.", "間をとろうよ（コンプロマイズ）", "〔他アプリ・選ぶ〕"],
    ["I'm choosing the restaurant this time!", "今回は私がお店を選ぶね！", "〔他アプリ・選ぶ〕"],
    ["It's perfect for you.", "あなたにぴったりだね", "〔他アプリ・選ぶ〕"],
    ["I just love the area around here.", "このあたりの雰囲気が大好き", "〔他アプリ・選ぶ〕"],
    ["What do you look for in a person?", "人に何を求める？（look for in＝〜に求める）", "〔他アプリ・選ぶ〕"],
    ["If I forget, please remind me.", "もし忘れてたら教えてね（remind＝思い出させる）", "〔他アプリ・もしも〕"],
    ["If I get tired, I'll take a break.", "疲れたら休むね", "〔他アプリ・もしも〕"],
    ["If I win, I'll treat you.", "勝ったらおごるね（treat＝ごちそうする）", "〔他アプリ・もしも〕"],
    ["If I fall asleep, don't wake me up.", "もし寝ちゃったら起こさないで（If I sleep より自然）", "〔他アプリ・もしも〕"],
    ["If I say no, will you be sad?", "もし断ったら悲しい？", "〔他アプリ・もしも〕"],
    ["If I made more money, I'd travel more.", "もっと稼げたら、もっと旅行するのに（made＝今の現実と違う話）", "〔他アプリ・もしも〕"],
    ["Let's leave now, or we might miss the train.", "もう出よう、じゃないと電車に乗り遅れるかも（or＝さもないと）", "〔他アプリ・もしも〕"],
    ["We can't go unless it stops raining.", "雨がやまないと行けないね（unless＝〜しない限り）", "〔他アプリ・もしも〕"],
    ["I'll totally understand if you can't make it.", "来られなくても全然大丈夫だよ（make it＝都合がつく）", "〔他アプリ・もしも〕"],
    ["Better safe than sorry.", "念のためにね（備えあれば憂いなし）", "〔他アプリ・もしも〕"],
    ["At least we had fun.", "少なくとも楽しかったね", "〔他アプリ・ひとこと〕"],
    ["Let's never speak of this again.", "このことは二度と話さないでおこう（笑）", "〔他アプリ・ひとこと〕"],
    ["I saw it first!", "先に見つけたのは私！", "〔他アプリ・ひとこと〕"],
    ["It was more fun than I expected.", "思ったより楽しかった", "〔他アプリ・ひとこと〕"],
    ["I don't think I'd be good at that.", "私はそれ、うまくできないと思う", "〔他アプリ・ひとこと〕"],
    ["I don't regret it at all.", "まったく後悔してないよ", "〔他アプリ・ひとこと〕"],
    ["It was right up my alley.", "まさに私好みだった（right up my alley＝得意・好み）", "〔他アプリ・ひとこと〕"],
    ["Everything went according to plan.", "全部計画どおりにいった", "〔他アプリ・ひとこと〕"],
    ["I can't put into words how I felt.", "どう感じたか言葉にできない", "〔他アプリ・ひとこと〕"],
    ["I was just about to text you.", "ちょうど連絡しようと思ってた（just about to＝まさに〜するところ）", "〔他アプリ・ひとこと〕"],
    ["I'm making progress!", "進歩してるよ！", "〔他アプリ・ひとこと〕"],
    ["Let me finish my thought.", "最後まで言わせて", "〔他アプリ・ひとこと〕"],
    ["It's not that hard.", "それほど難しくないよ（that＝そんなに）", "〔他アプリ・ひとこと〕"],
    ["We're more like a family than just friends.", "ただの友達というより家族に近い", "〔他アプリ・ひとこと〕"],
    ["It can be stressful at times.", "時々ストレスになる（at times＝ときには）", "〔他アプリ・ひとこと〕"],
    ["There goes my diet.", "ダイエット終了〜（There goes＝〜がパーになった）", "〔他アプリ・ひとこと〕"],
    ["I'm never bored with you.", "あなたといると全然退屈しない（never は be動詞のあと）", "〔他アプリ・ひとこと〕"],
    ["We think differently, and that's okay.", "考え方は違うけど、それでいいよね", "〔他アプリ・ひとこと〕"],
    ["How'd you learn so much about Japan?", "どうやって日本のことをそんなに知ったの？（How'd＝How did）", "〔他アプリ・ひとこと〕"],
    ["I'm thinking about learning French.", "フランス語を習おうかなと思ってる（thinking about＋ing）", "〔他アプリ・ひとこと〕"],
    ["I'm thinking we could try that place.", "あのお店に行ってみるのはどうかなと思ってる", "〔他アプリ・ひとこと〕"],
    ["I had some of the best experiences of my life there.", "そこで人生最高の経験をいくつもした", "〔他アプリ・ひとこと〕"],
    ["Don't be jealous!", "やきもち焼かないで！（ジェラス）", "〔他アプリ・ひとこと〕"],
    ["I usually spend my weekends at home.", "週末はたいてい家で過ごす（spend＋時間＋場所/ing）", "〔他アプリ・ひとこと〕"],
    ["Can we take a rain check?", "また今度にしてもいい？（rain check＝延期の約束）", "〔他アプリ・ひとこと〕"],
    ["I was gonna go, but I changed my mind.", "行くつもりだったけど、気が変わった（gonna＝going to）", "〔他アプリ・ひとこと〕"],
    ["Do you have any suggestions?", "何かおすすめある？", "〔他アプリ・ひとこと〕"],
    ["My dad is the best cook ever.", "父は世界一の料理上手なんだ（ever＝今までで）", "〔他アプリ・ひとこと〕"],
    ["I have a really bad cough.", "すごくひどい咳が出てる（have＋症状）", "〔他アプリ・ひとこと〕"],
    ["I've been on a diet for a month.", "1か月ダイエットしてる（on a diet）", "〔他アプリ・ひとこと〕"],
    ["Could you take this away, please?", "これを下げてもらえますか？（take away＝下げる）", "〔他アプリ・食事・観光〕"],
    ["I think we should talk somewhere more private.", "二人きりになれるところで話した方がいいと思う（private＝人目のない）", "〔他アプリ・食事・観光〕"],
    ["Let's check if the hotel has rooms before we book.", "予約の前にホテルの空きを確認しよう", "〔他アプリ・食事・観光〕"],
    ["Go straight ahead.", "まっすぐ進んで（ahead＝前へ）", "〔他アプリ・食事・観光〕"],
    ["It was incredibly beautiful.", "信じられないくらいきれいだった", "〔他アプリ・食事・観光〕"],
    ["I live in the suburbs.", "郊外に住んでる（サバーブズ）", "〔他アプリ・食事・観光〕"],
    ["How did she react?", "彼女はどんな反応だった？（react＝反応する）", "〔他アプリ・食事・観光〕"],
    ["brand new", "新品の・おろしたての", "〔他アプリ・単語〕 It's brand new!（おろしたてだよ！）"],
    ["yawn", "あくび（をする）（ヨーン）", "〔他アプリ・単語〕 Sorry, I'm yawning.（あくびしちゃってごめん）"],
    ["compromise", "妥協（する）・歩み寄り", "〔他アプリ・単語〕 Let's compromise.（間をとろう）"],
    ["fence", "柵・フェンス", "〔他アプリ・単語〕 We can put up a fence.（柵を立てられるね）"],
    ["sting", "（虫が）刺す・ヒリヒリする", "〔他アプリ・単語〕 A bee stung me.（ハチに刺された）"],
    ["beg", "お願いする・せがむ（ベッグ）", "〔他アプリ・単語〕 The dog is begging for food.（犬がエサをねだってる）"],
    ["I'm leaning toward the pasta.", "パスタに気持ちが傾いてる（leaning toward＝〜寄り）", "〔他アプリ・選ぶ〕"],
    ["I don't know whether to stay in or go out.", "家にいるか出かけるか迷ってる（whether to A or B）", "〔他アプリ・選ぶ〕"],
    ["I can't afford it right now.", "今はそれを買う余裕がない（afford＝お金の余裕がある）", "〔他アプリ・選ぶ〕"],
    ["I was gonna call you, but I fell asleep.", "電話するつもりだったけど寝ちゃった（gonna＝going to）", "〔他アプリ・ひとこと〕"],
    ["That happens! Life gets busy sometimes.", "よくあるよ！忙しいときもあるよね", "〔他アプリ・ひとこと〕"],
    ["It was nice chatting with you!", "話せて楽しかった！", "〔他アプリ・ひとこと〕"],
    ["Basically, it went viral!", "要するに、バズったの！（went viral＝バズる）", "〔他アプリ・ひとこと〕"],
    ["Those were simpler times.", "あの頃はもっとシンプルだったね", "〔他アプリ・ひとこと〕"],
    ["Do you ever regret not studying abroad?", "留学しなかったことを後悔したことある？（regret not＋ing）", "〔他アプリ・ひとこと〕"],
    ["I never take you for granted.", "あなたがいるのを当たり前だと思ってないよ（take for granted）", "〔他アプリ・ひとこと〕"],
    ["You spoil me!", "甘やかしすぎだよ！（spoil＝甘やかす）", "〔他アプリ・ひとこと〕"],
    ["I'd do it again in a heartbeat.", "迷わずもう一回やるよ（in a heartbeat＝即座に）", "〔他アプリ・ひとこと〕"],
    ["I've been saving money for months.", "何か月もお金を貯めてる（have been＋ing）", "〔他アプリ・ひとこと〕"],
    ["But that's just life, I guess...", "でも、人生ってそういうものかもね…", "〔他アプリ・ひとこと〕"],
    ["Let me help you cook.", "料理手伝わせて", "〔他アプリ・食事・観光〕"],
    ["I can hardly hear you.", "ほとんど聞こえない（hardly＝ほとんど〜ない）", "〔他アプリ・食事・観光〕"],
    ["Did you have a relaxing weekend?", "ゆっくりできた週末だった？", "〔他アプリ・食事・観光〕"],
    ["It wasn't as cold as yesterday.", "昨日ほど寒くなかった（not as 〜 as）", "〔他アプリ・食事・観光〕"],
    ["It's about normal for this time of year.", "この時期としては普通くらいだね", "〔他アプリ・食事・観光〕"],
    ["It's about nine degrees Celsius today.", "今日は9度くらい（Celsius セルシウス＝摂氏。日本と同じ）", "〔他アプリ・食事・観光〕"],
    ["chew", "かむ（チュー）", "〔他アプリ・単語〕 This meat is hard to chew.（この肉かみにくい）"],
    ["afford", "（お金・時間の）余裕がある", "〔他アプリ・単語〕 I can't afford it.（そんな余裕ない）"],
    ["I gave it a shot.", "試しにやってみた（give it a shot＝やってみる）", "〔他アプリ・ひとこと〕"],
    ["Give it a shot!", "やってみなよ！", "〔他アプリ・ひとこと〕"],
    ["It wasn't as good as I expected.", "思ったほど良くなかった（not as 〜 as I expected）", "〔他アプリ・ひとこと〕"],
    ["I thought it would be hard, but it was a piece of cake!", "難しいと思ったけど、楽勝だった！（a piece of cake＝簡単）", "〔他アプリ・ひとこと〕"],
    ["I'm torn between these two.", "この2つで本気で迷ってる（torn between＝板ばさみ）", "〔他アプリ・選ぶ〕"],
    ["What about this one?", "これはどう？", "〔他アプリ・選ぶ〕"],
    ["Time together is what I value the most.", "一緒の時間がいちばん大事（what I value＝大切にしていること）", "〔他アプリ・ひとこと〕"],
    ["I don't think I could do that.", "私にはできないと思う", "〔他アプリ・ひとこと〕"],
    ["I knew it!", "やっぱりね！（そうだと思った）", "〔他アプリ・ひとこと〕"],
    ["Stop it! You're making me laugh!", "やめてよ！笑っちゃう！", "〔他アプリ・ひとこと〕"],
    ["I almost didn't recognize you!", "一瞬あなただと分からなかった！（recognize＝見分ける）", "〔他アプリ・ひとこと〕"],
    ["Sorry I'm late. Did I miss anything?", "遅れてごめん。何か聞き逃した？", "〔他アプリ・ひとこと〕"],
    ["Yeah, I guess. Why?", "うん、たぶんね。どうして？（I guess＝あいまいに肯定）", "〔他アプリ・ひとこと〕"],
    ["I'll get back to you soon.", "またすぐ連絡するね（get back to＝折り返す）", "〔他アプリ・ひとこと〕"],
    ["I accidentally deleted it.", "うっかり消しちゃった（accidentally＝うっかり）", "〔他アプリ・ひとこと〕"],
    ["recognize", "（見て・聞いて）分かる・気づく（レコグナイズ）", "〔他アプリ・単語〕 I didn't recognize you.（あなただと気づかなかった）"],
    ["accidentally", "うっかり・誤って", "〔他アプリ・単語〕 I accidentally sent it.（間違えて送っちゃった）"],
    ["That's a fair question.", "もっともな質問だね（fair＝もっともな）", "〔他アプリ・ひとこと〕"],
    ["That's fair.", "それはそうだね・もっともだね", "〔他アプリ・ひとこと〕"],
    ["Sorry, I have to go deal with something.", "ごめん、ちょっと用事を片づけなきゃ（deal with＝対処する）", "〔他アプリ・ひとこと〕"],
    ["Nice try!", "惜しい！・その手には乗らないよ（笑）", "〔他アプリ・ひとこと〕"],
    ["You can't change the past. Just focus on the future.", "過去は変えられない。これからに目を向けよう", "〔他アプリ・ひとこと〕"],
    ["It's okay. I know you didn't mean to.", "大丈夫、わざとじゃないって分かってるよ（mean to＝わざと〜する）", "〔他アプリ・ひとこと〕"],
    ["You look really good with your hair like that.", "その髪型すごく似合ってる", "〔他アプリ・ひとこと〕"],
    ["Technically, it's still morning.", "厳密に言えば、まだ午前中だよ（technically＝厳密には）", "〔他アプリ・ひとこと〕"],
    ["Can't it wait till tomorrow? I'm exhausted!", "明日まで待てない？もうクタクタ！（exhausted＝疲れ切った）", "〔他アプリ・ひとこと〕"],
    ["I called, but there was no answer.", "電話したけど出なかった", "〔他アプリ・ひとこと〕"],
    ["I'm so sick of this rain.", "この雨もううんざり（sick of＝うんざり）", "〔他アプリ・食事・観光〕"],
    ["I never knew what I was capable of.", "自分にこんなことができるなんて知らなかった（capable of）", "〔他アプリ・ひとこと〕"],
    ["Just so you know, I'll be a bit late.", "一応言っておくと、ちょっと遅れるね（Just so you know＝念のため）", "〔他アプリ・ひとこと〕"],
    ["I used to love puppet shows when I was a kid.", "子どもの頃は人形劇が大好きだった（used to＝昔は〜だった）", "〔他アプリ・ひとこと〕"],
    ["That was brutal.", "あれはきつかった・容赦なかった（brutal ブルータル）", "〔他アプリ・ひとこと〕"],
    ["detour", "回り道（ディートゥア）", "〔他アプリ・単語〕 Let's take a detour.（ちょっと寄り道しよう）"],
    ["insect bite", "虫刺され", "〔他アプリ・単語〕 I got an insect bite.（虫に刺された）"],
    ["sleep mask", "アイマスク", "〔他アプリ・単語〕 I can't sleep without my sleep mask.（アイマスクがないと眠れない）"],
    ["kitten", "子猫", "〔他アプリ・単語〕 Look at that kitten!（あの子猫見て！）"],
    ["costume", "（仮装の）衣装（コスチューム）", "〔他アプリ・単語〕 What's your Halloween costume?（ハロウィンの仮装なに？）"],
    ["spooky", "ちょっと不気味な（スプーキー）", "〔他アプリ・単語〕 This place is a little spooky.（ここちょっと不気味）"],
    ["corkscrew", "ワインオープナー（コークスクリュー）", "〔他アプリ・単語〕 Do you have a corkscrew?（ワインオープナーある？）"],
    ["ghost", "（急に）連絡を絶つ", "〔他アプリ・単語〕 Don't ghost me!（急に連絡やめないでね！）"],
    ["Keep that in mind!", "それ覚えておいてね（keep in mind＝心に留める）", "〔他アプリ・ひとこと〕"],
    ["Let's keep our budget in mind.", "予算のことも考えておこうね", "〔他アプリ・食事・観光〕"],
    ["I want the one with the balcony.", "バルコニー付きの方がいいな（the one with＝〜がある方）", "〔他アプリ・選ぶ〕"],
    ["I liked the one with the pool. What did you think?", "プールがある方が好きだった。あなたはどう思った？", "〔他アプリ・選ぶ〕"],
    ["Let's take advantage of the nice weather.", "いい天気を活かそう（take advantage of＝うまく利用する）", "〔他アプリ・食事・観光〕"],
    ["Let's meet at a quarter to eight.", "8時15分前（7時45分）に会おう（quarter＝15分）", "〔他アプリ・食事・観光〕"],
    ["fire exit", "非常口", "〔他アプリ・単語〕 Where's the fire exit?（非常口はどこ？）"]
   ] },
   { id: 'dm-20261130', items: [
    ["Thank you so much for coming all the way to meet me.", "わざわざ会いに来てくれて本当にありがとう（all the way＝わざわざ遠くから）", "〔DMの表現〕"],
    ["I think it's important that we can talk honestly and openly about everything.", "何でも正直にオープンに話せることが大事だと思う（it's important that ～）", "〔DMの表現〕"],
    ["In my culture, we tend to communicate directly.", "私の文化では率直に伝える傾向がある（tend to＝〜しがち）", "〔DMの表現〕"],
    ["In my culture, we tend to be a bit indirect.", "私の文化では少し遠回しに言いがち", "〔DMの返信〕"],
    ["I hope you can feel comfortable being more open with me.", "もっと気楽に本音を話してほしいな（feel comfortable ～ing）", "〔DMの表現〕"],
    ["I notice all the things you do for me.", "あなたがしてくれること、全部ちゃんと気づいてるよ", "〔DMの表現〕"],
    ["I'm genuinely grateful.", "心から感謝してる（genuinely ジェニュインリー＝心から）", "〔DMの表現〕"],
    ["Please don't ever think that I take your kindness for granted.", "優しさを当たり前だと思ってるなんて、決して思わないでね", "〔DMの表現〕"],
    ["I completely understand how you feel.", "あなたの気持ちはよく分かる", "〔DMの表現〕"],
    ["However, I would also like you to understand my side.", "でも、私の側のことも分かってほしい（would like you to ～）", "〔DMの表現〕"],
    ["For me, it's about having fun rather than winning.", "私にとっては、勝つことより楽しむこと（rather than＝〜というより）", "〔DMの表現〕"],
    ["I seriously considered changing jobs.", "転職しようか本気で考えた（consider ～ing）", "〔DMの表現〕"],
    ["Unfortunately, it's just too expensive.", "残念だけど、高すぎるんだ", "〔DMの表現〕"],
    ["I would rather spend the weekend at home.", "週末はむしろ家で過ごしたい（would rather）", "〔DMの表現〕"],
    ["Leaving without saying goodbye just doesn't feel right to me.", "あいさつなしで帰るのは、しっくりこない", "〔DMの表現〕"],
    ["It means so much to me that you explained it.", "説明してくれたことが、すごくうれしい（means so much to me）", "〔DMの返信〕"],
    ["I came here specifically to try this cake.", "このケーキを食べるために、わざわざ来たんだ（specifically＝まさに〜のために）", "〔DMの表現〕"],
    ["I hope this helps you understand my perspective.", "これで私の考えが伝わるといいな（perspective＝見方・立場）", "〔DMの表現〕"],
    ["I don't think I fully expressed my feelings.", "気持ちを十分に伝えられなかった気がする", "〔DMの表現〕"],
    ["Your feelings are important to me, too.", "あなたの気持ちも、私にとって大切だよ", "〔DMの表現〕"],
    ["I really hope we can spend some time together soon.", "近いうちに一緒に過ごせたらいいな", "〔DMの表現〕"],
    ["Thank you for explaining your feelings so honestly.", "気持ちを正直に説明してくれてありがとう", "〔DMの返信〕"],
    ["Now I understand how important this is to you.", "これがどれだけ大事か、今はよく分かったよ", "〔DMの返信〕"],
    ["I'll try to be more open and honest with you.", "もっと素直に気持ちを話すようにするね", "〔DMの返信〕"],
    ["Sometimes it's hard for me to say what I feel in English.", "英語で気持ちを言うのが難しいときがあるんだ", "〔DMの返信〕"],
    ["If something bothers me, I'll tell you directly.", "何か気になったら、直接言うね（bother＝気にさせる）", "〔DMの返信〕"],
    ["I'm really glad you had fun with your friends.", "友達と楽しめて本当によかったね", "〔DMの返信〕"],
    ["I'm sorry your plans didn't work out.", "予定がだめになって残念だったね（work out：うまくいく）", "〔DMの返信〕"],
    ["Please enjoy your time off.", "お休み、楽しんでね（time off：休み）", "〔DMの返信〕"],
    ["Let's find a day that works for both of us.", "二人とも空いてる日を見つけよう（work for：都合がいい）", "〔DMの返信〕"],
    ["annoyed", "イライラした・ムッとした", "〔DMの表現〕 I get a little annoyed when ～.（〜のとき少しイライラする）"],
    ["perspective", "見方・立場（パースペクティブ）", "〔DMの表現〕 from my perspective（私の立場からは）"],
    ["significance", "意味・重要性", "〔DMの表現〕 It has a lot of emotional significance.（気持ちの上でとても大きな意味がある）"],
    ["deeply rooted", "深く根付いた", "〔DMの表現〕 a deeply rooted tradition（深く根付いた伝統）"],
    ["disrespectful", "失礼な（ディスリスペクトフル）", "〔DMの表現〕 It would feel disrespectful.（失礼な気がする）"],
    ["occasion", "行事・特別な機会", "〔DMの表現〕 a romantic occasion（ロマンチックな行事）"]
   ] },
   // メッセージでよく使う形容詞・強調の言葉
   { id: 'dm-adj-20261202', items: [
    ["It's been a stressful week.", "今週はストレスの多い一週間だった（ポイント：stressful は物事が主語。人なら I'm stressed.）", "〔DMの形容詞〕"],
    ["It was so beautiful!", "すごくきれいだった！（ポイント：景色・物にも使う。so をのばして so～ beautiful で感動を強調）", "〔DMの形容詞〕"],
    ["I've been really busy with work.", "最近仕事ですごく忙しい（ポイント：busy with ＋名詞／busy ＋ -ing：busy working）", "〔DMの形容詞〕"],
    ["I was really anxious before the interview.", "面接の前、すごく不安だった（ポイント：anxious about ～＝〜が心配。nervous は本番直前のドキドキ、anxious は不安が続く感じ）", "〔DMの形容詞〕"],
    ["It's really important to me.", "それは私にとってすごく大事（ポイント：important to me＝気持ちの上で大切／important for me＝私に必要・ためになる）", "〔DMの形容詞〕"],
    ["I get a little annoyed when people aren't direct.", "はっきり言ってもらえないと少しイライラする（ポイント：I'm annoyed＝自分がムッとする／It's annoying＝物事がイライラさせる）", "〔DMの形容詞〕"],
    ["I felt really depressed about it.", "そのことで本当に気分が落ち込んだ（ポイント：depressed は重めの「落ち込む」。軽く言うなら I felt a bit down.）", "〔DMの形容詞〕"],
    ["Flights are so expensive in summer.", "夏は飛行機がすごく高い（ポイント：物が主語なら expensive／price が主語なら high：The price is high.）", "〔DMの形容詞〕"],
    ["In Japan, Christmas is a romantic occasion.", "日本ではクリスマスはロマンチックな行事（ポイント：occasion＝お祝いの場・特別な機会。event より「特別な日」の感じ）", "〔DMの形容詞〕"],
    ["The city looks so festive!", "街がすごくお祝いムード！（ポイント：festive は年末・祝日のにぎやかさ。ふつうの「楽しい」は fun）", "〔DMの形容詞〕"],
    ["It's a meaningful tradition for me.", "私にとって意味のある伝統（ポイント：meaningful＝心に意味がある。important より気持ちが深い）", "〔DMの形容詞〕"],
    ["I got a little emotional.", "ちょっとジーンときちゃった（ポイント：get emotional＝涙ぐむ・胸がいっぱい。「感情的に怒る」の意味ではないことが多い）", "〔DMの形容詞〕"],
    ["I'll try to be more direct.", "もっとはっきり言うようにするね（ポイント：be direct with 人＝人にはっきり言う。動詞を修飾するときは directly：talk directly）", "〔DMの形容詞〕"],
    ["Let's be open and honest with each other.", "お互い素直に正直でいようね（ポイント：honest with 人。to ではなく with）", "〔DMの形容詞〕"],
    ["We've gotten really close.", "すごく仲良くなったね（ポイント：close to 人＝〜と親しい。発音は「クロウス」、閉める close は「クロウズ」）", "〔DMの形容詞〕"],
    ["There are some small cultural differences.", "ちょっとした文化の違いがあるね（small：ちょっとした／ポイント：cultural は形容詞、culture は名詞：a different culture）", "〔DMの形容詞〕"],
    ["I'm incredibly grateful.", "ものすごく感謝してる（ポイント：incredibly は very より強い。grateful for ～：I'm grateful for your help.）", "〔DMの形容詞〕"],
    ["I seriously thought about it.", "本気で考えた（ポイント：seriously＝本気で。文だけで Seriously? と言うと「マジで？」）", "〔DMの形容詞〕"]
   ] },
   // 近況の写真・ねぎらいのメッセージで使う表現
   { id: 'dm-20261203', items: [
    ["Enjoy your trip!", "旅行楽しんでね！（Enjoy your ～!：〜を楽しんでね）", "〔DMの表現〕"],
    ["Tell me everything about it later!", "あとで全部聞かせてね！（later：あとで）", "〔DMの表現〕"],
    ["These are some pictures of my weekend.", "これ、週末の写真だよ", "〔DMの表現〕"],
    ["I went to the art museum.", "美術館に行ってきた", "〔DMの表現〕"],
    ["I watched my friend's dance performance.", "友達のダンスの発表を見てきた（friend's：友達の）", "〔DMの表現〕"],
    ["I'm glad everything went well on your trip!", "旅行がうまくいってよかったね！（went well：うまくいった）", "〔DMの表現〕"],
    ["I'm sure the clients were happy with your work!", "きっとお客さんも満足してたよ！（I'm sure ～：きっと〜）", "〔DMの表現〕"],
    ["I'm excited for the souvenirs!", "お土産楽しみ！（excited for ＋名詞）", "〔DMの表現〕"],
    ["It was so much fun! I need to go again!", "すごく楽しかった！また行かなきゃ！（need to：〜しなきゃ）", "〔DMの表現〕"],
    ["The pictures look really nice!", "写真すごくいいね！（look nice：よく見える）", "〔DMの表現〕"],
    ["The leaves are falling off so quickly this year.", "今年は葉っぱが落ちるのがすごく早い（fall off：落ちる）", "〔DMの表現〕"],
    ["Yes, please tell me what you think!", "うん、どう思うか聞かせてね！", "〔DMの表現〕"],
    ["Things are moving slowly, but we're making a little progress.", "ゆっくりだけど、少しずつ進んでるよ（make progress：進む）", "〔DMの返信〕"],
    ["My friend happened to invite me to a concert.", "たまたま友達にコンサートに誘われたんだ（happen to：たまたま〜する）", "〔DMの返信〕"],
    ["I'll give it a try because you made it sound so fun!", "君が楽しそうに話すから、やってみるね！（make it sound fun：楽しそうに聞こえさせる）", "〔DMの返信〕"],
    ["I wish we could see them together someday.", "いつか一緒に見られたらいいな（I wish we could ～）", "〔DMの返信〕"],
    ["I'll send you my thoughts about it soon!", "それについての考え、すぐ送るね！（my thoughts：私の考え）", "〔DMの返信〕"],
    ["art museum", "美術館（アート・ミュージアム）", "〔DMの表現〕 I went to the art museum.（美術館に行った）"],
    ["dance performance", "ダンスの公演・発表（ダンス・パフォーマンス）", "〔DMの表現〕 I watched a dance performance.（ダンスの公演を見た）"],
    ["board game", "ボードゲーム", "〔DMの表現〕 Have you ever played this board game?（このボードゲームやったことある？）"],
    ["souvenir", "お土産（スーヴェニア）", "〔DMの表現〕 I got you a souvenir from my trip.（旅行のお土産があるよ）"],
    ["first sunrise of the year", "初日の出", "〔DMの表現〕 Let's watch the first sunrise of the year.（初日の出を見に行こう）"],
    ["first shrine visit of the year", "初詣（はつもうで）", "〔DMの表現〕 We go to a shrine for our first visit of the year.（年の初めに神社へお参りする）"],
    ["countdown", "カウントダウン（年越しの）", "〔DMの表現〕 There's a countdown with fireworks tonight.（今夜、花火のカウントダウンがある）"],
    ["run all night", "（電車が）終夜運転する", "〔DMの表現〕 Some trains run all night on New Year's Eve.（大晦日は一晩中走る電車がある）"]
   ] },
   { id: 'dm-20261204', items: [
    ["I didn't quite understand what you just said.", "今言ったこと、よく分からなかった（not quite：あまり〜ない）", "〔DMの表現〕"],
    ["You don't need to read between the lines.", "行間を読まなくていいよ（言葉の裏を考えなくていい）", "〔DMの表現〕"],
    ["I genuinely mean what I say.", "本当に思ったことをそのまま言ってるよ（mean：本気で言う）", "〔DMの表現〕"],
    ["I'd much rather explain it again.", "（誤解されたままより）もう一度説明するほうがずっといい（I'd much rather：〜のほうがずっといい）", "〔DMの表現〕"],
    ["I'd really appreciate it if you told me honestly.", "正直に言ってくれたら本当にうれしい（I'd appreciate it if ～：〜してくれるとありがたい）", "〔DMの表現〕"],
    ["Just a small clarification:", "ちょっと補足だけど（clarification：はっきりさせること）", "〔DMの表現〕"],
    ["It depends on the topic.", "話題によるよ（depend on：〜による）", "〔DMの表現〕"],
    ["What do you mean exactly?", "具体的にどういう意味？（exactly：正確には）", "〔DMの表現〕"],
    ["One more thing I wonder about is this.", "もう一つ気になっているのはこれ（wonder：〜かなと思う）", "〔DMの表現〕"],
    ["What exactly do you like about me?", "具体的に、私のどんなところが好きなの？（exactly＝具体的に）", "〔DMの表現〕"],
    ["It wasn't clear to me at all.", "私には全然分からなかった（not ～ at all：全然〜ない）", "〔DMの表現〕"],
    ["That's very unfamiliar to me.", "それは私にはすごくなじみがない", "〔DMの表現〕"],
    ["Not everyone communicates in the same way.", "みんなが同じ話し方をするわけじゃない（not everyone：全員が〜というわけではない）", "〔DMの表現〕"],
    ["I want to give it a try.", "やってみたい・試してみたい（give it a try）", "〔DMの表現〕"],
    ["I'm still struggling with it, to be honest.", "正直、まだそのことで悩んでる（struggle with：〜で苦労する・悩む）", "〔DMの表現〕"],
    ["I'm still trying to figure it out.", "まだ考えているところ（figure out：考えて答えを出す）", "〔DMの表現〕"],
    ["Sometimes we might miscommunicate.", "ときどき、うまく伝わらないことがあるかも（miscommunicate）", "〔DMの表現〕"],
    ["It feels like a bit of a dilemma.", "ちょっとジレンマみたいな感じ", "〔DMの表現〕"],
    ["I find it really difficult to put into words.", "言葉にするのが本当に難しい（put into words：言葉にする）", "〔DMの表現〕"],
    ["I hope what I'm trying to say makes sense.", "言いたいこと、伝わってるといいな（make sense：意味が通じる）", "〔DMの表現〕"],
    ["I'm just trying to be as honest as possible.", "できるだけ正直でいようとしてるだけ（as ～ as possible：できるだけ〜）", "〔DMの表現〕"],
    ["It's better to talk about it now than later.", "あとより今のうちに話したほうがいい", "〔DMの表現〕"],
    ["Sorry, I didn't quite understand that part.", "ごめん、そこがよく分からなかった", "〔DMの返信〕"],
    ["Could you say it in a different way?", "別の言い方で言ってくれる？", "〔DMの返信〕"],
    ["Let me check if I understood you correctly.", "ちゃんと分かってるか確認させて", "〔DMの返信〕"],
    ["So you mean ～, right?", "つまり〜ってことだよね？", "〔DMの返信〕"],
    ["I said I understood, but I actually wasn't sure.", "「分かった」って言ったけど、実は自信がなかった", "〔DMの返信〕"],
    ["I'll tell you honestly when I don't understand.", "分からないときは正直に言うね", "〔DMの返信〕"],
    ["Thank you for explaining it again.", "もう一度説明してくれてありがとう", "〔DMの返信〕"],
    ["Let me think about it for a bit, and I'll reply properly.", "少し考えさせて。ちゃんと返事するね（for a bit：少しの間）", "〔DMの返信〕"],
    ["For me, it depends on the topic, too.", "僕も話題によると思う", "〔DMの返信〕"],
    ["compatible", "相性がいい（コンパティブル）", "〔DMの表現〕 We have to find out if we're compatible.（相性がいいか確かめないと）"],
    ["on the same wavelength", "波長が合う（ウェイヴレングス）", "〔DMの表現〕 We're on the same wavelength.（波長が合うね）"],
    ["common sense", "常識（コモン・センス）", "〔DMの表現〕 It's just common sense.（ただの常識だよ）"],
    ["explicitly", "はっきりと・明確に（イクスプリスィットリィ）", "〔DMの表現〕 We usually ask explicitly.（ふつうははっきり聞く）"],
    ["misunderstanding", "誤解（ミスアンダースタンディング）", "〔DMの表現〕 I want to avoid misunderstandings.（誤解は避けたい）"],
    ["unintentionally", "うっかり・意図せずに（アンインテンショナリィ）", "〔DMの表現〕 I don't want to hurt you unintentionally.（意図せず傷つけたくない）"],
    ["casual", "くだけた・気楽な（キャジュアル）", "〔DMの表現〕 I'm very casual with my friends.（友達とはすごくくだけてる）"],
    ["chaotic", "ごちゃごちゃした・大雑把な（ケイアティック）", "〔DMの表現〕 I can be really chaotic.（私、けっこう大雑把なの）"]
   ] },
   { id: 'others-20261206', items: [
    ["We're happier than ever!", "今まで以上に幸せ！（than ever＝「今が最高」の気持ち。than before は単なる比較）", "〔Gemini〕 than before でも文法はOK。気持ちを込めるなら than ever。"],
    ["Why am I always expected to pay?", "なんでいつも私が払うのが当然みたいになってるの？（be expected to＝当然とされている）", "〔Gemini〕 不満・疑問を言うときの形。文法ノート「be expected to / be supposed to」も参照"],
    ["You are expected to arrive on time.", "時間通りに来るのが当然とされている", "〔Gemini〕 be expected to＝周りの期待・暗黙のルール"],
    ["I'm expected to work overtime every day.", "毎日残業するのが当たり前みたいになってる", "〔Gemini〕 自分に使うと「当たり前にされてる」不満が出る"],
    ["You could have at least offered to split the bill with me!", "せめて割り勘にしようって言ってくれてもよかったのに！（could have at least p.p.）", "〔Gemini〕 split the bill＝割り勘にする"],
    ["I get where you're coming from.", "あなたの考え、よく分かるよ（相手の立場への共感）", "〔他アプリ・会話〕 反対意見の前に言うとやわらかい"],
    ["I'd better get going.", "そろそろ行かないと", "〔他アプリ・会話〕 会話や電話を切り上げるとき"],
    ["I'm having second thoughts.", "考え直してるところ（やっぱりやめようかな）", "〔他アプリ・迷い〕 I'm having second thoughts about this project."],
    ["I think I might do that.", "そうしようかな", "〔他アプリ・迷い〕 提案への前向きな返事"],
    ["I shouldn't have overreacted.", "大げさに反応しなきゃよかった", "〔他アプリ・後悔〕 shouldn't have p.p.＝〜しなければよかった"],
    ["If only I'd been more careful...", "もっと気をつけていたらなあ…", "〔他アプリ・後悔〕 If only＋had p.p."],
    ["Don't dwell on it. What's done is done.", "くよくよしないで。済んだことは済んだこと", "〔他アプリ・励ます〕 dwell on＝〜をいつまでも考える"],
    ["It didn't live up to my expectations.", "期待ほどじゃなかった（live up to＝期待に応える）", "〔他アプリ・感想〕 食事・映画・旅行の感想に"],
    ["It turned out to be a real nightmare.", "結局、本当に最悪だった", "〔他アプリ・感想〕 turn out to be＝結局〜だと分かる"],
    ["It ended up being a total drag.", "結局すごく退屈だった（drag＝うんざりすること）", "〔他アプリ・感想〕 end up -ing＝結局〜することになる"],
    ["It was harder than I expected.", "思ってたより大変だった", "〔他アプリ・感想〕 than I expected / thought / imagined"],
    ["That meal is the best I've had in weeks.", "ここ何週間かで一番おいしいごはん", "〔他アプリ・食事〕"],
    ["I'm feeling nostalgic.", "懐かしい気持ち", "〔他アプリ・気持ち〕"],
    ["Mutual respect is what I value the most.", "お互いを尊重することを一番大切にしてる", "〔他アプリ・気持ち〕 what I value the most＝一番大切にしていること"],
    ["Working in an office just wasn't my thing.", "会社勤めは、ただ私には合わなかった（not my thing）", "〔他アプリ・会話〕"],
    ["It bothers me when you talk over me.", "話をさえぎられると嫌な気持ちになる", "〔他アプリ・気持ち〕 Would you mind letting me talk, please?"],
    ["You don't sound like your usual self.", "いつものあなたらしくないね（元気がなさそう）", "〔他アプリ・気づかう〕"],
    ["You went from happy to sad so fast. What happened?", "急に元気がなくなったね。どうしたの？", "〔他アプリ・気づかう〕"],
    ["You should really go get some rest.", "本当に少し休んだ方がいいよ", "〔他アプリ・気づかう〕"],
    ["Don't lose faith in yourself.", "自分を信じて（faith in＝〜への信頼）", "〔他アプリ・励ます〕 I can't do this! — Don't give up."],
    ["Relationships can be really confusing sometimes.", "人間関係って、ときどき本当にややこしい", "〔他アプリ・気持ち〕"],
    ["I finally got around to fixing that broken chair.", "やっとあの壊れた椅子を直した（ずっと後回しにしてた）", "〔他アプリ・会話〕 get around to＋-ing＝やっと〜に手をつける"],
    ["I was gonna do the laundry, but something came up.", "洗濯するつもりだったけど、用事ができちゃった", "〔他アプリ・会話〕 something came up＝急用ができた"],
    ["Oh, sorry. I must have left that part out.", "あ、ごめん。その部分を言い忘れてたね", "〔他アプリ・会話〕 You didn't tell me that! への返事"],
    ["I don't really want to go. Besides, I've got work in the morning.", "あまり行きたくないんだ。それに朝から仕事もあるし", "〔他アプリ・会話〕 Besides＝それに（理由を足す）"],
    ["Who's up for grabbing a beer tonight?", "今夜ビール飲みに行きたい人？（up for＝乗り気）", "〔他アプリ・誘う〕 Are you up for it?（行く気ある？）"],
    ["Do you want to go have lunch at that Chinese place?", "あの中華のお店にお昼行かない？（place＝お店）", "〔他アプリ・誘う〕"],
    ["Thank you for taking the time to meet with me.", "時間を作って会ってくれてありがとう", "〔他アプリ・会話〕"],
    ["He gave me a hand with my math homework.", "数学の宿題を手伝ってくれた（give 人 a hand）", "〔他アプリ・会話〕"],
    ["Hopefully, we'll make it in time.", "うまくいけば間に合うね", "〔他アプリ・会話〕 make it＝間に合う"],
    ["She's a fun person to travel with.", "彼女は一緒に旅行して楽しい人", "〔他アプリ・会話〕 a fun person to ～ with"],
    ["Why not get both?", "両方買えばいいじゃん", "〔他アプリ・会話〕"],
    ["I get the feeling he was lying.", "彼、うそをついてた気がする", "〔他アプリ・会話〕 I get the feeling ～＝〜な気がする"],
    ["I couldn't have done it without you!", "あなたがいなかったらできなかった！", "〔他アプリ・could have〕 感謝の定番"],
    ["You could have called me!", "電話してくれればよかったのに！", "〔他アプリ・could have〕 At least he could have texted.（せめてメッセージくらい）"],
    ["She must have jumped into my backpack.", "リュックに飛び込んだに違いない", "〔他アプリ・could have〕 must have p.p.＝〜したに違いない"],
    ["If you change your mind, tell me.", "気が変わったら言ってね", "〔他アプリ・もしも〕"],
    ["If you get tired, take breaks.", "疲れたら休んでね", "〔他アプリ・もしも〕"],
    ["If you're thirsty, I'll make some tea.", "のどが渇いてたらお茶いれるね", "〔他アプリ・もしも〕"],
    ["If you miss the last train, take a taxi.", "終電を逃したらタクシーに乗ってね", "〔他アプリ・もしも〕"],
    ["If I make too much curry, I freeze it.", "カレーを作りすぎたら冷凍するよ", "〔他アプリ・もしも〕"],
    ["If I drink strong coffee, I can't sleep well.", "濃いコーヒーを飲むとよく眠れない", "〔他アプリ・もしも〕"],
    ["If I practice speaking English, will I get better?", "英語を話す練習をしたら上手になるかな？", "〔他アプリ・もしも〕"],
    ["If I were you, I wouldn't go through with it.", "私があなたならやめておくな（go through with＝やり通す）", "〔他アプリ・もしも〕"],
    ["It's supposed to be the best in town.", "町でいちばんらしいよ（be supposed to be＝〜と言われている）", "〔他アプリ・会話〕 This restaurant is supposed to be the best in town."],
    ["I'll swing by your house tomorrow.", "明日あなたの家にちょっと寄るね（swing by＝立ち寄る）", "〔他アプリ・会話〕"],
    ["I think you have a point.", "一理あるね", "〔他アプリ・会話〕 I think our boss has a point."],
    ["Tell you what.", "じゃあ、こうしよう（提案の前に）", "〔他アプリ・会話〕 Alright, I'll tell you what."],
    ["It's not your place to tell me how to do my job.", "私の仕事のやり方に口を出す立場じゃないでしょ（place＝立場）", "〔他アプリ・会話〕"],
    ["That's a normal reaction when you're grieving.", "深く悲しんでいるときは普通の反応だよ", "〔他アプリ・気づかう〕 grieve＝（死などを）深く悲しむ"],
    ["he stood me up", "すっぽかされた（約束の場所に来なかった）", "〔他アプリ・単語〕 She stood me up last night."],
    ["love at first sight", "一目ぼれ", "〔他アプリ・単語〕 It was love at first sight."],
    ["What's on tap?", "生ビールは何がありますか？（on tap＝樽から注ぐ）", "〔他アプリ・単語〕 お店で"],
    ["cozy", "居心地がいい（コウズィ）", "〔他アプリ・単語〕 This café is so cozy."],
    ["empathy", "共感（エンパシィ）", "〔他アプリ・単語〕 She has a lot of empathy."],
    ["grumpy", "不機嫌な（グランピィ）", "〔他アプリ・単語〕 I'm grumpy in the morning."],
    ["once in a while", "たまに", "〔他アプリ・単語〕 We eat out once in a while."],
    ["move in with", "（恋人と）一緒に住み始める", "〔他アプリ・単語〕 She moved in with her boyfriend."],
    ["creative outlet", "創作で気持ちを出せる場（趣味など）", "〔他アプリ・単語〕 Music is my creative outlet."],
    ["take the bull by the horns", "思い切って立ち向かう", "〔他アプリ・単語〕"],
    ["a whirlwind romance", "電撃的な恋", "〔他アプリ・単語〕 It was my dream to have a whirlwind romance."],
    ["at the eleventh hour", "ギリギリになって", "〔他アプリ・単語〕 Don't start your homework at the eleventh hour."],
    ["a trip down memory lane", "思い出をふり返ること", "〔他アプリ・単語〕"]
   ] },
   { id: 'dm-spont-20261207', items: [
    ["spontaneous", "思いつきで動く・その場のノリの（スパンテイニアス）", "〔DMの表現〕 I'm a pretty spontaneous person.（私けっこう思いつきで動くタイプ）"],
    ["spontaneously", "思いつきで・その場の勢いで（スパンテイニアスリィ）", "〔DMの表現〕 We decided to go spontaneously.（思いつきで行くことにしたの）"]
   ] },
   { id: 'w6-cards-20261207', items: [
    ["I wasn't sure how to act around you.", "どう接したらいいか分からなかった（act around 人：〜の前でふるまう）", "第6週カード1（不安を伝える）"],
    ["I felt like you were keeping some distance.", "距離を置かれている気がした（keep distance：距離を置く）", "第6週カード2（不安を伝える）"],
    ["I didn't want to get my hopes up.", "期待しすぎないようにしてた（get one's hopes up：期待をふくらませる）", "第6週カード3（不安を伝える）"],
    ["I was a little anxious about it.", "それがちょっと不安だった（anxious：アンクシャス）", "第6週カード4（不安を伝える）"],
    ["I guess I got ahead of myself.", "早とちりしちゃったみたい（get ahead of oneself：先走る）", "第6週カード5（すれ違いを防ぐ）"],
    ["I might have misunderstood you.", "私が誤解してたかも（might have＋過去分詞：〜したかも）", "第6週カード6（すれ違いを防ぐ）"],
    ["Sorry, I didn't quite get that.", "ごめん、ちょっとよく分からなかった（get：理解する／not quite：完全には〜ない）", "第6週カード7（すれ違いを防ぐ）"],
    ["It's difficult to keep guessing what you're thinking.", "何を考えてるか推測し続けるのはしんどい（keep -ing：〜し続ける）", "第6週カード8（すれ違いを防ぐ）"],
    ["I'd rather you tell me directly.", "はっきり言ってくれるほうがいい（I'd rather you ～：あなたに〜してほしい）", "第6週カード9（すれ違いを防ぐ）"],
    ["That's not necessarily a bad thing.", "それは必ずしも悪いことじゃないよ（necessarily：ネセセラリィ）", "第6週カード10（すれ違いを防ぐ）"],
    ["I'm sorry if that caused any misunderstandings.", "誤解させていたらごめん（cause：引き起こす）", "第6週カード11（謝る）"],
    ["I'm sorry if I hurt your feelings unintentionally.", "意図せず傷つけていたらごめん（unintentionally：アンインテンショナリィ）", "第6週カード12（謝る）"],
    ["Sorry, I can be a bit too spontaneous sometimes.", "ごめん、ときどき思いつきで動きすぎちゃうんだ（spontaneous：スパンテイニアス）", "第6週カード13（謝る）"],
    ["I genuinely care about you.", "心から大切に思ってる（genuinely：ジェニュインリィ）", "第6週カード14（気遣う）"],
    ["I totally get why you feel that way.", "そう感じる理由、すごくよく分かる（get：分かる／totally：完全に）", "第6週カード15（気遣う）"],
    ["You can be honest with me.", "正直に言っていいよ（be honest with 人）", "第6週カード16（気遣う）"],
    ["I want to share my feelings without holding back.", "遠慮せずに気持ちを伝えたい（hold back：遠慮する・抑える）", "第6週カード17（気遣う）"],
    ["I'll try to be more open with you.", "もっとオープンに話すようにするね（open：隠さない）", "第6週カード18（気遣う）"],
    ["Honestly, I'm not completely comfortable with that.", "正直、それはあまり気が進まないかな（やわらかく断る）", "第6週カード19（やわらかく断る）"],
    ["It's totally fine if you're busy.", "忙しかったら全然大丈夫だよ（相手の断りを受け止める）", "第6週カード20（やわらかく断る）"],
    ["Maybe another time?", "また今度にしない？（やわらかく断る・延期）", "第6週カード21（やわらかく断る）"],
    ["Take your time.", "ゆっくりでいいよ（急がなくていい）", "第6週カード22（ペースを尊重）"],
    ["I don't want to put pressure on you.", "プレッシャーをかけたくない（put pressure on 人）", "第6週カード23（ペースを尊重）"],
    ["I don't want to rush you.", "急かしたくないんだ（rush：急かす）", "第6週カード24（ペースを尊重）"]
   ] },
   { id: 'sunday-talk-20261210', items: [
    ["It wasn't about the price at all.", "値段のことでは全くなかったんだ。", "話し合い・誤解を解く"],
    ["I was asking about the time and the place.", "時間と場所のことを聞いてたんだ。", "話し合い・誤解を解く"],
    ["That's not what I meant.", "そういう意味じゃなかったんだ。", "話し合い・誤解を解く"],
    ["I can see why it sounded that way.", "そう聞こえたのはわかるよ。", "話し合い・誤解を解く"],
    ["I didn't explain it well.", "うまく説明できてなかった。", "話し合い・誤解を解く"],
    ["I should have explained it right then.", "その場で説明すればよかった。", "話し合い・誤解を解く"],
    ["Let me explain what I was thinking.", "何を考えてたか説明させて。", "話し合い・考えを説明する"],
    ["I don't judge people by their looks.", "見た目で人を判断しないよ。", "話し合い・考えを説明する"],
    ["I work with people from many countries.", "いろんな国の人と一緒に働いてるよ。", "話し合い・考えを説明する"],
    ["I just wondered why they stay if they don't like the job.", "その仕事が嫌なら、なぜ続けてるんだろうと思っただけなんだ。", "話し合い・考えを説明する"],
    ["Honestly, I still see it a little differently.", "正直、まだ少し違う見方をしてる。", "話し合い・考えを説明する"],
    ["How do you see it?", "あなたはどう見てる？", "話し合い・相手の考えを聞く"],
    ["Can you tell me more about that?", "それについてもう少し教えて。", "話し合い・相手の考えを聞く"],
    ["Which part bothered you?", "どの部分が引っかかった？", "話し合い・相手の考えを聞く"],
    ["So you mean they're coming too, right?", "つまり、彼らも来るってことだよね？", "話し合い・相手の考えを聞く"],
    ["Sorry, I didn't understand. Can you say it another way?", "ごめん、わからなかった。別の言い方で言ってくれる？", "話し合い・相手の考えを聞く"],
    ["Next time, could you ask me right away?", "次は、その場ですぐ聞いてくれる？", "話し合い・これからの話"],
    ["We haven't talked much face to face.", "直接はあまり話せてないよね。", "話し合い・これからの話"],
    ["We don't have to agree on everything.", "全部の意見が同じじゃなくてもいいと思う。", "話し合い・これからの話"],
    ["Do you feel you need to decide now?", "今決めなきゃって感じてる？", "話し合い・これからの話"],
    ["We could just be friends for now.", "今は友だちでもいいと思う。", "話し合い・これからの話"],
    ["Thanks for being honest with me.", "正直に言ってくれてありがとう。", "話し合い・これからの話"]
   ] },
   { id: 'sunday-talk2-20261210', items: [
    ["I think there's been a bit of a misunderstanding.", "ちょっと誤解があったと思う。（there's been：〜があった／a bit of a ～：ちょっとした～）", "話し合い・誤解を解く"],
    ["That came out wrong.", "言い方がまずかった。（思ったのと違う伝わり方になったとき）", "話し合い・誤解を解く"],
    ["I didn't mean it that way.", "そういう意味で言ったんじゃないんだ。", "話し合い・誤解を解く"],
    ["Let me put it another way.", "別の言い方をさせて。（put：言い表す）", "話し合い・誤解を解く"],
    ["What I'm trying to say is, I was just curious.", "僕が言いたいのは、ただ気になっただけってこと。（What I'm trying to say is ～：言いたいのは～）", "話し合い・誤解を解く"],
    ["I wasn't trying to criticize anyone.", "誰かを批判するつもりはなかった。（wasn't trying to ～：～するつもりじゃなかった）", "話し合い・誤解を解く"],
    ["I get why you were upset.", "君が嫌な気持ちになった理由はわかるよ。（upset：動揺した・嫌な気持ちの）", "話し合い・誤解を解く"],
    ["Can I explain my side?", "僕の側の話を説明してもいい？（my side：自分の言い分）", "話し合い・誤解を解く"],
    ["I'm not saying you're wrong.", "君が間違ってるって言いたいんじゃないよ。", "話し合い・誤解を解く"],
    ["Here's what I mean.", "つまり、こういうことなんだ。（説明を始める合図）", "話し合い・考えを説明する"],
    ["The reason I asked is that I wanted to understand.", "聞いたのは、理解したかったからなんだ。（The reason ～ is that …：～の理由は…）", "話し合い・考えを説明する"],
    ["I see your point, but I feel a bit differently.", "言いたいことはわかるけど、僕は少し違うふうに感じるんだ。（I see your point：言い分はわかる）", "話し合い・自分の意見を言う"],
    ["I agree with you on that part.", "その部分は君に賛成だよ。（agree with 人 on こと）", "話し合い・自分の意見を言う"],
    ["I'm not sure I agree with that.", "それには賛成できるか、ちょっとわからないな。（やわらかく反対する）", "話し合い・自分の意見を言う"],
    ["In my opinion, it's more complicated than that.", "僕の考えでは、それはもっと複雑なことだと思う。", "話し合い・自分の意見を言う"],
    ["It's not black and white for me.", "僕にとっては、白黒はっきりした話じゃないんだ。", "話し合い・自分の意見を言う"],
    ["For me, the most important thing is respect.", "僕にとって一番大事なのは、お互いを尊重することなんだ。", "話し合い・自分の意見を言う"],
    ["That's just how I see it.", "それが僕の見方ってだけだよ。（押しつけない言い方）", "話し合い・自分の意見を言う"],
    ["I'd like to hear your opinion too.", "君の意見も聞きたいな。", "話し合い・自分の意見を言う"]
   ] },
   { id: 'sunday-talk5-20261211', items: [
    ["I think we have similar values.", "僕たちは似た価値観を持ってると思う。（similar：似た）", "話し合い・メッセージの言葉・形容詞"],
    ["Our cultures are completely different.", "僕たちの文化はまったく違う。（completely different：まったく違う）", "話し合い・メッセージの言葉・形容詞"],
    ["In Japan, people try to be polite all the time.", "日本では、みんないつも礼儀正しくしようとする。（polite：礼儀正しい）", "話し合い・メッセージの言葉・形容詞"],
    ["I feel completely comfortable with you.", "君といると、すごく気楽でいられる。（comfortable with ～：～に気楽でいられる）", "話し合い・メッセージの言葉・形容詞"],
    ["I didn't want to sound insincere.", "不誠実に聞こえたくなかったんだ。（insincere：不誠実な／sincere：誠実な）", "話し合い・メッセージの言葉・形容詞"],
    ["Sometimes polite words can sound fake.", "ていねいな言葉が、うそっぽく聞こえることもあるよね。（sound fake：うそっぽく聞こえる）", "話し合い・メッセージの言葉・形容詞"],
    ["I want to be more relaxed with you.", "君の前では、もっとリラックスしていたい。（relaxed：くつろいだ）", "話し合い・メッセージの言葉・形容詞"],
    ["You're more spontaneous than me.", "君は僕より思いつきで動くタイプだね。（spontaneous：思いつきで動く・自然体の）", "話し合い・メッセージの言葉・形容詞"],
    ["I like that you're direct.", "君がはっきり言ってくれるところが好き。（direct：率直な）", "話し合い・メッセージの言葉・形容詞"],
    ["I'm quite conscious of how I behave.", "自分の振る舞いをけっこう意識してるんだ。（conscious of ～：～を意識している）", "話し合い・メッセージの言葉・形容詞"],
    ["I want you to feel free to be yourself.", "君には、ありのままでいてほしい。（free to be yourself：自由に自分らしくいられる）", "話し合い・メッセージの言葉・形容詞"],
    ["Maybe I was a little narrow-minded.", "僕がちょっと視野が狭かったのかも。（narrow-minded：視野が狭い）", "話し合い・メッセージの言葉・形容詞"],
    ["Was that question uncomfortable for you?", "あの質問、居心地悪かった？（uncomfortable：居心地が悪い・気まずい）", "話し合い・メッセージの言葉・形容詞"],
    ["I felt uncertain about your views.", "君の考えがよくわからなくて、不安になってた。（uncertain about ～：～がはっきりせず不安）", "話し合い・メッセージの言葉・形容詞"],
    ["That's completely normal.", "それはまったく普通のことだよ。（normal：普通の）", "話し合い・メッセージの言葉・形容詞"],
    ["Being polite and being close are not mutually exclusive.", "礼儀正しいことと親しいことは、両立できる。（not mutually exclusive：両立する）", "話し合い・メッセージの言葉・形容詞"],
    ["Distance can make a relationship challenging.", "距離があると、関係は大変になることもある。（challenging：大変だけどやりがいのある）", "話し合い・メッセージの言葉・形容詞"],
    ["It takes a considerable amount of effort.", "かなりの努力が必要だよね。（a considerable amount of ～：かなりの量の～）", "話し合い・メッセージの言葉・形容詞"],
    ["I'm still unsure about some things.", "まだいくつかのことに確信が持てない。（unsure：確信がない）", "話し合い・メッセージの言葉・形容詞"],
    ["I want us to be compatible in the long run.", "長い目で見て、相性がいい二人でいたい。（compatible：相性がいい）", "話し合い・メッセージの言葉・形容詞"],
    ["Sometimes I'm not sure what you mean.", "ときどき、君の言いたいことがわからないことがある。（sometimes：ときどき）", "話し合い・メッセージの言葉・副詞"],
    ["I'm trying to consciously adapt to your style.", "君のスタイルに、意識して合わせようとしてる。（consciously：意識的に）", "話し合い・メッセージの言葉・副詞"],
    ["In Japan, we naturally try to be polite.", "日本では、自然とていねいにしようとするんだ。（naturally：自然に・本来）", "話し合い・メッセージの言葉・副詞"],
    ["However, I want to be more open with you.", "でも、君にはもっと心を開きたい。（however：でも・とはいえ）", "話し合い・メッセージの言葉・副詞"],
    ["I'd rather talk openly than guess.", "推測するより、率直に話したい。（rather than ～：～よりむしろ）", "話し合い・メッセージの言葉・副詞"],
    ["To be honest, I was a little confused.", "正直に言うと、ちょっと混乱してた。（to be honest：正直に言うと）", "話し合い・メッセージの言葉・副詞"],
    ["I always took it for granted.", "ずっとそれを当たり前だと思ってた。（always：いつも・ずっと）", "話し合い・メッセージの言葉・副詞"],
    ["I only feel that way when I'm tired.", "そう感じるのは、疲れてるときだけだよ。（only：～だけ）", "話し合い・メッセージの言葉・副詞"],
    ["Your reaction was perfectly normal.", "君の反応はまったく普通だったよ。（perfectly：完全に・まったく）", "話し合い・メッセージの言葉・副詞"],
    ["I was getting increasingly unsure.", "だんだん自信がなくなってきてた。（increasingly：ますます・だんだん）", "話し合い・メッセージの言葉・副詞"],
    ["I agree with you on some things.", "いくつかの点では君に賛成だよ。（agree with 人 on ～：～の点で人に賛成）", "話し合い・メッセージの言葉・熟語"],
    ["I wasn't sure if you were upset.", "君が怒ってるのかどうか、わからなかった。（not sure if ～：～かどうかわからない）", "話し合い・メッセージの言葉・熟語"],
    ["I don't want it to come across the wrong way.", "間違った意味で伝わってほしくない。（come across the wrong way：誤解される伝わり方をする）", "話し合い・メッセージの言葉・熟語"],
    ["I'm still getting to know you.", "まだ君のことを知っていく途中なんだ。（get to know：知っていく・仲良くなる）", "話し合い・メッセージの言葉・熟語"],
    ["I take good care of my things.", "自分の持ち物を大事にしてる。（take care of ～：～を大切にする）", "話し合い・メッセージの言葉・熟語"],
    ["I don't mean to sound rude.", "失礼に聞こえたらごめん、そういうつもりじゃないんだ。（don't mean to ～：～するつもりはない）", "話し合い・メッセージの言葉・熟語"],
    ["I'm not used to talking about politics.", "政治の話をするのに慣れてないんだ。（be used to ～ing：～に慣れている）", "話し合い・メッセージの言葉・熟語"],
    ["This is something I've always taken for granted.", "これは、ずっと当たり前だと思ってたことなんだ。（take ～ for granted：～を当たり前だと思う）", "話し合い・メッセージの言葉・熟語"],
    ["I want to be in a relationship with someone I can trust.", "信頼できる人と付き合いたい。（be in a relationship with ～：～と付き合っている）", "話し合い・メッセージの言葉・熟語"],
    ["I find it hard to relate to that idea.", "その考えには、ちょっと共感しにくいな。（relate to ～：～に共感する）", "話し合い・メッセージの言葉・熟語"],
    ["Long distance can make things hard.", "遠距離だと、いろいろ大変になることもある。（make ～ 形容詞：～を…にする）", "話し合い・メッセージの言葉・熟語"],
    ["I'm not saying you're wrong, but I see it differently.", "君が間違ってるって言ってるわけじゃないけど、僕は違う見方をしてる。（I'm not saying ～, but …）", "話し合い・メッセージの言葉・熟語"],
    ["I think we'll be fine in the long run.", "長い目で見れば、僕たちは大丈夫だと思う。（in the long run：長い目で見ると）", "話し合い・メッセージの言葉・熟語"],
    ["I'd like to talk about this in person.", "このことは、直接会って話したい。（in person：直接・対面で）", "話し合い・メッセージの言葉・熟語"],
    ["Can you be more explicit?", "もう少しはっきり言ってくれる？（explicit：はっきりした・明確な）", "話し合い・メッセージの言葉・ほか"],
    ["You didn't say it explicitly, so I wasn't sure.", "はっきりとは言ってなかったから、わからなかった。（explicitly：はっきりと）", "話し合い・メッセージの言葉・ほか"],
    ["Let's keep it casual.", "気楽な感じでいこう。（casual：気楽な・くだけた）", "話し合い・メッセージの言葉・ほか"],
    ["Everything was unfamiliar to me at first.", "最初は何もかも慣れないことばかりだった。（unfamiliar：なじみのない）", "話し合い・メッセージの言葉・ほか"],
    ["Your message was a little confusing.", "君のメッセージ、ちょっとわかりにくかった。（confusing：わかりにくい・混乱させる）", "話し合い・メッセージの言葉・ほか"],
    ["I want us to talk openly and directly.", "率直に、はっきり話し合いたい。（openly：隠さずに／directly：直接・はっきりと）", "話し合い・メッセージの言葉・ほか"],
    ["That's not necessarily a problem.", "それは必ずしも問題じゃないよ。（not necessarily：必ずしも～ではない）", "話し合い・メッセージの言葉・ほか"],
    ["I think we'll understand each other eventually.", "いずれはお互いをわかり合えると思う。（eventually：いずれ・最終的に）", "話し合い・メッセージの言葉・ほか"],
    ["I hurt you unintentionally.", "わざとじゃないけど、傷つけてしまった。（unintentionally：意図せずに）", "話し合い・メッセージの言葉・ほか"],
    ["I noticed you seemed a bit quiet.", "君がちょっと静かだったのに気づいたよ。（notice：気づく）", "話し合い・メッセージの言葉・ほか"],
    ["I was wondering how you felt about it.", "君がそれをどう感じたのかなって思ってた。（I was wondering ～：～かなと思っていた）", "話し合い・メッセージの言葉・ほか"],
    ["I struggle to express my feelings in English.", "英語で気持ちを伝えるのに苦労してる。（struggle to ～：～するのに苦労する）", "話し合い・メッセージの言葉・ほか"]
   ] },
   { id: 'sunday-talk4-20261211', items: [
    ["I think maybe it's because we haven't learned enough about each other's culture yet.", "たぶん、まだお互いの文化を十分知れていないからだと思う。（I think it's because ～：～だからだと思う。because の前に it's が必要）", "〔Gemini〕 話し合い・考えを説明する"],
    ["I'm not trying to force anything on you.", "何かを押しつけようとしてるわけじゃないよ。（force ～ on 人：人に～を押しつける）", "〔Gemini〕 話し合い・誤解を解く"],
    ["I didn't mean to sound like I was judging you.", "ジャッジしてるみたいに聞こえたなら、そういうつもりじゃなかったんだ。（didn't mean to ～：～するつもりはなかった）", "〔Gemini〕 話し合い・誤解を解く"],
    ["Why don't you just ask me directly?", "直接聞いてくれたらいいのに。（Why don't you ～?：～したら？ 強く言うと責めて聞こえるので、やさしく）", "〔Gemini〕 話し合い・これからの話"],
    ["Why don't you tell me what you're actually thinking?", "本当に思ってること、教えてくれない？（what you're thinking：平叙文の語順）", "〔Gemini〕 話し合い・相手の考えを聞く"],
    ["Instead of assuming, just ask me.", "決めつける代わりに、聞いてくれたらいいよ。（instead of ～ing：～する代わりに）", "〔Gemini〕 話し合い・これからの話"],
    ["Instead of overthinking it, let's talk it through.", "考えすぎる代わりに、ちゃんと話そう。（talk ～ through：じっくり話し合う）", "〔Gemini〕 話し合い・これからの話"],
    ["I'm not sure what you meant by that.", "その言葉でどういう意味だったのか、ちょっとよくわからなくて。（what you meant：平叙文の語順）", "〔Gemini〕 話し合い・相手の考えを聞く"],
    ["I don't know if we're on the same page.", "同じ認識で話せてるのか、ちょっとわからないな。（on the same page：認識が合っている）", "〔Gemini〕 話し合い・相手の考えを聞く"]
   ] },
   { id: 'sunday-talk3-20261210', items: [
    ["What made you feel that way?", "どうしてそう感じたの？（What made you ～：何があなたを～させた）", "話し合い・相手の考えを聞く"],
    ["Did I get that right?", "僕の理解、合ってる？（相手の話を言い直したあとに）", "話し合い・相手の考えを聞く"],
    ["Let's keep talking about this.", "このことは、これからも話していこうよ。", "話し合い・これからの話"],
    ["I'm glad we could talk about this.", "このことを話せてよかった。", "話し合い・これからの話"]
   ] },
   { id: 'others-20261210', items: [
    ["conscience", "良心（カンシャンス）", "〔他アプリ・単語〕 例：I have a guilty conscience.（後ろめたい・罪悪感がある）"],
    ["offspring", "子孫・（動物の）子ども", "〔他アプリ・単語〕 例：Many animals protect their offspring.（多くの動物は子どもを守る）"],
    ["temper", "機嫌・気性", "〔他アプリ・単語〕 例：I lost my temper.（カッとなっちゃった）／ He has a short temper.（短気だ）"],
    ["cynical", "皮肉な・ひねくれた", "〔他アプリ・単語〕 例：Don't be so cynical.（そんなにひねくれないで）"],
    ["pathetic", "哀れな・情けない", "〔他アプリ・単語〕 例：I know, it's pathetic.（わかってる、情けないよね）※人に言うときつい"],
    ["debris", "がれき・破片（デブリー：s は読まない）", "〔他アプリ・単語〕 例：The street was full of debris.（通りはがれきだらけだった）"],
    ["hinder", "～を妨げる・じゃまする", "〔他アプリ・単語〕 例：The rain hindered our plans.（雨で予定がじゃまされた）"],
    ["fictitious", "架空の・作り話の", "〔他アプリ・単語〕 例：The story is fictitious.（その話は作り話だ）"],
    ["noticeable", "目立つ・はっきりわかる", "〔他アプリ・単語〕 例：The change is really noticeable.（変化がはっきりわかる）"],
    ["furious", "激怒している", "〔他アプリ・単語〕 例：She was furious with me.（彼女は僕にすごく怒ってた）"],
    ["deflate", "空気を抜く・（自信などを）しぼませる", "〔他アプリ・単語〕 例：I felt a bit deflated.（ちょっと気が抜けた・がっかりした）"],
    ["rally", "集会・デモ", "〔他アプリ・単語〕 例：There was a big rally downtown.（街なかで大きな集会があった）"],
    ["dreary", "陰うつな・どんよりした", "〔他アプリ・単語〕 例：It's such a dreary day.（どんよりした日だね）"],
    ["privilege", "特権・（光栄な）機会", "〔他アプリ・単語〕 例：It's a privilege to meet you.（お会いできて光栄です）"],
    ["upbringing", "育ち・しつけ", "〔他アプリ・単語〕 例：My upbringing was pretty strict.（僕の育ちはけっこう厳しかった）"],
    ["I want to try that new restaurant.", "あの新しいレストラン、行ってみたい", "〔他アプリ・I want〕 try＝（店・料理を）試してみる"],
    ["I want to surprise her with flowers.", "彼女を花でびっくりさせたい", "〔他アプリ・I want〕 surprise 人 with 物＝物で人を驚かせる"],
    ["I want your honest opinion.", "正直な意見を聞かせて", "〔他アプリ・I want〕 話し合いでも使える"],
    ["I want to dye my hair red.", "髪を赤色に染めたい", "〔他アプリ・I want〕 dye＝染める（die と同じ発音）"],
    ["I want a table by the window.", "窓際の席がいいな", "〔他アプリ・I want〕 お店では I'd like a table by the window. がよりていねい"],
    ["I want to learn some card tricks.", "トランプの手品を覚えたい", "〔他アプリ・I want〕 トランプ＝cards、手品＝(magic) tricks"],
    ["What's done is done.", "やってしまったことは仕方ない（過去は変えられない）", "〔他アプリ・会話〕 気持ちを切り替えるときに"],
    ["Everything went according to plan.", "全部、計画通りにいった", "〔他アプリ・会話〕 according to plan＝計画通りに"],
    ["I should've gone into something more meaningful.", "もっと意味のある道（仕事）に進むべきだった", "〔他アプリ・後悔〕 go into ～＝（分野・仕事）に進む"],
    ["You might miss the last train.", "終電に乗り遅れるかもよ", "〔他アプリ・会話〕 the last train＝終電"],
    ["Would you mind hearing me out, please?", "最後まで話を聞いてもらえないかな？", "〔他アプリ・会話〕 hear 人 out＝人の話を最後まで聞く。話し合いで使える"],
    ["He secured $5 million in sponsorship.", "彼は500万ドルのスポンサー資金を獲得した", "〔他アプリ・会話〕 secure＝（努力して）確保する・獲得する"],
    ["I gave online dating a shot.", "オンラインデートを試してみた", "〔他アプリ・会話〕 give ～ a shot＝～を試しにやってみる"],
    ["Oh no! I forgot.", "あぁ、しまった！忘れてた", "〔他アプリ・会話〕"],
    ["It must be nice to live in a mansion.", "豪邸に住むのはきっといいだろうね", "〔他アプリ・会話〕 It must be nice to ～＝～できるなんていいなあ（少しうらやましい）。mansion＝豪邸（日本のマンションは apartment）"],
    ["Good for you!", "よかったじゃん！", "〔他アプリ・会話〕 相手のいい知らせに"],
    ["Remember that Italian place we loved?", "前に大好きだったあのイタリアンのお店、覚えてる？", "〔他アプリ・会話〕 Do you を省いたカジュアルな聞き方"],
    ["I was gonna call you, but something came up.", "電話しようと思ってたんだけど、急に用事ができちゃって", "〔他アプリ・会話〕 something came up＝急な用事ができた"]
 ,
    ["There's been an increase in government spending on education.", "教育への政府の支出が増えている", "〔他アプリ・会話〕 There's been an increase in ～＝～が増えてきている"],
    ["check in on", "（人の）様子を確かめる・様子を見に行く", "〔他アプリ・会話〕 例：I'll check in on you later.（あとで様子を見に行く・連絡するね）"],
    ["I don't know. I was just about to check in on them.", "わからない。ちょうど様子を見に行こうとしてたところ", "〔他アプリ・会話〕 be about to ～＝ちょうど～するところ"],
    ["He has an unhealthy diet.", "彼は不健康な食生活をしている", "〔他アプリ・会話〕 diet＝ふだんの食生活（ダイエットだけの意味ではない）"],
    ["I found it confusing at first.", "最初はわかりにくかった（混乱した）", "〔他アプリ・会話〕 find it ～＝～だと感じる"],
    ["I don't know whether to take the bus or the subway.", "バスと地下鉄、どっちにするか迷ってる", "〔他アプリ・迷い〕 whether to A or B＝AするかBするか"],
    ["I deeply regret letting her go.", "彼女を手放したことを深く後悔している", "〔他アプリ・後悔〕 regret ～ing＝～したことを後悔する"],
    ["She must've moved away.", "彼女はきっと引っ越したんだろう", "〔他アプリ・会話〕 must have p.p.＝～したに違いない（マスタヴ）"],
    ["The fashion wasn't as good as I expected.", "ファッションは思ってたほどよくなかった", "〔他アプリ・感想〕 not as ～ as I expected＝思ったほど～じゃない"],
    ["Would you act differently in the same situation?", "同じ状況だったら、違うふうにする？", "〔他アプリ・もしも〕"],
    ["I've thought about what you said.", "言ってくれたこと、考えてみたよ", "〔他アプリ・会話〕 話し合いの切り出しにも使える"],
    ["I thought using this app would be super intimidating.", "このアプリを使うのはすごくハードルが高そうだと思ってた", "〔他アプリ・感想〕 intimidating＝気後れする・ハードルが高い"],
    ["I took up journaling, and I find it to be stress-relieving.", "日記を書き始めたんだけど、ストレス解消になってる", "〔他アプリ・会話〕 take up ～＝（趣味などを）始める"],
    ["Let's not forget the tickets.", "チケットを忘れないようにしよう", "〔他アプリ・会話〕 Let's not ～＝～しないようにしよう"],
    ["Have you tried skiing?", "スキーってしたことある？", "〔他アプリ・会話〕 Have you tried ～ing?＝～してみたことある？"],
    ["liar", "嘘つき", "〔他アプリ・単語〕 例：Why did you call me a liar?（なんで僕を嘘つき呼ばわりしたの？）"],
    ["offend", "（人の）気分を害する・怒らせる", "〔他アプリ・単語〕 例：I didn't mean to offend you.（気を悪くさせるつもりはなかった）"],
    ["compromise", "妥協（する）・歩み寄り", "〔他アプリ・単語〕 例：Let's find a compromise.（歩み寄れるところを見つけよう）"],
    ["cheat on", "（恋人を）裏切って浮気する", "〔他アプリ・単語〕 例：He would never cheat on me.（彼は絶対に浮気しない）"],
    ["have trouble", "困る・苦労する", "〔他アプリ・単語〕 例：I have trouble sleeping.（なかなか眠れない）※ have trouble ～ing"],
    ["infection", "感染・感染症", "〔他アプリ・単語〕 例：I have an ear infection.（耳の炎症がある）"],
    ["Why did you call me a liar? — Because you didn't tell the truth!", "なんで私を嘘つきって言ったの？ — 本当のことを言わなかったからだよ！", "〔他アプリ・会話〕 call 人 a ～＝人を～呼ばわりする"],
    ["My boyfriend would never cheat on me.", "彼氏は絶対に浮気なんてしない", "〔他アプリ・会話〕 would never ～＝絶対～しない（信頼）"],
    ["Should I have lied?", "嘘をつくべきだった？", "〔他アプリ・後悔〕 Should I have p.p.?＝～すべきだった？"]
 ,
    ["I wouldn't trust anything she says because she's a liar.", "彼女の言うことは何も信じない、嘘つきだから", "〔他アプリ・会話〕 wouldn't ～＝（私なら）～しない"],
    ["Should I have believed him?", "彼を信じるべきだったのかな？", "〔他アプリ・後悔〕 Should I have p.p.?"],
    ["Could I have been kinder to him?", "彼にもっと優しくできたかな？", "〔他アプリ・後悔〕 Could I have p.p.?＝～できただろうか"],
    ["They broke up because she was cheating on him.", "彼女が浮気していたから、二人は別れた", "〔他アプリ・会話〕 break up＝別れる"],
    ["Have I offended you somehow?", "僕、何か気に障ることしちゃった？", "〔他アプリ・会話〕 アプリの文 Well, have I offended her somehow? を自分用に。somehow＝なぜか・何かで"],
    ["Could I have offended him when I said that?", "あんなこと言って、彼を怒らせちゃったかな？", "〔他アプリ・後悔〕"],
    ["Should I have apologized sooner?", "もっと早く謝るべきだった？", "〔他アプリ・後悔〕"],
    ["If you say something rude, it might offend people.", "失礼なことを言うと、人を不快にさせるかもしれない", "〔他アプリ・単語〕 offend＝make someone feel upset"],
    ["I was raised to respect all living creatures.", "すべての生き物を大切にするように育てられた", "〔他アプリ・単語〕 creature＝生き物（人・植物以外）、be raised to ～＝～するように育てられる"],
    ["I seem to have forgotten where I left it.", "どこに置いたか忘れちゃったみたい", "〔他アプリ・会話〕 seem to have p.p.＝～したようだ"],
    ["You can count on me.", "僕に任せて（頼りにしていいよ）", "〔他アプリ・会話〕 count on ～＝～を頼りにする"],
    ["You've been through so much this past year.", "この1年、本当にいろいろあったね", "〔他アプリ・会話〕 be through ～＝（大変なこと）を経験する。this past year＝この1年（去年の今日〜今日）"],
    ["I can't think of a good way to say it.", "うまい言い方が思いつかない", "〔他アプリ・会話〕 can't think of ～＝～を思いつかない（アプリの文 I can't think of a good way to get rid of her. を言い換え）"],
    ["I'll win against him in the next competition, no matter what!", "次の大会では何があっても彼に勝つ！", "〔他アプリ・会話〕 no matter what＝何があっても"],
    ["I haven't been working in tech for very long.", "IT業界で働いてまだそんなに長くないんだ", "〔他アプリ・会話〕 not ～ for very long＝それほど長く～していない"],
    ["The accident occurred at a busy intersection.", "事故は交通量の多い交差点で起きた", "〔他アプリ・会話〕 occur＝起こる（happen のかたい言い方）、intersection＝交差点"],
    ["I thought learning English would be super intimidating.", "英語の勉強って、すごくハードルが高いと思ってた", "〔他アプリ・感想〕 intimidating＝気後れするような"],
    ["intimidating", "気後れするような・圧倒されるような・近寄りがたい", "〔Gemini〕 「自分には無理かも」と萎縮する感じ。動詞 intimidate（気後れさせる）＋ing。例：The new gym was a bit intimidating.（初めてのジムはちょっと気後れした）／ My boss can be intimidating.（上司は威圧感がある）"],
    ["I didn't expect the story to be so moving.", "こんなに感動的な話だとは思わなかった", "〔Gemini〕 expect ＋ 人・モノ ＋ to ～＝（人・モノ）が～すると思う（第5文型）。moving＝感動的な"],
    ["I didn't expect things to turn out like this.", "こんなことになるとは思わなかった（いちばん自然）", "〔Gemini〕 turn out＝（結果的に）～になる"],
    ["I didn't expect this to happen.", "こんなことが起きるとは思わなかった", "〔Gemini〕 目の前の出来事そのものを指すシンプルな言い方"],
    ["I didn't expect it to go this way.", "こんな展開になるとは思わなかった", "〔Gemini〕 カジュアルに言いたいとき"],
    ["I expect to finish it today.", "今日中には終わると思う（終わる見込み）", "〔Gemini〕 expect to ～＝（自分が）～する予定・つもり。expect 人 to ～ は「人が～すると思う」"],
    ["Let's not argue today.", "今日はけんかするのはやめよう", "〔他アプリ・会話〕 argue＝言い争う"],
    ["No, but on second thought, I think I'll do that.", "ううん、でも考え直して、やっぱりそうしようと思う", "〔他アプリ・会話〕 on second thought＝考え直して・やっぱり"],
    ["Why did I wear this outfit?", "なんでこの服を着てきちゃったんだろう", "〔他アプリ・会話〕 outfit＝（上下そろえた）服装"],
    ["I spent the weekend sleeping in.", "週末はゆっくり寝て過ごした", "〔他アプリ・会話〕 sleep in＝朝寝坊する・ゆっくり寝る"],
    ["They might not pass the test.", "彼らはテストに受からないかもしれない", "〔他アプリ・会話〕"],
    ["I've been working on it for two years.", "2年間ずっと取り組んできた", "〔他アプリ・会話〕 have been ～ing＝ずっと～している"],
    ["My parents are getting on my nerves.", "親にイライラさせられてる", "〔他アプリ・会話〕 get on 人's nerves＝人をイライラさせる"],
    ["You must be pretty full from all the food.", "あんなに食べたら、きっとお腹いっぱいだね", "〔他アプリ・会話〕 must be ～＝きっと～だ"],
    ["I'm finally feeling like myself again.", "やっといつもの自分に戻ってきた", "〔他アプリ・気持ち〕 feel like myself＝自分らしい（調子が戻った）"],
    ["The party wasn't as loud as I expected.", "パーティーは思ったほどうるさくなかった", "〔他アプリ・感想〕 not as ～ as I expected"],
    ["The beer has an alcohol percentage of 5%.", "そのビールはアルコール度数が5%", "〔他アプリ・会話〕 alcohol percentage＝度数"],
    ["She's curious about the new movie.", "彼女は新しい映画に興味がある", "〔他アプリ・会話〕 be curious about ～＝～が気になる"],
    ["This fruit is durian, which we call the king of fruits.", "これはドリアンで、果物の王様って呼ばれてるんだ", "〔他アプリ・会話〕 , which we call ～＝それを私たちは～と呼ぶ"],
    ["It ended up being a piece of cake.", "結局、すごく簡単だった", "〔他アプリ・会話〕 end up ～ing＝結局～になる、a piece of cake＝楽勝"],
    ["She'd better hit the sack.", "彼女はもう寝たほうがいい", "〔他アプリ・会話〕 hit the sack＝寝る（くだけた言い方）、'd better＝～したほうがいい（強め）"],
    ["How would you feel in the same situation?", "同じ立場だったら、どう感じる？", "〔他アプリ・もしも〕 話し合いでも使える"],
    ["Most of my spending goes to rent.", "出費のほとんどが家賃に消える", "〔他アプリ・会話〕 go to ～＝（お金が）～に使われる"],
    ["It was the worst experience I've ever had.", "今までで最悪の経験だった", "〔他アプリ・感想〕 the 最上級 ＋ I've ever p.p."]
 ,
    ["That sounds good, but I'm saving my money, so I can't afford a vacation.", "いいね、でもお金を貯めてるから旅行する余裕はないんだ", "〔他アプリ・会話〕 can't afford ～＝～する（お金・時間の）余裕がない。誘いをやわらかく断るときに"],
    ["It must be nice to travel the world.", "世界を旅できるなんて、いいだろうね", "〔他アプリ・会話〕 It must be nice to ～（少しうらやましい気持ち）"],
    ["If you were in the same situation, what would you do?", "もし同じ状況だったら、どうする？", "〔他アプリ・もしも〕 今と違う状況を想像して聞く形：If you were ～, what would you do?"],
    ["I wish my in-laws weren't coming to visit next weekend.", "来週末、義理の両親が来なければいいのに", "〔Gemini〕 「〜しなかったらいいのに」と現実と違うことを願うときは、未来の予定でも過去形（weren't coming）。in-laws＝義理の家族"],
    ["I wish I could speak English fluently.", "英語をペラペラ話せたらいいのに", "〔Gemini〕 「〜できたらいいのに」は could。現実には話せないけど、という願望"],
    ["I wish my in-laws could come to visit next weekend.", "来週末、義理の両親が遊びに来られたらいいのに", "〔Gemini〕 「来られたらいいのに」＝could come"],
    ["If I were you, I could come to Japan.", "もし私があなただったら、日本に来られるのに", "〔Gemini〕 if も wish と同じルール。条件も結果も過去形（were / could）。「来られたのに（過去の話）」なら could have come"],
    ["I wish I could come. / I hope you can come.", "行けたらいいのに（実際は行けない）／来られるといいね（来られそう）", "〔Gemini〕 wish＝ありえない・難しい願望 → 過去形。hope＝実現しそうな希望 → 現在形のまま"],
    ["I wish today were Friday.", "今日が金曜日だったらいいのに", "〔Gemini〕 日本語も「〜だったら」と今の話で過去形を使う。was ではなく were にするのは「あえての違和感」で、現実じゃない妄想ですよというサイン"],
    ["Actually, it's been postponed until tomorrow.", "実は、明日に延期になったんだ", "〔他アプリ・会話〕 postpone＝延期する"],
    ["That's the reason why we have to wear uniforms.", "だから制服を着なきゃいけないんだ", "〔他アプリ・会話〕 That's the reason why ～＝それが～の理由"],
    ["She is taking care of a guy who is injured.", "彼女はけがをした男性の手当てをしている", "〔他アプリ・会話〕 take care of ～＝～の世話・手当てをする"],
    ["That's the building where Sara works, isn't it?", "あれがサラが働いてるビルだよね？", "〔他アプリ・会話〕 ～, isn't it?＝～だよね？（確認）"],
    ["This brand-new apartment is cheap, but the storage space is so small.", "この新築のアパートは安いけど、収納がすごく狭い", "〔他アプリ・会話〕 brand-new＝新品の・新築の、storage＝収納"],
    ["I think she's being really childish.", "彼女、今すごく子どもっぽいと思う", "〔他アプリ・会話〕 be being ～＝（いつもと違って）今～な態度をとっている"],
    ["You could've compromised.", "歩み寄れたはずなのに（妥協できたのに）", "〔他アプリ・後悔〕 could have p.p.＝～できたのに"],
    ["I'm surprised he did something so childish!", "彼があんなに子どもっぽいことをするなんてびっくり！", "〔他アプリ・感想〕"],
    ["You should've admitted you were wrong.", "自分が間違ってたって認めるべきだったよ", "〔他アプリ・後悔〕 admit＝認める"],
    ["You should've deleted his number.", "彼の番号、消しておくべきだったね", "〔他アプリ・後悔〕"],
    ["They ignore me and don't pay attention to how I feel.", "みんな僕を無視して、僕の気持ちを気にかけてくれない", "〔他アプリ・気持ち〕 pay attention to ～＝～に注意を払う"],
    ["I told him not to ignore his partner's feelings, but he didn't listen.", "パートナーの気持ちを無視するなって言ったのに、彼は聞かなかった", "〔他アプリ・会話〕 tell 人 not to ～＝～しないように言う"],
    ["She kept copying me and repeating everything I said.", "彼女はずっと私の真似をして、言ったことを全部繰り返してた", "〔他アプリ・会話〕 keep ～ing＝～し続ける"],
    ["I have no clue what I should do.", "何をすればいいのか見当もつかない", "〔他アプリ・迷い〕 have no clue＝まったくわからない（I have no idea よりくだけた）"],
    ["Yes, he should've apologized, but I didn't apologize either.", "うん、彼は謝るべきだったけど、私も謝らなかった", "〔他アプリ・後悔〕 not ～ either＝～もしない"],
    ["I can't ignore him forever!", "彼をずっと無視するわけにはいかない！", "〔他アプリ・会話〕"],
    ["My mom won't even let me go to a concert.", "母はコンサートにさえ行かせてくれないんだ", "〔他アプリ・会話〕 let 人 ～＝人に～させてあげる（許可）"],
    ["Whether you go to college or start working right away is your decision.", "大学に行くか、すぐ働き始めるかは、あなた次第だよ", "〔他アプリ・会話〕 whether A or B＝AかBか"],
    ["lack", "不足・欠如（している）", "〔他アプリ・単語〕 例：I'm lacking sleep.（寝不足）／ the lack of closet space（収納の少なさ）"],
    ["reliable", "信頼できる・頼りになる", "〔他アプリ・単語〕 例：She's very reliable.（彼女はすごく頼りになる）"],
    ["fasten", "（ベルトなどを）締める・留める", "〔他アプリ・単語〕 例：Please fasten your seat belt.（t は読まない：ファスン）"],
    ["wrist", "手首", "〔他アプリ・単語〕 例：I hurt my wrist.（手首を痛めた）"],
    ["childish", "子どもっぽい（悪い意味）", "〔他アプリ・単語〕 良い意味の「子どもらしい」は childlike"],
    ["make sense", "理にかなう・意味がわかる", "〔他アプリ・単語〕 例：That makes sense.（なるほど、それなら納得）"],
    ["beg", "懇願する・せがむ", "〔他アプリ・単語〕 例：I'm begging you.（お願いだから）"],
    ["bad for you", "体に悪い", "〔他アプリ・単語〕 例：Too much sugar is bad for you."],
    ["commute", "通勤（する）", "〔他アプリ・単語〕 例：My commute takes an hour.（通勤に1時間かかる）"],
    ["landlord", "大家・家主", "〔他アプリ・単語〕"],
    ["I'm not worried. That door is made of steel.", "心配してないよ。あのドアは鋼でできてるから", "〔他アプリ・単語〕 steel＝鋼（はがね）、be made of ～＝～でできている"],
    ["I have a new idea to run by you.", "あなたに聞いてほしい新しいアイデアがあるんだ", "〔他アプリ・単語〕 run ～ by 人＝（意見や反応を聞くために）人に見せる・話してみる"],
    ["She would love that.", "彼女はきっと気に入るよ", "〔他アプリ・単語〕 would＝（もし～したら）～するはず。想像・推定の would"],
    ["They're playing in the yard.", "子どもたちは庭で遊んでるよ", "〔他アプリ・単語〕 yard＝（家の）庭"],
    ["My pets always cheer me up after a long day.", "長い一日のあとは、いつもペットが元気づけてくれる", "〔他アプリ・単語〕 cheer 人 up＝元気づける"],
    ["cheer up / cheer on", "元気づける／声援を送る", "〔AIに質問〕 cheer up＝落ち込んでいる人を励ます（I tried to cheer her up because she was feeling sad.）。cheer on＝スポーツなどで応援する（The fans cheered on their team during the game.）"],
    ["Social media constantly feeds information to its users.", "SNSは常にユーザーに情報を送り続けている", "〔他アプリ・単語〕 feed＝（情報などを）与え続ける"],
    ["I've worked out a plan for her surprise party.", "彼女のサプライズパーティーの計画を練った", "〔他アプリ・単語〕 work out＝（計画・解決策を）考え出す"],
    ["The next step is to measure the temperature of the water.", "次は水の温度を測ることです", "〔他アプリ・単語〕 measure＝測る（メジャー）"],
    ["He walked ahead of her.", "彼は彼女の前を歩いた", "〔他アプリ・単語〕 ahead of ～＝～の前を・～より先に"],
    ["Ignoring your problems just led to having more problems.", "問題を無視したせいで、余計に問題が増えた", "〔他アプリ・単語〕 lead to ～＝～につながる。lead の過去形・過去分詞は led"],
    ["You can't beat me.", "私に勝てるわけないよ", "〔他アプリ・単語〕 beat＝（相手を）負かす"],
    ["You can spend the night if you don't want to go home.", "帰りたくないなら泊まっていってもいいよ", "〔他アプリ・単語〕 spend the night＝泊まる"],
    ["He got a text and just took off.", "彼はメッセージを見て急に行っちゃった", "〔他アプリ・単語〕 take off＝急に立ち去る（飛行機が離陸する、の意味も）"],
    ["Congratulations on the new job! Let's break out the champagne!", "転職おめでとう！シャンパンでお祝いしよう！", "〔他アプリ・単語〕 break out＝（しまってあった物を）取り出す"],
    ["The camera crew needs to be ready at all times.", "撮影班はいつでも準備ができていないといけない", "〔他アプリ・単語〕 crew＝（一緒に働く）班・チーム"],
    ["I believe you will achieve success in everything you do.", "あなたは何をやっても成功すると信じてる", "〔他アプリ・単語〕 achieve＝成し遂げる"],
    ["You can use my pen, but put it back on my desk when you're done.", "ペン使っていいけど、終わったら机に戻してね", "〔他アプリ・単語〕 put ～ back＝元に戻す、when you're done＝終わったら"],
    ["I don't think that's a good idea.", "それはいい考えだとは思わないな", "〔他アプリ・会話〕 反対をやわらかく言う。That's a bad idea より角が立たない"],
    ["I thought volunteering would be a drag.", "ボランティアって退屈だと思ってた", "〔他アプリ・会話〕 a drag＝退屈なこと・面倒なこと"],
    ["I'm leaning toward going to a language school.", "語学学校に行く方に気持ちが傾いてる", "〔他アプリ・迷い〕 lean toward ～＝～の方に気持ちが傾く"],
    ["I'm leaning toward that option.", "その選択肢の方に気持ちが傾いてる", "〔他アプリ・迷い〕"],
    ["We should've gotten a babysitter.", "ベビーシッターを頼むべきだったね", "〔他アプリ・後悔〕 should've gotten＝～しておくべきだった"],
    ["I sometimes treat myself to a glass of wine.", "たまに自分へのご褒美にワインを1杯飲むんだ", "〔他アプリ・会話〕 treat oneself to ～＝自分へのご褒美に～する"],
    ["It bothers me when you talk over me.", "私の話にかぶせて話されると嫌な気分になる", "〔他アプリ・気持ち〕 It bothers me when ～＝～されると気になる・嫌だ。talk over 人＝人の話にかぶせて話す"],
    ["The hotel provides a complimentary breakfast.", "そのホテルは朝食が無料でつく", "〔他アプリ・会話〕 complimentary＝無料の（サービスの）"],
    ["Everyone was expected to contribute $2.", "全員2ドルずつ出すことになってた", "〔他アプリ・会話〕 be expected to ～＝～することになっている、contribute＝（お金などを）出す"],
    ["I think I'll go with this one.", "こっちにしようかな", "〔他アプリ・迷い〕 go with ～＝～に決める（注文や選ぶときに便利）"],
    ["I think I'll go with the first one.", "最初のにしようかな", "〔他アプリ・迷い〕"],
    ["tease", "からかう", "〔他アプリ・単語〕 例：Stop teasing me!（からかわないで！）"],
    ["The date went according to plan.", "デートは計画通りにいった", "〔他アプリ・会話〕 according to plan＝計画通りに"],
    ["I don't spend that much on gas.", "ガソリン代にはそんなにお金を使わない", "〔他アプリ・会話〕 spend お金 on ～＝～にお金を使う、that much＝そんなに"],
    ["She decided to throw caution to the wind.", "彼女はリスクを気にせず思い切ってやることにした", "〔他アプリ・会話〕 throw caution to the wind＝思い切って行動する"],
    ["Try not to burn yourself.", "やけどしないようにね", "〔他アプリ・会話〕 try not to ～＝～しないようにする"],
    ["I haven't been learning English for very long.", "英語を勉強し始めてまだそんなに長くないんだ", "〔他アプリ・会話〕 自己紹介で使える。not ～ for very long＝それほど長くは～ない"],
    ["New York, which was my dream city by the way...", "ニューヨーク、ちなみにそこは私の夢の街だったんだけど…", "〔他アプリ・会話〕 by the way＝ちなみに。, which ～＝（付け足しの説明）"],
    ["I thought I wanted to work in fashion, but now I just want to be financially stable.", "ファッション業界で働きたいと思ってたけど、今はただ経済的に安定したい", "〔他アプリ・会話〕 I thought I wanted to ～, but now I just want to ～（考えの変化を話す）"],
    ["I gave freelancing a shot.", "フリーランスを試してみた", "〔他アプリ・会話〕 give ～ a shot＝～を試しにやってみる"],
    ["I think I should do that.", "そうするべきだと思う", "〔他アプリ・迷い〕"],
    ["I think I might do that.", "そうしてみようかな", "〔他アプリ・迷い〕 might で「かも」とやわらげる"],
    ["I shouldn't have taken it for granted.", "それを当たり前だと思うべきじゃなかった", "〔他アプリ・後悔〕 take ～ for granted＝～を当たり前だと思う"],
    ["Catch-22", "どっちを選んでもダメな矛盾した状況・ジレンマ", "〔他アプリ・単語〕 例：It's a Catch-22.（八方ふさがりだね）"],
    ["Wow, it must be nice to work from home.", "わあ、在宅勤務っていいだろうね", "〔他アプリ・会話〕 it must be nice to ～（少しうらやましい）"],
    ["I was walking down the street when I first saw her.", "彼女を初めて見たのは、通りを歩いていたときだった", "〔他アプリ・会話〕 was ～ing when …＝～していたら…した"],
    ["I don't know much about that place these days.", "最近のあの場所のことはよく知らないんだ", "〔他アプリ・会話〕 アプリの例文 I don't know about that place recently を自然な形に"],
    ["grab", "さっとつかむ・（食事を）軽くとる", "〔他アプリ・単語〕 例：Let's grab a bite.（軽く何か食べよう）"],
    ["If it takes too long, let's take a taxi.", "時間がかかりすぎるなら、タクシーに乗ろう", "〔他アプリ・もしも〕 If it ～＝もしそれが～なら（現実にありえる話は現在形）"],
    ["If it's too spicy, add some water.", "辛すぎたら、お水を少し足してね", "〔他アプリ・もしも〕"],
    ["If it rains tomorrow, we'll stay home.", "明日雨が降ったら、家にいよう", "〔他アプリ・もしも〕"],
    ["If it rains, let's stay home.", "雨が降ったら家にいよう", "〔他アプリ・もしも〕"],
    ["If it's sunny this weekend, let's play golf.", "今週末晴れたら、ゴルフしよう", "〔他アプリ・もしも〕"],
    ["If it's hard to read, use your glasses.", "読みにくかったら、メガネを使ってね", "〔他アプリ・もしも〕"],
    ["If it's on sale, I'll buy two.", "セールなら2つ買うよ", "〔他アプリ・もしも〕"],
    ["If it expires, don't eat it.", "期限が切れたら食べないでね", "〔他アプリ・もしも〕 expire＝期限が切れる"],
    ["If it breaks, I'll fix it.", "壊れたら直すよ", "〔他アプリ・もしも〕"],
    ["If it works, let me know.", "うまくいったら教えて", "〔他アプリ・もしも〕"],
    ["If it doesn't fit, return it.", "サイズが合わなかったら返品してね", "〔他アプリ・もしも〕"],
    ["If it fits, I'll buy it.", "サイズが合ったら買うよ", "〔他アプリ・もしも〕"],
    ["Ha! That's pretty funny.", "はは、けっこうおもしろいね", "〔他アプリ・感想〕"],
    ["It's not funny. It's childish.", "おもしろくないよ。子どもっぽいだけ", "〔他アプリ・感想〕"],
    ["Do you know who's doing it?", "誰がやってるか知ってる？", "〔他アプリ・会話〕"],
    ["I have no clue. It's been happening all week.", "全然わからない。今週ずっと続いてるんだ", "〔他アプリ・会話〕 It's been ～ing＝（ずっと）～し続けている"],
    ["Hmm. Maybe it's a ghost.", "うーん、もしかしておばけかもね", "〔他アプリ・会話〕"],
    ["Please be serious.", "まじめに聞いて", "〔他アプリ・会話〕"],
    ["I'm just going to ignore it. It'll stop eventually.", "放っておくよ。そのうち止まるでしょ", "〔他アプリ・会話〕 eventually＝いずれ・そのうち"],
    ["Someone posted one online.", "誰かが1枚ネットに載せたんだ", "〔他アプリ・会話〕"],
    ["Looks like it. There's a line outside.", "そうみたい。外に行列ができてるよ", "〔他アプリ・会話〕 Looks like it.＝そうみたいだね"],
    ["I didn't mean childish. I meant... creative.", "子どもっぽいって意味じゃなくて…創造的ってこと", "〔他アプリ・気持ち〕 I didn't mean A. I meant B.＝誤解を解くときに使える"],
    ["I'm sorry I called your art childish.", "あなたの絵を子どもっぽいなんて言ってごめん", "〔他アプリ・気持ち〕 I'm sorry I ～＝～してごめん"],
    ["I get bored during slow hours.", "暇な時間は退屈しちゃう", "〔他アプリ・会話〕"],
    ["take things slow", "（関係や物事を）ゆっくり進める", "〔Gemini〕 I slowed down with my feelings は不自然。恋愛で「気持ちを抑えて慎重にいく」なら take things slow が定番"],
    ["I decided to take things slow.", "関係をゆっくり進めることにした（気持ちを抑えて慎重にいくことにした）", "〔Gemini〕"],
    ["I tried to calm my feelings down.", "自分の気持ちを落ち着かせようとした", "〔Gemini〕 calm [感情] down＝感情を落ち着かせる"],
    ["I held back my feelings.", "自分の気持ちを抑えた", "〔Gemini〕 hold back [感情]＝感情を抑える"],
    ["I felt down.", "気分が落ち込んだ", "〔Gemini〕 「気分が沈んだ」は feel down"],
    ["I've been meaning to call you.", "ずっと電話しようと思ってたんだ", "〔他アプリ・会話〕 have been meaning to ～＝前から～しようと思っていた"],
    ["Any word yet? / No, nothing yet. I'll let you know if I hear anything.", "何か知らせはあった？／まだ何も。何かあったら知らせるね", "〔他アプリ・会話〕 word＝知らせ"],
    ["Oh, come on, I'm kidding.", "もう、冗談だってば", "〔他アプリ・会話〕 come on＝（軽い抗議）ちょっと、もう"],
    ["Did anyone impress you today? / A few did, yeah.", "今日、印象に残った人いた？／何人かいたね、うん", "〔他アプリ・会話〕 impress＝強い印象を与える"],
    ["Will you be able to look over my report before the meeting?", "会議の前に報告書に目を通してもらえる？", "〔他アプリ・会話〕 look over＝ざっと目を通す"],
    ["It's hard to get a sense of how big it really is from a picture.", "写真だと実際の大きさがわかりにくいね", "〔他アプリ・会話〕 get a sense of ～＝～の感覚をつかむ"],
    ["Phones rarely work out at sea.", "海の上だと電話はほとんど通じない", "〔他アプリ・会話〕 out＝（遠く）離れて"],
    ["Get it right or you'll have to start all over.", "ちゃんとやらないと、最初からやり直しになるよ", "〔他アプリ・会話〕 get it right＝正しくやる"],
    ["You are so sweet.", "本当に優しいね", "〔他アプリ・会話〕 Thank you くらいの軽い感謝にも使える"],
    ["What, you didn't know it was me?", "え、私だって気づかなかったの？", "〔他アプリ・会話〕"],
    ["Too bad that club is only for people under thirty.", "あのクラブが30歳未満限定なのは残念だね", "〔他アプリ・会話〕 Too bad ～＝～なのは残念"],
    ["I need to speak to whoever's in charge here.", "ここの責任者の方と話したいんです", "〔他アプリ・会話〕 in charge＝担当・責任者の"],
    ["You shouldn't let what she said bother you so much.", "彼女に言われたこと、そんなに気にしない方がいいよ", "〔他アプリ・会話〕 bother＝悩ませる（バーダー）"],
    ["Hey, could you check on the chicken for me?", "ねえ、鶏肉の焼き具合を見てくれる？", "〔他アプリ・会話〕 check on ～＝様子を確かめる"],
    ["It was a really bad breakup.", "本当にひどい別れだった", "〔他アプリ・会話〕 breakup＝（恋人との）別れ"],
    ["What perfume are you wearing?", "何の香水つけてるの？", "〔他アプリ・会話〕 香水も wear を使う"],
    ["I didn't expect to catch them kissing.", "まさか二人がキスしてるところを見るとは思わなかった", "〔他アプリ・会話〕 catch 人 ～ing＝～しているところを目撃する"],
    ["No, we've stopped at a McDonald's to grab some lunch.", "いや、昼ごはんを食べにマクドナルドに寄ったところ", "〔他アプリ・会話〕 stop at ～＝～に立ち寄る"],
    ["My mom wants me to get married and have a couple kids.", "母は私に結婚して子どもを何人か産んでほしいと思ってる", "〔他アプリ・会話〕 want 人 to ～"],
    ["What can we do to help save the planet?", "地球を救うために私たちに何ができるだろう？", "〔他アプリ・会話〕 環境の話では earth より the planet"],
    ["I took my grandma's arm and guided her across the street.", "おばあちゃんの腕をとって、道を渡るのを手伝った", "〔他アプリ・会話〕"],
    ["Does anyone know why he canceled class today?", "今日先生がなんで休講にしたか知ってる人いる？", "〔他アプリ・会話〕"],
    ["I decided to try and apologize even though it wasn't my fault.", "私のせいじゃないけど、謝ってみることにした", "〔他アプリ・気持ち〕 try and ～＝～しようとする（話し言葉）"],
    ["That's a good question! I'll get to that in a moment.", "いい質問だね！それはあとで答えるね", "〔他アプリ・会話〕 get to ～＝～に取りかかる"],
    ["Sure. Go ahead.", "もちろん。どうぞ", "〔他アプリ・会話〕"],
    ["When are you going to bring back my coffee machine?", "私のコーヒーメーカー、いつ返してくれるの？", "〔他アプリ・会話〕 bring back＝返す"],
    ["Check to make sure you haven't left anything behind.", "忘れ物がないか確認してね", "〔他アプリ・会話〕 leave ～ behind＝置き忘れる"],
    ["All classes have apparently been switched to online.", "どうやら授業が全部オンラインになったらしい", "〔他アプリ・会話〕 apparently＝どうやら～らしい"],
    ["She's nice, but a bit odd.", "いい人だけど、ちょっと変わってる", "〔他アプリ・会話〕 odd（アード）"],
    ["Is the winter sale still going on? / I imagine so.", "冬のセールまだやってるかな？／そうだと思うよ", "〔他アプリ・会話〕 I imagine so＝（確信はないけど）そうだと思う"],
    ["That was pretty stupid of you.", "それはほんと君がばかだったね", "〔他アプリ・会話〕 It's ～ of 人＝人の性質を言う"],
    ["He's a tough boss. He doesn't accept any excuses.", "彼は厳しい上司だ。言い訳は一切聞かない", "〔他アプリ・会話〕 tough＝厳しい"],
    ["funds", "資金", "〔他アプリ・単語〕"],
    ["I know it's risky, but I think we should take a chance.", "危ないのはわかってるけど、思い切ってやってみるべきだと思う", "〔他アプリ・迷い〕 take a chance＝一か八かやってみる"],
    ["witness", "証人・目撃者", "〔他アプリ・単語〕"],
    ["I'm just looking around, thanks.", "見てるだけです、ありがとう", "〔他アプリ・会話〕 お店で店員さんに"],
    ["I don't know how much more of this I can take.", "これ以上どこまで耐えられるかわからない", "〔他アプリ・気持ち〕 take＝耐える"],
    ["uncover", "（秘密などを）暴く", "〔他アプリ・単語〕 例：Police uncovered a plot.（警察が陰謀を暴いた）"],
    ["Don't hold your breath.", "あんまり期待しないでね", "〔他アプリ・会話〕 直訳は「息を止めて待たないで」"],
    ["I bought a pack of batteries.", "電池をひとパック買った", "〔他アプリ・会話〕"],
    ["I made quite a bit of money from investments.", "投資でけっこう稼いだ", "〔他アプリ・会話〕 quite a bit of ～＝かなりの～"],
    ["I have a craving for chocolate.", "チョコがすごく食べたい", "〔他アプリ・会話〕 craving＝（無性に）欲しい気持ち"],
    ["I don't know whether to break up with her or not.", "彼女と別れるべきかどうかわからない", "〔他アプリ・迷い〕 whether to ～ or not＝～すべきかどうか"],
    ["I'd do that if you were here.", "あなたがここにいたら、そうするのに", "〔他アプリ・もしも〕 今ありえない想像は過去形（were）＋would"],
    ["My mom is the best cook ever.", "母は世界一の料理上手だよ", "〔他アプリ・会話〕 the best ～ ever＝史上最高の～"],
    ["We're in agreement now.", "今はもう意見が一致してるよ", "〔他アプリ・会話〕 in agreement＝合意している"],
    ["He came back home late.", "彼は遅くに帰ってきた", "〔他アプリ・会話〕"],
    ["I spent most of my time just watching the sea.", "ほとんどの時間、ただ海を眺めて過ごした", "〔他アプリ・会話〕 spend 時間 ～ing＝～して過ごす"],
    ["I spent most of the weekend watching Netflix.", "週末のほとんどをNetflixを見て過ごした", "〔他アプリ・会話〕"],
    ["We had an argument.", "口げんかになった", "〔他アプリ・会話〕 argument＝口論"],
    ["get in shape", "体を鍛える・体調を整える", "〔他アプリ・単語〕 例：I want to get in shape.（体を鍛えたい）"],
    ["It ended up being easier than I thought.", "結局、思ってたより簡単だった", "〔他アプリ・会話〕 end up ～ing＝結局～になる"],
    ["I think so. I should've listened to my body.", "そう思う。体の声を聞くべきだった", "〔他アプリ・後悔〕"],
    ["No, I don't spend that much on coffee.", "いや、コーヒーにはそんなにお金使わないよ", "〔他アプリ・会話〕"],
    ["I can't take it anymore!", "もう我慢できない！", "〔他アプリ・気持ち〕"],
    ["It bothers me when you talk loudly.", "大声で話されると気になる", "〔他アプリ・気持ち〕 It bothers me when ～"],
    ["No, it wasn't as relaxing as I thought.", "いや、思ったほどのんびりできなかった", "〔他アプリ・会話〕 not as ～ as I thought＝思ったほど～じゃない"],
    ["Mutual respect is what I value the most.", "お互いを尊重することが、私がいちばん大切にしていること", "〔他アプリ・気持ち〕 what I value the most＝いちばん大切にしていること"],
    ["She treated me to lunch.", "彼女がランチをおごってくれた", "〔他アプリ・会話〕 treat 人 to ～＝人に～をおごる"],
    ["I'm feeling nostalgic.", "懐かしい気持ちになってる", "〔他アプリ・気持ち〕"],
    ["You look flushed.", "顔が赤いよ", "〔他アプリ・会話〕 flushed＝（暑さ・照れで）顔が赤い"],
    ["I have no clue where my glasses are because my dog keeps taking them!", "メガネがどこにあるか全然わからない、犬がいつも持っていっちゃうから！", "〔他アプリ・会話〕"],
    ["childlike", "（良い意味で）子どもらしい・無邪気な", "〔他アプリ・単語〕 悪い意味の「子どもっぽい」は childish"],
    ["keep in mind", "覚えておく・心に留める", "〔他アプリ・単語〕 例：Keep in mind that it's cold at night.（夜は寒いから覚えておいて）"],
    ["overwhelmed", "（気持ちや量に）圧倒されて・いっぱいいっぱいで", "〔他アプリ・単語〕 例：I feel overwhelmed.（いっぱいいっぱいなんだ）"],
    ["surrounding", "周りの・周囲の", "〔他アプリ・単語〕"],
    ["suburbs", "郊外", "〔他アプリ・単語〕 例：I live in the suburbs."],
    ["make it", "間に合う・うまくいく・（会などに）来られる", "〔他アプリ・単語〕 例：Can you make it tonight?（今夜来られる？）"],
    ["You should've ignored her rude comments.", "彼女の失礼な発言なんて無視すればよかったのに", "〔他アプリ・後悔〕"],
    ["He could've called me!", "電話してくれてもよかったのに！", "〔他アプリ・後悔〕 could have p.p.＝～してくれてもよかったのに（不満）"],
    ["He has no clue why you went there.", "なんであなたがそこに行ったのか、彼は全然わかってない", "〔他アプリ・会話〕"],
    ["If you'd done what I said, you wouldn't have made that mistake.", "私の言った通りにしてたら、そんなミスはしなかったのに", "〔他アプリ・もしも〕 過去の「もしも」：If 主語 had p.p., 主語 would have p.p."],
    ["You should've listened to me!", "私の言うことを聞くべきだったのに！", "〔他アプリ・後悔〕"],
    ["Did she lose her temper and get angry?", "彼女、かっとなって怒っちゃったの？", "〔他アプリ・会話〕 lose one's temper＝かっとなる"],
    ["You shouldn't have lost your temper.", "かっとなるべきじゃなかったね", "〔他アプリ・後悔〕"],
    ["She wants to keep her past a secret.", "彼女は自分の過去を秘密にしておきたいんだ", "〔他アプリ・会話〕 keep A a secret＝Aを秘密にする"],
    ["Leave him alone, will you?", "彼を放っておいてくれる？", "〔他アプリ・会話〕 ～, will you?＝～してくれる？"],
    ["She got emotional and started to cry.", "彼女は感情的になって泣き出した", "〔他アプリ・気持ち〕"],
    ["I told them to leave me alone, but they kept bothering me.", "放っておいてって言ったのに、しつこくちょっかいを出してきた", "〔他アプリ・気持ち〕"],
    ["Do you think she got emotional because of the stress?", "ストレスのせいで彼女は感情的になったと思う？", "〔他アプリ・会話〕"],
    ["She never told me about her plan because she wanted to keep it a secret!", "彼女、内緒にしたかったから計画のこと一度も話してくれなかった！", "〔他アプリ・会話〕"],
    ["We should have talked about this a long time ago, but I'm glad we're talking about it now.", "このことはずっと前に話すべきだったけど、今話せてうれしい", "〔他アプリ・気持ち〕 話し合いの最初や最後に使える"],
    ["Sorry, I should have told you sooner.", "ごめん、もっと早く言うべきだった", "〔他アプリ・気持ち〕"],
    ["We could grab some Chinese, or Thai, or whatever.", "中華とかタイ料理とか、何か軽く食べようか", "〔他アプリ・会話〕 or whatever＝～とか何でも"],
    ["The only way my wife will be happy is if I start earning more money.", "妻が喜ぶ唯一の方法は、私がもっと稼ぐことだ", "〔他アプリ・会話〕"],
    ["I don't want to settle for second best.", "妥協して二番手で満足したくない", "〔他アプリ・気持ち〕 settle for ～＝～で手を打つ・妥協する"],
    ["Meet me here tomorrow at exactly 3 o'clock, all right?", "明日ちょうど3時にここで会おう、いい？", "〔他アプリ・会話〕 ～, all right?＝～、わかった？"],
    ["None of these make any sense to me.", "どれもこれも意味がわからない", "〔他アプリ・会話〕 make sense"],
    ["Let's stop here for today.", "今日はここまでにしよう", "〔他アプリ・会話〕"],
    ["My sister is really bad at math.", "妹は数学が本当に苦手なんだ", "〔他アプリ・会話〕 be bad at ～＝～が苦手"],
    ["He went off to college and never returned to his hometown.", "彼は大学に行ったきり、地元に戻らなかった", "〔他アプリ・会話〕"],
    ["Did you touch my stuff? / Of course not.", "私の物さわった？／そんなことするわけないよ", "〔他アプリ・会話〕 Of course not.＝もちろん違うよ"],
    ["You can forget about going home early today.", "今日は早く帰れると思わない方がいいよ", "〔他アプリ・会話〕 You can forget about ～（冗談まじりに）～は諦めて"],
    ["I haven't gotten any birthday presents yet.", "まだ誕生日プレゼントを1つももらってないんだ", "〔他アプリ・会話〕 get の過去分詞は gotten（アメリカ英語）"],
    ["Okay, everyone stand back.", "よし、みんな下がって", "〔他アプリ・会話〕"],
    ["People's hair turns white as they get older.", "人は年を取ると髪が白くなる", "〔他アプリ・会話〕 turn ～＝～（色）になる"],
    ["Many health issues are directly related to stress.", "多くの健康問題はストレスと直接関係している", "〔他アプリ・会話〕 be related to ～＝～と関係がある"],
    ["Thanks for the pen. / No problem!", "ペンありがとう／どういたしまして！", "〔他アプリ・会話〕 No problem＝気軽な「どういたしまして」"],
    ["Who's taken a class with Mr. Porter before?", "ポーター先生の授業を受けたことがある人いる？", "〔他アプリ・会話〕 Who's＝Who has の短縮"]
   ] },
   { id: 'gemini-20261207', items: [
    ["I suppose I might actually be quite serious.", "どうやら私って、意外と真面目なタイプなのかも（I suppose：〜なのかな。少し考えて控えめに納得する感じ）", "〔Gemini〕 Maybe I'm actually quite serious. でもOK（よりシンプルでカジュアル）"],
    ["Maybe I'm actually quite serious.", "もしかしたら私って結構真面目なのかも（Maybe：シンプルに可能性を言う）", "〔Gemini〕 I suppose ～ のほうが「考えてみたらそうかも」という気づきが出る"],
    ["I'd like to know more about you.", "あなたのことをもっと知りたいな（know more about 人：趣味・過去・考えなどの話をもっと聞きたい）", "〔Gemini〕 know you more より自然。know more about ＋人・もの"],
    ["I'd like to get to know you better.", "あなたのことをもっと知っていきたい（get to know：人となりを知って距離を縮める）", "〔Gemini〕 know は「もう知っている状態」なので、これから知っていくときは get to を入れる。I'd like to get to know you more. でもOK"],
    ["Fair enough.", "なるほど、それもそうだね（納得・歩み寄り。「まあ、いいよ」の感じも）", "〔Gemini〕 A: I can't come tonight because I have an early flight tomorrow. B: Fair enough.（それなら仕方ないね）"],
    ["That's fair.", "それはもっともだね（Fair enough. と同じく相手の言い分を認める）", "〔Gemini〕 意見の食い違いを収めるときにも"],
    ["I didn't realize what time it was.", "もうこんな時間だって気づかなかった（realize：頭の中でハッと気づく・理解する）", "〔Gemini〕 realize のあとは that 節（〜ということ）が多い"],
    ["I suddenly realized I left my phone at home.", "家にスマホを忘れたことに突然気づいた（realize ＋文）", "〔Gemini〕 realize＝事実や自分の気持ちに気づく"],
    ["I didn't recognize you with glasses.", "メガネをかけてたから、君だと分からなかった（recognize：見て・聞いて誰か分かる）", "〔Gemini〕 recognize のあとは人・もの（名詞）。記憶と照らし合わせて見分ける"],
    ["I recognized her voice immediately.", "すぐに彼女の声だと分かった（recognize ＋人・もの）", "〔Gemini〕 realize（頭で気づく）と recognize（見分ける）の違い"],
    ["Did you walk all the way home?", "家までずっと歩いて帰ったの？（all the way：道のりをずっと・わざわざ）", "〔Gemini〕 Thanks for coming all the way here.（わざわざ来てくれてありがとう）は「会う直前・会ったとき」に入っています"]
   ] },
   { id: 'dm-20261210', items: [
    ["I agree with you on some of the things.", "いくつかの点では賛成だよ（agree with 人 on ～）", "〔DMの表現〕"],
    ["That's one point I worried about.", "それが心配してた点のひとつなんだ", "〔DMの表現〕"],
    ["That shouldn't matter.", "それは関係ないはず・問題にならないはず（matter：重要である）", "〔DMの表現〕"],
    ["I don't know how to explain this without it coming across the wrong way.", "誤解されずにどう説明したらいいか分からない（come across：伝わる）", "〔DMの表現〕"],
    ["It doesn't necessarily reflect who I really am.", "それが本当の自分を表してるとは限らない（reflect：映す・表す）", "〔DMの表現〕"],
    ["I hope this doesn't make me sound fake.", "これでうそっぽく聞こえないといいんだけど（sound fake）", "〔DMの表現〕"],
    ["The closer I get to someone, the more relaxed I become.", "人と親しくなるほど、リラックスできるようになる（the 比較級, the 比較級：〜するほど…）", "〔DMの表現〕"],
    ["I haven't quite reached that level of comfort yet.", "まだそこまで気を許せるところまでいってない（not quite：完全には〜ない）", "〔DMの表現〕"],
    ["I don't want to overthink it.", "考えすぎたくない（overthink：考えすぎる）", "〔DMの表現〕"],
    ["I'm not sure how it's going to develop.", "これからどうなるか分からない（体調・状況など）", "〔DMの表現〕"],
    ["I just want to let you know in advance.", "前もって伝えておきたくて（in advance：前もって）", "〔DMの表現〕"],
    ["I don't want to infect you.", "うつしたくない（infect：感染させる）", "〔DMの表現〕"],
    ["Please don't think I'm saying that because I don't want to meet you.", "会いたくないから言ってるって思わないでね", "〔DMの表現〕"],
    ["I think it's best if I rest tonight.", "今夜は休んだほうがいいと思う（it's best if ～：〜するのが一番いい）", "〔DMの表現〕"],
    ["I just didn't have the time yet.", "まだ時間がなかっただけ（didn't のあとは原形 have）", "〔DMの表現〕"],
    ["It's important to me that we share similar values.", "似た価値観を持っていることが私には大事（It's important to me that ～）", "〔DMの表現〕"],
    ["Just because you're kind doesn't mean everyone is.", "あなたが優しいからって、みんながそうとは限らない（Just because ～ doesn't mean …）", "〔DMの表現〕"],
    ["It doesn't make it any less important.", "だからといって大事じゃなくなるわけじゃない（not any less ～：少しも〜でなくなることはない）", "〔DMの表現〕"],
    ["regardless of where they're from", "どこの出身かに関係なく（regardless of ～：〜に関係なく）", "〔DMの表現〕"],
    ["It's normal to acknowledge the negative sides, too.", "悪い面を認めるのも普通のこと（acknowledge：認める／アクナリッジ）", "〔DMの表現〕"],
    ["I'm very used to it.", "すごく慣れてる（be used to ～：〜に慣れている）", "〔DMの表現〕"],
    ["Thank you for trying to meet me halfway.", "歩み寄ってくれてありがとう（meet 人 halfway：歩み寄る）", "〔DMの返信〕"],
    ["I got that wrong in my last message.", "前のメッセージでは勘違いしてた（get ～ wrong：〜を取り違える）", "〔DMの返信〕"],
    ["I'll ask you properly instead of just nodding along.", "分かったふりをしないで、ちゃんと聞くね（nod along：うなずいて合わせる）", "〔DMの返信〕"],
    ["It's not that I thought there was a hidden meaning.", "裏の意味があると思ってたわけじゃないよ（It's not that ～：〜というわけじゃない）", "〔DMの返信〕"],
    ["I sometimes interpreted things in my own way.", "ときどき自分なりに解釈してた（interpret：解釈する）", "〔DMの返信〕"],
    ["I'll ask you directly instead of making assumptions.", "決めつけずに、直接聞くね（make assumptions：思い込む）", "〔DMの返信〕"],
    ["I'd like to add a little more context.", "もう少し補足させて（context：背景・前後関係）", "〔DMの返信〕"],
    ["I had mistakenly thought that.", "そう勘違いしてたんだ（mistakenly：誤って）", "〔DMの返信〕"],
    ["I hadn't clearly put my feelings into words.", "気持ちをはっきり言葉にしてこなかった（put into words）", "〔DMの返信〕"],
    ["I want to give your message a proper answer.", "メッセージにちゃんと答えたい（proper：ちゃんとした）", "〔DMの返信〕"],
    ["I'll reply to that separately.", "それには別で返信するね（separately：別々に）", "〔DMの返信〕"],
    ["I suddenly realized something.", "急にひとつ気づいたことがあって", "〔DMの返信〕"],
    ["I held back from messaging you.", "連絡するのを控えてた（hold back from ～ing）", "〔DMの返信〕"],
    ["Do you enjoy chatting through DMs?", "DMでやりとりするのは好き？", "〔DMの返信〕"],
    ["That little message made me really happy.", "あの何気ないメッセージがすごくうれしかった", "〔DMの返信〕"],
    ["I'd be happy if we could share more little everyday things.", "日常のちょっとしたことをもっと共有できたらうれしい", "〔DMの返信〕"],
    ["I'm still a little insecure about expressing myself in English.", "英語で自分を表現するのはまだ少し不安（insecure：自信がない）", "〔DMの返信〕"],
    ["Relying on AI makes it harder to show my humor.", "AIに頼ると自分らしいユーモアが出しにくい（rely on ～：〜に頼る）", "〔DMの返信〕"],
    ["You don't need to answer right away.", "すぐに答えなくていいよ", "〔DMの返信〕"],
    ["I was afraid to ask you directly.", "直接聞くのが怖かった", "〔DMの返信〕"],
    ["I couldn't bring myself to ask.", "どうしても聞けなかった（can't bring oneself to ～：どうしても〜できない）", "〔DMの返信〕"],
    ["Looking back now, I think that was my own weakness.", "今思えば、それは自分の弱さだったと思う（looking back：振り返ると）", "〔DMの返信〕"],
    ["I tried to adjust, but I ended up getting more confused.", "合わせようとしたけど、かえって混乱しちゃった（end up ～ing：結局〜になる）", "〔DMの返信〕"],
    ["I don't want to control how you spend your time.", "君の時間の使い方をコントロールしたいわけじゃない", "〔DMの返信〕"],
    ["I want to respect your choices.", "君の選択を尊重したい（respect：尊重する）", "〔DMの返信〕"],
    ["I've become more conscious of how you see me.", "君にどう思われてるか、前より気にするようになった（conscious of ～）", "〔DMの返信〕"],
    ["I feel frustrated when I can't express my feelings.", "気持ちをうまく伝えられないともどかしい（frustrated：もどかしい）", "〔DMの返信〕"],
    ["I want to make you laugh more.", "もっと笑わせたい", "〔DMの返信〕"],
    ["We need to overcome the language barrier.", "言葉の壁を乗り越えないと（overcome：乗り越える）", "〔DMの返信〕"],
    ["I don't have any expectations based on gender.", "性別で「こうあるべき」とは思ってない（based on ～：〜に基づいて）", "〔DMの返信〕"],
    ["I never intended to put pressure on you.", "プレッシャーをかけるつもりはなかった（intend to ～：〜するつもり）", "〔DMの返信〕"],
    ["Is it something about the atmosphere I create?", "僕の雰囲気がそうさせてるのかな？", "〔DMの返信〕"],
    ["Neither of us knows what will happen.", "これからどうなるかはお互い分からない（neither of us：二人とも〜ない）", "〔DMの返信〕"],
    ["There's no guarantee that everything will work out.", "全部うまくいく保証はない（work out：うまくいく）", "〔DMの返信〕"],
    ["I want to cherish you.", "君を大切にしたい（cherish：大切にする／チェリッシュ）", "〔DMの返信〕"],
    ["I'm not expecting anything in return.", "見返りを求めてるわけじゃない（in return：お返しに）", "〔DMの返信〕"],
    ["If you ever want a little more distance, please tell me honestly.", "少し距離を置きたくなったら、正直に教えてね", "〔DMの返信〕"],
    ["The presentation went well!", "発表はうまくいったよ！（go well：うまくいく）", "〔DMの返信〕"],
    ["I ended up buying things that weren't originally planned.", "予定になかったものまで買っちゃった（originally：もともと）", "〔DMの返信〕"],
    ["It's really sincere of you to talk to me so openly.", "こんなに率直に話してくれるのはすごく誠実だと思う（It's ～ of you to …）", "〔DMの返信〕"],
    ["You don't have to be so polite with me.", "僕にはそんなに丁寧にしなくていいよ", "〔DMの返信〕"],
    ["I haven't really had the chance to show that side of myself.", "その一面を見せる機会がまだなかっただけ（have the chance to ～）", "〔DMの返信〕"],
    ["I don't think we need to rush that.", "そこは急がなくていいと思う", "〔DMの返信〕"],
    ["I'm far from perfect.", "僕は全然完璧じゃない（far from ～：〜にはほど遠い）", "〔DMの返信〕"],
    ["What matters is the intention.", "大事なのは気持ち（意図）だよ（what matters：大事なこと）", "〔DMの返信〕"],
    ["That might sound nice in theory.", "きれいごとに聞こえるかもしれない（in theory：理屈の上では）", "〔DMの返信〕"],
    ["Thanks for letting me know in advance!", "前もって教えてくれてありがとう！", "〔DMの返信〕"],
    ["Please don't push yourself.", "無理しないでね（push oneself：無理をする）", "〔DMの返信〕"],
    ["You don't have to reply to this message.", "このメッセージには返信しなくて大丈夫だよ", "〔DMの返信〕"],
    ["If you need any medicine or food, I can bring it to you.", "薬や食べ物が必要なら届けられるよ", "〔DMの返信〕"],
    ["Thank you for replying even though you're not feeling well.", "体調が悪いのに返信してくれてありがとう", "〔DMの返信〕"],
    ["The image you have of me is quite different from who I am.", "君が持ってる僕のイメージは、本当の僕とはかなり違う", "〔DMの返信〕"],
    ["That's largely due to my lack of communication.", "それは僕のコミュニケーション不足が大きいと思う（due to ～：〜のせい）", "〔DMの返信〕"],
    ["There's one thing I want to tell you beforehand.", "その前にひとつ伝えておきたいことがある（beforehand：前もって）", "〔DMの返信〕"],
    ["I haven't communicated my thoughts clearly enough.", "自分の考えを十分に伝えられてなかった", "〔DMの返信〕"]
   ] },
   { id: 'sunday-talk6-20261211', items: [
    ["Looking back, that was my own weakness.", "振り返ると、それは自分の弱さだった。（looking back：振り返ると）", "話し合い・自分のDMの言葉"],
    ["I had mistakenly thought we were already together.", "もう付き合ってると勘違いしてたんだ。（mistakenly：誤って）", "話し合い・自分のDMの言葉"],
    ["The image you have of me is a little different from who I am.", "君が持ってる僕のイメージは、本当の僕と少し違うんだ。", "話し合い・自分のDMの言葉"],
    ["I feel frustrated when I can't express myself.", "うまく伝えられないと、もどかしいんだ。（frustrated：もどかしい）", "話し合い・自分のDMの言葉"],
    ["I don't think we need to rush.", "急がなくていいと思う。", "話し合い・自分のDMの言葉"],
    ["If you want more distance, please tell me honestly.", "距離を置きたくなったら、正直に教えてね。", "話し合い・自分のDMの言葉"],
    ["It's really sincere of you to tell me that.", "そう話してくれるのは、すごく誠実だと思う。（It's ～ of you to …）", "話し合い・自分のDMの言葉"]
   ] },
   { id: 'others-20261212', items: [
    ["Did you get your hair cut at the barbershop?", "床屋で髪を切ってもらったの？（get ＋もの＋過去分詞＝人に〜してもらう）", "〔他アプリ・会話〕"],
    ["Where does she get her hair done?", "彼女はどこで髪を整えてもらってるの？（get one's hair done）", "〔他アプリ・会話〕"],
    ["It rained, yet we ran.", "雨が降ったけど、それでも走った（yet＝それでも・けれども）", "〔他アプリ・ひとこと〕"],
    ["We ran despite the rain.", "雨にもかかわらず走った（despite ＋名詞＝〜にもかかわらず）", "〔他アプリ・ひとこと〕"],
    ["Absolutely not. It's not going to happen.", "絶対ダメ。そうはならないよ", "〔他アプリ・ひとこと〕"],
    ["Not now, not ever.", "今もこれからも、絶対ない", "〔他アプリ・ひとこと〕"],
    ["They're handing out coupons for free drinks!", "ただで飲み物がもらえるクーポンを配ってるよ！（hand out＝配る）", "〔他アプリ・食事・観光〕"],
    ["I got a good deal on these sunglasses.", "このサングラス、お得に買えたんだ（good deal＝お買い得）", "〔他アプリ・食事・観光〕"],
    ["How much did you spend?", "いくら使ったの？", "〔他アプリ・会話〕"],
    ["I want a small piece of that chocolate cake.", "あのチョコケーキを少しだけ欲しいな", "〔他アプリ・食事・観光〕"],
    ["I want to drink some hot green tea.", "温かい緑茶が少し飲みたいな", "〔他アプリ・食事・観光〕"],
    ["I want to take a short walk in the park.", "公園を少し散歩したいな（take a walk）", "〔他アプリ・食事・観光〕"],
    ["I want to stay healthy for a long time.", "いつまでも健康でいたいな", "〔他アプリ・ひとこと〕"],
    ["I want to try that famous bakery today.", "今日はあの有名なパン屋さんに行ってみたいな", "〔他アプリ・食事・観光〕"],
    ["I want to buy new comfortable walking shoes.", "新しくて履きやすいウォーキングシューズが買いたいな", "〔他アプリ・食事・観光〕"],
    ["Have you heard what happened to his YouTube channel?", "彼のYouTubeチャンネルに何があったか聞いた？（Have you heard ～?）", "〔他アプリ・会話〕"],
    ["I'm curious about investing.", "投資に興味があるんだ（curious about ～＝〜が気になる）", "〔他アプリ・ひとこと〕"],
    ["It must be nice to be your own boss.", "自分がボスなのはいいだろうね（must be＝きっと〜だろう）", "〔他アプリ・会話〕"],
    ["Try whatever makes you happy.", "自分が幸せになれることなら何でもやってみて（whatever＝〜なら何でも）", "〔他アプリ・気づかう〕"],
    ["They hope to start a family next year.", "二人は来年、子どもを持ちたいと思ってる（start a family）", "〔他アプリ・会話〕"],
    ["It was my dream to move to Chicago.", "シカゴに引っ越すのが夢だった", "〔他アプリ・会話〕"],
    ["I can't reach you now.", "今は連絡がつかない（reach＝連絡が届く）", "〔他アプリ・ひとこと〕"],
    ["We should've thought more carefully.", "もっとよく考えるべきだった（should've＝シュドゥヴ）", "〔他アプリ・後悔〕"],
    ["I wish he'd just leave me alone.", "ほっといてくれたらいいのに（leave 人 alone）", "〔他アプリ・気持ち〕"],
    ["I thought it would be intimidating, but it ended up being easier than I thought.", "気後れすると思ったけど、思ったより簡単だった（intimidating＝気後れする・怖そうな）", "〔他アプリ・感想〕"],
    ["Invest in education for the future.", "未来のために教育に投資しよう（invest in ～）", "〔他アプリ・ひとこと〕"],
    ["It has gentle movements.", "穏やかな動きをしている（gentle＝やさしい・穏やかな）", "〔他アプリ・ひとこと〕"],
    ["We had an argument, but we're good now.", "口論になったけど、今は大丈夫（we're good＝もう平気・仲直りした）", "〔他アプリ・気持ち〕"],
    ["Mostly jazz songs.", "主にジャズの曲（mostly＝主に・たいてい）", "〔他アプリ・会話〕"],
    ["A penny for your thoughts.", "何考えてるの？（直訳：君の考えに1ペニー払うよ）", "〔他アプリ・会話〕"],
    ["I think that sounds doable.", "それならできそうだね（doable＝実行できる／ドゥーアブル）", "〔他アプリ・ひとこと〕"],
    ["I shouldn't have taken her for granted.", "彼女がいてくれるのを当たり前と思うべきじゃなかった（take ～ for granted）", "〔他アプリ・後悔〕"],
    ["Would you rather eat in or go out to eat?", "家で食べるのと外食、どっちがいい？（Would you rather A or B?）", "〔他アプリ・選ぶ〕"],
    ["Do you ever regret not buying that car?", "あの車を買わなかったこと、後悔することある？（regret not ～ing）", "〔他アプリ・後悔〕"],
    ["What movies did you watch?", "どんな映画を見たの？", "〔他アプリ・会話〕"],
    ["Online dating just wasn't my thing.", "マッチングアプリは自分には合わなかった（not my thing＝性に合わない）", "〔他アプリ・ひとこと〕"],
    ["I was planning to cook every morning.", "毎朝料理するつもりだった（was planning to＝〜するつもりだった）", "〔他アプリ・後悔〕"],
    ["It's not supposed to rain. I hope not, anyway.", "雨は降らないはず。少なくとも降らないといいな（anyway＝言い直し「まあ少なくとも」）", "〔他アプリ・ひとこと〕"],
    ["limited", "限られた（リミティッド）", "〔他アプリ・単語〕 例：We have limited time.（時間が限られてる）"],
    ["appliance", "家電（アプライアンス）", "〔他アプリ・単語〕 例：We need new kitchen appliances.（新しい台所家電が要る）"]
   ] },
   { id: 'others-20261212b', items: [
    ["They kept up their attacks throughout the winter.", "冬の間ずっと攻撃を続けた（keep up＝続ける）", "〔他アプリ・ひとこと〕 例：Keep up the good work!（その調子で！）"],
    ["By the look on your face, I'm guessing you did well on your test!", "その顔からすると、テストうまくいったみたいだね！（By the look on your face＝表情からすると）", "〔他アプリ・会話〕"],
    ["Let the soup simmer for an hour.", "スープを1時間ことこと煮込んで（simmer＝弱火で煮る）", "〔他アプリ・食事・観光〕"],
    ["We're better than ever!", "今までで一番仲良しだよ！（better than ever）", "〔他アプリ・気持ち〕"],
    ["The United Nations was formed in 1945.", "国際連合は1945年に設立された（be formed＝作られる）", "〔他アプリ・ひとこと〕"],
    ["I'd adopt a dog.", "（もしできたら）犬を引き取るかな（adopt＝引き取る・養子にする）", "〔他アプリ・もしも〕"],
    ["I wasn't gonna buy anything.", "何も買うつもりじゃなかったんだ（wasn't gonna＝〜するつもりじゃなかった）", "〔他アプリ・ひとこと〕"],
    ["Yes, I freelance on the side.", "うん、副業でフリーランスをしてる（on the side＝副業で）", "〔他アプリ・会話〕"],
    ["It must have been hard.", "大変だったに違いないね（must have been＝〜だったに違いない。過去の強い推測）", "〔他アプリ・気づかう〕"],
    ["Taking notes will help you understand better.", "メモを取ると理解が深まるよ（help 人 動詞）", "〔他アプリ・ひとこと〕"],
    ["Yoga just wasn't my thing, but meditation was right up my alley.", "ヨガは合わなかったけど、瞑想はぴったりだった（right up my alley＝まさに好み）", "〔他アプリ・会話〕"],
    ["Really? Why didn't they stay longer?", "本当？なんでもっと長くいなかったの？", "〔他アプリ・会話〕"],
    ["My friend is the smartest person I know.", "友達は自分が知ってる中で一番頭がいい人だ（the 最上級 ＋ person I know）", "〔他アプリ・ひとこと〕"],
    ["I learned English, which was not easy, by the way.", "英語を勉強したんだ、ちなみに簡単じゃなかったよ（, which ～＝前の内容に説明を足す）", "〔他アプリ・会話〕"],
    ["We're not supposed to make a mess.", "散らかしちゃいけないことになってる（be not supposed to＝〜しちゃだめ）", "〔他アプリ・ひとこと〕"],
    ["I was sitting at a café when I first met my girlfriend.", "彼女に初めて会ったとき、カフェに座ってたんだ（was ～ing when ...）", "〔他アプリ・会話〕"],
    ["I had to respond to her message.", "彼女のメッセージに返信しなきゃいけなかった（respond to＝返信する・応える）", "〔他アプリ・ひとこと〕"],
    ["They got into a heated argument.", "激しい言い合いになった（heated＝白熱した）", "〔他アプリ・気持ち〕"],
    ["He went the whole nine yards to impress the clients.", "クライアントに好印象を与えようと全力を尽くした（go the whole nine yards＝とことんやる）", "〔他アプリ・ひとこと〕"],
    ["On second thought, I think I'll go with the swimming class.", "考え直して、やっぱり水泳教室にする（On second thought＝やっぱり／go with＝〜に決める）", "〔他アプリ・選ぶ〕"],
    ["I was gonna wash the dishes, but I was too tired.", "お皿を洗うつもりだったけど、疲れすぎてた", "〔他アプリ・後悔〕"],
    ["What effect will I see if I drink more water?", "水をもっと飲むとどんな効果がある？（effect＝効果）", "〔他アプリ・会話〕"],
    ["The wedding banquet was a lavish affair.", "結婚式の披露宴は豪華だった（lavish＝豪華な／banquet＝宴会）", "〔他アプリ・ひとこと〕"],
    ["It's a good thing I brought my umbrella.", "傘を持ってきてよかった（It's a good thing ～＝〜でよかった）", "〔他アプリ・ひとこと〕"],
    ["I brought dried fruit for a snack.", "おやつにドライフルーツ持ってきた（dehydrated fruit とも言う）", "〔他アプリ・食事・観光〕"],
    ["She made a boozy dessert for the party.", "パーティーにお酒入りのデザートを作った（boozy＝お酒が入った・くだけた言い方）", "〔他アプリ・食事・観光〕"],
    ["Can I ask for your number?", "電話番号、聞いてもいい？（ask 人 for ～＝人に〜を求める）", "〔他アプリ・会話〕"],
    ["She diced the onions for the salad.", "サラダ用に玉ねぎを角切りにした（dice＝さいの目に切る）", "〔他アプリ・食事・観光〕"],
    ["What should we have done differently?", "何を違うふうにすればよかったんだろう？（should have done）", "〔他アプリ・後悔〕"],
    ["I wasn't trying to offend anyone.", "誰かを嫌な気持ちにさせるつもりはなかった（offend＝気分を害する）", "〔他アプリ・気持ち〕"],
    ["I didn't mean to offend her with my words.", "言葉で彼女を傷つけるつもりはなかった", "〔他アプリ・気持ち〕"],
    ["How have I offended you?", "何か気に障ることしちゃった？", "〔他アプリ・気持ち〕"],
    ["I discovered that he was a liar.", "彼が嘘つきだとわかった（liar＝ライアー）", "〔他アプリ・ひとこと〕"],
    ["I trust you with my life.", "心から信頼してる（trust 人 with ～＝人を信じて〜を預ける）", "〔他アプリ・気持ち〕"],
    ["Can I trust you with this secret?", "この秘密、話しても大丈夫？（trust 人 with ～）", "〔他アプリ・会話〕"],
    ["I should have been more careful!", "もっと気をつけるべきだった！", "〔他アプリ・後悔〕"],
    ["Could we have changed the situation?", "状況を変えられただろうか？", "〔他アプリ・後悔〕"],
    ["storage", "収納・保管（ストーリッジ）", "〔他アプリ・単語〕 例：We need more storage space.（収納がもっと要る）"],
    ["simmer", "弱火でことこと煮る（シマー）", "〔他アプリ・単語〕 例：Let it simmer for ten minutes."],
    ["lavish", "豪華な・ぜいたくな（ラヴィッシュ）", "〔他アプリ・単語〕 例：It was a lavish dinner."]
   ] },
   { id: 'others-20261212c', items: [
    ["muscle", "筋肉（マッスル。c は読まない）", "〔他アプリ・単語〕 例：My muscles are sore.（筋肉痛だ）"],
    ["I guess I have good taste.", "私ってセンスいいのかもね（good taste＝いいセンス）", "〔他アプリ・ひとこと〕"],
    ["Not anymore.", "もう違うよ／もうしない", "〔他アプリ・ひとこと〕"],
    ["This is actually good.", "これ、意外といいね（actually＝実は・意外と）", "〔他アプリ・感想〕"],
    ["She looks very excited.", "彼女、すごくワクワクしてるみたい", "〔他アプリ・ひとこと〕"],
    ["I loved the show. It was pure magic!", "ショー最高だった。まさに魔法みたいだった！（pure＝まったくの）", "〔他アプリ・感想〕"],
    ["Let's have a moment of silence.", "黙祷しましょう（a moment of silence）", "〔他アプリ・ひとこと〕"],
    ["Knowledge is power.", "知識は力なり", "〔他アプリ・ひとこと〕"],
    ["Let's see if there's a match.", "一致するものがあるか見てみよう（match＝一致するもの）", "〔他アプリ・ひとこと〕"],
    ["We will be announcing the winners at 5 o'clock.", "5時に当選者を発表します（will be ～ing＝予定）", "〔他アプリ・ひとこと〕"],
    ["Let's say it takes one hour to get there.", "仮にそこまで1時間かかるとしよう（Let's say ～＝仮に〜としよう）", "〔他アプリ・会話〕"],
    ["He's not a total stranger, but we're not close either.", "まったく知らない人じゃないけど、親しくもない（total＝トウトル）", "〔他アプリ・会話〕"],
    ["Scientists can't explain their bizarre behavior.", "科学者たちもその奇妙な行動を説明できない（bizarre＝ビザール・奇妙な）", "〔他アプリ・ひとこと〕"],
    ["Come over here for a second. I have something to show you.", "ちょっとこっち来て。見せたいものがあるの", "〔他アプリ・会話〕"],
    ["Have you seen that creepy house behind the school?", "学校の裏の不気味な家、見た？（creepy＝不気味な）", "〔他アプリ・会話〕"],
    ["He's basically a complete stranger!", "ほぼ赤の他人じゃん！（complete stranger）", "〔他アプリ・会話〕"],
    ["You're not even sorry, are you?", "反省すらしてないでしょ？", "〔他アプリ・気持ち〕"],
    ["Someone busted my window.", "誰かが窓を壊した（bust＝壊す・くだけた言い方）", "〔他アプリ・ひとこと〕"],
    ["She's going to be huge someday. I just know it.", "彼女はいつか大物になるよ。わかるんだ（huge＝大成功する）", "〔他アプリ・会話〕"],
    ["That's a very inappropriate question to ask someone you've just met.", "会ったばかりの人に聞くには不適切な質問だよ（inappropriate）", "〔他アプリ・会話〕"],
    ["I had the pleasure of meeting him once.", "一度お会いする機会があった（have the pleasure of ～ing）", "〔他アプリ・会話〕"],
    ["Hold it right there!", "ちょっと待って！そこで止まって！", "〔他アプリ・ひとこと〕"],
    ["They put me in charge of the entire department.", "部署全体を任された（in charge of＝〜の担当で）", "〔他アプリ・会話〕"],
    ["This isn't happening!", "うそでしょ！こんなはずじゃ！", "〔他アプリ・ひとこと〕"],
    ["I don't want guys to flirt with my daughter.", "男たちに娘を口説いてほしくない（flirt with＝言い寄る・いちゃつく）", "〔他アプリ・会話〕"],
    ["I'm just going to go get dressed.", "ちょっと着替えてくるね（get dressed）", "〔他アプリ・ひとこと〕"],
    ["The police are investigating the incident.", "警察が事件を捜査中だ（investigate）", "〔他アプリ・ひとこと〕"],
    ["You shouldn't trust everything you read online.", "ネットで読んだことを全部信じちゃだめ", "〔他アプリ・ひとこと〕"],
    ["My cat knocked it off the table.", "猫がテーブルから落としちゃって（knock ～ off）", "〔他アプリ・会話〕"],
    ["You guys are going to have to work this out later.", "後で話し合って解決しなさい（work out＝解決する）", "〔他アプリ・会話〕"],
    ["narrow-minded", "視野が狭い・偏狭な（ナロウマインディッド）", "〔Gemini〕 DMの言葉 例：I don't want to be narrow-minded.（視野の狭い人にはなりたくない）"],
    ["insincere", "不誠実な・心がこもっていない（インシンシア）", "〔Gemini〕 DMの言葉 例：I didn't mean to sound insincere.（不誠実に聞こえるつもりはなかった）"],
    ["uncertain", "はっきりしない・自信がない（アンサートゥン）", "〔Gemini〕 DMの言葉 例：I'm still uncertain about it.（まだはっきりしない）"],
    ["uncomfortable", "居心地が悪い・気まずい", "〔Gemini〕 DMの言葉 例：Did I make you uncomfortable?（嫌な思いさせちゃった？）"],
    ["challenging", "大変な・やりがいのある", "〔Gemini〕 DMの言葉 例：It's challenging, but I want to try.（大変だけどやってみたい）"],
    ["considerable", "かなりの（コンシダラブル）", "〔Gemini〕 DMの言葉 例：It takes a considerable amount of effort.（かなりの努力が要る）"],
    ["I find it difficult to relate to that.", "それにはなかなか共感できない（relate to＝共感する）", "〔Gemini〕 DMの言葉"],
    ["I'm not saying that you're wrong, but I see it differently.", "君が間違ってると言ってるわけじゃないけど、僕は違う見方なんだ（I'm not saying ～, but）", "〔Gemini〕 DMの言葉"],
    ["I want to be completely free to be myself.", "完全にありのままでいたい（free to be myself）", "〔Gemini〕 DMの言葉"]
   ] },
   { id: 'others-20261212d', items: [
    ["You need to listen to the calls for change.", "変化を求める声に耳を傾けるべきだ（call for＝〜を求める声）", "〔他アプリ・ひとこと〕"],
    ["I've got a problem.", "ひとつ問題があるんだ（have got＝have と同じ意味）", "〔他アプリ・ひとこと〕"],
    ["Aren't you scared they'll beat you up?", "ボコボコにされるのが怖くないの？（beat up）", "〔他アプリ・会話〕"],
    ["Nice going.", "よくやったね（皮肉で「やっちゃったね」にもなる）", "〔他アプリ・ひとこと〕"],
    ["You have to do it all over again.", "最初からもう一度やらなきゃ（all over again）", "〔他アプリ・ひとこと〕"],
    ["I was named after my mother.", "母の名前にちなんで名付けられた（name after）", "〔他アプリ・会話〕"],
    ["As of today, we have a new boss.", "今日から新しい上司になる（as of＝〜から・〜時点で）", "〔他アプリ・ひとこと〕"],
    ["It's sold out, meaning we can't go.", "売り切れだって、つまり行けないってこと（, meaning ～＝つまり）", "〔他アプリ・会話〕"],
    ["I didn't mean to hurt you.", "傷つけるつもりじゃなかった", "〔Gemini〕 話し合い・言い方"],
    ["I think it's because we haven't learned enough about each other's culture yet.", "まだお互いの文化を十分知らないからだと思う（I think it's because ～）", "〔Gemini〕 話し合い・言い方"],
    ["I think we're talking past each other.", "話がかみ合ってない気がする（talk past each other）", "〔Gemini〕 話し合い・言い方"],
    ["If you ever need help, just let me know.", "もし万が一助けが必要になったら、いつでも言ってね（if ＋ ever）", "〔Gemini〕 話し合い・言い方"]
   ] },
   { id: 'others-20261213', items: [
    ["How long are you going to stay angry at me?", "いつまで私に怒ってるつもり？（stay ＋形容詞＝〜のままでいる）", "〔他アプリ・会話〕"],
    ["I'm often awake after midnight.", "よく夜中の12時過ぎまで起きてる（頻度の副詞は be 動詞の後ろ）", "〔他アプリ・ひとこと〕"],
    ["He always gets the highest grades.", "彼はいつも一番いい成績を取る（highest＝最上級）", "〔他アプリ・ひとこと〕"],
    ["Let's not have pizza.", "ピザはやめておこう（Let's not ～）", "〔他アプリ・ひとこと〕"],
    ["How many hours did you watch TV for?", "何時間テレビを見たの？", "〔他アプリ・会話〕"],
    ["How long did you study for?", "どのくらい勉強したの？", "〔他アプリ・会話〕"],
    ["He promised not to send an email to Alex.", "彼はアレックスにメールを送らないと約束した（not to ～）", "〔他アプリ・ひとこと〕"],
    ["Whose umbrella did you take?", "誰の傘を持っていったの？（whose ＋名詞）", "〔他アプリ・会話〕"],
    ["Where are the napkins? They're over there.", "ナプキンはどこ？あちらです", "〔他アプリ・会話〕"],
    ["You can't just walk away. We need to talk about this!", "ただ立ち去るなんてだめ。このことを話し合わないと！（walk away）", "〔他アプリ・会話〕"],
    ["I love all my children equally.", "子どもたちみんなを平等に愛してる（equally＝平等に）", "〔他アプリ・副詞〕"],
    ["I'll get the next round.", "次（の一杯）は私がおごるね（get the next round）", "〔他アプリ・会話〕"],
    ["Here, lie on your back.", "はい、仰向けに寝て（lie on your back）", "〔他アプリ・ひとこと〕"],
    ["Can you untie my shoes for me?", "靴ひもをほどいてくれる？（untie＝ほどく）", "〔他アプリ・ひとこと〕"],
    ["You look different in a good way.", "いい意味で、雰囲気変わったね（in a good way）", "〔他アプリ・会話〕"],
    ["Do you trust him to back you?", "彼が後ろ盾になってくれると信じてる？（back＝支持する）", "〔他アプリ・ひとこと〕"],
    ["So, are you involved with anyone right now?", "それで、今付き合ってる人はいるの？（be involved with）", "〔他アプリ・会話〕"],
    ["Turn around. Let me see what's on your shirt.", "後ろ向いて。シャツに何が付いてるか見せて（turn around）", "〔他アプリ・会話〕"],
    ["They brought you an exclusive interview.", "独占インタビューをお届けしました（exclusive＝独占の）", "〔他アプリ・ひとこと〕"],
    ["Here comes the bus!", "バスが来た！（Here comes ～）", "〔他アプリ・ひとこと〕"],
    ["We like to call ourselves the Fantastic Five.", "自分たちのことをファンタスティック・ファイブって呼んでるんだ（ourselves）", "〔他アプリ・会話〕"],
    ["We need to break this story tonight.", "今夜このニュースを報道しないと（break a story＝報道する）", "〔他アプリ・ひとこと〕"],
    ["She thought the dress was ugly, but made no comment.", "ドレスがダサいと思ったけど、何も言わなかった（make no comment）", "〔他アプリ・ひとこと〕"],
    ["Sorry! I'm a bit late, aren't I?", "ごめん！ちょっと遅れたよね？（aren't I?）", "〔他アプリ・会話〕"],
    ["I tried to convince my parents to get back together.", "両親を復縁させようと説得した（convince 人 to ～／get back together＝よりを戻す）", "〔他アプリ・会話〕"],
    ["Let's get some popcorn in the meantime.", "それまでにポップコーンを買おう（in the meantime）", "〔他アプリ・会話〕"],
    ["He's super kind and funny.", "彼はすごく優しくて面白いよ（super＝すごく・くだけた副詞）", "〔他アプリ・副詞〕"],
    ["I'm five foot two, or 157 cm.", "5フィート2インチ、つまり157センチ（or＝つまり）", "〔他アプリ・ひとこと〕"],
    ["Our main focus should be on our customers.", "一番の焦点はお客さんであるべきだ（focus on）", "〔他アプリ・ひとこと〕"],
    ["Some people stay married just for the sake of their children.", "子どものためだけに結婚生活を続ける人もいる（for the sake of）", "〔他アプリ・会話〕"],
    ["I figured you'd be hungry since you didn't eat lunch.", "昼ご飯食べてないから、お腹すいてると思ったんだ（figure＝〜だと思う）", "〔他アプリ・会話〕"],
    ["Our library has a variety of books to choose from.", "うちの図書館にはいろいろな本がある（a variety of）", "〔他アプリ・ひとこと〕"],
    ["Why do you keep yelling at me? I can't take it anymore!", "なんで怒鳴り続けるの？もう耐えられない！（keep ～ing／can't take it）", "〔他アプリ・会話〕"],
    ["That's a pretty old-fashioned way of thinking, don't you think?", "それってかなり古い考え方だよね？（don't you think?）", "〔他アプリ・会話〕"],
    ["He's watching TV in the den, I think.", "書斎でテレビ見てると思うよ（den＝家族がくつろぐ小部屋）", "〔他アプリ・会話〕"],
    ["It's not polite to mock people's accents.", "人のアクセントをからかうのは失礼だよ（mock＝からかう）", "〔他アプリ・会話〕"],
    ["It's just that I don't like pizza. Sorry.", "ただピザが好きじゃないだけなんだ、ごめんね（It's just that ～）", "〔他アプリ・会話〕"],
    ["I think you did a really good job.", "本当によくやったと思うよ（do a good job）", "〔他アプリ・会話〕"],
    ["It'll take another hour or so.", "あと1時間くらいかかるかな（or so＝〜くらい）", "〔他アプリ・ひとこと〕"],
    ["She won twice in a row.", "彼女は2回連続で勝った（in a row）", "〔他アプリ・ひとこと〕"],
    ["I've never skied before, but here goes! Wish me luck!", "スキーは初めてだけど、それっ！幸運を祈ってて！（Here goes!）", "〔他アプリ・会話〕"],
    ["The food was decent, but the service was terrible.", "料理はまずまずだったけど、サービスは最悪だった（decent＝まあまあの）", "〔他アプリ・会話〕"],
    ["Construction work is physically exhausting.", "建設作業は体力的にきつい（physically＝肉体的に）", "〔他アプリ・ひとこと〕"],
    ["It'll take longer than five minutes.", "5分よりもっとかかるよ（take longer than）", "〔他アプリ・ひとこと〕"],
    ["I wanted to go, but the ticket prices were insane!", "行きたかったけど、チケット代がとんでもなかった！（insane）", "〔他アプリ・会話〕"],
    ["Everything will work out. I promise.", "全部うまくいくよ。約束する（work out）", "〔他アプリ・会話〕"],
    ["I neither know nor care.", "知らないし、興味もない（neither A nor B）", "〔他アプリ・ひとこと〕"],
    ["decent", "まあまあの・ちゃんとした（ディーセント）", "〔他アプリ・形容詞〕 例：It's a decent place.（まあまあいいお店だよ）"],
    ["insane", "とんでもない・ばかげた（インセイン）", "〔他アプリ・形容詞〕 例：The line was insane.（行列がすごかった）"],
    ["exclusive", "独占の・限定の（イクスクルーシヴ）", "〔他アプリ・形容詞〕 例：It's an exclusive offer.（限定の特典だよ）"],
    ["old-fashioned", "古風な・考えが古い", "〔他アプリ・形容詞〕 例：I'm a little old-fashioned.（ちょっと考えが古いかも）"],
    ["physically", "肉体的に・体力的に", "〔他アプリ・副詞〕 例：I'm physically tired, but happy.（体は疲れてるけど幸せ）"],
    ["equally", "平等に・同じくらい", "〔他アプリ・副詞〕 例：Let's split it equally.（割り勘にしよう）"],
    ["super", "すごく（くだけた言い方）", "〔他アプリ・副詞〕 例：That was super fun!（すごく楽しかった！）"],
    ["in the meantime", "その間に・それまでに", "〔他アプリ・熟語〕 例：I'll wait here in the meantime.（その間ここで待ってる）"],
    ["for the sake of", "〜のために", "〔他アプリ・熟語〕 例：for the sake of my health（健康のために）"],
    ["a variety of", "さまざまな", "〔他アプリ・熟語〕 例：They have a variety of drinks.（いろんな飲み物がある）"],
    ["in a row", "続けて・連続で", "〔他アプリ・熟語〕 例：three days in a row（3日連続で）"],
    ["or so", "〜くらい", "〔他アプリ・熟語〕 例：in ten minutes or so（10分くらいで）"],
    ["here goes", "よし、いくぞ", "〔他アプリ・熟語〕 例：Okay, here goes!（よし、いくぞ！）"],
    ["get back together", "よりを戻す", "〔他アプリ・熟語〕 例：Did they get back together?（あの二人、よりを戻したの？）"],
    ["walk away", "立ち去る・関わるのをやめる", "〔他アプリ・熟語〕 例：Don't just walk away.（黙って行かないで）"],
    ["can't take it anymore", "もう耐えられない", "〔他アプリ・熟語〕 例：I can't take this heat anymore.（この暑さ、もう無理）"],
    ["in a good way", "いい意味で", "〔他アプリ・熟語〕 例：You're weird in a good way.（いい意味で変わってるね）"],
    ["be involved with", "〜と関わっている・付き合っている", "〔他アプリ・熟語〕 例：I don't want to get involved.（関わりたくない）"],
    ["figure", "（状況から）〜だと思う", "〔他アプリ・単語〕 例：I figured you'd say that.（そう言うと思った）"],
    ["mock", "からかう・ばかにする（モック）", "〔他アプリ・単語〕 例：Don't mock me!（からかわないで！）"],
    ["convince", "説得する・納得させる（コンヴィンス）", "〔他アプリ・単語〕 例：You convinced me.（納得したよ）"],
    ["untie", "ほどく（アンタイ）", "〔他アプリ・単語〕 例：Can you untie this knot?（この結び目ほどける？）"],
    ["den", "家族がくつろぐ小部屋・書斎", "〔他アプリ・単語〕"]
   ] }
  ];
  function applyBundledPacks() {
    try {
      let done = [];
      try { const v = JSON.parse(safeGet(KEY_BUNDLED)); if (Array.isArray(v)) done = v; } catch (e) {}
      const todo = BUNDLED_PACKS.filter(pk => done.indexOf(pk.id) < 0);
      if (!todo.length) return;
      const cur = getCustomPhrases();
      const seen = new Set(cur.map(p => String(p[1]).toLowerCase()));
      todo.forEach(pk => {
        pk.items.forEach(it => {
          const k = it[0].toLowerCase();
          if (seen.has(k)) return;
          seen.add(k);
          cur.push([CUSTOM_CAT, it[0], it[1], it[2] || '']);
        });
        done.push(pk.id);
      });
      if (saveCustomPhrases(cur) !== false) safeSet(KEY_BUNDLED, JSON.stringify(done));
    } catch (e) {}
  }
  applyBundledPacks();

  // ロードマップのカードの入れ替え（1度だけ）。[タグの頭, 元の英文, 新しい英文, 新しい日本語, 新しいタグ]
  // 元の英文のままのカードだけ入れ替える（自分で直したカードはそのまま）
  const CARD_SWAPS = [
   { id: 'w5-swap-20261202', items: [
    ["第5週カード3", "I felt a little lonely this week.", "Can I tell you how I really feel?", "本当の気持ちを言ってもいい？（how I really feel：本当の気持ち）", "第5週カード3（本音を伝える）"],
    ["第5週カード5", "I had such a great time today.", "Let me explain my side.", "私の考えも説明させて（my side：自分の側の考え）", "第5週カード5（本音を伝える）"],
    ["第5週カード11", "I'm so glad we met.", "I'd like to talk about it honestly.", "そのこと、正直に話したいな（honestly：正直に）", "第5週カード11（本音を伝える）"],
    ["第5週カード45", "I don't want to pressure you, but I miss you.", "I should have told you sooner.", "もっと早く言えばよかった（should have ＋過去分詞：〜すればよかった）", "第5週カード45（本音を伝える）"],
    ["第5週カード70", "There's no rush.", "I didn't say it clearly enough.", "ちゃんと言葉にできてなかった（clearly enough：十分はっきり）", "第5週カード70（本音を伝える）"],
    ["第5週カード14", "I've been looking forward to this all week.", "Am I making sense?", "私の言ってること、伝わってる？（make sense：意味が通じる）", "第5週カード14（本音を伝える）"],
    ["第5週カード31", "You look really nice today.", "I'm not sure how to say this in English.", "英語でどう言えばいいか分からないんだけど（how to say：言い方）", "第5週カード31（本音を伝える）"],
    ["第5週カード61", "I feel lucky to have met you.", "I didn't mean it that way.", "そういうつもりで言ったんじゃないよ（mean：〜のつもりで言う）", "第5週カード61（本音を伝える）"],
    ["第5週カード41", "I'm still smiling.", "I want to hear what you really think.", "あなたの本音を聞きたいな（what you really think：本当に思っていること）", "第5週カード41（本音を伝える）"]
   ] },
   // 2回目：1回目で「正直に話す」系が増えすぎたので、3枚を別の気持ちの表現へ
   { id: 'w5-swap-20261202b', items: [
    ["第5週カード3", "Can I tell you how I really feel?", "Your voice always calms me down.", "あなたの声を聞くと、いつも落ち着く（calm ～ down：〜を落ち着かせる）", "第5週カード3（好意）"],
    ["第5週カード11", "I'd like to talk about it honestly.", "I keep replaying our day in my head.", "あの日のことを何度も思い出しちゃう（replay：頭の中で再生する）", "第5週カード11（会えてよかった）"],
    ["第5週カード41", "I want to hear what you really think.", "I feel like I've known you for years.", "何年も前から知ってるみたいな気がする（feel like ＋文：〜な気がする）", "第5週カード41（好意）"]
   ] },
   // 3回目：日本語の「年が明けてすぐ」が英語に入っていなかったので直す（日本語・タグはそのまま）
   { id: 'w3-fix-20261207', items: [
    ["第3週カード", "It's for people who go to shrines right after midnight.", "It's for people who go to shrines right after the New Year begins.", null, null]
   ] }
  ];
  function applyCardSwaps() {
    try {
      let done = [];
      try { const v = JSON.parse(safeGet(KEY_BUNDLED)); if (Array.isArray(v)) done = v; } catch (e) {}
      const todo = CARD_SWAPS.filter(pk => done.indexOf(pk.id) < 0);
      if (!todo.length) return;
      const cur = getCustomPhrases();
      const have = new Set(cur.map(p => String(p[1]).toLowerCase()));
      todo.forEach(pk => {
        pk.items.forEach(it => {
          // タグの頭が「第3週カード」のように番号なしなら、その週のどのカードでもよい（番号は今のまま）
          const anyNum = /カード$/.test(it[0]);
          const p = cur.find(x => x[1] === it[1] && (String(x[3] || '') === it[0] || String(x[3] || '').indexOf(it[0] + '（') === 0 || String(x[3] || '').indexOf(it[0] + '(') === 0 || (anyNum && new RegExp('^' + it[0] + '\\d').test(String(x[3] || '')))));
          if (!p || have.has(it[2].toLowerCase())) return;
          p[1] = it[2]; if (it[3]) p[2] = it[3]; if (it[4]) p[3] = it[4];
          have.add(it[2].toLowerCase());
        });
        done.push(pk.id);
      });
      if (saveCustomPhrases(cur) !== false) safeSet(KEY_BUNDLED, JSON.stringify(done));
    } catch (e) {}
  }
  applyCardSwaps();

  // 入った文の日本語・補足を書き直す（1度だけ）。[英文, 新しい日本語]  ※タグ（例文欄）の頭が prefix の文だけ
  const PHRASE_UPDATES = [
   { id: 'dm-adj-notes-20261202', prefix: '〔DMの形容詞〕', items: [
    ["It's been a stressful week.", "今週はストレスの多い一週間だった（ポイント：stressful は物事が主語。人なら I'm stressed.）"],
    ["It was so beautiful!", "すごくきれいだった！（ポイント：景色・物にも使う。so をのばして so～ beautiful で感動を強調）"],
    ["I've been really busy with work.", "最近仕事ですごく忙しい（ポイント：busy with ＋名詞／busy ＋ -ing：busy working）"],
    ["I was really anxious before the interview.", "面接の前、すごく不安だった（ポイント：anxious about ～＝〜が心配。nervous は本番直前のドキドキ、anxious は不安が続く感じ）"],
    ["It's really important to me.", "それは私にとってすごく大事（ポイント：important to me＝気持ちの上で大切／important for me＝私に必要・ためになる）"],
    ["I get a little annoyed when people aren't direct.", "はっきり言ってもらえないと少しイライラする（ポイント：I'm annoyed＝自分がムッとする／It's annoying＝物事がイライラさせる）"],
    ["I felt really depressed about it.", "そのことで本当に気分が落ち込んだ（ポイント：depressed は重めの「落ち込む」。軽く言うなら I felt a bit down.）"],
    ["Flights are so expensive in summer.", "夏は飛行機がすごく高い（ポイント：物が主語なら expensive／price が主語なら high：The price is high.）"],
    ["In Japan, Christmas is a romantic occasion.", "日本ではクリスマスはロマンチックな行事（ポイント：occasion＝お祝いの場・特別な機会。event より「特別な日」の感じ）"],
    ["The city looks so festive!", "街がすごくお祝いムード！（ポイント：festive は年末・祝日のにぎやかさ。ふつうの「楽しい」は fun）"],
    ["It's a meaningful tradition for me.", "私にとって意味のある伝統（ポイント：meaningful＝心に意味がある。important より気持ちが深い）"],
    ["I got a little emotional.", "ちょっとジーンときちゃった（ポイント：get emotional＝涙ぐむ・胸がいっぱい。「感情的に怒る」の意味ではないことが多い）"],
    ["I'll try to be more direct.", "もっとはっきり言うようにするね（ポイント：be direct with 人＝人にはっきり言う。動詞を修飾するときは directly：talk directly）"],
    ["Let's be open and honest with each other.", "お互い素直に正直でいようね（ポイント：honest with 人。to ではなく with）"],
    ["We've gotten really close.", "すごく仲良くなったね（ポイント：close to 人＝〜と親しい。発音は「クロウス」、閉める close は「クロウズ」）"],
    ["There are some small cultural differences.", "ちょっとした文化の違いがあるね（small：ちょっとした／ポイント：cultural は形容詞、culture は名詞：a different culture）"],
    ["I'm incredibly grateful.", "ものすごく感謝してる（ポイント：incredibly は very より強い。grateful for ～：I'm grateful for your help.）"],
    ["I seriously thought about it.", "本気で考えた（ポイント：seriously＝本気で。文だけで Seriously? と言うと「マジで？」）"]
   ] }
  ];
  function applyPhraseUpdates() {
    try {
      let done = [];
      try { const v = JSON.parse(safeGet(KEY_BUNDLED)); if (Array.isArray(v)) done = v; } catch (e) {}
      const todo = PHRASE_UPDATES.filter(pk => done.indexOf(pk.id) < 0);
      if (!todo.length) return;
      const cur = getCustomPhrases();
      todo.forEach(pk => {
        pk.items.forEach(it => {
          const p = cur.find(x => x[1] === it[0] && String(x[3] || '').indexOf(pk.prefix) === 0);
          if (p) p[2] = it[1];
        });
        done.push(pk.id);
      });
      if (saveCustomPhrases(cur) !== false) safeSet(KEY_BUNDLED, JSON.stringify(done));
    } catch (e) {}
  }
  applyPhraseUpdates();
  function getAllPhrases() {
    const ed = getStore().jaEdits;
    const base = Object.keys(ed).length ? BASE_PHRASES.map(p => ed[p[1]] ? [p[0], p[1], ed[p[1]], p[3]] : p) : BASE_PHRASES;
    return getCustomPhrases().concat(base);
  }
  // 日本語（補足）を書き換える：マイ単語にあればそちらを、内蔵フレーズなら store.jaEdits に保存
  function setJaEdit(en, ja) {
    en = String(en || '').trim(); ja = String(ja || '').trim();
    if (!en || !ja) return false;
    if (getCustomPhrases().some(p => p[1].toLowerCase() === en.toLowerCase())) return updateCustomPhrase(en, ja, null);
    const s = getStore(); s.jaEdits[en] = ja; return saveStore(s);
  }

  // ⭐ 今日の名言の保存
  function getSavedQuotes() { return getStore().quotes.slice(); }
  function isQuoteSaved(en) { return getStore().quotes.some(q => q.en === en); }
  function toggleQuote(q) {
    const s = getStore(), i = s.quotes.findIndex(x => x.en === q.en);
    if (i >= 0) s.quotes.splice(i, 1); else s.quotes.unshift({ en: q.en, ja: q.ja || '', who: q.who || '', d: dateKey() });
    saveStore(s);
    return i < 0;
  }
  // 🎧 聞き流しのお気に入り（文）と、長文リスニングの ☆（話の id）
  function getListenFav() { return getStore().listenFav.slice(); }
  function isListenFav(en) { return getStore().listenFav.some(q => q.en === en); }
  function toggleListenFav(q) {
    const s = getStore(), i = s.listenFav.findIndex(x => x.en === q.en);
    if (i >= 0) s.listenFav.splice(i, 1); else s.listenFav.push({ en: q.en, ja: q.ja || '' });
    saveStore(s); return i < 0;
  }
  function isLlFav(id) { return getStore().llFav.includes(id); }
  function toggleLlFav(id) { const s = getStore(), i = s.llFav.indexOf(id); if (i >= 0) s.llFav.splice(i, 1); else s.llFav.push(id); saveStore(s); return i < 0; }
  function isFavorite(en) { return getStore().favorites.includes(en); }
  function toggleFavorite(en) {
    const s = getStore();
    const i = s.favorites.indexOf(en);
    if (i >= 0) s.favorites.splice(i, 1); else s.favorites.push(en);
    saveStore(s);
    return i < 0;
  }

  /* ---------- 学習記録 ---------- */
  // 今日学習した記録（カレンダー・連続日数に反映）
  function touchToday(s) { s.history[dateKey()] = true; }

  function markStudied(item) {
    if (!item) return;
    const s = getStore();
    if (!s.studied.includes(item[1])) s.studied.push(item[1]);
    touchToday(s);
    saveStore(s);
  }

  // 結果を記録。ok=false なら苦手リストに追加、ok=true なら苦手カウントを1つ減らす
  // kind: 'quiz' のときだけ正答率に反映
  function recordResult(item, ok, kind) {
    if (!item) return;
    const s = getStore();
    if (!s.studied.includes(item[1])) s.studied.push(item[1]);
    touchToday(s);
    if (kind === 'quiz') {
      s.quizStats.total += 1;
      if (ok) s.quizStats.correct += 1;
    }
    if (ok) {
      const n = (s.weakPhrases[item[1]] || 0) - 1;
      if (n > 0) s.weakPhrases[item[1]] = n; else delete s.weakPhrases[item[1]];
    } else {
      s.weakPhrases[item[1]] = Math.min((s.weakPhrases[item[1]] || 0) + 1, 5);
      s.weaknesses[item[0]] = (Number(s.weaknesses[item[0]]) || 0) + 1;
    }
    srsUpdate(s, item[1], ok);
    saveStore(s);
  }
  // 間隔反復：正解するほど次の出題までの間隔が延び、間違えるとその日にもう一度出題される
  const SRS_INTERVALS = [0, 1, 2, 4, 7, 15, 30];   // box → 次の復習までの日数
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function srsUpdate(s, en, ok) {
    const cur = s.srs[en] || { box: 0 };
    const box = ok ? Math.min(cur.box + 1, SRS_INTERVALS.length - 1) : 0;
    s.srs[en] = { box, due: dateKey(addDays(new Date(), SRS_INTERVALS[box])) };
  }
  function getDuePhrases() {
    const st = getStore(), srs = st.srs, today = dateKey(), rest = new Set(st.resting);
    return getAllPhrases().filter(p => !rest.has(p[1]) && srs[p[1]] && srs[p[1]].due <= today);
  }
  function countSpeak() {
    const s = getStore();
    s.speakCount += 1;
    touchToday(s);
    saveStore(s);
  }

  function getWeakPhrases() {
    const st = getStore(), wp = st.weakPhrases, rest = new Set(st.resting);
    return getAllPhrases().filter(p => !rest.has(p[1]) && wp[p[1]] > 0);
  }

  // 連続学習日数（今日まだなら昨日までの連続を数える）
  function calcStreak(history) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    if (!history[dateKey(d)]) d.setDate(d.getDate() - 1);
    let n = 0;
    while (history[dateKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function updateStreakBadge() {
    const el = document.getElementById('streakBadge');
    const t = '🔥 ' + calcStreak(getStore().history) + '日連続学習';
    if (el) el.textContent = t;
    const line = document.getElementById('streakLine');
    if (line) line.textContent = t;
  }

  /* ---------- ジャンル選択・出題 ---------- */
  // 日本語訳の末尾の（補足）を分離。出題文に答えのヒントが混ざるのを防ぐ
  /* ---------- 場面の補足（usage-data.js の window.USAGE） ---------- */
  // 英文ごとに「どんな場面で使うか」を一文で持つ。大文字小文字・文末の記号・’ の違いは無視して照合
  function usageKey(en) { return String(en || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[\s.!?。！？]+$/, ''); }
  let usageMap = null;
  function usageFor(en) {
    if (!usageMap) {
      usageMap = {};
      const src = (typeof window !== 'undefined' && window.USAGE) || {};
      Object.keys(src).forEach(k => { usageMap[usageKey(k)] = String(src[k]); });
    }
    return usageMap[usageKey(en)] || '';
  }
  // 🔍 ニュアンスの違い（nuance-data.js の window.NUANCE）。照合のしかたは場面の補足と同じ
  let nuanceMap = null;
  function nuanceFor(en) {
    if (!nuanceMap) {
      const src = (typeof window !== 'undefined' && window.NUANCE) || null;
      if (!src) return '';
      nuanceMap = {};
      Object.keys(src).forEach(k => { nuanceMap[usageKey(k)] = String(src[k]); });
    }
    return nuanceMap[usageKey(en)] || (writtenOf(en) ? nuanceMap[usageKey(writtenOf(en))] || '' : '');
  }
  /* ---------- 🫧 マスコット「ふきだしの ふぅ」（v190） ----------
     アプリのアイコン（吹き出し＋ハート）のキャラ。SVG なのでデータはほぼ増えない。
     EA.fuu(表情, 大きさpx)：表情＝ normal（ふつう）/ happy（うれしい）/ cheer（おうえん）/ oops（おしい）/ sleepy（ねむい）
     EA.cheer(kind)：カードで言えたときの小さなお祝い（下から帯＋紙吹雪、1.2秒で消える）。kind＝ ok / combo（3回つづけて）/ done（ぜんぶ終わり） */
  const FUU_BODY = '<path d="M42 84 L34 106 L60 88 Z" fill="#fff" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="18" width="96" height="72" rx="34" fill="#fff" stroke="#4f46e5" stroke-width="4"/><path d="M44 86 L56 86" stroke="#fff" stroke-width="6"/><ellipse cx="34" cy="64" rx="7" ry="4" fill="#FFB8AC"/><ellipse cx="86" cy="64" rx="7" ry="4" fill="#FFB8AC"/>';
  const FUU_FACE = {
    normal: '<circle cx="46" cy="52" r="5" fill="#2E2A5A"/><circle cx="74" cy="52" r="5" fill="#2E2A5A"/><path d="M54 62 Q60 68 66 62" fill="none" stroke="#2E2A5A" stroke-width="3" stroke-linecap="round"/><path d="M98 10 C94 4 86 6 87 12 C88 17 98 22 98 22 C98 22 108 17 109 12 C110 6 102 4 98 10 Z" fill="#FF7A8A"/>',
    happy: '<path d="M40 54 Q46 45 52 54" fill="none" stroke="#2E2A5A" stroke-width="3.5" stroke-linecap="round"/><path d="M68 54 Q74 45 80 54" fill="none" stroke="#2E2A5A" stroke-width="3.5" stroke-linecap="round"/><path d="M52 62 Q60 74 68 62 Z" fill="#E5607F" stroke="#2E2A5A" stroke-width="3" stroke-linejoin="round"/><path d="M98 10 C94 4 86 6 87 12 C88 17 98 22 98 22 C98 22 108 17 109 12 C110 6 102 4 98 10 Z" fill="#FF7A8A"/>',
    cheer: '<circle cx="46" cy="50" r="6" fill="#2E2A5A"/><circle cx="74" cy="50" r="6" fill="#2E2A5A"/><circle cx="48" cy="48" r="2" fill="#fff"/><circle cx="76" cy="48" r="2" fill="#fff"/><path d="M53 61 Q60 70 67 61" fill="none" stroke="#2E2A5A" stroke-width="3" stroke-linecap="round"/><path d="M100 4 L102 10 L108 12 L102 14 L100 20 L98 14 L92 12 L98 10 Z" fill="#FFC94A"/><path d="M8 40 L16 26 M112 40 L104 26" stroke="#4f46e5" stroke-width="4" stroke-linecap="round"/>',
    oops: '<circle cx="46" cy="52" r="5" fill="#2E2A5A"/><circle cx="74" cy="52" r="5" fill="#2E2A5A"/><path d="M38 42 L52 46 M82 42 L68 46" stroke="#2E2A5A" stroke-width="3" stroke-linecap="round"/><path d="M54 66 Q60 61 66 66" fill="none" stroke="#2E2A5A" stroke-width="3" stroke-linecap="round"/><path d="M100 64 Q104 72 100 76 Q96 72 100 64 Z" fill="#8EC5FF"/>',
    sleepy: '<path d="M40 53 L52 53 M68 53 L80 53" stroke="#2E2A5A" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="60" cy="66" rx="4" ry="3" fill="#2E2A5A"/><text x="92" y="22" font-size="16" font-weight="700" fill="#8A85B5" font-family="sans-serif">z</text><text x="102" y="12" font-size="12" font-weight="700" fill="#8A85B5" font-family="sans-serif">z</text>'
  };
  function fuu(expr, size) {
    const sz = size || 80;
    return '<svg class="fuu" viewBox="0 0 120 120" width="' + sz + '" height="' + sz + '" aria-hidden="true">' + FUU_BODY + (FUU_FACE[expr] || FUU_FACE.normal) + '</svg>';
  }
  const CHEER_WORDS = { ok: ['言えた！', 'いいね！', 'その調子！', 'ばっちり！', 'ナイス！'], combo: ['3回つづけて言えた！', 'のってきたね！'], done: ['ぜんぶ終わり！おつかれさま'], oops: ['おしい！次は言えるよ', 'だいじょうぶ、また出てくるよ', '答えを声に出してみよう', 'ドンマイ！'] };
  let cheerTimer = 0;
  function cheer(kind) {
    if (typeof document === 'undefined') return;
    kind = CHEER_WORDS[kind] ? kind : 'ok';
    let el = document.getElementById('fuuCheer');
    if (!el) { el = document.createElement('div'); el.id = 'fuuCheer'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    const words = CHEER_WORDS[kind], w = words[Math.floor(Math.random() * words.length)];
    const bits = kind === 'oops' ? 0 : kind === 'ok' ? 6 : 14, colors = ['#FFC94A', '#FF7A8A', '#5A50F0', '#22B07D', '#8EC5FF'];
    let conf = '';
    for (let i = 0; i < bits; i++) conf += '<i style="left:' + Math.round(8 + Math.random() * 84) + '%;background:' + colors[i % colors.length] + ';animation-delay:' + (Math.random() * 0.15).toFixed(2) + 's;transform:rotate(' + Math.round(Math.random() * 90) + 'deg)"></i>';
    el.className = 'fuu-cheer ' + kind;
    el.innerHTML = '<div class="fc-conf" aria-hidden="true">' + conf + '</div><div class="fc-bar">' + fuu(kind === 'ok' ? 'happy' : kind === 'oops' ? 'oops' : 'cheer', kind === 'combo' || kind === 'done' ? 56 : 46) + '<b>' + esc(w) + '</b></div>';
    void el.offsetWidth; el.classList.add('show');
    clearTimeout(cheerTimer);
    cheerTimer = setTimeout(() => el.classList.remove('show'), kind === 'ok' || kind === 'oops' ? 1100 : 1800);
  }
  /* ---------- 🫧 言えた／おしい のシート（v193）：⭕❌のあと、画面の下半分に ふぅ を大きく出して「つぎのカードへ」で進む ----------
     opts: { ok, combo(つづけて言えた数), en(❌のときに聞き直す英語), left(あと何枚), last(この回の最後), onNext } */
  let sheetOpen = null;
  function resultSheet(opts) {
    if (typeof document === 'undefined') { opts.onNext && opts.onNext(); return; }
    closeSheet(false);
    const ok = !!opts.ok, combo = opts.combo || 0, big = ok && combo >= 3 && combo % 3 === 0;
    const kind = !ok ? 'oops' : big ? 'combo' : 'ok';
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const title = !ok ? pick(CHEER_WORDS.oops) : big ? combo + '回つづけて言えた！' : pick(['言えた！すごい', 'いいね！', 'その調子！', 'ばっちり！', 'ナイス！']);
    const sub = !ok ? 'この文は、あとでもう一度出てくるよ' : (big ? 'この調子でいこう' : combo >= 2 ? combo + '回つづけて言えた' : 'よく言えたね') + (opts.left ? ' ・ あと ' + opts.left + ' 枚' : '');
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#FFC94A', '#FF7A8A', '#5A50F0', '#22B07D', '#8EC5FF'];
    let conf = '';
    const n = !ok ? 0 : big ? 42 : 24;
    for (let i = 0; i < n; i++) {
      const left = Math.round(Math.random() * 96), top = reduce ? Math.round(4 + Math.random() * 46) + '%' : '-24px';
      conf += '<i style="left:' + left + '%;top:' + top + ';background:' + colors[i % colors.length] + ';animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's;animation-duration:' + (1.3 + Math.random() * 0.9).toFixed(2) + 's;--r:' + Math.round(180 + Math.random() * 540) + 'deg;--x:' + Math.round(-60 + Math.random() * 120) + 'px;' + (i % 3 === 0 ? 'border-radius:50%;width:9px;height:9px;' : '') + '"></i>';
    }
    const wrap = document.createElement('div');
    wrap.id = 'fuuSheet'; wrap.className = 'fuu-sheet ' + kind;
    wrap.innerHTML = (n ? '<div class="fs-conf" aria-hidden="true">' + conf + '</div>' : '') + '<div class="fs-back"></div>' +
      '<div class="fs-panel" role="dialog" aria-live="assertive" aria-label="' + esc(title) + '"><div class="fs-in">' +
      '<div class="fs-row">' + fuu(ok ? (big ? 'cheer' : 'happy') : 'oops', 78) + '<div class="fs-txt"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div></div>' +
      (!ok && opts.en ? '<div class="fs-ans"><span>' + esc(opts.en) + '</span><button type="button" class="fs-say" aria-label="もう一回聞く">🔊</button></div>' : '') +
      '<button type="button" class="fs-next">' + (opts.last ? '結果を見る' : 'つぎのカードへ') + '</button></div></div>';
    document.body.appendChild(wrap);
    const next = () => { if (sheetOpen !== wrap) return; closeSheet(true); opts.onNext && opts.onNext(); };
    wrap.querySelector('.fs-next').onclick = next;
    const say = wrap.querySelector('.fs-say'); if (say) say.onclick = () => speak(opts.en, 'en-US', 0.85);
    wrap.onkeydown = e => { if (e.key === 'Escape') next(); };
    sheetOpen = wrap;
    void wrap.offsetWidth; wrap.classList.add('show');
    setTimeout(() => { const b = wrap.querySelector('.fs-next'); if (b && sheetOpen === wrap) b.focus({ preventScroll: true }); }, 60);
    if (reduce && n) setTimeout(() => { const c = wrap.querySelector('.fs-conf'); if (c) c.remove(); }, 1400);
  }
  function closeSheet(anim) {
    const w = sheetOpen || (typeof document !== 'undefined' && document.getElementById('fuuSheet'));
    sheetOpen = null; if (!w) return;
    w.classList.remove('show');
    if (anim) setTimeout(() => w.remove(), 200); else w.remove();
  }
  // 問題中の上の段：✕ ＋ 進みぐあいのバー ＋ 何枚目（quitAttr は ✕ ボタンにつける data-…）
  function drillTop(i, n, quitAttr) {
    const pct = n ? Math.round(i / n * 100) : 0;
    return '<div class="dr-top"><button type="button" class="dr-x" ' + quitAttr + ' aria-label="やめる">✕</button>' +
      '<div class="dr-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + i + '"><i style="width:' + pct + '%"></i></div>' +
      '<span class="dr-count">' + (i + 1) + '/' + n + '</span></div>';
  }
  function drillFocus(on) { if (typeof document !== 'undefined') document.body.classList.toggle('drill-focus', !!on); if (!on) closeSheet(false); }
  /* ---------- 🔍 くわしく（v181）：答えの下の補足をひとつの折りたたみにまとめる ----------
     話し言葉／書き言葉・ニュアンス・言いかえ・文法・場面・音のつながり・型の入れ替えを中に入れて、見出しに入っているものの名前を並べる。
     開いた／閉じたは端末に覚える（english_app_more_open）。tools は中の先頭に出すボタン（📍 ✏️ など） */
  const MORE_KEY = 'english_app_more_open';
  const MORE_LABELS = [['style-line', '話し方'], ['nuance-line', 'ニュアンス'], ['swap-line', '言いかえ'], ['grammar-line', '文法'], ['usage-line', '場面'], ['link-note', '音'], ['fr-box', '型']];
  function moreBoxHtml(inner, tools, tag) {
    inner = inner || ''; tools = tools || '';
    if (!inner.trim() && !tools.trim()) return '';
    const labels = MORE_LABELS.filter(l => inner.indexOf(l[0]) >= 0).map(l => l[1]);
    let open = false; try { open = localStorage.getItem(MORE_KEY) === '1'; } catch (e) {}
    return '<details class="more-box no-wt"' + (open ? ' open' : '') + '><summary><span>🔍 くわしく</span><span class="more-tags">' + esc(labels.join('・')) + '</span></summary>' +
      (tools ? '<div class="more-tools">' + tools + '</div>' : '') + inner + '</details>';
  }
  if (typeof document !== 'undefined') document.addEventListener('toggle', e => {
    const d = e.target; if (!d.matches || !d.matches('details.more-box')) return;
    try { localStorage.setItem(MORE_KEY, d.open ? '1' : '0'); } catch (er) {}
  }, true);
  /* ---------- 💡 補足の仕分け（v183） ----------
     自分で書いた補足（✏️補足）の長い文を、くわしく のカテゴリに分けて出す。保存してある文は変えない（表示だけ分ける）。
     ・1行目が「relaxed：くつろいだ」のような短いメモなら、それだけをカードに出す（head）
     ・英語の文（• I want to … など、3語以上）＋次の行の（日本語訳）→ 🔀 ほかの言い方（例文）
     ・使い分け・響き・距離感などの説明 → 🔍 ニュアンス／文法の説明 → 📖 文法／音の説明 → 🔗 発音／場面の説明 → 🎬 場面
     ・どれでもないもの → 📝 メモ
     ・行の頭に【ニュアンス】【文法】【発音】【場面】【例文】【メモ】と書くと、そのカテゴリに入る（「実際のフレーズ例」のような見出しの行も、次の行からのカテゴリになる） */
  const NOTE_TAGS = { 'ニュアンス': 'nuance', '使い分け': 'nuance', '文法': 'grammar', '発音': 'sound', '音': 'sound', '場面': 'usage', '例文': 'examples', 'フレーズ': 'examples', 'メモ': 'memo' };
  const NOTE_KW = [
    ['nuance', /イメージ|ニュアンス|響き|印象|距離感|使い分け|という意味|意味で使|意味になる/],
    ['grammar', /文法|過去分詞|現在完了|不定詞|動名詞|主語|目的語|語順|前置詞|助動詞|形容詞|副詞|名詞|動詞|単数|複数|〜ing|～ing|be動詞|時制/],
    ['sound', /発音|聞こえ|リンキング|音がつなが|音が消え|弱く言|アクセント|カタカナ/],
    ['nuance', /ニュアンス|違い|使い分け|響き|印象|感じ|柔らか|やわらか|かため|かたい|カジュアル|丁寧|ていねい|距離感|自然体|ネイティブ|よく使|の方が|より|強い|弱い|直接的|遠回し|関係性|空気感/],
    ['usage', /場面|シーン|ときに使|ときに言|使う場面/]
  ];
  const isEnLine = t => /^[A-Za-z"'“(]/.test(t) && (t.match(/[A-Za-z]+/g) || []).length >= 3 && (t.replace(/[^\x00-\x7F]/g, '').length / t.length) > 0.85;
  function noteSplit(note) {
    const raw = String(note || '').replace(/\r/g, '');
    const lines = raw.split('\n').map(x => x.trim());
    const nonEmpty = lines.filter(Boolean);
    if (nonEmpty.length <= 1 && raw.length <= 80) return { head: raw.trim(), groups: {} };
    const groups = {}, add = (k, v) => { (groups[k] = groups[k] || []).push(v); };
    let head = '', ctx = '', i = 0;
    // 1行目：短いメモならカードに残す
    const first = nonEmpty[0] || '';
    if (first && first.length <= 40 && !isEnLine(first.replace(/^[•・\-*]\s*/, ''))) { head = first; i = lines.indexOf(first) + 1; }
    for (; i < lines.length; i++) {
      let t = lines[i]; if (!t) continue;
      // 【カテゴリ】の指定
      const tg = /^[【\[]([^】\]]+)[】\]]\s*(.*)$/.exec(t);
      if (tg) { const k = Object.keys(NOTE_TAGS).find(x => tg[1].indexOf(x) >= 0); if (k) { ctx = NOTE_TAGS[k]; t = tg[2]; if (!t) continue; } }
      // 見出しの行（「実際のフレーズ例」など）
      if (t.length <= 16 && !/[。、.!?！？]/.test(t) && !/[A-Za-z]/.test(t)) {
        const k = Object.keys(NOTE_TAGS).find(x => t.indexOf(x) >= 0);
        if (k || /例$/.test(t)) { ctx = k ? NOTE_TAGS[k] : 'examples'; continue; }
      }
      const b = t.replace(/^[•・\-*]\s*/, '');
      // 英語の例文（同じ行のカッコか、次の行が訳）
      const inl = /^(.*?[.!?])\s*[（(]([^（）()]*[぀-ヿ一-鿿][^（）()]*)[）)]\s*$/.exec(b);
      if (inl && isEnLine(inl[1])) { add('examples', [inl[1].trim(), inl[2].trim()]); continue; }
      if (isEnLine(b)) {
        let ja = '';
        const nx = (lines[i + 1] || '').trim();
        if (nx && !isEnLine(nx.replace(/^[•・\-*]\s*/, '')) && /[぀-ヿ一-鿿]/.test(nx) && (/^[（(]/.test(nx) || nx.length <= 50)) { ja = nx.replace(/^[（(]|[）)]$/g, '').trim(); i++; }
        add('examples', [b, ja]); continue;
      }
      // 説明の行：カテゴリの言葉で分ける（見出しのあとは、そのカテゴリを優先）
      let k = ctx && ctx !== 'examples' ? ctx : '';
      if (!k) { const hit = NOTE_KW.find(x => x[1].test(t)); k = hit ? hit[0] : (/^[A-Za-z][A-Za-z ']{1,30}\s{2,}|\t/.test(t) ? 'nuance' : 'memo'); }
      add(k, t);
    }
    return { head, groups };
  }
  function noteHead(note) { return noteSplit(note).head; }
  // 「🔍 くわしく」の中身を、カテゴリごとの折りたたみ（発音・話し方・ニュアンス・言いかえ・文法・場面・型）にする（v182）
  // 各カテゴリの開閉も端末に覚える（english_app_more_sec：{ カテゴリ: 1 }）。opts: { tag: タグ, extra: [[キー, 見出し, 中身]] }
  const MORE_SEC_KEY = 'english_app_more_sec';
  function moreSecOpen() { try { return JSON.parse(localStorage.getItem(MORE_SEC_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function moreSec(key, head, body, open) {
    // 見出し（アイコン＋名前）は改行させず、ヒント（sec-hint）だけを縮める
    const m = /^(.*?)(<span class="sec-hint">.*<\/span>)?$/.exec(head) || [head, head, ''];
    return '<details class="more-sec" data-sec="' + key + '"' + (open ? ' open' : '') + '><summary><span class="sec-label">' + m[1] + '</span>' + (m[2] || '') + '</summary><div class="more-body wt-en wt-ok">' + body + '</div></details>';
  }
  function moreDetailsHtml(en, opts) {
    opts = opts || {};
    const o = moreSecOpen(), secs = [];
    const ng = opts.note ? noteSplit(opts.note).groups : {};
    const memo = k => (ng[k] || []).length ? '<div class="sec-memo">📝 ' + ng[k].map(x => esc(x)).join('<br>') + '</div>' : '';
    const sn = soundNotes(en).filter(x => x[1]);
    if (sn.length || ng.sound) secs.push(['sound', '🔗 <b>発音</b><span class="sec-hint">' + esc(sn.map(x => x[0] + ' → ' + x[1]).join('・')) + '</span>',
      sn.map(x => '<div class="sec-row"><b>' + esc(x[0]) + '</b> → ' + esc(x[1]) + '<div class="muted" style="font-size:0.8rem;">' + esc(x[2]) + '</div></div>').join('') + memo('sound'), '発音']);
    const w = writtenOf(en), sp = w ? '' : spokenOf(en);
    if (w || sp) secs.push(['style', (w ? '✉️ <b>DM・書き言葉</b>' : '🗣 <b>話し言葉</b>'),
      '<div class="sec-row">' + esc(w || sp) + ' <button type="button" class="icon-btn style-say" data-stylesay="' + esc(w || sp) + '" aria-label="読み上げ">🔊</button></div><div class="muted" style="font-size:0.8rem;">' +
      (w ? '会話ではカードの言い方で。DMやメールなど書くときは、こちらのかための言い方も使える。' : 'この文は書き言葉寄りでかため。会話ではこちらが自然。') + '</div>', '話し方']);
    const nu = nuanceFor(en);
    if (nu || ng.nuance) secs.push(['nuance', '🔍 <b>ニュアンス</b>', (nu ? esc(nu) : '') + memo('nuance'), 'ニュアンス']);
    // 🔀 ほかの言い方（例文）：補足に書いた「問題文の一部を変えた文」など
    if (ng.examples) secs.push(['examples', '🔀 <b>ほかの言い方（例文）</b><span class="sec-hint">' + ng.examples.length + '文</span>',
      ng.examples.map(x => '<div class="sec-row sec-ex"><span>' + esc(x[0]) + '</span> <button type="button" class="icon-btn style-say" data-stylesay="' + esc(x[0]) + '" aria-label="読み上げ">🔊</button>' + (x[1] ? '<div class="muted" style="font-size:0.8rem;">' + esc(x[1]) + '</div>' : '<div class="muted ex-autotr" data-autotr="' + esc(x[0]) + '" style="font-size:0.8rem;">訳：…</div>') + '</div>').join(''), '例文']);
    const sw = swapHtml(en);
    if (sw) secs.push(['swap', '🔄 <b>言いかえ・反対</b><span class="sec-hint">' + esc(swapFor(en).map(h => h.word).join('・')) + '</span>', sw.replace('🔄 <b>言いかえ・反対</b>', ''), '言いかえ']);
    const gs = grammarFor(en);
    gs.forEach((g, i) => secs.push(['grammar', '📖 <b>文法</b>：' + esc(g[0]), esc(g[1]), i ? '' : '文法']));
    if (ng.grammar) secs.push(['grammar', '📖 <b>文法</b>：メモ', memo('grammar'), gs.length ? '' : '文法']);
    const us = usageFor(en);
    if (us || ng.usage) secs.push(['usage', '🎬 <b>場面</b><span class="sec-hint">' + esc(us || '') + '</span>', (us ? esc(us) : '') + memo('usage'), '場面']);
    const fr = (typeof window !== 'undefined' && window.FR) ? FR.altsHtml(en) : '';
    if (fr) secs.push(['frame', '🔁 <b>型（入れかえ）</b>', fr, '型']);
    if (ng.memo) secs.push(['memo', '📝 <b>メモ</b>', ng.memo.map(x => esc(x)).join('<br>'), 'メモ']);
    (opts.extra || []).forEach(x => secs.push([x[0], x[1], x[2], x[3] || '']));
    // 中のカテゴリは毎回閉じた状態で出す（くわしく を開けば、見出しで何があるか分かる）。開け閉めは覚えない（v186）
    const inner = secs.map(x => moreSec(x[0], x[1], x[2], false)).join('') + (opts.tag ? '<div class="muted more-tag">🏷 ' + esc(opts.tag) + '</div>' : '');
    return { html: inner, labels: secs.map(x => x[3]).filter(Boolean) };
  }
  function moreBoxFor(en, tools, opts) {
    const d = moreDetailsHtml(en, opts);
    if (!d.html && !tools) return '';
    let open = false; try { open = localStorage.getItem(MORE_KEY) === '1'; } catch (e) {}
    return '<details class="more-box no-wt"' + (open ? ' open' : '') + '><summary><span>🔍 くわしく</span><span class="more-tags">' + esc(d.labels.join('・')) + '</span></summary>' +
      (tools ? '<div class="more-tools">' + tools + '</div>' : '') + d.html + '</details>';
  }
  try { localStorage.removeItem(MORE_SEC_KEY); } catch (e) {}
  // くわしく のカテゴリを開いたら、中の英語を単語ごとにタップできるようにする（開いたときに1回だけ）
  if (typeof document !== 'undefined') document.addEventListener('toggle', e => {
    const d = e.target; if (!d.matches || !d.matches('details.more-sec') || !d.open) return;
    const b = d.querySelector('.more-body.wt-ok'); if (b && !b.dataset.wt) { b.dataset.wt = '1'; wtWrap(b); wtListen(); }
  }, true);   // v182〜v185 で覚えていたカテゴリの開閉は使わない
  /* ---------- 🧩 かたまりで練習（v180） ----------
     カードの文を意味のかたまりに分けて、「日本語のかたまり → 英語のかたまり」を1つずつ言ってから、最後に全部つなげて言う。
     かたまりの日本語は chunkcard-data.js（CARD_CHUNKS）。無い文は自動で区切って、日本語は自動翻訳 */
  function cardChunks(en) {
    const C = (typeof window !== 'undefined' && window.CARD_CHUNKS) || {};
    let v = C[en];
    if (!v) { const k = Object.keys(C).find(x => usageKey(x) === usageKey(en)); if (k) v = C[k]; }
    if (v) return v.split('|').map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; });
    const auto = chunkSplit(en);
    return auto.length >= 2 ? auto.map(c => [c, null]) : [];
  }
  function chunkBtnHtml(en, ja) {
    if (cardChunks(en).length < 2) return '';
    return '<button class="icon-btn chunk-btn" data-chunken="' + esc(en) + '" data-chunkja="' + esc(ja || '') + '" aria-label="かたまりに分けて練習" title="かたまりに分けて練習">🧩</button>';
  }
  const CHUNK_TRKEY = 'english_app_chunk_tr';
  async function chunkJa(text) {
    let c = {}; try { c = JSON.parse(localStorage.getItem(CHUNK_TRKEY) || '{}'); } catch (e) {}
    if (c[text]) return c[text];
    try {
      const r = await translate(text.replace(/[,.!?]+$/, ''), 'en|ja'); const ja = r && r.ok ? r.text : '';
      if (ja) { const ks = Object.keys(c); if (ks.length > 600) delete c[ks[0]]; c[text] = ja; try { localStorage.setItem(CHUNK_TRKEY, JSON.stringify(c)); } catch (e) {} }
      return ja;
    } catch (e) { return ''; }
  }
  function chunkRender(area) {
    const st = area._ck, n = st.pairs.length, last = st.i >= n, done = st.i > n;
    if (done) {
      area.innerHTML = '<div class="ck-head">🧩 かたまりで練習 ・ おわり</div>' +
        '<div class="ck-list">' + st.pairs.map(pq => '<div class="ck-item"><span class="ck-en">' + esc(pq[0]) + '</span> <button type="button" class="icon-btn ck-say" data-cksay="' + esc(pq[0]) + '">🔊</button><span class="ck-ja">' + esc(pq[1] || '…') + '</span></div>').join('') + '</div>' +
        '<div class="ck-full"><b>' + esc(st.en) + '</b> <button type="button" class="icon-btn ck-say" data-cksay="' + esc(st.en) + '">🔊</button></div>' +
        '<div class="ck-row"><button type="button" class="tiny-btn" data-ck="again">🔁 もう一回</button><button type="button" class="tiny-btn" data-ck="close">✕ 閉じる</button></div>';
      return;
    }
    const pq = last ? [st.en, st.ja] : st.pairs[st.i];
    const dots = '<div class="ck-dots">' + st.pairs.concat([0]).map((x, k) => '<span class="' + (k < st.i ? 'done' : k === st.i ? 'now' : '') + (k === n ? ' all' : '') + '"></span>').join('') + '</div>';
    area.innerHTML = '<div class="ck-head">🧩 ' + (last ? 'ぜんぶ つなげて言う' : 'かたまり ' + (st.i + 1) + ' / ' + n) + dots + '</div>' +
      (last ? '<div class="ck-prev">' + st.pairs.map(x => esc(x[1] || '…')).join(' ／ ') + '</div>' : (st.i > 0 ? '<div class="ck-prev">ここまで：' + esc(st.pairs.slice(0, st.i).map(x => x[0]).join(' ')) + '</div>' : '')) +
      '<div class="ck-q">' + (pq[1] ? esc(pq[1]) : '<span class="muted">（訳を調べています…）</span>') + (pq[1] && !last && st.auto ? '<small>（自動翻訳）</small>' : '') + '</div>' +
      (st.shown ? '<div class="ck-a">' + esc(pq[0]) + ' <button type="button" class="icon-btn ck-say" data-cksay="' + esc(pq[0]) + '">🔊</button></div>' +
        '<div class="ck-row"><button type="button" class="btn" data-ck="next">' + (last ? '✅ できた' : (st.i + 1 < n ? '▶ 次のかたまり' : '▶ つなげて言う')) + '</button></div>'
        : '<div class="muted" style="font-size:0.8rem; text-align:center;">日本語を見て、このかたまりだけ英語で言ってみよう</div><div class="ck-row"><button type="button" class="btn btn-secondary" data-ck="show">💡 答えを見る</button></div>');
  }
  async function chunkOpen(btn) {
    const row = btn.parentElement; let area = row.nextElementSibling;
    if (area && area.classList.contains('chunk-area')) { area.remove(); btn.classList.remove('on'); return; }
    const en = btn.getAttribute('data-chunken'), ja = btn.getAttribute('data-chunkja');
    const pairs = cardChunks(en); if (pairs.length < 2) return;
    area = document.createElement('div'); area.className = 'chunk-area no-wt';
    row.insertAdjacentElement('afterend', area); btn.classList.add('on');
    area._ck = { en, ja: splitJa(ja).main || '', pairs, i: 0, shown: false, auto: pairs.some(x => x[1] == null) };
    chunkRender(area);
    if (area._ck.auto) {
      for (const pq of pairs) { if (pq[1] == null) { pq[1] = await chunkJa(pq[0]); if (area.isConnected) chunkRender(area); } }
    }
  }
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.chunk-btn, [data-ck], .ck-say'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (t.classList.contains('chunk-btn')) { chunkOpen(t); return; }
    if (t.classList.contains('ck-say')) { try { speak(t.getAttribute('data-cksay'), 'en-US'); } catch (er) {} return; }
    const area = t.closest('.chunk-area'); if (!area || !area._ck) return;
    const st = area._ck, a = t.getAttribute('data-ck');
    if (a === 'show') { st.shown = true; chunkRender(area); try { speak(st.i >= st.pairs.length ? st.en : st.pairs[st.i][0], 'en-US'); } catch (er) {} return; }
    if (a === 'next') { st.i += 1; st.shown = false; chunkRender(area); return; }
    if (a === 'again') { st.i = 0; st.shown = false; chunkRender(area); return; }
    if (a === 'close') { const b = area.previousElementSibling && area.previousElementSibling.querySelector('.chunk-btn'); if (b) b.classList.remove('on'); area.remove(); }
  }, true);
  /* ---------- 🗣 話し言葉と ✉️ 書き言葉（v180） ----------
     DMから作ったカードは、書き言葉（かため）のままだと会話で使いにくい。
     カードは話し言葉にして、書き言葉（DMの元の言い方）は答えの下に「✉️ DM・書き言葉なら」で出す。
     { 書き言葉: 話し言葉 }。ロードマップの内蔵カードは RM 側でこの表を使って話し言葉に置きかえる */
  const SPOKEN = {
    "Can you be more explicit?": "Can you say it more clearly?",
    "You didn't say it explicitly, so I wasn't sure.": "You didn't really say it, so I wasn't sure.",
    "I'm trying to consciously adapt to your style.": "I'm really trying to match your style.",
    "I'm sorry if that caused any misunderstandings.": "Sorry if that was confusing.",
    "I had mistakenly thought we were already together.": "I kind of thought we were already together.",
    "I didn't want to sound insincere.": "I didn't want to sound fake.",
    "I'd like to add a little more context.": "Let me explain a bit more.",
    "I'll ask you directly instead of making assumptions.": "I'll just ask you instead of guessing.",
    "Everything was unfamiliar to me at first.": "Everything was new to me at first.",
    "I sometimes interpreted things in my own way.": "Sometimes I took things my own way.",
    "However, I want to be more open with you.": "But I want to be more open with you.",
    "The image you have of me is a little different from who I am.": "The way you see me isn't really who I am.",
    "That's largely due to my lack of communication.": "That's mostly because I didn't explain enough.",
    "In my opinion, it's more complicated than that.": "I think it's more complicated than that.",
    "I haven't communicated my thoughts clearly enough.": "I haven't really told you what I think.",
    "I want us to talk openly and directly.": "I want us to just talk honestly.",
    "I'm quite conscious of how I behave.": "I'm pretty careful about how I act.",
    "I'm sorry if I hurt your feelings unintentionally.": "Sorry if I hurt your feelings. I didn't mean to.",
    "I never intended to put pressure on you.": "I never meant to pressure you.",
    "I've become more conscious of how you see me.": "I care more about how you see me now.",
    "I felt uncertain about your views.": "I wasn't sure what you thought.",
    "I find it hard to relate to that idea.": "I can't really relate to that.",
    "Is it something about the atmosphere I create?": "Is it something about the vibe I give off?",
    "I hurt you unintentionally.": "I didn't mean to hurt you.",
    "Being polite and being close are not mutually exclusive.": "You can be polite and close at the same time.",
    "Distance can make a relationship challenging.": "Being far apart can be tough on a relationship.",
    "It takes a considerable amount of effort.": "It takes a lot of effort.",
    "I'm still unsure about some things.": "I'm still not sure about some things.",
    "I think maybe it's because we haven't learned enough about each other's culture yet.": "Maybe it's because we don't know each other's culture well yet.",
    "I was getting increasingly unsure.": "I was getting more and more unsure.",
    "I struggle to express my feelings in English.": "It's hard for me to say how I feel in English.",
    "I want us to be compatible in the long run.": "I want us to be a good match in the long run.",
    "It's really sincere of you to tell me that.": "I really appreciate you telling me that."
  };
  const WRITTEN = {}; Object.keys(SPOKEN).forEach(k => { WRITTEN[usageKey(SPOKEN[k])] = k; });
  function spokenOf(en) { const k = Object.keys(SPOKEN).find(w => usageKey(w) === usageKey(en)); return k ? SPOKEN[k] : ''; }
  function writtenOf(en) { return WRITTEN[usageKey(en)] || ''; }
  function styleHtml(en, tag) {
    const t = tag === 'span' ? 'span' : 'div', w = writtenOf(en), sp = w ? '' : spokenOf(en);
    if (!w && !sp) return '';
    const other = w || sp;
    return '<' + t + ' class="style-line no-wt">' + (w ? '✉️ <b>DM・書き言葉なら</b>：' : '🗣 <b>話すときは</b>：') + esc(other) +
      ' <button type="button" class="icon-btn style-say" data-stylesay="' + esc(other) + '" aria-label="読み上げ">🔊</button>' +
      '<span class="style-note">' + (w ? '会話ではカードの言い方で。DMやメールなど書くときは、こちらのかための言い方も使える。' : 'この文は書き言葉寄りでかため。会話ではこちらが自然。') + '</span></' + t + '>';
  }
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.style-say'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); try { speak(b.getAttribute('data-stylesay'), 'en-US'); } catch (er) {}
  }, true);
  // 📖 文法のミニ解説（grammar-tips-data.js の型に当てはまるものを最大2つ）
  let grammarRe = null;
  function grammarFor(en) {
    const src = (typeof window !== 'undefined' && window.GRAMMAR_RULES) || null;
    if (!src || !en) return [];
    if (!grammarRe) grammarRe = src.map(r => { try { return [new RegExp(r[0], 'i'), r[1], r[2]]; } catch (e) { return null; } }).filter(Boolean);
    const s = ' ' + String(en).replace(/[’‘]/g, "'").toLowerCase() + ' ', out = [];
    for (const r of grammarRe) { if (r[0].test(s)) { out.push([r[1], r[2]]); if (out.length >= 2) break; } }
    return out;
  }
  function grammarHtml(en, tag) {
    const g = grammarFor(en); if (!g.length) return '';
    const t = tag === 'span' ? 'span' : 'div';
    return '<' + t + ' class="grammar-line no-wt">' + g.map(x => '<details><summary>📖 <b>文法</b>：' + esc(x[0]) + '</summary><div class="grammar-body">' + esc(x[1]) + '</div></details>').join('') + '</' + t + '>';
  }
  // 🔄 言いかえ・反対（swap-data.js の window.SWAP）。英文の中の言葉を自動で探す（最大3つ、文の順）
  const SWAP_GUARD = {
    'very': { after: /^\s+much\b/i },
    'really': { after: /^\s+(\w+ing|want|wanted|like|liked|love|loved|need|needed|appreciate|mean|meant|think|thought|hope|care|cared|miss|missed|enjoy|enjoyed|get|got|try|tried|know|knew|feel|felt|believe|wish)\b/i },   // really が動詞にかかるとき（so / very に変えられない）
    'kind of': { before: /\b(what|this|that|any|some|the|a|every|all|which|my|your|our|his|her|their)\s+$/i },
    'sort of': { before: /\b(what|this|that|any|some|the|a|every|all|which|my|your|our|his|her|their)\s+$/i },
    'a little': { after: /^\s+(bit|while|more|less|longer|\w+er)\b/i },
    'a bit': { after: /^\s+(of|more|less|longer|\w+er)\b/i },
    'a lot': { after: /^\s+of\b/i },
    'easy': { before: /take it\s+$/i },
    'new': { after: /^\s+year/i },
    'big': { after: /^\s+(fan|deal)\b/i },
    'want': { before: /\b(do|does|did|don't|didn't|doesn't)\s+(you|i|we|they|he|she)?\s*$/i },
    'honest': { before: /to be\s+$/i },
    'early': { after: /^\s+night/i },
    'safe': { before: /home\s+$/i },
    'often': { before: /more\s+$/i },
    'cold': { before: /the\s+$/i }
  };
  let swapKeys = null;
  function swapParse(str) { return String(str || '').split('|').filter(Boolean).map(x => { const i = x.indexOf('='); return i < 0 ? [x, ''] : [x.slice(0, i), x.slice(i + 1)]; }); }
  function swapFor(en) {
    const src = (typeof window !== 'undefined' && window.SWAP) || null;
    if (!src || !en) return [];
    if (!swapKeys) swapKeys = Object.keys(src).sort((a, b) => b.length - a.length).map(k => [k, new RegExp('(^|[^a-z\'])(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![a-z\'])', 'ig')]);
    const t = String(en).replace(/[’‘]/g, "'");
    if (swapKeys.some(([k]) => k === t.toLowerCase().replace(/[\s.!?,]+$/, '').trim())) return [];
    const hits = [], used = [];
    swapKeys.forEach(([k, re]) => {
      re.lastIndex = 0; let m;
      while ((m = re.exec(t))) {
        const st = m.index + m[1].length, ed = st + m[2].length, g = SWAP_GUARD[k];
        if (g && ((g.after && g.after.test(t.slice(ed))) || (g.before && g.before.test(t.slice(0, st))))) continue;
        if (used.some(u => st < u[1] && ed > u[0])) continue;
        used.push([st, ed]); hits.push({ k, st, ed, word: m[2], v: src[k] });
        break;
      }
    });
    return hits.sort((a, b) => a.st - b.st).slice(0, 3).map(h => {
      const repl = w => {
        let r = w, head = t.slice(0, h.st);
        if (/^[A-Z]/.test(h.word) && h.st === 0) r = r.charAt(0).toUpperCase() + r.slice(1);
        // a / an を入れ替えた言葉に合わせる（a great → an amazing）
        head = head.replace(/\b([Aa])(n?)(\s+)$/, (m0, a, n, sp) => a + (/^[aeiou]/i.test(r) ? 'n' : '') + sp);
        return head + r + t.slice(h.ed);
      };
      return { word: h.word, alt: swapParse(h.v[0]).map(a => [a[0], a[1], repl(a[0])]), opp: swapParse(h.v[1]), tip: h.v[2] || '' };
    }).filter(h => h.alt.length || h.opp.length);
  }
  function swapHtml(en, tag) {
    const hs = swapFor(en); if (!hs.length) return '';
    const t = tag === 'span' ? 'span' : 'div';
    return '<' + t + ' class="swap-line no-wt">🔄 <b>言いかえ・反対</b>' + hs.map(h =>
      '<span class="swap-row"><span class="swap-key">' + esc(h.word) + '</span>' +
      (h.alt.length ? '<span class="swap-alts">≒ ' + h.alt.map(a => '<button type="button" class="swap-chip" data-swap="' + esc(a[2]) + '">' + esc(a[0]) + (a[1] ? '<small>' + esc(a[1]) + '</small>' : '') + '</button>').join('') + '</span>' : '') +
      (h.opp.length ? '<span class="swap-opp">↔ 反対：' + h.opp.map(o => '<button type="button" class="swap-chip opp" data-swapword="' + esc(o[0]) + '" data-swapja="' + esc(o[1] || '') + '">' + esc(o[0]) + (o[1] ? '<small>' + esc(o[1]) + '</small>' : '') + '</button>').join('') + '</span>' : '') +
      (h.tip ? '<span class="swap-tip">💡 ' + esc(h.tip) + '</span>' : '') + '</span>').join('') +
      '<span class="swap-out" hidden></span></' + t + '>';
  }
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.swap-chip'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const box = b.closest('.swap-line'), out = box && box.querySelector('.swap-out');
    box.querySelectorAll('.swap-chip.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
    // 反対の言葉：その言葉を読み上げて、意味を出す
    if (b.hasAttribute('data-swapword')) {
      const w = b.getAttribute('data-swapword'), ja = b.getAttribute('data-swapja');
      if (out) { out.hidden = false; out.innerHTML = '🔊 <b>' + esc(w) + '</b>' + (ja ? '<span class="swap-outja">' + esc(ja) + '</span>' : '') + '<span class="swap-outex">例文：…</span>'; }
      try { speak(w, 'en-US'); } catch (er) {}
      // 例文：仲間の言葉のデータ → アプリの中の短い文 → 辞書APIの例文（訳は自動翻訳）
      swapExample(w).then(ex => {
        if (!out || out.textContent.indexOf(w) < 0) return;
        const el = out.querySelector('.swap-outex'); if (!el) return;
        el.innerHTML = ex ? '例：' + esc(ex.en) + ' <button type="button" class="icon-btn style-say" data-stylesay="' + esc(ex.en) + '" aria-label="例文を読み上げ">🔊</button>' + (ex.ja ? '<span class="swap-outja">' + esc(ex.ja) + (ex.auto ? ' <small>（自動翻訳）</small>' : '') + '</span>' : '') : '';
      });
      return;
    }
    // 言いかえ：入れ替えた文を読み上げて、その日本語訳も出す（自動翻訳・端末に保存）
    const sen = b.getAttribute('data-swap');
    if (out) { out.hidden = false; out.innerHTML = '🔊 ' + esc(sen) + '<span class="swap-outja">訳：…</span>'; }
    if (out && out.closest('.wt-ok')) { wtWrap(out); wtListen(); }
    try { speak(sen, 'en-US'); } catch (er) {}
    swapTranslate(sen).then(ja => {
      if (!out || out.textContent.indexOf(sen) < 0) return;
      const j = out.querySelector('.swap-outja'); if (j) j.innerHTML = ja ? '訳：' + esc(ja) + ' <small>（自動翻訳）</small>' : '訳：（翻訳できませんでした）';
    });
  }, true);
  // 訳の無い例文（.ex-autotr）は、画面に出たら自動翻訳で埋める（swapTranslate のキャッシュを使う）
  function fillAutoTr(root) {
    (root || document).querySelectorAll('.ex-autotr:not([data-done])').forEach(el => {
      el.setAttribute('data-done', '1');
      swapTranslate(el.getAttribute('data-autotr')).then(ja => { el.innerHTML = ja ? esc(ja) + ' <small style="opacity:0.7;">（自動翻訳）</small>' : ''; });
    });
  }
  if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
    const startObs = () => { new MutationObserver(() => { if (document.querySelector('.ex-autotr:not([data-done])')) fillAutoTr(); }).observe(document.body, { childList: true, subtree: true }); fillAutoTr(); };
    if (document.body) startObs(); else document.addEventListener('DOMContentLoaded', startObs);
  }
  const SWAP_EXKEY = 'english_app_swap_ex';
  async function swapExample(word) {
    const w = String(word || '').toLowerCase().trim();
    let c = {}; try { c = JSON.parse(localStorage.getItem(SWAP_EXKEY) || '{}'); } catch (e) {}
    if (c[w]) return c[w];
    let ex = null;
    try { await famLoad(); const f = famFor(w); const it = f && f.items.find(x => x.ex && x.w.toLowerCase() === w); if (it) ex = { en: it.ex, ja: it.exJa }; } catch (e) {}
    if (!ex) { const a = famAppExample(w, ''); if (a && a.ex) ex = { en: a.ex, ja: a.exJa }; }
    if (!ex && !/\s/.test(w)) {
      try {
        const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w));
        if (r.ok) {
          const d = await r.json(); let e1 = '';
          (d || []).some(en => (en.meanings || []).some(m => (m.definitions || []).some(df => { if (df.example && df.example.length < 90) { e1 = df.example; return true; } return false; })));
          if (e1) { const t = await translate(e1, 'en|ja'); ex = { en: e1.charAt(0).toUpperCase() + e1.slice(1), ja: t && t.ok ? t.text : '', auto: true }; }
        }
      } catch (e) {}
    }
    if (ex) { c[w] = ex; try { localStorage.setItem(SWAP_EXKEY, JSON.stringify(c)); } catch (e) {} }
    return ex;
  }
  const SWAP_TRKEY = 'english_app_swap_tr';
  async function swapTranslate(en) {
    let c = {}; try { c = JSON.parse(localStorage.getItem(SWAP_TRKEY) || '{}'); } catch (e) {}
    if (c[en]) return c[en];
    try {
      const r = await translate(en, 'en|ja'); const ja = r && r.ok ? r.text : '';
      if (ja) { const ks = Object.keys(c); if (ks.length > 400) delete c[ks[0]]; c[en] = ja; try { localStorage.setItem(SWAP_TRKEY, JSON.stringify(c)); } catch (e) {} }
      return ja;
    } catch (e) { return ''; }
  }
  function nuanceHtml(en, tag) {
    const t = nuanceFor(en);
    return styleHtml(en, tag) + (t ? '<' + (tag || 'div') + ' class="nuance-line no-wt">🔍 <b>ニュアンス</b>：' + esc(t) + '</' + (tag || 'div') + '>' : '') + swapHtml(en, tag) + grammarHtml(en, tag);
  }
  // el に「🎬 場面：…」を出す（無ければ隠す）。el が無ければ、anchor の直後に作る
  function renderUsage(target, en) {
    let el = target;
    if (el && !el.classList.contains('usage-line')) {
      const next = el.nextElementSibling;
      if (next && next.classList.contains('usage-line')) el = next;
      else { const d = document.createElement('div'); d.className = 'usage-line'; el.insertAdjacentElement('afterend', d); el = d; }
    }
    if (!el) return '';
    const u = usageFor(en);
    el.textContent = u ? '🎬 場面：' + u : '';
    el.style.display = u ? '' : 'none';
    return u;
  }

  function splitJa(ja) {
    const m = String(ja || '').match(/^(.*?)\s*（([^）]*)）\s*$/);
    if (m && m[1].trim()) return { main: m[1].trim(), note: m[2].trim() };
    return { main: String(ja || ''), note: '' };
  }

  function getPhrasesFor(selected) {
    const all = getAllPhrases();
    const rest = new Set(getStore().resting);
    if (selected === 'REST') return all.filter(p => rest.has(p[1]));
    if (selected === 'PIN') return pinPhrases();
    if (selected === 'PREMEET') return getPremeet();
    const act = all.filter(p => !rest.has(p[1]));
    if (selected === 'FAV') { const f = getStore().favorites; return act.filter(p => f.includes(p[1])); }
    if (selected === 'WEAK') return getWeakPhrases();
    if (selected === 'DUE') return getDuePhrases();
    if (selected === 'ALL' || !selected) return act;
    return act.filter(p => p[0] === selected);
  }

  /* ジャンル選択は2段階：①分類（GENRE_GROUPS）→ ②ジャンル。
     実際の値は今までどおり select（#genreSelect）が持つので、各ページの処理は変えなくてよい。
     ここに無いカテゴリは「その他」に入る。 */
  const GENRE_GROUPS = [
    { id: 'base', label: '🎯 全体・復習・マイ単語', cats: [] },
    { id: 'meet', label: '📅 会う前の練習', cats: ['会う直前・会ったときの一言', '会う前：再会・別れ際', '会う前：食事', '会う前：観光', '会う前：家で過ごす', '場面で言う（旧ロールプレイ）'] },
    { id: 'love', label: '💕 恋人・気持ちを伝える', cats: ['メッセージの一言（旧・手紙）', '恋人・パートナーへの思いやり', '愛情・絆を深める表現', 'would / could 恋人同士の会話', '気持ち・関係を伝える', '謝る・誤解をとく', '自分の経験・自分らしさ'] },
    { id: 'care', label: '🤝 寄り添う・話し合う', cats: ['共感する・寄り添う', '励ます・応援する', '不安・悩みを受け止める', '話し合い・意見の違い', '差別・人権・文化を話す'] },
    { id: 'talk', label: '💬 会話・雑談', cats: ['会話フレーズ', '実践フレーズ', '友達・カジュアル雑談', '短く言える版', 'else / tell you what', '音のつながり（リンキング）'] },
    { id: 'gram', label: '📖 文法・単語', cats: ['文法・表現パターン', '文法・文型', '構文暗唱・中学レベル', '構文暗唱・高校基礎', '単語 (単体)', '熟語 (イディオム)', '単語・熟語 (形容詞＋名詞)', '単語・熟語 (副詞＋動詞)', '語彙・コロケーション'] },
    { id: 'other', label: '📁 その他', cats: [] }
  ];
  // 💤 お休み（練習に出さない。あとで戻せる）
  function isResting(en) { return getStore().resting.includes(en); }
  function toggleResting(en) {
    const s = getStore();
    const i = s.resting.indexOf(en);
    if (i >= 0) s.resting.splice(i, 1); else s.resting.push(en);
    saveStore(s);
    return i < 0;
  }
  function setResting(list, on) {
    const s = getStore(), set = new Set(s.resting);
    (list || []).forEach(en => { if (on) set.add(en); else set.delete(en); });
    s.resting = Array.from(set);
    saveStore(s);
    return s.resting.length;
  }
  // 📌 ピン留め → 練習用の形 [カテゴリ, 英語, 日本語]
  function pinPhrases() {
    const all = getAllPhrases(), map = {};
    all.forEach(p => { map[p[1].toLowerCase()] = p; });
    return getPins().map(x => map[String(x.en).toLowerCase()] || ['📌 ピン留め', x.en, x.ja || '']);
  }
  // 📅 会う前セット：ピン留め ＋「会う直前・会ったときの一言」（お休み中は除く）
  function getPremeet() {
    const rest = new Set(getStore().resting), seen = new Set(), out = [];
    pinPhrases().concat(getAllPhrases().filter(p => p[0] === '会う直前・会ったときの一言' && !rest.has(p[1]))).forEach(p => {
      const k = p[1].toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(p); }
    });
    return out;
  }
  function genreEntries() {
    const rest = new Set(getStore().resting), all = getAllPhrases().filter(p => !rest.has(p[1])), count = {};
    all.forEach(p => { count[p[0]] = (count[p[0]] || 0) + 1; });
    const list = [
      { v: 'ALL', t: '✨ 全ジャンル（ランダム出題）', g: 'base' },
      { v: 'WEAK', t: '🎯 苦手フレーズのみ', g: 'base' },
      { v: 'DUE', t: '⏰ 復習の時期が来たフレーズ', g: 'base' },
      { v: 'FAV', t: '⭐ お気に入りフレーズのみ', g: 'base' },
      { v: 'REST', t: '💤 お休み中のフレーズ', g: 'base' },
      { v: 'PREMEET', t: '📅 会う前セット（ピン留め＋会う直前の一言）', g: 'meet' },
      { v: 'PIN', t: '📌 ピン留めしたフレーズ', g: 'meet' }
    ];
    Object.keys(count).forEach(c => {
      let g = c === CUSTOM_CAT ? 'base' : 'other';
      GENRE_GROUPS.forEach(gr => { if (gr.cats.includes(c)) g = gr.id; });
      list.push({ v: c, t: (c === CUSTOM_CAT ? '⭐ ' : '📁 ') + c, g });
    });
    // 分類の中は GENRE_GROUPS に書いた順に並べる
    const order = c => { for (const gr of GENRE_GROUPS) { const i = gr.cats.indexOf(c); if (i >= 0) return i; } return 999; };
    return list.sort((a, b) => a.g === b.g && a.g !== 'base' ? order(a.v) - order(b.v) : 0);
  }
  function groupSelectFor(select) {
    let gs = document.getElementById(select.id + 'Group');
    if (!gs) {
      gs = document.createElement('select');
      gs.id = select.id + 'Group';
      gs.className = 'genre-select-box genre-group-box';
      gs.setAttribute('aria-label', '出題の分類');
      select.parentNode.insertBefore(gs, select);
      gs.addEventListener('change', () => {
        fillGenreOptions(select, gs.value);
        select.value = select.options.length ? select.options[0].value : 'ALL';
        select.dispatchEvent(new Event('change'));
      });
    }
    return gs;
  }
  function fillGenreOptions(select, groupId) {
    select.innerHTML = '';
    (select._genres || []).filter(e => e.g === groupId).forEach(e => {
      const o = document.createElement('option'); o.value = e.v; o.textContent = e.t; select.appendChild(o);
    });
  }
  // ジャンルの値を指定して選ぶ（分類も合わせて切り替える）。change イベントは出さない
  function setGenre(select, value) {
    const e = (select._genres || []).find(x => x.v === value) || (select._genres || [])[0];
    if (!e) return;
    const gs = groupSelectFor(select);
    gs.value = e.g;
    fillGenreOptions(select, e.g);
    select.value = e.v;
  }
  function populateGenreSelect(select) {
    const params = new URLSearchParams(location.search);
    const prev = select.value;
    select._genres = genreEntries();
    const gs = groupSelectFor(select);
    gs.innerHTML = '';
    GENRE_GROUPS.forEach(gr => {
      const n = select._genres.filter(e => e.g === gr.id).length;
      if (!n) return;
      const o = document.createElement('option'); o.value = gr.id;
      o.textContent = gr.label;
      gs.appendChild(o);
    });
    // ?mode=weak / ?mode=due / ?genre=カテゴリ名 で開いたときの初期選択。再表示のときは今の選択を保つ
    const mode = params.get('mode');
    const want = prev || (mode === 'weak' ? 'WEAK' : mode === 'due' ? 'DUE' : params.get('genre')) || 'ALL';
    setGenre(select, select._genres.some(e => e.v === want) ? want : 'ALL');
  }

  // 選択が空（お気に入り0件など）なら全ジャンルに戻して知らせる
  function ensureNonEmpty(select) {
    if (getPhrasesFor(select.value).length > 0) return true;
    const msg = select.value === 'WEAK'
      ? '苦手フレーズはまだありません。クイズや発音チェックで間違えたフレーズがここに溜まります。'
      : select.value === 'DUE'
        ? '今日復習するフレーズはありません。練習したフレーズが、時間をおいてここに戻ってきます。'
      : select.value === 'FAV'
        ? 'お気に入りがまだありません。★を押して登録してください。'
      : select.value === 'PIN'
        ? 'ピン留めしたフレーズはまだありません。カード練習の 📍 を押すと、会う日に使いたいフレーズとしてここに集まります。'
      : select.value === 'REST'
        ? 'お休み中のフレーズはありません。練習中に💤を押すと、そのカードは練習に出なくなります。'
        : '該当するフレーズがありません。';
    alert(msg);
    setGenre(select, 'ALL');
    return getPhrasesFor('ALL').length > 0;
  }

  /* ---------- 音声合成 ---------- */
  let cachedVoices = [];
  function loadVoices() { if ('speechSynthesis' in window) cachedVoices = window.speechSynthesis.getVoices() || []; }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  // 🗣 声の選び方：端末にある声のうち「自然に聞こえる声」を優先する。
  //   iPhone は先頭に機械っぽい声やおもしろ声（Albert, Bells…）が来ることがあるので、名前で点数をつけて選ぶ。
  //   ⚙️ 設定で選んだ声（prefs.voiceEn / voiceEnB）があれば、それを使う
  const ODD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|princess|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
  const GOOD_VOICES = /\b(samantha|ava|allison|zoe|evan|nathan|joelle|susan|tom|alex|noelle|nicky|aaron|serena|daniel|kate|karen|moira|tessa|kyoko|o-ren|otoya|hattori)\b/i;
  function voiceScore(v, lang) {
    const name = v.name || '', vl = String(v.lang || '').replace('_', '-');
    let sc = 0;
    if (vl === lang) sc += 30; else if (vl.split('-')[0] === lang.split('-')[0]) sc += 10; else return -999;
    if (ODD_VOICES.test(name)) sc -= 200;
    if (/premium|プレミアム/i.test(name)) sc += 60;
    if (/enhanced|拡張|natural|neural|online|siri/i.test(name)) sc += 45;
    if (/google/i.test(name)) sc += 25;
    if (GOOD_VOICES.test(name)) sc += 20;
    if (/compact|eloquence/i.test(name) || /eloquence|compact/i.test(v.voiceURI || '')) sc -= 40;
    if (v.localService === false) sc += 5;   // ネットの声（Google・Microsoft Natural など）は自然なことが多い
    return sc;
  }
  // その言語の声を「自然な順」に並べる（⚙️ 設定の一覧にも使う）
  function rankedVoices(lang) {
    if (!cachedVoices.length) loadVoices();
    return cachedVoices.map(v => ({ v, sc: voiceScore(v, lang) })).filter(x => x.sc > -500).sort((a, b) => b.sc - a.sc).map(x => x.v);
  }
  function voiceByName(name, lang) { return name ? cachedVoices.find(v => v.name === name && String(v.lang).replace('_', '-').split('-')[0] === lang.split('-')[0]) : null; }
  function pickVoice(lang) {
    if (!cachedVoices.length) loadVoices();
    if (/^en/.test(lang)) { const c = voiceByName(getPrefs().voiceEn, lang); if (c) return c; }
    return rankedVoices(lang)[0] || null;
  }
  function speak(text, lang, rate, who) {
    if (!('speechSynthesis' in window) || !text) return;
    const synth = window.speechSynthesis;
    if (!cachedVoices.length) loadVoices();
    const go = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'en-US';
      u.rate = rate || 1.0;
      const v = who ? voiceFor(u.lang, who) : pickVoice(u.lang);
      if (v) u.voice = v;
      if (who === 'A') u.pitch = 0.9; else if (who === 'B') u.pitch = 1.2;
      // 選んだ声（ネット経由の Google の声など）が鳴らない端末があるので、
      // 1.5秒たっても始まらない・エラーになったときは、端末の標準の声で読み直す
      let started = false, retried = false;
      const retry = () => {
        if (started || retried) return; retried = true;
        try { synth.cancel(); } catch (e) {}
        setTimeout(() => { const u2 = new SpeechSynthesisUtterance(text); u2.lang = u.lang; u2.rate = u.rate; u2.pitch = u.pitch; try { synth.resume(); } catch (e) {} synth.speak(u2); }, 120);
      };
      u.onstart = () => { started = true; };
      u.onerror = e => { if (!e || !/interrupted|canceled/.test(e.error || '')) retry(); };
      try { synth.resume(); } catch (e) {}
      synth.speak(u);
      setTimeout(retry, 1500);
    };
    // 再生中に cancel → すぐ speak すると、Chrome / Safari で新しい音声が捨てられることがあるので少し待つ
    // （以前は待ってから読んでいたが、タップから時間がたつと Android で鳴らないことがあるので、すぐ読む。捨てられたら上の読み直しが働く）
    if (synth.speaking || synth.pending) { try { synth.cancel(); } catch (e) {} }
    go();
  }
  // 読み終わったら onEnd を呼ぶ読み上げ（🎧 聞き流し用）。読み上げが使えないときは時間で次へ進める
  // 💬 会話の読み上げ：B は別の声（無ければ声の高さ）で読む。A は少し低め
  function voiceFor(lang, who) {
    const base = pickVoice(lang);
    if (who !== 'B') return base;
    if (/^en/.test(lang)) { const c = voiceByName(getPrefs().voiceEnB, lang); if (c) return c; }
    // B は A と違う声（自然な順で、A の次の声）。同じ地域の声を優先
    const alts = rankedVoices(lang).filter(v => !base || v.name !== base.name);
    return alts.find(v => String(v.lang).replace('_', '-') === lang && voiceScore(v, lang) > 0) || alts.find(v => voiceScore(v, lang) > 0) || alts[0] || base;
  }
  function speakThen(text, lang, rate, onEnd, who) {
    let called = false;
    const fin = () => { if (called) return; called = true; clearTimeout(guard); if (onEnd) onEnd(); };
    // 端末によって onend が来ないことがあるので、文字数から長めの時間で保険をかける
    const guard = setTimeout(fin, 2500 + String(text || '').length * 180 / (rate || 1));
    if (!('speechSynthesis' in window) || !text) { setTimeout(fin, 300); return; }
    const synth = window.speechSynthesis;
    if (!cachedVoices.length) loadVoices();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-US'; u.rate = rate || 1.0;
    const v = who ? voiceFor(u.lang, who) : pickVoice(u.lang); if (v) u.voice = v;
    if (who === 'A') u.pitch = 0.9; else if (who === 'B') u.pitch = 1.2;
    u.onend = fin; u.onerror = fin;
    try { synth.resume(); } catch (e) {}
    synth.speak(u);
  }
  // iPhone の Safari は「最初の読み上げ」が画面タップの中で起きないと、その後のタイマーからの読み上げを出さない。
  // 最初のタップで無音の読み上げを1回して、読み上げを使える状態にしておく
  (function unlockSpeech() {
    if (!('speechSynthesis' in window)) return;
    let done = false;
    const unlock = () => {
      if (done) return; done = true;
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); } catch (e) {}
      ['touchend', 'click', 'keydown'].forEach(ev => document.removeEventListener(ev, unlock, true));
    };
    ['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, true));
  })();

  /* ---------- 音声認識 ---------- */
  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognitionSupported = !!SpeechRecognitionCtor;
  // ホーム画面から開いたアプリ表示（standalone）かどうか。iPhone はこの表示だと音声認識が使えないことがある
  const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);

  const RECOG_ERRORS = {
    'not-allowed': 'マイクの使用が許可されていません。ブラウザの設定でマイクを許可してください。',
    'service-not-allowed': 'このブラウザ／アプリでは音声認識を使えません。SafariやChromeで開いてください。',
    'no-speech': '声が聞き取れませんでした。もう一度、マイクに近づいて話してみてください。',
    'audio-capture': 'マイクが見つかりません。接続や設定を確認してください。',
    'network': '音声認識サービスに接続できません。通信状況を確認してください。',
    'language-not-supported': 'この言語の音声認識に対応していません。'
  };

  // opts: { lang, onInterim(text), onFinal(alternatives[]), onError(message), onState(isListening) }
  function createRecognizer(opts) {
    if (!recognitionSupported) return null;
    const rec = new SpeechRecognitionCtor();
    rec.lang = opts.lang || 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 3;
    let listening = false, segments = [], errorCode = null;

    rec.onstart = () => { listening = true; opts.onState && opts.onState(true); };
    rec.onresult = (e) => {
      let interim = '';
      segments = [];
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        const alts = [];
        for (let k = 0; k < r.length; k++) alts.push(r[k].transcript.trim());
        segments.push({ alts, final: r.isFinal });
        if (!r.isFinal) interim += r[0].transcript;
      }
      const shown = segments.map(s => s.alts[0]).join(' ').trim();
      opts.onInterim && opts.onInterim(shown || interim.trim());
    };
    rec.onerror = (e) => { errorCode = e.error; };
    rec.onend = () => {
      listening = false;
      opts.onState && opts.onState(false);
      if (errorCode && errorCode !== 'aborted') {
        opts.onError && opts.onError(RECOG_ERRORS[errorCode] || ('音声認識エラー: ' + errorCode));
      } else if (!errorCode) {
        const text = segments.map(s => s.alts[0]).join(' ').trim();
        if (!text) { opts.onError && opts.onError(RECOG_ERRORS['no-speech']); return; }
        const n = Math.max.apply(null, segments.map(s => s.alts.length));
        const alts = [];
        for (let k = 0; k < n; k++) alts.push(segments.map(s => s.alts[k] || s.alts[0]).join(' ').trim());
        opts.onFinal && opts.onFinal(alts);
      }
      errorCode = null;
    };

    return {
      get listening() { return listening; },
      setLang(l) { rec.lang = l; },
      start() {
        segments = []; errorCode = null;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel(); // お手本音声を拾わないように
        try { rec.start(); } catch (e) { opts.onError && opts.onError('音声認識を開始できませんでした。少し待ってからもう一度お試しください。'); }
      },
      stop() { try { rec.stop(); } catch (e) {} },
      abort() { try { rec.abort(); } catch (e) {} }
    };
  }

  /* ---------- 発音スコア ---------- */
  const CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is',
    "let's": 'let us', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will',
    "i'd": 'i would', "you'd": 'you would', "we'd": 'we would', "they'd": 'they would',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not',
    "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "couldn't": 'could not', "wouldn't": 'would not', "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not'
  };
  function tokenize(s) {
    s = String(s || '').toLowerCase().replace(/[’‘`]/g, "'");
    s = s.replace(/[a-z]+'[a-z]+/g, w => CONTRACTIONS[w] || w).replace(/\bcannot\b/g, 'can not');
    s = s.replace(/'/g, '').replace(/[^a-z0-9\s]/g, ' ');
    return s.split(/\s+/).filter(Boolean);
  }
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function wordSim(a, b) { return a === b ? 1 : 1 - levenshtein(a, b) / Math.max(a.length, b.length); }

  // 単語単位で照合。戻り値: { score(0-100), words:[{text, status:'ok'|'close'|'miss'}] }
  function compareText(reference, spoken) {
    const refDisplay = String(reference || '').trim().split(/\s+/).filter(Boolean);
    const R = [], owner = [];
    refDisplay.forEach((w, k) => tokenize(w).forEach(t => { R.push(t); owner.push(k); }));
    const H = tokenize(spoken);
    const m = R.length, n = H.length;
    if (!m) return { score: 0, words: [] };
    const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) d[i][0] = i;
    for (let j = 1; j <= n; j++) d[0][j] = j;
    const subCost = (i, j) => { const s = wordSim(R[i - 1], H[j - 1]); return s >= 0.7 ? 1 - s : 1; };
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + subCost(i, j));
      }
    }
    const status = new Array(m).fill('miss');
    let i = m, j = n;
    while (i > 0 && j > 0) {
      const c = subCost(i, j);
      if (Math.abs(d[i][j] - (d[i - 1][j - 1] + c)) < 1e-9) {
        status[i - 1] = c === 0 ? 'ok' : (c < 1 ? 'close' : 'miss');
        i--; j--;
      } else if (Math.abs(d[i][j] - (d[i - 1][j] + 1)) < 1e-9) { i--; }
      else { j--; }
    }
    const score = Math.max(0, Math.round((1 - d[m][n] / Math.max(m, n)) * 100));
    // 表示用の単語（"Don't" など）ごとに、展開後トークンの判定を集約（miss > close > ok）
    const rank = { ok: 0, close: 1, miss: 2 };
    const words = refDisplay.map((text, k) => {
      let worst = 'ok', any = false;
      owner.forEach((o, idx) => { if (o === k) { any = true; if (rank[status[idx]] > rank[worst]) worst = status[idx]; } });
      return { text, status: any ? worst : 'ok' };
    });
    return { score, words };
  }
  // 複数候補のうち最も一致度が高いものを採用
  function bestMatch(reference, alternatives) {
    let best = null;
    alternatives.forEach(a => {
      const r = compareText(reference, a);
      if (!best || r.score > best.score) best = Object.assign(r, { text: a });
    });
    return best;
  }

  /* ---------- バックアップ（書き出し・読み込み） ---------- */
  function buildBackup() {
    return {
      app: BACKUP_APP_ID,
      version: 9,   // v6: 英語日記に翻訳の参考(ref)を追加 / v7: DMノート(dmNotes)を追加 / v8: お題で話す(talks)を追加 / v9: 型練習の記録(patterns)を追加
      exportedAt: new Date().toISOString(),
      data: getStoreRaw(),
      customPhrases: getCustomPhrases(),
      talkLog: getTalkLog(),
      pins: getPins(),
      keepsakes: getKeepsakes(),
      lists: getLists(),
      plan: getPlan(),
      profile: getProfile(),
      letters: getLetters(),
      diary: getDiary(),
      meetings: getMeetings(),
      nihongo: getNihongo(),
      roadmap: getRoadmap(),
      dmNotes: getDmNotes(),
      talks: getTalks(),
      patterns: getPatStats()
    };
  }
  function downloadBackup() {
    const json = JSON.stringify(buildBackup(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'english-app-backup-' + dateKey().replace(/-/g, '') + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function sanitizeCustom(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(p => {
      if (!Array.isArray(p) || typeof p[1] !== 'string' || typeof p[2] !== 'string') return;
      const en = p[1].trim(), ja = p[2].trim();
      if (!en || !ja || seen.has(en.toLowerCase())) return;
      seen.add(en.toLowerCase());
      out.push([CUSTOM_CAT, en, ja, typeof p[3] === 'string' ? p[3].trim() : '']);
    });
    return out;
  }
  function mergeSrs(a, b) {
    const out = Object.assign({}, a);
    Object.keys(b || {}).forEach(k => { if (!out[k] || b[k].box > out[k].box || (b[k].box === out[k].box && b[k].due > out[k].due)) out[k] = b[k]; });
    return out;
  }
  function maxMerge(a, b) {
    const out = Object.assign({}, a);
    Object.keys(b || {}).forEach(k => { out[k] = Math.max(Number(out[k]) || 0, Number(b[k]) || 0); });
    return out;
  }

  // mode: 'merge'（今のデータを残して統合）/ 'replace'（バックアップの内容で置き換え）
  function importBackup(text, mode) {
    let obj;
    try { obj = JSON.parse(text); } catch (e) { throw new Error('JSONファイルとして読み込めませんでした。'); }
    if (obj && obj.app === BACKUP_APP_ID && obj.type === 'renames') return { renames: importRenames(obj) };
    if (!obj || obj.app !== BACKUP_APP_ID || typeof obj.data !== 'object') {
      throw new Error('このアプリのバックアップファイルではありません。');
    }
    // 追加用ファイル（Claudeが作った表現・DMの取り込みなど）は、置き換えると今のデータが消えるので統合だけにする
    if (obj.partial && mode === 'replace') {
      throw new Error('このファイルは「追加用」です。「統合」で読み込んでください（置き換えると今のデータが消えます）。');
    }
    const inc = normalizeStore(obj.data);
    if (renames && renames.st === 'done') renameInto(inc, renames.items);   // 前の英文の記録が入った古いバックアップ
    const incCustom = sanitizeCustom(obj.customPhrases);
    const incTalk = sanitizeTalk(obj.talkLog);
    const incPins = sanitizePins(obj.pins), incKeeps = sanitizeKeeps(obj.keepsakes), incLists = sanitizeLists(obj.lists), incPlan = sanitizePlan(obj.plan);
    const incProfile = sanitizeProfile(obj.profile), incLetters = sanitizeLetters(obj.letters), incDiary = sanitizeDiary(obj.diary), incMeet = sanitizeMeetings(obj.meetings), incNi = sanitizeNihongo(obj.nihongo);
    const hasRoad = obj.roadmap && typeof obj.roadmap === 'object';   // v4以前のバックアップには無いので、今の進捗をそのまま残す
    const incRoad = sanitizeRoadmap(obj.roadmap);
    const hasDm = Array.isArray(obj.dmNotes);   // v6以前のバックアップには無いので、今のDMノートをそのまま残す
    const incDm = sanitizeDmNotes(obj.dmNotes);
    const hasTalks = Array.isArray(obj.talks);   // v7以前には無いので、今の記録をそのまま残す
    const incTalks = sanitizeTalks(obj.talks);
    const hasPat = obj.patterns && typeof obj.patterns === 'object';   // v8以前には無いので、今の記録をそのまま残す
    const incPat = sanitizePatStats(obj.patterns);
    let store, custom, talk, pins, keeps, lists, plan, profile, letters, diary, meetings, nihongo, road, dm, talks, patStats;
    if (mode === 'replace') {
      store = inc; custom = incCustom; talk = incTalk;
      pins = incPins; keeps = incKeeps; lists = incLists; plan = incPlan;
      profile = incProfile; letters = incLetters; diary = incDiary; meetings = incMeet; nihongo = incNi;
      road = hasRoad ? incRoad : getRoadmap();
      dm = hasDm ? incDm : getDmNotes();
      talks = hasTalks ? incTalks : getTalks();
      patStats = hasPat ? incPat : getPatStats();
    } else {
      const cur = getStoreRaw();
      store = {
        studied: Array.from(new Set(cur.studied.concat(inc.studied))),
        favorites: Array.from(new Set(cur.favorites.concat(inc.favorites))),
        resting: Array.from(new Set(cur.resting.concat(inc.resting))),
        history: Object.assign({}, cur.history, inc.history),
        quizStats: {
          correct: Math.max(cur.quizStats.correct, inc.quizStats.correct),
          total: Math.max(cur.quizStats.total, inc.quizStats.total)
        },
        speakCount: Math.max(cur.speakCount, inc.speakCount),
        weaknesses: maxMerge(cur.weaknesses, inc.weaknesses),
        weakPhrases: maxMerge(cur.weakPhrases, inc.weakPhrases),
        srs: mergeSrs(cur.srs, inc.srs),
        jaEdits: Object.assign({}, inc.jaEdits, cur.jaEdits),
        quotes: cur.quotes.concat(inc.quotes.filter(q => !cur.quotes.some(x => x.en === q.en))),
        listenFav: cur.listenFav.concat(inc.listenFav.filter(q => !cur.listenFav.some(x => x.en === q.en))),
        llFav: Array.from(new Set(cur.llFav.concat(inc.llFav)))
      };
      const curCustom = getCustomPhrases();
      // 補足の書き換え用ファイル（updateCustom: true）は、同じ英文の日本語・タグを新しい内容で上書きする
      if (obj.partial && obj.updateCustom) incCustom.forEach(ic => {
        const m = curCustom.find(c => c[1].toLowerCase() === ic[1].toLowerCase());
        if (m) { m[2] = ic[2]; if (ic[3]) m[3] = ic[3]; }
      });
      custom = sanitizeCustom(curCustom.concat(incCustom));
      talk = sanitizeTalk(getTalkLog().concat(incTalk));
      // ピンは使えた記録(used)を統合
      const curPins = getPins();
      incPins.forEach(ip => {
        const m = curPins.find(c => c.en.toLowerCase() === ip.en.toLowerCase());
        if (m) m.used = Array.from(new Set(m.used.concat(ip.used))).sort((a, b) => a - b); else curPins.push(ip);
      });
      pins = sanitizePins(curPins);
      keeps = sanitizeKeeps(getKeepsakes().concat(incKeeps));
      const curLists = getLists();
      lists = sanitizeLists({ say: curLists.say.concat(incLists.say), ask: curLists.ask.concat(incLists.ask) });
      plan = getPlan() || incPlan;
      const curP = getProfile();
      profile = { partnerName: curP.partnerName || incProfile.partnerName, myName: curP.myName || incProfile.myName };
      letters = sanitizeLetters(getLetters().concat(incLetters));
      diary = sanitizeDiary(getDiary().concat(incDiary));
      meetings = sanitizeMeetings(getMeetings().concat(incMeet));
      nihongo = sanitizeNihongo({ learned: getNihongo().learned.concat(incNi.learned) });
      road = mergeRoadmap(getRoadmap(), incRoad);
      dm = sanitizeDmNotes(getDmNotes().concat(incDm));
      talks = sanitizeTalks(getTalks().concat(incTalks));
      patStats = mergePatStats(getPatStats(), incPat);
    }
    const okAll = saveStoreRaw(renames && renames.st === 'done' ? oneStudied(store, renames.items) : store) && saveCustomPhrases(custom) && saveTalkLog(talk) && savePins(pins) && saveKeepsakes(keeps) && saveLists(lists) && (plan ? savePlan(plan) : (clearPlan(), true)) && saveProfile(profile) && saveLetters(letters) && saveDiary(diary) && saveMeetings(meetings) && saveNihongo(nihongo) && saveRoadmap(road) && saveDmNotes(dm) && saveTalks(talks) && savePatStats(patStats);
    if (!okAll) throw new Error('保存に失敗しました。ブラウザの保存領域を確認してください。');
    return { custom: custom.length, studied: getStore().studied.length, favorites: getStore().favorites.length, talk: talk.length, pins: pins.length, keeps: keeps.length, diary: diary.length, letters: letters.length, dm: dm.length, talks: talks.length };
  }


  /* ---------- 設定（端末ごと・バックアップ対象外） ---------- */
  const KEY_PREFS = 'english_app_prefs';
  const DEFAULT_PREFS = { speakMine: true, speakPartner: false, kana: true, autoSpeak: true, drillSecs: 3, quizMode: 'quiz', drillCount: 10 };
  function getPrefs() {
    try { return Object.assign({}, DEFAULT_PREFS, JSON.parse(safeGet(KEY_PREFS)) || {}); } catch (e) { return Object.assign({}, DEFAULT_PREFS); }
  }
  function setPref(key, val) { const p = getPrefs(); p[key] = val; safeSet(KEY_PREFS, JSON.stringify(p)); }
  // 答えを出したときなどの「自動の読み上げ」。設定（ホーム ⚙️）でオフにできる。🔊ボタンでの再生は対象外
  function autoSpeak(text, lang, rate) { if (getPrefs().autoSpeak !== false) speak(text, lang, rate); }

  /* ---------- マイ単語・復習への追加 ---------- */
  function hasPhrase(en) {
    const k = String(en).trim().toLowerCase();
    return getAllPhrases().some(p => p[1].toLowerCase() === k);
  }
  // マイ単語に追加。すでにある場合は added:false
  // マイ単語の日本語（補足）を書き換える。無ければ追加（内蔵カードの補足を直すときは、同じ英文のマイ単語で上書きする）
  function updateCustomPhrase(en, ja, example) {
    en = String(en || '').trim(); ja = String(ja || '').trim();
    if (!en || !ja) return false;
    const list = getCustomPhrases();
    const i = list.findIndex(p => p[1].toLowerCase() === en.toLowerCase());
    if (i >= 0) { list[i][2] = ja; if (example != null) list[i][3] = String(example).trim(); }
    else list.unshift([CUSTOM_CAT, en, ja, example ? String(example).trim() : '']);
    return saveCustomPhrases(list);
  }
  // 日本語と補足を「日本語（補足）」の形にまとめる。補足の中のカッコは半角にして、表示が崩れないようにする
  function joinJa(main, note) {
    main = String(main || '').trim(); note = String(note || '').trim().replace(/（/g, '(').replace(/）/g, ')');
    return note ? main + '（' + note + '）' : main;
  }
  function addCustomPhrase(en, ja, example) {
    en = String(en || '').trim(); ja = String(ja || '').trim();
    if (!en || !ja) return { added: false, reason: 'empty' };
    if (hasPhrase(en)) return { added: false, reason: 'exists' };
    const list = getCustomPhrases();
    list.unshift([CUSTOM_CAT, en, ja, example ? String(example).trim() : '']);
    return saveCustomPhrases(list) ? { added: true } : { added: false, reason: 'storage' };
  }
  // 苦手（要復習）に登録。フレーズ集に無ければマイ単語にも追加する
  function addToReview(en, ja) {
    const r = addCustomPhrase(en, ja);
    if (!r.added && r.reason !== 'exists') return r;
    const s = getStore();
    const key = getAllPhrases().find(p => p[1].toLowerCase() === String(en).trim().toLowerCase());
    if (!key) return { added: false, reason: 'notfound' };
    s.weakPhrases[key[1]] = Math.max(s.weakPhrases[key[1]] || 0, 1);
    s.srs[key[1]] = { box: 0, due: dateKey() };
    saveStore(s);
    return { added: true, newCustom: r.added };
  }

  /* ---------- 会話ログ ---------- */
  const KEY_TALK = 'english_app_talk_log';
  const TALK_MAX = 1000;
  function sanitizeTalk(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(e => {
      if (!e || typeof e !== 'object') return;
      const t = Number(e.t), en = typeof e.en === 'string' ? e.en.trim() : '', ja = typeof e.ja === 'string' ? e.ja.trim() : '';
      if (!isFinite(t) || (e.who !== 'me' && e.who !== 'partner') || !en || !ja) return;
      const k = t + '|' + e.who + '|' + en;
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ t, who: e.who, en, ja });
    });
    out.sort((a, b) => a.t - b.t);
    return out.slice(-TALK_MAX);
  }
  function getTalkLog() { try { return sanitizeTalk(JSON.parse(safeGet(KEY_TALK))); } catch (e) { return []; } }
  function saveTalkLog(list) { return safeSet(KEY_TALK, JSON.stringify(sanitizeTalk(list))); }
  // who: 'me'（自分の日本語→英訳）/ 'partner'（相手の英語→日本語訳）
  function addTalkEntry(who, en, ja) {
    const entry = { t: Date.now(), who, en: String(en).trim(), ja: String(ja).trim() };
    const list = getTalkLog();
    list.push(entry);
    saveTalkLog(list);
    const s = getStore(); touchToday(s); saveStore(s);   // 会話も学習カレンダー・連続日数に反映
    return entry;
  }

  /* ---------- カタカナ発音ヒント（目安） ---------- */
  const KANA = {
    affection: 'アフェクション', intimacy: 'インティマシー', devotion: 'ディヴォウション', comfort: 'カンフォート', comfortable: 'カンフタブル',
    cherish: 'チェリッシュ', trust: 'トラスト', passion: 'パッション', warmth: 'ウォームス', grateful: 'グレイトフル', thankful: 'サンクフル',
    appreciate: 'アプリーシエイト', thoughtful: 'ソートフル', admire: 'アドマイア', anxious: 'アンクシャス', honestly: 'アネストリー', honest: 'アネスト',
    swamped: 'スワンプト', vent: 'ヴェント', support: 'サポート', anniversary: 'アニヴァーサリー', congrats: 'コングラッツ', celebrate: 'セレブレイト',
    ordinary: 'オーディネリー', special: 'スペシャル', safest: 'セイフェスト', safe: 'セイフ', hilarious: 'ヒレアリアス', sincerely: 'シンセアリー',
    deeply: 'ディープリー', regret: 'リグレット', recommend: 'レコメンド', opportunity: 'アパチューニティ', golden: 'ゴウルデン',
    difficult: 'ディフィカルト', decision: 'ディシジョン', license: 'ライセンス', renew: 'リニュー', overtime: 'オウヴァタイム', coworkers: 'コウワーカーズ',
    favorites: 'フェイヴァリッツ', favorite: 'フェイヴァリット', carry: 'キャリー', yourself: 'ユアセルフ', 
    relax: 'リラックス', cozy: 'コウジー', café: 'キャフェイ', cafe: 'キャフェイ', weekend: 'ウィークエンド', tonight: 'トゥナイト',
    together: 'トゥゲザー', through: 'スルー', thought: 'ソート', thinking: 'シンキング', worried: 'ワーリド', worry: 'ワーリー', anything: 'エニシング',
    everything: 'エヴリシング', amazing: 'アメイジング', proud: 'プラウド', dreams: 'ドリームズ', morning: 'モーニング',
    apart: 'アパート', hurt: 'ハート', argue: 'アーギュー', understand: 'アンダスタンド', relationship: 'リレイションシップ', matters: 'マタァズ',
    feelings: 'フィーリングズ', wish: 'ウィッシュ', thanks: 'サンクス', whatever: 'ワットエヴァー', happen: 'ハプン',
    reply: 'リプライ', totally: 'トウタリー', 
    clearly: 'クリアリー', cuddle: 'カドゥル', forward: 'フォーワード',
    someone: 'サムワン', beautiful: 'ビューティフル', definitely: 'デフィニットリー', actually: 'アクチュアリー',
    probably: 'プロバブリー', really: 'リアリー', important: 'インポータント', remember: 'リメンバー', surprise: 'サプライズ', exciting: 'イクサイティング',
    awesome: 'オーサム', gorgeous: 'ゴージャス', lonely: 'ロウンリー', worth: 'ワース', world: 'ワールド',
    thoroughly: 'サラリー', schedule: 'スケジュール', vacation: 'ヴェイケイション', birthday: 'バースデイ', either: 'イーザー', rather: 'ラザー',
    answer: 'アンサー', listen: 'リスン', whole: 'ホウル', enough: 'イナフ', laugh: 'ラフ', daughter: 'ドーター', nervous: 'ナーヴァス',
    stress: 'ストレス', stressed: 'ストレスト', exhausted: 'イグゾースティド', overwhelmed: 'オウヴァウェルムド', upset: 'アプセット', disappointed: 'ディサポインティド',
    misunderstanding: 'ミスアンダスタンディング', apologize: 'アパロジャイズ', forgive: 'フォーギヴ', 
    fiancé: 'フィーアンセイ', cuddling: 'カドゥリング',
    "should've": 'シュダヴ', "shouldn't": 'シュドゥント', "could've": 'クダヴ', "would've": 'ウダヴ', "must've": 'マスタヴ', 
    adore: 'アドー', treasure: 'トレジャー', pressure: 'プレッシャー', patient: 'ペイシェント',
    dessert: 'ディザート', souvenir: 'スーヴェニア', souvenirs: 'スーヴェニアズ', delicious: 'ディリシャス', stuffed: 'スタッフト', incredible: 'インクレディブル',
    spicy: 'スパイシー', blanket: 'ブランケット', takeout: 'テイクアウト', dishes: 'ディッシュィズ', view: 'ヴュー', photo: 'フォウトウ', picture: 'ピクチャー',
    lovely: 'ラヴリー', order: 'オーダー', mood: 'ムード', allergic: 'アラージック', relaxing: 'リラクシング', building: 'ビルディング', station: 'ステイション',
    always: 'オールウェイズ', dinner: 'ディナー', bill: 'ビル', split: 'スプリット', cheers: 'チアーズ', toast: 'トウスト', recommends: 'レコメンズ',
    starving: 'スターヴィング', hungry: 'ハングリー', knife: 'ナイフ', knives: 'ナイヴズ', onions: 'アニオンズ', drawer: 'ドローア', careful: 'ケアフル',
    matching: 'マッチング', lemonade: 'レモネイド', pasta: 'パースタ', mild: 'マイルド', directions: 'ディレクションズ', across: 'アクロス', blocks: 'ブロックス',
    presentation: 'プレゼンテイション', restaurants: 'レストランツ', restaurant: 'レストラント', cafes: 'キャフェイズ', breaks: 'ブレイクス', luck: 'ラック', cheering: 'チアリング',
    available: 'アヴェイラブル', convenient: 'コンヴィーニエント', exactly: 'イグザクトリ', certainly: 'サートゥンリー', fortunate: 'フォーチュネット', lucky: 'ラッキー',
    assignments: 'アサインメンツ', assignment: 'アサインメント', otherwise: 'アザーワイズ'
  };
  // 英文に含まれる難しめの単語 → [単語, カタカナ] の配列
  function kanaHints(text) {
    const seen = new Set(), out = [];
    String(text || '').toLowerCase().replace(/[’‘]/g, "'").split(/[^a-zé']+/).forEach(w => {
      w = w.replace(/^'+|'+$/g, '');
      if (KANA[w] && !seen.has(w)) { seen.add(w); out.push([w, KANA[w]]); }
    });
    return out;
  }
  /* ---------- 🔤 英文まるごとのカタカナ読み（kana-data.js の KANA_DICT ＝ CMU 発音辞書から自動作成） ----------
     ・単語ごとのカタカナ ＋ 弱く読む語（to / and / of など）＋ 音のつながり（子音で終わる語 ＋ 母音で始まる語）
     ・辞書にない語は英語のまま。あくまで「目安」 */
  const KANA_WEAK = { a: 'ア', an: 'アン', the: 'ザ', to: 'トゥ', of: 'アヴ', and: 'アン', or: 'オア', for: 'フォー', your: 'ユア', you: 'ユー', at: 'アット', can: 'キャン', are: 'アー', was: 'ワズ', is: 'イズ', i: 'アイ', am: 'アム', as: 'アズ', but: 'バット', from: 'フラム', them: 'ゼム', her: 'ハー', him: 'ヒム', some: 'サム', just: 'ジャスト' };
  const KANA_EXTRA = { french: 'フレンチ', schedules: 'スケジュールズ', changing: 'チェインジング', jobs: 'ジャブズ', ken: 'ケン', ramen: 'ラーメン', onsen: 'オンセン', sushi: 'スーシ', kawaii: 'カワイイ', natto: 'ナットウ', osechi: 'オセチ', hakone: 'ハコネ', shibuya: 'シブヤ', osaka: 'オーサカ', tokyo: 'トウキョウ', kyoto: 'キョウト', ghibli: 'ジブリ', emoji: 'イモウジ', beanie: 'ビーニー', overthink: 'オウヴァースィンク', overthinking: 'オウヴァースィンキング', stomachache: 'スタマケイク', dont: 'ドウント', didnt: 'ディドゥント', thats: 'ザッツ', youre: 'ユア', ive: 'アイヴ', im: 'アイム', cant: 'キャント', wasnt: 'ワズント', isnt: 'イズント', heyy: 'ヘイ', aww: 'アウ', okay: 'オウケイ', ok: 'オウケイ', btw: 'ビーティーダブリュー', february: 'フェブルエリー', news: 'ヌーズ' };
  const KANA_ROW = { ク: 'k', グ: 'g', ス: 's', ズ: 'z', ト: 't', ド: 'd', プ: 'p', ブ: 'b', フ: 'f', ヴ: 'v', ム: 'm', ル: 'l', ン: 'n' };
  const KANA_GRID = { k: 'カキクケコ', g: 'ガギグゲゴ', s: ['サ', 'スィ', 'ス', 'セ', 'ソ'], z: ['ザ', 'ズィ', 'ズ', 'ゼ', 'ゾ'], t: ['タ', 'ティ', 'トゥ', 'テ', 'ト'], d: ['ダ', 'ディ', 'ドゥ', 'デ', 'ド'], r: 'ラリルレロ', p: 'パピプペポ', b: 'バビブベボ', f: ['ファ', 'フィ', 'フ', 'フェ', 'フォ'], v: ['ヴァ', 'ヴィ', 'ヴ', 'ヴェ', 'ヴォ'], m: 'マミムメモ', l: 'ラリルレロ', n: 'ナニヌネノ' };
  function kanaWord(w) {
    const k = w.toLowerCase().replace(/[’‘]/g, "'");
    const dict = window.KANA_DICT || {};
    return KANA_WEAK[k] || KANA[k] || KANA_EXTRA[k] || dict[k] || (k.endsWith("'s") && (dict[k.slice(0, -2)] || KANA[k.slice(0, -2)]) ? (dict[k.slice(0, -2)] || KANA[k.slice(0, -2)]) + 'ズ' : null);
  }
  // 🔗 つながって縮む音（カタカナ読みに反映）。決まった言い方は1語として読む
  const KANA_REDUCED = { wanna: 'ワナ', gonna: 'ガナ', lemme: 'レミ', gimme: 'ギミ', whaddaya: 'ワダヤ', dunno: 'ダノウ', kinda: 'カインダ', sorta: 'ソータ', outta: 'アウラ', gotcha: 'ガッチャ' };
  function kanaReduce(t) {
    return t.replace(/\bwant to\b/gi, 'wanna').replace(/\bwhat do you\b/gi, 'whaddaya').replace(/\blet me\b/gi, 'lemme').replace(/\bgive me\b/gi, 'gimme')
      .replace(/\bkind of\b/gi, 'kinda').replace(/\bsort of\b/gi, 'sorta').replace(/\bout of\b/gi, 'outta')
      .replace(/(\b(?:be|am|is|are|was|were|not)|\b[a-z]+['’](?:m|re|s))\s+going to\s+(?!(?:the|a|an|my|your|his|her|our|their|this|that|school|work|bed|church|class|town)\b)(?=[a-z])/gi, (m, b1) => b1 + ' gonna ');
  }
  function kanaOf(text) {
    const toks = kanaReduce(String(text || '')).replace(/[\p{Extended_Pictographic}️‍]/gu, ' ').replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1 ').split(/(\s+|[,.!?;:…"“”()（）]+)/);
    const out = []; let prev = null;   // prev = { kana, en } 直前の単語（つなげるため）
    let known = 0, total = 0;
    toks.forEach(t => {
      if (!t) return;
      if (/^\s+$/.test(t)) { if (out.length && out[out.length - 1] !== ' ') out.push(' '); return; }
      if (!/[A-Za-z]/.test(t)) { if (/[,;:]/.test(t)) { out.push('、'); prev = null; } else if (/[.!?…]/.test(t)) { out.push(/[?]/.test(t) ? '？' : ''); prev = null; } return; }
      const w = t.replace(/^[^A-Za-z]+|[^A-Za-z'’]+$/g, ''); total++;
      const lw = w.toLowerCase();
      let kn = KANA_REDUCED[lw] || kanaWord(w);
      if (!kn) { out.push(w); prev = null; return; }
      known++;
      // d ＋ you → ジュ（did you ディジュ）、t ＋ you → チュ（meet you ミーチュ）
      //   k ＋ you → キュ（thank you サンキュ）、n ＋ you → ニュ（can you キャニュ）
      if (prev && !prev.linked && /^(you|your)$/.test(lw) && /(ド|ト|ク|ン)$/.test(prev.kana) && !/(ング)$/.test(prev.kana)) {
        const pk = prev.kana, small = /ッ[ドト]$/.test(pk) || /^(would|could|should|what|get|got|let|that|bet|but|set|put)$/.test(prev.en);
        const base = pk.replace(/ッ?[ドトク]$/, ''), js = { 'ド': 'ジュ', 'ト': 'チュ', 'ク': 'キュ', 'ン': 'ニュ' }[pk.slice(-1)];
        while (out.length && out[out.length - 1] === ' ') out.pop();
        out[out.length - 1] = (pk.slice(-1) === 'ン' ? pk.slice(0, -1) : base + (small ? 'ッ' : '')) + js + (lw === 'your' ? 'ア' : '');
        prev = { kana: out[out.length - 1], en: lw, linked: true };
        return;
      }
      // 語の終わりの t は、次が子音（y 以外）だと飲み込まれる：get my → ゲッ マイ、don't know → ドウン ノウ
      if (prev && !prev.linked && /^[b-df-hj-np-tv-xz]/i.test(w) && !/^(the|this|that|they|there|then|these|those)$/i.test(lw)) {
        const j = out.lastIndexOf(prev.kana);
        if (j >= 0 && /ット$/.test(prev.kana)) out[j] = prev.kana.replace(/ト$/, '');
        else if (j >= 0 && /n'?t$/i.test(prev.en) && /ント$/.test(prev.kana)) out[j] = prev.kana.replace(/ト$/, '');
      }
      // the ＋ 母音 → ズィ
      if (prev && prev.en === 'the' && 'アイウエオ'.indexOf(kn[0]) >= 0 && /^[aeiou]/i.test(w)) { const j = out.lastIndexOf(prev.kana); if (j >= 0) out[j] = 'ズィ'; }
      // 音のつながり：子音で終わる語 ＋ 母音（a e i o u）で始まる語
      const v = 'アイウエオ'.indexOf(kn[0]);
      if (prev && !prev.linked && v >= 0 && /^[aeiou]/i.test(w)) {
        const last = prev.kana.slice(-1), row0 = KANA_ROW[last];
        if (row0) {
          let row = row0, base = prev.kana.slice(0, -1);
          if (row === 't' && /ッ$/.test(base)) { row = 'r'; base = base.slice(0, -1); }   // get it → ゲリット（t がラ行に）
          if (prev.kana.endsWith('ング')) { row = 'g'; }
          const g = KANA_GRID[row];
          if (g) {
            while (out.length && out[out.length - 1] === ' ') out.pop();
            out[out.length - 1] = base + g[v] + kn.slice(1);
            prev = { kana: out[out.length - 1], en: lw, linked: true };
            return;
          }
        }
      }
      out.push(kn); prev = { kana: kn, en: lw };
    });
    const res = out.join('').replace(/\s+/g, ' ').replace(/ ?、 ?/g, '、').trim();
    return total && known / total >= 0.5 ? res : '';
  }
  // container にカタカナ読みを描画（設定OFF・読めない文なら何も出さない）
  function renderKana(container, text) {
    container.innerHTML = '';
    if (!getPrefs().kana) { container.style.display = 'none'; return; }
    const k = kanaOf(text);
    if (!k) { container.style.display = 'none'; return; }
    container.style.display = 'block';
    container.textContent = '🔤 ' + k;
  }
  // 画面の英文に、自動でカタカナ読みを付ける ＋ 単語タップで意味を出す
  //   対象：中が「文字と b / span などだけ」のいちばん内側のかたまり（div・p・li、横並びの中の span など）。
  //   ボタン（🔊 など）の中身は読まない。日本語がまざるもの・1語だけのものには付けない
  const KANA_TAGS = 'div,p,span,li,h1,h2,h3,h4,b,strong,em,td,label,blockquote';
  const KANA_INLINE = /^(B|STRONG|EM|I|SPAN|MARK|U|SMALL|SUB|SUP|BR|RUBY|RT|Q|S|BUTTON|IMG|SVG|WBR)$/;
  const KANA_SKIP = 'button,.kana-auto,.kana-line,.no-wt,.ll-who,svg';
  // 英語の行のすぐ下に置かれた「日本語だけのブロック」（訳など）は、読む対象からはずす（カタカナはその前に入れる）
  const kanaJaBlock = c => !KANA_INLINE.test(c.tagName) && /^(DIV|P|SMALL)$/.test(c.tagName) && !/[A-Za-z]/.test(c.textContent) && !c.querySelector('input,select,textarea');
  function kanaText(el, top) {
    let t = '';
    el.childNodes.forEach(n => { if (n.nodeType === 3) t += n.nodeValue; else if (n.nodeType === 1 && !n.matches(KANA_SKIP) && !(top && kanaJaBlock(n))) t += kanaText(n); });
    return t;
  }
  function kanaInlineOnly(el, top) {
    for (const c of el.children) {
      if (c.matches(KANA_SKIP) || (top && kanaJaBlock(c))) continue;
      if (!KANA_INLINE.test(c.tagName) || !kanaInlineOnly(c)) return false;
    }
    return true;
  }
  function kanaOk(el) {
    if (el.closest('a,input,select,textarea,header,nav,.menu,.side-menu,.no-kana,[contenteditable],#wtPop,#toast,' + KANA_SKIP)) return null;
    if (el.querySelector('input,select,textarea') || !kanaInlineOnly(el, true)) return null;
    const t = kanaText(el, true).replace(/\s+/g, ' ').trim();
    if (t.length < 4 || t.length > 700 || /\bv\d/.test(t) || /[぀-ヿ㐀-鿿！-～＿]/.test(t) || /_{2,}/.test(t)) return null;
    if ((t.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g) || []).length < 2 || !/^[\p{Extended_Pictographic}️‍\s"“'‘(]*[A-Za-z]/u.test(t)) return null;
    return t;
  }
  let kanaTimer = 0, kanaObs = null;
  function kanaScan() {
    const pr = getPrefs(), noPage = document.body.classList.contains('no-kana');
    const kanaOn = pr.kana !== false && !noPage, tapOn = pr.wordTapAll !== false && !noPage;
    if (!kanaOn) document.querySelectorAll('.kana-auto').forEach(e => e.remove());
    if (!window.KANA_DICT || (!kanaOn && !tapOn)) return;
    const root = document.querySelector('.container') || document.body;
    const okCache = new Map(), ok = el => { if (!okCache.has(el)) okCache.set(el, kanaOk(el)); return okCache.get(el); };
    root.querySelectorAll(KANA_TAGS).forEach(el => {
      if (el._kanaSig === el.textContent) return;   // 前と同じ中身なら何もしない
      const old = Array.from(el.children).find(c => c.classList.contains('kana-auto'));
      const t = ok(el);
      const disp = t ? getComputedStyle(el).display : '';
      // 横に流れる span など（inline）は、その外側のかたまりで付ける。外側も条件を満たすなら外側に任せる
      const pass = t && disp !== 'inline' && disp !== 'none' && !(el.parentElement && el.parentElement !== root && ok(el.parentElement) && getComputedStyle(el.parentElement).display !== 'inline');
      if (!pass) { if (old) old.remove(); el._kanaSig = el.textContent; return; }
      // 単語タップ（意味の吹き出し）
      if (tapOn && !el.closest('label,[data-open],[data-act],[onclick],.wt-en') && !el.querySelector('.wt')) { el.classList.add('wt-en'); wtWrap(el); wtListen(); }
      if (kanaOn && !(el.parentElement && el.parentElement.querySelector(':scope > .kana-line'))) {
        const k = kanaOf(t);
        if (k && !(old && old.dataset.src === t)) {
          const sp = old || document.createElement('span');
          sp.className = 'kana-auto no-wt'; sp.dataset.src = t; sp.textContent = k;
          if (/flex|grid/.test(disp)) { sp.style.flexBasis = '100%'; sp.style.order = '99'; if (disp.includes('flex')) el.style.flexWrap = 'wrap'; }
          if (!old) { const jb = Array.from(el.children).find(c => c !== sp && kanaJaBlock(c)); if (jb) el.insertBefore(sp, jb); else el.appendChild(sp); }
        } else if (!k && old) old.remove();
      }
      el._kanaSig = el.textContent;
    });
  }
  function kanaWatch() {
    if (kanaObs || !window.MutationObserver) return;
    kanaObs = new MutationObserver(muts => {
      if (muts.every(m => Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).every(n => n.nodeType === 1 && n.classList.contains('kana-auto')) && m.type === 'childList' && (m.addedNodes.length || m.removedNodes.length))) return;
      clearTimeout(kanaTimer); kanaTimer = setTimeout(kanaScan, 120);
    });
    kanaObs.observe(document.body, { childList: true, subtree: true, characterData: true });
    kanaScan();
  }
  function kanaInit() {
    if (!document.getElementById('kanaCss')) {
      const st = document.createElement('style'); st.id = 'kanaCss';
      st.textContent = '.kana-auto{display:block;font-size:0.74em;font-weight:normal;color:#64748b;letter-spacing:0.02em;line-height:1.45;margin-top:1px;font-style:normal;text-align:inherit;}';
      document.head.appendChild(st);
    }
    if (window.KANA_DICT) return kanaWatch();
    const s = document.createElement('script'); s.src = 'kana-data.js?v=12'; s.onload = kanaWatch; document.head.appendChild(s);
  }

  /* ---------- 汎用の保存ヘルパー・日付 ---------- */
  function loadJSON(key, fallback) { try { const v = JSON.parse(safeGet(key)); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function parseKey(k) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(k)); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  // 今日から指定日までの日数（今日=0、過去はマイナス）
  function daysUntil(k) {
    const d = parseKey(k); if (!d) return null;
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((d - t) / 86400000);
  }
  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }
  // ひらがな/カタカナ・全半角のゆれを吸収して比較用に正規化
  function normJa(s) {
    return String(s || '').normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  }
  function decodeEntities(s) { return new DOMParser().parseFromString(String(s), 'text/html').documentElement.textContent || ''; }

  // 無料翻訳API。pair: 'ja|en' / 'en|ja'。戻り値 { ok, text, alts[] }
  async function translate(text, pair) {
    if (!navigator.onLine) return { ok: false, text: 'オフラインのため翻訳できません。', alts: [] };
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + pair, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('http ' + res.status);
      const data = await res.json();
      const status = Number(data && data.responseStatus);
      const out = data && data.responseData && data.responseData.translatedText;
      if (status === 200 && out) {
        const alts = [];
        (data.matches || []).forEach(m => {
          const t = decodeEntities(m && m.translation || '').trim();
          if (t && !alts.some(a => a.toLowerCase() === t.toLowerCase())) alts.push(t);
        });
        return { ok: true, text: decodeEntities(out), alts };
      }
      if (status === 429) return { ok: false, text: '無料翻訳の1日の利用上限に達しました。しばらくしてからお試しください。', alts: [] };
      if (/QUERY LENGTH LIMIT/i.test(String(out))) return { ok: false, text: '文章が長すぎます（500文字以内にしてください）。', alts: [] };
    } catch (e) {}
    return { ok: false, text: '翻訳に失敗しました。通信状況を確認してもう一度お試しください。', alts: [] };
  }

  /* ---------- ピン留め（会う前に準備したフレーズ）と「使えた」記録 ---------- */
  const KEY_PINS = 'english_app_pins';
  function sanitizePins(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(p => {
      if (!p || typeof p.en !== 'string' || typeof p.ja !== 'string') return;
      const en = p.en.trim(), ja = p.ja.trim();
      if (!en || !ja || seen.has(en.toLowerCase())) return;
      seen.add(en.toLowerCase());
      out.push({ en, ja, t: Number(p.t) || Date.now(), used: (Array.isArray(p.used) ? p.used : []).map(Number).filter(isFinite).slice(-50) });
    });
    return out.slice(0, 200);
  }
  function getPins() { return sanitizePins(loadJSON(KEY_PINS, [])); }
  function savePins(list) { return safeSet(KEY_PINS, JSON.stringify(sanitizePins(list))); }
  function isPinned(en) { const k = String(en).trim().toLowerCase(); return getPins().some(p => p.en.toLowerCase() === k); }
  function togglePin(en, ja) {
    const list = getPins(), k = String(en).trim().toLowerCase();
    const i = list.findIndex(p => p.en.toLowerCase() === k);
    if (i >= 0) { list.splice(i, 1); savePins(list); return false; }
    list.unshift({ en: String(en).trim(), ja: String(ja).trim(), t: Date.now(), used: [] });
    savePins(list); return true;
  }
  function markPinUsed(en) {
    const list = getPins(), k = String(en).trim().toLowerCase();
    const p = list.find(x => x.en.toLowerCase() === k);
    if (!p) return false;
    p.used.push(Date.now()); savePins(list);
    const s = getStore(); touchToday(s); saveStore(s);
    return true;
  }

  /* ---------- もらった言葉（コレクション） ---------- */
  const KEY_KEEP = 'english_app_keepsakes';
  function sanitizeKeeps(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(e => {
      if (!e || typeof e.en !== 'string') return;
      const en = e.en.trim(), ja = typeof e.ja === 'string' ? e.ja.trim() : '', t = Number(e.t);
      if (!en || !isFinite(t) || seen.has(t + '|' + en)) return;
      seen.add(t + '|' + en);
      out.push({ t, en, ja });
    });
    out.sort((a, b) => b.t - a.t);
    return out.slice(0, 500);
  }
  function getKeepsakes() { return sanitizeKeeps(loadJSON(KEY_KEEP, [])); }
  function saveKeepsakes(list) { return safeSet(KEY_KEEP, JSON.stringify(sanitizeKeeps(list))); }
  function addKeepsake(en, ja) {
    const list = getKeepsakes();
    if (list.some(e => e.en.toLowerCase() === String(en).trim().toLowerCase())) return false;
    list.unshift({ t: Date.now(), en: String(en).trim(), ja: String(ja || '').trim() });
    return saveKeepsakes(list);
  }
  function hasKeepsake(en) { const k = String(en).trim().toLowerCase(); return getKeepsakes().some(e => e.en.toLowerCase() === k); }

  /* ---------- 言いたいこと／聞きたいことリスト ---------- */
  const KEY_LISTS = 'english_app_lists';
  function sanitizeLists(v) {
    const out = { say: [], ask: [] };
    ['say', 'ask'].forEach(kind => {
      const seen = new Set();
      ((v && Array.isArray(v[kind])) ? v[kind] : []).forEach(e => {
        if (!e || typeof e.ja !== 'string' || typeof e.en !== 'string') return;
        const ja = e.ja.trim(), en = e.en.trim();
        if (!ja || !en || seen.has(en.toLowerCase())) return;
        seen.add(en.toLowerCase());
        out[kind].push({ id: String(e.id || ('i' + Date.now() + Math.random().toString(36).slice(2, 6))), ja, en, done: !!e.done, t: Number(e.t) || Date.now() });
      });
      out[kind] = out[kind].slice(0, 100);
    });
    return out;
  }
  function getLists() { return sanitizeLists(loadJSON(KEY_LISTS, {})); }
  function saveLists(v) { return safeSet(KEY_LISTS, JSON.stringify(sanitizeLists(v))); }

  /* ---------- 次に会う日の予習プラン ---------- */
  const KEY_PLAN = 'english_app_plan';
  function sanitizePlan(v) {
    if (!v || typeof v !== 'object' || !parseKey(v.date)) return null;
    const scenes = (Array.isArray(v.scenes) ? v.scenes : []).filter(x => typeof x === 'string').slice(0, 6);
    const practiced = {};
    if (v.practiced && typeof v.practiced === 'object') {
      Object.keys(v.practiced).slice(-60).forEach(k => { if (parseKey(k) && Array.isArray(v.practiced[k])) practiced[k] = v.practiced[k].filter(x => typeof x === 'string').slice(0, 60); });
    }
    const extra = {};
    if (v.extra && typeof v.extra === 'object') Object.keys(v.extra).slice(-60).forEach(k => { if (parseKey(k)) extra[k] = Math.max(0, Math.min(20, Number(v.extra[k]) || 0)); });
    return { date: v.date, scenes, startedAt: Number(v.startedAt) || Date.now(), practiced, extra };
  }
  function getPlan() { return sanitizePlan(loadJSON(KEY_PLAN, null)); }
  function savePlan(v) { const p = sanitizePlan(v); if (!p) return false; return safeSet(KEY_PLAN, JSON.stringify(p)); }
  function clearPlan() { try { localStorage.removeItem(KEY_PLAN); } catch (e) {} }

  /* ---------- 宛名・署名（プロフィール） ---------- */
  const KEY_PROFILE = 'english_app_profile';
  function sanitizeProfile(v) {
    const clean = x => (typeof x === 'string' ? x.trim().slice(0, 40) : '');
    return { partnerName: clean(v && v.partnerName), myName: clean(v && v.myName) };
  }
  function getProfile() { return sanitizeProfile(loadJSON(KEY_PROFILE, {})); }
  function saveProfile(v) { return safeSet(KEY_PROFILE, JSON.stringify(sanitizeProfile(v))); }

  /* ---------- 手紙・メッセージの下書き ---------- */
  const KEY_LETTERS = 'english_app_letters';
  function newId(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function sanitizeLetters(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(l => {
      if (!l || typeof l !== 'object') return;
      const id = String(l.id || ''); if (!id || seen.has(id)) return;
      const pairs = (Array.isArray(l.pairs) ? l.pairs : []).filter(p => p && typeof p.en === 'string')
        .map(p => ({ ja: typeof p.ja === 'string' ? p.ja.slice(0, 600) : '', en: p.en.slice(0, 600) })).slice(0, 40);
      if (!pairs.length) return;
      seen.add(id);
      out.push({ id, t: Number(l.t) || Date.now(), mode: l.mode === 'msg' ? 'msg' : 'letter', occ: typeof l.occ === 'string' ? l.occ.slice(0, 20) : '', pairs });
    });
    out.sort((a, b) => b.t - a.t);
    return out.slice(0, 100);
  }
  function getLetters() { return sanitizeLetters(loadJSON(KEY_LETTERS, [])); }
  function saveLetters(list) { return safeSet(KEY_LETTERS, JSON.stringify(sanitizeLetters(list))); }

  /* ---------- 英語日記 ---------- */
  const KEY_DIARY = 'english_app_diary';
  const MOODS = ['😊', '🥰', '😆', '😌', '😢', '😴'];
  function sanitizeDiary(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(e => {
      if (!e || typeof e !== 'object' || typeof e.en !== 'string') return;
      const id = String(e.id || ''), en = e.en.trim().slice(0, 1000);
      const ref = typeof e.ref === 'string' ? e.ref.trim().slice(0, 1000) : '';   // 翻訳の英語（参考）。v6で追加
      const fix = typeof e.fix === 'string' ? e.fix.trim().slice(0, 3000) : '';   // Claudeの添削（2026-11-17追加。無くても可）
      if (!id || !en) return;
      if (seen.has(id)) {   // 同じ日記が重なったら、翻訳の参考がある方を残す（統合読み込み用）
        const x = out.find(y => y.id === id);
        if (x && !x.ref && ref) x.ref = ref;
        if (x && !x.fix && fix) x.fix = fix;
        return;
      }
      seen.add(id);
      out.push({ id, t: Number(e.t) || Date.now(), ja: typeof e.ja === 'string' ? e.ja.trim().slice(0, 1000) : '', en,
        mood: MOODS.includes(e.mood) ? e.mood : '', memory: !!e.memory, ref, fix });
    });
    out.sort((a, b) => b.t - a.t);
    return out.slice(0, 500);
  }
  function getDiary() { return sanitizeDiary(loadJSON(KEY_DIARY, [])); }
  function saveDiary(list) { return safeSet(KEY_DIARY, JSON.stringify(sanitizeDiary(list))); }
  function addDiaryEntry(en, ja, mood, memory, ref) {
    const list = getDiary();
    list.unshift({ id: newId('d'), t: Date.now(), ja: ja || '', en, mood: mood || '', memory: !!memory, ref: ref || '' });
    const ok = saveDiary(list);
    const s = getStore(); touchToday(s); saveStore(s);
    return ok;
  }

  /* ---------- 日本語カードの習得記録 ---------- */
  const KEY_NIHONGO = 'english_app_nihongo';
  function sanitizeNihongo(v) {
    return { learned: Array.from(new Set((v && Array.isArray(v.learned) ? v.learned : []).filter(x => typeof x === 'string' && x.length < 60))).slice(0, 500) };
  }
  function getNihongo() { return sanitizeNihongo(loadJSON(KEY_NIHONGO, {})); }
  function saveNihongo(v) { return safeSet(KEY_NIHONGO, JSON.stringify(sanitizeNihongo(v))); }


  /* ---------- 3か月ロードマップの進捗 ---------- */
  const KEY_ROAD = 'english_app_roadmap';
  function emptyRoadmap() { return { start: null, done: {}, skipped: {}, cardLog: {}, checks: {}, sessions: [] }; }
  function sanitizeRoadmap(v) {
    const out = emptyRoadmap();
    if (!v || typeof v !== 'object') return out;
    if (parseKey(v.start)) out.start = v.start;
    const dates = o => Object.keys(o && typeof o === 'object' ? o : {}).filter(k => parseKey(k)).sort().slice(-400);
    dates(v.done).forEach(k => {
      const ids = (Array.isArray(v.done[k]) ? v.done[k] : []).filter(x => typeof x === 'string' && x.length < 8);
      if (ids.length) out.done[k] = Array.from(new Set(ids));
    });
    dates(v.skipped).forEach(k => { if (v.skipped[k]) out.skipped[k] = true; });
    const log = v.cardLog && typeof v.cardLog === 'object' ? v.cardLog : {};
    Object.keys(log).slice(-1500).forEach(en => {
      const e = log[en];
      if (!e || typeof e !== 'object' || en.length > 200 || !parseKey(e.d)) return;
      out.cardLog[en] = { ok: !!e.ok, d: e.d, w: Math.max(0, Math.min(12, Number(e.w) || 0)) };
      if (typeof e.f === 'boolean') out.cardLog[en].f = e.f;   // 初回（1回目）で言えたか
    });
    const ch = v.checks && typeof v.checks === 'object' ? v.checks : {};
    ['1', '2', '3'].forEach(m => {
      const c = ch[m];
      if (c && typeof c === 'object' && parseKey(c.d)) {
        const total = Math.max(0, Math.min(50, Number(c.total) || 0));
        out.checks[m] = { said: Math.max(0, Math.min(total, Number(c.said) || 0)), total, d: c.d };
      }
    });
    // カード暗唱1回ごとのふり返り（ラウンドごとの言えた数、最後まで言えなかったカード）
    const seenS = new Set();
    (Array.isArray(v.sessions) ? v.sessions : []).forEach(x => {
      if (!x || typeof x !== 'object' || !parseKey(x.d) || !['lunch', 'week', 'weak', 'check'].includes(x.kind)) return;
      const rounds = (Array.isArray(x.rounds) ? x.rounds : []).slice(0, 3).map(r => {
        const total = Math.max(0, Math.min(80, Number(Array.isArray(r) ? r[1] : 0) || 0));
        return [Math.max(0, Math.min(total, Number(Array.isArray(r) ? r[0] : 0) || 0)), total];
      }).filter(r => r[1] > 0);
      if (!rounds.length) return;
      const still = (Array.isArray(x.still) ? x.still : []).filter(en => typeof en === 'string' && en.length < 200).slice(0, 80);
      const key = x.d + '|' + x.kind + '|' + rounds.map(r => r.join('/')).join(',') + '|' + still.join(',');
      if (seenS.has(key)) return;
      seenS.add(key);
      out.sessions.push({ d: x.d, kind: x.kind, w: Math.max(0, Math.min(12, Number(x.w) || 0)), t: Number(x.t) || 0, rounds, still });
    });
    out.sessions.sort((a, b) => (a.d === b.d ? a.t - b.t : (a.d < b.d ? -1 : 1)));
    out.sessions = out.sessions.slice(-150);
    return out;
  }
  function getRoadmap() { return sanitizeRoadmap(loadJSON(KEY_ROAD, null)); }
  function saveRoadmap(v) { return safeSet(KEY_ROAD, JSON.stringify(sanitizeRoadmap(v))); }

  // 英文そのものの直し（1度だけ）。[元の英文, 新しい英文, 新しい日本語]：マイ単語の同じ英文を置き換え、
  // ロードマップの記録（cardLog）・復習の記録（srs・苦手）も新しい英文へ移す。自分で直した文（英文が違う）はそのまま
  const EN_FIXES = [
   { id: 'nuance-fix-20261211', items: [
    ["I think there's been a misunderstanding.", "I think there's been a bit of a misunderstanding.", "ちょっと誤解があったと思う。（there's been：〜があった／a bit of a ～：ちょっとした～）"],
    ["There are some cultural differences.", "There are some small cultural differences.", "ちょっとした文化の違いがあるね（small：ちょっとした／ポイント：cultural は形容詞、culture は名詞：a different culture）"],
    ["Let me think about it, and I'll reply properly.", "Let me think about it for a bit, and I'll reply properly.", "少し考えさせて。ちゃんと返事するね（for a bit：少しの間）"]
   ] },
   // 2回目：英語と日本語の意味・ニュアンスのずれを直す（日本語だけの直しは英文がそのまま）
   { id: 'nuance-fix-20261211b', items: [
    ["I'm so grateful to have you in my life.", "I'm so grateful to have you in my life.", "あなたがいてくれて、心から感謝してるよ。"],
    ["It's been five years since I came here.", "It's been five years since I came here.", "ここに来て5年になる。（It's been ＋ 期間 ＋ since ＋ 過去形）"],
    ["It's been a while since I had sushi.", "It's been a while since I had sushi.", "お寿司、しばらく食べてないな。（It's been a while since ＋ 過去形）"],
    ["We could call it an early night.", "We could call it an early night.", "今日は早めに切り上げる（寝る）のもアリだね。（could＝〜するのもアリ）"],
    ["If I come across the wrong way, please tell me.", "If I come across the wrong way, please tell me.", "もし私の言い方が違う意味に聞こえたら、教えてほしい。（come across the wrong way：意図と違う印象を与える）"],
    ["Don't push yourself. Just show your usual strength.", "Don't push yourself. Just do what you always do.", "無理せず、いつも通りでいいからね。"],
    ["I'd rather not go out tonight.", "I'd rather not go out tonight.", "今夜はできれば出かけたくないな（I'd rather not＝やんわり断る）"],
    ["I'm thinking we can try that place.", "I'm thinking we could try that place.", "あのお店に行ってみるのはどうかなと思ってる"],
    ["My dad is the best cook ever.", "My dad is the best cook ever.", "父は世界一の料理上手なんだ（ever＝今までで）"],
    ["I think we should talk somewhere more private.", "I think we should talk somewhere more private.", "二人きりになれるところで話した方がいいと思う（private＝人目のない）"],
    ["I'd much rather explain it again.", "I'd much rather explain it again.", "（誤解されたままより）もう一度説明するほうがずっといい（I'd much rather：〜のほうがずっといい）"],
    ["What exactly do you like about me?", "What exactly do you like about me?", "具体的に、私のどんなところが好きなの？（exactly＝具体的に）"],
    ["I finally got around to fixing that broken chair.", "I finally got around to fixing that broken chair.", "やっとあの壊れた椅子を直した（ずっと後回しにしてた）"],
    ["I thought using this app would be super intimidating.", "I thought using this app would be super intimidating.", "このアプリを使うのはすごくハードルが高そうだと思ってた"],
    ["I expect to finish it today.", "I expect to finish it today.", "今日中には終わると思う（終わる見込み）"],
    ["If you had been in the same situation, what would you do?", "If you were in the same situation, what would you do?", "もし同じ状況だったら、どうする？", "〔他アプリ・もしも〕 今と違う状況を想像して聞く形：If you were ～, what would you do?"],
    ["My mom is the best cook ever.", "My mom is the best cook ever.", "母は世界一の料理上手だよ"],
    ["Could you speak a little slower?", "Could you speak a little slower?", "もう少しゆっくり話してもらえる？"],
    ["I'm sorry if I made you feel that way.", "I'm sorry if I made you feel that way.", "そう思わせてしまったならごめん。"],
    ["Your feelings matter to me.", "Your feelings matter to me.", "あなたの気持ちは、私にとって大事だよ。"]
   ] }
  ];
  function applyEnFixes() {
    try {
      let done = [];
      try { const v = JSON.parse(safeGet(KEY_BUNDLED)); if (Array.isArray(v)) done = v; } catch (e) {}
      const todo = EN_FIXES.filter(pk => done.indexOf(pk.id) < 0);
      if (!todo.length) return;
      const cur = getCustomPhrases(), st = getStore(), rd = getRoadmap();
      const move = (o, a, b) => { if (o && o[a] != null && o[b] == null) { o[b] = o[a]; delete o[a]; } };
      todo.forEach(pk => {
        pk.items.forEach(it => {
          const same = it[0] === it[1], has = !same && cur.some(x => x[1].toLowerCase() === it[1].toLowerCase());
          cur.forEach(x => { if (x[1] === it[0] && !has) { x[1] = it[1]; if (it[2]) x[2] = it[2]; if (it[3]) x[3] = it[3]; } });
          if (!same) { move(rd.cardLog, it[0], it[1]); move(st.srs, it[0], it[1]); move(st.weakPhrases, it[0], it[1]); }
        });
        done.push(pk.id);
      });
      if (saveCustomPhrases(cur) !== false) { saveStore(st); saveRoadmap(rd); safeSet(KEY_BUNDLED, JSON.stringify(done)); }
    } catch (e) {}
  }
  applyEnFixes();
  function mergeRoadmap(a, b) {
    const out = sanitizeRoadmap(a);
    if (!out.start) out.start = b.start;
    Object.keys(b.done).forEach(k => { out.done[k] = Array.from(new Set((out.done[k] || []).concat(b.done[k]))); });
    Object.keys(b.skipped).forEach(k => { out.skipped[k] = true; });
    Object.keys(b.cardLog).forEach(en => { const c = out.cardLog[en]; if (!c || b.cardLog[en].d > c.d) out.cardLog[en] = b.cardLog[en]; });
    Object.keys(b.checks).forEach(m => { const c = out.checks[m]; if (!c || b.checks[m].d > c.d) out.checks[m] = b.checks[m]; });
    out.sessions = out.sessions.concat(b.sessions);
    return sanitizeRoadmap(out);
  }

  /* ---------- 会った日ごとの成果（予習プランの記録） ---------- */
  const KEY_MEET = 'english_app_meetings';
  function sanitizeMeetings(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(m => {
      if (!m || !parseKey(m.date) || seen.has(m.date)) return;
      seen.add(m.date);
      out.push({ date: m.date, scenes: (Array.isArray(m.scenes) ? m.scenes : []).filter(x => typeof x === 'string').slice(0, 6),
        practiced: Math.max(0, Number(m.practiced) || 0), used: Math.max(0, Number(m.used) || 0), talk: Math.max(0, Number(m.talk) || 0) });
    });
    out.sort((a, b) => a.date < b.date ? -1 : 1);
    return out.slice(-50);
  }
  function getMeetings() { return sanitizeMeetings(loadJSON(KEY_MEET, [])); }
  function saveMeetings(list) { return safeSet(KEY_MEET, JSON.stringify(sanitizeMeetings(list))); }
  // 予習プランから成果サマリーを作る（予習した数・実際に使えた数・会話の数）
  function summarizePlan(plan) {
    const d = parseKey(plan.date);
    const from = plan.startedAt, to = d.getTime() + 2 * 86400000;
    const practiced = Object.keys(plan.practiced).reduce((n, k) => n + plan.practiced[k].length, 0);
    const used = getPins().reduce((n, p) => n + p.used.filter(t => t >= from && t < to).length, 0);
    const day0 = d.getTime(), talk = getTalkLog().filter(e => e.t >= day0 && e.t < to).length;
    return { date: plan.date, scenes: plan.scenes, practiced, used, talk };
  }
  function archivePlan(plan) {
    if (!plan) return false;
    const list = getMeetings();
    const sum = summarizePlan(plan);
    const i = list.findIndex(m => m.date === sum.date);
    if (i >= 0) list[i] = sum; else list.push(sum);
    return saveMeetings(list);
  }

  /* ---------- DMノート（相手からのDMと、そこから学んだ表現・返信の下書き） ---------- */
  // { id, t: 保存時刻, u: 更新時刻, d: 受け取った日(YYYY-MM-DD), text: DM原文, memo, tr: [文ごとの日本語訳], items: [{en, ja}] 保存した表現, reply: 返信の下書き, c: Claude用にコピー済み }
  const KEY_DM = 'english_app_dmnotes';
  function sanitizeDmNotes(list) {
    const map = new Map();
    (Array.isArray(list) ? list : []).forEach(n => {
      if (!n || typeof n !== 'object' || typeof n.text !== 'string') return;
      const id = String(n.id || ''), text = n.text.trim().slice(0, 4000);
      if (!id || !text) return;
      const e = { id, t: Number(n.t) || Date.now(), u: Number(n.u) || Number(n.t) || 0,
        d: parseKey(n.d) ? n.d : dateKey(new Date(Number(n.t) || Date.now())), text,
        memo: typeof n.memo === 'string' ? n.memo.trim().slice(0, 500) : '',
        tr: (Array.isArray(n.tr) ? n.tr : []).slice(0, 80).map(x => typeof x === 'string' ? x.slice(0, 600) : ''),
        items: (Array.isArray(n.items) ? n.items : []).filter(x => x && typeof x.en === 'string' && x.en.trim())
          .map(x => ({ en: x.en.trim().slice(0, 300), ja: typeof x.ja === 'string' ? x.ja.trim().slice(0, 300) : '' })).slice(0, 60),
        reply: typeof n.reply === 'string' ? n.reply.slice(0, 2000) : '', c: !!n.c };
      const x = map.get(id);
      if (!x) { map.set(id, e); return; }
      // 同じDMが重なったら（統合読み込み）、新しく更新された方を基本にして、訳・保存した表現は足し合わせる
      const base = e.u > x.u ? e : x, other = base === e ? x : e;
      other.tr.forEach((v, i) => { if (v && !base.tr[i]) base.tr[i] = v; });
      for (let i = 0; i < base.tr.length; i++) if (typeof base.tr[i] !== 'string') base.tr[i] = '';
      other.items.forEach(it => { if (!base.items.some(b => b.en.toLowerCase() === it.en.toLowerCase())) base.items.push(it); });
      if (!base.reply) base.reply = other.reply;
      if (!base.memo) base.memo = other.memo;
      base.c = base.c || other.c;
      map.set(id, base);
    });
    const out = Array.from(map.values());
    out.sort((a, b) => (b.d < a.d ? -1 : b.d > a.d ? 1 : b.t - a.t));
    return out.slice(0, 300);
  }
  /* ---------- お題で話す（自分の意見を話した記録） ----------
     { id, t: 時刻, u: 更新時刻, pid: お題ID, q: お題（英語）, text: 話した英語, words: 語数, used: [使えた型ID], self: [自己チェックID], tr: 日本語に戻した文, c: Claude用にコピー済み } */
  /* ---------- 🔁 型練習の記録（v9で追加） ---------- */
  // { 型のid: { ok, mid, ng（連続で言うの自己チェック回数）, l: 最後の自己チェック 'ok'|'mid'|'ng', d: 最後の日, qt, qc（クイズ回答数・正解数）, qf（2秒以内の正解数） } }
  const KEY_PAT = 'english_app_patterns';
  const PAT_NUM = ['ok', 'mid', 'ng', 'qt', 'qc', 'qf'];
  function sanitizePatStats(o) {
    const out = {};
    if (!o || typeof o !== 'object' || Array.isArray(o)) return out;
    Object.keys(o).slice(0, 500).forEach(k => {
      const e = o[k]; if (!e || typeof e !== 'object' || !/^[a-z0-9-]{1,40}$/.test(k)) return;
      const r = {};
      PAT_NUM.forEach(f => { r[f] = Math.max(0, Math.min(100000, Math.floor(Number(e[f]) || 0))); });
      r.l = ['ok', 'mid', 'ng'].includes(e.l) ? e.l : '';
      r.d = /^\d{4}-\d{2}-\d{2}$/.test(String(e.d)) ? String(e.d) : '';
      out[k] = r;
    });
    return out;
  }
  function getPatStats() { return sanitizePatStats(loadJSON(KEY_PAT, {})); }
  function savePatStats(o) { return safeSet(KEY_PAT, JSON.stringify(sanitizePatStats(o))); }
  function mergePatStats(a, b) {
    const out = sanitizePatStats(a);
    Object.keys(b || {}).forEach(k => {
      const x = out[k], y = b[k];
      if (!x) { out[k] = y; return; }
      PAT_NUM.forEach(f => { x[f] = Math.max(x[f], y[f]); });
      if (y.d && y.d >= x.d) { if (y.l) x.l = y.l; x.d = y.d; }
    });
    return out;
  }
  // 1件記録する。kind: 'ok'|'mid'|'ng'（連続で言う）／ 'quiz'（correct, fast）
  function recordPattern(id, kind, correct, fast) {
    const all = getPatStats();
    const e = all[id] || { ok: 0, mid: 0, ng: 0, qt: 0, qc: 0, qf: 0, l: '', d: '' };
    if (kind === 'quiz') { e.qt++; if (correct) e.qc++; if (correct && fast) e.qf++; }
    else if (['ok', 'mid', 'ng'].includes(kind)) { e[kind]++; e.l = kind; }
    e.d = dateKey();
    all[id] = e;
    savePatStats(all);
    const s = getStore(); touchToday(s); saveStore(s);
    return e;
  }

  const KEY_TALKS = 'english_app_talks';
  function sanitizeTalks(list) {
    const map = new Map();
    (Array.isArray(list) ? list : []).forEach(n => {
      if (!n || typeof n !== 'object' || typeof n.text !== 'string' || !n.text.trim()) return;
      const id = String(n.id || ''); if (!id) return;
      const strs = a => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string').slice(0, 20);
      const e = { id, t: Number(n.t) || Date.now(), u: Number(n.u) || Number(n.t) || 0, pid: String(n.pid || '').slice(0, 40),
        q: String(n.q || '').slice(0, 300), text: n.text.trim().slice(0, 3000), words: Math.max(0, Number(n.words) || 0),
        used: strs(n.used), self: strs(n.self), tr: typeof n.tr === 'string' ? n.tr.slice(0, 3000) : '', c: !!n.c };
      const x = map.get(id);
      if (!x) { map.set(id, e); return; }
      const base = e.u >= x.u ? e : x, other = base === e ? x : e;
      if (!base.tr) base.tr = other.tr;
      base.c = base.c || other.c;
      map.set(id, base);
    });
    return Array.from(map.values()).sort((a, b) => b.t - a.t).slice(0, 300);
  }
  function getTalks() { return sanitizeTalks(loadJSON(KEY_TALKS, [])); }
  function saveTalks(list) { return safeSet(KEY_TALKS, JSON.stringify(sanitizeTalks(list))); }

  function getDmNotes() { return sanitizeDmNotes(loadJSON(KEY_DM, [])); }
  function saveDmNotes(list) { return safeSet(KEY_DM, JSON.stringify(sanitizeDmNotes(list))); }

  /* ---------- 発音練習ボタン（各ページ共通） ---------- */
  let activeRec = null;
  // btn にマイク機能を結びつける。getRef() は照合する英文。handlers: { onResult(result), onInterim(text), onError(msg), onState(on) }
  function attachPronunciation(btn, getRef, handlers, labels) {
    labels = labels || { idle: '🎙️', on: '⏹' };
    if (!recognitionSupported) { btn.disabled = true; btn.title = (isStandalone && isIOS) ? 'ホーム画面のアプリでは音声認識が使えません。Safariで開くと使えます' : 'このブラウザは音声認識に対応していません'; return null; }
    const rec = createRecognizer({
      lang: 'en-US',
      onState: on => { btn.classList.toggle('recording', on); btn.textContent = on ? labels.on : labels.idle; handlers.onState && handlers.onState(on); },
      onInterim: t => handlers.onInterim && handlers.onInterim(t),
      onFinal: alts => {
        // getRef() は英文1つ、または別解の配列。いちばん近い正解との照合結果を返す
        let best = null;
        [].concat(getRef()).forEach(ref => { const r = bestMatch(ref, alts); if (!best || r.score > best.score) best = Object.assign(r, { ref }); });
        handlers.onResult && handlers.onResult(best);
      },
      onError: m => handlers.onError && handlers.onError(m)
    });
    btn.addEventListener('click', () => {
      if (rec.listening) { rec.stop(); return; }
      if (handlers.beforeStart && handlers.beforeStart() === false) return;
      stopRecorder();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (activeRec && activeRec !== rec && activeRec.listening) activeRec.abort();
      activeRec = rec;
      rec.start();
    });
    return rec;
  }
  /* ---------- 録音（自分の声を録って聞き返す） ----------
     録音は端末のメモリの中だけ（保存・バックアップはしない）。ページを移ると消える */
  const recordSupported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let activeRecorder = null;
  function stopRecorder() { if (activeRecorder) activeRecorder.stop(); }
  // recBtn: ⏺ 録音／⏹ 止める、playBtn: 👂 自分の声を聞く。handlers: { onState(on), onDone(), onError(msg) }
  function attachRecorder(recBtn, playBtn, handlers) {
    handlers = handlers || {};
    if (!recBtn) return null;
    if (!recordSupported) {
      recBtn.disabled = true; recBtn.title = 'このブラウザは録音に対応していません';
      if (playBtn) playBtn.style.display = 'none';
      return null;
    }
    let mr = null, chunks = [], url = null, stream = null, timer = null, audio = null;
    if (playBtn) playBtn.disabled = true;
    // 🎙️ 声で答えたときの録音があれば、👂 ですぐ聞けるようにする
    if (pendingVoice) {
      const pv = pendingVoice; pendingVoice = null;
      pv.then(u => { if (!u || url) return; url = u; if (playBtn) { playBtn.disabled = false; playBtn.classList.add('has-voice'); playBtn.title = '声で答えたときの録音を聞く'; } handlers.onVoice && handlers.onVoice(); });
    }
    const api = {
      stop() { if (mr && mr.state === 'recording') mr.stop(); },
      get recording() { return !!(mr && mr.state === 'recording'); }
    };
    const setOn = on => { recBtn.classList.toggle('recording', on); recBtn.textContent = on ? '⏹' : '🔴'; recBtn.setAttribute('aria-label', on ? '録音を止める' : '自分の声を録音'); handlers.onState && handlers.onState(on); };
    recBtn.addEventListener('click', async () => {
      if (api.recording) { api.stop(); return; }
      if (activeRec && activeRec.listening) activeRec.abort();
      if (activeRecorder && activeRecorder !== api) activeRecorder.stop();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (audio) audio.pause();
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch (e) { handlers.onError && handlers.onError(e && e.name === 'NotAllowedError' ? 'マイクの使用が許可されていません。ブラウザの設定でマイクを許可してください。' : '録音を始められませんでした。'); return; }
      const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
      try { mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); }
      catch (e) { stream.getTracks().forEach(t => t.stop()); handlers.onError && handlers.onError('録音を始められませんでした。'); return; }
      chunks = [];
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => {
        clearTimeout(timer);
        stream.getTracks().forEach(t => t.stop());
        if (activeRecorder === api) activeRecorder = null;
        setOn(false);
        if (url) URL.revokeObjectURL(url);
        url = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || type || 'audio/webm' })) : null;
        if (playBtn) playBtn.disabled = !url;
        if (url) { handlers.onDone && handlers.onDone(); play(); }
      };
      activeRecorder = api;
      mr.start();
      setOn(true);
      timer = setTimeout(() => api.stop(), 15000);   // 止め忘れ防止（15秒）
    });
    function play() { if (!url) return; if (audio) audio.pause(); audio = new Audio(url); audio.play().catch(() => {}); }
    if (playBtn) playBtn.addEventListener('click', play);
    return api;
  }
  // 答えのあとに出す「🔴 録音 ／ 👂 自分の声」ボタン（icon-btn の並びに入れる）
  function recordBtnsHtml() {
    return '<button class="icon-btn btn-record vt-rec" aria-label="自分の声を録音" title="録音して自分の声を聞く">🔴</button>' +
      '<button class="icon-btn vt-play" aria-label="録音した自分の声を聞く" title="録音した自分の声を聞く" disabled>👂</button>';
  }
  // 答える前の「🎙️ 声で答える」ボタン
  function answerMicHtml() {
    return '<button class="btn btn-record vt-ans" style="margin-bottom:0.5rem;">🎙️ 声で答える（英語を言うと判定）</button>';
  }
  // 聞き取り結果を表示（単語の色分け＋点数＋聞き取った文）
  function showHeard(chipsEl, scoreEl, r) {
    if (chipsEl) renderChips(chipsEl, r.words);
    // 点数は「お手本と同じ単語を言えたか」だけを見ている。別の正しい言い方でも低くなるので、
    // 低いときは「意味が合っていれば⭕でOK」と出し、聞き取った英文を日本語に戻して意味を確かめられるようにする
    const low = r.score < PASS_SCORE && r.text;
    if (scoreEl) scoreEl.innerHTML = '🎙️ <b>' + r.score + '点</b>（' + (r.score >= PASS_SCORE ? '合格！' : 'もう一度') + '）' +
      (r.text ? '<div class="muted" style="font-size:0.8rem; font-weight:normal;">聞き取り：“' + esc(r.text) + '”</div>' : '') +
      (low ? '<div class="heard-alt" style="font-size:0.8rem; font-weight:normal; color:#334155; background:#f8fafc; border:1px solid var(--border); border-radius:8px; padding:0.4rem 0.5rem; margin-top:0.35rem; text-align:left;">' +
        '💡 点数は「お手本と同じ単語か」だけを見ています。言い方が違うだけで<b>意味が合っていれば ⭕ でOK</b>。' +
        '<div style="text-align:center; margin-top:0.3rem;"><button type="button" class="tiny-btn heard-tr" style="opacity:1; -webkit-text-fill-color:currentColor;">🌐 自分の英語を日本語に戻す</button></div>' +
        '<div class="heard-ja" style="margin-top:0.3rem;"></div></div>' : '');
    if (low && scoreEl) {
      const btn = scoreEl.querySelector('.heard-tr'), out = scoreEl.querySelector('.heard-ja');
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        if (btn.dataset.busy) return;
        btn.dataset.busy = '1'; btn.textContent = '🌐 翻訳中…';
        const res = await translate(r.text, 'en|ja');
        out.innerHTML = res.ok ? '🌐 あなたの英語の意味：<b>「' + esc(res.text) + '」</b><div class="muted" style="font-size:0.75rem;">カードの日本語と同じ意味なら ⭕ でOK（機械翻訳なので目安です）</div>' : esc(res.text);
        btn.textContent = '🌐 もう一度日本語に戻す'; delete btn.dataset.busy;
      });
    }
    countSpeak();
  }
  // タイマーのバーをその場で止める
  function freezeBar(el) { if (!el) return; const w = getComputedStyle(el).width; el.style.transition = 'none'; el.style.width = w; }
  // 答える前の 🎙️：押したらタイマーを止め、聞き取れたら onHeard(result)。opts: { getRef, bar, onStart, onHeard, onError }
  /* ---------- 🎙️ 声で答える：「聞き取って判定」か「録音して自分で聞く」 ----------
     スマホでは聞き取り（音声認識）と録音が同時にマイクを使えないことが多いので、どちらか一方にする（prefs.answerMic：'judge'＝初期／'record'）。
     録音は端末のメモリの中だけ。答えのあとの 👂 で聞ける。次のカードに進むと捨てる */
  let pendingVoice = null, voiceRec = null;
  const answerMicMode = () => (recordSupported && getPrefs().answerMic === 'record') || (!recognitionSupported && recordSupported) ? 'record' : 'judge';
  const recWithMic = () => answerMicMode() === 'record';
  async function voiceStart() {
    voiceStop(true);
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { return e && e.name === 'NotAllowedError' ? 'マイクの使用が許可されていません。ブラウザの設定でマイクを許可してください。' : '録音を始められませんでした。'; }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/aac'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    let mr; try { mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); } catch (e) { stream.getTracks().forEach(t => t.stop()); return '録音を始められませんでした。'; }
    const chunks = [];
    const cur = { mr, stream, done: null };
    cur.done = new Promise(res => {
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || type || 'audio/webm' })) : null); };
    });
    voiceRec = cur;
    mr.start();
    cur.timer = setTimeout(() => { if (voiceRec === cur && cur.onAuto) cur.onAuto(); }, 20000);   // 止め忘れ防止（20秒）
    return '';
  }
  // 録音を止めて、答えのあとの 👂 に渡す（discard なら捨てる）
  function voiceStop(discard) {
    const cur = voiceRec; voiceRec = null;
    if (!cur) return;
    clearTimeout(cur.timer);
    try { if (cur.mr.state !== 'inactive') cur.mr.stop(); else cur.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    if (!discard) pendingVoice = cur.done;
  }
  // opts: { getRef, bar, onStart, onHeard(r), onRecorded(), onError(msg), judgeOnly }
  function attachAnswerMic(btn, opts) {
    if (!btn) return null;
    pendingVoice = null; voiceStop(true);   // 新しいカード：前の録音は使わない
    const mode = () => opts.judgeOnly ? 'judge' : answerMicMode();   // judgeOnly：答えのあとに 👂 が無い画面
    // 方法の切り替え（カードの下に小さく）
    if (!opts.judgeOnly && recordSupported && recognitionSupported && !btn.nextElementSibling?.classList?.contains('am-mode')) {
      const sw = document.createElement('div'); sw.className = 'am-mode';
      sw.style.cssText = 'font-size:0.75rem; text-align:center; margin:-0.2rem 0 0.5rem;';
      btn.insertAdjacentElement('afterend', sw);
    }
    const sw = btn.nextElementSibling && btn.nextElementSibling.classList.contains('am-mode') ? btn.nextElementSibling : null;
    const drawSw = () => {
      if (!sw) return;
      const rec = mode() === 'record';
      sw.innerHTML = '<span class="muted">' + (rec ? '🔴 録音して、答えのあと 👂 で聞く' : '🎙️ 聞き取って判定') + '</span>　<a href="#" style="color:var(--primary);">' + (rec ? '聞き取り判定にする' : '録音して自分で聞くにする') + '</a>';
    };
    const label = () => { btn.textContent = mode() === 'record' ? '🔴 声で答える（録音）' : '🎙️ 声で答える（英語を言うと判定）'; };
    let recRec = null;   // 聞き取り（判定モード用）
    if (recognitionSupported) {
      recRec = createRecognizer({
        lang: 'en-US',
        onState: on => { if (mode() !== 'judge') return; btn.classList.toggle('recording', on); btn.textContent = on ? '⏹ 聞き取り中…（言い終わったらタップ）' : '🎙️ もう一回言う'; },
        onFinal: alts => {
          let best = null;
          [].concat(opts.getRef()).forEach(ref => { const r = bestMatch(ref, alts); if (!best || r.score > best.score) best = Object.assign(r, { ref }); });
          opts.onHeard(best);
        },
        onError: m => opts.onError && opts.onError(m)
      });
    }
    // 録音モード：🔴 → 話す → ⏹ で止めると答えを出す
    const finishRec = () => {
      if (!voiceRec) return;
      voiceStop(); btn.classList.remove('recording'); label();
      if (opts.onRecorded) opts.onRecorded(); else opts.onError && opts.onError('');
    };
    btn.addEventListener('click', async () => {
      if (mode() === 'record') {
        if (voiceRec) { finishRec(); return; }
        freezeBar(opts.bar); opts.onStart && opts.onStart();
        stopRecorder();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (activeRec && activeRec.listening) activeRec.abort();
        btn.classList.add('recording'); btn.textContent = '⏹ 録音中…（言い終わったらタップ）';
        const err = await voiceStart();
        if (err) { btn.classList.remove('recording'); label(); opts.onError && opts.onError(err); return; }
        if (voiceRec) voiceRec.onAuto = finishRec;
        return;
      }
      if (!recRec) return;
      if (recRec.listening) { recRec.stop(); return; }
      freezeBar(opts.bar); opts.onStart && opts.onStart();
      stopRecorder();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (activeRec && activeRec !== recRec && activeRec.listening) activeRec.abort();
      activeRec = recRec;
      recRec.start();
    });
    if (sw) sw.addEventListener('click', e => {
      e.preventDefault();
      if (voiceRec || (recRec && recRec.listening)) return;
      setPref('answerMic', mode() === 'record' ? 'judge' : 'record');
      label(); drawSw();
    });
    label(); drawSw();
    return recRec;
  }
  function renderChips(container, words) {
    container.innerHTML = '';
    words.forEach(w => { const s = document.createElement('span'); s.className = 'word-chip ' + w.status; s.textContent = w.text; container.appendChild(s); });
    // 赤い取り消し線の意味を添える（聞き落とされた単語）
    if (words.some(w => w.status === 'miss')) {
      const n = document.createElement('div'); n.className = 'chip-legend';
      n.textContent = '赤い線＝聞き取れなかった単語（つながる所は少しはっきり）';
      container.appendChild(n);
    }
  }
  // 要素の上端が画面の上（固定ヘッダーの下）に来るようにスクロール。force=false なら、上端が見えていないときだけ
  function scrollToCard(el, force) {
    if (!el || !el.getBoundingClientRect) return;
    const head = document.querySelector('header'), off = (head ? head.offsetHeight : 60) + 8;
    const top = el.getBoundingClientRect().top;
    if (force || top < off || top > window.innerHeight * 0.5) window.scrollTo({ top: Math.max(0, top + window.scrollY - off), behavior: 'smooth' });
  }
  const PASS_SCORE = 75;

  /* ---------- 声に出すカード（日本語を見て N 秒以内に英語を言う） ----------
     クイズ・文法ノートなどで共通に使う。ロードマップのカード暗唱と同じ流れ：
     日本語を見る → N 秒以内に声に出す → 答えを見る → 言えた／出なかった。最大3ラウンド（2回目以降は言えなかった分だけ）。
     opts: { title, items: フレーズ配列 [カテゴリ, 英語, 日本語, 例文], record: 1回目の結果を復習(SRS)・苦手に入れるか, onClose } */
  function drillSecs() { const n = +getPrefs().drillSecs; return [3, 4, 5].includes(n) ? n : 3; }
  function cardDrill(box, opts) {
    const MAX_ROUND = 3, CIRC = ['', '①', '②', '③'];
    const shuf = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const items = (opts.items || []).filter(p => p && p[1]);
    let st = null;
    const ja = p => splitJa(p[2]);
    const usageLine = en => { const u = usageFor(en); return (u ? '<div class="usage-line">🎬 場面：' + esc(u) + '</div>' : '') + nuanceHtml(en); };
    // ⭐ お気に入り（4択クイズ・表現集と同じ favorites。バックアップにも入る）
    const favBtn = (en, i) => { const on = isFavorite(en); return '<button class="tiny-btn dr-fav" data-dr="fav"' + (i != null ? ' data-i="' + i + '"' : '') + ' aria-pressed="' + on + '" aria-label="' + (on ? 'お気に入りから外す' : 'お気に入りに追加') + '" style="white-space:nowrap; flex-shrink:0; font-size:1.1rem; padding:2px 10px;' + (on ? ' color:var(--fav); border-color:var(--fav);' : '') + '">' + (on ? '★' : '☆') + '</button>'; };
    const pinBtn = (en, i) => { const on = isPinned(en); return '<button class="tiny-btn dr-pin" data-dr="pin"' + (i != null ? ' data-i="' + i + '"' : '') + ' aria-pressed="' + on + '" aria-label="' + (on ? 'ピン留めを外す' : '会う日に使いたいフレーズとしてピン留め') + '" title="会うとき使う（ピン留め）" style="white-space:nowrap; flex-shrink:0; font-size:1rem; padding:2px 8px;' + (on ? ' border-color:var(--primary);' : ' opacity:.75;') + '">' + (on ? '📌' : '📍') + '</button>'; };
    const restBtn = (en, i) => { const on = isResting(en); return '<button class="tiny-btn dr-rest" data-dr="rest"' + (i != null ? ' data-i="' + i + '"' : '') + ' aria-pressed="' + on + '" aria-label="' + (on ? 'お休みをやめて練習に戻す' : 'お休みにする（練習に出さない）') + '" title="お休み（練習に出さない）" style="white-space:nowrap; flex-shrink:0; font-size:1rem; padding:2px 8px;' + (on ? ' background:var(--accent-soft, #eef); border-color:var(--accent, #88a);' : ' opacity:.75;') + '">' + (on ? '💤済' : '💤') + '</button>'; };
    let listed = [];
    function start() {
      st = { round: 1, queue: shuf(items), i: 0, res: [], hist: [], first: {}, phase: 'card', tried: new Set(), quit: false };
      render();
    }
    function render() {
      const secs = drillSecs();
      box.style.display = '';
      if (!items.length) { box.innerHTML = '<p class="muted">練習できる文がありません。</p>'; return; }
      if (st.phase === 'roundEnd' || st.phase === 'review') {
        drillFocus(st.phase === 'roundEnd');
        const h = st.hist[st.hist.length - 1], miss = st.res.filter(r => !r.ok);
        const pool = st.quit ? items.filter(p => st.tried.has(p[1])) : items;   // 途中でやめたときは、答えたカードだけ
        const still = st.phase === 'review' ? pool.filter(p => !st.hist.some(x => x.okSet.includes(p[1]))) : miss.map(r => r.p);
        let html = '<h2>' + (st.phase === 'review' ? '📋 ふり返り：' + esc(opts.title || '') : CIRC[h.round] + ' ' + h.round + '回目 おわり') + '</h2>';
        if (st.phase === 'review' && st.quit) html += '<div class="muted" style="margin-bottom:0.4rem;">途中でやめました（答えた' + pool.length + '枚のふり返り）</div>';
        if (st.phase === 'review') {
          html += '<div class="muted" style="margin-bottom:0.5rem;">' + st.hist.map(x => CIRC[x.round] + ' ' + x.said + '/' + x.total).join(' → ') + '　1回目で言えた：<b>' + st.hist[0].said + '/' + st.hist[0].total + '</b></div>';
        } else {
          html += '<div class="stats-grid" style="grid-template-columns:repeat(2,1fr); margin-bottom:0.75rem;"><div><div class="stat-number">' + h.said + '/' + h.total + '</div><div class="stat-label">' + secs + '秒以内に言えた</div></div>' +
            '<div><div class="stat-number" style="color:var(--bad);">' + miss.length + '</div><div class="stat-label">言えなかった</div></div></div>';
        }
        listed = still;
        if (still.length) html += '<div class="muted" style="margin-bottom:0.4rem;">' + (st.phase === 'review' ? 'まだ言えない文' : '言えなかった文') + '</div>' +
          still.map((p, i) => '<div class="item-row"><div style="display:flex; justify-content:space-between; gap:6px; align-items:flex-start;"><div class="en-text">' + esc(p[1]) + '</div><span style="display:flex; gap:4px; flex-shrink:0;">' + favBtn(p[1], i) + pinBtn(p[1], i) + restBtn(p[1], i) + '</span></div><div class="ja-text muted">' + esc(ja(p).main) + '</div>' + usageLine(p[1]) + '</div>').join('');
        else if (st.phase === 'review') html += '<p style="color:var(--ok); font-weight:bold;">全部言えました！</p>';
        if (st.phase === 'roundEnd') {
          html += '<button class="btn" data-dr="next" style="margin-top:0.75rem;">▶ ' + (st.round + 1) + '回目：言えなかった' + miss.length + '文だけ</button>' +
            '<button class="btn btn-secondary" data-dr="end" style="margin-top:0.5rem;">ここでおわる</button>';
        } else {
          html += (opts.record ? '<p class="muted" style="margin:0.6rem 0;">1回目の結果は、苦手フレーズと「⏰復習の時期」に反映しました。</p>' : '') +
            '<button class="btn" data-dr="again" style="margin-top:0.5rem;">🔀 もう一度（シャッフル）</button>' +
            '<button class="btn btn-secondary" data-dr="close" style="margin-top:0.5rem;">閉じる</button>';
        }
        box.innerHTML = html;
        return;
      }
      const p = st.queue[st.i], j = ja(p);
      drillFocus(true);
      box.innerHTML = drillTop(st.i, st.queue.length, 'data-dr="quit"') + '<div class="muted dr-sub">' + esc(opts.title || '') + ' ・ ' + st.round + '回目</div>' +
        '<div style="display:flex; justify-content:flex-end; gap:6px; margin-top:0.35rem;">' + favBtn(p[1]) + pinBtn(p[1]) + restBtn(p[1]) + '</div>' +
        '<div class="rm-ja">' + esc(j.main) + '</div><div class="rm-timer" aria-hidden="true"><div class="rm-timer-fill"></div></div>' +
        '<p class="muted" style="text-align:center;">日本語を見て、' + secs + '秒以内に声に出して言ってみよう</p>' +
        '<div class="dr-reveal" style="display:none;"><div class="ans-card"><div class="rm-en">' + (window.FR ? FR.enHtml(p[1]) : esc(p[1])) + '</div>' +
        '<div class="ans-tools"><button class="icon-btn" data-dr="play" aria-label="英語を再生">🔊</button><button class="icon-btn" data-dr="slow" aria-label="ゆっくり再生">🐢</button><button class="icon-btn btn-record dr-mic" aria-label="発音をチェック">🎙️</button>' + recordBtnsHtml() + '<button class="icon-btn" data-dr="retry" aria-label="この文をもう一回チャレンジ（記録しない）" title="もう一回チャレンジ（記録しない）">🔁</button></div></div>' +
        '<div class="muted dr-note note-line" style="white-space:pre-wrap;' + (noteHead(j.note) ? '' : ' display:none;') + '">💡 ' + esc(noteHead(j.note)) + '</div><div class="dr-noteedit"></div>' +
        '<div class="word-chips dr-chips"></div><div class="mini-score dr-score" style="text-align:center;"></div>' +
        '<div class="dr-more">' + moreBoxFor(p[1], '<button class="tiny-btn" data-dr="note" aria-label="日本語と補足を編集">✏️ 補足を編集</button>', { note: j.note }) + '</div>' +
        '<div class="judge-row"><button class="btn judge-ok" data-dr="ok">⭕ ' + secs + '秒以内に言えた</button><button class="btn judge-ng" data-dr="ng">❌ 出なかった</button></div></div>' +
        '<div class="dr-pre" style="text-align:center;">' + ((recognitionSupported || recordSupported) ? answerMicHtml() : '') + '<div class="mini-score dr-premsg"></div></div>' +
        '<button class="btn dr-revealbtn" data-dr="reveal">答えを見る</button>';
      const f = box.querySelector('.rm-timer-fill');
      f.style.transition = 'none'; f.style.width = '100%'; void f.offsetWidth;
      f.style.transition = 'width ' + secs + 's linear'; f.style.width = '0%';
      // 🎙️ 声で答える → 聞き取れたら答えを出して判定を表示
      attachAnswerMic(box.querySelector('.vt-ans'), {
        getRef: () => p[1], bar: f,
        onHeard: r => { reveal(); showHeard(box.querySelector('.dr-chips'), box.querySelector('.dr-score'), r); },
        onRecorded: () => { reveal(); box.querySelector('.dr-score').innerHTML = '<span class="muted">👂 をタップすると、いま言った自分の声が聞けます</span>'; },
        onError: m => { box.querySelector('.dr-premsg').textContent = m; }
      });
    }
    function reveal() {
      if (!st || st.phase !== 'card') return;
      const p = st.queue[st.i];
      box.querySelector('.dr-reveal').style.display = ''; box.querySelector('.dr-revealbtn').style.display = 'none';
      const pre = box.querySelector('.dr-pre'); if (pre) pre.style.display = 'none';
      freezeBar(box.querySelector('.rm-timer-fill'));
      if (opts.autoSpeak !== false) autoSpeak(p[1], 'en-US', 1);
      attachPronunciation(box.querySelector('.dr-mic'), () => p[1], {
        onResult: r => showHeard(box.querySelector('.dr-chips'), box.querySelector('.dr-score'), r),
        onError: m => { box.querySelector('.dr-score').textContent = m; }
      });
      attachRecorder(box.querySelector('.vt-rec'), box.querySelector('.vt-play'), { onError: m => { box.querySelector('.dr-score').textContent = m; } });
    }
    function answer(ok) {
      const p = st.queue[st.i];
      stopRecorder(); if (activeRec && activeRec.listening) activeRec.abort();
      st.res.push({ p, ok });
      // 🫧 ふぅ のお祝い（3回つづけて言えたら少し大きく）
      st.combo = ok ? (st.combo || 0) + 1 : 0;
      st.tried.add(p[1]);
      if (st.round === 1 && opts.record) recordResult(p, ok, 'recall');
      st.i++;
      const more = st.i < st.queue.length;
      if (!more) afterRound();   // 記録はすぐ。画面は「結果を見る」を押してから
      resultSheet({ ok, combo: st.combo, en: p[1], left: st.queue.length - st.i, last: !more, onNext: () => { render(); if (more) scrollToCard(box, false); } });
    }
    function afterRound() {
      const okSet = st.res.filter(r => r.ok).map(r => r.p[1]);
      st.hist.push({ round: st.round, said: okSet.length, total: st.res.length, okSet });
      const miss = st.res.filter(r => !r.ok).length;
      st.phase = miss === 0 || st.round >= MAX_ROUND ? 'review' : 'roundEnd';
      if (st.phase === 'review') { const s = getStore(); touchToday(s); saveStore(s); updateStreakBadge(); }
    }
    function stopAll() {
      stopRecorder(); if (activeRec && activeRec.listening) activeRec.abort();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    // ✕ やめる：1枚も答えていなければそのまま閉じる。答えていれば、そこまでのふり返りを出す（記録はそのまま残る）
    function quit() {
      stopAll();
      if (!st || !st.tried.size) { close(); return; }
      if (st.res.length) { const okSet = st.res.filter(r => r.ok).map(r => r.p[1]); st.hist.push({ round: st.round, said: okSet.length, total: st.res.length, okSet }); st.res = []; }
      st.quit = true; st.phase = 'review';
      const s = getStore(); touchToday(s); saveStore(s); updateStreakBadge();
      render(); scrollToCard(box, true);
    }
    // 閉じる：ページ側に閉じ方があればそれを使い、なければページを読み直して最初の画面に戻る
    function close() {
      stopAll(); drillFocus(false);
      if (opts.onClose) { opts.onClose(); return; }
      box.style.display = 'none'; box.innerHTML = '';
      location.reload();
    }
    box.onclick = e => {
      const t = e.target.closest('[data-dr]'); if (!t) return;
      const a = t.dataset.dr, p = st && st.queue[st.i];
      if (a === 'reveal') reveal();
      else if (a === 'retry') { stopAll(); render(); scrollToCard(box, false); }
      else if (a === 'ok') answer(true);
      else if (a === 'ng') answer(false);
      else if (a === 'fav') {
        const tp = t.dataset.i != null ? listed[+t.dataset.i] : p;
        if (!tp) return;
        const on = toggleFavorite(tp[1]);
        t.textContent = on ? '★' : '☆';
        t.style.color = on ? 'var(--fav)' : ''; t.style.borderColor = on ? 'var(--fav)' : '';
        t.setAttribute('aria-pressed', on); t.setAttribute('aria-label', on ? 'お気に入りから外す' : 'お気に入りに追加');
        toast(on ? '⭐ お気に入りに追加しました' : 'お気に入りから外しました');
      }
      else if (a === 'pin') {
        const tp = t.dataset.i != null ? listed[+t.dataset.i] : p;
        if (!tp) return;
        const on = togglePin(tp[1], ja(tp).main);
        t.outerHTML = pinBtn(tp[1], t.dataset.i != null ? +t.dataset.i : null);
        toast(on ? '📌 ピン留めしました（会話画面の上に出ます。会ったあと「ふり返り」で使えたか記録）' : 'ピン留めを外しました');
      }
      else if (a === 'rest') {
        const tp = t.dataset.i != null ? listed[+t.dataset.i] : p;
        if (!tp) return;
        const on = toggleResting(tp[1]);
        t.outerHTML = restBtn(tp[1], t.dataset.i != null ? +t.dataset.i : null);
        toast(on ? '💤 お休みにしました（次から練習に出ません。「💤 お休み中」から戻せます）' : '練習に戻しました');
      }
      else if (a === 'note' && p) {
        const sp = ja(p);
        box.querySelector('.dr-noteedit').innerHTML = '<div style="background:#f8fafc; border:1px solid var(--border); border-radius:8px; padding:0.6rem; margin-top:0.5rem; text-align:left;">' +
          '<label class="muted" style="font-size:0.8rem;">日本語（カードの表に出る文）</label><input type="text" class="dr-nemain" style="margin:2px 0 0.5rem;" value="' + esc(sp.main) + '">' +
          '<label class="muted" style="font-size:0.8rem;">💡 補足（答えのあとに出るメモ）</label><textarea class="dr-nenote" rows="4" style="width:100%; margin-top:2px; font-size:16px;">' + esc(sp.note) + '</textarea>' +
          '<div style="display:flex; gap:6px; margin-top:0.4rem;"><button class="btn" data-dr="noteSave" style="flex:1;">💾 保存</button><button class="btn btn-secondary" data-dr="noteCancel" style="flex:1;">やめる</button></div></div>';
        box.querySelector('.dr-nenote').focus();
      }
      else if (a === 'noteCancel') box.querySelector('.dr-noteedit').innerHTML = '';
      else if (a === 'noteSave' && p) {
        const main = box.querySelector('.dr-nemain').value.trim();
        if (!main) { toast('日本語を入れてください'); return; }
        const nja = joinJa(main, box.querySelector('.dr-nenote').value);
        if (!setJaEdit(p[1], nja)) { toast('保存できませんでした'); return; }
        p[2] = nja;
        const note = splitJa(nja).note, nl = box.querySelector('.dr-note');
        nl.textContent = '💡 ' + noteHead(note); nl.style.display = noteHead(note) ? '' : 'none';
        box.querySelector('.dr-noteedit').innerHTML = '';
        const dm = box.querySelector('.dr-more'); if (dm) dm.innerHTML = moreBoxFor(p[1], '<button class="tiny-btn" data-dr="note" aria-label="日本語と補足を編集">✏️ 補足を編集</button>', { note });
        toast('✏️ 補足を保存しました（次からこの内容で出ます）');
      }
      else if (a === 'play' && p) speak(p[1], 'en-US', 1);
      else if (a === 'slow' && p) speak(p[1], 'en-US', 0.7);
      else if (a === 'next') { const miss = st.res.filter(r => !r.ok).map(r => r.p); st.round++; st.queue = shuf(miss); st.i = 0; st.res = []; st.phase = 'card'; render(); scrollToCard(box, true); }
      else if (a === 'end') { st.phase = 'review'; const s = getStore(); touchToday(s); saveStore(s); updateStreakBadge(); render(); }
      else if (a === 'again') { start(); scrollToCard(box, true); }
      else if (a === 'quit') quit();
      else if (a === 'close') close();
    };
    start();
    return { restart: start };
  }

  /* ---------- オフライン対応（Service Worker） ---------- */
  // 新しい版の SW に切り替わったら、自動で1回だけ読み直す（無限リロードにならないようフラグで止める）
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    const hadController = !!navigator.serviceWorker.controller;   // 初めて入れるときは読み直し不要
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => { try { reg.update(); } catch (e) {} }).catch(() => {});
    });
  }

  /* ---------- 公開 ---------- */
  // アップデートのたびに sw.js の CACHE 名と一緒に上げる
  const APP_VERSION = 'v197';
  // 🗺 今日のみちのり（ホームとロードマップで共通）：メインの枠を道でつなぐ。hrefOf(slot) でタップ先を決める
  const SLOT_ICON = { am: '☀️', noon: '🍱', kc: '🧩', night: '🌙', p1: '📝', p2: '🔁', p3: '🗣' };
  function slotEmoji(s) { return (/^(\p{Extended_Pictographic}\uFE0F?)/u.exec(s.title || '') || [''])[0] || SLOT_ICON[s.id] || ''; }
  function slotShort(s) { const t = String(s.title || '').replace(/^(\p{Extended_Pictographic}\uFE0F?)\s*/u, '').replace(/（.*?）/g, ''); return t.length > 14 ? t.slice(0, 13) + '…' : t; }
  function roadPath(slots, done, hrefOf) {
    const main = slots.filter(s => !s.extra), extra = slots.filter(s => s.extra);
    const next = main.findIndex(s => !done.includes(s.id)), ROW = 92, H = main.length * ROW;
    const xs = main.map((s, i) => (i % 2 ? 66 : 34)), ys = main.map((s, i) => i * ROW + ROW / 2);
    let d = '';
    xs.forEach((x, i) => { if (!i) d += 'M' + x + ' ' + ys[i]; else { const my = (ys[i - 1] + ys[i]) / 2; d += ' C' + xs[i - 1] + ' ' + my + ' ' + x + ' ' + my + ' ' + x + ' ' + ys[i]; } });
    let html = '<div class="mc-path" style="height:' + H + 'px">' +
      '<svg class="mc-road" viewBox="0 0 100 ' + H + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '" vector-effect="non-scaling-stroke"/></svg>';
    main.forEach((s, i) => {
      const isDone = done.includes(s.id), isNext = i === next, cls = isDone ? 'done' : isNext ? 'next' : 'todo';
      const left = xs[i] < 50;
      const icon = isDone ? '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '<span class="mc-em">' + (slotEmoji(s) || '•') + '</span>';
      const label = '<span class="mc-label"><b>' + esc(s.when) + '</b>' + (isDone ? '<span class="mc-sub">できた</span>' : '<span class="mc-t">' + esc(slotShort(s)) + '</span>' + (isNext ? '<span class="mc-go">▶ はじめる</span>' : '')) + '</span>';
      html += '<a href="' + hrefOf(s) + '" class="mc-node ' + cls + (left ? ' l' : ' r') + '" style="left:' + xs[i] + '%;top:' + (ys[i]) + 'px" aria-label="' + esc(s.when + '：' + (s.title || '') + (isDone ? '（できた）' : '')) + '">' +
        '<span class="mc-dot">' + icon + '</span>' + label + '</a>';
    });
    html += '</div>';
    if (extra.length) html += '<div class="mc-extra"><span class="muted">おまけ</span>' + extra.map(s => '<a href="' + hrefOf(s) + '" class="' + (done.includes(s.id) ? 'done' : '') + '">' + (done.includes(s.id) ? '✔ ' : (slotEmoji(s) ? slotEmoji(s) + ' ' : '')) + esc(s.when) + '</a>').join('') + '</div>';
    return html;
  }
  window.EA = {
    speakThen,
    APP_VERSION,
    BASE_PHRASES, CUSTOM_CAT, recognitionSupported,
    esc, dateKey, getStore, saveStore, getCustomPhrases, saveCustomPhrases, getAllPhrases,
    isFavorite, toggleFavorite, getSavedQuotes, isQuoteSaved, toggleQuote, rankedVoices, voiceScore, getListenFav, isListenFav, toggleListenFav, isLlFav, toggleLlFav, touchToday, isResting, toggleResting, setResting, markStudied, recordResult, countSpeak, getWeakPhrases, calcStreak, updateStreakBadge,
    splitJa, usageFor, renderUsage, autoSpeak, setGenre, getPhrasesFor, populateGenreSelect, ensureNonEmpty,
    speak, createRecognizer, compareText, bestMatch,
    downloadBackup, importBackup, renameReport,
    getPrefs, setPref, hasPhrase, addCustomPhrase, updateCustomPhrase, joinJa, setJaEdit, addToReview, getPatStats, recordPattern,
    getTalkLog, saveTalkLog, addTalkEntry, kanaHints, renderKana,
    nuanceFor, nuanceHtml, swapFor, swapHtml, cardChunks, chunkBtnHtml, moreBoxHtml, moreBoxFor, fuu, cheer, resultSheet, closeSheet, drillTop, drillFocus, roadPath, noteSplit, noteHead, spokenOf, writtenOf, styleHtml, grammarFor, grammarHtml, getDuePhrases, daysUntil, parseKey, toast, translate, wordTap, chunkSplit, soundNotes, kanaOf, kanaScan, decodeEntities, normJa,
    getPins, savePins, isPinned, togglePin, markPinUsed,
    getKeepsakes, saveKeepsakes, addKeepsake, hasKeepsake,
    getLists, saveLists, getPlan, savePlan, clearPlan,
    attachPronunciation, renderChips, PASS_SCORE, cardDrill, attachRecorder, stopRecorder, recWithMic, recordBtnsHtml, answerMicHtml, showHeard, attachAnswerMic, freezeBar, recordSupported, drillSecs, scrollToCard,
    getProfile, saveProfile, getLetters, saveLetters, getDiary, saveDiary, addDiaryEntry, MOODS,
    getNihongo, saveNihongo, getRoadmap, saveRoadmap, getMeetings, saveMeetings, summarizePlan, archivePlan, newId,
    getDmNotes, saveDmNotes, getTalks, saveTalks
  };

  /* ---------- ☰ メニュー（全ページ共通。画面下のナビとページ内のリンク列の代わり） ----------
     v176：日本語アプリと同じ「カテゴリ → 練習」の2タップ。カテゴリは折りたたみ（1つ開くとほかは閉じる）、
     今いるページのカテゴリは最初から開く。ホームの「練習をえらぶ」も同じ分け方（EA.menuCatsHtml）。
     [リンク, アイコン, ラベル] */
  const MENU_TOP = [['index.html', '🏠', 'ホーム'], ['roadmap.html', '🔥', '今日の練習']];
  const MENU_CATS = [
    { id: 'speak', icon: '🗣️', title: '話す', items: [['pattern.html', '🔁', '型練習'], ['katamari.html', '🧩', 'かたまりで言う'], ['iikae.html', '🔀', '言い換えチャレンジ'], ['tatenaoshi.html', '🛟', '会話の立て直し'], ['chunk.html', '🧩', '長い文の練習'], ['kudaki.html', '🔄', 'かみくだき英語'], ['answer.html', '💬', '質問への答え方'], ['writing.html', '✍️', '英作文']] },
    { id: 'card', icon: '🃏', title: 'カード・クイズ', items: [['quiz.html', '❓', 'クイズ・声に出すカード'], ['sukima.html', '⏰', 'すきま復習'], ['quiz.html?format=drill&genre=PREMEET', '📅', '会う前のカード'], ['nuancequiz.html', '🔍', 'ニュアンスクイズ']] },
    { id: 'listen', icon: '🎧', title: '聞く・読む', items: [['listen.html', '🎧', '聞き流し'], ['longlisten.html', '🎙️', '長文リスニング・シャドーイング'], ['rephrase.html', '👂', '聞いて言い直す'], ['reading.html', '📰', '長文を読む']] },
    { id: 'learn', icon: '📚', title: '学ぶ・調べる', items: [['grammar.html', '📖', '文法ノート'], ['search.html', '🔍', '検索']] },
    { id: 'meet', icon: '💞', title: '会うとき', items: [['translator.html', '💬', '会話（翻訳）'], ['topics.html', '🎲', '話題カード'], ['nihongo.html', '🇯🇵', '日本語を教える']] },
    { id: 'recap', icon: '📝', title: 'ふり返り', items: [['recap.html', '📝', '会話ふり返り'], ['diary.html', '📔', '英語日記'], ['dmnote.html', '📩', 'DMノート'], ['report.html', '🏆', '成果レポート']] }
  ];
  const MENU_BOTTOM = [['index.html#settings', '⚙️', '設定・バックアップ']];
  // 今いるページ（quiz.html は「会う前」かどうかで分ける）
  function menuActive(href) {
    const page = (location.pathname.split('/').pop() || 'index.html');
    const [hp, hq] = href.split('#')[0].split('?');
    const onSettings = page === 'index.html' && /^#settings/.test(location.hash);
    if (href.indexOf('#') >= 0) return hp === page && onSettings;
    if (hp !== page) return false;
    if (hp === 'index.html') return !onSettings;
    const premeet = new URLSearchParams(location.search).get('genre') === 'PREMEET';
    if (hp === 'quiz.html') return hq ? premeet : !premeet;
    return true;
  }
  function menuLink(m, withActive) {
    const on = withActive !== false && menuActive(m[0]);
    return '<a href="' + m[0].replace(/&/g, '&amp;') + '" class="menu-link' + (on ? ' active' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' +
      '<span class="mi">' + m[1] + '</span><span class="ml">' + m[2] + '</span></a>';
  }
  // カテゴリの折りたたみ（☰ とホームで共通）。withActive=false ならホーム用（色付き・最初から開くをしない）
  function menuCatsHtml(withActive) {
    return MENU_CATS.map(c => {
      const open = withActive !== false && c.items.some(m => menuActive(m[0]));
      return '<details class="nav-cat" data-cat="' + c.id + '"' + (open ? ' open' : '') + '>' +
        '<summary><span class="mi">' + c.icon + '</span><span class="ml">' + c.title + '</span><span class="nav-n">' + c.items.length + '</span></summary>' +
        '<div class="nav-items">' + c.items.map(m => menuLink(m, withActive)).join('') + '</div></details>';
    }).join('');
  }
  // 1つ開いたらほかは閉じる（目的の練習だけ見える）
  function menuOneOpen(root) {
    if (!root) return;
    root.addEventListener('toggle', e => {
      const d = e.target; if (!d.matches || !d.matches('details.nav-cat') || !d.open) return;
      root.querySelectorAll('details.nav-cat[open]').forEach(x => { if (x !== d) x.open = false; });
    }, true);
  }
  EA.menuCatsHtml = menuCatsHtml; EA.menuOneOpen = menuOneOpen;
  function buildMenu() {
    const header = document.querySelector('header');
    if (!header || document.getElementById('menuDrawer')) return;
    document.querySelectorAll('body > nav, .subnav').forEach(el => el.remove());
    const btn = document.createElement('button');
    btn.className = 'menu-btn'; btn.type = 'button'; btn.textContent = '☰';
    btn.setAttribute('aria-label', 'メニューを開く'); btn.setAttribute('aria-controls', 'menuDrawer'); btn.setAttribute('aria-expanded', 'false');
    const logo = header.querySelector('.logo');
    const left = document.createElement('div'); left.className = 'menu-left';
    header.insertBefore(left, header.firstChild);
    left.appendChild(btn); if (logo) left.appendChild(logo);
    const overlay = document.createElement('div'); overlay.className = 'menu-overlay';
    const drawer = document.createElement('div'); drawer.className = 'menu-drawer'; drawer.id = 'menuDrawer';
    drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-label', 'メニュー'); drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = '<div class="menu-head"><b>💬 心をつなぐ英語表現</b><button class="menu-close" type="button" aria-label="メニューを閉じる">✕</button></div>' +
      MENU_TOP.map(m => menuLink(m)).join('') + '<hr class="menu-sep">' + menuCatsHtml() + '<hr class="menu-sep">' + MENU_BOTTOM.map(m => menuLink(m)).join('');
    document.body.appendChild(overlay); document.body.appendChild(drawer);
    menuOneOpen(drawer);
    const open = () => { drawer.classList.add('open'); overlay.classList.add('open'); document.body.classList.add('menu-open'); btn.setAttribute('aria-expanded', 'true'); drawer.setAttribute('aria-hidden', 'false'); };
    const close = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); drawer.setAttribute('aria-hidden', 'true'); };
    btn.addEventListener('click', open);
    overlay.addEventListener('click', close);
    drawer.querySelector('.menu-close').addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) close(); });
    // 同じページ内（設定へ移動など）のリンクは、閉じてから移動
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    // ホーム ⇔ 設定（#settings）の切り替えで色付きを付け直す
    window.addEventListener('hashchange', () => drawer.querySelectorAll('a').forEach(a => {
      const on = menuActive(a.getAttribute('href'));
      a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildMenu); else buildMenu();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kanaInit); else kanaInit();

  document.addEventListener('DOMContentLoaded', updateStreakBadge);
})();
