import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/Best-README-Template/',
  lang: 'zh-CN',
  title: 'Best-README-Template',
  description: '一份超棒的 README 模板，助你快速启动项目！',
  head: [
    ['link', { rel: 'icon', href: '/Best-README-Template/images/logo.png' }]
  ],
  themeConfig: {
    logo: '/images/logo.png',
    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/introduction' },
      {
        text: '相关链接',
        items: [
          { text: '中文 README', link: 'https://github.com/Zerin-emm/Best-README-Template/blob/main/README.md' },
          { text: '英文 README', link: 'https://github.com/Zerin-emm/Best-README-Template/blob/main/README.en.md' },
          { text: 'GitHub 仓库规则（外部）', link: 'https://github.com/Zerin-emm/GitHub-Rules/blob/main/rules/archive-readme.md' }
        ]
      }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '项目简介', link: '/guide/introduction' },
            { text: '快速上手', link: '/guide/getting-started' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zerin-emm/Best-README-Template' }
    ],
    footer: {
      message: '基于 Apache-2.0 许可证开源',
      copyright: 'Copyright © Zerin-emm & Best-README-Template contributors'
    },
    search: {
      provider: 'local'
    }
  }
})
