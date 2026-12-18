# CLAUDE.md — 心をつなぐ英語表現（Learning-English）

このリポジトリで作業する Claude 向けの決めごと。最初に読んでから作業する。

## アプリについて
- 個人用の英語学習Webアプリ。使うのは日本人の学習者（TOEIC 600点前後）で、英語が母語の相手との会話のために学んでいる。
- 目標は完璧なネイティブ英語ではなく、意図が伝わる実用的な会話力。
- 「会う前（予習）・会っている間・会ったあと（ふり返り）」で実際に使えることを重視する。主な場面は「食事・観光・家で過ごす」。
- 公開先：GitHub Pages（ys1017000.github.io/Learning-English）。このリポジトリは公開なので、実在の人の名前や個人的な内容はコード・データ・コミットの説明に入れない。

## つくり
- 静的サイト（HTML/CSS/JavaScriptのみ、ビルドなし）。サーバーはなし。データは端末の localStorage に保存。
- 翻訳は無料API（MyMemory）、辞書は dictionaryapi.dev。
- 共通の処理は common.js の `window.EA`、見た目は common.css。データは `*-data.js`（例：roadmap-data.js の `RM` は12週ロードマップと毎日のメニュー）。
- service worker（sw.js）はネット優先。新しいファイルを足したら sw.js の ASSETS にも入れる。
- スマホ（iPhone Safari／Android Chrome）での使いやすさが最優先。

## 守ること
- localStorage のキー名（`english_app_*`）とバックアップJSONの形を壊さない。バックアップの形を変えるときは `version` を上げて、古い形も読めるようにする。
- 既存のファイルの構成・命名・見た目に合わせて直す。ゼロから作り直さない。
- カードの英文は話し言葉にする。DMや書き言葉の言い方は、補足や「くわしく」の中で「書くとこうなる」として出す。
- 例文は短く自然で、会話で実際に使う言い回しを優先する。長い文語表現や難しい単語は避ける。カタカナの発音ヒントなど、日本人向けの補助は歓迎。
- やらないと決めたこと：「相手に見せるモード」（翻訳を大画面で見せる）、「聞き返しボタン」（Could you say that again? などのワンタップ再生）。

## 更新のしかた
- 変更したら common.js の `APP_VERSION`（例：'v193'）と sw.js の `CACHE`（'english-app-v193'）を一緒に上げる。HTMLの `?v=` は上げなくてよい。
- 完成前に、Playwright などで実際にブラウザを動かして確認する（スマホ幅 390×844、エラーなし・横にはみ出さない）。音声認識・API はモックでよいが、「実機では未確認」と正直に伝える。
- 進め方：変更 → 確認 → ローカルでコミット → 変更点を日本語で短く伝える → ユーザーがOKしてから main に push。ユーザーが「反映まで」と言ったときは、そのまま push してよい。
- push の前に `git fetch --depth=5 origin main` で新しいコミットがないか見る。
- ユーザーへの返事は日本語。専門用語はかみくだいて説明する。ファイルを渡すときは zip にまとめる。

## 姉妹アプリ：日本語学習アプリ（ys1017000/Learning-Japanese）
- 同じ作りの日本語学習アプリ（共通処理は `window.CJ`、表示は英語と日本語の切りかえ）。
- 「英語アプリと同じ機能を日本語アプリにも」と頼まれたら、このリポジトリのコミットとコードを読んで、日本語アプリの作りに合わせて入れる（そのままコピーしない）。逆も同じ。
- 例：みちのり（v191〜v192）、問題画面と ふぅ のシート（v193）は、日本語アプリの v110 に入れてある。
- 日本語アプリの決めごとは、そちらの CLAUDE.md を見る（なければユーザーに確認する）。

## プレビュー版（チャットGPT で ためす → Claude が本番に取りこむ）
- プレビュー版：**ys1017000/Learning-English-Preview**（本番のコピー＋【Preview】の目じるし）。チャットGPT はそこで作業する。ルールはプレビュー側の `AGENTS.md`、変更の記録は `PREVIEW-CHANGES.md`
- プレビュー専用で**本番に持ちこまないもの**：`AGENTS.md`・`PREVIEW-CHANGES.md`・`.github/`・index.html の【Preview】タイトル／apple-mobile-web-app-title／PREVIEW バッジ・manifest の name／short_name（と JSON の書式のちがい）・バージョン番号（プレビューは `v本番-pN`）
- **取りこみの手順**
  1. 本番で `git fetch`。プレビューを clone して、`PREVIEW-CHANGES.md` の「本番へ：まだ」を読む
  2. `diff -rq --exclude=.git --exclude=.github` で本番とくらべ、上の「持ちこまないもの」以外の差だけを見る
  3. 中身をこの CLAUDE.md の決めごとで確かめ、よいものを本番に入れる（大きいものはユーザーに確認）
  4. 本番の手順どおり バージョンを上げ、確認して push
  5. プレビューの `PREVIEW-CHANGES.md` を「vNNN で取りこみ済み」に直して push。そのあと ユーザー に「プレビューの Actions → Refresh preview from production → Run workflow」を押してもらう（本番の最新をコピーしなおし、目じるしを つけなおす。AGENTS.md と PREVIEW-CHANGES.md は残る）
- 本番のリポジトリは チャットGPT に さわらせない
