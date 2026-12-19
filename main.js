const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove("on"),3500)}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function picture(src,label){
  const box=el("div","shot"), img=el("img");
  img.alt=label; img.loading="lazy";
  img.onerror=()=>{img.remove();box.textContent="Add image: "+src};
  img.src=src; box.append(img); return box;
}
function button(label,url,cls){
  if(!url){const s=el("span","btn off",label+" (link coming)");return s}
  const a=el("a","btn "+cls,label);a.href=url;a.target="_blank";a.rel="noopener";return a;
}

PROJECTS.forEach(p=>{
  const c=el("article","card"), row=el("div","row");
  row.append(button("Live demo",p.liveUrl,"solid"));
  if(p.githubUrl)row.append(button("GitHub",p.githubUrl,""));
  c.append(picture(p.image,p.name+" screenshot"),el("h3","",p.name),el("p","",p.description));
  if(p.technologies.length)c.append(el("p","tech",p.technologies.join(", ")));
  c.append(el("p","meta",p.category+", "+p.status),row);
  $("#project-grid").append(c);
});
for(let i=0;i<CONFIG.comingSoonSlots;i++)$("#project-grid").append(el("div","soon","Coming soon"));

let zoom=1;
function setZoom(z){zoom=Math.min(3,Math.max(1,z));const i=$("#viewer-body img");if(i)i.style.width=zoom*100+"%"}
async function missing(path){
  if(location.protocol==="file:")return false;
  try{const r=await fetch(path,{method:"HEAD"});return !r.ok}catch(e){return false}
}
async function view(c){
  if(await missing(c.file))return toast("Certificate file not uploaded yet: "+c.file);
  const pdf=/\.pdf$/i.test(c.file), body=$("#viewer-body"), m=el(pdf?"iframe":"img");
  m.src=c.file; m.title=m.alt=c.title; body.replaceChildren(m);
  $("#viewer-title").textContent=c.title; $("#open-tab").href=c.file;
  $$(".zoom").forEach(b=>b.hidden=pdf); setZoom(1); $("#viewer").showModal();
}
CERTIFICATES.forEach(c=>{
  const card=el("article","card"), row=el("div","row");
  const b=el("button","btn solid","View certificate");b.onclick=()=>view(c);row.append(b);
  if(c.verificationUrl)row.append(button("Verify",c.verificationUrl,""));
  card.append(/\.pdf$/i.test(c.file)?el("div","shot","PDF certificate"):picture(c.file,c.title),
    el("h3","",c.title),el("p","",c.issuer+(c.date?", "+c.date:"")),el("p","",c.description),el("p","meta",c.category),row);
  $("#cert-grid").append(card);
});
$("#zoom-in").onclick=()=>setZoom(zoom+.5);
$("#zoom-out").onclick=()=>setZoom(zoom-.5);
$("#close").onclick=()=>$("#viewer").close();

const set=CONFIG.phone&&!CONFIG.phone.includes("X");
const links={whatsapp:set&&"https://wa.me/"+CONFIG.phone, phone:set&&"tel:+"+CONFIG.phone,
  email:CONFIG.email&&"mailto:"+CONFIG.email, github:CONFIG.github, linkedin:CONFIG.linkedin};
$$("[data-link]").forEach(a=>{
  const k=a.dataset.link;
  if(links[k]){a.href=links[k];if(!["phone","email"].includes(k)){a.target="_blank";a.rel="noopener"}}
  else a.onclick=e=>{e.preventDefault();toast("Add your "+(k==="whatsapp"?"phone number":k)+" in js/config.js")};
});

const CV="assets/Hudaa-CV.pdf";
missing(CV).then(no=>{
  if(no){$$("[download]").forEach(a=>a.onclick=e=>{e.preventDefault();toast("CV not uploaded yet")});return}
  const f=el("iframe");f.src=CV;f.title="CV preview";$("#cv-preview").replaceChildren(f);
});

$$("img[data-photo]").forEach(i=>{
  const base=i.getAttribute("src").replace(/\.\w+$/,""), exts=["jpg","jpeg","png","webp"];
  let n=0;
  i.onerror=()=>{ if(n<exts.length) i.src=base+"."+exts[n++]; else i.remove() };
  i.onerror();
});
const nav=$("nav ul"), burger=$("#burger");
burger.onclick=()=>burger.setAttribute("aria-expanded",nav.classList.toggle("open"));
nav.onclick=()=>{nav.classList.remove("open");burger.setAttribute("aria-expanded",false)};
$("#theme").onclick=toggleTheme;
function onScroll(){
  let id="home";$$("main section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)id=s.id});
  if(innerHeight+scrollY>=document.body.scrollHeight-5)id="contact";
  $$("nav ul a").forEach(a=>a.classList.toggle("active",a.hash==="#"+id));
  $("#top").classList.toggle("on",scrollY>600);
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#year").textContent=new Date().getFullYear();
