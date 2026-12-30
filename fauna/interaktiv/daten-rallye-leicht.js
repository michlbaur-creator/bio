/* Fragen für „Die leichte Fauna-Rallye“: ohne Lernpfad-Wissen lösbar, mit wenig Lesetext.
   Von Hand geschrieben, einfach hier ändern. Aufbau:
   T      = Bilder: Kürzel: [Name, Bild unter fauna/images/ oder em:Emoji]
   B(...) = Frage mit Bildern als Antwort: Frage | richtige Bilder-Kürzel | falsche (Leerzeichen dazwischen) | Satz danach | Bild zur Frage
   W(...) = Frage mit drei kurzen Antworten: Frage | richtig | falsch | falsch | Satz danach | Bild
   S(...) = Stimmt das? Satz | ja oder nein | Satz danach | Bild */
{
const T = {
  hund: ['Hund', 'garten/hund-2'], katze: ['Katze', 'kaltekost/katze'], huhn: ['Huhn', 'nestwerk/ort-huhn'], igel: ['Igel', 'rallye/leicht/igel'], eich: ['Eichhörnchen', 'fig-emil'],
  hummel: ['Hummel', 'garten/hummel'], biene: ['Honigbiene', 'honigbiene'], falter: ['Schmetterling', 'garten/falter'], libelle: ['Libelle', 'garten/libelle'], storch: ['Storch', 'garten/storch-2'],
  wildschwein: ['Wildschwein', 'fig-willi'], fledermaus: ['Fledermaus', 'fig-fiete'], schwalbe: ['Schwalbe', 'fig-schorsch'], elster: ['Elster', 'fig-elsa'], spinne: ['Spinne', 'tier-spinne'],
  regenwurm: ['Regenwurm', 'tier-regenwurm'], marienkaefer: ['Marienkäfer', 'rallye/leicht/marienkaefer'], raupe: ['Raupe', 'rallye/leicht/raupe'], heuschrecke: ['Heuschrecke', 'tier-heuschrecke'], fuchs: ['Fuchs', 'rallye/leicht/fuchs'],
  hase: ['Hase', 'rallye/leicht/hase'], ente: ['Ente', 'rallye/leicht/ente'], wolf: ['Wolf', 'rallye/leicht/wolf'], assel: ['Assel', 'tier-assel'], ohrwurm: ['Ohrwurm', 'tier-ohrwurm'], nachtfalter: ['Nachtfalter', 'nachtfalter'],
  amsel: ['Amsel', 'rallye/leicht/amsel'], rotkehlchen: ['Rotkehlchen', 'rallye/leicht/rotkehlchen'], specht: ['Specht', 'rallye/leicht/buntspecht'], meise: ['Kohlmeise', 'rallye/leicht/kohlmeise'], blaumeise: ['Blaumeise', 'rallye/leicht/blaumeise'],
  haeher: ['Eichelhäher', 'rallye/leicht/eichelhaeher'], sperber: ['Sperber', 'rallye/leicht/sperber'], kleiber: ['Kleiber', 'rallye/leicht/kleiber'], spatz: ['Spatz', 'rallye/leicht/haussperling'], taube: ['Taube', 'rallye/leicht/ringeltaube'], star: ['Star', 'rallye/leicht/star'],
  kraehe: ['Krähe', 'rallye/leicht/rabenkraehe'], buchfink: ['Buchfink', 'rallye/leicht/buchfink'], stieglitz: ['Stieglitz', 'rallye/leicht/stieglitz'], gimpel: ['Gimpel', 'rallye/leicht/gimpel'], kernbeisser: ['Kernbeißer', 'rallye/leicht/kernbeisser'],
  kuh: ['Kuh', 'em:🐄'], pferd: ['Pferd', 'em:🐎'], schwein: ['Schwein', 'em:🐖'], schaf: ['Schaf', 'em:🐑'], ziege: ['Ziege', 'em:🐐'], hahn: ['Hahn', 'em:🐓'], maus: ['Maus', 'em:🐁'], frosch: ['Frosch', 'em:🐸'],
  schnecke: ['Schnecke', 'em:🐌'], eule: ['Eule', 'em:🦉'], schwan: ['Schwan', 'em:🦢'], eidechse: ['Eidechse', 'em:🦎'], ameise: ['Ameise', 'em:🐜'], fisch: ['Fisch', 'em:🐟'],
  /* Dinge und Lebensräume */
  _nuss: ['Haselnuss', 'nuss'], _eichel: ['Eichel', 'eichel'], _pfuetze: ['Pfütze', 'nestwerk/ort-pfuetze'], _stein: ['Stein', 'nestwerk/ort-moos'], _zaun: ['Zaun', 'nestwerk/ort-zaun'], _brot: ['Brot', 'kaltekost/ort-brot'],
  _knoedel: ['Meisenknödel', 'kaltekost/ort-knoedel'], _laub: ['Laubhaufen', 'garten/igel-1'], _teich: ['Teich', 'garten/teich'], _nest: ['Nest', 'garten/nest-2'], _kueken: ['Küken', 'garten/nest-3'], _leernest: ['leeres Nest', 'garten/nest-1'],
  _kasten: ['Nistkasten', 'kaltekost/ort-hoehle'], _futterhaus: ['Futterhaus', 'garten/futter-3'], _tanne: ['Fichte', 'kaltekost/ort-fichte'], _baum: ['Baumstamm', 'kaltekost/ort-rinde'], _hecke: ['Hecke', 'kaltekost/ort-hecke'],
  _loewenzahn: ['Löwenzahn', 'sammelflug/bluete-loewe'], _mohn: ['Mohn', 'sammelflug/bluete-mohn'], _klee: ['Klee', 'sammelflug/bluete-rotklee'], _gaense: ['Gänseblümchen', 'sammelflug/bluete-gaense'], _glocke: ['Glockenblume', 'sammelflug/bluete-glocke'],
  _wiese: ['Blumenwiese', 'wiese-sommer'], _rasen: ['Rasen', 'wiese-kurzmahd'], _larve: ['Larve', 'rallye/leicht/marienkaeferlarve'],
  _ei: ['Ei', 'verw-voll-1-ei'], _raupe2: ['Raupe', 'verw-voll-2-raupe'], _puppe: ['Puppe', 'verw-voll-3-puppe'], _falter2: ['Falter', 'verw-voll-4-falter'],
  _blatt1: ['frisch', 'blatt-1-frisch'], _blatt2: ['angeknabbert', 'blatt-2-angefressen'], _blatt3: ['nur Adern', 'blatt-3-skelett'], _blatt5: ['Erde', 'blatt-5-humus'],
  _snKern: ['Kernbeißer', 'schnabel-kernbeisser'], _snEis: ['Eisvogel', 'schnabel-eisvogel'], _snBuss: ['Bussard', 'schnabel-maeusebussard'], _snEnte: ['Ente', 'schnabel-stockente'], _snMeise: ['Blaumeise', 'schnabel-blaumeise'], _snSpecht: ['Specht', 'schnabel-buntspecht'],
  _nestElster: ['Elster', 'nest-elster'], _nestAmsel: ['Amsel', 'nest-amsel'], _nestFink: ['Buchfink', 'nest-buchfink'], _nestSpecht: ['Specht', 'nest-buntspecht'], _nestSchwalbe: ['Schwalbe', 'nestwerk/nest-schwalbe'],
  _spielt: ['will spielen', 'hund-spielen'], _droht: ['droht', 'hund-drohend'], _bangt: ['hat Angst', 'hund-aengstlich'], _freut: ['freut sich', 'hund-freundlich'],
  _chi: ['Chihuahua', 'rasse-chihuahua'], _dogge: ['Dogge', 'rasse-dogge'], _dackel: ['Dackel', 'rasse-dackel'], _husky: ['Husky', 'rasse-husky'], _mops: ['Mops', 'rasse-mops'], _bernh: ['Bernhardiner', 'rasse-bernhardiner'], _collie: ['Border Collie', 'rasse-border-collie'], _schaeferhund: ['Schäferhund', 'rasse-schaeferhund'],
  _sonne: ['Sonnenblume', 'em:🌻'], _apfel: ['Apfel', 'em:🍎'], _schoko: ['Schokolade', 'em:🍫'], _pommes: ['Pommes', 'em:🍟'], _bonbon: ['Bonbon', 'em:🍬'], _moehre: ['Möhre', 'em:🥕'], _wasser: ['Wasser', 'em:💧'], _gift: ['Gift', 'em:☠️'], _eis: ['Eis', 'em:🍦'], _wurst: ['Wurst', 'em:🌭'], _erdnuss: ['Erdnuss ohne Salz', 'em:🥜'], _auto: ['Auto', 'em:🚗']
};
const J = n => 'durchsjahr/' + n + '.jpg';
const opt = k => { if (!T[k]) throw new Error('Bild fehlt: ' + k); return { id: k, name: T[k][0], bild: T[k][1], tier: k[0] !== '_' }; };
const bildVon = b => !b ? undefined : T[b] ? T[b][1] : b;
let nr = 0;
const B = (f, ja, nein, fb, bild, v) => ({ id: 'l' + (++nr), typ: 'bildwahl', f, opts: [ja, ...nein.split(' ')].map(opt), r: 0, fb: fb || '', bild: bildVon(bild), verdeckt: v });
const W = (f, ja, n1, n2, fb, bild) => ({ id: 'l' + (++nr), typ: 'mc', f, a: [ja, n1, n2], r: 0, fb: fb || '', bild: bildVon(bild) });
const S = (f, ja, fb, bild) => ({ id: 'l' + (++nr), typ: 'mc', stimmt: 1, f, a: ['👍 Stimmt', '👎 Stimmt nicht'], r: ja ? 0 : 1, fb, bild: bildVon(bild) });
/* Suchlupe: Ausschnitt x/y in Prozent, z = Vergrößerung in Prozent. Schatten: nur der Umriss. */
const LU = (k, x, y, z, nein, fb) => ({ id: 'l' + (++nr), typ: 'mc', f: 'Wer ist das?', a: [T[k][0], ...nein.split(' ').map(n => T[n][0])], r: 0, fb: fb || '', lupe: [T[k][1], x, y, z], aufloesung: T[k][1], tier: T[k][0] });
const SCH = (k, nein) => ({ id: 'l' + (++nr), typ: 'mc', f: 'Wessen Schatten ist das?', a: [T[k][0], ...nein.split(' ').map(n => T[n][0])], r: 0, fb: '', schatten: T[k][1], aufloesung: T[k][1], tier: T[k][0] });
const SORT = (titel, l1, l2, eins, zwei, warum = {}) => ({ id: 's' + (++nr), titel, bins: [{ k: 'a', l: l1.slice(l1.indexOf(' ') + 1), em: l1.split(' ')[0] }, { k: 'b', l: l2.slice(l2.indexOf(' ') + 1), em: l2.split(' ')[0] }],
  karten: [...eins.split(' ').map(k => [k, 'a']), ...zwei.split(' ').map(k => [k, 'b'])].map(([k, w]) => ({ id: 's' + nr + k, t: T[k][0], img: T[k][1], w, fb: warum[k] || '' })) });

const fragen = {
  /* ---------- Frühling: Vögel, Nester, Tierkinder ---------- */
  vogel: [
    B('Wer legt keine Eier?', 'igel', 'ente storch falter', 'Igelkinder kommen lebend zur Welt und trinken Milch.'),
    B('Wer ist kein Vogel?', 'fledermaus', 'schwalbe elster huhn', 'Sie hat Fell und keine Federn.'),
    B('Wer trommelt am Baum?', 'specht', 'ente storch schwalbe', 'Das heißt: Hier wohne ich!'),
    B('Wer klappert mit dem Schnabel?', 'storch', 'amsel elster ente', 'So begrüßen sich Störche.'),
    B('Wer brütet oben auf dem Schornstein?', 'storch', 'ente rotkehlchen specht'),
    B('Wer schwimmt am besten?', 'ente', 'huhn specht amsel', 'Sie hat Schwimmhäute zwischen den Zehen.'),
    B('Wer zieht Würmer aus dem Rasen?', 'amsel', 'schwalbe storch blaumeise', 'Sie zieht sie mit dem Schnabel heraus.'),
    B('Was braucht die Schwalbe für ihr Nest?', '_pfuetze', '_brot _stein _zaun', 'Dort holt sie feuchten Lehm.', J(27)),
    B('Wer hat einen gelben Schnabel?', 'amsel', 'elster kraehe rotkehlchen', 'Das Männchen ist schwarz, der Schnabel leuchtet gelb.'),
    B('Wer hat den längsten Schwanz?', 'elster', 'rotkehlchen spatz blaumeise'),
    B('Wer legt die größten Eier?', 'storch', 'meise amsel schwalbe', 'Großer Vogel, großes Ei.'),
    B('Wer fliegt nur ein kurzes Stück?', 'huhn', 'schwalbe storch taube', 'Hühner laufen und scharren lieber.'),
    W('Was bekommen die Küken?', 'Raupen', 'Brot', 'Milch', 'Raupen sind weich und machen stark.', J('04')),
    W('Wie viele Eier liegen im Nest?', '9', '8', '10', '', J('03')),
    W('Was tut die Meise mit den Hundehaaren?', 'Ihr Nest polstern', 'Sie auffressen', 'Sich verkleiden', 'So liegen die Eier weich und warm.', J(16)),
    W('Ein junger Vogel sitzt im Gras. Was tust du?', 'In Ruhe lassen', 'Mit nach Hause nehmen', 'In die Luft werfen', 'Seine Eltern sind in der Nähe und füttern ihn.', J(20)),
    W('Warum setzt sich ein Vogel auf seine Eier?', 'Damit sie warm bleiben', 'Damit sie platt werden', 'Weil er müde ist', '', '_nest'),
    W('Du findest ein Nest mit Eiern. Was tust du?', 'Leise weitergehen', 'Ein Ei mitnehmen', 'Die Eier zudecken', 'Sonst haben die Eltern Angst.', '_nest'),
    W('Warum singen die Meisen im Frühling?', 'Sie suchen einen Partner', 'Ihnen ist kalt', 'Sie haben Hunger', 'Und sie rufen: Hier wohne ich!', J('01')),
    W('Die Ente war im Wasser und ist trocken. Warum?', 'Ihre Federn sind eingefettet', 'Sie hat ein Handtuch', 'Sie war nur kurz drin', 'Am fettigen Gefieder perlt das Wasser ab.', 'ente'),
    S('Vögel haben Zähne.', 0, 'Nein. Sie haben einen Schnabel.', 'rotkehlchen'),
    S('Alle Vögel können fliegen.', 0, 'Nein. Strauß und Pinguin können es nicht.', 'schwalbe'),
    S('Der Kuckuck baut ein eigenes Nest.', 0, 'Nein. Er legt sein Ei in ein fremdes Nest.', '_leernest'),
    SCH('schwalbe', 'fledermaus storch'), SCH('storch', 'huhn schwan'), SCH('fledermaus', 'schwalbe falter'),
    LU('huhn', 92, 5, 330, 'ente storch'), LU('storch', 66, 8, 330, 'schwan ente')
  ],
  /* ---------- Sommer: Wiese und Krabbeltiere ---------- */
  wiese: [
    B('Wer hat acht Beine?', 'spinne', 'biene marienkaefer heuschrecke'),
    B('Wer macht Honig?', 'biene', 'falter marienkaefer libelle'),
    B('Wer war früher eine Raupe?', 'falter', 'spinne heuschrecke regenwurm'),
    B('Wer springt am weitesten?', 'heuschrecke', 'raupe marienkaefer regenwurm', 'Sie hat lange Sprungbeine.'),
    B('Wer hat gar keine Beine?', 'regenwurm', 'raupe assel ohrwurm'),
    B('Wer trägt sein Haus mit sich herum?', 'schnecke', 'regenwurm raupe spinne'),
    B('Wer frisst Blattläuse?', 'marienkaefer', 'biene falter regenwurm', 'Darum ist er im Garten so beliebt.'),
    B('Wer spinnt ein Netz?', 'spinne', 'ameise heuschrecke marienkaefer'),
    B('Wer wohnt in der Erde?', 'regenwurm', 'libelle falter heuschrecke', 'Er gräbt Gänge und macht die Erde locker.'),
    B('Wer gehört nicht dazu?', 'spinne', 'biene marienkaefer falter', 'Sie hat acht Beine, die anderen haben sechs.'),
    B('Wer gehört nicht dazu?', 'regenwurm', 'hummel libelle falter', 'Alle anderen können fliegen.'),
    B('Aus welcher Blume wird eine Pusteblume?', '_loewenzahn', '_mohn _klee _gaense'),
    B('Wo finden Bienen am meisten Futter?', '_wiese', '_rasen _stein _zaun', 'Im kurzen Rasen blüht fast nichts.'),
    B('Wer ist nachts unterwegs?', 'fledermaus', 'biene schwalbe hummel', 'Sie fängt im Dunkeln Mücken.'),
    B('Wer schwirrt gern über dem Teich?', 'libelle', 'raupe regenwurm spinne', 'Dort jagt sie Mücken.'),
    W('Was trinkt der Schmetterling?', 'Süßen Blütensaft', 'Milch', 'Limonade', 'Er saugt ihn mit seinem Rüssel.', 'falter'),
    W('Wie viele Beine hat ein Käfer?', '6', '4', '8', 'Alle Insekten haben sechs Beine.', 'marienkaefer'),
    W('Was mag der Igel im Salatbeet?', 'Die Schnecken', 'Den Salat', 'Die Blumen', 'Käfer und Larven frisst er noch lieber.', J(63)),
    W('Was macht der Igel, wenn der Fuchs kommt?', 'Er rollt sich zur Kugel', 'Er klettert auf einen Baum', 'Er beißt den Fuchs', 'An die Stacheln traut sich kaum jemand heran.', J(65)),
    W('Was trinken Igelkinder?', 'Milch von der Mutter', 'Wasser aus der Pfütze', 'Blütensaft', 'Igel sind Säugetiere, so wie wir.', J(54)),
    S('Die Punkte zeigen, wie alt der Marienkäfer ist.', 0, 'Nein. Er behält immer gleich viele Punkte.', 'marienkaefer'),
    S('Libellen können stechen.', 0, 'Nein. Sie haben keinen Stachel.', 'libelle'),
    S('Schmetterlinge haben vier Flügel.', 1, 'Ja, zwei auf jeder Seite.', 'falter'),
    SCH('libelle', 'biene heuschrecke'), SCH('falter', 'biene fledermaus'), SCH('heuschrecke', 'spinne libelle'), SCH('spinne', 'assel heuschrecke'),
    LU('hummel', 52, 45, 330, 'katze raupe'), LU('falter', 22, 20, 330, 'marienkaefer libelle'), LU('marienkaefer', 62, 45, 330, 'falter hummel'), LU('raupe', 45, 50, 380, 'frosch heuschrecke')
  ],
  /* ---------- Auf dem Hof ---------- */
  haustier: [
    B('Wessen Kind heißt Kalb?', 'kuh', 'pferd schaf schwein'),
    B('Wessen Kind heißt Fohlen?', 'pferd', 'kuh ziege hund'),
    B('Wessen Kind heißt Lamm?', 'schaf', 'schwein pferd huhn'),
    B('Wessen Kind heißt Ferkel?', 'schwein', 'schaf kuh katze'),
    B('Wessen Kind heißt Welpe?', 'hund', 'huhn schaf pferd'),
    B('Von wem kommt die Wolle?', 'schaf', 'kuh schwein huhn'),
    B('Wer fängt auf dem Hof die Mäuse?', 'katze', 'kuh schaf huhn'),
    B('Wer kräht am Morgen?', 'hahn', 'kuh hund katze'),
    B('Welches Tier ist mit dem Hausschwein verwandt?', 'wildschwein', 'igel schaf hund', 'Das Hausschwein stammt vom Wildschwein ab.'),
    B('Von wem stammt der Hund ab?', 'wolf', 'fuchs katze wildschwein', 'Alle Hunde, auch der kleinste Dackel.'),
    B('Wer frisst nur Pflanzen?', 'schaf', 'hund katze fuchs'),
    B('Wer gehört nicht auf den Bauernhof?', 'wolf', 'kuh schaf schwein'),
    B('Welcher Hund will spielen?', '_spielt', '_droht _bangt _freut', 'Vorne tief, hinten hoch: Spiel mit mir!', '', 1),
    B('Welcher Hund hat Angst?', '_bangt', '_spielt _droht _freut', 'Er duckt sich und zieht den Schwanz ein.', '', 1),
    B('Welcher Hund friert am schnellsten?', '_chi', '_husky _bernh _schaeferhund', 'Er ist klein und hat ein dünnes Fell.'),
    B('Welcher Hund zieht im Schnee den Schlitten?', '_husky', '_mops _dackel _chi', 'Er hat ein dickes Fell und viel Ausdauer.'),
    B('Welcher Hund passt in einen Dachsbau?', '_dackel', '_dogge _bernh _schaeferhund', 'Kurze Beine und schmal: Dafür wurde er gezüchtet.'),
    B('Was frisst das Pferd gern?', '_moehre', '_wurst _schoko _eis'),
    W('Darfst du einen fremden Hund streicheln?', 'Erst den Besitzer fragen', 'Ja, immer', 'Nur ganz schnell', '', 'hund'),
    W('Der Hund frisst gerade. Was tust du?', 'Ihn in Ruhe lassen', 'Ihn streicheln', 'Den Napf wegziehen', 'Beim Fressen will er nicht gestört werden.', 'garten/hund-1'),
    W('Was tun Hühner gern im Sand?', 'Baden', 'Schwimmen', 'Eier vergraben', 'Der Staub hilft gegen Milben im Gefieder.', 'huhn'),
    S('Katzen landen fast immer auf den Pfoten.', 1, 'Ja. Sie drehen sich blitzschnell in der Luft.', 'katze'),
    S('Schweine sind dumm.', 0, 'Nein. Sie lernen so gut wie Hunde.', 'haustier/hausschwein-stroh.jpg'),
    S('Kühe geben Milch, sobald sie groß sind.', 0, 'Nein. Erst wenn sie ein Kalb bekommen haben.', 'kuh'),
    SCH('katze', 'hund wildschwein'), SCH('hund', 'katze wildschwein'), SCH('huhn', 'schwan ente'), SCH('wildschwein', 'hund katze'),
    LU('katze', 84, 34, 300, 'hund fuchs'), LU('wildschwein', 96, 62, 300, 'hund igel'), LU('hund', 66, 14, 300, 'katze wildschwein')
  ],
  /* ---------- Herbst ---------- */
  zug: [
    B('Wer fliegt im Herbst nach Afrika?', 'schwalbe', 'meise specht elster'),
    B('Wer bleibt im Winter hier?', 'specht', 'storch schwalbe', 'Im Holz findet er auch im Winter Futter.'),
    B('Wer vergräbt Nüsse?', 'eich', 'igel schwalbe fledermaus'),
    B('Wer versteckt Eicheln im Boden?', 'haeher', 'schwalbe ente storch', 'Der Eichelhäher! Der Name verrät ihn.'),
    B('Wo schläft der Igel im Winter?', '_laub', '_teich _nest _futterhaus', 'Im Laub ist es trocken und geschützt.'),
    B('Wer frisst im Wald gern Eicheln?', 'wildschwein', 'schwalbe biene falter'),
    B('Was frisst das Eichhörnchen?', '_nuss', '_brot _stein _bonbon'),
    B('Was frisst die Schwalbe nie?', '_nuss', 'biene falter nachtfalter', 'Sie fängt nur Insekten in der Luft.', 'schwalbe'),
    W('Wer fliegt in der Luft wie ein großes V?', 'Wildgänse', 'Hühner', 'Spechte', 'Das spart Kraft. Vorne wechseln sie sich ab.'),
    W('Was wächst aus einer Eichel?', 'Eine Eiche', 'Eine Tanne', 'Ein Pilz', '', '_eichel'),
    W('Warum fliegen die Schwalben weg?', 'Es gibt bald keine Mücken mehr', 'Sie mögen kein Laub', 'Sie wollen baden gehen', 'Im Winter würden sie hier verhungern.', J(31)),
    W('Warum sitzen so viele auf dem Draht?', 'Sie reisen bald zusammen ab', 'Sie sind festgeklebt', 'Dort ist es warm', 'Schwalben sammeln sich vor der langen Reise.', J(31)),
    W('Was baut der Igel mit den Blättern?', 'Sein Winternest', 'Eine Leiter', 'Ein Versteck für Nüsse', '', J(58)),
    W('Was sucht der Igel unter den Äpfeln?', 'Käfer und Würmer', 'Apfelmus', 'Nüsse', 'Im Fallobst wimmelt es von kleinen Tieren.', J(56)),
    W('Was stört den Igel hier?', 'Das Laub wird weggesaugt', 'Der Mann hat Hunger', 'Es ist zu dunkel', 'Laub ist sein Bett und seine Speisekammer.', J(68)),
    W('Wohin mit dem Laub im Garten?', 'Einen Haufen liegen lassen', 'Alles in die Mülltonne', 'Auf die Straße', 'Darin überwintern Igel, Käfer und viele andere.', '_laub'),
    W('Was tun Zugvögel vor der Reise?', 'Viel fressen', 'Koffer packen', 'Nichts mehr fressen', 'Das Fett ist ihr Treibstoff.', 'storch'),
    W('Was wird aus altem Laub?', 'Neue Erde', 'Neue Steine', 'Neue Blätter', 'Würmer, Asseln und Pilze helfen dabei.', '_blatt2'),
    S('Igel tragen Äpfel auf den Stacheln.', 0, 'Nein. Das ist ein Märchen.', 'igel'),
    S('Eichhörnchen finden alle Nüsse wieder.', 0, 'Nein. Aus den vergessenen wachsen neue Sträucher.', 'eich'),
    S('Viele Zugvögel fliegen auch nachts.', 1, 'Ja. Dann ist die Luft kühl und ruhig.', 'wiese-nacht'),
    SCH('eich', 'katze fuchs'), SCH('fledermaus', 'falter libelle'), SCH('schwalbe', 'ente libelle'),
    LU('eich', 18, 22, 300, 'wildschwein igel'), LU('igel', 28, 45, 330, 'wildschwein maus'), LU('fuchs', 12, 75, 330, 'katze eich', 'Weiße Schwanzspitze: der Fuchs!')
  ],
  /* ---------- Winter ---------- */
  winter: [
    B('Wer verschläft den ganzen Winter?', 'igel', 'hase fuchs amsel'),
    B('Wer schläft mit dem Kopf nach unten?', 'fledermaus', 'igel eich hase'),
    B('Wer hoppelt auch im Winter herum?', 'hase', 'igel fledermaus falter'),
    B('Wen siehst du an Weihnachten bestimmt nicht?', 'schwalbe', 'amsel hase specht', 'Sie ist jetzt in Afrika.'),
    B('Wer hat das wärmste Fell?', 'fuchs', 'regenwurm frosch eidechse'),
    B('Wer singt auch im Winter?', 'rotkehlchen', 'storch schwalbe ente', 'Es verteidigt auch im Winter sein Revier.'),
    B('Wer gehört nicht dazu?', 'hase', 'igel fledermaus', 'Die anderen beiden halten Winterschlaf.'),
    B('Wer liegt starr im Versteck, wenn es friert?', 'frosch', 'fuchs hase amsel', 'Er wird erst im Frühling wieder munter.'),
    B('Womit hilfst du Vögeln bei Schnee?', '_futterhaus', '_brot _stein _auto'),
    W('Was macht die Meise gegen die Kälte?', 'Sie plustert sich auf', 'Sie zieht eine Mütze an', 'Sie taucht im Teich', 'Die Luft im Gefieder hält warm wie eine Daunenjacke.', 'winter/meise-aufgeplustert.jpg'),
    W('Du findest im Januar einen schlafenden Igel.', 'Schlafen lassen', 'Aufwecken', 'Ins Bett legen', 'Aufwachen kostet ihn viel Kraft.', J(59)),
    W('Was muss man hier wissen?', 'Im Laub schläft ein Igel', 'Laub ist giftig', 'Die Gabel ist zu klein', 'Laubhaufen erst im Frühling wegräumen.', J(72)),
    W('Der Hund hat den Igel gefunden. Was nun?', 'Den Hund wegrufen', 'Den Igel wecken', 'Beide füttern', '', J(73)),
    W('Was suchen die Meisen bei Eis und Schnee?', 'Wasser zum Trinken', 'Eine Eisbahn', 'Einen Schneemann', 'Eine Schale mit frischem Wasser hilft ihnen sehr.', J(24)),
    W('Wo ist der Regenwurm im Winter?', 'Tief in der Erde', 'In Afrika', 'Oben im Schnee', 'Dort unten friert es nicht.', 'regenwurm'),
    W('Was frisst der Hase im Winter?', 'Rinde und Knospen', 'Mäuse', 'Gar nichts', '', 'hase'),
    W('Wo sind die Fische, wenn der Teich zufriert?', 'Unten am Grund', 'Im Eis', 'An Land', 'Unten bleibt das Wasser flüssig.', '_teich'),
    W('Wozu legt der Fuchs den Schwanz um sich?', 'Als warme Decke', 'Als Kissen für Mäuse', 'Als Versteck für Futter', '', 'faehrte/fuchs.jpg'),
    S('Eichhörnchen schlafen den ganzen Winter durch.', 0, 'Nein. Sie wachen oft auf und holen sich Futter.', 'eich'),
    S('Unter dem Schnee ist es wärmer als darüber.', 1, 'Ja. Schnee hält warm wie eine Decke.', 'winter/spuren-schnee.jpg'),
    S('Hasen legen Eier.', 0, 'Nein, nicht einmal zu Ostern.', 'hase'),
    S('Fledermäuse fressen sich vor dem Winterschlaf dick.', 1, 'Ja. Davon leben sie dann viele Monate.', 'fledermaus'),
    SCH('eich', 'igel hase'), SCH('katze', 'eich hund'),
    LU('fuchs', 90, 62, 330, 'hase igel'), LU('hase', 62, 33, 330, 'fuchs eich'), LU('meise', 40, 55, 330, 'amsel specht'), LU('katze', 5, 65, 330, 'wildschwein eich')
  ],
  /* ---------- Am Futterhaus ---------- */
  futterhaus: [
    B('Wer hat eine orange Brust?', 'rotkehlchen', 'amsel blaumeise elster', '', '', 1),
    B('Wer ist ganz schwarz?', 'kraehe', 'spatz kleiber gimpel', '', '', 1),
    B('Wer hat eine blaue Mütze?', 'blaumeise', 'meise spatz amsel', '', '', 1),
    B('Wer hat ein rotes Gesicht?', 'stieglitz', 'meise taube kleiber', '', '', 1),
    B('Wer hat blaue Streifen am Flügel?', 'haeher', 'buchfink taube spatz', '', '', 1),
    B('Wer ist über und über gepunktet?', 'star', 'kraehe taube amsel', '', '', 1),
    B('Wer hat eine rote Hose an?', 'specht', 'elster meise star', 'Der Buntspecht ist unter dem Schwanz knallrot.', '', 1),
    B('Wer gehört nicht dazu?', 'eich', 'amsel meise spatz', 'Es ist kein Vogel. Futter klaut es trotzdem gern.'),
    B('Was dürfen Vögel fressen?', '_knoedel', '_brot _schoko _pommes', 'Brot quillt im Bauch auf. Es ist nicht gut für sie.'),
    B('Welche Kerne mögen Meisen?', '_sonne', '_bonbon _eis _pommes', 'Sonnenblumenkerne!'),
    B('Wer ist der Größte?', 'kraehe', 'blaumeise rotkehlchen spatz'),
    B('Wer ist der Kleinste?', 'blaumeise', 'taube kraehe elster'),
    B('Wer gurrt?', 'taube', 'specht meise rotkehlchen'),
    B('Vor wem haben Vögel am Futterhaus Angst?', 'katze', 'igel hase regenwurm'),
    B('Wer jagt andere Vögel?', 'sperber', 'taube spatz rotkehlchen', 'Er ist ein Greifvogel.'),
    W('Welcher Knödel ist gefährlich?', 'Der im grünen Netz', 'Der in der Spirale', 'Keiner von beiden', 'Vögel können sich im Netz verfangen.', J(23)),
    W('Wo könnte sich hier eine Katze verstecken?', 'Im Busch', 'Im Futterhaus', 'Im Himmel', 'Darum steht ein Futterhaus besser etwas frei.', J(14)),
    W('Dieser Vogel ist krank. Was hilft den anderen?', 'Das Futterhaus putzen', 'Mehr Brot', 'Laute Musik', 'Im schmutzigen Futterhaus stecken sie sich an.', J(21)),
    W('Wo hängt ein Nistkasten gut?', 'Hoch am Baum', 'Unten im Gras', 'Im Keller', 'Dort kommt die Katze nicht so leicht hin.', '_kasten'),
    W('Wie viele Meisen sitzen hier?', '5', '4', '6', '', J('09')),
    W('Wer sitzt hier?', 'Ein Rotkehlchen', 'Ein Storch', 'Eine Elster', '', 'foto-rotkehlchen'),
    W('Wer hängt hier am Knödel?', 'Ein Specht', 'Eine Ente', 'Eine Amsel', '', 'foto-buntspecht'),
    S('Brot ist gutes Vogelfutter.', 0, 'Nein. Es quillt auf und schimmelt schnell.', '_brot'),
    S('Vögel brauchen auch im Winter Wasser.', 1, 'Ja, wenn alles gefroren ist, sogar besonders.', J(24)),
    S('Eine Meise ist so schwer wie eine Tafel Schokolade.', 0, 'Nein. Sie wiegt nur so viel wie ein Riegel davon.', 'meise'),
    LU('rotkehlchen', 45, 30, 330, 'amsel spatz'), LU('haeher', 42, 42, 380, 'specht elster', 'An den blauen Federn erkennst du den Eichelhäher.'), LU('stieglitz', 18, 8, 330, 'taube meise'), LU('specht', 85, 12, 330, 'amsel taube'), LU('star', 55, 45, 330, 'taube meise')
  ]
};
/* Knifflig: hier muss man nachdenken, schätzen oder genau hinsehen */
const profi = {
  vogel: [
    B('Welcher Schnabel knackt harte Kerne?', '_snKern', '_snEis _snEnte _snMeise', 'Dick und stark wie eine Zange.', '', 1),
    B('Welcher Schnabel reißt Fleisch?', '_snBuss', '_snEnte _snMeise _snSpecht', 'Er hat vorne einen scharfen Haken.', '', 1),
    B('Welcher Schnabel stößt wie ein Speer ins Wasser?', '_snEis', '_snKern _snBuss _snEnte', 'So fängt der Eisvogel Fische.', '', 1),
    B('Welches Nest hat ein Dach?', '_nestElster', '_nestAmsel _nestFink _nestSpecht', 'Die Elster schützt so ihre Eier vor Krähen.', '', 1),
    B('Welches Nest ist aus Lehm gebaut?', '_nestSchwalbe', '_nestAmsel _nestFink _nestSpecht', 'Schwalben kleben viele kleine Lehmkugeln zusammen.', '', 1),
    B('Wessen Kinder können gleich schwimmen?', 'ente', 'amsel schwalbe specht', 'Die Küken laufen schon am ersten Tag zum Wasser.'),
    W('Ein Kuckucksei soll nicht auffallen. Wie sieht es aus?', 'Wie die anderen Eier', 'Knallrot', 'Riesengroß', 'Darum merken die Pflegeeltern oft nichts.', '_nest'),
    W('Spechteier sind weiß. Warum macht das nichts?', 'In der dunklen Höhle sieht sie keiner', 'Weiße Eier schmecken nicht', 'Der Specht malt sie an', 'Eier in offenen Nestern sind meist getarnt.', 'nest-buntspecht'),
    W('Vogelknochen sind innen hohl. Wozu?', 'So ist der Vogel leichter', 'So schwimmt er schneller', 'So passt mehr Futter hinein', 'Leichtbau, wie beim Flugzeug.', 'voegel/skelett.jpg'),
    W('Was will der Specht am Nistkasten?', 'Er will an die Küken', 'Er will die Meisen besuchen', 'Er repariert das Dach', 'Manchmal frisst er junge Vögel. Ein Blech am Loch hilft.', J(19)),
    W('Die Ente brütet am Boden. Welche Farbe hilft ihr?', 'Braun', 'Weiß', 'Gelb', 'So sieht der Fuchs sie schlecht.', 'rallye/leicht/ente'),
    W('Warum hackt die Meise gegen den Spiegel?', 'Sie sieht dort einen Gegner', 'Sie findet sich schön', 'Der Spiegel schmeckt gut', 'Sie erkennt sich nicht selbst.', J(15)),
    W('Wie viele Raupen holen Meiseneltern am Tag?', 'Viele hundert', 'Etwa zehn', 'Zwei oder drei', 'Neun Schnäbel wollen gefüttert werden!', J('04')),
    W('Der Pfütze fehlt etwas. Was braucht die Schwalbe?', 'Feuchten Matsch', 'Blumen', 'Fische', 'Aus trockener Erde kann sie kein Nest bauen.', J(39)),
    W('Warum jagen die Schwalben den Falken?', 'Gemeinsam vertreiben sie ihn', 'Sie wollen mit ihm spielen', 'Sie wollen ihn fressen', 'Zusammen sind sie mutig.', J(37)),
    S('Federn bestehen aus Horn, so wie Fingernägel.', 1, 'Ja, und auch der Schnabel ist aus Horn.', 'elster')
  ],
  wiese: [
    B('Wer kann auch rückwärts fliegen?', 'libelle', 'storch schwan ente', 'Sie bewegt jeden Flügel einzeln.'),
    B('Was wird aus dieser Larve?', 'marienkaefer', 'falter libelle spinne', 'Vorher wird sie noch eine Puppe.', '_larve'),
    B('Die Raupe frisst das Blatt. Wer frisst die Raupe?', 'meise', 'biene hase schaf'),
    B('Wer schmeckt mit den Füßen?', 'falter', 'huhn igel frosch', 'So prüft er, ob ein Blatt gut für seine Raupen ist.'),
    B('Wer frisst am Boden altes Laub?', 'assel', 'biene spinne libelle', 'So wird aus Laub wieder Erde.', '_blatt2'),
    B('Wer ist am schwersten?', 'hummel', 'biene marienkaefer ameise'),
    W('Der Marienkäfer ist knallrot. Was sagt das den Vögeln?', 'Ich schmecke eklig!', 'Ich bin eine Beere!', 'Ich bin müde!', 'Rot ist eine Warnfarbe.', 'marienkaefer'),
    W('Wozu hat der Schmetterling „Augen“ auf den Flügeln?', 'Er erschreckt damit Vögel', 'Er kann damit sehen', 'Er wärmt sich damit', 'Es sind nur Muster.', 'falter'),
    W('Die Spinne klebt nicht am eigenen Netz. Warum?', 'Nicht alle Fäden kleben', 'Sie trägt Schuhe', 'Sie fliegt darüber', 'Sie läuft vor allem auf den trockenen Fäden.', 'spinne'),
    W('Ohne Bienen gäbe es viel weniger …', 'Äpfel', 'Kartoffeln', 'Regen', 'Bienen bestäuben die Apfelblüten.', 'biene'),
    W('Warum mäht man eine Blumenwiese nur selten?', 'Damit viel blühen kann', 'Damit das Gras nicht friert', 'Damit man Hasen sieht', 'Blüten sind Futter für Bienen und Falter.', '_wiese'),
    W('2 Marienkäfer und 1 Spinne. Wie viele Beine?', '20', '18', '24', '6 + 6 + 8 = 20'),
    W('3 Bienen, 1 Regenwurm. Wie viele Beine?', '18', '22', '24', 'Der Regenwurm hat keine.'),
    W('Wie weit fliegen Bienen für ein Glas Honig?', 'Mehr als einmal um die Erde', 'Einmal ums Haus', 'Bis zum nächsten Dorf', 'Zusammengezählt über 40 000 Kilometer.', 'biene'),
    W('Zwei Igel laufen nachts im Kreis. Warum?', 'Er will ihr gefallen', 'Sie haben sich verlaufen', 'Sie üben für ein Rennen', 'Das geht oft stundenlang so.', J(52)),
    S('Schnecken haben tausende winzige Zähne.', 1, 'Ja, auf ihrer Zunge. Die ist rau wie eine Feile.', 'schnecke'),
    S('Alle Bienen leben in einem Bienenstock.', 0, 'Nein. Die meisten Bienenarten leben allein.', 'tier-wildbiene')
  ],
  haustier: [
    B('Wer kaut sein Futter zweimal?', 'kuh', 'pferd hund schwein', 'Sie holt das Gras wieder hoch und kaut noch einmal.'),
    B('Wer kann im Stehen schlafen?', 'pferd', 'hund katze huhn', 'So kann es bei Gefahr sofort losrennen.'),
    B('Welcher Hund droht?', '_droht', '_spielt _bangt _freut', 'Steif und mit gerunzelter Schnauze: Abstand halten!', '', 1),
    B('Welcher Hund hütet Schafe?', '_collie', '_mops _chi _dackel', 'Er treibt sie allein mit seinem Blick.'),
    B('Welcher Hund suchte früher Menschen im Schnee?', '_bernh', '_mops _dackel _chi', 'Er ist groß, stark und hat ein dickes Fell.'),
    B('Wessen Kind heißt Frischling?', 'wildschwein', 'fuchs wolf ziege'),
    B('Wer hat die feinste Nase?', 'hund', 'huhn frosch schnecke', 'Er riecht sogar, wer gestern hier war.'),
    W('Frischlinge haben Streifen. Wozu?', 'So sieht man sie im Wald schlecht', 'Damit sie nicht frieren', 'Damit man sie zählen kann', 'Licht und Schatten im Wald sind auch gestreift.', 'haustier/wildschwein-frischlinge.jpg'),
    W('Wozu hat die Katze Schnurrhaare?', 'Zum Tasten im Dunkeln', 'Zum Putzen', 'Zum Schnurren', 'Sie spürt damit, ob sie durch eine Lücke passt.', 'katze'),
    W('Wie viel Gras frisst eine Kuh am Tag?', 'So viel, wie ein Erwachsener wiegt', 'Einen Eimer voll', 'Eine Handvoll', 'Ungefähr 70 Kilo!', 'kuh'),
    W('Wie viele Eier legt ein Huhn am Tag?', 'Höchstens eins', 'Zwei bis drei', 'Zehn', 'Für ein Ei braucht es etwa einen ganzen Tag.', 'huhn'),
    W('Wo ist die Schwalbe vor der Katze sicher?', 'Oben auf dem Balken', 'Unten im Stroh', 'Neben der Katze', '', J(45)),
    W('3 Hunde und 2 Hühner. Wie viele Beine?', '16', '20', '14', '12 + 4 = 16'),
    W('Warum hechelt der Hund, wenn es heiß ist?', 'Er kühlt sich ab', 'Er hat Hunger', 'Er will bellen', 'Schwitzen kann er fast nur an den Pfoten.', 'hund'),
    W('Warum schnüffelt der Hund an jedem Baum?', 'Er riecht, wer da war', 'Er sucht Eicheln', 'Er zählt die Bäume', 'Für ihn ist das wie Zeitung lesen.', 'hund'),
    S('Alle Hunderassen stammen vom Wolf ab.', 1, 'Ja, vom Dackel bis zur Dogge.', 'hunderassen')
  ],
  zug: [
    B('Wer pflanzt aus Versehen Bäume?', 'haeher', 'ente schwalbe fuchs', 'Aus vergessenen Eicheln wachsen Eichen.'),
    B('Wer ist leicht wie ein Brief und fliegt nach Afrika?', 'schwalbe', 'storch huhn taube', 'Sie wiegt nur etwa 20 Gramm.'),
    B('Welches Blatt liegt schon am längsten da?', '_blatt3', '_blatt1 _blatt2', 'Erst sind Löcher drin, dann bleiben nur die Adern.', '', 1),
    B('Wer legt sich keinen Vorrat an?', 'igel', 'eich haeher maus', 'Er frisst sich lieber dick und schläft.'),
    W('Warum fliegen Wildgänse im V?', 'So sparen sie Kraft', 'So finden sie Futter', 'So bleiben sie trocken', 'Jede nutzt den Aufwind der Vorderen.'),
    W('Wie weit fliegt ein Storch bis nach Südafrika?', '10 000 Kilometer', '100 Kilometer', '1000 Kilometer', 'Er braucht dafür viele Wochen.', 'storch'),
    W('Störche segeln auf warmer Luft. Wo fehlt sie?', 'Über dem Meer', 'Über Wiesen', 'Über Feldern', 'Darum machen Störche einen Umweg um das Mittelmeer.', 'zone-zug'),
    W('Wie finden Zugvögel nachts den Weg?', 'Mit den Sternen', 'Mit den Laternen', 'Mit einer Karte', 'Sie spüren auch das Magnetfeld der Erde.', 'wiese-nacht'),
    W('Was ist über der Wüste so schwer?', 'Kein Wasser, kein Futter', 'Zu viele Bäume', 'Zu viel Schnee', 'Viele Vögel fressen sich vorher ein Fettpolster an.', J(33)),
    W('Warum werfen Bäume im Herbst ihr Laub ab?', 'Sonst vertrocknen sie', 'Das Laub ist zu schwer', 'Damit Igel es warm haben', 'Blätter verdunsten Wasser. Im Winter kommt zu wenig nach.', '_blatt1'),
    W('Wie viele Eicheln versteckt ein Eichelhäher?', 'Mehrere tausend', 'Etwa zwanzig', 'Genau hundert', '', 'haeher'),
    W('Der Eichelhäher schreit laut. Was heißt das?', 'Achtung, Gefahr!', 'Das Essen ist fertig!', 'Gute Nacht!', 'Alle Tiere im Wald hören auf seine Warnung.', J(22)),
    W('Was wirbelt der Mähdrescher für die Schwalbe auf?', 'Insekten', 'Regenwürmer', 'Brot', 'Darum fliegen Schwalben gern hinterher.', J(44)),
    W('Was ist für Igel nachts am gefährlichsten?', 'Autos', 'Eulen', 'Regen', 'Einrollen hilft gegen Autos leider nicht.', J(62)),
    S('Störche fressen auch Heuschrecken.', 1, 'Ja, in Afrika sogar riesige Mengen.', 'storch'),
    S('Junge Kuckucke fliegen mit ihren Eltern nach Afrika.', 0, 'Nein, ganz allein. Der Weg ist ihnen angeboren.')
  ],
  winter: [
    B('Eine Spur endet mitten im Feld. Wer war das?', 'amsel', 'hase fuchs katze', 'Ein Vogel! Er ist weggeflogen.', 'winter/spuren-schnee.jpg'),
    B('Eine Spur endet am Baumstamm. Wer war das?', 'eich', 'hase igel wildschwein', 'Es ist hinaufgeklettert.', '_baum'),
    B('Wer hört eine Maus unter dem Schnee?', 'fuchs', 'huhn ente taube', 'Dann springt er im hohen Bogen darauf.'),
    B('Wer muss sich erst in der Sonne aufwärmen?', 'eidechse', 'hund amsel fuchs', 'Eidechsen sind so warm wie ihre Umgebung.'),
    B('Wer macht die kleinste Spur im Schnee?', 'maus', 'fuchs hase ente'),
    B('Wer bekommt im Winter kein dickes Fell?', 'ente', 'fuchs wildschwein hase', 'Sie hat Federn, kein Fell.'),
    W('Was passiert, wenn der Igel im Winter aufwacht?', 'Er verbraucht sein Fett', 'Er bekommt Stacheln', 'Er fliegt fort', 'Zu oft geweckt, reicht das Fett nicht bis zum Frühling.', J(59)),
    W('Wie schnell schlägt sein Herz im Winterschlaf?', 'Nur ein paar Mal pro Minute', 'So schnell wie deins', 'Viel schneller als deins', 'Sonst schlägt es fast 200-mal pro Minute.', J(59)),
    W('Warum frieren Enten am Eis nicht fest?', 'Ihre Füße sind selbst eiskalt', 'Sie tragen Socken', 'Sie hüpfen immer', 'Kalte Füße tauen das Eis nicht an.', 'rallye/leicht/ente'),
    W('Was hält die Meise unter den Federn warm?', 'Luft', 'Wolle', 'Fett aus dem Knödel', 'Darum plustert sie sich auf.', 'winter/meise-aufgeplustert.jpg'),
    W('Für Mäuse ist hoher Schnee …', 'ein warmes Dach', 'viel zu heiß', 'ein Futter', 'Darunter ist es wärmer, und der Bussard sieht sie nicht.', 'maus'),
    W('Es schneit im April. Was fehlt der Schwalbe?', 'Fliegende Insekten', 'Ein Mantel', 'Körner', 'Bei Kälte fliegt keine Mücke.', J(41)),
    W('Wo wartet der Marienkäfer auf den Frühling?', 'In einer trockenen Ritze', 'Im Bienenstock', 'In Afrika', 'Oft sitzen viele dicht beieinander.', 'marienkaefer'),
    W('Warum bleibt im Garten ein alter Stängel stehen?', 'Darin überwintern Insekten', 'Er blüht im Winter', 'Er hält den Zaun', 'Drinnen schlafen zum Beispiel junge Wildbienen.', 'tier-wildbiene'),
    S('Ein Zitronenfalter kann draußen Frost überleben.', 1, 'Ja. Er hat ein Frostschutzmittel im Körper.'),
  ],
  futterhaus: [
    B('Wer läuft kopfüber den Baum hinunter?', 'kleiber', 'taube ente amsel', 'Das kann bei uns kein anderer Vogel so gut.'),
    B('Wer hat den stärksten Schnabel?', 'kernbeisser', 'rotkehlchen meise star', 'Er knackt sogar Kirschkerne.', '', 1),
    B('Wer knackt Körner?', 'buchfink', 'schwalbe storch sperber', 'Sein Schnabel ist kurz, dick und kräftig.'),
    B('Wer pickt gern alte Äpfel vom Boden?', 'amsel', 'kernbeisser schwalbe sperber', 'Amseln mögen Weiches, zum Beispiel Obst.'),
    W('Alle Vögel sind plötzlich weg. Warum?', 'Ein Sperber ist da', 'Sie haben Mittagspause', 'Es ist zu hell', 'Dann hilft nur: schnell in die Hecke!', J(13)),
    W('Wo kann sich die Meise verstecken?', 'In der dichten Hecke', 'Im Himmel', 'Unter dem Schnee', 'Dort kommt der Sperber nicht gut hinein.', J(11)),
    W('Warum sind Meisen im Winter gern im Trupp?', 'Viele Augen sehen mehr', 'Sie fahren zusammen Ski', 'Allein können sie nicht singen', 'So finden sie Futter und entdecken Feinde.', 'trupp'),
    W('4 Meisen fressen, 2 fliegen weg, 3 kommen. Wie viele?', '5', '4', '9', '4 − 2 + 3 = 5', '_futterhaus'),
    W('Vor dem Fenster liegt ein Vogel. Was ist passiert?', 'Er hat das Glas nicht gesehen', 'Er wollte herein', 'Er macht ein Nickerchen', 'Aufkleber dicht an dicht machen Scheiben sichtbar.'),
    W('Der Specht klemmt einen Zapfen in den Baum. Wozu?', 'So hält er beim Aushacken', 'Als Schmuck', 'Als Haustür', 'Das nennt man Spechtschmiede.', 'specht'),
    W('Das Amsel-Männchen ist schwarz. Und das Weibchen?', 'Braun', 'Weiß', 'Auch schwarz', 'So fällt es beim Brüten nicht auf.', 'amsel'),
    W('Eine Feder fällt aus. Ist die Meise krank?', 'Nein, eine neue wächst nach', 'Ja, sehr', 'Ja, sie ist zu alt', 'Einmal im Jahr wechseln Vögel ihr Gefieder.', J('06')),
    W('Was frisst dieser Vogel?', 'Andere Vögel', 'Körner', 'Gras', 'Der Sperber: Sein Hakenschnabel verrät den Jäger.', 'sperber'),
    S('Spatzen baden gern im Staub.', 1, 'Ja. Das hilft gegen Plagegeister im Gefieder.', 'spatz'),
    S('Ein Specht bekommt vom Klopfen Kopfweh.', 0, 'Nein. Sein Kopf ist dafür gebaut.', 'specht')
  ]
};
const sortier = {
  vogel: [
    SORT('Legt es Eier?', '🥚 Ja', '🍼 Nein', 'huhn falter frosch storch spinne', 'igel hund fledermaus hase', { fledermaus: 'Sie bekommt lebende Junge und gibt Milch.', spinne: 'Auch Spinnen legen Eier.', falter: 'Daraus schlüpfen die Raupen.', frosch: 'Froschlaich sind viele kleine Eier.' }),
    SORT('Ist das ein Vogel?', '🐦 Vogel', '✋ Kein Vogel', 'schwalbe huhn schwan ente elster', 'fledermaus libelle hummel falter', { fledermaus: 'Sie hat Fell, keine Federn.' })
  ],
  wiese: [
    SORT('Kann es fliegen?', '🕊️ Fliegt', '👣 Fliegt nicht', 'hummel falter libelle marienkaefer nachtfalter', 'raupe regenwurm spinne assel', { marienkaefer: 'Die Flügel liegen unter den roten Deckeln.' }),
    SORT('Wie viele Beine?', '🐝 Sechs', '❌ Nicht sechs', 'biene heuschrecke marienkaefer libelle ameise', 'spinne regenwurm huhn assel', { spinne: 'Sie hat acht Beine.', assel: 'Sie hat vierzehn Beine!' })
  ],
  haustier: [
    SORT('Wo lebt es?', '🏠 Beim Menschen', '🌲 Wild', 'hund kuh huhn schaf pferd', 'fuchs wildschwein eich storch wolf'),
    SORT('Fell oder Federn?', '🐻 Fell', '🐥 Federn', 'hund katze fuchs eich fledermaus', 'huhn ente elster eule', { fledermaus: 'Auch die Fledermaus hat ein Fell.' })
  ],
  zug: [
    SORT('Was macht es im Winter?', '✈️ Fliegt fort', '🏡 Bleibt hier', 'storch schwalbe', 'meise specht elster kraehe spatz', { schwalbe: 'Sie braucht fliegende Insekten.' }),
    SORT('Was frisst es?', '🌿 Pflanzen', '🍖 Tiere', 'hase raupe schaf kuh pferd', 'spinne libelle sperber schwalbe', { libelle: 'Sie fängt Mücken im Flug.' })
  ],
  winter: [
    SORT('Was tut es im Winter?', '😴 Ruht versteckt', '🐾 Ist unterwegs', 'igel fledermaus frosch marienkaefer eidechse', 'fuchs hase amsel meise', { marienkaefer: 'Er sitzt starr in einer Ritze.', frosch: 'Er liegt starr in seinem Versteck.' }),
    SORT('Wann ist es wach?', '☀️ Am Tag', '🌙 In der Nacht', 'schwalbe biene huhn falter meise', 'fledermaus igel eule nachtfalter')
  ],
  futterhaus: [
    SORT('Gutes Vogelfutter?', '👍 Ja', '👎 Nein', '_nuss _knoedel _sonne _apfel _erdnuss', '_brot _schoko _pommes _bonbon', { _brot: 'Brot quillt im Bauch auf.' }),
    SORT('Hilft das den Vögeln?', '👍 Ja', '👎 Nein', '_hecke _wasser _kasten _wiese _futterhaus', 'katze _auto _gift _brot', { _hecke: 'Dort sind sie sicher.', _wiese: 'Dort finden sie Raupen und Samen.' })
  ]
};
const REIHE = (f, l, fb) => ({ id: 'r' + (++nr), f, fb: fb || '', karten: l.split(' ').map(k => ({ lab: T[k][0], img: T[k][1] })) });
const alleReihen = {
  vogel: [REIHE('Was kommt zuerst?', '_leernest _nest _kueken'), REIHE('Von klein nach groß', 'marienkaefer meise huhn storch')],
  wiese: [REIHE('Was kommt zuerst?', '_ei _raupe2 _puppe _falter2', 'In der Puppe wird die Raupe zum Schmetterling.'), REIHE('Wenig Beine → viele Beine', 'regenwurm huhn frosch biene spinne', '0, 2, 4, 6 und 8 Beine')],
  haustier: [REIHE('Von klein nach groß', 'maus huhn schaf pferd'), REIHE('Kleiner Hund → großer Hund', '_chi _dackel _schaeferhund _dogge')],
  zug: [REIHE('Was passiert mit dem Blatt?', '_blatt1 _blatt2 _blatt3 _blatt5', 'Kleine Tiere und Pilze machen daraus Erde.'), REIHE('Langsam → schnell', 'schnecke huhn hase')],
  winter: [REIHE('Leicht → schwer', 'marienkaefer rotkehlchen igel wildschwein'), REIHE('Wer frisst wen? Beginne mit der Pflanze', '_loewenzahn hase fuchs')],
  futterhaus: [REIHE('Wer frisst wen? Beginne mit dem Kleinsten', 'raupe blaumeise sperber', 'Die Meise frisst die Raupe, der Sperber die Meise.'), REIHE('Von klein nach groß', 'blaumeise amsel kraehe storch')]
};
/* Wer bin ich? Vier kurze Hinweise, vom schwersten zum leichtesten */
const R = (k, gruppe, ...hinweise) => ({ id: 'w' + k, name: T[k][0], bild: T[k][1], hinweise, gruppe, fb: '' });
const raetselListe = [
  R('igel', 'fell', 'Ich bin nachts unterwegs.', 'Ich fresse gern Käfer.', 'Im Winter schlafe ich.', 'Ich habe Stacheln.'),
  R('eich', 'fell', 'Ich baue mir ein rundes Nest.', 'Ich springe von Ast zu Ast.', 'Ich vergrabe Vorräte.', 'Mein Schwanz ist buschig, und ich liebe Nüsse.'),
  R('fledermaus', 'fell', 'Ich höre besser, als ich sehe.', 'Ich fange Mücken.', 'Ich kann fliegen und bin kein Vogel.', 'Ich schlafe mit dem Kopf nach unten.'),
  R('wildschwein', 'fell', 'Meine Kinder sind gestreift.', 'Ich bade gern im Schlamm.', 'Ich wühle mit der Nase im Boden.', 'Ich grunze.'),
  R('fuchs', 'fell', 'Ich wohne in einem Bau.', 'Ich fange Mäuse.', 'In Geschichten bin ich schlau.', 'Ich bin rot und habe eine weiße Schwanzspitze.'),
  R('hase', 'fell', 'Ich schlafe in einer Mulde.', 'Ich fresse Gras und Kräuter.', 'Ich renne im Zickzack.', 'Ich habe lange Ohren.'),
  R('katze', 'fell', 'Ich schlafe sehr viel.', 'Ich schleiche mich leise an.', 'Ich fange Mäuse.', 'Ich schnurre.'),
  R('hund', 'fell', 'Mein Vorfahr ist der Wolf.', 'Ich habe eine tolle Nase.', 'Ich gehe gern spazieren.', 'Ich belle.'),
  R('storch', 'feder', 'Ich bin sehr groß.', 'Ich fliege nach Afrika.', 'Ich fange Frösche und Mäuse.', 'Ich klappere mit dem roten Schnabel.'),
  R('schwalbe', 'feder', 'Ich fresse im Fliegen.', 'Ich fliege nach Afrika.', 'Mein Nest ist aus Lehm.', 'Mein Schwanz hat zwei lange Spitzen.'),
  R('specht', 'feder', 'Ich habe eine lange Zunge.', 'Ich sitze senkrecht am Stamm.', 'Ich wohne in einer Baumhöhle.', 'Ich trommle.'),
  R('elster', 'feder', 'Mein Nest hat ein Dach.', 'Ich bin sehr schlau.', 'Mein Schwanz ist sehr lang.', 'Ich bin schwarz-weiß. Man nennt mich diebisch.'),
  R('rotkehlchen', 'feder', 'Ich bin klein und zutraulich.', 'Ich singe auch im Winter.', 'Ich suche mein Futter am Boden.', 'Meine Brust ist orange.'),
  R('amsel', 'feder', 'Ich singe abends auf dem Dach.', 'Meine Frau ist braun.', 'Ich ziehe Würmer aus dem Rasen.', 'Ich bin schwarz mit gelbem Schnabel.'),
  R('huhn', 'feder', 'Ich scharre gern.', 'Ich bade im Staub.', 'Ich fliege nicht weit.', 'Ich lege dein Frühstücksei.'),
  R('ente', 'feder', 'Ich fette meine Federn ein.', 'Mein Schnabel ist platt.', 'Ich habe Schwimmhäute.', 'Ich quake.'),
  R('haeher', 'feder', 'Ich warne den ganzen Wald.', 'Ich kann Stimmen nachmachen.', 'Ich habe blaue Federn.', 'Ich vergrabe Eicheln.'),
  R('biene', 'klein', 'Ich habe viele tausend Schwestern.', 'Ich tanze, um den Weg zu zeigen.', 'Ich besuche Blüten.', 'Ich mache Honig.'),
  R('hummel', 'klein', 'Ich fliege schon, wenn es kalt ist.', 'Ich trage einen Pelz.', 'Ich besuche Blüten.', 'Ich bin dick und brumme.'),
  R('spinne', 'klein', 'Ich bin kein Insekt.', 'Ich fange Fliegen.', 'Ich habe acht Beine.', 'Ich spinne ein Netz.'),
  R('marienkaefer', 'klein', 'Im Winter sitze ich in einer Ritze.', 'Ich fresse Blattläuse.', 'Ich soll Glück bringen.', 'Ich bin rot mit Punkten.'),
  R('regenwurm', 'klein', 'Ich atme durch die Haut.', 'Ich mache die Erde locker.', 'Vögel fressen mich gern.', 'Ich habe keine Beine.'),
  R('falter', 'klein', 'Ich schmecke mit den Füßen.', 'Ich habe einen Rüssel.', 'Ich habe bunte Flügel.', 'Früher war ich eine Raupe.'),
  R('libelle', 'klein', 'Als Kind lebte ich im Wasser.', 'Ich kann rückwärts fliegen.', 'Ich jage am Teich.', 'Ich habe vier lange, durchsichtige Flügel.'),
  R('heuschrecke', 'klein', 'Meine Kinder sehen fast aus wie ich.', 'Ich sitze gern im Gras.', 'Ich mache Musik ohne Mund.', 'Ich springe sehr weit.')
];
const Z = ['vogel', 'wiese', 'haustier', 'zug', 'winter', 'futterhaus'];
const jede = f => Object.fromEntries(Z.map((z, i) => [z, f(z, i)]));
const zone = (name, titel, em, farbe, hell, bild, wn, ws, wb, abk, falle) => ({ name, titel, pass: titel, em, farbe, hell, bild, wirt: { n: wn, s: ws, bild: wb }, abk: { em: abk[0], n: abk[1], t: 'Richtig? Dann ab nach vorn!' }, falle: { em: falle[0], n: falle[1], bild: falle[2], t: 'Richtig? Dann bist du gerettet!' } });
window.RALLYE = {
  stand: '2026-12-30',
  zonen: {
    vogel: zone('Frühling', 'Vögel und Nester', '🐣', '#7bb661', '#e3f1d6', 'durchsjahr/05.jpg', 'Buchfink Benno', 'singt in der Hecke', 'rallye/leicht/buchfink', ['🌬️', 'Aufwind'], ['🦅', 'Sperber', 'rallye/leicht/sperber']),
    wiese: zone('Sommer', 'Auf der Wiese', '🌼', '#d9b43c', '#f7efcf', 'wiese-sommer', 'Spinne Karla', 'sitzt in der Blüte', 'karla', ['🕳️', 'Maulwurfsgang'], ['🚜', 'Rasenmäher']),
    haustier: zone('Auf dem Hof', 'Haustiere und ihre Verwandten', '🐕', '#c47a4a', '#f5e2d3', 'haustier/huehner-freiland.jpg', 'Hündin Bella', 'passt auf alle auf', 'wirt-bella', ['🐴', 'Huckepack'], ['🐕', 'Hofhund']),
    zug: zone('Herbst', 'Laub, Nüsse und lange Reisen', '🍂', '#d9803a', '#f8e3cf', 'durchsjahr/56.jpg', 'Storch Adebar', 'packt für Afrika', 'garten/storch-2', ['💨', 'Rückenwind'], ['🌪️', 'Herbststurm']),
    winter: zone('Winter', 'Schnee und Kälte', '❄️', '#6f9fc9', '#e1edf7', 'durchsjahr/71.jpg', 'Igel Ignaz', 'gähnt im Laub', 'wirt-igel', ['🛷', 'Rutschbahn'], ['🧊', 'Glatteis']),
    futterhaus: zone('Am Futterhaus', 'Vögel im Winter', '🏠', '#8a6db0', '#ece5f5', 'durchsjahr/11.jpg', 'Meise Konrad', 'ist immer hungrig', 'wirt-meise', ['🐿️', 'Seilbahn'], ['🐈', 'Katze', 'katze'])
  },
  fragen, profi, sortier,
  bildfragen: jede(() => []),
  raetsel: jede(() => raetselListe),
  reihen: alleReihen,
  figuren: { emil: 'fig-emil', elsa: 'fig-elsa', hilde: 'fig-hilde', willi: 'fig-willi', fiete: 'fig-fiete', schorsch: 'fig-schorsch' },
  tiere: Object.fromEntries(Object.entries(T).filter(([k]) => k[0] !== '_')),
  /* Tiere für Memory, „Wer ist weg?“ und „Zähl mal!“ */
  memo: 'hund katze huhn igel eich hummel falter libelle storch wildschwein fledermaus schwalbe spinne regenwurm marienkaefer raupe heuschrecke fuchs hase ente amsel rotkehlchen specht blaumeise elster haeher'.split(' '),
  zaehl: { hummel: 'Hummeln', falter: 'Schmetterlinge', marienkaefer: 'Marienkäfer', libelle: 'Libellen', eich: 'Eichhörnchen', spinne: 'Spinnen', huhn: 'Hühner', biene: 'Bienen' }
};
}
