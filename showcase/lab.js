"use strict";
const $=id=>document.getElementById(id);
const fields=[
 ["cups","Cart cups per day",20,300,5,120],
 ["extra","Extra café cups per day",0,100,5,20],
 ["rent","Café rent per month",0,150000,5000,65000],
 ["p","Cart price per cup",50,250,5,100],
 ["v","Cart cost per cup",10,160,5,40],
 ["f","Cart fixed costs per month",0,150000,5000,45000],
 ["q","Café price per cup",50,350,5,150],
 ["w","Café cost per cup",10,200,5,60],
 ["g","Other café fixed costs",0,200000,5000,135000]
];
const initial=Object.fromEntries(fields.map(f=>[f[0],f[5]]));
let d={...initial},saved=null,shock=-1;
const money=n=>(n<0?"−":"")+"₹"+Math.abs(n).toLocaleString("en-IN",{maximumFractionDigits:2});
function calc(s,x=s.cups){
 const a=30*x*(s.p-s.v)-s.f,b=30*(x+s.extra)*(s.q-s.w)-s.g-s.rent;
 const slope=30*((s.q-s.w)-(s.p-s.v));
 const cross=slope?(s.g+s.rent-s.f-30*s.extra*(s.q-s.w))/slope:null;
 return {a,b,diff:b-a,cross,slope};
}
function threshold(r){
 if(r.cross===null)return r.diff===0?"The two options tie at every volume.":"Volume alone cannot change the ranking because margins are equal.";
 if(r.cross<0)return "There is no crossover at nonnegative sales volumes.";
 const high=r.slope>0?"café":"cart",low=r.slope>0?"cart":"café";
 return "The "+high+" leads from "+(Math.floor(r.cross)+1)+" cart cups per day."+(r.cross>0?" The "+low+" leads below "+Math.ceil(r.cross)+".":"")+(Number.isInteger(r.cross)?" Both tie at "+r.cross+".":"");
}
function summary(r){
 const winner=r.diff>0?"Café":r.diff<0?"Cart":"Neither";
 return (Math.max(r.a,r.b)<0?"Both lose money. ":Math.max(r.a,r.b)===0?"Neither earns a profit. ":"")+(r.diff?winner+" leads by "+money(Math.abs(r.diff))+" per month.":"Monthly profit is equal.");
}
function lines(s){
 return ["Cart profit = "+s.cups+" × 30 × ("+money(s.p)+" − "+money(s.v)+") − "+money(s.f)+" = "+money(calc(s).a),
 "Café profit = ("+s.cups+" + "+s.extra+") × 30 × ("+money(s.q)+" − "+money(s.w)+") − "+money(s.g)+" − "+money(s.rent)+" = "+money(calc(s).b)];
}
function plot(r){
 const W=Math.max(235,$("plot").clientWidth),H=W<430?200:228,L=53,R=W-15,T=35,B=H-27;
 const X=x=>L+(x-20)*(R-L)/280;
 const ends=[calc(d,20),calc(d,300)],vals=[0,...ends.flatMap(v=>[v.a,v.b])];
 const step=Math.max(10000,Math.ceil((Math.max(...vals)-Math.min(...vals))/40000)*10000);
 const lo=Math.floor(Math.min(...vals)/step)*step,hi=Math.max(lo+step,Math.ceil(Math.max(...vals)/step)*step);
 const Y=y=>B-(y-lo)*(B-T)/(hi-lo);
 let svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Profit across daily cart volume. '+summary(r)+' '+threshold(r)+'">';
 function line(x,y,a,b,c,w=1,dash=""){svg+='<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'}
 function label(x,y,t,color="#66617d",anchor="middle"){svg+='<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="12" text-anchor="'+anchor+'">'+t+'</text>'}
 for(let i=lo;i<=hi;i+=step){line(L,Y(i),R,Y(i),i?"#e6e4f2":"#afaac3");label(L-7,Y(i)+4,i?(i<0?"−":"")+Math.abs(i)/1000+"k":"₹0",undefined,"end")}
 for(let i=20;i<=300;i+=W<430?70:40)label(X(i),H-5,i);
 const here=X(d.cups);
 if(r.cross!==null&&r.cross>=20&&r.cross<=300){
 const x=X(r.cross),y=Y(calc(d,r.cross).a);
 line(x,T-5,x,B,"#9087b5",1.2,"3 4");
 label(Math.min(R-43,Math.max(L+36,x)),16,"Tie at "+Number(r.cross.toFixed(1)),"#554480");
 svg+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="#8e82b644"/>';
 }
 line(here,T,here,B,"#211940",1.4,"5 4");
 for(const [key,c] of [["a","#6034eb"],["b","#ea5824"]]){
 line(L,Y(ends[0][key]),R,Y(ends[1][key]),c,3.4);
 svg+='<circle cx="'+here+'" cy="'+Y(r[key])+'" r="6" fill="'+c+'" stroke="white" stroke-width="2"/>';
 }
 $("plot").innerHTML=svg+"</svg>";
}
function render(){
 const r=calc(d);
 for(const [key] of fields){$(key).value=d[key];$("out"+key).textContent=["cups","extra"].includes(key)?d[key]:money(d[key])}
 $("a").textContent=money(r.a);$("b").textContent=money(r.b);
 $("winnerTitle").textContent=r.diff>0?"Café advantage":r.diff<0?"Cart advantage":"No advantage";
 $("gap").textContent=money(Math.abs(r.diff));
 $("call").innerHTML="<b>"+summary(r)+"</b><p>"+threshold(r)+"</p>";
 const rentLimit=d.rent+r.diff;
 $("objection").textContent=(rentLimit<0?"Even rent-free, the café trails by "+money(-rentLimit)+" per month.":"At these sales, the café can pay up to "+money(rentLimit)+" in monthly rent before the cart earns more.")+" "+(r.diff>0?"Test the extra demand with a short pop-up before committing to a lease.":"Ask the landlord for a written quote and check footfall before expanding.");
 $("working").innerHTML=lines(d).map(s=>"<p>"+s+"</p>").join("");
 document.querySelectorAll("[data-test]").forEach((b,i)=>b.setAttribute("aria-pressed",i===shock));
 $("shock").textContent=["90 cart cups per day and 15 extra café cups.","Monthly rent rises to ₹95,000.","180 cart cups per day and 35 extra café cups."][shock]||"";
 $("comp").hidden=!saved;
 if(saved){
 const old=calc(saved);
 $("comp").innerHTML='<div class="row"><h2>Against saved scenario</h2><button id="remove">Remove</button></div><p>'+summary(old)+" "+(Math.sign(old.diff)!==Math.sign(r.diff)?"The ranking changed.":"The ranking holds.")+"</p><p>Change in monthly profit · Cart "+money(r.a-old.a)+" · Café "+money(r.b-old.b)+"</p><p>"+(fields.filter(([k])=>d[k]!==saved[k]).map(([k,label])=>label+" from "+saved[k]+" to "+d[k]).join(" · ")||"Move a slider to compare scenarios.")+"</p>";
 $("remove").onclick=()=>{saved=null;render()};
 }
 $("pin").textContent=saved?"Update baseline":"Save comparison";
 plot(r);
}
fields.forEach(([k,name,min,max,step],i)=>{
 const div=document.createElement("div");div.className="control";
 div.innerHTML='<div class="row"><label for="'+k+'">'+name+'</label><output id="out'+k+'" for="'+k+'"></output></div><input id="'+k+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'">';
 $(i<3?"sliders":"costs").append(div);
 $(k).oninput=e=>{d[k]=Number(e.target.value);shock=-1;render()};
});
$("plot").onpointerdown=e=>{
 const box=$("plot").getBoundingClientRect();
 d.cups=Math.min(300,Math.max(20,20+5*Math.round(56*(e.clientX-box.left-53)/(box.width-68))));
 shock=-1;render();
};
$("reset").onclick=()=>{d={...initial};saved=null;shock=-1;render()};
$("pin").onclick=()=>{saved={...d};render()};
document.querySelectorAll("[data-test]").forEach((b,i)=>b.onclick=()=>{
 saved={...d};shock=i;
 Object.assign(d,[{cups:90,extra:15},{rent:95000},{cups:180,extra:35}][i]);render();
});
function present(){
 $("question").textContent="The cart sells "+d.cups+" cups a day at "+money(d.p-d.v)+" contribution per cup, with "+money(d.f)+" in fixed costs per month. The café expects "+(d.cups+d.extra)+" cups a day at "+money(d.q-d.w)+" contribution, with "+money(d.g+d.rent)+" in fixed costs. Both open 30 days.";
 $("reveal").textContent="";document.querySelector(".votes").hidden=false;$("again").hidden=true;
 if(!$("stage").open)$("stage").showModal();
}
$("pitch").onclick=$("again").onclick=present;
document.querySelectorAll(".votes button").forEach(b=>b.onclick=()=>{
 const r=calc(d);$("reveal").innerHTML="<b>You chose the "+b.value+". "+summary(r)+"</b><p>Cart "+money(r.a)+" · Café "+money(r.b)+"</p>"+threshold(r);
 document.querySelector(".votes").hidden=true;$("again").hidden=false;$("again").focus();
});
$("download").onclick=()=>{
 const r=calc(d),a=document.createElement("a");
 const body=["Casepeak — Cart or café?","Illustrative scenario · Pune · INR · 30 days",...lines(d),summary(r),threshold(r),$("objection").textContent,$("working").nextElementSibling.textContent,...(saved?["Saved baseline",...lines(saved),summary(calc(saved))]:[])];
 a.href=URL.createObjectURL(new Blob([body.join("\n\n")],{type:"text/plain;charset=utf-8"}));a.download="Casepeak-decision.txt";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$("research").onclick=()=>window.open("https://praxis-intelligence.gargnipun1606.workers.dev/#lab="+fields.map(([k])=>d[k]).join(","),"_blank","noopener");
window.addEventListener("resize",()=>plot(calc(d)));render();

