import assert from "node:assert/strict";
import {Script} from "node:vm";
import {DatabaseSync} from "node:sqlite";
import worker from "../dist/server/index.js";
const db=new DatabaseSync(":memory:");
const DB={prepare(sql){return{bind(...args){return{first:async()=>db.prepare(sql).get(...args)||null,run:async()=>db.prepare(sql).run(...args)}}}}};
const env={DB,BETA_ACCESS_CODE:"test-only-code-not-for-production",OPENALEX_MONTHLY_LIMIT:1,GDELT_MONTHLY_LIMIT:1};
const call=(p,opts={},cookie="",overrides={})=>worker.fetch(new Request("https://praxis.test"+p,{...opts,headers:{origin:"https://praxis.test",cookie,...(opts.headers||{})}}),{...env,...overrides});
let r=await call("/");assert.equal(r.status,200);assert.match(await r.text(),/private beta access code/);
assert.equal((await call("/api/records",{headers:{"oai-authenticated-user-id":"pretend-owner"}})).status,401);
assert.equal((await call("/",{},"",{BETA_ACCESS_CODE:""})).status,503);
const login=async code=>call("/auth/login",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({code}).toString()});
assert.equal((await login("bad")).status,401);
r=await login(env.BETA_ACCESS_CODE);assert.equal(r.status,303);const cookie=r.headers.get("set-cookie").split(";")[0];assert.match(r.headers.get("set-cookie"),/HttpOnly.*Secure/);
const other=(await login(env.BETA_ACCESS_CODE)).headers.get("set-cookie").split(";")[0];assert.notEqual(cookie,other);
assert.equal((await call("/api/records",{},cookie.slice(0,-1)+(cookie.endsWith("a")?"b":"a"))).status,401);
r=await call("/",{},cookie);assert.equal(r.status,200);assert.match(await r.text(),/Praxis/);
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
console.log("PASS: private login, signed cookie, spoofing denied, workspace isolation, source-backed records, mocked unified search, global quota, and origin guard.");
const investigation={problem:"Compare novel cold-chain cooperatives across unrelated industries",recommendation:"Pool infrastructure",region:"India",period:"historic and recent"};
const integrationEnv={GROQ_API_KEY:"mock-groq",GROQ_MONTHLY_LIMIT:30,EXA_API_KEY:"mock-exa",EXA_MONTHLY_LIMIT:50,OPENALEX_MONTHLY_LIMIT:15,GDELT_MONTHLY_LIMIT:8,TAVILY_API_KEY:"mock-tavily",TAVILY_MONTHLY_LIMIT:10,SERPER_API_KEY:"mock-serper",SERPER_MONTHLY_LIMIT:10};
const post=(body,ck=cookie,ov=integrationEnv)=>call("/api/investigate",{method:"POST",body:JSON.stringify(body)},ck,ov);
assert.equal((await post(investigation,cookie,{})).status,503);
assert.equal((await call("/api/investigate",{method:"POST",headers:{origin:"https://bad.invalid"},body:JSON.stringify(investigation)},cookie,integrationEnv)).status,403);
let aiCalls=0,exaCalls=0,extractCalls=0,searches=[],syntheses=0,throttle=false,forceFocused=false;
const mkcase=(name,source)=>({name,actor:"Test Cooperative",case_kind:"documented decision",fit:"direct",match_reason:"Shared cold storage capacity addresses fragmented ownership and costs.",source_quote:"Test Cooperative pooled its cold storage facilities",problem:"Storage",approach:"Pooling",weakness:"Unknown",impact:"Not reported",transfer_conditions:"Verify costs",framework:{name:"Economies of scale",classification:"inferred",application:"Pooling",evidence:[source]},evidence:[source]});
globalThis.fetch=async(url,opts)=>{const uri=new URL(url),host=uri.hostname,body=opts?.body?JSON.parse(opts.body):null;
 if(host==="api.groq.com"){aiCalls++;const plan=body.response_format.json_schema.name==="research_plan";if(!plan&&throttle){throttle=false;return new Response("{}",{status:429})}const input=JSON.parse(body.messages[1].content);if(!plan)syntheses++;
  const content=body.response_format.json_schema.name==="focused_precedents"?{cases:[mkcase("Focused recovered case",input.new_excerpts[0].id)]}:plan?{mechanism:"Shared infrastructure",scope_terms:["cold storage","cooperative","pooling"],response_query:"cold storage cooperative pooling actual responses",outcome_query:"cold storage pooling measured savings operational outcomes",queries:["cooperative warehousing documented outcomes","cold storage failure evidence","shared infrastructure legal cases","historic cold chain cooperatives"],scholar_query:"cold chain pooling empirical study",news_query:"cold chain cooperative"}:{assessment:{observation:"Shared trials may be useful.",evidence:[input.new_excerpts[0].id,"S999"]},cases:[...input.new_excerpts.slice(0,6).map((x,j)=>mkcase("Test round "+syntheses+" case "+j,x.id)),mkcase("Fabricated case","S999"),{...mkcase("Generic scenario-planning methodology",input.new_excerpts[0].id),case_kind:"hypothetical or methodology"},{...mkcase("Unrelated generic communication",input.new_excerpts[0].id),fit:"not comparable"},{...mkcase("Invented source quote",input.new_excerpts[0].id),source_quote:"This exact phrase was fabricated by the model"},{...mkcase("Invented named actor",input.new_excerpts[0].id),actor:"Imaginary Grocery Chain"}],common_weaknesses:[{observation:"One source alone is not a common pattern",evidence:[input.new_excerpts[0].id]}],common_solutions:[],common_impacts:[],frameworks:[],support:[],counterarguments:[],legal_flags:[],recommendations:[],unknowns:["Actual costs"],next_queries:["new named lead cooperative outcomes round "+syntheses,"comparison documented failure round "+syntheses,"pilot economics round "+syntheses]};
  if(forceFocused&&body.response_format.json_schema.name==="praxis_report")content.cases=[mkcase("Unverified","S999")];return new Response(JSON.stringify({choices:[{finish_reason:"stop",message:{content:JSON.stringify(content)}}]}));}
 if(host==="api.exa.ai"&&uri.pathname==="/contents"){extractCalls++;return new Response(JSON.stringify({results:body.urls.map(u=>({title:"Fetched page",url:u,highlights:["Extracted content from a known discovery URL."]}))}))}
 if(host==="api.exa.ai"){exaCalls++;searches.push(body.query);assert.equal(body.numResults,10);return new Response(JSON.stringify({results:[...Array.from({length:5},(_,j)=>({title:"Verified test excerpt "+j,url:"https://example.org/"+exaCalls+"/"+j,highlights:["Test Cooperative pooled its cold storage facilities to reduce overhead. Synthetic test fixture."]})),{title:"Duplicate",url:"https://example.org/common?utm_source=x",highlights:["Test Cooperative pooled its cold storage facilities. Duplicate fixture."]}]}))}
 if(host==="api.openalex.org")return new Response(JSON.stringify({results:[{display_name:"Study",publication_year:2024,id:"https://openalex.org/W1",abstract_inverted_index:{"Evidence":[0],"from":[1],"abstract":[2]}}]}));
 if(host==="api.gdeltproject.org")return new Response(JSON.stringify({articles:[{title:"News",url:"https://example.org/news"}]}));
 if(host==="api.tavily.com")return new Response(JSON.stringify({results:[{title:"Alternative search",url:"https://example.org/tavily",content:"Test Cooperative pooled its cold storage facilities. Alternate fixture."}]}));
 if(host==="google.serper.dev")return new Response(JSON.stringify({organic:[{title:"Serper candidate",link:"https://example.org/serper",snippet:"Test Cooperative pooled its cold storage facilities."}]}));
 if(host==="archive.org")return new Response(JSON.stringify({archived_snapshots:{}}));
 throw Error("Unexpected network call "+host);};
try{
 r=await post(investigation);assert.equal(r.status,200);const result=await r.json();assert.equal(result.coverage.rounds,1);assert.ok(result.coverage.discovered>20);assert.equal(result.coverage.sources,11);assert.ok(result.report.cases.length>5);assert.ok(result.report.cases.every(c=>!/(Fabricated|Generic scenario|Unrelated generic|Invented)/.test(c.name)));assert.ok(result.report.cases.every(c=>c.fit==="direct"&&c.source_quote&&c.match_reason));assert.equal(result.report.assessment.evidence.length,1);assert.equal(result.report.cases[0].framework.classification,"analyst inference");assert.equal(result.report.common_weaknesses.length,0);assert.equal(aiCalls,2);assert.equal(exaCalls,4);assert.ok(extractCalls>=1);assert.ok(result.coverage.providers.includes("tavily"));assert.ok(result.coverage.providers.includes("serper"));assert.ok(result.coverage.providers.includes("openalex"));assert.equal(result.coverage.complete,false);assert.ok(result.coverage.remaining>0);
 const poison=structuredClone(result);poison.candidates[0].excerpt="altered";assert.equal((await post({previous:poison})).status,400);assert.equal((await post({previous:result},other)).status,400);
 throttle=true;r=await post({previous:result});assert.equal(r.status,200);const partial=await r.json();assert.equal(partial.coverage.rounds,2);assert.equal(partial.coverage.sources,result.coverage.sources);assert.ok(partial.pendingIds.length>0);assert.ok(partial.errors.some(e=>e.includes("rate limit")));assert.ok(searches.some(q=>q.includes("new named lead")));const callsBefore=exaCalls,extractBefore=extractCalls;
 r=await post({previous:partial});assert.equal(r.status,200);const deeper=await r.json();assert.equal(exaCalls,callsBefore);assert.equal(extractCalls,extractBefore);assert.equal(deeper.coverage.rounds,2);assert.equal(deeper.coverage.sources,22);assert.ok(deeper.report.cases.length>result.report.cases.length);assert.equal(deeper.pendingIds.length,0);assert.ok(deeper.sources.every(s=>s.analyzed));assert.ok(new Set(deeper.candidates.map(s=>s.url)).size===deeper.candidates.length);forceFocused=true;r=await post(investigation);const focused=await r.json();assert.equal(focused.report.cases[0].name,"Focused recovered case");assert.equal(focused.caseScreening.accepted,1);assert.equal(focused.coverage.sources,11);
}finally{globalThis.fetch=nativeFetch;}
console.log("PASS: federated search, document extraction, multiple rounds, >5 precedents, source IDs, case accumulation, signed user-bound continuation, and rate-limit retry without repeat searches.");

let docCalls=0,decisionCalls=0,networkCalls=0;
globalThis.fetch=async(url,opts)=>{const host=new URL(url).hostname,body=JSON.parse(opts.body),name=body.response_format.json_schema.name,input=JSON.parse(body.messages[1].content);
 assert.equal(host,"api.groq.com");networkCalls++;
 let content;
 if(name==="document_read"){docCalls++;assert.ok(input.units[0].id.startsWith("D"));content={summary:"Two-stage pilot",decision:"Whether to pilot",objectives:["Reduce cost"],constraints:["No capex"],claims:[{observation:"Usage is low",documents:[input.units[0].id,"D999"]}],solution_elements:[{observation:"Pool capacity",documents:[input.units[0].id]}],gaps:[],frameworks:[]};}
 else if(name==="case_decision"){decisionCalls++;assert.equal(input.original_material.units[1].text.length,4000);assert.equal(input.brief.mode,"review");assert.equal(input.document_notes.length,2);content={decision_question:"Pilot?",executive_recommendation:{observation:"Test pilot",basis:"proposal",documents:["D1","D999"],evidence:["S999"]},root_causes:[],alternatives:[],implementation:[],risks:[],frameworks:[{name:"Real options analysis",domain:"finance",reason:"Uncertainty",application:"Stage investment",output:"Decision gate",limitations:"No actual data",evidence:["S999"],documents:["D2"]}],critique:[{claim:"Costs",verdict:"supported",gap:"No baseline",improvement:"Measure baseline",evidence:[],documents:["D1"]}],assumptions:["No baseline"],validation:["Test pilot"]};}
 else throw Error("Unexpected model call "+name);
 return new Response(JSON.stringify({choices:[{finish_reason:"stop",message:{content:JSON.stringify(content)}}]}))};
try{
 let doc=await (await post({mode:"review",problem:"Review the logistics pilot",documents:[{name:"deck.pptx",format:"pptx",units:[{label:"Slide 1",text:"A".repeat(4000)},{label:"Slide 2",text:"B".repeat(4000)}]}]})).json();
 assert.equal(doc.reading.total,2);assert.equal(doc.reading.done,1);assert.deepEqual(doc.reading.notes[0].claims[0].documents,["D1"]);assert.equal(doc.coverage.rounds,0);
 doc=await (await post({previous:doc})).json();assert.equal(doc.reading.done,2);assert.equal(docCalls,2);assert.equal(doc.coverage.rounds,0);
 const decision=await (await post({previous:doc,action:"decision"})).json();assert.equal(decisionCalls,1);assert.equal(networkCalls,3);assert.equal(decision.decision.frameworks[0].name,"Real options analysis");assert.deepEqual(decision.decision.executive_recommendation.documents,["D1"]);assert.deepEqual(decision.decision.executive_recommendation.evidence,[]);assert.deepEqual(decision.decision.frameworks[0].documents,["D2"]);assert.equal(decision.decision.critique[0].verdict,"Case material only");
 assert.equal((await post({mode:"solve",documents:[{name:"huge.txt",units:[{text:"X".repeat(48001)}]}]})).status,400);
}finally{globalThis.fetch=nativeFetch}
console.log("PASS: multi-part document interpretation, source ID checks, decision synthesis, dynamic frameworks, claim review, size limit, and no repeated searches.");
const {createContext}=await import("node:vm"),{readFileSync}=await import("node:fs");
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
const goodNote={summary:"Submitted material",decision:"Choose a response",objectives:[],constraints:[],claims:[],solution_elements:[],gaps:[],frameworks:[]};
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
