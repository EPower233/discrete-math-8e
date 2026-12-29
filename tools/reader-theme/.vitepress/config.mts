import { defineConfig } from 'vitepress'
import { readerEnhance } from './reader-plugin.mjs'
import { offlineReader } from './offline.mjs'
export default defineConfig({
  srcDir:'pages', lang:'zh-Hans', title:'离散数学及其应用（第 8 版）', titleTemplate:false,
  appearance:{ storageKey:'epower:dm8:appearance', initialValue:'auto' },
  router:{prefetchLinks:false}, lastUpdated:false, cleanUrls:false, ignoreDeadLinks:false,
  vite: {
    ssr:{noExternal:['vitepress-theme-teek']},
    resolve:{alias:[{find:/^vitepress\/theme$/,replacement:'vitepress/theme-without-fonts'}]},
    plugins:[offlineReader(),readerEnhance()]
  },
  themeConfig:{
    siteTitle:false, logoLink:'#home', teekHome:false,
    sidebar:[{text:'全书目录',link:'#home'}],
    socialLinks:[{icon:'github',link:'https://github.com/EPower233/discrete-math-8e',ariaLabel:'在 GitHub 查看本书'}],
    themeEnhance:{enabled:true,themeColor:{disabledInMobile:true}}, codeBlock:{enabled:true,collapseHeight:700},
    anchorScroll:false,i18nRouting:false,outline:{label:'页面导航',level:[2,3]},
    docFooter:{prev:'上一页',next:'下一页'},sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',
    darkModeSwitchLabel:'外观',darkModeSwitchTitle:'切换到深色模式',lightModeSwitchTitle:'切换到浅色模式',skipToContentLabel:'跳至正文',
    articleUpdate:{enabled:false},articleAnalyze:{enabled:false,imageViewer:{enabled:false}},docAnalysis:{enabled:false},docFooterComment:false,
    pageNav:false,articleShare:false, image:{enabled:false},
    breadcrumb:{enabled:false},backTop:{enabled:false},toComment:{enabled:false}
  }
})
