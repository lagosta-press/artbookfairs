
{
const Y=2027;
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const CN={US:'United States',DE:'Germany',NO:'Norway',TR:'Türkiye',FR:'France',AT:'Austria',SCO:'Scotland',TH:'Thailand',BR:'Brazil',JP:'Japan',MX:'Mexico',ES:'Spain',GB:'United Kingdom',AU:'Australia',PT:'Portugal',CH:'Switzerland',NL:'Netherlands',GR:'Greece',SG:'Singapore',KR:'South Korea',TW:'Taiwan',CA:'Canada',EG:'Egypt',ZA:'South Africa',SN:'Senegal',BE:'Belgium',IT:'Italy',DK:'Denmark',RO:'Romania',IE:'Ireland',AR:'Argentina',PE:'Peru',MY:'Malaysia',ID:'Indonesia',CN:'China',HK:'Hong Kong',MO:'Macau',SA:'Saudi Arabia',CZ:'Czechia',PH:'Philippines',CL:'Chile',MA:'Morocco',AE:'United Arab Emirates',LB:'Lebanon'};
const F=new Proxy({SCO:'🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}'},{get:(o,k)=>o[k]||(typeof k==='string'&&/^[A-Z]{2}$/.test(k)?String.fromCodePoint(...[...k].map(c=>0x1F1A5+c.charCodeAt(0))):undefined)});
/* [day, month, country, city, fair, year]: day null = date to be confirmed; year only when it is not Y (goes to the end of the list) */
/* AFTER ANY CHANGE to E or INFO, run: node build.js  (it rewrites the list in the HTML, the fairs/ pages and sitemap.xml) */
const E=[
 [21,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [22,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [23,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [24,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [29,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [30,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [31,'Jan','JP','Tokyo','Tokyo Art Book Fair'],
 [14,'Jan','MX','Mexico City','Index Art Book Fair'],
 [15,'Jan','MX','Mexico City','Index Art Book Fair'],
 [16,'Jan','MX','Mexico City','Index Art Book Fair'],
 [17,'Jan','MX','Mexico City','Index Art Book Fair'],
 [4,'Feb','US','Miami','Tropic Bound'],
 [5,'Feb','US','Miami','Tropic Bound'],
 [6,'Feb','US','Miami','Tropic Bound'],
 [7,'Feb','US','Miami','Tropic Bound'],
 [6,'Feb','NL','Rotterdam','Xtraterrestrial Zine Fair'],
 [7,'Feb','NL','Rotterdam','Xtraterrestrial Zine Fair'],
 [27,'Feb','NL','Amsterdam','bring your own book fair'],
 [28,'Feb','NL','Amsterdam','bring your own book fair'],
 [3,'Mar','ES','Madrid','ArtsLibris ARCOmadrid'],
 [4,'Mar','ES','Madrid','ArtsLibris ARCOmadrid'],
 [5,'Mar','ES','Madrid','ArtsLibris ARCOmadrid'],
 [6,'Mar','ES','Madrid','ArtsLibris ARCOmadrid'],
 [4,'Mar','US','Portland','Portland Small Press & Art Book Fair'],
 [5,'Mar','US','Portland','Portland Small Press & Art Book Fair'],
 [6,'Mar','US','Portland','Portland Small Press & Art Book Fair'],
 [6,'Mar','US','Chicago','Staple + Stitch'],
 [7,'Mar','ES','Madrid','ArtsLibris ARCOmadrid'],
 [7,'Mar','US','Chicago','Staple + Stitch'],
 [20,'Mar','US','Boston','Multiple Formats'],
 [null,'Mar','ZA','Cape Town','Cape Town Print Fair'],
 [null,'Mar','HK','Hong Kong','HKAC Photo Book Fair'],
 [null,'Mar','DE','Leipzig',"It's a Book"],
 [2,'Apr','US','Los Angeles','LA Art Book Fair'],
 [3,'Apr','US','Los Angeles','LA Art Book Fair'],
 [4,'Apr','US','Los Angeles','LA Art Book Fair'],
 [9,'Apr','IT','Bologna','Fuori Libro'],
 [10,'Apr','IT','Bologna','Fuori Libro'],
 [11,'Apr','IT','Bologna','Fuori Libro'],
 [10,'Apr','AR','Buenos Aires','MIGRA'],
 [11,'Apr','AR','Buenos Aires','MIGRA'],
 [10,'Apr','US','Washington','Capital Art Book Fair'],
 [11,'Apr','US','Washington','Capital Art Book Fair'],
 [10,'Apr','US','Providence','RISD Unbound Art Book Fair'],
 [17,'Apr','AU','Melbourne','Overprint'],
 [18,'Apr','AU','Melbourne','Overprint'],
 [23,'Apr','ES','Madrid','Libros Mutantes'],
 [24,'Apr','ES','Madrid','Libros Mutantes'],
 [25,'Apr','ES','Madrid','Libros Mutantes'],
 [null,'Apr','US','Milwaukee','Milwaukee Zine Fest'],
 [null,'Apr','BR','Rio de Janeiro','Delícia Impressa'],
 [7,'May','TR','Istanbul','border_less Artbook Days'],
 [8,'May','TR','Istanbul','border_less Artbook Days'],
 [9,'May','TR','Istanbul','border_less Artbook Days'],
 [8,'May','BE','Ghent','Ghent Art Book Fair'],
 [9,'May','BE','Ghent','Ghent Art Book Fair'],
 [20,'May','PT','Lisbon','ArtsLibris ARCOlisboa'],
 [21,'May','PT','Lisbon','ArtsLibris ARCOlisboa'],
 [22,'May','PT','Lisbon','ArtsLibris ARCOlisboa'],
 [23,'May','PT','Lisbon','ArtsLibris ARCOlisboa'],
 [21,'May','JP','Kyoto','Kyoto Art Book Fair'],
 [22,'May','JP','Kyoto','Kyoto Art Book Fair'],
 [23,'May','JP','Kyoto','Kyoto Art Book Fair'],
 [28,'May','JP','Osaka','Osaka Art Book Fair'],
 [29,'May','JP','Osaka','Osaka Art Book Fair'],
 [30,'May','JP','Osaka','Osaka Art Book Fair'],
 [28,'May','JP','Fukuoka','Fukuoka Art Book Fair'],
 [29,'May','JP','Fukuoka','Fukuoka Art Book Fair'],
 [30,'May','JP','Fukuoka','Fukuoka Art Book Fair'],
 [null,'May','GB','London','Offprint London'],
 [null,'May','AU','Melbourne','Melbourne Art Book Fair'],
 [8,'May','US','Seattle','Seattle Art Book Fair'],
 [9,'May','US','Seattle','Seattle Art Book Fair'],
 [null,'May','BR','São Paulo','Printa-feira'],
 [14,'May','AT','Vienna','Fanzineist Vienna Art Book & Zine Fair'],
 [15,'May','AT','Vienna','Fanzineist Vienna Art Book & Zine Fair'],
 [16,'May','AT','Vienna','Fanzineist Vienna Art Book & Zine Fair'],
 [null,'May','JP','Tokyo','TOKIO Art Book Fair'],
 [null,'Jun','CH','Basel','I Never Read'],
 [null,'Jun','DE','Berlin','Miss Read'],
 [null,'Jun','FR','Paris','Paris Ass Book Fair'],
 [null,'Jun','CN','Shanghai','UNFOLD Shanghai'],
 [2,'Jul','CA','Vancouver','Vancouver Art Book Fair'],
 [3,'Jul','CA','Vancouver','Vancouver Art Book Fair'],
 [4,'Jul','CA','Vancouver','Vancouver Art Book Fair'],
 [null,'Jul','FR','Arles','Arles Books Fair'],
 [null,'Jul','NL','Rotterdam','Books Are Bridges Art Book Fest'],
 [null,'Jul','MX','Mexico City','Hardcore Art Book Fair'],
 [null,'Jul','US','San Francisco','SF Art Book Fair'],
 [7,'Aug','AR','Buenos Aires','MIGRA'],
 [8,'Aug','AR','Buenos Aires','MIGRA'],
 [13,'Aug','AR','Buenos Aires','FED Feria de Editores'],
 [14,'Aug','AR','Buenos Aires','FED Feria de Editores'],
 [15,'Aug','AR','Buenos Aires','FED Feria de Editores'],
 [19,'Aug','DE','Berlin','FLYLEAF Book & Zine Festival'],
 [20,'Aug','DE','Berlin','FLYLEAF Book & Zine Festival'],
 [21,'Aug','DE','Berlin','FLYLEAF Book & Zine Festival'],
 [22,'Aug','DE','Berlin','FLYLEAF Book & Zine Festival'],
 [null,'Aug','MO','Macau','Bookery Art Book Fair'],
 [null,'Aug','SG','Singapore','Singapore Art Book Fair'],
 [null,'Aug','CA','Halifax','Halifax Art Book Fair'],
 [3,'Sep','DE','Hamburg','Indiecon'],
 [4,'Sep','DE','Hamburg','Indiecon'],
 [5,'Sep','DE','Hamburg','Indiecon'],
 [17,'Sep','NO','Bergen','Bergen Art Book Fair'],
 [18,'Sep','NO','Bergen','Bergen Art Book Fair'],
 [19,'Sep','NO','Bergen','Bergen Art Book Fair'],
 [null,'Sep','NL','Amsterdam','Dear books,'],
 [null,'Sep','BR','Campinas','Feira SUB'],
 [null,'Sep','DE','Düsseldorf','Between Books'],
 [null,'Sep','MX','Guadalajara','Editable Art Book Fair'],
 [null,'Sep','GB','London','GLUE Book Fair'],
 [null,'Sep','ES','Madrid','Guindazine'],
 [null,'Sep','US','New York','NY Art Book Fair'],
 [null,'Sep','FR','Paris','Made Anywhere'],
 [null,'Sep','ID','Yogyakarta','JABFEST'],
 [18,'Sep','CZ','Prague','GHMP Art Book Fair'],
 [19,'Sep','CZ','Prague','GHMP Art Book Fair'],
 [null,'Sep','PH','Cebu','Cebu Art Book Fair'],
 [null,'Sep','JP','Iga','Waza Waza – Iga Art Book Fair'],
 [1,'Oct','CL','Santiago','Materia Impresa'],
 [2,'Oct','CL','Santiago','Materia Impresa'],
 [3,'Oct','CL','Santiago','Materia Impresa'],
 [6,'Oct','DE','Frankfurt','Frankfurter Buchmesse'],
 [7,'Oct','DE','Frankfurt','Frankfurter Buchmesse'],
 [8,'Oct','DE','Frankfurt','Frankfurter Buchmesse'],
 [9,'Oct','DE','Frankfurt','Frankfurter Buchmesse'],
 [10,'Oct','DE','Frankfurt','Frankfurter Buchmesse'],
 [null,'Oct','KR','Seoul',"Seoul Publisher's Table"],
 [null,'Oct','ES','Barcelona','ArtsLibris Barcelona'],
 [null,'Oct','US','Chicago','Chicago Zine Fest'],
 [null,'Oct','PT','Lisbon','Print Pause Lisboa'],
 [null,'Oct','GB','Liverpool',"Liverpool Artists' Book Fair"],
 [null,'Oct','AU','Melbourne','Same Page'],
 [null,'Oct','FR','Paris','Offprint Paris'],
 [null,'Oct','US','Pittsburgh','Pittsburgh Art Book Fair'],
 [null,'Oct','US','Portland','Portland Zine Symposium'],
 [null,'Oct','US','San Francisco','SF Photobook Fair'],
 [null,'Oct','RO','Timișoara','Sit+Read'],
 [null,'Oct','ES','Valencia','Recreo Valencia'],
 [null,'Oct','GR','Athens','Athens Art Book Fair'],
 [null,'Oct','AT','Vienna','Vienna Art Book Fair'],
 [null,'Nov','NL','Amsterdam','DRUK'],
 [null,'Nov','US','Boston','Boston Art Book Fair'],
 [null,'Nov','US','Chicago','Chicago Art Book Fair'],
 [null,'Nov','DK','Copenhagen','CHART Book & Print Fair'],
 [null,'Nov','IE','Dublin','Dublin Small Press Fair'],
 [null,'Nov','SCO','Edinburgh','Edinburgh Zine Fair'],
 [null,'Nov','ID','Jakarta','Press Print Party'],
 [null,'Nov','MY','Kuala Lumpur','KL Art Book Fair'],
 [null,'Nov','US','Los Angeles','L.A. Zine Fest'],
 [null,'Nov','IT','Milan','SPRINT'],
 [null,'Nov','CA','Montreal','Expozine'],
 [13,'Nov','NO','Oslo','Kunstbok Oslo'],
 [14,'Nov','NO','Oslo','Kunstbok Oslo'],
 [null,'Nov','FR','Paris','Polycopies'],
 [null,'Nov','KR','Seoul','Unlimited Edition'],
 [null,'Nov','CN','Shanghai','Shanghai International Art Book Fair'],
 [null,'Nov','AU','Sydney','Overprint'],
 [null,'Nov','BR','São Paulo','Miolo(s)'],
 [null,'Nov','TW','Taipei','Taipei Art Book Fair'],
 [null,'Nov','CA','Toronto','Prototype'],
 [null,'Nov','CH','Zurich','Volumes'],
 [null,'Nov','SA','Riyadh','PaperBack Art Book Fair'],
 [null,'May','JP','Yokohama','[NEW B&F] Book and Food Fair'],
 [null,'Mar','SCO','Edinburgh','Bookmarks'],
 [null,'Mar','KR','Jeju','Jeju Art Book Fair'],
 [null,'Mar','US','New York','Spitting Image Art Book Fair'],
 [null,'Apr','KR','Seoul','DEAR MY READER Book Fair'],
 [null,'Apr','BR','São Paulo','FLIMIS'],
 [null,'Apr','KR','Jeju','JEJU BOOK FAIL'],
 [null,'Apr','US','New York','Other Islands Book Fair'],
 [null,'Apr','US','Chicago','SAIC Printmedia Art Book & Print Fair'],
 [null,'Apr','IE','Dublin','Tsundoku Art Book Fair'],
 [null,'Apr','US','Burlington','Vermont Art Book Fair'],
 [null,'May','CA','Peterborough','Artspace Book + Zine Festival'],
 [null,'May','CA','Toronto','CONTACT Photobook Fair'],
 [null,'May','US','Ann Arbor','Paper Paper Art Book Fair'],
 [null,'May','BE','Charleroi','Papier Carbone'],
 [null,'May','US','Detroit','Vesper Spring Print and Book Arts Festival'],
 [null,'Jun','US','Reno','Reno Art Book Fair'],
 [null,'Jun','GB','London','SOLD OUT Book Fair'],
 [null,'Jun','CA','Toronto','The Art of the Book Festival'],
 [null,'Aug','MX','Zapopan','Biombo'],
 [null,'Aug','AU','Darwin','Dog-Eared Darwin Print Fair'],
 [null,'Sep','ES','Madrid','Fiebre Photobook Fest'],
 [null,'Sep','US','Portland','New England Art Book Fair'],
 [null,'Sep','US','New York','Secret Selva Art Book Fair'],
 [null,'Oct','US','New York','Available Works'],
 [25,'Sep','US','Northampton','Northampton Print & Book Fair'],
 [null,'Oct','US','New York','Offset Art Book Fair'],
 [null,'Oct','CA','Montreal','Volume MTL'],
 [null,'Nov','AU','Sydney','Head On Photobook & Zine Market'],
 [null,'Nov','TH','Bangkok','printPRINT Art Book Fair'],
 [null,'Nov','KR','Incheon','Unknown Book Festival'],
 [null,'Dec','US','Philadelphia','Book Paper Scissors'],
 [null,'Dec','US','New York','Center for Book Arts Winter Market'],
 [23,'Apr','KR','Suwon','JJOKJI Art Book Market'],
 [24,'Apr','KR','Suwon','JJOKJI Art Book Market'],
 [25,'Apr','KR','Suwon','JJOKJI Art Book Market'],
 [null,'Dec','US','New York','PLAYBACK'],
 [11,'Dec','AR','Buenos Aires','MIGRA'],
 [12,'Dec','AR','Buenos Aires','MIGRA'],
 [null,'Dec','TH','Bangkok','Bangkok Art Book Fair'],
 [null,'Dec','GB','Brighton','Brighton Art Book Fair'],
 [null,'Dec','BE','Brussels','Brussels Ass Book Fair'],
 [null,'Dec','EG','Cairo','Cairo Art Book Fair'],
 [null,'Dec','PE','Lima','Festival Gráfica Unida'],
 [null,'Dec','FR','Marseille','Trafic'],
 [null,'Dec','US','New York','Press Play'],
 [13,'May','ES','Barcelona','Fira Literal'],
 [14,'May','ES','Barcelona','Fira Literal'],
 [15,'May','ES','Barcelona','Fira Literal'],
 [16,'May','ES','Barcelona','Fira Literal'],
 [null,'Aug','MA','Tangier','Tanja Book & Print Fair'],
 [null,'Oct','GB','Manchester','Bound Art Book Fair'],
 [null,'Dec','AE','Sharjah','Focal Point'],
 [null,'Sep','LB','Beirut','Fall for Print'],
 [null,'Nov','SN','Dakar','African Art Book Fair',2028]
];
/* within each month: fairs with dates first, in calendar order; fairs without dates after them */
E.sort((a,b)=>(a[5]||Y)-(b[5]||Y)||MO.indexOf(a[1])-MO.indexOf(b[1])||(a[0]??99)-(b[0]??99));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=(d,m,y=Y)=>new Date(y,MO.indexOf(m),d);
const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const days=x=>Math.round((x-today)/864e5);

/* group consecutive lines of the same fair into one run, for the cover */
const MOL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const R=E.map(([d,m,cc,c,n,y=Y],i)=>({i,d,m,cc,c,n,y,tbc:d==null,t:dt(d??1,m,y),e:d==null?new Date(y,MO.indexOf(m)+1,0):dt(d,m,y)}));
/* a fair's days join one run while they are consecutive, even with other fairs' lines between them in E; a day without the fair starts a new run */
const LAST={};
R.forEach(r=>{const k=r.n+'|'+r.c,p=LAST[k],g=p?(r.t-p.t)/864e5:-1;r.run=!r.tbc&&p&&g>=0&&g<=1?p.run:{a:r.t,b:r.e,n:r.n,c:r.c,cc:r.cc,tbc:r.tbc,m:r.m,y:r.y,first:r};if(!r.tbc){r.run.b=r.t;LAST[k]=r}});
/* each run of consecutive days of a fair becomes one row */
R.forEach(r=>{r.run.days=r.run.days||[];if(!r.tbc)r.run.days.push(r.d)});
const next=R.find(r=>!r.tbc&&r.t>=today)||R.find(r=>r.e>=today);

/* address of a fair's own page: fairs/<slug>/ */
const slug=n=>n.toLowerCase().replace(/ø/g,'o').replace(/ı/g,'i').replace(/ß/g,'ss').replace(/&/g,' and ').normalize('NFD').replace(/[\u0300-\u036f'’.()]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* fairs/<slug>/ is this same site, opened on that fair: <html data-fair="slug" data-root="../../"> */
const HT=typeof document==='undefined'?{}:document.documentElement.dataset;
const ROOT=typeof document==='undefined'?'':new URL(HT.root||'./',document.baseURI).href;
const HOME='Art Book Fair Calendar 2027 – Art Book Fair Database';
const page=n=>ROOT+'fairs/'+slug(n)+'/';
function listHTML(){let html='',prev='';
for(const r of R){
  const same=r.run.first!==r;if(same)continue;
  if(prev&&r.m+r.y!==prev)html+='<li class="gap" aria-hidden="true"></li>';
  prev=r.m+r.y;
  const dTxt=r.tbc?(r.y!==Y?r.y:'—'):r.run.days.join(', '),wTxt=r.tbc?'TBC':(r.run.days.length>1?WD[r.run.a.getDay()]+'–'+WD[r.run.b.getDay()]:WD[r.t.getDay()]);
  const cls=[r.tbc?'tbc':'',same?'same':'',r.e<today?'past':'',next&&r.run===next.run&&r===R.find(x=>x.run===next.run)?'nx':''].join(' ').trim();
  html+='<li tabindex="0" data-i="'+r.i+'" class="'+cls+'"><span class="s dd">'+dTxt+'</span><span class="s">'+esc(r.m)+'</span><span class="s wd">'+wTxt+'</span><span class="f" aria-label="'+esc(CN[r.cc]||r.cc)+'">'+(F[r.cc]||esc(r.cc))+'</span><span class="s">'+esc(r.c)+'</span><a class="s nm" tabindex="-1" draggable="false" href="'+page(r.n)+'">'+esc(r.n)+'</a></li>';
}
return html}
/*END-DATA*/
const list=document.getElementById('list');
list.innerHTML=listHTML();

/* the right page: cover of the fair you point at */
const $=id=>document.getElementById(id);
const fd=x=>WD[x.getDay()]+' '+x.getDate()+' '+MO[x.getMonth()];
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_/';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function scramble(el,fin,delay,dur){
  if(still){el.textContent=fin;return}
  let t0=null;const tok={};el._tok=tok;
  const step=ts=>{if(el._tok!==tok)return;if(t0===null)t0=ts;const p=(ts-t0-delay)/dur;
    if(p<0){requestAnimationFrame(step);return}
    const n=Math.floor(Math.min(1,p)*fin.length);
    el.textContent=fin.slice(0,n)+[...fin.slice(n)].map(c=>c===' '?' ':CH[Math.random()*CH.length|0]).join('');
    if(p<1)requestAnimationFrame(step);else el.textContent=fin};
  requestAnimationFrame(step);
}
const INFO={"Tokyo Art Book Fair": {"a": "Founded in 2009, TOKYO ART BOOK FAIR (TABF) is one of Asia’s largest art book fairs, bringing together independent publishers, artists, designers, and booksellers from around the world. Since 2025, the fair has been held over two weekends, with a different lineup of exhibitors each weekend. Through exhibitor booths, exhibitions, talks, and workshops, TABF celebrates the diverse possibilities of art publishing and creates a space for encounters, dialogue, and exchange among people who make, share, and love books.", "w": "https://tokyoartbookfair.com", "ig": "tokyoartbookfair", "m": "https://www.mot-art-museum.jp/en/guide/access/"}, "Index Art Book Fair": {"a": "For over a decade, IABF has brought together the independent publishing community, creating a space for dialogue and reflection around the creative printed medium. In its upcoming edition, IABF 2027 introduces something new: ZINDEX, a section dedicated to the most agile, urgent, and experimental publications in the editorial ecosystem. This new section, organized in collaboration with Proyectos Públicos, will open its doors just steps away from kurimanzutto, the main venue of the fair.", "w": "https://indexartbookfair.com", "ig": "indexartbookfair", "m": "https://www.google.com/maps/place/kurimanzutto/@19.411393,-99.1901746,17z/data=!3m1!4b1!4m6!3m5!1s0x85d1ff45388d0e03:0x79252fe2e7a96101!8m2!3d19.411393!4d-99.1875997!16s%2Fg%2F11c5rpggv2"}, "Tropic Bound": {"a": "A biennial fair for handmade artists' books, launched in Miami in 2023. The 2027 edition moves to the University of Miami campus in Coral Gables, with over 140 exhibitors.", "w": "https://tropicboundfair.org", "ig": "tropicboundfair"}, "ArtsLibris ARCOmadrid": {"a": "International fair of artists' books, photobooks and self-publishing, set inside the ARCOmadrid contemporary art fair.", "w": "https://artslibris.cat", "ig": "artslibris"}, "It's a Book": {"a": "Independent publishing fair and symposium at the Academy of Fine Arts Leipzig (HGB), held in the same weeks as the Leipzig Book Fair.", "w": "https://itsabook.de", "ig": null}, "LA Art Book Fair": {"a": "Printed Matter's West Coast fair, running since 2013. In 2027 it moves to the Marciano Art Foundation at a smaller scale, with around 150 exhibitors.", "w": "https://printedmatterartbookfairs.org", "ig": "printedmatterinc"}, "Bergen Art Book Fair": {"a": "Scandinavia's main art book and self-publishing festival, organised by Pamflett at Bergen Kunsthall since 2013. Tables are free for exhibitors.", "w": "http://babf.no", "ig": "bergenartbookfair"}, "Milwaukee Zine Fest": {"a": "One of the Midwest's longest-running zine fests, started in 2008, with over a hundred zinesters at Milwaukee's Central Library.", "w": "https://milwaukeezinefest.com", "ig": "milwaukeezinefest"}, "Libros Mutantes": {"a": "Madrid's art book fair at La Casa Encendida, run by a Spanish project on publishing and the visual arts. Over a hundred publishers, plus talks, workshops and live music.", "w": "https://librosmutantes.com", "ig": "librosmutantes"}, "Offprint London": {"a": "Fair for independent and experimental publishers in art, architecture, design and visual culture, produced by LUMA Arles.", "w": "https://www.offprint.org", "ig": "offprint_projects"}, "Melbourne Art Book Fair": {"a": "Presented by the National Gallery of Victoria since 2015 as part of Melbourne Design Week, with a stallholder fair in the NGV Great Hall.", "w": "https://artbookfair.melbourne", "ig": null}, "ArtsLibris ARCOlisboa": {"a": "The Lisbon edition of ArtsLibris, the fair of artists' books, photobooks and self-publishing, held within ARCOlisboa.", "w": "https://artslibris.cat", "ig": "artslibris"}, "Seattle Art Book Fair": {"a": "The Seattle Art Book Fair is a free annual festival founded in 2023 that celebrates independent publishing, book design, and artist books.", "w": "https://www.seattleartbookfair.org", "ig": null}, "border_less Artbook Days": {"a": "Established in 2019, border_less ARTBOOK DAYS is a dynamic platform dedicated to celebrating and advancing the fields of art publishing and art book-making. Organized annually, the event brings together a curated selection of artists, galleries, initiatives, and institutions that work with texts and publish their work in innovative ways. This event not only provides a showcase for artist-led publications but also serves as a vibrant meeting ground for artists, art professionals, print houses, and the public alike. Through changing venues, talk program, workshops and intimate exchanges, border_less ARTBOOK DAYS continues to be a pivotal space for discovering the breadth of contemporary art publishing and nurturing meaningful connections within this evolving field.", "w": "https://www.border-l-e-s-s.com/art-book-days", "ig": null, "m": "https://share.google/qqTsWrvIouVippMGR"}, "Fanzineist Vienna Art Book & Zine Fair": {"a": "Fanzineist Vienna Art Book & Zine Fair is an annual independent publishing event that takes place in Vienna, Austria. It is focused on showcasing self-published publications and independent works in the fields of art, design, literature, culture and more. The fair provides a platform for artists, writers, publishers, galleries, institutions and bookshops to present and sell their works to a wider audience, as well as to network and connect with others in the scene. Every year, Fanzineist Vienna brings together more than 185 artists and publishers from over 40 different countries, creating an international meeting point for independent publishing and creative exchange. Fanzineist Vienna features a variety of exhibitions, workshops, concerts and talks, as well as a range of vendors selling books, zines, prints and other items. The event is open to the public and provides a space for people to explore the world of independent publishing and discover new artists and writers.", "w": "https://www.fanzineist.com", "ig": "fanzineistvienna", "m": "https://www.google.com/maps/search/?api=1&query=Semperdepot%2C%20Leh%C3%A1rgasse%206-8%2C%201060%20Wien%2C%20Austria"}, "Paris Ass Book Fair": {"a": "A queer fair for alternative publishing and counter-cultures, held at the Palais de Tokyo.", "w": "https://parisassbookfair.fr", "ig": null}, "Miss Read": {"a": "Berlin's art book fair and festival, founded in 2009 and one of the largest in Europe, with talks, launches and workshops around it.", "w": "https://missread.com", "ig": "missreadberlin"}, "I Never Read": {"a": "Basel's art book fair during Art Basel week, with around a hundred exhibitors and a radio programme of talks, readings and music.", "w": "https://ineverread.com", "ig": "ineverreadartbookfairbasel"}, "SF Art Book Fair": {"a": "Presented by Minnesota Street Project Foundation since 2016, gathering around 160 independent publishers from around the world.", "w": "https://sfartbookfair.com", "ig": null}, "Hardcore Art Book Fair": {"a": "Mexico City fair organised by Can Can Press at LagoAlgo in Chapultepec park, built on the idea that publishing is a radical act.", "w": null, "ig": "hardcore.artbookfair"}, "NY Art Book Fair": {"a": "Printed Matter's flagship fair, launched in 2006 and the reference event for artists' books, catalogues and zines, at MoMA PS1.", "w": "https://printedmatterartbookfairs.org", "ig": "printedmatterinc"}, "Indiecon": {"a": "Indiecon is a three-day publishing festival based in Hamburg, Germany. It brings together the creators of independent publications from all over the world.", "w": "https://www.indiecon-festival.com/", "ig": "indiemags", "m": "https://share.google/voKulAdawLPih2ouw"}, "Between Books": {"a": "Art book fair at Kunsthalle Düsseldorf, with around ninety independent publishers, collectives and zine makers.", "w": "https://www.kunsthalle-duesseldorf.de/en/exhibitions/betweenbooks2026/", "ig": null}, "GLUE Book Fair": {"a": "Independent book fair at the ICA in London.", "w": "https://www.ica.art/glue-2026", "ig": null}, "Dear books,": {"a": "A new Amsterdam art book fair, launched in 2026 inside UNFAIR at the Gashouder, with fifty independent publishers and bookmakers.", "w": "https://unfair.nl/dearbooks/", "ig": null}, "Athens Art Book Fair": {"a": "Artist-run fair for artists' publications and experimental print, founded in 2019 by Margarita Athanasiou and Michalis Pichler.", "w": "https://athensartbookfair.gr", "ig": "athensartbookfair"}, "Frankfurter Buchmesse": {"a": "The world's largest trade fair for the publishing industry. Not an art book fair, but where rights and distribution deals happen.", "w": "https://www.buchmesse.de/en", "ig": null}, "Vienna Art Book Fair": {"a": "Fair for artists' books and independent publishing, organised by Das Kunstbuch at the University of Applied Arts Vienna.", "w": "https://www.viennaartbookfair.com", "ig": "viennaartbookfair"}, "Offprint Paris": {"a": "The Paris edition of Offprint, at Césure, for independent and experimental publishers in art, design and the humanities.", "w": "https://www.offprint.org", "ig": "offprint_projects"}, "ArtsLibris Barcelona": {"a": "Barcelona's international fair of contemporary editions and artists' books, held at MACBA since 2010.", "w": "https://artslibris.cat", "ig": "artslibris"}, "Singapore Art Book Fair": {"a": "Southeast Asia's first contemporary art book and zine fair, organised by Thing Books since 2013.", "w": "https://singaporeartbookfair.org", "ig": "singaporeartbookfair"}, "Edinburgh Zine Fair": {"a": "Zine fair run by Typewronger Books, a bookshop in Leith, for zine makers, small presses and self-publishers.", "w": "https://www.edinburghzinefair.com", "ig": "edinburghzinefair"}, "Unlimited Edition": {"a": "Korea's largest independent publishing and art book fair, co-hosted by the Seoul Museum of Art and the bookshop Your-Mind since 2009.", "w": "https://unlimited-edition.org", "ig": "unlimited_edition_seoul"}, "Miolo(s)": {"a": "One of Brazil's main independent publishing fairs, produced by Lote 42 with the Mário de Andrade Library in São Paulo since 2014. Free for exhibitors and visitors.", "w": "https://www.feiramiolos.com.br", "ig": "feiramiolos"}, "Taipei Art Book Fair": {"a": "Taipei's art book fair, known locally as 草率季, held every autumn.", "w": "https://taipeiartbookfair.com", "ig": "taipeiartbookfair"}, "Volumes": {"a": "Zurich's art publishing days for zines and art books, from local and international independent publishers.", "w": "https://www.volumeszurich.ch", "ig": null}, "Prototype": {"a": "A Toronto arts publishing assembly by Critical Distance, with an art book market and a symposium.", "w": "https://criticaldistance.ca", "ig": "critical.distance"}, "DRUK": {"a": "Annual art book fair at Paradiso in Amsterdam, for independent Dutch art and design publishers.", "w": "https://www.paradiso.nl/en/landing/druk/1403595", "ig": null}, "Kunstbok Oslo": {"a": "Kunstbok Oslo takes place at the National Library and presents independent publishers, artists' and art books, zines, artist literature and publications that don't fit any box. Open call in March, deadline May 10.", "w": "https://kunstbokoslo.no", "ig": "kunstbokoslo", "m": "https://maps.app.goo.gl/8kQsDLxcbbVRKPyH6"}, "Staple + Stitch": {"a": "Chicago fair for art books and prints, with over 65 vendors from across the US: arts publishers, small presses, book artists, zine makers and printmakers.", "w": null, "ig": "stapleandstitchfair"}, "Bangkok Art Book Fair": {"a": "Founded in 2017 by STUDIO150 and Bangkok CityCity Gallery, with recent editions at the Bangkok Art and Culture Centre.", "w": "https://www.bangkokartbookfair.info", "ig": "bkkabf"}, "Cairo Art Book Fair": {"a": "Founded by Nour El Safoury and Marwa Benhalim. It travels to art book fairs abroad to show publications from Egypt and the region, and holds its own edition in Cairo every December.", "w": "https://cairoartbookfair.com", "ig": "cairoartbookfair"}, "Capital Art Book Fair": {"a": "The Capital Art Book Fair is an annual event organized by Phil Hutinet with East City Art, DC’s publication of record, as the presenting sponsor. The Capital Art Book Fair brings together publishers, artists, collectors, and art enthusiasts to showcase and celebrate the world of art books. It serves as a platform for artists, publishers, and independent bookmakers to exhibit and sell art-related publications, which can include artist monographs, exhibition catalogs, zines, photography books, graphic novels, and other forms of printed material which double as fine art. Featuring a diverse range of exhibitors, including established publishing houses, independent publishers, art institutions, galleries and individual artists, the fair takes place in Eastern Market’s North Hall in the heart of DC’s Capitol Hill neighborhood.", "w": "https://artbookfair.eastcityart.com/", "ig": "eastcityart", "m": "https://www.google.com/maps/search/?api=1&query=Eastern%20Market%20North%20Hall%2C%20Washington%2C%20DC"}, "Cape Town Print Fair": {"a": "Launched in 2026, a three-day fair of prints, zines and artists' books in central Cape Town, with over fifty exhibitors and zine workshops.", "w": null, "ig": "capetownprintfair"}, "HKAC Photo Book Fair": {"a": "Photobook and zine fair at the Hong Kong Arts Centre, held in dialogue with the Collect Hong Kong art fair.", "w": "https://www.hkac.org.hk/en/calendar_detail/?u=photobookfair2026", "ig": null}, "Fuori Libro": {"a": "Fuori Libro is an event that weaves together illustration, comics, independent publishing, and self-publishing. Over three days, it brings together those who work in publishing and those who support it, featuring a market, presentations, exhibitions, music, and workshops. The festival aims to create an accessible cultural space and an active community. For those eager to discover something new. For those who remain curious. For those who create outside the box. For those who publish without asking for permission. For those who turn imagery into a political act.", "w": "https://sites.google.com/view/fuorilibro/home", "ig": "fuorilibro", "m": "https://www.google.com/maps/search/?api=1&query=L%C3%A0bas%2C%20Bologna"}, "Vancouver Art Book Fair": {"a": "Canada's oldest and largest art book fair, at the Roundhouse in Vancouver, with over a hundred artists, galleries and publishers and a public symposium.", "w": "https://vancouverartbookfair.com", "ig": null}, "Printa-feira": {"a": "São Paulo fair of independent graphic production, created by Lote 42 with Sala Tatuí, held at Sesc 24 de Maio with talks and workshops.", "w": null, "ig": null}, "Fukuoka Art Book Fair": {"a": "The 4th edition of Pages | Fukuoka Art Book Fair will take place from May 28 (Fri) to May 30 (Sun), 2027, at Dazaifu Tenmangu. The fair will bring together publishers, galleries, designers, and artists from Japan and around the world who create art books and zines. There will also be exhibitions and events throughout the three days. We hope the fair will be a place to discover new talents and art books, make new connections, and help art publishing culture and its diverse communities grow. Alongside the fair, we will also present “Friends,” a program in collaboration with local bookstores, galleries, shops, and restaurants. Through this program, we hope visitors will enjoy exploring not only art books, but also the art, culture, music, and food that make Fukuoka and its surrounding areas so special.", "w": "https://fukuokaartbookfair.com/en/", "ig": "fukuokaartbookfair", "m": "https://maps.app.goo.gl/rT2Ve85nkyXJCPMYA"}, "FED Feria de Editores": {"a": "Buenos Aires fair of independent publishers, with over 330 houses from Latin America and Spain. Moves to the Centro de Convenciones in 2027.", "w": "https://feriadeeditores.com.ar/", "ig": "feriadeeditores"}, "Bookery Art Book Fair": {"a": "Art book fair in Macau.", "w": null, "ig": "bookeryfair"}, "Halifax Art Book Fair": {"a": "Art book fair in Halifax, Nova Scotia, for artists' books, zines and small presses.", "w": null, "ig": "halifaxartbookfair"}, "Seoul Publisher's Table": {"a": "International art book fair in Seoul, held at the National Library of Korea, gathering small presses, designers and zine makers.", "w": null, "ig": "spt_artbookfair"}, "Made Anywhere": {"a": "Independent publishing fair at Fondation Fiminco in Romainville, on the edge of Paris.", "w": null, "ig": "madeanywhere.fr"}, "Guindazine": {"a": "Madrid fair for fanzines, self-publishing and graphic art.", "w": null, "ig": "guindazine"}, "Editable Art Book Fair": {"a": "Art book fair in Guadalajara for independent publishers, artists' books and zines.", "w": null, "ig": "editablemexico"}, "Feira SUB": {"a": "Fair of printed art and independent publications at the municipal library of Campinas, with over 90 publishers, collectives and artists.", "w": null, "ig": null}, "Recreo Valencia": {"a": "Art book fair in Valencia for independent publishing, illustration and graphic art.", "w": null, "ig": null}, "Sit+Read": {"a": "Artbook and zine fair in Timișoara, Romania.", "w": "https://sitandread.ro", "ig": "sitandreadartbookfair"}, "Print Pause Lisboa": {"a": "Lisbon fair for art books, zines and independent publishing.", "w": null, "ig": null}, "Liverpool Artists' Book Fair": {"a": "Fair for artists' books and small presses in Liverpool.", "w": "https://liverpoolbookart.com/", "ig": null}, "SF Photobook Fair": {"a": "Photobook fair in San Francisco for publishers, photographers and booksellers.", "w": null, "ig": null}, "Portland Zine Symposium": {"a": "Since 2001, the Portland Zine Symposium is a yearly free zine festival based out of Portland, Oregon.", "w": "https://www.portlandzinesymposium.org", "ig": "pdx_zines"}, "Same Page": {"a": "Melbourne art book fair organised by Gertrude Contemporary and Perimeter Books.", "w": null, "ig": null}, "Chicago Zine Fest": {"a": "Chicago's zine fest, running since 2010, for independent publishers from the city, the Midwest and beyond.", "w": "https://chicagozinefest.org", "ig": "chicagozinefest"}, "Pittsburgh Art Book Fair": {"a": "Art book fair at the Carnegie Museum of Art in Pittsburgh, for artists' books, zines and small presses.", "w": null, "ig": "pghartbookfair"}, "Chicago Art Book Fair": {"a": "Founded in 2017 by Alex Valentine and Aay Preston-Myint of No Coast, a showcase of arts publishers, small presses, comics artists, zinemakers and printmakers.", "w": null, "ig": null}, "Boston Art Book Fair": {"a": "Art book fair in Boston for artists' books, zines and independent publishers.", "w": null, "ig": null}, "Press Print Party": {"a": "Jakarta's art book fair for everything printed: independent publishing, zines and print.", "w": null, "ig": "press.print.party"}, "KL Art Book Fair": {"a": "Kuala Lumpur Art Book Fair, for independent publishers, artists' books and zines from Malaysia and the region.", "w": null, "ig": "klartbookfair"}, "Overprint": {"a": "Art book fair held in Sydney, with a Melbourne edition in April 2027.", "w": "https://www.overprintabf.com.au/", "ig": "overprintartbookfair"}, "Shanghai International Art Book Fair": {"a": "Shanghai fair for imported and international art books, part of the city's Art Trade Week. The 2026 edition was held on the Bund.", "w": null, "ig": null}, "SPRINT": {"a": "Milan's independent publishers and artists' books salon, artist-led and non-profit since 2013. Tables are free for selected exhibitors, with over 230 publishers from 35 countries in 2026.", "w": "https://sprintmilano.org", "ig": "sprintmilano"}, "CHART Book & Print Fair": {"a": "The book and print fair of CHART, at Kunsthal Charlottenborg in Copenhagen, held as a standalone event since 2025.", "w": "https://chartartfair.com/about-chart-book-fair", "ig": null}, "African Art Book Fair": {"a": "Founded in 2014 by curator Pascale Obolo of the “afrikadaa” collective, the African Art Book Fair is an international platform dedicated to independent publishing and artistic practices from the Global South, Africa, and its diasporas. Conceived as an “anti-art book fair,” it brings together independent publishers, artists, writers, researchers, and independent initiatives through a program of book presentations, exhibitions, lectures, and workshops (artists’ books, zines, records, etc.). Next edition: November 2028, during the Dakar Biennale.", "w": "https://africanartbookfair.com/", "ig": "africanartbookfair"}, "L.A. Zine Fest": {"a": "Los Angeles zine fest for zine makers, small presses and comics artists.", "w": "https://lazinefest.com", "ig": "lazinefest"}, "Expozine": {"a": "Montreal's small press, comics and zine fair, one of the largest in Canada.", "w": "https://expozine.ca", "ig": "arcmtl"}, "Dublin Small Press Fair": {"a": "Fair for small presses, zines and independent publishers in Dublin.", "w": null, "ig": null}, "Polycopies": {"a": "Photobook fair on a boat on the Seine, held during Paris Photo week.", "w": null, "ig": "polycopies"}, "Brussels Ass Book Fair": {"a": "Fair for artists' books, books about art and publications of all kinds, held at Kanal–Centre Pompidou in Brussels.", "w": null, "ig": "brussels.assbookfair"}, "Trafic": {"a": "Independent publishing fair in Marseille, held at the Frac Sud.", "w": null, "ig": "traficmarseille"}, "Brighton Art Book Fair": {"a": "Brighton Art Book Fair showcases artists’ books, photo books, and zines. We show independently-made books and self-published works from local and international artists. Our fair takes place each year on the first weekend in December at Phoenix Art Space in Brighton and Hove.", "w": "https://www.brightonartbookfair.org", "ig": "brightonartbookfair", "m": "https://www.google.com/maps/search/10-14+Waterloo+Pl+Brighton+BN2+9NB+England"}, "Press Play": {"a": "Brooklyn fair for zines, art books and independent publishing.", "w": null, "ig": null}, "Festival Gráfica Unida": {"a": "Lima festival of graphic art, prints and independent publications.", "w": null, "ig": null}, "TOKIO Art Book Fair": {"a": "An invitation-only fair organised by Tokyo Art Book Fair at the Shiba Park Hotel. Each host exhibitor invites two guests, so the line-up grows through the scene's own networks.", "w": null, "ig": null}, "UNFOLD Shanghai": {"a": "Shanghai edition of UNFOLD, the art book fair run by Bananafish Books, which also holds editions in Shenzhen, Macau and Tokyo.", "w": null, "ig": "shanghaiartbookfair"}, "PaperBack Art Book Fair": {"a": "Art book fair in Riyadh's JAX District, organised by the Diriyah Biennale Foundation.", "w": null, "ig": "paperback_sa"}, "JABFEST": {"a": "Jogja Art Books Fest, a two-week festival of art books and independent publishing in Yogyakarta.", "w": null, "ig": "jogja.artbooks.fest"}, "GHMP Art Book Fair": {"a": "Prague's art book fair, run by the Prague City Gallery. Artists, readers and publishers meet over two days at Troja Château, with free entry.", "ig": "ghmp_artbookfair"}, "Cebu Art Book Fair": {"a": "An art book fair in Cebu, in the Philippines, now past its fourth edition. A one-day fair followed by a pre-fair and poster show.", "ig": "cebuabf"}, "Xtraterrestrial Zine Fair": {"a": "As a group, we want the fair to challenge the terrestrial disposition towards hierarchical infrastructures in post-digital networks, and to facilitate critical discourse on technological developments within modern (digital) culture(s). In our individual and collective practices, we frequently experiment with the tools and infrastructures tied to the technologies we engage with—DIY-style—leading to collective ways of organizing, making, reflecting.", "w": "https://xtraterrestrial.space/", "ig": "xtraterrestrialzinefair", "m": "https://maps.app.goo.gl/TzhDA2Nb5s9KCCWo8"}, "Multiple Formats": {"a": "Multiple Formats is an annual art book fair held at Boston University, with a particular emphasis on graphic design, artist book publishing, and publishing as a pedagogical practice. Free and open to the public, the fair brings together artists, designers, independent publishers, educators, students, and collectives.", "w": "https://multipleformats.cargo.site/", "ig": "multipleformats", "m": "https://maps.app.goo.gl/J11B2WBkzKEPGghn6"}, "MIGRA": {"a": "MIGRA is the Buenos Aires fair of publications and printed art. Its aim is to migrate towards communities, encouraging and being a space for exchange, production and representation, with a fresh, educational, aesthetic and contemporary perspective on the sector. It also hosts talks, readings, screenings and presentations with artists and publishing projects from different cities and countries.", "w": "https://migramigra.com", "ig": "migramigra"}, "Kyoto Art Book Fair": {"a": "Kyoto's first large-scale art book fair, at the Kyoto City KYOCERA Museum of Art, with around 200 exhibitors from Japan and abroad. Organised by a committee that includes the team behind Tokyo Art Book Fair.", "w": "https://kyotoartbookfair.com/", "ig": null}, "Books Are Bridges Art Book Fest": {"a": "Art book fest organised by PrintRoom in Rotterdam. The 2026 edition gathered over 30 local and international artist publishers at the SNV community garden; the 6th edition is planned for July 2027.", "w": "https://printroom.org", "ig": "printroom_rtm"}, "Osaka Art Book Fair": {"a": "A new fair for art books and zines at the Osaka City Central Public Hall, with around 150 exhibitors from Japan and abroad, plus talks, workshops, exhibitions, film and performance. The first edition is in May 2027.", "w": "https://osakaartbookfair.com/", "ig": "osakaartbookfair"}, "Arles Books Fair": {"a": "International photobook fair in the opening week of the Rencontres d'Arles, organised by France PhotoBook. The 2026 edition gathered 83 publishers from around 20 countries.", "w": "https://francephotobook.fr/en/arles-books-fair-2026/", "ig": "france_photobook"}, "bring your own book fair": {"a": "bring your own book is a collective that started in 2021. Together we organise events, workshops and book fairs around publishing and printed matter. The act of publishing is central to our process, guiding our work and forming the core of all we produce. We have previously collaborated with institutions and platforms like bookboi*, HfG Karlsruhe, abC – Art Book in China, W139, Covercrop, Stedelijk Museum Amsterdam, the Outline platform, Warehouse Amsterdam, Interlude, Snacks Amsterdam, and ENTER ENTER among others. We also run an imprint under the name Ryder Books. Currently, bring your own book is run by Susu Lee, Augustinas Milkus, Jordi de Vetten & Lies Kelder.", "w": "https://www.byobfair.org", "ig": "byobfair", "m": "https://www.google.com/maps/search/?api=1&query=Stedelijk%20Museum%20Amsterdam"}, "Ghent Art Book Fair": {"a": "Ghent Art Book Fair (A project by 019) celebrates independent publishing in all its forms. Kunsthal Gent transforms into a meeting point for national and international publishers, artists, and book enthusiasts. The fair provides a platform for both established publishers and emerging makers. The focus is on the book as an artistic object: ranging from carefully designed art books and zines to experimental magazines and limited editions. The fair operates with a Pay What You Can system for publishers.", "w": "https://019.gent/", "ig": "ghentartbookfair", "m": "https://www.google.com/maps/search/?api=1&query=Kunsthal%20Gent%2C%20Ghent"}, "Portland Small Press & Art Book Fair": {"a": "The Portland Small Press & Art Book Fair, hosted by Pacific Northwest College of Art is a print-forward celebration of independent publishing, highlighting risograph books, photo zines, small edition art books, and experimental printed matter.", "w": "https://www.eventbrite.com/e/portland-small-press-art-book-fair-2027-tickets-2006082156733", "ig": "ccac_pnca", "m": "https://maps.app.goo.gl/Xqvr68XN78njNQMc6"}, "FLYLEAF Book & Zine Festival": {"a": "FLYLEAF brings together small scale publishers for conversation and connection through our unique format that includes 3 small locations within walking distance of one another in Berlin-Neukölln.", "w": "https://flyleaf-festival.org/", "ig": "flyleafbookandzinefestival", "m": "https://www.google.com/maps/place/WIRWIR/@52.4805865,13.4425108,17z/data=!3m2!4b1!5s0x47a84fa71d174729:0xc063624b6e7f44d4!4m6!3m5!1s0x47a84f9ec6f34f63:0xef094342a6946b1f!8m2!3d52.4805865!4d13.4450911!16s%2Fg%2F11qh44c_zy"}, "Materia Impresa": {"a": "Materia Impresa is an open international event dedicated to printed art, independent publishing, artist books, and book design in Santiago, Chile, bringing together nearly 100 publishing projects, studios, collectives, and graphic artists from Chile and abroad. The event is organized by SE IMPRIME publishing project in collaboration with the Museo de Arte Contemporáneo.", "w": "https://www.materiaimpresa.art", "ig": "materiaimpresa", "m": "https://www.google.com/maps/search/?api=1&query=Museo%20de%20Arte%20Contempor%C3%A1neo%2C%20Ismael%20Vald%C3%A9s%20Vergara%20506%2C%20Santiago%2C%20Chile"}, "Delícia Impressa": {"a": "Delícia is a celebration of print that brings together dozens of print makers from Brazil and Latin America twice a year in Rio de Janeiro. The programme includes live music and DJs, exhibitions, workshops, performances and talks.", "w": null, "ig": "deliciaimpressa"}, "RISD Unbound Art Book Fair": {"a": "One-day fair at the Rhode Island School of Design's Fleet Library in Providence, running since 2017. Students, local artists and publishers from the region show artists' books, zines and experimental print. Free entry.", "w": "https://unbound.risd.edu/", "ig": "risd.unbound", "m": "https://www.google.com/maps/search/?api=1&query=Fleet%20Library%20at%20RISD%2C%2015%20Westminster%20Street%2C%20Providence"}, "Waza Waza – Iga Art Book Fair": {"a": "A fair for artists' books, zines and independent publishing in Iga, Mie, launched in 2026 at Sukodo, a former samurai school from 1821. The first edition had 38 exhibitors. Free entry.", "w": "https://wazawaza-artbookfair.com/", "ig": "wazawaza_artbookfair"}, "[NEW B&F] Book and Food Fair": {"a": "[NEW B&F] Book and Food Fair is an art book fair organized by Art Center NEW, an art and cultural space located in Yokohama, Japan. Bringing together independent publishers, artists, bookstores, and food vendors, the fair creates a space for people to encounter books, zines, and various forms of self-publishing while sharing food and conversations. Through books and food, we hope to encourage new encounters and connections among people from different backgrounds and creative communities.", "w": "https://artcenter-new.jp/", "ig": "artcenter_new", "m": "https://artcenter-new.jp/access/"}, "Bookmarks": {"a": "A one-day artists' book event at Edinburgh College of Art. The last edition was in March 2026.", "m": "https://www.google.com/maps/search/?api=1&query=Edinburgh%20College%20of%20Art%2C%20Edinburgh"}, "Jeju Art Book Fair": {"a": "An art book fair on Jeju island, South Korea. The last edition was in March 2026.", "ig": "jejuartbookfair2026"}, "Spitting Image Art Book Fair": {"a": "An art book fair in New York. The last edition we found was in March 2025.", "ig": "spittingimageartbookfair"}, "DEAR MY READER Book Fair": {"a": "A book fair in Seoul. The last edition ran for over a week in April 2026.", "ig": "dearmyreader.bookfair"}, "FLIMIS": {"a": "The book fair of MIS, São Paulo's Museum of Image and Sound, curated by the publisher Lote 42. It focuses on books close to photography, film, illustration and sound. First edition in April 2026, with 75 exhibitors.", "w": "https://mis-sp.org.br", "ig": "lote42", "m": "https://www.google.com/maps/search/?api=1&query=MIS%20Museu%20da%20Imagem%20e%20do%20Som%2C%20S%C3%A3o%20Paulo"}, "JEJU BOOK FAIL": {"a": "An independent book fair on Jeju island, South Korea, backed by local cafés, shops and individual sponsors. The last edition was in April 2026.", "w": "https://jejubookfail.com", "ig": "jejubookfail"}, "Other Islands Book Fair": {"a": "A free fair for independent publishing run by Pratt's graduate communications design department in Brooklyn, with local publishers, designers, artists and community groups. The 2026 edition was at the Pfizer Building.", "w": "https://designfuture.space/events/otherislands/", "ig": "prattgradcomd", "m": "https://www.google.com/maps/search/?api=1&query=Pfizer%20Building%2C%20630%20Flushing%20Avenue%2C%20Brooklyn"}, "SAIC Printmedia Art Book & Print Fair": {"a": "An art book and print fair by the Printmedia department of the School of the Art Institute of Chicago. The last edition we found was in April 2025.", "ig": "saicprint", "m": "https://www.google.com/maps/search/?api=1&query=School%20of%20the%20Art%20Institute%20of%20Chicago"}, "Tsundoku Art Book Fair": {"a": "An art book fair in Dublin organised by PhotoIreland. The 2026 edition was held at the International Centre for the Image.", "w": "https://tsundoku.ie", "ig": "photoireland", "m": "https://www.google.com/maps/search/?api=1&query=International%20Centre%20for%20the%20Image%2C%20Dublin"}, "Vermont Art Book Fair": {"a": "An art book fair in Burlington, Vermont. The 2026 edition took place over two days in April at the Karma Birdhouse.", "w": "https://vermontartbookfair.com", "ig": "vermontartbookfair", "m": "https://www.google.com/maps/search/?api=1&query=Karma%20Birdhouse%2C%20Burlington%2C%20Vermont"}, "Artspace Book + Zine Festival": {"a": "A book and zine festival run by Artspace, in Peterborough, Ontario. The last edition was in May 2026.", "w": "https://artspaceptbo.ca", "ig": "artspaceptbo", "m": "https://www.google.com/maps/search/?api=1&query=Artspace%2C%20Peterborough%2C%20Ontario"}, "CONTACT Photobook Fair": {"a": "The photobook fair of the CONTACT Photography Festival, which fills Toronto every May. The fifth edition, in 2026, was at Stephen Bulger Gallery.", "w": "https://contactphoto.com", "ig": "contactphoto"}, "Paper Paper Art Book Fair": {"a": "An art book fair in Ann Arbor, Michigan, organised by Hannah Burr. The 2026 edition was at the CLUSTER Museum.", "ig": "paperpaperartbookfair", "m": "https://www.google.com/maps/search/?api=1&query=CLUSTER%20Museum%2C%20Ann%20Arbor"}, "Papier Carbone": {"a": "A festival of printed images in Charleroi, started in 2016 and run by the association Copie Carbone. Its fair gathers zines, posters, artists' books and small press at BPS22, alongside exhibitions, talks and workshops. Free entry.", "w": "https://papiercarbone.be", "ig": "papiercarbonecharleroi", "m": "https://www.google.com/maps/search/?api=1&query=BPS22%2C%20Charleroi"}, "Vesper Spring Print and Book Arts Festival": {"a": "A spring festival of print and book arts by Vesper Books & Wine, in Detroit. The last edition we found was in May 2025.", "ig": "vesperbooksandwine", "m": "https://www.google.com/maps/search/?api=1&query=Vesper%20Books%20and%20Wine%2C%20Detroit"}, "Reno Art Book Fair": {"a": "An art book fair in Reno, Nevada. The first edition took place in June 2026 at Reno Public Market.", "w": "https://www.renoartbookfair.com", "ig": "renoartbookfair", "m": "https://www.google.com/maps/search/?api=1&query=Reno%20Public%20Market%2C%20Reno"}, "SOLD OUT Book Fair": {"a": "A book fair in London by SOLD OUT Publishing. The last edition we found was in June 2025.", "ig": "soldout_publishing"}, "The Art of the Book Festival": {"a": "A festival about the art of the book in Toronto, organised by Work Book. The 2026 edition was held in June at the Tranzac Club.", "w": "https://artofthebookfestival.com", "ig": "artofthebookfestival", "m": "https://www.google.com/maps/search/?api=1&query=Tranzac%20Club%2C%20Toronto"}, "Biombo": {"a": "The yearly fair of independent publications and illustration at MAZ, the Museo de Arte de Zapopan. Besides the book tables there are talks, workshops, drawing sessions and music. The ninth edition was in August 2026.", "w": "https://maz.zapopan.gob.mx/biombo/", "ig": "mazmuseo", "m": "https://www.google.com/maps/search/?api=1&query=MAZ%20Museo%20de%20Arte%20de%20Zapopan"}, "Dog-Eared Darwin Print Fair": {"a": "A print and book fair in Darwin, in Australia's Northern Territory. The first edition took place in August 2026.", "w": "https://dog-eared-darwin.com.au", "ig": "dogeareddarwin"}, "Fiebre Photobook Fest": {"a": "Spain's first festival devoted to photobooks, born in Madrid. Its BookMarket brings together publishers, distributors, bookshops and self-publishers, with exhibitions, talks and workshops around it. The 2026 edition was at La Casa Encendida.", "w": "https://fiebrephotobook.com", "ig": "fiebrephotobook", "m": "https://www.google.com/maps/search/?api=1&query=La%20Casa%20Encendida%2C%20Madrid"}, "New England Art Book Fair": {"a": "An art book fair in Portland, Maine, hosted by the arts organisation SPACE. The last edition was in September 2026.", "w": "https://space538.org", "ig": "newenglandartbookfair", "m": "https://www.google.com/maps/search/?api=1&query=SPACE%2C%20538%20Congress%20Street%2C%20Portland%2C%20Maine"}, "Secret Selva Art Book Fair": {"a": "An art book fair in Brooklyn by the print studio Secret Riso Club. The last edition we found was in September 2025.", "ig": "secret_riso_club"}, "Available Works": {"a": "A book fair in New York by Something Special Studios. The fifth edition took place in October 2025.", "ig": "somethingspecialstudios"}, "Northampton Print & Book Fair": {"a": "A free, volunteer-run fair in western Massachusetts, going since 2015. For one day a year, artists and publishers from the area show publications, prints and multiples.", "w": "https://www.northamptonprintandbookfair.net", "ig": "nohopbf", "m": "https://www.google.com/maps/search/?api=1&query=33%20Hawley%20Street%2C%20Northampton%2C%20Massachusetts"}, "Offset Art Book Fair": {"a": "An art book fair by the Communication Design programme at Parsons, with Draw Down Books. The third edition was in October 2026.", "w": "https://parsons.github.io/offset/", "ig": "parsons_cd", "m": "https://www.google.com/maps/search/?api=1&query=Parsons%20School%20of%20Design%2C%20New%20York"}, "Volume MTL": {"a": "Montreal's bilingual art book fair, developed by ARCMTL since 2015. Every year it connects artists, publishers and readers in French and English.", "w": "https://volumemtl.art", "ig": "volumemtl"}, "Head On Photobook & Zine Market": {"a": "A one-day photobook and zine market at Bondi Pavilion, part of the opening weekend of the Head On Photo Festival. Publishers, bookshops and independent makers sell directly to visitors.", "w": "https://headon.org.au/photobook-zine-market", "ig": "headonphotofest", "m": "https://www.google.com/maps/search/?api=1&query=Bondi%20Pavilion%2C%20Sydney"}, "printPRINT Art Book Fair": {"a": "An art book fair in Bangkok. The third edition took place in November 2026 at GalileOasis.", "ig": "printprint.bkk", "m": "https://www.google.com/maps/search/?api=1&query=GalileOasis%2C%20Bangkok"}, "Unknown Book Festival": {"a": "A book festival in Incheon, South Korea. The last edition we found was in November 2025.", "ig": "unknownbookfestival"}, "Book Paper Scissors": {"a": "A December book arts fair by the Philadelphia Center for the Book, together with the Free Library of Philadelphia.", "w": "https://www.philadelphiacenterforthebook.org", "ig": "philadelphiacenterforthebook", "m": "https://www.google.com/maps/search/?api=1&query=Parkway%20Central%20Library%2C%20Philadelphia"}, "Center for Book Arts Winter Market": {"a": "The holiday market of the Center for Book Arts in New York. Its artists, members and teachers sell artists' books, chapbooks, broadsides, decorative papers and zines. Free entry.", "w": "https://centerforbookarts.org/calendar/winter-market", "ig": "centerforbookarts", "m": "https://www.google.com/maps/search/?api=1&query=Center%20for%20Book%20Arts%2C%2028%20West%2027th%20Street%2C%20New%20York"}, "JJOKJI Art Book Market": {"a": "JJOKJI Art Book Market is a pop-up book fair founded by two Seoul-based independent bookstores, gaga77page and 새벽감성1집 (@dawnsense_1.zip), with branding managed by Chatbete Media. Held as part of Illustration Korea, each edition brings together approximately 30–60 creators and publishing teams. The market focuses on independent publications and zines, showcasing a diverse range of creative works across literature, photography, illustration, and art.", "w": "https://artbookmarket.com", "ig": "artbookmarket"}, "PLAYBACK": {"a": "A December art book fair in Brooklyn by the print studio Secret Riso Club. The last edition was in 2026.", "ig": "secret_riso_club"}, "Fira Literal": {"a": "LITERAL is a book fair dedicated to radical books and ideas, bringing together publishers, authors and readers to explore political thought, social transformation and collective imagination. It aims to bring major political and intellectual debates beyond academic and institutional spaces and into a broad popular conversation.", "w": "https://literalbcn.com/", "ig": "firaliteral", "m": "https://www.google.com/maps/search/?api=1&query=Fabra%20i%20Coats%2C%20Sant%20Andreu%2C%20Barcelona"}, "Tanja Book & Print Fair": {"a": "Tanja Book & Print Fair is organised by Think Tanger and Tanger Print Club, a printmaking and publishing initiative by Think Tanger based in Tangier, Morocco. The fair aims to create a meeting point for independent publishers, artists, designers, illustrators, collectives and print studios, bringing together different practices and approaches to publishing, printed matter and visual culture.", "w": "https://www.think-tanger.com", "ig": "thinktanger"}, "Bound Art Book Fair": {"a": "For ten years, Bound Art Book Fair's mission has been to provide a platform for a diverse and international range of projects and exhibitors to share their work and reach new audiences, with a particular focus on those from the North of England. We build and sustain communities around print publishing practices whilst exploring the potential for expanded forms of publishing that engage or interact with performance, music, sculpture, fashion, moving image and activism. We have a history of platforming under-represented and marginalised voices through our free public programmes, and have supported organisations that promote worker-led struggle, migrant's rights, decolonisation, and an end to cultures of incarceration.", "w": "https://www.boundartbookfair.co.uk/", "ig": "boundartbookfair", "m": "https://www.whitworth.manchester.ac.uk/visit/planyourvisit/getting-here/"}, "Focal Point": {"a": "Focal Point, Sharjah Art Foundation’s annual art book fair, presents a compelling selection of printed material by artists’ presses, bookmakers, self-publishers and non-commercial cultural producers committed to expanding and experimenting with the medium of publishing.", "w": "https://www.sharjahart.org/en/focal-point/2025/", "ig": "sharjahart"}, "Fall for Print": {"a": "Beirut Art Center's art book fair, devoted to independent and alternative publishing and print culture from the Global South, with a focus on the SWANA region. The first edition, in September 2025, brought together publishers, printmaking studios and artist-run groups, with a public programme of talks, workshops and performances.", "w": "https://beirutartcenter.org/event/fall-for-print-beirut-art-book-fair-first-edition/", "ig": "beirutartcenter"}};
let shown=null;
/* mobile: a small arrow under each row, showing that it opens */
list.querySelectorAll('li[data-i]').forEach(li=>{const l=document.createElement('i');l.className='rl';l.setAttribute('aria-hidden','true');li.append(l)});
const PAL=[['#ff48b0','#1a1a1a'],['#ffe800','#1a1a1a'],['#ff6c2f','#1a1a1a'],['#82d8d5','#1a1a1a'],['#ffb511','#1a1a1a'],['#e3ed55','#1a1a1a']];
let CUR=PAL,ready=false;
const draw3=pool=>{const p=pool.slice(),o=[];for(let k=0;k<3;k++){if(!p.length)p.push(...pool);o.push(p.splice(Math.random()*p.length|0,1)[0])}return o};
function paint(cc){CUR=PAL;document.querySelectorAll('.sep').forEach(e=>{e.className='sep s'+(1+Math.random()*3|0);e.style.setProperty('--c',CUR[Math.random()*CUR.length|0][0])});const cols=draw3(CUR),sh=['p1','p2','p3'].sort(()=>Math.random()-.5);['pvWhere','pvWhen','pvCd'].forEach((id,i)=>{$(id).className='pill '+sh[i];$(id).style.setProperty('--c',cols[i][0]);$(id).style.setProperty('--t',cols[i][1])});}
function cover(r,isNext){
  if(!r){$('pvName').textContent='See you next year';['pvWhere','pvWhen','pvCd'].forEach(x=>$(x).textContent='');return}
  const run=r.run,key=run.n+run.a+(isNext?'n':'');
  if(shown===key)return;shown=key;
  const n=days(run.a),end=days(run.b);
  scramble($('pvName'),run.n,0,260);
  const inf=INFO[run.n]||{};$('pvTxt').textContent=inf.a||'';
  const L=[];if(inf.w)L.push(['Website',inf.w]);if(inf.ig)L.push(['Instagram','https://www.instagram.com/'+inf.ig+'/']);L.push(['Map',inf.m||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(run.n+', '+run.c)]);
  $('pvLinks').innerHTML=L.map(([t,u])=>'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+t+'</a>').join('<i class="sep"></i>');
  paint(run.cc);
  $('pvWhere').textContent=run.c+', '+(CN[run.cc]||run.cc);
  $('pvWhen').textContent=run.tbc?MOL[MO.indexOf(run.m)]+' '+run.y+', date tbc':(+run.a===+run.b?fd(run.a):fd(run.a)+' – '+fd(run.b))+' '+run.y;
  const place=run.c+', '+(CN[run.cc]||run.cc),ymd=x=>x.getFullYear()+String(x.getMonth()+1).padStart(2,'0')+String(x.getDate()).padStart(2,'0');
  $('pvWhere').href=inf.m||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place);
  $('pvWhen').href=run.tbc?'https://www.google.com/search?q='+encodeURIComponent(run.n+' '+run.y):'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(run.n)+'&dates='+ymd(run.a)+'/'+ymd(new Date(run.b.getFullYear(),run.b.getMonth(),run.b.getDate()+1))+'&location='+encodeURIComponent(place);
  $('pvCd').textContent=run.tbc?(end<0?'past':'date to be announced'):n>1?'in '+n+' days':n===1?'tomorrow':n===0||end>=0?'happening now':Math.abs(end)+' days ago';
}
function pick(li){
  if(!li||!li.dataset.i||li.classList.contains('on'))return;
  list.querySelectorAll('li.on').forEach(x=>x.classList.remove('on'));
  li.classList.add('on');cover(R[+li.dataset.i],false);
}
/* fixed reading line: the row under it is the selected one; the list scrolls past it */
const wide=matchMedia('(min-width:821px)');
const bandY=()=>stage.clientWidth/1440*94;
const rows=()=>[...list.querySelectorAll('li[data-i]')];
const goTo=(li,smooth)=>{if(!li)return;if(!wide.matches){toggle(li);return}scrollTo({top:li.getBoundingClientRect().top+scrollY-bandY(),behavior:smooth?'smooth':'auto'})};
/* mobile: open or close a row, keeping the tapped line still on the screen */
const cov=$('pv'),spot=document.createComment('cover');cov.before(spot);
let xp=null;
function shut(){if(!xp)return;spot.after(cov);xp.remove();xp=null;list.querySelectorAll('li.on').forEach(x=>x.classList.remove('on'))}
function toggle(li,quiet){
  const was=li.classList.contains('on')&&xp,y=li.getBoundingClientRect().top;
  shut();
  if(!was){
    li.classList.remove('on');pick(li);
    const nm=li.querySelector('.nm');if(!quiet)scramble(nm,R[+li.dataset.i].n,0,260);
    xp=document.createElement('li');xp.className='xp';xp.append(cov);li.after(xp);
    if(quiet||still)xp.classList.add('open');else{const me=xp;me.offsetHeight;me.classList.add('open')}
  }
  if(!quiet)scrollBy({top:li.getBoundingClientRect().top-y,behavior:'instant'});
}
wide.addEventListener('change',()=>{shut();if(wide.matches)onScroll()});
let rq=0;
function onScroll(){rq=0;if(!wide.matches)return;const y=bandY();let best=null,bd=1e9;for(const li of rows()){const r=li.getBoundingClientRect(),d=Math.abs(r.top-y);if(d<bd){bd=d;best=li}if(r.top>y+400)break}if(best)pick(best)}
let lastScroll=0;
addEventListener('scroll',()=>{lastScroll=performance.now();if(!rq)rq=requestAnimationFrame(onScroll)},{passive:true});
list.addEventListener('pointermove',e=>{if(!wide.matches||e.pointerType!=='mouse'||performance.now()-lastScroll<250||(!e.movementX&&!e.movementY))return;pick(e.target.closest('li[data-i]'))});
/* a plain click selects the row, as before; ctrl/cmd-click opens the fair's page */
list.addEventListener('click',e=>{if(e.target.closest('a.nm')){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault()}
  const li=e.target.closest('li[data-i]');goTo(li,true);
  /* the address follows the fair you click, so it can be copied and shared */
  if(li){const n=R[+li.dataset.i].n,on=wide.matches||li.classList.contains('on');try{history.replaceState(null,'',on?page(n):ROOT);document.title=on?n+' – Art Book Fair Database':HOME}catch(_){}}});
list.addEventListener('keydown',e=>{if(e.key==='Enter')goTo(e.target.closest('li[data-i]'),true)});

/* rows print in, one after another, like a departures board */
const mine=HT.fair?rows().filter(li=>slug(R[+li.dataset.i].n)===HT.fair):[];
const first=mine.find(li=>!li.classList.contains('past'))||mine[0]||list.querySelector('li.nx')||rows()[0];
const k0=Math.max(0,rows().indexOf(first));
rows().forEach((li,k)=>{
  const delay=still?0:Math.abs(k-k0)*32;
  setTimeout(()=>li.classList.add('in'),delay);
  li.querySelectorAll('.s').forEach(s=>scramble(s,s.textContent,delay,340));
});
if(!mine.length)cover(next,true);else if(wide.matches)pick(first);else toggle(first,true);
requestAnimationFrame(()=>{if(wide.matches&&first){goTo(first,false);onScroll()}
  else if(mine.length)scrollTo({top:first.getBoundingClientRect().top+scrollY-document.querySelector('.mh').offsetHeight,behavior:'instant'})});

/* floating balls: drift, bounce off the right page's edges and each other, flee the mouse, drag and throw */
const stage=document.querySelector('.stage');
const mob=matchMedia('(max-width:820px)');
const B=[...document.querySelectorAll('.ball')].map((el,k)=>({el,R:[108,48,72][k],k,x:0,y:0,vx:0,vy:0,a:Math.random()*360,s:(Math.random()<.5?-1:1)*(14+Math.random()*22),w:0}));
const start=[[300,130],[640,50],[500,80]];
let u=1,W=0,H=0,L=0,active=false,placed=false;
const ms={x:-1e4,y:-1e4,vx:0,vy:0,t:0};
let drag=null;
const pick2=()=>{const pool=CUR.slice();if(pool.length<2)pool.push(...PAL);return[pool.splice(Math.random()*pool.length|0,1)[0],pool.splice(Math.random()*pool.length|0,1)[0]]};
const inv=h=>'#'+(0xffffff^parseInt(h.slice(1),16)).toString(16).padStart(6,'0');
function tint(b,[c,t]){c=inv(c);t=inv(t);b.el.style.setProperty('--c',c);b.el.style.setProperty('--t',t)}
function retint(){const o=draw3(CUR);B.forEach((b,k)=>tint(b,o[k]))}
let lastTint=0;
function recolor(){}
ready=true;retint();
function measure(){
  W=document.documentElement.clientWidth;H=innerHeight;u=stage.clientWidth/1440;L=0;
  const was=active;active=!mob.matches&&!still;
  if(!active){B.forEach(b=>b.el.style.transform='');return}
  B.forEach((b,k)=>{const r=b.R*u;
    if(!placed){b.w=b.s;b.x=start[k][0]*u;b.y=start[k][1]*u;b.vx=(Math.random()-.5)*60*u;b.vy=0}
    b.x=Math.min(Math.max(b.x,L+r),W-r);b.y=Math.min(Math.max(b.y,r),H-r)});
  placed=true;
  if(!was)requestAnimationFrame(tick);
}
let last=0;
function tick(ts){
  if(!active){last=0;return}
  const dt=last?Math.min((ts-last)/1000,.033):.016;last=ts;
  const g=55*u,reach=36*u,msp=Math.hypot(ms.vx,ms.vy),cap=1400*u;
  for(const b of B){
    const r=b.R*u;
    if(b===drag){b.vx=b.dvx;b.vy=b.dvy;b.a=(b.a+b.w*dt)%360;continue}
    const dx=b.x-ms.x,dy=b.y-ms.y,d=Math.hypot(dx,dy)||1,zone=r+reach;
    if(b.k===0&&d<zone&&msp>20*u){const f=1-d/zone;
      b.vx+=ms.vx*.22*f+dx/d*msp*.12*f;b.vy+=ms.vy*.22*f+dy/d*msp*.12*f;
      b.w+=(dx*ms.vy-dy*ms.vx)/(r*r)*14*f}
    const sp=Math.hypot(b.vx,b.vy);if(sp>cap){b.vx*=cap/sp;b.vy*=cap/sp}
    b.vy+=g*dt;
    b.vx-=b.vx*.18*dt;b.vy-=b.vy*.18*dt;
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<L+r){b.x=L+r;b.vx=Math.abs(b.vx)*.9}
    if(b.x>W-r){b.x=W-r;b.vx=-Math.abs(b.vx)*.9}
    if(b.y<r){b.y=r;b.vy=Math.abs(b.vy)*.9}
    const floor=b.y>=H-r-.5;
    if(b.y>H-r){b.y=H-r;b.vy=Math.abs(b.vy)>18*u?-Math.abs(b.vy)*.68:0}
    if(floor){b.vx-=b.vx*1.1*dt;b.w=b.vx/r*57.3}else{b.w-=b.w*.4*dt}
    b.a=(b.a+b.w*dt)%360;
  }
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
    const a=B[i],c=B[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||1,min=(a.R+c.R)*u;
    if(d<min){const nx=dx/d,ny=dy/d,ma=a===drag?1e9:a.R*a.R,mc=c===drag?1e9:c.R*c.R,o=min-d;
      a.x-=nx*o*mc/(ma+mc);a.y-=ny*o*mc/(ma+mc);c.x+=nx*o*ma/(ma+mc);c.y+=ny*o*ma/(ma+mc);
      const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;
      if(rv<0){const imp=-1.53*rv/(1/ma+1/mc);a.vx-=imp/ma*nx;a.vy-=imp/ma*ny;c.vx+=imp/mc*nx;c.vy+=imp/mc*ny;
        if(rv<-60*u)recolor(a,c)}}
  }
  for(const b of B){b.y=Math.min(b.y,H-b.R*u);b.el.style.transform='translate('+b.x.toFixed(1)+'px,'+b.y.toFixed(1)+'px) rotate('+b.a.toFixed(1)+'deg)'}
  ms.vx*=.8;ms.vy*=.8;
  requestAnimationFrame(tick);
}
const local=e=>({x:e.clientX,y:e.clientY});
addEventListener('pointermove',e=>{
  const p=local(e),t=e.timeStamp,dt=Math.max((t-ms.t)/1000,.008);
  ms.vx=(p.x-ms.x)/dt;ms.vy=(p.y-ms.y)/dt;
  if(Math.abs(ms.vx)>4000*u||Math.abs(ms.vy)>4000*u){ms.vx=ms.vy=0}
  ms.x=p.x;ms.y=p.y;ms.t=t;
  if(drag){drag.moved+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0);
    drag.dvx=(p.x-drag.ox-drag.x)/dt;drag.dvy=(p.y-drag.oy-drag.y)/dt;
    const r=drag.R*u;drag.x=Math.min(Math.max(p.x-drag.ox,L+r),W-r);drag.y=Math.min(Math.max(p.y-drag.oy,r),H-r)}
});
document.documentElement.addEventListener('pointerleave',()=>{ms.x=ms.y=-1e4;ms.vx=ms.vy=0});
B.forEach(b=>{
  b.el.addEventListener('pointerdown',e=>{if(!active)return;const p=local(e);drag=b;b.moved=0;b.ox=p.x-b.x;b.oy=p.y-b.y;b.dvx=b.dvy=0;try{b.el.setPointerCapture(e.pointerId)}catch(_){}});
  b.el.addEventListener('pointerup',()=>{if(drag===b){const m=1600*u,s=Math.hypot(b.dvx,b.dvy);if(s>m){b.dvx*=m/s;b.dvy*=m/s}b.vx=b.dvx;b.vy=b.dvy;b.wasDrag=b.moved>6;drag=null}});
  b.el.addEventListener('click',e=>{if(b.wasDrag){e.preventDefault();b.wasDrag=false}});
  b.el.addEventListener('dragstart',e=>e.preventDefault());
});
new ResizeObserver(measure).observe(stage);addEventListener('resize',measure);

/* About overlay */
const about=$('about');
function openAbout(){track('about_opened');about.hidden=false;const n=about.querySelector('.in');n.style.animation='none';void n.offsetWidth;n.style.animation='';$('abX').focus()}
function closeAbout(){about.hidden=true}
B[1].el.addEventListener('click',e=>{if(e.defaultPrevented)return;e.preventDefault();openAbout()});
about.addEventListener('click',e=>{if(!e.target.closest('a'))closeAbout()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!about.hidden)closeAbout()});
/* submit form: opens in the left half, saves to a review list */
const sub=$('sub'),pv=$('pv'),subF=$('subF'),subB=$('subB'),subS=$('subS'),subM=$('subM');
function openSub(){track('submit_opened');sub.hidden=false;const n=sub.querySelector('.in');n.style.animation='none';void n.offsetWidth;n.style.animation='';subM.textContent='';const sh=['p1','p2','p3'][Math.random()*3|0],c=PAL[Math.random()*PAL.length|0];subB.className='pill '+sh;subB.style.setProperty('--c',c[0]);subB.style.setProperty('--t',c[1]);setTimeout(()=>subF.querySelector('[name=name]').focus(),50)}
function closeSub(){sub.hidden=true}
$('subX').addEventListener('click',closeSub);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden)closeSub()});
B[2].el.addEventListener('click',e=>{if(e.defaultPrevented)return;e.preventDefault();openSub()});
list.addEventListener('click',()=>{if(!sub.hidden)closeSub()});
const asText=v=>['Event: '+v.name,'Dates: '+v.start+(v.end&&v.end!==v.start?' to '+v.end:''),'Place: '+v.city+', '+v.country,v.map?'Venue: '+v.map:'',v.website?'Link: '+v.website:'',v.social?'Social: '+v.social:'',v.about?'About: '+v.about:'','Contact: '+v.contact].filter(Boolean).join('\n');
function fallback(v,why){subM.textContent='';const p=document.createElement('p');p.textContent=why+' Copy the details below and e-mail them to hello@lagosta.press.';const ml=document.createElement('a');ml.href='mailto:hello@lagosta.press?subject='+encodeURIComponent('Fair submission: '+v.name)+'&body='+encodeURIComponent(asText(v));ml.textContent='Open in e-mail';ml.style.marginLeft='14px';const pre=document.createElement('pre');pre.textContent=asText(v);const b=document.createElement('button');b.type='button';b.className='pill p1';b.textContent='Copy';b.style.border='0';b.style.cursor='pointer';b.onclick=()=>navigator.clipboard.writeText(pre.textContent).then(()=>b.textContent='Copied',()=>b.textContent='Select and copy');subM.append(p,pre,b,ml)}
subF.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=Object.fromEntries([...new FormData(subF)].map(([k,x])=>[k,String(x).trim()]));
  const miss=['name','start','city','country','contact'].filter(k=>!v[k]);
  if(miss.length){subS.textContent='Please fill in: '+miss.join(', ').replace('start','first day');subF.querySelector('[name='+miss[0]+']').focus();return}
  if(v.end&&v.end<v.start){subS.textContent='The last day is before the first day.';return}
  subB.disabled=true;subS.textContent='Sending…';
  try{
    if(!SHEET_URL||SHEET_URL.indexOf('https://')!==0)throw new Error('not configured');
    await fetch(SHEET_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...v,created:new Date().toISOString(),page:location.href})});
    track('submit_sent',{fair:v.name,city:v.city});subF.reset();subS.textContent='';subM.textContent='Thank you! We received it and will add it to the calendar after a review.';
  }catch(err){subS.textContent='';fallback(v,'We could not send it from here.')}
  finally{subB.disabled=false}
});

mob.addEventListener('change',measure);

$('mhA').addEventListener('click',e=>{e.preventDefault();openAbout()});
$('mhS').addEventListener('click',e=>{e.preventDefault();openSub()});
}
