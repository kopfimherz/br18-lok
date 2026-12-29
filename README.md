# Sächsische XVIII H · Interaktives 3D-Modell (Tablet-Web-App)

Eine tablet-optimierte Web-App, die den Aufbau der **Sächsischen XVIII H** (DR-Baureihe 18.0, Nummern 18 001–18 010, gebaut 1917/18 von der Sächsischen Maschinenfabrik in Chemnitz) interaktiv erklärt: Das 3D-Modell der Lokomotive mit Tender lässt sich drehen, zoomen und **Bauteil für Bauteil antippen** – inklusive Innenleben wie Feuerbüchse, Heizrohre, Überhitzer, Blasrohr und Innenzylinder.

## Funktionen

- **Antippen = Verstehen**: 31 Bauteile in 6 Gruppen (Kessel & Feuerung, Triebwerk & Steuerung, Fahrwerk & Rahmen, Führerhaus & Bedienung, Bremse & Ausrüstung, Tender) – jedes mit Erklärung und technischen Daten.
- **X-Ray-Modus**: Kessel, Führerhaus und Tender werden durchsichtig; das Innenleben wird sichtbar und antippbar.
- **Explosionsansicht**: Baugruppen fahren stufenlos auseinander (Regler).
- **Labels**: Beschriftungen ein-/ausblendbar; Interior-Labels erscheinen im X-Ray-/Explosionsmodus.
- **Bauteile-Liste**: alle Baugruppen als Liste – Antippen fokussiert die Kamera (auch tastatur- und screenreader-freundlich).
- **Kameraperspektiven**: 3/4, Seite, Vorne, Oben, Führerstand, Zurücksetzen.
- **Steckbrief**: alle technischen Daten der Baureihe als Tabelle.
- **Offline-fähig**: Three.js ist lokal eingebunden (vendor/), kein CDN nötig.

## Schnellstart

Die App besteht aus statischen Dateien und muss über HTTP(S) ausgeliefert werden (ES-Module funktionieren nicht über `file://`):

```bash
# im Repository-Verzeichnis
python3 -m http.server 8000
# dann im Browser/Tablet öffnen: http://localhost:8000
# oder: npx serve .
```

### Auf einem Tablet im lokalen Netz

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# Tablet im selben WLAN öffnen: http://<IP-des-Rechners>:8000
```

### GitHub Pages (empfohlen für Tablets)

1. Repository auf GitHub öffnen → **Settings → Pages**
2. **Source: Deploy from a branch**, Branch `main` (nach dem Merge des Pull Requests) bzw. den App-Branch, Ordner `/ (root)`
3. Die App ist dann unter `https://<owner>.github.io/<repo>/` erreichbar.

## Bedienung (Touch)

| Geste | Wirkung |
| --- | --- |
| Antippen eines Bauteils | Info-Panel mit Erklärung und Daten |
| Ein Finger wischen | Modell drehen |
| Zwei Finger | Zoomen / Verschieben |
| Label antippen | Bauteil auswählen |
| Grabber am Info-Panel (Hochformat) nach unten wischen | Panel schließen |

Tastatur (Desktop): `Escape` schließt Dialoge und Info-Panel; alle Buttons sind per Tab erreichbar und haben sichtbaren Fokus.

## Technik & Daten

- **Modell**: stilisierte Lern-Nachbildung nach Literaturangaben – kein maßstäblich exaktes Replikat. Orientierung an den Literaturdaten: Treibräder 1.905 m, Laufräder vorn 1.065 m, Gesamtachsstand 11,38 m, drei Zylinder (500 × 630 mm) mit um 120° versetzten Kurbeln, alle auf die zweite Kuppelachse wirkend, Kesseldruck 14 bar, 1.700 PS, 120 km/h.
- **Datenquellen**: Wikipedia „Sächsische XVIII H“, loco-info.com (Baureihe 18.0).
- **3D-Engine**: [Three.js](https://threejs.org/) r160 (MIT-Lizenz, siehe `vendor/LICENSE-three.txt`), lokal in `vendor/` eingebunden inkl. OrbitControls und CSS2DRenderer.
- **Keine Build-Tools, keine Abhängigkeiten** zur Laufzeit außer dem mitgelieferten Three.js.

## Design

Die Oberfläche folgt den **Apple Human Interface Guidelines** (angewandt mit dem Skill `apple-design-skill`):

- Semantische Farb-Tokens im Dark Mode (Apple-Systemgrau `#1c1c1e`/`#2c2c2e`, Orange `#ff9f0a` als Akzent – Messing-/Signalfarbe der Lok).
- Kontraste mit `scripts/contrast.mjs` gemessen, alle Textpaare ≥ 4,5:1 (Minimum 4,99:1, Body-Text 17:1).
- Touchziele ≥ 44 × 44 px (iPadOS-Regel), Apple-Type-Scale in `rem` (Body 17 px), System-Font-Stack.
- Motion 0,35 s mit `cubic-bezier(0.32, 0.72, 0, 1)`; `prefers-reduced-motion`, `prefers-reduced-transparency` und `prefers-contrast` werden respektiert.
- Sheet-Grabber mit Swipe-to-dismiss im Hochformat, sichtbarer Tastaturfokus.

## Projektstruktur

```
index.html            Einstieg, UI-Gerüst, Import-Map
style.css             Design-Tokens und komplettes Layout (Tablet, Hoch-/Querformat)
js/data.js            Bauteil-Katalog (31 Teile) + Steckbrief-Daten
js/model.js           3D-Modell: Geometrie aller Baugruppen, Explosions-Gruppen, Labels
js/app.js             Szene, Kamera, Touch-Interaktion, X-Ray, Explosion, UI-Logik
vendor/               Three.js r160 + OrbitControls + CSS2DRenderer (lokal, offline)
```

## Browser

Aktuelle Versionen von Safari, Chrome, Edge und Firefox auf Tablets und Desktop; WebGL wird benötigt.

## Mögliche Erweiterungen

- Weitere Baureihen (z. B. Bayerische S 3/6, Sächsische XX HV) als weitere Modelle
- Quiz-Modus („Welches Bauteil ist das?“), Führerstands-Rundgang, Soundeffekte
- Lichtmodus (Tag/Nacht) und Lackierungs-Varianten (sächsisches Grün vs. DR-Schwarz)
