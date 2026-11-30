import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const catalog = fs.readFileSync(path.join(dist, 'art/projects.js'), 'utf8');
const projects = JSON.parse(catalog.replace(/^window\.PROJECTS\s*=\s*/, '').replace(/;\s*$/, ''));
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const whatsapp = 'https://wa.me/201227987818';
const behance = 'https://www.behance.net/amiraosama7b89';
const linkedin = 'https://www.linkedin.com/in/amira-osama-abdelsalam-070029253/';
const mail = 'Amirosama419@gmail.com';
const external = 'target="_blank" rel="noopener noreferrer"';
const shape = '<path d="M20 3v34M3 20h34M8 8l24 24M8 32L32 8" fill="none" stroke="currentColor" stroke-width="6"/>';
const flower = '<svg aria-hidden="true" viewBox="0 0 40 40" class="flower">'+shape+'</svg>';
const whatsappIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" class="wa-icon"><path d="M20.8 11.7a8.8 8.8 0 0 1-13.1 7.7L3 20.7l1.3-4.5a8.8 8.8 0 1 1 16.5-4.5Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.1 7.6c.3-.4.8-.4 1 0l1 2c.1.3-.2.7-.7 1.2.7 1.4 1.7 2.4 3.5 3.2l1-1.1c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.4.2.9-.4 1.1-1.2 1.6-2.2 1.4-3.6-.6-6.5-3.7-7-6-.2-1 .1-1.8.8-2.4Z" fill="currentColor"/></svg>';
const chevron = side => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(side==='prev'?'M14.5 5 7.5 12l7 7':'m9.5 5 7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
const controls = (group,previous,next) => '<div class="controls"><button type="button" data-'+group+'="-1" aria-label="'+previous+'">'+chevron('prev')+'</button><button type="button" data-'+group+'="1" aria-label="'+next+'">'+chevron('next')+'</button></div>';
const sectionLink = (home,anchor) => (home?'':'index.html')+'#'+anchor;
const header = home => `<header class="site-head wrap"><a class="brand" href="${home?'#top':'index.html'}" aria-label="Amira Osama home">${flower}<span>Amira Osama</span></a><nav aria-label="Main navigation"><a href="${sectionLink(home,'work')}">Work</a><a href="${sectionLink(home,'experience')}">Experience</a><a href="${sectionLink(home,'contact')}">Contact</a></nav><a class="head-contact" aria-label="Contact Amira on WhatsApp" href="${whatsapp}" ${external}>${whatsappIcon}<span>WhatsApp</span></a></header>`;
const footer = `<footer id="contact"><div class="wrap footer-inner"><div><h2>Let’s work <i>together.</i></h2><p>For project briefs and design roles, get in touch.</p><a class="button pale" href="${whatsapp}" ${external}>${whatsappIcon} Message on WhatsApp</a></div><div class="contact-list"><a href="mailto:${mail}">${mail}</a><a href="tel:+201227987818">+20 122 798 7818</a><div><a href="${behance}" ${external}>Behance</a><a href="${linkedin}" ${external}>LinkedIn</a><a href="Amira-Osama-CV.pdf" download>My CV</a></div></div></div><div class="wrap colophon"><span>Amira Osama</span><span>Alexandria, Egypt</span></div></footer>`;
function page(title,description,main,home=false){
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#faf8f5"><title>${escape(title)}</title><link rel="icon" href="favicon.svg"><link rel="stylesheet" href="style.css"><script defer src="ui.js"></script></head><body id="top"><a class="skip" href="#main">Skip to content</a>${header(home)}<main id="main">${main}</main>${footer}</body></html>`;
}
const projectLink = p => 'work-'+p.slug+'.html';
function img(i, lazy=true) {
  return `<img src="${i.src}" width="${i.width}" height="${i.height}" alt="${escape(i.alt)}" ${lazy?'loading="lazy"':''} decoding="async">`;
}
const featured = ['curvl','lumiere','steps','bilarabi','nafis'].map(slug=>projects.find(p=>p.slug===slug));
const features = featured.map((p,n)=>`<a href="${projectLink(p)}" aria-label="View ${escape(p.name)} project" data-feature class="stage stage-${p.slug}" ${n?'hidden':''}><span class="print back">${img(p.images[1],!!n)}</span><span class="print front">${img(p.images[0],!!n)}</span></a>`).join('');
const featureNames = featured.map((p,n)=>`<a href="${projectLink(p)}" data-feature-title ${n?'hidden':''}><strong>${p.name}</strong><span> / </span>${p.sector}</a>`).join('');
const hero = `<section class="hero wrap"><div class="intro"><h1>Amira<br><i>Osama</i><span class="period">.</span></h1><p class="role">Senior Graphic Designer</p><p class="bio">I design brand identities and social campaigns in Arabic and English, with agency experience across Egypt and the Middle East since 2020.</p><div class="intro-actions"><a class="button" href="#work">Explore my work</a><a class="under" href="Amira-Osama-CV.pdf" download>My CV</a></div></div><figure class="feature"><div class="stages">${features}</div><figcaption><span class="feature-label">Featured work</span><div class="feature-title" aria-live="polite">${featureNames}</div>${controls('slide','Previous featured project','Next featured project')}</figcaption></figure></section>`;
const highlights=['swiss-star','palestine-house','lumiere','vip-gate','all-medical-care','swiss-star-identity','sola','dr-adam','steps'];
const firstProjects=highlights.map(slug=>projects.find(project=>project.slug===slug));
const archive=projects.filter(project=>!highlights.includes(project.slug)).sort((a,b)=>a.name.localeCompare(b.name,'en'));
const sortedProjects=[...firstProjects,...archive];
const industries = [
  ['kids', 'Kids', ['Children’s activities', 'Children’s salon', 'Child development', 'Parent & child awareness']],
  ['healthcare', 'Healthcare', ['Healthcare', 'Aesthetics & training', 'Aesthetics', 'Health awareness', 'Dental care', 'Dentistry', 'Aesthetics & dental care']],
  ['food-beverage', 'Food & Beverage', ['Food & beverage']],
  ['travel', 'Travel', ['Travel']],
  ['fashion-beauty', 'Fashion & Beauty', ['Fashion & accessories', 'Beauty', 'Skincare retail', 'Fragrance', 'Retail']],
  ['architecture', 'Architecture & Real Estate', ['Furniture', 'Architecture & interiors', 'Real estate']],
  ['culture-education', 'Culture & Education', ['Arts & culture', 'Public sector', 'Education']],
  ['agencies-services', 'Agencies & Services', ['Marketing & communications', 'Cleaning services', 'Business services', 'Signage']],
  ['events', 'Events & Hospitality', ['Event planning', 'Events & hospitality']],
  ['automotive', 'Automotive', ['Automotive']]
];

function card(p){
 return `<article class="project" data-industry="${industries.find(([, ,sectors])=>sectors.includes(p.sector))[0]}" data-category="${escape(p.category)}" data-search="${escape([p.name,p.slug.replaceAll('-',' '),p.sector,p.category].join(' '))}"><a href="${projectLink(p)}"><div class="cover cover-${p.slug}">${img(p.images[0])}<span class="project-prompt" aria-hidden="true"><span>View project</span></span></div><div class="card-caption"><h3 dir="auto">${escape(p.name)}</h3><span>${p.category}</span></div></a></article>`;
}
const industryFilters = `<div class="industry-filters" role="group" aria-label="Filter by industry">${[['all','All industries'],...industries].map(([id,name])=>`<button type="button" data-industry-filter="${id}" aria-pressed="${id==='all'}" aria-controls="project-grid">${escape(name)}</button>`).join('')}</div>`;
const work = `<section id="work" class="work wrap"><div class="work-head"><h2>Selected <i>work</i></h2><div class="filters" aria-label="Filter projects" role="group">${['All work','Brand identity','Social campaigns'].map((v,n)=>`<button type="button" data-filter="${v}" aria-pressed="${!n}">${v}</button>`).join('')}</div></div>${industryFilters}<div class="work-tools"><p id="filter-status" role="status">${projects.length} projects</p><label class="project-search"><span class="sr">Search by project or industry</span><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="work-search" type="search" placeholder="Search by project or industry"></label></div><div class="grid" id="project-grid">${sortedProjects.map(card).join('')}</div><button id="more-projects" class="more-projects" aria-controls="project-grid" hidden>Show all projects</button></section>`;

const roles = [
 ['2026 – Present','Thika Agency','Full-time graphic designer · Saudi Arabia'],
 ['2025 – 2026','STEPS Communications','Full-time graphic designer · Multinational agency'],
 ['2024 – 2025','Oshaq Qemam','Full-time graphic designer · Jordan'],
 ['2023 – 2024','Marketing Dot Limited','Full-time graphic designer · Bahrain'],
 ['2022 – 2024','My Link','Part-time graphic designer · Saudi Arabia'],
 ['2020 – 2022','Plant First','Full-time graphic designer · On-site']
];
const experience = `<section id="experience" class="experience"><div class="wrap experience-inner"><div class="profile"><h2>Creative work.<br><i>Agency experience.</i></h2><img width="520" height="520" loading="lazy" src="amira-osama.webp" alt="Amira Osama"><p>I graduated from Alexandria University’s Faculty of Fine Arts in 2022. Since 2020, I’ve designed for agencies across Egypt and the Middle East.</p><p>My toolkit includes Photoshop, Illustrator, Premiere and Figma. I’ve also studied typography, imagemaking and user experience design.</p><a class="button pale" href="Amira-Osama-CV.pdf" download>My CV</a></div><ol class="timeline">${roles.map(([date,name,role],index)=>`<li class="${index===0?'current-role':''}"><span>${date}</span><div>${index===0?'<span class="current-label">Current role</span>':''}<h3>${name}</h3><p>${role}</p></div></li>`).join('')}</ol></div></section>`;
fs.writeFileSync(path.join(dist,'index.html'),page('Amira Osama — Senior Graphic Designer','Explore brand identities, social campaigns and design experience by Amira Osama, a senior graphic designer in Alexandria, Egypt.',hero+work+experience,true));
for(const [index,p] of sortedProjects.entries()){
 const next=sortedProjects[(index+1)%sortedProjects.length];
 const gallery=p.images.map((item,n)=>`<button class="art-view" data-image="${n}" aria-label="Enlarge artwork ${n+1}. ${escape(item.alt)}">${img(item,n>1)}</button>`).join('');
 const detail=`<section class="detail wrap"><a class="under" href="index.html#work">All projects</a><h1>${escape(p.name)}</h1><div class="project-lead"><div class="project-meta">${p.category}<br>${escape(p.sector)}</div><p>${escape(p.description)}</p></div><div class="gallery">${gallery}</div><div class="next-project"><span>Next project</span><a class="under" href="${projectLink(next)}">${escape(next.name)}</a></div></section><dialog aria-label="Artwork viewer"><div class="viewer-head"><span id="image-count" aria-live="polite"></span><button type="button" id="close-view">Close</button></div><img id="large-image" alt=""><div class="viewer-foot"><p id="image-caption"></p>${controls('image-step','Previous artwork','Next artwork')}</div></dialog>`;
 fs.writeFileSync(path.join(dist,projectLink(p)),page(p.name+' — Amira Osama',p.description,detail));
}
fs.writeFileSync(path.join(dist,'favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" color="#793b50">'+shape+'</svg>');

