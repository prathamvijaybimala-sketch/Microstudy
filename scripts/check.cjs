// Smoke-test the bundled study screens before assembling Android.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const read=name=>fs.readFileSync('www/'+name,'utf8')
const els=new Map()
const el=key=>{if(!els.has(key))els.set(key,{innerHTML:'',style:{},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},getBoundingClientRect(){return {top:90}},focus(){}});return els.get(key)}
const ctx={clearTimeout(){},setTimeout(){},window:{scrollTo(){}},document:{querySelector:el,addEventListener(){},querySelectorAll:()=>[]},localStorage:{getItem(){return null},setItem(){}},assert,console}
for(let file of ['icons.js','data.js','revision.js','bridge.js','app.js']) vm.runInNewContext(read(file),ctx,{filename:file})
vm.runInNewContext(`
assert.equal(data.length,128);assert.equal(all.length,256)
assert.equal(new Set(groups.flatMap(g=>g.rank)).size,60)
assert.equal(new Set(groups.map(x=>x.key)).size,groups.length)
for(const g of groups){
 assert(g.title&&g.prompt&&g.check&&g.pages&&g.lane&&g.u<titles.length,g.key)
 assert(g.body.every(a=>a.length===2&&a.every(Boolean)),g.key)
 assert(g.linked.every(n=>get(n)),g.key)
 openGap(g.key);assert(main.innerHTML.includes(g.title))
}
for(const t of data){
 assert(t.pages.every(n=>n>0&&n<=410))
 lesson(t.id);assert(main.innerHTML.includes(t.t))
 start(1,[t.id]);assert(main.innerHTML.includes(t.q))
 start(2,[2*t.id]);flip();assert($('#face').innerHTML.includes(t.c[0][1]))
}
for(let n=1;n<=410;n++){reader(n);assert(modal.innerHTML.includes('data-page="'+n+'"'))}
lesson(174);assert(main.innerHTML.includes('Gardner'))
showGaps(2);assert(filtered().some(g=>g.title.includes('Leptospirosis')))
openGap('d24');gapMark(1);assert(gapState('d24').again);gapMark(2);assert(!gapState('d24').again)
progress();home()
console.log(data.length,'lessons',groups.length,'reading notes',all.length,'cards')
`,ctx)
for(const f of ['offline.js','pack.js']) new vm.Script(read(f))
