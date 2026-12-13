const CFG=APP.settings,$=id=>document.getElementById(id),esc=APP.esc,me=APP.cashier();
let theme=CFG.theme,cash=CFG.cashiers.map(c=>({name:c.name,pin:c.pin})),armed=false;
$("shop").value=CFG.shop;$("addr").value=CFG.address;$("phone").value=CFG.phone;$("foot").value=CFG.footer;
$("cur").value=CFG.currency;$("tax").value=CFG.tax;$("maxd").value=CFG.maxDiscount;
function themes(){$("themes").innerHTML=[["auto","Automatic"],["light","Light"],["dark","Dark"]].map(([v,l])=>`<button type="button" class="cat" aria-pressed="${v===theme}" data-t="${v}">${l}</button>`).join("")}
function list(){
  $("cl").innerHTML=cash.map((c,i)=>`<div class="s-cash"><input aria-label="Cashier name" data-k="name" data-i="${i}" value="${esc(c.name)}" ${c.name===me?"readonly":""}>
   <input aria-label="PIN" data-k="pin" data-i="${i}" type="password" inputmode="numeric" maxlength="4" autocomplete="off" value="${esc(c.pin)}">
   <button type="button" class="s-btn" data-rm="${i}" ${c.name===me||cash.length<2?"disabled":""}>Remove</button></div>`).join("");
}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2500)}
$("themes").onclick=e=>{const b=e.target.closest("[data-t]");if(b){theme=b.dataset.t;themes()}};
$("cl").oninput=e=>{const i=e.target.dataset.i;if(i!==undefined)cash[i][e.target.dataset.k]=e.target.value};
$("cl").onclick=e=>{const b=e.target.closest("[data-rm]");if(b){cash.splice(+b.dataset.rm,1);list()}};
$("addc").onclick=()=>{cash.push({name:"",pin:""});list();const n=$("cl").querySelectorAll('[data-k="name"]');n[n.length-1].focus()};
function fail(m,el){$("sm").textContent=m;if(el)el.focus()}
$("sf").onsubmit=e=>{
  e.preventDefault();$("sm").textContent="";
  const shop=$("shop").value.trim(),cur=$("cur").value.trim(),tax=parseFloat($("tax").value),maxd=parseFloat($("maxd").value);
  if(!shop)return fail("Enter your shop name.",$("shop"));
  if(!cur||cur.length>4)return fail("Enter a currency symbol of 1 to 4 characters, for example $ or GH₵.",$("cur"));
  if(!(tax>=0&&tax<=50))return fail("Tax rate must be between 0 and 50.",$("tax"));
  if(!(maxd>=0&&maxd<=100))return fail("Maximum discount must be between 0 and 100.",$("maxd"));
  const names=cash.map(c=>c.name.trim().toLowerCase());
  if(cash.some(c=>!c.name.trim()))return fail("Every cashier needs a name.");
  if(new Set(names).size!==names.length)return fail("Two cashiers have the same name.");
  if(cash.some(c=>!/^\d{4}$/.test(c.pin)))return fail("Every PIN must be exactly 4 digits.");
  const saved=APP.save({shop,address:$("addr").value.trim(),phone:$("phone").value.trim(),footer:$("foot").value.trim(),currency:cur,tax,maxDiscount:maxd,theme,
    cashiers:cash.map(c=>({name:c.name.trim(),pin:c.pin}))});
  APP.apply();toast(saved?"Settings saved":"Could not save. Your browser is blocking storage for this page.");
};
$("reset").onclick=()=>{
  if(!armed){armed=true;$("reset").textContent="Click again to restore defaults";setTimeout(()=>{armed=false;$("reset").textContent="Restore defaults"},4000);return}
  APP.reset();APP.logout();
};
themes();list();
