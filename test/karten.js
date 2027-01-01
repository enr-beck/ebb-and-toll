// Prüft die Wirkung der allgemeinen Karten einzeln. Aufruf: node test/karten.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=['data.js','engine.js'].map(f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8').replace("'use strict';",'')).join('\n');
vm.runInThisContext(src+`
;let ok=0,bad=0;const ist=(n,a,b)=>{JSON.stringify(a)===JSON.stringify(b)?ok++:(bad++,console.log('FEHLER',n,'ist',a,'soll',b))};
const auf=(i,o={})=>{neueKampagne('D',0,'nebel',10,5);G.rel=[];Object.assign(G,o.g||{});kampf(['ochse'],'K');B.blk=0;B.p={};B.start=0;B.tide=o.t||0;B.tl=2;B.hand=[neuK(i,o.u||0),...(o.h||[]).map(x=>neuK(x))];B.disc=(o.d||[]).map(x=>neuK(x));Object.assign(B.p,o.p||{});B.en[0].hp=B.en[0].max=200;B.en[0].blk=0;if(o.vor)o.vor();spiele(0,B.en[0].k);};
const weg=()=>200-B.en[0].hp;
auf('treibnetz',{d:['hieb']});ist('Treibnetz',[B.blk,B.hand.map(c=>c.i),B.disc.map(c=>c.i)],[6,['hieb'],['treibnetz']]);
auf('bugwelle');ist('Bugwelle Ebbe',[weg(),B.blk],[8,0]);auf('bugwelle',{t:1});ist('Bugwelle Flut',[weg(),B.blk],[8,5]);
auf('sandbank');ist('Sandbank Ebbe',[B.blk,B.e],[5,3]);auf('sandbank',{t:1});ist('Sandbank Flut',[B.blk,B.e],[5,2]);
auf('keule',{g:{holz:4}});ist('Keule 4',weg(),16);auf('keule',{g:{holz:30}});ist('Keule max',weg(),22);
auf('ballast',{h:['schlick','hieb','reue']});ist('Ballast',[B.blk,B.exh.length,B.hand.filter(c=>KARTEN[c.i].t==='L').length,B.hand.length],[4,2,0,3]);
auf('ueberbord',{h:['hieb']});ist('Über Bord',[B.exh.map(c=>c.i),B.hand.length],[['hieb'],3]);
auf('letztelaterne');ist('Laterne voll',B.blk,10);auf('letztelaterne',{g:{hp:30}});ist('Laterne knapp',[B.blk,B.exh.length],[20,1]);
auf('mondkraft');KIPP();KIPP();ist('Mondkraft',B.p.kraft,2);
auf('strandfeuer',{h:['vesper']});spiele(0);ist('Strandfeuer',B.blk,8);
auf('haende',{h:['hieb','wehr','wehr']});ist('Alle Mann',weg(),9);
auf('gesichter');ist('Gesichter Ebbe',[weg(),B.blk],[12,0]);auf('gesichter',{t:1});ist('Gesichter Flut',[weg(),B.blk],[0,12]);
auf('rudelruf',{g:{gef:['nis']},vor:()=>{B.cd.nis=3}});ist('Ruf',[B.cd.nis,B.hand.length],[0,1]);
auf('memento',{h:['ballast','schlick']});spiele(0);ist('Memento+Ballast',B.klang,2);
for(const i in KARTEN)for(const u of[0,1]){const k=KARTEN[i],n=(u?k.u:k.v).length;for(const m of k.x.matchAll(/\\{[db]?(\\d)\\}/g))if(+m[1]>=n){bad++;console.log('Platzhalter',i)}}
console.log(ok,'in Ordnung,',bad,'Fehler;',pool('N').length,'allgemeine Karten zu finden,',Object.keys(KARTEN).length,'gesamt');process.exitCode=bad?1:0;`);
