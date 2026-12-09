(function(){
"use strict";
var records=[
["Alkuser Rotspitze","Osttirol",3053,12.4,1350,540,"schwarz","Seichenbrunn",""],
["Böses Weibl","Osttirol",3121,13.8,1240,480,"schwarz","Lucknerhaus",""],
["Cima Frugnoni","Osttirol",2561,15.1,1200,420,"rot","Kartitsch / St. Oswald",""],
["Degenhorn (Großes)","Osttirol",2946,13,1130,390,"schwarz","Volkzeiner Hütte",""],
["Ederplan","Osttirol",2062,7.2,600,210,"rot","Parkplatz Stronach",""],
["Finsterkarspitze","Osttirol",3029,24.2,1630,570,"schwarz / I+","Ströden",""],
["Golzentipp","Osttirol",2317,5.6,270,150,"blau / rot","Bergstation Golzentippbahn","Ab Lift"],
["Hochschober","Osttirol",3242,15.5,1600,540,"schwarz / I","Leibnitzbachbrücke",""],
["Innerer Knorrkogel","Osttirol",2882,14.5,1250,480,"schwarz","Innergschlöß","Ab Innergschlöß"],
["Jagdhausspitze (Südl.)","Osttirol",3165,26,1550,510,"schwarz / weglos","Erlsbach / Oberhausalm",""],
["Kreuzspitze","Osttirol",3164,15.4,1540,480,"schwarz / I","Bodenalm / Hinterbichl",""],
["Lasörling","Osttirol",3098,21,1940,690,"schwarz / I","Niedermauern",""],
["Muntanitz (Großer)","Osttirol",3232,24.8,1940,660,"schwarz / I","Glanz","Ab Glanz"],
["Nussingkogel","Osttirol",2989,13.6,1700,450,"schwarz / weglos","Parkplatz Stein / Glanz",""],
["Ogasilspitze","Osttirol",3032,18,1650,510,"schwarz / I","Ströden",""],
["Petzeck","Osttirol",3283,19,1850,630,"schwarz / I","Seichenbrunn",""],
["Quirl","Osttirol",3251,20.6,1850,600,"schwarz / II","Ströden",""],
["Regenstein","Osttirol",2891,10.2,1250,390,"rot / schwarz","Parkplatz Brunnalm",""],
["Schleinitz","Osttirol",2904,8.5,700,270,"rot / schwarz","Zettersfeld / Steinermandl","Ab Lift"],
["Törlspitze","Osttirol",3052,21,1650,540,"schwarz / weglos","Ströden / Clarahütte",""],
["Umbalfälle (bis Ahrner Kopf)","Osttirol",1660,6,260,150,"blau / rot","Ströden","Sonderfall: Wasserfall-Ziel; Ahrner Kopf separat"],
["Vordere Kendlspitze","Osttirol",3085,18.6,1700,540,"schwarz / I","Taurer / Großdorf",""],
["Weiße Spitze","Osttirol",2962,9.3,1260,390,"schwarz / I","Oberstalleralm",""],
["Xaveriberg (Alternative, Kärnten)","Oberkärnten",1258,8.8,650,210,"rot","St. Lorenzen im Lesachtal","Prüfen: Orts-/Wegziel, kein bestätigter Gipfel"],
["Yirglkopf","Osttirol",3000,null,null,null,"weglos / hochalpin","Hohe Tauern / Osttirol","Ungeprüfte Identität; Werte fehlen"],
["Zopetspitze","Osttirol",3198,8.4,1065,300,"schwarz / weglos","Hinterbichl / Johannishütte","Ab Johannishütte"],
["Ankogel (Großer)","Oberkärnten",3252,7.5,750,270,"schwarz / I","Ankogelbahn Bergstation",""],
["Brennkogel","Oberkärnten",3018,8,640,330,"rot","Hochtor",""],
["Creta di Cianevate (Kellerspitzen)","Oberkärnten",2774,11.5,1400,450,"schwarz / I","Plöckenpass",""],
["Dristallkofel","Oberkärnten",2094,14,1050,360,"rot","Gitschtal",""],
["Eckkopf","Oberkärnten",2871,10,1200,390,"rot / schwarz","Großes Zirknitztal",""],
["Feldseekopf","Oberkärnten",2864,7.5,650,240,"rot","Mölltaler Gletscher / Eissee",""],
["Goldeck","Oberkärnten",2142,5.5,320,120,"blau","Parkplatz Seetal",""],
["Hochtristen","Oberkärnten",2536,10.8,850,300,"rot","Emberger Alm",""],
["Irschener Alm / Schatzbichl","Oberkärnten",2090,9.5,750,270,"rot","Mussen","Prüfen: Alm und Gipfelziel trennen"],
["Jukbichl","Oberkärnten",1889,14.7,900,300,"rot","Lanz-Dobra / Gailbergsattel",""],
["Kreuzeck","Oberkärnten",2701,13.5,1150,390,"rot / schwarz","Feldnerhütte",""],
["Latschur","Oberkärnten",2236,16,1300,450,"rot","Neusach",""],
["Mohar","Oberkärnten",2605,9.5,740,270,"rot","Sadnighaus",""],
["Naßfeldriegel","Oberkärnten",2236,6.5,460,180,"blau / rot","Emberger Alm",""],
["Obergailer Alm / Lesachtaler Mittagskofel","Oberkärnten",2251,18.9,1100,450,"schwarz","Obergail","Alm = Ausgangspunkt; Mittagskofel = Gipfel"],
["Polinik (Mölltaler)","Oberkärnten",2784,9.5,950,300,"rot / schwarz","Polinikhaus",""],
["Querlstein-Alternative: Hochweißstein","Oberkärnten",2693,14.5,1380,450,"schwarz / I","Frohntal","Querlstein nicht automatisch gleichsetzen"],
["Reißkofel","Oberkärnten",2371,8,1000,330,"schwarz / seilversichert","Jochalm / Wurzenalm",""],
["Spielmann","Oberkärnten",3027,9.5,1000,330,"schwarz / I","Glocknerhaus",""],
["Törlkopf","Oberkärnten",2440,11.6,1000,390,"rot / schwarz","Speicher Wölla",""],
["Untere Valentinalm / Gailtaler Polinik","Oberkärnten",2332,10.5,1050,330,"rot","Plöckenpass","Alm = Ausgangspunkt; Polinik = Gipfel"],
["Vorderer Geiselkopf","Oberkärnten",2974,17.3,1350,510,"schwarz / I","Parkplatz Jamnigalm",""],
["Weißsteinspitze (Alt.: Wolayersee)","Oberkärnten",2479,11.5,1150,360,"schwarz","Frohntal","Alternative Zielangabe prüfen"],
["Xaveriberg","Oberkärnten",1258,8.8,650,210,"rot","St. Lorenzen im Lesachtal","Prüfen: Orts-/Wegziel, kein bestätigter Gipfel"],
["Y-Weg-Alternative: Zietenkopf","Osttirol",2483,14.5,1080,330,"rot / schwarz","Zwischenberger Sattel","Ursprungseintrag aus Oberkärnten; Region korrigiert"],
["Zellinkopf","Oberkärnten",2597,9,900,330,"rot / schwarz","Marterle",""]
];

var summitProfiles={
 "Petzeck":{
  group:"Schobergruppe",profileStatus:"Quellengeprüft",
  description:"Höchster Gipfel der Schobergruppe. Der offizielle Osttirol-Tourismus-Eintrag beschreibt den Anstieg über die Niedere Seescharte und die Wangenitzseehütte.",
  sources:[
   {label:"Osttirol Tourismus – Petzeck",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/petzeck"},
   {label:"Rother – Wangenitzseehütte und Petzeck",url:"https://rother.app/trip/247208?lang=de"}
  ],
  routes:[
   {name:"Seichenbrunn – Niedere Seescharte – Wangenitzseehütte – Petzeck",start:"Parkplatz Seichenbrunn",distance:16.6,ascent:1690,descent:137,total:600,up:360,down:240,difficulty:"Schwer",type:"Hin- und Rückweg",description:"Über den markierten Steig zur Niederen Seescharte und weiter zur Wangenitzseehütte. Von dort über den markierten Gipfelanstieg zum Petzeck.",source:"Osttirol Tourismus",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/petzeck"},
   {name:"Zustieg über Roaner Alm – Wangenitzseehütte – Petzeck",start:"Roaner Alm",distance:null,ascent:null,descent:null,total:null,up:null,down:null,difficulty:"Nicht verfügbar",type:"Hin- und Rückweg / Zustiegsvariante",description:"Als alternativer Zustieg zur Wangenitzseehütte beschrieben. Ab der Hütte folgt der Gipfelanstieg über den gemeinsamen Weg. Für diese Variante liegen in der Quelle keine belastbaren Gesamtwerte für Strecke, Höhenmeter und Zeit vor.",source:"Rother",url:"https://rother.app/trip/247208?lang=de"}
  ]
 }
};
var summitCoords=[
 ["Alkuser Rotspitze","Osttirol",3053,46.917222,12.731389],
 ["Hochschober","Osttirol",3242,46.942500,12.698333],
 ["Kreuzspitze","Osttirol",3164,47.046667,12.359444],
 ["Muntanitz (Großer)","Osttirol",3232,47.073611,12.589167],
 ["Petzeck","Osttirol",3283,46.948056,12.804722],
 ["Quirl","Osttirol",3251,47.033056,12.268889],
 ["Zopetspitze","Osttirol",3198,47.057222,12.361667],
 ["Brennkogel","Oberkärnten",3018,47.097667,12.820289],
 ["Reißkofel","Oberkärnten",2371,46.685750,13.146680]
];
var mode="summits",regions=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"],sort="height";
var finderMap=null,finderMarkers=null,mapExpanded=true,mapLoadPromise=null;
function byId(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function time(v){if(v==null)return "Nicht verfügbar";var h=Math.floor(v/60),m=v%60;return h? h+":"+String(m).padStart(2,"0")+" h":m+" min"}
function val(v,u){return v==null?"Nicht verfügbar":String(v).replace(".",",")+" "+u}
function renderRegions(){var el=byId("finder-regions");if(!el)return;el.innerHTML=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"].map(function(r){return '<button type="button" class="finder-region-chip '+(regions.indexOf(r)>=0?"is-selected":"")+'" data-region="'+r+'">'+r+'</button>'}).join("")}
function getRows(){
var q=(byId("finder-query").value||"").toLocaleLowerCase("de"),min=Number(byId("finder-min-height").value)||0,max=byId("finder-max-height").value===""?Infinity:Number(byId("finder-max-height").value),dist=byId("finder-max-distance").value===""?Infinity:Number(byId("finder-max-distance").value),asc=byId("finder-max-ascent").value===""?Infinity:Number(byId("finder-max-ascent").value);
var rows=records.filter(function(r){if(regions.indexOf(r[1])<0)return false;if(q&&r.join(" ").toLocaleLowerCase("de").indexOf(q)<0)return false;if(r[2]<min||r[2]>max)return false;if(mode==="routes"&&(r[3]==null||r[3]>dist||r[4]==null||r[4]>asc))return false;return true});
rows.sort(function(a,b){if(sort==="height")return b[2]-a[2];var ai=sort==="distance"?a[3]:sort==="ascent"?a[4]:a[5];var bi=sort==="distance"?b[3]:sort==="ascent"?b[4]:b[5];return (ai==null?Infinity:ai)-(bi==null?Infinity:bi)});
return rows;
}
function render(){
var host=byId("finder-results");if(!host)return;
var rows=getRows();
byId("finder-count").textContent=rows.length+" "+(mode==="routes"?"Routenvorschläge":"Gipfel-/Zieleinträge");
host.innerHTML=rows.map(function(r){return '<article class="finder-result-card"><div class="finder-result-head"><div><strong>'+esc(r[0])+'</strong><small>'+esc(r[1])+' · '+val(r[2],"m")+'</small></div><span>Excel</span></div><div class="finder-metrics"><div><small>Strecke</small><b>'+val(r[3],"km")+'</b></div><div><small>Aufstieg</small><b>'+val(r[4],"hm")+'</b></div><div><small>Gehzeit</small><b>'+time(r[5])+'</b></div></div><div class="finder-meta">'+esc(r[6]||"Schwierigkeit nicht verfügbar")+' · Start: '+esc(r[7]||"Nicht verfügbar")+'</div>'+(r[8]?'<div class="finder-note">'+esc(r[8])+'</div>':'')+'<button type="button" class="finder-profile-btn" data-profile="'+esc(r[0])+'">Gipfelprofil &amp; Aufstiegsrouten ansehen</button></article>'}).join("")||'<div class="finder-empty">Keine passenden Einträge gefunden.</div>';
updateFinderMap(rows);
}

function renderProfile(name){
 var profile=summitProfiles[name],record=records.find(function(r){return r[0]===name;});
 var panel=byId("finder-profile-panel");
 if(!panel){panel=document.createElement("section");panel.id="finder-profile-panel";panel.className="finder-panel finder-profile-panel";var shell=document.querySelector("#finder-view .finder-shell");shell.insertBefore(panel,byId("finder-results"));}
 if(!record)return;
 var routes=profile&&profile.routes?profile.routes:[{name:"Ausgangsroute aus Excel",start:record[7],distance:record[3],ascent:record[4],descent:null,total:record[5],difficulty:record[6],type:"Nicht näher klassifiziert",description:"Diese Angaben stammen aus dem ursprünglichen Excel-Ausgangsbestand. Sie sind noch nicht unabhängig quellengeprüft.",source:"Excel-Ausgangsliste",url:null}];
 var status=profile?profile.profileStatus:"Basisprofil · Quellenprüfung ausständig";
 var group=profile&&profile.group?profile.group:"Noch nicht verifiziert";
 panel.innerHTML='<div class="finder-profile-head"><div><div class="finder-panel-title">Gipfelprofil</div><h3>'+esc(name)+'</h3><div class="finder-profile-sub">'+esc(record[1])+' · '+val(record[2],"m")+' · '+esc(group)+'</div></div><button type="button" class="finder-profile-close" aria-label="Profil schließen">✕</button></div><div class="finder-profile-status">'+esc(status)+'</div>'+(profile&&profile.description?'<p class="finder-profile-description">'+esc(profile.description)+'</p>':'<p class="finder-profile-description">Die ursprünglichen Angaben bleiben erhalten. Weitere Gipfelgruppen, Koordinaten und Quellen werden erst nach Einzelprüfung ergänzt.</p>')+'<div class="finder-panel-title finder-profile-routes-title">Aufstiegsrouten ('+routes.length+')</div>'+routes.map(function(rt,i){return '<article class="finder-route-card"><div class="finder-route-title"><b>'+esc(rt.name)+'</b><span>Route '+(i+1)+'</span></div><div class="finder-route-start">Start: '+esc(rt.start||"Nicht verfügbar")+'</div><div class="finder-metrics"><div><small>Strecke</small><b>'+val(rt.distance,"km")+'</b></div><div><small>Aufstieg</small><b>'+val(rt.ascent,"hm")+'</b></div><div><small>Gehzeit</small><b>'+time(rt.total)+'</b></div></div><div class="finder-meta">Abstieg: '+val(rt.descent,"hm")+' · '+esc(rt.difficulty||"Schwierigkeit nicht verfügbar")+'</div><div class="finder-meta">'+esc(rt.type||"Routenart nicht verfügbar")+(rt.up!=null?' · Aufstieg '+time(rt.up):'')+(rt.down!=null?' · Abstieg '+time(rt.down):'')+'</div><p class="finder-profile-description">'+esc(rt.description||"Keine weitere Routenbeschreibung verfügbar.")+'</p><div class="finder-source-label">Quelle: '+esc(rt.source||"Nicht verfügbar")+(rt.url?' · <a href="'+esc(rt.url)+'" target="_blank" rel="noopener">Quelle öffnen</a>':'')+'</div></article>'}).join("")+(profile&&profile.sources?'<div class="finder-profile-sources"><b>Weitere Profilquellen</b>'+profile.sources.map(function(s){return '<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.label)+'</a>'}).join("")+'</div>':'')+'<div class="finder-note">Werte „Nicht verfügbar“ werden bewusst nicht geschätzt und zählen bei numerischen Filtern nicht als Treffer.</div>';
 panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function closeProfile(){var panel=byId("finder-profile-panel");if(panel)panel.hidden=true;}
function loadFinderLeaflet(){
if(window.L&&typeof window.L.map==="function")return Promise.resolve();
if(mapLoadPromise)return mapLoadPromise;
mapLoadPromise=new Promise(function(resolve,reject){
var cssLink=document.getElementById("finder-leaflet-css");
if(!cssLink){cssLink=document.createElement("link");cssLink.id="finder-leaflet-css";cssLink.rel="stylesheet";cssLink.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(cssLink);}
var script=document.getElementById("finder-leaflet-js");
if(script){if(window.L&&typeof window.L.map==="function"){resolve();return;}script.addEventListener("load",resolve,{once:true});script.addEventListener("error",reject,{once:true});return;}
script=document.createElement("script");script.id="finder-leaflet-js";script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";script.onload=resolve;script.onerror=function(){reject(new Error("Leaflet konnte nicht geladen werden."));};document.head.appendChild(script);
});
return mapLoadPromise;
}
function updateFinderMap(rows){
var note=byId("finder-map-note");
if(!finderMap||!finderMarkers){if(note)note.textContent="9 von 52 Einträgen besitzen derzeit eine geprüfte Gipfelposition. Weitere Marker folgen nach Quellenprüfung.";return;}
finderMarkers.clearLayers();
var names=rows.map(function(r){return r[0];});
var visible=summitCoords.filter(function(p){return names.indexOf(p[0])>=0;});
visible.forEach(function(p){
var record=records.find(function(r){return r[0]===p[0];});
var popup='<strong>'+esc(p[0])+'</strong><br>'+p[2].toLocaleString("de-AT")+' m · '+esc(p[1])+(record?'<br>Start: '+esc(record[7]):'');
window.L.marker([p[3],p[4]]).bindPopup(popup).addTo(finderMarkers);
});
if(note)note.textContent=visible.length+" von "+summitCoords.length+" bestätigten Gipfelpositionen sichtbar · weitere Koordinaten werden einzeln geprüft.";
}
async function openFinderMap(){
var mapEl=byId("finder-map"),note=byId("finder-map-note");
if(!mapEl)return;
mapEl.hidden=false;
try{
await loadFinderLeaflet();
if(!finderMap){
finderMap=window.L.map("finder-map",{zoomControl:true,scrollWheelZoom:false}).setView([46.91,12.70],8);
window.L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:'© <a href="https://opentopomap.org">OpenTopoMap</a> | © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(finderMap);
finderMarkers=window.L.layerGroup().addTo(finderMap);
}
updateFinderMap(getRows());
requestAnimationFrame(function(){finderMap.invalidateSize();});
}catch(error){console.error("[Finder-Karte]",error);if(note)note.textContent="Die Gipfelkarte konnte nicht geladen werden. Bitte Internetverbindung prüfen.";}
}
function toggleFinderMap(){
mapExpanded=!mapExpanded;
var mapEl=byId("finder-map"),btn=byId("finder-map-toggle");
mapEl.hidden=!mapExpanded;
btn.textContent=mapExpanded?"Karte ausblenden":"Karte anzeigen";
btn.setAttribute("aria-expanded",mapExpanded?"true":"false");
if(mapExpanded)openFinderMap();
}
function setMode(m){mode=m;byId("finder-mode-summits").classList.toggle("is-active",m==="summits");byId("finder-mode-routes").classList.toggle("is-active",m==="routes");byId("finder-route-filters").hidden=m!=="routes";byId("finder-mode-hint").textContent=m==="routes"?"Routenfilter: Bei Wertebereichen wird für die Suche immer der obere Wert verwendet. Fehlende Angaben gelten nicht als Treffer.":"Dein ursprünglicher Excel-Gipfelbestand mit 52 Einträgen. Ungeklärte Sonderfälle bleiben sichtbar.";render()}
function init(){var root=byId("finder-view");if(!root||root.dataset.ready)return;root.dataset.ready="1";var resultHost=byId("finder-results");resultHost.addEventListener("click",function(e){var b=e.target.closest("[data-profile]");if(b)renderProfile(b.getAttribute("data-profile"));});var shell=byId("finder-view").querySelector(".finder-shell");shell.addEventListener("click",function(e){if(e.target.closest(".finder-profile-close"))closeProfile();});renderRegions();byId("finder-regions").addEventListener("click",function(e){var b=e.target.closest("[data-region]");if(!b)return;var r=b.dataset.region;regions=regions.indexOf(r)>=0?regions.filter(function(x){return x!==r}):regions.concat([r]);renderRegions();render()});byId("finder-mode-summits").addEventListener("click",function(){setMode("summits");if(mapExpanded)openFinderMap()});byId("finder-mode-routes").addEventListener("click",function(){setMode("routes")});["finder-query","finder-min-height","finder-max-height","finder-max-distance","finder-max-ascent","finder-sort"].forEach(function(id){byId(id).addEventListener("input",function(){if(id==="finder-sort")sort=byId(id).value;render()})});byId("finder-map-toggle").addEventListener("click",toggleFinderMap);byId("finder-reset").addEventListener("click",function(){["finder-query","finder-min-height","finder-max-height","finder-max-distance","finder-max-ascent"].forEach(function(id){byId(id).value=""});regions=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"];sort="height";byId("finder-sort").value="height";renderRegions();render()});setMode("summits")}
window.renderFinderView=function(){init();render();if(mapExpanded)openFinderMap()};
document.addEventListener("DOMContentLoaded",init);
})();