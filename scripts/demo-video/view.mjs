// Records each finished answer scrolled into view; sends no messages. ChatGPT unloads far-away messages, so scroll to find them.
import {attach,D} from './lib.mjs';
const {c}=await attach(); const p=c.pages().find(x=>x.url().includes('chatgpt.com')); p.setDefaultTimeout(4000); await p.setViewportSize({width:1280,height:800}); await p.mouse.move(640,400);
for (const [n,q,hold] of [['5b','Find the Hosting instructions for deploying an application.',5500],['4b','What is the deployed status of Demo in Review?',4000],['3b','List the applications in the Review environment.',4000]]) {
  const el=p.getByText(q).last(); for(let i=0;i<40;i++){ const b=await el.count()?await el.boundingBox():null; if(b&&b.y>60) break; await p.mouse.wheel(0,-200); await p.waitForTimeout(100); }
  for(let i=0;i<6;i++){ const y=(await el.boundingBox()).y; if(Math.abs(y-90)<12) break; await p.mouse.wheel(0,y-90); await p.waitForTimeout(250); }
  await p.screencast.start({path:`${D}/out/${n}.webm`,size:{width:1280,height:800}}); await p.waitForTimeout(hold); await p.screencast.stop(); await p.screenshot({path:`${D}/out/${n}.png`,scale:'css'});
}
process.exit(0);
