(function(){
 let t; try{t=localStorage.getItem("theme")}catch(e){}
 t=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
 document.documentElement.dataset.theme=t;
})();
function toggleTheme(){
 const r=document.documentElement, t=r.dataset.theme==="dark"?"light":"dark";
 r.dataset.theme=t; try{localStorage.setItem("theme",t)}catch(e){}
}
