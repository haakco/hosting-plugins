// node ask.mjs <clip> <new|same> "<prompt>": records one question and its answer.
import {attach,D} from './lib.mjs';
const [,,clip,mode,q]=process.argv; const {c}=await attach(); const p=c.pages().find(x=>x.url().includes('chatgpt.com')); await p.setViewportSize({width:1280,height:800});
if(mode==='new'){ await p.goto('https://chatgpt.com/'); await p.waitForTimeout(2500); }
const hide=p.getByRole('button',{name:'Hide sidebar'}).last(); if(await hide.isVisible().catch(()=>false)){ await hide.click(); await p.waitForTimeout(800); }
const box=p.getByRole('textbox',{name:'Ask ChatGPT'}); await box.click(); await p.keyboard.press('Meta+a'); await p.keyboard.press('Backspace'); await p.mouse.move(640,120); await p.waitForTimeout(500);
if((await box.innerText()).trim()) { console.log('box not empty'); process.exit(1); }
await p.screencast.start({path:`${D}/out/${clip}.webm`,size:{width:1280,height:800}});
if(mode==='new'){ await p.keyboard.type('@HaakCo',{delay:60}); const o=p.getByText('Check your apps and deploys').last(); await o.waitFor({timeout:6000}); await p.waitForTimeout(600); await o.click(); await p.waitForTimeout(500); }
await p.keyboard.type(q,{delay:28}); await p.waitForTimeout(800); const sent=await box.innerText();
if(!sent.includes(q)){ console.log('prompt not in box:',sent); process.exit(1); } await p.keyboard.press('Enter');
const t=Date.now(); let still=0,last='';
while(Date.now()-t<75000){ await p.waitForTimeout(1000); const busy=await p.getByRole('button',{name:/^stop/i}).count(); const now=await p.locator('main').innerText(); still=(now===last&&!busy)?still+1:0; last=now; if(Date.now()-t>6000&&still>=5) break; }
await p.screencast.stop(); await p.screenshot({path:`${D}/out/${clip}.png`});
console.log(Math.round((Date.now()-t)/1000)+'s'); console.log(last.slice(-1300)); process.exit(0);
