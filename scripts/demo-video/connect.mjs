// Records only the consent page: waits (unrecorded) through any sign-in, stops when the page leaves consent.
import {attach,D} from './lib.mjs';
const {c}=await attach(); const main=c.pages().find(x=>x.url().includes('chatgpt.com'));
await main.getByText('Connect another account').click({timeout:15000}); await main.getByText('Continue to HaakCo Hosting').click({timeout:15000});
let p; for(let i=0;i<40&&!p;i++){ p=c.pages().find(x=>x.url().includes('hosting.haak.co')); await main.waitForTimeout(500); }
if(!p){console.log('no hosting page',c.pages().map(x=>x.url().split('?')[0]));process.exit(1);}
let last=''; const end=Date.now()+25*60e3;
const say=()=>{const u=p.url().split('?')[0]; if(u!==last){last=u;console.log(new Date().toISOString().slice(11,19),u);} return u;};
while(Date.now()<end && !p.isClosed()){ if(say().includes('/auth/consent') && await p.getByRole('button',{name:'Approve access'}).isVisible().catch(()=>false)) break; await main.waitForTimeout(700); }
if(p.isClosed()){console.log('closed before consent');process.exit(1);}
const who=await p.locator('body').innerText(); console.log('account:',/openai|review/i.test(who.split('requests access as')[1]?.slice(0,90)??'')?'REVIEWER':'NOT REVIEWER');
await p.setViewportSize({width:1280,height:800}).catch(()=>{});
await p.screencast.start({path:`${D}/out/1-consent.webm`,size:{width:1280,height:800}}); console.log('RECORDING consent');
while(Date.now()<end && !p.isClosed() && say().includes('/auth/consent')) await main.waitForTimeout(300);
await p.screencast.stop().catch(e=>console.log(e.message.split('\n')[0])); console.log('consent finished');
await main.waitForTimeout(6000); for(const x of c.pages()) console.log(x.url().split('?')[0]);
const cp=c.pages().find(x=>x.url().includes('chatgpt.com')); await cp.screenshot({path:`${D}/out/after.png`,scale:'css'}).catch(()=>{});
process.exit(0);
