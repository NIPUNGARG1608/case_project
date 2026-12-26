function peakArt(){
 const pines=(x,y,n,h)=>Array.from({length:n},(_,i)=>{
 const size=h*(.35+.65*Math.abs(Math.sin(i*28+15)));
 return '<path transform="translate('+(x+i*11)+' '+(y-i*2.4)+') scale('+size/100+')" d="M0 0v-12h-21l12-18h-8l12-23h-7L0-100 12-53H6l11 23H9l12 18H3V0Z"/>'}).join("");
 return `<svg viewBox="0 0 1200 340" preserveAspectRatio="none" class="summit" aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2=".98" y2=".3"><stop stop-color="#f1edff"/><stop offset=".4" stop-color="#f4ebff"/><stop offset=".74" stop-color="#ffdbcc"/><stop offset="1" stop-color="#ffb28e"/></linearGradient>
 <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fffbd6"/><stop offset="1" stop-color="#ffca55"/></linearGradient>
 <linearGradient id="rock" x1=".2" x2=".9" y2="1"><stop stop-color="#7544f7"/><stop offset="1" stop-color="#29158f"/></linearGradient>
 <linearGradient id="light" x2=".4" y2="1"><stop stop-color="#ffe6d7"/><stop offset=".32" stop-color="#ff9ea1"/><stop offset="1" stop-color="#8955fc"/></linearGradient>
 <linearGradient id="mist"><stop stop-color="#f1edff"/><stop offset=".33" stop-color="#f4edff"/><stop offset=".59" stop-color="#f4edff" stop-opacity="0"/></linearGradient>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>
 </defs>
 <rect width="1200" height="340" fill="url(#sky)"/>
 <circle cx="824" cy="159" r="129" fill="none" stroke="white" opacity=".34"/><circle cx="824" cy="159" r="109" fill="none" stroke="white" opacity=".5"/><circle cx="824" cy="159" r="88" fill="url(#sun)"/>
 <path fill="#fff8e7" opacity=".74" d="M594 130q27-8 48-7 22-22 49-5l57 6zm400-26q25-5 46-6 17-26 59-5l84 8zM663 151l158-4-33 7z"/>
 <path fill="#fc917c" d="m404 257 119-54 54 5 115-51 80 26 74-32 83 18 129-13 63-27 79 22v189H404Z"/>
 <path fill="#c18ae9" d="m350 245 135-14 125-51 48 10 54-14 90 40 105-51 140 22 72-34 33 4 48-33v216H350Z"/>
 <path fill="#9263ec" d="m256 319 242-60 49 4 147-65 34 8 63 33 179-43 145-16 85-38v198H256Z"/>
 <path fill="url(#rock)" d="m510 320 220-76 71-54 28 4 73-76 20-8 42-52 52 58 33 17 57 67 94 27v113H510Z"/>
 <path fill="url(#light)" d="m501 323 218-86 42-36 39-13 29 6 73-76 20-8 42-52-33 79-39 18-14 35-96 52-54 62Z"/>
 <path fill="#fff0de" d="m865 157 37-39 20-8 42-52 21 24-17-8 5 30-15-17-23 41 2-19-23 24 1-10Z"/>
 <path fill="#4125b0" d="m974 107 56 61 18 5 63 63-75-29-23-50-13 2zM763 252l141-58 25-40-7 36 31-22-62 73Z"/>
 <path fill="#6d49eb" d="M350 256q230-80 390 12l124 72H350Z"/>
 <path fill="#4d32c7" d="M456 320q118-103 282-47t462-87v154H456Z"/>
 <path d="M637 318C679 265 822 293 826 254S749 240 819 209 933 203 919 163 941 146 964 59" fill="none" stroke="#fff7df" stroke-linecap="round" stroke-width="3" stroke-dasharray="3 8"/>
 <g fill="#ff623a" stroke="white" stroke-width="3"><circle cx="825" cy="250" r="6"/><circle cx="919" cy="162" r="6"/></g>
 <path d="M964 59V14" stroke="#241658" stroke-width="3"/><path fill="#ff4b24" d="M966 14c19-11 31 11 54 2l-12 12 9 8c-22 9-35-12-51-1Z"/>
 <g class="birds" fill="none" stroke="#452471" stroke-width="2.6" stroke-linecap="round"><path d="M657 82q9-2 15 6 3-10 14-11M704 65q5 0 9 5 1-6 9-8M686 99q5 0 8 4 3-7 9-7"/></g>
 <g fill="#34209a">${pines(953,281,24,44)}<path d="M835 340q136-93 365-128v128Z"/></g>
 <g fill="#21145e">${pines(1041,292,17,92)}<path d="M928 340q120-66 272-94v94Z"/></g>
 <rect width="1200" height="340" fill="url(#mist)"/><rect width="1200" height="340" opacity=".07" filter="url(#grain)"/>
 </svg>`;
}
function beamIcon(i){
 const paths=['M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z','M5 3h14v18H5zM9 8h6M9 12l2 2 4-4','M3 12a9 9 0 1 1 9 9 9 9 0 0 1-9-9Zm6 3 2-5 5-2-2 5z','M8 13l7-7a3 3 0 1 1 4 4L9 20a5 5 0 1 1-7-7L13 2','M3 7h5m4 0h9M3 17h9m4 0h5M8 4v6h4V4zm4 10v6h4v-6Z','M4 12h16m-6-6 6 6-6 6'];
 return '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
}
function peakMargin(units){return units*(800-500)-60000}
function openPeakDemo(){
 retainBrief();
 openDialog(`<div class="peak-demo"><span class="studio-eyebrow">Interactive example &middot; Unit economics</span><h2>Should the pop-up go ahead?</h2><p>A two-day shop costs &#8377;60,000 to open. Each sale brings in &#8377;800 and costs &#8377;500. How many sales would cover the costs?</p>
 <label for="peakQty">Expected sales <output id="sales"></output></label>
 <input id="peakQty" type="range" min="0" max="400" value="240" step="5">
 <div class="scale"><span>0</span><b>200 &middot; break-even</b><span>400</span></div>
 <div class="verdict" aria-live="polite"></div>
 <p>Assumptions for this example include fixed prices, no returns and no additional overheads.</p><button class="studio-primary" id="useDemo">Open in Case Studio &rarr;</button></div>`);
 const range=$("#peakQty"),update=()=>{
  const n=Number(range.value),net=peakMargin(n);
  $("#sales").textContent=n+" units";
  $(".verdict").classList.toggle("loss",net<0);
  $(".verdict").innerHTML="<small>Projected "+(net<0?"loss":net===0?"break-even":"profit")+"</small><strong>&#8377;"+Math.abs(net).toLocaleString("en-IN")+"</strong><div>"+n+" &times; (&#8377;800 &minus; &#8377;500) &minus; &#8377;60,000</div><p>"+(net>0?"Sales could fall by "+(n-200)+" units before the shop breaks even.":net<0?"Sell "+(200-n)+" more units to break even.":"Each additional sale adds &#8377;300 to profit.")+"</p>";
 };
 range.oninput=update;update();
 $("#useDemo").onclick=()=>{
 if(researchState.pending||researchState.uploading){toast("Wait for the current case to finish.");return}
 if((researchState.data||researchState.files.length||Object.values(researchState.brief).slice(1).some(Boolean))&&!confirm("Replace the current investigation with this example?"))return;
 const n=Number(range.value);closeDialog();nav("research");resetCase();
 researchState.brief.problem="Should we open a two-day pop-up in Pune? Rent and setup cost INR 60,000. Each unit sells for INR 800 and costs INR 500. We expect "+n+" sales. Check break-even, evaluate the downside and recommend a go or no-go decision.";researchPage();$("#problem").focus();
 };
}
const blankBrief=()=>({mode:"solve",problem:"",recommendation:"",region:"",period:""});
const researchState={brief:blankBrief(),files:[],data:null,pending:false,uploading:false,error:"",status:"",tab:"solution"};
const modes=[["solve","Solve a case","Develop a defensible strategy from a problem statement."],["review","Review a solution","Challenge a deck, recommendation or business plan."],["precedents","Explore precedents","Find comparable real decisions, outcomes and lessons."]];
const examples=["How can independent freight operators achieve scale without losing bargaining power?","Review a plan to launch a subscription product for college students.","How have companies restored consumer trust after a product safety crisis?"];
const list=a=>Array.isArray(a)?a:[];
const p=(label,value)=>value?'<p><b>'+esc(label)+'</b> '+esc(value)+'</p>':"";
const empty=s=>'<div class="studio-empty">'+esc(s)+'</div>';
function refs(ids,docs=[]){let all=[...new Set([...list(ids),...list(docs)])];return all.length?'<span class="studio-refs">'+all.map(v=>'<button type="button" class="studio-ref" data-ref="'+esc(v)+'" title="View '+esc(v)+'">'+esc(v)+'</button>').join("")+'</span>':'<span class="studio-basis">Unverified / proposed</span>'}
const cite=x=>refs(x?.evidence,x?.documents);
function section(title,body,desc=""){return '<section class="studio-section"><h2>'+esc(title)+'</h2>'+(desc?'<p class="studio-muted">'+esc(desc)+'</p>':"")+body+'</section>'}
function observations(xs){return list(xs).length?list(xs).map(x=>'<div class="studio-observation">'+(x.basis?'<small class="studio-basis">'+esc(x.basis)+'</small>':"")+'<p>'+esc(x.observation)+'</p>'+cite(x)+'</div>').join(""):empty("Not established by the available evidence.")}
function textList(xs){return list(xs).length?'<ul class="studio-list">'+xs.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':empty("Nothing established yet.")}
function briefOutline(d){return d.audit?.questions?.length?section("Questions found in your brief",textList(d.audit.questions.map(q=>q.text)))+(d.audit.constraints?.length?section("Limits to check",textList(d.audit.constraints.map(k=>k.text))):""):""}
function validationNotes(answers){
 const groups=new Map();
 list(answers).forEach((a,i)=>{
  const note=String(a?.limitation||"").trim();
  if(!note)return;
  const key=note.toLowerCase().replace(/[\s.!?]+/g," ").trim();
  if(!groups.has(key))groups.set(key,{note,questions:[]});
  groups.get(key).questions.push(i+1);
 });
 return [...groups.values()];
}
function validationView(answers){
 const notes=validationNotes(answers);
 if(!notes.length)return "";
 return section("What to validate next",'<details class="studio-validation"><summary>'+notes.length+' '+(notes.length===1?"check":"checks")+' across the brief</summary><ul class="studio-list">'+notes.map(x=>'<li><b>Question'+(x.questions.length===1?" ":"s ")+x.questions.join(", ")+'</b><p>'+esc(x.note)+'</p></li>').join("")+'</ul></details>',"These are unresolved assumptions or evidence needs to address before relying on the recommendation.");
}
function decisionView(d){const v=d.decision,r=d.report;if(!v&&!d.coverage.sources&&d.rounds)return section("Recommendation withheld","<p>No external excerpts analysed. "+(d.pendingIds?.length?"Resume analysis to retry the pending batch.":"No usable evidence yet. Check the research trail.")+"</p>")+briefOutline(d);
if(!v){
 const a=d.audit;
 return section(d.brief.mode==="review"?"Solution review":"Case recommendation",'<p>'+esc(d.reading&&d.reading.done<d.reading.total?"Reading your document.":researchState.pending?"Preparing the case analysis.":a?({busy:"The analysis service is busy. Try again in a minute.",checks:"The answers failed the evidence checks. No unsupported draft was published.",format:"The response was incomplete. Your evidence is ready for another attempt.",timeout:"The draft took too long. Your research is saved in this tab."}[a.issue]||"No verified draft yet. Retry with the evidence already collected."):"Choose Build recommendation to use the evidence collected so far.")+'</p>')+
 (a?.questions?.length?section("Questions found in your brief",textList(a.questions.map(q=>q.text))):"")+
 (a?.constraints?.length?section("Limits to check",textList(a.constraints.map(q=>q.text))):"")+
 (r?.assessment?.observation?section("Initial evidence assessment",observations([r.assessment])):"");
}
const answered=list(v.answers).filter(a=>!a.unresolved&&!a.answer.startsWith("Unresolved."));
const missing=list(v.answers).filter(a=>!answered.includes(a));
const caution=[...new Set(list(v.flags).filter(x=>!/^Missing, duplicate|^K\d+ /.test(x)))];
if(!v.basedOn)caution.unshift("No external excerpts were analysed.");
else if(!v.cited&&v.decisionDate)caution.unshift("Decision cutoff "+v.decisionDate);
return '<p class="studio-muted">'+esc(evidenceSummary(v))+'</p>'+(missing.length?'<div class="studio-warning"><strong>Partial draft &#183; '+answered.length+' of '+v.answers.length+' answered</strong>'+textList(missing.map(a=>a.question))+'</div>':"")+
(!v.cited?'<div class="studio-evidence-status"><strong>Case-based recommendation</strong><p>Independent evidence has not been cited for this draft. Use the case facts and calculations for discussion, then verify assumptions in the evidence tab.</p></div>':"")+
(caution.length?'<details class="studio-item"><summary>Review before using &#183; '+caution.length+'</summary>'+textList(caution)+'</details>':"")+'<div class="studio-decision"><span class="studio-eyebrow">'+esc(v.executive_recommendation.basis)+'</span><h2>'+esc(d.brief.mode==="review"?"Assessment":"Recommended direction")+'</h2><p>'+esc(v.executive_recommendation.observation)+'</p>'+cite(v.executive_recommendation)+'</div>'+
(d.brief.mode==="solve"&&!missing.length&&(!v.implementation?.length||v.planSource)?'<button type="button" class="studio-secondary" id="executionPlan" '+(researchState.pending?"disabled":"")+'>'+(v.planSource?"Retry detailed plan":"Build execution plan and risk matrix")+'</button>':"")+
(answered.length?section("Answers to the brief",answered.map(a=>'<article class="studio-item"><h3><span class="answer-index">Q'+(list(v.answers).indexOf(a)+1)+'</span> '+esc(a.question)+'</h3><p>'+esc(a.answer)+'</p>'+p("Reasoning",a.reasoning)+(list(a.evidence).length||list(a.documents).length?cite(a):"")+'</article>').join("")):"")+
validationView(v.answers)+
(list(v.facts).length?section("Inputs and dates",'<details><summary>Inspect original measurements</summary>'+textList(v.facts.map(f=>f.id+" | "+f.value+" "+f.unit+" | "+f.origin+" "+f.source+" "+f.page+" | "+f.date+" | "+f.quote))+'</details>'):"")+
(list(v.calculations).length?section("Calculations",textList(v.calculations)):"")+
(list(v.constraint_checks).length?section("Constraint checks",textList(v.constraint_checks)):"")+
(v.target_path?.trim().length>4?section("Path to target",'<p>'+esc(v.target_path)+'</p>'):"")+
(d.brief.mode==="review"?section("Claim-by-claim critique",list(v.critique).length?v.critique.map(c=>'<article class="studio-item"><span class="studio-tag">'+esc(c.verdict)+'</span><h3>'+esc(c.claim)+'</h3>'+p("Gap",c.gap)+p("Improve",c.improvement)+p("Supporting excerpt",c.source_quote)+cite(c)+'</article>').join(""):empty("No individual claims could be assessed. Attach a solution with stated assumptions.")):"")+
(list(v.root_causes).length?section("Root causes",observations(v.root_causes)):"")+
(list(v.alternatives).length?section("Strategic alternatives",list(v.alternatives).map(a=>'<article class="studio-item"><h3>'+esc(a.name)+'</h3>'+p("Logic",a.logic)+p("Benefits",a.benefits)+p("Trade-offs",a.tradeoffs)+p("Works if",a.conditions)+cite(a)+'</article>').join("")||empty("No alternatives generated.")):"")+
(list(v.implementation).length?section(v.planSource?"Decision review checklist":"Implementation roadmap",list(v.implementation).map((a,i)=>'<article class="studio-step"><span class="step-dot">'+(i+1)+'</span><div><span class="studio-basis">'+esc(a.phase)+'</span><h3>'+esc(a.action)+'</h3>'+p("Owner",a.owner)+p("KPI",a.metric)+p("Proposed target",a.target)+cite(a)+'</div></article>').join("")||empty("No roadmap yet."),v.planSource||"Targets are proposed unless supported by a cited source."):"")+
(list(v.risks).length?section(v.planSource?"Constraints and open risks":"Risk matrix",list(v.risks).map(x=>'<article class="studio-item risk-row"><div><h3>'+esc(x.risk)+'</h3>'+p("Mitigate",x.mitigation)+cite(x)+'</div><div class="risk-levels"><span class="risk-'+esc(x.likelihood)+'">Likelihood: '+esc(x.likelihood)+'</span><span class="risk-'+esc(x.impact)+'">Impact: '+esc(x.impact)+'</span></div></article>').join("")||empty("No risks identified."),"Qualitative estimates, not measured probabilities."):"")+
(list(v.assumptions).length?section("Assumptions to verify",textList(v.assumptions))+section("Validation plan",textList(v.validation)):"")+
(d.brief.mode!=="review"&&list(v.critique).length?section("Potential weaknesses",v.critique.map(x=>'<article class="studio-item"><h3>'+esc(x.claim)+'</h3>'+p(x.verdict,x.gap)+p("Improve",x.improvement)+cite(x)+'</article>').join("")):"");}
function precedentView(d){const cs=list(d.report?.cases);return cs.length?'<div class="studio-section-heading"><h2>Comparable decisions</h2><p>Only documented real decisions with a specific match to your case are shown. Background research and hypothetical studies are not precedents.</p></div>'+cs.map(c=>'<article class="precedent-story"><div class="precedent-title"><div><span class="studio-basis">'+esc(c.fit==="direct"?"Direct precedent":c.fit==="alternative response"?"Alternative response":"Transferable precedent")+'</span><h2>'+esc(c.name)+'</h2></div><span class="studio-tag">'+esc(c.outcome_type||"not reported")+' outcome</span></div>'+p("Why this is comparable",c.match_reason)+p("The situation",c.problem)+p("What they did",c.approach)+'<div class="precedent-impact"><h3>Outcome & impact</h3><p>'+esc(c.impact||"Not reported in retrieved evidence.")+'</p></div>'+p("Reasoning ("+(c.rationale_basis||"not established")+")",c.rationale||"Not documented in the retrieved excerpts.")+p("Weakness / trade-off",c.weakness)+p("Transfer to your case",c.transfer_conditions)+'<div class="studio-framework-tags">'+[c.framework,...list(c.additional_frameworks)].filter(f=>f?.name&&f.name!=="Not established").map(f=>'<span title="'+esc(f.application)+'">'+esc(f.name)+' <small>'+esc(f.classification)+'</small></span>').join("")+'</div>'+cite(c)+'</article>').join(""):empty("No sufficiently comparable real-world decision has been verified yet. Search deeper; unrelated articles and theoretical studies are deliberately excluded.")}
function frameworkView(d){let applied=list(d.decision?.frameworks),observed=list(d.report?.frameworks);const known=new Map();for(const f of [...observed,...list(d.report?.cases).flatMap(c=>[c.framework,...list(c.additional_frameworks)])])if(f?.name&&f.name!=="Not established")known.set(f.name+"|"+f.classification,f);return section("Apply to your case",applied.length?applied.map(f=>'<article class="studio-item"><span class="studio-tag">'+esc(f.domain||"Analytical framework")+'</span><h3>'+esc(f.name)+'</h3>'+p("Why this framework",f.reason)+p("How to apply it",f.application)+p("Decision output",f.output)+p("Limits",f.limitations)+cite(f)+'</article>').join(""):empty("Generate a recommendation to identify and apply frameworks to your own case."),"Frameworks are selected by the model for this decision, rather than drawn from a fixed menu.")+section("Frameworks mapped to precedents",known.size?[...known.values()].map(f=>'<article class="studio-item"><span class="studio-tag">'+esc(f.classification)+'</span><h3>'+esc(f.name)+'</h3>'+p("Discipline",f.domain)+p("Application",f.application)+p("Output",f.output)+cite(f)+'</article>').join(""):empty("No named or defensibly inferred framework identified."),"Explicit means named in source evidence. Inferred frameworks reflect Casepeak analysis.");}
function patternView(d){const r=d.report;if(!r)return empty("Patterns will appear once evidence has been interpreted.");return section("Recurring weaknesses",observations(r.common_weaknesses))+section("Recurring solutions",observations(r.common_solutions))+section("Recurring impacts",observations(r.common_impacts))+section("Supporting evidence",observations(r.support))+section("Contrary evidence",observations(r.counterarguments))+section("Legal and regulatory implications",observations(r.legal_flags))+section("Open questions",textList(r.unknowns));}
function documentView(d){let doc=d.document;return section("What your material says",list(d.reading?.notes).map((n,i)=>'<article class="studio-item"><h3>Reading part '+(i+1)+'</h3><p>'+esc(n.summary)+'</p>'+p("Decision",n.decision)+p("Objectives",n.objectives.join("; "))+p("Constraints",n.constraints.join("; "))+'<h4>Claims</h4>'+observations(n.claims)+'<h4>Existing solution</h4>'+observations(n.solution_elements)+'<h4>Gaps</h4>'+observations(n.gaps)+'<h4>Named frameworks</h4>'+observations(n.frameworks)+refs([],n.units)+'</article>').join("")||empty("Document reading not complete."))+section("Extracted text",list(doc?.files).map(f=>'<article class="studio-item"><h3>'+esc(f.name)+'</h3>'+textList(f.warnings)+f.units.map(id=>{const u=doc.units.find(x=>x.id===id);return u?'<details class="document-unit" id="evidence-'+esc(id)+'"><summary>'+esc(id+" - "+u.label)+'</summary><pre>'+esc(u.text||"(No selectable text)")+'</pre></details>':""}).join("")+'</article>').join("")||empty("No documents submitted."),"Select a section to inspect the exact text sent to the analysis engine. Images and visual layouts are not interpreted.");}
function sourceView(d){return section("Evidence inspected",list(d.sources).map(s=>'<article class="studio-item studio-source" id="evidence-'+esc(s.id)+'"><span class="studio-basis">'+esc(s.id+" | "+s.provider+" | "+(s.date?s.date.replace(/T\d{2}:.*$/,""):"Date not supplied"))+' | '+(s.analyzed===false?"Awaiting analysis":"Analysed")+'</span><h3><a href="'+safe(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+' &#8599;</a></h3><details><summary>Retrieved excerpt</summary><p>'+esc(s.excerpt)+'</p></details></article>').join("")||empty("No usable excerpts returned."))+section("Research trail",list(d.activity).map(a=>'<div class="studio-trace"><span>'+esc(a.provider.replaceAll("_"," "))+'</span><p>'+esc(a.query)+'</p><small>'+esc(a.status==="ok"?a.count+" found":"Unavailable")+'</small></div>').join("")||empty("No search round completed."),d.coverage.note)+section("Additional discovered documents",list(d.related).map(a=>'<div class="studio-item"><a href="'+safe(a.url)+'" target="_blank" rel="noopener noreferrer">'+esc(a.title)+' &#8599;</a><p class="studio-muted">'+esc(a.provider||a.source||"")+'</p></div>').join("")||empty("No additional document candidates."),"These links may not have been analysed.");}
function tabs(d){return [[ "solution",d.brief.mode==="review"?"Solution review":"Recommendation"],["cases","Precedents ("+list(d.report?.cases).length+")"],["frameworks","Framework map"],["patterns","Patterns & counterevidence"],...(d.document?.chars?[["document","Your material"]]:[]),["sources","Evidence"]];}
function caseNotices(d){
 const issues=list(d.errors),notes=[];
 if(d.reading&&d.reading.done<d.reading.total&&issues.length)notes.push(issues.some(x=>x.includes("divided"))?"A long section was split into smaller parts. Choose Resume reading.":"Reading paused. Your completed sections are saved in this tab. Try Resume reading in a minute.");
 if(d.rounds&&!d.coverage.sources)notes.push(d.pendingIds?.length?"No external excerpts analysed yet. Choose Resume analysis to keep the sources already found.":"No external excerpts analysed. Try a narrower brief or search deeper.");
 else if(d.pendingIds?.length&&issues.length)notes.push("Some excerpts are still waiting for analysis. You can resume from this tab.");
 
 if(issues.some(x=>x.startsWith("Focused precedent")))notes.push("The additional comparison pass is incomplete.");
 if(d.activity?.some(a=>a.status==="unavailable"))notes.push("Some searches were unavailable. See the research trail for coverage.");
 if(list(d.decision?.researchNeeded).length)notes.push("Independent precedent evidence is missing. Search deeper, then refresh the recommendation; rewriting the same sources would not verify the answer.");
 return notes;
}
function deckReviewView(d){
 const v=d.deckReview,findings=list(v.findings),done=v.done>=v.total&&v.total>0,order={high:0,medium:1,low:2,strength:3};
 const label=f=>{const u=d.document?.units?.find(u=>u.id===f.document);return u?u.file+" / "+u.label:"Pasted solution"};
 const cards=[...findings].sort((a,b)=>(order[a.severity]??9)-(order[b.severity]??9)).map(f=>'<article class="studio-item"><span class="studio-tag">'+esc(f.severity==="strength"?"Strength":f.severity+" priority")+'</span><span class="studio-basis"> '+esc(label(f))+' &middot; '+esc(f.category)+'</span><h3>'+esc(f.finding)+'</h3><blockquote>'+esc(f.quote)+'</blockquote>'+p("Suggested change",f.improvement)+'</article>').join("");
 return '<section class="studio-result" id="investigationResult"><div class="studio-result-head"><div><span class="studio-eyebrow">Solution review</span><h2>Review your submission</h2></div><button id="exportBrief" class="studio-secondary">Export review</button></div><div class="studio-stats" style="grid-template-columns:repeat(3,1fr)"><div><strong>'+v.done+' / '+v.total+'</strong><span>Parts reviewed</span></div><div><strong>'+findings.filter(f=>f.severity==="high").length+'</strong><span>High priority</span></div><div><strong>'+findings.length+'</strong><span>Findings</span></div></div><div class="studio-next"><div><strong>'+ (done?"Review complete":researchState.pending?"Reviewing your submission":"Review in progress")+'</strong><p>Checks the text of your submitted material. Visuals and external facts may require separate verification.</p></div>'+(!done?'<button id="resumeDeckReview" class="studio-primary" '+(researchState.pending?"disabled":"")+'>Resume review</button>':"")+'</div>'+(v.issue?'<div class="studio-warning" role="status">'+esc(v.issue)+'</div>':"")+(cards?section("Findings and improvements",cards):"")+(d.document?.units?.length?section("Submitted text",d.document.units.map(u=>'<details class="document-unit"><summary>'+esc(u.file+" &middot; "+u.label)+'</summary><pre>'+esc(u.text)+'</pre></details>').join(""),"Inspect the original slide or page text used for review."):"")+'</section>';
}
async function runDeckReview(){
 let d=researchState.data;
 while(d?.deckReview&&d.deckReview.done<d.deckReview.total&&!d.deckReview.issue){
  researchState.status="Reviewing part "+(d.deckReview.done+1)+" of "+d.deckReview.total;
  showResearch();let before=d.deckReview.done;
  d=researchState.data=await requestRound({previous:d,action:"deck-review"});
  showResearch();
  if(d.deckReview.done<=before)break;
 }
}
async function resumeDeckReview(){
 if(researchState.pending)return;
 researchState.pending=true;researchState.error="";researchState.status="Resuming deck review";showResearch();
 try{researchState.data=await requestRound({previous:researchState.data,action:"deck-review"});await runDeckReview()}
 catch(e){researchState.error="Review paused. Your submitted material is still in this tab."}
 finally{researchState.pending=false;showResearch(true)}
}
function resultView(d){if(d.deckReview)return deckReviewView(d);let r=researchState.tab,body=r==="cases"?precedentView(d):r==="frameworks"?frameworkView(d):r==="patterns"?patternView(d):r==="document"?documentView(d):r==="sources"?sourceView(d):decisionView(d),c=d.coverage;let reading=d.reading&&d.reading.done<d.reading.total,stale=d.decision&&d.decision.basedOn<c.sources;return '<section class="studio-result" id="investigationResult"><div class="studio-result-head"><div><span class="studio-eyebrow">Your investigation</span><h2>'+esc(d.decision?.decision_question||d.mechanism||d.brief.problem)+'</h2></div><button id="exportBrief" class="studio-secondary">Export brief</button></div><div class="studio-stats">'+[[c.discovered||0,"documents discovered"],[c.extracted||0,"with text"],[c.remaining||0,"awaiting analysis"],[c.sources||0,"excerpts analysed"],[list(d.report?.cases).length,"precedents"],[c.rounds||0,"search rounds"]].map(([n,l])=>'<div><strong>'+n+'</strong><span>'+l+'</span></div>').join("")+'</div>'+(d.reading?'<div class="studio-reading"><span>'+(d.reading.local?'Text indexed without AI summary: ':'Material interpreted: ')+d.reading.done+' / '+d.reading.total+' parts</span><progress value="'+d.reading.done+'" max="'+d.reading.total+'"></progress></div>':"")+'<div class="studio-next"><div><strong>'+ (reading?"Read remaining material":d.pendingIds?.length?"Evidence awaits interpretation":stale?"New evidence available":c.canContinue?"Continue your investigation":"Search paused")+'</strong><p>'+esc(reading?"Resume from the last completed part.":d.pendingIds?.length?"Resume analysis without repeating searches.":stale?"Refresh the recommendation to integrate the new evidence.":c.canContinue?"Follow new leads and compare additional cases.":"Coverage is limited to retrieved evidence.")+'</p></div><div><button id="deeperBtn" class="studio-secondary" '+(researchState.pending||!c.canContinue?"disabled":"")+'>'+(reading?"Resume reading":!c.rounds?"Start research":d.pendingIds?.length?"Resume analysis":"Search deeper")+'</button>'+(!reading&&c.sources?'<button id="refreshDecision" class="studio-primary" '+(researchState.pending?"disabled":"")+' '+(researchState.pending?"disabled":"")+'>'+(d.decision?(d.decision.answers?.some(a=>a.unresolved)&&!stale?"Complete missing answers":"Refresh recommendation"):"Build recommendation")+'</button>':"")+'</div></div>'+ (!researchState.pending&&d.errors?.some(x=>x.startsWith("Solution synthesis:"))?'<p class="studio-warning" role="status">'+(d.decision?"Refresh could not improve the draft. Your previous recommendation is still here.":"The draft could not be completed. Your inputs and evidence are safe in this tab. Choose Build recommendation to retry.")+'</p>':"")+ (caseNotices(d).length?'<details class="studio-muted"><summary>Coverage notes</summary>'+textList(caseNotices(d))+'</details>':"")+'<div class="studio-tabs">'+tabs(d).map(([id,label])=>'<button type="button" data-research-tab="'+id+'" class="'+(r===id?"selected":"")+'">'+esc(label)+'</button>').join("")+'</div><div class="studio-report">'+body+'</div></section>';}
function resetCase(keepInputs=false){if(researchState.pending||researchState.uploading)return;if(!keepInputs){researchState.brief=blankBrief();researchState.files=[];}researchState.data=null;researchState.error="";researchState.status="";researchState.tab="solution";showResearch();window.scrollTo(0,0)}
function researchPage(){let v=researchState.brief,d=researchState.data,busy=researchState.pending||researchState.uploading;
if(d){wrap('<div class="studio studio-active"><header class="studio-session"><div><span class="studio-eyebrow">Case Studio</span><h1>Current investigation</h1><p>'+esc(d.brief.mode==="review"?"Solution review":d.brief.mode==="precedents"?"Precedent research":"Case analysis")+'</p></div><div class="studio-session-actions"><button type="button" class="studio-secondary" id="editCase" '+(busy?"disabled":"")+'>Edit current inputs</button><button type="button" class="studio-primary" id="newCase" '+(busy?"disabled":"")+'>+ New case</button></div></header><div class="studio-case-inputs"><strong>Material in this investigation only</strong>'+(d.document?.files?.length?d.document.files.map(f=>'<span>'+esc(f.name)+'</span>').join(""):'<span>Text brief (no attachments)</span>')+'</div>'+(researchState.pending?'<div class="studio-progress" role="status"><span class="research-spinner"></span><div><strong>'+esc(researchState.status)+'</strong><p>Existing results are kept while processing this case.</p></div></div>':"")+(researchState.error?'<div class="studio-warning" role="alert">'+esc(researchState.error)+'</div>':"")+resultView(d)+'</div>');$("#newCase").onclick=()=>resetCase();$("#editCase").onclick=()=>resetCase(true);bindResearchResult();return;}
const mode=modes.findIndex(x=>x[0]===v.mode);
const disabled=busy?"disabled":"";
wrap(`<div class="studio launch">
<header class="ridge">${peakArt()}<div class="lead"><div class="overline">Business &amp; legal intelligence</div><h1>Make your <em>case.</em></h1><p>Research real precedents, test assumptions and build a recommendation you can defend.</p></div></header>
<div class="peak-body"><form id="investigationForm" class="composer">
<div class="choices">${modes.map(([id,title,desc],i)=>`<button type="button" ${disabled} data-mode="${id}" aria-pressed="${v.mode===id}" title="${desc}">${beamIcon(i)}${title}</button>`).join("")}</div>
<div class="writing"><textarea id="problem" maxlength="6000" rows="3" aria-label="Case brief" ${disabled} placeholder="${["Describe your case or drop a brief here...","What decision should we challenge? Add context or attach a deck...","Describe a situation to find comparable cases..."][mode]}">${esc(v.problem)}</textarea>
<div id="dropZone"><input type="file" id="caseFiles" multiple accept=".pptx,.pdf,.docx,.txt,.md,.csv" ${disabled} hidden>
${researchState.files.map((f,i)=>`<article class="studio-file"><div><strong>${esc(f.name)}</strong><small> &middot; ${f.chars.toLocaleString()} characters</small>${list(f.warnings).map(w=>'<small class="studio-file-warning">'+esc(w)+'</small>').join("")}</div><button type="button" data-remove-file="${i}" ${disabled} aria-label="Remove ${esc(f.name)}">&times;</button></article>`).join("")}
</div></div>
<details class="options" ${mode===1||v.recommendation||v.region||v.period?"open":""}><summary>${beamIcon(4)} ${mode===1?"Your solution and context":"Add context"}<span>+</span></summary><div class="optional"><label for="recommendation">Proposed solution</label><textarea id="recommendation" rows="2" maxlength="3000" placeholder="Optional plan, assumptions or recommendation" ${disabled}>${esc(v.recommendation)}</textarea><div class="studio-fields"><div><label for="researchRegion">Region or jurisdiction</label><input id="researchRegion" maxlength="140" value="${esc(v.region)}" placeholder="e.g. India" ${disabled}></div><div><label for="researchPeriod">Research period</label><input id="researchPeriod" maxlength="140" value="${esc(v.period)}" placeholder="Any date range" ${disabled}></div></div></div></details>
<div class="tools"><button id="chooseFiles" type="button" ${disabled} title="Up to three files: PDF, PPTX, DOCX, TXT, MD or CSV">${beamIcon(3)}${researchState.uploading?"Reading...":"Attach files"}</button>
<button type="button" id="clearDraft" ${disabled}>Clear draft</button>
<button type="submit" class="studio-primary" ${disabled}>${researchState.pending?"Working...":["Analyse case","Review solution","Find precedents"][mode]}${beamIcon(5)}</button></div>
</form>
${researchState.pending?'<div class="studio-progress" role="status"><span class="research-spinner"></span>'+esc(researchState.status)+'</div>':""}
${researchState.error?'<div class="studio-warning" role="alert">'+esc(researchState.error)+'</div>':""}
<div class="privacy">Up to 3 text-based files &middot; PDF, PPTX, DOCX, TXT, MD, CSV &middot; Groq, Cloudflare AI and search providers may process inputs. Avoid confidential data.</div>
<section class="showcase-link"><div><h2>Explore the Decision Lab</h2><p>Test a coffee business or optimise a freight exchange. Change the assumptions and see the results instantly.</p></div><a href="/showcase" target="_blank" rel="noopener">Open interactive demo ${beamIcon(5)}</a></section><section class="samples"><h2>Try a live research sample</h2><div class="sample-grid">${examples.map((x,i)=>`<button type="button" data-example="${i}" ${disabled}><span class="sample-tag">${["Strategy","Finance","Crisis response"][i]}</span><strong>${["Can small fleets compete with logistics giants?","Is a student subscription worth launching?","How do brands rebuild trust after a recall?"][i]}</strong><span class="sample-arrow">${beamIcon(5)}</span></button>`).join("")}</div></section></div></div>`);
$("#clearDraft").onclick=()=>resetCase();$("#investigationForm").onsubmit=runInvestigation;$("#chooseFiles").onclick=()=>$("#caseFiles").click();$("#caseFiles").onchange=e=>addFiles(e.target.files);const drop=$("#investigationForm");drop.ondragover=e=>{e.preventDefault();drop.classList.add("drag-over")};drop.ondragleave=()=>drop.classList.remove("drag-over");drop.ondrop=e=>{e.preventDefault();drop.classList.remove("drag-over");if(!busy)addFiles(e.dataTransfer.files)};
$$("[data-mode]").forEach(b=>b.onclick=()=>{retainBrief();researchState.brief.mode=b.dataset.mode;researchPage()});$$("[data-remove-file]").forEach(b=>b.onclick=()=>{retainBrief();researchState.files.splice(Number(b.dataset.removeFile),1);researchPage()});$$("[data-example]").forEach(b=>b.onclick=()=>{if(busy)return;if((researchState.files.length||$("#problem").value.trim()||$("#recommendation").value.trim()||$("#researchRegion").value.trim()||$("#researchPeriod").value.trim())&&!confirm("Replace your draft with this sample case?"))return;let i=Number(b.dataset.example);researchState.brief=blankBrief();researchState.files=[];researchState.brief.problem=examples[i];researchState.brief.mode=modes[i][0];if(i===1)researchState.brief.recommendation="Launch campus-wide at INR 199 per month. We expect 600 subscribers, variable costs of INR 90 per subscriber and INR 80,000 in monthly fixed costs. Review unit economics, demand risk and alternatives.";researchPage();$("#problem").focus()});}
function bindResearchResult(){
$("#resumeDeckReview")?.addEventListener("click",resumeDeckReview);
$("#executionPlan")?.addEventListener("click",()=>generateDecision("plan"));
$("#deeperBtn")?.addEventListener("click",continueInvestigation);$("#decisionBtn")?.addEventListener("click",generateDecision);$("#refreshDecision")?.addEventListener("click",generateDecision);$("#exportBrief")?.addEventListener("click",exportInvestigation);
$$("[data-research-tab]").forEach(b=>b.onclick=()=>{retainBrief();researchState.tab=b.dataset.researchTab;showResearch(true)});$$("[data-ref]").forEach(b=>b.onclick=()=>{retainBrief();let id=b.dataset.ref;researchState.tab=id.startsWith("D")?"document":"sources";showResearch();let card=$("#evidence-"+id);if(card){card.classList.add("evidence-focus");if(card.tagName==="DETAILS")card.open=true;else card.querySelector("details")?.setAttribute("open","");card.scrollIntoView({block:"center"})}});}
function retainBrief(){if($("#problem"))Object.assign(researchState.brief,{problem:$("#problem").value.trim(),recommendation:$("#recommendation").value.trim(),region:$("#researchRegion").value.trim(),period:$("#researchPeriod").value.trim()})}
function showResearch(scroll=false){if(state.page==="research"){researchPage();if(scroll)$("#investigationResult")?.scrollIntoView({block:"start"})}}
async function addFiles(files){if(researchState.data||researchState.uploading||researchState.pending)return;retainBrief();researchState.uploading=true;researchState.error="";showResearch();try{for(let f of Array.from(files)){if(researchState.files.length>=3)throw Error("Attach at most three files.");let result=await extractDocument(f);if(!result.chars)throw Error(f.name+" has no selectable text. Use a text-based document.");if(researchState.files.reduce((s,x)=>s+x.chars,0)+result.chars>48000)throw Error("The combined text exceeds 48,000 characters. Split the files.");researchState.files.push(result);}}catch(e){researchState.error=e.message}finally{researchState.uploading=false;showResearch()}}
async function requestRound(body){
 const send=value=>api("/api/investigate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(value)});
 const checkpoint=await send(body);
 if(checkpoint.deckReview)return checkpoint;
 if(!checkpoint.retryAfter||!checkpoint.reading||checkpoint.reading.done>=checkpoint.reading.total)return checkpoint;
 // One delayed retry for a throttled document part. Never repeat discovery or completed parts.
 researchState.data=checkpoint;
 researchState.status="Your place is saved. Resuming in "+checkpoint.retryAfter+" seconds. Keep this tab open.";
 showResearch();
 await new Promise(resolve=>setTimeout(resolve,checkpoint.retryAfter*1000));
 if(researchState.data!==checkpoint)return checkpoint;
 researchState.status="Resuming part "+(checkpoint.reading.done+1)+" of "+checkpoint.reading.total;
 showResearch();
 return send({previous:checkpoint});
}
async function readAndSearch(){let d=researchState.data;if(d.deckReview){await runDeckReview();return;}while(d.reading&&d.reading.done<d.reading.total){if(d.errors?.length)return;let prev=d.reading.done;researchState.status="Reading material: part "+(prev+1)+" of "+d.reading.total;showResearch(true);d=researchState.data=await requestRound({previous:d});if(d.reading.done===prev)return}if(!d.rounds&&!d.errors?.length){researchState.status="Searching for comparable decisions and evidence";showResearch(true);d=researchState.data=await requestRound({previous:d});}if(d.coverage.sources&&d.brief.mode!=="precedents"&&!d.pendingIds?.length&&(!d.errors?.length||d.coverage.sources>0)&&!d.retryAfter){researchState.status="Checking the recommendation against your brief";showResearch(true);researchState.data=await requestRound({previous:d,action:"decision"});
 const first=researchState.data;
 if(first.decision?.answers?.some(a=>a.unresolved&&!list(first.decision.researchNeeded).includes(a.question))&&!first.retryAfter){
  researchState.status="Completing unanswered questions. Your checked answers are saved.";showResearch(true);
  researchState.data=await requestRound({previous:first,action:"decision"});
 }
}else if(d.brief.mode==="precedents"&&!d.pendingIds?.length&&d.report&&d.coverage.canContinue&&!d.errors?.length){researchState.status="Following additional precedent leads";showResearch(true);researchState.data=await requestRound({previous:d});}}
async function runInvestigation(e){e.preventDefault();if(researchState.data||researchState.pending||researchState.uploading)return;retainBrief();let v=researchState.brief;if(v.problem.length<12&&v.recommendation.length<12&&!researchState.files.length){toast("Describe the case or attach a document.");return}researchState.pending=true;researchState.error="";researchState.status=v.mode==="review"?"Reviewing the submitted solution":researchState.files.length?"Reading your submitted material":"Finding real-world evidence";researchState.data=null;researchState.tab=v.mode==="precedents"?"cases":"solution";showResearch();try{researchState.data=await requestRound({...v,documents:researchState.files,...(v.mode==="review"?{action:"deck-review"}:{})});showResearch(true);await readAndSearch()}catch(e){researchState.error=/quota|rate limit|groq|gdelt|HTTP 429/i.test(e.message)?"Analysis is busy. Your inputs are still here. Try again in a minute.":e.message}finally{researchState.pending=false;showResearch(true)}}
async function continueInvestigation(){if(researchState.pending||!researchState.data?.coverage.canContinue)return;retainBrief();researchState.pending=true;researchState.error="";researchState.status="Continuing from the previous checkpoint";showResearch(true);try{let wasReading=researchState.data.reading&&researchState.data.reading.done<researchState.data.reading.total;researchState.data=await requestRound({previous:researchState.data});if(wasReading||!researchState.data.rounds||(!researchState.data.decision&&researchState.data.coverage.sources&&researchState.data.brief.mode!=="precedents"))await readAndSearch();}catch(e){researchState.error=/quota|rate limit|groq|gdelt|HTTP 429/i.test(e.message)?"Analysis is busy. Your inputs are still here. Try again in a minute.":e.message}finally{researchState.pending=false;showResearch(true)}}
async function generateDecision(kind){if(researchState.pending)return;retainBrief();researchState.pending=true;researchState.error="";researchState.status=kind==="plan"?"Building implementation and risk analysis":"Synthesising your recommendation and testing assumptions";researchState.tab="solution";showResearch(true);try{researchState.data=await requestRound({previous:researchState.data,action:kind==="plan"?"plan":"decision"})}catch(e){researchState.error=/quota|rate limit|groq|gdelt|HTTP 429/i.test(e.message)?"Analysis is busy. Your inputs are still here. Try again in a minute.":e.message}finally{researchState.pending=false;showResearch(true)}}
function evidenceSummary(v){
 const open=list(v.constraint_checks).filter(x=>/ - (?:Unverified|breach)/i.test(x)).length;
 const labels=[v.basedOn+" excerpts analysed"];
 if(Number.isInteger(v.eligibleCount))labels.push(v.eligibleCount+" eligible by date");
 labels.push((v.cited||0)+" cited");
 if(v.decisionDate)labels.push("Cutoff "+v.decisionDate);
 if(open)labels.push(open===1?"1 limit to review":open+" limits to review");
 return labels.join(" / ");
}
function memoText(d){
 if(d.deckReview){const v=d.deckReview;return ["# Casepeak | Submission review",v.done+" / "+v.total+" parts reviewed. Submitted text only; external facts and visuals not verified.",...v.findings.map(f=>{const u=d.document?.units?.find(u=>u.id===f.document);return "## "+f.finding+"\n"+(u?u.file+" | "+u.label:"Pasted solution")+" | "+f.severity+" | "+f.category+"\n> "+f.quote+"\nSuggested change: "+f.improvement}),v.issue].filter(Boolean).join("\n\n")}
 const v=d.decision,r=d.report;
 const out=["# Casepeak | Decision brief"];
 const put=(label,value)=>{if(value)out.push("**"+label+"** "+value)};
 const sectionList=(name,items)=>{if(list(items).length)out.push("## "+name,items.map(x=>"- "+x).join("\n"))};
 const citeRow=row=>put("References",[...list(row?.documents),...list(row?.evidence)].join(", "));
 const records=(name,rows,keys)=>{
  if(!list(rows).length)return;
  out.push("## "+name);
  for(const row of rows){
   const [heading,...rest]=keys;
   if(row[heading])out.push("### "+row[heading]);
   for(const key of rest)put(key.replaceAll("_"," ").replace(/^./,s=>s.toUpperCase()),row[key]);
   citeRow(row);
  }
 };
 if(d.brief.problem!=="Analyse the submitted case or solution")put("Brief",d.brief.problem);
 put("Submitted recommendation",d.brief.recommendation);
 if(v){
  out.push("## "+(v.decision_question||"Recommendation"),evidenceSummary(v));
  if(!v.cited)out.push("Case-only proposal. No external evidence cited.");
  if(v.basedOn<d.coverage.sources)out.push("This draft predates the most recent research.");
  out.push(v.executive_recommendation.observation);citeRow(v.executive_recommendation);
  records("Answers to the brief",list(v.answers).filter(a=>!a.unresolved),["question","answer","reasoning"]);
  sectionList("What to validate next",validationNotes(v.answers).map(x=>"Question"+(x.questions.length===1?" ":"s ")+x.questions.join(", ")+": "+x.note));
  sectionList("Open questions",list(v.answers).filter(a=>a.unresolved).map(a=>a.question));
  sectionList("Calculations",v.calculations);sectionList("Constraint checks",v.constraint_checks);
  put("Path to target",v.target_path);
  records("Causes",v.root_causes,["observation","basis"]);
  records("Alternatives",v.alternatives,["name","logic","benefits","tradeoffs","conditions"]);
  if(v.planSource)out.push(v.planSource);
  records(v.planSource?"Decision review checklist":"Implementation",v.implementation,["phase","action","owner","metric","target"]);
  records("Risks",v.risks,["risk","likelihood","impact","mitigation"]);
  records("Frameworks",v.frameworks,["name","application","output","limitations"]);
  records("Claim review",v.critique,["claim","verdict","gap","improvement","source_quote"]);
  sectionList("Assumptions",v.assumptions);sectionList("Validation",v.validation);sectionList("Review before use",v.flags);
  sectionList("Referenced inputs",list(v.facts).filter(f=>new RegExp("\\b"+f.id+"\\b").test(out.join(" "))).map(f=>[f.id,f.value+" "+f.unit,f.currency,f.page,f.date,f.quote].filter(Boolean).join(" | ")));
 }else{
  out.push("No completed recommendation in this export.");
  sectionList("Open questions",list(d.audit?.questions).map(q=>q.text));
  sectionList("Constraints",list(d.audit?.constraints).map(k=>k.text));
 }
 if(r?.assessment?.observation){put("Evidence assessment",r.assessment.observation);citeRow(r.assessment)}
 records("Precedents",r?.cases,["name","fit","match_reason","problem","approach","rationale","weakness","impact","transfer_conditions","source_quote"]);
 records("Research frameworks",r?.frameworks,["name","classification","application","output"]);
 for(const key of ["common_weaknesses","common_solutions","common_impacts","support","counterarguments","legal_flags","recommendations"])
  records(key.replaceAll("_"," "),r?.[key],["observation"]);
 sectionList("Research gaps",r?.unknowns);
 sectionList("Sources",list(d.sources).map(s=>[s.id,s.analyzed?"Analysed":"Pending",s.date||"Undated",s.title,s.url].join(" | ")));
 sectionList("Document references",list(d.document?.units).map(u=>[u.id,u.file,u.label].filter(Boolean).join(" | ")));
 sectionList("Coverage",[d.coverage.note,...caseNotices(d)].filter(Boolean));
 return out.join("\n\n");
}
function exportInvestigation(){const d=researchState.data;if(!d)return;const url=URL.createObjectURL(new Blob([memoText(d)],{type:"text/markdown;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download=d.deckReview?"casepeak-deck-review.md":"casepeak-case-brief.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

