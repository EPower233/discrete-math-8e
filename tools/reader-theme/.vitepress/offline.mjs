// Keep VitePress's Vue app, page and theme. file: does not allow dynamic module loading.
// Only the client router changes. The reader handles chapter URLs as hash routes.
export function offlineReader(){
 return {name:'book-offline-router', enforce:'pre', apply:'build',
   transform(code,id,options){
     if(options?.ssr || !id.replaceAll('\\','/').endsWith('/vitepress/dist/client/app/index.js'))return
     const start=code.indexOf('function newApp()')
     if(start<0||!code.includes('function newRouter()'))throw new Error('Unsupported VitePress client')
     return {map:null, code:code.slice(0,start)+`
import {shallowReactive, markRaw} from 'vue'
const BookPage=markRaw(defineComponent({name:'BookPage',setup(){return ()=>h('div',{id:'root'},[h('main',{id:'content',tabindex:'-1'})])}}))
function newApp(){ return createClientApp(VitePressApp) }
function newRouter(){
 const route=shallowReactive({path:'/reader.html',component:BookPage,
 data:{relativePath:'reader.md',filePath:'reader.md',title:'双语书架',description:'',headers:[],frontmatter:{prev:false,next:false},lastUpdated:0}})
 return {route,async go(href){if(href && href.startsWith('#'))location.hash=href},async loadPage(){return true}}
}
if(inBrowser){
 createApp().then(({app,router})=>{
   app.mount('#app')
   window.bookRoute = path => {router.route.path = '/'+path+'.html'}
   window.vpMounted=true
   window.dispatchEvent(new Event('book-ready'))
 }).catch(error=>{ console.error(error);document.getElementById('app').textContent='阅读主题加载失败。'+error.message })
}`}
   }
 }
}
