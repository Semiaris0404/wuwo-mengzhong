// 生成 dist/：大图最长边 2400px，另做缩略图，并自动填写图片宽高
import fs from 'node:fs';import path from 'node:path';import sharp from 'sharp';
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/content',{recursive:true});
for(const f of['index.html','app.js','style.css'])fs.copyFileSync(f,'dist/'+f);
fs.cpSync('img','dist/img',{recursive:true});fs.mkdirSync('dist/img/t',{recursive:true});
const D=JSON.parse(fs.readFileSync('content/site.json','utf8'));
const works=[...D.sample,...D.commission].flatMap(g=>g.works||[]);if(D.cert)works.push(D.cert);
const done={};
for(const w of works){if(!w.i)continue;const src=w.i.replace(/^\//,'');
 if(!done[src]){const buf=fs.readFileSync(src),base=path.parse(src).name;
  const thumb='img/t/'+base+'-'+Object.keys(done).length+'.webp';
  const big=await sharp(buf).rotate().resize(2400,2400,{fit:'inside',withoutEnlargement:true}).toBuffer({resolveWithObject:true});
  const m=await sharp(buf).metadata();
  if(Math.max(m.width,m.height)>2400)fs.writeFileSync('dist/'+src,big.data);
  await sharp(buf).rotate().resize(1000,1400,{fit:'inside',withoutEnlargement:true}).flatten({background:'#fff'}).webp({quality:80}).toFile('dist/'+thumb);
  done[src]={i:src,t:thumb,w:big.info.width,h:big.info.height}}
 Object.assign(w,done[src])}
fs.writeFileSync('dist/content/site.json',JSON.stringify(D));
console.log('图片 '+Object.keys(done).length+' 张');
