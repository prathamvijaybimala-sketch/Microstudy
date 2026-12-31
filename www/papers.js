// Original prompts inspired by the guide. Each scoring cue is one practice point.
const sets = [
[
['d24','A farmer has fever after flooding, calf tenderness, red eyes, jaundice and renal impairment. Identify the illness and exposure, explain the clinical phases, and discuss evidence, complications and prevention.',
'Leptospirosis with severe icteric disease (Weil disease)|Pathogenic Leptospira, a spirochaete|Animal urine contaminating soil or water|Entry via cuts or mucous membranes|Calf myalgia and non-purulent conjunctival suffusion|Early leptospiraemic febrile illness|Immune phase with possible aseptic meningitis|Kidney injury and jaundice reflect multisystem involvement|Pulmonary haemorrhage, shock or myocarditis|Early molecular evidence may precede detectable antibody|Early negative IgM cannot safely exclude infection|Later serology and MAT or a rise in paired titres|Check renal function, platelets and liver indices|Prompt appropriate antibiotics and organ support in severe illness|Protective footwear, sanitation or rodent control'],
['a04','Draw the Gardner–Venkatraman classification. Place El Tor, Ogawa and Bengal correctly.','Somatic O antigen is the basis|O1, O139 and non-O1/non-O139 branches|Classical and El Tor are O1 biotypes|Ogawa, Inaba and Hikojima are O1 serotypes|O139 Bengal is a separate encapsulated group'],
['a07','Give two stewardship strategies and explain how you would measure impact.','Restriction or pre-authorisation|Audit with feedback|Process measure with denominator|DOT or DDD with correct meaning|Resistance or adverse outcomes alongside antibiotic use'],
['a29','Contrast anaphylaxis, Arthus reaction and serum sickness.','Anaphylaxis is rapid and systemic|IgE, mast cells and mediator release in classic anaphylaxis|Arthus is local, often within hours|Serum sickness is delayed and systemic with rash and joint symptoms|Both latter reactions involve immune complexes']
],[
['a04','A child develops profuse, painless rice-water stools and signs of shock. Explain the likely diagnosis, diarrhoea mechanism, consequences, diagnostic evidence and prevention.',
'Cholera due to Vibrio cholerae|Faecal–oral exposure through contaminated food or water|O1 or O139 association with epidemic disease|Small-bowel colonisation with little mucosal invasion|B component binds GM1|Active component alters Gs signalling|Adenylate cyclase activity and cAMP increase|Chloride secretion and reduced net salt absorption|Water follows into the lumen|Hypovolaemia explains shock|Bicarbonate loss contributes to acidosis|Microbiological confirmation and serogroup matter|Immediate fluid and electrolyte replacement|Safe water, sanitation and hand hygiene|Oral cholera vaccination complements other preventive measures'],
['a01','Fever settles on day five of dengue but abdominal pain and lethargy appear. Classify and explain the concern.','Defervescence can coincide with the critical phase|Dengue without warning signs|Dengue with warning signs fits this stem|Plasma leakage can raise haematocrit as platelets fall|Severe disease involves shock or respiratory compromise from leakage, severe bleeding or major organ injury'],
['a05','Sketch the Gram-negative envelope and explain endotoxin.','Inner membrane|Periplasm and thin peptidoglycan|Outer membrane with porins|LPS labelled lipid A, core and O antigen|Lipid A is the main inflammatory component'],
['d06','Classify common fungal skin infections by depth. Give a lesion for each group.','Surface infection with a correct example|Pityriasis versicolor causes fine scaling and pigment change|Dermatophytes affect keratinised tissues|Subcutaneous example such as sporotrichosis with ascending nodules|Mycetoma triad of swelling, sinuses and grains']
],[
['a12','A ventilated patient develops fever, purulent secretions, a new infiltrate and declining oxygenation on day six. Justify the diagnosis, classify common HAIs, and outline prevention.',
'Ventilator-associated pneumonia|Onset after more than 48 hours of intubation|New infiltrate plus respiratory and systemic findings|Airway colonisation alone does not prove pneumonia|Alternative such as pulmonary oedema or atelectasis|Tube bypasses defences and favours microaspiration|A risk factor such as prolonged ventilation|Link VAP, CAUTI, CLABSI and SSI to their settings|Bundle means reliable combined evidence-based actions|Appropriate head elevation and oral care|Review sedation and readiness for liberation|Review continued need for invasive devices|Before patient contact and before an aseptic task|After body fluid risk, patient contact and patient surroundings|Standard precautions include risk-based PPE and safe sharps disposal'],
['a19','Use the 2015 Jones framework for a first episode. How does risk affect the joint findings?','Evidence of preceding group A streptococcal infection in a typical first episode|Two major or one major plus two minor|Carditis, chorea, erythema marginatum and subcutaneous nodules plus qualifying joint disease|Low risk requires polyarthritis for major joint criterion|Higher risk permits monoarthritis or polyarthralgia with appropriate exclusions and no double counting'],
['a09','Interpret the HBV window period and explain why negative HBeAg can be misleading.','HBsAg can have disappeared before anti-HBs appears|IgM anti-HBc may identify the window|Precore or basal core promoter variants|Replication may persist despite absent HBeAg|HBV DNA helps assess replication'],
['d22','Define a prion. Give two examples and distinguish a slow viral illness.','Infectious misfolded protein|No nucleic acid genome|Misfolding and spongiform neurological damage|Two valid examples such as CJD and kuru|A true delayed viral illness such as measles-associated SSPE']
],[
['a02','Fever recurs after a previous malaria episode. HRP2 is positive. Discuss the three explanations, draw the lifecycle in the human host, and interpret the result and complications.',
'Relapse originates in dormant liver forms|P. vivax and P. ovale are the classic relapsing species|Recrudescence from residual blood-stage infection|Reinfection follows a new exposure|Sporozoites reach the liver|Hepatic schizonts release merozoites|Red-cell ring, trophozoite, schizont and rupture|Gametocytes form a separate branch|Red-cell rupture contributes to fever|HRP2 is associated with falciparum and may persist|Current film findings and treatment history help resolve the result|Blackwater fever involves haemolysis and haemoglobinuria|At least two severe complications|Distinguish acute treatment from relapse prevention with G6PD considerations|Vector protection and a vaccine example or its target stage'],
['a10','Why might abundant antibody produce a weak visible reaction? Compare rapid formats.','Cross-linking produces a lattice near equivalence|Prozone is antibody excess|Postzone is antigen excess|Lateral flow travels along a membrane while flow-through crosses it|Required control absent means invalid result'],
['a08','Classify a scalpel, a mucosal endoscope and a BP cuff. Explain the limits of a chemical indicator.','Critical scalpel requires sterilisation|Semicritical endoscope generally needs at least high-level disinfection|Noncritical cuff contacts intact skin|Risk depends on tissue contacted|Chemical exposure indicator alone cannot establish sterility'],
['a03','Define MDR, pre-XDR and XDR TB using the WHO 2021 framework. Give two newer drug examples.','MDR includes isoniazid and rifampicin resistance|Pre-XDR starts with MDR or rifampicin-resistant TB|Adds fluoroquinolone resistance|XDR adds resistance to bedaquiline or linezolid or both|Two of bedaquiline, pretomanid and delamanid']
],[
['a25','A child has fever, neck stiffness, neutrophil-rich CSF, low CSF glucose and Gram-positive lanceolate diplococci. Explain the diagnosis, distinguish three CSF profiles and discuss alternatives and complications.',
'Acute pyogenic meningitis|Pneumococcus is most likely|Lanceolate Gram-positive diplococci support the choice|Capsule impairs phagocytic clearance|Pia and arachnoid with subarachnoid inflammation|Pyogenic disease usually has neutrophils|High protein with low glucose relative to blood|TB is generally more subacute and lymphocytic|TB often has high protein and low glucose|Viral disease usually has lymphocytes and preserved glucose|Early or treated illness may alter the pattern|Meningococcus may cause a non-blanching rash|Evidence from a specific microbiological test is needed for confirmation|Complication such as hearing loss or seizures|Suspected bacterial meningitis requires emergency care'],
['a13','Explain a negative Widal result early in typhoid and the limits of a positive result.','Antibodies may be absent early|O is somatic, H is flagellar|Anti-H can persist|Local background or cross-reactions can mislead|Interpret changing titres with clinical and other microbiological evidence'],
['a11','A farmer has microcytic anaemia and oval segmented eggs in stool. Explain the likely worm and species distinction.','Hookworm|Ancylostoma duodenale and Necator americanus|Eggs do not reliably distinguish these species|Adult teeth versus cutting plates respectively|Chronic intestinal blood loss depletes iron'],
['d59','Describe bacterial vaginosis and give Amsel criteria.','Altered vaginal microbiota, with at least three of four criteria supporting BV|Thin homogeneous discharge|Vaginal pH above 4.5|Positive amine odour test|Clue cells']
],[
['d23','Kidney graft function declines three weeks after transplantation. Compare the types of rejection, discuss pre-transplant checks and contrast graft-versus-host disease.',
'Acute rejection is plausible but timing alone is insufficient|Recipient recognises donor antigens|Direct and indirect recognition distinguished|T-cell injury to graft|Antibody-mediated injury to graft vessels|Hyperacute rejection involves pre-existing antibodies|Minutes to hours with thrombosis|Chronic rejection over months to years|Vascular narrowing, atrophy and fibrosis|ABO matching|HLA typing|Antibody screen and donor crossmatch|Consider alternatives and biopsy evidence|Immunosuppression, monitoring and adherence reduce risk|GVHD reverses direction, with skin, gut or liver involvement'],
['a19','State the classic modified Duke combinations for definite clinical endocarditis. Classify Osler nodes and Janeway lesions.','Two major|One major plus three minor|Five minor|Tender Osler nodes are immunological|Painless Janeway lesions are vascular'],
['a26','Compare amoebic and bacillary dysentery. How can an intestinal infection produce a liver abscess?','Often gradual versus abrupt onset|Less prominent fever versus fever and tenesmus|Fewer inflammatory cells versus an inflammatory stool|Invasive trophozoites and flask-shaped ulcers|Portal spread from colon to liver'],
['d37','Explain facial pain, visual loss and a black eschar in a patient with uncontrolled diabetes.','Rhino-orbital-cerebral mucormycosis|Diabetes, particularly ketoacidosis, is a risk factor|Angioinvasion causes thrombosis and necrosis|Broad irregular sparsely septate hyphae are a typical clue|Urgent multidisciplinary management including correction of risk factors']
]]
const cues=q=>q[2].split('|')
function markOf(a,j){
 return sets[a.i][j] && cues(sets[a.i][j]).reduce((v,_,k)=>v+Number(a.credit?.[j]?.[k]===true),0)
}
const paperScore=a=>sets[a.i].reduce((v,_,j)=>v+markOf(a,j),0)
const finished=()=>sets.flatMap((_,i)=>s.mocks?.[i]?.end?[s.mocks[i]]:[])
const pointsMissed=(a,j)=>cues(sets[a.i][j]).filter((_,k)=>!a.credit?.[j]?.[k])
function paperMenu(){
 const h=finished(),hit=h.filter(a=>(a.first??paperScore(a))>=21).length
 render(1,'<div class="pane"><div class="between">'+B('home()',I('ChevronLeft',16)+'Study','txt')+B('setup(1)','MCQs','link')+'</div><h1>Written practice</h1><div class="box pad"><span class="eyebrow">Closed book · 30 marks each</span><h2 class="mt">'+hit+' of 6 first attempts at 70% or above</h2><p class="mt">Aim for 21–24 out of 30. Write one 15-mark case and three 5-mark answers on paper or here. Try 30 minutes, then mark only what you wrote.</p><p class="tip mt">Use different sets on different days. These original questions follow past-paper themes. Your self-marked scores measure these sets only. There is no official mark scheme or predicted exam grade.</p></div><div class="box">'+sets.map((_,i)=>{
 const a=s.mocks?.[i]
 return B('paper('+i+')','<div class="grow"><b>Set '+(i+1)+'</b><small>'+(a?.end?paperScore(a)+' / 30 · '+Math.round(paperScore(a)*100/30)+'%'+(a.repeat?' · Retake':'')+' · See missed points':a?.sealed?'Finish marking':a?'Continue writing':'Start a fresh set')+'</small></div>'+chev,'item')
 }).join('')+'</div><p class="tip mt">Review only missed headings before doing another set. A repeated answer tests memory of that question. Use a fresh set to judge progress.</p></div>')
}
function startPaper(i,old){
 s.mocks??={}
 s.mocks[i]={i,at:Date.now(),written:['','','',''],credit:sets[i].map(q=>cues(q).map(()=>false)),repeat:!!old,first:old?(old.first??paperScore(old)):null}
 save()
}
function redoPaper(i){if(confirm('Replace your written answers and checklist for this set? Your first score will stay in the record.')){startPaper(i,s.mocks[i]);paper(i)}}
function fillCue(i,j,k,v){let a=s.mocks[i];if(!a.sealed||a.end)return;a.credit[j][k]=v;save();$('#runningScore').textContent=paperScore(a)+' / 30'}
function seal(i){
 let a=s.mocks[i];if(a.sealed||!confirm('Lock your answers and reveal the marking points? Blank fields are fine if you wrote on paper.'))return
 a.sealed=Date.now();save();paper(i)
}
function submitPaper(i){
 const a=s.mocks[i];if(!a.sealed||a.end||!confirm('Save '+paperScore(a)+' / 30? Unchecked points count as missed.'))return
 a.end=Date.now();a.first??=paperScore(a);s.gapProgress??={}
 sets[i].forEach(([k],j)=>{
  if(pointsMissed(a,j).length)s.gapProgress[k]={...gapState(k),again:true,recalled:false,streak:0}
 })
 save();paper(i)
}
function paper(i){
 if(!s.mocks?.[i])startPaper(i)
 const a=s.mocks[i],score=paperScore(a),locked=!!a.sealed,done=!!a.end
 const elapsed=()=>Math.max(0,Math.floor(((a.sealed||Date.now())-a.at)/60000))
 let h='<div class="pane"><div class="between">'+B('paperMenu()',I('ChevronLeft',16)+'All sets','txt')+'<small id="elapsed">'+elapsed()+' min · '+(done?'Completed':locked?'Marking':'Saved as you type')+'</small></div><h1>Set '+(i+1)+(done?' · '+score+'/30':'')+'</h1>'
 if(done)h+='<div class="box pad"><span class="eyebrow">'+(a.repeat?'Retake · First score '+Number(a.first)+'/30':'First attempt')+'</span><h2 class="mt">'+Math.round(score*100/30)+'% · '+(30-score)+' points to review</h2>'+bar(score,30)+'<p class="mt">'+(score>=24?'Move to a fresh set after a break.':score>=21?'You reached 70% on this set. Revise the unchecked points to aim higher.':'Rebuild the missed headings, then try a fresh set.')+'</p></div>'
 else h+='<p class="mb">'+(locked?'Tick only the ideas present in your original answer. Give one practice mark per tick. Equivalent wording counts.':'Keep the notes closed. Allow about 15 minutes for the case and five for each short answer. The clock continues if you leave.')+'</p>'
 sets[i].forEach(([key,p],j)=>{
  const missed=pointsMissed(a,j)
  h+='<section class="box pad mock"><span class="eyebrow">Q'+(j+1)+' · '+(done?markOf(a,j)+' / ':'')+cues(sets[i][j]).length+' marks</span><h3>'+p+'</h3>'
  if(!locked||a.written[j])h+='<textarea aria-label="Your answer '+(j+1)+'" id="answer'+j+'" rows="'+(j?4:7)+'" placeholder="Write here or use paper" '+(locked?'readonly':'oninput="s.mocks['+i+'].written['+j+']=this.value;save()"')+'></textarea>'
  if(done)h+=missed.length?'<h4>Points to revisit</h4><ul>'+missed.map(m=>'<li>'+m+'</li>').join('')+'</ul>'+B("openGap('"+key+"')",'Read '+gapBy(key).title,'soft'):'<b class="good">All points recalled</b>'
  else if(locked)h+=cues(sets[i][j]).map((p,k)=>'<label><input type="checkbox" '+(a.credit[j][k]?'checked':'')+' onchange="fillCue('+i+','+j+','+k+',this.checked)"><span>'+p+'</span></label>').join('')
  h+='</section>'
 })
 h+='<div class="flex mt">'+(done?B('paperMenu()','All sets')+B('redoPaper('+i+')','Retake','secondary'):locked?B('submitPaper('+i+')','Save score <span id="runningScore">'+score+' / 30</span>'):B('seal('+i+')','Finish writing and mark'))+'</div></div>'
 render(1,h)
 sets[i].forEach((q,j)=>{if($('#answer'+j))$('#answer'+j).value=a.written[j]})
 if(!locked&&typeof setInterval!=='undefined'){
  const stamp=$('#elapsed'),alarm=setInterval(()=>{if(!stamp.isConnected)return clearInterval(alarm);stamp.textContent=elapsed()+' min · Saved as you type'},10000)
 }
}
// Keep answer drafts private and reject malformed imported attempts.
function validMocks(m){
 if(m==null)return true
 return typeof m==='object'&&Object.entries(m).every(([id,a])=>a&&Number.isInteger(a.i)&&String(a.i)===id&&sets[a.i]&&Number.isFinite(a.at)&&Array.isArray(a.written)&&a.written.length===4&&a.written.every(x=>typeof x==='string')&&Array.isArray(a.credit)&&a.credit.length===4&&a.credit.every((c,j)=>Array.isArray(c)&&c.length===cues(sets[a.i][j]).length&&c.every(v=>typeof v==='boolean')))
}
