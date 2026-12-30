#!/usr/bin/env python3
"""
build_bio.py — baut/aktualisiert die Unterrichts-Site bio.mibaso.de aus den
Lernpfaden von flora/ und fauna/.

Aufruf (im Ordner Documents/GitHub):  python3 bio/build_bio.py

Was es tut:
  * kopiert alle interaktiv/*.html aus flora und fauna nach bio/<repo>/interaktiv/
  * kopiert die von den Pfaden referenzierten Bilder (gezielt, nicht die ganzen
    tafeln/fotos-Ordner), dazu assets/ und ueber/ komplett
  * biegt Rücklinks (../index.html usw.) auf die bio-Startseite um
  * erzeugt die bio-Startseite (nach Flora/Fauna gruppiert)
Kopien sind Momentaufnahmen — nach Änderungen an den Originalen einfach neu laufen lassen.
"""
import os, re, shutil, html

def _find_root(start):
    # GitHub-Wurzel = enthält flora, fauna UND media (media wird nie nach bio kopiert,
    # verhindert Selbst-Treffer, sobald bio schon flora/fauna-Kopien enthält).
    p = start
    while p != os.path.dirname(p):
        if all(os.path.isdir(os.path.join(p, d)) for d in ("flora", "fauna", "media")):
            return p
        p = os.path.dirname(p)
    return os.path.dirname(os.path.dirname(start))

# Quellen- und Zielordner: in der CI per Umgebungsvariablen gesetzt, lokal automatisch.
ROOT = os.environ.get("BIO_SRC_ROOT") or _find_root(os.path.dirname(os.path.abspath(__file__)))
BIO = os.environ.get("BIO_OUT")
if not BIO:
    _cands = [os.path.join(ROOT, "bio", "bio"), os.path.join(ROOT, "bio")]
    BIO = next((c for c in _cands if os.path.isdir(os.path.join(c, ".git"))), os.path.join(ROOT, "bio"))

REPOS = [
    {"key": "flora", "label": "Flora Mibaso", "emoji": "🌼", "akzent": "#2F4F3E",
     # Pflanzenpass, Waldpass und danach die Flora-Rallye (Würfelspiel zu beiden Pässen).
     # Die Rallye ist ein Highlight („hit“): Sie steht als große Karte ganz oben, siehe _hit_karte().
     "reihenfolge": ["garten", "pass", "pass2", "pass3"],
     "garten": {"href": "../garten/", "emoji": "🏡",
                "eyebrow": "Dein Garten · für Flora und Fauna", "titel": "Mein Naturgarten",
                "sub": "Ein Garten für alle acht Pässe. Pflanzenpass und Waldpass lassen Wiesenblumen und Waldrand wachsen, die Tier-Pässe holen Tiere dazu."},
     "pass": {"href": "pflanzenpass.html", "img": "images/wiese-banner.jpg",
              "eyebrow": "Dein Pflanzenpass · Klasse 5–8", "titel": "Expedition Wiese",
              "sub": "Sechs Stationen zu den Pflanzen der Wiese. Spiel dich zum Wiesen-Meister."},
     "pass2": {"href": "waldpass.html", "img": "images/wald/wald-banner-hell.jpg",
               "eyebrow": "Dein Waldpass · Klasse 5–10", "titel": "Expedition Wald",
               "sub": "Acht Stationen vom Kronendach bis in den Boden. Spiel dich zum Wald-Meister."},
     "pass3": {"href": "interaktiv/rallye.html", "img": "images/banner/rallye.jpg",
               "eyebrow": "Würfelspiel · Klasse 5/6", "titel": "Die Flora-Rallye",
               "sub": "Würfeln, raten, Streiche spielen: das Wettrennen der Samen durch Pflanzenpass und Waldpass, für zwei bis vier Spieler an einem Gerät.",
               "hit": True, "bild_breit": "images/banner/rallye-breit.webp", "farbe": "#2F4F3E",
               "hit_eyebrow": "Würfelspiel · 2–4 Spieler · Kl. 5/6",
               "hit_sub": "Das Wettrennen der Samen durch Pflanzenpass und Waldpass. Würfeln, raten, Streiche spielen: Wer keimt zuerst bei Oma Eiche?"}},
    {"key": "fauna", "label": "Fauna Mibaso", "emoji": "🦋", "akzent": "#233D5C",
     # Reihenfolge der Kacheln = Jahreslauf: Wiese → Vögel → Zugvögel → Winter → Futterhaus,
     # danach Wild & zahm, „Durchs Jahr!“ als Klammer, die Fauna-Rallye (Würfelspiel zu allen sechs Pässen)
     # und die Spielecke. Ganz oben der Naturgarten; darüber als Highlight („hit“) die Fauna-Rallye.
     "reihenfolge": ["leicht", "klein", "garten", "pass", "pass4", "pass6", "pass2", "pass5", "pass3", "pass7", "pass8", "spiele"],
     # Die leichte Rallye (Dez. 2026): dasselbe Brettspiel, aber ohne Vorwissen aus den Pässen und mit wenig Text.
     "leicht": {"href": "interaktiv/rallye-leicht.html", "img": "images/banner/rallye-leicht.jpg",
                "eyebrow": "Würfelspiel · für die ganze Familie", "titel": "Die leichte Fauna-Rallye",
                "sub": "Würfeln, hinschauen, raten: ohne Vorwissen, mit wenig Text und vielen Bildern. Mit Memory und Streichen."},
     # Die kleine Rallye (Dez. 2026) steht direkt unter der großen: für Kinder, die noch nicht gut lesen.
     "klein": {"href": "interaktiv/rallye-klein.html", "img": "images/banner/rallye-klein.jpg",
               "eyebrow": "Würfelspiel · für Jüngere", "titel": "Die kleine Fauna-Rallye",
               "sub": "Große Bilder, einfache Fragen, alles wird vorgelesen. Für Kinder, die noch nicht gut lesen können."},
     "pass": {"href": "interaktiv/wiesenpass.html", "img": "images/banner/wiese.jpg",
              "eyebrow": "Dein Wiesenpass · Klasse 5–8", "titel": "Expedition Wiese",
              "sub": "Die Tiere der Wiese in 7 Stationen, zusammen ca. 70 Min. Sammle Blätter und lass deine Wiese wachsen."},
     "pass2": {"href": "interaktiv/winterpass.html", "img": "images/banner/winter.jpg",
               "eyebrow": "Dein Winterpass · Klasse 5/6", "titel": "Expedition Winter",
               "sub": "Wie Tiere die kalte Zeit überstehen. 2 Teile mit 10 Stationen, ca. 90 Min. Sammle Nüsse für deinen Wintervorrat."},
     "pass3": {"href": "interaktiv/haustierpass.html", "img": "images/banner/haustier.jpg",
               "eyebrow": "Dein Haustierpass · Klasse 5/6", "titel": "Wild & zahm",
               "sub": "Vom Wolf zum Hund, vom Wildschwein zum Hausschwein. 2 Teile mit 10 Stationen, ca. 90 Min. Sammle Knochen für deinen Napf."},
     "pass4": {"href": "interaktiv/vogelpass.html", "img": "images/banner/vogel.jpg",
               "eyebrow": "Dein Vogelpass · Klasse 5/6", "titel": "Vögel – gebaut zum Fliegen",
               "sub": "Federn, Schnäbel, Ei und Nest und ein Schlüssel für 20 Gartenvögel. 2 Teile mit 10 Stationen, ca. 90 Min. Sammle Federn für dein Nest."},
     "pass5": {"href": "interaktiv/futterhauspass.html", "img": "images/futterhaus/fp-gimpel.jpg",
               "eyebrow": "Dein Futterhauspass · Klasse 5/6", "titel": "Vögel am Futterhaus",
               "sub": "Aufstellen, füttern, beobachten: 21 Gäste, ein Film und ein Bilderquiz. 5 Stationen, ca. 50 Min. Sammle Kerne für dein Futterhaus."},
     "pass6": {"href": "interaktiv/zugvogelpass.html", "img": "images/voegel/storch-horst.jpg",
               "eyebrow": "Dein Zugvogelpass · Klasse 5/6", "titel": "Zugvögel – auf großer Reise",
               "sub": "Warum Vögel fortziehen, wann sie kommen und wie sie den Weg finden. 5 Stationen, ca. 45 Min. Flieg mit dem Storch bis nach Südafrika."},
     "pass7": {"href": "interaktiv/durchs-jahr.html", "img": "images/durchsjahr/banner.jpg",
               "eyebrow": "Lernspiel · Klasse 5/6", "titel": "Durchs Jahr! – Das Überlebensspiel",
               "sub": "Als Kohlmeise, Rauchschwalbe oder Igel zwölf Monate überstehen — Nest und Junge, Feinde, Vogelzug und Winterschlaf."},
     "pass8": {"href": "interaktiv/rallye.html", "img": "images/banner/rallye.jpg",
               "eyebrow": "Würfelspiel · Klasse 5/6", "titel": "Die Fauna-Rallye",
               "sub": "Würfeln, raten, Streiche spielen: das große Rennen durch alle sechs Fauna-Pässe, für zwei bis vier Spieler an einem Gerät.",
               "hit": True, "bild_breit": "images/banner/rallye-breit.webp", "farbe": "#233D5C",
               "hit_eyebrow": "Würfelspiel · 2–4 Spieler · Kl. 5/6",
               "hit_sub": "Das große Rennen durch alle sechs Fauna-Pässe. Würfeln, raten, Streiche spielen: Wer erreicht zuerst Eichelhäher Ede?"},
     "garten": {"href": "../garten/", "emoji": "🏡",
                "eyebrow": "Dein Garten · für Flora und Fauna", "titel": "Mein Naturgarten",
                "sub": "Ein Garten für alle acht Pässe. Die Tier-Pässe holen Tiere hinein, Pflanzenpass und Waldpass lassen Beet und Waldrand wachsen."},
     "spiele": {"href": "../spiele/", "emoji": "🎲",
                "eyebrow": "Spielecke · Klasse 5/6", "titel": "Alle Lernspiele und dein Diplom",
                "sub": "Dreizehn Lernspiele auf einen Blick: Sterne sammeln, Rang verbessern und das Naturforscher-Diplom holen."}},
]

# Thematische Gruppen je Repo: (Überschrift, Farbe, [Dateien]). Seit dem Fauna-Stil-
# Umbau (Juli 2026) werden die Farben NICHT mehr benutzt: Gruppen-Titel sind einheitlich
# Honiggold-Kapitälchen mit feiner Linie, Icons tragen die Seiten-Akzentfarbe.
# Nicht zugeordnete Pfade landen unter „Mehr entdecken".
GROUPS = {
    # bio ist verschlankt (Juli 2026): Die Lernpfade stecken komplett in den
    # Forscherpässen. Flora zeigt nur noch die Pässe + „Entdecken"; Fauna
    # zusätzlich die Bestimmen-Werkzeuge. „Wer gehört zur Wiese?" (grundlagen)
    # entfällt hier, weil es bereits Station im Wiesenpass ist.
    "flora": [],
    "fauna": [],
}

# Kursiver Hinweis unter einer Gruppen-Überschrift (wie bei „Entdecken").
GROUP_HINT = {}

# „Mehr entdecken"-Sammelblock (alle nicht zugeordneten Pfade) — seit der
# Verschlankung aus, sonst tauchten die Pass-Stationen wieder als Kacheln auf.
ZEIGE_MEHR = False

# Zusätzliche „Entdecken"-Kacheln, die auf die Original-Apps verlinken (absolute URLs).
# Nur für die Repo-Unterseite (write_sub). Reihenfolge = Kachel-Reihenfolge.
# Tupel: (Ziel-Datei, Icon-Key, Titel, Untertitel).
EXTRA = {
    "flora": {
        "titel": "Entdecken",
        "hinweis": "Diese Kacheln öffnen die Flora-App in einem neuen Tab.",
        "basis": "https://flora.mibaso.de/",
        "badge": "Flora-App",
        "kacheln": [
            ("bestimmen-gefuehrt.html", "frage", "Frag dich durch",
             "Ein paar Fragen — und du landest bei der passenden Pflanze."),
            ("bestimmen.html", "lupe", "Was blüht denn hier?",
             "Alle 150 Pflanzen zum Stöbern, Filtern und Vergleichen."),
            ("sammelpass.html", "abzeichen", "Mein Sammelpass",
             "Deine im Bestimmungstool gefundenen Arten — mit Fortschritt und Abzeichen."),
            ("interaktiv/systematik.html", "sitemap", "Systematik",
             "Vom Pflanzenreich bis zur Familie — klick dich durch."),
            ("quiz/familien-quiz.html", "hier", "Verwandte finden",
             "Vier Pflanzen — drei sind verwandt. Welche fällt aus dem Rahmen?"),
        ],
    },
    "fauna": {
        "titel": "Entdecken",
        "hinweis": "Diese Kacheln öffnen die Fauna-App in einem neuen Tab.",
        "basis": "https://fauna.mibaso.de/",
        "badge": "Fauna-App",
        "kacheln": [
            ("interaktiv/schluessel.html", "frage", "Frag dich durch",
             "Ein paar Fragen — und du landest bei der Gruppe oder beim Schmetterling."),
            ("interaktiv/systematik.html", "sitemap", "Systematik & Ränge",
             "Reich → Stamm → Klasse → … bis zur Art, jede Ebene mit eigener Farbe."),
            ("interaktiv/stammbaum.html", "hier", "Stammbaum der Tiere",
             "Verzweigt & dichotom, Schwerpunkt Insekten – bis hinunter zur Art."),
            ("interaktiv/verwandte-finden.html", "network", "Verwandte finden",
             "Vier Tiere – drei sind verwandt. Welches fällt aus dem Rahmen?"),
        ],
    },
}

# Kleine Linien-Icons je Pfad (Inline-SVG-Innenteil, 24er Raster). Fallback: Blatt.
_G = {
    "leaf":   'M5 21c0-9 7-16 16-16 0 9-7 16-16 16z M6 20c4-4 8-6 12-8',
    "layers": 'M12 3l8 4-8 4-8-4 8-4z M4 12l8 4 8-4 M4 16l8 4 8-4',
    "sprout": 'M12 21v-9 M12 12c-3 0-5-2-5-5 3 0 5 2 5 5z M12 12c0-2.5 2-4.5 5-4.5 0 2.5-2 4.5-5 4.5z',
    "sun":    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4 12H2 M22 12h-2 M5 5l1.5 1.5 M17.5 17.5 19 19 M19 5l-1.5 1.5 M6.5 17.5 5 19',
    "zoom":   'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M20 20l-4.3-4.3',
    "flower": 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M12 9.5V5 M12 14.5V19 M9.5 12H5 M14.5 12H19',
    "cycle":  'M4.5 12a7.5 7.5 0 0 1 12.8-5.3 M19.5 12a7.5 7.5 0 0 1-12.8 5.3 M17 3v4h-4 M7 21v-4h4',
    "network":'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M5 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M19 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M5 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M19 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M6.6 7.4l3.6 3.4 M17.4 7.4l-3.6 3.4 M6.6 16.6l3.6-3.4 M17.4 16.6l-3.6-3.4',
    "wind":   'M4 8h9a3 3 0 1 0-3-3 M4 12h13a3 3 0 1 1-3 3 M4 16h7',
    "tree":   'M12 8a6 6 0 1 0 0 .001 M12 8v13 M8.5 18h7',
    "shield": 'M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z',
    "fork":   'M7 3v5 M7 8a5 5 0 0 0 5 5 M17 3v5 M17 8a5 5 0 0 1-5 5 M12 13v6',
    "sitemap":'M9.5 3h5v4h-5z M3.5 17h5v4h-5z M15.5 17h5v4h-5z M12 7v4 M6 17v-2h12v2 M12 11v2',
    "hier":   'M12 3a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 12 3z M6 17a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 6 17z M18 17a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 18 17z M12 7.6 6.7 15 M12 7.6 17.3 15',
    "biotop": 'M12 21v-6 M12 15c-3 0-5-2-5-5 3 0 5 2 5 5z M12 13c0-2.5 2-4.5 5-4.5 0 2.5-2 4.5-5 4.5z M4 21h16',
    "grass":  'M12 21c0-6 0-9 0-12 M12 21c-2-4-4-6-7-7 M12 21c2-4 4-6 7-7 M8 21c0-3-1-5-3-6 M16 21c0-3 1-5 3-6',
    "alert":  'M12 4l9 16H3l9-16z M12 10v5 M12 17.5h.01',
    "lupe":   'M11 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M15.5 15.5 20 20 M8.5 9.5h5 M11 7v5',
    "frage":  'M9.3 9.2a2.8 2.8 0 1 1 3.9 2.6c-1 .5-1.7 1.1-1.7 2.4 M12 17.4h.01',
    "abzeichen":'M12 3l2.4 1.8 3-.2 1 2.8 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-1 2.8-3-.2L12 21l-2.4-1.8-3 .2-1-2.8-2.4-1.8.9-2.9-.9-2.9 2.4-1.8 1-2.8 3 .2L12 3z M8.8 12.3l2.3 2.2 4.2-4.4',
}
ICON = {
    "pflanze-erklaerung.html": "layers", "pflanze-verstehen.html": "sprout",
    "pflanzen-energie.html": "sun", "bluete-zoom.html": "zoom",
    "bestaeubung-erklaerung.html": "flower", "bestaeubung-animiert.html": "cycle",
    "bluetenoekologie.html": "network", "samenverbreitung.html": "wind",
    "samenreise.html": "wind",
    "jahreszeiten-baum.html": "tree", "kreislauf.html": "cycle",
    "pflanzenstrategien.html": "shield",
    "grundlagen.html": "lupe",
    "schluessel.html": "fork", "systematik.html": "sitemap", "stammbaum.html": "hier",
    "verwandlung.html": "cycle", "bestaeubung.html": "flower", "lebensraum.html": "biotop",
    "nahrungsnetz.html": "network", "wiese-lebt.html": "grass", "insektenschwund.html": "alert",
    "bodenleben.html": "sprout",
}
def _icon(fn):
    d = _G.get(ICON.get(fn, "leaf"), _G["leaf"])
    return ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{d}"/></svg>')
# Kopiert, aber nicht auf der Startseite gelistet (z.B. der Pass als Footer-Ziel)
# kopiert, aber nicht als eigene Kachel gelistet (bestaeubung-animiert wird als iframe
# in „Bestäubung" eingebunden – Datei muss vorhanden sein, Kachel entfällt).
SKIP_LISTING = {"rallye-leicht.html", "rallye-klein.html", "tafel.html", "garten.html", "wiesenpass.html", "winterpass.html", "haustierpass.html", "vogelpass.html", "futterhauspass.html", "zugvogelpass.html", "durchs-jahr.html", "faehrtenleser.html", "zuchtspiel.html", "sammelflug.html", "kalte-kost.html", "nestwerk.html", "pollenpost.html", "haehersaat.html", "lichtrennen.html", "falterspiel.html", "libellenspiel.html", "sammelpass.html", "bestaeubung-animiert.html", "rallye.html"}
# Ganz aus bio ausschließen (nicht kopieren, nicht listen): Staunen-Häppchen,
# Quizze/Tests und Ordnen-/Zuordnungs-Spiele — bio zeigt nur die echten Lernpfade.
# Einträge ohne Repo-Präfix gelten für beide; mit Präfix nur für ein Repo.
EXCLUDE = {"zugvoegel.html",   # Zugvogel-Kalender: lebt nur auf fauna.mibaso.de, der Zugvogelpass verlinkt dorthin
           "tierquiz.html", "gesamttest.html", "pflanze-zuordnung.html", "verwandte-finden.html",
           "flora/systematik.html",
           # Bestimmen-Werkzeuge laufen ausschließlich in der Fauna-App (nur verlinkt)
           "fauna/schluessel.html", "fauna/systematik.html", "fauna/stammbaum.html",
           "fauna/insektenschwund.html",
           # Flora-Umbau (Juli 2026): Samenverbreitung-Kachel raus; die Anatomie-Grafik
           # „Aufbau einer Pflanze" wohnt jetzt als erste Station im Lernpfad
           # „Wurzel, Blatt, Blüte" (pflanze-verstehen), die Einzel-Kachel entfällt.
           "flora/samenverbreitung.html", "flora/pflanze-erklaerung.html",
           # „Blüten und ihre Gäste" (bluetenoekologie) aus bio entfernt (Juli 2026).
           "flora/bluetenoekologie.html",
           # „Hinein in die Blüte" (bluete-zoom): Einbettung im Juli 2026 entfernt
           # (SVG-Beschriftungen auf schmalen Handys abgeschnitten). Kachel bleibt aus,
           # die verwaiste bio-Datei wurde gelöscht.
           "flora/bluete-zoom.html",
           # alle „Warum"-Pfade
           "blumen-nachts.html", "kletten.html", "schaumzikaden.html", "sonnenblumen.html",
           # Energie: die vollständige „Pflanzen & Energie" (pflanzen-energie) bleibt;
           # die Übersichts-Hülle energie-pfad und „Der Gas-Kreislauf" raus.
           "energie-pfad.html", "energie-kreislauf-anim.html",
           # „Der ewige Kreislauf" raus — seine Stationen (Blüte-Zoom, Jahr im Baum)
           # stecken jetzt einzeln im Forscherpass.
           "kreislauf.html"}
def _excluded(key, fn):
    return (fn.endswith("-flyer.html") or fn.startswith("staunen-")
            or fn in EXCLUDE or f"{key}/{fn}" in EXCLUDE)

# --- Forscherpass-Pfade („Expedition") wohnen seit Juli 2026 NUR in bio -----------
# flora/fauna enthalten dafür nur noch schlanke Weiterleitungen. Diese Dateien werden
# deshalb NICHT mehr aus der Quelle kopiert (sonst überschrieben die Weiterleitungs-
# Stubs die bio-Master), aber weiterhin auf der bio-Startseite gelistet. Titel/Inhalt
# kommen dann direkt aus den bio-Dateien. Der Forscherpass selbst (pflanzenpass.html /
# wiesenpass.html) ebenso — er wird unten NICHT mehr kopiert.
# WICHTIG: bei einem kompletten Neubau bio/flora & bio/fauna NICHT komplett leeren,
# sonst gehen diese Master verloren.
NATIVE_LIST = {
    "flora": ["pflanze-verstehen.html", "bestaeubung-erklaerung.html",
              "samenreise.html", "jahreszeiten-baum.html", "pflanzenstrategien.html", "pflanzen-energie.html"],
    "fauna": ["grundlagen.html", "verwandlung.html", "bestaeubung.html", "lebensraum.html",
              "nahrungsnetz.html", "wiese-lebt.html", "bodenleben.html"],
}
# beim Kopieren zu überspringen: die Expeditions-Pfade + der Forscherpass selbst
NATIVE_SKIP = {
    "flora": set(NATIVE_LIST["flora"]) | {"pollenpost.html", "haehersaat.html", "lichtrennen.html", "rallye.html"},
    "fauna": set(NATIVE_LIST["fauna"]) | {"garten.html", "wiesenpass.html", "winterpass.html", "haustierpass.html", "vogelpass.html", "futterhauspass.html", "zugvogelpass.html", "durchs-jahr.html", "faehrtenleser.html", "zuchtspiel.html", "sammelflug.html", "kalte-kost.html", "nestwerk.html", "falterspiel.html", "libellenspiel.html", "rallye.html", "rallye-klein.html", "rallye-leicht.html"},
}

# Stimmige Reihenfolge je Repo (nicht gelistete kommen alphabetisch danach).
ORDER = {
    "flora": ["pflanze-erklaerung.html", "pflanze-verstehen.html", "pflanzen-energie.html",
              "bluete-zoom.html", "bestaeubung-erklaerung.html", "bestaeubung-animiert.html",
              "bluetenoekologie.html", "samenverbreitung.html", "samenreise.html", "jahreszeiten-baum.html",
              "pflanzenstrategien.html"],
    "fauna": ["grundlagen.html", "schluessel.html", "systematik.html", "stammbaum.html", "verwandlung.html",
              "bestaeubung.html", "lebensraum.html", "nahrungsnetz.html", "wiese-lebt.html",
              "bodenleben.html", "insektenschwund.html"],
}
# Typ-Kennzeichnung der Kacheln: „Übersicht" (Einzelseite) vs. „Lernpfad" (mehrstufig).
UEBERSICHT = {"pflanze-erklaerung.html",
              "samenverbreitung.html", "insektenschwund.html"}
def _typ(fn):
    return "Übersicht" if fn in UEBERSICHT else "Lernpfad"
# Kacheln ohne Typ-Badge (weder „Lernpfad" noch „Übersicht"): Bestimmen-/Verwandtschaft-
# Werkzeuge, die keine schrittweisen Lernpfade sind.
NO_BADGE = {"schluessel.html", "systematik.html", "stammbaum.html"}
def _ordidx(key, fn):
    o = ORDER.get(key, [])
    return o.index(fn) if fn in o else len(o) + 1

IMG_RE   = re.compile(r'([A-Za-z0-9_][A-Za-z0-9_.\-]*\.(?:jpg|jpeg|png|gif|svg|webp))', re.I)
SUBDIR_RE= re.compile(r'\.\./images/([A-Za-z0-9_\-/]+)/')  # auch verschachtelt, z.B. wiese/tiere
TITLE_RE = re.compile(r'<title>(.*?)</title>', re.S | re.I)

def clean_title(raw):
    t = html.unescape(raw.strip())
    for sep in (" — ", " – ", " · ", " — Lernpfad"):
        if sep in t:
            t = t.split(sep)[0]
    return t.strip()

# Abweichende Kachel-Beschriftungen NUR in bio (die Quell-Titel bleiben unberührt).
TITLE_OVERRIDE = {
    "bluetenoekologie.html": "Blüten und ihre Gäste",
    "pflanzenstrategien.html": "Überlebenskünstler",
    "pflanzen-energie.html": "Wie Pflanzen Sonnenlicht essen",
}
def label_for(fn, raw):
    return TITLE_OVERRIDE.get(fn) or (clean_title(raw) if raw else fn)

def fix_manifest(txt):
    # In Flora/Fauna liegt interaktiv/ direkt unter der App-Wurzel, deshalb steht dort
    # href="../manifest.webmanifest". In bio landen die Seiten eine Ebene tiefer
    # (bio/flora/interaktiv/…), der relative Pfad ginge ins Leere. Auf die eine
    # bio-Beschreibungsdatei im Wurzelverzeichnis umbiegen.
    return txt.replace('href="../manifest.webmanifest"', 'href="/manifest.webmanifest"')

def rewrite_links(txt):
    # ../index.html zeigt jetzt korrekt auf die Repo-Unterseite (bio/flora/ bzw bio/fauna/).
    # Andere App-Rücklinks auf dieselbe Unterseite biegen.
    for a in ("../bestimmen.html", "../quiz/", "../interaktiv/"):
        txt = txt.replace('href="' + a + '"', 'href="../index.html"')
    txt = fix_manifest(txt)
    # In bio existieren weder der arten/-Ordner noch die „Warum/Staunen"-Tafeln
    # (siehe EXCLUDE). „Absprung"-Buttons in den Lernpfad-Daten, die dorthin
    # zeigen, würden ins Leere führen — hier für bio herausnehmen (Fauna behält sie).
    # Trifft absprung:{...} und absprung2:{...} mit url auf ../arten/… oder staunen-…
    txt = re.sub(r'\s*absprung2?:\{[^}]*url:"[^"]*(?:\.\./arten/|staunen-)[^"]*"\},',
                 '', txt)
    return txt

def fauna_extern(txt):
    # Bestimmen-Werkzeuge (Stammbaum, Schlüssel, Systematik) zeigen Foto-Galerien der
    # Arten – die Lehrtafeln UND Artseiten gibt es in bio bewusst nicht. Statt sie zu
    # kopieren, die Galerie auf die Fauna-App umbiegen: Bilder laden von fauna.mibaso.de,
    # ein Tipp auf eine Tafel öffnet die Artseite dort (neuer Tab). bio bleibt schlank.
    txt = txt.replace('../images/tafeln/', 'https://fauna.mibaso.de/images/tafeln/')
    txt = txt.replace('../arten/', 'https://fauna.mibaso.de/arten/')
    txt = txt.replace('<a class="gal-item" href="', '<a class="gal-item" target="_blank" rel="noopener" href="')
    txt = txt.replace('<a class="artlink" href="', '<a class="artlink" target="_blank" rel="noopener" href="')
    txt = txt.replace('· Tafel antippen', '· Tafel antippen (öffnet Fauna-App ↗)')
    return txt
FAUNA_EXTERN = {"stammbaum.html", "schluessel.html", "systematik.html"}

def copytree(src, dst):
    if os.path.isdir(src):
        shutil.copytree(src, dst, dirs_exist_ok=True)

def build():
    # Kein Vorab-Löschen (im verbundenen Ordner nicht erlaubt) — Dateien werden
    # überschrieben. ACHTUNG: bio/flora & bio/fauna NICHT komplett leeren! Dort liegen
    # die einzigen Master der Forscherpass-Pfade (siehe NATIVE_LIST) — sie würden sonst
    # unwiederbringlich verschwinden.
    os.makedirs(BIO, exist_ok=True)

    listing = {r["key"]: [] for r in REPOS}
    total_imgs = 0

    for r in REPOS:
        key = r["key"]
        src = os.path.join(ROOT, key)
        dst = os.path.join(BIO, key)
        src_inter = os.path.join(src, "interaktiv")
        if not os.path.isdir(src_inter):
            print("!! kein", src_inter); continue
        os.makedirs(os.path.join(dst, "interaktiv"), exist_ok=True)

        # assets + ueber komplett
        copytree(os.path.join(src, "assets"), os.path.join(dst, "assets"))
        copytree(os.path.join(src, "ueber"),  os.path.join(dst, "ueber"))
        # gleiche Korrektur wie bei den Lernpfaden: die kopierte „Über mich"-Seite
        # liegt in bio eine Ebene tiefer als in Flora/Fauna
        _ue = os.path.join(dst, "ueber", "index.html")
        if os.path.isfile(_ue):
            _txt = open(_ue, encoding="utf-8").read()
            open(_ue, "w", encoding="utf-8").write(fix_manifest(_txt))
        # Porträtfotos der „Über mich"-Seite mitkopieren (werden von keinem Lernpfad
        # referenziert und würden sonst fehlen → „Über mich" bliebe ohne Fotos).
        for _p in ("portrait-garten.jpg", "portrait-logo.jpg", "portrait.jpg"):
            _s = os.path.join(src, "images", _p)
            if os.path.isfile(_s):
                _d = os.path.join(dst, "images", _p)
                os.makedirs(os.path.dirname(_d), exist_ok=True)
                shutil.copy2(_s, _d); total_imgs += 1

        for fn in sorted(os.listdir(src_inter)):
            if not fn.endswith(".html"): continue
            if _excluded(key, fn): continue     # aus bio ganz raus
            if fn in NATIVE_SKIP.get(key, ()): continue  # lebt nativ in bio, nicht überkopieren
            raw = open(os.path.join(src_inter, fn), encoding="utf-8").read()

            # Bilder gezielt kopieren
            subdirs = set(SUBDIR_RE.findall(raw))
            names   = set(IMG_RE.findall(raw))
            for sub in subdirs:
                for nm in names:
                    s = os.path.join(src, "images", sub, nm)
                    if os.path.isfile(s):
                        d = os.path.join(dst, "images", sub, nm)
                        os.makedirs(os.path.dirname(d), exist_ok=True)
                        shutil.copy2(s, d); total_imgs += 1
            # evtl. top-level Bilder (../images/foo.jpg)
            for nm in names:
                s = os.path.join(src, "images", nm)
                if os.path.isfile(s):
                    d = os.path.join(dst, "images", nm)
                    os.makedirs(os.path.dirname(d), exist_ok=True)
                    shutil.copy2(s, d); total_imgs += 1

            # Pfad-HTML mit umgebogenen Rücklinks schreiben
            _out = rewrite_links(raw)
            if fn in FAUNA_EXTERN: _out = fauna_extern(_out)
            open(os.path.join(dst, "interaktiv", fn), "w", encoding="utf-8").write(_out)

            if fn not in SKIP_LISTING:
                m = TITLE_RE.search(raw)
                listing[key].append((label_for(fn, m.group(1) if m else None), fn))

    # Startseiten-Bausteine aus Flora übernehmen: Über mich, Impressum, Anleitung, Assets
    copytree(os.path.join(ROOT, "flora", "assets"),    os.path.join(BIO, "assets"))
    copytree(os.path.join(ROOT, "flora", "ueber"),     os.path.join(BIO, "ueber"))
    for _p in ("portrait-garten.jpg", "portrait-logo.jpg", "portrait.jpg"):
        _s = os.path.join(ROOT, "flora", "images", _p)
        if os.path.isfile(_s):
            _d = os.path.join(BIO, "images", _p)
            os.makedirs(os.path.dirname(_d), exist_ok=True)
            shutil.copy2(_s, _d)
    copytree(os.path.join(ROOT, "flora", "impressum"), os.path.join(BIO, "impressum"))
    copytree(os.path.join(ROOT, "flora", "anleitung"), os.path.join(BIO, "anleitung"))
    # bio-eigener Über-mich-Schlusssatz (statt Flora-Version) + Namens-Korrekturen
    _uidx = os.path.join(BIO, "ueber", "index.html")
    if os.path.isfile(_uidx):
        _u = open(_uidx, encoding="utf-8").read()
        _u = _u.replace(
            "Möge sie als digitaler Kompass durch die wunderbare Welt der Botanik dienen. Viel Spaß beim virtuellen Botanisieren! 😉",
            "Ich hoffe, diese App bietet dir eine spannende Entdeckungsreise durch die Welt der Pflanzen und Tiere. Klick dich durch die Pfade und werde selbst zum Natur-Experten! 😉")
        _u = _u.replace("Flora Mibaso", "Bio Mibaso")
        open(_uidx, "w", encoding="utf-8").write(_u)
    # Impressum: aus Flora kopiert, deshalb hier auf Bio umbenennen (Titel, Meta,
    # Fließtext, Fußzeile) und den Satz zum lokalen Speicher anpassen.
    _iidx = os.path.join(BIO, "impressum", "index.html")
    if os.path.isfile(_iidx):
        _i = open(_iidx, encoding="utf-8").read()
        _i = _i.replace("Flora Mibaso", "Bio Mibaso")
        _i = _i.replace("Einstellungen, der Sammelpass und der Offline-Speicher",
                        "Einstellungen, der Forscherpass und der Offline-Speicher")
        _i = _i.replace("erstellt und anschließend redaktionell geprüft.",
                        "erstellt und anschließend redaktionell geprüft."
                        " Die Sprecheraufnahmen in der kleinen Fauna-Rallye wurden mit einer KI-Nachbildung meiner eigenen Stimme (Michael Baur) erzeugt.")
        open(_iidx, "w", encoding="utf-8").write(_i)
    # Der Flora-Forscherpass (pflanzenpass.html) wird NICHT mehr aus der Quelle kopiert –
    # er lebt jetzt nativ in bio (flora/ enthält nur eine Weiterleitung). Nur das
    # Banner-Bild der Flora-Unterseite weiterhin gezielt mitkopieren.
    _fimg = os.path.join(ROOT, "flora", "images", "bluetenoekologie.jpg")
    if os.path.isfile(_fimg):
        os.makedirs(os.path.join(BIO, "flora", "images"), exist_ok=True)
        shutil.copy2(_fimg, os.path.join(BIO, "flora", "images", "bluetenoekologie.jpg"))
    # eigenes bio-Icon (grün+blau Blatt) über die von Flora kopierten Icons legen
    BRAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "brand")
    copytree(BRAND, os.path.join(BIO, "assets"))
    open(os.path.join(BIO, "manifest.webmanifest"), "w", encoding="utf-8").write(MANIFEST)
    # Bilder, die Über-mich/Impressum per ../images/… referenzieren, aus Flora mitkopieren
    for page in ("ueber", "impressum"):
        pg = os.path.join(BIO, page, "index.html")
        if not os.path.isfile(pg):
            continue
        txt = open(pg, encoding="utf-8").read()
        for rel in set(re.findall(r'\.\./images/([A-Za-z0-9_\-/.]+\.(?:jpg|jpeg|png|webp|svg|gif))', txt, re.I)):
            s = os.path.join(ROOT, "flora", "images", rel)
            if os.path.isfile(s):
                d = os.path.join(BIO, "images", rel)
                os.makedirs(os.path.dirname(d), exist_ok=True)
                shutil.copy2(s, d)
    # Bio-eigene Forscherpass-Pfade (leben nur in bio) mit auflisten – Titel aus bio.
    for r in REPOS:
        key = r["key"]; di = os.path.join(BIO, key, "interaktiv")
        have = {fn for _, fn in listing[key]}
        for fn in NATIVE_LIST.get(key, ()):
            p = os.path.join(di, fn)
            if os.path.isfile(p) and fn not in have and fn not in SKIP_LISTING and not _excluded(key, fn):
                m = TITLE_RE.search(open(p, encoding="utf-8").read())
                listing[key].append((label_for(fn, m.group(1) if m else None), fn))

    for k in listing:                       # stimmige Reihenfolge herstellen
        listing[k].sort(key=lambda ti: _ordidx(k, ti[1]))
    write_hub(listing)
    for r in REPOS:
        write_sub(r, listing[r["key"]])
    write_anleitung()
    open(os.path.join(BIO, "CNAME"), "w").write("bio.mibaso.de\n")
    # eigene deploy.yml (ohne sw.js-Zwang, da bio keine Offline-Hülle hat)
    wf_dst = os.path.join(BIO, ".github", "workflows", "deploy.yml")
    os.makedirs(os.path.dirname(wf_dst), exist_ok=True)
    open(wf_dst, "w", encoding="utf-8").write(DEPLOY_YML)
    # Auto-Sync-Workflow BEWUSST NICHT mehr schreiben: sein „rm -rf flora fauna"
    # würde die Forscherpass-Master löschen, die seit Juli 2026 nur in bio leben.
    # bio wird daher von Hand gebaut (python3 bio/bio/build_bio.py). Eine evtl. alte
    # sync.yml wird entfernt.
    _sy_old = os.path.join(BIO, ".github", "workflows", "sync.yml")
    if os.path.isfile(_sy_old):
        try: os.remove(_sy_old)
        except OSError: pass
    # .gitignore (schließt Build-Junk und die CI-Quell-Checkouts aus)
    open(os.path.join(BIO, ".gitignore"), "w", encoding="utf-8").write(GITIGNORE)
    # Service Worker: network-first für Seiten (immer aktuell, kein „App schließen")
    open(os.path.join(BIO, "sw.js"), "w", encoding="utf-8").write(SW_JS)

    n = sum(len(v) for v in listing.values())
    print(f"OK: {n} Pfade gelistet, {total_imgs} Bilder kopiert.")

SW_JS = '''/* bio Service Worker — network-first für Seiten (immer aktuell), SWR für Bilder.
   Die CACHE-Version wird bei jedem Deploy in deploy.yml frisch gestempelt. Der neue SW
   wartet (KEIN skipWaiting bei install) → die Seite zeigt das „Neue Version"-Banner
   (wie Flora/Fauna); erst der Klick „Jetzt aktualisieren" aktiviert ihn. */
const CACHE = "bio-cache-v2";
self.addEventListener("install", (e) => {});   /* nicht skipWaiting: neuer SW wartet aufs Banner */
self.addEventListener("activate", (e) => { e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
  await self.clients.claim();
})()); });
self.addEventListener("message", (e) => { if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  /* Videos nie über den Service Worker: Safari braucht Range-Anfragen direkt vom Server */
  if (req.headers.has("range") || /\\.(mp4|webm|m4v)(\\?|$)/i.test(req.url)) return;
  const accept = req.headers.get("accept") || "";
  const isPage = req.mode === "navigate" || accept.includes("text/html");
  if (isPage) {
    e.respondWith(
      /* cache:"no-cache": nicht 10 Minuten lang die alte Fassung aus dem Browser-Speicher
         nehmen (GitHub Pages sendet max-age=600), sondern beim Server nachfragen */
      fetch(req, { cache: "no-cache" }).then((res) => {
        const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("/index.html")))
    );
  } else {
    e.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
'''

# Vollautomatische Aktualisierung: prüft beim Öffnen, bei Rückkehr zur App und alle
# 3 Minuten auf eine neue Version, übernimmt sie sofort und lädt einmal sanft neu.
REG_SCRIPT = '''<script>(function(){if(!("serviceWorker" in navigator))return;
var refreshing=false;
navigator.serviceWorker.addEventListener("controllerchange",function(){if(refreshing)return;refreshing=true;location.reload();});
function uebernehmen(reg){if(reg&&reg.waiting&&navigator.serviceWorker.controller){
reg.waiting.postMessage({type:"SKIP_WAITING"});
setTimeout(function(){if(!refreshing){refreshing=true;location.reload();}},1500);}}
navigator.serviceWorker.register("/sw.js").then(function(reg){
uebernehmen(reg);
reg.addEventListener("updatefound",function(){var n=reg.installing;if(!n)return;
n.addEventListener("statechange",function(){if(n.state==="installed")uebernehmen(reg);});});
reg.update();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")reg.update();});
setInterval(function(){reg.update();},3*60*1000);}).catch(function(){});
})();</script>'''

DEPLOY_YML = '''name: bio zu GitHub Pages veroeffentlichen
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Dateien holen
        uses: actions/checkout@v4
      - name: Versionsnummer in sw.js stempeln
        run: |
          STAMP="${GITHUB_SHA::7}-$(date -u +%Y%m%d%H%M%S)"
          sed -i "s/bio-cache-v[0-9A-Za-z._-]*/bio-cache-${STAMP}/" sw.js
          echo "Neue Service-Worker-Version: bio-cache-${STAMP}"
      - name: Pages vorbereiten
        uses: actions/configure-pages@v5
      - name: Seite verpacken
        uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - name: Veroeffentlichen
        id: deployment
        uses: actions/deploy-pages@v4
        continue-on-error: true
      - name: Zweiter Versuch bei Timeout
        if: steps.deployment.outcome == 'failure'
        uses: actions/deploy-pages@v4
'''

GITIGNORE = "/bio/\n_src/\n.DS_Store\n**/.DS_Store\n"

MANIFEST = '''{
  "name": "Bio Mibaso",
  "short_name": "Bio Mibaso",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#F7F3E8",
  "theme_color": "#2F4F3E",
  "icons": [
    {"src": "/assets/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "/assets/icon-512.png", "sizes": "512x512", "type": "image/png"},
    {"src": "/assets/icon-192-maskable.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable"},
    {"src": "/assets/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
  ]
}
'''

SYNC_YML = '''name: bio Auto-Sync (flora + fauna)
on:
  schedule:
    - cron: '17 4 * * *'
  workflow_dispatch:
permissions:
  contents: write
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  sync:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: bio holen
        uses: actions/checkout@v4
      - name: flora holen
        uses: actions/checkout@v4
        with:
          repository: michlbaur-creator/flora
          path: _src/flora
      - name: fauna holen
        uses: actions/checkout@v4
        with:
          repository: michlbaur-creator/fauna
          path: _src/fauna
      - name: Alten Build entfernen
        run: rm -rf flora fauna index.html
      - name: Neu zusammenbauen
        env:
          BIO_SRC_ROOT: ${{ github.workspace }}/_src
          BIO_OUT: ${{ github.workspace }}
        run: python3 build_bio.py
      - name: Aenderungen sichern
        run: |
          rm -rf _src
          git config user.name "bio-sync"
          git config user.email "actions@users.noreply.github.com"
          git add -A
          if git diff --cached --quiet; then
            echo "Keine Aenderungen."
          else
            git commit -m "Auto-Sync: Lernpfade aus flora/fauna aktualisiert"
            git push
          fi
      - name: Pages vorbereiten
        uses: actions/configure-pages@v5
      - name: Seite verpacken
        uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - name: Veroeffentlichen
        id: deployment
        uses: actions/deploy-pages@v4
        continue-on-error: true
'''

CSS = """
  :root{--gruen:#2F4F3E;--blau:#233D5C;--creme:#F7F3E8;--creme-tief:#EEE7D5;--pergament:#EDE3CC;
    --honig:#C28A3A;--honig-tief:#a9762c;--orange:#C4603A;--mohn:#C8322B;--linie:#d7cfba;--tinte:#26312b;--akzent:#2F4F3E;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
  html{-webkit-text-size-adjust:100%;}
  body{margin:0;background:var(--creme);color:var(--tinte);font-family:Georgia,"Times New Roman",serif;
    line-height:1.5;padding-top:calc(env(safe-area-inset-top) + 12px);}
  .huelle{max-width:720px;margin:0 auto;padding:0 clamp(14px,4vw,28px) 14px;}
  .chips{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin:2px 0 16px;}
  .chip{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--linie);
    border-radius:999px;padding:5px 12px;font-family:var(--sans);font-size:13px;color:var(--tinte);text-decoration:none;}
  .chip:hover{border-color:var(--akzent);}
  .hero{position:relative;border-radius:18px;overflow:hidden;border:1px solid #cdbf9e;background:var(--pergament);}
  .hero img{display:block;width:100%;height:clamp(160px,32vw,250px);object-fit:cover;}
  .hero .cap{position:absolute;left:0;right:0;bottom:0;padding:18px;
    background:linear-gradient(transparent,rgba(18,28,20,.74));color:#fff;}
  .hero .marke{display:inline-block;font-family:var(--sans);font-size:clamp(18px,4.6vw,24px);font-weight:700;
    letter-spacing:.02em;color:#2F4F3E;background:rgba(255,255,255,.94);padding:3px 12px;border-radius:9px;margin-bottom:7px;}
  .hero h1{font-family:Georgia,serif;font-weight:normal;font-size:clamp(24px,6vw,34px);margin:2px 0 0;color:#fff;}
  .lead{font-family:var(--sans);font-size:14.5px;color:#5c6b60;text-align:left;margin:16px 2px 22px;}
  .lead p{margin:0 0 9px;} .lead p:last-child{margin:0;}
  .kacheln{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .kachel{display:flex;flex-direction:column;gap:5px;text-decoration:none;color:#fff;border-radius:16px;
    padding:20px 18px;min-height:126px;justify-content:flex-end;box-shadow:0 4px 16px rgba(0,0,0,.12);transition:transform .15s;}
  .kachel:hover{transform:translateY(-2px);}
  .kachel .ke{font-size:30px;line-height:1;} .kachel .kt{font-family:Georgia,serif;font-size:22px;}
  .kachel .kb{font-family:var(--sans);font-size:12.5px;opacity:.92;}
  .k-flora{background:linear-gradient(150deg,#3A5F4A,#2F4F3E);}
  .k-fauna{background:linear-gradient(150deg,#33587c,#233D5C);}
  .k-spiel{background:linear-gradient(150deg,#c9953f,#a9762c);grid-column:1/-1;}
  .k-garten{background:linear-gradient(150deg,#4f8a4a,#2f6b45);grid-column:1/-1;}
  .k-tafel{background:linear-gradient(150deg,#3d7a7a,#245757);grid-column:1/-1;}
  .k-schule{background:linear-gradient(150deg,#9c4f3c,#6e3326);grid-column:1/-1;}
  @media (max-width:520px){.kacheln{grid-template-columns:1fr;}}
  .subkopf{font-family:var(--sans);margin:2px 0 4px;}
  .zurueck{font-size:13px;font-weight:600;color:var(--akzent);text-decoration:none;}
  .subtitel{display:flex;align-items:center;gap:8px;font-family:var(--sans);font-weight:700;
    font-size:15px;color:#fff;background:var(--akzent);border-radius:8px;padding:9px 16px;margin:8px 0 18px;}
  .liste{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;}
  .pfad{display:flex;align-items:center;gap:11px;text-decoration:none;color:var(--tinte);background:#fff;
    border:1px solid var(--linie);border-radius:13px;padding:13px 15px;transition:transform .14s,box-shadow .14s,border-color .14s;}
  .pfad:hover{transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,0,0,.08);border-color:var(--akzent);}
  .pfad .dot{flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:var(--akzent);}
  .pfad .pt{flex:1 1 auto;font-size:16px;} .pfad .pf{flex:0 0 auto;color:#b7b0a0;font-size:18px;}
  .pfad .ptxt{flex:1 1 auto;min-width:0;}
  .pfad .pt2{display:block;font-size:16px;}
  .pfad .psub{display:block;font-family:var(--sans);font-size:12px;color:#6f7b70;margin-top:2px;line-height:1.3;}
  .badge{flex:0 0 auto;font-family:var(--sans);font-size:10.5px;font-weight:700;letter-spacing:.03em;
    padding:2px 8px;border-radius:999px;text-transform:uppercase;}
  .badge-l{background:#e7efe4;color:#3a5f4a;} .badge-u{background:#efe6d2;color:#8a6a2e;}
  .badge-ext{background:#f1e7d6;color:#9a6a3a;white-space:nowrap;}
  .pfad-ext .pt2{display:inline;} .pfad-ext{align-items:center;}
  .gt-hint{font-family:var(--sans);font-size:12.5px;color:#8a8578;margin:-6px 0 12px;font-style:italic;}
  .pfad .pic{flex:0 0 auto;width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;}
  .pfad .pic svg{width:19px;height:19px;}
  .gt{font-family:var(--sans);font-size:12px;letter-spacing:.16em;text-transform:uppercase;
    color:var(--honig);font-weight:700;margin:26px 0 12px;padding-bottom:8px;border-bottom:1px solid var(--linie);}
  .aktion-banner{display:flex;align-items:center;gap:14px;margin:6px 0 8px;text-decoration:none;
    background:#fff;border:1px solid var(--linie);border-left:4px solid var(--honig);border-radius:14px;
    padding:12px 14px;color:var(--akzent);box-shadow:0 2px 10px rgba(0,0,0,.06);transition:transform .12s,border-color .15s;}
  .aktion-banner:hover{transform:translateY(-2px);border-color:#cdbf9e;}
  .aktion-banner img{flex:0 0 auto;width:56px;height:76px;object-fit:cover;border-radius:8px;border:1px solid var(--linie);background:var(--creme-tief);}
  .aktion-banner .ab-em{flex:0 0 auto;width:56px;height:76px;display:flex;align-items:center;justify-content:center;font-size:30px;border-radius:8px;border:1px solid var(--linie);background:var(--creme-tief);}
  .aktion-banner .ab-tx{flex:1;min-width:0;}
  .ab-eyebrow{display:block;font-family:var(--sans);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--honig);font-weight:700;}
  .aktion-banner strong{display:block;font-size:1.1rem;font-weight:normal;margin:2px 0;line-height:1.15;}
  .ab-sub{display:block;font-family:var(--sans);font-size:12.5px;color:#6f7b86;line-height:1.35;}
  .ab-pf{margin-left:auto;color:var(--honig);font-size:20px;flex:0 0 auto;}
  footer.fuss{background:#fff;border:1px solid var(--linie);margin-top:34px;
    padding:18px;padding-bottom:max(22px,calc(env(safe-area-inset-bottom) + 14px));border-radius:14px;}
  footer.fuss .fin{max-width:640px;margin:0 auto;}
  footer.fuss .echips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;}
  footer.fuss .echip{font-family:var(--sans);font-size:12.5px;color:var(--honig-tief);text-decoration:none;
    border:1px solid var(--honig);border-radius:999px;padding:4px 11px;}
  footer.fuss .echip:hover{background:var(--honig);color:#fff;}
  footer.fuss .klein{font-family:var(--sans);font-size:12px;color:#8a8578;line-height:1.8;}
  footer.fuss a{color:var(--honig-tief);}
  footer.fuss .essenz{font-family:Georgia,serif;font-style:italic;font-size:14px;color:#5c6b60;margin:0 0 12px;}
  footer.fuss .app-btns{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 12px;}
  footer.fuss .appbtn{display:inline-flex;align-items:center;gap:7px;font-family:var(--sans);font-size:14px;font-weight:600;
    background:#fff;border:1px solid #d8ccb2;border-radius:999px;padding:7px 15px;text-decoration:none;box-shadow:0 1px 3px rgba(0,0,0,.06);}
  footer.fuss .app-flora{color:#2F4F3E;border-color:#bcd0a0;} footer.fuss .app-fauna{color:#233D5C;border-color:#a9c0dc;}
  footer.fuss .appbtn:hover{border-color:#8a96a1;}
  .topbar{display:flex;justify-content:flex-end;margin:0 0 12px;}
  .topbtn{display:inline-flex;align-items:center;gap:5px;font-family:var(--sans);font-size:12px;font-weight:600;
    color:var(--honig-tief);background:#fff;border:1px solid var(--honig);border-radius:999px;padding:4px 11px;text-decoration:none;}
  .topbtn:hover{background:var(--honig);color:#fff;}
  .lead a{color:var(--gruen);font-weight:600;text-decoration:none;border-bottom:1.5px solid var(--honig);}
  .hero-apps{position:absolute;top:10px;right:10px;display:flex;gap:7px;z-index:2;}
  .hero-apps .happ{display:inline-flex;align-items:center;gap:5px;font-family:var(--sans);font-size:12.5px;font-weight:600;
    color:#26312b;background:rgba(255,255,255,.93);border-radius:999px;padding:5px 11px;text-decoration:none;box-shadow:0 1px 5px rgba(20,30,20,.28);}
  .hero-apps .happ:hover{background:#fff;}
  .anl h2{font-family:Georgia,serif;font-weight:normal;color:var(--gruen);font-size:21px;margin:22px 0 6px;}
  .anl ol{font-family:var(--sans);font-size:15px;padding-left:22px;margin:6px 0;} .anl li{margin:6px 0;}
  .anl .tipp{font-family:var(--sans);font-size:13px;color:#6b5340;background:var(--creme-tief);border-radius:10px;padding:10px 13px;margin:10px 0 0;}
  /* Highlights (Dez. 2026): die beiden Rallyes mit rotem Rahmen und „Neu!“-Stern */
  .hit-kopf{display:flex;align-items:center;gap:12px;font-family:var(--sans);font-size:12.5px;font-weight:800;letter-spacing:.16em;
    text-transform:uppercase;color:var(--mohn);margin:0 0 14px;}
  .hit-kopf::before,.hit-kopf::after{content:"";flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--mohn));}
  .hit-kopf::after{background:linear-gradient(90deg,var(--mohn),transparent);}
  .hit-reihe{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0 0 24px;}
  .hit{position:relative;display:flex;flex-direction:column;text-decoration:none;color:var(--tinte);background:#fff;
    border:3px solid var(--mohn);border-radius:18px;box-shadow:0 6px 22px rgba(200,50,43,.20);transition:transform .15s,box-shadow .15s;}
  .hit:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(200,50,43,.30);}
  .hit .hit-bild{display:block;aspect-ratio:2/1;border-radius:15px 15px 0 0;overflow:hidden;background:var(--hitfarbe,#233D5C);}
  .hit .hit-bild img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s;}
  .hit:hover .hit-bild img{transform:scale(1.04);}
  .hit .hit-tx{display:flex;flex-direction:column;gap:3px;padding:12px 16px 16px;flex:1;}
  .hit .hit-eyebrow{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--mohn);}
  .hit .hit-t{font-family:Georgia,serif;font-size:24px;line-height:1.15;color:var(--hitfarbe,#233D5C);}
  .hit .hit-s{font-family:var(--sans);font-size:13px;color:#5c6b60;line-height:1.42;margin-bottom:12px;}
  .hit .hit-los{align-self:flex-start;margin-top:auto;font-family:var(--sans);font-size:14.5px;font-weight:700;color:#fff;
    background:var(--mohn);border-radius:999px;padding:8px 18px;box-shadow:0 2px 0 #8f1f19;}
  .hit.quer{flex-direction:row;margin:6px 0 16px;}
  .hit.quer .hit-bild{flex:0 0 52%;aspect-ratio:auto;min-height:150px;border-radius:15px 0 0 15px;}
  .hit.quer .hit-bild img{object-position:50% 100%;}
  .hit.quer .hit-tx{padding:12px 16px 14px;}
  .hit.quer .hit-eyebrow{padding-right:44px;letter-spacing:.06em;}
  @media (max-width:520px){.hit-reihe{grid-template-columns:1fr;}
    .hit.quer{flex-direction:column;} .hit.quer .hit-bild{flex:none;aspect-ratio:2/1;min-height:0;border-radius:15px 15px 0 0;}
    .hit.quer .hit-eyebrow{padding-right:0;}}
  .neu-stern{position:absolute;top:-17px;right:-13px;z-index:3;width:68px;height:68px;filter:drop-shadow(0 3px 4px rgba(90,20,15,.35));
    animation:neu-wackel 5s ease-in-out infinite;pointer-events:none;}
  .neu-stern span,.neu-stern b{position:absolute;inset:0;clip-path:polygon(50.0% 0.0%,59.1% 10.0%,71.7% 5.0%,75.6% 17.9%,89.1% 18.8%,86.9% 32.2%,98.7% 38.9%,91.0% 50.0%,98.7% 61.1%,86.9% 67.8%,89.1% 81.2%,75.6% 82.1%,71.7% 95.0%,59.1% 90.0%,50.0% 100.0%,40.9% 90.0%,28.3% 95.0%,24.4% 82.1%,10.9% 81.2%,13.1% 67.8%,1.3% 61.1%,9.0% 50.0%,1.3% 38.9%,13.1% 32.2%,10.9% 18.8%,24.4% 17.9%,28.3% 5.0%,40.9% 10.0%);}
  .neu-stern span{background:#fff;}
  .neu-stern b{inset:4px;background:radial-gradient(circle at 40% 35%,#e5483c,var(--mohn) 70%);display:grid;place-items:center;
    font-family:var(--sans);font-size:15px;font-weight:900;color:#fff;letter-spacing:.02em;transform:rotate(12deg);}
  @keyframes neu-wackel{0%,82%,100%{transform:rotate(0) scale(1);}86%{transform:rotate(-14deg) scale(1.14);}90%{transform:rotate(10deg) scale(1.08);}94%{transform:rotate(-4deg) scale(1.02);}}
  @media (prefers-reduced-motion:reduce){.neu-stern{animation:none;}.hit,.hit .hit-bild img{transition:none;}.hit:hover{transform:none;}.hit:hover .hit-bild img{transform:none;}}
"""

# Besucherzählung (GoatCounter, ohne Cookies) – gleicher Baustein wie in assets/app.js
ZAEHLER = ('<script>window.goatcounter={path:function(p){return location.host+p}};</script>'
           '<script data-goatcounter="https://mibaso.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>')

def _shell(title, theme, body, akzent=None):
    style = f' style="--akzent:{akzent}"' if akzent else ""
    return ('<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
            f'<title>{title}</title><meta name="theme-color" content="{theme}">'
            '<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">'
            '<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">'
            '<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">'
            '<link rel="manifest" href="/manifest.webmanifest">'
            '<meta name="apple-mobile-web-app-capable" content="yes">'
            '<meta name="mobile-web-app-capable" content="yes">'
            '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">'
            '<meta name="apple-mobile-web-app-title" content="Bio Mibaso">'
            + ZAEHLER +
            f'<style>{CSS}</style></head><body{style}><div class="huelle">{body}</div>'
            + REG_SCRIPT +
            '</body></html>')

def _chips():
    return ('<nav class="chips"><a class="chip" href="https://flora.mibaso.de/">🌼 Flora</a>'
            '<a class="chip" href="https://fauna.mibaso.de/">🦋 Fauna</a></nav>')

def _footer(base=""):
    return (f'<footer class="fuss"><div class="fin">'
            f'<div class="echips"><a class="echip" href="https://mibaso.de">⌂ Alle Mibaso-Apps</a></div>'
            f'<div class="echips"><a class="echip" href="{base}ueber/">Über mich</a>'
            f'<a class="echip" href="{base}impressum/">Impressum &amp; Datenschutz</a></div>'
            f'<div class="klein">© 2026 Michael Baur · Kontakt: <a href="mailto:mibaur@me.com">mibaur@me.com</a></div>'
            f'</div></footer>')

def write_hub(listing):
    nf, na = len(listing["flora"]), len(listing["fauna"])
    body = ('<div class="topbar"><a class="topbtn" id="installBtn" href="anleitung.html">📱 Als App installieren</a></div>'
        '<div class="hero"><img src="fauna/images/wiese/wiese-sommer.png" alt="Blühende Wiese" '
        'onerror="this.style.display=\'none\'">'
        '<div class="hero-apps"><a class="happ" href="https://flora.mibaso.de/">🌼 Flora</a>'
        '<a class="happ" href="https://fauna.mibaso.de/">🦋 Fauna</a></div>'
        '<div class="cap"><div class="marke">Bio Mibaso</div>'
        '<h1>Lernpfade für Naturentdecker</h1></div></div>'
        '<div class="lead"><p>Dein Lernort zu <a href="https://flora.mibaso.de/">Flora</a> und '
        '<a href="https://fauna.mibaso.de/">Fauna</a>:</p>'
        '<p>Interaktive Stationen zum Erkunden, Verstehen und Ausprobieren. '
        'Fülle deinen Forschungspass mit Leben!</p></div>'
        + '<h2 class="hit-kopf" id="neu-titel">Neu · Die großen Rallyes</h2><div class="hit-reihe">'
        + "".join(_hit_karte(p, key + "/") for key, p in _hits()) + '</div>' + NEU_SCRIPT +
        '<div class="kacheln">'
        '<a class="kachel k-flora" href="flora/"><span class="ke">🌼</span>'
        '<span class="kt">Flora verstehen</span><span class="kb">Pflanzenpass und Waldpass · Pflanzen bestimmen</span></a>'
        '<a class="kachel k-fauna" href="fauna/"><span class="ke">🦋</span>'
        '<span class="kt">Fauna verstehen</span><span class="kb">Sechs Pässe von der Wiese bis zum Winter · Bestimmen &amp; Verwandtschaft</span></a>'
        '<a class="kachel k-garten" href="garten/"><span class="ke">🏡</span><span class="kt">Mein Naturgarten</span><span class="kb">Wächst mit jedem der acht Forscherpässe · Tiere ziehen ein, Blumen und Bäume wachsen</span></a>'
        '<a class="kachel k-spiel" href="spiele/"><span class="ke">🎲</span><span class="kt">Spielecke</span><span class="kb">Dreizehn Lernspiele · Sterne sammeln · Naturforscher-Diplom</span></a>'
        '<a class="kachel k-schule" href="https://mibaso.de/schule/#unterrichtsmaterial"><span class="ke">🏫</span><span class="kt">Für die Schule</span><span class="kb">Vertretungsstunde, ausgearbeitete Einheiten und Handreichungen für Lehrkräfte</span></a>'
        '<a class="kachel k-tafel" href="tafel/"><span class="ke">🖼️</span><span class="kt">Bildtafel für die Schule</span><span class="kb">Über 110 gemalte Bilder groß für Beamer/Smartboard · Vergleichen, Rätseln, Zuordnen</span></a>'
        '</div>' + _footer("") +
        '<script>if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone)'
        '{var b=document.getElementById("installBtn");if(b)b.style.display="none";}</script>')
    open(os.path.join(BIO, "index.html"), "w", encoding="utf-8").write(
        _shell("Bio Mibaso — Lernpfade für Naturentdecker", "#2F4F3E", body))

def _pfad(t, fn, col):
    b = "u" if _typ(fn) == "Übersicht" else "l"
    badge = "" if fn in NO_BADGE else f'<span class="badge badge-{b}">{_typ(fn)}</span>'
    return (f'<a class="pfad" href="interaktiv/{html.escape(fn)}">'
            f'<span class="pic" style="background:{col}1f;color:{col}">{_icon(fn)}</span>'
            f'<span class="pt">{html.escape(t)}</span>'
            f'{badge}'
            f'<span class="pf">›</span></a>')

def _extra_pfad(basis, fn, icon, titel, sub, col, badge="Flora-App"):
    d = _G.get(icon, _G["leaf"])
    svg = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
           f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{d}"/></svg>')
    return (f'<a class="pfad pfad-ext" href="{basis}{html.escape(fn)}" target="_blank" rel="noopener">'
            f'<span class="pic" style="background:{col}1f;color:{col}">{svg}</span>'
            f'<span class="ptxt"><span class="pt2">{html.escape(titel)}</span>'
            f'<span class="psub">{html.escape(sub)}</span></span>'
            f'<span class="badge badge-ext">{html.escape(badge)}&nbsp;↗</span></a>')

def _pass_banner(p):
    # Bild oder – ohne Bild – ein großes Emoji (z. B. Spielecke)
    bild = (f'<img src="{p["img"]}" alt="" aria-hidden="true" onerror="this.style.display=\'none\'">' if p.get("img")
            else f'<span class="ab-em" aria-hidden="true">{p.get("emoji", "")}</span>')
    return (f'<a class="aktion-banner" href="{p["href"]}">' + bild +
            f'<span class="ab-tx"><span class="ab-eyebrow">{html.escape(p["eyebrow"])}</span>'
            f'<strong>{html.escape(p["titel"])}</strong>'
            f'<span class="ab-sub">{html.escape(p["sub"])}</span></span>'
            f'<span class="ab-pf" aria-hidden="true">›</span></a>')

# --- Highlights: die beiden Rallyes (Dez. 2026) -----------------------------------
# Große Karten mit rotem Rahmen und „Neu!“-Stern, auf der Startseite ganz oben (nebeneinander)
# und auf der Flora-/Fauna-Seite als erste Karte (quer). Am NEU_BIS-Tag wird aus „Neu!“
# von selbst „Tipp!“ – der rote Rahmen bleibt. Datum hier ändern, wenn nötig.
NEU_BIS = "2027-04-01"
NEU_SCRIPT = ('<script>(function(){if(Date.now()<Date.parse("' + NEU_BIS + 'T00:00:00"))return;'
              'document.querySelectorAll(".neu-stern b").forEach(function(b){b.textContent="Tipp!";});'
              'var t=document.getElementById("neu-titel");if(t)t.textContent="Die großen Rallyes";})();</script>')

def _hit_karte(p, base="", quer=False):
    return (f'<a class="hit{" quer" if quer else ""}" href="{base}{p["href"]}" style="--hitfarbe:{p["farbe"]}">'
            '<span class="neu-stern" aria-hidden="true"><span></span><b>Neu!</b></span>'
            f'<span class="hit-bild"><img src="{base}{p["bild_breit"]}" alt="" width="720" height="360"></span>'
            f'<span class="hit-tx"><span class="hit-eyebrow">{html.escape(p["hit_eyebrow"])}</span>'
            f'<span class="hit-t">{html.escape(p["titel"])}</span>'
            f'<span class="hit-s">{html.escape(p["hit_sub"])}</span>'
            '<span class="hit-los">Jetzt spielen ›</span></span></a>')

def _hits():
    # (Repo-Schlüssel, Kachel-Eintrag) aller Highlights, Fauna zuerst
    out = []
    for key in ("fauna", "flora"):
        r = next(x for x in REPOS if x["key"] == key)
        out += [(key, r[k]) for k in r.get("reihenfolge", []) if r.get(k, {}).get("hit")]
    return out

# Querverweis auf die Zeitreise-App (evo.mibaso.de) — gleiche Optik wie ein Lernpfad-Banner.
def _zeitreise_banner():
    return ('<a class="aktion-banner" href="https://evo.mibaso.de/">'
            '<img src="https://fauna.mibaso.de/images/zeitreise-banner.jpg" alt="" aria-hidden="true" '
            'onerror="this.style.display=\'none\'">'
            '<span class="ab-tx"><span class="ab-eyebrow">evo.mibaso — Zeitreise</span>'
            '<strong>Die Geschichte des Lebens</strong>'
            '<span class="ab-sub">Eine interaktive Reise durch 4,6 Milliarden Jahre Erdgeschichte — '
            'mit Quiz, Hörszenen und Tierstammbaum.</span></span>'
            '<span class="ab-pf" aria-hidden="true">›</span></a>')

def write_sub(r, items):
    key = r["key"]
    by_fn = {fn: t for t, fn in items}
    used, sections = set(), []
    for gt, col, fns in GROUPS.get(key, []):
        rows = [_pfad(by_fn[fn], fn, r["akzent"]) for fn in fns if fn in by_fn]
        used.update(fn for fn in fns if fn in by_fn)
        if rows:
            _h = GROUP_HINT.get(key, {}).get(gt, "")
            _hh = f'<p class="gt-hint">{html.escape(_h)}</p>' if _h else ""
            sections.append(f'<h2 class="gt">{html.escape(gt)}</h2>{_hh}'
                            f'<div class="liste">{"".join(rows)}</div>')
    rest = [(t, fn) for t, fn in items if fn not in used]
    if rest and ZEIGE_MEHR:
        rows = "".join(_pfad(t, fn, r["akzent"]) for t, fn in rest)
        sections.append('<h2 class="gt">Mehr entdecken</h2>'
                        f'<div class="liste">{rows}</div>')
    ex = EXTRA.get(key)
    if ex:
        rows = "".join(_extra_pfad(ex["basis"], fn, ic, t, s, r["akzent"], ex.get("badge", "Flora-App"))
                       for (fn, ic, t, s) in ex["kacheln"])
        hint = (f'<p class="gt-hint">{html.escape(ex["hinweis"])}</p>'
                if ex.get("hinweis") else "")
        sections.append(f'<h2 class="gt">{html.escape(ex["titel"])}</h2>{hint}'
                        f'<div class="liste">{rows}</div>')
    # Kacheln in der Reihenfolge aus REPOS („reihenfolge“), sonst pass, pass2 … pass7
    _folge = r.get("reihenfolge") or ["pass", "pass2", "pass3", "pass4", "pass5", "pass6", "pass7"]
    hits = [r[k] for k in _folge if r.get(k) and r[k].get("hit")]
    banner = ("".join(_hit_karte(p, quer=True) for p in hits) + (NEU_SCRIPT if hits else "")
              + "".join(_pass_banner(r[k]) for k in _folge if r.get(k) and not r[k].get("hit")))
    # Zeitreise direkt unter dem Forscherpass (nur bei Fauna — dort passt sie thematisch)
    if key == "fauna": banner += _zeitreise_banner()
    body = ('<div class="subkopf"><a class="zurueck" href="../index.html">‹ Bio Mibaso</a></div>'
            + f'<div class="subtitel"><span>{r["emoji"]}</span> {html.escape(r["label"])}</div>'
            + banner + "".join(sections) + _footer("../"))
    open(os.path.join(BIO, r["key"], "index.html"), "w", encoding="utf-8").write(
        _shell(r["label"] + " — Bio Mibaso",r["akzent"], body, akzent=r["akzent"]))

def write_anleitung():
    # Anleitung kommt seit 6.12.2026 aus der gemeinsamen Datei https://mibaso.de/installieren.js
    # (Repo „start“) – Texte nur dort ändern.
    steps = (
        '<div class="anl">'
        '<h1 style="font-family:Georgia,serif;font-weight:normal;color:var(--gruen);'
        'font-size:clamp(24px,6vw,32px);margin:6px 0 4px;">Als App installieren</h1>'
        '<p class="lead" style="text-align:left;margin:8px 0 14px;max-width:none;">So liegt Bio Mibaso wie '
        'eine echte App auf Handy, Tablet oder Computer — praktisch für den Unterricht.</p>'
        '<div data-mibaso-install-seite></div></div>'
        '<script src="https://mibaso.de/installieren.js" defer data-app="Bio Mibaso" data-farbe="#2F4F3E"></script>')
    body = ('<div class="subkopf"><a class="zurueck" href="index.html">‹ Bio Mibaso</a></div>'
            + steps + _footer(""))
    open(os.path.join(BIO, "anleitung.html"), "w", encoding="utf-8").write(
        _shell("Anleitung — Bio Mibaso","#2F4F3E", body))

if __name__ == "__main__":
    build()
