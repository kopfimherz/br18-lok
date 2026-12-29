// Bauteil-Katalog und Steckbrief der Sächsischen XVIII H (DR-Baureihe 18.0)
// Texte auf Basis von: Wikipedia „Sächsische XVIII H“ und loco-info.com

export const CATEGORIES = [
  { id: 'kessel', name: 'Kessel & Feuerung' },
  { id: 'triebwerk', name: 'Triebwerk & Steuerung' },
  { id: 'fahrwerk', name: 'Fahrwerk & Rahmen' },
  { id: 'fuehrerhaus', name: 'Führerhaus & Bedienung' },
  { id: 'ausruestung', name: 'Bremse & Ausrüstung' },
  { id: 'tender', name: 'Tender' },
];

export const SPEC = {
  title: 'Steckbrief: Sächsische XVIII H · DR-Baureihe 18.0',
  rows: [
    ['Baujahre', '1917–1918'],
    ['Hersteller', 'Sächsische Maschinenfabrik (vorm. Richard Hartmann), Chemnitz'],
    ['Anzahl', '10 Lokomotiven, ab 1925 DR 18 001–18 010'],
    ['Achsfolge', "2'C1' h3 (Pacific, Dreizylinder-Heißdampftriebwerk, einfache Dampfdehnung)"],
    ['Spurweite', '1.435 mm'],
    ['Länge über Puffer', '22,22 m mit Tender · Lokomotive allein 13,88 m'],
    ['Achsstand', 'gesamt 11,38 m · fester Achsstand 4,10 m'],
    ['Raddurchmesser', 'Treibräder 1.905 mm · Laufräder vorn 1.065 mm'],
    ['Massen', 'Dienstmasse 93,5 t · Reibungsmasse 50,6 t · Achslast 17,2 t · mit Tender 155,3 t'],
    ['Höchstgeschwindigkeit', '120 km/h'],
    ['Indizierte Leistung', '1.250 kW (1.700 PS)'],
    ['Anfahrzugkraft', '147,6 kN'],
    ['Kesselüberdruck', '14 bar'],
    ['Rostfläche', '4,5 m²'],
    ['Heizflächen', 'Verdampfung 219 m² · Rohrheizfläche 203,6 m² · Überhitzer 72 m² · gesamt 291 m²'],
    ['Zylinder', '3 Stück, Bohrung 500 mm · Hub 630 mm'],
    ['Triebwerk', 'Alle drei Zylinder treiben die zweite Kuppelachse an; Innenzylinder geneigt zwischen den Rahmenwangen'],
    ['Steuerung', 'Heusinger-Steuerung außen; Innenzylinder über Hebel und Zwischenwellen abgeleitet'],
    ['Bremse', 'Westinghouse-Druckluftbremse, einseitig auf alle Lauf- und Kuppelachsen'],
    ['Kesselspeisung', 'Knorr-Speisepumpe mit Oberflächenvorwärmer + zwei Dampfstrahlpumpen (Injektoren)'],
    ['Tender', "Bauart sä 2'2'T 31 · 31 m³ Wasser · 7 t Kohle"],
    ['Einsatz', 'Bw Dresden-Altstadt · u. a. Dresden–Leipzig und Dresden–Berlin · ausgemustert 1965–1968'],
  ],
  note: 'Das 3D-Modell ist eine stilisierte Lern-Nachbildung nach diesen Literaturangaben – kein maßstäblich exaktes Replikat. Datenquellen: Wikipedia „Sächsische XVIII H“, loco-info.com.',
};

// interior: Bauteil liegt im Inneren und ist erst im X-Ray-/Explosionsmodus richtig sichtbar
export const PARTS = [
  // ---------- Kessel & Feuerung ----------
  {
    id: 'langkessel', name: 'Langkessel', cat: 'kessel', interior: false,
    short: 'Der Druckbehälter, in dem Wasser zu Dampf wird.',
    desc: 'Der Langkessel ist das Herz der Lokomotive: In ihm wird das Speisewasser durch die heißen Rauchgase aus der Feuerbüchse erhitzt und zu Dampf. Bei der XVIII H bestand der Kessel aus drei Schüssen (Sektionen), wobei der hinterste Schuss leicht konisch zulief. Der zulässige Arbeitsdruck betrug 14 bar.',
    facts: ['Kesselüberdruck: 14 bar', 'Verdampfungsheizfläche: 219 m²', 'Rohrheizfläche: 203,6 m²', 'Aufbau aus drei Schüssen, der dritte leicht konisch'],
  },
  {
    id: 'rauchkammer', name: 'Rauchkammer', cat: 'kessel', interior: false,
    short: 'Vorderer Kesselabschluss – hier werden die Rauchgase gesammelt.',
    desc: 'Die Rauchkammer schließt den Kessel nach vorn ab. Die in den Heizrohren abgekühlten Rauchgase strömen hier zusammen und werden über den Schornstein abgeblasen. In der Rauchkammer sitzen außerdem das Blasrohr und der Überhitzerkopf. Die runde Tür mit Zentralverschluss gibt bei Wartungsarbeiten Zugang ins Innere.',
    facts: ['Enthält Blasrohr und Überhitzerkopf', 'Rauchkammertür mit Zentralverschluss', 'Der Unterdruck hier hält das Feuer am Brennen'],
  },
  {
    id: 'schornstein', name: 'Schornstein', cat: 'kessel', interior: false,
    short: 'Über ihn verlassen die Rauchgase die Lok.',
    desc: 'Durch den Schornstein verlassen die Rauchgase die Lokomotive. Das Blasrohr bläst den Abdampf aus den Zylindern in den Schornsteinfuß: Der schnelle Dampfstrahl reißt die Rauchgase mit und erzeugt so den Unterdruck, der frische Luft durch den Rost ins Feuer zieht.',
    facts: ['Abgasabführung über die Rauchkammer', 'Wirkt mit dem Blasrohr als Saugzug für das Feuer'],
  },
  {
    id: 'dampfdom', name: 'Dampfdom', cat: 'kessel', interior: false,
    short: 'Hier wird der erzeugte Dampf gesammelt.',
    desc: 'Im Dampfdom wird der über dem Wasserstand stehende Dampf gesammelt und getrocknet, bevor er zu den Zylindern strömt. Von hier aus dosiert der Lokführer mit dem Regulator die Dampfmenge – der Regulator ist gewissermaßen das „Gaspedal“ der Dampflok.',
    facts: ['Sammelt den Dampf über dem Wasserstand', 'Von hier führt die Dampfleitung über den Überhitzer zu den Zylindern'],
  },
  {
    id: 'regler', name: 'Regulator (im Dampfdom)', cat: 'kessel', interior: true,
    short: 'Das Dosierventil für den Dampf – vom Führerstand aus bedienbar.',
    desc: 'Der Regulator ist das Absperr- und Dosierventil für den Dampf. Mit dem Reglergriff im Führerstand öffnet der Lokführer das Ventil im Dampfdom; der Dampf strömt durch die Überhitzerrohre zu den Zylindern. Je weiter der Regler geöffnet ist, desto mehr Dampf steht für Zugkraft und Geschwindigkeit zur Verfügung.',
    facts: ['Sitzt im Dampfdom über dem Wasserstand', 'Bedienung vom Führerstand über die Reglerstange'],
  },
  {
    id: 'sandkasten', name: 'Sandkasten', cat: 'kessel', interior: false,
    short: 'Streut Sand für mehr Haftreibung auf der Schiene.',
    desc: 'Bei schlüpfrigen Schienen (Regen, Laub, Reif) streut der Lokführer Sand vor die Treibräder. Der Sand erhöht die Reibung zwischen Rad und Schiene, damit die Lok beim Anfahren und Bremsen nicht durchdreht. Die Sandrohre leiten den Sand gezielt auf das Gleis.',
    facts: ['Sitzt auf dem Kessel hinter dem Schornstein', 'Sandrohre führen zu den Treibrädern'],
  },
  {
    id: 'sicherheitsventile', name: 'Sicherheitsventile', cat: 'kessel', interior: false,
    short: 'Schützen den Kessel vor zu hohem Druck.',
    desc: 'Die Sicherheitsventile sind die wichtigste Sicherheitseinrichtung des Kessels: Steigt der Druck über den zulässigen Wert von 14 bar, öffnen sie selbsttätig und blasen Dampf ab, bis der Druck wieder sinkt.',
    facts: ['Öffnen selbsttätig bei Überdruck', 'Ansprechen über dem höchsten Kesselpunkt'],
  },
  {
    id: 'feuerbuechse', name: 'Feuerbüchse', cat: 'kessel', interior: false,
    short: 'Hier verbrennt die Kohle bei über 1.000 °C.',
    desc: 'In der Feuerbüchse verbrennt die Kohle und erhitzt die umgebenden Wände, an denen das Kesselwasser zum Dampf wird. Bei der XVIII H lag die breite Feuerbüchse erstmals in Sachsen über dem Rahmen – hinter den Kuppelachsen und vor der Nachlaufachse. So war Platz für einen großen Rost und damit für viel Heizfläche und starke Schnellzugleistungen.',
    facts: ['Rostfläche: 4,5 m²', 'Strahlungsheizfläche: 15,4 m²', 'Erstmals in Sachsen über dem Rahmen liegend', 'Von allen Seiten vom Wasserraum umgeben'],
  },
  {
    id: 'rost', name: 'Rost & Feuer', cat: 'kessel', interior: true,
    short: 'Das Kohlebett, auf dem das Feuer brennt.',
    desc: 'Der Rost aus einzelnen Roststäben trägt das Kohlebett. Durch die Zwischenräume strömt von unten über den Aschkasten Luft, die die Verbrennung am Laufen hält. Die heiße Strahlung des Feuers erhitzt die Feuerbüchswände – hier entsteht ein großer Teil des Dampfes.',
    facts: ['Rostfläche: 4,5 m²', 'Handfeuerung: Der Heizer wirft Kohle durch die Feuerlochtür nach'],
  },
  {
    id: 'heizrohre', name: 'Heiz- und Rauchrohre', cat: 'kessel', interior: true,
    short: 'Führen die heißen Gase durch den ganzen Kessel.',
    desc: 'Dutzende Heizrohre und einige weitwendige Rauchrohre leiten die heißen Rauchgase von der Feuerbüchse durch den gesamten Langkessel in die Rauchkammer. Dabei geben sie ihre Wärme an das umgebende Kesselwasser ab – zusammen stellen sie den größten Teil der Heizfläche der Lok.',
    facts: ['Rohrheizfläche: 203,6 m²', 'Heißgase strömen von der Feuerbüchse zur Rauchkammer'],
  },
  {
    id: 'ueberhitzer', name: 'Überhitzer', cat: 'kessel', interior: true,
    short: 'Erhitzt den Dampf noch einmal stark – für mehr Leistung.',
    desc: 'Im Überhitzer wird der gesättigte Dampf auf mehrere hundert Grad erhitzt, bevor er in die Zylinder strömt. Dieser Heißdampf dehnt sich stärker aus als Nassdampf und steigert Wirkungsgrad und Leistung deutlich – die XVIII H war eine Heißdampflokomotive.',
    facts: ['Überhitzerfläche: 72 m²', 'Heißdampf statt Nassdampf = höherer Wirkungsgrad', 'Liegt in den Rauchrohren im Bereich der Rauchkammer'],
  },
  {
    id: 'blasrohr', name: 'Blasrohr', cat: 'kessel', interior: true,
    short: 'Erzeugt mit dem Abdampf den Zug fürs Feuer.',
    desc: 'Das Blasrohr leitet den Abdampf aus den Zylindern in den Schornsteinfuß der Rauchkammer. Der mit hoher Geschwindigkeit austretende Dampfstrahl reißt die Rauchgase mit sich und erzeugt so den Unterdruck, der frische Luft durch Rost und Feuer zieht. Ohne Blasrohr würde das Feuer ersticken.',
    facts: ['Sitzt in der Rauchkammer unter dem Schornstein', 'Bündelt den Abdampf aller drei Zylinder', 'Erzeugt den Saugzug für die Feuerung'],
  },
  {
    id: 'aschkasten', name: 'Aschkasten', cat: 'kessel', interior: true,
    short: 'Sammelt Asche und steuert die Luftzufuhr.',
    desc: 'Unter dem Rost sammelt der Aschkasten Asche und Schlacke. Über verstellbare Klappen steuert der Heizer von hier aus auch die Luftzufuhr zum Feuer. Geleert wird der Aschkasten im Betrieb über dafür vorgesehene Gruben.',
    facts: ['Liegt unter dem Rost zwischen den Rahmenwangen', 'Luftklappen regulieren die Verbrennungsluft'],
  },

  // ---------- Triebwerk & Steuerung ----------
  {
    id: 'aussenzylinder', name: 'Außenzylinder (2×)', cat: 'triebwerk', interior: false,
    short: 'Die waagerechten Arbeitszylinder außen am Rahmen.',
    desc: 'Die beiden außen waagerecht liegenden Zylinder sind die „Muskeln“ der Lok: Der Heißdampf drückt die Kolben hin und her; über Kolbenstange, Kreuzkopf und Treibstange wird die Kraft auf die zweite Kuppelachse übertragen. Bohrung 500 mm, Kolbenhub 630 mm.',
    facts: ['2 Außenzylinder in waagerechter Lage außen', 'Bohrung 500 mm · Hub 630 mm', 'Einfache Dampfdehnung mit Heißdampf', 'Alle drei Zylinder treiben die zweite Kuppelachse an'],
  },
  {
    id: 'innenzylinder', name: 'Innenzylinder', cat: 'triebwerk', interior: true,
    short: 'Der dritte Zylinder – geneigt zwischen den Rahmenwangen.',
    desc: 'Der dritte Zylinder liegt geneigt zwischen den Rahmenwangen und etwas höher, weil zwischen den Kuppelrädern kein Platz für einen waagerechten Zylinder war. Auch er treibt über eine gekröpfte Achse die zweite Kuppelachse an. Die um 120° versetzten Kurbeln der drei Zylinder sorgen für einen besonders gleichmäßigen, kraftvollen Lauf.',
    facts: ['Geneigt zwischen den Rahmenwangen eingebaut', 'Treibt wie die Außenzylinder die zweite Kuppelachse an', 'Dreizylinder-Triebwerk nach preußischem Vorbild', 'Kurbeln um 120° versetzt für runden Lauf'],
  },
  {
    id: 'steuerung', name: 'Heusinger-Steuerung', cat: 'triebwerk', interior: false,
    short: 'Öffnet und schließt die Dampfkanäle zum richtigen Zeitpunkt.',
    desc: 'Die Heusinger-Steuerung öffnet und schließt die Ein- und Auslasskanäle der Zylinder zum richtigen Zeitpunkt. Außen liegt je eine Steuerung; der Innenzylinder wird über Hebel und Zwischenwellen von ihnen abgeleitet. Mit der Umsteuerung im Führerstand legt der Lokführer fest, wie lange der Dampf einströmt – und damit Leistung und Geschwindigkeit.',
    facts: ['Außliegende Heusinger-Steuerung mit Kulisse', 'Innenzylinder-Steuerung über Hebel und Zwischenwellen abgeleitet', 'Umsteuerung vom Führerstand aus verstellbar'],
  },
  {
    id: 'kreuzkopf', name: 'Kreuzkopf & Kolbenstange', cat: 'triebwerk', interior: false,
    short: 'Führt die Kolbenbewegung geradlinig nach außen.',
    desc: 'Die Kolbenstange überträgt die Hin- und Herbewegung des Kolbens nach außen. Der Kreuzkopf läuft dabei in geraden Führungsschienen: Er hält die Stange auf Spur, damit die Treibstange die Kurbel der Kuppelachse gleichmäßig drehen kann.',
    facts: ['Gleitstück zwischen Kolbenstange und Treibstange', 'Läuft in gehärteten Führungsschienen'],
  },
  {
    id: 'stangen', name: 'Treib- und Kuppelstangen', cat: 'triebwerk', interior: false,
    short: 'Übertragen die Kolbenkraft auf die Räder.',
    desc: 'Die Treibstangen übertragen die Kolbenkraft auf die Kurbelzapfen der zweiten Kuppelachse. Die Kuppelstangen verbinden die drei Kuppelachsen jeder Seite miteinander, sodass alle sechs Treibräder gemeinsam angetrieben werden und die Zugkraft auf die Schiene gelangt.',
    facts: ['Kuppelstangen verbinden alle drei Kuppelachsen je Seite', 'Treibstangen wirken auf die zweite Kuppelachse', 'Kurbeln der drei Zylinder um 120° versetzt'],
  },

  // ---------- Fahrwerk & Rahmen ----------
  {
    id: 'rahmen', name: 'Rahmen & Umlauf', cat: 'fahrwerk', interior: false,
    short: 'Das Rückgrat, das alle Baugruppen trägt.',
    desc: 'Der Rahmen trägt Kessel, Zylinder und Achsen. Bei der XVIII H war er als Blechrahmen mit angebautem vorderen Barrenrahmen ausgeführt. Der seitliche Umlauf (das Laufbrett) ermöglicht dem Personal den sicheren Zugang zu allen Baugruppen während der Fahrt.',
    facts: ['Blechrahmen mit angeschuhtem vorderen Barrenrahmen', 'Trägt Kessel, Triebwerk und Fahrwerk', 'Umlauf als Laufbrett für das Personal'],
  },
  {
    id: 'drehgestell', name: 'Vorderes Drehgestell', cat: 'fahrwerk', interior: false,
    short: 'Führt die Lok sicher in die Gleisbögen.',
    desc: 'Das zweiachsige Drehgestell vor den Kuppelrädern führt die Lok spurstabil in Gleisbögen. Es ist um 38 mm seitlich verschiebbar, damit sich die Lok in Kurven frei einstellen kann. Die Laufräder haben einen Durchmesser von 1.065 mm.',
    facts: ['2 Achsen mit 1.065 mm Laufrädern', 'Seitenverschiebbarkeit: 38 mm', "Achsfolge vorn: 2' (Laufdrehgestell)"],
  },
  {
    id: 'treibraeder', name: 'Kuppelradsätze (Treibräder)', cat: 'fahrwerk', interior: false,
    short: 'Die drei großen Antriebsräder mit 1.905 mm.',
    desc: 'Die drei Kuppelachsen mit ihren großen Treibrädern übertragen die Kraft auf die Schiene. Sie sind fest im Rahmen gelagert; auf ihnen lastet die gesamte Reibungsmasse von 50,6 t, die für die Zugkraft entscheidend ist.',
    facts: ['Treibraddurchmesser: 1.905 mm', 'Drei fest im Rahmen gelagerte Kuppelachsen', 'Reibungsmasse: 50,6 t · Achslast: 17,2 t'],
  },
  {
    id: 'nachlaufachse', name: 'Nachlaufende Adamsachse', cat: 'fahrwerk', interior: false,
    short: 'Trägt die Feuerbüchse und stellt sich in Bögen ein.',
    desc: 'Die einzelne Nachlaufachse unter der Feuerbüchse trägt einen großen Teil des Kesselgewichts. Als Adamsachse ist sie um 60 mm seitlich verschiebbar und kann sich so in Gleisbögen selbsttätig einstellen.',
    facts: ["Eine Achse hinter den Kuppelachsen (Achsfolge hinten: 1')", 'Seitenverschiebbarkeit: 60 mm (Adamsachse)', 'Trägt die über dem Rahmen liegende Feuerbüchse'],
  },

  // ---------- Führerhaus & Bedienung ----------
  {
    id: 'fuehrerhaus', name: 'Führerhaus', cat: 'fuehrerhaus', interior: false,
    short: 'Arbeitsplatz von Lokführer und Heizer.',
    desc: 'Im Führerhaus arbeiten Lokführer und Heizer. Von hier aus bedient der Lokführer Regulator, Steuerung und Bremse und beobachtet die Strecke; der Heizer versorgt das Feuer mit Kohle und achtet auf den Wasserstand. Bei einer Schnellzuglok wie der XVIII H ist das Führerhaus geräumig und wettergeschützt gebaut.',
    facts: ['Arbeitsplatz von Lokführer (rechts) und Heizer (links)', 'Zugang über die Seiten und zum Tender hin'],
  },
  {
    id: 'rueckwand', name: 'Kesselrückenwand & Armaturen', cat: 'fuehrerhaus', interior: false,
    short: 'Alle Anzeigen und Bedienelemente auf einen Blick.',
    desc: 'Die Rückwand des Kessels im Führerhaus trägt die wichtigsten Anzeige- und Bedieninstrumente: Die beiden Wasserstandsanzeiger zeigen den Wasserstand im Kessel, das Manometer den Dampfdruck. Daneben sitzen Reglergriff, Bremshahn und die Feuerlochtür zum Nachlegen von Kohle.',
    facts: ['2 Wasserstandsanzeiger (Glasrohre)', 'Manometer für den Kesseldruck (14 bar)', 'Reglergriff und Bremshahn für den Lokführer', 'Feuerlochtür für den Heizer'],
  },

  // ---------- Bremse & Ausrüstung ----------
  {
    id: 'speisepumpe', name: 'Knorr-Speisepumpe mit Oberflächenvorwärmer', cat: 'ausruestung', interior: false,
    short: 'Drückt frisches Wasser gegen den Kesseldruck in den Kessel.',
    desc: 'Die Speisepumpe fördert frisches Wasser aus dem Tender in den laufenden Kessel – das muss gegen den Kesseldruck von 14 bar geschehen. Der Oberflächenvorwärmer nutzt Abwärme, um das Speisewasser vorzuwärmen, bevor es in den Kessel gelangt. Das spart Kohle.',
    facts: ['Bauart Knorr mit Oberflächenvorwärmer', 'Fördert gegen 14 bar Kesseldruck', 'Vorwärmen des Speisewassers spart Brennstoff'],
  },
  {
    id: 'injektoren', name: 'Dampfstrahlpumpen (Injektoren)', cat: 'ausruestung', interior: false,
    short: 'Einfache Reserve-Pumpen für die Kesselspeisung.',
    desc: 'Zusätzlich zur Speisepumpe besaß die XVIII H zwei Dampfstrahlpumpen (Injektoren). Sie nutzen einen Dampfstrahl aus dem Kessel, um Speisewasser anzusaugen und in den Kessel zu drücken – eine einfache Bauart ohne bewegte Teile. Später entfiel einer der beiden Injektoren.',
    facts: ['Zwei Injektoren zur Kesselspeisung', 'Arbeiten mit Dampfstrahl, ohne bewegte Teile', 'Einer entfiel im späteren Betrieb'],
  },
  {
    id: 'bremse', name: 'Westinghouse-Druckluftbremse', cat: 'ausruestung', interior: false,
    short: 'Die Hauptbremse der Lok – mit Druckluft.',
    desc: 'Die Druckluftbremse nach Westinghouse ist die Hauptbremse der Lokomotive. Eine Luftpumpe füllt den Hauptluftbehälter; beim Bremsen strömt Druckluft in die Bremszylinder und presst die Bremsklötze einseitig an alle Lauf- und Kuppelräder. Ein Teil der Loks erhielt später zusätzlich die Zugsicherung Indusi.',
    facts: ['Luftpumpe, Hauptluftbehälter und Bremszylinder', 'Wirkt einseitig auf alle Lauf- und Kuppelachsen', 'Teilweise später mit Indusi nachgerüstet'],
  },

  // ---------- Tender ----------
  {
    id: 'tenderkasten', name: "Tender sä 2'2'T 31", cat: 'tender', interior: false,
    short: 'Trägt die Vorräte: 31 m³ Wasser und 7 t Kohle.',
    desc: "Der Schlepptender trägt die Vorräte der Lok: Wasser und Kohle. Die Bauartbezeichnung sä 2'2'T 31 bedeutet: sächsischer Tender mit zwei zweiachsigen Drehgestellen und 31 m³ Wasserinhalt. Lok und Tender zusammen sind 22,22 m lang und bringen es auf 155,3 t Dienstmasse.",
    facts: ['Wasservorrat: 31.000 Liter', 'Kohlevorrat: 7 t', "Zwei zweiachsige Drehgestelle (2'2')", 'Gesamtlänge Lok + Tender: 22,22 m'],
  },
  {
    id: 'wasserraum', name: 'Wasserraum', cat: 'tender', interior: true,
    short: '31.000 Liter Speisewasser für den Kessel.',
    desc: 'Der größte Teil des Tenders ist der Wasserraum mit 31.000 Litern Fassungsvermögen. Von hier saugen Speisepumpe und Injektoren das Speisewasser für den Kessel an. Bei Volllast kann der Vorrat nach wenigen Stunden schneller Fahrt zur Neige gehen.',
    facts: ['31.000 l Fassungsvermögen', 'Versorgt Speisepumpe und Injektoren'],
  },
  {
    id: 'kohlenkasten', name: 'Kohlenkasten', cat: 'tender', interior: false,
    short: 'Platz für 7 t Kohle – direkt hinter dem Führerhaus.',
    desc: 'Vorne im Tender liegt der Kohlenkasten mit Platz für 7 t Kohle. Der Heizer schaufelt die Kohle von hier durch die Feuerlochtür in die Feuerbüchse – bei Schnellzugfahrt schwere körperliche Arbeit.',
    facts: ['7 t Kohlevorrat', 'Handfeuerung über die Feuerlochtür'],
  },
  {
    id: 'tenderdrehgestelle', name: 'Tenderdrehgestelle', cat: 'tender', interior: false,
    short: 'Zwei Drehgestelle führen den Tender spurstabil.',
    desc: 'Zwei Drehgestelle mit je zwei Achsen tragen den Tender und führen ihn spurstabil hinter der Lokomotive her. Durch die Drehgestelle kann der lange Tender auch engere Gleisbögen sicher durchfahren.',
    facts: ["2 Drehgestelle mit je 2 Achsen (Bauart 2'2')", 'Tragen Wasser- und Kohlevorrat'],
  },
];
