
window.__fill=async function(o){
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const setv=(el,v)=>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el,v);['input','change','blur'].forEach(t=>el.dispatchEvent(new Event(t,{bubbles:true})));};
setv(document.querySelector('textarea[name=title]'),o.title);
setv(document.querySelector('textarea[name=description]'),o.desc);
setv(document.querySelector('textarea[name=complianceSummary]'),o.summary);
setv(document.querySelector('input[name="variations.configuration.price"]'),o.price);
for(let i=0;i<30;i++){const b=document.querySelector('button[aria-label^="Usuń tag"]');if(!b)break;b.click();await sl(150);}
const ti=document.querySelector('#listing-tags-input');
for(const t of o.tags){setv(ti,t);await sl(100);const add=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()=='Dodaj'&&b.closest('div')&&b.offsetParent&&Math.abs(b.getBoundingClientRect().top-ti.getBoundingClientRect().top)<60);if(add)add.click();await sl(250);}
const tags=[...document.querySelectorAll('button[aria-label^="Usuń tag"]')].map(b=>b.getAttribute('aria-label').slice(9));
return 'tags='+tags.length+' '+tags.join(',');
};
window.__photos=async function(urls){
const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const u of urls){const b=await (await fetch(u)).blob();const f=new File([b],u.split('/').pop(),{type:'image/jpeg'});const dt=new DataTransfer();dt.items.add(f);
let ins=document.querySelectorAll('input[name=listing-media-upload]');let inp=ins[1]||document.querySelectorAll('input[type=file]')[0];inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));await sl(5000);}
return document.querySelectorAll('[aria-roledescription=sortable]').length;
};
window.__all=async function(i){
const sl=ms=>new Promise(r=>setTimeout(r,ms));const o=window.__L[i];
const t=await window.__fill(o);
const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()=='Usuń wszystko');if(b){b.click();await sl(1000);[...document.querySelectorAll('[role=dialog] button, .wt-overlay button')].filter(x=>x.offsetParent&&x.innerText.trim()=='Usuń wszystko').pop().click();await sl(2000);}
const n=await window.__photos(o.photos);
const z=[...document.querySelectorAll('*')].find(x=>x.childElementCount==0&&/\.zip$/.test(x.textContent.trim()));let zn='none';
if(z){zn=z.textContent.trim();let p=z,btn=null;for(let k=0;k<6&&!btn;k++){p=p.parentElement;btn=[...p.querySelectorAll('button')].find(b=>/Usuń/.test(b.innerText+b.getAttribute('aria-label')));}if(btn)btn.click();await sl(800);}
if(o.n==8){const s=document.querySelector('#shop-section-select');const op=[...s.options].find(x=>x.text.includes('Bundles'));Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,op.value);s.dispatchEvent(new Event('change',{bubbles:true}));}
const imgs=[...document.querySelectorAll('[aria-roledescription=sortable] img')].length;
return t.slice(0,8)+' photos='+imgs+' removedZip='+zn+' zipLeft='+/\.zip/.test(document.body.innerText);
};
