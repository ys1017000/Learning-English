/* 心をつなぐ英語表現 - 文法ノートの内容データ。新しい文法項目は TOPICS に足していく */
(function (root) {
  'use strict';

  var TOPICS = [{
    id: 'word-order',
    title: '基本の語順（5文型）：誰が → どうする → 何を → どこで → いつ',
    short: '基本の語順（SVO・5文型）と修飾語の置き場所',
    intro: '日本語は「私は 昨日 カフェで コーヒーを 飲んだ」と順番を入れ替えても通じますが、英語は語順で意味が決まります。基本は「誰が（S）→ どうする（V）→ 何を（O）」の一本道。そのあとに「どこで → いつ」を付け足します。そして「動詞と目的語は離さない」。副詞や場所・時はその外側に置きます。',
    groups: [
      {
        name: '① 5つの基本の形（文型）',
        note: 'S＝誰が、V＝どうする、O＝何を・誰に、C＝どんな状態。日常会話の文は、ほぼこの5つのどれかです。',
        forms: [
          { key: 'SV', kana: '', kanaNote: '', label: 'S ＋ V（誰が＋する）', ja: '〜する', nuance: '目的語がいらない動詞。sleep / go / come / laugh など。',
            ex: ['I slept well last night.', '昨日はよく眠れた。'], tone: 'well（よく）や last night（昨夜）は付け足しの修飾語。' },
          { key: 'SVC', kana: '', kanaNote: '', label: 'S ＋ V ＋ C（誰が＋be／look など＋様子）', ja: '〜だ・〜に見える', nuance: 'be / look / feel / sound / get / become のあとに「様子（形容詞）」や「何者か（名詞）」。S＝C の関係。',
            ex: ['You look tired today.', '今日は疲れてるみたいだね。'], tone: 'look のあとは形容詞（tiredly にしない）。' },
          { key: 'SVO', kana: '', kanaNote: '', label: 'S ＋ V ＋ O（誰が＋する＋何を）', ja: '〜を…する', nuance: '一番よく使う形。動詞と目的語はくっつける。',
            ex: ['I really love sushi.', 'お寿司が本当に大好き。'], tone: 'I love really sushi.（×）動詞と目的語の間に入れない。' },
          { key: 'SVOO', kana: '', kanaNote: '', label: 'S ＋ V ＋ O（人）＋ O（物）（誰が＋あげる＋人に＋物を）', ja: '（人）に（物）を…する', nuance: 'give / send / show / tell / buy など。「人 → 物」の順。',
            ex: ['She gave me a candle for my birthday.', '彼女が誕生日にキャンドルをくれた。'], tone: '物を先にするなら to / for：She gave a candle to me.' },
          { key: 'SVOC', kana: '', kanaNote: '', label: 'S ＋ V ＋ O ＋ C（誰が＋する＋人を＋状態に）', ja: '（人）を〜にする・〜と呼ぶ', nuance: 'make / keep / call / find など。O＝C の関係。',
            ex: ['You always make me happy.', 'あなたはいつも私を幸せにしてくれる。'], tone: 'They call me Yo-chan.（みんな私をようちゃんって呼ぶ）' }
        ]
      },
      {
        name: '② 付け足し（修飾語）の置き場所',
        note: '文の骨組み（SVO）を言い切ってから、最後に付け足すのが基本。',
        forms: [
          { key: '場所 → 時', kana: '', kanaNote: '', label: 'S V O ＋ 場所 ＋ 時', ja: '…で、いつ', nuance: '日本語と逆で「どこで → いつ」の順。時は文頭に出してもOK。',
            ex: ['I had coffee at a cafe yesterday.', '昨日カフェでコーヒーを飲んだ。'], tone: 'Yesterday, I had coffee at a cafe. も自然。I yesterday had（×）' },
          { key: '1語の副詞', kana: '', kanaNote: '', label: 'always / often / really / just は動詞の前（be・can のあと）', ja: 'いつも・よく・本当に', nuance: '1語の頻度・気持ちの副詞だけは、動詞の前に入れられる。',
            ex: ["I always think about you.", 'いつもあなたのことを考えてる。'], tone: "I'm always happy. / I can't really explain it.（詳しくは「副詞の置き場所」）" },
          { key: '2語以上は最後', kana: '', kanaNote: '', label: 'a lot / so much / very much / every day は文の最後', ja: 'たくさん・とても・毎日', nuance: '2語以上の副詞や頻度は、目的語の後ろ。',
            ex: ['I miss you so much.', 'すごく会いたい。'], tone: 'I miss so much you.（×）' }
        ]
      },
      {
        name: '③ 疑問文・否定文の語順',
        note: '疑問文は「助動詞（do / did / be / can）を前に出す」、否定文は「助動詞＋not を動詞の前に」。',
        forms: [
          { key: 'Do you ～?', kana: '', kanaNote: '', label: '（疑問詞）＋ do / did / are / can ＋ S ＋ V ...?', ja: '〜する？／何を〜する？', nuance: '疑問詞（What / Where / When）は先頭、そのあとは疑問文の語順。',
            ex: ['What do you usually do on weekends?', '週末はたいてい何してるの？'], tone: 'What you usually do?（×）do を忘れない。' },
          { key: "don't / didn't", kana: '', kanaNote: '', label: "S ＋ don't / didn't / can't ＋ V（原形）", ja: '〜しない／しなかった', nuance: 'not は動詞の前。didn\'t のあとは原形。',
            ex: ["I didn't sleep much last night.", '昨日はあまり寝なかった。'], tone: "I didn't slept（×）／ I not sleep（×）" },
          { key: '間接疑問', kana: '', kanaNote: '', label: 'Do you know where ＋ S ＋ V?（文の中の疑問は普通の語順）', ja: '〜がどこか知ってる？', nuance: '文の中に入った疑問は、普通の語順（S V）に戻る。',
            ex: ['Do you know where the station is?', '駅がどこか知ってる？'], tone: 'Do you know where is the station?（×）' }
        ]
      }
    ],
    compare: {
      lead: '例：同じ「コーヒー」で文型と付け足しを変える',
      rows: [
        ['I had coffee.', 'コーヒーを飲んだ。（SVO）'],
        ['I had coffee at a cafe yesterday.', '昨日カフェでコーヒーを飲んだ。（SVO＋場所＋時）'],
        ['She made me a coffee.', '彼女がコーヒーを入れてくれた。（SVOO）'],
        ['The coffee made me sleepy.', 'コーヒーで眠くなった…？（SVOC）'],
        ['Do you drink coffee every day?', '毎日コーヒー飲む？（疑問文＋頻度）']
      ]
    },
    cautions: [
      '基本は「誰が → どうする → 何を → どこで → いつ」。まず骨組み（S V O）を言い切ってから付け足す。',
      '動詞と目的語は離さない：I like very much sushi（×）→ I like sushi very much（○）。',
      '1語の always / often / really だけは動詞の前に入れられる。2語以上や場所・時は文の最後。',
      '疑問文は do / did / be / can を主語の前に。疑問詞（What / Where）はその前。',
      '文の中の疑問（Do you know where ～?）は普通の語順：where the station is。'
    ],
    quiz: [
      { situation: '昨日カフェでコーヒーを飲んだ。', sentence: 'I had coffee ___.', options: ['at a cafe yesterday', 'yesterday at a cafe', 'at yesterday a cafe', 'a cafe at yesterday'], answer: 'at a cafe yesterday', full: 'I had coffee at a cafe yesterday.', why: '付け足しは「場所 → 時」の順。' },
      { situation: 'お寿司が本当に大好き。', sentence: 'I ___ sushi.', options: ['really love', 'love really', 'love very much', 'very love'], answer: 'really love', full: 'I really love sushi.', why: '1語の really は動詞の前。動詞と目的語の間には入れない。' },
      { situation: 'お寿司がすごく好き。', sentence: 'I like sushi ___.', options: ['very much', 'really', 'very', 'so'], answer: 'very much', full: 'I like sushi very much.', why: '2語の very much は目的語のあと、文の最後。' },
      { situation: '彼女が誕生日にキャンドルをくれた。', sentence: 'She gave ___ for my birthday.', options: ['me a candle', 'a candle me', 'to me a candle', 'me to a candle'], answer: 'me a candle', full: 'She gave me a candle for my birthday.', why: 'SVOO は「人 → 物」の順。物を先にするなら a candle to me。' },
      { situation: 'あなたはいつも私を幸せにしてくれる。', sentence: 'You always make ___.', options: ['me happy', 'happy me', 'me happily', 'happy to me'], answer: 'me happy', full: 'You always make me happy.', why: 'SVOC は「人 → 状態」の順。make 人 ＋ 形容詞。' },
      { situation: '今日は疲れてるみたいだね。', sentence: 'You look ___ today.', options: ['tired', 'tiredly', 'tire', 'to tired'], answer: 'tired', full: 'You look tired today.', why: 'SVC：look のあとは様子を言う形容詞。' },
      { situation: '週末はたいてい何してるの？', sentence: 'What ___ on weekends?', options: ['do you usually do', 'you usually do', 'usually you do', 'do usually you do'], answer: 'do you usually do', full: 'What do you usually do on weekends?', why: '疑問詞 → do → 主語 → 1語の副詞 → 動詞。' },
      { situation: '昨日はあまり寝なかった。', sentence: "I ___ much last night.", options: ["didn't sleep", "didn't slept", "not slept", "don't slept"], answer: "didn't sleep", full: "I didn't sleep much last night.", why: "didn't のあとは原形。" },
      { situation: '駅がどこか知ってる？', sentence: 'Do you know where ___?', options: ['the station is', 'is the station', 'the station', 'does the station'], answer: 'the station is', full: 'Do you know where the station is?', why: '文の中の疑問は普通の語順（S V）。' },
      { situation: 'すごく会いたい。', sentence: 'I miss ___.', options: ['you so much', 'so much you', 'you so', 'much so you'], answer: 'you so much', full: 'I miss you so much.', why: '動詞 miss と目的語 you をくっつけて、so much は最後。' },
      { situation: '昨日はよく眠れた。', sentence: 'I slept ___.', options: ['well last night', 'last night well', 'good last night', 'well at last night'], answer: 'well last night', full: 'I slept well last night.', why: '「どのように（well）→ いつ（last night）」の順。slept（動詞）を説明するので well。' },
      { situation: 'いつもあなたのことを考えてる。', sentence: 'I ___ about you.', options: ['always think', 'think always', 'always am thinking', 'think about always'], answer: 'always think', full: 'I always think about you.', why: '1語の always は一般動詞の前。' }
    ]
  }, {
    id: 'modal-perfect',
    title: 'should\'ve / could\'ve / would\'ve / must\'ve',
    short: '過去についての後悔・推測',
    intro: '形は「助動詞 + have + 過去分詞」で、話すときは \'ve に縮まります。後悔になるのは should\'ve と could\'ve が中心。would\'ve は「もしもの想像」、must\'ve は「確信」で、基本は後悔ではありません。',
    groups: [
      {
        name: '後悔・「〜すればよかった」のグループ',
        note: '実際にはやらなかったこと（やったこと）を悔やむ表現です。',
        forms: [
          { key: "should've", kana: 'シュダヴ', label: "should've ＋ 過去分詞", ja: '〜すべきだったのに（しなかった）', nuance: '「なんでやらなかったんだろう」という、一番強い後悔。',
            ex: ['I should\'ve called you last night.', '昨日の夜、電話すればよかった。'], tone: '自分に使うと自然。相手に You should\'ve ~ と言うと、責めているように聞こえます。' },
          { key: "shouldn't have", kana: 'シュドゥントハヴ', label: "shouldn't have ＋ 過去分詞", ja: '〜しなければよかった（してしまった）', nuance: 'やってしまったことへの後悔。',
            ex: ['I shouldn\'t have said that.', 'あんなこと、言わなければよかった。'], tone: '謝るときにも使えます。I shouldn\'t have said that. I\'m sorry.' },
          { key: "could've", kana: 'クダヴ', label: "could've ＋ 過去分詞", ja: '〜できたのに（しなかった）', nuance: '「やろうと思えばできたのに」という、できたこと・選べたことへの後悔。',
            ex: ['I could\'ve helped you. I had time.', '手伝えたのに。時間はあったんだ。'], tone: '「〜だった可能性もある（推測）」の意味にもなります。' }
        ]
      },
      {
        name: '想像・確信のグループ',
        note: '基本は、後悔の意味ではありません。',
        forms: [
          { key: "would've", kana: 'ウダヴ', label: "would've ＋ 過去分詞", ja: '（もしあのとき〜だったら）〜しただろう', nuance: '「もしもの世界」の想像。if の文とセットで使うことが多い。',
            ex: ['I would\'ve gone if I had known.', '知っていたら行ったのに。'], tone: '例外：I would\'ve loved to come.（行きたかったな）のように、残念な気持ちも表せます。' },
          { key: "must've", kana: 'マスタヴ', label: "must've ＋ 過去分詞", ja: '〜したに違いない', nuance: '過去の事実についての、強い推理。',
            ex: ['I must\'ve left it at home.', '家に忘れてきたに違いない。'], tone: '後悔ではなく「たぶん確実にそう」という確信です。' }
        ]
      }
    ],
    compare: {
      lead: '例：昨日、勉強しなかった人に',
      rows: [
        ['You should\'ve studied.', '勉強すべきだったのに！（後悔・お説教）'],
        ['You could\'ve studied.', '勉強できたのに。（もったいない）'],
        ['I would\'ve studied if I had had time.', '時間があったら勉強しただろうな。（想像）'],
        ['You must\'ve studied.', '絶対勉強したでしょ！（確信。テストが満点だったときなど）']
      ]
    },
    cautions: [
      '「後悔は should\'ve と could\'ve の2つだけ」と覚えるのは言い過ぎです。shouldn\'t have（〜しなければよかった）、I wish I had ~、I would\'ve loved to ~（〜したかった）も、後悔・残念を表します。',
      'should\'ve は「もう〜したはず」（They should\'ve arrived by now.）の意味にもなります。',
      '相手に You should\'ve told me. と言うと、責める響きになります。やわらかくするなら、I wish I had known.（知っていたらよかった）や、Next time, just let me know.（次は教えてね）が安全です。',
      '話すときは、should\'ve を「シュダヴ」のように弱く言います。should of と書く間違いがよくありますが、正しくは should have です。'
    ],
    // 判定クイズ：situation = 状況、sentence = 空欄つき英文（___）、options = 選択肢、answer = 正解、full = 完成した英文（表現集と同じもの）
    quiz: [
      { situation: '昨日の夜、電話しなかったことを後悔している。', sentence: 'I ___ called you last night.', options: ["should've", "could've", "would've", "must've"], answer: "should've", full: "I should've called you last night.", why: '「電話すべきだったのに（しなかった）」という後悔。' },
      { situation: '時間はあったから、手伝おうと思えば手伝えたのに。（もったいない）', sentence: 'I ___ helped you. I had time.', options: ["should've", "could've", "would've", "must've"], answer: "could've", full: "I could've helped you. I had time.", why: '「できたのに（しなかった）」。できたこと・選べたことへの後悔は could\'ve。' },
      { situation: 'もし知っていたら、行っただろうな。（もしもの想像）', sentence: 'I ___ gone if I had known.', options: ["should've", "could've", "would've", "must've"], answer: "would've", full: "I would've gone if I had known.", why: 'if の文とセットで、「もしそうなら〜しただろう」という想像は would\'ve。' },
      { situation: '鍵がない！ 家に忘れてきたに違いない。', sentence: 'I ___ left it at home.', options: ["should've", "could've", "would've", "must've"], answer: "must've", full: "I must've left it at home.", why: '過去の事実についての強い推理（〜したに違いない）は must\'ve。' },
      { situation: 'あんなこと、言わなければよかった。', sentence: 'I ___ said that.', options: ["shouldn't have", "should've", "could've", "must've"], answer: "shouldn't have", full: "I shouldn't have said that.", why: '「してしまったこと」への後悔は shouldn\'t have。' },
      { situation: '彼、顔が真っ青。昨日、飲みすぎたに違いない。', sentence: 'He ___ had too much to drink last night.', options: ["should've", "must've", "would've", "shouldn't have"], answer: "must've", full: "He must've had too much to drink last night.", why: '見た様子から「きっとそうだ」と推理しているので must\'ve。' },
      { situation: '彼、まだ来ないね。渋滞にはまっていた可能性もあるかも。', sentence: 'He ___ been stuck in traffic.', options: ["could've", "should've", "would've", "shouldn't have"], answer: "could've", full: "He could've been stuck in traffic.", why: 'could\'ve には「〜だった可能性もある」という推測の意味もあります。確信なら must\'ve。' },
      { situation: '行きたかったけど、仕事で行けなかった。（残念）', sentence: 'I ___ loved to come, but I had to work.', options: ["would've", "should've", "must've", "shouldn't have"], answer: "would've", full: "I would've loved to come.", why: 'I would\'ve loved to ~ は「〜したかったのに」という残念な気持ち。would\'ve でも、この形は後悔・残念を表せます。' },
      { situation: 'もっと早く言えばよかった。（自分への後悔）', sentence: 'I ___ told you earlier.', options: ["should've", "could've", "must've", "would've"], answer: "should've", full: "I should've told you earlier.", why: '「すべきだったのに」という、自分への後悔。' },
      { situation: '「言ってくれたら迎えに行けたのに」と、責めずにやさしく伝えたい。', sentence: 'I ___ picked you up if you had told me.', options: ["could've", "should've", "must've", "shouldn't have"], answer: "could've", full: "I could've picked you up if you had told me.", why: 'できたことを伝える could\'ve は、責める言い方になりにくい。You should\'ve told me. は責めている響きです。' },
      { situation: '彼女、すごく喜んでたね。プレゼント、気に入ったに違いない。', sentence: 'She ___ loved the gift.', options: ["must've", "should've", "could've", "shouldn't have"], answer: "must've", full: "She must've loved the gift.", why: '様子から確信している（〜したに違いない）ので must\'ve。' },
      { situation: '雨が降っていなければ、試合は始まっていただろう。', sentence: 'If it hadn\'t rained, the game ___ started.', options: ["would've", "must've", "should've", "shouldn't have"], answer: "would've", full: "If it hadn't rained, the game would've started.", why: '「もし〜なら…だっただろう」という仮定の話は would\'ve。' }
    ]
  }, {
    id: 'thought-would',
    title: 'I thought ... would be ... to ~',
    short: '思っていたのと違った（予想とのギャップ）',
    intro: '形は「I thought ＋ 主語 ＋ would be ＋ 形容詞 ＋ to 動詞」。意味は「〜は（するのが）…だろうと思っていた（実際は違った）」。thought が過去なので、そのときの予想を表す will が would になります。「最初はそう思ったけど、実際は違った（意外と簡単だった など）」というギャップを話す定番の言い方です。',
    groups: [
      {
        name: '基本の形',
        note: '「過去の時点での予測」なので will → would。後ろに but ...（でも実際は）を続けると、ギャップがはっきり伝わります。',
        forms: [
          { key: 'I thought it would be hard to ~', kana: 'アイ ソーティッ ウッビー', kanaNote: '（would be は弱く速く）', label: 'I thought ＋ it ＋ would be ＋ 形容詞 ＋ to 動詞', ja: '〜するのは難しいだろうと思っていた', nuance: 'it は「to 以下のこと」を指す仮の主語。最初の予想を話す前置きになります。',
            ex: ["I thought it would be hard to make friends here, but it was easy.", 'ここで友達を作るのは難しいと思っていたけど、簡単だった。'], tone: "話すときは I thought it'd be ...（アイソーティッドビー）と縮めることも多いです。" },
          { key: 'I thought Japanese would be hard to learn', kana: 'ウッビー ハード トゥ ラーン', kanaNote: '', label: 'I thought ＋ 物 ＋ would be ＋ 形容詞 ＋ to 動詞', ja: '〜は（するのが）難しいだろうと思っていた', nuance: '主語に物を置く形。主語の Japanese が learn の目的語になっています。',
            ex: ['I thought Japanese would be hard to learn.', '日本語は覚えるのが難しいと思ってた。'], tone: 'to のあとに it を重ねない：hard to learn it は ×。' }
        ]
      },
      {
        name: '形容詞を変える・否定にする',
        note: 'hard 以外の形容詞でもよく使います。予想が「いい方」に外れた話にも、「悪い方」に外れた話にも使えます。',
        forms: [
          { key: 'would be easy / fun / scary', kana: '', kanaNote: '', label: 'I thought it would be ＋ easy / fun / scary / boring ...', ja: '〜だろうと思っていた', nuance: 'easy＝簡単だろう、fun＝楽しいだろう、scary＝怖いだろう、boring＝つまらないだろう。',
            ex: ['I thought it would be scary, but it was really fun.', '怖いと思ってたけど、すごく楽しかった。'], tone: '予想どおりだったときは It was as hard as I thought.（思ったとおり難しかった）。' },
          { key: "I didn't think ... would", kana: 'アイ ディドゥン シンク', kanaNote: '', label: "I didn't think ＋ 主語 ＋ would ＋ 動詞", ja: '〜とは思わなかった', nuance: '否定の予想。「まさか〜とは」といううれしい驚きによく使います。',
            ex: ["I didn't think you would remember my birthday.", '誕生日を覚えててくれるなんて思わなかった。'], tone: "I thought you wouldn't ... より、I didn't think you would ... の方が自然です。" }
        ]
      }
    ],
    compare: {
      lead: '例：「難しい」の予想と感想',
      rows: [
        ['I think it will be hard.', '難しいだろうと思う。（今の予想）'],
        ['I thought it would be hard.', '難しいだろうと思っていた。（前の予想。実際は違ったかも）'],
        ['I thought it was hard.', '難しいと思った。（実際にやってみた感想）'],
        ['It was harder than I thought.', '思ったより難しかった。（予想より悪い方に外れた）'],
        ['It was easier than I thought.', '思ったより簡単だった。（予想よりいい方に外れた）']
      ]
    },
    cautions: [
      'thought のあとは時制をそろえて would にします。I thought it will be hard. は、話し言葉で聞くこともありますが、覚えるのは would の形で。',
      'to のあとに目的語を重ねない：German was hard to learn it.（×）→ German was hard to learn.（○）',
      'scary（物事が怖い）と scared（人が怖がっている）のように、-y / -ful と -ed の形容詞を混ぜないように。I thought it would be stressful.（○）／ I thought it would be stressed.（×）',
      'ギャップを伝えたいときは、but it was easy / but it wasn\'t that bad（そんなに悪くなかった）などを続けます。'
    ],
    quiz: [
      { situation: '日本の生活に慣れるのは大変だと思っていたけど、すぐ慣れた。', sentence: 'I thought it ___ hard to get used to life in Japan.', options: ['would be', 'will be', 'is', 'has been'], answer: 'would be', full: 'I thought it would be hard to get used to life in Japan.', why: 'thought（過去）に合わせて、will be が would be になる。' },
      { situation: 'ドイツ語は覚えるのが難しいと思ってた。', sentence: 'I thought German would be hard to ___.', options: ['learn', 'learn it', 'learning', 'learned'], answer: 'learn', full: 'I thought German would be hard to learn.', why: '主語の German が learn の目的語なので、it を付けない。' },
      { situation: '怖いと思ってたけど、すごく楽しかった！', sentence: 'I thought it would be ___, but it was really fun.', options: ['scary', 'scared', 'fun', 'funny'], answer: 'scary', full: 'I thought it would be scary, but it was really fun.', why: '物事が「怖い」は scary。scared は「（人が）怖がっている」。fun だと but 以下とギャップにならない。' },
      { situation: '英語で話すのは緊張すると思ってたけど、あなたとだと平気。', sentence: "I thought it would be ___ to talk in English, but I'm fine with you.", options: ['stressful', 'stressed', 'stress', 'stressing'], answer: 'stressful', full: "I thought it would be stressful to talk in English, but I'm fine with you.", why: '物事が「ストレスになる」は stressful。stressed は「（人が）ストレスを感じている」。' },
      { situation: '話しにくい話題だと思っていたけど、話せてよかった。', sentence: "I thought it would be hard to talk ___, but I'm glad we did.", options: ['about', 'about it', 'it', 'for'], answer: 'about', full: "I thought it would be hard to talk about, but I'm glad we did.", why: '主語の it（その話題）が talk about の目的語なので、about のあとに it を重ねない。' },
      { situation: 'こんなに楽しいとは思わなかった。（うれしい驚き）', sentence: "I didn't think it ___ be this fun.", options: ['would', 'will', 'was', 'is'], answer: 'would', full: "I didn't think it would be this fun.", why: '過去の否定の予想は I didn\'t think ... would。this fun＝こんなに楽しい。' },
      { situation: 'あなたが誕生日を覚えてるなんて思わなかった。', sentence: "I didn't think you ___ remember my birthday.", options: ['would', 'will', 'did', 'are'], answer: 'would', full: "I didn't think you would remember my birthday.", why: 'thought / didn\'t think の後ろは、will ではなく would。' },
      { situation: '思ったより簡単だった。', sentence: 'It was ___ than I thought.', options: ['easier', 'easy', 'more easy', 'easiest'], answer: 'easier', full: 'It was easier than I thought.', why: '比較級 ＋ than I thought で「思ったより〜」。easy の比較級は easier。' }
    ]
  }, {
    id: 'comparative',
    title: '比較級：-er / more ～ than',
    short: '比べる（比較級）',
    intro: '2つを比べて「〜より…」と言う形です。短い形容詞は -er、長い形容詞は more を前に付け、than のあとに比べる相手を置きます。会話では「〜の方が好き」「前より」「思ったより」の話でよく使います。',
    groups: [
      {
        name: '形の作り方',
        note: '形容詞の長さで形が変わります。迷ったら「短い語（cheap, big, easy）は -er、長い語（expensive, interesting）は more」。',
        forms: [
          { key: '-er than', kana: 'チーパー ザン', kanaNote: '（than は弱く「ザン」）', label: '短い形容詞 ＋ -er ＋ than ～', ja: '～より…だ', nuance: 'cheap → cheaper、easy → easier（y は i にして -er）、big → bigger（最後の文字を重ねる）。',
            ex: ['This place is cheaper than the one near the station.', 'ここ、駅の近くの店より安いね。'], tone: 'hot → hotter、nice → nicer（e で終わる語は -r だけ）。' },
          { key: 'more ～ than', kana: 'モア … ザン', kanaNote: '', label: '長い形容詞 ＋ more ＋ than ～', ja: '～より…だ', nuance: 'expensive, interesting, beautiful, difficult など長い語は、前に more を付けます。',
            ex: ['This restaurant is more expensive than I expected.', 'このレストラン、思ってたより高い。'], tone: 'more と -er を重ねない：more cheaper は ×。' },
          { key: 'better / worse', kana: 'ベター / ワース', kanaNote: '', label: '形が変わる語：good → better、bad → worse', ja: 'もっと良い／もっと悪い', nuance: '体調・天気・気分・英語の上達の話でよく使います。',
            ex: ['I feel much better today.', '今日はだいぶ良くなった。'], tone: 'gooder / more good は ×。many / much → more、far → farther も形が変わります。' }
        ]
      },
      {
        name: '会話でよく使う形',
        note: '「好み」「変化」「思ったより」の話で、毎日のように使います。',
        forms: [
          { key: 'I like A better than B', kana: '', kanaNote: '', label: 'I like A better than B.', ja: 'BよりAの方が好き', nuance: '好みを比べる定番。I like A more than B. でもOK。',
            ex: ['I like summer better than winter.', '冬より夏の方が好き。'], tone: 'Which do you like better, A or B?（AとB、どっちが好き？）で聞けます。' },
          { key: 'much ＋ 比較級', kana: '', kanaNote: '', label: 'much / a lot / a little ＋ 比較級', ja: 'ずっと～／少し～', nuance: '差の大きさを付け足します。',
            ex: ['Your English is much better than my German.', 'あなたの英語は、私のドイツ語よりずっと上手。'], tone: 'very better は ×。much better / a lot better / a little better。' },
          { key: '～er and ～er', kana: '', kanaNote: '', label: '比較級 and 比較級', ja: 'だんだん～', nuance: '変化していく様子を言います。',
            ex: ["It's getting colder and colder.", 'だんだん寒くなってきたね。'], tone: '長い語は more and more interesting（だんだん面白く）。' },
          { key: '～er than I thought', kana: '', kanaNote: '', label: '比較級 ＋ than I thought / than I expected', ja: '思ったより～', nuance: '予想とのギャップ。文法ノート「I thought ... would be」とセットで覚えると便利です。',
            ex: ['It was easier than I thought.', '思ったより簡単だった。'], tone: '悪い方に外れたなら harder / more difficult than I thought。' }
        ]
      }
    ],
    compare: {
      lead: '例：2つのカフェを比べる',
      rows: [
        ['This cafe is nice.', 'このカフェ、いいね。（比べていない）'],
        ['This cafe is nicer than that one.', 'このカフェの方が、あっちよりいい。（2つを比べる）'],
        ['This cafe is the nicest in this area.', 'このカフェがこの辺で一番いい。（最上級：3つ以上の中で一番）'],
        ['This cafe is as nice as that one.', 'このカフェは、あっちと同じくらいいい。（同じくらい）'],
        ["This cafe isn't as nice as that one.", 'このカフェは、あっちほど良くない。（やわらかく「劣る」）']
      ]
    },
    cautions: [
      'more と -er を重ねない：more easier（×）→ easier（○）。',
      '比較級を強めるのは much / a lot / far。very better は ×。',
      'than のあとの「私」は、会話では than me が普通です（She is taller than me.）。',
      'not as ～ as（〜ほどじゃない）は、相手の物や好きな物を比べるときに角が立ちにくい言い方です。',
      'as ～ as の応用（as soon as / as long as / as far as I know / twice as ～ as）は「as ～ as の使い方」の項目へ。'
    ],
    quiz: [
      { situation: '駅前の店より、ここの方が安い。', sentence: 'This place is ___ than the one near the station.', options: ['cheaper', 'more cheap', 'cheapest', 'more cheaper'], answer: 'cheaper', full: 'This place is cheaper than the one near the station.', why: '短い形容詞 cheap は -er。more と -er は重ねない。' },
      { situation: 'このレストラン、思ってたより高い。', sentence: 'This restaurant is ___ than I expected.', options: ['more expensive', 'expensiver', 'most expensive', 'expensive'], answer: 'more expensive', full: 'This restaurant is more expensive than I expected.', why: '長い形容詞 expensive は more ～。' },
      { situation: '昨日は熱があったけど、今日はだいぶ良くなった。', sentence: 'I feel much ___ today.', options: ['better', 'gooder', 'more good', 'best'], answer: 'better', full: 'I feel much better today.', why: 'good / well の比較級は better。' },
      { situation: '冬より夏の方が好き。', sentence: 'I like summer ___ than winter.', options: ['better', 'good', 'best', 'well'], answer: 'better', full: 'I like summer better than winter.', why: '好みを比べるときは like A better than B。' },
      { situation: 'あなたの英語は、私のドイツ語よりずっと上手。', sentence: 'Your English is ___ better than my German.', options: ['much', 'very', 'more', 'so'], answer: 'much', full: 'Your English is much better than my German.', why: '比較級を強めるのは much / a lot。very better とは言わない。' },
      { situation: 'だんだん寒くなってきたね。', sentence: "It's getting ___ and colder.", options: ['colder', 'cold', 'more cold', 'coldest'], answer: 'colder', full: "It's getting colder and colder.", why: '比較級 and 比較級 で「だんだん〜」。' },
      { situation: 'ここからの景色の方が、お寺からの景色より綺麗。', sentence: 'The view here is ___ than the one at the temple.', options: ['more beautiful', 'beautifuler', 'most beautiful', 'beautiful'], answer: 'more beautiful', full: 'The view here is more beautiful than the one at the temple.', why: 'beautiful は長い語なので more ～。' },
      { situation: 'このカフェは、あっちほど混んでない。', sentence: "This cafe isn't ___ crowded as that one.", options: ['as', 'more', 'so much', 'than'], answer: 'as', full: "This cafe isn't as crowded as that one.", why: 'not as ～ as で「〜ほど…ではない」。' }
    ]
  }, {
    id: 'frequency',
    title: '頻度：always / usually / often / sometimes / never',
    short: 'どのくらいの頻度？',
    intro: '「どのくらいの頻度でするか」を言う副詞と、回数を言う言い方（twice a week など）です。副詞を置く場所は「一般動詞の前・be動詞のあと」が基本。お互いの習慣や生活を話すときに欠かせません。',
    groups: [
      {
        name: '頻度の副詞（だいたいの割合）',
        note: '上から順に「よくする → しない」。％はだいたいの目安です。',
        forms: [
          { key: 'always', kana: 'オールウェイズ', kanaNote: '', label: 'always（ほぼ100%）', ja: 'いつも', nuance: '例外がほとんどないこと。',
            ex: ['I always drink coffee in the morning.', '朝はいつもコーヒーを飲む。'], tone: '相手に You always ～. と言うと「いつも〜するよね」と責めて聞こえることがあります。' },
          { key: 'usually', kana: 'ユージュアリー', kanaNote: '', label: 'usually（約80%）', ja: 'たいてい・ふだんは', nuance: '自分の習慣を話すときに一番使いやすい語です。',
            ex: ['I usually cook at home on weekdays.', '平日はたいてい家で料理する。'], tone: 'normally もほぼ同じ意味で使えます。' },
          { key: 'often', kana: 'オーフン', kanaNote: '（t は読まないことが多い）', label: 'often（約60%）', ja: 'よく', nuance: '「しょっちゅう」まではいかないけど、よくすること。',
            ex: ['We often go to that cafe.', 'あのカフェにはよく行く。'], tone: 'How often ...?（どのくらいの頻度で？）の質問にも使います。' },
          { key: 'sometimes', kana: 'サムタイムズ', kanaNote: '', label: 'sometimes（約40%）', ja: 'ときどき', nuance: '文の最初や最後にも置ける、自由な語です。',
            ex: ['I sometimes watch German movies.', 'ときどきドイツの映画を見る。'], tone: 'Sometimes I feel lonely. のように文頭にも置けます。' },
          { key: 'rarely / never', kana: 'レアリー / ネヴァー', kanaNote: '', label: 'rarely（約5%） / never（0%）', ja: 'めったに〜ない／全然〜ない', nuance: 'これ自体が否定の意味。not と一緒に使いません。',
            ex: ['I rarely eat breakfast.', '朝ごはんはめったに食べない。'], tone: "I don't never ～. は ×。I never ～. だけでOK。" }
        ]
      },
      {
        name: '回数で言う・頻度を聞く',
        note: '具体的に言いたいときは回数で。文の最後に置きます。',
        forms: [
          { key: 'once / twice a week', kana: 'ワンス / トゥワイス', kanaNote: '', label: '回数 ＋ a day / a week / a month', ja: '1日／1週間／1か月に〜回', nuance: 'once＝1回、twice＝2回、3回以上は three times。',
            ex: ['I go to the gym twice a week.', '週に2回ジムに行く。'], tone: 'every day（毎日）、every other day（1日おき）、every weekend（毎週末）も便利。' },
          { key: 'How often ...?', kana: 'ハウ オーフン', kanaNote: '', label: 'How often do you ～?', ja: 'どのくらいの頻度で〜する？', nuance: '相手の習慣を聞く質問。答えは頻度の副詞か回数で。',
            ex: ['How often do you talk to your family?', '家族とはどのくらいの頻度で話す？'], tone: 'How many times ...? は「何回？」と回数そのものを聞く言い方。' }
        ]
      },
      {
        name: '会話でよく聞くその他の言い方',
        note: '基本の6つに加えて、話し言葉でよく出てくるものです。意味が近い語どうしでまとめました。',
        forms: [
          { key: 'hardly ever', kana: 'ハードリー エヴァー', kanaNote: '', label: 'hardly ever（めったに〜ない・rarely とほぼ同じ）', ja: 'めったに〜ない', nuance: '会話では rarely より自然でよく使われます。置く場所は一般動詞の前。',
            ex: ['I hardly ever eat out.', '外食はほとんどしない。'], tone: 'hardly never は ×。hardly ever か never のどちらかに。' },
          { key: 'all the time', kana: 'オール ザ タイム', kanaNote: '', label: 'all the time（しょっちゅう）／ most of the time（たいてい）', ja: 'しょっちゅう／たいてい', nuance: '文の最後に置きます。all the time は always より口語的、most of the time は usually の言い換え。',
            ex: ['We text each other all the time.', 'しょっちゅうメッセージを送り合ってるね。'], tone: '相手の行動に all the time を使うと、always と同じく文句に聞こえることがあります。' },
          { key: 'once in a while', kana: 'ワンス イン ナ ワイル', kanaNote: '', label: 'once in a while / every now and then（たまに）', ja: 'たまに', nuance: 'sometimes より少なめの頻度。文の最後に置くことが多いです。',
            ex: ['I go to the movies alone once in a while.', 'たまに、一人で映画を見に行く。'], tone: 'occasionally も同じ意味ですが、少しかたい言い方。seldom（めったに〜ない）は会話ではあまり使いません。' },
          { key: 'barely（頻度ではなく程度）', kana: 'ベアリー', kanaNote: '', label: 'barely ＋ 動詞（量が少ない・ぎりぎり）', ja: 'ほとんど〜ない／かろうじて・ぎりぎり', nuance: '回数ではなく「量・程度」が少ないことを言います。寝た時間、聞こえた量、間に合ったかどうか、など。',
            ex: ['I barely slept last night.', '昨日はほとんど寝てない。'], tone: 'I barely made it.（ぎりぎり間に合った）、I could barely hear you.（ほとんど聞こえなかった）。回数が少ないなら hardly ever / rarely。' }
        ]
      }
    ],
    compare: {
      lead: '例：「カフェに行く」頻度',
      rows: [
        ['I always go to cafes on weekends.', '週末はいつもカフェに行く。（ほぼ毎回）'],
        ['I usually go to cafes on weekends.', '週末はたいていカフェに行く。'],
        ['I often go to cafes.', 'カフェにはよく行く。'],
        ['I sometimes go to cafes.', 'ときどきカフェに行く。'],
        ['I rarely go to cafes.', 'カフェにはめったに行かない。'],
        ['I never go to cafes.', 'カフェには全然行かない。']
      ]
    },
    cautions: [
      "置く場所：一般動詞の前（I usually cook.）、be動詞のあと（I'm usually busy.）、助動詞のあと（I can always help.）。",
      'never / rarely は否定の意味なので、not を付けない。',
      'every のあとは単数：every weekend（○）、every weekends（×）。',
      'barely / hardly ever / rarely / never は、どれも否定の意味を含むので not を付けない：I don\'t barely sleep.（×）',
      'barely は「量・程度が少ない」、hardly ever / rarely は「回数が少ない」。I barely slept.（寝た時間がほとんどない）と I hardly ever sleep in.（寝坊はめったにしない）は別の意味。',
      "always を相手の行動に使うと文句に聞こえやすい（You're always late.）。気持ちを伝えるなら sometimes や I feel like ～ でやわらげます。",
      'someday / one day / sometime は頻度ではなく「いつのことか」を言う表現。sometimes（ときどき）と sometime（いつか）の違いは「時の表現」のトピックへ。'
    ],
    quiz: [
      { situation: '平日はたいてい家で料理する。', sentence: 'I ___ cook at home on weekdays.', options: ['usually', 'never', 'rarely', 'once'], answer: 'usually', full: 'I usually cook at home on weekdays.', why: '「たいてい（約80%）」は usually。一般動詞 cook の前に置く。' },
      { situation: '朝ごはんはめったに食べない。', sentence: 'I ___ eat breakfast.', options: ['rarely', 'often', 'always', "don't rarely"], answer: 'rarely', full: 'I rarely eat breakfast.', why: 'rarely 自体が「めったに〜ない」。not と一緒に使わない。' },
      { situation: '平日はたいてい忙しい。（be動詞の文）', sentence: '___ on weekdays.', options: ["I'm usually busy", 'I usually am busy', 'Usually I busy', "I'm busy usually always"], answer: "I'm usually busy", full: "I'm usually busy on weekdays.", why: 'be動詞（am）のあとに頻度の副詞を置く。' },
      { situation: '週に2回ジムに行く。', sentence: 'I go to the gym ___ a week.', options: ['twice', 'two', 'two time', 'second'], answer: 'twice', full: 'I go to the gym twice a week.', why: '2回は twice。3回以上は three times のように言う。' },
      { situation: '家族とはどのくらいの頻度で話す？', sentence: 'How ___ do you talk to your family?', options: ['often', 'many', 'much', 'long'], answer: 'often', full: 'How often do you talk to your family?', why: '頻度を聞くのは How often。How long は「どのくらいの時間」。' },
      { situation: 'ときどきドイツの映画を見る。', sentence: 'I ___ watch German movies.', options: ['sometimes', 'always', 'never', 'usually not'], answer: 'sometimes', full: 'I sometimes watch German movies.', why: '「ときどき（約40%）」は sometimes。' },
      { situation: '辛いものは全然食べない。', sentence: 'I ___ eat spicy food.', options: ['never', "don't never", 'not ever', 'always'], answer: 'never', full: 'I never eat spicy food.', why: 'never だけで否定になる。don\'t never は ×。' },
      { situation: '毎週末、一緒に出かけようね。', sentence: "Let's go out together ___ weekend.", options: ['every', 'all', 'each of', 'always'], answer: 'every', full: "Let's go out together every weekend.", why: 'every ＋ 単数名詞で「毎〜」。every weekends は ×。' },
      { situation: '外食はほとんどしない。', sentence: 'I ___ eat out.', options: ['hardly ever', 'hardly never', 'barely not', 'always'], answer: 'hardly ever', full: 'I hardly ever eat out.', why: 'hardly ever＝めったに〜ない（会話でよく使う）。hardly never は ×。' },
      { situation: '昨日はほとんど寝てない。', sentence: 'I ___ slept last night.', options: ['barely', 'rarely', 'hardly ever', 'sometimes'], answer: 'barely', full: 'I barely slept last night.', why: '寝た「量」が少ないので barely。rarely / hardly ever は「回数」が少ないときに使う。' },
      { situation: 'ぎりぎり電車に間に合った。', sentence: 'I ___ made the train.', options: ['barely', 'hardly ever', 'rarely', 'never'], answer: 'barely', full: 'I barely made the train.', why: 'barely には「かろうじて・ぎりぎり（〜できた）」の意味もある。' },
      { situation: 'しょっちゅうメッセージを送り合ってるね。', sentence: 'We text each other ___.', options: ['all the time', 'always time', 'every times', 'all times'], answer: 'all the time', full: 'We text each other all the time.', why: 'all the time を文の最後に置いて「しょっちゅう」。' },
      { situation: 'たまに、一人で映画を見に行く。', sentence: 'I go to the movies alone ___.', options: ['once in a while', 'once a while', 'one time while', 'in once a while'], answer: 'once in a while', full: 'I go to the movies alone once in a while.', why: 'once in a while＝たまに（sometimes より少なめ）。' }
    ]
  }, {
    id: 'time-someday',
    title: '時の表現：someday / one day / sometime / the other day',
    short: 'いつのこと？（頻度とのちがい）',
    intro: 'someday や one day は「どのくらいの頻度か」ではなく「いつのことか」を言う表現です。頻度の sometimes（ときどき）と、時の sometime（いつか）は s 1文字で意味が変わるので要注意。置く場所はふつう文の最後（または最初）です。',
    groups: [
      {
        name: '未来の「いつか」',
        note: '遠い順に：someday（いつか叶えば）→ one day（いつか）→ sometime（そのうち・近いうち）。',
        forms: [
          { key: 'someday', kana: 'サムデイ', kanaNote: '', label: 'someday（いつか・遠い未来）', ja: 'いつか', nuance: '未来だけに使います。「いつ叶うかは分からないけど」という夢や願いの雰囲気。',
            ex: ['I hope we can live together someday.', 'いつか一緒に暮らせたらいいな。'], tone: 'some day と2語で書いてもOK。過去の「ある日」には使えません。' },
          { key: 'one day（未来）', kana: 'ワン デイ', kanaNote: '', label: 'one day（いつか）', ja: 'いつか', nuance: '未来の意味では someday とほぼ同じ。少し「きっと」という気持ちが強めです。',
            ex: ["One day, I'll visit your hometown.", 'いつか、あなたの地元に行くね。'], tone: '文の最初に置いて One day, ～. とすることが多いです。' },
          { key: 'sometime', kana: 'サムタイム', kanaNote: '（s なし）', label: 'sometime（そのうち・〜のどこかで）', ja: 'そのうち／〜のどこかで', nuance: 'someday より近い未来。軽いお誘いや予定の幅を言うときに使います。',
            ex: ["Let's have lunch sometime next week.", '来週のどこかでランチしよう。'], tone: 'Call me sometime.（そのうち電話してね）。s を付けると sometimes（ときどき＝頻度）になるので注意。' },
          { key: 'one of these days', kana: 'ワン ノヴ ジーズ デイズ', kanaNote: '', label: 'one of these days / someday soon（近いうちに）', ja: '近いうちに（そのうちきっと）', nuance: '「遠くないうちに必ず」という気持ち。文の最初か最後に。',
            ex: ["Let's go to Germany together one of these days.", '近いうちに一緒にドイツに行こうね。'], tone: 'soon（すぐに）よりは少し先、someday よりは近いイメージ。' }
        ]
      },
      {
        name: '過去の「ある日」「このあいだ」',
        note: '過去の話を始めるときの表現。動詞は過去形にします。',
        forms: [
          { key: 'one day（過去）', kana: 'ワン デイ', kanaNote: '', label: 'one day（ある日）', ja: 'ある日', nuance: '昔話やエピソードの書き出し。one day は過去にも未来にも使える唯一の語です。',
            ex: ['One day, I got lost in Kyoto.', 'ある日、京都で道に迷ったんだ。'], tone: 'someday は過去には使えない：Someday I met her.（×）→ One day I met her.（○）' },
          { key: 'the other day', kana: 'ジ アザー デイ', kanaNote: '', label: 'the other day（先日・このあいだ）', ja: '先日・このあいだ', nuance: '数日〜2週間くらい前のこと。過去にしか使いません。',
            ex: ['I saw a great movie the other day.', 'このあいだ、いい映画を見たよ。'], tone: '「別の日」ではありません。未来の「また別の日に」は another day（Let\'s do it another day.）。' },
          { key: 'once', kana: 'ワンス', kanaNote: '', label: 'once（かつて・昔一度）', ja: 'かつて・昔', nuance: '過去の文で動詞の前に置くと「昔〜したことがある」。',
            ex: ['I once lived in Osaka.', '昔、大阪に住んでいたことがある。'], tone: '文の最後の once a week（週に1回）は頻度。置く場所で意味が変わります。' }
        ]
      }
    ],
    compare: {
      lead: '例：s 1文字・置く場所で変わる',
      rows: [
        ['I sometimes cook.', 'ときどき料理する。（sometimes：頻度）'],
        ["Let's cook together sometime.", 'そのうち一緒に料理しよう。（sometime：時）'],
        ['I want to cook for you someday.', 'いつかあなたに料理を作りたい。（someday：遠い未来）'],
        ['One day, I cooked for my friends.', 'ある日、友達に料理を作った。（one day：過去）'],
        ['I cooked curry the other day.', 'このあいだカレーを作った。（the other day：先日）']
      ]
    },
    cautions: [
      '頻度（sometimes / often など）は「どのくらい」、時（someday / one day など）は「いつ」。頻度の副詞は動詞の前、時の表現は文の最後か最初が基本。',
      'sometimes（ときどき）と sometime（いつか・そのうち）は別の語。s があると頻度。',
      'someday は未来だけ。過去の「ある日」は one day。',
      'the other day は過去の「先日」。未来の「別の日に」は another day。'
    ],
    quiz: [
      { situation: 'いつか一緒に暮らせたらいいな。', sentence: 'I hope we can live together ___.', options: ['someday', 'sometimes', 'the other day', 'once'], answer: 'someday', full: 'I hope we can live together someday.', why: '未来の夢・願いは someday。sometimes は「ときどき」で頻度。' },
      { situation: 'ときどきドイツ料理を作る。', sentence: 'I ___ cook German food.', options: ['sometimes', 'sometime', 'someday', 'one day'], answer: 'sometimes', full: 'I sometimes cook German food.', why: '「ときどき」は頻度なので s つきの sometimes。' },
      { situation: '来週のどこかでランチしよう。', sentence: "Let's have lunch ___ next week.", options: ['sometime', 'sometimes', 'the other day', 'once'], answer: 'sometime', full: "Let's have lunch sometime next week.", why: '「〜のどこかで・そのうち」は s なしの sometime。' },
      { situation: 'ある日、京都で道に迷ったんだ。', sentence: '___, I got lost in Kyoto.', options: ['One day', 'Someday', 'Sometime', 'Another day'], answer: 'One day', full: 'One day, I got lost in Kyoto.', why: '過去の「ある日」は one day。someday は未来だけ。' },
      { situation: 'このあいだ、いい映画を見たよ。', sentence: 'I saw a great movie ___.', options: ['the other day', 'another day', 'someday', 'one of these days'], answer: 'the other day', full: 'I saw a great movie the other day.', why: '過去の「先日・このあいだ」は the other day。' },
      { situation: '今日は無理だから、また別の日にしよう。', sentence: "Let's do it ___.", options: ['another day', 'the other day', 'sometimes', 'once'], answer: 'another day', full: "Let's do it another day.", why: '未来の「別の日に」は another day。the other day は過去の「先日」。' },
      { situation: 'いつか、あなたの地元に行くね。', sentence: "___, I'll visit your hometown.", options: ['One day', 'The other day', 'Sometimes', 'Once'], answer: 'One day', full: "One day, I'll visit your hometown.", why: 'one day は未来の「いつか」にも使える。' },
      { situation: '昔、大阪に住んでいたことがある。', sentence: 'I ___ lived in Osaka.', options: ['once', 'sometime', 'someday', 'one of these days'], answer: 'once', full: 'I once lived in Osaka.', why: '過去の文で動詞の前の once は「かつて・昔」。' },
      { situation: '近いうちに一緒にドイツに行こうね。', sentence: "Let's go to Germany together ___.", options: ['one of these days', 'the other day', 'sometimes', 'once a week'], answer: 'one of these days', full: "Let's go to Germany together one of these days.", why: 'one of these days＝近いうちに（そのうちきっと）。' },
      { situation: 'そのうち電話してね。', sentence: 'Call me ___.', options: ['sometime', 'sometimes', 'the other day', 'one day ago'], answer: 'sometime', full: 'Call me sometime.', why: '軽いお誘いの「そのうち」は sometime。' }
    ]
  }, {
    id: 'long-time',
    title: '久しぶり：It\'s been a while / for the first time in ～',
    short: '「〜ぶり」「久しぶりに〜」',
    intro: '「久しぶり」はもともと「久しく（長いあいだ）〜なかった」という意味。英語も同じ発想で、「しばらくの間〜していない（haven\'t ～ in a while）」「前回から時間がたった（It\'s been a while since ～）」「この期間の中で初めて（for the first time in ～）」と言います。in a while / in three years の in は「その期間の中で」。I ate ramen after a long time. は意味は通じますが、少し不自然です。',
    groups: [
      {
        name: '会ったときの第一声：どのくらいぶり？で選ぶ',
        note: '「久しぶり」の強さは、会っていなかった期間で変わります。迷ったら It\'s so good to see you! ＋ How have you been? が万能。',
        forms: [
          { key: 'How are you? / How\'s it going?', kana: 'ハウズ イット ゴーイング', kanaNote: '', label: '毎日〜数日ぶり：How are you? / How\'s it going?', ja: '元気？・調子どう？', nuance: 'ふだんのあいさつ。「久しぶり」の気持ちは入らない。', 
            ex: ["Hey! How's it going?", 'やあ、調子どう？'], tone: '返事は Good! / Pretty good! How about you?' },
          { key: 'How have you been?', kana: 'ハウ ヴ ユー ビーン', kanaNote: '（have は弱く「ヴ」）', label: '1〜2週間ぶり：It\'s so good to see you! How have you been?', ja: '会えてうれしい！元気にしてた？', nuance: 'How have you been? は「この前から今日まで」を聞く現在完了。10日ぶりくらいにぴったり。',
            ex: ["Hey! It's so good to see you! How have you been?", '会えてうれしい！元気にしてた？'], tone: "返事は I've been good! / I've been busy, but I'm doing well." },
          { key: "It's been a while!", kana: '', kanaNote: '', label: '数週間〜数か月ぶり：It\'s been a while!', ja: '久しぶり！', nuance: '「しばらく会ってなかったね」。10日でも言えるが、少し大げさに聞こえることも。',
            ex: ["It's been a while! You look great!", '久しぶり！元気そうだね！'], tone: 'You look great!（元気そう・すてき）とセットで。' },
          { key: 'Long time no see!', kana: '', kanaNote: '', label: '何か月〜何年ぶり：Long time no see! / It\'s been ages! / It\'s been forever!', ja: 'すっごく久しぶり！', nuance: '長い期間会っていないとき。数日〜10日で言うと冗談っぽくなる。',
            ex: ["Long time no see! It's been ages!", 'すっごく久しぶり！何年ぶり？'], tone: 'It\'s been forever! は大げさに言うくだけた言い方。' }
        ]
      },
      {
        name: 'あいさつの「久しぶり！」',
        note: '会ったとき・連絡したときの第一声。',
        forms: [
          { key: "It's been a while!", kana: 'イッツ ビーン ナ ワイル', kanaNote: '', label: "It's been a while! / Long time no see!", ja: '久しぶり！', nuance: "It's been a while. が一番使いやすい。Long time no see! はくだけた言い方で、親しい相手に。",
            ex: ["It's been a while! How have you been?", '久しぶり！元気にしてた？'], tone: "もっと長いなら It's been ages! / It's been forever!（すごく久しぶり！）。How have you been?（元気にしてた？）とセットで。" },
          { key: 'How long has it been?', kana: 'ハウ ロング ハズ イット ビーン', kanaNote: '', label: 'How long has it been (since ～)?', ja: '何年（何か月）ぶり？', nuance: '「どのくらいぶり？」と聞く言い方。答えは It\'s been ～. で。',
            ex: ['How long has it been since we last met?', '最後に会ってからどのくらいぶりだっけ？'], tone: "答え方：It's been two years.（2年ぶりだね）" }
        ]
      },
      {
        name: '「〜ぶり」：期間を言う',
        note: "It's been ＋ 期間 ＋ since ＋ 過去の文。since のあとは過去形。",
        forms: [
          { key: "It's been ～ since ...", kana: 'イッツ ビーン ～ シンス', kanaNote: '', label: "It's been ＋ 期間 ＋ since ＋ 過去形", ja: '〜して以来、〇〇ぶり', nuance: '「最後に〜してから〇年たつ」＝「〇年ぶり」。',
            ex: ["It's been five years since I came here.", 'ここに来るのは5年ぶり。'], tone: "期間をぼかすなら It's been a long time since ～ / It's been ages since ～。" },
          { key: 'for the first time in ～', kana: 'フォー ザ ファースト タイム イン', kanaNote: '', label: '過去形 ＋ for the first time in ＋ 期間', ja: '〇年ぶりに〜した', nuance: '「〇年の中で初めて」＝「〇年ぶりに」。期間は in のあと。',
            ex: ['I went back to my hometown for the first time in three years.', '3年ぶりに地元に帰った。'], tone: '期間をぼかすなら for the first time in a while / in years / in ages（久しぶりに）。' }
        ]
      },
      {
        name: '「久しぶりに〜する」「〜するの久しぶり」',
        note: '「しばらくしていなかった」と現在完了の否定で言うのが一番自然です。',
        forms: [
          { key: "I haven't ～ in a while", kana: 'アイ ハヴント ～ イン ナ ワイル', kanaNote: '', label: "I haven't ＋ 過去分詞 ＋ in a while / in years", ja: 'しばらく〜していない＝〜するの久しぶり', nuance: '「これやるの久しぶりなんだよね」はこの形。in a while（しばらく）、in ages（ずいぶん長く）、in years（何年も）。',
            ex: ["I haven't done this in a while.", 'これやるの久しぶりなんだよね。'], tone: "for a while でもOK：I haven't done this for a while." },
          { key: "It's been a while since I ～", kana: '', kanaNote: '', label: "It's been a while since I ＋ 過去形", ja: '〜するのは久しぶり', nuance: '今まさにしていることにも使えます（食べながら・遊びながら）。',
            ex: ["It's been a while since I had sushi.", 'お寿司は久しぶりに食べるよ。'], tone: "食べる前なら I haven't had sushi in ages!（お寿司、すごく久しぶり！）" },
          { key: 'again after so long', kana: '', kanaNote: '', label: 'It\'s so good to ～ again after so long.', ja: '久しぶりに〜できてうれしい', nuance: 'again（また）だけでは「久しぶり」の感じは弱い（先週会った人にも使える）。after so long（こんなに長くたって）を足すと、はっきり久しぶりになります。',
            ex: ["It's so good to see you again after so long.", '久しぶりに会えて本当にうれしい。'], tone: "It's been a while! It's so good to see you.（久しぶり！会えてうれしい）のように、あいさつと組み合わせてもOK。" }
        ]
      }
    ],
    compare: {
      lead: '例：「ラーメン」を久しぶりに食べる',
      rows: [
        ["I haven't had ramen in a while.", 'ラーメン、しばらく食べてない。（久しぶり）'],
        ["It's been a while since I had ramen.", 'ラーメンは久しぶり。'],
        ['I had ramen for the first time in a while.', '久しぶりにラーメンを食べた。'],
        ['I had ramen for the first time in two years.', '2年ぶりにラーメンを食べた。'],
        ['I ate ramen after a long time.', '（意味は通じるが不自然。上の言い方がおすすめ）']
      ]
    },
    cautions: [
      "It's been a while の It's は It has（現在完了）。後ろに been や過去分詞が来たら has、それ以外（It's 3 o'clock / It's cold）は is。受け身ではありません。",
      'in a while / in years / in three years の in は「その期間の中で」。haven\'t ～ in a while＝期間の中で一度もない、for the first time in ～＝期間の中で初めて。',
      '会ったときの「久しぶり」は期間で選ぶ：数日＝How are you?／1〜2週間＝It\'s so good to see you! How have you been?／数週間〜数か月＝It\'s been a while!／何か月〜年＝Long time no see!',
      '「久しぶりに〜した」を after a long time にしない。for the first time in a while が自然。',
      '「〇年ぶり」の期間は in のあと：for the first time in three years（○）、for three years（×：3年間、の意味になる）。',
      "It's been ～ since のあとは過去形：since I came here（○）、since I have come（×）。",
      "I haven't ～ in a while の動詞は過去分詞：I haven't eaten / seen / done / been（been は「行った」の意味）。"
    ],
    quiz: [
      { situation: '（会ったとき）久しぶり！元気にしてた？', sentence: "It's been ___! How have you been?", options: ['a while', 'long time', 'after a long', 'first time'], answer: 'a while', full: "It's been a while! How have you been?", why: "It's been a while.＝久しぶり。一番使いやすいあいさつ。" },
      { situation: 'これやるの久しぶりなんだよね。', sentence: "I haven't done this ___.", options: ['in a while', 'after a while', 'since a while', 'a while ago'], answer: 'in a while', full: "I haven't done this in a while.", why: "haven't ＋ 過去分詞 ＋ in a while で「しばらくしていない＝久しぶり」。" },
      { situation: '3年ぶりに地元に帰った。', sentence: 'I went back to my hometown ___ three years.', options: ['for the first time in', 'after', 'for', 'since'], answer: 'for the first time in', full: 'I went back to my hometown for the first time in three years.', why: '「〇年ぶりに」は for the first time in ＋ 期間。for three years だと「3年間」。' },
      { situation: 'ここに来るのは5年ぶり。', sentence: "It's been five years ___ I came here.", options: ['since', 'for', 'after', 'when'], answer: 'since', full: "It's been five years since I came here.", why: "It's been ＋ 期間 ＋ since ＋ 過去形。" },
      { situation: 'お寿司は久しぶりに食べるよ。', sentence: "It's been a while since I ___ sushi.", options: ['had', 'have', 'have had', 'having'], answer: 'had', full: "It's been a while since I had sushi.", why: 'since のあとは過去形（had）。' },
      { situation: '久しぶりにラーメンを食べた。', sentence: 'I had ramen ___.', options: ['for the first time in a while', 'after a long time ago', 'since a while', 'in the first time'], answer: 'for the first time in a while', full: 'I had ramen for the first time in a while.', why: '「久しぶりに〜した」は for the first time in a while が自然。' },
      { situation: '最後に会ってからどのくらいぶりだっけ？', sentence: 'How long has it been ___ we last met?', options: ['since', 'for', 'from', 'after'], answer: 'since', full: 'How long has it been since we last met?', why: 'How long has it been since ～?＝〜してからどのくらいぶり？' },
      { situation: '久しぶりに会えて本当にうれしい。', sentence: "It's so good to see you again ___.", options: ['after so long', 'after long', 'in so long', 'since long'], answer: 'after so long', full: "It's so good to see you again after so long.", why: 'again だけでは久しぶり感が弱い。after so long（こんなに長くたって）で「久しぶり」がはっきりする。' },
      { situation: 'お寿司、すごく久しぶり！（食べる前に）', sentence: "I haven't had sushi in ___!", options: ['ages', 'age', 'long', 'a long'], answer: 'ages', full: "I haven't had sushi in ages!", why: 'in ages＝ずいぶん長いこと。複数形 ages で。' },
      { situation: 'ドイツ語を話すのは久しぶり。', sentence: "I haven't ___ German in years.", options: ['spoken', 'spoke', 'speak', 'speaking'], answer: 'spoken', full: "I haven't spoken German in years.", why: "haven't のあとは過去分詞（spoken）。in years＝何年も。" },
      { situation: '（10日ぶりに会って）会えてうれしい！元気にしてた？', sentence: "It's so good to see you! How ___ you been?", options: ['have', 'are', 'did', 'do'], answer: 'have', full: "It's so good to see you! How have you been?", why: 'How have you been?＝この前から今まで元気だった？（現在完了）。1〜2週間ぶりにぴったり。' },
      { situation: '（何年かぶりに会って）すっごく久しぶり！', sentence: '___ time no see!', options: ['Long', 'Much', 'Many', 'Far'], answer: 'Long', full: 'Long time no see!', why: 'Long time no see! は長い期間会っていなかったときのあいさつ。' },
      { situation: '（会って）久しぶり！元気そうだね！', sentence: "It's been a while! You look ___!", options: ['great', 'greatly', 'well done', 'greatness'], answer: 'great', full: "It's been a while! You look great!", why: 'look のあとは形容詞 great。You look great! は会ったときの定番のほめ言葉。' }
    ]
  }, {
    id: 'lately-recently',
    title: '「最近」の言い方：recently / lately / these days',
    short: '「最近」recently・lately・these days',
    intro: '日本語の「最近」は、英語では3つに分かれます。①最近〜した（1回の出来事）＝ recently、②ここ最近ずっと〜している（今も続いている）＝ lately、③最近は〜する（今の習慣・状態）＝ these days。迷ったら動詞の形で決めます：過去形なら recently、have been / haven\'t なら lately、現在形なら these days。',
    groups: [
      {
        name: 'recently（つい最近〜した）',
        note: '1回きりの出来事や変化。過去形と一緒に使えるのは recently。迷ったらこれ。',
        forms: [
          { key: 'recently ＋ 過去形', kana: 'リースントリー', kanaNote: '', label: 'recently ＋ 過去形（最近〜した）', ja: '最近〜した', nuance: '「最近ある出来事があった」。買った・始めた・引っ越した など。',
            ex: ['I bought a new watch recently.', '最近、新しい時計を買ったんだ。'], tone: '置き場所は文の最後か、動詞の前（I recently bought ～）。' },
          { key: 'recently ＋ 疑問文', kana: 'リースントリー', kanaNote: '', label: 'Have you ＋ 過去分詞 ＋ recently?（最近〜した？）', ja: '最近〜した？', nuance: '相手に最近の出来事を聞くとき。ここは lately でもOK。',
            ex: ['Have you seen any good movies recently?', '最近、何かいい映画見た？'], tone: 'Did you ～ recently? でも通じます。' }
        ]
      },
      {
        name: 'lately（ここ最近ずっと）',
        note: '今も続いている状態や習慣。have been ～ / haven\'t ～ と一緒に使うことが多い。',
        forms: [
          { key: 'have been ＋ lately', kana: 'レイトリー', kanaNote: '', label: "I've been ～ lately.（最近ずっと〜）", ja: '最近ずっと〜だ', nuance: 'しばらく前から今まで続いている感じ。',
            ex: ["I've been really busy lately.", '最近ずっと忙しくて。'], tone: 'lately は過去形の1回の出来事にはふつう使わない：I bought a watch lately.（△）' },
          { key: "haven't ＋ lately", kana: 'レイトリー', kanaNote: '', label: "I haven't ～ lately.（最近〜してない）", ja: '最近〜してない', nuance: '否定文と相性がいい。「ここしばらく〜していない」。',
            ex: ["I haven't slept well lately.", '最近よく眠れてない。'], tone: 'late（遅く）とは別の語。It\'s getting late.＝遅くなってきた。' },
          { key: '近況を聞く', kana: 'ワッ ハヴュー ビン アップ トゥ', kanaNote: '', label: 'What have you been up to lately?（最近何してた？）', ja: '最近、何してたの？', nuance: '久しぶりのDMや電話の最初に。How have you been lately?（最近どう？）も定番。',
            ex: ['What have you been up to lately?', '最近、何してたの？'], tone: 'be up to ～＝〜をしている（何してるの？の決まり文句）。' }
        ]
      },
      {
        name: 'these days（最近は〜している＝今の習慣）',
        note: '現在形の「最近は」。昔と比べて今は、という感じ。',
        forms: [
          { key: 'these days ＋ 現在形', kana: 'ジーズ デイズ', kanaNote: '', label: '現在形 ＋ these days（最近は〜している）', ja: '最近は〜している', nuance: '今の習慣や状態。recently / lately は現在形とは使いにくい。',
            ex: ['I go to the gym a lot these days.', '最近はよくジムに行ってる。'], tone: 'Recently I go to the gym.（×）→ I go to the gym these days.（○）。nowadays も同じ意味（少しかため）。' }
        ]
      }
    ],
    compare: {
      lead: '例：「最近ヨガ」を3通りで',
      rows: [
        ['I started yoga recently.', '最近ヨガを始めた。（recently：1回の出来事・過去形）'],
        ["I've been doing yoga a lot lately.", 'ここ最近ずっとヨガをしてる。（lately：have been）'],
        ['I do yoga every morning these days.', '最近は毎朝ヨガしてる。（these days：現在形・今の習慣）'],
        ["I'm busy these days. / I've been busy lately.", '最近忙しい。（I\'m busy recently. は不自然）']
      ]
    },
    cautions: [
      '過去形（bought / started など）と一緒に使う「最近」は recently。lately はふつう使わない。',
      '「ここ最近ずっと」は have been ～ / haven\'t ～ ＋ lately。この形なら recently でも通じる。',
      '現在形の「最近は〜してる」は these days。I\'m busy recently. は不自然。',
      'late（遅く・遅い）と lately（最近）は意味が別。',
      '近況を聞くなら How have you been lately? / What have you been up to lately?'
    ],
    quiz: [
      { situation: '最近、新しい時計を買ったんだ。', sentence: 'I bought a new watch ___.', options: ['recently', 'lately', 'these days', 'late'], answer: 'recently', full: 'I bought a new watch recently.', why: '過去形の1回の出来事は recently。lately は過去形とはふつう使わない。' },
      { situation: '最近ずっと忙しくて。', sentence: "I've been really busy ___.", options: ['lately', 'late', 'the other day', 'once'], answer: 'lately', full: "I've been really busy lately.", why: 'have been（今も続いている）＋ lately で「最近ずっと」。late は「遅く」。' },
      { situation: '最近はよくジムに行ってる。', sentence: 'I go to the gym a lot ___.', options: ['these days', 'recently', 'lately', 'the other day'], answer: 'these days', full: 'I go to the gym a lot these days.', why: '現在形（go）の「最近は」は these days。' },
      { situation: '最近どうしてた？', sentence: 'How have you ___ lately?', options: ['been', 'be', 'were', 'are'], answer: 'been', full: 'How have you been lately?', why: 'have ＋ been（過去分詞）。久しぶりの相手に。' },
      { situation: '最近よく眠れてない。', sentence: 'I ___ slept well lately.', options: ["haven't", "didn't", "don't", "wasn't"], answer: "haven't", full: "I haven't slept well lately.", why: 'lately は「今も続いている」ので haven\'t ＋ 過去分詞。' },
      { situation: '最近ヨガを始めたんだ。', sentence: 'I ___ started yoga.', options: ['recently', 'lately', 'these days', 'late'], answer: 'recently', full: 'I recently started yoga.', why: '過去形の前に置けるのは recently。' },
      { situation: '最近、何してたの？', sentence: 'What have you been ___ to lately?', options: ['up', 'on', 'in', 'at'], answer: 'up', full: 'What have you been up to lately?', why: 'be up to ～＝〜をしている。近況を聞く決まり文句。' },
      { situation: '最近は寒いね。', sentence: "It's cold ___.", options: ['these days', 'recently', 'the other day', 'late'], answer: 'these days', full: "It's cold these days.", why: '現在形（It\'s）の「最近は」は these days。' },
      { situation: '私たち、最近付き合い始めたばかりなの。', sentence: 'We ___ dating recently.', options: ['started', 'start', 'have start', 'are start'], answer: 'started', full: 'We started dating recently.', why: 'recently ＋ 過去形で「最近〜した」。' },
      { situation: '最近、日本語の勉強がんばってるね。', sentence: "You've been studying Japanese hard ___.", options: ['lately', 'late', 'these day', 'the other day'], answer: 'lately', full: "You've been studying Japanese hard lately.", why: 'have been ～ing（ずっと続いている）＋ lately。these day は s が必要。' }
    ]
  }, {
    id: 'else-other',
    title: '「他・それ以外」の言い方：else / other / another / except / besides',
    short: '「他・それ以外」else・other・except',
    intro: '日本語の「他」「それ以外」は、英語ではいくつにも分かれます。①ほかに何か・誰か＝ else（anything / what などの後ろ）、②ほかの〜・もう1つ・もう片方＝ other / another / the other（名詞の前）、③〜以外＝ except / other than（除く）、〜のほかに＝ besides（加える）。まず「後ろに置くのか、名詞の前か」「除くのか、加えるのか」で分けると迷いにくくなります。',
    groups: [
      {
        name: 'else（ほかに何か・誰か・どこか）',
        note: 'else は「後ろ」に置く語。anything / someone / somewhere や what / who のすぐ後ろ。',
        forms: [
          { key: 'anything else', kana: 'エニスィング エルス', kanaNote: '', label: 'anything else（ほかに何か）', ja: 'ほかに何か', nuance: 'お店でも家でも使う定番。Anything else? だけでも通じます。',
            ex: ['Do you need anything else?', 'ほかに何かいる？'], tone: 'else は後ろ：else anything（×）。nothing else（ほかには何もない）も便利。' },
          { key: 'somewhere else', kana: 'サムウェア エルス', kanaNote: '', label: 'someone / somewhere else（ほかの人・ほかの場所）', ja: 'ほかの人・ほかの場所', nuance: 'お店が混んでいるとき、別の人に聞くときなど。',
            ex: ["Let's go somewhere else.", 'ほかの場所に行こう。'], tone: 'Ask someone else.（ほかの人に聞いて）。' },
          { key: 'what else', kana: 'ワット エルス', kanaNote: '', label: 'what / who / where else（ほかに何・誰・どこ）', ja: 'ほかに何を・誰が・どこに', nuance: '疑問詞のすぐ後ろに else。会話を広げるのに便利。',
            ex: ['What else do you want to eat?', 'ほかに何食べたい？'], tone: 'Who else is coming?（ほかに誰が来るの？）' }
        ]
      },
      {
        name: 'other / another / the other（名詞の前）',
        note: '数で分ける：other ＋ 複数、another ＋ 1つ、the other ＝ 2つのうち残りの1つ。',
        forms: [
          { key: 'other', kana: 'アザー', kanaNote: '', label: 'other ＋ 複数の名詞（ほかの〜）', ja: 'ほかの〜', nuance: 'other people / other places のように後ろは複数が基本。any other ～ で「ほかに何か〜」。',
            ex: ['Do you know any other good places?', 'ほかにいい場所知ってる？'], tone: 'other だけで名詞の代わりにはしない。名詞なしなら others（ほかの人たち・ほかのもの）。' },
          { key: 'another', kana: 'アナザー', kanaNote: '', label: 'another ＋ 1つの名詞（もう1つの・別の）', ja: 'もう1つの・別の', nuance: 'an ＋ other がくっついた語。「おかわり」や「別の機会」に。',
            ex: ['Can I have another beer?', 'ビールもう1杯もらえる？'], tone: 'another の後ろは単数：another people（×）。Let\'s do it another time.（また今度にしよう）' },
          { key: 'the other', kana: 'ジ アザー', kanaNote: '', label: 'the other（2つのうちの、もう片方）', ja: 'もう片方の', nuance: '2つあって、1つ目じゃない方。靴・箸・手など。',
            ex: ["Where's the other chopstick?", 'もう片方のお箸どこ？'], tone: '3つ以上の「残り全部」は the others。the other day は「先日」で別の意味。' },
          { key: 'others', kana: 'アザーズ', kanaNote: '', label: 'some ～, others ～（〜な人もいれば、〜な人もいる）', ja: '〜な人もいれば、〜な人もいる', nuance: 'others＝ほかの人たち（名詞の代わり）。好みや意見が分かれる話に。',
            ex: ["Some people like natto, and others don't.", '納豆が好きな人もいれば、そうじゃない人もいる。'], tone: 'the others＝（決まった集まりの）残りの人全員。' }
        ]
      },
      {
        name: '「〜以外」と「〜のほかに」（except / other than / besides）',
        note: '向きが逆なので注意：except / other than は「除く」、besides は「加える」。',
        forms: [
          { key: 'except', kana: 'イクセプト', kanaNote: '', label: 'except ＋ 名詞（〜以外は・〜を除いて）', ja: '〜以外は', nuance: 'everything / everyone / all / every day など「全部」と一緒に使う。',
            ex: ['I eat everything except natto.', '納豆以外は何でも食べるよ。'], tone: 'except for ～ でもOK。文の最初なら Except for ～, が自然。' },
          { key: 'other than', kana: 'アザー ザン', kanaNote: '', label: 'other than ＋ 名詞（〜以外に・〜以外は）', ja: '〜以外に', nuance: '否定文や no / any と相性がいい。except とほぼ同じ場面も多い。',
            ex: ["I don't have any plans other than work.", '仕事以外、予定はないよ。'], tone: 'Other than that, I\'m fine.（それ以外は大丈夫）は会話の定番。' },
          { key: 'besides', kana: 'ビサイズ', kanaNote: '', label: 'besides ＋ 名詞（〜のほかに・〜に加えて）', ja: '〜のほかに', nuance: '「それも入れて、さらに」。except（除く）と逆の向き。',
            ex: ['Besides sushi, what do you like?', 'お寿司のほかに何が好き？'], tone: 'beside（s なし）は「〜のそばに」で別の語。Besides, ～.（それに・そもそも）と文頭で理由を足す使い方もある。' }
        ]
      }
    ],
    compare: {
      lead: '例：「他」「以外」を言い分ける',
      rows: [
        ['Anything else?', 'ほかに何かある？（else：anything の後ろ）'],
        ['Can I have another coffee?', 'コーヒーもう1杯もらえる？（another：もう1つ）'],
        ["Where's the other one?", 'もう片方はどこ？（the other：2つのうち残り）'],
        ['Everyone came except Tom.', 'トム以外はみんな来た。（except：除く。トムは来ていない）'],
        ['Besides Tom, Anna came too.', 'トムのほかにアンナも来た。（besides：加える。トムも来ている）']
      ]
    },
    cautions: [
      'else は anything / someone / somewhere や what / who の後ろに置く。else anything（×）。',
      'other の後ろは複数（other people）、another の後ろは単数（another cup）。another people（×）。',
      '2つのうちの「もう片方」は the other。3つ以上の残り全部は the others。',
      'except / other than は「除く」、besides は「加える」。向きが逆なので、言いたいのはどっちか考える。',
      'Other than that, ～（それ以外は〜）は会話でよく使う決まり文句。'
    ],
    quiz: [
      { situation: 'ほかに何かいる？', sentence: 'Do you need anything ___?', options: ['else', 'other', 'another', 'others'], answer: 'else', full: 'Do you need anything else?', why: 'anything の後ろに置く「ほかに」は else。' },
      { situation: 'ビールもう1杯もらえる？', sentence: 'Can I have ___ beer?', options: ['another', 'other', 'the other', 'else'], answer: 'another', full: 'Can I have another beer?', why: '「もう1つ（1杯）」は another ＋ 単数。' },
      { situation: 'もう片方のお箸どこ？', sentence: "Where's the ___ chopstick?", options: ['other', 'another', 'else', 'others'], answer: 'other', full: "Where's the other chopstick?", why: '2本のうちの「もう片方」は the other。' },
      { situation: '納豆以外は何でも食べるよ。', sentence: 'I eat everything ___ natto.', options: ['except', 'besides', 'else', 'another'], answer: 'except', full: 'I eat everything except natto.', why: 'everything から納豆を「除く」ので except。besides だと「加える」になる。' },
      { situation: 'お寿司のほかに何が好き？', sentence: '___ sushi, what do you like?', options: ['Besides', 'Except', 'Else', 'Another'], answer: 'Besides', full: 'Besides sushi, what do you like?', why: 'お寿司も好きで「それに加えて」なので besides。' },
      { situation: 'ほかの場所に行こう。', sentence: "Let's go somewhere ___.", options: ['else', 'other', 'another', 'others'], answer: 'else', full: "Let's go somewhere else.", why: 'somewhere の後ろの「ほかの」は else。' },
      { situation: 'ほかにいい場所知ってる？', sentence: 'Do you know any ___ good places?', options: ['other', 'else', 'another', 'the other'], answer: 'other', full: 'Do you know any other good places?', why: '複数の名詞（places）の前は other。another は単数の前。' },
      { situation: '仕事以外、予定はないよ。', sentence: "I don't have any plans ___ work.", options: ['other than', 'besides of', 'else', 'another'], answer: 'other than', full: "I don't have any plans other than work.", why: '否定文の「〜以外」は other than が自然。besides of という形はない。' },
      { situation: 'ほかに誰か来るの？', sentence: 'Is anyone ___ coming?', options: ['else', 'other', 'another', 'others'], answer: 'else', full: 'Is anyone else coming?', why: 'anyone の後ろの「ほかに」は else。' },
      { situation: '納豆が好きな人もいれば、そうじゃない人もいる。', sentence: "Some people like natto, and ___ don't.", options: ['others', 'other', 'another', 'else'], answer: 'others', full: "Some people like natto, and others don't.", why: '名詞なしで「ほかの人たち」は others。' },
      { situation: '今日は無理だから、また今度にしよう。', sentence: "Let's do it ___ time.", options: ['another', 'other', 'else', 'the other'], answer: 'another', full: "Let's do it another time.", why: '「別のとき（1回）」は another time。' },
      { situation: 'ちょっと疲れてるけど、それ以外は元気だよ。', sentence: "I'm a little tired, but ___ that, I'm fine.", options: ['other than', 'except of', 'besides of', 'else'], answer: 'other than', full: "I'm a little tired, but other than that, I'm fine.", why: 'Other than that（それ以外は）は会話の決まり文句。' }
    ]
  }, {
    id: 'present-perfect',
    title: '現在完了：have / has ＋ 過去分詞',
    short: '今につながる過去（現在完了）',
    intro: 'have / has ＋ 過去分詞で、「過去のことが今につながっている」ことを表します。使い方は大きく3つ：経験（〜したことがある）、完了（もう〜した）、継続（ずっと〜している）。話すときは I\'ve / she\'s と縮めます。',
    groups: [
      {
        name: '3つの使い方',
        note: '同じ形でも、一緒に使う言葉（ever / never、already / just / yet、for / since）で意味が分かります。',
        forms: [
          { key: '経験：〜したことがある', kana: 'アイヴ ビーン', kanaNote: '（I have は I\'ve と縮める）', label: 'have ＋ 過去分詞（＋ never / ever / before / 回数）', ja: '〜したことがある', nuance: '今までの人生での経験。Have you ever ～? で経験を聞きます。',
            ex: ["I've never been to Germany.", 'ドイツには行ったことがない。'], tone: '「行ったことがある」は have been to。have gone to は「行ってしまって今ここにいない」の意味。' },
          { key: '完了：もう〜した', kana: 'オールレディ / ジャスト / イェット', kanaNote: '', label: 'have ＋ already / just ＋ 過去分詞、haven\'t ＋ 過去分詞 ＋ yet', ja: 'もう〜した／ちょうど〜した／まだ〜していない', nuance: '「やり終えて、今その状態にある」こと。',
            ex: ["I've just finished work.", 'ちょうど仕事が終わったところ。'], tone: 'yet は否定文・疑問文の最後に：Have you eaten yet?（もう食べた？）／ I haven\'t eaten yet.（まだ食べてない）' },
          { key: '継続：ずっと〜している', kana: 'フォー / シンス', kanaNote: '', label: 'have ＋ 過去分詞 ＋ for 期間 / since 起点', ja: 'ずっと〜している', nuance: '過去から今まで続いている状態。',
            ex: ["I've lived in Tokyo for five years.", '東京に5年住んでいる。'], tone: 'for＝期間（for two years）、since＝始まった時点（since 2020 / since I was a child）。' }
        ]
      },
      {
        name: '会話でよく使う形',
        note: '相手のことを聞く質問や、最近の様子を話すときに毎日のように使います。',
        forms: [
          { key: 'Have you ever ～?', kana: 'ハヴュー エヴァー', kanaNote: '', label: 'Have you ever ＋ 過去分詞?', ja: '〜したことある？', nuance: '話題を広げる定番の質問。',
            ex: ['Have you ever tried natto?', '納豆、食べたことある？'], tone: "答えは Yes, I have. / No, I haven't. / No, never." },
          { key: 'How long have you ～?', kana: '', kanaNote: '', label: 'How long have you ＋ 過去分詞?', ja: 'どのくらい〜している？', nuance: '続いている期間を聞きます。',
            ex: ['How long have you lived in Japan?', '日本に住んでどのくらい？'], tone: '答えは For two years.（2年）/ Since last April.（去年の4月から）' },
          { key: 'have been ～ing', kana: '', kanaNote: '', label: 'have been ＋ ～ing（現在完了進行形）', ja: 'ずっと〜している（動作）', nuance: '動作がずっと続いていること。最近の忙しさや気持ちを話すときに。',
            ex: ["I've been studying English for five years.", '英語を5年間勉強している。'], tone: "I've been busy.（最近忙しい）、I've been thinking about you.（ずっとあなたのことを考えてた）も定番。" }
        ]
      }
    ],
    compare: {
      lead: '例：「ドイツに行く」',
      rows: [
        ['I went to Germany last year.', '去年ドイツに行った。（過去：いつのことかを言う）'],
        ["I've been to Germany.", 'ドイツに行ったことがある。（経験）'],
        ["I've been to Germany twice.", 'ドイツに2回行ったことがある。（経験の回数）'],
        ['She has gone to Germany.', '彼女はドイツに行ってしまった。（今ここにいない）'],
        ["I've lived in Germany for a year.", 'ドイツに1年住んでいる。（今も住んでいる）']
      ]
    },
    cautions: [
      '過去の時点を表す言葉（yesterday / last week / in 2020 / ～ ago）と現在完了は一緒に使わない：I have seen it yesterday.（×）→ I saw it yesterday.（○）',
      'When ～? の質問にも使わない：When have you come to Japan?（×）→ When did you come to Japan?（○）',
      '「行ったことがある」は have been to。have gone to は「行ってしまった（今いない）」。',
      'アメリカ英語では Did you eat yet? のように過去形で言うことも多いので、相手が過去形で言っても迷わなくて大丈夫です。'
    ],
    quiz: [
      { situation: 'ドイツには行ったことがない。', sentence: "I've never ___ to Germany.", options: ['been', 'gone', 'went', 'go'], answer: 'been', full: "I've never been to Germany.", why: '「行ったことがある／ない」は have been to。gone だと「行ってしまった」。' },
      { situation: 'ちょうど仕事が終わったところ。', sentence: "I've just ___ work.", options: ['finished', 'finish', 'finishing', 'been finish'], answer: 'finished', full: "I've just finished work.", why: 'have ＋ just ＋ 過去分詞で「ちょうど〜したところ」。' },
      { situation: '納豆、食べたことある？', sentence: 'Have you ever ___ natto?', options: ['tried', 'try', 'trying', 'tries'], answer: 'tried', full: 'Have you ever tried natto?', why: '経験を聞くのは Have you ever ＋ 過去分詞?' },
      { situation: '東京に5年住んでいる。', sentence: "I've lived in Tokyo ___ five years.", options: ['for', 'since', 'from', 'during'], answer: 'for', full: "I've lived in Tokyo for five years.", why: '期間（five years）の前は for。' },
      { situation: '彼女は去年の4月から日本に住んでいる。', sentence: 'She has lived in Japan ___ last April.', options: ['since', 'for', 'from', 'ago'], answer: 'since', full: 'She has lived in Japan since last April.', why: '始まった時点（last April）の前は since。' },
      { situation: 'その映画、昨日見たよ。', sentence: 'I ___ the movie yesterday.', options: ['saw', 'have seen', 'had seen', 'have saw'], answer: 'saw', full: 'I saw the movie yesterday.', why: 'yesterday のように過去の時点がはっきりしているときは、現在完了ではなく過去形。' },
      { situation: 'まだ夕ごはん食べてない。', sentence: "I haven't had dinner ___.", options: ['yet', 'already', 'just', 'since'], answer: 'yet', full: "I haven't had dinner yet.", why: '否定文の「まだ」は文の最後に yet。' },
      { situation: '最近ずっとあなたのことを考えてた。', sentence: "I've been ___ about you a lot lately.", options: ['thinking', 'think', 'thought', 'thinks'], answer: 'thinking', full: "I've been thinking about you a lot lately.", why: 'have been ＋ ～ing で「ずっと〜している（動作）」。' }
    ]
  }, {
    id: 'past-perfect',
    title: '過去完了：had ＋ 過去分詞',
    short: '過去よりさらに前（過去完了）',
    intro: 'had ＋ 過去分詞で、「過去のある時点より、さらに前に起きていたこと」を表します。2つの過去の出来事の順番をはっきりさせたいときに使います。話すときは I\'d / she\'d と縮めます。',
    groups: [
      {
        name: '基本の使い方',
        note: 'まず「基準になる過去」（駅に着いた、日本に来た、など）があって、それより前のことを had ＋ 過去分詞で言います。',
        forms: [
          { key: 'もう〜していた', kana: 'ハッド', kanaNote: '（I had は I\'d と縮める）', label: '基準の過去（過去形）＋ had ＋ 過去分詞', ja: '（そのときには）もう〜していた', nuance: '基準の過去より前に終わっていたこと。',
            ex: ['When I got to the station, the train had already left.', '駅に着いたとき、電車はもう出てしまっていた。'], tone: '基準（got to the station）は過去形、それより前（left）は had left。' },
          { key: '〜したことがなかった', kana: '', kanaNote: '', label: 'had never ＋ 過去分詞 ＋ before ～', ja: '（そのときまで）一度も〜したことがなかった', nuance: '過去のある時点までの経験。現在完了の「経験」を過去にずらした形です。',
            ex: ['I had never eaten sushi before I came to Japan.', '日本に来るまで、お寿司を食べたことがなかった。'], tone: '日本に来る前・出会う前の話をするときによく出ます。' },
          { key: 'ずっと〜だった', kana: '', kanaNote: '', label: 'had ＋ 過去分詞 ＋ for 期間（＋ before ～）', ja: '（そのときまで）ずっと〜だった', nuance: '過去のある時点まで続いていたこと。',
            ex: ['We had known each other for a year before we started dating.', '付き合う前に、1年知り合いだった。'], tone: 'for / since は現在完了と同じように使えます。' }
        ]
      },
      {
        name: '会話でよく使う形',
        note: '過去完了は、会話ではこの3つが特によく出ます。',
        forms: [
          { key: "I'd forgotten", kana: 'アイド フォガトゥン', kanaNote: '', label: "I'd forgotten ～ / I hadn't realized ～", ja: '（言われるまで）忘れていた／気づいていなかった', nuance: '言われて初めて気づいたときの定番。',
            ex: ["Sorry, I'd forgotten about it.", 'ごめん、すっかり忘れてた。'], tone: "I hadn't realized it was so late.（こんなに遅いって気づかなかった）" },
          { key: 'If I had known', kana: '', kanaNote: '', label: "If I had ＋ 過去分詞, I would've ～", ja: 'もし〜していたら、…したのに', nuance: '過去の事実と違う「もしも」。文法ノートの would\'ve とつながります。',
            ex: ["If I had known, I would've come earlier.", '知っていたら、もっと早く来たのに。'], tone: 'I wish I had ～.（〜していればよかった）も同じ had ＋ 過去分詞。' }
        ]
      }
    ],
    compare: {
      lead: '例：「駅に着いたとき」と「電車」',
      rows: [
        ['When I got to the station, the train left.', '駅に着いたら、（そのあと）電車が出た。（順番どおり）'],
        ['When I got to the station, the train had left.', '駅に着いたとき、電車はもう出ていた。（電車が先）'],
        ['The train has left.', '電車はもう出てしまった。（今の話：現在完了）'],
        ['The train left at 9.', '電車は9時に出た。（ただの過去）']
      ]
    },
    cautions: [
      '過去完了は「基準になる過去」があるときだけ使います。基準がないなら、ふつうの過去形でOK。',
      'before / after で順番がはっきりしているときは、過去形だけでも通じます：I ate before I left.（会話ではこちらが多い）',
      "I'd は I had と I would の両方の短縮形。後ろが過去分詞なら had（I'd forgotten）、動詞の原形なら would（I'd like）。",
      '使いすぎなくて大丈夫。「忘れてた」「〜したことがなかった」「もし知っていたら」の3つを押さえれば、会話ではほぼ足ります。'
    ],
    quiz: [
      { situation: '駅に着いたとき、電車はもう出てしまっていた。', sentence: 'When I got to the station, the train ___ already left.', options: ['had', 'has', 'have', 'was'], answer: 'had', full: 'When I got to the station, the train had already left.', why: '駅に着いた（過去）より前に出ていたので had ＋ 過去分詞。' },
      { situation: '日本に来るまで、お寿司を食べたことがなかった。', sentence: 'I had never ___ sushi before I came to Japan.', options: ['eaten', 'ate', 'eat', 'eating'], answer: 'eaten', full: 'I had never eaten sushi before I came to Japan.', why: 'had のあとは過去分詞。eat の過去分詞は eaten。' },
      { situation: 'ごめん、すっかり忘れてた。', sentence: "Sorry, I'd ___ about it.", options: ['forgotten', 'forget', 'forgot', 'forgetting'], answer: 'forgotten', full: "Sorry, I'd forgotten about it.", why: "I'd ＋ 過去分詞なので I had forgotten。forget の過去分詞は forgotten。" },
      { situation: '知っていたら、もっと早く来たのに。', sentence: "If I ___ known, I would've come earlier.", options: ['had', 'have', 'would', 'did'], answer: 'had', full: "If I had known, I would've come earlier.", why: '過去の事実と違う「もしも」は If I had ＋ 過去分詞。' },
      { situation: 'こんなに遅いって気づかなかった。', sentence: '___ realized it was so late.', options: ["I hadn't", "I haven't", "I didn't have", "I wasn't"], answer: "I hadn't", full: "I hadn't realized it was so late.", why: '気づいた時点より前の「気づいていなかった」なので hadn\'t ＋ 過去分詞。' },
      { situation: '付き合う前に、1年知り合いだった。', sentence: 'We had known each other ___ a year before we started dating.', options: ['for', 'since', 'during', 'from'], answer: 'for', full: 'We had known each other for a year before we started dating.', why: '期間（a year）の前は for。' },
      { situation: '家に帰ったとき、彼女はもう寝ていた。', sentence: 'When I got home, she ___ already gone to bed.', options: ['had', 'has', 'was', 'have'], answer: 'had', full: 'When I got home, she had already gone to bed.', why: '帰った（過去）より前に寝ていたので had gone。' },
      { situation: '（今の話）電車、もう出ちゃった！次のを待とう。', sentence: "The train ___ left! Let's wait for the next one.", options: ['has', 'had', 'have', 'is'], answer: 'has', full: "The train has left! Let's wait for the next one.", why: '今の状況なので現在完了の has。基準になる過去がないので had は使わない。' }
    ]
  }, {
    id: 'hope-wish',
    title: '願う・期待する：I hope ～ / I wish ～',
    short: '「そうだといいね」（hope / wish）',
    intro: '「そうだといいね」「私もそう願ってる」のように、これからのことへの期待や願いを伝える言い方です。恋人同士のメッセージでもよく使います。ポイントは、実現しそうなことには hope、現実とは違う（無理だと分かっている）ことには wish を使うことです。',
    groups: [
      {
        name: '短い返事で使う',
        note: '相手の言葉に「そうだといいね」と返す短い言い方。会話でもメッセージでも一番よく使います。',
        forms: [
          { key: 'I hope so.', kana: 'アイ ホウプ ソウ', kanaNote: '', label: 'I hope so. / I hope so too.', ja: 'そうだといいね／私もそう願ってる', nuance: 'so は相手が言った内容を指します。相手の期待に同意するときの返事。',
            ex: ['I hope so too.', '私もそう願ってる。'], tone: '「土曜は晴れるって」→ I hope so!（そうだといいね）。気持ちを込めるなら I really hope so.' },
          { key: 'I hope not.', kana: 'アイ ホウプ ノット', kanaNote: '', label: 'I hope not.', ja: 'そうならないといいな', nuance: '悪いことが起きないでほしいときの返事。',
            ex: ['I hope not.', 'そうならないといいな。'], tone: "「明日雨かな？」→ I hope not.（降らないといいな）。I don't hope so. とは言いません。" },
          { key: 'Fingers crossed!', kana: 'フィンガーズ クロスト', kanaNote: '', label: "Fingers crossed! / Let's hope so.", ja: 'うまくいくといいね！（祈ってる）', nuance: '試験・面接・天気など、結果を待つときの軽い言い方。人差し指と中指を交差させるジェスチャーから。',
            ex: ['Fingers crossed for your presentation!', 'プレゼン、うまくいくように祈ってる！'], tone: "Let's hope so.（そうだといいね）は、二人で一緒に願う感じ。" }
        ]
      },
      {
        name: '気持ちを込めて願う',
        note: '相手のこと・二人のこれからを願う言い方です。',
        forms: [
          { key: 'I hope ＋ 文', kana: '', kanaNote: '', label: 'I hope ＋ 主語 ＋ 動詞', ja: '〜だといいな', nuance: '相手のこれからを願う形。未来のことでも現在形で言うことが多いです。',
            ex: ['I hope you feel better soon.', '早く良くなるといいな。'], tone: 'I hope you have a great day!（素敵な一日になりますように）は朝のメッセージの定番。' },
          { key: "I'm hoping ～", kana: '', kanaNote: '', label: "I'm hoping ＋ 文", ja: '〜だといいなと思ってる', nuance: '進行形にすると、今まさに期待している気持ちが、少し控えめに伝わります。',
            ex: ["I'm hoping we can meet next week.", '来週会えたらいいなと思ってる。'], tone: '会う予定を押しつけずに提案するときにも使えます。' },
          { key: 'I hope we can ～', kana: '', kanaNote: '', label: 'I hope we can ＋ 動詞', ja: '（二人で）〜できたらいいな', nuance: '二人のこれからを願う、恋人同士でよく使う形です。',
            ex: ['I hope we can go to Germany together someday.', 'いつか一緒にドイツに行けたらいいな。'], tone: 'someday（いつか）、more often（もっと頻繁に）と一緒に使うことが多いです。' }
        ]
      },
      {
        name: 'hope と wish の違い',
        note: 'どちらも「願う」ですが、実現しそうかどうかで使い分けます。',
        forms: [
          { key: 'I wish ＋ 過去形', kana: 'アイ ウィッシュ', kanaNote: '', label: 'I wish ＋ 主語 ＋ 過去形（could / were など）', ja: '（無理だけど）〜だったらいいのに', nuance: '現実とは違うことを願う形。会えない寂しさを伝えるときによく使います。',
            ex: ['I wish you were here.', 'あなたがここにいたらいいのに。'], tone: 'I wish I could see you today.（今日会えたらいいのに＝会えない）。I hope I can see you today. は「会えるといいな（会えるかも）」。' },
          { key: 'I wish you ＋ 名詞', kana: '', kanaNote: '', label: 'I wish you ＋ 名詞（good luck / the best）', ja: '〜を祈ってる', nuance: '「相手に〜がありますように」の決まり文句。この形だけは過去形にしません。',
            ex: ['I wish you the best of luck.', '幸運を祈ってるよ。'], tone: 'We wish you a merry Christmas. と同じ形です。' }
        ]
      }
    ],
    compare: {
      lead: '例：「会えたらいいな」',
      rows: [
        ['I hope I can see you this weekend.', '今週末会えるといいな。（会えるかもしれない）'],
        ["I'm hoping to see you this weekend.", '今週末会えたらいいなと思ってる。（控えめな期待）'],
        ['I wish I could see you this weekend.', '今週末会えたらいいのに。（会えないと分かっている）'],
        ['I hope so too.', '私もそう願ってる。（相手の言葉への返事）'],
        ['I hope not.', 'そうならないといいな。']
      ]
    },
    cautions: [
      "「そうならないといいな」は I hope not.。I don't hope so. とは言いません。",
      'I wish のあとは過去形（I wish I could / I wish you were）。実現しそうなことに wish を使うと「無理だと思ってる」と伝わるので注意。',
      'I hope のあとは、未来のことでも現在形でOK：I hope you have fun.（I hope you will have fun. も可）',
      "相手の言葉に I hope so. だけ返すと、少し自信がなさそうに聞こえることも。強く同意したいなら I'm sure it will.（きっとそうなるよ）。"
    ],
    quiz: [
      { situation: '「土曜は晴れるって！」と言われて「そうだといいね！」', sentence: 'I hope ___!', options: ['so', 'it', 'that', 'yes'], answer: 'so', full: 'I hope so!', why: '相手が言ったこと全体を so で受けて I hope so。' },
      { situation: '「明日、雨かな？」と聞かれて「降らないといいな」', sentence: 'I hope ___.', options: ['not', "don't", 'no', 'never'], answer: 'not', full: 'I hope not.', why: "否定の願いは I hope not。I don't hope so. とは言わない。" },
      { situation: '「来週会えたらいいね」と言われて「僕もそう願ってる」', sentence: 'I hope so ___.', options: ['too', 'also', 'either', 'again'], answer: 'too', full: 'I hope so too.', why: '「私も」は文の最後に too。either は否定文の「〜もない」。' },
      { situation: '体調の悪い相手に「早く良くなるといいな」', sentence: 'I hope you ___ better soon.', options: ['feel', 'felt', 'feeling', 'to feel'], answer: 'feel', full: 'I hope you feel better soon.', why: 'I hope のあとは、未来のことでも現在形でよい。' },
      { situation: '会えなくて寂しい。「あなたがここにいたらいいのに」', sentence: 'I wish you ___ here.', options: ['were', 'are', 'will be', 'be'], answer: 'were', full: 'I wish you were here.', why: '現実と違う願いは I wish ＋ 過去形。be動詞は were を使う。' },
      { situation: '「いつか一緒にドイツに行けたらいいな」（実現できそう）', sentence: 'I ___ we can go to Germany together someday.', options: ['hope', 'wish', 'want', 'hoped'], answer: 'hope', full: 'I hope we can go to Germany together someday.', why: '実現しそうな願いは hope。wish だと「無理だけど」に聞こえる。' },
      { situation: '「今日会えたらいいのに」（会えないと分かっている）', sentence: 'I wish I ___ see you today.', options: ['could', 'can', 'will', 'am'], answer: 'could', full: 'I wish I could see you today.', why: 'I wish のあとは過去形。can → could。' },
      { situation: '「来週会えたらいいなと思ってる」（控えめに）', sentence: "I'm ___ we can meet next week.", options: ['hoping', 'hope', 'hoped', 'wishing'], answer: 'hoping', full: "I'm hoping we can meet next week.", why: "I'm hoping で「〜だといいなと思ってる」。I'm wishing とはあまり言わない。" },
      { situation: '「プレゼン、うまくいくように祈ってる！」', sentence: '___ crossed for your presentation!', options: ['Fingers', 'Finger', 'Hands', 'Fingered'], answer: 'Fingers', full: 'Fingers crossed for your presentation!', why: '決まり文句の Fingers crossed!（指を交差させて幸運を祈る）。' }
    ]
  }, {
    id: 'get-adj',
    title: 'get ＋ 形容詞：〜になる',
    short: '「〜になる」（get ＋ 形容詞）',
    intro: 'get ＋ 形容詞で「（その状態に）なる」と、変化を表します。be ＋ 形容詞が「〜だ（状態）」なのに対して、get は「〜になる（変化）」。会話では become よりずっとよく使います。「〜になってきた」は be getting ＋ 形容詞です。',
    groups: [
      {
        name: '体・時間・天気の変化',
        note: '体調、時間、天気の変化。日常会話で一番よく出る使い方です。',
        forms: [
          { key: 'get tired / hungry / sleepy', kana: 'ゲッ タイアード', kanaNote: '（get は「ゲッ」と短く）', label: 'get ＋ tired / hungry / sleepy / sick', ja: '疲れる／お腹がすく／眠くなる／体調を崩す', nuance: '体の状態が変わること。',
            ex: ["I'm getting hungry. Let's eat something.", 'お腹すいてきた。何か食べよう。'], tone: "I'm hungry.（今お腹がすいている）と I'm getting hungry.（すいてきた）の違いに注目。" },
          { key: "It's getting late / cold / dark", kana: 'イッツ ゲティン', kanaNote: '', label: "It's getting ＋ late / cold / dark", ja: '遅く／寒く／暗くなってきた', nuance: '時間や天気の変化は It を主語にします。',
            ex: ["It's getting late. I should go home.", '遅くなってきた。そろそろ帰らなきゃ。'], tone: "デートの終わりの定番。It's getting colder and colder.（比較級の項目とつながります）" },
          { key: 'get better / worse', kana: 'ゲッ ベター', kanaNote: '', label: 'get better / get worse', ja: '良くなる／悪くなる', nuance: '体調・状況・上達。比較級と組み合わせる形です。',
            ex: ['Your English is getting better.', '英語、上手になってきてるね。'], tone: '体調の悪い相手には Get well soon!（早く良くなってね）が定番。' }
        ]
      },
      {
        name: '気持ちの変化',
        note: '気持ちが「そうなった」瞬間を言います。',
        forms: [
          { key: 'get upset / angry', kana: 'ゲッ アップセット', kanaNote: '', label: 'get upset / get angry / get mad', ja: '気を悪くする・動揺する／怒る', nuance: 'be angry は「怒っている（状態）」、get angry は「怒りだす（変化）」。',
            ex: ["Please don't get upset. I just want to talk.", '気を悪くしないでね。ただ話したいだけなの。'], tone: 'upset は「怒る」より広く、悲しい・動揺するも含みます。話し合いの前置きでよく使います。' },
          { key: 'get nervous / excited / bored', kana: '', kanaNote: '', label: 'get nervous / get excited / get bored', ja: '緊張する／ワクワクする／退屈する', nuance: 'ある出来事をきっかけに気持ちが変わること。',
            ex: ['I always get nervous before I meet your friends.', 'あなたの友達に会う前は、いつも緊張しちゃう。'], tone: 'get bored（人が退屈する）と get boring（物事がつまらなくなる）は別の意味。' },
          { key: 'get lonely / jealous', kana: '', kanaNote: '', label: 'get lonely / get jealous', ja: '寂しくなる／やきもちを焼く', nuance: '恋人同士でよく使う気持ちの変化。',
            ex: ["I get lonely when I don't hear from you.", '連絡がないと寂しくなる。'], tone: 'hear from you＝あなたから連絡がある。get ＋ 形容詞を現在形で言うと「いつもそうなる」。' }
        ]
      },
      {
        name: '決まった言い方',
        note: 'get ＋ 形容詞（過去分詞）で、ひとつの動詞のように使う決まった言い方です。',
        forms: [
          { key: 'get ready', kana: 'ゲッ レディ', kanaNote: '', label: 'get ready（準備する）', ja: '準備する・支度する', nuance: '出かける支度・心の準備。',
            ex: ["I'm getting ready. I'll be there in 10 minutes.", '今準備中。10分で行くね。'], tone: 'Get ready!（準備して）、I need to get ready for work.（仕事の支度しなきゃ）' },
          { key: 'get lost / married / used to', kana: '', kanaNote: '', label: 'get lost / get married / get used to ～', ja: '道に迷う／結婚する／〜に慣れる', nuance: '形は過去分詞ですが、get ＋ 形容詞と同じ「その状態になる」です。',
            ex: ['I got lost on my way to the cafe.', 'カフェに行く途中で道に迷った。'], tone: "get used to のあとは名詞か ～ing：I'm getting used to life in Japan.（日本の生活に慣れてきた）" }
        ]
      }
    ],
    compare: {
      lead: '例：「疲れる」',
      rows: [
        ["I'm tired.", '疲れている。（今の状態）'],
        ["I'm getting tired.", '疲れてきた。（変化している最中）'],
        ['I got tired.', '疲れた。（疲れた状態になった・過去）'],
        ['I get tired easily.', 'すぐ疲れる。（いつもの傾向）'],
        ['I became tired.', '疲れた。（意味は同じだけど、会話では get の方が自然）']
      ]
    },
    cautions: [
      'get のあとに to を入れない：get to tired（×）→ get tired（○）。get to ＋ 場所は「〜に着く」。',
      "「〜になってきた」は be getting：It's getting cold.（寒くなってきた）",
      '-ed と -ing を混ぜない：get bored（人が退屈する）／ get boring（話や物がつまらなくなる）。',
      'become でも意味は通じますが、少しかたい言い方。会話では get が普通です。'
    ],
    quiz: [
      { situation: 'お腹すいてきた。何か食べよう。', sentence: "I'm getting ___. Let's eat something.", options: ['hungry', 'hunger', 'to hungry', 'hungrily'], answer: 'hungry', full: "I'm getting hungry. Let's eat something.", why: 'get のあとは形容詞 hungry。hunger は名詞。' },
      { situation: '遅くなってきた。そろそろ帰らなきゃ。', sentence: "It's getting ___. I should go home.", options: ['late', 'lately', 'later', 'to late'], answer: 'late', full: "It's getting late. I should go home.", why: 'late＝遅い（形容詞）。lately は「最近」という意味の別の語。' },
      { situation: '英語、上手になってきてるね。', sentence: 'Your English is getting ___.', options: ['better', 'good', 'best', 'well'], answer: 'better', full: 'Your English is getting better.', why: '「上手になってきた」は get better（比較級で変化を表す）。' },
      { situation: '気を悪くしないでね。ただ話したいだけなの。', sentence: "Please don't get ___. I just want to talk.", options: ['upset', 'upsetting', 'to upset', 'upsets'], answer: 'upset', full: "Please don't get upset. I just want to talk.", why: 'get upset で「気を悪くする・動揺する」。' },
      { situation: 'あなたの友達に会う前は、いつも緊張しちゃう。', sentence: 'I always get ___ before I meet your friends.', options: ['nervous', 'nervously', 'nerve', 'nervousness'], answer: 'nervous', full: 'I always get nervous before I meet your friends.', why: 'get のあとは形容詞 nervous。nervously は副詞。' },
      { situation: '連絡がないと寂しくなる。', sentence: "I get ___ when I don't hear from you.", options: ['lonely', 'alone', 'loneliness', 'lone'], answer: 'lonely', full: "I get lonely when I don't hear from you.", why: 'lonely＝寂しい（気持ち）。alone は「一人で」という状態。' },
      { situation: '映画が長くて、途中で退屈しちゃった。', sentence: 'The movie was long, so I got ___.', options: ['bored', 'boring', 'bore', 'to bored'], answer: 'bored', full: 'The movie was long, so I got bored.', why: '人が退屈するのは bored。boring は「（映画が）つまらない」。' },
      { situation: 'カフェに行く途中で道に迷った。', sentence: 'I got ___ on my way to the cafe.', options: ['lost', 'lose', 'losing', 'to lose'], answer: 'lost', full: 'I got lost on my way to the cafe.', why: 'get lost で「道に迷う」。過去なので got lost。' },
      { situation: '日本の生活に慣れてきた。', sentence: "I'm getting ___ to life in Japan.", options: ['used', 'use', 'using', 'useful'], answer: 'used', full: "I'm getting used to life in Japan.", why: 'get used to ～ で「〜に慣れる」。' }
    ]
  }, {
    id: 'there-have-been',
    title: 'There has / have been ～',
    short: '「〜があった・続いている」（There have been）',
    intro: 'There is / are（〜がある）の現在完了形です。「（過去から今までに）〜があった」「（最近ずっと）〜が続いている」と、今につながる出来事や状態を言います。後ろの名詞が単数・数えられない名詞なら There has been、複数なら There have been。話すときは There\'s been と縮めることが多いです。',
    groups: [
      {
        name: '形の作り方',
        note: 'is → has been、are → have been。後ろの名詞で has / have が決まります。',
        forms: [
          { key: 'There has been ＋ 単数', kana: 'ゼアズ ビーン', kanaNote: '（There has は There\'s と縮める）', label: 'There has been ＋ 単数名詞／数えられない名詞', ja: '（今までに・最近）〜があった', nuance: '1つの出来事や、数えられないもの（rain, traffic, news など）。',
            ex: ["There's been a lot of rain this week.", '今週は雨が多いね。'], tone: "There's は There is と There has の両方の短縮形。後ろが been なら has。" },
          { key: 'There have been ＋ 複数', kana: 'ゼア ハヴ ビーン', kanaNote: '', label: 'There have been ＋ 複数名詞', ja: '（今までに・最近）〜がいくつもあった', nuance: '複数の出来事や物。',
            ex: ['There have been some changes at my work.', '職場でいくつか変化があったんだ。'], tone: "会話では複数でも There's been と言う人がいますが、正しい形は have。" },
          { key: 'Has there been ～?', kana: 'ハズ ゼア ビーン', kanaNote: '', label: 'Has there been ＋ 単数？／ Have there been ＋ 複数？', ja: '（今までに）〜はあった？', nuance: '疑問文は has / have を前に出します。',
            ex: ['Has there been any news?', '何か知らせはあった？'], tone: "否定は There hasn't been / There haven't been（〜はなかった）。" }
        ]
      },
      {
        name: '会話でよく使う形',
        note: '「最近」「今のところ」「今まで一度も」と一緒に使うと自然です。',
        forms: [
          { key: 'recently / lately', kana: '', kanaNote: '', label: 'There has / have been ＋ 名詞 ＋ recently / lately', ja: '最近〜が多い', nuance: '最近の様子を話すとき。',
            ex: ['There have been a lot of tourists in Kyoto lately.', '最近、京都は観光客が多いね。'], tone: 'so many（こんなにたくさん）を付けると驚きが出ます。' },
          { key: "There's been a misunderstanding", kana: '', kanaNote: '', label: "There's been a misunderstanding. / There's been a change of plans.", ja: '誤解があったみたい／予定が変わったんだ', nuance: '決まり文句。「あなたが」と人を主語にせず、状況として伝えられるやわらかい言い方です。',
            ex: ["I think there's been a misunderstanding.", '誤解があったみたい。'], tone: '責める感じが出ないので、話し合いの切り出しに便利。' },
          { key: 'There has never been', kana: '', kanaNote: '', label: 'There has / have never been ＋ 名詞', ja: '今まで一度も〜がなかった', nuance: '「一度もない」を出来事・物を主語にして言う形。',
            ex: ["There has never been a day I didn't think about you.", 'あなたのことを考えなかった日は一日もないよ。'], tone: 'ロマンチックな言い方にもなります。' }
        ]
      }
    ],
    compare: {
      lead: '例：「雨」',
      rows: [
        ['There is a lot of rain here.', 'ここは雨が多い。（今の状態・一般的に）'],
        ['There was a lot of rain yesterday.', '昨日は雨が多かった。（過去：いつかを言う）'],
        ['There has been a lot of rain this week.', '今週は（ずっと）雨が多い。（今につながる）'],
        ['There had been a lot of rain before we arrived.', '着く前に雨がたくさん降っていた。（過去完了）'],
        ['There will be a lot of rain tomorrow.', '明日は雨が多いだろう。（未来）']
      ]
    },
    cautions: [
      '後ろの名詞に合わせる：There has been a problem.（単数）／ There have been some problems.（複数）。',
      'yesterday / last week / ～ ago など過去の時点とは一緒に使わない：There was an accident yesterday.（○）／ There has been an accident yesterday.（×）',
      'this week / today / recently / so far（今のところ）は今につながる期間なので、There has been と相性がいい。',
      "There's been の 's は has。There's a ～ の 's は is。後ろが been かどうかで見分けます。"
    ],
    quiz: [
      { situation: '今週は雨が多いね。', sentence: 'There ___ been a lot of rain this week.', options: ['has', 'have', 'is', 'was'], answer: 'has', full: 'There has been a lot of rain this week.', why: 'rain は数えられない名詞なので単数扱い → has。' },
      { situation: '職場でいくつか変化があったんだ。', sentence: 'There ___ been some changes at my work.', options: ['have', 'has', 'is', 'are'], answer: 'have', full: 'There have been some changes at my work.', why: 'changes（複数）なので have。' },
      { situation: '何か知らせはあった？', sentence: '___ there been any news?', options: ['Has', 'Have', 'Is', 'Did'], answer: 'Has', full: 'Has there been any news?', why: 'news は数えられない名詞（単数扱い）→ Has there been ～?' },
      { situation: '最近、京都は観光客が多いね。', sentence: 'There have been a lot of tourists in Kyoto ___.', options: ['lately', 'yesterday', 'last week', 'ago'], answer: 'lately', full: 'There have been a lot of tourists in Kyoto lately.', why: 'lately（最近）は今につながる期間。yesterday などは過去形と一緒に使う。' },
      { situation: '昨日、駅の近くで事故があった。', sentence: 'There ___ an accident near the station yesterday.', options: ['was', 'has been', 'have been', 'is'], answer: 'was', full: 'There was an accident near the station yesterday.', why: 'yesterday（過去の時点）があるので過去形 was。' },
      { situation: '誤解があったみたい。', sentence: "I think there's ___ a misunderstanding.", options: ['been', 'be', 'being', 'was'], answer: 'been', full: "I think there's been a misunderstanding.", why: "there's been ＝ there has been。has のあとは been。" },
      { situation: '今のところ、問題は何もないよ。', sentence: 'There ___ been any problems so far.', options: ["haven't", "hasn't", "aren't", "didn't"], answer: "haven't", full: "There haven't been any problems so far.", why: "problems（複数）の否定なので haven't。so far＝今のところ。" },
      { situation: 'あなたのことを考えなかった日は一日もないよ。', sentence: "There has never ___ a day I didn't think about you.", options: ['been', 'be', 'was', 'being'], answer: 'been', full: "There has never been a day I didn't think about you.", why: 'has never のあとは過去分詞 been。' }
    ]
  }, {
    id: 'linking',
    title: 'リンキング（音のつながり）',
    short: '音のつながり（リンキング）',
    intro: 'ネイティブの英語が速く聞こえる一番の理由は、単語と単語の音がつながったり、変わったり、消えたりするからです。主な型は3つ：①子音＋母音がつながる、②t / d ＋ you で音が変わる、③似た音が続くと前の音が消える。カタカナは目安なので、🔊（ふつう）と🐢（ゆっくり）を聞き比べて、つながる感じをつかみましょう。',
    groups: [
      {
        name: '① 子音 ＋ 母音がつながる（連結）',
        note: '前の単語の最後の子音と、次の単語の最初の母音がくっついて、1語のように聞こえます。いちばん多いリンキングです。',
        forms: [
          { key: 'Check it out', kana: 'チェキラウ(ト)', kanaNote: '（ck＋it、t＋out がつながる）', label: '子音 ＋ 母音', ja: '見てみて', nuance: 'check ＋ it → チェキッ、it ＋ out → イラウ。',
            ex: ['Check it out!', '見てみて！'], tone: 'ほかに：Come on（カモン）、Not at all（ナラロー）、an apple（アナポー）。' },
          { key: 'Can I ～?', kana: 'キャナイ', kanaNote: '（n＋I がつながる）', label: 'Can I / Could I / Did I', ja: '〜してもいい？', nuance: 'Can I → キャナイ、Could I → クダイ。',
            ex: ['Can I ask you something?', 'ちょっと聞いてもいい？'], tone: 'ask you は「アスキュー」（k＋you がつながる）。' },
          { key: 'pick you up', kana: 'ピッキュアップ', kanaNote: '', label: '動詞 ＋ it / you ＋ up / on / out', ja: '迎えに行く・拾う など', nuance: '動詞のかたまり（句動詞）は特によくつながります。',
            ex: ["I'll pick you up at the station.", '駅まで迎えに行くね。'], tone: 'turn it on（ターニロン）、put it on（プリロン）、get up（ゲラップ）。' }
        ]
      },
      {
        name: '② t / d ＋ you で音が変わる（同化）',
        note: 't / d と you がくっつくと、別の音に変わります。最初は聞き取れなくて当たり前なので、まずは「聞いて分かる」ことを目標に。',
        forms: [
          { key: 'Did you ～?', kana: 'ディジュ', kanaNote: '（d＋you → ジュ）', label: 'd ＋ you → ジュ', ja: '〜した？', nuance: 'Would you → ウジュ、Could you → クジュ も同じ。',
            ex: ['Did you eat yet?', 'もう食べた？'], tone: 'Nice to meet you. は「ナイストゥミーチュ」（t＋you → チュ）。' },
          { key: 'What do you ～?', kana: 'ワダヤ', kanaNote: '（会話ではまとめて短く）', label: 'What do you → ワダヤ／What are you → ワラヤ', ja: '何を〜する？', nuance: 'よく使う組み合わせは、かたまりで短くなります。',
            ex: ['What do you want to do today?', '今日何したい？'], tone: 'want to → ワナ、going to → ゴナ、got to → ガラ も会話でよく聞きます（自分で言うときは無理にまねしなくてOK）。' },
          { key: 'Let me', kana: 'レミ', kanaNote: '（t が消える）', label: 'Let me / Give me / Tell me', ja: '〜させて／〜して', nuance: 'Let me → レミ、Give me → ギミ、Tell me → テルミ。',
            ex: ['Let me think.', 'ちょっと考えさせて。'], tone: 'Let me know.（レミノウ）は、メッセージでも会話でも毎日のように出ます。' }
        ]
      },
      {
        name: '③ 音が消える・弱くなる（脱落・弱形）',
        note: '同じ音や似た音が続くと前の音が消えます。and / of / to のような短い単語も、弱く短くなります。',
        forms: [
          { key: 'next time', kana: 'ネクスタイム', kanaNote: '（t が続くので前の t が消える）', label: '同じ・似た子音が続く → 前の音が消える', ja: '次回', nuance: 'next の t と time の t が続くので、1回だけ発音します。',
            ex: ['See you next time!', 'また次回ね！'], tone: 'good day（グッデイ）、bad dream（バッドリーム）、last night（ラスナイ）。' },
          { key: 'a lot of', kana: 'アラロヴ', kanaNote: '（アメリカ英語）', label: '母音にはさまれた t → 軽いラ行の音', ja: 'たくさんの', nuance: 'アメリカ英語では、母音にはさまれた t が「ラ」行のような音になります。',
            ex: ['I have a lot of things to do.', 'やることがたくさんある。'], tone: 'water（ワラー）、better（ベラー）、get it（ゲリッ）。ドイツの人はこの t をはっきり発音することが多いので、聞き比べると面白いです。' },
          { key: 'and / of / to', kana: 'ン／ア／タ', kanaNote: '（弱く短く）', label: 'and / of / to / for などは弱く短く', ja: '（文の中で弱くなる短い単語）', nuance: 'and → ン、of → ア(ヴ)、to → タ、for → ファ。',
            ex: ['Can you pass me the salt and pepper?', '塩とこしょう取ってくれる？'], tone: 'salt and pepper → ソルトゥンペッパー、a cup of tea → アカッパティー。' }
        ]
      }
    ],
    compare: {
      lead: '例：単語ごとに読む → つなげて読む',
      rows: [
        ['Check it out!', 'チェック イット アウト → チェキラウ'],
        ['Did you eat yet?', 'ディド ユー イート イェット → ディジュイーチェッ？'],
        ['Let me know.', 'レット ミー ノウ → レミノウ'],
        ['What do you want to do?', 'ワット ドゥー ユー ウォント トゥー ドゥー → ワダヤ ワナ ドゥ？'],
        ["I'll pick you up.", 'アイル ピック ユー アップ → アイルピッキュアップ']
      ]
    },
    cautions: [
      'カタカナはあくまで目安。🔊（ふつう）と🐢（ゆっくり）を聞き比べて、どこがつながるかを耳でつかむのが一番です。',
      '自分で話すときは、無理にくずさなくてもちゃんと通じます。まずは「聞き取れる」ことを目標に。',
      'つながるのは意味のかたまりの中だけ。カンマやピリオドの区切りでは切ります。',
      '音読するときは単語ごとに区切らず、かたまりで読むと自然につながるようになります（シャドーイングと相性がいい）。'
    ],
    quiz: [
      { situation: 'Check it out! の聞こえ方に一番近いのは？', sentence: 'Check it out! → ___', options: ['チェキラウ', 'チェック イット アウト', 'チェクトゥアウト', 'チェッキトアウト'], answer: 'チェキラウ', full: 'Check it out!', why: 'ck＋it、t＋out がつながり、母音にはさまれた t がラ行っぽくなる。' },
      { situation: 'Can I ask you something? の Can I は？', sentence: 'Can I → ___', options: ['キャナイ', 'キャン アイ', 'カンナイ', 'ケン アイ'], answer: 'キャナイ', full: 'Can I ask you something?', why: 'n＋I がつながって「キャナイ」。' },
      { situation: 'Did you eat yet? の Did you は？', sentence: 'Did you → ___', options: ['ディジュ', 'ディド ユー', 'ディユー', 'ディッチュ'], answer: 'ディジュ', full: 'Did you eat yet?', why: 'd＋you は「ジュ」に変わる。' },
      { situation: 'Nice to meet you. の meet you は？', sentence: 'meet you → ___', options: ['ミーチュ', 'ミート ユー', 'ミージュ', 'ミーユー'], answer: 'ミーチュ', full: 'Nice to meet you.', why: 't＋you は「チュ」に変わる。' },
      { situation: 'Let me know. の聞こえ方は？', sentence: 'Let me know. → ___', options: ['レミノウ', 'レット ミー ノウ', 'レトミノウ', 'レッツノウ'], answer: 'レミノウ', full: 'Let me know.', why: 't が消えて Let me → レミ。' },
      { situation: 'What do you want to do today? の What do you は？', sentence: 'What do you → ___', options: ['ワダヤ', 'ワット ドゥー ユー', 'ワッチュ', 'ワドゥユー'], answer: 'ワダヤ', full: 'What do you want to do today?', why: '会話では What do you がまとまって「ワダヤ」に聞こえる。' },
      { situation: "I'll pick you up at the station. の pick you up は？", sentence: 'pick you up → ___', options: ['ピッキュアップ', 'ピック ユー アップ', 'ピクヤプ', 'ピッキャップ'], answer: 'ピッキュアップ', full: "I'll pick you up at the station.", why: 'k＋you（キュ）、you＋up がつながる。' },
      { situation: 'See you next time! の next time は？', sentence: 'next time → ___', options: ['ネクスタイム', 'ネクスト タイム', 'ネクストゥタイム', 'ネッタイム'], answer: 'ネクスタイム', full: 'See you next time!', why: 'next の t と time の t が続くので、前の t が消える。' },
      { situation: 'I have a lot of things to do. の a lot of は？（アメリカ英語）', sentence: 'a lot of → ___', options: ['アラロヴ', 'ア ロット オブ', 'アロットブ', 'アロトフ'], answer: 'アラロヴ', full: 'I have a lot of things to do.', why: '母音にはさまれた t がラ行っぽくなり、of は弱く「ア(ヴ)」になる。' }
    ]
  }, {
    id: 'small-mistakes',
    title: 'よくある小さなミス（AI英会話から）',
    short: '小さなミスを直す（過去形・still・for ～ing）',
    intro: 'AI英会話（11/8）で実際に出た、小さなミスのまとめです。どれも意味は伝わるので、会話中は気にしすぎなくて大丈夫。日記や音読のときに少しずつ直していきましょう。',
    groups: [
      {
        name: '時制・冠詞',
        note: '自分で文を組み立てると、過去の話が現在形に戻りがち。today / yesterday / last night があったら過去形のサインです。',
        forms: [
          { key: '過去の話は過去形', kana: '', kanaNote: '', label: '過去のこと → 動詞を過去形に', ja: '〜した', nuance: 'play → played、take → took、go → went、have → had。',
            ex: ['I played "Over the Rainbow" today.', '今日「虹の彼方に」を弾いた。'], tone: '2文目以降も過去形のまま：It was hard, but fun.' },
          { key: '曲名に the を付けない', kana: '', kanaNote: '', label: '曲名・映画名・本の題名には the を付けない', ja: '（タイトルはそのまま）', nuance: 'タイトルはそのまま名前として使います。書くときは " " で囲むと分かりやすい。',
            ex: ['My favorite song is "Let It Be".', '好きな曲は「レット・イット・ビー」。'], tone: '楽器には the を付ける：play the piano（ピアノを弾く）。' }
        ]
      },
      {
        name: '語順・前置詞・目的語',
        note: '語順や小さな単語の抜け。意味は通じますが、直すと一気に自然になります。',
        forms: [
          { key: 'still can\'t', kana: 'スティル キャント', kanaNote: '', label: '主語 ＋ still ＋ can\'t / don\'t ＋ 動詞', ja: 'まだ〜できない', nuance: 'still は否定（can\'t / don\'t）の前に置きます。',
            ex: ["I still can't play it very well.", 'まだうまく弾けない。'], tone: "肯定文では be動詞のあと・一般動詞の前：I'm still learning. / I still remember." },
          { key: 'Thank you for ～ing', kana: '', kanaNote: '', label: 'Thank you for ＋ ～ing / 名詞', ja: '〜してくれてありがとう', nuance: 'Thank you のあとに直接動詞を置かず、for を入れます。',
            ex: ['Thank you for teaching me.', '教えてくれてありがとう。'], tone: 'Thank you for asking.（聞いてくれてありがとう）も自然な英語。AIに直されても気にしなくて大丈夫です。' },
          { key: '動詞 ＋ it', kana: '', kanaNote: '', label: '動詞 ＋ it（目的語を忘れない）', ja: 'それを〜する', nuance: '日本語では「弾けない」と目的語を省きますが、英語では it が必要なことが多いです。',
            ex: ["I like this song, but I can't sing it.", 'この曲好きだけど、歌えない。'], tone: 'I want to play it well.（上手に弾けるようになりたい）' }
        ]
      }
    ],
    compare: {
      lead: '例：AI英会話で言った文 → 直した文',
      rows: [
        ['I play the Over the Rainbow.', '→ I played "Over the Rainbow."（過去形・the なし）'],
        ["I can't still play well.", "→ I still can't play it very well.（still の位置・it）"],
        ['Thank you teaching me.', '→ Thank you for teaching me.（for ～ing）'],
        ['Thank you for asking.', '→ そのままでOK（自然な英語）']
      ]
    },
    cautions: [
      'どれも意味は伝わるミス。会話中は止まらずに話し続ける方が大事です。',
      'today / yesterday / last night が入った文は、過去形になっているか一度確認。英語日記を書いたあとのチェックにも。',
      "still は「まだ（続いている）」、yet は否定文の最後で「まだ〜ない」：I haven't finished yet.",
      'Thank you の後ろは for ＋ 名詞 / ～ing：Thanks for coming!（来てくれてありがとう）'
    ],
    quiz: [
      { situation: '今日「虹の彼方に」を弾いた。', sentence: 'I ___ "Over the Rainbow" today.', options: ['played', 'play', 'playing', 'plays'], answer: 'played', full: 'I played "Over the Rainbow" today.', why: 'today（今日すでにしたこと）なので過去形 played。' },
      { situation: '好きな曲は「レット・イット・ビー」。', sentence: 'My favorite song is ___.', options: ['"Let It Be"', 'the "Let It Be"', 'a "Let It Be"', 'the Let It Be'], answer: '"Let It Be"', full: 'My favorite song is "Let It Be".', why: '曲名には the や a を付けない。' },
      { situation: 'まだうまく弾けない。', sentence: '___ play it very well.', options: ["I still can't", "I can't still", 'I still not can', 'I can still not'], answer: "I still can't", full: "I still can't play it very well.", why: "still は否定の can't の前に置く。" },
      { situation: '教えてくれてありがとう。', sentence: 'Thank you ___ me.', options: ['for teaching', 'teaching', 'to teach', 'for teach'], answer: 'for teaching', full: 'Thank you for teaching me.', why: 'Thank you for ＋ ～ing で「〜してくれてありがとう」。' },
      { situation: '「調子どう？」と聞かれて「聞いてくれてありがとう」', sentence: 'Thank you for ___.', options: ['asking', 'ask', 'to ask', 'asked'], answer: 'asking', full: 'Thank you for asking.', why: 'for のあとは ～ing。Thank you for asking. は自然な英語。' },
      { situation: 'この曲好きだけど、歌えない。', sentence: "I like this song, but I can't ___.", options: ['sing it', 'sing', 'singing it', 'it sing'], answer: 'sing it', full: "I like this song, but I can't sing it.", why: '「その曲を」歌えないので、目的語 it が必要。' },
      { situation: 'まだ練習中なんだ。', sentence: "I'm ___ practicing.", options: ['still', 'yet', 'already', 'ever'], answer: 'still', full: "I'm still practicing.", why: '「まだ（続いている）」は still。be動詞のあとに置く。' },
      { situation: '昨日ピアノを2時間練習した。', sentence: 'I ___ the piano for two hours yesterday.', options: ['practiced', 'practice', 'am practicing', 'have practiced'], answer: 'practiced', full: 'I practiced the piano for two hours yesterday.', why: 'yesterday があるので過去形。現在完了は yesterday と一緒に使わない。' }
    ]
  }, {
    id: 'for-usage',
    title: 'for の使い方',
    short: 'for の使い方（期間・目的・相手・理由・〜にとって）',
    intro: 'for は意味が広く、日本語の訳が文によって変わります。核になるイメージは「→ 向かう先・対象」。期間（〜の間）、目的・用途（〜のための）、相手（〜に）、理由（Thank you for）、〜にとって、を押さえれば会話ではほぼ足ります。話す相手は to、話題は about で、for とは区別しましょう。',
    groups: [
      {
        name: '期間・目的',
        note: '「どのくらいの長さ」と「何のため」。いちばんよく使う2つです。',
        forms: [
          { key: 'for ＋ 期間', kana: 'フォー', kanaNote: '（文の中では弱く「ファ」）', label: 'for ＋ 期間（〜の間・〜分）', ja: '〜の間', nuance: 'どれくらいの長さかを言います。for a week（1週間）、for two hours（2時間）。',
            ex: ["I'm staying in Kyoto for three days.", '京都に3日間滞在する。'], tone: '「〜分しかない」は for only ～：I have water for only a week.（1週間分しか水がない）' },
          { key: 'for ＋ 目的・用途', kana: '', kanaNote: '', label: 'for ＋ 名詞（〜のための・〜に）', ja: '〜のために／〜に', nuance: '何のためか・何に使うかを言います。',
            ex: ["Let's go out for dinner.", '夕食を食べに出かけよう。'], tone: 'a table for two（2名の席）、a lot to do for university（大学の課題がたくさん）。' }
        ]
      },
      {
        name: '相手・理由・〜にとって',
        note: '人と一緒に使う for。受け取る相手、お礼・おわびの理由、「〜にとって」の3つです。',
        forms: [
          { key: 'This is for you.', kana: '', kanaNote: '', label: 'for ＋ 人（〜に・〜のために）', ja: '〜に（あげる）／〜のために', nuance: '受け取る相手、役に立つ相手。',
            ex: ['This is for you.', 'これ、あなたに。'], tone: 'I made it for you.（あなたのために作った）' },
          { key: 'Thank you for ～', kana: '', kanaNote: '', label: 'Thank you for ／ Sorry for ＋ 名詞・～ing', ja: '〜をありがとう／〜してごめん', nuance: 'お礼やおわびの理由を言います。',
            ex: ['Thank you for the lovely day.', '素敵な一日をありがとう。'], tone: "I'm sorry for being late.（遅れてごめん）。文法ノート11の Thank you for teaching me. と同じ形。" },
          { key: '〜にとって', kana: '', kanaNote: '', label: '形容詞 ＋ for ＋ 人（〜にとって）', ja: '〜にとって…だ', nuance: '誰にとってそうなのかを言います。',
            ex: ['English is still hard for me.', '英語はまだ私には難しい。'], tone: "It's too spicy for me.（私には辛すぎる）は食事の場面で便利。" }
        ]
      },
      {
        name: 'for / to / about の使い分け',
        note: '日本語ではどれも「〜に」「〜について」になりやすいので注意。',
        forms: [
          { key: 'speak to / talk about', kana: '', kanaNote: '', label: '話す相手は to / with、話題は about', ja: '〜と話す／〜について話す', nuance: '「話す」には for を使いません：talk for you（×）。',
            ex: ['I want to talk to you about our trip.', '旅行のことで話したいことがあるんだ。'], tone: '読んだ文：I never speak to this person about big snakes.（その人とは大蛇の話はしない）' },
          { key: 'wait for / look for', kana: '', kanaNote: '', label: 'for とセットの動詞：wait for / look for / ask for', ja: '〜を待つ／〜を探す／〜を頼む', nuance: 'for を落とすと意味がずれる、決まった組み合わせです。',
            ex: ["I'll wait for you at the station.", '駅で待ってるね。'], tone: "I'm looking for a cafe.（カフェを探してる）" }
        ]
      }
    ],
    compare: {
      lead: '例：「あなた」と前置詞',
      rows: [
        ['This is for you.', 'これ、あなたに。（for：受け取る相手）'],
        ["I'll talk to you later.", 'あとで話そう。（to：話す相手）'],
        ["Let's talk about you.", 'あなたの話をしよう。（about：話題）'],
        ["I'll wait for you.", 'あなたを待ってるね。（wait for のセット）'],
        ['It must be hard for you.', 'あなたにとっては大変だよね。（for：〜にとって）']
      ]
    },
    cautions: [
      '期間の for と since：for は長さ（for two years）、since は始まった時点（since 2024）。',
      '話す相手は to / with、話題は about。for を使うと別の意味になります。',
      'Thank you for ／ Sorry for のあとは名詞か ～ing：Thank you for help（×）→ Thank you for your help（○）',
      "読んだ文 I don't know people for an open conversation. は少し不自然。会話なら I don't have anyone to talk to openly.（本音で話せる人がいない）"
    ],
    quiz: [
      { situation: '京都に3日間滞在する。', sentence: "I'm staying in Kyoto ___ three days.", options: ['for', 'since', 'during', 'in'], answer: 'for', full: "I'm staying in Kyoto for three days.", why: '期間の長さ（three days）は for。' },
      { situation: '1週間分しか水がない。', sentence: 'I have water ___ only a week.', options: ['for', 'since', 'by', 'until'], answer: 'for', full: 'I have water for only a week.', why: 'for ＋ 期間で「〜の間（もつ分）」。' },
      { situation: '夕食を食べに出かけよう。', sentence: "Let's go out ___ dinner.", options: ['for', 'to', 'at', 'with'], answer: 'for', full: "Let's go out for dinner.", why: '目的（夕食のため）は for。' },
      { situation: 'これ、あなたに。（プレゼントを渡す）', sentence: 'This is ___ you.', options: ['for', 'to', 'at', 'about'], answer: 'for', full: 'This is for you.', why: '受け取る相手は for。' },
      { situation: '英語はまだ私には難しい。', sentence: 'English is still hard ___ me.', options: ['for', 'to', 'at', 'with'], answer: 'for', full: 'English is still hard for me.', why: '「〜にとって」は for。' },
      { situation: '遅れてごめん。', sentence: "I'm sorry ___ being late.", options: ['for', 'to', 'of', 'at'], answer: 'for', full: "I'm sorry for being late.", why: 'おわびの理由は for ＋ ～ing。' },
      { situation: '旅行のことで話したいことがあるんだ。', sentence: 'I want to talk to you ___ our trip.', options: ['about', 'for', 'to', 'at'], answer: 'about', full: 'I want to talk to you about our trip.', why: '話題は about。話す相手は to。' },
      { situation: '駅で待ってるね。', sentence: "I'll wait ___ you at the station.", options: ['for', 'to', 'at', 'on'], answer: 'for', full: "I'll wait for you at the station.", why: '「〜を待つ」は wait for のセット。' }
    ]
  }, {
    id: 'adj-noun',
    title: '形容詞と名詞：hot と heat、cold は両方',
    short: '「暑い」と「暑さ」（形容詞と名詞）',
    intro: "It's hot.（暑い）の hot は「様子」を言う形容詞。I can't stand the heat.（暑さに耐えられない）の heat は「もの・こと」を言う名詞です。the / my / can't stand / be afraid of / miss などのあとには名詞が来ます。英語には、形容詞と名詞で形が違う語と、cold のように同じ形の語があります。",
    groups: [
      {
        name: '天気・体の感覚',
        note: '会話でよく出るペア。左が形容詞（It\'s ～.）、右が名詞（the ～）。',
        forms: [
          { key: 'hot → heat', kana: 'ホット → ヒート', kanaNote: '', label: 'hot（暑い）→ heat（暑さ）', ja: '暑い／暑さ', nuance: "It's so hot today. と I can't stand the heat. で使い分け。",
            ex: ["I can't stand the heat in Japan.", '日本の暑さには耐えられない。'], tone: 'heat は「熱」の意味も。heat it up（温め直す）。' },
          { key: 'humid → humidity', kana: 'ヒューミッド → ヒューミディティ', kanaNote: '', label: 'humid（蒸し暑い）→ humidity（湿気）', ja: '蒸し暑い／湿気', nuance: '日本の夏の話に必須。ドイツは日本より湿気が少ないので話題になりやすい。',
            ex: ["The humidity is the worst part of summer here.", 'ここの夏は湿気が一番つらい。'], tone: "It's so humid today.（今日はすごく蒸し暑い）" },
          { key: 'warm → warmth', kana: 'ウォーム → ウォームス', kanaNote: '', label: 'warm（暖かい）→ warmth（暖かさ・ぬくもり）', ja: '暖かい／ぬくもり', nuance: 'warmth は人の「あたたかさ」にも使えます。',
            ex: ['I love the warmth of your hugs.', 'あなたのハグのぬくもりが大好き。'], tone: 'warm の発音は「ウォーム」。worm（ワーム：虫）と区別。' },
          { key: 'hungry → hunger', kana: 'ハングリー → ハンガー', kanaNote: '', label: 'hungry（お腹がすいた）→ hunger（空腹）', ja: 'お腹がすいた／空腹', nuance: "自分のことを言うときは形容詞で I'm hungry.。I'm hunger.（×）",
            ex: ["I'm so hungry. Let's eat.", 'すごくお腹すいた。食べよう。'], tone: 'hanger（ハンガー：服をかけるもの）とつづりが違うので注意。' },
          { key: 'sick → sickness', kana: '', kanaNote: '', label: 'sick（具合が悪い）→ sickness（病気・気分の悪さ）', ja: '具合が悪い／病気', nuance: "I feel sick.（気分が悪い）。名詞は motion sickness（乗り物酔い）の形でよく使う。",
            ex: ['I get motion sickness on buses.', 'バスに乗ると酔っちゃう。'], tone: 'I\'m sick of ～ は「〜にうんざり」という別の意味。' }
        ]
      },
      {
        name: '気持ち・性格',
        note: '-ness が付く語が多い。気持ちを「もの」として言いたいときに名詞を使います。',
        forms: [
          { key: 'happy → happiness', kana: 'ハピネス', kanaNote: '', label: 'happy → happiness / sad → sadness / lonely → loneliness', ja: '幸せ／悲しみ／さみしさ', nuance: '形容詞の y が i に変わって -ness。',
            ex: ['Your happiness is important to me.', 'あなたの幸せは私にとって大切。'], tone: "ふだんの会話は形容詞が中心：I'm so happy.（すごくうれしい）" },
          { key: 'angry → anger', kana: 'アングリー → アンガー', kanaNote: '', label: 'angry（怒っている）→ anger（怒り）', ja: '怒っている／怒り', nuance: "Are you angry?（怒ってる？）は形容詞。",
            ex: ["I'm not angry, just a little sad.", '怒ってないよ、ちょっと悲しいだけ。'], tone: 'upset（動揺している・腹が立っている）のほうがやわらかい。' },
          { key: 'proud → pride', kana: 'プラウド → プライド', kanaNote: '', label: 'proud（誇りに思う）→ pride（誇り）', ja: '誇りに思う／誇り', nuance: "I'm proud of you. は形容詞。名詞 pride は日本語の「プライド」と同じ。",
            ex: ["I'm proud of you.", 'あなたのことを誇りに思う。'], tone: 'proud of ～（〜を誇りに思う）の形で覚える。' },
          { key: 'kind → kindness', kana: 'カインドネス', kanaNote: '', label: 'kind → kindness / honest → honesty', ja: '優しい／優しさ・正直な／正直さ', nuance: '相手の性格をほめるときに、名詞にすると「その〜が好き」と言えます。',
            ex: ['Thank you for your kindness.', '優しくしてくれてありがとう。'], tone: 'I really appreciate your honesty.（正直に言ってくれてありがとう）' },
          { key: 'free → freedom', kana: 'フリー → フリーダム', kanaNote: '', label: 'free → freedom / true → truth', ja: '自由な／自由・本当の／真実', nuance: '-dom、-th で名詞になる語もあります。',
            ex: ['Tell me the truth.', '本当のことを言って。'], tone: "That's true.（本当だね）は形容詞。" }
        ]
      },
      {
        name: '形が同じ（cold タイプ）',
        note: 'このタイプは the を付けるだけで名詞になります。',
        forms: [
          { key: 'cold', kana: 'コールド', kanaNote: '', label: "cold（寒い／寒さ／風邪）", ja: '寒い／寒さ／風邪', nuance: "It's cold.（寒い）、the cold（寒さ）、a cold（風邪）。",
            ex: ["I caught a cold.", '風邪をひいた。'], tone: "I can't stand the cold.（寒さが苦手）／ I have a cold.（風邪をひいている）" },
          { key: 'dark', kana: 'ダーク', kanaNote: '', label: 'dark（暗い／暗やみ）', ja: '暗い／暗やみ', nuance: "It's getting dark.（暗くなってきた）は形容詞、the dark は名詞。",
            ex: ["I'm scared of the dark.", '暗いところが怖い。'], tone: '名詞の darkness もあるが、会話では the dark が普通。' },
          { key: 'quiet / calm', kana: 'クワイエット / カーム', kanaNote: '（l は読まない）', label: 'quiet（静かな／静けさ）・calm（落ち着いた／落ち着き）', ja: '静か／静けさ・落ち着き', nuance: 'peace and quiet（静かな時間）はよく使う組み合わせ。',
            ex: ['I just want some peace and quiet.', 'ただ静かに過ごしたい。'], tone: "Stay calm.（落ち着いて）は形容詞。quite（クワイト：かなり）とつづりが似ているので注意。" }
        ]
      },
      {
        name: '大きさ・長さ（-th で名詞）',
        note: '旅行・買い物・家の話で出てきます。',
        forms: [
          { key: 'long → length', kana: 'ロング → レングス', kanaNote: '', label: 'long → length / high → height / wide → width / deep → depth / strong → strength', ja: '長い／長さ・高い／高さ・広い／幅・深い／深さ・強い／強さ', nuance: '名詞は数字と一緒に使うことが多い：the height of the tower（塔の高さ）。',
            ex: ["What's your height?", '身長はどのくらい？'], tone: "会話では How tall are you?（形容詞）のほうが自然。height（ハイト）は gh を読まない。" }
        ]
      }
    ],
    compare: {
      lead: '例：同じ「暑い／寒い」でも',
      rows: [
        ["It's so hot today.", '今日はすごく暑い。（hot：形容詞）'],
        ["I can't stand the heat.", '暑さに耐えられない。（heat：名詞）'],
        ["It's so cold today.", '今日はすごく寒い。（cold：形容詞）'],
        ["I can't stand the cold.", '寒さに耐えられない。（cold：名詞）'],
        ["I have a cold.", '風邪をひいている。（a cold：名詞）']
      ]
    },
    cautions: [
      "be動詞のあと（I'm ～ / It's ～）は形容詞：I'm hungry（○）、I'm hunger（×）。",
      "the / my / your / can't stand / be afraid of / miss / love のあとは名詞：the heat（○）、the hot（×）。",
      "cold・dark・quiet・calm は同じ形で名詞にもなる。a cold は「風邪」。",
      'busy（忙しい）→ business（ビジネス・仕事）のように、名詞になると意味が変わる語もある。忙しさは how busy I am と言う。'
    ],
    quiz: [
      { situation: '日本の暑さには耐えられない。', sentence: "I can't stand the ___ in Japan.", options: ['heat', 'hot', 'hotness', 'heating'], answer: 'heat', full: "I can't stand the heat in Japan.", why: 'the のあとは名詞。hot（形容詞）→ heat（名詞）。' },
      { situation: '今日はすごく暑い。', sentence: "It's so ___ today.", options: ['hot', 'heat', 'the heat', 'heated'], answer: 'hot', full: "It's so hot today.", why: "It's のあとは様子を言う形容詞 hot。" },
      { situation: '寒さが苦手。', sentence: "I can't stand the ___.", options: ['cold', 'coldness', 'colder', 'chill cold'], answer: 'cold', full: "I can't stand the cold.", why: 'cold は形容詞と名詞が同じ形。the cold＝寒さ。' },
      { situation: '風邪をひいた。', sentence: 'I caught ___.', options: ['a cold', 'cold', 'the cold', 'a coldness'], answer: 'a cold', full: 'I caught a cold.', why: '「風邪」は a cold。catch a cold（風邪をひく）。' },
      { situation: 'ここの夏は湿気が一番つらい。', sentence: 'The ___ is the worst part of summer here.', options: ['humidity', 'humid', 'humidness', 'humids'], answer: 'humidity', full: 'The humidity is the worst part of summer here.', why: 'The のあとは名詞。humid（蒸し暑い）→ humidity（湿気）。' },
      { situation: 'すごくお腹すいた。食べよう。', sentence: "I'm so ___. Let's eat.", options: ['hungry', 'hunger', 'hungers', 'hungriness'], answer: 'hungry', full: "I'm so hungry. Let's eat.", why: "I'm のあとは形容詞 hungry。hunger は名詞。" },
      { situation: 'あなたのハグのぬくもりが大好き。', sentence: 'I love the ___ of your hugs.', options: ['warmth', 'warm', 'warming', 'warmly'], answer: 'warmth', full: 'I love the warmth of your hugs.', why: 'the ～ of ... の形なので名詞 warmth。' },
      { situation: 'あなたの幸せは私にとって大切。', sentence: 'Your ___ is important to me.', options: ['happiness', 'happy', 'happily', 'happier'], answer: 'happiness', full: 'Your happiness is important to me.', why: 'Your のあとは名詞。happy → happiness。' },
      { situation: '暗いところが怖い。', sentence: "I'm scared of the ___.", options: ['dark', 'darkly', 'darken', 'darker'], answer: 'dark', full: "I'm scared of the dark.", why: 'dark は the を付けると名詞「暗やみ」になる。' },
      { situation: '本当のことを言って。', sentence: 'Tell me the ___.', options: ['truth', 'true', 'truly', 'trues'], answer: 'truth', full: 'Tell me the truth.', why: 'the のあとは名詞。true → truth。' },
      { situation: 'ただ静かに過ごしたい。', sentence: 'I just want some peace and ___.', options: ['quiet', 'quite', 'quietly', 'quietness of'], answer: 'quiet', full: 'I just want some peace and quiet.', why: 'peace and quiet で「静かな時間」。quite（かなり）と混同しやすい。' }
    ]
  }, {
    id: 'adj-noun-2',
    title: '形容詞と名詞②：語尾で見分ける・-ed と -ing・副詞（-ly）',
    short: '形容詞？名詞？副詞？（語尾・-ed／-ing・-ly）',
    intro: '迷ったら「置く場所」と「語尾」の2つで決めます。① 置く場所：I\'m ～ / It\'s ～ / very ～ のあとは形容詞、a / the / my / some / have のあとは名詞。② 語尾：-ful / -ous / -y / -ent / -able / -ive は形容詞が多く、-ness / -ence / -ty / -tion / -ment / -th は名詞が多い。さらに「気持ち」は -ed（I\'m bored）、「原因」は -ing（It\'s boring）で区別します。副詞（動詞を説明する）は日本語の「〜く・〜に」：美しい花＝a beautiful flower、美しく歌う＝sing beautifully。',
    groups: [
      {
        name: '① 置く場所で決める',
        note: '同じ意味でも、前の言葉で形が決まります。',
        forms: [
          { key: "I'm ～ / It's ～ → 形容詞", kana: '', kanaNote: '', label: "I'm / It's / very / so ＋ 形容詞", ja: '〜だ（様子・性質）', nuance: 'be動詞や very のあとは「どんな様子か」を言う形容詞。',
            ex: ["I'm confident about it.", 'それには自信がある。'], tone: "I'm confidence.（×）→ I'm confident.（○）" },
          { key: 'a / the / my / have → 名詞', kana: '', kanaNote: '', label: 'a / the / my / some / have / no ＋ 名詞', ja: '〜（もの・こと）', nuance: '冠詞・my・have のあとは「もの・こと」を言う名詞。',
            ex: ['I have no confidence in my English.', '自分の英語に自信がない。'], tone: "I have confident.（×）→ I have confidence. / I'm confident.（○）" }
        ]
      },
      {
        name: '② 語尾で見分ける',
        note: '絶対ではないけれど、迷ったときの目安になります。',
        forms: [
          { key: '形容詞の語尾', kana: '', kanaNote: '', label: '-ful / -ous / -y / -ent・-ant / -able / -ive・-al → 形容詞', ja: '形容詞が多い語尾', nuance: 'beautiful, careful, dangerous, nervous, lucky, healthy, different, important, comfortable, expensive, natural',
            ex: ['This street is dangerous at night.', 'この道は夜危ない。'], tone: "It's danger.（×）→ It's dangerous.（○）" },
          { key: '名詞の語尾', kana: '', kanaNote: '', label: '-ness / -ence・-ance / -ty・-ity / -tion / -ment / -th → 名詞', ja: '名詞が多い語尾', nuance: 'kindness, difference, importance, safety, possibility, decision, excitement, health, truth',
            ex: ["What's the difference?", '何が違うの？（違いは何？）'], tone: "different（違う）→ difference（違い）、important（大切な）→ importance（大切さ）" },
          { key: 'よく間違えるペア', kana: '', kanaNote: '', label: 'success ↔ successful / health ↔ healthy / luck ↔ lucky / worry ↔ worried', ja: '成功・成功した／健康・健康的な／運・運がいい／心配・心配している', nuance: '日本語では同じ「〜」でも、英語は形が変わる。',
            ex: ["I'm a little worried about you.", 'あなたのことがちょっと心配。'], tone: "I'm worry.（×）→ I'm worried.（○）。名詞の worry は Don't worry. の形で動詞としてよく使う。" },
          { key: 'fun と funny', kana: 'ファン / ファニー', kanaNote: '', label: 'fun（楽しい）と funny（おかしい・笑える）', ja: '楽しい／おもしろい（笑える）', nuance: 'fun は名詞でも形容詞でも使えるが「楽しい」。funny は「笑える・変な」。',
            ex: ['It was so much fun!', 'すごく楽しかった！'], tone: "It was funny. だと「笑えた・変だった」。楽しかったなら fun。much fun の much は名詞の fun だから。" }
        ]
      },
      {
        name: '③ -ed（気持ち）と -ing（原因）',
        note: '人が「〜と感じる」は -ed、物や人が「〜させる」は -ing。',
        forms: [
          { key: 'bored / boring', kana: 'ボアード / ボーリング', kanaNote: '', label: "I'm bored.（退屈）／ It's boring.（退屈なもの）", ja: '退屈している／退屈な', nuance: "I'm boring. は「私はつまらない人間」になってしまう！",
            ex: ["I'm bored. Let's go out.", '退屈だな。出かけよう。'], tone: '同じ形：tired / tiring、excited / exciting、surprised / surprising、confused / confusing' },
          { key: 'interested / interesting', kana: 'インタレスティッド', kanaNote: '', label: "I'm interested in ～.／ It's interesting.", ja: '興味がある／おもしろい', nuance: '興味を持っているのは人（-ed）、興味を引くのは物（-ing）。',
            ex: ["I'm interested in German culture.", 'ドイツの文化に興味がある。'], tone: "I'm interesting in ～（×）" },
          { key: 'excited / exciting', kana: '', kanaNote: '', label: "I'm excited.／ It's exciting.", ja: 'ワクワクしている／ワクワクする（もの）', nuance: '彼女の DM の I\'m excited to see you again! も -ed（気持ち）。',
            ex: ["I'm so excited about our trip!", '旅行すごく楽しみ！'], tone: "The trip will be exciting.（旅行はワクワクするものになりそう）" }
        ]
      },
      {
        name: '④ 形容詞と副詞（-ly＝「〜く・〜に」）',
        note: '「どんな？」に答える＝形容詞（名詞を説明）、「どうやって？」に答える＝副詞（動詞を説明）。',
        forms: [
          { key: 'い・な ／ く・に', kana: '', kanaNote: '', label: '形容詞（〜い・〜な）と副詞（〜く・〜に ＝ -ly）', ja: '静かな部屋／静かに話す', nuance: 'a quiet room（静かな部屋）、speak quietly（静かに話す）。日本語が「〜く・〜に」なら -ly。',
            ex: ['Could you speak a little more slowly?', 'もう少しゆっくり話してもらえる？'], tone: 'careful → carefully、easy → easily（y は i に）、happy → happily' },
          { key: 'look / feel / sound ＋ 形容詞', kana: '', kanaNote: '', label: 'look / feel / sound / taste / smell ＋ 形容詞（-ly にしない）', ja: '〜に見える・〜に感じる・〜そう', nuance: '「様子」を言っているので形容詞。日本語は「きれいに見える」でも beautifully にしない。',
            ex: ['You look beautiful tonight.', '今夜すごくきれいだね。'], tone: "It tastes good. / That sounds great. / I feel bad. / You look tired." },
          { key: 'good と well', kana: '', kanaNote: '', label: 'good（形容詞）と well（副詞）', ja: '上手な／上手に', nuance: 'You\'re a good cook.（料理上手な人）、You cook well.（料理が上手に作れる）',
            ex: ['You speak Japanese really well!', '日本語すごく上手だね！'], tone: "I'm well.（元気です）の well だけは「体調がいい」という形容詞。I'm good. も「元気」で会話ではよく使う。" },
          { key: 'hard / hardly', kana: 'ハード / ハードリー', kanaNote: '', label: 'hard（一生懸命・激しく）と hardly（ほとんど〜ない）', ja: '一生懸命／ほとんど〜ない', nuance: 'hard は形容詞も副詞も同じ形。-ly を付けると意味が変わる！ late（遅く）と lately（最近）も同じタイプ。',
            ex: ['You worked harder than usual yesterday.', '昨日はいつもより頑張ってたね。'], tone: "I work hard.（一生懸命働く）⇔ I hardly work.（ほとんど働かない）。fast も -ly なしで副詞：You walk fast." },
          { key: '-ly でも形容詞', kana: '', kanaNote: '', label: 'friendly / lonely / lovely / lively は形容詞', ja: '気さくな・さみしい・すてきな・にぎやかな', nuance: '-ly で終わるけど形容詞なので、副詞にはできない。副詞にしたいときは in a ～ way。',
            ex: ["She's so friendly.", '彼女すごく気さくだね。'], tone: "She smiled in a friendly way.（親しげに笑った）" }
        ]
      }
    ],
    compare: {
      lead: '例：同じ意味でも形が変わる',
      rows: [
        ["I'm confident.", '自信がある。（形容詞）'],
        ['I have confidence.', '自信がある。（名詞）'],
        ["It's important.", '大切だ。（形容詞）'],
        ['I know the importance of it.', 'その大切さは分かってる。（名詞）'],
        ["I'm bored. / It's boring.", '退屈してる（気持ち）／退屈なもの（原因）']
      ]
    },
    cautions: [
      "I'm / It's / very / so のあとは形容詞：I'm worry（×）→ I'm worried（○）。",
      'a / the / my / have / no のあとは名詞：have confident（×）→ have confidence（○）。',
      '語尾の目安：-ful -ous -y -ent -able -ive は形容詞、-ness -ence -ty -tion -ment -th は名詞。',
      "人の気持ちは -ed：I'm bored / interested / excited。I'm boring は「私はつまらない人」。",
      '楽しかった＝fun、笑えた＝funny。',
      '「〜く・〜に」は副詞（-ly）：speak slowly / sing beautifully。ただし look / feel / sound / taste のあとは形容詞：You look beautiful.（beautifully は ×）。',
      'hard（一生懸命）と hardly（ほとんど〜ない）、late（遅く）と lately（最近）は意味が別物。fast・hard・late は -ly なしで副詞。'
    ],
    quiz: [
      { situation: 'あなたのことがちょっと心配。', sentence: "I'm a little ___ about you.", options: ['worried', 'worry', 'worrying', 'worries'], answer: 'worried', full: "I'm a little worried about you.", why: "I'm のあとは形容詞。気持ちなので -ed の worried。" },
      { situation: 'この道は夜危ない。', sentence: 'This street is ___ at night.', options: ['dangerous', 'danger', 'dangerously', 'endanger'], answer: 'dangerous', full: 'This street is dangerous at night.', why: 'is のあとは形容詞。-ous で形容詞。danger は名詞。' },
      { situation: '自分の英語に自信がない。', sentence: 'I have no ___ in my English.', options: ['confidence', 'confident', 'confidently', 'confide'], answer: 'confidence', full: 'I have no confidence in my English.', why: 'have no のあとは名詞。-ence で名詞。' },
      { situation: 'それには自信がある。', sentence: "I'm ___ about it.", options: ['confident', 'confidence', 'confidently', 'confide'], answer: 'confident', full: "I'm confident about it.", why: "I'm のあとは形容詞。-ent で形容詞。" },
      { situation: '何が違うの？', sentence: "What's the ___?", options: ['difference', 'different', 'differently', 'differ'], answer: 'difference', full: "What's the difference?", why: 'the のあとは名詞。different → difference。' },
      { situation: 'すごく楽しかった！', sentence: 'It was so much ___!', options: ['fun', 'funny', 'funnier', 'fan'], answer: 'fun', full: 'It was so much fun!', why: '楽しい＝fun。much のあとなので名詞の fun。funny は「笑える」。' },
      { situation: '退屈だな。出かけよう。', sentence: "I'm ___. Let's go out.", options: ['bored', 'boring', 'bore', 'boredom'], answer: 'bored', full: "I'm bored. Let's go out.", why: "自分の気持ちは -ed。I'm boring は「私はつまらない人」。" },
      { situation: 'ドイツの文化に興味がある。', sentence: "I'm ___ in German culture.", options: ['interested', 'interesting', 'interest', 'interests'], answer: 'interested', full: "I'm interested in German culture.", why: '興味を持っている人の気持ち＝-ed。' },
      { situation: 'その映画、おもしろかった。', sentence: 'The movie was really ___.', options: ['interesting', 'interested', 'interest', 'interestingly'], answer: 'interesting', full: 'The movie was really interesting.', why: '興味を引く「もの」は -ing。' },
      { situation: '旅行すごく楽しみ！', sentence: "I'm so ___ about our trip!", options: ['excited', 'exciting', 'excite', 'excitement'], answer: 'excited', full: "I'm so excited about our trip!", why: "ワクワクしている気持ち＝excited。" },
      { situation: '最近ちゃんと健康的に過ごしてる？', sentence: 'Are you staying ___?', options: ['healthy', 'health', 'healthily', 'heal'], answer: 'healthy', full: 'Are you staying healthy?', why: 'stay ＋ 形容詞（〜のままでいる）。-y で形容詞。health は名詞。' },
      { situation: '会えて本当にラッキーだった。', sentence: 'I was really ___ to meet you.', options: ['lucky', 'luck', 'luckily', 'lucks'], answer: 'lucky', full: 'I was really lucky to meet you.', why: 'was のあとは形容詞 lucky。luck は名詞（Good luck!）。' },
      { situation: 'もう少しゆっくり話してもらえる？', sentence: 'Could you speak a little more ___?', options: ['slowly', 'slow', 'slowness', 'slower than'], answer: 'slowly', full: 'Could you speak a little more slowly?', why: '「ゆっくり（〜に）話す」は動詞を説明する副詞 slowly。' },
      { situation: '今夜すごくきれいだね。', sentence: 'You look ___ tonight.', options: ['beautiful', 'beautifully', 'beauty', 'beautify'], answer: 'beautiful', full: 'You look beautiful tonight.', why: 'look のあとは「様子」を言う形容詞。beautifully にしない。' },
      { situation: '日本語すごく上手だね！', sentence: 'You speak Japanese really ___!', options: ['well', 'good', 'goodly', 'better than'], answer: 'well', full: 'You speak Japanese really well!', why: 'speak（動詞）を説明するので副詞 well。good は形容詞。' },
      { situation: '昨日はいつもより頑張ってたね。', sentence: 'You worked ___ than usual yesterday.', options: ['harder', 'hardlier', 'more hardly', 'hardly'], answer: 'harder', full: 'You worked harder than usual yesterday.', why: 'hard は副詞も同じ形。比較級は harder。hardly は「ほとんど〜ない」。' },
      { situation: '最近ほとんど寝てないの。', sentence: "I've ___ slept lately.", options: ['hardly', 'hard', 'harder', 'hardness'], answer: 'hardly', full: "I've hardly slept lately.", why: 'hardly＝ほとんど〜ない。lately＝最近。' },
      { situation: 'それ、すごくいいね！（提案を聞いて）', sentence: 'That sounds ___!', options: ['great', 'greatly', 'greatness', 'well'], answer: 'great', full: 'That sounds great!', why: 'sound のあとは形容詞。' },
      { situation: '彼女すごく気さくだね。', sentence: "She's so ___.", options: ['friendly', 'friend', 'friendlily', 'friendship'], answer: 'friendly', full: "She's so friendly.", why: 'friendly は -ly だけど形容詞。' }
    ]
  }, {
    id: 'svoc',
    title: 'SVOC：make / find / keep / leave / call（人やものを〜の状態に）',
    short: 'SVOC：make・find・keep・leave・call',
    intro: '「動詞 ＋ 人・もの ＋ 状態」の形（第5文型）。動詞が変わると意味が変わります。make＝実際に働きかけて〜にさせる・変える／find＝何も変えずに「〜だと思う・感じる」／keep＝〜のままにしておく／leave＝〜のまま放っておく／call＝〜と呼ぶ。後ろの並びはいつも「人・もの → 状態」で同じです。',
    groups: [
      {
        name: '変える・感じる・保つ・呼ぶ',
        note: '「人・もの」のあとに「状態（形容詞・名前など）」を置く。',
        forms: [
          { key: "make", kana: "メイク", kanaNote: '', label: "make ＋ 人 ＋ 状態（〜にさせる）", ja: "人を〜にさせる・変える", nuance: "実際に働きかけて、相手の気持ちや状態を変える。",
            ex: ["You make me happy.", "あなたといると幸せになる。"], tone: "I'm sorry if I made you feel that way.（そう思わせてごめん）。make ＋人＋動詞の原形 もOK。" },
          { key: "find", kana: "ファインド", kanaNote: '', label: "find ＋ もの ＋ 状態（〜だと感じる）", ja: "〜だと思う・感じる", nuance: "何も変えない。自分が体験して「〜だと思った」。",
            ex: ["I find Japanese really interesting.", "日本語ってすごく面白いと思う。"], tone: "I found the movie boring.（その映画、退屈だった）。find it ＋形容詞＋to ～ の形も多い：I find it hard to wake up early." },
          { key: "keep", kana: "キープ", kanaNote: '', label: "keep ＋ もの・人 ＋ 状態（〜のままにする）", ja: "〜のままにしておく", nuance: "その状態を続ける・保つ。",
            ex: ["This blanket keeps me warm.", "この毛布があると暖かい。"], tone: "Keep the door open.（ドア開けたままにしておいて）" },
          { key: "leave", kana: "リーヴ", kanaNote: '', label: "leave ＋ もの・人 ＋ 状態（〜のままにして離れる）", ja: "〜のまま放っておく", nuance: "手を加えずにそのままにする。keep より「放っておく」感じ。",
            ex: ["Leave the light on, please.", "電気、つけたままにしておいてね。"], tone: "Leave me alone.（ほっといて）は強い言い方なので注意。" },
          { key: "call", kana: "コール", kanaNote: '', label: "call ＋ 人・もの ＋ 名前（〜と呼ぶ）", ja: "〜と呼ぶ", nuance: "呼び名・名前をつける。",
            ex: ["You can call me Yoh.", "ようって呼んでいいよ。"], tone: "What do you call this in German?（これドイツ語で何て言うの？）" },
          { key: "think", kana: "スィンク", kanaNote: '', label: "think ＋ もの・人 ＋ 状態（〜だと思う）", ja: "〜だと思う（意見）", nuance: "find より「考え・意見」寄り。会話では think (that) ～ の方が多い。",
            ex: ["I think you're really talented.", "あなたは本当に才能があると思う。"], tone: "I think him kind. より I think he's kind. が会話的。" },
          { key: "get", kana: "ゲット", kanaNote: '', label: "get ＋ もの ＋ 状態・過去分詞", ja: "〜にする（〜してもらう）", nuance: "「〜の状態にする」。過去分詞なら「〜してもらう」。",
            ex: ["I need to get my hair cut.", "髪を切ってもらわなきゃ。"], tone: "Let's get everything ready.（全部準備しておこう）" }
        ]
      }
    ],
    compare: {
      lead: '同じ「me ＋ happy」でも動詞で意味が変わる',
      rows: [
        ['You make me happy.', 'あなたが私を幸せにしてくれる。（make：変える）'],
        ['I find it interesting.', 'それ、面白いと思う。（find：感じる）'],
        ['This keeps me warm.', 'これのおかげで暖かいまま。（keep：保つ）'],
        ['Leave it open.', '開けたままにしておいて。（leave：そのまま）'],
        ['Call me Yoh.', 'ようって呼んで。（call：呼ぶ）']
      ]
    },
    cautions: [
      '並びは「動詞 → 人・もの → 状態」。make happy me（×）。',
      'make は実際に変える、find は自分がそう感じるだけ。',
      '「〜するのは…だと思う」は find it ＋形容詞＋to ～（I find it hard to ～）。',
      'Leave me alone.（ほっといて）は強いので、相手に言うときは注意。',
      '原因を主語にすると自然：The news made me sad.（発想⑥ 無生物主語とつながる）'
    ],
    quiz: [
      { situation: "あなたといると、いつも笑顔になっちゃう。", sentence: "You always ___ me smile.", options: ["make", "find", "keep", "call"], answer: "make", full: "You always make me smile.", why: "気持ちを「変える」のは make。make ＋人＋動詞の原形 で「〜させる」。" },
      { situation: "日本語ってすごく面白いと思う。（勉強してみて感じた）", sentence: "I ___ Japanese really interesting.", options: ["find", "make", "keep", "leave"], answer: "find", full: "I find Japanese really interesting.", why: "自分が体験して「〜だと感じる」のは find。" },
      { situation: "この毛布があると暖かい。", sentence: "This blanket ___ me warm.", options: ["keeps", "finds", "calls", "thinks"], answer: "keeps", full: "This blanket keeps me warm.", why: "「暖かいままにしてくれる」で keep。" },
      { situation: "電気、つけたままにしておいてね。", sentence: "___ the light on, please.", options: ["Leave", "Make", "Find", "Call"], answer: "Leave", full: "Leave the light on, please.", why: "「そのままにしておく」は leave。" },
      { situation: "ようって呼んでいいよ。", sentence: "You can ___ me Yoh.", options: ["call", "make", "find", "keep"], answer: "call", full: "You can call me Yoh.", why: "呼び名は call ＋人＋名前。" },
      { situation: "そう思わせてしまったならごめん。", sentence: "I'm sorry if I ___ you feel that way.", options: ["made", "found", "kept", "called"], answer: "made", full: "I'm sorry if I made you feel that way.", why: "相手の気持ちを変えてしまった → make（過去形 made）。" },
      { situation: "朝早く起きるのって大変だと思う。", sentence: "I find ___ hard to wake up early.", options: ["it", "that", "this", "me"], answer: "it", full: "I find it hard to wake up early.", why: "find it ＋形容詞＋to ～：〜するのは…だと思う。it は後ろの to ～ の代わり。" },
      { situation: "ここのコーヒー、ちょっと苦いと思った。", sentence: "I ___ the coffee here a little bitter.", options: ["found", "made", "kept", "left"], answer: "found", full: "I found the coffee here a little bitter.", why: "飲んでみて感じた → find の過去形 found。" },
      { situation: "ドア、開けたままにしておいて。", sentence: "___ the door open.", options: ["Keep", "Find", "Call", "Think"], answer: "Keep", full: "Keep the door open.", why: "状態を保つ → keep。leave でもOK。" },
      { situation: "その知らせで、すごく悲しくなった。", sentence: "The news ___ me really sad.", options: ["made", "found", "called", "kept"], answer: "made", full: "The news made me really sad.", why: "原因（the news）が気持ちを変えた → made（無生物主語）。" }
    ]
  }, {
    id: 'adverb-position',
    title: '副詞を置く場所：really は動詞の前、too much は文の最後',
    short: '副詞の置き場所（really／too much／yesterday）',
    intro: '副詞の場所は3つに分けて覚えます。① 1語の「頻度・気持ち」の副詞（always / really / just / still / never など）は動詞の前（be動詞・can などのあと）。② 2語以上の「量・程度」（too much / a lot / so much / very much / a little）と well / hard / again は文の最後。③ 時・場所（yesterday / at home）も文の最後で、「場所 → 時」の順。英語では「動詞」と「目的語（〜を）」の間には何も入れません。',
    groups: [
      {
        name: '① 1語の副詞：動詞の前（be動詞・can のあと）',
        note: 'always / usually / often / sometimes / never / really / just / still / already / also / even / probably',
        forms: [
          { key: 'really ＋ 動詞', kana: '', kanaNote: '', label: '主語 ＋ really / always / just ＋ 動詞', ja: '本当に〜する／いつも〜する', nuance: '一般動詞なら、その前に置く。',
            ex: ['I really worry about you.', '本当にあなたのことが心配。'], tone: 'I always think of you.（いつもあなたのことを考えてる）' },
          { key: 'be / can ＋ always', kana: '', kanaNote: '', label: "I'm ＋ always ／ I can't ＋ really", ja: 'be動詞・助動詞のあと', nuance: 'be動詞（am / is / are）と can / will / have のあとに置く。',
            ex: ["I'm always happy when I'm with you.", 'あなたといるといつも幸せ。'], tone: "I can't really explain it.（うまく説明できない）、I've already eaten.（もう食べた）" },
          { key: 'sometimes / maybe は文頭もOK', kana: '', kanaNote: '', label: 'Sometimes ～ / Maybe ～ / Actually ～（文の最初も可）', ja: 'ときどき・たぶん・実は', nuance: '文全体にかかる副詞は、文の最初に置いてもいい。',
            ex: ['Sometimes I miss Japanese food.', 'ときどき日本食が恋しくなる。'], tone: 'Maybe we can go next week.（来週行けるかも）' }
        ]
      },
      {
        name: '② 2語以上の「量・程度」と well / hard：文の最後',
        note: 'too much / a lot / so much / very much / a little / well / hard / again / together',
        forms: [
          { key: 'too much', kana: 'トゥー マッチ', kanaNote: '', label: '動詞 ＋ 目的語 ＋ too much / a lot / so much', ja: '〜しすぎる・たくさん〜する', nuance: '目的語（〜を・〜について）のあと、文の最後が基本。',
            ex: ['I worry about you too much.', 'あなたのことを心配しすぎちゃう。'], tone: 'I worry too much about you. もOK。I too much worry（×）、about too much you（×）' },
          { key: 'very much', kana: '', kanaNote: '', label: 'I like it very much.（very much は最後）', ja: 'とても〜', nuance: '動詞と目的語の間に入れない。日本語の順番につられやすい！',
            ex: ['I miss you so much.', 'すごく会いたい。'], tone: 'I like very much sushi.（×）→ I like sushi very much.（○）／I really like sushi.（○）' },
          { key: 'well / hard / again', kana: '', kanaNote: '', label: 'well / hard / again / together も文の最後', ja: '上手に・一生懸命・また・一緒に', nuance: '動き方を言う副詞は、目的語のあと。',
            ex: ['You speak English very well.', '英語すごく上手だね。'], tone: "Let's go there again together.（また一緒に行こう）" }
        ]
      },
      {
        name: '③ 時・場所：文の最後（場所 → 時）',
        note: '日本語は「昨日、カフェで」でも、英語は「カフェで、昨日」の順。',
        forms: [
          { key: '場所 → 時', kana: '', kanaNote: '', label: '動詞 ＋ （目的語）＋ 場所 ＋ 時', ja: '…で、いつ', nuance: 'at a cafe（場所）→ yesterday（時）。時は文の最初に出してもOK。',
            ex: ['We met at a cafe in Naka-Meguro yesterday.', '昨日、中目黒のカフェで会った。'], tone: 'Yesterday, we met at a cafe. も自然。' }
        ]
      }
    ],
    compare: {
      lead: '例：「あなたのことを心配する」に副詞を足す',
      rows: [
        ['I really worry about you.', '本当に心配。（1語 → 動詞の前）'],
        ["I'm always worried about you.", 'いつも心配してる。（be動詞のあと）'],
        ['I worry about you too much.', '心配しすぎちゃう。（2語 → 文の最後）'],
        ['I worried about you a lot yesterday.', '昨日はすごく心配した。（量 → 時の順）'],
        ['Sometimes I worry about you.', 'ときどき心配になる。（文頭もOK）']
      ]
    },
    cautions: [
      '動詞と目的語の間には何も入れない：I like very much sushi（×）→ I like sushi very much（○）。',
      '1語の always / really / just / never は動詞の前、be動詞・can・have のあと。',
      '2語以上の too much / a lot / so much / very much / a little は文の最後。',
      '時と場所はどちらも最後。並べるときは「場所 → 時」：at home yesterday。',
      '迷ったら、1語なら動詞の前、2語以上なら文の最後。'
    ],
    quiz: [
      { situation: '本当にあなたのことが心配。', sentence: 'I ___ worry about you.', options: ['really', 'too much', 'a lot', 'very much'], answer: 'really', full: 'I really worry about you.', why: '1語の really は動詞の前に置ける。2語の副詞はここに入らない。' },
      { situation: 'あなたのことを心配しすぎちゃう。', sentence: 'I worry about you ___.', options: ['too much', 'really', 'always', 'just'], answer: 'too much', full: 'I worry about you too much.', why: '2語の too much は文の最後。' },
      { situation: 'お寿司がすごく好き。', sentence: 'I like sushi ___.', options: ['very much', 'really', 'very', 'always'], answer: 'very much', full: 'I like sushi very much.', why: 'very much は文の最後。I like very much sushi は ×。' },
      { situation: 'あなたといるといつも幸せ。', sentence: "I'm ___ happy when I'm with you.", options: ['always', 'a lot', 'too much', 'very much'], answer: 'always', full: "I'm always happy when I'm with you.", why: 'be動詞（am）のあとに always。' },
      { situation: 'すごく会いたい。', sentence: 'I miss you ___.', options: ['so much', 'really', 'always', 'just'], answer: 'so much', full: 'I miss you so much.', why: 'so much は目的語（you）のあと、文の最後。' },
      { situation: 'うまく説明できない。', sentence: "I can't ___ explain it.", options: ['really', 'very much', 'a lot', 'so much'], answer: 'really', full: "I can't really explain it.", why: "can't のあと、動詞の前に really。" },
      { situation: '英語すごく上手だね。', sentence: 'You speak English very ___.', options: ['well', 'good', 'much', 'a lot'], answer: 'well', full: 'You speak English very well.', why: 'well は目的語（English）のあと。speak（動詞）を説明するので well。' },
      { situation: '昨日、中目黒のカフェで会った。', sentence: 'We met at a cafe in Naka-Meguro ___.', options: ['yesterday', 'the yesterday', 'in yesterday', 'at yesterday'], answer: 'yesterday', full: 'We met at a cafe in Naka-Meguro yesterday.', why: '「場所 → 時」の順で、時は最後。yesterday に前置詞はいらない。' },
      { situation: 'ときどき日本食が恋しくなる。', sentence: '___ I miss Japanese food.', options: ['Sometimes', 'Too much', 'A lot', 'Very much'], answer: 'Sometimes', full: 'Sometimes I miss Japanese food.', why: 'sometimes は文の最初にも置ける。' },
      { situation: 'もう食べたよ。', sentence: "I've ___ eaten.", options: ['already', 'a lot', 'too much', 'very much'], answer: 'already', full: "I've already eaten.", why: '1語の already は have のあと、過去分詞の前。' }
    ]
  }, {
    id: 'prepositions',
    title: '前置詞のコアイメージ：in / on / at / to / for …と、日本語の罠',
    short: '前置詞のイメージ（in・on・at…）と日本語の罠',
    intro: '前置詞は日本語の助詞（に・で・へ・から・と）に近いけれど、1対1では対応しません。訳で覚えるより「絵（位置や動き）」で覚えるのがコツ。そしてもう一つ、「に」「で」「と」を見てすぐ前置詞を当てはめない。動詞そのものに「〜に・〜について・〜と」が入っていることがあります（go home / discuss it / marry her）。',
    groups: [
      {
        name: '① 場所・時間の3兄弟：in（中）・on（くっつく）・at（点）',
        note: '広い・囲まれている → in、面に接している・日付 → on、ピンポイントの地点・時刻 → at。',
        forms: [
          { key: 'in', kana: 'イン', kanaNote: '', label: 'in ＝ 囲まれた空間の中', ja: '〜の中に・〜に（広い範囲）', nuance: '国・都市・部屋・月・年・季節など、枠の中にいるイメージ。',
            ex: ['I live in Tokyo.', '東京に住んでるよ。'], tone: 'in November / in 2026 / in the morning / in the car（車の中）' },
          { key: 'on', kana: 'オン', kanaNote: '', label: 'on ＝ 面にくっついている', ja: '〜の上に・〜に（接触・日付）', nuance: '机の上、壁、曜日・日付、電車やバスなど「乗り物の床に立てる」もの。',
            ex: ["Let's meet on Thursday.", '木曜に会おう。'], tone: 'on the table / on the wall / on November 12 / on the train（電車に乗って）' },
          { key: 'at', kana: 'アット', kanaNote: '', label: 'at ＝ 地図上の一点', ja: '〜で・〜に（地点・時刻）', nuance: '駅・お店・入口などピンポイントの場所と、時刻。',
            ex: ["I'll meet you at the station at 8:30.", '8時半に駅で会おう。'], tone: 'at home / at work / at night / at the cafe' }
        ]
      },
      {
        name: '② 動きの矢印：to（到着）・for（向かう）・from（出発点）',
        note: 'to は矢印の先に「着く」、for は矢印が「向いている」だけ、from は矢印の根元。',
        forms: [
          { key: 'to', kana: 'トゥ', kanaNote: '', label: 'to ＝ 矢印の先に到着', ja: '〜へ・〜に（到着）', nuance: '行き先・相手にちゃんと届くイメージ。',
            ex: ["I'm going to Kyoto next week.", '来週京都に行くよ。'], tone: 'talk to you / give it to her / from 9 to 5' },
          { key: 'for', kana: 'フォー', kanaNote: '', label: 'for ＝ 矢印がそっちを向いている', ja: '〜のために・〜に向けて', nuance: '到着は含まない。「〜のため」「〜宛て」「〜の間（期間）」。',
            ex: ['I bought this for you.', 'これ、あなたに買ったんだ。'], tone: 'leave for Osaka（大阪に向けて出発）/ for three years（3年間）' },
          { key: 'from', kana: 'フロム', kanaNote: '', label: 'from ＝ 出発点', ja: '〜から', nuance: '場所・時間・人の出どころ。',
            ex: ["She's from Germany.", '彼女はドイツ出身だよ。'], tone: 'a message from her / from Monday to Friday' }
        ]
      },
      {
        name: '③ つながりの前置詞：of・with・by・about',
        note: 'of は「一部・所属」、with は「一緒・道具」、by は「すぐそば → 手段・期限」、about は「周りをぐるっと」。',
        forms: [
          { key: 'of', kana: 'オヴ', kanaNote: '', label: 'of ＝ 全体の一部・〜に属する', ja: '〜の', nuance: 'a cup of coffee（コーヒーの1杯分）、one of my friends（友達の中の1人）。',
            ex: ["She's one of my best friends.", '彼女は親友の一人なんだ。'], tone: 'the name of the restaurant / a lot of people' },
          { key: 'with', kana: 'ウィズ', kanaNote: '', label: 'with ＝ 一緒にいる・道具を持っている', ja: '〜と一緒に・〜で（道具）', nuance: '人と一緒、道具を使って。',
            ex: ['Can I eat this with chopsticks?', 'これ、お箸で食べてもいい？'], tone: 'with you / a girl with long hair（髪の長い女の子）' },
          { key: 'by', kana: 'バイ', kanaNote: '', label: 'by ＝ すぐそば → 手段・期限', ja: '〜のそばに・〜で（手段）・〜までに', nuance: 'by the window（窓のそば）、by train（電車で）、by Friday（金曜までに）。',
            ex: ['I need to finish it by Friday.', '金曜までに終わらせないと。'], tone: 'until（〜までずっと）と by（〜までに）は別！' },
          { key: 'about', kana: 'アバウト', kanaNote: '', label: 'about ＝ 周りをぐるっと', ja: '〜について・だいたい', nuance: '話題の周り、数字の周り（約）。',
            ex: ["Let's talk about it later.", 'それについては後で話そう。'], tone: 'about 10 people（だいたい10人）' }
        ]
      },
      {
        name: '④ 日本語に引っ張られる罠（前置詞がいらない・違う）',
        note: '「に・で・と・について」を見ても、すぐ前置詞を入れない。動詞にもう入っていることがある。',
        forms: [
          { key: 'go home', kana: '', kanaNote: '', label: '家に帰る ＝ go home（to はいらない）', ja: '家に帰る', nuance: 'home は「家へ」まで含む。here / there / abroad / downtown も同じ。',
            ex: ["I'll go home after dinner.", '夜ごはんのあと家に帰るね。'], tone: 'go to home（×）／ go abroad（海外に行く）' },
          { key: 'discuss / marry / enter', kana: '', kanaNote: '', label: 'discuss it / marry her / enter the room（前置詞なし）', ja: '〜について話し合う／〜と結婚する／〜に入る', nuance: '動詞の中に「について」「と」「に」が入っている。',
            ex: ["Let's discuss it tomorrow.", '明日それについて話し合おう。'], tone: 'discuss about（×）／ marry with（×）／ enter into the room（×）' },
          { key: 'arrive at / in', kana: '', kanaNote: '', label: '〜に着く ＝ arrive at（地点）/ arrive in（都市・国）', ja: '〜に着く', nuance: 'arrive to（×）。get to ～ なら to でOK。',
            ex: ['We arrived at the station at nine.', '9時に駅に着いた。'], tone: 'arrive in Tokyo / get to the station' },
          { key: 'in 3 days / for 3 years', kana: '', kanaNote: '', label: '3日後に ＝ in 3 days ／ 3年間 ＝ for 3 years', ja: '（今から）〜後に／〜の間', nuance: '未来の「〜後」は in、続いた期間は for。',
            ex: ["I'll see you in three days.", '3日後に会おうね。'], tone: 'after 3 days は過去の話で「その3日後」。I lived there for three years.' }
        ]
      }
    ],
    compare: {
      lead: '例：日本語の「に」がいろいろな英語になる',
      rows: [
        ['I live in Tokyo.', '東京に住む（中 → in）'],
        ["Let's meet on Thursday.", '木曜に会う（日付 → on）'],
        ["I'll be there at 8:30.", '8時半に行く（時刻 → at）'],
        ["I'm going to Kyoto.", '京都に行く（到着 → to）'],
        ["I'll go home.", '家に帰る（前置詞なし）']
      ]
    },
    cautions: [
      '「に」「で」を見てすぐ前置詞を当てはめない。まず動詞が前置詞を必要とするか確認（go home / discuss it / marry her / enter the room）。',
      '場所：広い・中 → in、接触・日付・乗り物 → on、地点・時刻 → at。',
      'to は「着く」、for は「向かう・ため」。leave for Osaka（大阪に向けて出発）。',
      '「〜までに」は by、「〜までずっと」は until。by Friday / until Friday。',
      '「〜後に」：今から未来なら in（in 3 days）、続いた期間は for（for 3 years）。'
    ],
    quiz: [
      { situation: '東京に住んでるよ。', sentence: 'I live ___ Tokyo.', options: ['in', 'on', 'at', 'to'], answer: 'in', full: 'I live in Tokyo.', why: '都市は囲まれた空間 → in。' },
      { situation: '木曜に会おう。', sentence: "Let's meet ___ Thursday.", options: ['on', 'in', 'at', 'to'], answer: 'on', full: "Let's meet on Thursday.", why: '曜日・日付は on。' },
      { situation: '8時半に駅で会おう。', sentence: "I'll meet you at the station ___ 8:30.", options: ['at', 'on', 'in', 'by'], answer: 'at', full: "I'll meet you at the station at 8:30.", why: '時刻はピンポイント → at。' },
      { situation: '夜ごはんのあと家に帰るね。', sentence: "I'll go ___ after dinner.", options: ['home', 'to home', 'at home', 'in home'], answer: 'home', full: "I'll go home after dinner.", why: 'home に「家へ」が入っているので to はいらない。' },
      { situation: '明日それについて話し合おう。', sentence: "Let's ___ it tomorrow.", options: ['discuss', 'discuss about', 'discuss on', 'discuss for'], answer: 'discuss', full: "Let's discuss it tomorrow.", why: 'discuss に「について」が入っている。about はいらない。' },
      { situation: 'これ、あなたに買ったんだ。', sentence: 'I bought this ___ you.', options: ['for', 'to', 'at', 'with'], answer: 'for', full: 'I bought this for you.', why: '「あなたのために」→ for（矢印が向いている）。' },
      { situation: '9時に駅に着いた。', sentence: 'We arrived ___ the station at nine.', options: ['at', 'to', 'in', 'on'], answer: 'at', full: 'We arrived at the station at nine.', why: 'arrive のあとの地点は at。arrive to は ×。' },
      { situation: '金曜までに終わらせないと。', sentence: 'I need to finish it ___ Friday.', options: ['by', 'until', 'in', 'for'], answer: 'by', full: 'I need to finish it by Friday.', why: '期限「〜までに」は by。until は「〜までずっと」。' },
      { situation: '3日後に会おうね。', sentence: "I'll see you ___ three days.", options: ['in', 'after', 'for', 'on'], answer: 'in', full: "I'll see you in three days.", why: '今から未来の「〜後」は in。' },
      { situation: 'これ、お箸で食べてもいい？', sentence: 'Can I eat this ___ chopsticks?', options: ['with', 'by', 'in', 'on'], answer: 'with', full: 'Can I eat this with chopsticks?', why: '道具を使って → with。' },
      { situation: '彼女はドイツ出身だよ。', sentence: "She's ___ Germany.", options: ['from', 'of', 'in', 'to'], answer: 'from', full: "She's from Germany.", why: '出どころ・出発点 → from。' },
      { situation: '電車に乗ってるよ。', sentence: "I'm ___ the train.", options: ['on', 'in', 'at', 'by'], answer: 'on', full: "I'm on the train.", why: '電車・バス・飛行機は床に立てる乗り物 → on。車は in。' }
    ]
  }, {
    id: 'contractions',
    title: "省略の見分け方：'s（is / has）・'d（would / had）",
    short: "短縮形の中身（'s・'d・gonna）",
    intro: "会話やDMでは、ほとんどの文が短縮形です。とくに 's と 'd は2つの意味があるので、「すぐ後ろの語」で見分けます。後ろが been や過去分詞（gone / done / seen）なら has / had、それ以外なら is / would です。",
    groups: [
      {
        name: "'s ＝ is か has か（Let's だけは us）",
        note: "'s のすぐ後ろを見る。been・過去分詞 → has、それ以外（形容詞・名詞・～ing・場所） → is。",
        forms: [
          { key: "'s ＝ is", kana: '', kanaNote: '', label: "'s ＋ 形容詞・名詞・～ing ＝ is", ja: '〜だ・〜している', nuance: "It's cold. / She's a teacher. / He's coming.（今向かってる）",
            ex: ["She's busy today.", '彼女は今日忙しい。'], tone: "It's 3 o'clock. も It is。時間・天気の It です。" },
          { key: "'s ＝ has", kana: '', kanaNote: '', label: "'s ＋ been / 過去分詞 ＝ has（現在完了）", ja: '〜した・〜してきた', nuance: "It's been a while.（しばらくたった）、She's gone.（もう行っちゃった）",
            ex: ["She's been to Japan twice.", '彼女は日本に2回来たことがある。'], tone: "She's gone. と She's going.（今行くところ）は別の意味。後ろの形で見分けます。" },
          { key: "Let's ＝ Let us", kana: 'レッツ', kanaNote: '', label: "Let's ＝ Let us（〜しよう）", ja: '〜しよう', nuance: "'s が us になる唯一の形。今はほぼ Let's だけで使います。",
            ex: ["Let's grab lunch.", 'お昼食べに行こう。'], tone: "Let us ～ と分けて言うと「私たちに〜させて」の意味になり、少しかたい。" }
        ]
      },
      {
        name: "'d ＝ would か had か",
        note: "'d のすぐ後ろを見る。動詞の原形 → would、過去分詞（been / gone / forgotten） → had。better → had。",
        forms: [
          { key: "'d ＝ would", kana: '', kanaNote: '', label: "'d ＋ 動詞の原形 ＝ would", ja: '〜したい・〜するだろう', nuance: "I'd like ～（〜がほしい）、I'd love to ～（ぜひ〜したい）、I'd rather ～（むしろ〜したい）",
            ex: ["I'd love to meet your family.", 'ぜひあなたの家族に会いたい。'], tone: "I'd like coffee.（コーヒーをお願いします）は注文の定番。" },
          { key: "'d ＝ had", kana: '', kanaNote: '', label: "'d ＋ 過去分詞 ＝ had（過去完了）／ 'd better ＝ had better", ja: '（その時点で）もう〜していた／〜したほうがいい', nuance: "I'd forgotten.（忘れてた）、You'd better hurry.（急いだほうがいいよ）",
            ex: ["I'd never been to Kyoto before.", 'それまで京都に行ったことがなかった。'], tone: "You'd better ～ は少し強い忠告。やわらかくするなら You might want to ～。" },
          { key: "What'd ＝ did", kana: 'ワッドゥ', kanaNote: '', label: "What'd / Where'd / How'd ＋ you ＝ did（話し言葉）", ja: '何を／どこで／どうやって〜した？', nuance: '疑問詞のあとの \'d は did のことも。書くより聞くことが多い形です。',
            ex: ["Where'd you go yesterday?", '昨日どこ行ったの？'], tone: "What'd you say?（なんて言った？）はよく聞きます。" }
        ]
      },
      {
        name: "その他の短縮形と、話し言葉の省略",
        note: "書くときは 've / 'll / 're / won't まではOK。gonna / wanna / gotta はDMやくだけた会話向け。",
        forms: [
          { key: "'ve / 'll / 're / won't", kana: '', kanaNote: '', label: "'ve ＝ have / 'll ＝ will / 're ＝ are / won't ＝ will not", ja: '', nuance: "won't（ウォウント）は want（ウォント）と聞き間違えやすい。",
            ex: ["I won't tell anyone.", '誰にも言わないよ。'], tone: "You've got this.（あなたならできる）、We're almost there.（もうすぐ着く）" },
          { key: 'gonna / wanna / gotta', kana: 'ガナ / ワナ / ガタ', kanaNote: '', label: 'gonna ＝ going to / wanna ＝ want to / gotta ＝ have got to（have to）', ja: '〜するつもり／〜したい／〜しなきゃ', nuance: '話し言葉では、ていねいに going to と言っていても gonna に聞こえることが多いです。',
            ex: ['I gotta go. Talk to you later!', 'もう行かなきゃ。またあとでね！'], tone: "Do you wanna ～? は Do you want to ～? のくだけた形。仕事のメールには書かない。" },
          { key: "o'clock / goodbye", kana: '', kanaNote: '', label: "o'clock ＝ of the clock / goodbye ＝ God be with you", ja: '（雑学）', nuance: '昔の言い方が縮まって、今の形になったもの。',
            ex: ["Let's meet at seven o'clock.", '7時に会おう。'], tone: "会話では at seven だけでもOK。" }
        ]
      }
    ],
    compare: {
      lead: "例：後ろの語で中身が変わる",
      rows: [
        ["She's going.", '彼女は今行くところ。（is ＋ ～ing）'],
        ["She's gone.", '彼女はもう行っちゃった。（has ＋ 過去分詞）'],
        ["I'd like to go.", '行きたいな。（would ＋ 原形）'],
        ["I'd already gone.", 'もう行ってしまっていた。（had ＋ 過去分詞）'],
        ["You'd better go.", '行ったほうがいいよ。（had better）']
      ]
    },
    cautions: [
      "'s / 'd は「すぐ後ろの語」で見分ける。been・過去分詞が来たら has / had。",
      "It's been ～（has）と It's 3 o'clock（is）は、同じ It's でも中身が違う。",
      "Let's だけは 's が us。Let's＝Let us（〜しよう）。",
      "won't（ウォウント：〜しない）と want（ウォント：〜したい）は聞き間違えやすい。I won't go. は「行かない」。",
      "gonna / wanna / gotta は話し言葉。DMやカジュアルな会話ならOK、かしこまった文章では使わない。"
    ],
    quiz: [
      { situation: "彼女は日本に2回来たことがある。（She's を元の形に）", sentence: "She ___ been to Japan twice.", options: ['has', 'is', 'was', 'does'], answer: 'has', full: "She's been to Japan twice.", why: "後ろが been なので has（現在完了）。" },
      { situation: "彼女は今日忙しい。（She's を元の形に）", sentence: "She ___ busy today.", options: ['is', 'has', 'was', 'does'], answer: 'is', full: "She's busy today.", why: '後ろが形容詞 busy なので is。' },
      { situation: "久しぶり（しばらくたったね）。（It's を元の形に）", sentence: "It ___ been a while.", options: ['has', 'is', 'was', 'had'], answer: 'has', full: "It's been a while.", why: '後ろが been なので has。受け身ではなく現在完了。' },
      { situation: "3時だよ。（It's を元の形に）", sentence: "It ___ 3 o'clock.", options: ['is', 'has', 'was', 'does'], answer: 'is', full: "It's 3 o'clock.", why: '後ろが時刻（名詞）なので is。' },
      { situation: 'もう行っちゃった（彼女はもういない）。', sentence: "She's ___.", options: ['gone', 'going', 'go', 'went'], answer: 'gone', full: "She's gone.", why: "She has gone. で「行ってしまって、もういない」。She's going. は「今行くところ」。" },
      { situation: "ぜひあなたの家族に会いたい。（I'd を元の形に）", sentence: "I ___ love to meet your family.", options: ['would', 'had', 'did', 'could'], answer: 'would', full: "I'd love to meet your family.", why: "後ろが動詞の原形 love なので would。" },
      { situation: "それまで京都に行ったことがなかった。（I'd を元の形に）", sentence: "I ___ never been to Kyoto before.", options: ['had', 'would', 'did', 'have'], answer: 'had', full: "I'd never been to Kyoto before.", why: '後ろが been（過去分詞）なので had（過去完了）。' },
      { situation: "急いだほうがいいよ。（You'd を元の形に）", sentence: "You ___ better hurry.", options: ['had', 'would', 'should', 'did'], answer: 'had', full: "You'd better hurry.", why: "'d better は had better（〜したほうがいい）。" },
      { situation: "昨日どこ行ったの？（Where'd を元の形に）", sentence: "Where ___ you go yesterday?", options: ['did', 'would', 'had', 'do'], answer: 'did', full: "Where'd you go yesterday?", why: '疑問詞のあとで、後ろが you go（原形）、yesterday があるので did。' },
      { situation: "お昼食べに行こう。（Let's を元の形に）", sentence: "Let ___ grab lunch.", options: ['us', 'is', 'has', 'me'], answer: 'us', full: "Let's grab lunch.", why: "Let's は Let us の短縮形。's が us になる唯一の形。" },
      { situation: '誰にも言わないよ。', sentence: 'I ___ tell anyone.', options: ["won't", 'want', "wasn't", "don't want"], answer: "won't", full: "I won't tell anyone.", why: "won't＝will not（〜しないつもり）。want（〜したい）と聞き間違えやすい。" },
      { situation: 'もう行かなきゃ。またあとでね！', sentence: 'I ___ go. Talk to you later!', options: ['gotta', 'gonna', 'wanna', 'gotten'], answer: 'gotta', full: 'I gotta go. Talk to you later!', why: 'gotta＝have got to（〜しなきゃ）。gonna は going to、wanna は want to。' }
    ]
  }, {
    id: 'think-of-about',
    title: 'think of と think about',
    short: 'think of／think about のちがい',
    intro: 'イメージは、of＝頭に「ポンと浮かぶ」（点）、about＝そのまわりを「あれこれ考える」（円）。ただし実際の会話では、入れ替えても意味が通じる場面が多く、違いは「傾向」くらいです。はっきり差が出るのは、思い出す・思いつく（of）、じっくり検討する（about）、〜しようかと思っている（thinking of ～ing）の3つです。',
    groups: [
      {
        name: 'think of：ポンと浮かぶ（点）',
        note: '思い出す・思いつく・頭に浮かぶ。',
        forms: [
          { key: "can't think of", kana: 'キャント シンク オヴ', kanaNote: '', label: "can't think of ～（思い出せない・思いつかない）", ja: '〜が思い出せない／思いつかない', nuance: '記憶やアイデアが「出てこない」とき。ここは about にしません。',
            ex: ["I can't think of his name.", '彼の名前が思い出せない。'], tone: "I can't think of a good idea.（いい案が思いつかない）" },
          { key: "I'm thinking of you", kana: 'シンキング オヴ ユー', kanaNote: '', label: "I'm thinking of you.（あなたのことを想ってる）", ja: 'あなたのことを想ってる', nuance: '会えないときや、相手が大変なときの定番のひと言。about でもほぼ同じ意味です。',
            ex: ["I'm thinking of you.", 'あなたのことを想ってるよ。'], tone: 'メッセージの締めに Thinking of you. だけでもOK。お見舞い・お悔やみカードの定番でもあります。' },
          { key: "thinking of ～ing", kana: '', kanaNote: '', label: "I'm thinking of ～ing（〜しようかなと思ってる）", ja: '〜しようかなと思ってる', nuance: 'まだ決めていない予定やアイデアを言うとき。とても便利。about ～ing でもOK。',
            ex: ["I'm thinking of visiting Germany next year.", '来年ドイツに行こうかなと思ってる。'], tone: "I'm going to ～ は「決めている」、I'm thinking of ～ing は「考え中」。" }
        ]
      },
      {
        name: 'think about：あれこれ考える（円）',
        note: '時間をかけて考える・検討する。',
        forms: [
          { key: 'think about it', kana: 'シンク アバウ ディット', kanaNote: '', label: "think about it（じっくり考える）", ja: 'それについて考える', nuance: '結論を出すために時間をかけて考えるとき。',
            ex: ['I need some time to think about it.', '少し考える時間がほしい。'], tone: "I'll think about it.（考えておくね）は、やんわり断るときにも使われます。" },
          { key: 'What are you thinking about?', kana: '', kanaNote: '', label: 'What are you thinking about?（何考えてるの？）', ja: '何考えてるの？', nuance: '相手がぼんやりしているとき・考えこんでいるときに。',
            ex: ['What are you thinking about?', '何考えてるの？'], tone: "Penny for your thoughts?（何考えてるの？）という古風でかわいい言い方もあります。" }
        ]
      },
      {
        name: '意見を聞く：どちらもOK',
        note: 'What do you think of / about ～? はどちらも「〜をどう思う？」。',
        forms: [
          { key: 'What do you think of ～?', kana: '', kanaNote: '', label: 'What do you think of ～?（〜どう思う？）', ja: '〜どう思う？', nuance: 'of は「パッと感想を聞かせて」、about は「〜について考えを聞かせて」に少し寄るだけ。日常ではほぼ同じ。',
            ex: ['What do you think of my English?', '私の英語どう思う？'], tone: '× How do you think ～? は「どうやって考える？」になってしまう。「どう思う？」は What で聞く。' }
        ]
      }
    ],
    compare: {
      lead: '例：同じ think でも',
      rows: [
        ["I can't think of the word.", 'その単語が思い出せない。（of：浮かばない）'],
        ['I need to think about it.', 'じっくり考えないと。（about：検討）'],
        ["I'm thinking of moving.", '引っ越そうかなと思ってる。（of ～ing：考え中の予定）'],
        ["I'm thinking of you.", 'あなたのことを想ってる。（about でもOK）'],
        ['What do you think of it?', 'それ、どう思う？（about でもOK）']
      ]
    },
    cautions: [
      '違いは「傾向」。I\'m thinking of / about you、What do you think of / about ～? はどちらでも自然。',
      "思い出せない・思いつかないは can't think of（about にしない）。",
      "「どう思う？」は What do you think ～?。How do you think ～? は ×。",
      "I'm thinking of ～ing のあとは ～ing：thinking of visit（×）→ thinking of visiting（○）。",
      "I'll think about it. はやんわり断るサインのこともある。前向きなら I'll think about it and let you know.（考えて連絡するね）。"
    ],
    quiz: [
      { situation: '彼の名前が思い出せない。', sentence: "I can't think ___ his name.", options: ['of', 'about', 'to', 'for'], answer: 'of', full: "I can't think of his name.", why: '記憶がポンと出てこない＝think of。' },
      { situation: '少し考える時間がほしい。', sentence: 'I need some time to think ___ it.', options: ['about', 'of', 'to', 'at'], answer: 'about', full: 'I need some time to think about it.', why: '時間をかけてじっくり考える＝think about。' },
      { situation: '来年ドイツに行こうかなと思ってる。', sentence: "I'm thinking of ___ Germany next year.", options: ['visiting', 'visit', 'to visit', 'visited'], answer: 'visiting', full: "I'm thinking of visiting Germany next year.", why: "thinking of のあとは ～ing。「〜しようかなと思ってる」。" },
      { situation: '私の英語どう思う？', sentence: '___ do you think of my English?', options: ['What', 'How', 'Which', 'Why'], answer: 'What', full: 'What do you think of my English?', why: '「どう思う？」は What do you think ～?。How は ×。' },
      { situation: '何考えてるの？', sentence: 'What are you thinking ___?', options: ['about', 'of it', 'to', 'for'], answer: 'about', full: 'What are you thinking about?', why: 'あれこれ考えている中身を聞く＝thinking about。' },
      { situation: 'いい案が思いつかない。', sentence: "I can't think ___ a good idea.", options: ['of', 'about', 'on', 'with'], answer: 'of', full: "I can't think of a good idea.", why: 'アイデアが浮かばない＝think of。' },
      { situation: 'あなたのことを想ってるよ。（会えない日のメッセージ）', sentence: "I'm thinking ___ you.", options: ['of', 'to', 'for', 'at'], answer: 'of', full: "I'm thinking of you.", why: 'Thinking of you. は定番のひと言（about でもOK）。to / for / at は ×。' },
      { situation: '考えて、また連絡するね。', sentence: "I'll think ___ it and let you know.", options: ['about', 'of', 'to', 'on to'], answer: 'about', full: "I'll think about it and let you know.", why: '検討する＝think about。and let you know を付けると前向きな印象に。' }
    ]
  }, {
    id: 'remember',
    title: '覚えてる・覚えてない・思い出した・思い出せない',
    short: '「覚えてる」「思い出せない」（remember など）',
    intro: 'remember は「覚えている」という状態と「思い出す」という動きの両方を表します。現在形 I remember. で「覚えてる」。I\'m remembering. とは言いません。「思い出した！」は、過去形よりも Now I remember! のように「今は覚えてる」と言うのが自然です。',
    groups: [
      {
        name: '覚えてるよ／覚えてない',
        note: '状態なので現在形で。don\'t は「記憶にない」、can\'t は「思い出そうとしても出てこない」。',
        forms: [
          { key: 'I remember', kana: 'アイ リメンバー', kanaNote: '', label: 'I remember (that / ～ing).（覚えてるよ）', ja: '覚えてるよ', nuance: "Of course I remember!（もちろん覚えてるよ！）が定番。思い出の中身は that ＋ 文 か ～ing で。",
            ex: ['Of course I remember! We had ramen together.', 'もちろん覚えてるよ！一緒にラーメン食べたよね。'], tone: "I still remember ～（今でも覚えてる）、I remember meeting you.（あなたに会ったときのことを覚えてる）" },
          { key: "I don't remember", kana: 'アイ ドント リメンバー', kanaNote: '', label: "I don't remember.（覚えてない・記憶にない）", ja: '覚えてない', nuance: '記憶にそもそも残っていないとき。',
            ex: ["Sorry, I don't remember that.", 'ごめん、それ覚えてない。'], tone: "I don't really remember.（あんまり覚えてない）でやわらかく。" },
          { key: 'I forgot', kana: 'アイ フォガット', kanaNote: '', label: 'I forgot.（忘れちゃった）', ja: '忘れちゃった', nuance: '「やるのを忘れた」「（今は）忘れちゃった」の両方に使える、会話でとても多い言い方。',
            ex: ['Sorry, I forgot to text you.', 'ごめん、連絡するの忘れてた。'], tone: "forget to ～（〜するのを忘れる）。Don't forget to ～.（忘れずに〜してね）" }
        ]
      },
      {
        name: '思い出したよ／思い出せない',
        note: '「思い出した！」は Now I remember!、「思い出せない」は can\'t remember。',
        forms: [
          { key: 'Now I remember!', kana: 'ナウ アイ リメンバー', kanaNote: '', label: "Oh, now I remember!（あ、思い出した！）", ja: '思い出した！', nuance: '「今は覚えてる」＝「思い出した」。会話ではこれが一番自然。',
            ex: ['Oh, now I remember! It was that small cafe.', 'あ、思い出した！あの小さいカフェだ。'], tone: 'It came back to me.（記憶がよみがえった）、It just came to me.（ふと思い出した・思いついた）も便利。' },
          { key: "I can't remember", kana: 'アイ キャント リメンバー', kanaNote: '', label: "I can't remember ～.（思い出せない）", ja: '思い出せない', nuance: '思い出そうとしているのに出てこないとき。I can\'t think of ～. もほぼ同じ。',
            ex: ["I can't remember the name of the restaurant.", 'レストランの名前が思い出せない。'], tone: "It's on the tip of my tongue!（喉まで出かかってるのに！）" },
          { key: 'remind', kana: 'リマインド', kanaNote: '', label: 'remind 人 of ～（〜を思い出させる）', ja: '〜を思い出させる', nuance: '「これを見ると〜を思い出す」は、物を主語にして remind で言います。',
            ex: ['This song reminds me of you.', 'この曲を聞くとあなたを思い出す。'], tone: "That reminds me, ～.（そういえば、〜）は話題を変えるときの定番。Can you remind me later?（あとで教えて）" }
        ]
      },
      {
        name: 'remember to ～ と remember ～ing',
        note: 'to は「これから（忘れずに）する」、～ing は「前にしたこと（を覚えてる）」。',
        forms: [
          { key: 'remember to', kana: '', kanaNote: '', label: 'Remember to ～.（忘れずに〜してね）', ja: '忘れずに〜してね', nuance: "これからすることを忘れないで、という意味。Don't forget to ～. とほぼ同じ。",
            ex: ['Remember to bring your passport.', 'パスポート忘れずに持ってきてね。'], tone: '過去形 I remembered to ～. は「忘れずに〜できた」。' },
          { key: 'remember ～ing', kana: '', kanaNote: '', label: 'I remember ～ing.（〜したのを覚えてる）', ja: '〜したのを覚えてる', nuance: '前にしたことの思い出。',
            ex: ['I remember walking by the river with you.', 'あなたと川沿いを歩いたのを覚えてる。'], tone: "I'll never forget ～.（〜は絶対忘れない）も気持ちを伝えるのに使えます。" }
        ]
      }
    ],
    compare: {
      lead: '例：「あの店の名前」',
      rows: [
        ['I remember the name.', '名前、覚えてるよ。'],
        ["I don't remember the name.", '名前、覚えてない（記憶にない）。'],
        ["I can't remember the name.", '名前が思い出せない（出てこない）。'],
        ['Oh, now I remember the name!', 'あ、名前思い出した！'],
        ['I forgot the name.', '名前、忘れちゃった。']
      ]
    },
    cautions: [
      "「覚えてる」は現在形 I remember.。I'm remembering.（×）",
      "「思い出した！」は Now I remember! が自然。I remembered. は「（忘れずに）思い出してできた」の意味になりやすい。",
      "don't remember＝記憶にない、can't remember＝思い出せない。どちらも「覚えてない」と訳せるので、気持ちで選ぶ。",
      "remember to ～（これから忘れずに）と remember ～ing（前にしたのを覚えてる）は意味が違う。",
      "「〜を見ると…を思い出す」は remind：This reminds me of ～.。I remember you when I hear this song. より自然。"
    ],
    quiz: [
      { situation: 'もちろん覚えてるよ！', sentence: 'Of course I ___!', options: ['remember', "'m remembering", 'remembered', 'remind'], answer: 'remember', full: 'Of course I remember!', why: '「覚えている」は状態なので現在形 remember。' },
      { situation: 'ごめん、それ覚えてない。', sentence: "Sorry, I ___ remember that.", options: ["don't", "didn't", "haven't", "am not"], answer: "don't", full: "Sorry, I don't remember that.", why: '今、記憶にない＝現在形の否定 don\'t remember。' },
      { situation: 'レストランの名前が思い出せない。', sentence: "I ___ remember the name of the restaurant.", options: ["can't", "don't have", "won't", "am not"], answer: "can't", full: "I can't remember the name of the restaurant.", why: '思い出そうとしても出てこない＝can\'t remember。' },
      { situation: 'あ、思い出した！あの小さいカフェだ。', sentence: 'Oh, ___ I remember! It was that small cafe.', options: ['now', 'then', 'already', 'yet'], answer: 'now', full: 'Oh, now I remember! It was that small cafe.', why: 'Now I remember!＝「今は覚えてる」＝思い出した。' },
      { situation: 'この曲を聞くとあなたを思い出す。', sentence: 'This song ___ me of you.', options: ['reminds', 'remembers', 'remind', 'memories'], answer: 'reminds', full: 'This song reminds me of you.', why: '物が主語で「思い出させる」は remind 人 of ～。主語が単数なので s。' },
      { situation: 'パスポート忘れずに持ってきてね。', sentence: 'Remember ___ your passport.', options: ['to bring', 'bringing', 'bring', 'brought'], answer: 'to bring', full: 'Remember to bring your passport.', why: 'これから忘れずにすること＝remember to ～。' },
      { situation: 'あなたと川沿いを歩いたのを覚えてる。', sentence: 'I remember ___ by the river with you.', options: ['walking', 'to walk', 'walk', 'walked'], answer: 'walking', full: 'I remember walking by the river with you.', why: '前にしたことの思い出＝remember ～ing。' },
      { situation: 'ごめん、連絡するの忘れてた。', sentence: 'Sorry, I ___ to text you.', options: ['forgot', 'forget', "didn't remember", 'remind'], answer: 'forgot', full: 'Sorry, I forgot to text you.', why: 'forget to ～＝〜するのを忘れる。過去なので forgot。' },
      { situation: '喉まで出かかってるのに！', sentence: "It's on the tip of my ___!", options: ['tongue', 'mouth', 'head', 'nose'], answer: 'tongue', full: "It's on the tip of my tongue!", why: 'tip of my tongue＝舌の先（喉まで出かかっている）。' },
      { situation: 'そういえば、明日って空いてる？', sentence: "That ___ me, are you free tomorrow?", options: ['reminds', 'remembers', 'thinks', 'says'], answer: 'reminds', full: 'That reminds me, are you free tomorrow?', why: 'That reminds me, ～.＝「それで思い出したけど」＝そういえば。' }
    ]
  }, {
    id: 'would-could',
    title: 'would / could の使い分け（ていねい・意見・可能性・もしも）',
    short: 'would / could（意見・お願い・かもしれない）',
    intro: '【頭につける日本語】would＝（もし〜なら）私なら〜する（選択）／私としては〜かな（意見をやわらげる：I would say ～）、could＝（その気になれば）〜できる・〜するのもアリ（可能・提案）。迷ったら「する」か「できる」かで選ぶ。（発想⑧にほかの型の早見表あり）　would と could は、どちらも根っこに「もしも」（仮定）の気持ちがあります。「もし〜なら、…する（would）／できる（could）」。だから、はっきり言い切らない「やわらかさ」が出ます。ていねいなお願い、控えめな意見、「〜かもしれない」は、全部この「もしも」の気持ちから来ています。自分の意見に I would ～ を使うのは正しく、とても自然です。',
    groups: [
      {
        name: '自分の意見をやわらかく言う（would）',
        note: '「もし私が決めるなら」の気持ち。I think よりも控えめで、押しつけない言い方になります。',
        forms: [
          { key: "I'd say", kana: 'アイド セイ', kanaNote: '', label: "I'd say ～.（〜かな・〜だと思う）", ja: '〜かな（控えめな意見）', nuance: '「強いて言うなら」。数字・印象・おすすめを言うときに便利。',
            ex: ["I'd say the second one is better.", '2つ目のほうがいいかな。'], tone: "I think ～ でも間違いではない。I'd say は少し控えめ。" },
          { key: "I'd recommend / I'd go with", kana: '', kanaNote: '', label: "I'd recommend ～ / I'd go with ～（私なら〜にする）", ja: '私なら〜をすすめる／〜にする', nuance: 'メニュー選びや行き先の相談で。「もし私が選ぶなら」。',
            ex: ["I'd go with the ramen.", '私ならラーメンにするな。'], tone: "If it were me, I'd ～.（私だったら〜する）も同じ気持ち。" },
          { key: "I wouldn't worry", kana: '', kanaNote: '', label: "I wouldn't ～.（私なら〜しない＝〜しなくていいと思う）", ja: '〜しなくていいと思うよ', nuance: '相手へのアドバイスを、命令せずにやわらかく言える形。',
            ex: ["I wouldn't worry about it.", '気にしなくていいと思うよ。'], tone: "Don't worry. より、相手の気持ちを否定しない感じになります。" },
          { key: "I'd rather", kana: 'アイド ラザー', kanaNote: '', label: "I'd rather ～ / I'd prefer ～（どちらかといえば〜がいい）", ja: 'どちらかといえば〜がいい', nuance: '希望をやんわり言う。I\'d rather not.（できればやめておきたい）は断りにも。',
            ex: ["I'd rather stay in tonight.", '今夜はどちらかといえば家にいたいな。'], tone: "I want ～ より相手に気を使った言い方。" },
          { key: 'I could be wrong, but', kana: '', kanaNote: '', label: "I could be wrong, but ～.（間違ってるかもだけど）", ja: '違うかもしれないけど', nuance: '意見の前置き。自信がないときや、相手と違う意見を言うときに。',
            ex: ["I could be wrong, but I think it's closed today.", '違うかもしれないけど、今日は休みだと思う。'], tone: "I might be wrong, but ～ も同じ。" }
        ]
      },
      {
        name: 'ていねいなお願い・誘い',
        note: "Can you ～? より Could you ～? がていねい。誘うときは Would you like to ～?",
        forms: [
          { key: 'Could you', kana: 'クッジュー', kanaNote: '（d と y がつながる）', label: 'Could you ～?（〜してもらえる？）', ja: '〜してもらえる？', nuance: 'Can you ～? のていねい版。お店の人にも恋人にも使える万能形。',
            ex: ['Could you take a photo of us?', '写真撮ってもらえますか？'], tone: "Would you mind ～ing?（〜してもらってもいい？）はさらにていねい。答えの OK は Not at all.（全然いいよ）" },
          { key: 'Would you like to', kana: 'ウッジュー ライク トゥ', kanaNote: '', label: 'Would you like to ～?（〜しない？）', ja: '〜しない？・〜したい？', nuance: '相手の気持ちを聞く、ていねいな誘い。',
            ex: ['Would you like to have dinner with me?', '一緒に夜ごはん食べない？'], tone: "答え方：I'd love to!（ぜひ！）、I'd love to, but ～.（行きたいけど〜）" },
          { key: "I'd love to", kana: 'アイド ラヴ トゥ', kanaNote: '', label: "I'd love to ～ / I'd like ～（ぜひ〜したい／〜がほしい）", ja: 'ぜひ〜したい／〜をお願いします', nuance: 'I want ～ のやわらかい・うれしそうな言い方。',
            ex: ["I'd love to see you again.", 'また会いたいな。'], tone: "注文は I'd like a coffee, please.（コーヒーをお願いします）" }
        ]
      },
      {
        name: '「〜かもしれない」と「できた」（could）',
        note: 'could は「可能性」と「過去にできた」の2つの顔があります。',
        forms: [
          { key: 'It could be', kana: '', kanaNote: '', label: 'It could ～.（〜かもしれない）', ja: '〜かもしれない', nuance: 'might とほぼ同じ。「ありえる」という可能性。',
            ex: ['It could rain this afternoon.', '午後は雨が降るかもしれない。'], tone: "That could be true.（それはありえるね）、It couldn't be better.（最高！これ以上ない）" },
          { key: 'could（過去にできた）', kana: '', kanaNote: '', label: 'I could ～（昔は〜できた）／ I was able to ～（そのとき〜できた）', ja: '（昔は）〜できた', nuance: '昔の能力は could。1回だけ「うまくできた」ことは was able to か managed to が自然。',
            ex: ['I could swim well as a kid.', '子どものころは上手に泳げた。'], tone: "I was able to get tickets!（チケット取れた！）。否定の couldn't は1回のことにも使える：I couldn't sleep.（眠れなかった）" }
        ]
      },
      {
        name: 'もしも（仮定法）と後悔',
        note: '今の「もしも」は過去形、過去の「もしも」は had ＋ 過去分詞。後悔は文法ノート1番も。',
        forms: [
          { key: 'I would if I could', kana: '', kanaNote: '', label: 'I would ～ if I could.（できるなら〜するのに）', ja: 'できるなら〜するのに', nuance: '今は無理なことを言う「仮定法過去」。誘いを残念そうに断るときにも。',
            ex: ["I'd come if I could, but I have work.", '行けるなら行きたいけど、仕事があるんだ。'], tone: "If I were you, I'd ～.（私があなたなら〜する）もこの形。" },
          { key: "could've / would've", kana: 'クダヴ / ウダヴ', kanaNote: '', label: "could've ／ would've ＋ 過去分詞（〜できたのに／〜したのに）", ja: '〜できたのに／〜したのに（後悔）', nuance: '過去の「もしも」。詳しくは文法ノート「1. 過去についての後悔・推測」。',
            ex: ["If I had known, I would've helped you.", '知ってたら手伝ったのに。'], tone: "I could've done better.（もっとうまくできたのに）、I should've told you.（言えばよかった）" }
        ]
      }
    ],
    compare: {
      lead: '例：同じ「意見」でも強さが違う',
      rows: [
        ['Go with the ramen.', 'ラーメンにしなよ。（命令：強い）'],
        ['You should get the ramen.', 'ラーメンにするべきだよ。（はっきりすすめる）'],
        ['I think the ramen is good.', 'ラーメンがいいと思う。（ふつう）'],
        ["I'd go with the ramen.", '私ならラーメンにするな。（控えめ）'],
        ["I wouldn't get the curry.", '私ならカレーはやめとくかな。（やわらかい否定）']
      ]
    },
    cautions: [
      "自分の意見に I would ～ / I'd say ～ を使うのは正しい。「もし私なら」の気持ちで、I think より控えめになるだけ。",
      "would のあとは動詞の原形：I would going（×）→ I would go（○）。I'd は I would の短縮（後ろが原形なら would）。",
      "If 〜 の中には would を入れない：If I would have time（×）→ If I had time, I would ～.（○）",
      "1回だけ「うまくできた」は could より was able to：I could get tickets.（△）→ I was able to get tickets.（○）",
      "Could you ～? はお願い、Can you ～? は「できる？」にも聞こえる。迷ったら Could you で。"
    ],
    quiz: [
      { situation: '2つ目のほうがいいかな。（控えめな意見）', sentence: "I'd ___ the second one is better.", options: ['say', 'saying', 'said', 'to say'], answer: 'say', full: "I'd say the second one is better.", why: "I'd（would）のあとは原形。I'd say ～＝控えめに「〜かな」。" },
      { situation: '私ならラーメンにするな。', sentence: "I'd ___ with the ramen.", options: ['go', 'went', 'going', 'gone'], answer: 'go', full: "I'd go with the ramen.", why: "I'd go with ～＝私なら〜にする。would のあとは原形。" },
      { situation: '気にしなくていいと思うよ。', sentence: "I ___ worry about it.", options: ["wouldn't", "couldn't", "didn't", "won't be"], answer: "wouldn't", full: "I wouldn't worry about it.", why: "I wouldn't ～＝私なら〜しない＝やわらかいアドバイス。" },
      { situation: '違うかもしれないけど、今日は休みだと思う。', sentence: "I ___ be wrong, but I think it's closed today.", options: ['could', 'would', 'should', 'will'], answer: 'could', full: "I could be wrong, but I think it's closed today.", why: "I could be wrong＝間違っている可能性がある（could＝かもしれない）。" },
      { situation: '写真撮ってもらえますか？', sentence: '___ you take a photo of us?', options: ['Could', 'Should', 'Did', 'Might'], answer: 'Could', full: 'Could you take a photo of us?', why: 'ていねいなお願いは Could you ～?。' },
      { situation: '一緒に夜ごはん食べない？', sentence: '___ you like to have dinner with me?', options: ['Would', 'Could', 'Do', 'Are'], answer: 'Would', full: 'Would you like to have dinner with me?', why: 'Would you like to ～?＝ていねいな誘い。' },
      { situation: 'また会いたいな。', sentence: "I'd ___ to see you again.", options: ['love', 'loved', 'loving', 'be love'], answer: 'love', full: "I'd love to see you again.", why: "I'd love to ～＝ぜひ〜したい（I want より気持ちがこもる）。" },
      { situation: '午後は雨が降るかもしれない。', sentence: 'It ___ rain this afternoon.', options: ['could', 'would', 'can', 'is'], answer: 'could', full: 'It could rain this afternoon.', why: 'could＝〜かもしれない（可能性）。' },
      { situation: '行けるなら行きたいけど、仕事があるんだ。', sentence: "I'd come if I ___, but I have work.", options: ['could', 'can', 'would', 'will'], answer: 'could', full: "I'd come if I could, but I have work.", why: '今は無理なこと＝仮定法過去。if の中は過去形 could。' },
      { situation: 'チケット取れた！（1回うまくできた）', sentence: 'I ___ to get tickets!', options: ['was able', 'could', 'would', 'can'], answer: 'was able', full: 'I was able to get tickets!', why: '1回だけ「うまくできた」は was able to が自然。could は昔の能力に。' },
      { situation: '知ってたら手伝ったのに。', sentence: "If I had known, I ___ helped you.", options: ["would've", 'would', 'will have', 'had'], answer: "would've", full: "If I had known, I would've helped you.", why: "過去の「もしも」は would've（would have）＋ 過去分詞。" },
      { situation: '今夜はどちらかといえば家にいたいな。', sentence: "I'd ___ stay in tonight.", options: ['rather', 'prefer', 'like', 'want'], answer: 'rather', full: "I'd rather stay in tonight.", why: "I'd rather ＋ 原形＝どちらかといえば〜したい。prefer なら I'd prefer to ～。" }
    ]
  }, {
    id: 'as-as',
    title: 'as ～ as（同じくらい・〜ほどじゃない・できるだけ）',
    short: 'as ～ as の使い方',
    intro: 'as ～ as は「…と同じくらい〜」。形容詞・副詞をはさむだけで、比べる・程度を言う・「できるだけ」まで言えます。会話では as soon as（〜したらすぐ）、as long as（〜さえすれば）、as far as I know（私の知る限り）のような決まった形もよく使います。',
    groups: [
      {
        name: '比べる：同じくらい／〜ほどじゃない',
        note: 'as ＋ 形容詞・副詞の元の形 ＋ as。比較級（-er）にしない。',
        forms: [
          { key: 'as ～ as', kana: 'アズ ～ アズ', kanaNote: '（会話では「アズ」が弱く「ァズ」）', label: 'A is as ～ as B.（AはBと同じくらい〜）', ja: '…と同じくらい〜', nuance: '「同じくらい」。少しでも差があると言いたいなら比較級。',
            ex: ['This ramen is as good as the one in Tokyo.', 'このラーメン、東京のと同じくらいおいしい。'], tone: 'as good as は「同じくらいいい」。as well as は「〜も（and と同じ）」の意味でも使うので注意。' },
          { key: 'not as ～ as', kana: '', kanaNote: '', label: "A isn't as ～ as B.（AはBほど〜じゃない）", ja: '…ほど〜じゃない', nuance: '「劣る」をやわらかく言える。相手の物や国を比べるときに角が立ちにくい。',
            ex: ["Japanese summer isn't as dry as German summer.", '日本の夏はドイツの夏ほど乾燥してない。'], tone: "It wasn't as hard as I thought.（思ったほど難しくなかった）は会話の定番。" },
          { key: 'twice as ～ as', kana: '', kanaNote: '', label: 'twice / three times as ～ as（〜倍…）', ja: '…の2倍（3倍）〜', nuance: '倍数は as の前に置く。',
            ex: ['Tokyo is twice as expensive as my hometown.', '東京は地元の2倍物価が高い。'], tone: 'half as ～ as（半分の〜）もある。' },
          { key: 'the same as', kana: '', kanaNote: '', label: 'the same (～) as …（…と同じ）', ja: '…と同じ', nuance: 'as ～ as の仲間。形容詞を入れずに「同じ」と言うとき。',
            ex: ["I'll have the same as her.", '彼女と同じものをください。'], tone: "Same here.（私も同じ）は短い返事に便利。" }
        ]
      },
      {
        name: 'できるだけ・思ったとおり',
        note: 'as ～ as possible / as ～ as I can。後ろの as は「…できる限り」「…と思ったのと」。',
        forms: [
          { key: 'as ～ as possible', kana: 'アズ スーン ナズ ポッシブル', kanaNote: '', label: 'as ～ as possible / as ～ as I can（できるだけ〜）', ja: 'できるだけ〜', nuance: 'しくみ：最初の as＝同じくらい／soon など＝真ん中の言葉／as possible＝可能なのと。直訳「可能なのと同じくらい早く」→「できるだけ早く」。真ん中を入れ替えれば何でも「できるだけ〜」：as fast / as much / as often / as quietly as possible。possible の代わりに I can（私ができる限り）でもよく、I can のほうが会話的。',
            ex: ["I'll reply as soon as I can.", 'できるだけ早く返事するね。'], tone: 'ASAP（エイサップ）＝as soon as possible。急かして聞こえることがあるので、恋人には as soon as I can がやさしい。' },
          { key: 'as ～ as I thought', kana: '', kanaNote: '', label: 'as ～ as I thought / expected（思ったとおり〜）', ja: '思ったとおり〜', nuance: '予想と比べる。否定にすると「思ったほど〜じゃない」。',
            ex: ['It was as beautiful as I imagined.', '想像してたとおりきれいだった。'], tone: "文法ノート2番「思っていたのと違った」とセットで。" },
          { key: 'as much / many as', kana: '', kanaNote: '', label: 'as much as ～ / as many as ～（〜と同じだけ・〜も）', ja: '〜と同じくらいたくさん', nuance: '量は much、数は many。気持ちの強さにも使える。',
            ex: ['I miss you as much as you miss me.', 'あなたが私を恋しく思うのと同じくらい、私も会いたいよ。'], tone: "Eat as much as you want.（好きなだけ食べてね）" }
        ]
      },
      {
        name: '決まった形（会話でよく出る）',
        note: 'as ～ as が「つなぎの言葉」として固まったもの。後ろに文が来ます。',
        forms: [
          { key: 'as soon as', kana: 'アズ スーン ナズ', kanaNote: '', label: 'as soon as ＋ 文（〜したらすぐ）', ja: '〜したらすぐ', nuance: '未来のことでも、as soon as の中は現在形。',
            ex: ["I'll text you as soon as I get home.", '家に着いたらすぐ連絡するね。'], tone: 'as soon as I will get home（×）→ as soon as I get home（○）' },
          { key: 'as long as', kana: 'アズ ロング ガズ', kanaNote: '', label: 'as long as ＋ 文（〜さえすれば・〜なら）', ja: '〜さえすれば・〜なら', nuance: '条件を言う。「〜する限り」の気持ち。',
            ex: ["As long as you're happy, I'm happy.", 'あなたが幸せなら、私も幸せ。'], tone: "You can stay as long as you want.（好きなだけいていいよ）は「時間の長さ」の意味。" },
          { key: 'as far as I know', kana: 'アズ ファー ラズ アイ ノウ', kanaNote: '', label: 'as far as I know（私の知る限り）', ja: '私の知る限り', nuance: '自信がないときの前置き。I could be wrong, but ～ と同じ使い方。',
            ex: ["As far as I know, the shop is open until nine.", '私の知る限り、そのお店は9時まで開いてる。'], tone: "As far as I'm concerned（私としては）は少しかたい。" }
        ]
      }
    ],
    compare: {
      lead: '例：「このカフェ」と「あのカフェ」',
      rows: [
        ['This cafe is as nice as that one.', 'こっちもあっちと同じくらいいい。'],
        ["This cafe isn't as nice as that one.", 'こっちはあっちほど良くない。（やわらかい）'],
        ['This cafe is nicer than that one.', 'こっちのほうがいい。（比較級）'],
        ['This cafe is twice as big as that one.', 'こっちはあっちの2倍広い。'],
        ["Let's go as soon as it opens.", '開いたらすぐ行こう。（as soon as）']
      ]
    },
    cautions: [
      'as と as の間は元の形：as bigger as（×）→ as big as（○）。',
      'as soon as / as long as の中は、未来でも現在形：as soon as I get home（○）。',
      "比べる相手は「同じ種類」に：Tokyo's summer is as hot as Osaka（△）→ as hot as Osaka's / as Osaka in summer（○）。会話ならあまり気にしなくてOK。",
      "as ～ as のあとの代名詞は会話では me / her が普通：She's as tall as me.（as I am でもOK）",
      'ASAP は急かして聞こえることがある。やさしく言うなら as soon as I can。'
    ],
    quiz: [
      { situation: "できるだけ早く連絡するね。", sentence: "I'll text you as soon as ___.", options: ["I can", "I could", "possibly", "can I"], answer: "I can", full: "I'll text you as soon as I can.", why: "as soon as I can＝私ができる限り早く。possible の代わりに I can。" },
      { situation: "できるだけたくさん日本語を話してみて。", sentence: "Try to speak Japanese as much as ___.", options: ["possible", "possibly", "can", "you"], answer: "possible", full: "Try to speak Japanese as much as possible.", why: "as much as possible＝できるだけたくさん。真ん中を much に入れ替えた形。" },
      { situation: "できるだけ静かにするね。", sentence: "I'll be as ___ as possible.", options: ["quiet", "quietly", "quieter", "more quiet"], answer: "quiet", full: "I'll be as quiet as possible.", why: "be のあとは形容詞（quiet）。as ～ as の真ん中は、文の形に合わせて形容詞か副詞。" },
      { situation: 'このラーメン、東京のと同じくらいおいしい。', sentence: 'This ramen is ___ good as the one in Tokyo.', options: ['as', 'so', 'more', 'than'], answer: 'as', full: 'This ramen is as good as the one in Tokyo.', why: 'as ～ as＝同じくらい〜。' },
      { situation: '思ったほど難しくなかった。', sentence: "It wasn't as ___ as I thought.", options: ['hard', 'harder', 'hardest', 'more hard'], answer: 'hard', full: "It wasn't as hard as I thought.", why: 'as と as の間は元の形。not as ～ as＝〜ほどじゃない。' },
      { situation: '日本の夏はドイツの夏ほど乾燥してない。', sentence: "Japanese summer isn't ___ dry as German summer.", options: ['as', 'more', 'than', 'very'], answer: 'as', full: "Japanese summer isn't as dry as German summer.", why: 'not as ～ as で「…ほど〜じゃない」。' },
      { situation: '東京は地元の2倍物価が高い。', sentence: 'Tokyo is ___ as expensive as my hometown.', options: ['twice', 'two', 'double more', 'two times more'], answer: 'twice', full: 'Tokyo is twice as expensive as my hometown.', why: '倍数は as の前：twice as ～ as。' },
      { situation: 'できるだけ早く返事するね。', sentence: "I'll reply as soon as I ___.", options: ['can', 'could be', 'will', 'possible'], answer: 'can', full: "I'll reply as soon as I can.", why: 'as soon as I can＝できるだけ早く。possible なら as soon as possible。' },
      { situation: '家に着いたらすぐ連絡するね。', sentence: "I'll text you as soon as I ___ home.", options: ['get', 'will get', 'got', 'getting'], answer: 'get', full: "I'll text you as soon as I get home.", why: 'as soon as の中は未来でも現在形。' },
      { situation: 'あなたが幸せなら、私も幸せ。', sentence: "As ___ as you're happy, I'm happy.", options: ['long', 'soon', 'far', 'much'], answer: 'long', full: "As long as you're happy, I'm happy.", why: 'as long as＝〜さえすれば・〜なら（条件）。' },
      { situation: '私の知る限り、そのお店は9時まで開いてる。', sentence: 'As ___ as I know, the shop is open until nine.', options: ['far', 'long', 'soon', 'much'], answer: 'far', full: 'As far as I know, the shop is open until nine.', why: 'as far as I know＝私の知る限り。' },
      { situation: '想像してたとおりきれいだった。', sentence: 'It was as beautiful ___ I imagined.', options: ['as', 'than', 'that', 'so'], answer: 'as', full: 'It was as beautiful as I imagined.', why: 'as ～ as I imagined＝想像したのと同じくらい〜。' },
      { situation: '好きなだけ食べてね。', sentence: 'Eat as ___ as you want.', options: ['much', 'many', 'long', 'more'], answer: 'much', full: 'Eat as much as you want.', why: '量（食べ物）は much。数なら many。' },
      { situation: '彼女と同じものをください。', sentence: "I'll have the same ___ her.", options: ['as', 'than', 'like', 'with'], answer: 'as', full: "I'll have the same as her.", why: 'the same as ～＝〜と同じ。' }
    ]
  }, {
    id: 'intend',
    title: '「つもり」：going to / meant to / didn\'t mean to',
    short: '「〜のつもり」「〜のつもりだった」',
    intro: '日本語の「つもり」は、①これからの予定（〜するつもり）、②やろうとしていたこと（〜するつもりだった）、③意図（〜のつもりで…した／そんなつもりじゃなかった）の3つに分かれます。英語では、①は going to / planning to、②は was going to / meant to、③は mean（意図する）と trying to で言います。mean は「意味する」だけでなく「〜するつもりで言う・する」の意味でよく使います。',
    groups: [
      {
        name: '① これから「〜するつもり」',
        note: '決めている予定は going to、考え中なら planning to / thinking of ～ing。',
        forms: [
          { key: "I'm going to", kana: 'アイム ゴナ', kanaNote: '（going to は「ゴナ」に聞こえる）', label: "I'm going to ～.（〜するつもり）", ja: '〜するつもり', nuance: 'もう決めている予定。will（その場で決めた）より「前から決めてた」感じ。',
            ex: ["I'm going to take a day off on Friday.", '金曜日は休みを取るつもり。'], tone: "I'm planning to ～（〜する予定）は、少し計画っぽい言い方。I'm thinking of ～ing は「考え中」。" },
          { key: "I'm not going to", kana: '', kanaNote: '', label: "I'm not going to ～.（〜するつもりはない）", ja: '〜するつもりはない', nuance: '自分の意思をはっきり言う。',
            ex: ["I'm not going to give up.", 'あきらめるつもりはないよ。'], tone: "I don't plan to ～.（〜する予定はない）はもう少しやわらかい。" }
        ]
      },
      {
        name: '② 「〜するつもりだった」（けど、できなかった）',
        note: 'was going to ／ meant to ＋ 原形。後ろに but … を続けることが多い。',
        forms: [
          { key: 'I was going to', kana: 'アイ ワズ ゴナ', kanaNote: '', label: "I was going to ～, but ….（〜するつもりだったんだけど…）", ja: '〜するつもりだったけど', nuance: '予定が変わった・できなかったとき。一番使いやすい形。',
            ex: ['I was going to call you, but I fell asleep.', '電話するつもりだったんだけど、寝ちゃった。'], tone: "I was planning to ～ でも同じ。" },
          { key: 'I meant to', kana: 'アイ メン トゥ', kanaNote: '', label: "I meant to ～.（〜するつもりだった・〜しようと思ってた）", ja: '〜しようと思ってたのに', nuance: '「やろうと思ってたのに、うっかりできなかった」。ちょっと申し訳ない気持ち。',
            ex: ['Sorry, I meant to reply earlier.', 'ごめん、もっと早く返事するつもりだったんだ。'], tone: "mean の過去形 meant（メント）。I've been meaning to ～.（ずっと〜しようと思ってた）も便利。" }
        ]
      },
      {
        name: '③ 「〜のつもりで」（意図・目的）',
        note: '「〜しようとして…した」は trying to、「〜のつもりで言った／した」は mean / meant。',
        forms: [
          { key: 'I was trying to', kana: '', kanaNote: '', label: "I was trying to ～.（〜しようとしてたんだ・〜のつもりだった）", ja: '〜のつもりで（〜しようとして）', nuance: '結果がうまくいかなかったとき、意図を説明する言い方。',
            ex: ['I was trying to surprise you.', 'サプライズのつもりだったんだ。'], tone: "I just wanted to ～.（ただ〜したかっただけなんだ）もやわらかく意図を伝えられる。" },
          { key: 'I meant it as', kana: 'アイ メント イット アズ', kanaNote: '', label: 'I meant it as ～.（〜のつもりで言った・した）', ja: '〜のつもりだった', nuance: '言葉や行動の「つもり」を説明する。as のあとは名詞（a joke / a compliment / a thank-you）。',
            ex: ['I meant it as a joke.', '冗談のつもりだったんだ。'], tone: "I meant it as a compliment.（ほめたつもりだった）" },
          { key: 'to ～（目的）', kana: '', kanaNote: '', label: '動詞 ＋ to ～／ so that ～（〜のために・〜するように）', ja: '〜のつもりで…した', nuance: '「〜のつもりでこうした」の「目的」を言う形。',
            ex: ['I bought this to say thank you.', 'お礼のつもりでこれを買ったんだ。'], tone: "I left early so that I wouldn't be late.（遅れないように早めに出た）" },
          { key: 'This is my way of', kana: '', kanaNote: '', label: "It's my way of saying ～.（〜の気持ちのつもり）", ja: '〜の気持ち（のつもり）', nuance: 'プレゼントや行動に「気持ち」を込めたとき。',
            ex: ["It's just my way of saying thank you.", 'ほんのお礼の気持ちだよ。'], tone: "It's just a little something.（ほんの気持ちだよ）" }
        ]
      },
      {
        name: '④ 「そんなつもりじゃなかった」',
        note: 'すれ違ったときの大事な言い方。mean の否定。',
        forms: [
          { key: "I didn't mean to", kana: 'アイ ディドゥン ミーン トゥ', kanaNote: '', label: "I didn't mean to ～.（〜するつもりはなかった）", ja: '〜するつもりはなかった', nuance: '相手を傷つけた・困らせたときのあやまり方。',
            ex: ["I didn't mean to hurt you.", '傷つけるつもりはなかったんだ。'], tone: "I didn't mean it.（本気じゃなかった）、That's not what I meant.（そういう意味じゃなかった）" },
          { key: "That's not what I meant", kana: '', kanaNote: '', label: "That's not what I meant.（そういうつもりで言ったんじゃない）", ja: 'そういう意味（つもり）じゃない', nuance: '誤解されたときに。続けて What I meant was ～.（言いたかったのは〜）で言い直す。',
            ex: ["That's not what I meant. I just wanted to help.", 'そういうつもりじゃなくて、ただ手伝いたかったんだ。'], tone: "No offense.（悪気はないよ）は言う前の前置きに。" }
        ]
      }
    ],
    compare: {
      lead: '例：「電話」の「つもり」いろいろ',
      rows: [
        ["I'm going to call you tonight.", '今夜電話するつもり。（予定）'],
        ['I was going to call you, but I fell asleep.', '電話するつもりだったけど、寝ちゃった。'],
        ['I meant to call you yesterday.', '昨日電話しようと思ってたのに。（うっかり）'],
        ["I didn't mean to call you so late.", 'こんなに遅く電話するつもりじゃなかった。'],
        ['I called to say I miss you.', '会いたいって言いたくて電話したんだ。（目的）']
      ]
    },
    cautions: [
      "「つもり」を intend で言うのはかたい。会話は going to / meant to / didn't mean to で十分。",
      "「〜するつもりだった」は was going to ／ meant to ＋ 原形。I was going to called（×）。",
      "mean の過去形は meant（メント）。I didn't mean to のあとは原形。",
      "I didn't mean to ～（〜するつもりはなかった）と I don't mean to ～（〜するつもりはないんだけど）：I don't mean to be rude, but ～（失礼なつもりはないんだけど）は言う前の前置き。",
      "I was going to ～ は「やろうとしたけど、やらなかった・途中で止まった」。もう実際にやったことの意図を説明するなら I was trying to ～ / I just wanted to ～（迷ったら I just wanted to が安全）。",
      "「〜のつもりで」の名詞は as：I meant it as a joke. 動詞なら to：I said it to make you laugh."
    ],
    quiz: [
      { situation: '金曜日は休みを取るつもり。', sentence: "I'm ___ to take a day off on Friday.", options: ['going', 'go', 'went', 'meaning'], answer: 'going', full: "I'm going to take a day off on Friday.", why: '決めている予定＝be going to。' },
      { situation: '電話するつもりだったんだけど、寝ちゃった。', sentence: 'I ___ going to call you, but I fell asleep.', options: ['was', 'am', 'have', 'did'], answer: 'was', full: 'I was going to call you, but I fell asleep.', why: '「〜するつもりだった」＝was going to。' },
      { situation: 'ごめん、もっと早く返事するつもりだったんだ。', sentence: 'Sorry, I ___ to reply earlier.', options: ['meant', 'mean', 'meaning', 'means'], answer: 'meant', full: 'Sorry, I meant to reply earlier.', why: 'meant to ＋ 原形＝しようと思ってたのに（できなかった）。' },
      { situation: '冗談のつもりだったんだ。', sentence: 'I meant it ___ a joke.', options: ['as', 'to', 'for', 'like'], answer: 'as', full: 'I meant it as a joke.', why: '「〜のつもりで」＋ 名詞は as。' },
      { situation: 'サプライズのつもりだったんだ。', sentence: 'I was ___ to surprise you.', options: ['trying', 'meaning', 'going', 'planning on'], answer: 'trying', full: 'I was trying to surprise you.', why: '「〜しようとしてた」＝was trying to。意図を説明する。' },
      { situation: '傷つけるつもりはなかったんだ。', sentence: "I didn't ___ to hurt you.", options: ['mean', 'meant', 'try', 'going'], answer: 'mean', full: "I didn't mean to hurt you.", why: "didn't のあとは原形 mean。didn't mean to＝〜するつもりはなかった。" },
      { situation: 'そういうつもりじゃなくて、ただ手伝いたかったんだ。', sentence: "That's not what I ___. I just wanted to help.", options: ['meant', 'mean to', 'thought it', 'said it'], answer: 'meant', full: "That's not what I meant. I just wanted to help.", why: "That's not what I meant.＝そういう意味（つもり）じゃない。" },
      { situation: 'お礼のつもりでこれを買ったんだ。', sentence: 'I bought this ___ say thank you.', options: ['to', 'for', 'as', 'so'], answer: 'to', full: 'I bought this to say thank you.', why: '目的の to ＋ 動詞＝〜するために（〜のつもりで）。' },
      { situation: 'あきらめるつもりはないよ。', sentence: "I'm not ___ to give up.", options: ['going', 'meaning', 'meant', 'trying'], answer: 'going', full: "I'm not going to give up.", why: "I'm not going to ～＝〜するつもりはない（意思）。" },
      { situation: 'ほんのお礼の気持ちだよ。', sentence: "It's just my way of ___ thank you.", options: ['saying', 'say', 'to say', 'said'], answer: 'saying', full: "It's just my way of saying thank you.", why: 'of のあとは ～ing。my way of saying ～＝〜の気持ち。' },
      { situation: 'ずっと連絡しようと思ってたんだ。', sentence: "I've been ___ to text you.", options: ['meaning', 'meant', 'mean', 'going'], answer: 'meaning', full: "I've been meaning to text you.", why: "I've been meaning to ～＝ずっと〜しようと思ってた。" }
    ]
  }, {
    id: 'being-done',
    title: '「〜されるのが好き・嫌い」「〜されてると感じる」：like being ～ / feel loved',
    short: '「〜されるのが好き・嫌い」「〜されてると感じる」',
    intro: '「〜されるのが好き／嫌い」は、like / hate の後ろに being ＋ 過去分詞（受け身の ～ing 形）を置きます。I don\'t like being rushed.（急かされるのは好きじゃない）。でも、受け身が言いにくいときは「（相手が）〜するのが好き」と言い換えるのが会話では一番ラク：I love it when you hold my hand.（手をつないでくれるのが好き）。',
    groups: [
      {
        name: '① like / hate ＋ being ＋ 過去分詞',
        note: '「〜されること」＝ being ＋ 過去分詞。being を忘れないのがポイント。',
        forms: [
          { key: "I don't like being", kana: 'ビーイング', kanaNote: '', label: "I don't like being ～.（〜されるのは好きじゃない）", ja: '〜されるのは好きじゃない', nuance: '苦手なことをやわらかく伝える。hate（大嫌い）より角が立たない。',
            ex: ["I don't like being rushed.", '急かされるのは好きじゃない。'], tone: "I don't like being told what to do.（あれこれ指図されるのは苦手）" },
          { key: 'I hate being', kana: '', kanaNote: '', label: 'I hate being ～.（〜されるのは大嫌い）', ja: '〜されるのは大嫌い', nuance: '強い「嫌」。自分のことを話すぶんには OK。',
            ex: ['I hate being kept waiting.', '待たされるのは大嫌い。'], tone: "I can't stand being ～.（〜されるのは耐えられない）も同じくらい強い。" },
          { key: 'I love being', kana: '', kanaNote: '', label: 'I love / like being ～.（〜されるのが好き）', ja: '〜されるのが好き', nuance: 'うれしいことを言う。',
            ex: ['I love being spoiled by you.', 'あなたに甘やかされるのが好き。'], tone: "I like being called by my nickname.（あだ名で呼ばれるのが好き）" }
        ]
      },
      {
        name: '② 言い換え：I love it when you ～（〜してくれるのが好き）',
        note: '受け身にせず「相手が〜するとき」と言う。会話ではこちらが自然なことが多い。',
        forms: [
          { key: 'I love it when you', kana: 'アイ ラヴ イット ウェン ユー', kanaNote: '', label: 'I love it when you ～.（あなたが〜してくれるのが好き）', ja: '〜してくれるのが好き', nuance: '恋人への気持ちを伝える定番。it を忘れずに。',
            ex: ['I love it when you hold my hand.', '手をつないでくれるのが好き。'], tone: "I love it when you laugh.（あなたが笑うのが好き）" },
          { key: "I don't like it when", kana: '', kanaNote: '', label: "I don't like it when ～.（〜されるのは嫌）", ja: '〜されるのは嫌', nuance: '嫌なことを、相手を責めずに「状況」として言える。',
            ex: ["I don't like it when people stare at me.", 'じろじろ見られるのは嫌。'], tone: "相手に言うなら I feel sad when you ～.（〜されると悲しい）のほうがやわらかい。" }
        ]
      },
      {
        name: '③ get ＋ 過去分詞（会話の受け身）',
        note: '「（うっかり）〜される・〜になる」は get を使うと口語的。',
        forms: [
          { key: 'getting ～', kana: '', kanaNote: '', label: 'I hate getting ～.（〜されるのが嫌・〜になるのが嫌）', ja: '〜になる（される）のが嫌', nuance: '道に迷う、雨にあう、刺されるなど「降りかかること」に。',
            ex: ['I hate getting lost.', '道に迷うのは本当に嫌。'], tone: 'getting caught in the rain（雨にあう）、getting bitten by mosquitoes（蚊に刺される）' }
        ]
      },
      {
        name: '④ 平気・気にしない',
        note: "I don't mind ～ing＝〜は気にならない・平気。",
        forms: [
          { key: "I don't mind being", kana: 'アイ ドン マインド', kanaNote: '', label: "I don't mind being ～ / I don't mind if you ～.（〜されても平気）", ja: '〜されても平気・気にしない', nuance: '相手を安心させる言い方。',
            ex: ["I don't mind being teased by you.", 'あなたにからかわれるのは平気だよ。'], tone: "I don't mind if you're late.（遅れても気にしないよ）" }
        ]
      },
      {
        name: '⑤ feel ＋ 過去分詞（〜されていると感じる）／ make 人 feel ～',
        note: '「大切にされてる」「支えられてる」と感じる気持ちは feel ＋ 過去分詞。相手のおかげでそう感じるなら You make me feel ～.',
        forms: [
          { key: 'I feel loved', kana: 'アイ フィール ラヴド', kanaNote: '', label: 'I feel loved / supported / valued / appreciated.', ja: '愛されてる・支えられてる・大切にされてる・感謝されてると感じる', nuance: 'feel のあとの過去分詞は「〜された状態」。being はいらない。',
            ex: ['I feel so supported by you.', 'あなたにすごく支えられてると感じる。'], tone: 'support（支え）は名詞：Thank you for your support.（支えてくれてありがとう）' },
          { key: 'You make me feel', kana: 'ユー メイク ミー フィール', kanaNote: '', label: 'You make me feel ～.（あなたといると〜な気持ちになる）', ja: 'あなたのおかげで〜と感じる', nuance: 'make 人 ＋ 動詞の原形（feel）＋ 形容詞・過去分詞。気持ちを伝える定番の形。',
            ex: ['You always make me feel special.', 'あなたはいつも私を特別な気持ちにしてくれる。'], tone: "You make me feel at home.（あなたといると落ち着く）、You make me feel happy." },
          { key: 'I feel left out', kana: '', kanaNote: '', label: 'I feel left out / ignored / misunderstood.（ネガティブ）', ja: '仲間外れ・無視されてる・誤解されてると感じる', nuance: 'つらい気持ちを、相手を責めずに「自分がどう感じたか」で伝えられる。',
            ex: ['I felt a little left out.', 'ちょっと仲間外れな気がした。'], tone: "I feel understood.（分かってもらえてると感じる）はポジティブ版。" }
        ]
      }
    ],
    compare: {
      lead: '例：「待たされる」',
      rows: [
        ['I hate being kept waiting.', '待たされるのは大嫌い。（受け身）'],
        ["I don't like it when people make me wait.", '人に待たされるのは嫌。（言い換え）'],
        ["I don't mind waiting.", '待つのは平気。（自分がする）'],
        ["I don't mind if you're a little late.", 'ちょっと遅れても気にしないよ。'],
        ['I love it when you wait for me.', '待っててくれるのがうれしい。']
      ]
    },
    cautions: [
      "「〜されるのが」は being ＋ 過去分詞：I don't like be told（×）／ I don't like told（×）→ I don't like being told（○）。",
      "I love it when you ～ の it を忘れない：I love when you ～ も会話では聞くが、it ありが基本。",
      "「〜するのが好き」（自分がする）は like ～ing：I like cooking. 「〜されるのが好き」は like being ～：I like being cooked for.（作ってもらうのが好き）",
      "hate は強い言葉。相手の行動について言うなら I don't really like ～ / I feel sad when ～ でやわらかく。",
      "「〜されていると感じる」は feel ＋ 過去分詞（being なし）：I feel loved.。相手のおかげなら You make me feel ～（make 人 ＋ 原形）。",
      "like to be ～ も同じ意味で使える：I like to be on time.（時間どおりがいい）。迷ったら being で OK。"
    ],
    quiz: [
      { situation: '急かされるのは好きじゃない。', sentence: "I don't like ___ rushed.", options: ['being', 'be', 'been', 'to'], answer: 'being', full: "I don't like being rushed.", why: '「〜されること」＝ being ＋ 過去分詞。' },
      { situation: '待たされるのは大嫌い。', sentence: 'I hate being ___ waiting.', options: ['kept', 'keep', 'keeping', 'to keep'], answer: 'kept', full: 'I hate being kept waiting.', why: 'being のあとは過去分詞。keep 人 waiting（人を待たせる）の受け身。' },
      { situation: 'あなたに甘やかされるのが好き。', sentence: 'I love being ___ by you.', options: ['spoiled', 'spoil', 'spoiling', 'to spoil'], answer: 'spoiled', full: 'I love being spoiled by you.', why: 'being ＋ 過去分詞 spoiled。by you で「あなたに」。' },
      { situation: '手をつないでくれるのが好き。', sentence: 'I love ___ when you hold my hand.', options: ['it', 'that', 'this', 'being'], answer: 'it', full: 'I love it when you hold my hand.', why: 'I love it when you ～＝あなたが〜してくれるのが好き。' },
      { situation: 'じろじろ見られるのは嫌。', sentence: "I don't like it ___ people stare at me.", options: ['when', 'that', 'if being', 'what'], answer: 'when', full: "I don't like it when people stare at me.", why: "I don't like it when ～＝〜されるのは嫌（受け身を使わない言い方）。" },
      { situation: '道に迷うのは本当に嫌。', sentence: 'I hate ___ lost.', options: ['getting', 'get', 'got', 'to getting'], answer: 'getting', full: 'I hate getting lost.', why: 'get lost（迷う）を ～ing に。会話の受け身は get ＋ 過去分詞。' },
      { situation: 'あなたにからかわれるのは平気だよ。', sentence: "I don't ___ being teased by you.", options: ['mind', 'care', 'matter', 'worry'], answer: 'mind', full: "I don't mind being teased by you.", why: "I don't mind ～ing＝〜は平気・気にならない。" },
      { situation: 'あれこれ指図されるのは苦手。', sentence: "I don't like being ___ what to do.", options: ['told', 'tell', 'telling', 'said'], answer: 'told', full: "I don't like being told what to do.", why: 'tell 人 what to do の受け身＝being told what to do。' },
      { situation: 'あだ名で呼ばれるのが好き。', sentence: 'I like being ___ by my nickname.', options: ['called', 'call', 'calling', 'named'], answer: 'called', full: 'I like being called by my nickname.', why: 'being ＋ 過去分詞 called。' },
      { situation: 'ちょっと遅れても気にしないよ。', sentence: "I don't mind ___ you're a little late.", options: ['if', 'that', 'being', 'when it'], answer: 'if', full: "I don't mind if you're a little late.", why: "I don't mind if ～＝〜でも気にしない。" },
      { situation: 'ご飯を作ってもらうのが好き。', sentence: 'I like being ___ for.', options: ['cooked', 'cooking', 'cook', 'to cook'], answer: 'cooked', full: 'I like being cooked for.', why: '「作ってもらう」＝ being cooked for。I like cooking. だと「自分が作るのが好き」。' },
      { situation: 'あなたにすごく支えられてると感じる。', sentence: 'I feel so ___ by you.', options: ['supported', 'support', 'supporting', 'being support'], answer: 'supported', full: 'I feel so supported by you.', why: 'feel ＋ 過去分詞＝〜されていると感じる。being はいらない。' },
      { situation: '支えてくれてありがとう。', sentence: 'Thank you for your ___.', options: ['support', 'supported', 'supporting', 'supportive'], answer: 'support', full: 'Thank you for your support.', why: 'your のあとは名詞 support。' },
      { situation: 'あなたはいつも私を特別な気持ちにしてくれる。', sentence: 'You always make me ___ special.', options: ['feel', 'to feel', 'feeling', 'felt'], answer: 'feel', full: 'You always make me feel special.', why: 'make 人 ＋ 動詞の原形。to は付けない。' },
      { situation: '職場で大切にされてると感じる。', sentence: 'I feel ___ at work.', options: ['valued', 'value', 'valuable', 'valuing'], answer: 'valued', full: 'I feel valued at work.', why: 'valued＝大切にされている（過去分詞）。valuable は「価値のある（物）」。' },
      { situation: 'ちょっと仲間外れな気がした。', sentence: 'I felt a little left ___.', options: ['out', 'off', 'away', 'behind me'], answer: 'out', full: 'I felt a little left out.', why: 'left out＝仲間外れにされた。' }
    ]
  }, {
    id: "think-person",
    title: "発想①「物・場所」より「人」を主語に",
    short: "発想① 人を主語にする",
    intro: "日本語は「ここは」「頭が」「お店は」のように、場所や物を主語にしがちです。英語は「私・あなた・お店の人」を主語にして、「誰がどうする・どうなっている」で考えると自然になります。訳す前に「これ、誰の話？」と考えるのがコツです。",
    groups: [
      {
        name: "「〜は」を「人」に言いかえる",
        note: "「ここはどこ？」→「私はどこにいる？」のように、主語を人に変えてから英語にする。",
        forms: [
          { key: "Where am I?", kana: "ウェア アム アイ", kanaNote: '', label: "ここはどこ？ → Where am I?", ja: "（私は）どこにいるの？", nuance: "「ここ」ではなく「私」がどこにいるかを聞く。Where is here?（×）。",
            ex: ["Where am I?", "ここはどこ？（道に迷って）"], tone: "地図を見せて Where are we on this map?（この地図でいまどこ？）も便利。" },
          { key: "What time do you close?", kana: "ワッタイム ドゥユー クローズ", kanaNote: '', label: "このお店何時まで？ → What time do you close?", ja: "（あなたたちは）何時に閉めますか？", nuance: "お店の人（you）を主語にする。Until what time is this shop?（×）。",
            ex: ["What time do you close?", "このお店、何時まで？"], tone: "What time do you open?（何時に開く？）も同じ形。" },
          { key: "I have a headache.", kana: "ヘデイク", kanaNote: '', label: "頭が痛い → I have a headache.", ja: "（私は）頭痛がある", nuance: "体のことは「私は〜を持っている（have）」で言う。My head is painful.（△）。",
            ex: ["I have a headache.", "頭が痛い。"], tone: "I have a stomachache.（お腹が痛い）／ I have a cold.（風邪をひいた）" }
        ]
      },
      {
        name: "「状態」を「私は〜だ」で言う",
        note: "「お腹がすいた」「道に迷った」は、私がどういう状態かを形容詞で言う。",
        forms: [
          { key: "I'm lost.", kana: "アイム ロスト", kanaNote: '', label: "道に迷った → I'm lost.", ja: "（私は）迷子だ", nuance: "lost＝迷っている状態。I lost the way.（△）より自然。",
            ex: ["I'm lost.", "道に迷っちゃった。"], tone: "We're lost.（私たち迷ってる）" },
          { key: "I can't find", kana: "キャント ファインド", kanaNote: '', label: "〇〇がない！ → I can't find 〜", ja: "（私は）〜が見つからない", nuance: "「財布がない」は「私が見つけられない」と考える。There is no wallet.（×）。",
            ex: ["I can't find my wallet!", "財布がない！"], tone: "I left my umbrella at the shop.（お店に傘を忘れた）" }
        ]
      }
    ],
    compare: {
      lead: "日本語の主語 → 英語の主語",
      rows: [["ここはどこ？", "Where am I?（私）"], ["このお店何時まで？", "What time do you close?（お店の人）"], ["頭が痛い", "I have a headache.（私）"], ["財布がない！", "I can't find my wallet!（私）"]]
    },
    cautions: ["訳す前に「これは誰の話？」と考え、その人を主語にする。", "場所（ここ・お店）や体の一部（頭・お腹）を主語にした直訳は、通じても不自然になりやすい。", "「〜がない」は There is no 〜 より I can't find 〜／I don't have 〜 が多い。"],
    quiz: [
      { situation: "道に迷って、自分がどこにいるか分からない。「ここはどこ？」", sentence: '___', options: ["Where am I?", "Where is here?", "What is this place here?"], answer: "Where am I?", full: "Where am I?", why: "「ここ」ではなく「私がどこにいるか」を聞く。主語を人（I）にするのがコツ。" },
      { situation: "お店に入って店員さんに。「このお店、何時まで？」", sentence: '___', options: ["What time do you close?", "Until what time is this shop?", "What time is this shop finish?"], answer: "What time do you close?", full: "What time do you close?", why: "お店の人（you）を主語にして「何時に閉める？」と聞く。" },
      { situation: "朝から体調が悪い。「頭が痛い」", sentence: '___', options: ["I have a headache.", "My head is painful.", "My head hurts me pain."], answer: "I have a headache.", full: "I have a headache.", why: "体の不調は「私は〜を持っている（have）」で言う。My head hurts. も OK。" },
      { situation: "「お腹すいた〜」", sentence: '___', options: ["I'm hungry.", "My stomach is empty.", "My stomach is hungry."], answer: "I'm hungry.", full: "I'm hungry.", why: "お腹ではなく「私」が空腹。I'm starving.（腹ペコ）も会話でよく使う。" },
      { situation: "観光中。「道に迷っちゃった」", sentence: '___', options: ["I'm lost.", "I lost the way.", "The road is lost."], answer: "I'm lost.", full: "I'm lost.", why: "「私は迷子の状態」と考えて I'm lost." },
      { situation: "カバンを探しても見つからない。「財布がない！」", sentence: '___', options: ["I can't find my wallet!", "There is no wallet!", "My wallet is nothing!"], answer: "I can't find my wallet!", full: "I can't find my wallet!", why: "「ない」は「私が見つけられない」と考える。" },
      { situation: "カフェで。「日本語できる？」と聞きたい", sentence: '___', options: ["Do you speak Japanese?", "Can you do Japanese?", "Is Japanese OK for you?"], answer: "Do you speak Japanese?", full: "Do you speak Japanese?", why: "言語は speak で聞く。can を使うと「能力を試す」感じになるので、Do you speak 〜? が自然。" },
      { situation: "「今日は仕事休みなんだ」", sentence: '___', options: ["I'm off today.", "Today is rest.", "Today is my holiday rest."], answer: "I'm off today.", full: "I'm off today.", why: "「今日は」ではなく「私が休み（off）」と考える。I have the day off. も OK。" },
      { situation: "景色を見ながら。「ここ、景色いいね」", sentence: '___', options: ["You get a great view from here.", "Here is a good scenery.", "This place scenery is good."], answer: "You get a great view from here.", full: "You get a great view from here.", why: "「ここから（人が）いい眺めを得られる」と考える。The view is amazing! も自然。" },
      { situation: "ホテルで。「Wi-Fi ありますか？」", sentence: '___', options: ["Do you have Wi-Fi?", "Is there Wi-Fi in here?", "Wi-Fi exists?"], answer: "Do you have Wi-Fi?", full: "Do you have Wi-Fi?", why: "お店やホテルにあるかは「あなたたちは持ってる？」と聞く。Is there Wi-Fi here? も通じるが、Do you have 〜? が定番。" }
    ]
  }, {
    id: "think-have",
    title: "発想②「ある・いる」は have か there is か",
    short: "発想② ある・いる＝have",
    intro: "日本語の「〜がある・いる」は、英語ではまず have（持っている）で考えます。兄弟・時間・予定・熱・アイデアなど、人に属するものは have。「その場所に存在する」ときだけ there is / there are を使います。",
    groups: [
      {
        name: "人に属するものは have",
        note: "家族・時間・予定・体調・考え → 「私（あなた）は〜を持っている」。",
        forms: [
          { key: "Do you have", kana: "ドゥユー ハヴ", kanaNote: '', label: "兄弟いる？ → Do you have any siblings?", ja: "兄弟・姉妹はいる？", nuance: "家族は「持っている」と考える。Are there brothers?（×）。",
            ex: ["Do you have any siblings?", "兄弟いる？"], tone: "siblings＝兄弟姉妹（男女まとめて）。" },
          { key: "I have plans", kana: "アイ ハヴ プランズ", kanaNote: '', label: "予定がある → I have plans.", ja: "予定がある", nuance: "予定・用事・約束も have。",
            ex: ["I have plans tonight.", "今夜は予定がある。"], tone: "I have work tomorrow.（明日は仕事がある）" }
        ]
      },
      {
        name: "場所に存在するなら there is",
        note: "「（その場所に）〜がある」は there is / there are。",
        forms: [
          { key: "Is there", kana: "イズ ゼア", kanaNote: '', label: "近くに〜ある？ → Is there a 〜 nearby?", ja: "近くに〜はある？", nuance: "場所に存在するかを聞くときは there is。",
            ex: ["Is there a convenience store nearby?", "近くにコンビニある？"], tone: "There are a lot of people here.（ここ人が多いね）" }
        ]
      }
    ],
    compare: {
      lead: "have と there is の分け方",
      rows: [["時間ある？", "Do you have time?（あなたが持っている）"], ["熱がある", "I have a fever.（私が持っている）"], ["近くにATMある？", "Is there an ATM nearby?（場所に存在）"]]
    },
    cautions: ["まず「誰が持っている？」と考える。持ち主がいれば have。", "「その場所に存在する」ときだけ there is / there are。", "「時間ある？」は Are you free? でも OK。"],
    quiz: [
      { situation: "初めて会った人に。「兄弟いる？」", sentence: '___', options: ["Do you have any siblings?", "Are there your brothers?", "Is there a brother?"], answer: "Do you have any siblings?", full: "Do you have any siblings?", why: "家族は「持っている」と考えて have。siblings は兄弟姉妹をまとめた言い方。" },
      { situation: "「今ちょっと時間ある？」", sentence: '___', options: ["Do you have a minute?", "Is there a time now?", "Is time OK now?"], answer: "Do you have a minute?", full: "Do you have a minute?", why: "時間も「持っている」と考える。a minute で「ちょっと」の感じ。Are you free? も OK。" },
      { situation: "誘いを断るとき。「今夜は予定があるんだ」", sentence: '___', options: ["I have plans tonight.", "There is a plan tonight.", "Tonight is a schedule."], answer: "I have plans tonight.", full: "I have plans tonight.", why: "予定は have。plans と複数にするのが自然。" },
      { situation: "「熱がある」", sentence: '___', options: ["I have a fever.", "There is a fever.", "My body has heat."], answer: "I have a fever.", full: "I have a fever.", why: "体の症状は have。" },
      { situation: "「何かいい考えある？」", sentence: '___', options: ["Do you have any ideas?", "Is there any good idea?", "Are there ideas in you?"], answer: "Do you have any ideas?", full: "Do you have any ideas?", why: "考えも「持っている」。any ideas と複数で聞くのが自然。" },
      { situation: "街で。「近くにコンビニある？」", sentence: '___', options: ["Is there a convenience store nearby?", "Do you have a convenience store nearby?", "Have a convenience store near?"], answer: "Is there a convenience store nearby?", full: "Is there a convenience store nearby?", why: "これは「その場所に存在するか」なので there is。人が持っているものではない。" },
      { situation: "渋谷で。「ここ人が多いね」", sentence: '___', options: ["There are so many people here.", "Here has many people.", "Here is many people."], answer: "There are so many people here.", full: "There are so many people here.", why: "その場所に人がたくさん存在する → there are。It's so crowded here. も自然。" },
      { situation: "レストランで。「ベジタリアンのメニューありますか？」", sentence: '___', options: ["Do you have any vegetarian options?", "Is there vegetarian menu exist?", "Vegetarian menu is there?"], answer: "Do you have any vegetarian options?", full: "Do you have any vegetarian options?", why: "お店に聞くなら「あなたたちは持ってる？」で Do you have。" },
      { situation: "「明日は授業がある？」", sentence: '___', options: ["Do you have class tomorrow?", "Is there your class tomorrow?", "Tomorrow is class?"], answer: "Do you have class tomorrow?", full: "Do you have class tomorrow?", why: "授業・仕事・テストなど「その人の予定」は have。" },
      { situation: "「お金あんまりないんだ」", sentence: '___', options: ["I don't have much money.", "There isn't much money.", "Money is not much."], answer: "I don't have much money.", full: "I don't have much money.", why: "お金も「持っていない」で言う。" }
    ]
  }, {
    id: "think-phrases",
    title: "発想③ 直訳できないあいさつ・返事",
    short: "発想③ あいさつ・返事",
    intro: "「お疲れさま」「よろしく」「いただきます」のような言葉は、英語にぴったりの言い方がありません。言葉そのものではなく、「その場面で何を伝えたいか（ねぎらい・感謝・楽しみ）」を考えて言いかえます。否定の質問への Yes / No も日本語と逆になりやすいので注意。",
    groups: [
      {
        name: "場面で言いかえる",
        note: "決まり文句は「伝えたい気持ち」で英語を選ぶ。",
        forms: [
          { key: "How was your day?", kana: "ハウ ワズ ユア デイ", kanaNote: '', label: "おかえり／お疲れさま → How was your day?", ja: "今日どうだった？", nuance: "ねぎらいは「どうだった？」と聞く形が自然。",
            ex: ["How was your day?", "おかえり、今日どうだった？"], tone: "You must be tired.（疲れたでしょ）も使える。" },
          { key: "Nice to meet you.", kana: "ナイス トゥ ミーチュー", kanaNote: '', label: "よろしくお願いします（初対面）→ Nice to meet you.", ja: "はじめまして", nuance: "初対面の「よろしく」は Nice to meet you.",
            ex: ["Nice to meet you.", "はじめまして、よろしくね。"], tone: "頼みごとの「よろしく」は Thanks in advance. など別の言い方。" },
          { key: "This looks delicious!", kana: "ディス ルックス デリシャス", kanaNote: '', label: "いただきます → This looks delicious!", ja: "おいしそう！", nuance: "英語に「いただきます」はない。料理をほめるか Let's eat! で始める。",
            ex: ["This looks delicious!", "いただきます！（おいしそう！）"], tone: "ごちそうさま → That was delicious, thank you!" }
        ]
      },
      {
        name: "否定の質問への返事",
        note: "英語は「自分がする／しない」で Yes / No を決める。日本語の「うん」「いいえ」とは逆になることがある。",
        forms: [
          { key: "No, I don't.", kana: "ノウ アイ ドント", kanaNote: '', label: "「飲まないの？」「うん、飲まない」→ No, I don't.", ja: "うん、飲まない", nuance: "飲まないなら No。日本語の「うん」につられて Yes と言わない。",
            ex: ["No, I don't drink coffee.", "うん、コーヒーは飲まないんだ。"], tone: "飲むなら Yes, I do.（いや、飲むよ）" }
        ]
      }
    ],
    compare: {
      lead: "日本語の決まり文句 → 伝えたい気持ち",
      rows: [["お疲れさま", "How was your day? / Good job today!"], ["いただきます", "This looks delicious! / Let's eat!"], ["ごちそうさま（作ってもらった）", "That was delicious, thank you!"], ["いってらっしゃい", "Have a good day!"]]
    },
    cautions: ["決まり文句は直訳せず、「ねぎらい・感謝・楽しみ」など伝えたい気持ちを英語にする。", "否定の質問（Don't you 〜?）には、自分がするなら Yes、しないなら No。", "お礼の「すみません」は Sorry ではなく Thank you。"],
    quiz: [
      { situation: "「コーヒー飲まないの？」と聞かれて。「うん、飲まない」", sentence: '___', options: ["No, I don't.", "Yes, I don't.", "Yes, I do."], answer: "No, I don't.", full: "No, I don't.", why: "英語は「飲まない」なら No。日本語の「うん」につられて Yes と言わない。" },
      { situation: "仕事から帰ってきた相手に。「おかえり、お疲れさま」", sentence: '___', options: ["Welcome back! How was your day?", "Welcome back! You are tired person.", "Welcome back! Thank you for tired."], answer: "Welcome back! How was your day?", full: "Welcome back! How was your day?", why: "「お疲れさま」は直訳がないので、「今日どうだった？」とねぎらう。" },
      { situation: "初めて会った相手の友達に。「よろしくお願いします」", sentence: '___', options: ["Nice to meet you.", "Please treat me well.", "Please regard me."], answer: "Nice to meet you.", full: "Nice to meet you.", why: "初対面の「よろしく」は Nice to meet you." },
      { situation: "料理が出てきて。「いただきます！」", sentence: '___', options: ["This looks delicious!", "I will receive!", "I humbly receive it!"], answer: "This looks delicious!", full: "This looks delicious!", why: "英語に「いただきます」はない。料理をほめるのが自然。" },
      { situation: "作ってもらった料理を食べ終えて。「ごちそうさま」", sentence: '___', options: ["That was delicious, thank you!", "It was a feast.", "I received a feast."], answer: "That was delicious, thank you!", full: "That was delicious, thank you!", why: "「おいしかった、ありがとう」と気持ちをそのまま言う。" },
      { situation: "出かける相手に。「いってらっしゃい」", sentence: '___', options: ["Have a good day!", "Go and come back!", "Please go."], answer: "Have a good day!", full: "Have a good day!", why: "「いい一日を」と送り出す。夜なら Have a good night! / Have fun!" },
      { situation: "電車で席をゆずってもらって。「すみません（ありがとう）」", sentence: '___', options: ["Thank you so much!", "I'm sorry!", "Excuse me for that!"], answer: "Thank you so much!", full: "Thank you so much!", why: "お礼の「すみません」は Thank you。Sorry だと謝っていることになる。" },
      { situation: "来週の旅行が楽しみ。「楽しみ！」", sentence: '___', options: ["I can't wait!", "It is fun!", "I am enjoying!"], answer: "I can't wait!", full: "I can't wait!", why: "「待ちきれない」と言うのが自然。I'm looking forward to it. も OK。" },
      { situation: "雨で予定が中止。「しょうがないね」", sentence: '___', options: ["Oh well, it happens.", "There is no way of doing.", "It is no ginger."], answer: "Oh well, it happens.", full: "Oh well, it happens.", why: "「まあいいか、よくあること」と考える。It can't be helped. も通じる。" },
      { situation: "お店で「袋いりますか？」と聞かれて。「大丈夫です（いりません）」", sentence: '___', options: ["No, I'm good. Thanks.", "I'm OK.", "Yes, fine."], answer: "No, I'm good. Thanks.", full: "No, I'm good. Thanks.", why: "断るときは No を先に。I'm OK. だけだと「いる・いらない」が伝わりにくい。" }
    ]
  }, {
    id: "think-simple",
    title: "発想④ 日本語をかんたんにしてから訳す",
    short: "発想④ かんたんにしてから訳す",
    intro: "難しい日本語をそのまま英語にしようとすると止まってしまいます。いったん「子どもに説明するくらいかんたんな日本語」に言いかえてから訳すのがコツです。例：「料理が上手」→「いい料理人だ」、「人見知り」→「知らない人の前だと恥ずかしがる」。",
    groups: [
      {
        name: "「〜が上手・苦手」を言いかえる",
        note: "「〜が上手」は「いい〜する人」、「苦手」は「得意じゃない」。",
        forms: [
          { key: "a good cook", kana: "ア グッド クック", kanaNote: '', label: "料理が上手 → She's a good cook.", ja: "料理が上手", nuance: "「いい料理人だ」と考える。Her cooking is skillful.（△）。",
            ex: ["She's a good cook.", "彼女は料理が上手。"], tone: "You're a good singer.（歌がうまいね）" },
          { key: "not good at", kana: "ノット グッド アット", kanaNote: '', label: "〜が苦手 → I'm not good at 〜", ja: "〜は得意じゃない", nuance: "「苦手」は「得意じゃない」に言いかえる。",
            ex: ["I'm not good at cooking.", "料理は苦手なんだ。"], tone: "食べ物の苦手は I don't really like 〜." }
        ]
      },
      {
        name: "言葉ではなく「動き」で言う",
        note: "「迎えに行く」「間に合う」など、日本語の熟語は動きで考える。",
        forms: [
          { key: "pick you up", kana: "ピッキュー アップ", kanaNote: '', label: "迎えに行くよ → I'll pick you up.", ja: "迎えに行くよ", nuance: "車や駅で「拾う」と考える。",
            ex: ["I'll pick you up at the station.", "駅まで迎えに行くよ。"], tone: "I'll come get you.（迎えに行くね）も会話的。" },
          { key: "I made it", kana: "アイ メイド イット", kanaNote: '', label: "間に合った → I made it!", ja: "間に合った・やり遂げた", nuance: "「やり遂げた」と考えて made it。",
            ex: ["I made it!", "間に合った！"], tone: "We made it to the top!（頂上に着いた！）" }
        ]
      }
    ],
    compare: {
      lead: "むずかしい日本語 → かんたんな日本語 → 英語",
      rows: [["人見知り → 知らない人の前だと恥ずかしい", "I'm shy around new people."], ["料理が上手 → いい料理人", "She's a good cook."], ["寝坊した → 寝すぎた", "I overslept."]]
    },
    cautions: ["訳せないときは、いったん日本語をかんたんにする（子どもに言うなら？）。", "熟語や四字熟語は、意味をふつうの言葉に直してから英語にする。", "完璧でなくても、意味が伝われば OK。"],
    quiz: [
      { situation: "マルちゃんの料理を食べて友達に。「彼女、料理上手なんだ」", sentence: '___', options: ["She's a good cook.", "Her cooking is skillful.", "She is cooking well person."], answer: "She's a good cook.", full: "She's a good cook.", why: "「いい料理人だ」と言いかえる。cook は名詞で「料理する人」。" },
      { situation: "「人見知りなんだ」", sentence: '___', options: ["I'm shy around new people.", "I am a person seeing shyness.", "I know people shy."], answer: "I'm shy around new people.", full: "I'm shy around new people.", why: "「知らない人の前だと恥ずかしがる」と言いかえる。" },
      { situation: "「駅まで迎えに行くよ」", sentence: '___', options: ["I'll pick you up at the station.", "I'll go to welcome you at the station.", "I'll greet-go you to the station."], answer: "I'll pick you up at the station.", full: "I'll pick you up at the station.", why: "車や駅で人を「拾う」と考えて pick up。" },
      { situation: "走ってぎりぎり電車に乗れた。「間に合った！」", sentence: '___', options: ["I made it!", "I was in time to it!", "I matched!"], answer: "I made it!", full: "I made it!", why: "「やり遂げた」と考えて I made it!" },
      { situation: "「寝坊しちゃった」", sentence: '___', options: ["I overslept.", "I did late sleeping.", "I slept a bad morning."], answer: "I overslept.", full: "I overslept.", why: "「寝すぎた」と考える。over＋slept。" },
      { situation: "「ちょっと考えさせて」", sentence: '___', options: ["Let me think about it.", "Make me think a little.", "Please let thinking."], answer: "Let me think about it.", full: "Let me think about it.", why: "「考えるのを許して」と考えて Let me 〜。" },
      { situation: "服を着た相手に。「似合ってるね」", sentence: '___', options: ["That looks great on you.", "It is suitable for you.", "You match the clothes."], answer: "That looks great on you.", full: "That looks great on you.", why: "「あなたの上でいい感じに見える」と考える。" },
      { situation: "言葉が出てこないとき。「なんて言えばいいかな」", sentence: '___', options: ["How can I put it?", "What should I say it by word?", "How do I speak it name?"], answer: "How can I put it?", full: "How can I put it?", why: "put＝言葉にする。考える時間をかせぐ定番の言い方。" },
      { situation: "出かける相手に。「気をつけてね」", sentence: '___', options: ["Be careful!", "Attention yourself!", "Please mind."], answer: "Be careful!", full: "Be careful!", why: "「注意深くいてね」と考える。別れぎわなら Take care! も。" },
      { situation: "待ち合わせに遅れて。「遅れてごめん」", sentence: '___', options: ["Sorry I'm late.", "Sorry for being delay.", "Sorry I am delayed person."], answer: "Sorry I'm late.", full: "Sorry I'm late.", why: "「遅れていてごめん」と、今の状態（I'm late）で言う。" }
    ]
  }, {
    id: "think-naru",
    title: "発想⑤「なる」の日本語、「する」の英語",
    short: "発想⑤「なる」→「する」",
    intro: "日本語は「春になった」「引っ越すことになった」のように、自然にそうなった「なる」で言うのが好きです。英語は「誰（何）が何をする」で言う「する」の言語。become をそのまま使うより、「春が来た」「暗くなりつつある（get）」「引っ越す予定だ（進行形）」「今は〜できる（now）」のように言いかえると自然になります。",
    groups: [
      {
        name: "「〜になった」→ 来た・now",
        note: "季節や時間は「来た・ここにある」、できるようになったことは「今は〜」で言う。",
        forms: [
          { key: "Spring is here", kana: "スプリング イズ ヒア", kanaNote: '', label: "春になった → Spring is here!", ja: "春が来た", nuance: "季節が「来た・ここにいる」と考える。Spring has come. も OK。It became spring.（△）",
            ex: ["Spring is here!", "春になったね！"], tone: "Winter is coming.（冬が来る＝寒くなってきた）" },
          { key: "now", kana: "ナウ", kanaNote: '', label: "〜できるようになった → can 〜 now", ja: "今は〜できる", nuance: "「〜ようになった」は now を付けて「今は〜」で言う。became to 〜（×）。",
            ex: ["You can speak Japanese now!", "日本語話せるようになったね！"], tone: "I've started to like natto.（納豆が好きになってきた）" }
        ]
      },
      {
        name: "「〜になってきた」→ get ＋ 形容詞",
        note: "だんだん変わっていく途中は be getting ＋ 形容詞。",
        forms: [
          { key: "getting", kana: "ゲッティング", kanaNote: '', label: "暗くなってきた → It's getting dark.", ja: "〜になってきた", nuance: "変化の途中は getting。become より会話的。",
            ex: ["It's getting dark.", "暗くなってきたね。"], tone: "I'm getting sleepy.（眠くなってきた）／ It's getting cold.（寒くなってきた）" }
        ]
      },
      {
        name: "「〜ことになった」→ 進行形の予定",
        note: "決まった予定は「〜している最中」の形（be ＋ 〜ing）で言う。",
        forms: [
          { key: "I'm moving", kana: "アイム ムーヴィング", kanaNote: '', label: "引っ越すことになった → I'm moving 〜", ja: "〜することになった", nuance: "決まった予定は進行形。It became that 〜（×）。",
            ex: ["I'm moving next month.", "来月引っ越すことになったんだ。"], tone: "We're getting married.（結婚することになった）" }
        ]
      }
    ],
    compare: {
      lead: "「なる」の日本語 → 「する」の英語",
      rows: [["春になった", "Spring is here!（春が来た）"], ["暗くなってきた", "It's getting dark.（get ＋ 形容詞）"], ["引っ越すことになった", "I'm moving next month.（進行形の予定）"], ["話せるようになった", "You can speak Japanese now!（now）"], ["付き合って1年になる", "We've been together for a year.（ずっと〜している）"]]
    },
    cautions: ["「なる」を見たら become で訳す前に、「何が何をする？」と考える。", "become to 〜 という形はない（became to like ×）。", "「〜になってきた」は getting、「〜ことになった」は進行形、「〜ようになった」は now / start to。"],
    quiz: [
      { situation: "暖かくなってきた3月。「春になったね！」", sentence: '___', options: ["Spring is here!", "It became spring!", "Spring became!"], answer: "Spring is here!", full: "Spring is here!", why: "季節は「来た・ここにいる」と考える。Spring has come. も OK。" },
      { situation: "夕方、空を見て。「暗くなってきたね」", sentence: '___', options: ["It's getting dark.", "It is becoming to dark.", "Dark is coming now."], answer: "It's getting dark.", full: "It's getting dark.", why: "だんだん変わる途中は be getting ＋ 形容詞。" },
      { situation: "夜、話していて。「眠くなってきた」", sentence: '___', options: ["I'm getting sleepy.", "I became to sleepy.", "Sleep is coming to me."], answer: "I'm getting sleepy.", full: "I'm getting sleepy.", why: "変化の途中は getting。I'm sleepy now. でも OK。" },
      { situation: "報告。「来月引っ越すことになったんだ」", sentence: '___', options: ["I'm moving next month.", "It became that I move next month.", "I became moving next month."], answer: "I'm moving next month.", full: "I'm moving next month.", why: "決まった予定は進行形（be ＋ 〜ing）で言う。" },
      { situation: "マルちゃんの日本語を聞いて。「日本語話せるようになったね！」", sentence: '___', options: ["You can speak Japanese now!", "You became to speak Japanese!", "Your Japanese became speaking!"], answer: "You can speak Japanese now!", full: "You can speak Japanese now!", why: "「〜ようになった」は now を付けて「今は〜できる」。became to は ×。" },
      { situation: "「納豆、好きになってきた」", sentence: '___', options: ["I've started to like natto.", "I became to like natto.", "Natto became my like."], answer: "I've started to like natto.", full: "I've started to like natto.", why: "「好きになり始めた」と考えて start to。become to は ×。" },
      { situation: "レジで店員さんが。「お会計は3000円になります」", sentence: '___', options: ["That'll be 3,000 yen.", "It becomes 3,000 yen.", "Your bill is becoming 3,000 yen."], answer: "That'll be 3,000 yen.", full: "That'll be 3,000 yen.", why: "「それは3000円でしょう」と will で言う。お店の決まり文句。" },
      { situation: "「付き合って1年になるね」", sentence: '___', options: ["We've been together for a year.", "It becomes one year we are dating.", "Our dating became one year."], answer: "We've been together for a year.", full: "We've been together for a year.", why: "「1年間ずっと一緒にいる」と現在完了で言う。" },
      { situation: "「最近、涼しくなったね」", sentence: '___', options: ["It's cooler now.", "It became cool weather now.", "Cool became today."], answer: "It's cooler now.", full: "It's cooler now.", why: "「今は涼しい」と now で言う。It's gotten cooler. も OK。" },
      { situation: "「私たち、すぐ仲良くなったよね」", sentence: '___', options: ["We got close really fast.", "We became to good friends fast.", "We became good relation fast."], answer: "We got close really fast.", full: "We got close really fast.", why: "「仲良くなる」は get close。We became friends. でも通じる。" }
    ]
  }, {
    id: "think-thing",
    title: "発想⑥ 無生物主語（物や出来事を主語にする）",
    short: "発想⑥ 無生物主語",
    intro: "「〜のおかげで」「〜のせいで」「〜すると」「なぜ〜したの？」のように、原因や理由がある文は、英語ではその「原因（物・出来事）」を主語にすると自然でスッキリします。make（〜させる）・take（連れていく）・remind（思い出させる）・keep（〜のままにする）・bring（連れてくる）・help（助ける）が定番の動詞です。発想①（人を主語に）とは逆向きに見えますが、「原因があるときは原因を主語に」と覚えると使い分けられます。",
    groups: [
      {
        name: "「〜すると・〜のおかげで」→ 物 ＋ 動詞",
        note: "原因を主語にして、make / take / help などでつなぐ。",
        forms: [
          { key: "makes me", kana: "メイクス ミー", kanaNote: '', label: "〜すると…な気持ちになる → 物 makes me 〜", ja: "〜が私を…にする", nuance: "「この写真を見ると幸せになる」→「この写真が私を幸せにする」。",
            ex: ["This photo makes me happy.", "この写真を見ると幸せな気持ちになる。"], tone: "Spicy food makes me sweat.（辛いものを食べると汗が出る）" },
          { key: "takes you to", kana: "テイクス ユー トゥ", kanaNote: '', label: "これに乗れば〜に行ける → 物 takes you to 〜", ja: "〜が…へ連れていく", nuance: "乗り物や道を主語にする。",
            ex: ["This bus takes you to Shibuya.", "このバスに乗れば渋谷に行けるよ。"], tone: "This road takes you to the beach.（この道を行けば海に出るよ）" },
          { key: "reminds me of", kana: "リマインズ ミー オヴ", kanaNote: '', label: "〜を見ると…を思い出す → 物 reminds me of 〜", ja: "〜が…を思い出させる", nuance: "思い出のきっかけを主語に。",
            ex: ["This song reminds me of you.", "この曲を聞くと君を思い出す。"], tone: "This place reminds me of Germany.（ここドイツを思い出すね）" }
        ]
      },
      {
        name: "「なぜ〜したの？」→ What made you 〜? / What brings you 〜?",
        note: "理由を「何があなたを〜させた？」と聞くと、やわらかく自然。",
        forms: [
          { key: "What made you", kana: "ワット メイド ユー", kanaNote: '', label: "なぜ〜したの？ → What made you 〜?", ja: "何がきっかけで〜したの？", nuance: "Why より責める感じが少なく、きっかけに興味がある聞き方。",
            ex: ["What made you want to come to Japan?", "なんで日本に来たいと思ったの？"], tone: "What brings you here?（ここには何しに来たの？）" }
        ]
      }
    ],
    compare: {
      lead: "日本語の「〜すると・〜のせいで」→ 原因が主語",
      rows: [["雨のせいで出かけられなかった", "The rain kept us inside."], ["この曲を聞くと君を思い出す", "This song reminds me of you."], ["このアプリのおかげで勉強が続く", "This app helps me keep studying."], ["なんで日本に来たの？", "What brought you to Japan?"]]
    },
    cautions: ["「〜すると」「〜のおかげで」「〜のせいで」を見たら、原因を主語にできないか考える。", "定番の動詞：make（させる）／take（連れていく）／remind（思い出させる）／keep（〜のままにする）／help（助ける）／bring（連れてくる）。", "理由を聞くとき What made you 〜? は Why 〜? よりやわらかい。"],
    quiz: [
      { situation: "写真を見ながら。「この写真を見ると幸せな気持ちになる」", sentence: '___', options: ["This photo makes me happy.", "When I see this photo, I become happy.", "I am happy by this photo."], answer: "This photo makes me happy.", full: "This photo makes me happy.", why: "原因（写真）を主語にして「写真が私を幸せにする」。直訳でも通じるが、こちらがずっと自然。" },
      { situation: "「このバスに乗れば渋谷に行けるよ」", sentence: '___', options: ["This bus takes you to Shibuya.", "If you ride this bus, you can go Shibuya.", "This bus goes you to Shibuya."], answer: "This bus takes you to Shibuya.", full: "This bus takes you to Shibuya.", why: "乗り物を主語にして take you to 〜（〜へ連れていく）。" },
      { situation: "「この曲を聞くと君を思い出す」", sentence: '___', options: ["This song reminds me of you.", "When I hear this song, I remember you to think.", "This song remembers me you."], answer: "This song reminds me of you.", full: "This song reminds me of you.", why: "remind 人 of 〜＝人に〜を思い出させる。remember は「（自分が）覚えている」で別の語。" },
      { situation: "「なんで日本に来たいと思ったの？」（興味があって）", sentence: '___', options: ["What made you want to come to Japan?", "Why you wanted to come Japan?", "For what reason did you come Japan?"], answer: "What made you want to come to Japan?", full: "What made you want to come to Japan?", why: "「何があなたにそうさせた？」と聞くと、きっかけに興味がある感じになる。" },
      { situation: "雨の日。「雨のせいで一日中家にいたよ」", sentence: '___', options: ["The rain kept us inside all day.", "Because of the rain, we became to stay home.", "Rain made us stay house all day."], answer: "The rain kept us inside all day.", full: "The rain kept us inside all day.", why: "keep 人 inside＝人を中にとどめる。原因（雨）を主語に。" },
      { situation: "「このアプリのおかげで英語の勉強が続いてる」", sentence: '___', options: ["This app helps me keep studying English.", "Thanks to this app, I can continue English study.", "This app makes me continuing English."], answer: "This app helps me keep studying English.", full: "This app helps me keep studying English.", why: "help 人 〜＝人が〜するのを助ける。直訳も通じるが、こちらが短く自然。" },
      { situation: "「辛いものを食べると汗が出る」", sentence: '___', options: ["Spicy food makes me sweat.", "When I eat spicy food, sweat comes out.", "I sweat by spicy food eating."], answer: "Spicy food makes me sweat.", full: "Spicy food makes me sweat.", why: "原因（辛い食べ物）を主語にして make me 〜。" },
      { situation: "駅前で。「ここ、ドイツを思い出す？」", sentence: '___', options: ["Does this place remind you of Germany?", "Do you remember Germany in this place?", "Is this place remembering Germany?"], answer: "Does this place remind you of Germany?", full: "Does this place remind you of Germany?", why: "場所を主語にして remind you of 〜。" },
      { situation: "「5分歩けば駅に着くよ」", sentence: '___', options: ["It's a five-minute walk to the station.", "If you walk five minutes, you arrive station.", "Five minutes walking arrives the station."], answer: "It's a five-minute walk to the station.", full: "It's a five-minute walk to the station.", why: "「駅まで5分の歩き」と、距離を名詞にして言うのが定番。" },
      { situation: "「その話を聞いて安心した」", sentence: '___', options: ["That makes me feel better.", "I heard that and became relief.", "I am relief to hear that story."], answer: "That makes me feel better.", full: "That makes me feel better.", why: "聞いた話（that）を主語にして make me feel better。I'm relieved to hear that. も OK。" }
    ]
  }, {
    id: "think-soft",
    title: "発想⑦ 責めない英語（Why を使わない・I で話す）",
    short: "発想⑦ 責めない言い方",
    intro: "英語の Why didn't you 〜?（なんで〜しなかったの？）や You never 〜（いつも〜しない）は、言い方しだいでかなり責めて聞こえます。①理由は Why ではなく「何かあった？」「何がきっかけ？」で聞く、②「あなたが〜」ではなく「私は〜と感じた」で話す（I メッセージ）、③お願いは提案の形にする。この3つで、同じことでもやわらかく伝わります。",
    groups: [
      {
        name: "Why を使わずに聞く",
        note: "Why didn't you 〜? → Did something come up? / Is everything OK? のように、相手を心配する形で聞く。",
        forms: [
          { key: "Did something come up?", kana: "ディド サムスィング カム アップ", kanaNote: '', label: "なんで来なかったの？ → Did something come up?", ja: "何か急用があったの？", nuance: "come up＝（急な用事が）できる。理由を責めずに聞ける。",
            ex: ["Did something come up?", "何かあった？（急用でもできた？）"], tone: "Is everything OK?（大丈夫？）も便利。" },
          { key: "What makes you say that?", kana: "ワット メイクス ユー セイ ザット", kanaNote: '', label: "なんでそう思うの？ → What makes you say that?", ja: "どうしてそう思うの？", nuance: "Why do you think so? より、相手の考えに興味がある感じ。",
            ex: ["What makes you say that?", "どうしてそう思うの？"], tone: "I'm curious.（ちょっと気になって）を足すとさらにやわらかい。" }
        ]
      },
      {
        name: "「あなたが」ではなく「私は」で話す（I メッセージ）",
        note: "You never 〜 / You always 〜 は責めて聞こえる。I feel 〜 when 〜 で自分の気持ちを伝える。",
        forms: [
          { key: "I feel", kana: "アイ フィール", kanaNote: '', label: "あなたはいつも〜 → I feel 〜 when 〜", ja: "〜のとき、私は…と感じる", nuance: "相手を評価せず、自分の気持ちを伝える。",
            ex: ["I feel a little lonely when we don't talk.", "話せないと、ちょっと寂しいな。"], tone: "You never call me.（いつも電話くれないよね）は責める感じが強い。" },
          { key: "I wish", kana: "アイ ウィッシュ", kanaNote: '', label: "なんで言ってくれなかったの？ → I wish you'd told me.", ja: "言ってくれたらよかったのに", nuance: "過去を責めず「そうだったらよかった」と気持ちで言う。",
            ex: ["I wish you'd told me.", "言ってくれたらよかったのに。"], tone: "Next time, just let me know.（次は教えてね）と未来の話につなげると◎。" }
        ]
      },
      {
        name: "命令・反論を、提案・ひかえめな言い方に",
        note: "You should 〜 / You're wrong → Maybe we could 〜 / I see it a little differently.",
        forms: [
          { key: "Maybe we could", kana: "メイビー ウィー クッド", kanaNote: '', label: "〜しなよ → Maybe we could 〜", ja: "〜してみるのはどう？", nuance: "we を主語にすると「一緒に考えよう」という感じになる。",
            ex: ["Maybe we could try a different place next time.", "次は違うところにしてみようか。"], tone: "How about 〜? / What if we 〜? も提案の定番。" }
        ]
      }
    ],
    compare: {
      lead: "責めて聞こえる → やわらかい",
      rows: [["Why didn't you reply?", "Did you get my message?（メッセージ届いた？）"], ["Why are you late?", "Is everything OK? I was a little worried."], ["You never listen to me.", "I feel like I'm not being heard."], ["You're wrong.", "I see it a little differently."], ["Stop doing that.", "Would you mind not doing that?"]]
    },
    cautions: ["Why didn't you 〜? / Why are you 〜? は、口調しだいで責めて聞こえる。まず「大丈夫？」「何かあった？」と聞く。", "You never 〜 / You always 〜 は使わない。I feel 〜 で自分の気持ちを話す。", "How come 〜? も、never と一緒だと責める感じになる（How come you never call me?）。", "反論は I see it a little differently.（ちょっと違う見方をしてる）のように、ひかえめに。"],
    quiz: [
      { situation: "待ち合わせに相手が来なかった。理由を聞きたい", sentence: '___', options: ["Did something come up?", "Why didn't you come?", "Why you not came?"], answer: "Did something come up?", full: "Did something come up?", why: "Why didn't you come? は責めて聞こえやすい。「何か急用があった？」と心配する形で聞く。" },
      { situation: "メッセージの返事が来ない。確認したい", sentence: '___', options: ["Did you get my message?", "Why didn't you reply?", "Why are you ignoring me?"], answer: "Did you get my message?", full: "Did you get my message?", why: "「返事しない理由」ではなく「届いた？」と聞くと、相手が返しやすい。" },
      { situation: "相手が遅れて来た。最初のひと言", sentence: '___', options: ["Is everything OK? I was a little worried.", "Why are you late?", "You are late again."], answer: "Is everything OK? I was a little worried.", full: "Is everything OK? I was a little worried.", why: "まず相手を心配する言葉を。理由は相手から話してくれることが多い。" },
      { situation: "相手の意見に興味があって。「なんでそう思うの？」", sentence: '___', options: ["What makes you say that?", "Why do you think such a thing?", "Why do you say that?"], answer: "What makes you say that?", full: "What makes you say that?", why: "Why より「何がそう言わせるの？」の方が、責める感じがなく興味が伝わる。" },
      { situation: "大事なことを後から知った。「なんで言ってくれなかったの？」の気持ち", sentence: '___', options: ["I wish you'd told me.", "Why didn't you tell me?", "You should tell me before."], answer: "I wish you'd told me.", full: "I wish you'd told me.", why: "I wish＋過去完了で「言ってくれたらよかったのに」。責めずに気持ちを伝えられる。" },
      { situation: "最近あまり話せていない。「いつも連絡くれないよね」と言いたくなったら", sentence: '___', options: ["I feel a little lonely when we don't talk.", "You never contact me.", "Why do you always not call me?"], answer: "I feel a little lonely when we don't talk.", full: "I feel a little lonely when we don't talk.", why: "You never 〜 は責める感じが強い。I feel 〜（私は〜と感じる）で気持ちだけ伝える。" },
      { situation: "意見が違うとき。「それは違うと思う」", sentence: '___', options: ["I see it a little differently.", "You're wrong.", "Your idea is not correct."], answer: "I see it a little differently.", full: "I see it a little differently.", why: "「ちょっと違う見方をしてる」とひかえめに。I'm not sure I agree. も OK。" },
      { situation: "レストラン選びで。「次は違うお店にしなよ」と言いたい", sentence: '___', options: ["Maybe we could try a different place next time.", "You should choose a different place.", "Change the place next time."], answer: "Maybe we could try a different place next time.", full: "Maybe we could try a different place next time.", why: "we を主語にして提案の形にすると、一緒に決める感じになる。" },
      { situation: "相手のくせが少し気になる。「それやめて」", sentence: '___', options: ["Would you mind not doing that?", "Stop doing that.", "Don't do that, please stop."], answer: "Would you mind not doing that?", full: "Would you mind not doing that?", why: "Would you mind not 〜ing?＝〜しないでもらえる？ かなりていねい。" },
      { situation: "相手が元気がなさそう。「怒ってる？」と聞く代わりに", sentence: '___', options: ["Is something bothering you?", "Are you angry at me?", "Why are you angry?"], answer: "Is something bothering you?", full: "Is something bothering you?", why: "「何か気になってることある？」と聞くと、相手が話しやすい。" }
    ]
  }, {
    id: "think-image",
    title: "発想⑧ 頭に日本語をつけてイメージする（would / could / should / might など）",
    short: "発想⑧ 頭につける日本語",
    intro: "助動詞や時間の型は、文の頭に「決まった日本語」をつけてイメージすると、使う場面がすぐ浮かびます。例：would＝（もし〜なら）私なら〜する、could＝（その気になれば）〜できる、might＝もしかしたら、used to＝昔は。訳すときも話すときも、まず「頭の日本語」を思い浮かべて、合う型を選びます。",
    groups: [
      {
        name: "助動詞：頭につける日本語",
        note: "would と could の違いは「する（選択）」か「できる（可能）」か。",
        forms: [
          { key: "would", kana: "ウッド", kanaNote: '', label: "would ＝（もし〜なら）私なら〜する／私としては〜かな", ja: "私なら〜する・私としては〜かな", nuance: "①自分の選択：私なら〜する。②意見をやわらげる：私としては〜かな。I would say ～ / I would think ～ / I'd prefer ～ がこの形。",
            ex: ["I would say it's about 30 minutes.", "私としては、30分くらいかな。"], tone: "If I were you, I would stay home.（私があなたなら家にいるかな）＝①。I'd say it's fine.（私としては大丈夫だと思う）＝②。" },
          { key: "could", kana: "クッド", kanaNote: '', label: "could ＝（その気になれば）〜できる・〜するのもアリ", ja: "〜できる・〜するのもアリ", nuance: "選択肢や提案を出す。命令っぽくならない。",
            ex: ["We could go to a cafe.", "カフェに行くのもアリだね。"], tone: "I could pick you up.（迎えに行けるよ）" },
          { key: "should", kana: "シュッド", kanaNote: '', label: "should ＝（私の考えでは）〜した方がいい", ja: "〜した方がいい", nuance: "おすすめ・アドバイス。must より軽い。",
            ex: ["You should try the ramen here.", "ここのラーメン、食べてみた方がいいよ。"], tone: "We should ～ ＝「〜しようよ」の誘いにもなる。" },
          { key: "might", kana: "マイト", kanaNote: '', label: "might ＝ もしかしたら〜かも", ja: "もしかしたら〜かも", nuance: "自信がないとき。may より会話的。",
            ex: ["I might be a little late.", "もしかしたら少し遅れるかも。"], tone: "It might rain.（雨降るかも）" },
          { key: "must", kana: "マスト", kanaNote: '', label: "must ＝ きっと〜に違いない", ja: "きっと〜だ", nuance: "会話では「〜しなければ」より「きっと〜だ」の推測でよく使う。",
            ex: ["You must be tired.", "きっと疲れてるよね。"], tone: "「〜しなきゃ」は have to が会話的。" }
        ]
      },
      {
        name: "時間の型：頭につける日本語",
        note: "「いつの話か」を頭の日本語で決める。",
        forms: [
          { key: "used to", kana: "ユーストゥ", kanaNote: '', label: "used to ＝ 昔は〜していた（今はしていない）", ja: "昔は〜していた", nuance: "今とのちがいを言う。",
            ex: ["I used to play soccer.", "昔はサッカーしてたんだ。"], tone: "be used to ～ing（〜に慣れている）とは別。" },
          { key: "going to", kana: "ゴナ", kanaNote: '', label: "be going to ＝（もう決めてる）〜するつもり", ja: "〜するつもり", nuance: "前から決めていた予定。",
            ex: ["I'm going to visit my parents this weekend.", "今週末は実家に帰るつもり。"], tone: "話すときは gonna と聞こえる。" },
          { key: "I'll", kana: "アイル", kanaNote: '', label: "will（I'll）＝（今決めた）じゃあ〜するね", ja: "じゃあ〜するね", nuance: "その場で決めたこと・申し出。",
            ex: ["I'll get the check.", "じゃあ、お会計は私が。"], tone: "「今決めた」なら I'll、「前から決めてた」なら I'm going to。" },
          { key: "have been", kana: "ハヴ ビン", kanaNote: '', label: "have been ～ing ＝ （前から今まで）ずっと〜している", ja: "ずっと〜している", nuance: "今も続いていること。",
            ex: ["I've been studying English for five years.", "英語を5年ずっと勉強してる。"], tone: "for ～（〜の間）/ since ～（〜から）と一緒に。" }
        ]
      },
      {
        name: "気持ちの型：頭につける日本語",
        note: "「願い」「たとえ」「どっちかというと」を型で言う。",
        forms: [
          { key: "I wish", kana: "アイ ウィッシュ", kanaNote: '', label: "I wish ＋過去形 ＝（無理だけど）〜だったらなあ", ja: "〜だったらなあ", nuance: "現実とちがうことを願う。",
            ex: ["I wish I could see you today.", "今日会えたらなあ。"], tone: "I hope ＝（ありえる）〜だといいな。" },
          { key: "I hope", kana: "アイ ホウプ", kanaNote: '', label: "I hope ＝（ありえる）〜だといいな", ja: "〜だといいな", nuance: "これから起こりうることを願う。",
            ex: ["I hope your audition goes well.", "オーディションうまくいくといいね。"], tone: "I wish your audition goes well.（×）" },
          { key: "I'd rather", kana: "アイド ラザー", kanaNote: '', label: "I'd rather ＝ どっちかというと〜したい", ja: "どっちかというと〜したい", nuance: "好みをやわらかく言う。",
            ex: ["I'd rather stay in tonight.", "今夜はどっちかというと家にいたいな。"], tone: "I'd rather not.（できれば遠慮したい）" },
          { key: "even if", kana: "イーヴン イフ", kanaNote: '', label: "even if ＝ たとえ〜でも", ja: "たとえ〜でも", nuance: "if（もし〜なら）より強い気持ち。",
            ex: ["Even if it rains, let's go.", "たとえ雨でも行こう。"], tone: "Even if you're busy, I'll wait.（忙しくても待つよ）" }
        ]
      },
      {
        name: "提案の強さ：must → should → would / could",
        note: "同じ「すすめる」でも強さがちがう。気遣いの場面では would / could がやわらかい。",
        forms: [
          { key: "must", kana: "マスト", kanaNote: '', label: "must ＝（強い）〜しなきゃだめ", ja: "〜しなきゃだめ", nuance: "命令に近い強さ。体調や安全など、本当に必要なときだけ。",
            ex: ["You must take vitamin A.", "ビタミンA摂らなきゃだめだよ。"], tone: "気遣いの場面では強すぎることが多い。" },
          { key: "should", kana: "シュッド", kanaNote: '', label: "should ＝（中くらい）〜した方がいいよ", ja: "〜した方がいいよ", nuance: "ふつうのアドバイス。",
            ex: ["You should take vitamin A.", "ビタミンA摂った方がいいよ。"], tone: "親しい相手ならよく使う。" },
          { key: "would help", kana: "ウッド", kanaNote: '', label: "would ＝（やわらかい）〜したら…になると思うよ（結果を言う）", ja: "〜したらいいと思うよ", nuance: "「もし〜したら、こうなる」と結果を伝えて、結果的に提案になる。相手が選べる余地が残る。",
            ex: ["Some vitamin A would help.", "ビタミンAを少し摂ったら、役立つと思うよ。"], tone: "主語に「もし〜したら」が隠れている：A hot bath would help.（お風呂に入ったら楽になると思うよ）" },
          { key: "could", kana: "クッド", kanaNote: '', label: "could ＝（やわらかい）〜するのもアリだよ（選択肢を出す）", ja: "〜するのもアリだよ", nuance: "「こういう方法もある」と選択肢を出す。",
            ex: ["You could try vitamin A.", "ビタミンAを試すのもアリだよ。"], tone: "would は「やったらこうなる」、could は「こういう手もある」。" }
        ]
      }
    ],
    compare: {
      lead: "頭につける日本語の早見表",
      rows: [["would", "（もし〜なら）私なら〜する／私としては〜かな"], ["could", "（その気になれば）〜できる・〜するのもアリ"], ["should", "〜した方がいい"], ["might", "もしかしたら〜かも"], ["must", "きっと〜だ"], ["used to", "昔は〜していた"], ["be going to / I'll", "（決めてた）〜するつもり ／（今決めた）じゃあ〜するね"], ["I wish / I hope", "（無理だけど）〜だったらなあ ／（ありえる）〜だといいな"]]
    },
    cautions: ["迷ったら、まず頭の日本語を思い浮かべてから型を選ぶ。", "would は「する」、could は「できる」。提案するなら could。", "I wish は無理なこと、I hope はこれから起こりうること。", "「〜しなきゃ」は must より have to が会話的。"],
    quiz: [
      { situation: "（もし私があなたなら）私なら家で休むかな。", sentence: "If I were you, I ___ rest at home.", options: ["would", "could", "might", "used to"], answer: "would", full: "If I were you, I would rest at home.", why: "「私なら〜する」は would。自分の選択を言う。" },
      { situation: "疲れてるなら、今日は早めに切り上げるのもアリだよ。", sentence: "We ___ call it an early night.", options: ["could", "would", "must", "used to"], answer: "could", full: "We could call it an early night.", why: "「〜するのもアリ」と選択肢を出すのは could。would だと提案に聞こえない。" },
      { situation: "ここのラーメン、食べてみた方がいいよ。", sentence: "You ___ try the ramen here.", options: ["should", "would", "might", "used to"], answer: "should", full: "You should try the ramen here.", why: "「〜した方がいい」は should。" },
      { situation: "もしかしたら少し遅れるかも。", sentence: "I ___ be a little late.", options: ["might", "must", "should", "would"], answer: "might", full: "I might be a little late.", why: "「もしかしたら」は might。" },
      { situation: "（一日中働いて）きっと疲れてるよね。", sentence: "You ___ be tired.", options: ["must", "might", "should", "could"], answer: "must", full: "You must be tired.", why: "「きっと〜だ」と強く推測するのは must。" },
      { situation: "昔はサッカーしてたんだ。", sentence: "I ___ play soccer.", options: ["used to", "would", "am used to", "should"], answer: "used to", full: "I used to play soccer.", why: "「昔は〜していた（今はしてない）」は used to。" },
      { situation: "今週末は実家に帰るつもり。（前から決めてた）", sentence: "I'm ___ visit my parents this weekend.", options: ["going to", "will", "would", "used to"], answer: "going to", full: "I'm going to visit my parents this weekend.", why: "前から決めていた予定は be going to。" },
      { situation: "（会計の紙を見て、その場で）じゃあ、お会計は私が。", sentence: "___ get the check.", options: ["I'll", "I'm going to", "I would", "I used to"], answer: "I'll", full: "I'll get the check.", why: "その場で決めたことは will（I'll）。" },
      { situation: "今日会えたらなあ。（でも会えない）", sentence: "I ___ I could see you today.", options: ["wish", "hope", "would", "might"], answer: "wish", full: "I wish I could see you today.", why: "無理なことを願うのは I wish ＋過去形（could）。" },
      { situation: "オーディションうまくいくといいね。", sentence: "I ___ your audition goes well.", options: ["hope", "wish", "would", "must"], answer: "hope", full: "I hope your audition goes well.", why: "これから起こりうることを願うのは I hope。" },
      { situation: "今夜はどっちかというと家にいたいな。", sentence: "I'd ___ stay in tonight.", options: ["rather", "better", "like", "prefer"], answer: "rather", full: "I'd rather stay in tonight.", why: "I'd rather ＝どっちかというと〜したい。I'd better は「〜した方がいい（しないとまずい）」で別の意味。" },
      { situation: "たとえ雨でも行こう。", sentence: "___ it rains, let's go.", options: ["Even if", "If only", "Even", "As if"], answer: "Even if", full: "Even if it rains, let's go.", why: "「たとえ〜でも」は even if。" },
      { situation: "疲れてる相手に、やわらかく。「お風呂に入ったら楽になると思うよ」", sentence: "A hot bath ___ help.", options: ["would", "must", "should", "used to"], answer: "would", full: "A hot bath would help.", why: "「（入ったら）楽になると思う」と結果を言うやわらかい提案は would。" },
      { situation: "「（方法の一つとして）ビタミンAを試すのもアリだよ」", sentence: "You ___ try vitamin A.", options: ["could", "must", "would", "used to"], answer: "could", full: "You could try vitamin A.", why: "選択肢を出すやわらかい提案は could。" },
      { situation: "ふつうのアドバイス。「早く寝た方がいいよ」", sentence: "You ___ go to bed early.", options: ["should", "must", "would", "used to"], answer: "should", full: "You should go to bed early.", why: "中くらいの強さのアドバイスは should。" },
      { situation: "「ちょっと寝たらいいと思うよ」（やわらかく）", sentence: "Some sleep ___ be good for you.", options: ["would", "must", "used to", "might"], answer: "would", full: "Some sleep would be good for you.", why: "主語に「もし少し寝たら」が隠れている would。" }
    ]
  }, {
    id: "would-distance",
    title: "would は「現実から一歩引いた、頭の中の想像」（want との違い）",
    short: "would＝頭の中の想像（want との違い）",
    intro: "want は「今すぐ・本当に〜したい」という現実の気持ち。would は「現実から一歩引いて、頭の中で想像している」気持ち（もし状況が許せば〜するんだけどね）。この「一歩引く」距離感があるから、would like to はていねいになり、I'd love to ～, but ... はやわらかい断りになり、It would be nice to ～ は夢や想像を話す形になる。could も同じで、「その気になればできる」という距離のある「できる」。迷ったら「本当に今やる？（want / will）」「頭の中で思い描いてる？（would / could）」で選ぶ。",
    groups: [
      {
        name: "want（現実）と would / could（頭の中の想像）",
        note: "would / could は「もし状況が許せば」「頭の中で思い描くと」という、現実との距離をふくむ。",
        forms: [
          { key: "want to", kana: "ウォントゥ", kanaNote: '', label: "I want to ～! ＝ （今すぐ・本当に）〜したい！", ja: "〜したい！（現実）", nuance: "まっすぐな気持ち。「よし、やろう」とそのまま行動につながる。",
            ex: ["I want to see the Christmas lights!", "イルミネーション見たい！（見に行こう！）"], tone: "続く言葉のイメージ：Let's go!（行こう！）" },
          { key: "I'd love to", kana: "アイド ラヴ トゥ", kanaNote: '', label: "I'd love to ～, but ... ＝ （気持ちはあるけど）〜したいんだけどね", ja: "〜したいんだけど…（一歩引く）", nuance: "would＝頭の中の想像。「もし状況が許せば」の距離感があるので、断るときもやわらかい。",
            ex: ["I'd love to go, but I have work tomorrow.", "行きたいんだけど、明日仕事なんだ。"], tone: "I want to go, but ... より、相手の誘いを大事にしている感じが出る。" },
          { key: "I'd like to", kana: "アイド ライク トゥ", kanaNote: '', label: "I'd like to ～ ＝ （もしよければ）〜したいです", ja: "〜したいです（ていねい）", nuance: "一歩引いた分だけ、大人のていねいさになる。I want to だと少し子どもっぽく直接的。",
            ex: ["I'd like to hear your story.", "あなたの話を聞いてみたいな。"], tone: "お店：I'd like the oden set.（おでんセットをください）" },
          { key: "It would be nice", kana: "イットゥッド ビー ナイス", kanaNote: '', label: "It would be nice to ～ ＝ （想像すると）〜できたら素敵だろうな", ja: "〜できたら素敵だろうな（想像）", nuance: "まだ決まっていない未来を、頭の中で思い描いて言う。誘いの前ふりにもなる。",
            ex: ["It would be nice to go to Germany together someday.", "いつか一緒にドイツに行けたら素敵だろうな。"], tone: "It'd be fun to ～.（〜したら楽しそう）も同じ形。" },
          { key: "If I were you", kana: "イフ アイ ワー ユー", kanaNote: '', label: "If I were you, I'd ～ ＝ （想像の中で）俺だったら〜するかな", ja: "俺だったら〜かな（想像の中の自分）", nuance: "「あなたの立場の自分」を頭の中で想像してから言う。if がなくても I would ～ だけで同じ気持ちが出る。",
            ex: ["If I were you, I'd take a break.", "俺だったら、ちょっと休むかな。"], tone: "I'd say ～.（俺としては〜かな）も同じ「一歩引いた意見」。" },
          { key: "could", kana: "クッド", kanaNote: '', label: "I could ～ ＝ （その気になれば）〜できるよ", ja: "〜できるよ（できなくはない）", nuance: "can は「できる」と言い切り。could は「もし必要なら」の距離があるので、押しつけない申し出になる。",
            ex: ["I could pick you up at the station.", "よかったら駅まで迎えに行けるよ。"], tone: "We could ～.（〜するのもアリだね）も同じ。" }
        ]
      }
    ],
    compare: {
      lead: "友だちに「一緒に走ろうよ！」と誘われたら",
      rows: [["I want to run!", "走る気満々！ → Let's go!（行こう！）"], ["I would run, but ...", "気持ちはあるけど… → but I don't have my shoes.（でも靴がないんだよね）"], ["I'd like to run.", "（もしよければ）走りたいです。ていねい"], ["I could run.", "（その気になれば）走れるよ。できなくはない"]]
    },
    cautions: ["本当に今すぐやる気なら want to / will、頭の中で思い描いているなら would / could。", "I'd love to ～, but ... は、誘いを大事にしながら断れる便利な型。", "I want to は子どもっぽく直接的に聞こえることがある。お願い・注文は I'd like ～。", "could は「その気になればできる」。can より押しつけない申し出・提案になる。", "would / could の短縮形は 'd（I'd）。I'd は I had のこともあるので、すぐ後ろの語で見分ける（動詞の原形なら would）。"],
    quiz: [
      { situation: "一緒に走ろうよ！と誘われて、走る気満々で。", sentence: "I ___ run! Let's go!", options: ["want to", "would", "could", "'d like to"], answer: "want to", full: "I want to run! Let's go!", why: "やる気満々で今すぐ行動するなら want to（現実）。" },
      { situation: "走る気持ちはあるけど、靴を持ってない…。", sentence: "I ___ run, but I don't have my shoes.", options: ["would", "want to", "must", "will"], answer: "would", full: "I would run, but I don't have my shoes.", why: "「気持ちはあるけど…」と一歩引くのは would。but のあとに理由が続く。" },
      { situation: "行きたいんだけど、明日仕事なんだ。（やわらかく断る）", sentence: "I ___ love to go, but I have work tomorrow.", options: ["would", "will", "want to", "can"], answer: "would", full: "I would love to go, but I have work tomorrow.", why: "I'd love to ～, but ...（＝I would love to）で「気持ちはあるけど…」。会話では I'd と短く言う。" },
      { situation: "あなたの話を聞いてみたいな。（ていねいに）", sentence: "I ___ to hear your story.", options: ["'d like", "want", "like", "'ll like"], answer: "'d like", full: "I'd like to hear your story.", why: "I'd like to は一歩引いたていねいな「〜したい」。I want to だと直接的すぎる。" },
      { situation: "いつか一緒にドイツに行けたら素敵だろうな。", sentence: "It ___ be nice to go to Germany together someday.", options: ["would", "will", "must", "should"], answer: "would", full: "It would be nice to go to Germany together someday.", why: "まだ決まっていない未来を想像して言うのは would。" },
      { situation: "俺だったら、ちょっと休むかな。", sentence: "If I were you, I ___ take a break.", options: ["'d", "'ll", "want to", "can"], answer: "'d", full: "If I were you, I'd take a break.", why: "想像の中の自分（If I were you）なので would（'d）。" },
      { situation: "よかったら駅まで迎えに行けるよ。（押しつけずに）", sentence: "I ___ pick you up at the station.", options: ["could", "can't", "would", "must"], answer: "could", full: "I could pick you up at the station.", why: "「もし必要なら、できるよ」と距離を置いた申し出は could。" },
      { situation: "今すぐイルミネーション見たい！見に行こう！", sentence: "I ___ see the Christmas lights! Let's go!", options: ["want to", "would", "'d like to", "could"], answer: "want to", full: "I want to see the Christmas lights! Let's go!", why: "「今すぐ・本当に」のまっすぐな気持ちは want to。Let's go! につながる。" }
    ]
  }, {
    id: 'even',
    title: 'even の使い方：〜でさえ・そもそも・さらに・たとえ〜でも',
    short: 'even（でさえ・そもそも・さらに）',
    intro: 'even のイメージは「予想を超えたところを指す」。「まさかそこまで」という気持ちで、すぐ後ろの言葉を強めます。強めたい言葉のすぐ前に置くのが基本。使い方は大きく4つ：①〜でさえ・〜まで、②疑問・否定で「そもそも」「〜すら」、③比較級の前で「さらに」、④even if / even though（たとえ〜でも／〜なのに）。',
    groups: [
      {
        name: '① 〜でさえ・〜まで',
        note: '「普通はそうじゃなさそうなものまで」。強めたい言葉（人・もの・時）のすぐ前に置く。',
        forms: [
          { key: 'even my', kana: 'イーヴン', kanaNote: '', label: 'even ＋ 人・もの（〜でさえ）', ja: '〜でさえ・〜まで', nuance: '予想外の人やものを指して「そこまで」と驚きを足す。',
            ex: ['Even my mom knows that song.', '母でさえその曲知ってるよ。'], tone: 'even は強めたい言葉の前：my even mom（×）。' },
          { key: 'even on', kana: 'イーヴン オン', kanaNote: '', label: 'even ＋ 時・場所（〜でさえ）', ja: '〜でも・〜でさえ', nuance: 'even on weekends / even in winter のように、時や場所の言葉の前にも置ける。',
            ex: ['She studies even on weekends.', '彼女は週末でさえ勉強してる。'], tone: '「〜なのに」の驚きが入る。' }
        ]
      },
      {
        name: '② 疑問・否定で「そもそも」「〜すら」',
        note: '一段手前まで戻って問い直す・「それすら」と強める。動詞の前に置く。',
        forms: [
          { key: 'should i even', kana: 'シュド アイ イーヴン', kanaNote: '', label: '疑問文の even（そもそも〜？）', ja: 'そもそも〜なの？', nuance: '話の前提そのものを問い直す。in the first place と一緒に使うと「そもそも」がさらに強まる。',
            ex: ['Should I even tell her?', 'そもそも彼女に言うべきなのかな？'], tone: '言い方しだいで「〜なんてするの？」と責める感じにもなるので、相手に聞くときはやわらかい声で。' },
          { key: "didn't even", kana: 'ディドゥント イーヴン', kanaNote: '', label: "否定文の even（〜すらしなかった）", ja: '〜すらない・〜さえしなかった', nuance: "don't / didn't / can't のすぐ後ろ、動詞の前に置く。",
            ex: ["I didn't even know that.", 'それすら知らなかった。'], tone: "I can't even ～.（〜すらできない）は感情が高ぶったときの決まり文句にも。" }
        ]
      },
      {
        name: '③ 比較級の前で「さらに・もっと」',
        note: 'even ＋ 比較級＝「（もともと〜だけど）さらに〜」。much ＋ 比較級に近いが、「すでに〜なのに」の気持ちが入る。',
        forms: [
          { key: 'even better', kana: 'イーヴン ベター', kanaNote: '', label: 'even ＋ 比較級（さらに〜）', ja: 'さらに〜・もっと〜', nuance: '前のものもすでに良い（寒い）ことを前提に「それ以上」。',
            ex: ['It was even better than I expected.', '思ってたよりさらによかった。'], tone: 'even more ＋ 形容詞 も OK（even more beautiful）。' }
        ]
      },
      {
        name: '④ even if / even though',
        note: 'even if＝「たとえ〜でも」（まだ起きていない・仮の話）、even though＝「〜なのに」（本当に起きていること）。',
        forms: [
          { key: 'even if', kana: 'イーヴン イフ', kanaNote: '', label: 'even if（たとえ〜でも）', ja: 'たとえ〜でも', nuance: 'そうなるかわからないことを仮に置いて「それでも」。',
            ex: ["Even if it rains, let's go.", 'たとえ雨でも行こう。'], tone: '中は現在形（Even if it will rain は ×）。' },
          { key: 'even though', kana: 'イーヴン ゾウ', kanaNote: '', label: 'even though（〜なのに）', ja: '〜なのに・〜だけど', nuance: '本当にそうなっていることについて「それなのに」。although より気持ちが強い。',
            ex: ['Thank you for coming, even though you were busy.', '忙しかったのに来てくれてありがとう。'], tone: 'お礼の文で「忙しいのに」を足すと気遣いが伝わる。' }
        ]
      }
    ],
    compare: {
      lead: '例：even を置く場所で強める言葉が変わる',
      rows: [
        ['Even my mom knows.', '母でさえ知ってる。（my mom を強める）'],
        ["I didn't even know.", '知りすらしなかった。（know を強める）'],
        ['Should I even ask?', 'そもそも聞くべき？（ask すること自体を問い直す）'],
        ["It's even colder in Sendai.", '仙台はさらに寒い。（colder を強める）'],
        ['Even if you are busy, call me.', 'たとえ忙しくても電話してね。（仮の話）']
      ]
    },
    cautions: [
      'even は強めたい言葉のすぐ前に置く。',
      '否定文では not の後ろ、動詞の前：I didn\'t even know.（I even didn\'t know は不自然）。',
      'even if の中は現在形。未来のことでも will は使わない。',
      'even if（仮の話）と even though（実際の話）を区別する。',
      '「そもそも」は even だけでも言えるし、in the first place を足すとさらに強い。'
    ],
    quiz: [
      { situation: '母でさえその曲知ってるよ。', sentence: '___ my mom knows that song.', options: ['Even', 'Ever', 'Also', 'Still'], answer: 'Even', full: 'Even my mom knows that song.', why: '「〜でさえ」は強めたい言葉（my mom）の前に even。' },
      { situation: 'それすら知らなかった。', sentence: "I didn't ___ know that.", options: ['even', 'ever', 'also', 'still'], answer: 'even', full: "I didn't even know that.", why: '否定文の「〜すら」は didn\'t の後ろ・動詞の前に even。' },
      { situation: 'そもそも彼女に言うべきなのかな？', sentence: 'Should I ___ tell her?', options: ['even', 'ever', 'yet', 'already'], answer: 'even', full: 'Should I even tell her?', why: '前提を問い直す「そもそも」は疑問文の even。' },
      { situation: '思ってたよりさらによかった。', sentence: 'It was ___ better than I expected.', options: ['even', 'very', 'more', 'so'], answer: 'even', full: 'It was even better than I expected.', why: '比較級（better）を強める「さらに」は even。very better は ×。' },
      { situation: '仙台は東京よりさらに寒いよ。', sentence: "It's ___ colder in Sendai.", options: ['even', 'very', 'too', 'such'], answer: 'even', full: "It's even colder in Sendai.", why: 'colder（比較級）の前は even / much。very は使えない。' },
      { situation: 'たとえ雨でも行こう。', sentence: "___ it rains, let's go.", options: ['Even if', 'Even though', 'Even', 'If even'], answer: 'Even if', full: "Even if it rains, let's go.", why: 'まだわからない仮の話は even if。' },
      { situation: '疲れてたのに走りに行った。', sentence: '___ I was tired, I went running.', options: ['Even though', 'Even if', 'Even', 'So'], answer: 'Even though', full: 'Even though I was tired, I went running.', why: '実際に疲れていたので even though（〜なのに）。' },
      { situation: '忙しかったのに来てくれてありがとう。', sentence: 'Thank you for coming, ___ you were busy.', options: ['even though', 'even if', 'even', 'so'], answer: 'even though', full: 'Thank you for coming, even though you were busy.', why: '本当に忙しかったことに対する「〜なのに」は even though。' },
      { situation: 'もう疲れすぎて、何もできない。', sentence: "I'm so tired, I can't ___ think.", options: ['even', 'ever', 'yet', 'still'], answer: 'even', full: "I'm so tired, I can't even think.", why: "can't の後ろ・動詞の前に even で「〜すらできない」。" },
      { situation: '彼女は週末でさえ勉強してる。', sentence: 'She studies ___ on weekends.', options: ['even', 'ever', 'yet', 'just'], answer: 'even', full: 'She studies even on weekends.', why: '時の言葉（on weekends）の前に even で「〜でさえ」。' }
    ]
  }, {
    id: 'expected-supposed',
    title: '〜するのが当然・〜することになってる：be expected to / be supposed to',
    short: '「〜するのが当然」（be expected to / be supposed to）',
    intro: 'どちらも「〜することになっている」ですが、出どころがちがいます。be expected to は「周りの人がそう期待している（当然と思われている）」。不満や疑問を言うときによく使います（Why am I always expected to pay?）。be supposed to は「決まり・予定・約束でそうなっている」。「本当は〜のはずなのに」という気持ちもよく乗ります。',
    groups: [
      {
        name: '① be expected to（〜するのが当然と思われている）',
        note: '「周りから期待されている」→「当たり前・前提になっている」。主語は期待される人。',
        forms: [
          { key: 'be expected to', kana: 'イクスペクティッド トゥ', kanaNote: '', label: '主語 ＋ be expected to ＋ 動詞', ja: '〜するのが当然とされている', nuance: '周りの期待・暗黙のルール。自分のことに使うと「当たり前みたいにされてる」という不満が出やすい。',
            ex: ["I'm expected to work overtime every day.", '毎日残業するのが当たり前みたいになってる。'], tone: 'You are expected to arrive on time.（時間通りに来るのが当然とされている）は、ルールの説明。' },
          { key: 'Why am I always expected to', kana: '', kanaNote: '', label: 'Why am I always expected to ～?', ja: 'なんでいつも私が〜するのが当然なの？', nuance: '疑問の形で不満をやわらかく出す。always を入れると「毎回」の気持ちが強まる。',
            ex: ['Why am I always expected to pay?', 'なんでいつも私が払うのが当然みたいになってるの？'], tone: '言い方しだいで強く聞こえる。冗談っぽく言うか、I feel like ～ をつけるとやわらかい。' }
        ]
      },
      {
        name: '② be supposed to（決まり・予定で〜することになっている）',
        note: '「本来はそうなっている」。予定・決まり・人から聞いた話に使う。',
        forms: [
          { key: 'be supposed to', kana: 'サポウズド トゥ', kanaNote: 'd はほぼ聞こえず「サポウストゥ」', label: '主語 ＋ be supposed to ＋ 動詞', ja: '〜することになっている／〜のはず', nuance: '決まり・予定。過去形 was supposed to は「〜するはずだった（のにしなかった）」。',
            ex: ["We're not supposed to walk in late.", '遅れて入っちゃいけないことになってる。'], tone: "I was supposed to call you yesterday. Sorry!（昨日電話するはずだったのに、ごめん）" },
          { key: 'is supposed to be', kana: '', kanaNote: '', label: 'be supposed to be ＋ 形容詞', ja: '〜だと言われている', nuance: '人から聞いた評判。「〜らしいよ」に近い。',
            ex: ['This restaurant is supposed to be the best in town.', 'このお店、町でいちばんらしいよ。'], tone: "It's supposed to rain tomorrow.（明日は雨らしい）も同じ使い方。" }
        ]
      }
    ],
    compare: {
      lead: '例：「（私が）払うことになってる」',
      rows: [
        ["I'm expected to pay.", '私が払うのが当然と思われてる。（周りの期待・不満が出やすい）'],
        ["I'm supposed to pay.", '私が払うことになってる。（約束・決まり）'],
        ['Why am I always expected to pay?', 'なんでいつも私が払う前提なの？'],
        ['You could have at least offered to split the bill!', 'せめて割り勘にしようって言ってくれてもよかったのに！'],
        ["Let's split the bill.", '割り勘にしよう。']
      ]
    },
    cautions: [
      'be expected to は受け身の形。I expect to ～ は「私は〜するつもり・予定」で意味がちがう。',
      'be supposed to の d はほぼ聞こえない：「サポウストゥ」。聞き取りで注意。',
      'Why am I always expected to ～? は不満がはっきり出る。相手に言うときは笑顔や I feel like をつけるとやわらかい。'
    ],
    quiz: [
      { situation: '「なんでいつも私が払うのが当然なの？」', sentence: 'Why am I always ___ to pay?', options: ['expected', 'expecting', 'expect', 'supposing'], answer: 'expected', full: 'Why am I always expected to pay?', why: '「期待される」側なので受け身 be expected to。' },
      { situation: '「明日は雨らしいよ」', sentence: "It's ___ to rain tomorrow.", options: ['supposed', 'expected me', 'suppose', 'supposing'], answer: 'supposed', full: "It's supposed to rain tomorrow.", why: '聞いた話・予報は be supposed to。' },
      { situation: '「昨日電話するはずだったのに、ごめん」', sentence: 'I ___ supposed to call you yesterday.', options: ['was', 'am', 'were', 'have'], answer: 'was', full: 'I was supposed to call you yesterday.', why: 'was supposed to ＝〜するはずだった（のにしなかった）。' },
      { situation: '「せめて割り勘にしようって言ってくれてもよかったのに！」', sentence: 'You could have at least ___ to split the bill!', options: ['offered', 'offer', 'offering', 'to offer'], answer: 'offered', full: 'You could have at least offered to split the bill!', why: 'could have ＋ 過去分詞で「〜してくれてもよかったのに」。' }
    ]
  }, {
    id: 'how-adj',
    title: 'どれくらい〜？：How ＋形容詞・副詞',
    short: '「どれくらい〜？」（How much / many / long / often / far / well）',
    intro: '日本語の「どれくらい」は1つですが、英語は「何がどれくらいか」で How のあとの語が変わります。量なら much、数なら many、時間なら long、回数なら often、距離なら far、上手さなら well。How と形容詞・副詞をくっつけて、2語で1つの疑問詞として覚えると言いやすくなります。',
    groups: [
      {
        name: '① 量・数・値段',
        note: '数えられないもの（知識・お金・時間・水）は much、数えられるもの（人・国・回数）は many。',
        forms: [
          { key: 'How much', kana: 'ハウ マッチ', kanaNote: '', label: 'How much ＋ 疑問文?', ja: 'どれくらい（量）？／いくら？', nuance: '知識の量、値段、時間の量など。',
            ex: ['How much do you know about Japanese culture?', '日本の文化について、どれくらい知ってる？'], tone: 'How much is this?（これはいくら？）' },
          { key: 'How many', kana: 'ハウ メニィ', kanaNote: '', label: 'How many ＋ 名詞の複数形 ～?', ja: 'いくつ・何人・何回？', nuance: 'many のすぐ後ろに数えたいものを置く。',
            ex: ['How many languages do you speak?', '何か国語話せる？'], tone: 'How many people are coming?（何人来る？）' }
        ]
      },
      {
        name: '② 時間・回数・距離',
        note: '「どれくらいかかる・続いてる」は long、「どれくらいよく」は often、「どれくらい遠い」は far。',
        forms: [
          { key: 'How long', kana: 'ハウ ロング', kanaNote: '', label: 'How long ～?', ja: 'どれくらいの時間・長さ？', nuance: 'かかる時間（does it take）、続いている期間（have you ～）。',
            ex: ['How long does it take to get there?', 'そこまでどれくらいかかる？'], tone: 'How long have you lived in Japan?（日本に住んでどれくらい？）' },
          { key: 'How often', kana: 'ハウ オーフン', kanaNote: '', label: 'How often do you ～?', ja: 'どれくらいの頻度で？', nuance: '習慣を聞く。答えは every day / once a week。',
            ex: ['How often do you go back to Germany?', 'どれくらいの頻度でドイツに帰るの？'], tone: '「何回」そのものなら How many times ～?' },
          { key: 'How far', kana: 'ハウ ファー', kanaNote: '', label: 'How far is ～ (from here)?', ja: 'どれくらい遠い？', nuance: '距離。答えは時間でもOK（It\'s 10 minutes on foot.）。',
            ex: ['How far is the station from here?', 'ここから駅まで、どれくらい？'], tone: '' }
        ]
      },
      {
        name: '③ 程度（形容詞をそのまま）',
        note: 'How ＋ 形容詞 ＋ be動詞 ＋ 主語? の形で、どんな形容詞でも「どれくらい〜？」が作れる。',
        forms: [
          { key: 'How + 形容詞', kana: '', kanaNote: '', label: 'How ＋ 形容詞 ＋ is / was ＋ 主語?', ja: 'どれくらい〜？', nuance: '形容詞を How のすぐ後ろへ。is / was は主語の前。',
            ex: ['How tall are you?', '身長はどれくらい？'], tone: 'How crowded was the restaurant?（お店、どれくらい混んでた？）／How cold is it in Germany now?（今ドイツはどれくらい寒い？）' },
          { key: 'How well', kana: 'ハウ ウェル', kanaNote: '', label: 'How well do you ～?', ja: 'どれくらい上手に・よく？', nuance: 'well は good の副詞。動詞の上手さ・よさを聞く。',
            ex: ['How well do you speak Japanese?', 'どれくらい日本語を話せる？'], tone: '' }
        ]
      }
    ],
    compare: {
      lead: '例：「どれくらい？」の言い分け',
      rows: [
        ['How much water?', 'どれくらいの量の水？（数えない）'],
        ['How many bottles?', '何本？（数える）'],
        ['How long did you wait?', 'どれくらい待った？（時間）'],
        ['How often do you cook?', 'どれくらいの頻度で料理する？（回数）'],
        ['How far is it?', 'どれくらい遠い？（距離）'],
        ['How well do you know him?', '彼のこと、どれくらい知ってる？（よさ・深さ）']
      ]
    },
    cautions: [
      '「どれくらい知ってる？」は How much do you know ～?。How many はダメ（知識は数えない）。',
      'How と形容詞は離さない：×How is the station far? → ○How far is the station?',
      'How long は時間・期間、How far は距離。「駅まで歩いてどれくらい？」はどちらでも聞けるが、時間なら How long does it take to walk to the station?'
    ],
    quiz: [
      { situation: '日本の文化について、どれくらい知ってる？', sentence: 'How ___ do you know about Japanese culture?', options: ['much', 'many', 'long', 'often'], answer: 'much', full: 'How much do you know about Japanese culture?', why: '知識は数えないので much。' },
      { situation: '何か国語話せる？', sentence: 'How ___ languages do you speak?', options: ['many', 'much', 'often', 'well'], answer: 'many', full: 'How many languages do you speak?', why: '言語は数えられる（複数形）ので many。' },
      { situation: 'そこまでどれくらいかかる？', sentence: 'How ___ does it take to get there?', options: ['long', 'far', 'much', 'often'], answer: 'long', full: 'How long does it take to get there?', why: 'かかる時間は How long。' },
      { situation: 'どれくらいの頻度でドイツに帰るの？', sentence: 'How ___ do you go back to Germany?', options: ['often', 'many', 'long', 'far'], answer: 'often', full: 'How often do you go back to Germany?', why: '頻度は How often。' },
      { situation: 'ここから駅まで、どれくらい？（距離）', sentence: 'How ___ is the station from here?', options: ['far', 'long', 'much', 'well'], answer: 'far', full: 'How far is the station from here?', why: '距離は How far。' },
      { situation: 'どれくらい日本語を話せる？', sentence: 'How ___ do you speak Japanese?', options: ['well', 'good', 'much', 'many'], answer: 'well', full: 'How well do you speak Japanese?', why: '動詞（speak）の上手さは副詞 well。good は形容詞。' },
      { situation: '身長はどれくらい？', sentence: 'How ___ are you?', options: ['tall', 'high', 'long', 'big'], answer: 'tall', full: 'How tall are you?', why: '人の身長は tall。high は山や建物の高さ。' },
      { situation: '日本に住んでどれくらい？', sentence: 'How long ___ you lived in Japan?', options: ['have', 'do', 'are', 'did'], answer: 'have', full: 'How long have you lived in Japan?', why: '今も続いている期間は現在完了 have ＋過去分詞。' },
      { situation: 'お店、どれくらい混んでた？', sentence: 'How ___ was the restaurant?', options: ['crowded', 'much', 'many', 'often'], answer: 'crowded', full: 'How crowded was the restaurant?', why: 'How ＋形容詞（crowded）＋ was ＋主語。' },
      { situation: 'これ、いくら？', sentence: 'How ___ is this?', options: ['much', 'many', 'expensive', 'price'], answer: 'much', full: 'How much is this?', why: '値段は How much。' }
    ]
  }];



  // 項目のジャンル（文法ノートの2段階選択）。ここにない項目は「その他」に入る
  var GROUPS = [
    { name: '🧱 基本の語順', ids: ['word-order', 'svoc', 'adverb-position', 'prepositions'] },
    { name: '🕐 時制・いつのこと', ids: ['present-perfect', 'past-perfect', 'there-have-been', 'frequency', 'time-someday', 'lately-recently', 'long-time'] },
    { name: '💭 気持ち・仮定（would / could）', ids: ['would-could', 'would-distance', 'modal-perfect', 'thought-would', 'hope-wish', 'intend', 'expected-supposed'] },
    { name: '⚖️ 比べる', ids: ['comparative', 'as-as'] },
    { name: '🧩 語の形・語順（名詞・形容詞・副詞・受け身）', ids: ['adj-noun', 'adj-noun-2', 'adverb-position', 'get-adj', 'being-done'] },
    { name: '🔀 似た表現の使い分け', ids: ['how-adj', 'prepositions', 'lately-recently', 'else-other', 'even', 'think-of-about', 'remember', 'for-usage', 'small-mistakes'] },
    { name: '🗣 話し言葉・発音', ids: ['contractions', 'linking'] },
    { name: '🔄 日本語→英語の発想', ids: ['think-person', 'think-have', 'think-naru', 'think-phrases', 'think-simple', 'think-thing', 'think-soft', 'think-image', 'would-distance'] }
  ];
  var GR = { TOPICS: TOPICS, GROUPS: GROUPS };
  if (typeof module !== 'undefined' && module.exports) module.exports = GR; else root.GR = GR;
})(typeof window !== 'undefined' ? window : this);
