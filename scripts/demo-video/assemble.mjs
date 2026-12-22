// Joins the clips into one captioned 1280x880 mp4. [clip, start second, caption]
import {chromium} from '@playwright/test'; import {execFileSync as x, spawn} from 'node:child_process';
const O=import.meta.dirname+'/out/'; const S=[
['1-consent',9,'Connect: Hosting asks what ChatGPT may do and for which companies'],
['2-companies',0,'Which companies can this account access? Only the review company'],
['3-apps',0,'List the applications in an environment'],['3b',0,'Demo is the only application in Review'],
['4-status',0,'Check what is deployed'],['4b',0,'Nothing has been deployed for Demo yet'],
['5-docs',0,'Search the Hosting documentation'],['5b',0,'The answer links to the official guides'],
['6-stop',0,'A change this account may not make: ChatGPT asks first, then Hosting refuses it']];
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1280,height:80}});
for(const [n,,c] of S){ await p.setContent(`<body style="margin:0;height:80px;background:#0b1f3a;color:#fff;font:600 25px -apple-system,Arial;display:flex;align-items:center;justify-content:center">${c}</body>`); await p.screenshot({path:O+'cap-'+n+'.png'}); } await b.close();
await Promise.all(S.map(([n,s])=>new Promise((ok,no)=>spawn('ffmpeg',['-v','error','-y','-ss',s,'-i',O+n+'.webm','-loop','1','-i',O+'cap-'+n+'.png','-filter_complex','[0]scale=1280:800:force_original_aspect_ratio=decrease,pad=1280:800:0:0:white,fps=25,setsar=1[v];[1]fps=25,setsar=1[c];[v][c]vstack=shortest=1,format=yuv420p','-threads','2','-c:v','libx264','-crf','20','-preset','fast',O+'part-'+n+'.mp4'],{stdio:'inherit'}).on('close',c=>c?no(Error(n)):ok()))));
x('ffmpeg',['-v','error','-y',...S.flatMap(([n])=>['-i',O+'part-'+n+'.mp4']),'-filter_complex',S.map((_,i)=>`[${i}:v]`).join('')+`concat=n=${S.length}:v=1`,'-c:v','libx264','-crf','20','-preset','fast','-movflags','+faststart',O+'walkthrough.mp4'],{stdio:'inherit'});
