const fs=require('fs');
fs.mkdirSync('www/lib',{recursive:true});
const m=[['jszip/dist/jszip.min.js','jszip.min.js'],['epubjs/dist/epub.min.js','epub.min.js'],['pdfjs-dist/build/pdf.min.js','pdf.min.js'],['pdfjs-dist/build/pdf.worker.min.js','pdf.worker.min.js']];
for(const [s,d] of m)fs.copyFileSync('node_modules/'+s,'www/lib/'+d);
fs.mkdirSync('www/fonts',{recursive:true});
const out=[];
for(const p of ['literata','merriweather','lora','eb-garamond','atkinson-hyperlegible','open-sans','opendyslexic']){
  const d='node_modules/@fontsource/'+p+'/files';
  if(!fs.existsSync(d)){console.log('font package missing:',p);continue}
  const re=new RegExp('^'+p+'-latin-(400|700)-(normal|italic)\\.woff2$');
  for(const f of fs.readdirSync(d)) if(re.test(f)){fs.copyFileSync(d+'/'+f,'www/fonts/'+f);out.push(f)}
}
fs.writeFileSync('www/fonts/index.json',JSON.stringify(out));
console.log('libs copied; fonts:',out.length);
