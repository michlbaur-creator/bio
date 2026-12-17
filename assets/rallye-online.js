/* Online-Modus der Rallyes (Fauna, später Flora)
   Freunde spielen gemeinsam, jeder auf seinem Gerät. Ohne Konto und ohne eigenen Server:
   Die Geräte verbinden sich direkt (WebRTC). Zum Finden nutzt PeerJS seinen kostenlosen
   Vermittlungsdienst 0.peerjs.com; Spieldaten laufen direkt von Gerät zu Gerät.
   Das Gerät, das den Raum eröffnet, ist der Gastgeber und führt das Spiel. Die anderen
   sehen ein Spiegelbild und schicken ihre Klicks hinüber.
   Braucht ../assets/peerjs.min.js (PeerJS 1.5.5, MIT-Lizenz). */
(function () {
  'use strict';
  const PRAEFIX = 'mibaso-rallye-';
  const WOERTER = ['HUMMEL', 'IGEL', 'DACHS', 'FUCHS', 'MEISE', 'ELSTER', 'KAUZ', 'WIESEL', 'MARDER', 'FALTER', 'KAEFER', 'SPECHT', 'AMSEL', 'FINK', 'HASE', 'UHU', 'STAR', 'ZEISIG', 'OTTER', 'LIBELLE', 'GRILLE', 'MOLCH', 'KROETE', 'BIENE'];
  const zufall = n => Math.floor(Math.random() * n);
  const neuerCode = () => WOERTER[zufall(WOERTER.length)] + '-' + (10 + zufall(90));
  const normCode = s => String(s || '').toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS')
    .replace(/[^A-Z0-9]+/g, ' ').trim().replace(/^([A-Z]+) ?([0-9]+)$/, '$1-$2').replace(/ /g, '-');
  const peerId = (spiel, code) => PRAEFIX + spiel + '-' + code.toLowerCase();
  // Für Tests kann ein eigener Vermittlungsdienst eingetragen werden (localStorage mibaso.peer)
  function peerOpts() { try { const o = JSON.parse(localStorage.getItem('mibaso.peer') || 'null'); if (o) return o; } catch (e) {} return { debug: 0 }; }
  function meineId() {
    let id = null;
    try { id = localStorage.getItem('mibaso.online.id'); } catch (e) {}
    if (!id) { id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); try { localStorage.setItem('mibaso.online.id', id); } catch (e) {} }
    return id;
  }
  const PING = 4000, STILLE = 13000;

  /* ---------- Gastgeber ---------- */
  function gastgeber(spiel, wunschCode, on) {
    let peer = null, code = wunschCode || neuerCode(), aus = false, versuche = 0;
    const gaeste = new Map(); // id -> { conn, zuletzt }
    function starte() {
      if (aus) return;
      peer = new window.Peer(peerId(spiel, code), peerOpts());
      peer.on('open', () => { versuche = 0; on.offen && on.offen(code); });
      peer.on('error', e => {
        if (aus) return;
        if (e.type === 'unavailable-id') {
          peer.destroy();
          // Ein fester Code (Spiel fortsetzen) ist vielleicht noch kurz belegt: etwas warten
          if (wunschCode && ++versuche < 8) setTimeout(starte, 2500);
          else { wunschCode = null; code = neuerCode(); starte(); }
          return;
        }
        if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(e.type)) { on.status && on.status('netz'); return; }
        if (e.type === 'peer-unavailable') return;
        on.fehler && on.fehler(e);
      });
      peer.on('disconnected', () => {
        if (aus) return;
        on.status && on.status('netz');
        setTimeout(() => { if (!aus && peer && peer.disconnected && !peer.destroyed) try { peer.reconnect(); } catch (e) {} }, 1500);
      });
      peer.on('connection', conn => {
        conn.on('data', m => {
          if (!m || typeof m !== 'object') return;
          const g = conn.gastId && gaeste.get(conn.gastId);
          if (g && g.conn === conn) g.zuletzt = Date.now();
          if (m.t === 'pong') return;
          if (m.t === 'hallo' && typeof m.id === 'string') {
            const alt = gaeste.get(m.id);
            if (alt && alt.conn !== conn) { alt.ersetzt = true; try { alt.conn.close(); } catch (e) {} }
            conn.gastId = m.id; gaeste.set(m.id, { conn, zuletzt: Date.now() });
            on.verbunden && on.verbunden(m.id, m);
            return;
          }
          if (g && g.conn === conn) on.nachricht && on.nachricht(conn.gastId, m);
        });
        const zu = () => { const g = conn.gastId && gaeste.get(conn.gastId); if (g && g.conn === conn) { gaeste.delete(conn.gastId); on.weg && on.weg(conn.gastId); } };
        conn.on('close', zu); conn.on('error', zu);
      });
    }
    // Lebenszeichen: wer lange stumm ist, gilt als weg
    const uhr = setInterval(() => {
      const jetzt = Date.now();
      gaeste.forEach((g, id) => {
        if (jetzt - g.zuletzt > STILLE) { gaeste.delete(id); try { g.conn.close(); } catch (e) {} on.weg && on.weg(id); return; }
        sendeAn(g.conn, { t: 'ping' });
      });
      if (peer && peer.disconnected && !peer.destroyed && !aus) try { peer.reconnect(); } catch (e) {}
    }, PING);
    function sendeAn(conn, m) { try { if (conn.open) conn.send(m); } catch (e) {} }
    starte();
    return {
      get code() { return code; },
      verbunden: id => gaeste.has(id),
      an(id, m) { const g = gaeste.get(id); if (g) sendeAn(g.conn, m); },
      alle(m) { gaeste.forEach(g => sendeAn(g.conn, m)); },
      schliessen() {
        if (aus) return; aus = true; clearInterval(uhr);
        gaeste.forEach(g => sendeAn(g.conn, { t: 'tschuess' }));
        setTimeout(() => { try { peer && peer.destroy(); } catch (e) {} }, 300);
      }
    };
  }

  /* ---------- Gast ---------- */
  function gast(spiel, code, hallo, on) {
    let peer = null, conn = null, aus = false, zuletzt = 0, warVerbunden = false, fehlversuche = 0, plan = null;
    const ziel = peerId(spiel, code);
    function neu(wann) { if (aus) return; clearTimeout(plan); plan = setTimeout(verbinde, wann); }
    function verbinde() {
      if (aus) return;
      if (!peer || peer.destroyed) {
        peer = new window.Peer(peerOpts());
        peer.on('open', oeffne);
        peer.on('error', e => {
          if (aus) return;
          if (e.type === 'peer-unavailable') {
            fehlversuche++;
            on.status && on.status(warVerbunden ? 'weg' : 'nichtda', fehlversuche);
            neu(warVerbunden ? 3000 : 2500);
            return;
          }
          on.status && on.status('netz', fehlversuche);
          try { peer.destroy(); } catch (x) {}
          peer = null; neu(3000);
        });
        peer.on('disconnected', () => { if (!aus && peer && !peer.destroyed) setTimeout(() => { try { if (peer && peer.disconnected && !peer.destroyed) peer.reconnect(); } catch (e) {} }, 1000); });
      } else if (peer.open) oeffne();
      else neu(1500);
    }
    function oeffne() {
      if (aus) return;
      const c = peer.connect(ziel, { reliable: true });
      conn = c;
      c.on('open', () => {
        if (conn !== c) return;
        fehlversuche = 0; warVerbunden = true; zuletzt = Date.now();
        c.send(hallo());
        on.verbunden && on.verbunden();
      });
      c.on('data', m => {
        if (conn !== c || !m || typeof m !== 'object') return;
        zuletzt = Date.now();
        if (m.t === 'ping') { try { c.send({ t: 'pong' }); } catch (e) {} return; }
        if (m.t === 'tschuess') { beenden(); on.ende && on.ende(); return; }
        on.nachricht && on.nachricht(m);
      });
      const zu = () => { if (conn !== c || aus) return; conn = null; on.status && on.status('weg'); neu(1500); };
      c.on('close', zu); c.on('error', zu);
      // Kommt die Verbindung nicht zustande, nach einer Weile neu versuchen
      setTimeout(() => { if (conn === c && !c.open && !aus) { try { c.close(); } catch (e) {} conn = null; fehlversuche++; on.status && on.status(warVerbunden ? 'weg' : 'zaeh', fehlversuche); neu(500); } }, 12000);
    }
    const uhr = setInterval(() => {
      if (aus) return;
      if (conn && conn.open && Date.now() - zuletzt > STILLE) { try { conn.close(); } catch (e) {} conn = null; on.status && on.status('weg'); neu(300); }
    }, 2000);
    // Kommt das Gerät aus dem Ruhezustand zurück: Verbindung prüfen
    const sichtbar = () => { if (document.visibilityState === 'visible' && !aus && (!conn || !conn.open)) neu(200); };
    document.addEventListener('visibilitychange', sichtbar);
    function beenden() { aus = true; clearInterval(uhr); clearTimeout(plan); document.removeEventListener('visibilitychange', sichtbar); try { conn && conn.close(); } catch (e) {} setTimeout(() => { try { peer && peer.destroy(); } catch (e) {} }, 200); }
    verbinde();
    return {
      senden(m) { try { if (conn && conn.open) { conn.send(m); return true; } } catch (e) {} return false; },
      get offen() { return !!(conn && conn.open); },
      beenden
    };
  }

  /* ---------- DOM abgleichen: nur ändern, was sich geändert hat (Animationen laufen weiter) ---------- */
  const vorlage = document.createElement('template');
  function abgleich(alt, html) {
    vorlage.innerHTML = html;
    abgleichKnoten(alt, vorlage.content);
  }
  function abgleichKnoten(alt, neu) {
    if (alt.nodeType === 1 && neu.nodeType === 1) {
      for (const a of [...alt.attributes]) if (!neu.hasAttribute(a.name)) alt.removeAttribute(a.name);
      for (const a of neu.attributes) if (alt.getAttribute(a.name) !== a.value) alt.setAttribute(a.name, a.value);
      if ('disabled' in alt && alt.disabled !== neu.hasAttribute('disabled')) alt.disabled = neu.hasAttribute('disabled');
    }
    const ak = [...alt.childNodes], nk = [...neu.childNodes];
    nk.forEach((n, i) => {
      const a = ak[i];
      if (!a) { alt.appendChild(n.cloneNode(true)); return; }
      if (a.nodeType !== n.nodeType || a.nodeName !== n.nodeName || (n.nodeType === 1 && a.id !== n.id)) { alt.replaceChild(n.cloneNode(true), a); return; }
      if (n.nodeType !== 1) { if (a.nodeValue !== n.nodeValue) a.nodeValue = n.nodeValue; return; }
      abgleichKnoten(a, n);
    });
    for (let i = ak.length - 1; i >= nk.length; i--) ak[i].remove();
  }

  /* ---------- Pfad zu einem Element (für weitergeleitete Klicks) ---------- */
  function pfad(el, wurzel) {
    const p = [];
    for (let e = el; e && e !== wurzel; e = e.parentElement) { const v = e.parentElement; if (!v) return null; p.unshift([...v.children].indexOf(e)); }
    return p;
  }
  const merkmal = el => [el.tagName, el.id || '', el.dataset.w || '', el.dataset.k || '', el.dataset.s || '', (el.textContent || '').trim().slice(0, 24)].join('|');
  function finde(wurzel, p, m) {
    let e = wurzel;
    for (const i of p || []) { e = e && e.children[i]; }
    if (e && merkmal(e) === m) return e;
    // Notlösung: gleiches Merkmal irgendwo in der Wurzel
    const teile = String(m).split('|');
    const kandidaten = [...wurzel.querySelectorAll(teile[0].toLowerCase())].filter(x => merkmal(x) === m);
    return kandidaten.length === 1 ? kandidaten[0] : null;
  }

  /* ---------- Bildschirm wach halten (wo der Browser es kann) ---------- */
  let wachSperre = null, wachGewuenscht = false;
  async function wachHalten(an) {
    wachGewuenscht = an;
    try {
      if (an && !wachSperre && navigator.wakeLock && document.visibilityState === 'visible') { wachSperre = await navigator.wakeLock.request('screen'); wachSperre.addEventListener('release', () => { wachSperre = null; }); }
      if (!an && wachSperre) { await wachSperre.release(); wachSperre = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (wachGewuenscht && document.visibilityState === 'visible') wachHalten(true); });

  window.RallyeOnline = { gastgeber, gast, neuerCode, normCode, meineId, abgleich, abgleichKnoten, pfad, merkmal, finde, wachHalten, verfuegbar: () => !!window.Peer && !!window.RTCPeerConnection };
})();
