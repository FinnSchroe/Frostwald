const verN=v=>{const m=String(v).match(/(\d+)\.(\d+)/);return m?(+m[1])*1000+(+m[2]):0};
function upNotesShow(){let seen=null;try{seen=localStorage.getItem('fw_seenver')}catch(e){}const cur=verN(FWVER);
 if(!seen){let old=false;try{old=!!localStorage.getItem(KEY+'i')&&!!localStorage.getItem('fw_lbask')}catch(e){}if(!old){try{localStorage.setItem('fw_seenver',String(cur))}catch(e){}return false}seen=String(verN('5.44'))}
 const list=UPNOTES.filter(n=>verN(n.v)>+seen&&verN(n.v)<=cur).sort((a,b)=>verN(a.v)-verN(b.v));try{localStorage.setItem('fw_seenver',String(cur))}catch(e){}if(!list.length)return false;
 const en=LANG==='en',items=list.flatMap(n=>en?n.en:n.de);
 modal(`<h1>${en?'What’s new':'Neu im Dorf'}</h1><p class="lt">${en?'Version':'Version'} ${esc(FWVER.split(' ')[0])}</p><ul class="upn">${items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="row"><button class="btn" data-close>${en?'Back to the village':'Zurück ins Dorf'}</button></div>`);return true}
setInterval(()=>{try{if(window.NOSAVE||window.VISIT||window.TUT||!$('modal').hidden||!$('room').hidden||mode)return;if(typeof tutActive==='function'&&tutActive())return;let s=null;try{s=localStorage.getItem('fw_seenver')}catch(e){}if(s&&+s>=verN(FWVER))return;upNotesShow()}catch(e){}},3000);
