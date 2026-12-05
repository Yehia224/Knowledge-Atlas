import {readFileSync,writeFileSync} from 'node:fs';
const at=n=>new URL(n,import.meta.url);
export function build(){
 const data=JSON.parse(readFileSync(at('knowledge.json'),'utf8'));
 return readFileSync(at('shell.html'),'utf8').replace('@@KNOWLEDGE@@',()=>JSON.stringify(data).replace(/</g,'\\u003c'));
}
if(process.argv[1]&&new URL('file://'+process.argv[1]).href===import.meta.url)writeFileSync(at('index.html'),build());
