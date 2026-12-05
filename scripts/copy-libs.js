const fs=require('fs');fs.mkdirSync('www/lib',{recursive:true});
const m=[['jszip/dist/jszip.min.js','jszip.min.js'],['epubjs/dist/epub.min.js','epub.min.js'],['pdfjs-dist/build/pdf.min.js','pdf.min.js'],['pdfjs-dist/build/pdf.worker.min.js','pdf.worker.min.js']];
for(const [s,d] of m)fs.copyFileSync('node_modules/'+s,'www/lib/'+d);console.log('libs copied');
