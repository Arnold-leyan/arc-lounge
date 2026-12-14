const {chromium}=require('playwright'),fs=require('fs'),es=require('esbuild')
function bundle(file){return es.buildSync({entryPoints:[file],bundle:true,minify:true,write:false}).outputFiles[0].text}
fs.writeFileSync('index.html',fs.readFileSync('top.html','utf8')+bundle('scene.js')+'</script>')
