import {readFileSync,writeFileSync,mkdirSync,cpSync} from "node:fs";
import {resolve} from "node:path";
const root=resolve(import.meta.dirname,".."),read=p=>readFileSync(resolve(root,p),"utf8");
const constants=[["HTML",read("src/index.html")],["CSS",read("src/style.css")+"\n"+read("src/research.css")],["APP",read("src/app.js")+"\n"+read("src/research-ui.js")],["RECORDS",JSON.parse(read("src/records.json"))]].map(([name,value])=>"const "+name+"="+JSON.stringify(value)+";\n").join("");
mkdirSync(resolve(root,"dist/server"),{recursive:true});
writeFileSync(resolve(root,"dist/server/index.js"),constants+read("src/investigate.js")+"\n"+read("src/worker.js"));
cpSync(resolve(root,"drizzle"),resolve(root,"dist/drizzle"),{recursive:true});
console.log("Built Worker bundle and D1 migration.");
