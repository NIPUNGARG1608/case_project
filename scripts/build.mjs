import {readFileSync,writeFileSync,mkdirSync,cpSync,existsSync} from "node:fs";
import {resolve} from "node:path";
const root=resolve(import.meta.dirname,".."),read=p=>readFileSync(resolve(root,p),"utf8");
const constants=[["LAB",read("showcase/index.html")],["LAB_JS",read("showcase/lab.js")],["HTML",read("src/index.html")],["CSS",read("src/style.css")+"\n"+read("src/research.css")],["APP",read("src/app.js")+"\n"+read("src/document-reader.js")+"\n"+read("src/research-ui.js")],["RECORDS",JSON.parse(read("src/records.json"))]].map(([name,value])=>"const "+name+"="+JSON.stringify(value)+";\n").join("");
mkdirSync(resolve(root,"dist/server"),{recursive:true});
writeFileSync(resolve(root,"dist/server/index.js"),constants+read("src/investigate.js")+"\n"+read("src/case-engine.js")+"\n"+read("src/worker.js"));
cpSync(resolve(root,"drizzle"),resolve(root,"dist/drizzle"),{recursive:true});
console.log("Built Worker bundle and D1 migration.");

const assets=resolve(root,"dist/assets/pdf"),pdfRoot=resolve(root,"node_modules/pdfjs-dist");mkdirSync(assets,{recursive:true});
if(existsSync(resolve(pdfRoot,"build/pdf.min.mjs"))){for(const p of ["pdf.min.mjs","pdf.worker.min.mjs"])cpSync(resolve(pdfRoot,"build",p),resolve(assets,p));for(const p of ["cmaps","standard_fonts"])if(existsSync(resolve(pdfRoot,p)))cpSync(resolve(pdfRoot,p),resolve(assets,p),{recursive:true});if(existsSync(resolve(pdfRoot,"LICENSE")))cpSync(resolve(pdfRoot,"LICENSE"),resolve(assets,"LICENSE"));console.log("PDF text reader assets included.")}else{writeFileSync(resolve(assets,"unavailable.txt"),"PDF.js is not installed in this build. Install dependencies before deploying PDF functionality.");console.log("PDF dependency unavailable locally; Office/text ingestion still works.")}
