import fs from 'node:fs'
const read=p=>fs.readFileSync('dist/'+p,'utf8')
const html=read('index.html')
 .replace(/<script[^>]+src="([^"]+)"><\/script>/,(_,p)=>'<script type="module">'+read(p)
   .replaceAll('./book.svg','data:image/svg+xml;base64,'+Buffer.from(read('book.svg')).toString('base64'))
   .replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace(/<link[^>]+href="([^"]+)">/,(_,p)=>'<style>'+read(p)+'</style>')
if(html.includes('./assets/')||!html.includes('data:image/svg+xml')) throw Error('Offline bundle incomplete')
fs.writeFileSync('dist/Reading-Link.html',html)
