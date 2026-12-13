// Sample data: replace with real figures from your sales records.
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const SALES=[3120,2890,4210,3560,5480,6120,2740];
const ORDERS=[38,31,44,40,57,63,26];
const TOP=[["Alienware Laptop","laptop.png",3,8475],["Samsung 60″ TV","TV.jpeg",4,4800],["Sony PlayStation 5","ps5.jpg",5,2495],["Headphones","headphones1.png",14,1680],["Power Bank","power_bank.jpg",22,1320]];
const RECENT=[
["#2253","Kofi Asante",3,1420.5,"Evan Gibson","paid"],["#2252","Ama Serwaa",1,499,"Jessica Bailey","paid"],
["#2251","Walk-in",6,86.4,"Evan Gibson","paid"],["#2250","Yaw Boateng",2,2970,"Kodjo Walker","pending"],
["#2249","Efua Mensah",1,120,"Jessica Bailey","refunded"],["#2248","Walk-in",4,312.95,"Harrison Smith","paid"]];
const STOCK=[["Printer",2],["Power Bank",4],["Duracell AA Batteries (2)",6],["Bel-Aqua Water 500 ml",12],["Refrigerator",3]];
const $=id=>document.getElementById(id);
const money=APP.money;
const t=(new Date().getDay()+6)%7;
$("date").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" · Sample data";
// stat cards
const sum=a=>a.reduce((s,x)=>s+x,0);
const ch=t>0?(SALES[t]-SALES[t-1])/SALES[t-1]*100:null;
const stats=[["Today’s sales",money(SALES[t]),ch===null?"":`${ch>=0?"▲":"▼"} ${Math.abs(ch).toFixed(1)}% vs yesterday`,ch>=0?"up":"down"],
["Orders today",ORDERS[t],`${sum(ORDERS)} this week`,""],
["Items sold today",Math.round(ORDERS[t]*2.9),"Across all categories",""],
["Average order",money(+(SALES[t]/ORDERS[t]).toFixed(2)),`Week total ${money(sum(SALES))}`,""]];
$("stats").innerHTML=stats.map(s=>`<div class="d-stat"><span>${s[0]}</span><b>${s[1]}</b><small class="${s[3]}">${s[2]}</small></div>`).join("");
// bar chart
(function(){
  const W=560,H=230,L=62,B=28,T=10,max=Math.ceil(Math.max(...SALES)/2000)*2000,ph=H-B-T,bw=(W-L)/7;
  let s=`<svg class="d-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sales for each day this week">`;
  for(let i=0;i<=4;i++){const y=T+ph-ph*i/4;s+=`<line class="gl" x1="${L}" x2="${W}" y1="${y}" y2="${y}"/><text x="${L-8}" y="${y+4}" text-anchor="end">${money(max*i/4)}</text>`}
  SALES.forEach((v,i)=>{const h=ph*v/max,x=L+i*bw+bw*.18;
    s+=`<rect class="bar${i===t?" today":""}" x="${x}" y="${T+ph-h}" width="${bw*.64}" height="${h}" rx="5"><title>${DAYS[i]}: ${money(v)}, ${ORDERS[i]} orders</title></rect><text x="${x+bw*.32}" y="${H-8}" text-anchor="middle">${DAYS[i]}</text>`});
  $("chart").innerHTML=s+"</svg>";
})();
// top products
const topMax=TOP[0][3];
$("top").innerHTML=TOP.map(p=>`<li><img src="Pictures/${p[1]}" alt=""><div><b>${p[0]}</b><small>${p[2]} sold</small><div class="d-meter"><i style="width:${p[3]/topMax*100}%"></i></div></div><em>${money(p[3])}</em></li>`).join("");
// orders table with search
function orders(){
  const q=$("q").value.trim().toLowerCase();
  const l=RECENT.filter(r=>r.slice(0,5).join(" ").toLowerCase().includes(q));
  $("orders").innerHTML=l.length?l.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${money(r[3])}</td><td>${r[4]}</td><td><span class="d-tag ${r[5]}">${r[5][0].toUpperCase()+r[5].slice(1)}</span></td></tr>`).join(""):`<tr><td colspan="6" class="d-empty">No orders match your search.</td></tr>`;
}
$("q").oninput=orders;orders();
// low stock
$("stock").innerHTML=STOCK.sort((a,b)=>a[1]-b[1]).map(s=>`<li><span>${s[0]}</span><b class="${s[1]<=5?"low":""}">${s[1]} left</b></li>`).join("");
