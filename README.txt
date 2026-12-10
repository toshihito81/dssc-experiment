DSSC説明サイト：ローカル開発ガイド
作成日：2026-12-10

1. 今回用意した環境
元リポジトリ：https://github.com/proxxxxxy/2E_ex
元公開サイト：https://proxxxxxy.github.io/2E_ex/
複製したコミット：6610363f40b3b3511903f1c9c8630e4060d46b2f
方式：Git Clone（画像・動画を含む全13ファイルとGit履歴を取得）。
公開用リポジトリ：https://github.com/toshihito81/dssc-experiment
公開URL：https://toshihito81.github.io/dssc-experiment/
初回アップロードはブラウザから実施。過去の全履歴は元のローカルコピーに保持。
初期複製時は元の13ファイルをそのまま取得し、その後の改良をGitで記録しています。

CloneはPCへのコピー、ForkはGitHub上に自分用のコピーを作る操作です。
今回はCloneで編集を始められます。後で自分の新規リポジトリに送れます。
元リポジトリの情報はupstreamという名前で保持しています。
upstreamのpush先は無効なURLに変更し、通常のgit pushも無効にしました。
これはこのコピーだけの設定で、元リポジトリには影響しません。
送信先設定は.git/configに保存され、再Cloneには引き継がれません。

2. ローカル表示
このREADME.txtと同じフォルダーが編集するプロジェクトです。
サイト本体にビルドやnpm installは不要です。
このPCにあるNode.jsの標準機能だけで確認用サーバーを動かします。

PowerShellでこのフォルダーを開き、次を実行します。
  .\start-local.ps1
ブラウザで次を開きます。
  http://127.0.0.1:8002/
サーバーを実行中のPowerShellは開いたままにします。終了はCtrl+Cです。
ファイルを保存してブラウザを再読み込みすると変更が反映されます。
起動スクリプトはどの作業フォルダーから呼んでも同じサイトを配信します。
このアドレスはPC内専用で、スマートフォンから直接アクセスできません。

PowerShellがスクリプト実行を禁止している場合、設定を変えずに次を実行できます。
  node .\serve.cjs
nodeが見つからない場合はCodexにローカル表示の起動を依頼してください。
スクリプトはCodex同梱Node.jsの現在の保存場所も探します。
「EADDRINUSE」はポート使用中です。まず上のURLを開いてください。
別ポートにする場合は次を実行し、URLの番号も8003にします。
  .\start-local.ps1 -Port 8003

3. ファイルの役割
index.html ：画面の構造、注意事項、器具一覧、手順1～8の説明、動画の参照。
styles.css ：色・文字・配置・横スクロール・登場アニメーション。
             画面幅768px以下では動画と説明を縦に並べます。
script.js  ：画面内に見えるスライドを監視し、注意カードと動画を制御。
             表示された動画を最初から再生し、外れた動画を一時停止。
             終了から2秒後の再生、マウスホイールの横移動処理も担当。
器具一覧.png：冒頭と上部カードの両方で使う器具の画像（提供写真に差し替え）。
器具一覧.jpg：差し替え前の器具写真。比較用に保持し、画面からは参照していません。
1.mp4～8.mp4：各手順の説明アニメーション。GIFではなく動画です。
word_text.txt：元の説明文の資料。サイトからは読み込まれていません。
.git/      ：変更履歴・送信先などを保存するGitの内部フォルダー。
README.txt ：この案内（今回追加）。
serve.cjs  ：ローカル確認用サーバー（今回追加）。動画の部分読み込みにも対応。
start-local.ps1：確認サーバー起動用（今回追加）。

全体の仕組みは、ブラウザがindex.htmlを読み、CSSで配置し、JavaScriptで
スクロールと動画を制御する静的サイトです。データベースはありません。
冒頭の器具一覧1枚＋手順8枚の計9スライドを横に移動します。
PCではホイール、スマートフォンでは横スワイプで移動します。
Google FontsのNoto Sans JPのみ外部取得です。ネット接続がない場合は
代替フォントになり、完全に同じ字体にはならないことがあります。

4. 今後どこを編集するか
説明文・注意事項：index.html
色・余白・スマートフォンの配置：styles.css
再生のタイミング・移動動作：script.js
器具写真・手順動画：対応するPNG・MP4
同名の画像・動画に差し替えると、HTMLの参照変更は不要です。
別名や新しい画像を追加する際はHTMLとserve.cjsのfiles一覧を更新します。
サーバー側の一覧を変更したらサーバーを再起動してください。
大幅な変更や削除は、実施前に確認する方針です。

5. Gitで変更を記録する
GitのcommitはPC内の履歴保存、pushはGitHubへの送信です。
通常の編集だけで元サイトや自分の公開サイトが更新されることはありません。
最初の自分のコミット前に、このコピー専用の名前とメールを設定します。
  git config user.name "自分の名前"
  git config user.email "GitHubで使うメールまたは非公開用メール"
メールは公開するコミットに含まれるため、GitHubのメール設定で確認できます。
初期環境追加のコミットにはCodex Local Setup <codex@localhost>を使用しています。

変更確認：
  git status
  git diff
記録（例。実際に変更したファイルだけ指定）：
  git add index.html styles.css
  git commit -m "注意事項の表示を改善"
履歴を見る：
  git log --oneline
複製時との比較：
  git diff source-original-2026-12-10 -- index.html styles.css script.js
source-original-2026-12-10は原本の状態を示す目印（タグ）です。
履歴を消す操作は不要です。戻したい場合はCodexに依頼してください。

6. 将来、自分のGitHub Pagesで公開する
本サイトの公開先は上記のtoshihito81/dssc-experimentです。以下は別の公開先を作る場合の参考手順です。
独立した新規リポジトリに送る場合の手順は次のとおりです。

(1) 自分のGitHubで空の新規リポジトリを作成（例：dssc-experiment）。
    既存のローカル履歴を送るため、README・ライセンス・gitignoreは追加せず作成。
    GitHub FreeでPagesを使う場合は公開リポジトリにします。
(2) 次のYOUR-NAMEとYOUR-REPOを実際の値に置き換えて、このフォルダーで実行。
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git remote -v
    originが自分のリポジトリを指すことを確認してから送信します。
    git push -u origin main
    GitHub認証が表示された場合は自分でログインします。
    push.default=nothingの設定があるので、以後も送信先とmainを明記します。
    git push origin main
(3) 自分のリポジトリのSettings → Pagesを開く。
    Source：Deploy from a branch
    Branch：main、フォルダー：/(root) を選んでSave。
(4) デプロイ完了後、Pagesに表示されたURLで画像と全動画を確認。
    通常のURL：https://YOUR-NAME.github.io/YOUR-REPO/

サイト内の画像・動画・CSS・JSは相対パスなので、上のような別名でも使えます。
Node.jsはローカル確認用で、GitHub Pages上では動かす必要がありません。
元サイトの表示ファイルだけで公開でき、追加フレームワークは不要です。

参考：GitHub公式手順（2026-12-10確認）
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
