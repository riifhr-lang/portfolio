import {projects,contact,collections,emailDesigns,bannerDesigns} from './content.js';
const main=document.querySelector('main');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const basePath = new URL('./', import.meta.url).pathname;
const route=p=>basePath+'projects/'+p.id+'/';
const pic=(a,cls='')=>'<img class="'+cls+'" src="'+basePath+'assets/'+esc(a.file)+'" alt="'+esc(a.alt)+'">';
const imgBy=(p,key)=>p.gallery.find(a=>a.file && a.file.split('.')[0]===key);
function cover(p){
 const a=imgBy(p,p.cover);
 return '<div class="cover '+p.id+'">'+(a?pic(a):'')+'<span aria-hidden="true">'+esc(p.brand)+'</span></div>';
}
const backToWork='<a class="textlink" href="'+basePath+'#work">Back to selected work</a>';
const footer='<footer><a href="'+basePath+'" class="wordmark">Fahri M Rahman.</a><span>Bontang, Indonesia</span></footer>';
function collectionCard(collection){
 const previews=collection.previews?.map(file=>`<img src="${basePath}assets/${esc(file)}" alt="" loading="lazy" decoding="async">`).join('');
 let artwork='<i></i><b></b><em></em>';
 if(previews) artwork=`<span class="collection-mosaic">${previews}</span>`;
 if(collection.thumbnail) artwork=`<img class="collection-thumbnail" src="${basePath}assets/${esc(collection.thumbnail)}" alt="" loading="lazy" decoding="async">`;
 return `<a class="collection" href="${basePath}?category=${encodeURIComponent(collection.id==='social'?'other':collection.id)}">
   <span class="collection-window" aria-hidden="true">
     <span class="collection-cover art-${esc(collection.id)}">${artwork}</span>
   </span>
   <span class="collection-title">${esc(collection.title)}</span>
 </a>`;
}
const softwareApps = [
 ['figma','Figma'],
 ['affinity','Affinity'],
 ['photoshop','Adobe Photoshop'],
 ['canva','Canva'],
 ['chatgpt','ChatGPT'],
 ['claude','Claude'],
];

function softwareSection(){
 const buttons=softwareApps.map(([id,name])=>`<button class="software-app" type="button" aria-label="${name}">
   <span class="software-name" aria-hidden="true">${name}</span>
   <img src="${basePath}assets/software/${id}.webp" width="64" height="64" alt="">
 </button>`).join('');
 return `<section class="software-section" aria-labelledby="software-title">
   <h2 id="software-title">Software</h2>
   <div class="software-apps">${buttons}</div>
 </section>`;
}

const contactMethods = [
 ['email','Email'],
 ['whatsapp','WhatsApp'],
 ['instagram','Instagram'],
];

function contactSection(){
 const icons=contactMethods.map(([id,name])=>{
   const isEmail=id==='email';
   const tag=isEmail?'button':'a';
   const action=isEmail
     ? 'type="button" id="copy-email" aria-label="Copy email address"'
     : `href="${esc(contact[id])}" aria-label="${name}"`;
   return `<${tag} class="software-app" ${action}>
     <span class="software-name" aria-hidden="true">${name}</span>
     <img class="contact-icon contact-icon--${id}" src="${basePath}assets/contact/${id}.png" width="76" height="76" alt="">
   </${tag}>`;
 }).join('');
 return `<section id="contact" class="contact-section" aria-labelledby="contact-title">
   <h2 id="contact-title">Let’s build something great</h2>
   <p>Have a project in mind? I’d love to hear from you.</p>
   <div class="software-apps contact-apps" role="group" aria-label="Contact options">${icons}</div>
   <div class="contact-copy-status" role="status"></div>
 </section>`;
}

function bindEmailCopy(){
 const button=main.querySelector('#copy-email');
 const status=main.querySelector('.contact-copy-status');
 button.addEventListener('click',async ()=>{
   status.textContent=contact.email;
   try{
     await navigator.clipboard.writeText(contact.email);
     status.textContent=`Email copied · ${contact.email}`;
   }catch{
     status.textContent=`Copy manually · ${contact.email}`;
   }
 });
}

function bindDockTooltips(){
 document.addEventListener('pointerdown',event=>{
   if(event.pointerType==='mouse') return;
   main.querySelector('.software-touched')?.classList.remove('software-touched');
   event.target.closest('.software-app')?.classList.add('software-touched');
 });
}

function home(){
 main.innerHTML=`<section class="profile-hero" aria-labelledby="profile-title">
   <div class="portrait-card"><img src="${basePath}assets/fahri.webp" alt="Fahri M Rahman wearing a charcoal blazer" width="900" height="1125"></div>
   <div class="profile-intro">
     <p class="profile-status"><span aria-hidden="true"></span>Available for projects</p>
     <h1 id="profile-title">Hi! I’m Fahri</h1>
     <p class="profile-lead">I design marketing visuals that make your message clear.</p>
     <p class="profile-summary">From social posts and paid ads to banners and emails, I create visuals that feel like your brand and make the offer easy to understand.</p>
     <div class="profile-actions"><a class="primary" href="#work">View selected work</a>
       <a class="primary contact-link" href="#contact">Get in touch</a>
     </div>
   </div></section>`+softwareSection()+
 `<section id="work" class="collection-section"><h2>Selected work</h2>
   <div class="collection-grid" role="group" aria-label="Work categories">${collections.map(collectionCard).join('')}</div>
   </section>`+
 `<section id="about" class="about-section" aria-labelledby="about-title">
   <h2 id="about-title">About</h2>
   <div class="about-layout">
     <p class="about-statement">I design marketing graphics that catch the eye and make the next step clear.</p>
     <div class="about-copy">
       <p>I’m a graphic designer focused on social media graphics, paid ads, banners, and email design. Since 2024, I’ve worked as both a freelance and an in-house graphic designer, creating campaign visuals that stay true to the brand and make the message easy to understand.</p>
       <p>When I start a design, I ask two questions. What should people notice first? What should they do next? The answers guide what I highlight and how I lay out a social post, an ad, or an email.</p>
     </div>
   </div>
 </section>
 <section id="experience" class="experience-section" aria-labelledby="experience-title">
   <h2 id="experience-title">Experience</h2>
   <table class="experience-table" aria-labelledby="experience-title">
     <thead>
       <tr><th scope="col">Company</th><th scope="col">Role</th><th scope="col">Period</th></tr>
     </thead>
     <tbody>
       <tr>
         <th scope="row">Good Origins<span>Remote · United States</span></th>
         <td>Graphic Designer</td>
         <td>2026 – Present</td>
       </tr>
       <tr>
         <th scope="row">Flint &amp; Stone<span>Remote · United States</span></th>
         <td>Graphic Designer</td>
         <td>2026 – Present</td>
       </tr>
       <tr>
         <th scope="row">Freelance &amp; In-House</th>
         <td>Graphic Designer</td>
         <td>2024 – Present</td>
       </tr>
     </tbody>
   </table>
 </section>`+
 contactSection()+footer;
 bindDockTooltips();
 bindEmailCopy();
}

function collectionHeading(collection){
 return `<div class="project-head"><a class="textlink" href="${basePath}#work">Selected work</a><h1>${esc(collection.title)}</h1></div>`;
}

function collectionHero(collection, galleryId){
 const previews=collection.previews?.slice(0,7);
 const artwork=previews
   ? previews.map((file,index)=>`<img class="hero-piece" style="--order:${index}" src="${basePath}assets/${esc(file)}" alt="" decoding="async">`).join('')
   : Array.from({length:5},(_,index)=>`<span class="hero-piece format-preview art-${esc(collection.id)}" style="--order:${index}"><i></i><b></b><em></em></span>`).join('');
 const stage=`<div class="hero-fan hero-fan-${esc(collection.id)}" aria-hidden="true">${artwork}</div>`;
 return collectionHeading(collection)+
   (galleryId?`<a class="hero-link" href="#${esc(galleryId)}" aria-label="Browse ${esc(collection.title)} projects">${stage}</a>`:stage);
}

function categoryPage(c){
 document.title=c.title+' | Fahri M Rahman';
 const entries=c.projects.map(id=>projects.find(p=>p.id===id)).filter(Boolean);
 if(c.id==="social") return socialPage(c,entries);
 if(c.id==="email") return designGalleryPage(c,emailDesigns);
 if(c.id==="banner") return designGalleryPage(c,bannerDesigns);
 if(c.id==='ad' && entries.length) return metaPage(entries[0],c.title,c);
 const cards=entries.map(p=>`<a class="card" id="${esc(p.id)}" href="${route(p)}">${cover(p)}<h3>${esc(p.brand)}</h3><p>${esc(p.category)}</p><span class="textlink">View project</span></a>`).join('');
 main.innerHTML=`<section class="category-page">${collectionHero(c,entries[0]?.id)}${cards?`<div class="cards">${cards}</div>`:'<p>Work coming soon.</p>'}</section>`+footer;
}
function workGallery(heading,content,id){
 const titleId=esc(id)+'-title';
 return `<section class="meta-gallery" id="${esc(id)}">
   <h2 id="${titleId}">${esc(heading)}</h2>
   <div class="gallery-scroll" role="region" aria-labelledby="${titleId}" tabindex="0">
     ${content}
   </div>
 </section>`;
}
function designGalleryPage(collection,artwork){
 const isEmail=collection.id==='email';
 const designs=artwork.map((design,index)=>`<figure class="gallery-design${isEmail?'':' meta-set'}">
   ${isEmail?'':`<figcaption>Project ${index+1}</figcaption>`}
   <img src="${basePath}assets/${esc(design.file)}" alt="${esc(design.alt)}" width="${design.width}" height="${design.height}" loading="lazy" decoding="async">
 </figure>`).join('');
 const grid=`<div class="design-grid ${esc(collection.id)}-grid">${designs}</div>`;
 main.innerHTML=`<section class="category-page">
   ${collectionHeading(collection)}
   ${workGallery(collection.title+' Gallery',grid,collection.id+'-designs')}
   ${backToWork}
 </section>`+footer;
}

function groupedGallery(groups, tiles, gridClass, headingTag='h3'){
 let start=0;
 return groups.map(group=>{
   const end=start+group.count;
   const grid=tiles.slice(start,end).join('');
   start=end;
   return `<section class="brand-gallery"><${headingTag}>${esc(group.title)}</${headingTag}><div class="${gridClass}">${grid}</div></section>`;
 }).join('');
}
function socialPage(collection,entries){
 const images=[];
 const sections=entries.map((p,index)=>{
   const art=p.gallery.filter(a=>a.file).map(a=>{
     const n=images.push(a)-1;
     return `<button class="post" data-art="${n}" aria-label="Enlarge ${esc(a.caption)}">${pic(a)}</button>`;
   });
   const gallery=p.groups?groupedGallery(p.groups,art,'post-grid','h4'):`<div class="post-grid">${art.join('')}</div>`;
   return `<section class="meta-set" id="${esc(p.id)}"><h3>Project ${index+1}</h3>${art.length?gallery:cover(p)}</section>`;
 }).join('');
 main.innerHTML=`<section class="category-page">
   ${collectionHero(collection,'social-media-gallery')}
   ${workGallery(collection.title+' Gallery',sections,'social-media-gallery')}
   ${backToWork}
 </section>`+footer;
 bindViewer(images,{showCaption:false});
}
function metaHighlights(p){
 return p.highlights.map(key=>imgBy(p,key));
}

function metaPage(p,title=p.brand,collection){
 const imageMarkup=(image,loading)=>`<img src="${basePath}assets/${esc(image.file)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="${loading}" decoding="async">`;
 const cover=metaHighlights(p).map(image=>imageMarkup(image,'eager')).join('');
 const skincare=projects.find(project=>project.id==='skincare-fragrance');
 function renderSets(project,offset){
   let start=0;
   const numberedGroups=project.groups.map((group,index)=>({
     ...group, title:`Project ${offset+index+1}`
   }));
   if(project===p){
     const extraGroups=numberedGroups.splice(5);
     numberedGroups.push({title:'More Ads',count:extraGroups.reduce((sum,group)=>sum+group.count,0)});
   }
   return numberedGroups.map((group,index)=>{
     const end=start+group.count;
     const artwork=project.gallery.slice(start,end);
     start=end;
     const id=project===p?`ad-set-${index+1}`:`skincare-set-${index+1}`;
     const grid=(items,className='')=>`<div class="meta-grid ${className}">${items.map(image=>imageMarkup(image,'lazy')).join('')}</div>`;
     let gallery=grid(artwork,['ad-set-4','ad-set-5'].includes(id)?'meta-grid-pairs':'');
     if(group.title==='More Ads'){
       const formats=new Map();
       for(const image of artwork){
         // Rounded exports such as 1638 × 2048 belong with other 4:5 artwork.
         const ratio=Number((image.width/image.height).toFixed(2));
         if(!formats.has(ratio)) formats.set(ratio,[]);
         formats.get(ratio).push(image);
       }
       const rows=[...formats.entries()].sort(([a],[b])=>b-a).map(([,items])=>items);
       const grouped=rows.filter(items=>items.length>1);
       const remaining=rows.filter(items=>items.length===1).flat();
       gallery=grouped.map(items=>grid(items,items.length===2?'meta-grid-pairs':'')).join('');
       if(remaining.length) gallery+=grid(remaining,'meta-grid-portrait-pair');
     }
     return `<section class="meta-set" id="${id}"><h3>${esc(group.title)}</h3>${gallery}</section>`;
   }).join('');
 }
 document.title=title+' | Fahri M Rahman';
 main.innerHTML=`<article class="meta-project">
   ${collection?collectionHero(collection,'skincare-fragrance'):`<a class="textlink" href="${basePath}#work">Selected work</a>
   <div class="meta-header">
     <div class="meta-preview">${cover}</div>
     <div class="meta-intro">
       <p class="meta-category">Advertising</p>
       <h1>${esc(title)}</h1>
       <p>${esc(p.brief)}</p>
       <dl class="meta-details">
         <div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
         <div><dt>Deliverables</dt><dd>${p.gallery.length+skincare.gallery.length} static ads for Feed &amp; Stories</dd></div>
       </dl>
     </div>
   </div>`}
   ${workGallery('Ad Gallery',renderSets(skincare,0)+renderSets(p,skincare.groups.length),'skincare-fragrance')}
   ${backToWork}
 </article>${footer}`;

}

function project(p){
 if(p.id==='meta-ads') return metaPage(p);
 if(p.id==='skincare-fragrance') return metaPage(projects.find(project=>project.id==='meta-ads'));
 const socialIds=collections.find(collection=>collection.id==='social').projects;
 const index=socialIds.indexOf(p.id);
 const title=index>=0?`Project ${index+1}`:p.category;
 const next=projects.find(project=>project.id===socialIds[index+1]);
 const nextLink=index>=0 && next?`<a class="next" href="${route(next)}">Next project · Project ${index+2}</a>`:'';
 const images=p.gallery.filter(a=>a.file);
 const lead=(p.featuredCover || p.id==="fluxtrade")?imgBy(p,p.cover) || images[0]:images[0];
 const tile=(a,i)=>'<figure><button class="tile" data-art="'+i+'" aria-label="Enlarge '+esc(a.caption)+'">'+pic(a)+'</button><figcaption>'+esc(a.caption)+'<button class="textlink" data-art="'+i+'">Enlarge</button></figcaption></figure>';
 const tiles=images.map(tile);
 let leadMarkup=lead?`<div class="lead-art">${tile(lead,images.indexOf(lead))}</div>`:cover(p);
 if(p.groups){
   let start=0;
   const covers=p.groups.map(group=>{
     const item=images[start];
     start+=group.count;
     return pic(item);
   }).join('');
   leadMarkup=`<div class="social-collage brand-collage">${covers}</div>`;
 }
 const gallery=p.groups?groupedGallery(p.groups,tiles,'gallery'):`<div class="gallery">${tiles.join('')}</div>`;
 document.title=title+' — '+p.category+' | Fahri M Rahman';
 main.innerHTML='<article><div class="project-head"><a class="textlink" href="'+basePath+'#work">Selected work</a><h1>'+esc(title)+'</h1><p>'+esc(p.category)+'</p></div>'+leadMarkup+
 '<section class="split"><h2>Project brief</h2><div><p class="large">'+esc(p.brief)+'</p><h3>My role</h3><p>'+esc(p.role)+'</p>'+(p.decision?'<h3>Design decision</h3><p>'+esc(p.decision)+'</p>':'')+'</div></section>'+(images.length?'<section class="work"><h2>Gallery</h2>'+gallery+'</section>':'')+'</article>'+nextLink+footer;
 bindViewer(images,{showCaption:index<0});
}
function bindViewer(images,{showCaption}={showCaption:true}){
 const dialog=document.querySelector('dialog'),viewer=dialog.querySelector('img'),zoom=document.querySelector('#zoom');
 const caption=dialog.querySelector('p');
 caption.hidden=!showCaption;
 document.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{const a=images[+b.dataset.art];viewer.src=basePath+'assets/'+a.file;viewer.alt=a.alt;caption.textContent=showCaption?a.caption:'';dialog.classList.remove('zoomed');zoom.textContent='Zoom in';dialog.showModal();document.body.classList.add('modal-open');document.querySelector('#close').focus()});
 zoom.onclick=()=>{zoom.textContent=dialog.classList.toggle('zoomed')?'Fit image':'Zoom in'};
 document.querySelector('#close').onclick=()=>dialog.close();dialog.onclose=()=>document.body.classList.remove('modal-open');
}
const pagePath = location.pathname.replace(/index\.html$/, '');
const p=projects.find(p=>pagePath===route(p)||pagePath===route(p).slice(0,-1));const categoryId=new URLSearchParams(location.search).get('category');
const category=collections.find(c=>c.id===(categoryId==='other'?'social':categoryId));
if(p) project(p);
else if(category) categoryPage(category);
else home();
