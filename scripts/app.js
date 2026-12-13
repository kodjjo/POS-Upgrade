const IMG={
 "Alienware Laptop": "Pictures/laptop.png",
 "Sony PlayStation 5": "Pictures/ps5.jpg",
 "Samsung 60″ TV": "Pictures/TV.jpeg",
 "Soundbar Speakers": "Pictures/soundbar_2.png",
 "Refrigerator": "Pictures/fridge.png",
 "Microwave": "Pictures/microwave.jpg",
 "Digital Camera": "Pictures/camera.jpg",
 "Headphones": "Pictures/headphones1.png",
 "Power Bank": "Pictures/power_bank.jpg",
 "Electric Iron": "Pictures/Electric_Iron.png",
 "Washing Machine": "Pictures/washing_machine.png",
 "Printer": "Pictures/printer.png",
 "Apple iPhone 16": "Pictures/iphone_16.jpeg",
 "Bel-Aqua Water 500 ml": "Pictures/Bottle_Water.jpeg",
 "Cooking Oil 2 L": "Pictures/Cooking_Oil.jpeg",
 "Grapes 1 kg": "Pictures/Grapes.avif",
 "Bed Sheets": "Pictures/Bed_Sheets.jpeg",
 "Duracell AA Batteries (2)": "Pictures/Batteries_AA.jpeg",
 "Gift Card": "Pictures/Giftcards.jpg",
 "Jeans": "Pictures/Jeans.jpg",
 "Table Lamp": "Pictures/Lamp.jpg",
 "Body Lotion": "Pictures/Lotion.avif",
 "Notebook with Pen": "Pictures/Notebook.webp",
 "Pilot G2 Pens (12)": "Pictures/Pens.webp",
 "Rice 5 kg": "Pictures/Rice.webp",
 "Sneakers": "Pictures/Sneakers.jpeg",
 "T-Shirt": "Pictures/T_Shirts.avif",
 "Toothpaste": "Pictures/Toothpaste.webp"
};
const P=[
["Alienware Laptop",2825,"Electronics","💻"],["Sony PlayStation 5",499,"Electronics","🎮"],["Samsung 60″ TV",1200,"Electronics","📺"],
["Soundbar Speakers",320,"Electronics","🔊"],["Refrigerator",780,"Electronics","🧊"],["Microwave",150,"Electronics","🍲"],
["Digital Camera",640,"Electronics","📷"],["Headphones",120,"Electronics","🎧"],["Power Bank",60,"Electronics","🔋"],
["Electric Iron",89.95,"Electronics","👔"],["Washing Machine",411.99,"Electronics","🧺"],["Printer",250,"Electronics","🖨️"],
["Apple iPhone 16",799,"Electronics","📱"],["Bel-Aqua Water 500 ml",1,"Food and Drinks","💧"],["Grapes 1 kg",6,"Food and Drinks","🍇"],["Rice 5 kg",14,"Food and Drinks","🍚"],["Cooking Oil 2 L",11,"Food and Drinks","🫒"],
["T-Shirt",15,"Clothing","👕"],["Sneakers",65,"Clothing","👟"],["Jeans",35,"Clothing","👖"],
["Body Lotion",9,"Health and Beauty","🧴"],["Toothpaste",3,"Health and Beauty","🪥"],
["Notebook with Pen",6,"Stationery","📓"],["Pilot G2 Pens (12)",4,"Stationery","🖊️"],
["Table Lamp",22,"Home and Living","💡"],["Bed Sheets",30,"Home and Living","🛏️"],
["Gift Card",25,"Miscellaneous","🎁"],["Duracell AA Batteries (2)",7,"Miscellaneous","🔋"]
].map((p,i)=>({id:i,name:p[0],price:p[1],cat:p[2],icon:p[3],img:IMG[p[0]]}));
const CATS=["All","Electronics","Food and Drinks","Clothing","Health and Beauty","Stationery","Home and Living","Miscellaneous"];
let cat="Electronics",term="",cart={},orderNo=2254;
const $=id=>document.getElementById(id);
const CFG=APP.settings,money=APP.money;
function cats(){$("cats").innerHTML=CATS.map(c=>`<button class="cat" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("")}
function grid(){
  const l=P.filter(p=>(cat==="All"||p.cat===cat)&&p.name.toLowerCase().includes(term));
  $("grid").innerHTML=l.length?l.map(p=>`<button class="card" data-id="${p.id}" aria-label="Add ${p.name}, ${money(p.price)}">
    <div class="art" aria-hidden="true">${p.img?`<img src="${p.img}" alt="">`:p.icon}</div>${cart[p.id]?`<span class="qty">${cart[p.id]}</span>`:""}<span class="add" aria-hidden="true">+</span>
    <div class="info"><span class="nm">${p.name}</span><span class="pr">${money(p.price)}</span></div></button>`).join(""):`<p class="empty">No products match. Clear the search or pick another category.</p>`;
}
function calc(){
  const items=Object.keys(cart).map(id=>({p:P[id],q:cart[id]}));
  const sub=items.reduce((s,i)=>s+i.p.price*i.q,0);
  const d=Math.min(CFG.maxDiscount,Math.max(0,+$("disc").value||0));
  const after=sub*(1-d/100),tax=after*CFG.tax/100;
  return {items,sub,d,disc:sub-after,tax,total:after+tax};
}
function cartUI(){
  const c=calc();
  $("lines").innerHTML=c.items.length?c.items.map(({p,q})=>`<div class="line"><div class="th" aria-hidden="true">${p.img?`<img src="${p.img}" alt="">`:p.icon}</div>
    <div class="t"><b>${p.name}</b><span>${money(p.price)}</span></div>
    <div class="stp"><button data-d="-1" data-id="${p.id}" aria-label="Remove one ${p.name}">&minus;</button><span>${q}</span><button data-d="1" data-id="${p.id}" aria-label="Add one ${p.name}">+</button></div></div>`).join("")
    :`<p class="empty">The order is empty. Tap a product to add it.</p>`;
  $("sub").textContent=money(c.sub);$("tax").textContent=money(+c.tax.toFixed(2));$("tot").textContent=money(+c.total.toFixed(2));
  $("pay").disabled=!c.items.length;$("oid").textContent="Order #"+orderNo;
}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];cartUI();grid()}
$("cats").onclick=e=>{const b=e.target.closest("[data-c]");if(b){cat=b.dataset.c;cats();grid()}};
$("grid").onclick=e=>{const b=e.target.closest("[data-id]");if(b)change(+b.dataset.id,1)};
$("lines").onclick=e=>{const b=e.target.closest("[data-d]");if(b)change(+b.dataset.id,+b.dataset.d)};
$("q").oninput=e=>{term=e.target.value.trim().toLowerCase();if(term)cat="All";cats();grid()};
$("disc").max=CFG.maxDiscount;$("taxl").textContent=`Tax (${CFG.tax}%)`;document.querySelector("label[for=disc]").textContent=`Discount (max ${CFG.maxDiscount}%)`;
$("disc").oninput=()=>{if(+$("disc").value>CFG.maxDiscount)$("disc").value=CFG.maxDiscount;cartUI()};
$("clear").onclick=()=>{cart={};cartUI();grid()};
$("pay").onclick=()=>{
  const c=calc();
  $("rcpt").innerHTML=`<h3>${APP.esc(CFG.shop)}</h3><p>${[CFG.address,CFG.phone].filter(Boolean).map(APP.esc).join(" · ")}</p><p>Order #${orderNo} · ${new Date().toLocaleString()} · ${APP.esc(APP.cashier())}</p>`+
    c.items.map(({p,q})=>`<div class="row"><span>${q} × ${p.name}</span><span>${money(+(p.price*q).toFixed(2))}</span></div>`).join("")+
    `<hr><div class="row"><span>Subtotal</span><span>${money(c.sub)}</span></div>`+
    (c.d?`<div class="row"><span>Discount (${c.d}%)</span><span>−${money(+c.disc.toFixed(2))}</span></div>`:"")+
    `<div class="row"><span>Tax (${CFG.tax}%)</span><span>${money(+c.tax.toFixed(2))}</span></div>
    <div class="row total"><span>Total</span><span>${money(+c.total.toFixed(2))}</span></div>
    <p style="margin-top:14px">${APP.esc(CFG.footer)}</p><button class="ghost" id="done">Done, start new order</button>`;
  $("modal").classList.add("open");$("done").focus();
  $("done").onclick=()=>{$("modal").classList.remove("open");cart={};orderNo++;$("disc").value=0;cartUI();grid()};
};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("modal").classList.remove("open")});
cats();grid();cartUI();
