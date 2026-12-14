// Wo der Spielstand liegt: einmal knapp erklären
function stTxt(T,ios){return ios?T('Gut zu wissen: Löschst du das App-Symbol, ist auch der Spielstand weg. Sichern kannst du ihn unter Menü → Spielstand → Exportieren.','Good to know: deleting the app icon also deletes the save. You can back it up under Menu → Save game → Export.')
 :T('Gut zu wissen: Der Spielstand liegt auch bei der App im Speicher deines Browsers. Den Cache leeren („Bilder und Dateien“) schadet nicht. Websitedaten löschen, den Speicher des Browsers leeren oder den Browser neu installieren löscht ihn, auch mit App. Sichern kannst du ihn unter Menü → Spielstand → Exportieren.','Good to know: even with the app, the save lives in your browser’s storage. Clearing the cache (“images and files”) is harmless. Clearing site data, clearing the browser’s storage or reinstalling the browser deletes it, even with the app. You can back it up under Menu → Save game → Export.')}
function stNote(){try{if(localStorage.getItem('fw_stnote'))return}catch(e){return}const de=(localStorage.getItem('frostwald_lang')||navigator.language||'de').toLowerCase().startsWith('de'),T=(a,b)=>de?a:b,ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const o=document.createElement('div');o.id='stn';o.setAttribute('data-notr','');o.style.cssText='position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;background:rgba(27,43,82,.75);padding:16px';
 o.innerHTML=`<div class="pan" style="max-width:480px;width:100%;padding:16px 18px"><h1 style="margin:0 0 6px">${T('Dein Spielstand','Your save')}</h1><p>${stTxt(T,ios)}</p><div class="row" style="margin:8px 0 0"><button class="btn" id="stnX">${T('Verstanden','Got it')}</button></div></div>`;
 document.body.appendChild(o);$('stnX').onclick=()=>{try{localStorage.setItem('fw_stnote','1')}catch(e){}o.remove()}}
instGuide();

// Verpasste Zeit nachrechnen, jetzt wo alle Teile geladen sind
try{initAdvance()}catch(e){console.error(e)}
try{fwStart()}catch(e){console.error(e)}
// 6.31: Fokusbewohner sind entfernt, darum auch kein Tutorial mehr dafür
try{delete TUTS.fokus}catch(e){}
