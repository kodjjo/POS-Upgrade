const CFG=APP.settings,$=id=>document.getElementById(id);
let sel=CFG.cashiers[0],pin="";
$("ln").textContent=CFG.shop;$("lb").textContent=(CFG.shop.trim()[0]||"P").toUpperCase();
function who(){$("who").innerHTML=CFG.cashiers.map((c,i)=>`<button type="button" class="cat" role="radio" aria-checked="${c===sel}" aria-pressed="${c===sel}" data-i="${i}">${APP.esc(c.name)}</button>`).join("")}
function dots(){$("dots").innerHTML=[0,1,2,3].map(i=>`<i class="${i<pin.length?"on":""}"></i>`).join("");$("dots").setAttribute("aria-label",pin.length+" of 4 digits entered")}
function press(k){
  $("msg").textContent="";
  if(k==="back"){pin=pin.slice(0,-1)}else if(pin.length<4){pin+=k}
  dots();
  if(pin.length===4){
    if(pin===sel.pin){APP.login(sel.name);location.href="index.html"}
    else{pin="";dots();$("msg").textContent="Incorrect PIN for "+sel.name+". Try again.";if(demo)pop(true)}
  }
}
$("pad").innerHTML=[1,2,3,4,5,6,7,8,9,"",0,"back"].map(k=>k===""?`<button class="none" tabindex="-1" aria-hidden="true"></button>`:`<button type="button" data-k="${k}" aria-label="${k==="back"?"Delete last digit":k}">${k==="back"?"⌫":k}</button>`).join("");
$("pad").onclick=e=>{const b=e.target.closest("[data-k]");if(b)press(b.dataset.k)};
$("who").onclick=e=>{const b=e.target.closest("[data-i]");if(b){sel=CFG.cashiers[+b.dataset.i];pin="";$("msg").textContent="";who();dots()}};
document.addEventListener("keydown",e=>{if(/^\d$/.test(e.key))press(e.key);else if(e.key==="Backspace")press("back")});
let popT;const demo=CFG.cashiers.some(c=>c.pin==="1234");
function pop(on){clearTimeout(popT);$("pop").hidden=!on;if(on)popT=setTimeout(()=>pop(false),9000)}
$("popx").onclick=()=>pop(false);
if(demo)pop(true);
who();dots();
