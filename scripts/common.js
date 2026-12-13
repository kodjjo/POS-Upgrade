// Shared by every page: settings, signed-in cashier, theme, header and sidebar wiring.
(function(){
  var KEY="pos.settings",SES="pos.session",ok=true;
  var DEF={shop:"POS Pay",address:"",phone:"",footer:"Thank you for shopping with us.",currency:"$",tax:10,maxDiscount:20,theme:"auto",
    cashiers:["Evan Gibson","Kodjo Walker","Jessica Bailey","Harrison Smith","Sadie Parker"].map(function(n){return{name:n,pin:"1234"}})};
  var OLD=["Papa Kwesi Mensah","Aubrey Graham","Trey Songz","Justin Bieber"];
  function load(){
    try{var s=JSON.parse(localStorage.getItem(KEY)||"null"),o=Object.assign({},DEF,s||{});
      if(s&&s.cashiers&&s.cashiers.length===4&&s.cashiers.every(function(c,i){return c.name===OLD[i]&&c.pin==="1234"}))o.cashiers=DEF.cashiers;
      return o}
    catch(e){ok=false;return Object.assign({},DEF)}
  }
  try{sessionStorage.setItem("t","1");sessionStorage.removeItem("t")}catch(e){ok=false}
  var A=window.APP={settings:load(),defaults:DEF};
  A.save=function(p){A.settings=Object.assign({},A.settings,p);try{localStorage.setItem(KEY,JSON.stringify(A.settings));return true}catch(e){return false}};
  A.reset=function(){try{localStorage.removeItem(KEY)}catch(e){}A.settings=Object.assign({},DEF)};
  A.esc=function(s){return String(s).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})};
  A.money=function(n){return A.settings.currency+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
  A.cashier=function(){
    try{var n=sessionStorage.getItem(SES)||"";return A.settings.cashiers.some(function(c){return c.name===n})?n:""}catch(e){return ""}
  };
  A.login=function(n){try{sessionStorage.setItem(SES,n);return true}catch(e){return false}};
  A.logout=function(){try{sessionStorage.removeItem(SES)}catch(e){}location.href="login.html"};
  var page=(location.pathname.split("/").pop()||"index").toLowerCase().replace(/\.html$/,"");
  if(ok&&page!=="login"&&!A.cashier()){location.replace("login.html");return}
  function initials(n){return n.split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0].toUpperCase()}).join("")}
  A.apply=function(){
    var s=A.settings,r=document.documentElement;
    if(s.theme==="light"||s.theme==="dark")r.setAttribute("data-theme",s.theme);else r.removeAttribute("data-theme");
    var name=A.cashier(),logo=document.querySelector(".logo");
    if(logo){var sp=logo.querySelector("span"),b=logo.querySelector("b");
      if(sp&&sp.firstChild)sp.firstChild.textContent=s.shop;
      if(b)b.textContent=(s.shop.trim()[0]||"P").toUpperCase()}
    var who=document.querySelector(".who");
    if(who){var n=who.querySelector(".who-name"),sel=who.querySelector("select");
      if(sel){n=document.createElement("span");n.className="who-name";sel.replaceWith(n)}
      if(n)n.textContent=name;
      var av=who.querySelector(".avatar");if(av)av.textContent=initials(name)}
  };
  var MAP={Dashboard:"dashboard.html",Products:"index.html",Customers:"customers.html",Report:"report.html",Settings:"settings.html"};
  document.querySelectorAll("nav button").forEach(function(b){
    var l=b.getAttribute("aria-label");
    if(MAP[l]){b.onclick=function(){location.href=MAP[l]};
      if(MAP[l].toLowerCase().replace(/\.html$/,"")===page)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}
    if(l==="Logout")b.onclick=A.logout;
  });
  function hh(){var h=document.querySelector("header");if(h)document.documentElement.style.setProperty("--hh",h.offsetHeight+"px")}
  hh();window.addEventListener("resize",hh);
  A.apply();hh();
})();
