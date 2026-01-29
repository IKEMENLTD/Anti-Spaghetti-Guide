import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ツール作成時注意点マニュアル',
  description: '開発用ツール作成時の注意点をまとめたマニュアル',
  lang: 'ja-JP',

  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'ガイド', link: '/guide/' }
    ],

    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: 'このマニュアルについて', link: '/guide/' },
        ]
      },
      {
        text: '基本編',
        items: [
          // ここにページを追加
        ]
      }
    ],

    search: {
      provider: 'local'
    },

    outline: {
      label: '目次'
    },

    docFooter: {
      prev: '前のページ',
      next: '次のページ'
    }
  }
})
