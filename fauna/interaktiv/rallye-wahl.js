/* Auswahl der Fauna-Rallye-Fassungen, gemeinsam für alle Startseiten.
   Eine Fassung herausnehmen: ihre Zeile in FASSUNGEN löschen. Einbau: ${rallyeWahl('schule')}
   Die leichte Rallye („Ohne Vorwissen“) steht seit 30.12.2026 nicht mehr zur Wahl, die Seite bleibt für alte Links erreichbar. */
{
const FASSUNGEN = [
  ['klein', 'rallye-klein.html', '🐣', 'Für Jüngere', 'Alles wird vorgelesen'],
  ['schule', 'rallye.html', '🎓', 'Schüler-Version', 'Klasse 5/6, über 500 Fragen']
];
const stil = document.createElement('style');
stil.textContent = `
.rw{margin:14px 0 16px;font-family:var(--sans,system-ui,sans-serif)}.rw h2{margin:0 0 8px;font:700 18px/1.2 var(--sans,system-ui,sans-serif);color:var(--blau,#233D5C);text-align:center}
.rw div{display:grid;grid-template-columns:repeat(var(--rw),minmax(0,1fr));gap:10px}
.rw a{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 6px 12px;background:#fff;border:3px solid var(--linie,#d9cfb8);border-radius:16px;color:var(--blau,#233D5C);text-decoration:none}
.rw i{font:normal 32px/1.15 system-ui,sans-serif}.rw b{font-size:17px;line-height:1.2;margin-top:4px;hyphens:manual}.rw small{font-size:14px;line-height:1.3;color:var(--leise,#5d6b78);margin-top:3px}
.rw em{font:700 13px/1 var(--sans,system-ui,sans-serif);margin-top:auto;padding:6px 10px;border-radius:20px;background:#eee6d2;color:var(--blau,#233D5C);transform:translateY(4px)}
.rw a[aria-current]{background:var(--blau,#233D5C);border-color:var(--blau,#233D5C);color:#fff}.rw a[aria-current] small{color:#dbe5f0}.rw a[aria-current] em{background:#ffd873;color:#233D5C}
@media(max-width:600px){.rw div{gap:6px}.rw a{padding:8px 4px 10px}.rw b{font-size:15px}.rw small{font-size:13px}}`;
document.head.append(stil);
window.rallyeWahl = jetzt => `<nav class="rw" aria-label="Welche Fauna-Rallye?" style="--rw:${FASSUNGEN.length}"><h2>${FASSUNGEN.some(f => f[0] === jetzt) ? `${['', '', 'Zwei', 'Drei'][FASSUNGEN.length]} Fassungen zur Auswahl` : 'Diese Fassung wird nicht mehr gepflegt. Hier geht es weiter:'}</h2><div>${FASSUNGEN.map(([k, url, em, name, text]) => `<a href="${url}"${k === jetzt ? ' aria-current="page"' : ''}><i aria-hidden="true">${em}</i><b>${name.replace('-', '-<wbr>')}</b><small>${text}</small><em>${k === jetzt ? '✓ Gewählt' : 'Wechseln'}</em></a>`).join('')}</div></nav>`;
}
