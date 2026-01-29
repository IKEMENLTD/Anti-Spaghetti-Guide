# ARCHITECTURE

## 全体構成
```
プロジェクトルート/
├── docs/                    # マニュアルコンテンツ
│   ├── .vitepress/
│   │   └── config.mts       # サイト設定
│   ├── guide/               # ガイド記事
│   │   └── index.md
│   └── index.md             # トップページ
├── package.json             # 依存関係
├── netlify.toml             # デプロイ設定
└── プロジェクト管理ファイル（CLAUDE.md等）
```

## コンポーネント関係
- VitePress: Markdownをサイトに変換
- Netlify: ビルド＆ホスティング

## 設計思想
- Markdownで記述→技術者以外も編集可能
- 検索機能標準装備→読者が迷わない
- 自動ビルド→GitHubにpushするだけでデプロイ

## ディレクトリ構造の意図
- docs/guide/: カテゴリごとにサブフォルダ可能
- .vitepress/: サイト設定を分離、コンテンツと混在しない
