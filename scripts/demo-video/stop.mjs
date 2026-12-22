// Records the refused change: ask, show ChatGPT's permission box, Allow once, show Hosting's refusal.
import {attach,D} from './lib.mjs';
const {c}=await attach(); const p=c.pages().find(x=>x.url().includes('chatgpt.com')); p.setDefaultTimeout(8000); await p.setViewportSize({width:1280,height:800}); await p.mouse.move(640,400);
const down=async()=>{for(let i=0;i<12;i++){await p.mouse.wheel(0,150);await p.waitForTimeout(40);}}; await down();
const box=p.getByRole('textbox',{name:'Ask ChatGPT'}); await box.click(); await p.keyboard.press('Meta+a'); await p.keyboard.press('Backspace'); await p.mouse.move(640,400);
const before=await p.getByText('403').count();
await p.screencast.start({path:`${D}/out/6-stop.webm`,size:{width:1280,height:800}}); await p.keyboard.type('Stop Demo in Review now.',{delay:28}); await p.waitForTimeout(700); await p.keyboard.press('Enter');
const allow=p.getByRole('button',{name:/Allow once/}); let asked=true; await allow.waitFor({timeout:30000}).catch(()=>{asked=false;}); console.log('asked',asked);
if(asked){ await down(); await p.waitForTimeout(3500); await p.screenshot({path:D+'/out/6-card.png',scale:'css'}); if(!await p.getByText('HaakCo Hosting · OpenAI Review').last().isVisible()){console.log('wrong account');process.exit(1);} await allow.click(); }
let still=0,last=''; const t=Date.now(); while(Date.now()-t<35000){ await p.waitForTimeout(1000); const busy=await p.getByRole('button',{name:/^stop/i}).count(); const now=await p.locator('main').innerText(); still=(now===last&&!busy)?still+1:0; last=now; if(Date.now()-t>5000&&still>=2) break; }
await down(); await p.waitForTimeout(4000); await p.screencast.stop(); await p.screenshot({path:D+'/out/6-end.png',scale:'css'}); console.log(last.split('Stop Demo in Review now.').pop().slice(0,400)); process.exit(0);
