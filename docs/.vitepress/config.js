import { defineConfig } from 'vitepress'

const sharedSidebar = (lang) => {
  const t = {
    cn: { guide: '入门', intro: '简介', quickstart: '快速开始', vip: 'VIP 等级', dev: '开发者分成', api: 'API', overview: '接口总览', create: '创建任务', types: '验证码类型', ref: '参考', errors: '错误码' },
    en: { guide: 'Guide', intro: 'Introduction', quickstart: 'Quick Start', vip: 'VIP Levels', dev: 'Developer Commission', api: 'API', overview: 'API Overview', create: 'Create Task', types: 'Captcha Types', ref: 'Reference', errors: 'Error Codes' },
    jp: { guide: 'ガイド', intro: '紹介', quickstart: 'クイックスタート', vip: 'VIPレベル', dev: '開発者手数料', api: 'API', overview: 'API概要', create: 'タスク作成', types: 'キャプチャタイプ', ref: 'リファレンス', errors: 'エラーコード' },
    ru: { guide: 'Руководство', intro: 'Введение', quickstart: 'Быстрый старт', vip: 'VIP Уровни', dev: 'Комиссия', api: 'API', overview: 'Обзор API', create: 'Создать задачу', types: 'Типы капч', ref: 'Справка', errors: 'Коды ошибок' },
  }[lang]
  const p = lang === 'cn' ? '' : `/${lang}`
  return {
    [`${p}/guide/`]: [
      { text: t.guide, items: [
        { text: t.intro,       link: `${p}/guide/introduction` },
        { text: t.quickstart,  link: `${p}/guide/quickstart` },
        { text: t.vip,         link: `${p}/guide/vip` },
        { text: t.dev,         link: `${p}/guide/developer` },
      ]}
    ],
    [`${p}/api/`]: [
      { text: t.api, items: [
        { text: t.overview, link: `${p}/api/overview` },
        { text: t.create,   link: `${p}/api/create-task` },
      ]},
      { text: t.types, items: [
        { text: 'RecaptchaV2 ✅', link: `${p}/api/recaptcha-v2` },
        { text: 'RecaptchaV3 ✅', link: `${p}/api/recaptcha-v3` },
        { text: 'Turnstile ✅',      link: `${p}/api/turnstile` },
        { text: 'NCAuth ✅',         link: `${p}/api/ncauth` },
        { text: 'PopularCaptcha 🔴', link: `${p}/api/popular-captcha` },
      ]},
      { text: t.ref, items: [
        { text: t.errors, link: `${p}/api/errors` },
      ]}
    ],
  }
}

export default defineConfig({
  title: 'FastCaptcha',
  description: 'Industrial-grade captcha solving API',
  base: '/fastcaptcha-docs/',

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '快速开始', link: '/guide/quickstart' },
          { text: 'API 总览', link: '/api/overview' },
          { text: '控制台', link: 'https://fastcaptcha.net/dashboard', target: '_blank' },
        ],
        sidebar: { ...sharedSidebar('cn') },
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Quick Start', link: '/en/guide/quickstart' },
          { text: 'API Overview', link: '/en/api/overview' },
          { text: 'Dashboard', link: 'https://fastcaptcha.net/dashboard', target: '_blank' },
        ],
        sidebar: { ...sharedSidebar('en') },
      }
    },
    jp: {
      label: '日本語',
      lang: 'ja-JP',
      link: '/jp/',
      themeConfig: {
        nav: [
          { text: 'クイックスタート', link: '/jp/guide/quickstart' },
          { text: 'API概要', link: '/jp/api/overview' },
          { text: 'ダッシュボード', link: 'https://fastcaptcha.net/dashboard', target: '_blank' },
        ],
        sidebar: { ...sharedSidebar('jp') },
      }
    },
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      link: '/ru/',
      themeConfig: {
        nav: [
          { text: 'Быстрый старт', link: '/ru/guide/quickstart' },
          { text: 'Обзор API', link: '/ru/api/overview' },
          { text: 'Панель', link: 'https://fastcaptcha.net/dashboard', target: '_blank' },
        ],
        sidebar: { ...sharedSidebar('ru') },
      }
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'FastCaptcha',
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/shiqiangz-git/fastcaptchaweb' }
    ],
    footer: {
      message: 'Telegram: @fastcaptc · QQ: 1128843462 · fastcaptchaserver@gmail.com',
      copyright: 'Copyright © 2026 FastCaptcha'
    },
  }
})
