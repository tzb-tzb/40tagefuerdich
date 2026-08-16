const START = new Date(2026, 7, 23); // Monate beginnen bei 0
const DAY = 86400000;
const entries = [
 ["Der Auftakt","Heute beginnt dein Geburtstagsgeschenk. Nicht alles auf einmal – denn du verdienst vierzig Tage Vorfreude.","Das Beste an jedem Tag bist immer noch du."],
 ["Mein Lieblingsmensch","Du machst aus ganz gewöhnlichen Momenten Lieblingsmomente – meistens ohne es überhaupt zu merken.","Zuhause ist kein Ort. Zuhause bist du."],
 ["Lachen inklusive","Danke, dass wir zusammen über Dinge lachen können, die sonst wirklich niemand versteht.","Liebe ist, gemeinsam denselben Unsinn ernst zu nehmen."],
 ["Kleine Superkraft","Du kannst einen Raum heller machen, ohne auch nur einen Lichtschalter anzufassen.","Manche Menschen sind Sonnenschein in Menschengestalt."],
 ["Wir zwei","Mit dir fühlt sich selbst ein Umweg nach dem richtigen Weg an.","Das Schönste am Wir sind du und ich."],
 ["Alltagsheldin","Du hältst so vieles zusammen – und siehst dabei auch noch verdammt gut aus.","Alltag plus du ergibt Glück."],
 ["Sieben von vierzig","Eine Woche voller kleiner Liebeserklärungen. Spoiler: Ich bin noch lange nicht fertig.","Eine Woche zählt sieben Tage. Liebe zählt jeden."],
 ["Dein Blick","Es gibt diesen einen Blick von dir, bei dem ich sofort weiß: Jetzt wird es lustig. Oder teuer.","Deine Augen verraten Geschichten, die ich immer wieder lesen möchte."],
 ["Beste Gesellschaft","Mit dir kann ich ausgehen, zuhause bleiben oder gar nichts tun – Hauptsache zusammen.","Der richtige Mensch macht jeden Ort besonders."],
 ["Zehn Gründe?","Zehn Tage, aber längst mehr als zehntausend Gründe, dich zu lieben.","Liebe rechnet nicht. Zum Glück."],
 ["Echt schön","Ich liebe nicht nur deine Schokoladenseite. Auch die mit zerzausten Haaren und schlechter Laune gehört dazu.","Perfekt ist langweilig. Du bist echt."],
 ["Team fürs Leben","Wir sind ein ziemlich gutes Team. Besonders dann, wenn einer von uns weiß, wo der andere den Schlüssel hingelegt hat.","Gemeinsam ist unser Lieblingsmodus."],
 ["Deine Stärke","Ich bewundere, wie viel Kraft in dir steckt – und wie viel Wärme du trotzdem verschenkst.","Stärke ist Liebe, die Haltung zeigt."],
 ["Lieblingsgeräusch","Dein Lachen ist mein Lieblingsgeräusch. Direkt nach: ‚Das Essen ist fertig.‘","Ein Tag ohne dein Lachen hat etwas Entscheidendes vergessen."],
 ["Halbwegs vernünftig","Du bist der vernünftige Teil von uns. Meistens. Und genau das ‚meistens‘ liebe ich besonders.","Vernunft ist gut. Gemeinsamer Unsinn ist besser."],
 ["Zeit mit dir","Mit dir vergeht Zeit zu schnell und Warten wird leichter.","Zeit, die wir zusammen verschwenden, ist niemals verschwendet."],
 ["Komplimentetag","Du bist klug, wunderschön, witzig und geduldig. Letzteres beweist allein schon unsere Ehe.","Geliebt wirst du nicht trotz deiner Eigenheiten, sondern mit ihnen."],
 ["Unser Zuhause","Wo du bist, fühlt sich die Welt ein bisschen sicherer und viel mehr nach Zuhause an.","Liebe baut aus vier Wänden ein Zuhause."],
 ["Fast Halbzeit","Neunzehn Tage – und ich habe immer noch nicht alle Gründe genannt, warum du großartig bist.","Die schönsten Listen werden nie fertig."],
 ["Halbzeit ♥","Zwanzig kleine Türchen sind offen. Die zweite Hälfte gehört dir genauso wie mein ganzes Herz.","Die Hälfte von vierzig – aber niemals halbe Sachen bei der Liebe."],
 ["Abenteuerpartnerin","Mit dir würde ich fast überallhin fahren. Bei Camping behalte ich mir ein Vetorecht vor.","Das größte Abenteuer beginnt mit: Komm, wir zwei."],
 ["Danke","Danke für all die kleinen Dinge, die so selbstverständlich wirken und doch unser Leben besonders machen.","Dankbarkeit ist das Gedächtnis des Herzens."],
 ["Deine Wärme","Du hörst zu, tröstest, stärkst – und findest oft genau die richtigen Worte.","Ein warmes Herz macht die Welt weniger kalt."],
 ["Küchenromantik","Liebe ist auch, den letzten Bissen abzugeben. Oder zumindest vorher zu fragen.","Romantik beginnt manchmal am Kühlschrank."],
 ["Wie am ersten Tag","Ich würde dich wieder wählen. Mit allem, was ich heute über dich weiß – vielleicht sogar schneller.","Immer wieder du."],
 ["Unsere Geschichten","Wir haben schon so viele Geschichten gesammelt. Und die besten kennen bisher nur ihre erste Seite.","Erinnerungen sind Liebe, die bleiben darf."],
 ["Dein Mut","Du traust dich, du selbst zu sein. Das ist schön, stark und ansteckend.","Mut steht dir ausgezeichnet."],
 ["Kleines Geständnis","Manchmal schaue ich dich an und denke: Wie habe ausgerechnet ich so viel Glück gehabt?","Glück ist, wenn das Leben plötzlich deinen Namen trägt."],
 ["Vier Wochen","Vier Wochen Geschenk – und du bist selbst immer noch das größte Geschenk in meinem Leben.","Liebe verpackt man am besten in gemeinsame Zeit."],
 ["Dreißig ♥","Dreißig Tage! Du siehst: Ich kann sogar zählen, wenn es um Romantik geht.","Die Liebe zählt nicht die Tage. Sie macht die Tage zählen."],
 ["Lieblingschaos","Unser Leben ist nicht immer ordentlich. Aber es ist unseres – und mit dir ist selbst das Chaos liebenswert.","Perfektion vergeht. Gemeinsames Chaos bleibt."],
 ["Deine Geduld","Danke für deine Geduld mit mir. Ich arbeite daran. Also… gedanklich auf jeden Fall.","Geduld ist Liebe in bequemen Schuhen."],
 ["Nah bei dir","Eine Umarmung von dir löst nicht jedes Problem. Aber sie macht jedes ein bisschen kleiner.","Manchmal passen zwei ganze Welten in eine Umarmung."],
 ["Schöne Aussicht","Meine liebste Aussicht? Du, wenn du glücklich bist.","Glück steht dir besser als jedes Kleid."],
 ["Noch fünf","Nur noch fünf Türchen. Keine Sorge: Meine Liebe hat kein Ablaufdatum.","Ein Kalender endet. Ein Wir nicht."],
 ["Für immer jung","Vierzig ist nur achtzehn mit zweiundzwanzig Jahren Erfahrung – und deutlich besserem Geschmack.","Alter ist eine Zahl. Ausstrahlung ist zeitlos."],
 ["Unser Rhythmus","Wir müssen nicht immer im Takt sein. Hauptsache, wir tanzen weiter zusammen.","Liebe ist Musik, die auch Pausen versteht."],
 ["Vorfreude","Noch zwei Tage bis zum Finale – und nur wenige bis zu unserem Konzertabend.","Vorfreude ist das Herzklopfen der Zukunft."],
 ["Fast am Ziel","Morgen öffnet sich das letzte Türchen. Heute sage ich einfach: Ich liebe unser Leben mit dir.","Das Beste liegt nicht hinter uns. Es lebt mit uns."],
 ["Vierzig Tage. Für dich.","Das letzte Türchen – aber ganz sicher nicht die letzte Überraschung. Danke, dass es dich gibt. Ich liebe dich.","Vierzig Tage enden hier. Wir zwei gehen weiter."]
];

const days = document.querySelector('#days'), dialog = document.querySelector('#dayDialog');
const fmt = d => new Intl.DateTimeFormat('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}).format(d);
const today = new Date(); today.setHours(0,0,0,0);
const unlocked = 40;

entries.forEach((entry,i)=>{
 const date = new Date(START); date.setDate(START.getDate()+i); const open = true;
 const b=document.createElement('button'); b.className='day'; b.disabled=!open;
 b.innerHTML=`<img src="assets/tag${String(i+1).padStart(2,'0')}.jpg" alt="" loading="lazy"><span class="meta"><strong>Tag ${i+1}</strong><small>${fmt(date)}</small></span>${open?'':'<span class="lock" aria-hidden="true">⌁</span>'}`;
 b.setAttribute('aria-label',open?`Tag ${i+1} öffnen`:`Tag ${i+1}, öffnet am ${fmt(date)}`);
 b.addEventListener('click',()=>showDay(i,date)); days.append(b);
});
function showDay(i,date){const e=entries[i]; dialogImage.src=`assets/tag${String(i+1).padStart(2,'0')}.jpg`;dialogImage.alt=`Erinnerungsfoto für Tag ${i+1}`;dialogDate.textContent=fmt(date);dialogTitle.textContent=e[0];dialogText.textContent=e[1];dialogQuote.textContent=e[2];concert.hidden=i!==0;dialog.showModal();}
document.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open)dialog.close()});
