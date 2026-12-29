import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import data from './passages.json' with {type:'json'}
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await browser.newPage({viewport:{width:375,height:812},hasTouch:true})
 page.setDefaultTimeout(3000)
 page.on('pageerror',e=>console.error(e))
 const unexpected=[]
 if(process.argv.includes('--dist')){
   const policy=readFileSync('netlify.toml','utf8').match(/Content-Security-Policy = "([^"]+)"/)[1]
   page.on('pageerror',e=>unexpected.push(e.message))
   page.on('console',msg=>{if(msg.type()==='error') unexpected.push(msg.text())})
   await page.route('**/*',route=>{
     const req=route.request()
     const url=new URL(req.url())
     if(url.origin!=='https://reading.test'||req.method()!=='GET'||url.search||
        !/^\/(book\.svg|assets\/[\w.-]+\.(js|css))?$/.test(url.pathname)){
       unexpected.push(req.url())
       return route.abort()
     }
     return route.fulfill({path:'dist'+(url.pathname==='/'?'/index.html':url.pathname),
       headers:{'Content-Security-Policy':policy,'X-Content-Type-Options':'nosniff'}})
   })
   await page.goto('https://reading.test/')
 }else await page.goto(pathToFileURL('dist/Reading-Link.html').href)
 const check=async()=>assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('body,main,button,article,form,section,select')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.outerHTML.slice(0,100))),[])
 const next=()=>page.locator('.primary').tap()
 await page.fill('#code','   ')
 assert.ok(await page.locator('.primary').isDisabled())
 await page.fill('#code','test')
 await page.selectOption('select','1')
 await check()
 await next()
 await check()
 const qs=data[1].questions
 const tap=(i,k)=>page.getByText(qs[i][k],{exact:true}).last().tap()
 await tap(0,'english')
 await tap(1,'korean')
 await check()
 assert.equal(await page.getByText(qs[0].hint).count(),0)
 await next()
 await tap(1,'korean')
 assert.equal(await page.getByText(qs[0].explanation).count(),0)
 await next()
 const solve=async i=>{
   await tap(i,'korean')
   await tap(i,'english')
   await next()
 }
 for(let i=1;i<qs.length;i++)await solve(i)
 await check()
 assert.match(await page.innerText('main'),/80%/)
 await next()
 await check()
 await solve(0)
 await check()
 assert.match(await page.innerText('main'),/80%[\s\S]+100%/)
 assert.deepEqual(await page.evaluate(async()=>[localStorage.length,sessionStorage.length,(await indexedDB.databases()).length,document.cookie]),[0,0,0,''])
 await page.reload()
 assert.equal(await page.inputValue('#code'),'')
 assert.deepEqual(unexpected,[])
 console.log('375px flow passed')
}finally{await browser.close()}
