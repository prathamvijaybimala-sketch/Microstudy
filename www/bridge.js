// Reading pages and learning additions have independent progress.
function compareTable(caption,rows){
 return '<div class="comparison"><table><caption>'+caption+'</caption>'+rows.map((row,i)=>'<tr>'+row.map((cell,j)=>i&&j?'<td>'+cell+'</td>':'<th scope="'+(i?'row':'col')+'">'+cell+'</th>').join('')+'</tr>').join('')+'</table></div>'
}
const examples={
 a04:compareTable('Draw the O-antigen branches first', [['Group','Next level','What to write'],['O1','Biotype','Classical or El Tor'],['O1','Serotype','Ogawa, Inaba or Hikojima'],['O139','Bengal','Separate encapsulated group'],['Others','Non-O1, non-O139','Typically sporadic disease']]),
 a19:compareTable('Revised Jones criteria · 2015', [['Joint or minor finding','Low risk','Moderate or high risk'],['Major joint criterion','Polyarthritis','Monoarthritis, polyarthritis or polyarthralgia¹'],['Minor joint criterion','Polyarthralgia','Monoarthralgia'],['Fever','≥38.5 °C','≥38.0 °C'],['ESR in 1 hour','≥60 mm','≥30 mm'],['CRP','≥3 mg/dL','≥3 mg/dL']])+'<p class="tip pad">¹ Exclude other causes. Count a joint finding once. ESR and CRP form a single inflammatory criterion.</p>',
 a25:compareTable('Typical CSF patterns', [['Pattern','Cells','Protein','Glucose'],['Pyogenic','Neutrophils','High','Low'],['TB','Lymphocytes','High','Low'],['Viral','Lymphocytes','Mild rise','Normal']]),
 a02:compareTable('Three reasons for recurrence', [['Event','Source'],['Relapse','Dormant liver form, vivax or ovale'],['Recrudescence','Blood-stage infection persists'],['Reinfection','Another infective mosquito bite']]),
 d24:compareTable('Build a case answer', [['Stage','Clues','Evidence'],['Early','Fever, calf pain, red eyes','Molecular evidence may precede IgM'],['Immune','Recurrent fever or meningism','Antibody response more informative'],['Severe disease','Jaundice, renal injury, bleeding','Assess organ dysfunction urgently']]),
 a05:compareTable('Envelope labels from inside to outside', [['Layer','Gram positive','Gram negative'],['Inner membrane','Present','Present'],['Cell wall','Thick peptidoglycan, teichoic acids','Thin peptidoglycan in periplasm'],['Outer membrane','Absent','Porins and LPS']]),
 a09:compareTable('Typical HBV profiles', [['State','HBsAg','Anti-HBc','Anti-HBs'],['Acute','+','IgM +','−'],['Window','−','IgM +','−'],['Chronic','+','Total +','Usually −'],['Recovered','−','Total +','+'],['Vaccinated','−','−','+']]),
 d23:compareTable('Rejection timeline', [['Type','Typical onset','Main clue'],['Hyperacute','Minutes to hours','Preformed antibodies, thrombosis'],['Acute','Days to weeks or later','T-cell or antibody injury'],['Chronic','Months to years','Fibrosis and vessel narrowing']])
}
const lanes=['All notes','Added information','Exam notes','Short notes']
const groups=revision.trim().split('\n').filter(l=>l.trim()).map(l=>{
 const [key,u,links,ranks,pages,title,prompt,body,check]=l.split('|')
 const rank=ranks==='-'?[]:ranks.split(',').map(Number)
 return {key,u:+u,linked:links==='-'?[]:links.split(',').map(Number),rank,pages,title,prompt,body:body.split('~').map(t=>t.split('^')),check,lane:{a:1,d:2,s:3}[key[0]]}
}).sort((a,b)=>Number(a.lane===3)-Number(b.lane===3))
// Study high-mark cases and frequent topics first. Use the broad guide frequency
// only to order work, never as a probability of a future question.
const coreOrder='d24 a04 a12 a02 a25 d23 a05 a10 d45 a13 a26 a11 a27 a28 a29 d44 d18 a17 a01 a03 d06 a07 a08 a09 a19'.split(' ')
const firstPass=()=>coreOrder.map(gapBy)
let filterLane=0,filterUnit=-1,filterState='',term='',activeKey='',fromTopic=0
const gapBy=k=>groups.find(g=>g.key===k)
const byTopic=x=>groups.filter(g=>g.linked.includes(x.id))
const gapState=k=>s.gapProgress?.[k]||{}
const gapRead=g=>gapState(g.key).read
const pending=g=>!gapRead(g)||gapState(g.key).again
const gapBadge=g=>'<span class="gapbadge lane'+g.lane+'">'+lanes[g.lane]+'</span>'
const gapStatus=g=>gapState(g.key).again?'Retry':gapState(g.key).recalled?'Recalled':gapRead(g)?'Read':''
const gapRow=(g,topic=0)=>B("openGap('"+g.key+"',"+topic+")",'<div class="grow">'+gapBadge(g)+'<b>'+g.title+'</b><small>'+titles[g.u]+(gapStatus(g)?' · '+gapStatus(g):'')+'</small></div>'+chev,'item gaprow')
const dueNow=g=>gapState(g.key).again||gapState(g.key).due>0&&gapState(g.key).due<=Date.now()
function freshGap(k,atlas=false){filterLane=0;filterState='';filterUnit=-1;term='';openGap(k,0,atlas)}
function startPanel(){
 const n=groups.filter(gapRead).length
 const next=groups.find(dueNow)||firstPass().find(pending)||groups.find(g=>g.rank.length&&pending(g))||groups.find(pending)||groups.find(g=>!gapState(g.key).recalled)||groups[0]
 const todo=groups.filter(dueNow).length
 return '<section class="box pad gapPanel"><div class="between"><span class="eyebrow">After your notes</span><small>'+n+' / '+groups.length+' read</small></div><h2>'+next.title+'</h2><p>'+next.prompt+'</p><div class="flex">'+B("freshGap('"+next.key+"')",dueNow(next)?'Try again':'Study now')+B('showGaps()','All study notes','secondary')+B('paperMenu()','Written practice','soft')+'</div>'+planPanel()+'<div class="gapnav">'+mapButtons()+B("showGaps(0,-1,'core')",'Priority pass · '+firstPass().filter(gapRead).length+'/25','link')+(todo?B("showGaps(0,-1,'due')",'Due · '+todo,'link'):'')+'</div></section>'
}
function inTopic(x){
 const a=byTopic(x)
 return a.length?'<div class="box"><h3 class="gaphead">Beyond your scans</h3>'+a.map(g=>gapRow(g,x.id)).join('')+'</div>':''
}
function findGaps(q){
 const parts=q.toLowerCase().trim().split(/\s+/)
 return groups.filter(g=>parts.every(k=>[g.title,g.prompt,noteSearch(g.key),g.body.flat().join(' '),g.check,titles[g.u],...g.linked.map(i=>get(i).t)].join(' ').toLowerCase().includes(k)))
}
function filtered(){
 const matches=findGaps(term)
 const base=filterState==='core'?firstPass().filter(g=>matches.includes(g)):matches
 return base.filter(g=>(!filterLane||filterLane===g.lane)&&(filterUnit<0||filterUnit==g.u)&&(!filterState||filterState==='core'||(filterState==='exam'?g.rank.length:filterState==='sweep'?!g.rank.length:filterState==='due'?dueNow(g):filterState==='retry'?gapState(g.key).again:filterState==='read'?gapRead(g):!gapRead(g))))
}
function showGaps(l=0,u=-1,state=''){filterLane=l;filterUnit=u;term='';filterState=state;listGaps()}
function listGaps(){
 render(0,'<div class="pane">'+B('home()',I('ChevronLeft',16)+'Study','txt')+'<h1>After your notes</h1><p class="mb">After reading your scans, use Added information for the exam details, then Exam notes for full answers. Quick sweep includes lower-priority extras and short notes. Open Detailed notes for numbered points and flowcharts, or Summary for the original revision text.</p><div class="box pad"><input type="search" id="gq" placeholder="Find a disease, sign or exam point" aria-label="Search study notes" oninput="term=this.value;gapResults()"><div class="gselect"><select aria-label="Depth" id="gl" onchange="filterLane=+this.value;gapResults()">'+lanes.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><select aria-label="Unit" id="gu" onchange="filterUnit=+this.value;gapResults()"><option value="-1">All units</option>'+titles.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><select aria-label="Progress" id="gs" onchange="filterState=this.value;gapResults()"><option value="">Any progress</option><option value="core">Priority pass · 25</option><option value="exam">Exam groups</option><option value="sweep">Quick sweep</option><option value="due">Due now</option><option value="new">Unread</option><option value="retry">Retry</option><option value="read">Read</option></select></div></div><div id="gresults"></div></div>')
 $('#gq').value=term;$('#gl').value=filterLane;$('#gu').value=filterUnit;$('#gs').value=filterState;gapResults()
}
function gapResults(){
 const a=filtered()
 $('#gresults').innerHTML='<div class="between mb"><small>'+a.length+(a.length===1?' note · ':' notes · ')+a.filter(gapRead).length+' read</small>'+B('showGaps()','Reset filters','link')+'</div><div class="box">'+(a.map(g=>gapRow(g)).join('')||'<p class="pad">No matches. Change a filter or search term.</p>')+'</div>'
}
function openGap(k,id=0,atlas=false){
 mapOrigin=atlas;activeKey=k;fromTopic=id;s.lastGap=k;save()
 const g=gapBy(k),x=id?get(id):null
 const refs=g.rank.length?'Exam guide · '+g.rank.map(r=>'#'+r).join(', ')+(g.key==='d24'?' · Two 15-mark cases':g.key==='a04'?' · 5 appearances in the group':g.rank[0]<=6?' · Frequent group':g.rank[0]<=11?' · 4 appearances in the group':''):'Further reading'
 const hide=mapOrigin||filterState==='core'||filterState==='due'||(gapState(k).read&&!gapState(k).again)
 const content=g.body.map(([t,v])=>'<section><h3>'+t+'</h3>'+v.split('•').map(p=>'<p>'+p+'</p>').join('')+'</section>').join('')
 render(0,'<article class="pane studytext"><div class="between">'+B(x?'lesson('+id+')':'mapOrigin?mapBack():listGaps()' ,I('ChevronLeft',17)+(x?'Back to topic':mapOrigin?'Back to map':'Study notes'),'txt')+gapBadge(g)+'</div><h1>'+g.title+'</h1><div class="sub mb">'+titles[g.u]+' · '+refs+'</div><div class="box pad examcue"><span class="eyebrow">Try from memory</span><h3>'+g.prompt+'</h3>'+B("document.getElementById('written').open=true;document.getElementById('written').scrollIntoView()",'Detailed notes','link')+B("document.getElementById('brief').open=true;document.getElementById('brief').scrollIntoView()",'Summary','link')+'</div><details class="box written" id="written" '+(hide?'':'open')+'><summary>Detailed notes</summary>'+notebook(g)+(examples[k]||'')+'</details><details class="box written" id="brief"><summary>Summary</summary>'+content+'</details>'+connected(k)+'<div class="box pad"><h3>Check your answer</h3><details class="keypoints"><summary>Reveal scoring points</summary><p>'+g.check+'</p></details><div id="gmark" class="flex"></div></div><div class="box pad"><b>Source and revision</b><p>Sastry &amp; Bhat, 3rd ed. · '+g.pages+'</p><small>Printed book references. Notes include exam context and selected updates. Verify changing clinical guidance with your course.</small><div class="flex mt">'+g.linked.map(i=>B('lesson('+i+')',get(i).t,'secondary')).join('')+'</div></div><div class="between mb">'+B('listGaps()','All notes','txt')+(mapOrigin?B('mapBack()','Back to map'):B('nextGap()','Next note '+I('ChevronRight',16)))+'</div></article>')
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
 save();gapControls();if(n===2)say(old.streak?'Review in '+Math.min(30,Math.pow(3,old.streak))+' days':'Review tomorrow')
}
function nextGap(){
 const a=filtered(),full=a.findIndex(g=>g.key===activeKey)
 const next=a.slice(full+1).find(pending)||a.find(g=>g.key!==activeKey&&pending(g))||a[full+1]
 if(next)openGap(next.key);else listGaps()
}
