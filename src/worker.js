const JSON_HEADERS={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:JSON_HEADERS});
const safeUrl=(u)=>{try{const x=new URL(u);return x.protocol==="https:"||x.protocol==="http:"?x.href:""}catch{return ""}};
const clean=(x,max=300)=>String(x??"").slice(0,max);
const providers={
 openalex:{limit:150,ready:()=>true},gdelt:{limit:150,ready:()=>true},
 exa:{limit:400,ready:e=>!!e.EXA_API_KEY && Number(e.EXA_MONTHLY_LIMIT)>0},brave:{limit:500,ready:e=>!!e.BRAVE_API_KEY && Number(e.BRAVE_MONTHLY_LIMIT)>0},
 tavily:{limit:400,ready:e=>!!e.TAVILY_API_KEY && Number(e.TAVILY_MONTHLY_LIMIT)>0},serper:{limit:400,ready:e=>!!e.SERPER_API_KEY && Number(e.SERPER_MONTHLY_LIMIT)>0},archive:{limit:40,ready:()=>true},sec:{limit:100,ready:e=>!!e.SEC_CONTACT_EMAIL},groq:{ready:e=>!!e.GROQ_API_KEY && e.GROQ_ENABLED!=="false" && Number(e.GROQ_MONTHLY_LIMIT??1)>0}
};
const encoder=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");
const unhex=s=>Uint8Array.from(s.match(/../g)||[],b=>parseInt(b,16));
const keyFor=e=>crypto.subtle.importKey("raw",encoder.encode(e.BETA_ACCESS_CODE),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);
const configured=e=>typeof e.BETA_ACCESS_CODE==="string"&&e.BETA_ACCESS_CODE.length>=20;
async function identity(r,e){
 if(!configured(e))return null;
 const token=(r.headers.get("cookie")||"").split(/;\s*/).find(c=>c.startsWith("praxis_session="))?.slice(15)||"";
 const m=token.match(/^([a-f0-9-]{36})\.(\d{10})\.([a-f0-9]{64})$/);
 if(!m||Number(m[2])<Math.floor(Date.now()/1000))return null;
 return await crypto.subtle.verify("HMAC",await keyFor(e),unhex(m[3]),encoder.encode(m[1]+"."+m[2]))?m[1]:null;
}
const LOGIN_HTML=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Praxis \u2014 Private beta</title><link rel="stylesheet" href="/style.css"><body style="background:#f2f5f3"><main style="max-width:480px;margin:12vh auto;padding:20px"><section class="panel" style="padding:32px"><h1>Praxis.</h1><p>Business &amp; Legal Intelligence</p><p>Enter your private beta access code to open the research workspace.</p><form method="post" action="/auth/login"><div class="field"><label for="code">Access code</label><input type="password" name="code" id="code" required maxlength="256" autocomplete="current-password"></div><button class="primary" style="margin-top:16px" type="submit">Open workspace</button></form><p class="small" style="margin-top:20px">Invite-only beta. Workspaces belong to this browser session.</p></section></main></body></html>`;
const page=(html,status=200)=>new Response(html,{status,headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'","X-Content-Type-Options":"nosniff"}});
const redirect=(location,cookie)=>new Response(null,{status:303,headers:{Location:location,"Set-Cookie":cookie,"Cache-Control":"no-store"}});
const sameOrigin=(r,u)=>r.headers.get("origin")===u.origin;
async function authenticate(request,env,u){
 if(!configured(env))return page("<h1>Praxis is not configured yet.</h1><p>Set a private beta access code in the hosting dashboard.</p>",503);
 if(!sameOrigin(request,u))return json({error:"Cross-origin login denied."},403);
 if(!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return json({error:"Unsupported login format."},415);
 const body=await request.text();if(body.length>2048)return json({error:"Request too long."},413);
 const code=new URLSearchParams(body).get("code")||"";
 const key=await keyFor(env),a=await crypto.subtle.sign("HMAC",key,encoder.encode(code)),b=await crypto.subtle.sign("HMAC",key,encoder.encode(env.BETA_ACCESS_CODE));
 let diff=0;for(let i=0;i<32;i++)diff|=new Uint8Array(a)[i]^new Uint8Array(b)[i];
 if(diff!==0)return page(LOGIN_HTML.replace("Enter your private beta access code", "Incorrect code. Enter your private beta access code"),401);
 const payload=crypto.randomUUID()+"."+(Math.floor(Date.now()/1000)+2592000),sig=hex(await crypto.subtle.sign("HMAC",key,encoder.encode(payload)));
 return redirect("/","praxis_session="+payload+"."+sig+"; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000"+(u.protocol==="https:"?"; Secure":""));
}
let schemaReady=false;
async function ensureSchema(env){
 if(!env.DB)return false;if(schemaReady)return true;
 await env.DB.prepare("CREATE TABLE IF NOT EXISTS workspaces (user_id TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL)").bind().run();
 await env.DB.prepare("CREATE TABLE IF NOT EXISTS usage (provider TEXT NOT NULL, period TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(provider,period))").bind().run();
 schemaReady=true;return true;
}
async function reserve(env,provider){
 if(!await ensureSchema(env))return false;
 const period=new Date().toISOString().slice(0,7);
 if(provider==="groq"){
  if(!providers.groq.ready(env))return false;
  // Account for usage without applying Praxis request ceilings.
  for(const key of [period,new Date().toISOString().slice(0,10)]){
   await env.DB.prepare("INSERT INTO usage(provider,period,count) VALUES(?,?,1) ON CONFLICT(provider,period) DO UPDATE SET count=count+1").bind(provider,key).run();
  }
  return true;
 }
 const original=providers[provider].limit;
 const requested=Number(env[provider.toUpperCase()+"_MONTHLY_LIMIT"]);
 const cap=Number.isFinite(requested)&&requested>=0?Math.min(original,Math.floor(requested)):(["exa","brave","groq","tavily","serper"].includes(provider)?0:original);
 if(cap===0)return false;
 const result=await env.DB.prepare("INSERT INTO usage(provider,period,count) VALUES(?,?,1) ON CONFLICT(provider,period) DO UPDATE SET count=count+1 WHERE count < ? RETURNING count").bind(provider,period,cap).first();
 return !!result;
}
async function retrieve(url,options={}){
 const res=await fetch(url,{...options,signal:AbortSignal.timeout(11000)});
 if(!res.ok)throw new Error("Provider returned HTTP "+res.status+". Its service may be unavailable, throttled, or missing authorization.");
 return res.json();
}
async function research(provider,q,env){
 let d,results=[];
 if(provider==="openalex"){
  const u=new URL("https://api.openalex.org/works");u.searchParams.set("search",q);u.searchParams.set("per_page","8");u.searchParams.set("select","id,display_name,publication_year,doi,primary_location");
  if(env.OPENALEX_API_KEY)u.searchParams.set("api_key",env.OPENALEX_API_KEY);
  d=await retrieve(u);
  results=(d.results||[]).map(x=>({title:x.display_name,date:x.publication_year,url:x.primary_location?.landing_page_url||x.doi||x.id,source:"OpenAlex (CC0 metadata)",saveable:true}));
 }else if(provider==="gdelt"){
  const u=new URL("https://api.gdeltproject.org/api/v2/doc/doc");u.searchParams.set("query",q);u.searchParams.set("mode","ArtList");u.searchParams.set("format","json");u.searchParams.set("maxrecords","10");u.searchParams.set("sort","HybridRel");
  d=await retrieve(u);
  results=(d.articles||[]).map(x=>({title:x.title,date:x.seendate,source:"GDELT Project \u00b7 "+(x.domain||""),url:x.url,saveable:true}));
 }else if(provider==="exa"){
  d=await retrieve("https://api.exa.ai/search",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":env.EXA_API_KEY},body:JSON.stringify({query:q,type:"lite",numResults:8})});
  results=(d.results||[]).map(x=>({title:x.title,date:x.publishedDate,source:"Exa discovery",url:x.url,saveable:false}));
 }else if(provider==="brave"){
  const u=new URL("https://api.search.brave.com/res/v1/web/search");u.searchParams.set("q",q);u.searchParams.set("count","8");
  d=await retrieve(u,{headers:{Accept:"application/json","X-Subscription-Token":env.BRAVE_API_KEY}});
  results=(d.web?.results||[]).map(x=>({title:x.title,date:x.age,source:"Brave discovery",url:x.url,saveable:false}));
 }else if(provider==="sec"){
  let email=clean(env.SEC_CONTACT_EMAIL,100);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error("SEC_CONTACT_EMAIL must be a valid contact email.");
  const headers={"User-Agent":"Praxis research application "+email,Accept:"application/json"};
  const list=await retrieve("https://www.sec.gov/files/company_tickers.json",{headers});
  const query=q.toLowerCase().trim();
  const matches=Object.values(list).filter(x=>x.ticker?.toLowerCase()===query||x.title?.toLowerCase().includes(query)).slice(0,8);
  results=matches.map(x=>({title:x.title+" ("+x.ticker+") \u2014 SEC filings",url:"https://www.sec.gov/edgar/browse/?CIK="+x.cik_str,source:"SEC EDGAR company index",saveable:true}));
 }
 return results.map(x=>({title:clean(x.title,350),date:clean(x.date,60),source:clean(x.source,150),url:safeUrl(x.url),saveable:x.saveable===true})).filter(x=>x.url&&x.title).slice(0,10);
}
function validWorkspace(data){
 if(!data||typeof data!=="object")return null;
 const saved=Array.isArray(data.saved)?[...new Set(data.saved.filter(id=>RECORDS.some(r=>r.id===id)))].slice(0,100):[];
 const evidence=Array.isArray(data.evidence)?data.evidence.slice(0,80).map(x=>({title:clean(x?.title,350),url:safeUrl(x?.url),source:clean(x?.source,150),date:clean(x?.date,60)})).filter(x=>x.url&&x.title&&!/Brave discovery|Exa discovery/i.test(x.source)):[];
 let model=null;if(data.model&&["freight","unit","subscription","market"].includes(data.model.template)&&data.model.values&&typeof data.model.values==="object"){model={template:data.model.template,values:Object.fromEntries(Object.entries(data.model.values).filter(([k,v])=>/^[a-z]{1,20}$/.test(k)&&typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=1e12).slice(0,12))}}
 return{title:clean(data.title,120)||"My research project",notes:clean(data.notes,24000),saved,evidence,model};
}
export default {
 async fetch(request,env){
  const u=new URL(request.url),p=u.pathname,method=request.method;
  try{
   if(p==="/style.css")return new Response(CSS,{headers:{"Content-Type":"text/css;charset=utf-8","X-Content-Type-Options":"nosniff"}});
   if(p==="/auth/login"&&method==="POST")return authenticate(request,env,u);
   if(p==="/auth/logout"&&method==="POST")return sameOrigin(request,u)?redirect("/","praxis_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0; Secure"):json({error:"Cross-origin logout denied."},403);
   const user=await identity(request,env);
   if(p==="/"||p==="/index.html")return configured(env)?page(user?HTML:LOGIN_HTML):page("<h1>Praxis is being configured</h1><p>The owner must set BETA_ACCESS_CODE before opening this private beta.</p>",503);
   if(!user)return json({error:"Private beta access required."},401);
   if(p==="/app.js")return new Response(APP,{headers:{"Content-Type":"text/javascript;charset=utf-8","X-Content-Type-Options":"nosniff"}});
   if(p==="/api/records"&&method==="GET")return json({records:RECORDS});
   if(p==="/api/integrations"&&method==="GET")return json(Object.fromEntries(Object.entries(providers).map(([k,v])=>[k,v.ready(env)])));
   if(p==="/api/investigate"&&method==="POST")return await investigate(request,env,u,user);
   if(p==="/api/workspace"){
    if(!await ensureSchema(env))return method==="GET"?json({available:false,data:null}):json({error:"Cloud workspace unavailable; device-local save retained."},503);
    if(method==="GET"){let row=await env.DB.prepare("SELECT data FROM workspaces WHERE user_id=?").bind(user).first();return json({available:true,data:row?JSON.parse(row.data):null})}
    if(method==="PUT"){
     if(!sameOrigin(request,u))return json({error:"Cross-origin writes are not permitted."},403);
     const raw=await request.text();if(raw.length>70000)return json({error:"Workspace exceeds size limit."},413);
     let data;try{data=validWorkspace(JSON.parse(raw))}catch{return json({error:"Invalid workspace."},400)}if(!data)return json({error:"Invalid workspace."},400);
     await env.DB.prepare("INSERT INTO workspaces(user_id,data,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at").bind(user,JSON.stringify(data),new Date().toISOString()).run();
     return json({saved:true});
    }
   }
   if(p==="/api/research"&&method==="GET"){
    const provider=u.searchParams.get("provider")||"",q=(u.searchParams.get("q")||"").trim();
    if((provider!=="all"&&!Object.hasOwn(providers,provider))||["groq","archive","tavily","serper"].includes(provider)||q.length<3||q.length>180)return json({error:"Choose a provider and enter a 3-180 character query."},400);
    if(provider==="all"){
     const enabled=Object.keys(providers).filter(k=>providers[k].ready(env)&&!["sec","groq","archive","tavily","serper"].includes(k));
     const groups=await Promise.all(enabled.map(async k=>{try{if(!await reserve(env,k))return {provider:k,error:"Usage limit reached or database unavailable",results:[]};return {provider:k,results:await research(k,q,env)}}catch(e){return {provider:k,error:clean(e.message,200),results:[]}}}));
     const seen=new Set(),results=groups.flatMap(g=>g.results).filter(r=>!seen.has(r.url)&&seen.add(r.url));
     return json({provider:"all",results,errors:groups.filter(g=>g.error).map(({provider,error})=>({provider,error}))});
    }
    if(!providers[provider].ready(env))return json({error:"This provider is not configured. Add its server-side credential before enabling it."},503);
    if(!await reserve(env,provider))return json({error:"Monthly safety limit reached, or the quota database is unavailable. No external request was made."},429);
    let results;try{results=await research(provider,q,env)}catch(e){return json({error:clean(e.message,200)||"External provider unavailable."},502)}
    return json({provider,results});
   }
   return json({error:"Not found"},404);
  }catch(e){return json({error:"The service could not complete the request. Try again later."},500)}
 }
};

