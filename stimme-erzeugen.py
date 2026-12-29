#!/usr/bin/env python3
"""Erzeugt fehlende Tondateien der kleinen Fauna-Rallye mit Michas Stimme bei Fish Audio.
Aufruf:  python3 stimme-erzeugen.py [Höchstzahl]
Liest saetze.json, schreibt ton/<Name>.mp3. Vorhandene Dateien bleiben. Der Schlüssel wird nur
gelesen, nie ausgegeben und nie auf der Befehlszeile übergeben."""
import json, os, subprocess, sys, time, hashlib
from concurrent.futures import ThreadPoolExecutor
HIER = os.path.dirname(os.path.abspath(__file__)); ZIEL = os.path.join(HIER, 'ton'); os.makedirs(ZIEL, exist_ok=True)
URL = os.environ.get('FISH_TEST_URL', 'https://api.fish.audio/v1/tts')
SCHLUESSEL = open(os.path.expanduser(os.environ.get('FISH_TEST_KEY', '~/.config/fish-audio/api-key'))).read().strip()
name = lambda t: 'k' + hashlib.sha1(t.encode()).hexdigest()[:10]
def eins(text):
    ziel = os.path.join(ZIEL, name(text) + '.mp3')
    if os.path.exists(ziel): return 'schon da'
    koerper = json.dumps({'text': text, 'reference_id': '4367170123964bbaa32b15df0ee8516a', 'format': 'mp3', 'mp3_bitrate': 128, 'language': 'de', 'normalize': True, 'latency': 'normal', 'temperature': 0.6}, ensure_ascii=False)
    zitat = lambda x: '"' + x.replace('\\', '\\\\').replace('"', '\\"') + '"'
    # s3-pro-free ist das kostenlose Modell; ein anderer oder fehlender Name würde abgerechnet
    konfig = '\n'.join(['url = ' + zitat(URL), 'header = ' + zitat('Authorization: Bearer ' + SCHLUESSEL), 'header = "Content-Type: application/json"', 'header = "model: s3-pro-free"', 'data-binary = ' + zitat(koerper)])
    for versuch in range(6):
        teil = ziel + '.teil'
        a = subprocess.run(['curl', '-sS', '--max-time', '90', '-o', teil, '-w', '%{http_code}', '-K', '-'], input=konfig.encode(), capture_output=True)
        code = a.stdout.decode().strip()
        if code == '200' and os.path.getsize(teil) > 1500: os.replace(teil, ziel); return 'neu'
        if os.path.exists(teil): os.remove(teil)
        if code in ('400', '401', '402', '403', '404'): return 'FEHLER ' + code
        time.sleep(3 * 2 ** versuch)
    return 'FEHLER ' + code
saetze = json.load(open(os.path.join(HIER, 'saetze.json'), encoding='utf-8'))
if len(sys.argv) > 1: saetze = saetze[:int(sys.argv[1])]
with ThreadPoolExecutor(3) as p: erg = list(p.map(eins, saetze))
for e in sorted(set(erg)): print(e + ':', erg.count(e))
for s, e in zip(saetze, erg):
    if e.startswith('FEHLER'): print('  ', e, s)
