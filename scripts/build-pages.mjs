import {execFileSync} from 'node:child_process';
import {rmSync} from 'node:fs';
const site=(key,required)=>{const raw=process.env[key];if(!raw){if(required)throw new Error(key+' must point to the actual HTTPS Worker origin');return ''}const url=new URL(raw);if(url.protocol!=='https:'||url.pathname!=='/'||url.username||url.password||url.search||url.hash)throw new Error('Invalid origin in '+key);return url.origin};
const content=site('PUBLIC_CONTENT_ORIGIN',true),lab=site('PUBLIC_LAB_ORIGIN',false)||content;
rmSync('dist',{recursive:true,force:true});
execFileSync(process.execPath,['node_modules/astro/bin/astro.mjs','build'],{stdio:'inherit',env:{...process.env,PUBLIC_JOURNAL_MODE:'live',PUBLIC_CONTENT_ORIGIN:content,PUBLIC_LAB_ORIGIN:lab}});
for(const file of ['admin','lab','en/lab','ja/lab','rss.xml'])rmSync('dist/'+file,{recursive:true,force:true});
