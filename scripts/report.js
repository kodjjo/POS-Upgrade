// Sample data: generated for the demo. Replace DAILY and PRODUCTS with figures from your real sales records.
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const r=rng(2026),DAY=864e5,TAX=APP.settings.tax/100;
const WK=[.9,.8,.95,1,1.25,1.4,.7]; // Mon..Sun
const DAILY=[];
for(let i=179;i>=0;i--){
  const d=new Date(Date.now()-i*DAY),f=WK[(d.getDay()+6)%7];
  const sales=Math.round((3300+r()*1400)*f),orders=Math.round(sales/(88+r()*30));
  DAILY.push({date:d,sales,orders});
}
const PRODUCTS=[["Alienware Laptop",2825,"Electronics",.22],["Samsung 60″ TV",1200,"Electronics",.12],["Apple iPhone 16",799,"Electronics",.10],
["Sony PlayStation 5",499,"Electronics",.09],["Refrigerator",780,"Electronics",.08],["Washing Machine",411.99,"Electronics",.06],
["Headphones",120,"Electronics",.06],["Digital Camera",640,"Electronics",.06],["Sneakers",65,"Clothing",.03],["Rice 5 kg",14,"Food and Drinks",.03],
["Gift Card",25,"Miscellaneous",.03],["Table Lamp",22,"Home and Living",.03],["T-Shirt",15,"Clothing",.02],["Body Lotion",9,"Health and Beauty",.02],
["Cooking Oil 2 L",11,"Food and Drinks",.02],["Toothpaste",3,"Health and Beauty",.02],["Notebook with Pen",6,"Stationery",.01]];
const CASHIERS=[["Evan Gibson",.30],["Kodjo Walker",.25],["Jessica Bailey",.20],["Harrison Smith",.15],["Sadie Parker",.10]];
let days=7,term="";
const $=id=>document.getElementById(id);
const money=APP.money;
const sum=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const sd=d=>d.toLocaleDateString("en-GB",{day:"numeric",month:"short"});
const nice=v=>{const p=10**Math.floor(Math.log10(v)),f=v/p;return(f<=1?1:f<=2?2:f<=5?5:10)*p};
function view(){
  const cur=DAILY.slice(-days),prev=DAILY.slice(-2*days,-days);
  const rev=sum(cur,"sales"),ord=sum(cur,"orders"),pr=sum(prev,"sales"),po=sum(prev,"orders");
  $("range").textContent=`${sd(cur[0].date)} to ${sd(cur[cur.length-1].date)} · Sample data`;
  const dl=(a,b)=>{const p=(a-b)/b*100;return `<small class="${p>=0?"up":"down"}">${p>=0?"▲":"▼"} ${Math.abs(p).toFixed(1)}% vs previous ${days} days</small>`};
  const cards=[["Revenue",money(rev),dl(rev,pr)],["Orders",ord.toLocaleString(),dl(ord,po)],["Items sold",Math.round(ord*2.9).toLocaleString(),"About 2.9 per order"],
   ["Average order",money(+(rev/ord).toFixed(2)),dl(rev/ord,pr/po)],["Tax collected",money(Math.round(rev*TAX)),`At ${APP.settings.tax}%`],["Discounts given",money(Math.round(rev*.021)),"About 2.1% of revenue"]];
  $("stats").innerHTML=cards.map(c=>`<div class="d-stat"><span>${c[0]}</span><b>${c[1]}</b>${c[2].startsWith("<")?c[2]:`<small>${c[2]}</small>`}</div>`).join("");
  chart(cur);
  const prods=PRODUCTS.map(p=>{const v=rev*p[3];return{name:p[0],cat:p[2],rev:v,units:Math.max(1,Math.round(v/p[1])),share:p[3]}});
  const cats={};prods.forEach(p=>cats[p.cat]=(cats[p.cat]||0)+p.rev);
  const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  $("cats").innerHTML=cl.map(([n,v])=>`<li><div><span>${n}</span><em>${money(Math.round(v))}</em></div><div class="d-meter"><i style="width:${v/cl[0][1]*100}%"></i></div></li>`).join("");
  $("cash").innerHTML=CASHIERS.map(([n,s])=>`<li><span>${n}</span><b>${money(Math.round(rev*s))}</b></li>`).join("");
  const q=term;
  const l=prods.filter(p=>(p.name+" "+p.cat).toLowerCase().includes(q));
  $("prods").innerHTML=l.length?l.map(p=>`<tr><td>${p.name}</td><td>${p.cat}</td><td>${p.units}</td><td>${money(Math.round(p.rev))}</td>
   <td class="r-share"><div class="d-meter"><i style="width:${p.share*100/.22*100/100}%"></i></div></td></tr>`).join(""):`<tr><td colspan="5" class="d-empty">No products match your search.</td></tr>`;
}
function chart(cur){
  let items=cur.map(d=>({l:sd(d.date),v:d.sales}));
  if(days>31){items=[];for(let i=0;i<cur.length;i+=7){const g=cur.slice(i,i+7);items.push({l:sd(g[0].date),v:sum(g,"sales")})}}
  const W=560,H=230,L=72,B=28,T=10,ph=H-B-T,bw=(W-L)/items.length;
  const step=nice(Math.max(...items.map(i=>i.v))/4),max=step*4,every=Math.ceil(items.length/7);
  let s=`<svg class="d-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue over the last ${days} days">`;
  for(let i=0;i<=4;i++){const y=T+ph-ph*i/4;s+=`<line class="gl" x1="${L}" x2="${W}" y1="${y}" y2="${y}"/><text x="${L-8}" y="${y+4}" text-anchor="end">${money(step*i)}</text>`}
  items.forEach((it,i)=>{const h=ph*it.v/max,x=L+i*bw+bw*.15;
    s+=`<rect class="bar${i===items.length-1?" today":""}" x="${x}" y="${T+ph-h}" width="${bw*.7}" height="${h}" rx="3"><title>${days>31?"Week of ":""}${it.l}: ${money(it.v)}</title></rect>`;
    if(i%every===0)s+=`<text x="${x+bw*.35}" y="${H-8}" text-anchor="middle">${it.l}</text>`});
  $("chart").innerHTML=s+"</svg>";
  $("ctitle").textContent=days>31?"Revenue by week":"Revenue by day";
}
$("ranges").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;days=+b.dataset.d;
  [...$("ranges").children].forEach(c=>c.setAttribute("aria-pressed",c===b));view()};
$("q").oninput=e=>{term=e.target.value.trim().toLowerCase();view()};
$("print").onclick=()=>window.print();
$("csv").onclick=()=>{
  const rows=["Date,Orders,Revenue"].concat(DAILY.slice(-days).map(d=>`${d.date.toISOString().slice(0,10)},${d.orders},${d.sales}`));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.join("\n")],{type:"text/csv"}));
  a.download=`sales-report-${days}-days.csv`;document.body.appendChild(a);a.click();a.remove();
};
view();
