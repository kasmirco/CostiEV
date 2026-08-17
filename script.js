const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

window.addEventListener("load",()=>setTimeout(()=>$("#loader")?.classList.add("done"),700));

const header=$("#header");
window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",scrollY>40));

const menuBtn=$("#menuBtn"), nav=$("#nav");
menuBtn?.addEventListener("click",()=>nav.classList.toggle("open"));
$$(".nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")})
},{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

const metricObserver=new IntersectionObserver(entries=>{
 entries.forEach(e=>{
  if(!e.isIntersecting||e.target.dataset.done)return;
  e.target.dataset.done="1";
  const target=parseFloat(e.target.dataset.count), decimals=target%1?1:0;
  let start=0, duration=1000, t0=null;
  function tick(t){if(!t0)t0=t;const p=Math.min((t-t0)/duration,1),v=start+(target-start)*(1-Math.pow(1-p,3));e.target.textContent=v.toFixed(decimals);if(p<1)requestAnimationFrame(tick)}
  requestAnimationFrame(tick);
 })
},{threshold:.5});
$$("[data-count]").forEach(el=>metricObserver.observe(el));

$$(".model-select").forEach(btn=>btn.addEventListener("click",()=>{
 const card=btn.closest(".model-card");
 $$(".model-card").forEach(c=>c.classList.remove("active"));
 card.classList.add("active");
 $("#configure")?.scrollIntoView({behavior:"smooth"});
 const model=card.dataset.model;
 const modelButton=document.querySelector(`.choice-row[data-choice="model"] button[data-value="${model}"]`);
 modelButton?.click();
}));

let config={model:"volt",color:"#dfe4e8",wheels:"20",price:3490000};
const money=n=>new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP",maximumFractionDigits:0}).format(n);
function updateConfig(){
 $("#price").textContent=money(config.price);
 const name=config.model.toUpperCase(), wheel=config.wheels==20?'20" SPORT':'21" FORGED';
 $("#configSummary").textContent=`${name} / ${wheel}`;
 $("#configCar").style.background=`linear-gradient(110deg,${config.color},#687177)`;
}
$$("[data-choice='model'] button,[data-choice='wheels'] button").forEach(btn=>btn.addEventListener("click",()=>{
 const group=btn.parentElement;
 group.querySelectorAll("button").forEach(b=>b.classList.remove("selected"));
 btn.classList.add("selected");
 if(group.dataset.choice==="model"){config.model=btn.dataset.value;config.price=3490000+Number(btn.dataset.price)}
 else{config.wheels=btn.dataset.value;config.price=3490000+(Number(document.querySelector("[data-choice='model'] .selected")?.dataset.price)||0)+Number(btn.dataset.price)}
 updateConfig();
}));
$$(".swatch").forEach(btn=>btn.addEventListener("click",()=>{
 $$(".swatch").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");config.color=btn.dataset.value;updateConfig();
}));
updateConfig();

function toast(title,text){$("#toastTitle").textContent=title;$("#toastText").textContent=text;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),4500)}
$("#reserveConfig")?.addEventListener("click",()=>{
 const id="CST-"+Math.random().toString(36).slice(2,8).toUpperCase();
 toast("Configuration reserved",`Reference ${id}. Your ${config.model.toUpperCase()} configuration is ready for the next step.`);
});

const date=$("#driveDate");
if(date){const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());date.min=today.toISOString().split("T")[0]}
$("#driveForm")?.addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("#driveName").value.trim();
 const dateVal=$("#driveDate").value;
 if(!name||!dateVal)return;
 const ref="TD-"+Math.random().toString(36).slice(2,8).toUpperCase();
 toast("Test drive confirmed",`${name}, your ${$("#driveModel").value} request is confirmed. Reference ${ref}.`);
 e.target.reset();
});

$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
 const target=document.querySelector(a.getAttribute("href"));
 if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth"})}
}));
