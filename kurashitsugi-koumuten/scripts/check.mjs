import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const files=fs.readdirSync(root).filter(n=>n.endsWith('.html'));
const docs=new Map(files.map(n=>[n,fs.readFileSync(path.join(root,n),'utf8')]));
let refs=0,images=0;const errors=[],titles=new Set(),descriptions=new Set();
function fail(file,msg){errors.push(file+': '+msg);}
for(const [file,html] of docs){
 if((html.match(/<h1\b/g)||[]).length!==1)fail(file,'h1は1つ必要');
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 if(!title||titles.has(title))fail(file,'titleが未設定または重複');titles.add(title);
 if(!desc||descriptions.has(desc))fail(file,'descriptionが未設定または重複');descriptions.add(desc);
 if(!html.includes('property="og:image"')||!html.includes('rel="canonical"'))fail(file,'OGP/canonical未設定');
 if(!html.includes('架空'))fail(file,'架空サイト表記なし');
 if(file!=='index.html'&&!html.includes('aria-label="パンくずリスト"'))fail(file,'パンくずなし');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 if(ids.length!==new Set(ids).size)fail(file,'idが重複');
 for(const [,value] of html.matchAll(/\b(?:aria-describedby|aria-labelledby|aria-controls)="([^"]+)"/g)){
  for(const id of value.split(/\s+/))if(!ids.includes(id))fail(file,'ARIAの参照先なし: '+id);
 }
 for(const [,id] of html.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g))if(!ids.includes(id))fail(file,'ラベルの参照先なし: '+id);
 for(const m of html.matchAll(/<img\b([^>]+)>/g)){images++;if(!/alt="[^"]+"/.test(m[1]))fail(file,'alt不足');}
 for(const [,url] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(/^(https?:|data:|mailto:|tel:)/.test(url))continue;refs++;
  const u=new URL(url,'https://local/'+file),target=decodeURIComponent(u.pathname.slice(1));
  if(!fs.existsSync(path.join(root,target)))fail(file,'参照先なし: '+url);
  if(u.hash&&docs.has(target)&&!docs.get(target).includes(`id="${decodeURIComponent(u.hash.slice(1))}"`))fail(file,'アンカーなし: '+url);
 }
 const stack=[];for(const m of html.matchAll(/<\/?(section|article|nav|header|footer|main|div|form|figure)\b[^>]*>/g)){if(m[0].startsWith('</')){if(stack.pop()!==m[1])fail(file,'HTMLの閉じタグ不整合 '+m[0]);}else stack.push(m[1]);}if(stack.length)fail(file,'閉じ忘れ '+stack.join(','));
}
for(const file of fs.readdirSync(path.join(root,'assets/js'))){const r=spawnSync(process.execPath,['--check',path.join(root,'assets/js',file)],{encoding:'utf8'});if(r.status)fail(file,r.stderr);}
const css=fs.readdirSync(path.join(root,'assets/css')).filter(n=>n.endsWith('.css'));
for(const name of css){const c=fs.readFileSync(path.join(root,'assets/css',name),'utf8');for(const [,url] of c.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)){if(url.startsWith('data:'))continue;if(!fs.existsSync(path.resolve(root,'assets/css',url)))fail(name,'CSS画像参照なし: '+url);}}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`PASS: ${files.length}ページ、${refs}内部参照、${images}画像、全JS構文、CSS画像パス、見出し・SEO・パンくず・HTML構造`);
