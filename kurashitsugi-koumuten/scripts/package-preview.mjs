// 画像入り確認用HTMLと、既存素材の一覧を生成。画像そのものは変更しません。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mime=file=>({'.webp':'image/webp','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'}[path.extname(file)]||'application/octet-stream');
const data=file=>`data:${mime(file)};base64,${fs.readFileSync(file).toString('base64')}`;
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
function dimensions(b){
 for(let at=12;at+8<b.length;){const type=b.toString('ascii',at,at+4),len=b.readUInt32LE(at+4),offset=at+8;
  if(type==='VP8X')return [1+b.readUIntLE(offset+4,3),1+b.readUIntLE(offset+7,3)];
  if(type==='VP8L'){const bits=b.readUInt32LE(offset+1);return [1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];}
  if(type==='VP8 '){const mark=b.indexOf(Buffer.from([0x9d,0x01,0x2a]),offset);if(mark>=offset&&mark<offset+len)return [b.readUInt16LE(mark+3)&0x3fff,b.readUInt16LE(mark+5)&0x3fff];}
  at=offset+len+(len%2);
 }return ['未確認','未確認'];
}
const assets=walk(path.join(root,'assets/images')).filter(f=>f.endsWith('.webp')).map(file=>{const b=fs.readFileSync(file);return {file:path.relative(root,file).replaceAll('\\','/'),size:b.length,dimensions:dimensions(b),sha256:crypto.createHash('sha256').update(b).digest('hex')};});
const descriptions={'hero/living':'大きな窓と木の床、自然光のある日本の戸建てリビング','hero/kitchen':'木目調収納と作業台のあるキッチン','hero/room':'木製建具と自然光が調和する居間','hero/exterior':'木製玄関と緑のある戸建て外観','hero/craft':'かんなで木材を加工する職人の手元','services/bath':'清潔感のある浴室と木製洗面台','services/tatami':'畳と木の床、木製建具の和室','services/gutter':'外壁、軒下、雨どいの状態が分かる住宅','works/kitchen':'収納と作業動線を整えた台所の参考空間','works/living':'床材と窓まわりを整えた居間の参考空間','works/entrance':'落ち着いた外壁と木製玄関の参考空間','concept/interior':'住み継ぐ暮らしを感じる住宅内観','backgrounds/concerns':'住まいのお悩みを説明する背景用住宅写真','backgrounds/contact':'相談への案内に使う背景用住宅写真','backgrounds/area':'緑と戸建てが並ぶ架空の住宅街','craftsman/policy':'木材を丁寧に加工する職人の作業風景','craftsman/tools':'木材と大切に使われる工具','illustration/house':'木造戸建てを斜め上から見た水彩風断面イラスト'};
const assetTable=assets.map(a=>`| ${a.file} | ${a.dimensions.join(' × ')} | ${Math.round(a.size/1024)} KB |`).join('\n');
fs.writeFileSync(path.join(root,'IMAGE_CREDITS.md'),`# 素材一覧\n\n全18点は既存リポジトリから継承したWebPです。今回の追加改修では、新規生成・画像の差し替え・切り抜きは行っていません。制作元については既存サイトの素材出典にOpenAI画像生成と記載されています。生成時のアカウント・日時・利用契約の個別記録は取得したリポジトリに含まれていないため、独立した権利調査済みとは報告しません。実際の施工記録ではありません。\n\n制作元の既存記載：credits.html。利用条件の参照先：https://openai.com/policies/terms-of-use/ 。元の利用者による生成記録・利用条件の確認が必要な場合は、この一覧と照合してください。\n\n参考サイト由来の写真・ロゴ・文章は取り込んでいません。ロゴは既存のSVGとHTML内SVGを継承。書体は端末にある游明朝・游ゴシックなどで、外部フォントを配信しません。\n\n| ファイル | 元のピクセル寸法 | ファイルサイズ |\n| --- | --- | --- |\n${assetTable}\n\n## 同一性の記録\n\n${assets.map(a=>`- ${a.file}: SHA-256 ${a.sha256}`).join('\n')}\n\n目視確認用：preview/assets.html。撮影者・撮影地・ストック写真ライセンスは架空に設定していません。\n`);
fs.writeFileSync(path.join(root,'IMAGE_PROMPTS.md'),`# 画像プロンプトと素材方針\n\n今回の改修では新しい画像を生成していません。元の生成プロンプトは取得したソースに含まれていないため、以下は元プロンプトの復元ではなく、将来作り直す場合の案です。既存画像の変更には利用者の意向を確認してください。\n\n共通案：日本の木造戸建て、自然光、木材の自然な質感、住宅雑誌のような落ち着いた写真。過剰なHDR、文字、ロゴ、透かし、画像の分割を避ける。用途ごとに独立した1枚を作成する。実在する施工記録として扱わない。\n\n${assets.map(a=>{const key=a.file.replace('assets/images/','').replace('.webp','');return `## ${key}\n\n${descriptions[key]||key}。${key.startsWith('illustration/')?'手描きの建築パース、水彩・色鉛筆の柔らかな質感。番号と文字は画像に入れずHTMLで重ねる。':'人物は顔のアップを避け、空間や手元を主役にする。'}\n`;}).join('\n')}`);
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
html=html.replace(/<link rel="stylesheet" href="([^"]+)"\s*>/g,(_,file)=>{
 const resolved=path.join(root,file);let css=fs.readFileSync(resolved,'utf8');
 css=css.replace(/url\((['"]?)([^)'"\s]+)\1\)/g,(m,q,url)=>url.startsWith('data:')?m:`url("${data(path.resolve(path.dirname(resolved),url))}")`);
 return `<style>\n${css}\n</style>`;
});
html=html.replace(/<script src="([^"]+)" defer>\s*<\/script>/g,(_,file)=>`<script>\n${fs.readFileSync(path.join(root,file),'utf8').replace(/<\/script/gi,'<\\/script')}\n</script>`);
// 元のdeferと同じく、DOM構築後に実行するよう本文末尾にまとめます。
const scripts=[...html.matchAll(/<script>[\s\S]*?<\/script>/g)].map(m=>m[0]).join('\n');
html=html.replace(/<script>[\s\S]*?<\/script>/g,'').replace('</body>',scripts+'\n</body>');
html=html.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/g,(_,a,file,c)=>a+data(path.join(root,file))+c);
html=html.replace(/(<link rel="icon" href=")([^"]+)(")/g,(_,a,file,c)=>a+data(path.join(root,file))+c);
html=html.replace(/\bhref="(?!https?:|data:|#)([^"]+)"/g,(_,href)=>`href="../${href}"`);
html=html.replace('<title>','<title>トップページ確認用｜');
fs.mkdirSync(path.join(root,'preview'),{recursive:true});
fs.writeFileSync(path.join(root,'preview/index.html'),html);
fs.writeFileSync(path.join(root,'preview/assets.html'),`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><meta name="robots" content="noindex"><title>既存画像18点の確認</title><style>body{font:14px/1.5 sans-serif;margin:24px;color:#333630;background:#f7f5ef}h1{font-size:22px}.grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}figure{margin:0}img{width:100%;height:145px;object-fit:contain;background:#fff}figcaption{overflow-wrap:anywhere;font-size:13px}</style><h1>既存画像18点の確認（すべてAI生成の参考イメージ）</h1><div class="grid">${assets.map(a=>`<figure><img src="../${a.file}" alt="${a.file}"><figcaption>${a.file.replace('assets/images/','')}<br>${a.dimensions.join(' × ')}</figcaption></figure>`).join('')}</div></html>`);
fs.writeFileSync(path.join(root,'preview/assets.json'),JSON.stringify(assets,null,2));
if(/<script src=|<link rel="stylesheet"|<img[^>]+src="(?!data:)/.test(html))throw Error('埋め込みが完了していません');
console.log(`確認用HTML: ${Math.round(Buffer.byteLength(html)/1024)} KB ／ 素材 ${assets.length}点の寸法・ハッシュを記録`);
