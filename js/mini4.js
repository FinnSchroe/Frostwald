// Während des Spiels die Innenansicht dahinter nicht zeichnen
{const o=drawRooms;drawRooms=function(...a){if(MGON)return;return o(...a)}}
// Knopf oben auf der Gewerbeseite
function mgBtnHtml(b){const t=b.type,ok=mgStaff(b),m=mgMode(t),left=mgLeft(t),tot=MGN-mgUsed(),per=mgPer(),nm=mgL(MINIG[t].n[0],MINIG[t].n[1]);
 const info=!ok?mgL('Erst mit Personal spielbar.','Needs staff first.'):m==='pay'?(per<MGN?mgL(`Heute noch ${tot} frei, ${left} dieser Art`,`${tot} left today, ${left} of this kind`):mgL(`Heute noch ${left} frei`,`${left} left today`)):
  m==='sat'?mgL(`Lohnrunden aufgebraucht. Noch ${mgXLeft(t)}×: macht die Leute in diesem Betrieb zufriedener`,`Paid rounds used up. ${mgXLeft(t)} more: cheers up the workers of this business`):mgL('Heute nur noch zum Spaß','Just for fun for the rest of today');
 return`<div class="mgbar"><button class="btn${ok?'':' light'}" data-mg title="${esc(nm)}">${mgL('Minispiel','Mini-game')}: ${esc(nm)}</button><span>${info}</span></div>`}
{const o=renderRoomSide;renderRoomSide=function(){o();const b=byId(roomB);if(!b||$('room').hidden||!MINIG[b.type]||!built(b)||DB(b).kind!=='work')return;$('rB').insertAdjacentHTML('afterbegin',mgBtnHtml(b))}}
$('rB').addEventListener('click',e=>{if(!e.target.closest('[data-mg]'))return;e.stopPropagation();const b=byId(roomB);if(b)mgOpen(b)},true);
