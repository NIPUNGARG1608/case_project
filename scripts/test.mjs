const {createContext}=await import("node:vm"),{readFileSync}=await import("node:fs");
import assert from "node:assert/strict";
import {Script} from "node:vm";
import {DatabaseSync} from "node:sqlite";
import worker from "../dist/server/index.js";
const db=new DatabaseSync(":memory:");
const DB={prepare(sql){return{bind(...args){return{first:async()=>db.prepare(sql).get(...args)||null,run:async()=>db.prepare(sql).run(...args)}}}}};
const env={DB,BETA_ACCESS_CODE:"test-only-code-not-for-production",OPENALEX_MONTHLY_LIMIT:1,GDELT_MONTHLY_LIMIT:1};
const call=(p,opts={},cookie="",overrides={})=>worker.fetch(new Request("https://praxis.test"+p,{...opts,headers:{origin:"https://praxis.test",cookie,...(opts.headers||{})}}),{...env,...overrides});
let r=await call("/");
assert.equal(r.status,200);
const home=await r.text();assert.match(home,/Case Studio/);assert.doesNotMatch(home,/access code/i);
const cookie=r.headers.get("set-cookie").split(";")[0];assert.match(r.headers.get("set-cookie"),/HttpOnly.*Secure/);
const other=(await call("/")).headers.get("set-cookie").split(";")[0];assert.notEqual(cookie,other);
assert.equal((await call("/",{},cookie)).headers.get("set-cookie"),null);
const noCode={BETA_ACCESS_CODE:""};
const guest=await call("/",{},"",noCode);assert.equal(guest.status,200);
assert.equal((await call("/api/records",{},guest.headers.get("set-cookie").split(";")[0],noCode)).status,200);
assert.equal((await call("/api/records",{headers:{"oai-authenticated-user-id":"pretend-owner"}})).status,401);
assert.equal((await call("/api/records",{},cookie.slice(0,-1)+(cookie.endsWith("a")?"b":"a"))).status,401);
r=await call("/",{},cookie);assert.equal(r.status,200);assert.match(await r.text(),/Casepeak/);
r=await call("/app.js",{},cookie);assert.equal(r.status,200);const clientScript=await r.text();assert.doesNotThrow(()=>new Script(clientScript));assert.equal(/[^\x00-\x7F]/.test(clientScript),false);
r=await call("/api/records",{},cookie);const data=await r.json();assert.equal(data.records.length,13);assert.equal(new Set(data.records.map(r=>r.id)).size,13);assert.ok(data.records.every(r=>r.url.startsWith("https://")));
r=await call("/api/workspace",{method:"PUT",body:JSON.stringify({saved:["amul","invalid"],title:"Test",notes:"note",evidence:[]})},cookie);assert.equal(r.status,200);
assert.deepEqual((await (await call("/api/workspace",{},cookie)).json()).data.saved,["amul"]);
assert.equal((await (await call("/api/workspace",{},other)).json()).data,null);
assert.equal((await call("/api/research?provider=exa&q=test",{},cookie)).status,503);
assert.equal((await call("/api/research?provider=exa&q=test",{},cookie,{EXA_API_KEY:"mock-credential"})).status,503);
assert.equal((await call("/api/research?provider=invalid&q=test",{},cookie)).status,400);
assert.equal((await call("/api/workspace",{method:"PUT",headers:{origin:"https://other.invalid"},body:"{}"},cookie)).status,403);
const nativeFetch=globalThis.fetch;let requests=0;
globalThis.fetch=async url=>{requests++;const host=new URL(url).hostname;return new Response(JSON.stringify(host.includes("openalex")?{results:[{display_name:"Research",publication_year:2024,id:"https://openalex.org/W1"}]}:{articles:[{title:"News",url:"https://example.org/news",seendate:"20260101"}]}),{headers:{"content-type":"application/json"}})};
try{r=await call("/api/research?provider=all&q=market",{},cookie);assert.equal(r.status,200);assert.equal((await r.json()).results.length,2);assert.equal(requests,2);
r=await call("/api/research?provider=all&q=market",{},cookie);assert.equal((await r.json()).results.length,0);assert.equal(requests,2);}finally{globalThis.fetch=nativeFetch;}
console.log("PASS: automatic anonymous sessions, signed cookie, spoofing denied, workspace isolation, source-backed records, mocked unified search, global quota, and origin guard.");
const investigation={problem:"Compare novel cold-chain cooperatives across unrelated industries",recommendation:"Pool infrastructure",region:"India",period:"historic and recent"};
const integrationEnv={GROQ_API_KEY:"mock-groq",GROQ_MONTHLY_LIMIT:30,EXA_API_KEY:"mock-exa",EXA_MONTHLY_LIMIT:50,OPENALEX_MONTHLY_LIMIT:15,GDELT_MONTHLY_LIMIT:8,TAVILY_API_KEY:"mock-tavily",TAVILY_MONTHLY_LIMIT:10,SERPER_API_KEY:"mock-serper",SERPER_MONTHLY_LIMIT:10};
const post=(body,ck=cookie,ov=integrationEnv)=>call("/api/investigate",{method:"POST",body:JSON.stringify(body)},ck,ov);
assert.equal((await post(investigation,cookie,{})).status,503);
assert.equal((await call("/api/investigate",{method:"POST",headers:{origin:"https://bad.invalid"},body:JSON.stringify(investigation)},cookie,integrationEnv)).status,403);
let aiCalls=0,exaCalls=0,extractCalls=0,searches=[],syntheses=0,throttle=false,forceFocused=false;
const mkcase=(name,source)=>({name,actor:"Test Cooperative",case_kind:"documented decision",fit:"direct",match_reason:"Shared cold storage capacity addresses fragmented ownership and costs.",source_quote:"Test Cooperative pooled its cold storage facilities",problem:"Storage",approach:"Pooling",weakness:"Unknown",impact:"Not reported",transfer_conditions:"Verify costs",framework:{name:"Economies of scale",classification:"inferred",application:"Pooling",evidence:[source]},evidence:[source]});
globalThis.fetch=async(url,opts)=>{const uri=new URL(url),host=uri.hostname,body=opts?.body?JSON.parse(opts.body):null;
 if(host==="api.groq.com"){aiCalls++;const plan=body.response_format.json_schema.name==="research_plan";if(!plan&&throttle){throttle=false;return new Response("{}",{status:429})}const input=JSON.parse(body.messages[1].content);if(!plan)syntheses++;
  const content=body.response_format.json_schema.name==="focused_precedents"?{cases:[mkcase("Focused recovered case",input.new_excerpts[0].id)]}:plan?{mechanism:"Shared infrastructure",scope_terms:["cold storage","cooperative","pooling"],response_query:"cold storage cooperative pooling actual responses",outcome_query:"cold storage pooling measured savings operational outcomes",queries:["cooperative warehousing documented outcomes","cold storage failure evidence","shared infrastructure legal cases","historic cold chain cooperatives"],scholar_query:"cold chain pooling empirical study",news_query:"cold chain cooperative"}:{assessment:{observation:"Shared trials may be useful.",evidence:[input.new_excerpts[0].id,"S999"]},cases:[...input.new_excerpts.filter(x=>x.excerpt.includes("Test Cooperative pooled its cold storage facilities")).slice(0,6).map((x,j)=>mkcase("Test round "+String.fromCharCode(64+syntheses)+" case "+String.fromCharCode(65+j),x.id)),mkcase("Fabricated case","S999"),{...mkcase("Generic scenario-planning methodology",input.new_excerpts[0].id),case_kind:"hypothetical or methodology"},{...mkcase("Unrelated generic communication",input.new_excerpts[0].id),fit:"not comparable"},{...mkcase("Invented source quote",input.new_excerpts[0].id),source_quote:"This exact phrase was fabricated by the model"},{...mkcase("Invented named actor",input.new_excerpts[0].id),actor:"Imaginary Grocery Chain"}],common_weaknesses:[{observation:"One source alone is not a common pattern",evidence:[input.new_excerpts[0].id]}],common_solutions:[],common_impacts:[],frameworks:[],support:[],counterarguments:[],legal_flags:[],recommendations:[],unknowns:["Actual costs"],next_queries:["new named lead cooperative outcomes round "+syntheses,"comparison documented failure round "+syntheses,"pilot economics round "+syntheses]};
  if(forceFocused&&body.response_format.json_schema.name==="praxis_report")content.cases=[mkcase("Unverified","S999")];return new Response(JSON.stringify({choices:[{finish_reason:"stop",message:{content:JSON.stringify(content)}}]}));}
 if(host==="api.exa.ai"&&uri.pathname==="/contents"){extractCalls++;return new Response(JSON.stringify({results:body.urls.map(u=>({title:"Fetched page",url:u,highlights:["Extracted content from a known discovery URL."]}))}))}
 if(host==="api.exa.ai"){exaCalls++;searches.push(body.query);assert.equal(body.numResults,10);return new Response(JSON.stringify({results:[...Array.from({length:5},(_,j)=>({title:"Verified test excerpt "+j,url:"https://example.org/"+exaCalls+"/"+j,highlights:["Test Cooperative pooled its cold storage facilities to reduce overhead. Synthetic test fixture."]})),{title:"Duplicate",url:"https://example.org/common?utm_source=x",highlights:["Test Cooperative pooled its cold storage facilities. Duplicate fixture."]}]}))}
 if(host==="api.openalex.org")return new Response(JSON.stringify({results:[{display_name:"Study",publication_year:2024,id:"https://openalex.org/W1",abstract_inverted_index:{"Evidence":[0],"from":[1],"abstract":[2]}}]}));
 if(host==="api.gdeltproject.org")return new Response(JSON.stringify({articles:[{title:"News",url:"https://example.org/news"}]}));
 if(host==="api.tavily.com"&&uri.pathname==="/extract")return Response.json({results:body.urls.map(url=>({url,raw_content:"Test Cooperative pooled its cold storage facilities to reduce overhead. The facilities were consolidated after a documented board decision. This synthetic test excerpt provides additional implementation detail for verification."}))});
 if(host==="api.tavily.com")return new Response(JSON.stringify({results:[{title:"Alternative search",url:"https://example.org/tavily",content:"Test Cooperative pooled its cold storage facilities. Alternate fixture."}]}));
 if(host==="google.serper.dev")return new Response(JSON.stringify({organic:[{title:"Discovery only",link:"https://example.org/unread"},{title:"Serper candidate",link:"https://example.org/serper",snippet:"Test Cooperative pooled its cold storage facilities."}]}));
 if(host==="archive.org")return new Response(JSON.stringify({archived_snapshots:{}}));
 throw Error("Unexpected network call "+host);};
try{
 r=await post(investigation);assert.equal(r.status,200);const result=await r.json();assert.equal(result.coverage.rounds,1);assert.ok(result.coverage.discovered>20);assert.equal(result.coverage.sources,11);assert.ok(result.report.cases.length>5);assert.ok(result.report.cases.every(c=>!/(Fabricated|Generic scenario|Unrelated generic|Invented)/.test(c.name)));assert.ok(result.report.cases.every(c=>c.fit==="direct"&&c.source_quote&&c.match_reason));assert.equal(result.report.assessment.evidence.length,1);assert.equal(result.report.cases[0].framework.classification,"analyst inference");assert.equal(result.report.common_weaknesses.length,0);assert.equal(aiCalls,2);assert.equal(exaCalls,4);assert.ok(!result.activity.some(a=>a.provider==="gdelt"));assert.ok(extractCalls>=1);assert.ok(result.coverage.providers.includes("tavily"));assert.ok(result.coverage.providers.includes("serper"));assert.ok(result.coverage.providers.includes("openalex"));assert.equal(result.coverage.complete,false);assert.ok(result.coverage.remaining>0);
 const poison=structuredClone(result);poison.candidates[0].excerpt="altered";assert.equal((await post({previous:poison})).status,400);assert.equal((await post({previous:result},other)).status,400);
 throttle=true;r=await post({previous:result});assert.equal(r.status,200);const partial=await r.json();assert.equal(partial.coverage.rounds,2);assert.equal(partial.coverage.sources,result.coverage.sources);assert.ok(partial.pendingIds.length>0);assert.ok(partial.errors.some(e=>e.includes("rate limit")));assert.ok(searches.some(q=>q.includes("new named lead")));const callsBefore=exaCalls,extractBefore=extractCalls;
 r=await post({previous:partial});assert.equal(r.status,200);const deeper=await r.json();assert.equal(exaCalls,callsBefore);assert.equal(extractCalls,extractBefore);assert.equal(deeper.coverage.rounds,2);assert.equal(deeper.coverage.sources,22);assert.ok(deeper.report.cases.length>result.report.cases.length);assert.equal(deeper.pendingIds.length,0);assert.ok(deeper.sources.every(s=>s.analyzed));assert.ok(new Set(deeper.candidates.map(s=>s.url)).size===deeper.candidates.length);forceFocused=true;r=await post(investigation);const focused=await r.json();assert.equal(focused.report.cases[0].name,"Focused recovered case");assert.equal(focused.caseScreening.accepted,1);assert.equal(focused.coverage.sources,11);

 // Failed first-provider search is rerouted instead of wasting the remaining calls.
 {
  const healthy=globalThis.fetch, before=exaCalls, reads=extractCalls;
  let failed=0, alternativeQueries=[];
  globalThis.fetch=async(url,opts)=>{
   const u=new URL(url);
   if(u.hostname==="api.exa.ai"){failed++;return new Response("{}",{status:429})}
   if(["api.tavily.com","google.serper.dev"].includes(u.hostname)&&u.pathname==="/search")alternativeQueries.push(JSON.parse(opts.body).query||JSON.parse(opts.body).q);
   return healthy(url,opts);
  };
  const resp=await post({...investigation,problem:"Evaluate distributed cold storage decision"});
  const routed=await resp.json();assert.equal(resp.status,200);
  assert.equal(failed,1);assert.equal(exaCalls,before);assert.equal(extractCalls,reads);
  assert.ok(new Set(alternativeQueries).size>=4);
  assert.ok(routed.activity.some(a=>a.provider==="exa"&&a.reason==="HTTP 429"));
  assert.ok(routed.activity.some(a=>a.provider==="tavily_extract"&&a.status==="ok"));
  assert.ok(routed.candidates.some(c=>c.provider==="Tavily document extraction"&&c.excerpt.includes("documented board decision")));
  globalThis.fetch=healthy;
  console.log("PASS: failed Exa probe reroutes all remaining angles without extraction retry.");
 }
 // Metadata is never analysis, even when search returns many distinct hits.
 const normalFetch=globalThis.fetch;
 let generationCalls=0;
 globalThis.fetch=async(url,opts)=>{
  const uri=new URL(url);
  if(uri.hostname==="api.groq.com"){
   if(JSON.parse(opts.body).response_format.json_schema.name==="case_decision")generationCalls++;
   return normalFetch(url,opts);
  }
  if(uri.hostname==="api.exa.ai"&&uri.pathname!=="/contents"){
   const n=++exaCalls;
   return Response.json({results:Array.from({length:16},(_,j)=>({title:"Metadata",url:"https://example.org/"+n+"/"+j}))});
  }
  return Response.json({results:[],organic:[],articles:[]});
 };
 const empty=await (await post({...investigation,mode:"solve"})).json();
 assert.ok(empty.coverage.discovered>=60);assert.equal(empty.coverage.extracted,0);assert.equal(empty.coverage.sources,0);
 const held=await (await post({previous:empty,action:"decision"})).json();
 assert.equal(held.decision,null);assert.equal(generationCalls,0);
 const before=exaCalls;
 globalThis.fetch=normalFetch;
 const recovered=await (await post({previous:held})).json();
 assert.equal(exaCalls,before);assert.ok(recovered.coverage.sources>0);
 console.log("PASS: metadata-only search withholds synthesis and resumes extraction without new discovery.");
}finally{globalThis.fetch=nativeFetch;}
console.log("PASS: federated search, document extraction, multiple rounds, >5 precedents, source IDs, case accumulation, signed user-bound continuation, and rate-limit retry without repeat searches.");

let docCalls=0,decisionCalls=0,networkCalls=0;
globalThis.fetch=async(url,opts)=>{const host=new URL(url).hostname,body=JSON.parse(opts.body),name=body.response_format.json_schema.name,input=JSON.parse(body.messages[1].content);
 assert.equal(host,"api.groq.com");networkCalls++;
 let content;
 if(name==="document_read"){docCalls++;assert.ok(input.units[0].id.startsWith("D"));content={tasks:[],decision_date:"",summary:"Two-stage pilot",decision:"Whether to pilot",objectives:["Reduce cost"],constraints:["No capex"],claims:[{observation:"Usage is low",documents:[input.units[0].id,"D999"]}],solution_elements:[{observation:"Pool capacity",documents:[input.units[0].id]}],gaps:[],frameworks:[]};}
 else if(name==="case_decision"){decisionCalls++;assert.equal(input.original_material.units[1].text.length,4000);assert.equal(input.brief.mode,"review");assert.equal(input.document_notes.length,2);content={decision_question:"Pilot?",executive_recommendation:{observation:"Test pilot",basis:"proposal",documents:["D1","D999"],evidence:["S999"]},root_causes:[],alternatives:[],implementation:[],risks:[],frameworks:[{name:"Real options analysis",domain:"finance",reason:"Uncertainty",application:"Stage investment",output:"Decision gate",limitations:"No actual data",evidence:["S999"],documents:["D2"]}],critique:[{claim:"Costs",verdict:"supported",gap:"No baseline",improvement:"Measure baseline",evidence:[],documents:["D1"]}],assumptions:["No baseline"],validation:["Test pilot"]};}
 else throw Error("Unexpected model call "+name);
 return new Response(JSON.stringify({choices:[{finish_reason:"stop",message:{content:JSON.stringify(content)}}]}))};
try{
 let doc=await (await post({mode:"review",problem:"Review the logistics pilot",documents:[{name:"deck.pptx",format:"pptx",units:[{label:"Slide 1",text:"A".repeat(4000)},{label:"Slide 2",text:"B".repeat(4000)}]}]})).json();
 assert.equal(doc.reading.total,2);assert.equal(doc.reading.done,1);assert.deepEqual(doc.reading.notes[0].claims[0].documents,["D1"]);assert.equal(doc.coverage.rounds,0);
 doc=await (await post({previous:doc})).json();assert.equal(doc.reading.done,2);assert.equal(docCalls,2);assert.equal(doc.coverage.rounds,0);
 const decision=await (await post({previous:doc,action:"decision"})).json();assert.equal(decisionCalls,0);assert.equal(networkCalls,2);assert.equal(decision.decision,null);assert.match(decision.errors.join(" "),/withheld/);
 const engine=createContext({mockGroq:async(env,system,input,name)=>JSON.parse((await (await fetch("https://api.groq.com",{body:JSON.stringify({messages:[{}, {content:JSON.stringify(input)}],response_format:{json_schema:{name}}})})).json()).choices[0].message.content)});
 new Script(["investigate","case-engine"].map(n=>readFileSync(new URL("../src/"+n+".js",import.meta.url),"utf8")).join("\n")+"\ngroq=mockGroq;").runInContext(engine);
 const checked={...doc,sources:[{id:"S1",analyzed:true,excerpt:"Pilot report",date:"2024"}]};
 await engine.buildCaseDecision(checked,{});assert.equal(decisionCalls,1);assert.equal(networkCalls,3);
 assert.equal(checked.decision.frameworks[0].name,"Real options analysis");assert.deepEqual(structuredClone(checked.decision.executive_recommendation.documents),["D1"]);assert.deepEqual(structuredClone(checked.decision.executive_recommendation.evidence),[]);assert.deepEqual(structuredClone(checked.decision.frameworks[0].documents),["D2"]);assert.equal(checked.decision.critique[0].verdict,"Case material only");
 assert.equal((await post({mode:"solve",documents:[{name:"huge.txt",units:[{text:"X".repeat(48001)}]}]})).status,400);
}finally{globalThis.fetch=nativeFetch}
console.log("PASS: multi-part document interpretation, source ID checks, decision synthesis, dynamic frameworks, claim review, size limit, and no repeated searches.");

const uiContext=createContext({state:{page:"other"},window:{scrollTo(){}},wrap(html){uiContext.html=html},$:()=>({addEventListener(){}}),$$:()=>[],esc:x=>String(x??""),safe:x=>String(x??"")});
const uiCode=readFileSync(new URL("../src/research-ui.js",import.meta.url),"utf8");
new Script(uiCode).runInContext(uiContext);
new Script('researchState.files=[{name:"test-grocery.pptx"}];researchState.brief.problem="Old case";researchState.data={brief:{mode:"solve",problem:"Old case"},document:{files:[{name:"test-grocery.pptx"}]},coverage:{},sources:[],errors:[]};researchPage();').runInContext(uiContext);
assert.match(uiContext.html,/test-grocery\.pptx/);assert.match(uiContext.html,/New case/);assert.doesNotMatch(uiContext.html,/id="caseFiles"/);assert.doesNotMatch(uiContext.html,/id="investigationForm"/);
assert.equal(new Script('resetCase(true); JSON.stringify([researchState.data,researchState.files.length,researchState.brief.problem])').runInContext(uiContext),'[null,1,"Old case"]');
assert.equal(new Script('researchState.data={};resetCase();JSON.stringify([researchState.data,researchState.files.length,researchState.brief.problem,researchState.brief.recommendation,researchState.brief.region,researchState.brief.period])').runInContext(uiContext),'[null,0,"","","",""]');
console.log("PASS: explicit case isolation, immutable result inputs, edit invalidation, and new-case reset.");

new Script('state.integrations={groq:true};researchPage();').runInContext(uiContext);
assert.match(uiContext.html,/Clear draft/);assert.match(uiContext.html,/id="caseFiles"/);assert.doesNotMatch(uiContext.html,/test-grocery\.pptx/);
console.log("PASS: fresh draft rendering and all interaction bindings.");

const readingFixture={mode:"solve",documents:[{name:"sample.txt",units:[{label:"Page 1",text:"A".repeat(2500)+"B".repeat(2500)}]}]};
const goodNote={tasks:[],decision_date:"",summary:"Submitted material",decision:"Choose a response",objectives:[],constraints:[],claims:[],solution_elements:[],gaps:[],frameworks:[]};
let queue=[],attempts=[];
for(const period of [new Date().toISOString().slice(0,7),new Date().toISOString().slice(0,10)])db.prepare("INSERT OR REPLACE INTO usage VALUES(?,?,?)").run("groq",period,101);
globalThis.fetch=async(url,opts)=>{
 const b=JSON.parse(opts.body);attempts.push([b.response_format.type,JSON.parse(b.messages[1].content).units[0].text]);
 const next=queue.shift();assert.ok(next);
 return next.status?new Response(JSON.stringify({error:{message:next.message}}),{status:next.status}):Response.json({choices:[{finish_reason:"stop",message:{content:JSON.stringify(next)}}]});
};
try{
 const bad={status:400,message:"json_validate_failed PRIVATE_TEXT"};
 queue=[bad,goodNote];
 let value=await (await post(readingFixture)).json();
 assert.equal(value.reading.done,1);assert.deepEqual(attempts.map(x=>x[0]),["json_schema","json_object"]);assert.deepEqual(value.errors,[]);
 attempts=[];queue=[{status:400,message:"context_length_exceeded"},goodNote,goodNote];
 value=await (await post(readingFixture)).json();assert.equal(value.reading.total,2);assert.equal(value.reading.done,1);
 value=await (await post({previous:value})).json();assert.equal(value.reading.done,2);
 assert.equal(attempts[1][1]+attempts[2][1],readingFixture.documents[0].units[0].text);
 for(const failure of [bad,{}]){
  queue=[bad,failure];value=await (await post(readingFixture)).json();assert.equal(value.reading.done,0);assert.ok(value.errors.length);assert.doesNotMatch(JSON.stringify(value.errors),/PRIVATE_TEXT|free-tier/);
 }
 attempts=[];queue=[{status:429,message:"rate limit"}];value=await (await post(readingFixture)).json();assert.equal(value.retryAfter,60);assert.equal(attempts.length,1);
 queue=[goodNote];value=await (await post({previous:value})).json();assert.equal(value.reading.done,1);
}finally{globalThis.fetch=nativeFetch}
console.log("PASS: document HTTP 400 fallback, split and resume without lost text, malformed responses, private error redaction and 429 handling.");

let calls=0,waited=0;
uiContext.setTimeout=(callback,ms)=>{waited+=ms;callback()};
uiContext.api=async(path,opts)=>{
 calls++;
 if(calls===2)assert.equal(JSON.parse(opts.body).previous.reading.done,1);
 return {retryAfter:60,reading:{done:1,total:3}};
};
await new Script('requestRound({problem:"test throttling"})').runInContext(uiContext);
assert.equal(calls,2);assert.equal(waited,60000);
console.log("PASS: one timed retry resumes a throttled document from the signed checkpoint.");

const audit=createContext({});
new Script(readFileSync(new URL("../src/investigate.js",import.meta.url),"utf8")+"\n"+readFileSync(new URL("../src/case-engine.js",import.meta.url),"utf8")).runInContext(audit);
{
 const payloads=[];
 audit.URL=URL;audit.AbortSignal=AbortSignal;audit.reserve=async()=>true;
 audit.retrieve=async u=>{payloads.push(["openalex",u.searchParams.get("filter")]);return {results:[]}};
 audit.fetch=async(u,o)=>{payloads.push([new URL(u).hostname,JSON.parse(o.body)]);return Response.json({results:[],organic:[]})};
 await audit.exaEvidence({},"historic merger","2019-04-24");
 await audit.alternativeEvidence({},"tavily","historic merger","2019-04-24");
 await audit.alternativeEvidence({},"serper","historic merger","2019-04-24");
 await audit.scholarlyEvidence({},"historic merger","2019-04-24");
 assert.equal(payloads[0][1].endPublishedDate,"2019-04-24T23:59:59.999Z");
 assert.equal(payloads[1][1].end_date,"2019-04-24");assert.equal(payloads[1][1].include_published_date,true);assert.equal(payloads[1][1].filter_by_published_date,true);
 assert.match(payloads[2][1].q,/before:2019-04-25/);assert.equal(payloads[3][1],"to_publication_date:2019-04-24");
 const question={id:"Q1",text:"Identify comparable merger decisions before the cutoff."};
 const verified={answers:[{answer:"The initial case is its own comparator.",evidence:[],unresolved:false}],flags:[]};
 audit.checkPrecedentAnswers(verified,{questions:[question],eligible:[]},{cases:[]});
 assert.equal(verified.answers[0].unresolved,true);
 const supported={answers:[{answer:"Another merger decision.",evidence:["S1"],unresolved:false}],flags:[]};
 audit.checkPrecedentAnswers(supported,{questions:[question],eligible:[{id:"S1"}]},{cases:[{evidence:["S1"]}]});
 assert.equal(supported.answers[0].unresolved,false);
 console.log("PASS: historical date filters reach all four search providers; precedent answer requires independent eligible evidence.");
}
const fixture={brief:{problem:"Advise the committee"},document:{units:[{id:"D1",text:"RBI repo rate 5.5%. Reserve cover must not fall below 9 months. Guiding Questions\n1. Follow the Fed?\n• Test the hypothesis.\n2. 2022 versus 2026\n• Compare."}]}};
audit.fixture=fixture;
const material=audit.originalMaterial(fixture);
assert.equal(material.questions.length,2);
assert.match(material.units[0].text,/5\.5%/);
const draft={executive_recommendation:{observation:"Raise repo by 25 bp to 6.75%. Set a floor of 9.5 months."},answers:[],calculations:[],constraint_checks:[],target_path:""};
const flags=audit.checkDecision(draft,material,fixture.brief);
assert.equal(flags.length,5);
assert.match(flags.join(" "),/5\.75%/);
const corrected={...draft,executive_recommendation:{observation:"Raise repo by 25 bp to 5.75%. Maintain at least 9 months. Compare 2022 with 2026."},answers:[{},{}],calculations:["5.5 + 0.25 = 5.75"]};
assert.equal(audit.checkDecision(corrected,material,fixture.brief).length,0);
console.log("PASS: original facts, rate arithmetic, reserve floor, missing comparison and question coverage.");

const roadmap={...corrected,implementation:[{action:"Change repo rate",metric:"Repo rate level",target:"Increase from 6.50 % to 6.75 %"}]};
assert.match(audit.checkDecision(roadmap,material,fixture.brief).join(" "),/starting repo rate/);

assert.equal(audit.convertValue(30000,"crores","billion"),300);
assert.equal(audit.convertValue(1,"billion","crore"),100);
assert.equal(audit.convertValue(25,"bp","pp"),.25);
assert.throws(()=>audit.convertValue(25,"bp","%"));
const rate=value=>({value,unit:"%"});
assert.equal(audit.operate("apply",rate(5.5),{value:25,unit:"bp"}).value,5.75);
assert.equal(audit.operate("gap",rate(5.5),rate(4.25)).value,125);
assert.equal(audit.operate("weight",rate(35),rate(8.94)).value,3.129);
assert.equal(audit.cumulativeLimit(50,25,25),"within limit");
assert.equal(audit.cumulativeLimit(50,25,50),"breach");
assert.equal(audit.cumulativeLimit(50,null,25),"unverified");
{
 const idx=audit.caseIndex({brief:{problem:"USD 120,000 invested, USD 240,000 annual cost savings and USD 90,000 per year from operational changes.\nGuiding Questions\n1. Calculate the simple payback period in months using total annual savings and operational savings. Compare with the report's 16-month payback."}});
 const v={answers:[{unresolved:true}],calculations:[],flags:["Missing, duplicate or incomplete answer for Q1 - calculation"]};
 audit.fillPayback(v,idx);
 assert.equal(v.answers[0].unresolved,false);
 assert.match(v.answers[0].answer,/6 months \[calculated\]/);
 assert.match(v.answers[0].answer,/16 months \[calculated\]/);
 assert.equal(v.flags.length,0);
 const ambiguous=audit.caseIndex({brief:{problem:"USD 120,000 invested, USD 240,000 annual cost savings and USD 90,000 per year from operational changes. USD 150,000 invested.\nGuiding Questions\n1. Calculate the simple payback period in months."}});
 const a={answers:[{unresolved:true}],calculations:[],flags:[]};
 audit.fillPayback(a,ambiguous);assert.equal(a.answers[0].unresolved,true);
 assert.equal(audit.dateBounds("2026-02-30"),null);
 assert.deepEqual([...audit.dateBounds("Tue, 01 Feb 2005 00:00:00 GMT")],["2005-02-01","2005-02-01"]);
 assert.equal(audit.dateBounds("7 years ago"),null);
 assert.ok(audit.fallbackScope({brief:{problem:"Retain congestion charging"}}).includes("congestion charging"));
 const observed=audit.caseIndex({brief:{problem:"The increase was up to 5%, depending on location.\nSpending must not exceed 20 million USD.\nGuiding Questions\n1. Recommend whether to proceed."}});
 assert.equal(observed.constraints.length,1);
 assert.match(observed.constraints[0].text,/Spending/);
 console.log("PASS: deterministic payback, operational-only savings, ambiguity and invalid dates.");
}
const ledger=audit.caseIndex({brief:{problem:"Decision date: 2026-12-04"},document:{units:[{id:"D1",label:"Page 4",text:"Raised by 25 bp in October 2026.\nCumulative cap 50 bp.\nHow should we respond?\nCompare options."}]}},[{id:"S1",date:"2026-12-09",analyzed:true,excerpt:"Later evidence"}],"2026-12-22");
assert.equal(ledger.eligible.length,0);
assert.match(ledger.flags.join(" "),/passed/);
const prior=ledger.facts.find(f=>f.unit==="bp"&&f.value===25),limit=ledger.facts.find(f=>f.value===50);
assert.equal(prior.date,"October 2026");assert.equal(prior.page,"Page 4");
assert.equal(ledger.questions.length,2);
const trial=(ids,obs="Propose {A1} subject to review.")=>{
 const v={executive_recommendation:{observation:obs},answers:[{question:"Q1",answer:"The regression shows 0.38.",reasoning:"Model says so",limitation:"Missing data"}],risks:[{impact:"12% loss"}]};
 audit.verifyDraft({scenarios:[{value:"50",unit:"bp",reason:"Stress scenario"}],checks:[{constraint:"K1",limit:limit.id,proposed:"A1",prior:ids}]},v,ledger);
 return v;
};
const rejected=trial([prior.id]);
assert.match(rejected.constraint_checks[0],/breach/);
assert.match(trial([]).constraint_checks[0],/Unverified/);
assert.match(rejected.flags.join(" "),/incomplete answer for Q2/);
assert.doesNotMatch(JSON.stringify(rejected),/0\.38|12% loss/);
assert.match(trial([],"Estimate {F999}").executive_recommendation.observation,/Insufficient/);
assert.match(trial([],"Raise by 15 bp").executive_recommendation.observation,/Insufficient/);
console.log("PASS: scales, percentages, gaps, cumulative limits, date screening, rejected estimates and missing question IDs.");


assert.equal(new Script("peakMargin(200)").runInContext(uiContext),0);
assert.equal(new Script("peakMargin(240)").runInContext(uiContext),12000);
assert.equal(new Script("peakMargin(0)").runInContext(uiContext),-60000);
assert.match(home,/Decision Lab/);
console.log("PASS: Casepeak demo loss, break-even and profit.");

assert.equal((await call("/showcase")).status,200);
const labCode=await(await call("/lab.js")).text();
new Script(labCode);
const model=new Script(labCode.split("function plot(")[0]+";({calc,initial})").runInNewContext();
assert.equal(model.calc(model.initial).diff,7000);
assert.equal(model.calc({...model.initial,cups:90,extra:15}).diff,-33500);
assert.equal(model.calc({...model.initial,q:120}).cross,null);
assert.ok(model.calc(model.initial,112).diff<0&&model.calc(model.initial,113).diff>0);
const freightModel=new Script(labCode.split("function plot(")[0]+";({matchFreight,trucks,shipments})").runInNewContext();
const match=freightModel.matchFreight();
assert.equal(match.g,4);assert.equal(match.o,6);
for(let delay=0;delay<=4;delay++)for(let reserve=0;reserve<=40;reserve+=5){
 const r=freightModel.matchFreight(delay,reserve);
 assert.ok(r.o>=r.g&&r.o<=6);
 const active=r.optimal.filter(i=>i>=0);
 assert.equal(new Set(active).size,active.length);
 r.optimal.forEach((s,t)=>{if(s>=0)assert.ok(r.candidates[s].includes(t))});
}
assert.ok(freightModel.matchFreight(2,0).o<6);
assert.ok(freightModel.matchFreight(0,20).o<6);
console.log("Decision Lab verified — financial and constrained freight matching.");
{
 let primary=0,backup=0;
 globalThis.fetch=async()=>{primary++;return new Response("{}",{status:429})};
 try{
  const failover={...integrationEnv,AI:{run:async(model,req)=>{backup++;assert.equal(req.response_format.type,"json_schema");return {response:goodNote}}}};
  const done=await(await post(readingFixture,cookie,failover)).json();
  assert.equal(done.reading.done,1);assert.equal(done.errors.length,0);
  assert.equal(primary,2);assert.equal(backup,1);
  const paused=await(await post(readingFixture,cookie,{...failover,AI:{run:async()=>({response:{}})}})).json();
  assert.equal(paused.reading.done,0);assert.equal(paused.retryAfter,60);assert.equal(primary,2);
  const indexed=await(await post({mode:"solve",documents:[{name:"case.txt",units:[{label:"Page 1",text:"Guiding questions\n1. Should the shop expand to a neighboring city?\n2. How should it measure demand?"}]}]},cookie,{...failover,AI:{run:async()=>({response:{}})}})).json();
  assert.ok(indexed.reading.local);assert.equal(indexed.audit.questions.length,2);
  uiContext.failedCase=paused;
  const notes=new Script("caseNotices(failedCase).join(' ')").runInContext(uiContext);
  assert.match(notes,/Resume reading/);assert.doesNotMatch(notes,/Groq|GDELT|quota|limit/i);
  console.log("PASS: automatic fallback, cooldown, invalid backup rejection and user-facing recovery.");
 }finally{globalThis.fetch=nativeFetch}
}
{
 const sample=audit.caseIndex({brief:{problem:"Analyse the submitted case or solution"},document:{units:[{id:"D1",label:"Page 1",text:"We advise before the April\n2026 meeting.\nCumulative change of more than 50 bp by May\n2026 is unacceptable.\nGuiding Questions\n1.\nEntry decision\nShould we enter,\nor wait?\nWhat about\ngrowth?"},{id:"D2",label:"Page 2",text:"2.\nDemand\nTest the\nhypothesis."}]}},[{id:"S1",date:"2026-03-20",analyzed:true,excerpt:"Earlier"},{id:"S2",date:"2026-04-07",analyzed:true,excerpt:"Later"}]);
 assert.equal(sample.questions.length,2);
 assert.match(sample.questions[0].text,/or wait.*growth/);
 assert.equal(sample.constraints.length,1);
 assert.match(sample.constraints[0].text,/May 2026/);
 assert.equal(sample.decisionDate,"2026-04-01");assert.equal(sample.eligible.length,1);
 console.log("PASS: wrapped questions across pages, cumulative window, pre-meeting screening.");
}
{
 const ctx=createContext({TextEncoder,URL,AbortSignal,console,crypto,Response,fetch:async()=>{throw Error("No network")}});
 const script=["investigate","case-engine"].map(n=>readFileSync(new URL("../src/"+n+".js",import.meta.url),"utf8")).join("\n");
 new Script(script+"\ngroq=(...args)=>model(...args)").runInContext(ctx);
 const d={brief:{mode:"solve",problem:"Decision date: 2026-03-01. Should we expand?"},sources:[{id:"S1",excerpt:"Local demand weakened.",date:"2025",analyzed:true}],errors:[],document:{units:[]}};
 ctx.model=async(env,prompt,context,name,schema)=>{
   assert.ok(schema.properties.answers.properties.Q1);
   return {executive_recommendation:{observation:"Trial a temporary site first.",basis:"proposal",evidence:["S1"]},answers:{Q1:{answer:"Run a temporary pop-up before committing.",reasoning:"Demand has weakened, increasing lease risk.",limitation:"Review paid demand after the trial.",evidence:["S1"]}}};
 };
 await ctx.buildCaseDecision(d,{});
 assert.equal(d.decision.answers.length,1);assert.ok(!d.decision.answers[0].unresolved);assert.equal(d.decision.cited,1);
 const good=d.decision;
 ctx.model=async()=>{throw Object.assign(Error("Busy"),{rate:true})};
 await ctx.buildCaseDecision(d,{});
 assert.equal(d.decision,good);assert.equal(d.retryAfter,60);
 console.log("PASS: keyed answer synthesis and draft preservation on refresh failure.");
}
{
 const fx=audit.caseIndex({brief:{problem:"The central bank held at 4-5%. The policy rate is 6%.\nGuiding Questions\n1. Should we hike by 50 bp? What happens to the interest-rate gap?"}});
 const output=audit.rateScenarios(fx).join(" ");
 assert.match(output,/6.5%/);assert.match(output,/100 to 200 bp/);assert.match(output,/50 to 150 bp/);
 console.log("PASS: rate spread endpoints, asymmetric moves and domestic hike.");
}
{
 const d={brief:{mode:"solve",problem:"Which supplier? How should we test it?"},document:{units:[]},sources:[],errors:[]};
 const idx=audit.caseIndex(d);
 d.decision={executive_recommendation:{observation:"Choose the local vendor."},requirements:{questions:idx.questions,constraints:[]},facts:[],answers:[{question:idx.questions[0].text,answer:"Choose the local vendor.",reasoning:"Faster delivery",evidence:[]},{question:idx.questions[1].text,unresolved:true,answer:"Unresolved."}],flags:[],calculations:[],constraint_checks:[],implementation:[]};
 audit.groq=async(e,system,input)=>{assert.deepEqual([...input.questions.map(q=>q.id)],["Q2"]);return {Q2:{answer:"Trial deliveries across comparable routes.",reasoning:"Compare late deliveries against the incumbent.",limitation:"Seasonal volume may alter performance.",evidence:[]}}};
 await audit.completePartial({},d);
 assert.equal(d.decision.answers[0].answer,"Choose the local vendor.");
 assert.match(d.decision.answers[1].answer,/Trial deliveries/);
 console.log("PASS: isolated retry preserves accepted answers.");
}
{
 const model=audit.caseIndex({brief:{problem:"Should we raise by 25 bp?"}});
 assert.equal(audit.resolveQuestionNumbers("Raise by 25 basis points.",model.questions[0],model),"Raise by {F1}.");
 assert.equal(audit.resolveQuestionNumbers("Raise by 35 bp.",model.questions[0],model),"Raise by 35 bp.");
 assert.equal(audit.resolveQuestionNumbers("Raise by 25%.",model.questions[0],model),"Raise by 25%.");
 console.log("PASS: exact question-bound measurements only.");
}

{
 const {caseIndex,enrichDraft,reviewPlan}=audit;
const sample={brief:{problem:"Before the December 2026 meeting.\nReserve cover must not fall below 9 months of imports.\nAt most 30,000 crore for support.\nCumulative change above 50 bp is too high.\nGuiding Questions\n1.\nShould we hike by 25 bp?\n2.\nShould we sell reserves?"}};
const index=caseIndex(sample);
const v={answers:index.questions.map(q=>({answer:q.id==="Q1"?"Hold the benchmark rate.":"Protect the floor first.",reasoning:"Limit the exposure.",limitation:"Check new data.",evidence:[],documents:[]})),calculations:[],facts:index.facts,requirements:index,constraint_checks:index.constraints.map(k=>k.text+" - Unverified. Specify the binding limit and proposed action."),executive_recommendation:{observation:"Hold"}};
enrichDraft(v);
const plan=reviewPlan(v);
if(plan.risks.length!==3||!v.constraint_checks.join(" ").includes("300 billion")||!v.constraint_checks.join(" ").includes("at most 25 bp")||!v.executive_recommendation.observation.includes("Protect the floor"))throw Error("Missing derived constraint guidance");
 console.log("PASS: derived decision checklist and conditional limit guidance.");
}
{
 const problem="Advise the board before its December 2026 meeting.\nReserve cover must not fall below 9 months of imports.\nCumulative hikes must not exceed 50 bp by February 2027.\nGuiding Questions\n1. Should we hike by 25 bp or hold? Compare growth outcomes.\n2. When should we intervene?\n3. Should taxes change? Compare fiscal effects.\n4. How can we test transmission?\n5. Compare the earlier and later shock.";
 const brief={problem,mode:"solve"};
 const idx=audit.caseIndex({brief},[{title:"April 2024",excerpt:"Title only",analyzed:true},{date:"2024-01-01",excerpt:"Dated",analyzed:true}]);
 assert.equal(idx.questions.length,5);
 assert.equal(idx.eligible.length,1);
 assert.match(idx.questions[0].text,/Compare growth/);
 const v={basedOn:2,eligibleCount:1,decisionDate:idx.decisionDate,requirements:idx,answers:idx.questions.map(q=>({question:q.text,answer:"Wait for clearer evidence.",evidence:["S1"],documents:[],reasoning:"Review demand.",limitation:"Unknown supply."})),facts:idx.facts,executive_recommendation:{observation:"Wait"},constraint_checks:[idx.constraints[0].text+" - Unverified. Check units, scope and direction of the rule.",idx.constraints[1].text+" - Unverified cumulative limit. Establish prior actions, dates, amounts and the counting window."],calculations:[]};
 audit.enrichDraft(v);
 assert.match(v.constraint_checks[0],/monthly import bill/);assert.match(v.constraint_checks[1],/at most 25 bp/);
 const d={brief,decision:v,coverage:{sources:2},sources:[{id:"S1",title:"Study",url:"https://example.org",analyzed:true}]};
 const md=uiContext.memoText(d);
 assert.equal((md.match(/^### /gm)||[]).length,5);
 assert.match(md,/1 eligible by date/);assert.match(md,/S1 \| Analysed/);assert.ok(!md.includes('"answers":'));
 assert.match(uiContext.decisionView(d),/2 limits to review/);
 console.log("PASS: five grouped pasted questions, undated titles, actionable limits and readable export.");
}
{
 const units=["The platform must not reveal customer names before an offer is accepted.","Participants must work within realistic constraints.\nGuiding Questions\n1. How should offers be matched?\n2. How should identities be protected?"].map((text,i)=>({id:"D"+i,file:"freight.pdf",label:"Page "+(i+1),text}));
 const idx=audit.caseIndex({brief:{mode:"solve",problem:"Analyse the submitted case or solution"},document:{units}});
 assert.equal(idx.questions.length,2);
 assert.equal(idx.constraints.length,1);
 assert.equal(idx.constraints[0].page,"Page 1");
 const pasted=audit.caseIndex({brief:{mode:"solve",problem:"The board is deciding in January 2027 whether to pilot a shared load exchange.\n"+units.map(x=>x.text).join("\n")}});
 assert.equal(pasted.decisionDate,"2027-01-01");
 assert.equal(pasted.constraints.length,1);
 assert.equal(pasted.questions.length,2);
 const v={executive_recommendation:{observation:"Use anonymous offers."},answers:[]};
 audit.verifyDraft({checks:[{constraint:"K1",proposed:"A1",limit:"A1"}]},v,idx);
 assert.match(v.constraint_checks[0],/reveal customer names.*Unverified.*document compliance/);
 console.log("PASS: nonnumeric confidentiality rules retain page attribution and require review.");
}

{
 const notes=uiContext.validationNotes([{limitation:"Check adoption."},{limitation:"Check adoption!"},{limitation:"Measure contribution margin."}]);
 assert.equal(notes.length,2);
 assert.equal(notes[0].questions.join(","),"1,2");
 assert.match(uiContext.validationView([{limitation:"Check adoption."},{limitation:"Check adoption!"}]),/Questions 1, 2/);
 console.log("PASS: repeated verification needs grouped without discarding distinct checks.");
}

{
 let calls=0,allowSecond=false;
 const reviewEnv={GROQ_API_KEY:"",AI:{run:async(model,req)=>{
  calls++;const {units}=JSON.parse(req.messages[1].content);
  if(calls===2&&!allowSecond)return {response:{reviewed:units.map(u=>u.id),findings:[{document:units[0].id,quote:"Invented quote from another deck",category:"logic",severity:"high",finding:"Fake",improvement:"Fake"}]}};
  return {response:{reviewed:units.map(u=>u.id),findings:[{document:units[0].id,quote:units[0].text.slice(0,40),category:"evidence",severity:"high",finding:"The demand forecast is not linked to observed demand.",improvement:"Supply paid pilot conversion data and record the sample."}]}};
 }}};
 const base={mode:"review",action:"deck-review",documents:[{name:"demo.pptx",format:"pptx",units:[{label:"Slide 1",text:"We expect a large number of paying users. "+"A".repeat(3600)},{label:"Slide 2",text:"The adoption estimate comes from interest. "+"B".repeat(3600)}]}]};
 const first=await (await post(base,cookie,reviewEnv)).json();
 assert.equal(first.deckReview.done,1);assert.equal(first.deckReview.total,2);assert.equal(first.deckReview.findings.length,1);assert.equal(first.coverage.sources,0);
 const paused=await (await post({previous:first,action:"deck-review"},cookie,reviewEnv)).json();
 assert.equal(paused.deckReview.done,1);assert.equal(paused.deckReview.findings.length,1);assert.match(paused.deckReview.issue,/Resume review/);
 allowSecond=true;
 const done=await (await post({previous:paused,action:"deck-review"},cookie,reviewEnv)).json();
 assert.equal(done.deckReview.done,2);assert.equal(done.deckReview.findings.length,2);assert.equal(done.deckReview.issue,"");assert.equal(calls,3);
 assert.match(uiContext.deckReviewView(done),/Review complete/);assert.match(uiContext.deckReviewView(done),/demo.pptx \/ Slide 1/);assert.match(uiContext.memoText(done),/Submission review/);
 console.log("PASS: direct deck review needs no web search, rejects fabricated quotes, resumes and exports verified slide references.");
}

