// Smoke-test the bundled study screens before assembling Android.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const read=name=>fs.readFileSync('www/'+name,'utf8')
const els=new Map()
const el=key=>{if(!els.has(key))els.set(key,{innerHTML:'',style:{},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},getBoundingClientRect(){return {top:90}},focus(){}});return els.get(key)}
const ctx={confirm:()=>true,clearTimeout(){},setTimeout(){},window:{scrollTo(){}},document:{querySelector:el,addEventListener(){},querySelectorAll:()=>[]},localStorage:{getItem(){return null},setItem(){}},assert,console}
for(let file of ['icons.js','data.js','revision.js','notebook.js','bridge.js','atlas.js','papers.js','app.js']) vm.runInNewContext(read(file),ctx,{filename:file})
vm.runInNewContext(`
assert.equal(data.length,128);assert.equal(all.length,256)
assert.equal(new Set(groups.flatMap(g=>g.rank)).size,60)
assert.equal(new Set(groups.map(x=>x.key)).size,groups.length)
assert.equal(Object.keys(notebookData).length,groups.length)
for(const g of groups){
 assert(g.title&&g.prompt&&g.check&&g.pages&&g.lane&&g.u<titles.length,g.key)
 assert(g.body.every(a=>a.length===2&&a.every(Boolean)),g.key)
 assert(g.linked.every(n=>get(n)),g.key)
 openGap(g.key);assert(main.innerHTML.includes(g.title))
 const sheet=notebookData[g.key]
 assert(sheet.length>=3&&sheet[0],g.key)
 assert(sheet.slice(1).every(([h,refs,ps])=>h&&ps.length&&refs.every(id=>notePage(id)>0)),g.key)
 assert(sheet.slice(1).some(([h,refs])=>refs.length),g.key)
 for(const fragment of ['<summary>Detailed notes','<summary>Summary','class="sequence"',g.body[0][0]])assert(main.innerHTML.includes(fragment),g.key)
 if(window.bookLines){
  assert(main.innerHTML.includes('Book lines only'))
  for(const id of sheet.slice(1).flatMap(row=>row[1]))assert(window.bookLines[id]&&main.innerHTML.includes(noteEscape(window.bookLines[id])),id)
 }
}
for(const t of data){
 assert(t.pages.every(n=>n>0&&n<=410))
 lesson(t.id);assert(main.innerHTML.includes(t.t))
 start(1,[t.id]);assert(main.innerHTML.includes(t.q))
 start(2,[2*t.id]);flip();assert($('#face').innerHTML.includes(t.c[0][1]))
}
for(let n=1;n<=410;n++){reader(n);assert(modal.innerHTML.includes('data-page="'+n+'"'))}
assert.equal(groups.length,145)
assert(findGaps('Hikojima').some(g=>g.key==='a04'))
assert.equal(noteEscape('<x&y>'),'&lt;x&amp;y&gt;')
assert.equal(chapters.length,97)
assert.equal(new Set(chapters.map(c=>c.n.split('.')[0])).size,91)
assert.equal(rankNames.length,60)
assert.equal(examMap.length,147)
assert.deepEqual(new Set(chapters.flatMap(c=>c.keys)),new Set(groups.map(g=>g.key)))
assert.deepEqual(new Set(examMap.flatMap(c=>c.keys)),new Set(groups.filter(g=>g.rank.length).map(g=>g.key)))
for(const t of data)assert(byTopic(t).length,t.t)
for(const q of examMap){
 assert(q.m&&q.focus&&q.s.length&&q.p>=5&&q.p<=11)
 assert(q.keys.every(k=>gapBy(k)))
 assert(q.r.length&&q.r.every(n=>rankNames[n-1]))
}
for(let i=1;i<=60;i++)assert(examRows(i).length)
let path=[]
for(const [l,st] of [[1,'exam'],[2,''],[0,'sweep']]){
 showGaps(l,-1,st)
 const list=filtered();assert(list.length)
 console.log('Reading queue',l,list.length)
 path.push(...list.map(g=>g.key))
}
assert.equal(path.length,groups.length);assert.equal(new Set(path).size,groups.length)
studyMap(0);assert($('#maplist').innerHTML.includes('60 groups'))
mapFilter='15';mapTerm='flood';drawMap()
assert($('#maplist').innerHTML.includes('Leptospirosis'))
viaMap('d24');assert(main.innerHTML.includes('Back to map'));assert(!main.innerHTML.includes('id="written" open'))
mapBack();assert.equal(mapTerm,'flood');assert.equal(mapFilter,'15')
studyMap(1);assert($('#maplist').innerHTML.includes('97 sections'))
mapTerm='Ocular';drawMap();assert($('#maplist').innerHTML.includes('Ophthalmia'))
viaMap('s78c');assert(main.innerHTML.includes('chlamydial')||main.innerHTML.includes('Chlamydial'))
home();assert(main.innerHTML.includes('Step 4'))
assert(new Set(data.map(x=>x.q)).size===data.length)
assert(new Set(data.flatMap(x=>x.c.map(c=>c[0]))).size===all.length)

lesson(174);assert(main.innerHTML.includes('Gardner'))
showGaps(2);assert(filtered().some(g=>g.title.includes('Leptospirosis')))
openGap('d24');gapMark(1);assert(gapState('d24').again);gapMark(2);assert(!gapState('d24').again)
showGaps(0,-1,'core');assert.equal(filtered().length,25)
assert.equal(new Set(firstPass().map(g=>g.key)).size,25)
openGap('a04');assert(main.innerHTML.includes('<table>'));assert(!main.innerHTML.includes('id="written" open'))
paperMenu()
assert.equal(sets.length,6)
sets.forEach((qs,i)=>{
 assert.deepEqual(qs.map(q=>cues(q).length),[15,5,5,5])
 assert(qs.every(q=>gapBy(q[0])))
 paper(i);assert(!main.innerHTML.includes(cues(qs[0])[0]))
 seal(i);assert(main.innerHTML.includes(cues(qs[0])[0]))
 qs.forEach((q,j)=>cues(q).forEach((v,k)=>fillCue(i,j,k,k<(j===0?9:4))))
 submitPaper(i);assert.equal(paperScore(s.mocks[i]),21)
 assert(main.innerHTML.includes('70%'));assert(validMocks(s.mocks))
})
paperMenu();assert(main.innerHTML.includes('6 of 6 first attempts'))
redoPaper(0);assert.equal(s.mocks[0].first,21)
progress();home()
console.log(data.length,'lessons',groups.length,'reading notes',all.length,'cards')
`,ctx)
for(const f of ['offline.js','pack.js']) new vm.Script(read(f))
