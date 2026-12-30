/* Builds everything Google reads from the two lists inside index.html (E = dates, INFO = texts and links):
     - the fair list, written into index.html itself
     - one page per fair, in fairs/<name>/index.html: this same site, opened on that fair
     - sitemap.xml and robots.txt
   Run it after every change:  node build.js
   Preview copy, no visit counter:  node build.js --preview <folder> */
const fs=require('fs'),path=require('path'),vm=require('vm');
const SITE='https://artbookfairdatabase.lagosta.press/';
const here=__dirname,pi=process.argv.indexOf('--preview'),PRE=pi>0,out=PRE?path.resolve(process.argv[pi+1]):here;
let src=fs.readFileSync(path.join(here,'index.html'),'utf8');

/* the site's own code and data, so there is only one version of each */
const a=src.indexOf('const Y='),b=src.indexOf('/*END-DATA*/'),inf=src.match(/^const INFO=.*$/m);
if(a<0||b<0||!inf)throw Error('index.html: could not find the data blocks');
const D=vm.runInNewContext(src.slice(a,b)+'\n'+inf[0]+'\n;({Y,MO,MOL,CN,R,esc,slug,page,listHTML,INFO,today})',{});
const {Y,MOL,MO,CN,R,esc,slug,INFO,today}=D;

/* one entry per fair, with all its runs of days */
const fairs=new Map();
for(const r of R){if(r.run.first!==r)continue;if(!fairs.has(r.n))fairs.set(r.n,{n:r.n,slug:slug(r.n),runs:[]});fairs.get(r.n).runs.push(r.run)}
const all=[...fairs.values()],seen={};
for(const f of all){if(!f.slug||seen[f.slug])throw Error('Two fairs share the address '+f.slug);seen[f.slug]=1;
  if(!INFO[f.n])console.warn('No INFO for',f.n);
  f.info=INFO[f.n]||{};f.main=f.runs.find(x=>!x.tbc&&x.b>=today)||f.runs.find(x=>x.b>=today)||f.runs[0]}

const mon=x=>MOL[x.getMonth()],country=x=>CN[x.cc]||x.cc,place=x=>x.c+', '+country(x);
const when=x=>x.tbc?MOL[MO.indexOf(x.m)]+' '+x.y+', date TBC':+x.a===+x.b?x.a.getDate()+' '+mon(x.a)+' '+x.y:
  x.a.getMonth()===x.b.getMonth()?x.a.getDate()+'–'+x.b.getDate()+' '+mon(x.a)+' '+x.y:x.a.getDate()+' '+mon(x.a)+' – '+x.b.getDate()+' '+mon(x.b)+' '+x.y;
const p2=n=>String(n).padStart(2,'0'),iso=x=>x.getFullYear()+'-'+p2(x.getMonth()+1)+'-'+p2(x.getDate()),ymd=x=>iso(x).replace(/-/g,'');
const cut=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,'').replace(/[\s,;:–—-]+$/,'')+'…';
const json=o=>JSON.stringify(o).replace(/</g,'\\u003c');
/* a fair's page is the site itself, opened on that fair; the big script is shared by all of them */
const MAIN=/<script>(?:(?!<\/script>)[\s\S])*?\nconst E=\[[\s\S]*?<\/script>/;
const code=src.match(MAIN);if(!code)throw Error('index.html: main script not found');
const js=code[0].replace(/^<script>/,'').replace(/<\/script>$/,'');
const ver=require('crypto').createHash('sha1').update(js).digest('hex').slice(0,8);
const sub=(t,x,y)=>{if(!(x instanceof RegExp?x.test(t):t.includes(x)))throw Error('index.html changed, cannot find: '+x);return t.replace(x,()=>y)};

function pageHTML(f){
  const m=f.main,i=f.info,url=SITE+'fairs/'+f.slug+'/',hasY=/\b20\d\d\b/.test(f.n);
  const name=f.n.replace(/,$/,''),title=`${name}${hasY?'':' '+m.y} – ${m.tbc?m.c+', '+MOL[MO.indexOf(m.m)]+' (date TBC)':when(m).replace(' '+m.y,'')+', '+m.c} | Art Book Fair Database`;
  const dated=f.runs.filter(x=>!x.tbc),tbc=f.runs.filter(x=>x.tbc);
  const lst=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
  const multi=new Set(f.runs.map(x=>x.c)).size>1;
  let sum=dated.length?`${name} takes place ${multi?'':'in '+place(m)+' '}on ${lst(dated.map(x=>when(x)+(multi?' in '+place(x):'')))}.`:'';
  if(tbc.length)sum+=(sum?' ':'')+(dated.length?`Another edition is expected in ${lst(tbc.map(x=>place(x)+' in '+MOL[MO.indexOf(x.m)]+' '+x.y))}, date to be confirmed.`:`The next ${name} is expected in ${MOL[MO.indexOf(m.m)]} ${m.y} in ${place(m)}. The exact dates are still to be confirmed.`);
  const map=i.m||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(f.n+', '+m.c);
  const links=[i.w&&['Website',i.w],i.ig&&['Instagram','https://www.instagram.com/'+i.ig+'/'],['Map',map]].filter(Boolean);
  const ld=[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Art Book Fair Database',item:SITE},{'@type':'ListItem',position:2,name:f.n,item:url}]}];
  /* only fairs with confirmed dates are announced to Google as events */
  if(!m.tbc)ld.push(Object.assign({'@context':'https://schema.org','@type':'Event',name:f.n+(hasY?'':' '+m.y),startDate:iso(m.a),endDate:iso(m.b),eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',
    location:{'@type':'Place',name:m.c,address:{'@type':'PostalAddress',addressLocality:m.c,addressCountry:m.cc==='SCO'?'GB':m.cc}},description:i.a||sum,url},i.w?{sameAs:i.w}:{}));
  const desc=esc(cut(sum+' '+(i.a||''),158));
  let t=src.slice(0,src.indexOf('<!--LIST-->'))+src.slice(src.indexOf('<!--/LIST-->')+12);
  t=sub(t,'<html lang="en">',`<html lang="en" data-fair="${f.slug}" data-root="../../">`);
  t=sub(t,/<title>[^<]*<\/title>/,`<title>${esc(title)}</title>`);
  t=sub(t,/<meta name="description"[^>]*>/,`<meta name="description" content="${desc}">`);
  t=sub(t,/<link rel="canonical"[^>]*>/,PRE?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`);
  t=sub(t,/<script type="application\/ld\+json">.*?<\/script>/,ld.map(o=>`<script type="application/ld+json">${json(o)}</script>`).join('\n'));
  t=sub(t,/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${esc(title)}">`);
  t=sub(t,/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${desc}">`);
  t=sub(t,/<meta property="og:url"[^>]*>/,`<meta property="og:url" content="${url}">`);
  t=sub(t,'href="favicon.svg"','href="../../favicon.svg"');t=sub(t,'href="apple-touch-icon.png"','href="../../apple-touch-icon.png"');
  /* the cover, already filled in before any script runs */
  t=sub(t,'<h2 id="pvName"></h2>',`<h1 id="pvName">${esc(f.n)}</h1>`);
  t=sub(t,'role="heading" aria-level="1"','role="heading" aria-level="2"');
  t=sub(t,'id="pvWhere" href="#"></a>',`id="pvWhere" href="${esc(map)}">${esc(place(m))}</a>`);
  t=sub(t,'id="pvWhen" href="#"></a>',`id="pvWhen" href="#">${esc(when(m))}</a>`);
  t=sub(t,'id="pvTxt"></p>',`id="pvTxt">${esc(i.a||sum)}</p>`);
  t=sub(t,/(<nav class="links" id="pvLinks"[^>]*>)<\/nav>/,`<nav class="links" id="pvLinks" aria-label="Fair links">${links.map(([x,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>`).join('')}</nav><noscript><p><a href="../../">All fairs</a></p></noscript>`);
  if(PRE)t=t.replace(/const POSTHOG_KEY='[^']*'/,"const POSTHOG_KEY=''");
  return sub(t,MAIN,`<script src="../site.js?v=${ver}"></script>`);
}

const put=(p,t)=>{const q=path.join(out,p);fs.mkdirSync(path.dirname(q),{recursive:true});fs.writeFileSync(q,t)};
fs.rmSync(path.join(out,'fairs'),{recursive:true,force:true});
put('fairs/site.js',js);
for(const f of all)put('fairs/'+f.slug+'/index.html',pageHTML(f));
const i0=src.indexOf('<!--LIST-->'),i1=src.indexOf('<!--/LIST-->');
if(i0<0||i1<0)throw Error('index.html: LIST markers missing');
src=src.slice(0,i0+11)+D.listHTML()+src.slice(i1);
if(PRE){
  /* preview: one page; #slug opens it on that fair, as fairs/<slug>/ does on the site */
  src=src.replace(/const POSTHOG_KEY='[^']*'/,"const POSTHOG_KEY=''").replace(/<link rel="canonical"[^>]*>/,'<meta name="robots" content="noindex">\n<script>if(/^#[a-z0-9-]+$/.test(location.hash))document.documentElement.dataset.fair=location.hash.slice(1)</script>').replace("on?page(n):ROOT","on?'#'+slug(n):'#'");
  for(const x of ['favicon.svg','apple-touch-icon.png','og.png'])fs.copyFileSync(path.join(here,x),path.join(out,x));
}else{
  put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[SITE,...all.map(f=>SITE+'fairs/'+f.slug+'/')].map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n');
  put('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+SITE+'sitemap.xml\n');
}
put('index.html',src);
console.log(all.length+' fair pages, '+all.filter(f=>!f.main.tbc).length+' with confirmed dates');
