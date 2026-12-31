// Reading pages and learning additions have independent progress.
const lanes=['All notes','Added information','Exam notes','Short notes']
const groups=revision.trim().split('\n').filter(l=>l.trim()).map(l=>{
 const [key,u,links,ranks,pages,title,prompt,body,check]=l.split('|')
 const rank=ranks==='-'?[]:ranks.split(',').map(Number)
 return {key,u:+u,linked:links==='-'?[]:links.split(',').map(Number),rank,pages,title,prompt,body:body.split('~').map(t=>t.split('^')),check,lane:{a:1,d:2,s:3}[key[0]]}
}).sort((a,b)=>Number(a.lane===3)-Number(b.lane===3))
let filterLane=0,filterUnit=-1,filterState='',term='',activeKey='',fromTopic=0
const gapBy=k=>groups.find(g=>g.key===k)
const byTopic=x=>groups.filter(g=>g.linked.includes(x.id))
const gapState=k=>s.gapProgress?.[k]||{}
const gapRead=g=>gapState(g.key).read
const pending=g=>!gapRead(g)||gapState(g.key).again
const gapBadge=g=>'<span class="gapbadge lane'+g.lane+'">'+lanes[g.lane]+'</span>'
const gapStatus=g=>gapState(g.key).again?'Retry':gapState(g.key).recalled?'Recalled':gapRead(g)?'Read':''
const gapRow=(g,topic=0)=>B("openGap('"+g.key+"',"+topic+")",'<div class="grow">'+gapBadge(g)+'<b>'+g.title+'</b><small>'+titles[g.u]+(gapStatus(g)?' · '+gapStatus(g):'')+'</small></div>'+chev,'item gaprow')
function startPanel(){
 const n=groups.filter(gapRead).length
 const next=groups.find(g=>gapState(g.key).again)||groups.find(g=>gapState(g.key).due&&gapState(g.key).due<=Date.now())||groups.find(pending)||groups[0]
 return '<section class="box pad gapPanel"><div class="between"><span class="eyebrow">After your notes</span><small>'+n+' / '+groups.length+' read</small></div><h2>'+next.title+'</h2><p>'+next.prompt+'</p><div class="flex">'+B("openGap('"+next.key+"')",gapState(next.key).again?'Try again':'Study now')+B('showGaps()','All study notes','secondary')+'</div><div class="gapnav">'+[2,1,3].map(l=>B('showGaps('+l+')',lanes[l]+' · '+groups.filter(g=>g.lane===l).length,'link')).join('')+'</div></section>'
}
function inTopic(x){
 const a=byTopic(x)
 return a.length?'<div class="box"><h3 class="gaphead">Beyond your scans</h3>'+a.map(g=>gapRow(g,x.id)).join('')+'</div>':''
}
function findGaps(q){
 const parts=q.toLowerCase().trim().split(/\s+/)
 return groups.filter(g=>parts.every(k=>[g.title,g.prompt,g.body.flat().join(' '),g.check,titles[g.u],...g.linked.map(i=>get(i).t)].join(' ').toLowerCase().includes(k)))
}
function filtered(){
 return findGaps(term).filter(g=>(!filterLane||filterLane===g.lane)&&(filterUnit<0||filterUnit==g.u)&&(!filterState||(filterState==='retry'?gapState(g.key).again:filterState==='read'?gapRead(g):!gapRead(g))))
}
function showGaps(l=0,u=-1,state=''){filterLane=l;filterUnit=u;term='';filterState=state;listGaps()}
function listGaps(){
 render(0,'<div class="pane">'+B('home()',I('ChevronLeft',16)+'Study','txt')+'<h1>After your notes</h1><p class="mb">Start with the questions you could lose marks on. Each answer links back to a textbook section.</p><div class="box pad"><input type="search" id="gq" placeholder="Find a disease, sign or exam point" aria-label="Search study notes" oninput="term=this.value;gapResults()"><div class="gselect"><select aria-label="Depth" id="gl" onchange="filterLane=+this.value;gapResults()">'+lanes.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><select aria-label="Unit" id="gu" onchange="filterUnit=+this.value;gapResults()"><option value="-1">All units</option>'+titles.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><select aria-label="Progress" id="gs" onchange="filterState=this.value;gapResults()"><option value="">Any progress</option><option value="new">Unread</option><option value="retry">Retry</option><option value="read">Read</option></select></div></div><div id="gresults"></div></div>')
 $('#gq').value=term;$('#gl').value=filterLane;$('#gu').value=filterUnit;$('#gs').value=filterState;gapResults()
}
function gapResults(){
 const a=filtered()
 $('#gresults').innerHTML='<div class="between mb"><small>'+a.length+' notes · '+a.filter(gapRead).length+' read</small>'+B('showGaps()','Reset filters','link')+'</div><div class="box">'+(a.map(g=>gapRow(g)).join('')||'<p class="pad">No matches. Change a filter or search term.</p>')+'</div>'
}
function openGap(k,id=0){
 activeKey=k;fromTopic=id;s.lastGap=k;save()
 const g=gapBy(k),x=id?get(id):null
 const refs=g.rank.length?'Exam guide · '+g.rank.map(r=>'#'+r).join(', ')+(g.key==='d24'?' · Two 15-mark cases':g.key==='a04'?' · 5 appearances in the group':g.rank[0]<=6?' · Frequent group':g.rank[0]<=11?' · 4 appearances in the group':''):'Further reading'
 const hide=gapState(k).read||gapState(k).again
 const content=g.body.map(([t,v])=>'<section><h3>'+t+'</h3>'+v.split('•').map(p=>'<p>'+p+'</p>').join('')+'</section>').join('')
 render(0,'<article class="pane studytext"><div class="between">'+B(x?'lesson('+id+')':'listGaps()',I('ChevronLeft',17)+(x?'Back to topic':'Study notes'),'txt')+gapBadge(g)+'</div><h1>'+g.title+'</h1><div class="sub mb">'+titles[g.u]+' · '+refs+'</div><div class="box pad examcue"><span class="eyebrow">Try from memory</span><h3>'+g.prompt+'</h3>'+B("document.getElementById('written').open=true;document.getElementById('written').scrollIntoView()",'Read notes','link')+'</div><details class="box written" id="written" '+(hide?'':'open')+'><summary>Written notes</summary>'+content+'</details><div class="box pad"><h3>Check your answer</h3><details class="keypoints"><summary>Reveal scoring points</summary><p>'+g.check+'</p></details><div id="gmark" class="flex"></div></div><div class="box pad"><b>Source and revision</b><p>Sastry &amp; Bhat, 3rd ed. · '+g.pages+'</p><small>Printed book references. Notes include exam context and selected updates. Verify changing clinical guidance with your course.</small><div class="flex mt">'+g.linked.map(i=>B('lesson('+i+')',get(i).t,'secondary')).join('')+'</div></div><div class="between mb">'+B('listGaps()','All notes','txt')+B('nextGap()','Next note '+I('ChevronRight',16))+'</div></article>')
 gapControls()
}
function gapControls(){
 const st=gapState(activeKey)
 $('#gmark').innerHTML=B('gapMark(0)',st.read?'Read · Undo':'Mark read','secondary')+B('gapMark(1)',st.again?'Retry saved':'Review again','soft')+B('gapMark(2)',st.recalled?'Recalled ✓':'Recalled')
}
function gapMark(n){
 const old=gapState(activeKey)
 s.gapProgress??={}
 s.gapProgress[activeKey]=n===0?{...old,read:!old.read}:{read:true,again:n===1,recalled:n===2,due:n===2?Date.now()+86400000*Math.min(30,Math.pow(3,old.streak||0)):null,streak:n===2?(old.streak||0)+1:0}
 save();gapControls();if(n===2)say('Review in '+Math.min(30,Math.pow(3,old.streak||0))+' days')
}
function nextGap(){
 const full=groups.findIndex(g=>g.key===activeKey),a=filtered()
 const next=a.find(g=>groups.indexOf(g)>full)||a.find(g=>g.key!==activeKey&&pending(g))
 if(next)openGap(next.key);else listGaps()
}
