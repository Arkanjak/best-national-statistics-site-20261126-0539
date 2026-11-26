import {KPIS,YEARS,SERIES,AGE,SECTORS,PROVINCES,HEADLINES} from './data.js';
const app=document.getElementById('app');
const fmt=n=>n.toLocaleString('en-US');
function lineChart(data,color='#0b6b4f',unit=''){
 const w=640,h=220,p=36,max=Math.max(...data)*1.15,min=Math.min(0,Math.min(...data)*1.2);
 const x=i=>p+i*(w-2*p)/(data.length-1), y=v=>h-p-(v-min)/(max-min)*(h-2*p);
 const pts=data.map((v,i)=>x(i)+','+y(v)).join(' ');
 const dots=data.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${color}"><title>${YEARS[i]}: ${v}${unit}</title></circle><text x="${x(i)}" y="${y(v)-9}" text-anchor="middle" class="clab">${v}</text><text x="${x(i)}" y="${h-10}" text-anchor="middle" class="clab">${YEARS[i]}</text>`).join('');
 return `<svg viewBox="0 0 ${w} ${h}" class="chart"><line x1="${p}" y1="${y(0)}" x2="${w-p}" y2="${y(0)}" stroke="#ccc"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
}
function bars(items,color='#1463a8'){
 const max=Math.max(...items.map(i=>i[1]));
 return `<div class="bars">${items.map(([k,v])=>`<div class="barrow"><span>${k}</span><div class="track"><div class="fill" style="width:${v/max*100}%;background:${color}"></div></div><b>${v}%</b></div>`).join('')}</div>`;
}
function donut(items){
 const cols=['#0b6b4f','#1463a8','#e8a13a','#c94f6d','#6a5acd','#7a7a7a','#2a9d8f','#d4a017'];let acc=0;const r=80,c=2*Math.PI*r;
 const segs=items.map(([k,v],i)=>{const s=`<circle r="${r}" cx="110" cy="110" fill="none" stroke="${cols[i%8]}" stroke-width="34" stroke-dasharray="${v/100*c} ${c}" stroke-dashoffset="${-acc/100*c}" transform="rotate(-90 110 110)"><title>${k}: ${v}%</title></circle>`;acc+=v;return s}).join('');
 const leg=items.map(([k,v],i)=>`<li><i style="background:${cols[i%8]}"></i>${k} <b>${v}%</b></li>`).join('');
 return `<div class="donutwrap"><svg viewBox="0 0 220 220" class="donut">${segs}<text x="110" y="116" text-anchor="middle" class="dcenter">GDP</text></svg><ul class="legend">${leg}</ul></div>`;
}
function kpiCards(){return `<section class="kpis">${KPIS.map(k=>`<article class="kpi"><span>${k.label}</span><strong>${k.value}</strong><em>${k.delta}</em><p>${k.note}</p></article>`).join('')}</section>`}
function home(){
 app.innerHTML=`<section class="hero"><div><p class="eyebrow">INDONESIA · NATIONAL STATISTICS</p><h1>A nation in numbers,<br>clearly told.</h1><p class="lede">Population, economy, health and 38 provinces — explore the official figures behind Southeast Asia's largest country, from 283.5 million people to a $1.4 trillion economy.</p><div class="cta"><a class="btn" href="#/explorer">Explore the data →</a><a class="btn ghost" href="#/regions">Browse regions</a></div></div><div class="herocard"><h3>Population growth</h3>${lineChart(SERIES.population,'#0b6b4f',' M')}<p class="cap">Millions of people, 2019–2024. Hover a point for the exact figure. Sources: BPS population projections and the 2020 census.</p></div></section>
 ${kpiCards()}
 <section class="grid2"><article class="card"><h2>GDP growth (%)</h2>${lineChart(SERIES.gdpGrowth,'#1463a8','%')}<p class="cap">The 2020 contraction (−2.07%) and the rebound to ~5% growth since 2022.</p></article>
 <article class="card"><h2>What drives the economy</h2>${donut(SECTORS)}<p class="cap">Share of GDP by sector, 2024.</p></article></section>
 <section class="card"><h2>Latest releases</h2><div class="news">${HEADLINES.map(h=>`<article><span class="tag">${h[2]}</span><h3>${h[0]}</h3><p>${h[1]}</p></article>`).join('')}</div></section>`;
}
function population(){
 app.innerHTML=`<h1 class="ph">Population</h1><p class="lede">283.5 million people across 17,000+ islands — the world's 4th most populous country, with a median age of 30.9.</p>${kpiCards()}
 <section class="grid2"><article class="card"><h2>Population by year (millions)</h2>${lineChart(SERIES.population)}<p class="cap">Growth has slowed to 0.8% a year; fertility is 2.18 children per woman.</p></article>
 <article class="card"><h2>Age structure</h2>${bars(AGE)}<p class="cap">68.7% are of working age (15–64) — the demographic bonus window.</p></article></section>
 <section class="card"><h2>Key facts</h2><table><tr><th>Indicator</th><th>Value</th><th>Detail</th></tr>
 <tr><td>Urban share</td><td>59.3%</td><td>Jakarta metro alone: ~32 million</td></tr>
 <tr><td>Density</td><td>149 / km²</td><td>16,000/km² in Jakarta; 10/km² in Papua</td></tr>
 <tr><td>Literacy (15+)</td><td>96.7%</td><td>99.2% among ages 15–24</td></tr>
 <tr><td>Languages</td><td>700+</td><td>Bahasa Indonesia unifies the archipelago</td></tr></table></section>`;
}
function economy(){
 app.innerHTML=`<h1 class="ph">Economy</h1><p class="lede">A $1.40 trillion economy growing at 5.03%, with inflation inside target and poverty at a record low.</p>${kpiCards()}
 <section class="grid2"><article class="card"><h2>Inflation (%)</h2>${lineChart(SERIES.inflation,'#c94f6d','%')}<p class="cap">The 2022 spike to 5.51% followed fuel-price adjustment; 2024 closed at 1.57%.</p></article>
 <article class="card"><h2>Poverty rate (%)</h2>${lineChart(SERIES.poverty,'#e8a13a','%')}<p class="cap">8.57% in 2024 — down from 24.2% in 1998. Gini coefficient: 0.379.</p></article></section>
 <section class="card"><h2>Sectors of GDP</h2>${bars(SECTORS,'#0b6b4f')}<p class="cap">Manufacturing leads at 19.0%; the digital economy reached $90B in 2024.</p></section>`;
}
function regions(){
 const rows=PROVINCES.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1].toFixed(2)} M</td><td>${p[2]}%</td><td>${p[3]}%</td><td>${p[4]}</td></tr>`).join('');
 app.innerHTML=`<h1 class="ph">Regions & provinces</h1><p class="lede">38 provinces, one archipelago. Java produces 57% of GDP; the east is catching up through mining and tourism.</p>
 <section class="card"><label class="search">Search provinces <input id="q" type="search" placeholder="e.g. Bali, Java, Papua…"></label>
 <table id="rt"><tr><th>Province</th><th>Population</th><th>Share of GDP</th><th>Poverty</th><th>Life exp.</th></tr>${rows}</table>
 <p class="cap" id="rcount">Showing ${PROVINCES.length} provinces (selected major provinces; full dataset in the explorer).</p></section>`;
 document.getElementById('q').addEventListener('input',e=>{const q=e.target.value.toLowerCase();let n=0;document.querySelectorAll('#rt tr').forEach((r,i)=>{if(!i)return;const show=r.textContent.toLowerCase().includes(q);r.style.display=show?'':'none';if(show)n++});document.getElementById('rcount').textContent=`Showing ${n} province${n===1?'':'s'}.`});
}
function explorer(){
 app.innerHTML=`<h1 class="ph">Data explorer</h1><p class="lede">Pick an indicator and a year range — the chart, table and CSV download update instantly.</p>
 <section class="card"><div class="controls"><label>Indicator <select id="ind"><option value="population">Population (M)</option><option value="gdpGrowth">GDP growth (%)</option><option value="inflation">Inflation (%)</option><option value="poverty">Poverty (%)</option></select></label>
 <label>From <input id="from" type="range" min="2019" max="2024" value="2019"> <b id="fromv">2019</b></label>
 <button class="btn" id="dl">Download CSV</button></div><div id="chart"></div><div id="tbl"></div></section>`;
 const upd=()=>{const ind=document.getElementById('ind').value,from=+document.getElementById('from').value;document.getElementById('fromv').textContent=from;
  const idx=YEARS.map((y,i)=>y>=from?i:-1).filter(i=>i>=0);const data=idx.map(i=>SERIES[ind][i]);const yrs=idx.map(i=>YEARS[i]);
  document.getElementById('chart').innerHTML=data.length>1?lineChart(data,'#1463a8'):'<p>Pick an earlier start year to draw a line.</p>';
  document.getElementById('tbl').innerHTML=`<table><tr><th>Year</th><th>Value</th></tr>${yrs.map((y,j)=>`<tr><td>${y}</td><td>${data[j]}</td></tr>`).join('')}</table>`;};
 document.getElementById('ind').addEventListener('change',upd);document.getElementById('from').addEventListener('input',upd);
 document.getElementById('dl').addEventListener('click',()=>{const ind=document.getElementById('ind').value;const csv='year,value\n'+YEARS.map((y,i)=>y+','+SERIES[ind][i]).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=ind+'.csv';a.click();});
 upd();
}
function route(){const h=location.hash||'#/';window.scrollTo(0,0);
 if(h.startsWith('#/population'))population();else if(h.startsWith('#/economy'))economy();else if(h.startsWith('#/regions'))regions();else if(h.startsWith('#/explorer'))explorer();else home();}
addEventListener('hashchange',route);route();
