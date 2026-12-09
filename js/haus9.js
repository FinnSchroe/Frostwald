// Im Fokus-Kasten und im Reiter auf der Karte anzeigen
{const o=fokPersonHtml;fokPersonHtml=function(p){const h=o(p);if(!isFok(p))return h;const i=h.indexOf(`<h3>${fokEN()?'Friends':'Freunde'}</h3>`),ah=actHtml(p);return i>=0?h.slice(0,i)+ah+h.slice(i):h+ah}}
