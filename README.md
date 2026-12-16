# DailyCraftApp (dailycraftapp.github.io)

DailyCraftApp 公式ポータルサイト / アプリ紹介ページ

## ディレクトリ構成

- `index.html` — ポータルサイトトップページ（アプリ一覧＋「どちらがお得？」Web計算機）
- `sakai/index.html` — 堺市ごみ分別カレンダー ランディングページ (`/sakai/`)
- `kishiwada/index.html` — 岸和田市ごみ分別 ランディングページ (`/kishiwada/`)
- `kainan/index.html` — 海南市ごみ分別アプリ ランディングページ (`/kainan/`)
- `gooddeal/index.html` — どちらがお得？ ランディングページ＆単価計算機 (`/gooddeal/`)
- `catquiz/index.html` — ねこ図鑑クイズ ランディングページ (`/catquiz/`)
- `links/index.html` — SNSプロフィール用アプリリンクハブ (`/links/`)
- `assets/css/landing.css` — アプリ別ランディングページ共通デザインシステム・コンポーネントCSS
- `assets/js/landing.js` — 共通インタラクション用スクリプト
- `assets/images/{sakai,kishiwada,kainan,catquiz}/` — 各アプリ用実機スクリーンショット
- `assets/images/gooddeal/` — どちらがお得？用仮画像（実機スクリーンショットへ差し替え対象）
- `privacy-policy.html` / `terms*.html` — プライバシーポリシー・各アプリ利用規約
- `sitemap.xml` / `robots.txt` — 検索エンジン向けクロール設定

## 新しいアプリ別ランディングページの追加方法

1. `/<app-slug>/index.html` を作成し、`../assets/css/landing.css` と `../assets/js/landing.js` を読み込む。
2. `<body>` にアプリ別テーマクラス（`.theme-sakai` / `.theme-kishiwada` / `.theme-kainan` / `.theme-gooddeal` / `.theme-catquiz`）を付与する。
3. 共通コンポーネントクラス（`.dca-header`, `.app-hero`, `.btn-google-play`, `.feature-card`, `.screenshot-gallery`, `.faq-section`, `.related-apps`, `.official-source-notice`, `.dca-footer`）を再利用する。
4. `sitemap.xml` とトップページ (`index.html`)・関連アプリリンクを更新する。

## スクリーンショット管理

`/sakai/` では以下の実機スクリーンショットを使用しています。

- `assets/images/sakai/今日・明日の収集日.png` — 今日・明日の収集日画面（Hero / ギャラリー）
- `assets/images/sakai/月間収集カレンダー.png` — 月間収集カレンダー画面
- `assets/images/sakai/分別辞典・品目検索.png` — 分別辞典・品目検索画面
- `assets/images/sakai/拠点回収マップ.png` — 拠点回収マップ画面

## 年末年始・時期性情報の更新ルール（毎年12月初旬）

- **毎年12月初旬に必ず更新確認を行ってください。**
- 各自治体（堺市など）が発表する最新の年末年始収集日程・代替収集の有無を確認し、各ページの `<!-- [ANNUAL UPDATE] -->` コメント箇所（`.faq-seasonal` セクションおよび `FAQPage` JSON-LD）を更新してください。
- 過年度の年末年始スケジュールを翌年度もそのまま有効と扱わないでください。
