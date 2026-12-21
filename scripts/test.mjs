import assert from "node:assert/strict";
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
const integrationEnv={GROQ_API_KEY:"mock-groq",GROQ_MONTHLY_LIMIT:10,EXA_API_KEY:"mock-exa",EXA_MONTHLY_LIMIT:10,OPENALEX_MONTHLY_LIMIT:4};
assert.equal((await call("/api/investigate",{method:"POST",body:JSON.stringify(investigation)},cookie)).status,503);
assert.equal((await call("/api/investigate",{method:"POST",headers:{origin:"https://bad.invalid"},body:JSON.stringify(investigation)},cookie,integrationEnv)).status,403);
let aiCalls=0,exaCalls=0;
globalThis.fetch=async(url,opts)=>{const host=new URL(url).hostname,body=opts?.body?JSON.parse(opts.body):null;
 if(host==="api.groq.com"){aiCalls++;const plan=body.response_format.json_schema.name==="research_plan";
  const content=plan?{mechanism:"Shared infrastructure",queries:["cooperative warehousing documented outcomes","cold storage failure evidence","shared infrastructure legal cases"]}:{assessment:{observation:"Shared trials may be useful.",evidence:["S1","S999"]},cases:[{name:"Example documented test case",problem:"Storage",approach:"Pooling",weakness:"Unknown",impact:"Not reported",transfer_conditions:"Verify costs",framework:{name:"Economies of scale",classification:"inferred",application:"Pooling",evidence:["S1"]},evidence:["S1"]},{name:"Fabricated case",evidence:["S999"]}],common_weaknesses:[],common_solutions:[],common_impacts:[],frameworks:[],support:[],counterarguments:[],legal_flags:[],recommendations:[],unknowns:["Actual costs"]};
  return new Response(JSON.stringify({choices:[{finish_reason:"stop",message:{content:JSON.stringify(content)}}]}));}
 if(host==="api.exa.ai"){exaCalls++;return new Response(JSON.stringify({results:[{title:"Verified test excerpt",url:"https://example.org/"+exaCalls,highlights:["A real test input used only for automated tests."]}]}))}
 if(host==="api.openalex.org")return new Response(JSON.stringify({results:[]}));throw Error("Unexpected network call");};
try{r=await call("/api/investigate",{method:"POST",body:JSON.stringify(investigation)},cookie,integrationEnv);assert.equal(r.status,200);const result=await r.json();assert.equal(result.sources.length,3);assert.equal(result.report.cases.length,1);assert.deepEqual(result.report.assessment.evidence,["S1"]);assert.equal(result.report.cases[0].framework.classification,"analyst inference");assert.equal(aiCalls,2);assert.equal(exaCalls,3);assert.equal(result.coverage.complete,false);}finally{globalThis.fetch=nativeFetch;}
console.log("PASS: arbitrary research brief, live-source orchestration (mocked), source-ID validation, unsupported-case exclusion, source coverage and Groq guard.");
