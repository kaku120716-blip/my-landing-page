# 暮らし継ぎ工務店

地域密着型の工務店を想定した、全16ページの自主制作・架空企業サイトです。会社名・地域・施工事例・お知らせは架空の設定、既存画像はAI生成の参考イメージです。実際の営業・相談受付は行いません。

公開先URL： https://kaku120716-blip.github.io/my-landing-page/kurashitsugi-koumuten/

## 編集

Node.jsの標準機能のみを使用します。npm installは不要です。以下はこのフォルダーをカレントディレクトリにして実行します。

```powershell
node scripts/build.mjs
node scripts/check.mjs
node scripts/package-preview.mjs
node scripts/serve.mjs
```

プレビュー： http://localhost:4173/kurashitsugi-koumuten/

- 共通ヘッダー・フッターとページ構成：`scripts/build.mjs`
- 施工事例・お知らせ・FAQ：`scripts/content.mjs`
- 継承した写真スライド・住宅図などのHTML：`templates/`
- 企業サイト用のレイアウト・レスポンシブ調整：`assets/css/corporate.css`
- 添付参考画像に合わせた角丸写真・3列の工事案内・2列の事例・操作の統一：`assets/css/photo-ui.css`
- 追加指示書の赤/金CTA・悩みの入口：`assets/css/brief.css`、`assets/js/cta.js`
- 従来の基本デザイン・アニメーション：`assets/css/style.css`、`responsive.css`、`animation.css`
- 操作：`assets/js/main.js`、`works.js`、`contact.js`、`reform-map.js`など

生成済みHTMLを直接編集すると、次回のbuildで上書きされます。本文は生成元を編集してください。HTMLはJavaScriptで取得・挿入しないため、直接URLから開け、JavaScript無効時も本文・共通ナビ・内部リンク・FAQを利用できます。

## お知らせ・施工事例の追加

1. `scripts/content.mjs` の `news` または `cases` に、既存データと同じ項目を追加します。
2. お知らせは新しい順に配列へ追加してください。`id` は英小文字・数字・ハイフンで、一意にします。`date` は確認できる実際の日付がある場合だけ `YYYY-MM-DD` で設定し、未設定は `null` にしてください。現在は指定の相談案内1件だけを掲載し、架空の日付を付けていません。
3. 施工事例画像は `assets/images/works/<id>.webp` に用意します。カテゴリは `water`、`interior`、`outside`。
4. `node scripts/build.mjs` を実行します。トップ・一覧・詳細・関連事例に反映されます。
5. `node scripts/check.mjs` とブラウザーで確認し、生成済みHTMLも含めて公開します。

実績を示す情報は確認できるものだけを使用してください。現在の3事例は架空で、費用・工期・性能値は未設定です。事例の相談文例を追加する場合は `assets/js/contact.js` の `cases` も更新します。

## GitHub Pagesへの反映

このフォルダー（`kurashitsugi-koumuten/`）だけが変更対象です。上の階層の別作品のHTML・CSS・画像には変更を加えないでください。

1. `build` と `check` を実行し、変更を確認します。
2. リポジトリルートから `kurashitsugi-koumuten/` だけをコミットします。
3. 既存の公開ブランチ `main` にpushします。
4. GitHubのActionsで既存のPages公開処理の成功を確認します。Settings → Pagesの公開元は既存設定を維持してください。
5. 公開URLと、`company.html`・`work-kitchen.html`などの下層URLを直接開いて確認します。

リポジトリルートからの操作例：

```powershell
git add -- kurashitsugi-koumuten
git commit -m "Rebuild Kurashitsugi as a corporate website"
git push origin main
```

静的HTMLを同じディレクトリに配置しているため、ルーティング設定・ビルドサービス・SPAの404対策は不要です。サイトを別ディレクトリへ移す場合は `scripts/build.mjs` の `base` も更新します。

## デモフォーム・SEO

氏名・メールアドレス・電話番号・エリア・相談希望箇所・相談内容・同意を扱う、入力→確認→完了のデモです。必ず架空の情報を使用してください。外部送信・Cookie・Web Storageへの保存・解析はありません。完了時とページ離脱時に入力値と確認表示を消去します。初回演出だけは個人情報を含まないセッションフラグを使います。

全ページに固有title・description・canonical・OGPを設定しています。架空サイトの検索誤認防止のため `noindex,follow` を維持しています。実在企業として運用する際には、正式な企業情報、フォームの送信先、プライバシー文書を整備してから見直してください。

サイトマップ・改修内容：`DELIVERY.md`。講師提出前の最終確認結果・共有方法：`FINAL_REVIEW.md`。素材の説明：`credits.html`。

## 追加指示書の反映・提出物

最新の実施/未実施の検証結果は `TEST_REPORT.md`、制作目的と編集するファイルの説明は `DESIGN.md`、参考サイトの確認範囲は `REFERENCE_ANALYSIS.md`、素材18点の寸法と制作元の記載は `IMAGE_CREDITS.md`、元プロンプトの記録有無と将来の案は `IMAGE_PROMPTS.md` にまとめています。

画像・CSS・JavaScriptを内蔵したトップページ確認用HTMLは `preview/index.html` です。公開用の正本は親フォルダーの `index.html` です。確認用HTMLだけを移動してもトップの写真と動きは表示できますが、下層へのリンクを使う場合はフォルダー一式が必要です。素材一覧画面は `preview/assets.html`、スクリーンショットは `screenshots/` にあります。

追加資料にある旧5ページ構成へ戻さず、会社概要・FAQ・お知らせ・事例詳細の独立URLを維持しています。トップの説明を膨らませすぎないよう、住宅図・詳しい流れ・FAQは下層へ案内します。パララックスや文字の細かい分割アニメーションは追加していません。

相談フォームには任意の希望日・希望時間を追加しました。入力だけで予約は成立しないことを明記し、確認・戻る・完了と消去までデモで動作します。固定CTAはフォームでは生成せず、メニュー表示中とページ末尾でも隠れます。

## Vercelへの公開

GitHubリポジトリ my-landing-page をImportし、Root Directoryを kurashitsugi-koumuten に設定してください。FrameworkはOtherです。vercel.json にビルドコマンドと出力先distを設定済みです。追加のnpmパッケージは不要です。

ローカル確認：node scripts/build-vercel.mjs。16ページのHTMLとassetsだけをdistへ出力し、制作資料・テンプレート・確認用HTMLは配信しません。HTMLの拡張子と相対リンクを維持するため、下層ページを直接開けます。

Vercelアカウントへの接続と対象GitHubリポジトリへのアクセス許可が必要です。初回は生成済みファイルの直接アップロードで公開しました。公開URLと今後の更新方法は DEPLOYMENT.md に記載しています。GitHub Pagesの既存URLは維持し、canonicalも既存URLを正本として維持しています。

設定の根拠：https://vercel.com/docs/builds/configure-a-build
