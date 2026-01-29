# ツール作成時注意点マニュアル

## 概要
開発用ツール作成時の注意点をまとめたマニュアルサイト

## 目的
マニュアルサイトを作成し、Netlifyでデプロイしてネット公開

## 技術スタック
- ホスティング: Netlify
- 言語: Markdown
- FW: VitePress
- ランタイム: Node.js

## コーディング規約
- 命名: ケバブケース（例: getting-started.md）
- スタイル: 各ページは見出し1つ、ステップは番号付きリスト

---

## DECISION
[DECISION:2026-01:REQUIRE] VitePress採用 | 理由:Markdown記述可、軽量、検索標準、初心者向けドキュメント作成に最適
[DECISION:2026-01:REQUIRE] 初心者向け記述 | 理由:ステップバイステップ、専門用語は補足説明付き

## LIMIT

## CMD
[CMD] npm run docs:dev | 用途:ローカルプレビュー
[CMD] npm run docs:build | 用途:本番ビルド

## FILE
[FILE] docs/.vitepress/config.mts | 役割:サイト設定（タイトル、ナビ、サイドバー）
[FILE] docs/index.md | 役割:トップページ
[FILE] docs/guide/*.md | 役割:マニュアル本文

## TODO
[TODO] マニュアルコンテンツ作成 | 優先度:HIGH
