import { defineConfig } from 'vitepress'
import { sidebar } from './sidebar'

// GitHub Actions 上的 Pages 挂在仓库子路径；本地预览用根路径。
const base = process.env.GITHUB_ACTIONS ? '/docker-notes/' : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Docker 教程',
  description: '从入门到掌握的 Docker 基础知识讲解和使用教程',
  base,
  ignoreDeadLinks: true,
  themeConfig: {
    nav: [
      { text: '开始阅读', link: '/ch0/' },
      { text: '附录', link: '/others/a-commands' },
      { text: 'GitHub', link: 'https://github.com/datawhalechina/docker-notes' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换'
            }
          }
        }
      }
    },
    sidebar,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/datawhalechina/docker-notes' }
    ],

    editLink: {
      pattern: 'https://github.com/datawhalechina/docker-notes/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    footer: {
      message: '本作品采用 <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">CC BY-NC-SA 4.0</a> 许可协议进行许可',
      copyright: 'Copyright © 2026 Datawhale'
    }
  }
})
