// Lamba Altında detay standardı örneği (2026-12-02): "Ataşı kim icat etti?" Shorts'u, yeni çizim kitiyle.
// node kanallar/lamba-altinda/ornek-detay.mjs → ornek-detay.json (gece rutini bu dosyayı örnek alır)
import fs from 'node:fs';

// Her sahnede tekrar kullanılan ataş yolu (yerel 120x360; yerlestir ile konum/ölçek/açı)
const ATAS = `const A=(cx,cy,r,a0,a1)=>ell(cx,cy,r,r,14,a0,a1),P=Math.PI;
const GEM=[...ln([0,300],[0,60],8),...A(60,60,60,P,2*P),...ln([120,60],[120,330],9),...A(75,330,45,0,P),...ln([30,330],[30,95],8),...A(60,95,30,P,2*P),...ln([90,95],[90,270],6)];
const VAALER=[...ln([0,330],[0,60],9),...A(60,60,60,P,2*P),...ln([120,60],[120,330],9)];
const yer=(p,x,y,s,a)=>p.map(([px,py])=>{const dx=(px-60)*s,dy=(py-190)*s;return [x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a)];});
const kagit=(x,y,w,hh,a,renk)=>{const c=Math.cos(a),s=Math.sin(a),p=[[0,0],[w,0],[w,hh],[0,hh]].map(([px,py])=>[x+px*c-py*s,y+px*s+py*c]);
 golge(()=>dolgu(p,[renk,'#e2d6bb'],{c:'#bfb08f',w:2}),{x:5,y:8,blur:10});for(let i=0;i<7;i++){const yy=40+i*((hh-60)/7);ink([[x+30*c-yy*s,y+30*s+yy*c],[x+(w-30-(i%3)*30)*c-yy*s,y+(w-30-(i%3)*30)*s+yy*c]],{w:3,c:'#b8ab90',amp:.3,seed:i+Math.round(x)});}};`;

const S = [
  { narration: 'Bu küçük ataşı kim icat etti? Sence bir Norveçli mi, yoksa bir İngiliz şirketi mi?', ifade: 'merakli',
    cizim: `${ATAS}
zemin('masa');kamera(1+.05*eo(pr(u,0,6)));
kagit(170,250,300,380,-.12,'#f7f1e3');kagit(330,230,300,380,.09,'#fbf7ec');
isik(160,40,520,{a:.5});
const g=yer(GEM,500,420,.95,-.35+Math.sin(T*1.2)*.12);tabanGolge(520,640,120);metal(g,{w:13});parilti(g,{w:9});
const n=w('Norveçli'),b=w('İngiliz');
kart(40,40,400,110,{a:eo(pr(u,n,n+.4)),c:'#BA0C2F'});if(u>n){bayrak('no',60,57,.95);txt('NORVEÇLİ',300,115,42,{c:'#fff',a:eo(pr(u,n,n+.4)),w:900});}
kart(560,40,400,110,{a:eo(pr(u,b,b+.4)),c:'#2b5fd9'});if(u>b){bayrak('uk',580,57,.95);txt('İNGİLİZ ŞİRKETİ',820,115,36,{c:'#fff',a:eo(pr(u,b,b+.4)),w:900});}
txt('?',880,560,160,{c:K.lamba,a:.6+.4*Math.sin(T*4)});` },
  { narration: 'Bin sekiz yüz doksan dokuzda Norveçli Johan Vaaler bir ataş patenti aldı.', ifade: 'anlatiyor',
    cizim: `${ATAS}
zemin('belge');kamera(1+.04*eo(pr(u,0,5)));
txt('PATENTSCHRIFT',500,110,58,{c:'#3a2410',w:700});
sayac(1899,500,185,52,w('Bin'),w('dokuzda')+.3,{c:'#6b4a25'});
ink(ln([200,215],[800,215],20),{w:2,c:'#6b4a25',pp:eo(pr(u,0,.8))});
const v=yer(VAALER,330,420,.85,0),p=eo(pr(u,w('Norveçli'),w('patenti')+.5));metal(v,{w:9,pp:p});if(p>=1)parilti(v,{w:6});
ink(ln([230,270],[230,580],10),{w:2,c:'#6b4a25',pp:eo(pr(u,w('patenti'),w('aldı')))});etk('Fig. 1',220,430,eo(pr(u,w('aldı'),w('aldı')+.4)),{al:'right',c:'#6b4a25'});
for(let i=0;i<6;i++)ink(ln([520,300+i*42],[880-(i%2)*80,300+i*42],8),{w:3,c:'#9a8460',seed:30+i,pp:eo(pr(u,.3+i*.15,.8+i*.15))});
const j=w('Johan');kart(470,560,500,100,{a:eo(pr(u,j-.2,j+.3)),fill:'rgba(25,16,8,.92)'});
if(u>j-.2){bayrak('no',490,572,.9);txt('Johan Vaaler',730,625,44,{c:'#fff',w:900,a:eo(pr(u,j-.2,j+.3))});}
ink([[800,640],[830,610],[850,645],[880,615],[930,638]],{w:4,c:K.lamba,pp:eo(pr(u,w('Vaaler'),w('Vaaler')+.9)),amp:.5,seed:9});` },
  { narration: 'Ama onun tasarımında bu ikinci kıvrım yoktu. Kâğıdı sıkı tutmuyordu.', ifade: 'dusunceli',
    cizim: `${ATAS}
zemin('masa');isik(500,20,600,{a:.4});
golge(()=>{dolgu([[430,600],[640,560],[646,576],[436,616]],['#1d2a44','#0b1220'],{w:2});dolgu([[640,560],[690,551],[646,576]],['#e0c06a','#9a7a2a'],{w:2});});
const d=w('Kâğıdı'),k=w('ikinci'),dus=eo(pr(u,d,d+1.1));
ctx.save();ctx.translate(-dus*40,dus*420);kagit(110,170,240,300,-.05-dus*.5,'#f7f1e3');ctx.restore();
ctx.save();ctx.translate(dus*30,dus*480);kagit(140,190,240,300,.04+dus*.4,'#fbf7ec');ctx.restore();
const v=yer(VAALER,250,330,.8,0);metal(v,{w:11});
if(dus>.3){const a=eo(pr(u,d+.4,d+.8));ink(ln([150,230],[350,430],8),{w:16,c:'#e23b2e',pp:a});ink(ln([350,230],[150,430],8),{w:16,c:'#e23b2e',pp:a,seed:4});}
const g=yer(GEM,720,330,.8,0);tabanGolge(730,520,80);metal(g,{w:11});parilti(g,{w:8});
const ka=eo(pr(u,k-.2,k+.3));ctx.save();ctx.translate(720,240);ctx.rotate(T*.8);ink(ell(0,0,70,55,40),{w:6,c:'#3fd16a',dash:[18,12],pp:ka});ctx.restore();
txt('İKİNCİ KIVRIM',720,150,40,{c:'#3fd16a',a:ka,w:900});
etk('1899 · tek kıvrım',250,640,eo(pr(u,0,.5)),{c:'#f4e9d2'});etk('bugünkü · çift kıvrım',720,640,eo(pr(u,.3,.8)),{c:'#f4e9d2'});` },
  { narration: "İkinci Dünya Savaşı'nda Norveçliler yakalarına ataş taktı: birlik ve direniş işareti.", ifade: 'endiseli',
    cizim: `${ATAS}
ctx.fillStyle=grad(0,0,0,H,['#1b2230','#2a3446']);ctx.fillRect(0,0,W,H);kamera(1+.06*eo(pr(u,0,6)),500,380);
dolgu([[0,40],[470,40],[350,700],[0,700]],['#3a475c','#26303f'],{w:0});dolgu([[1000,40],[530,40],[650,700],[1000,700]],['#36435a','#232c3a'],{w:0});
golge(()=>{dolgu([[470,40],[300,330],[410,470],[500,330]],['#44536b','#2f3b4e'],{c:'#151b25',w:5});dolgu([[530,40],[700,330],[590,470],[500,330]],['#3f4d64','#2b3648'],{c:'#151b25',w:5});});
dolgu([[440,40],[500,330],[560,40]],['#e6e0d2','#c9c2b2'],{w:0});dolgu([[485,40],[500,170],[515,40]],['#6a2626','#3e1515'],{w:0});
for(const y of [520,640]){ctx.fillStyle='#1a1f29';ctx.beginPath();ctx.arc(520,y,22,0,7);ctx.fill();ctx.fillStyle='#4a4f5a';ctx.beginPath();ctx.arc(514,y-5,5,0,7);ctx.arc(526,y+5,5,0,7);ctx.fill();}
const y0=w('yakalarına'),ya=eo(pr(u,y0,y0+.4));if(ya>0){ctx.save();ctx.globalAlpha=ya;const g=yer(GEM,360,290,.45,-.4);metal(g,{w:9});parilti(g,{w:6});ctx.restore();}
parcacik('kar',{adet:70});isik(200,0,500,{c:'200,215,255',a:.18});
kart(250,560,500,90,{fill:'rgba(10,12,18,.8)',c:'#c9d4e6',lw:2,a:eo(pr(u,0,.5))});txt('1940 - 1945 · NORVEÇ',500,620,40,{c:'#fff',w:900,a:eo(pr(u,0,.5))});
damga('BİRLİK',800,170,eo(pr(u,w('birlik'),w('birlik')+.4)),{c:'#e23b2e',aci:-.1});damga('DİRENİŞ',790,290,eo(pr(u,w('direniş'),w('direniş')+.4)),{c:'#e23b2e',aci:.08});` },
  { narration: "Bugünkü çift kıvrımlı ataşı ise İngiltere'deki Gem şirketi yaptı, hem de patentsiz.", ifade: 'gururlu',
    cizim: `${ATAS}
zemin('tugla');bayrak('uk',40,40,1.1);txt("İNGİLTERE · 1890'lar",200,100,40,{c:'#fff',w:900,al:'left',a:eo(pr(u,w('İngiltere'),w('İngiltere')+.4))});
golge(()=>dolgu([[180,170],[820,170],[820,520],[180,520]],['#5a6068','#2f3338'],{c:'#16181b',w:6}));
for(const [x,yon] of [[290,1],[710,-1]]){ctx.save();ctx.translate(x,260);ctx.rotate(T*2*yon);ctx.fillStyle='#7d838b';for(let k=0;k<8;k++){ctx.rotate(P/4);ctx.fillRect(-8,-62,16,20);}ctx.beginPath();ctx.arc(0,0,48,0,7);ctx.fill();ctx.fillStyle='#2a2d31';ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.restore();}
const bk=eo(pr(u,.2,3));metal(ln([200,470],[200+260*(1-bk),470],8),{w:11});
const g=yer(GEM,520,350,.6,0);metal(g,{w:10,pp:bk});if(bk>=1)parilti(g,{w:7});
const ga=eo(pr(u,w('Gem')-.2,w('Gem')+.4));if(ga>0){ctx.save();ctx.globalAlpha=ga;golge(()=>dolgu([[330,540],[670,540],[650,690],[350,690]],['#d0473a','#8f2a1f'],{c:'#5a1a12',w:5}));
kart(380,560,240,100,{fill:'#f4e9d2',c:'#5a1a12',lw:3,r:8});txt('GEM',500,630,64,{c:'#8b2a1e',w:900});
for(let i=0;i<5;i++){const dd=((u*.9+i*.25)%1.4);if(dd<1){metal(yer(GEM,430+i*35,380+dd*180,.13,i+dd*3),{w:5});}}ctx.restore();}
damga('PATENTSİZ',790,610,eo(pr(u,w('patentsiz'),w('patentsiz')+.4)),{aci:-.15,size:50});` },
  { narration: 'Doğru cevap: İngiliz şirketi. Kaçırmamak için abone olun, takip edin.', ifade: 'gulumsuyor',
    cizim: `${ATAS}
zemin('masa');isik(160,40,520,{a:.5});const g=yer(GEM,500,400,1,-.2+Math.sin(T)*.1);tabanGolge(520,640,130);metal(g,{w:14});parilti(g,{w:10});
const a=eo(pr(u,w('İngiliz')-.2,w('İngiliz')+.3));kart(160,40,680,110,{fill:'rgba(20,40,20,.92)',c:'#3fd16a',lw:6,a});txt('B · İNGİLİZ ŞİRKETİ',500,115,48,{c:'#fff',w:900,a});` },
];

const job = {
  id: 'ornek-detay-atas', channelId: 'UCPtL84Agfh5hzoTQqE4jD0w', type: 'short', format: 'cizim', title: 'Ataşı Kim İcat Etti? 📎',
  baslikKart: ['Ataşı kim', 'icat etti?'], rozet: 'Eşyaların Hikâyesi', acilis: false,
  soru: { metin: 'Sence kim icat etti?', a: 'Norveçli', b: 'İngiliz şirketi', dogru: 'b' },
  kapanis: { soru: 'Masanda hâlâ ataş var mı?', alt: 'Yorumlara yaz' },
  kaynaklar: [{ url: 'https://en.wikipedia.org/wiki/Paper_clip', not: 'Vaaler 1899 Alman patenti; Gem tasarımı patentsiz İngiliz; Norveç’te savaş yıllarında yakaya ataş' }],
  scenes: S,
};
fs.writeFileSync(new URL('./ornek-detay.json', import.meta.url), JSON.stringify(job, null, 1));
console.log(S.map((s, i) => `${i + 1}: ${s.cizim.length} karakter`).join(' · '));
