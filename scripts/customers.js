// Sample data: replace with your real customer records.
const DAY=864e5;
const ago=n=>new Date(Date.now()-n*DAY).toISOString().slice(0,10);
let CUST=[
["Kofi Asante","+233 24 118 4021","kofi.asante@mail.com",14,6840.5,1],["Ama Serwaa","+233 55 902 7714","ama.serwaa@mail.com",8,2310,3],
["Yaw Boateng","+233 20 337 5568","",6,3980,0],["Efua Mensah","+233 27 645 1190","efua.m@mail.com",2,245,9],
["Nana Adjei","+233 50 214 8832","",11,1590.75,2],["Akosua Owusu","+233 24 773 0956","akosua.o@mail.com",1,89.95,14],
["Kwame Darko","+233 26 410 6673","",5,780,6],["Abena Frimpong","+233 54 689 2205","abena.f@mail.com",1,60,20]
].map((c,i)=>({id:i+1,name:c[0],phone:c[1],email:c[2],orders:c[3],spent:c[4],last:ago(c[5])}));
let filter="All",term="",sort="name";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const money=APP.money;
const tier=c=>c.spent>=3000?"VIP":c.orders>=5?"Regular":"New";
const initials=n=>n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("");
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
function stats(){
  const vip=CUST.filter(c=>tier(c)==="VIP").length,total=CUST.reduce((s,c)=>s+c.spent,0);
  $("stats").innerHTML=[["Customers",CUST.length,"On record"],["VIP customers",vip,`Spent ${money(3000)} or more`],["Average spend",money(+(total/(CUST.length||1)).toFixed(2)),"Per customer"]]
   .map(s=>`<div class="d-stat"><span>${s[0]}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join("");
}
function chips(){
  $("chips").innerHTML=["All","VIP","Regular","New"].map(f=>`<button class="cat" aria-pressed="${f===filter}" data-f="${f}">${f}</button>`).join("");
}
function table(){
  const l=CUST.filter(c=>(filter==="All"||tier(c)===filter)&&(c.name+" "+c.phone+" "+c.email).toLowerCase().includes(term))
   .sort((a,b)=>sort==="spent"?b.spent-a.spent:sort==="last"?b.last.localeCompare(a.last):a.name.localeCompare(b.name));
  $("rows").innerHTML=l.length?l.map(c=>`<tr><td><div class="c-who"><i aria-hidden="true">${esc(initials(c.name))}</i><div><b>${esc(c.name)}</b><small>${esc(c.email||"No email")}</small></div></div></td>
   <td>${esc(c.phone)}</td><td>${c.orders}</td><td>${money(c.spent)}</td><td>${fmt(c.last)}</td><td><span class="d-tag ${tier(c).toLowerCase()}">${tier(c)}</span></td></tr>`).join("")
   :`<tr><td colspan="6" class="d-empty">No customers match. Clear the search or choose another filter.</td></tr>`;
}
const refresh=()=>{stats();table()};
$("chips").onclick=e=>{const b=e.target.closest("[data-f]");if(b){filter=b.dataset.f;chips();table()}};
$("sort").onchange=e=>{sort=e.target.value;table()};
$("q").oninput=e=>{term=e.target.value.trim().toLowerCase();table()};
const modal=$("modal");
const close=()=>modal.classList.remove("open");
$("add").onclick=()=>{$("f").reset();$("err").textContent="";modal.classList.add("open");$("n").focus()};
$("cancel").onclick=close;
modal.onclick=e=>{if(e.target===modal)close()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
$("f").onsubmit=e=>{
  e.preventDefault();
  const name=$("n").value.trim(),phone=$("p").value.trim(),email=$("e").value.trim();
  if(!name){$("err").textContent="Enter the customer’s name.";$("n").focus();return}
  if(phone&&!/^[+\d][\d\s-]{6,}$/.test(phone)){$("err").textContent="Enter a valid phone number, for example +233 24 123 4567.";$("p").focus();return}
  if(CUST.some(c=>phone&&c.phone===phone)){$("err").textContent="A customer with this phone number already exists.";return}
  CUST.push({id:Date.now(),name,phone,email,orders:0,spent:0,last:ago(0)});
  close();filter="All";chips();refresh();
};
chips();refresh();
