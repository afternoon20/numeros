# Números（スペイン語の数字練習）

スペイン語の数字（0〜10000）を練習するWebアプリです。ReactとViteで作っています。

## 動かし方

Node.js 20.19以上（または22.12以上）が必要です。

```
npm install
npm run build
```

`docs/index.html`ができるので、ダブルクリックしてブラウザで開きます。JSとCSSはこの1ファイルに埋め込まれているので、サーバーは要りません。

コードを直すときは、次のコマンドを動かしたままにしておくと、保存するたびに`docs/index.html`が作り直されます。ブラウザを再読み込みすれば反映されます。

```
npm run watch
```

開発用サーバー（`npm run dev`、`http://localhost:5173/`）でも動かせます。

## 公開する

ビルド結果の`docs/`もリポジトリに含めて、GitHub Pagesで公開します。

1. `npm run build`してから、`docs/index.html`も一緒にコミットしてpushします
2. GitHubのリポジトリの Settings → Pages で、Source を「Deploy from a branch」、Branch を`main`の`/docs`にします

`https://<ユーザー名>.github.io/<リポジトリ名>/`で公開されます。`vite.config.js`で`base: './'`にしているので、このようなサブフォルダでもそのまま動きます。

コードを直したら、pushの前に`npm run build`し直してください。忘れると、公開されるページは古いままです。

## ファイル構成

```
src/
  main.jsx                 起動処理
  App.jsx                  画面の切り替えと、設定・出題の状態
  styles.scss              見た目（Sass）
  lib/
    spanish.js             数字をスペイン語のつづりに変換する処理
    stages.js              出題範囲（段階）とモード名
    choices.js             4択の選択肢（間違えやすい数字・つづり）を作る処理
    quiz.js                1回分（10問）の問題を作る処理
    speech.js              読み上げ
    random.js              乱数とシャッフル
  hooks/
    useHash.js             URLの#で画面を切り替える
    useVoiceNote.js        使う音声の案内文
    useLook.js             スペイン風／メキシコ風のデザインの切り替え
  components/
    Header.jsx             ヘッダー（解説ボタン、🇪🇸／🇲🇽の切り替え）
    SettingsScreen.jsx     設定画面
    OptionGroup.jsx        設定画面のボタン群
    QuizScreen.jsx         出題画面
    Ticket.jsx             出題カード
    ChoiceAnswer.jsx       4択の答え
    TypeAnswer.jsx         つづりの入力欄とアクセント記号のボタン
    Feedback.jsx           答えたあとの○×と正しい答え
    ResultScreen.jsx       結果画面
    ExplainModal.jsx       解説を開くモーダル
    ExplainScreen.jsx      解説の中身
    NumberList.jsx         解説の数字一覧
    BuildParts.jsx         位ごとの組み立て表示
    Converter.jsx          数字を入れてつづりを表示するツール
```

## よく触りそうな箇所

- 問題数は`src/lib/stages.js`の`QUESTION_COUNT`で変えられます。
- 出題範囲は`src/lib/stages.js`の`STAGES`で変えられます。
- 4択の誤答の作り方は`src/lib/choices.js`の`wrongSpellings`（つづり）と`confusableNumbers`（数字）にあります。
- 解説の文章は`src/components/ExplainScreen.jsx`に直接書いています。
