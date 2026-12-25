import fs from 'fs';import {execFileSync} from 'child_process';
const K=process.env.DEPO||'C:/Users/DeliKurt/Desktop/otomasyon ile videolar yayınlama';
process.env.ELEVENLABS_API_KEY||=fs.readFileSync(K+'/secrets/elevenlabs-key','utf8').trim();
const {elevenScene}=await import((await import('url')).pathToFileURL(K+'/engine/src/pipeline/elevenlabs.js').href);
const S=JSON.parse(fs.readFileSync('public/script.json'));fs.mkdirSync('ses',{recursive:true});fs.mkdirSync('public/data',{recursive:true});
let t=S.lead;const lines=[],words=[],chunks=[];const SR=48000;const sus=(s)=>Buffer.alloc(Math.round(s*SR)*2);chunks.push(sus(t));
for(const [i,l] of S.lines.entries()){
 const f=`ses/${i}.json`;let r=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):null;
 if(r?.text!==l.text){const x=await elevenScene(l.text,{voiceId:process.env.EZELDEN_VOICE_ID||'JBFqnCBsd6RMkjVDRZzb',speed:1.12,voiceSettings:{stability:.42,similarity_boost:.85,style:.3}},`ses/${i}.mp3`);r={text:l.text,words:x.words};fs.writeFileSync(f,JSON.stringify(r));}
 execFileSync(process.env.FFM||'ffmpeg',['-y','-v','error','-i',`ses/${i}.mp3`,'-ar',String(SR),'-ac','1',`ses/${i}.wav`]);
 const w=fs.readFileSync(`ses/${i}.wav`);let b=w.subarray(w.indexOf('data')+8);
 const son=r.words.at(-1),bas=r.words[0];const a=Math.max(0,Math.round((bas.t-.05)*SR))*2,z=Math.min(b.length,Math.round((son.t+son.d+.2)*SR)*2);b=b.subarray(a,z);
 const kay=a/2/SR,d=b.length/2/SR;const tok=l.text.split(/\s+/);if(tok.length!==r.words.length)console.log('FARK',i);
 r.words.forEach((x,k)=>words.push({w:tok[k]??x.w,line:i,s:+(t+x.t-kay).toFixed(3),e:+(t+x.t-kay+x.d).toFixed(3)}));
 lines.push({i,text:l.text,start:+t.toFixed(3),end:+(t+d).toFixed(3)});console.log(i,t.toFixed(2),(t+d).toFixed(2));
 chunks.push(b,sus(S.gap));t+=d+Math.round(S.gap*SR)/SR;
}
const pcm=Buffer.concat(chunks);const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
fs.writeFileSync('public/data/narration.wav',Buffer.concat([h,pcm]));
fs.writeFileSync('public/data/lines.json',JSON.stringify({duration:+(lines.at(-1).end+S.outro).toFixed(3),lines}));fs.writeFileSync('public/data/words.json',JSON.stringify(words));
