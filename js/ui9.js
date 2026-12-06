// Garten, Deko-Vorschau oder Hochsitz verlassen, ohne irgendwohin zurückzuspringen
function quitMode(){document.body.classList.remove('gmap');YPL=null;HDPV=null;HSP=null;mode=null;ghost=null;$('mbar').classList.remove('on');$('mX').textContent='Abbrechen';document.body.classList.remove('gpan');if(panel==='garten'){panel=null;$('panel').hidden=true}}
