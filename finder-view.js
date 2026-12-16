// Version 0.8.100: Gipfelkarten zeigen alle hinterlegten Routen; Filter bleiben auf geprüfte Rücktouren beschränkt.
(function(){
"use strict";
var records=[
  ["Alkuser Rotspitze","Osttirol",3053,12.4,1350,540,"schwarz","Seichenbrunn",""],
  ["Böses Weibl","Osttirol",3121,13.8,1240,480,"schwarz","Lucknerhaus",""],
  ["Cima Frugnoni","Osttirol",2561,15.1,1200,420,"rot","Kartitsch / St. Oswald",""],
  ["Degenhorn (Großes)","Osttirol",2946,13,1130,390,"schwarz","Volkzeiner Hütte",""],
  ["Ederplan","Osttirol",2062,7.2,600,210,"rot","Parkplatz Stronach",""],
  ["Finsterkarspitze","Osttirol",3029,24.2,1630,570,"schwarz / I+","Ströden",""],
  ["Golzentipp","Osttirol",2317,5.6,270,150,"blau / rot","Bergstation Golzentippbahn","Ab Lift"],
  ["Hochschober","Osttirol",3242,15.5,1600,540,"schwarz / I","Leibnitzbachbrücke",""],
  ["Innerer Knorrkogel","Osttirol",2882,14.5,1250,480,"schwarz","Innergschlöß","Ab Innergschlöß"],
  ["Jagdhausspitze (Südl.)","Osttirol",3165,26,1550,510,"schwarz / weglos","Erlsbach / Oberhausalm",""],
  ["Kreuzspitze","Osttirol",3164,15.4,1540,480,"schwarz / I","Bodenalm / Hinterbichl",""],
  ["Lasörling","Osttirol",3098,21,1940,690,"schwarz / I","Niedermauern",""],
  ["Muntanitz (Großer)","Osttirol",3232,24.8,1940,660,"schwarz / I","Glanz","Ab Glanz"],
  ["Nussingkogel","Osttirol",2989,13.6,1700,450,"schwarz / weglos","Parkplatz Stein / Glanz",""],
  ["Ogasilspitze","Osttirol",3032,18,1650,510,"schwarz / I","Ströden",""],
  ["Petzeck","Osttirol",3283,19,1850,630,"schwarz / I","Seichenbrunn",""],
  ["Quirl","Osttirol",3251,20.6,1850,600,"schwarz / II","Ströden",""],
  ["Regenstein","Osttirol",2891,10.2,1250,390,"rot / schwarz","Parkplatz Brunnalm",""],
  ["Schleinitz","Osttirol",2904,8.5,700,270,"rot / schwarz","Zettersfeld / Steinermandl","Ab Lift"],
  ["Törlspitze","Osttirol",3052,21,1650,540,"schwarz / weglos","Ströden / Clarahütte",""],
  ["Umbalfälle (bis Ahrner Kopf 3.051 m)","Osttirol",1660,6,260,150,"blau / rot","Ströden","Sonderfall: Wasserfall-Ziel; Ahrner Kopf separat"],
  ["Vordere Kendlspitze","Osttirol",3085,18.6,1700,540,"schwarz / I","Taurer / Großdorf",""],
  ["Weiße Spitze","Osttirol",2962,9.3,1260,390,"schwarz / I","Oberstalleralm",""],
  ["Xaveriberg (Alternative, Kärnten)","Osttirol",1258,8.8,650,210,"rot","St. Lorenzen im Lesachtal","Prüfen: Orts-/Wegziel, kein bestätigter Gipfel"],
  ["Yirglkopf","Osttirol",null,null,null,null,"weglos / hochalpin","Hohe Tauern / Osttirol","Prüffall: Originalangabe ca. 3.000 m bleibt dokumentiert; Gipfelname und Höhe nicht ausreichend belegt."],
  ["Zopetspitze","Osttirol",3198,8.4,1065,300,"schwarz / weglos","Hinterbichl / Johannishütte","Ab Johannishütte"],
  ["Ankogel (Großer)","Oberkärnten",3252,7.5,750,270,"schwarz / I","Ankogelbahn Bergstation",""],
  ["Brennkogel","Oberkärnten",3018,8,640,330,"rot","Hochtor",""],
  ["Creta di Cianevate (Kellerspitzen)","Oberkärnten",2774,11.5,1400,450,"schwarz / I","Plöckenpass",""],
  ["Dristallkofel","Oberkärnten",null,14,1050,360,"rot","Gitschtal","Prüffall: widersprüchliche Höhenangaben 2.094 m und 2.200 m; Höhe offen."],
  ["Eckkopf","Oberkärnten",2871,10,1200,390,"rot / schwarz","Großes Zirknitztal",""],
  ["Feldseekopf","Oberkärnten",2864,7.5,650,240,"rot","Mölltaler Gletscher / Eissee",""],
  ["Goldeck","Oberkärnten",2142,5.5,320,120,"blau","Parkplatz Seetal",""],
  ["Hochtristen","Oberkärnten",2536,10.8,850,300,"rot","Emberger Alm",""],
  ["Irschener Alm / Schatzbichl","Oberkärnten",2090,9.5,750,270,"rot","Mussen","Prüfen: Alm und Gipfelziel trennen"],
  ["Jukbichl","Oberkärnten",1889,14.7,900,300,"rot","Lanz-Dobra / Gailbergsattel",""],
  ["Kreuzeck","Oberkärnten",2701,13.5,1150,390,"rot / schwarz","Feldnerhütte",""],
  ["Latschur","Oberkärnten",2236,16,1300,450,"rot","Neusach",""],
  ["Mohar","Oberkärnten",2605,9.5,740,270,"rot","Sadnighaus",""],
  ["Naßfeldriegel","Oberkärnten",2236,6.5,460,180,"blau / rot","Emberger Alm",""],
  ["Obergailer Alm / Lesachtaler Mittagskofel","Oberkärnten",2251,18.9,1100,450,"schwarz","Obergail","Alm = Ausgangspunkt; Mittagskofel = Gipfel"],
  ["Polinik (Mölltaler)","Oberkärnten",2784,9.5,950,300,"rot / schwarz","Polinikhaus",""],
  ["Querlstein-Alternative: Hochweißstein","Oberkärnten",2693,14.5,1380,450,"schwarz / I","Frohntal","Querlstein nicht automatisch gleichsetzen"],
  ["Reißkofel","Oberkärnten",2371,8,1000,330,"schwarz / seilversichert","Jochalm / Wurzenalm",""],
  ["Spielmann","Oberkärnten",3027,9.5,1000,330,"schwarz / I","Glocknerhaus",""],
  ["Törlkopf","Oberkärnten",2440,11.6,1000,390,"rot / schwarz","Speicher Wölla",""],
  ["Untere Valentinalm / Gailtaler Polinik","Oberkärnten",2332,10.5,1050,330,"rot","Plöckenpass","Alm = Ausgangspunkt; Polinik = Gipfel"],
  ["Vorderer Geiselkopf","Oberkärnten",2974,17.3,1350,510,"schwarz / I","Parkplatz Jamnigalm",""],
  ["Weißsteinspitze (Alt.: Wolayersee)","Oberkärnten",2479,11.5,1150,360,"schwarz","Frohntal","Alternative Zielangabe prüfen"],
  ["Xaveriberg","Oberkärnten",1258,8.8,650,210,"rot","St. Lorenzen im Lesachtal","Prüfen: Orts-/Wegziel, kein bestätigter Gipfel"],
  ["Y-Weg-Alternative: Zietenkopf","Oberkärnten",2483,14.5,1080,330,"rot / schwarz","Zwischenberger Sattel","Ursprungseintrag aus Oberkärnten; Region korrigiert"],
  ["Zellinkopf","Oberkärnten",2597,9,900,330,"rot / schwarz","Marterle",""],
  ["Rote Spitze","Osttirol",2956,7.8,1130,300,"schwarz / seilversichert","Parkplatz Oberstaller Alm","Tourentitel 2.956 m; höchster Punkt der Rundtour laut Quelle 2.948 m"],
  ["Toblacher Pfannhorn","Osttirol",2663,9.8,1020,270,"rot","Parkplatz Kalkstein","Tourentitel 2.663 m; höchster Punkt laut Quelle 2.650 m"],
  ["Hochgrabe","Osttirol",2951,11.2,1080,390,"rot","Parkplatz Volkzeiner Hütte","Tourentitel 2.951 m; höchster Punkt laut Quelle 2.925 m"],
  ["Marchkinkele","Osttirol",2545,9.2,900,240,"rot","Parkplatz Kalkstein",""],
  ["Großer Leppleskofel","Osttirol",2811,3.8,440,120,"rot","Jausenstation Mooseralm","Gipfelhöhe 2.811 m laut topografischer Karte; Osttirol-Wanderseite nennt abweichend 2.881 m."],
  ["Südl. Gridenkarkopf","Osttirol",3031,13.2,1070,350,"leicht","Parkplatz kurz vor Lucknerhaus","Route über Niggleralm, Peischlachtörl und Kesselkeesscharte; Gipfelaufstieg weglos. Quelle: https://3000er-osttirol.at/schobergruppe-touren/gridenkarkoepfe","Schobergruppe"],
  ["Tschadinhorn","Osttirol",3017,14.6,1440,380,"leicht","Parkplatz Rubisoi","Markierter Aufstieg über Lesachalm und den Rasenrücken zum Gipfelaufbau. Quelle: https://3000er-osttirol.at/schobergruppe-touren/tschadinhorn","Schobergruppe"],
  ["Ruiskopf","Osttirol",3090,null,null,null,"II–III","Kristallscharte (2.945 m)","Normalweg von der Kristallscharte über den scharfkantigen Südostgrat; im oberen Teil über die abschüssige Westflanke und zuletzt durch einen Kamin. Zustieg zur Scharte von der Elberfelder Hütte oder der Lesachalmseite. Quelle: https://de.wikipedia.org/wiki/Ruiskopf","Schobergruppe"],
  ["Kristallkopf","Osttirol",3160,19.2,1580,410,"mittel","Parkplatz Rubisoi","Route über Lesachalm – Kalser Törl/Glödis-Abzweig, Kristallscharte und Gratrücken. Quelle: https://3000er-osttirol.at/schobergruppe-touren/kristallkopf","Schobergruppe"],
  ["Roter Knopf","Osttirol",3281,25.1,2130,null,"I–II","Parkplatz Seichenbrunn (1.686 m)","Lange Bergtour über Lienzer Hütte, Salzplattensee und Gößnitzscharte (2.737 m); nach Gegenabstieg zum Wegkreuz über den markierten, zunehmend steilen Westanstieg mit leichter Kletterei zum Gipfel. 25,1 km Gesamtstrecke und 2.130 hm brutto. Quelle: https://www.gipfelkraxler.at/568-bergtour-roter-knopf","Schobergruppe"],
  ["Nördl. Talleitenspitze","Osttirol",3115,null,null,null,"Nicht bewertet","Elberfelder Scharte","Normalweg von der Elberfelder Scharte über den Nordgrat. Die Quelle bestätigt den Routenverlauf; belastbare Angaben zu Gehzeit, Höhenmetern und technischer Schwierigkeit wurden nicht gefunden. Quelle: https://de.wikipedia.org/wiki/N%C3%B6rdliche_Talleitenspitze","Schobergruppe"],
  ["Südl. Talleitenspitze","Osttirol",3113,null,null,null,"Nicht bewertet","Gößnitzkopf / Verbindungsgrat","Normalweg über den Verbindungsgrat des Gößnitzkopfs. Die Route ist als Gratübergang belegt; Gehzeit und technische Schwierigkeit sind in der geprüften Quelle nicht angegeben. Quelle: https://de.wikipedia.org/wiki/S%C3%BCdliche_Talleitenspitze","Schobergruppe"],
  ["Gößnitzkopf","Osttirol",3096,null,null,null,"I","Lienzer Hütte / Gößnitzscharte","Normalanstieg von der Lienzer Hütte über die Gößnitzscharte in die Ostflanke; über Stein- und Schutthalden zum Südostgrat und zum Gipfel. Alternativ direkter Grat ab Gößnitzscharte mit II–III. Vom Gößnitzkopf-Biwak etwa 1 h zum Gipfel. Quellen: https://de.wikipedia.org/wiki/G%C3%B6ssnitzkopf · https://www.alpenverein.at/goessnitzkopfbiwak/","Schobergruppe"],
  ["Südl. Klammerkopf","Osttirol",3117,19.2,1440,460,"mittel+","Parkplatz Seichenbrunn","Überschreitung mit Westl. Klammerkopf; Rückweg über Abstiegsrinne und Niedere Gradenscharte zur Lienzer Hütte. Quelle: https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe","Schobergruppe"],
  ["Westl. Klammerkopf","Osttirol",3126,19.2,1440,460,"mittel+","Parkplatz Seichenbrunn","Überschreitung mit Südl. Klammerkopf; Route über Lienzer Hütte und Keeskopfbereich, steile Rinne und ausgesetzte Kletterstellen bis II+. Quelle: https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe","Schobergruppe"],
  ["Keeskopf","Osttirol",3081,17.4,1410,395,"leicht","Parkplatz Seichenbrunn","Markierter Steig über Lienzer Hütte, Almkreuz und Niedere Gradenscharte; Schlussanstieg zum Gipfel erfordert Trittsicherheit. Quelle: https://3000er-osttirol.at/schobergruppe-touren/keeskopf","Schobergruppe"],
  ["Glödis","Osttirol",3206,17,1530,405,"mittel","Parkplatz Seichenbrunn","Route über Lienzer Hütte und SO-Grat/Klettersteig; Nepal-Brücken-Variante. Quelle: https://3000er-osttirol.at/schobergruppe-touren/gloedis","Schobergruppe"],
  ["Ralfkopf","Osttirol",3106,17,1520,415,"mittel","Parkplatz Rubisoi","Route über Lesachalm, Schobertörl und Ralfkar; teilweise weglos, steile Schutthalde und Kletterstellen II. Quelle: https://3000er-osttirol.at/schobergruppe-touren/ralfkopf","Schobergruppe"],
  ["Ganot","Osttirol",3104,null,1680,null,"II","Oberlesach (Alternative: Unterlesach)","Normalweg durch das westseitige Kar. Der Alpenvereinsführer nennt für den Anstieg von Oberlesach etwa 1.680 hm und 6 h (Alternative Unterlesach: 1.800 hm und 6½ h); die Gehzeit ist Aufstiegszeit, keine Gesamtgehzeit. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Schobergruppe"],
  ["Debantgrat","Osttirol",3055,18,1380,395,"leicht","Parkplatz Seichenbrunn","Route über Lienzer Hütte, Gartl und Schobertörl; Übergang vom Viehkofel zum Hauptgipfel. Quelle: https://3000er-osttirol.at/schobergruppe-touren/debantgrat","Schobergruppe"],
  ["Kleinschober","Osttirol",3119,20,1460,400,"mittel","Parkplatz Leibnitzbachbrücke","Route über Hochschoberhütte und Schobertörl; ausgesetzte Gratfelsen und teils weglose Orientierung. Quelle: https://3000er-osttirol.at/schobergruppe-touren/kleinschober","Schobergruppe"],
  ["Leibnitzer Rotspitze","Osttirol",3098,17.2,1440,365,"schwer","Parkplatz Leibnitzbachbrücke","Tour auf den Bergstock der Leibnitzer Rotspitzen mit vier Gipfeln; die Überschreitung bis zum dritten und höchsten Gipfel (3.098 m) ist ausgesetzt und weist Kletterstellen II–III auf. Quelle: https://3000er-osttirol.at/schobergruppe-touren/leibnitzer-rotspitzen","Schobergruppe"],
  ["Niederer Prijakt","Osttirol",3056,16.1,1390,375,"mittel","Parkplatz Leibnitzbachbrücke","Route über Hochschoberhütte und Mirschachscharte; SW-Grat mit Kletterstellen II und nur vereinzelten Steinmännern. Quelle: https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt","Schobergruppe"],
  ["Hoher Prijakt","Osttirol",3064,8.3,1400,360,"leicht","Parkplatz Leibnitzbachbrücke","Route über Hochschoberhütte, Barrenlesee und Barrenlescharte. Quelle: https://3000er-osttirol.at/schobergruppe-touren/hoher-prijakt2","Schobergruppe"],
  ["Hoher Perschitzkopf","Osttirol",3125,15,1445,460,"leicht","Parkplatz Seichenbrunn","Route über Wangenitzseehütte, Untere Seescharte und Kreuzseescharte. Quelle: https://3000er-osttirol.at/schobergruppe-touren/perschitzkopf","Schobergruppe"],
  ["Großglockner","Osttirol",3798,18,1880,530,"schwer","Parkplatz beim Lucknerhaus","Normalweg über Lucknerhütte und Erzherzog-Johann-Hütte zur Gipfelroute. Hochtour mit Gletscher- und Kletterpassagen; hochalpine Erfahrung erforderlich. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/grossglockner","Glocknergruppe"],
  ["Hofmannspitze","Osttirol",3721,null,1800,360,"Skitour · schwer","Lucknerhaus (1.918 m)","Skitour über Ködnitztal, Lucknerhütte und Stüdlhütte; weiter über Teischnitzkees und entlang des Luisengrats in die Südwestflanke der Glocknerwand. Schlussanstieg zu Fuß mit Steigeisen. Quelle: https://www.alpintouren.com/de/touren/ski/tourbeschreibung/tourdaten_20585.html","Glocknergruppe"],
  ["Romariswandkopf","Osttirol",3511,8.8,1550,330,"Skitour · schwer","Parkplatz Glocknerwinkel (1.920 m)","Offizielle Skitour über Lucknerhütte, Viehböden, Fanotscharte, Teischnitzkees und Fruschnitzkees zum Romariswandsattel und Gipfel; Abfahrt wie Aufstieg oder über Luisenscharte/Ködnitzkees. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-romariswandkopf-3511-m","Glocknergruppe"],
  ["Schneewinkelkopf","Osttirol",3472,null,null,null,"Nicht bewertet","Oberwalder Hütte (2.973 m)","Normalweg von der Oberwalder Hütte über den Oberen Pasterzenboden zur Schneewinkelscharte und über den Südostgrat zum Gipfel; hochalpine Hochtour. Quelle: https://de.wikipedia.org/wiki/Schneewinkelkopf","Glocknergruppe"],
  ["Eiskögele","Osttirol",3423,null,null,null,"Nicht bewertet","Oberwalder Hütte (2.973 m)","Normalweg von der Oberwalder Hütte über die Pasterze und die Untere Ödenwinkelscharte zum Nordostgrat; mäßig schwierige Kletterei im hochalpinen Gelände. Quelle: https://de.wikipedia.org/wiki/Eisk%C3%B6gele_%28Glocknergruppe%29","Glocknergruppe"],
  ["Hoher Kasten","Osttirol",3189,null,null,null,"III","Kalser Tauern","Normalweg vom Kalser Tauern über die Malefusleiten in das Blockkar, über das Hintere Kastenkees zum Terrassensattel und anschließend über den Südwestgrat (UIAA III). Hochalpine Hochtour, keine markierte Wanderroute. Quelle: https://de.wikipedia.org/wiki/Hoher_Kasten_(Glocknergruppe)","Glocknergruppe"],
  ["Luisenkopf","Osttirol",3207,14.2,1280,340,"leicht","Parkplatz beim Lucknerhaus","Markierter Zustieg bis zum Plateau unterhalb der Schere; danach Steinmänner und Steigspuren. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/luisenkopf","Glocknergruppe"],
  ["Gramul","Osttirol",3276,20.2,1640,400,"mittel","Parkplatz am Teischnitzbach","Route über Bifangalm und Teischnitztal; Blockgelände und hochalpiner Gipfelanstieg. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/gramul","Glocknergruppe"],
  ["Gamsspitze","Osttirol",3157,20,1530,365,"mittel","Parkplatz am Teischnitzbach","Route über Bifangalm und Teischnitzkees; Gipfelgrat mit Kletterpassagen. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/gamsspitze","Glocknergruppe"],
  ["Zollspitze","Osttirol",3024,18.6,1390,340,"leicht","Parkplatz am Teischnitzbach","Gemeinsame Route zur Zollspitze und zum Rumisoikopf; Gipfelanstieg ab Hütte unmarkiert. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/zollspitze","Glocknergruppe"],
  ["Rumisoikopf","Osttirol",3001,18.6,1390,340,"leicht","Parkplatz am Teischnitzbach","Gemeinsame Route zur Zollspitze und zum Rumisoikopf; Gipfelanstieg ab Hütte unmarkiert. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/zollspitze","Glocknergruppe"],
  ["Gelbes Hörndl","Osttirol",3003,null,null,null,"II+","Rumesoikopf / Rote Scharte","Normalweg vom Rumesoikopf in die Rote Scharte und über die Südflanke (II+); der Gipfel liegt am Langen Grat im Glocknerkamm. Quelle: https://de.wikipedia.org/wiki/Gelbes_H%C3%B6rnl","Glocknergruppe"],
  ["Grüner Kopf","Osttirol",3006,18,1370,315,"leicht","Parkplatz am Teischnitzbach","Route über Bifanghütte und unmarkierte Rasen-/Blockhänge zum Gipfel. Bike-Zustieg zur Bifanghütte empfohlen. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/gruener-kopf","Glocknergruppe"],
  ["Kristallspitze","Osttirol",3005,16,1385,320,"mittel","Parkplatz am Teischnitzbach","Kombinationstour mit Kreuzwandspitze möglich; Zustieg über Teischnitztal und Blockgelände. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze","Glocknergruppe"],
  ["Kreuzwandspitze","Osttirol",3031,15.8,1410,320,"mittel","Parkplatz am Teischnitzbach (Auffahrt Moaralm)","Unmarkierte Route über Teischnitztal und Grat; 5 km Bike-Zustieg (ca. 45 min), ausgesetzte Schlüsselstelle am Gipfelgrat. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze","Glocknergruppe"],
  ["Lange Wand","Osttirol",3087,12.6,1160,305,"mittel","Parkplatz beim Lucknerhaus","Route über Lucknerhütte und Ködnitzkees; langer, nahezu waagrechter Gipfelgrat erfordert Trittsicherheit und Schwindelfreiheit. Quelle: https://3000er-osttirol.at/glocknergruppe-touren/lange-wand","Glocknergruppe"],
  ["Stubacher Sonnblick","Osttirol",3088,25.6,1710,440,"mittel","Parkplatz Abzweigung Landecktal","Hochtour über Landecktal und Granatscharte; 7,3 km Bike-Zustieg (ca. 50 min) bis zur Bachfassung, danach hochalpiner Steig mit zwei Gletscherresten und Steigeisenbedarf. Quelle: https://3000er-osttirol.at/granatspitzgruppe-touren/stubacher-sonnblick","Granatspitzgruppe"],
  ["Granatspitze","Osttirol",3086,null,null,null,"II−","Rudolfshütte (2.315 m)","Normalanstieg von der Rudolfshütte über Sonnblickkees/Granatscharte und den Ostgrat; am Gipfelgrat Blockkletterei bis UIAA II−. Vom Hüttenstandort etwa 2½ h Aufstieg. Quelle: https://www.osttiroler-hoehenwege.at/downloads/Gro%C3%9Fglocknerrunde-Broschuere-Osttirol_DE.pdf","Granatspitzgruppe"],
  ["Kalser Bärenkogel","Osttirol",3078,19,1700,450,"schwer","Parkplatz Abzweigung Landecktal","Unmarkierte Route über NW-Gipfel und langen, teils ausgesetzten Verbindungsgrat zum Hauptgipfel; Kletterstellen II. Quelle: https://3000er-osttirol.at/granatspitzgruppe-touren/kalser-baerenkogel","Granatspitzgruppe"],
  ["Äußerer Knappentröger","Osttirol",3034,null,null,null,"I","Kalser Tauernhaus","Normalanstieg ab Kalser Tauernhaus über den markierten Silesia-Höhenweg; etwa einen Kilometer nach dem Laimesbach westwärts in die Scharte zwischen Luckenkogel und Gipfel, Schlussanstieg über Südwest- oder Südostgrat mit Kletterstellen I. Quelle: https://austria-forum.org/af/AustriaWiki/%C3%84u%C3%9Ferer_Knappenkopf","Granatspitzgruppe"],
  ["Luckenkogel","Osttirol",3100,null,null,null,"I","Kalser Tauernhaus","Normalanstieg vom Kalser Tauernhaus zunächst markiert über den Silesia-Höhenweg bis zum Laimesbach; danach unmarkiert westwärts in die Scharte zwischen Grauem Schimme und Luckenkogel. Ein Eisfeld queren und über den Südostgrat (I) zum Gipfel. Quelle: https://de.wikipedia.org/wiki/Luckenkogel","Granatspitzgruppe"],
  ["Graue Schimme","Osttirol",3053,null,1739,320,"Skitour · schwer","Parkplatz Landeggtal (1.462 m)","Skitour über die Obere Taxeralm und das Goldredtal auf das Muntanitzkees und zum Gipfel. Der Nationalpark-Tirol-Lenkungsplan nennt 1.739 hm und ca. 5 h 20 min; steile Schlüsselpassagen, nur bei sicheren Verhältnissen. Quelle: https://www.bergwelt-miteinander.at/fileadmin/userdaten/Themen/02_winter/Schitour/Tauerntal/STL-Gschloess-web.pdf","Granatspitzgruppe"],
  ["Großer Muntanitz","Osttirol",3232,24.4,1690,600,"leicht","Parkplatz Glanz","Gemeinsame Überschreitung mit Kleinem Muntanitz über Äußere Steiner Alm und Sudetendeutsche Hütte; gesicherte Schlüsselstelle am Kleinen Muntanitz. Quelle: https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz","Granatspitzgruppe"],
  ["Kleiner Muntanitz","Osttirol",3192,24.4,1690,600,"leicht","Parkplatz Glanz","Gemeinsame Überschreitung mit Großem Muntanitz über Äußere Steiner Alm und Sudetendeutsche Hütte; gesicherte Schlüsselstelle am Kleinen Muntanitz. Quelle: https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz","Granatspitzgruppe"],
  ["Gradötzkogel","Osttirol",3063,26.4,1710,400,"leicht","Parkplatz Gondelbahn Großdorf","Markierte Route ab Kals/Großdorf; alternative kürzere Gipfeltour ab Sudetendeutscher Hütte (4,2 km, 410 hm, 2 h 10 min ab Hütte). Quelle: https://3000er-osttirol.at/granatspitzgruppe-touren/gradoetzkogel1","Granatspitzgruppe"],
  ["Stellachwand","Osttirol",3060,null,null,null,"I","Sudetendeutsche Hütte","Normalanstieg von der Sudetendeutschen Hütte Richtung Dürrenfeld, über die Graue Scharte und den Südgrat (I). Quelle: https://de.wikipedia.org/wiki/Stellachwand","Granatspitzgruppe"],
  ["Hintere Kendlspitze","Osttirol",3080,null,null,null,"II","Kals-Matreier-Törl-Haus","Normalweg westlich an der Blauspitze und am Brunnerkogel vorbei ins Dürrenfeld; anschließend weglos über die Südwestflanke auf den schmalen Gipfelgrat (II). Alternativ über Graue Scharte/Nordgrat oder Südgrat von der Vorderen Kendlspitze. Quelle: https://de.wikipedia.org/wiki/Hintere_Kendlspitze","Granatspitzgruppe"],
  ["Rötspitze","Osttirol",3495,9.7,1971,367,"schwer","Kasern (Ahrntal, Südtirol)","Hochtour über Lenkjöchlhütte und Rötkees zum Nordostgrat und Gipfel; Quelle beschreibt den Anstieg als Etappentour mit Hüttenübernachtung. 9,7 km und 6:07 h beziehen sich auf den dokumentierten Zustieg bis zum Gipfel. Quelle: https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/erlebnisse-suedtirol/pdp-erlebnisse.smgpoic8ac6d5eac3e75d5d4055f457bc66c33.bergtour-zur-roetspitze.kasern","Venedigergruppe"],
  ["Untere Rötspitze","Osttirol",3289,null,1460,330,"II–III","Clarahütte (2.038 m)","Theo-Brandstätter-Weg von der Clarahütte zum Gipfel; hochalpine Route über Gletscher- und Felsgelände, 1.460 hm und ca. 5½ h Aufstieg, Schwierigkeit II–III. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Ahrner Kopf","Osttirol",3051,26.8,1650,570,"leicht","Parkplatz Ströden","Route über Umbalfälle, Clarahütte, Kleine Philip-Reuter-Hütte und Vorderes Umbaltörl. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/ahrner-kopf","Venedigergruppe"],
  ["Hoher Roßhuf","Osttirol",3199,null,1170,300,"Nicht bewertet","Clarahütte (2.038 m)","Hochalpine Gipfelroute von der Clarahütte zum Hohen Roßhuf (3.199 m); der Tourenführer nennt 1.170 hm und ca. 5 h Aufstiegszeit. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Althausschneidturm","Osttirol",3275,null,null,null,"III–V","Kleine-Philipp-Reuter-Hütte / Clarahütte","Hochalpine Kletterroute über Umbaltörl, Schlaiter Keesflecken und Althauskees zur Althausschneidescharte; von dort über die Nordostkante (III–IV), die Gipfelstelle erreicht V. Wichtiger Prüfhinweis: Die Quelle führt den Althausschneideturm mit 3.226 m, nicht 3.275 m; die Höhen-/Namenszuordnung dieses App-Eintrags bleibt daher ungeklärt und wurde nicht geändert. Quelle: https://de.wikipedia.org/wiki/Althausschneideturm","Venedigergruppe"],
  ["Dreiherrnspitze","Osttirol",3499,28,2200,750,"schwer","Parkplatz Ströden","Lange hochalpine Überschreitung über Essener-Rostocker-Hütte und Reggentörl über das spaltenreiche Obere Umbalkees zum Gipfel; Abstieg über Umbaltal und Clarahütte zurück nach Ströden. Quelle: https://www.osttiroler-hoehenwege.at/umgebung/gipfeltouren-am-venediger-hoehenweg---sued/ und https://osttirolerbote.at/gz/54dca2be6aca7/GZ_Obertilliach_2014_12/HTML/files/assets/basic-html/page26.html","Venedigergruppe"],
  ["Umbalköpfl","Osttirol",3426,null,1500,360,"I–II","Clarahütte (2.038 m)","Hochalpine Route über das Umbalkees im Rahmen der Überschreitung Dreiherrnspitze/Umbalköpfl; 1.500 hm und ca. 6 h ab Clarahütte, Schwierigkeit I–II. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Westl. Simonyspitze","Osttirol",3473,13.6,2010,420,"Skitour · schwer","Parkplatz Ströden (1.400 m)","Offizielle Skihochtour über Essener-Rostocker Hütte, Simonysee und Simonykees; Aufstieg über die westliche Gletscherflanke und Firnrampe zum Gipfel. 13,6 km, 2.010 hm, ca. 7 h. Gletscher nur angeseilt begehen; Frühjahrstour. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-westliche-simonyspitze-3481m","Venedigergruppe"],
  ["Östl. Simonyspitze","Osttirol",3442,8.7,1310,420,"mittel","Essener-Rostocker-Hütte (2.208 m)","Hochtour über Schrofenwege und Felsgelände zum Gletscher der Östlichen Simonyspitze; nur bei sicheren Gletscherverhältnissen und mit entsprechender Hochtourenausrüstung. Quelle: https://www.outdooractive.com/de/route/hochtour/venediger-gruppe/oestliche-simonyspitze/8682924/","Venedigergruppe"],
  ["Hintere Gubachspitze","Osttirol",3387,null,null,null,"I","Essener-Rostocker Hütte (2.208 m)","Normalweg über den markierten Zustieg zum Reggentörl; die letzten rund 350 hm verlaufen über das Simonykees. Weiter um den Reggentörlturm und unter der Vorderen Gubachspitze in die Nordwestflanke, zuletzt über den Südwestgrat (I). Quelle: https://de.wikipedia.org/wiki/Hintere_Gubachspitze","Venedigergruppe"],
  ["Vordere Gubachspitze","Osttirol",3316,null,null,null,"I","Essener-Rostocker Hütte (2.208 m)","Normalweg über den anfangs markierten Steig zum Reggentörl; die letzten rund 350 hm verlaufen über das Simonykees. Danach um den Reggentörlturm in die Südwestflanke und über den Südgrat (I) zum Gipfel. Quelle: https://de.wikipedia.org/wiki/Vordere_Gubachspitze","Venedigergruppe"],
  ["Nördl. Malhamspitze","Osttirol",3368,null,1280,480,"Hochtour","Essener-Rostocker Hütte (2.208 m)","Normalroute von der Essener-Rostocker Hütte über den Steig auf der Nordseite zum Rostocker Eck und weiter über den Ostgrat zum Gipfel; Rückweg über den Ostgrat und Carl-Bremer-Weg. Rund 1.280 hm und 8 h gesamt (4 h 30 min Aufstieg, 3 h 30 min Abstieg). Quelle: https://www.jwd-bergtouren-tauern-zillertaler.de/tour-im-detail-druckversion/n%C3%B6rdliche-malhamspitze-tour-im-detail/","Venedigergruppe"],
  ["Mittlere Malhamspitze","Osttirol",3364,11.8,1980,360,"Skitour · schwer","Essener-Rostocker Hütte (2.208 m)","Offizielle Skihochtour über das Maurertal und die Malhamkees zum Gipfel; 11,8 km, 1.980 hm und ca. 6 h Aufstiegszeit. Frühjahrstour, Gletscher- und Spaltengefahr beachten. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-mittlere-malhamspitze-3360-m","Venedigergruppe"],
  ["Malhamhorn","Osttirol",3186,20.6,1790,600,"mittel","Parkplatz Ströden","Route über Umbalfälle, Wiesbauerspitze-Abzweig, Hohe Grube und Malhamscharte; 1,5 km Bike-Zustieg zur Islitzeralm möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/malhamhorn","Venedigergruppe"],
  ["Steingrubenkogel","Osttirol",3228,null,null,null,"Nicht bewertet","Clarahütte","Normalweg von der Clarahütte weglos in die Hohe Grube und über den Südostgrat zum Gipfel. Hochalpine, unmarkierte Route; Gehzeit und technische Schwierigkeit in der geprüften Quelle nicht beziffert. Quelle: https://de.wikipedia.org/wiki/Steingrubenkogel_%28Venedigergruppe%29","Venedigergruppe"],
  ["Hinterer Maurerkeeskopf","Osttirol",3314,null,null,null,"II","Essener-Rostocker Hütte (2.208 m)","Normalweg von der Essener-Rostocker Hütte über die Südflanke (II); hochalpiner Zustieg über das Maurerkees. Quelle: https://de.wikipedia.org/wiki/Hinterer_Maurerkeeskopf","Venedigergruppe"],
  ["Mittlerer Maurerkeeskopf","Osttirol",3283,null,null,null,"II","Warnsdorfer Hütte","Normalweg von der Warnsdorfer Hütte über den Westrücken (II) zum Südwestgipfel und weiter über den Firngrat zum Hauptgipfel. Alternativ Überschreitung vom Hinteren Maurerkeeskopf. Quelle: https://de.wikipedia.org/wiki/Mittlerer_Maurerkeeskopf","Venedigergruppe"],
  ["Vorderer Maurerkeeskopf","Osttirol",3325,null,null,null,"I","Essener-Rostocker Hütte / Krimmlerkeesscharte","Normalweg über die Krimmlerkeesscharte, die von der Essener-Rostocker oder Warnsdorfer Hütte erreicht wird; von der Scharte über kurze Felsstufen nach Nordosten (I). Die Scharte ist häufig verwechtet. Quelle: https://de.wikipedia.org/wiki/Vorderer_Maurerkeeskopf","Venedigergruppe"],
  ["Kleiner Maurerkeeskopf","Osttirol",3205,null,null,null,"II−","Essener-Rostocker Hütte (2.208 m)","Normalweg über Maurerbach und Maurerkees zum Maurertörl, anschließend über den Südwestgrat zum Gipfel; eine Stelle II−. Alternative über den Nordsporn von der Kürsingerhütte. Quelle: https://de.wikipedia.org/wiki/Kleiner_Maurerkeeskopf","Venedigergruppe"],
  ["Großer Geiger","Osttirol",3360,10.6,1945,360,"Skitour · schwer","Essener-Rostocker Hütte (2.208 m)","Offizielle Skihochtour von der Essener-Rostocker Hütte nordwärts über die Reste des Maurer Keeses und den spaltenreichen Gletscher zur Gipfelhaube. 10,6 km, 1.945 hm, ca. 6 h. Gletscher nur mit geeigneter Sicherung und Erfahrung begehen. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-grosser-geiger-3360m","Venedigergruppe"],
  ["Geigerkopf","Osttirol",3174,null,null,null,"I","Großer Geiger / Geigerschartl","Normalweg als Überschreitung vom Großen Geiger: über dessen Ostgrat in das Geigerschartl absteigen und dem Grat in leichter Kletterei (I) bis zum Felsrücken des Geigerkopfs folgen. Der Zustieg erfolgt über die Route des Großen Geigers von der Essener-Rostocker Hütte. Quelle: https://de.wikipedia.org/wiki/Geigerkopf","Venedigergruppe"],
  ["Großer Happ","Osttirol",3352,25,1880,465,"mittel","Parkplatz Dorfertal","Route über Türmljoch und Kleinen Geiger in wegloser Querung zur Gipfelflanke; 6,5 km Bike-Zustieg Richtung Johannishütte möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/grosser-happ","Venedigergruppe"],
  ["Südl. Happ","Osttirol",3304,21.4,1830,420,"leicht","Parkplatz Dorfertal","Route über Johannishütte und Türmljoch; lange Querung zum Gipfel. 6,5 km Bike-Zustieg Richtung Johannishütte möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/suedlicher-happ","Venedigergruppe"],
  ["Kreuzspitze (Venediger)","Osttirol",3155,23.6,1880,480,"leicht","Parkplatz Dorfertal","Kombinierte Gipfeltour über Johannishütte zur Kreuzspitze und weiter zur Tulpspitze; 6,5 km Bike-Zustieg Richtung Johannishütte möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kreuzspitze-tulpsitze","Venedigergruppe"],
  ["Tulpspitze","Osttirol",3054,23.6,1880,480,"leicht","Parkplatz Dorfertal","Kombinierte Gipfeltour mit der Kreuzspitze über Johannishütte und Tulpscharte; 6,5 km Bike-Zustieg Richtung Johannishütte möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kreuzspitze-tulpsitze","Venedigergruppe"],
  ["Gastacher Wände","Osttirol",3074,17.4,1380,350,"mittel","Parkplatz Bodenalm","Route über Timmeltal und Eisseehütte zur Scharte zwischen Zopetspitze und Gastacher Wänden; langer, ausgesetzter Gipfelgrat. 4,5 km Bike-Zustieg möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/gastacher-waende","Venedigergruppe"],
  ["Hohes Aderl","Osttirol",3506,null,880,300,"I","Defreggerhaus (2.962 m)","Hochalpine Gipfelroute vom Defreggerhaus zum Hohen Aderl (3.506 m); der Tourenführer nennt für diesen Gipfelabschnitt 880 hm und ca. 5 h. Der Zustieg von der Johannishütte zum Defreggerhaus ist separat mit 1.480 hm/6 h angegeben. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Großvenediger","Osttirol",3657,8.1,680,240,"Hochtour · schwer","Defreggerhaus (2.963 m)","Normalweg vom Defreggerhaus über den Oberen Einstieg auf das Innere Mullwitzkees/Rainerkees, weiter zum Rainertörl (3.433 m) und über den schmalen Firngrat zum Gipfel. 8,1 km, 680 hm und ca. 4 h ab Defreggerhaus; Seil, Steigeisen und Bergführer dringend empfohlen. Quelle: https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-grossvenediger-3657-m-defregger-haus","Venedigergruppe"],
  ["Rainer Horn","Osttirol",3559,null,880,300,"I","Defreggerhaus (2.962 m)","Hochalpine Gipfelroute vom Defreggerhaus zum Rainerhorn (3.559 m); der Tourenführer nennt für diesen Gipfelabschnitt 880 hm und ca. 5 h. Der Zustieg von der Johannishütte zum Defreggerhaus ist separat mit 1.480 hm/6 h angegeben. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Schwarze Wand","Osttirol",3503,null,880,300,"I","Defreggerhaus (2.962 m)","Hochalpine Gipfelroute vom Defreggerhaus zur Schwarzen Wand (3.503 m); der Tourenführer nennt für diesen Gipfelabschnitt 880 hm und ca. 5 h. Der Zustieg von der Johannishütte zum Defreggerhaus ist separat mit 1.480 hm/6 h angegeben. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Hoher Zaun","Osttirol",3451,null,880,300,"I","Defreggerhaus (2.962 m)","Hochalpine Gipfelroute vom Defreggerhaus zum Hohen Zaun (3.451 m); der Tourenführer nennt für diesen Gipfelabschnitt 880 hm und ca. 5 h. Der Zustieg von der Johannishütte zum Defreggerhaus ist separat mit 1.480 hm/6 h angegeben. Quelle: https://www.tyroliaverlag.at/leseproben/9783702241087/leseprobe.pdf","Venedigergruppe"],
  ["Kristallwand","Osttirol",3310,32.6,2150,500,"mittel","Parkplatz in Gruben","Route über Frosnitztal und Badener Hütte; markierter, teilweise seilversicherter SO-Grat. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kristallwand","Venedigergruppe"],
  ["Stein am Ferner","Osttirol",3246,null,null,null,"Nicht bewertet","Frosnitztörl / Südwestgrat der Kristallwand","Der Gipfel ist als benannter Punkt im langen Südwestgrat der Kristallwand zwischen Frosnitztörl und Kristallwand dokumentiert. Ein eigenständiger Normalweg mit Schwierigkeit oder Kennwerten ist in den geprüften Quellen nicht beschrieben; daher keine erfundene Einzelroute ergänzt. Quellen: https://de.wikipedia.org/wiki/Kristallwand · https://iewarchiv.uni-graz.at/abschluss/files/Master_StefanOswald20131108.pdf","Venedigergruppe"],
  ["Weißspitze (Venediger)","Osttirol",3300,21.2,1600,440,"leicht","Parkplatz Bodenalm (1.680 m)","Hochtour über Timmeltal und Eisseehütte zum Wallhorntörl; Querung des Garaneberkees und verblockter Gipfelgrat. 4,5 km Bike-Zustieg ins Timmeltal möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/weissspitze","Venedigergruppe"],
  ["Vorderer Seekopf","Osttirol",3282,21.8,1580,420,"leicht","Parkplatz Bodenalm","Gemeinsame Seekopf-Tour über Timmeltal und Eisseehütte; weiter über Moränen und Blockgelände zu beiden Seeköpfen. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe","Venedigergruppe"],
  ["Hinterer Seekopf","Osttirol",3234,21.8,1580,420,"leicht","Parkplatz Bodenalm","Gemeinsame Seekopf-Tour über Timmeltal und Eisseehütte; weiter über Moränen und Blockgelände zu beiden Seeköpfen. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe","Venedigergruppe"],
  ["Hohe Achsel","Osttirol",3161,26.4,2010,505,"mittel+","Parkplatz in Gruben","Route über Frosnitztal, Zedlacher Alm, Mailfrosnitz und unmarkierte Gipfelflanke; Kletterstellen II. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/hohe-achsel","Venedigergruppe"],
  ["Kleiner Hexenkopf","Osttirol",3194,6.56,668,255,"Hochtour · schwer","Eisseehütte (2.521 m)","Offizielle Gipfeltour für sehr erfahrene Bergsteiger: von der Eisseehütte zum Eissee, entlang des Baches zurück zur Seekopfscharte und über den ausgesetzten Grat zum Gipfel. 6,56 km, 668 hm, ca. 4 h 15 min gesamt; unmarkiert, Steinschlaggefahr. Quelle: https://www.osttirol.com/en/active-outdoor/hiking/detail/kleiner-hexenkopf-3194m","Venedigergruppe"],
  ["Großer Hexenkopf","Osttirol",3313,18.2,1610,425,"mittel","Parkplatz Bodenalm","Route über Timmeltal und Eisseehütte; ab Hütte unmarkiert über Moränen, Schuttflanke und Gipfelrinne. 4,5 km Bike-Zustieg möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/grosser-hexenkopf","Venedigergruppe"],
  ["Hoher Eichham","Osttirol",3371,11.8,900,510,"Hochtour · schwer","Bonn-Matreier Hütte (2.750 m)","Offizielle Gipfeltour über Weg 923 zum Sandboden am Nilbach, am Wasserfall vorbei zum Nilkees und zur Eichhamscharte (3.127 m); anschließend über steiles Felsgelände und ausgesetzte Querung zum Gipfel. 11,8 km, 900 hm Aufstieg, 2.160 hm Abstieg, 8 h 30 min bis Parkplatz Budam. Kletterstellen II–III; Bergführer empfohlen. Quelle: https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-hoher-eichham-3371m","Venedigergruppe"],
  ["Niederer Eichham","Osttirol",3247,24.8,1850,490,"mittel","Parkplatz Marin in Obermauern","Route über Schmiedler Alm und Stuhler Alm ins Nilkar; Varianten über Felsenbarriere oder Bonn-Matreier-Hütte/Sailkopf. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham","Venedigergruppe"],
  ["Kuhhaut","Osttirol",3190,null,null,null,"leicht / weglos","Bonn-Matreier Hütte (2.750 m)","Normalweg von der Bonn-Matreier Hütte über den markierten Steig zum Säulkopf, weiter in die Säulscharte und über das Nilkees zur Eichhamscharte; von dort über den unschwierigen Rücken zum Gipfel. Wird häufig mit der Wunspitze kombiniert. Quelle: https://de.wikipedia.org/wiki/Kuhhaut_%28Venedigergruppe%29","Venedigergruppe"],
  ["Wunspitze","Osttirol",3217,null,null,null,"Nicht bewertet","Bonn-Matreier Hütte","Normalweg von der Bonn-Matreier Hütte über die Kuhhaut und anschließend über den Ostgrat zum Gipfel. Die geprüfte Quelle bestätigt den Routenverlauf, nennt aber keine belastbaren Tourenkennwerte oder technische Bewertung. Quelle: https://de.wikipedia.org/wiki/Wunspitze","Venedigergruppe"],
  ["Wunwand","Osttirol",3061,15.6,1380,315,"mittel","Parkplatz Bodenalm","Unmarkierte Route über Timmeltal und Wunalm; weglos über steile Grashänge und Felsriegel zum Gipfel. 4,6 km Bike-Zustieg möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/wunwand","Venedigergruppe"],
  ["Sailkopf","Osttirol",3209,22,1810,385,"leicht","Parkplatz Marin in Obermauern","Aufstieg über Stuhler Alm und Bonn-Matreier-Hütte zum Gipfel; 7,5 km Bike-Zustieg (ca. 60 min) zur Stuhler Alm möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/sailkopf","Venedigergruppe"],
  ["Rauhkopf","Osttirol",3070,null,1670,null,"leicht","Nicht angegeben","3000er-Osttirol-Gipfeltourenübersicht: 1.670 hm und 3 h 15 min Aufstiegszeit, Schwierigkeit leicht. Ausgangspunkt, Gesamtstrecke und Gesamtdauer sind in der Übersicht nicht angegeben. Quelle: https://3000er-osttirol.at/venedigergruppe/gipfeltouren","Venedigergruppe"],
  ["Mittereggspitze","Osttirol",3045,null,null,null,"II–III","Bonn-Matreier Hütte (2.750 m)","Normalanstieg von der Bonn-Matreier Hütte über Kälberscharte, Ledraunboden und Ödkar zum Wandfuß der Südwestwand; über Schrofen und Südwestwand zum Südgrat, zuletzt kurze Umgehung der Gratzacken. Kletterstellen II–III. Quelle: https://de.wikipedia.org/wiki/Mittereggspitze","Venedigergruppe"],
  ["Südl. Göriacher Röte","Osttirol",3020,null,null,null,"II","Marin (Virgen)","Normalweg von Marin durch das Firschnitztal zur Einschartung am Westgrat der Nördlichen Göriacher Röte; über deren Gipfel (II) und anschließend unschwierig über den Verbindungskamm zur Südlichen Göriacher Röte. Quelle: https://de.wikipedia.org/wiki/S%C3%BCdliche_G%C3%B6riacher_R%C3%B6te","Venedigergruppe"],
  ["Nördl. Göriacher Röte","Osttirol",3011,null,null,null,"II","Marin (Virgen)","Normalweg von Marin nach Norden ins Firschnitztal; vor der Firschnitzscharte rechts in eine Einschartung des Westgrats queren und über diesen (II) zum Gipfel. Alternative über die Zedlacher Alm und Rinnen/Kamine zum Nordgrat. Quelle: https://de.wikipedia.org/wiki/N%C3%B6rdliche_G%C3%B6riacher_R%C3%B6te","Venedigergruppe"],
  ["Bretterspitze / Misenokt","Osttirol",3001,null,null,null,"III","Marin (Virgen)","Normalweg von Marin über das Firschnitztal und den Südgrat; Kletterstellen bis UIAA III. Quelle: https://de.wikipedia.org/wiki/Bretterspitze_%28Venedigergruppe%29","Venedigergruppe"],
  ["Ochsenbug","Osttirol",3007,14,1580,490,"mittel","Gehöft Hinteregg","Markierter Normalanstieg über Nürnitzköpfl und die steile Südflanke zum Gipfel; Rückweg auf derselben Route. Die Zufahrt zum Gehöft Hinteregg war laut Tourenbericht bis etwa Mitte August 2026 wegen Asphaltierungsarbeiten eingeschränkt. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/ochsenbug","Venedigergruppe"],
  ["Wildenkogel","Osttirol",3022,12.6,1490,460,"mittel","Parkplatz Matreier Tauernhaus","Markierter Normalweg über Innergschlöß und Lackenboden zum Gipfel. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/wildenkogel","Venedigergruppe"],
  ["Kratzenberg","Osttirol",3023,25.2,1520,455,"mittel","Matreier Tauernhaus","Route über Außergschlöss und Schwarzkopfscharte; 6,8 km Bike-Zustieg (ca. 30 min) ins Tauerntal möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kratzenberg","Venedigergruppe"],
  ["Plattiger Hachach","Osttirol",3207,null,null,null,"Hochtour","Venedigerhaus (Innergschlöß)","Der Eintragsname „Plattiger Hachach“ scheint auf den in den Gebietsverzeichnissen geführten Plattigen Habach (3.207 m) zu verweisen. Normalanstieg vom Venedigerhaus über das Villtragental zum Nördlichen Villtragenkees und weiter über die Habachscharte; von dort über den Grat oder gletscherseitig zum Gipfel. Etwa 1.500 hm und 8 km einfache Strecke. Namensform im Bestand nicht geändert. Quelle: https://de.wikipedia.org/wiki/Plattiger_Habach","Venedigergruppe"],
  ["Nördl. Gabelspitze","Osttirol",3076,null,null,null,"II","Arvental","Normalweg von der Arvental-Seite über die Ostseite zur Scharte zwischen Nord- und Südgipfel; von dort zum Nordgipfel. Kletterstellen bis II. Quelle: https://de.wikipedia.org/wiki/Gabelspitze","Venedigergruppe"],
  ["Südl. Gabelspitze","Osttirol",3071,null,null,null,"II","Arvental","Normalweg von der Arvental-Seite über die Ostseite zur Scharte zwischen Nord- und Südgipfel; von dort zum Südgipfel. Kletterstellen bis II. Quelle: https://de.wikipedia.org/wiki/Gabelspitze","Venedigergruppe"],
  ["Arventalspitze","Osttirol",3083,null,1310,null,"leicht","Parkplatz Alpengasthaus Oberhausalm","3000er-Osttirol-Gipfeltourenübersicht: 1.310 hm und 3 h 15 min Aufstiegszeit, Schwierigkeit leicht. Gesamtstrecke und Gesamtdauer sind in der Übersicht nicht angegeben. Quelle: https://3000er-osttirol.at/venedigergruppe/gipfeltouren","Venedigergruppe"],
  ["Lengspitze","Osttirol",3105,27,1330,360,"leicht","Parkplatz Alpengasthaus Oberhausalm","Bike-Zustieg bis Arventalhütte (9,5 km, ca. 40 min); danach weglos über Arvental und drei Rinnen zum Gipfelgrat mit meteorologischer Messstation. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/lengspitze","Venedigergruppe"],
  ["Merbspitze","Osttirol",3090,29,1320,365,"mittel","Parkplatz Alpengasthaus Oberhausalm","Bike-Zustieg bis Arventalhütte (9,5 km, ca. 40 min); danach weglos über Viehsteig, Schuttflanke und Gipfelflanke. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/merbspitze","Venedigergruppe"],
  ["Jagdhausspitze Südgipfel","Osttirol",3129,29,1350,365,"leicht","Parkplatz Alpengasthaus Oberhausalm","Route mit Bike-Zustieg über Arventalhütte; danach wegloser steiler Hang zum Südgipfel. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/suedliche-jagdhausspitze","Venedigergruppe"],
  ["Glockhaus","Osttirol",3103,27,1330,360,"mittel","Parkplatz Alpengasthaus Oberhausalm","Lange hochalpine Tour mit 9,5 km Bike-Zustieg (ca. 40 min) bis zur Arventalhütte; anschließend weglos durch das Kar und über eine brüchige Rippe zum Gipfelgrat. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/glockhaus","Venedigergruppe"],
  ["Großer Löffler","Osttirol",3190,null,null,null,"II","Arvental (Alternative: Schwarzachtal)","Der vorhandene Eintrag mit 3.190 m entspricht dem in Quellen auch „Große Löffelspitze/Großer Löffler“ genannten Gipfel, nicht dem gleichnamigen Großen Löffler der Zillertaler Alpen. Normalwege führen vom Arvental über den Nordgrat oder vom Schwarzachtal über den Südgrat (II). Quellen: https://de.wikipedia.org/wiki/L%C3%B6ffelspitze_%28Venedigergruppe%29 · https://de.wikipedia.org/wiki/Gro%C3%9Fer_L%C3%B6ffler","Venedigergruppe"],
  ["Kleiner Löffler","Osttirol",3045,null,null,null,"I–II","Schwarzachtal","Normalweg aus dem Schwarzachtal bis in den Talschluss; von dort entweder in die Löfflergratscharte und über den Südwestgrat oder in die Kematerscharte und über den Ostgrat (I–II). Quelle: https://de.wikipedia.org/wiki/Kleiner_L%C3%B6ffler","Venedigergruppe"],
  ["Kematerspitze","Osttirol",3011,29.8,1240,390,"mittel","Parkplatz Alpengasthaus Oberhausalm","Route mit Bike-Zustieg über Jagdhausalm ins Schwarzachtal; danach weglos zum Gipfelgrat. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kematerspitze","Venedigergruppe"],
  ["Rotenmannspitze","Osttirol",3077,14.8,1310,390,"leicht","Parkplatz Oberhausalm","Route über Seebachalm und Rotenmanntörl; letzter Gipfelanstieg über die unmarkierte Nordseite. 3 km Bike-Zustieg möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/rotenmannspitze","Venedigergruppe"],
  ["Törlspitze (Venediger)","Osttirol",3052,25.6,1280,375,"leicht","Parkplatz Alpengasthaus Oberhausalm","Lange, unmarkierte Tour über Jagdhausalm und Schwarzachtal zum Schwarzen Törl und weiter über den Grat; 9,5 km Bike-Zustieg bis ins Schwarzachtal empfohlen. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze","Venedigergruppe"],
  ["Schwarzachspitze","Osttirol",3042,null,null,null,"I","Schwarzachtörl","Normalweg vom Schwarzachtörl über den Südostgrat (I). Hinweis: Die geprüfte Gipfelquelle nennt 3.092 m, während der bestehende App-Eintrag 3.042 m führt; die Höhe wurde nicht eigenständig geändert und muss separat geklärt werden. Quelle: https://de.wikipedia.org/wiki/Schwarzachspitze","Venedigergruppe"],
  ["Nördl. Rotenmannkopf","Osttirol",3127,null,null,null,"I","Daberlenke","Normalweg von der Daberlenke über den Südostgrat (I). Quelle: https://de.wikipedia.org/wiki/N%C3%B6rdlicher_Rotenmannkopf","Venedigergruppe"],
  ["Südl. Rotenmannkopf","Osttirol",3117,null,null,null,"I","Daberlenke","Normalweg von der Daberlenke über den Südostgrat (I). Quelle: https://de.wikipedia.org/wiki/S%C3%BCdlicher_Rotenmannkopf","Venedigergruppe"],
  ["Hohes Kreuz (Venediger)","Osttirol",3159,20.6,1760,585,"mittel","Parkplatz Ströden","Route über Islitzer Alm, Clarahütte und steilen Anstieg zum Gipfel; Abstiegsvariante durch das Dabertal unmarkiert. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz","Venedigergruppe"],
  ["Tredeberspitze","Osttirol",3134,21.6,1730,550,"leicht","Parkplatz Ströden","Route über den Theo-Brandstätter-Weg; ab ca. 2.700 m nur noch spärliche Markierungen und Steinmänner, Gipfelanstieg weglos. 2 km Bike-Zustieg möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/tredeberspitze","Venedigergruppe"],
  ["Daberspitze","Osttirol",3402,null,1363,300,"I","Clarahütte (2.038 m)","Normalweg von der Clarahütte westwärts über das Tredeberkees zur Südlichen Tredeberscharte (3.080 m); über das Daberkees zur Ostwand und anschließend über den oberen Südgrat (I) zum Gipfel. Rund 1.363 hm und ca. 5 h Aufstiegszeit. Quelle: https://de.wikipedia.org/wiki/Daberspitze","Venedigergruppe"],
  ["Mullwitzaderl","Osttirol",3244,23.2,1770,430,"leicht","Parkplatz Dorfertal","Route über Johannishütte und Defreggerhaus; Gipfelanstieg als Hüttengipfel. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/mullwitzaderl","Venedigergruppe"],
  ["Krügergrat","Osttirol",3354,null,null,null,"II–III","Punkt 3.354 m / Nordostgrat zur Barmer Spitze","Der Krügergrat ist kein eigenständiger Gipfelweg, sondern die Bezeichnung für den Nordostgrat des Punktes 3.354 m, über den 1907 die Barmer Spitze erstbestiegen wurde. Die Gratkletterei ist mit II und III beschrieben. Zuordnung als Gratroute beibehalten, nicht als eigenständigen Gipfel ausgegeben. Quelle: https://www.alpinwiki.at/portal/navigation/erst-besteiger/erstbesteigerdetail.php?erstbesteiger=14129","Rieserfernergruppe"],
  ["Barmer Spitze","Osttirol",3200,16.6,1600,270,"Skitour · schwer","Bachertal","Dokumentierte Skihochtour durch das Bachertal und über den Lenksteinferner zum Gipfel; ca. 16,6 km, 1.600 hm und 4 h 30 min. Hinweis: Der historische Sommeranstieg von der Barmer Hütte über das Patscher Törl ist laut Gipfelquelle gesperrt; aktuelle Zugänglichkeit vor Ort prüfen. Quelle: https://www.outdooractive.com/de/route/skitour/italy/barmer-spitze-3200-m/58457221/","Rieserfernergruppe"],
  ["Nördl. Patscher Schneid","Osttirol",3090,null,null,null,"II–III+","Barmer Hütte / Patscher Törl","Die Nördliche Patscher Schneid ist Teil der Gratüberschreitung von der Barmer Hütte über das Patscher Törl und weiter über die drei Gipfel der Patscher Schneid zum Fenneregg. Gesamtgrat mit Kletterstellen II–III+. Aktuellen Zugang/Schließungsstatus vor Ort bei der Barmer Hütte prüfen. Quelle: https://de.wikipedia.org/wiki/Patscher_Schneid","Rieserfernergruppe"],
  ["Nördlichste Patscher Schneid","Osttirol",3105,null,null,null,"II–III+","Barmer Hütte / Patscher Törl","Die Nördlichste Patscher Schneid ist Teil der Gratüberschreitung von der Barmer Hütte über das Patscher Törl und weiter über die drei Gipfel der Patscher Schneid zum Fenneregg. Gesamtgrat mit Kletterstellen II–III+. Aktuellen Zugang/Schließungsstatus vor Ort bei der Barmer Hütte prüfen. Quelle: https://de.wikipedia.org/wiki/Patscher_Schneid","Rieserfernergruppe"],
  ["Roßhorn","Osttirol",3068,23.2,1520,435,"leicht","Parkplatz Patscher Alm","Route über Patscher Alm und Barmer-Hütte-Steig zum Gipfelaufbau des Roßhorns. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/rosshorn","Rieserfernergruppe"],
  ["Fennereck","Osttirol",3123,20.8,1550,445,"mittel","Parkplatz Patscher Alm","Gemeinsame Überschreitung mit Großem Lenkstein; Fennereck ist der erste Gipfel der beschriebenen Route. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein","Rieserfernergruppe"],
  ["Großer Lenkstein","Osttirol",3236,20.8,1550,445,"mittel","Parkplatz Patscher Alm","Gemeinsame Überschreitung mit Fennereck; Zustieg über Patscher Alm und Barmer-Hütte-Steig, danach Fennereck und Ostgrat zum Lenkstein. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein","Rieserfernergruppe"],
  ["Fleischbachspitze","Osttirol",3157,16,1390,415,"mittel","Parkplatz Oberhausalm","Route über Obere Seebachalm zum Gletschersee; danach weglos weiter über Blockgelände. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/fleischbachspitze","Rieserfernergruppe"],
  ["Winkelspitze","Osttirol",3156,null,null,null,"Nicht belegt","Nicht verfügbar","Die Gipfelposition im Lenksteinkamm ist bestätigt; in den geprüften öffentlichen Quellen wurde jedoch keine belastbare Normalroute mit Ausgangspunkt und Routenverlauf gefunden. Ein konkreter Anstieg wird daher nicht erfunden. Quellen zur Lage: https://www.alpen-panoramen.de/panorama.php?pid=16844 · https://de.wikipedia.org/wiki/Liste_der_Dreitausender_in_Osttirol","Rieserfernergruppe"],
  ["Muklaspitze","Osttirol",3162,null,null,null,"II","Ursprungtal","Normalweg von der Ursprungtal-Seite zur unbenannten Scharte (ca. 3.058 m) zwischen Muklaspitze und Winkelspitze; anschließend über den brüchigen Südostgrat (II) zum Gipfel. Quelle: https://de.wikipedia.org/wiki/Muklaspitze","Rieserfernergruppe"],
  ["Mulle","Osttirol",3159,null,null,null,"II","Fleischbachjoch / Ursprungtal","Normalweg über die Nordseite und den Westgrat (UIAA II). Der Zugang erfolgt über das westseitige Ursprungtal bzw. den Bereich Fleischbachjoch; der Gipfel liegt am Lenksteinkamm. Quelle: https://de.wikipedia.org/wiki/Mulle_%28Rieserfernergruppe%29","Rieserfernergruppe"],
  ["Großer Rotstein","Osttirol",3147,null,null,null,"II","Alpengasthaus Oberhaus","Normalweg vom Alpengasthaus Oberhaus wahlweise über Seebachalm zum Östlichen Fleischbachkees oder über Jagdhausalm zum Westlichen Fleischbachkees. Über das Kees und eine steile Firnflanke zum Ostgrat, zuletzt leichte Kletterei (II). Quelle: https://de.wikipedia.org/wiki/Gro%C3%9Fer_Rotstein","Rieserfernergruppe"],
  ["Kleiner Rotstein","Osttirol",3048,20.4,1280,365,"mittel","Parkplatz beim Alpengasthaus Oberhaus","Route über Jagdhausalm ins hintere Fleischbachtal; weglos und unmarkiert, steile Gras-/Gebüschflanke. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/kleiner-rotstein","Rieserfernergruppe"],
  ["Dreieckspitze","Osttirol",3031,29,1260,335,"leicht","Parkplatz beim Alpengasthaus Oberhaus","Route über Klammlsee und italienische Seite; Bike-Zustieg bis zur alten Zollhütte empfohlen. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/dreieckspitze","Rieserfernergruppe"],
  ["Große Ohrenspitze","Osttirol",3101,22.4,1550,430,"mittel","Parkplatz Mautstelle Erlsbach","Route über Jagdhausalm und Barmer Hütte; im Trümmerfeld Steinmänner, Schlüsselstelle am NW-Grat mit Eisenkette. Quelle: https://3000er-osttirol.at/rieserfernergruppe-touren/grosse-ohrenspitze","Rieserfernergruppe"],
  ["Mittlere Ohrenspitze","Osttirol",3005,null,null,null,"ausgesetzt / brüchig","Barmer Hütte (2.610 m)","Normalanstieg von der Barmer Hütte über die Remscheidscharte; etwa 2 h. Der Anstieg weist ausgesetzte und brüchige Kletterstellen auf. Alternativ ist der Zugang über Jägerscharte oder Riepenscharte möglich. Quelle: https://de.wikipedia.org/wiki/Ohrenspitzen","Rieserfernergruppe"],
  ["Blindis","Osttirol",3000,17.2,1400,415,"mittel","Parkplatz im Trojeralmtal","Route über Trojeralm und Durfeldalm; ab Durfeldalm unmarkiert, Gipfelgrat mit Kletterstellen II. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/blindis","Lasörlinggruppe"],
  ["Stampfleskopf","Osttirol",3071,null,null,null,"Nicht belegt","Neue Reichenberger Hütte (2.586 m)","Die Neue Reichenberger Hütte ist der nächstgelegene dokumentierte Stützpunkt; der Gipfel liegt rund 3,2 km entfernt. Eine belastbare, eigenständige Normalwegbeschreibung wurde in den geprüften Quellen nicht gefunden. Keine unbestätigte Route ergänzt. Quellen: https://www.deine-berge.de/POI/Huette/Oesterreich/Venedigergruppe/Hoehe-2586m/24/Neue-Reichenberger-Huette.html · https://de.wikipedia.org/wiki/Stampfleskopf","Lasörlinggruppe"],
  ["Stampfleskopf Nordgipfel","Osttirol",3049,null,null,null,"Nicht belegt","Stampfleskopf-Hauptgipfel / Michltalscharte","Der Nordgipfel liegt im unmittelbaren Gipfelbereich des Stampfleskopfs; die Lagebeziehung zum Hauptgipfel und zur Michltalscharte ist dokumentiert. Eine eigenständige, belastbare Anstiegsbeschreibung wurde nicht gefunden. Keine Route oder Schwierigkeit abgeleitet. Quelle: https://www.deine-berge.de/POI/Berg-Gipfel/Oesterreich/Venedigergruppe/Hoehe-3049m/5483/Stampfleskopf-Nordgipfel.html","Lasörlinggruppe"],
  ["Großschober","Osttirol",3055,24.8,1650,560,"mittel","Parkplatz Ströden","Lange Bergtour ab Ströden in Richtung Umbaltal; Gipfelanstieg über die linke Flanke. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/grossschober","Lasörlinggruppe"],
  ["Rosenspitze","Osttirol",3060,30.2,1460,345,"mittel","Parkplatz im Trojeralmtal","Route über Trojeralm und Reichenberger Hütte; ab ca. 2.600 m weglos über das Hochplateau zum Gipfelgrat. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/rosenspitze","Lasörlinggruppe"],
  ["Reichenberger Spitze","Osttirol",3030,25.4,1630,580,"mittel","Parkplatz Ströden","Route über Islitzer Alm und Clarahütte zur Reichenberger Hütte; Gipfelanstieg über den Grat. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/reichenberger-spitze","Lasörlinggruppe"],
  ["Seespitze","Osttirol",3021,17,1320,280,"leicht","Parkplatz bei der Jagastube","Route über Gasser Kofel und Oberseitsee; letzte 100 Höhenmeter mit versicherten Passagen. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/seespitze","Lasörlinggruppe"],
  ["Östl. Erlsbacher Spitze","Osttirol",3015,18.6,1210,375,"mittel","Parkplatz bei der Jagastub'n","Route über Gasser Kofel und Oberseitsee; Aufstieg über die Schuttflanke zum Gipfelgrat. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/oestl-erlsbacher-spitze","Lasörlinggruppe"],
  ["Westl. Erlsbacher Spitze","Osttirol",3034,19.6,1290,300,"mittel","Parkplatz bei der Jagastub'n","Route über Seespitzhütte und Oberseitsee; Gipfelanstieg über die Schuttflanke. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/westl-erlsbacher-spitze","Lasörlinggruppe"],
  ["Große Alplesspitze","Osttirol",3149,null,null,null,"II","Alpengasthaus Oberhaus","Normalweg vom Alpengasthaus Oberhaus über den Südwestanstieg zum Gipfel; Kletterstellen UIAA II. Quelle: https://de.wikipedia.org/wiki/Alplesspitze","Lasörlinggruppe"],
  ["Keeseck","Osttirol",3173,23.4,1620,385,"mittel","Parkplatz Mautstelle Erlsbach","Route über Oberhausalm und Jagdhütte; danach weglos über das Almgelände 'Im Ochsenhof' zum Gipfel. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/keeseck","Lasörlinggruppe"],
  ["Panargenspitze","Osttirol",3117,23.4,1570,370,"mittel","Parkplatz Mautstelle Erlsbach","Route über Oberhausalm, Jagdhütte und Eggseen; zuletzt steile Schuttrinne zum Gipfelgrat. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/panargenspitze","Lasörlinggruppe"],
  ["Totenkarspitze","Osttirol",3133,25,1580,445,"mittel","Parkplatz Mautstelle Erlsbach / Oberhausalm","Route über Seebachalm und Schwarzach; Aufstieg über die SO-Flanke zum Hauptgipfel. Quelle: https://3000er-osttirol.at/lasoerlinggruppe-touren/totenkarspitze","Lasörlinggruppe"],
  ["Totenkarspitze SO-Gipfel","Osttirol",3111,null,null,null,"Nicht belegt","Nicht verfügbar","Der Südostgipfel ist als eigener Punkt der Totenkarspitze dokumentiert. Eine belastbare, eigenständige Route oder ein sicher zuordenbarer Normalanstieg wurde in den geprüften Quellen nicht gefunden; daher bleiben Ausgangspunkt und Schwierigkeit offen. Quelle zur Gipfelzuordnung: https://sites.google.com/view/gipfel-der-alpen/hohe-tauern/venedigergruppe/dreitausender-der-venedigergruppe","Lasörlinggruppe"],
  ["Ogasil","Osttirol",3032,22,1630,540,"mittel","Parkplatz Ströden","Route über Umbalfälle und Wiesbauerspitze-Abzweig zur Hochkarscharte; ab dort weglos über Schuttflanke und Nordgrat. 1,5 km Bike-Zustieg zur Islitzer Alm möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/ogasil"],
  ["Kreuzspitze (3.155 m · Kandidat)","Osttirol",3155,23.6,1880,480,"leicht","Parkplatz Dorfertal","Kombinierte Gipfeltour über Johannishütte zur Kreuzspitze und weiter zur Tulpspitze; 6,5 km Bike-Zustieg Richtung Johannishütte möglich. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/kreuzspitze-tulpspitze"],
  ["Weißspitze","Osttirol",3300,21.2,1600,440,"leicht","Parkplatz Bodenalm (1.680 m)","Derselbe dokumentierte Normalanstieg wie Weißspitze (Venediger): über Timmeltal und Eisseehütte zum Wallhorntörl, Querung des Garaneberkees und verblockter Gipfelgrat. Quelle: https://3000er-osttirol.at/venedigergruppe-touren/weissspitze"],
  ["Jagdhausspitze","Osttirol",3165,null,1156,null,"I","Jagdhausalm (ca. 2.009 m)","Normalweg von der Jagdhausalm über die Westflanke zunächst unschwierig zum Südgipfel; der ausgesetzte Schlussanstieg zum Nordost-/Hauptgipfel erfolgt über den kurzen Südgrat (I). Quelle: https://austria-forum.org/af/AustriaWiki/Jagdhausspitze"],
  ["Hohes Kreuz","Osttirol",3159,20.6,1760,585,"mittel","Parkplatz Ströden","Route über Islitzer Alm und Clarahütte zum Gipfel; Abstiegsvariante durch das Dabertal unmarkiert. Dieser Eintrag bezieht sich auf das Hohe Kreuz der Venedigergruppe (3.159 m). Quelle: https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"],
  ["Althaus","Osttirol",2724,null,null,null,"Nicht bewertet","Althausscharte (2.621 m)","Zustieg über Hohes Haus und Westliches Althaus zur Althausscharte; von dort über Östliches Althaus (2.724 m) weiter Richtung Grabenstein. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Amperspitz","Osttirol",2687,null,null,null,"leicht","Stonannmandl (2.435 m)","Weglose Überschreitung am Grenzkamm über Ampertörl und die Höhenpunkte Richtung Frisiberger Kragen; laut Gebietsführer überwiegend unschwieriges Block- und Wiesengelände. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Anraser Kempen","Osttirol",2747,null,null,null,"I–II","Anraser Kempenscharte","Kurzer Gratweg aus der Anraser Kempenscharte zwischen Anraser Kempen und Nördlichem Arnhorn; ca. ½ h, stellenweise I–II. Zustieg zur Scharte nicht in der Quelle quantifiziert. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hohes Arnhorn/Innerhorn","Osttirol",2800,null,null,60,"II","Scharte nördlich des Felszackens zwischen den Arnhörnern","Südgrat zum Hohen Arnhorn; Einstieg aus der Scharte nördlich des markanten Zackens zwischen Hohem und Südlichem Arnhorn. Quelle nennt II und ca. 1 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Nördliches Arnhorn/Hinterhorn","Osttirol",2786,null,null,30,"I","Anraser Kempenscharte","Nordgrat vom Anraser Kempensattel; die Scharte ist von beiden Seiten steil, aber über Schutt erreichbar, am besten von Westen. Quelle nennt I und ca. ½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Südliches Arnhorn/Außerhorn","Osttirol",2775,null,null,null,"II","Hohes Arnhorn (2.800 m)","Gratverbindung im Arnhorn-Kamm zwischen Hohem Arnhorn und Südlichem Arnhorn; der dokumentierte Südgrat des Hohen Arnhorns ist mit II bewertet. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Auf dem Saam","Osttirol",2463,null,null,null,"leicht","Villgrater Törl (2.502 m)","Unschwierig vom Villgrater Törl erreichbar; kurzer Gipfelabstecher nördlich des Törls. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Auksternspitz","Osttirol",2734,null,null,null,"leicht","Nicht angegeben","Über die West- bzw. Nordhänge leicht ersteigbar; die Quelle nennt diese Variante ausdrücklich als Schianstieg. Ein Sommer-Ausgangspunkt und Gehzeiten sind nicht angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Nördliche Außerrodelgungge","Osttirol",2692,null,null,45,"leicht","Feldscharte (2.643 m)","Gratverbindung vom Kärlskopf über die Nördliche und Südliche Außerrodelgungge zur Innerrodelgungge; der gesamte Übergang ab Feldscharte ist mit ca. ¾ h angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Südliche Außerrodelgungge","Osttirol",2692,null,null,45,"leicht","Feldscharte (2.643 m)","Gratverbindung vom Kärlskopf über die Nördliche und Südliche Außerrodelgungge zur Innerrodelgungge; der gesamte Übergang ab Feldscharte ist mit ca. ¾ h angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Außerriedl","Osttirol",2428,null,84,null,"Nicht bewertet","Törl (2.344 m)","Südlicher Grat vom Törl zum Außerriedl (2.428 m); der Grat setzt sich westlich zur Laxidenspitz und südwestlich zum Eisatz fort. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Beilspitze","Osttirol",2587,null,null,null,"leicht","St. Veit im Defereggental (Zotten)","Markierter Zustieg über Gsaritzer Alm und Nordkamm; ab Beilspitze führt der Grat weiter Richtung Hochwand, mit einem kurzen Abschnitt I+. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Beim Kreuz","Osttirol",2783,null,null,null,"Nicht bewertet","Kreuzkuppe (2.806 m)","Wegverbindung von der Kreuzkuppe nach Westen zum Gipfel Beim Kreuz (2.783 m); die Quelle zeigt den Grat-/Wegast, nennt aber keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kreuzkuppe/Punkt","Osttirol",2806,null,null,null,"Nicht bewertet","Hochegg Südostgipfel (2.835 m)","Wegverbindung vom Südostgipfel des Hochegg über den Höhenpunkt 2.762 m zur Kreuzkuppe (2.806 m). Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Bichl","Osttirol",2056,null,null,null,"leicht","Abfaltern (Troger)","Leichtes Wander- und Skitourenziel am südlichen Ende des vom Weißlachberg ziehenden Kammes; Zustieg von Abfaltern über Kropfkarscharte/Raucheck-Kamm. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Blankenstein","Osttirol",2483,null,null,null,"Nicht bewertet","Ternegg / Außerscharte","Gratroute von Ternegg über die Außerscharte zum Blankenstein; der Kamm setzt sich anschließend Richtung Marchkinkele und Strickberg fort. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Blitzkofel","Osttirol",2655,null,null,null,"Nicht bewertet","Ochsenbichl / Grünalpe (2.569 m)","Wegverbindung vom Ochsenbichl über die Höhenpunkte 2.481, 2.582 und 2.604 m zum Blitzkofel (2.655 m); anschließend führt die Hauptroute weiter nach Süden. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Bluverts","Osttirol",2042,null,null,null,"Nicht bewertet","Rudlhorn (2.448 m)","Südöstliche Fortsetzung des Gratastes vom Rudlhorn über Höhenpunkte 2.388/2.372/2.300 m bis Bluverts (2.042 m); keine Zeitangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Bockstein","Osttirol",2805,14,1275,450,"mittel","Beschilderter Parkplatz Fahbrücke (1.535 m)","Route durch das Kristeinertal zum Talschluss, über Aleit und Bocksteinscharte zum Gipfel; letzte Höhenmeter steil und blockig. Quelle: https://www.tourenfex.at/bergtouren/bockstein/index.php"],
  ["Böses Weibele","Osttirol",2521,10,545,240,"leicht","Parkplatz Hochsteinhütte","Aufstieg über Hochsteinhütte und Hochsteinkamm auf Weg 9 zum Gipfel. Quelle: https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/boeses-weibele"],
  ["Bürgler","Osttirol",2240,null,640,180,"I","Niederbruggeralm (ca. 1.600 m)","Nordwestgrat über Block- und Wiesengelände zum Gipfel; kleinere Umgehungen rechts möglich. Quelle nennt ca. 3 h und bewertet den Grat mit I. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Compedal","Osttirol",2374,null,null,null,"leicht","Bichl / Assling","Leicht erreichbares Alm- und Gipfelgebiet; der Thuln Kogel wird als Skitour von Bichl über die Wiesen des Compedal erreicht. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Deferegger Pfannhorn","Osttirol",2820,14,926,510,"schwer","Parkplatz Grünbichl","Gipfeltour ab Grünbichl; hochalpine Bergwege mit steilen und teils versicherten Passagen. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-deferegger-pfannhorn-7623"],
  ["Großes Degenhorn","Osttirol",2946,13,1130,390,"schwer","Volkzeiner Hütte","Gipfeltour aus dem Winkeltal ab Volkzeiner Hütte; alternative kürzere Variante ab Bergstation Brunnalmbahn. Quelle: https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern"],
  ["Kleines Degenhorn","Osttirol",2849,13.4,1200,535,"schwer","Volkzeiner Hütte (1.884 m)","Kombinierte Gipfelrunde über Falkommsee, Degenhornsee, Kleines Degenhorn und Großes Degenhorn; ca. 8 h 55 min laut Tourenbericht-Zeitangaben. Quelle: https://alpinfranke.com/2026/09/19/falkommsee-2632m-kleines-degenhorn-2849m-und-groses-degenhorn-2946m-villgratner-berge-12-09-26/"],
  ["Dreiheggenspitze","Osttirol",2368,null,null,null,"I+","Tilliacher Brücke im Winkeltal","Wegloser Zustieg über steileren Wald zum Gipfel; die beschriebene Route setzt sich über Sommerwand zum Gölbner fort. Die 4 h beziehen sich auf die gesamte Gölbner-Südwestgratroute, nicht nur auf die Dreiheggenspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Durakopf","Osttirol",2275,11.7,712,210,"mittel","Parkplatz oberhalb Mudlerhof, Taisten (1.622 m)","Sommer-Rundtour über Weg Nr. 31 zum Lutterkopf und am Höhenrücken weiter zum Durakopf; Abstieg über Klenkboden und Taistner Vorderalm zurück zum Mudlerhof. Quelle nennt 11,7 km, 712 hm und 3½ h. Quelle: https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/erlebnisse-suedtirol/pdp-erlebnisse.smgpoi332bcc62eddb36351eb02618378af406.bergtour-lutterkopf-und-durakopf-in-taisten-2145m-2275m.taisten"],
  ["Edelweißknopf","Osttirol",2694,null,null,null,"I","Regelspitze / Rötelspitz","Gratverbindung im Kamm von Regelspitze über Rötelspitz und Auksternspitz zur Kaserspitze; der Edelweißknopf liegt auf diesem Gratabschnitt. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Eggeberger Riegel","Osttirol",2683,null,null,null,"I+","Südwestgrat des Rotlahner","Gratroute vom Eggeberger Riegel über die durchgehende Gratschneide; kleinere Umgehungen sind möglich, teilweise brüchig. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Eisatz","Osttirol",2493,null,65,null,"Nicht bewertet","Außerriedl (2.428 m)","Gratverbindung vom Außerriedl über den Höhenpunkt 2.477 m zum Eisatz (2.493 m); weiter westlich Richtung Rudlhorn. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Falkamspitze","Osttirol",2827,null,83,null,"I+","Karspitze (Roteck, 2.796 m)","Gratübergang von der Karspitze über zwei Türme zur Falkamspitze und weiter in netter Blockkletterei zur Wagensteinspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Fandspitze/Bruchsteinwand","Osttirol",2893,13.8,1400,390,"mittel","Parkplatz Reiterstube (1.500 m)","Route über Tilliachalm und Südgrat zum Vorgipfel Fandspitze/Bruchsteinwand (2.893 m). Der Übergang zum Hauptgipfel Gumriaul ist eine eigene, anspruchsvollere Gratpassage und nicht Bestandteil dieser Zuordnung. Quelle: https://www.tourenfex.at/bergtouren/gumriaul/index.php"],
  ["Fellhorn","Osttirol",2518,null,null,null,"leicht","Nicht angegeben","Leicht erreichbarer Wandergipfel; über die südliche Wegverbindung vom Hohen Mann erreichbar, weiter Richtung Hörneggle. Die Quelle nennt keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Finsterkofel","Osttirol",2634,11.8,1120,375,"mittel","Gehöft Kobreil (1.525 m)","Aufstieg über markierten Steig Nr. 13, Ochsenwiese und Rieder Gampen; Schlussanstieg über Blockgestein und Schutt. Quelle nennt 2.642 m, App-Eintrag bleibt mit 2.634 m erhalten. Quelle: https://www.tourenfex.at/bergtouren/finsterkofel/index.php"],
  ["Firstkogel","Osttirol",2136,null,null,null,"Nicht bewertet","Beim Kreuz (2.783 m)","Nördlicher Endpunkt der in der Skizze dargestellten Wegverbindung Beim Kreuz–Firstkogel; der Kamm führt über Ochsenbichl und Höhenpunkte weiter nach Norden. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Flecken/Mosesgipfel","Osttirol",2400,null,null,null,"Nicht bewertet","Kreuzspitze (Eggeberg, 2.624 m)","Südliche Wegverbindung von der Kreuzspitze über die Höhenpunkte 2.551 und 2.552 m zum Flecken/Mosesgipfel (ca. 2.401 m). Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Frisiberger Kragen","Osttirol",2569,null,null,null,"Nicht bewertet","Stonannmandl (2.435 m)","Gratverbindung über Amperspitz, Ampertörl und die Höhenpunkte 2.608/2.557/2.538 m zum Frisiberg (Frisiberger Kragen, 2.569 m); weiter südlich Richtung Million. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gabesitten","Osttirol",2665,8.7,950,270,"mittel","Kleine Parkbucht bei Obwurzen (1.730 m)","Markierter Sommersteig über Mitterwurzeralm und Lawinenverbauung zum Gipfel; die Quelle beschreibt die Route als Skitour, der Aufstieg folgt ausdrücklich dem Sommerweg. Quelle: https://www.tourenfex.at/skitouren/gabesitten/index.php"],
  ["Gabesittenhang","Osttirol",2525,8.7,950,270,"mittel","Kleine Parkbucht bei Obwurzen (1.730 m)","Markierter Abstieg vom Gabesitten über den Gabesittenhang (2.525 m) und den Südkamm Richtung Mitterwurzeralm und Oberwurzen. Die Quelle weist den Hang als Wegpunkt der Gipfelrunde aus. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gagen","Osttirol",2436,null,null,null,"Nicht bewertet","Rote (2.649 m)","Wegverbindung von Rote über den Höhenpunkt 2.657 m zum Gagen; weiter südlich Richtung Zeigerle. Quelle nennt keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gaishöndl","Osttirol",2615,11.4,990,300,"leicht","Parkplatz Kalkstein (1.655 m)","Überschreitung ab Kalkstein über Alfental und Pfanntörl; Abstieg über Nordostgrat, Gruberlenke und Pürglers Boden. Quelle: https://www.tourenfex.at/bergtouren/gaishoerndl/index.php"],
  ["Gamsburg","Osttirol",2729,null,null,null,"I+","Ragötzllenke (2.492 m)","Aufstieg über den Nordnordwestgrat aus der Ragötzllenke; zuletzt schräg links zum Gipfel. Übergang zum Gschritt über plattige Stufen, I+ und leichter. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gannekofel","Osttirol",2488,null,null,null,"Nicht bewertet","Nicht angegeben","Gratroute zwischen Gruberspitze und Schwebaskofel im Thurntal-Kamm; keine Distanz- oder Zeitangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gampenkofel","Osttirol",2298,null,null,null,"Nicht bewertet","Strickberg (2.553 m)","Südlicher Gratast vom Strickberg zum Gampenkofel; keine Gehzeit- oder Distanzangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Geil","Osttirol",2494,null,null,null,"leicht","Kalksteiner Jöchl","Über den unschwierigen Block- und Wiesengrat vom Kalksteiner Jöchl; der Gipfel liegt auf dem Anstieg zur Kasermähderspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Glinzzipf","Osttirol",2126,null,null,null,"leicht","Raucheck (2.594 m)","Leichte Wander- und Skitourenverbindung am Kamm vom Raucheck über Taugrube und Stulpenrast zum Glinzzipf. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Glöckenkinkele","Osttirol",2675,null,null,null,"Nicht bewertet","Öwe-Lenke (2.559 m)","Wegverbindung vom Roten Ginggele über die Öwe-Lenke südlich zum Glöckenkinkele (2.675 m); weiter südlich zum Grumauer Berg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gölbner","Osttirol",2943,10.6,1430,390,"schwer","Parkplatz Kristeinertal","Route durch das Kristeinertal, über Gölbnerblickhütte, Seealpe und Nordgrat. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/goelbner-2943-m"],
  ["Golfen","Osttirol",2493,null,null,null,"Nicht bewertet","Kasermähderspitze / Geil","Gratverbindung von der Kasermähderspitze über Geil und den Kalksteiner Jöchl-Bereich Richtung Körlspitze; Golfen liegt auf dem westlichen Seitenkamm. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Grabenstein","Osttirol",2665,null,781,150,"leicht","Volkzeiner Hütte (1.884 m)","Markierter Zustieg von der Volkzeiner Hütte über Lackenkammeralm und Serlbachtal; am Sauspitzl südlich vorbei, dann über den blockigen Westgrat zum Gipfel. Quelle nennt 2,5 h Aufstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Grein Spitze","Osttirol",2747,null,24,30,"leicht","Punkt 2.723 m","Einfacher Weiterweg vom Punkt 2.723 m über Blockgrat, Rasen und Schutt zur Grein Spitze; ca. ½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gruberspitze","Osttirol",2355,null,null,null,"Nicht bewertet","Nicht angegeben","Gratverbindung im Thurntal-Kamm: nördlich von Blankenstein und westlich des Gannekofels; die Quelle zeigt die Wegverbindung, nennt aber keine Gehzeit oder Schwierigkeit. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Grumauer Berg","Osttirol",2670,null,null,180,"leicht","Gehöft Fürat / Innervillgraten","Über Kamelisenalm zur Öwe-Lenke und anschließend über den blockigen Nordgrat, über das Glöckenkinkele, leicht zum Gipfel. Quelle nennt ca. 3 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gschritt","Osttirol",null,null,null,null,"I","Rotes Mandl (2.751 m)","Übergang vom Roten Mandl über Blockgrat (I) zur nächsten Scharte und über Schutt/Wiesen zum Gipfel; Türme können links umgangen werden. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Gumriaul","Osttirol",2918,13.8,1400,410,"schwer","Parkplatz Reiterstube (1.500 m)","Route über Tilliachalm zur Fandspitze (2.893 m); der Übergang zum Hauptgipfel Gumriaul (2.918 m) führt über einen ausgesetzten Grat mit Kletterstellen II+. Die veröffentlichte Tour endet ohne diesen letzten Gratabschnitt. Quelle: https://www.tourenfex.at/bergtouren/gumriaul/index.php"],
  ["Gumriaul bei Thurntaler","Osttirol",2524,null,null,null,"leicht","Thurntaler (2.407 m)","Bonner Höhenweg über Hochrast und Gumriaul (2.524 m) weiter Richtung Marchkinkele; markierte Höhenwegverbindung. Streckenlänge und Gehzeit für den Gipfelabstecher sind nicht separat angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hohes Haus","Osttirol",2784,null,null,null,"Nicht bewertet","Hohes Kreuz (2.746 m)","Wegverbindung vom Hohen Kreuz südöstlich zum Hohen Haus; anschließend führt die Route nach Osten über Westliches Althaus zur Althausscharte. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Großer Heimwald","Osttirol",2755,null,null,null,"I–II","Riepenspitze (2.774 m)","Gratübergang von der Riepenspitze zum Heimwald: über Steigspuren in die Scharte zwischen den Gipfeln und von dort direkt oder leicht ausweichend zum Gipfel. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kleiner Heimwald","Osttirol",2641,null,null,null,"I–II","Südwestgrat","Zunächst über den Rasenrücken zum Gipfel; die folgenden Zacken können direkt überklettert oder über erkennbare Steigspuren umgangen werden. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hellböden","Osttirol",2711,null,1041,null,"leicht","Unterstalleralm","Markierter Wanderweg über Schwarzsee und Seealm zur Vorderen Gsieser Lenke; von dort über den breiten Südrücken zum Gipfel. Quelle nennt keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hinterbergkofel","Osttirol",2727,null,675,null,"leicht","Staller Sattel","Markierter Wanderweg vom Staller Sattel über das Weißenbachtal oder alternativ über Staller Alm-Kar und Südkamm. Quelle nennt 1,5–2 h Aufstieg; Streckenlänge und Gesamtdauer nicht angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochalmspitze","Osttirol",2797,8.8,920,330,"mittel","Volkzeiner Hütte","Aufstieg über Leisacher Alm und Kleinitzer Törl; der Schlussgrat ist teilweise ausgesetzt. Quelle: https://www.tourenfex.at/bergtouren/hochalmspitze/index.php"],
  ["Hochalmspitze (2.789 m · Kandidat)","Osttirol",2789,8.8,920,150,"leicht","Volkzeiner Hütte (1.884 m)","Aufstieg über den markierten Weg Richtung Gsaritzer Törl, dann zur Kleinitzen Lenke und über den einfachen Nordwestkamm bzw. Westhang zum Südgipfel (2.789 m). Quelle nennt ca. 2½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hocheck/Schober SE","Osttirol",2835,null,1,null,"Nicht bewertet","Hocheck/Schober NW (2.834 m)","Gratübergang vom Nordwestgipfel (2.834 m) zum Südostgipfel des Hocheck/Schober (2.835 m); von dort führt die südliche Wegverbindung über P. 2.762 m zur Kreuzkuppe. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hocheck/Schober NW","Osttirol",2834,null,179,null,"Nicht bewertet","Blitzkofel (2.655 m)","Gratweg vom Blitzkofel zum Nordwestgipfel des Hocheck/Schober (2.834 m); vom Nordwestgipfel führt die Verbindung weiter südöstlich zum Südostgipfel. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hocheck/Kristeiner","Osttirol",2720,null,null,null,"Nicht bewertet","Kreuzkuppe (2.806 m)","Wegverbindung von der Kreuzkuppe südöstlich zum Kristeiner Hochegg/Hocheck (2.720 m); von dort weiter zur Bocksteinscharte und zum Bockstein. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochhorn","Osttirol",2623,12,1093,330,"mittel","Kalkstein bei Innervillgraten (1.639 m)","Sommer-Bergtour von Kalkstein über Alfneralm und Pfanntörl zum Hochhorn (2.623 m); 3–3½ h bis zum Gipfel, 5–5½ h gesamt. Quelle: https://www.almenrausch.at/touren/detail/hochhorn-2623-m-von-kalkstein/"],
  ["Hochkreuzspitze","Osttirol",2739,17.5,1300,390,"schwer","Kapelle Maria Hilf","Rundtour über Alpe Stalle und Hintere Stalle in den Talschluss; über Almweiden zum Pfoisattel und rechts zum Gipfel. Quelle: https://www.osttirol.com/region-orte/alle-orte/matrei/wandern/detail/wanderung-hochkreuz-2739m"],
  ["Hochleitenspitze","Osttirol",2877,null,727,null,"I","Brunnalm-Bergstation","Markierter Zustieg von der Brunnalm-Bergstation zum Großen Leppleskofel; anschließend über den Blockgrat (I) zur Hochleitenspitze. Der plattige Turm wird links umgangen. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochrast","Osttirol",2436,18.9,1291,405,"schwer","Winnebach","Aufstieg über Raiderbergweg (3A), Raiderberg-Höfe und Hochalmen; direkter Steig Nr. 3 zum Grenzgipfel. Quelle: https://www.pustertal.org/de/freizeit-aktiv/berge-wandern/wandern-im-hochpustertal-drei-zinnen/von-winnebach-auf-die-hochrast/"],
  ["Hochraste","Osttirol",2458,null,null,null,"Nicht bewertet","Toblacher Pfannhorn (2.663 m)","Westliche Gratverbindung vom Toblacher Pfannhorn zur Hochraste (2.458 m); von dort führt der Weg weiter südlich zur Bonner Hütte. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochstein","Osttirol",2057,0.5,32,20,"leicht","Hochsteinhütte (2.025 m)","Kurzer, steiniger Weg von der Hochsteinhütte nordwestlich zum Gipfelkreuz Hochstein (2.057 m); ca. 500 m und 32 hm. Quelle: https://www.tourenfex.at/biketouren/hochsteinhuette/index.php"],
  ["Hochstein bei Kärlsspitze","Osttirol",2464,null,225,null,"leicht","Gerichtshals (2.239 m)","Wegverbindung über die Höhenpunkte 2.312, 2.469 und 2.503 m zur Körlspitze; der Hochstein (2.464 m) liegt auf diesem Kamm. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochstein (2.827 m · Kandidat)","Osttirol",2827,null,null,210,"Nicht bewertet","Gehöft Fürat / Innervillgraten","Anstieg von Innervillgraten über die Remasseen zum Hochstein (2.827 m); Quelle nennt ca. 3½–4 h. Die Distanz ist nicht angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hochwand","Osttirol",2730,null,846,150,"leicht","Volkzeiner Hütte (1.884 m)","Markierter Anstieg ins Gsaritzer Törl, über den Gratkopf P. 2.631 m und den einfachen Südwestkamm zum Gipfel; ca. 2½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Höllensteinspitze","Osttirol",2755,null,null,null,"Nicht bewertet","Rote Wand (2.818 m)","Gratverbindung zwischen Höllenstein und Roter Wand über den Höhenpunkt 2.776 m; die Quelle zeigt den Übergang, nennt aber keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hörneggle","Osttirol",2127,null,null,null,"leicht","Fellhorn (2.518 m)","Südliche Fortsetzung des Weges vom Fellhorn zum Hörneggle; mehrere Wegäste führen anschließend nach Südwesten, Süden und Osten. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Innerredl","Osttirol",2372,null,null,null,"leicht","Eisatz (2.493 m)","Weglose Kammverbindung vom Eisatz über Innerriedl (2.372 m) und die weiteren Höhenpunkte Richtung Rudlhorn; die Quelle führt den Namen als Innerriedl. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Innerredlgungge","Osttirol",null,null,null,45,"I","Kärlskopf / Feldscharte","Namensvariante zur Innerrodelgungge: Gratübergang vom Kärlskopf über Feldscharte und die beiden Außerrodelgunggen zur Innerrodelgungge; ca. ¾ h, stellenweise I. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Jakober Joch","Osttirol",2548,null,null,null,"Nicht bewertet","Mundsalscharte / Gelenkscharte","Wegverbindung im Kamm zwischen Mundsalspitzen und Zarspitzen; das Jakober Joch liegt auf der südlichen Fortsetzung der Höhenroute. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kahorn","Osttirol",2692,null,1050,180,"leicht","Mariahilf","Markierter Wanderanstieg über Stallealm oder Blindisalm zum Nordostkamm; anschließend in die Ostflanke und über den Sattel zwischen Kahorn und Plankfeld zum Gipfel. Quelle nennt ca. 3 h Aufstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Karbacher Berg","Osttirol",2518,null,null,null,"leicht","Nicht angegeben","Karbacher Berg (2.518 m) wird in der Quelle als Fellhorn geführt; leichter Wandergipfel mit Verbindung zum Hohen Mann und Hörneggle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kärlskopf","Osttirol",2836,null,null,20,"I","Deferegger Pfannhorn (2.820 m)","Nahezu unschwieriger Blockgrat mit abschließendem Rasenrücken und Steigspuren vom Deferegger Pfannhorn; ca. 20 min. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kärlsspitze","Osttirol",2612,null,263,null,"leicht","Kalksteiner Jöchl (2.349 m)","Gratverbindung vom Kalksteiner Jöchl nach Süden zur Körlspitze/Kärlsspitze (2.612 m); der Kamm führt weiter über die Lenke zur Multerspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Karspitze/Roteck","Osttirol",2796,null,null,null,"I+","Gsaritzer Törl / Winkles Höhe","Leichter Block- und Wiesengrat vom Gsaritzer Törl über Winkles Höhe und Punkt 2.708 m zur Karspitze/Roteck (2.796 m); weiter über zwei Türme (I+) zur Falkamspitze und Wagensteinspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kaschas Wand/Waschstein","Osttirol",null,null,null,90,"I+","Tschoppaslenke / Runsentörl","Überschreitung des langgestreckten Felskamms von Nordwest nach Südost; durchwegs an der Gratschneide, meist I, einzelne Stellen I+, ca. 1½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Große Kasergunge","Osttirol",2718,null,179,null,"I–II","Vordere Gsieser Lenke (2.539 m)","Große Kasergunge wird auch Tisch genannt (2.718 m); Gratüberschreitung über die Kleine Kasergunge, überwiegend Gehgelände mit kurzen steileren Plattenstellen. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kleine Kasergunge","Osttirol",2574,null,null,null,"II","Südwestgrat des Tisch (2.718 m)","Aufstieg über den zunächst grasigen Südwestgrat des Tisch; im Gipfelbereich steilere Plattenstellen, Trittsicherheit erforderlich. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kasermähderspitze/Auholde","Osttirol",2683,null,334,null,"leicht","Kalksteiner Jöchl","Aussichtsreicher Anstieg über Geil und den unschwierigen Block- und Wiesengrat vom Kalksteiner Jöchl; markierter Zustieg von Kalkstein oder aus dem Gsieser Tal. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kaserspitze","Osttirol",2768,null,null,null,"I","Regelspitze (2.774 m)","Nordostgrat von der Regelspitze über Auksternspitz, Rötelspitz und Edelweißknopf zur Kaserspitze; überwiegend unschwieriges Gelände, ein Gratabbruch wird südlich umgangen. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kesseberg","Osttirol",2589,null,null,null,"Nicht bewertet","Hohes Kreuz (2.746 m)","Gratverbindung vom Hohen Kreuz über Nöckl zum Kesseberg; die Quelle nennt keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Knobelstein","Osttirol",2494,null,null,null,"leicht","Stonannmandl / Ampertörl","Weglose Kammüberschreitung im Bereich Knobelstein–Ochsenfelder–Amper Spitz; die Quelle weist auf widersprüchliche Zuordnung von 2.494/2.499 m hin. Überwiegend unschwieriges Block- und Wiesengelände. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hohes Kreuz (2.746 m · Kandidat)","Osttirol",2746,null,null,null,"Nicht bewertet","Hochgrabe / Villponer Lenke","Gratverbindung im Deferegger Kamm vom Bereich Hochgrabe über den Höhenpunkt 2.830 m und Nöckl zum Hohen Kreuz (2.746 m), weiter Richtung Kesseberg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kreuzspitze/Eggeberg","Osttirol",2624,10.5,980,270,"mittel","Innervillgraten, Kalkstein","Markierte Route ab Kalkstein über Alfenalm und Lipperalm zur Scharte, anschließend über den Kamm zum Gipfel. Quelle: https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/wanderung-kreuzspitze-2624-m"],
  ["Kugelspitze","Osttirol",2796,19.3,1530,441,"schwer","Reiterstub'n, Außervillgraten","Lange Bergtour über Regenstein zum Gipfel der Kugelspitze und weiter zum Villgrater Joch. Quelle: https://www.bergfex.at/tl/at/kugelspitze/touren/wandern/"],
  ["Kugelwand","Osttirol",2803,null,148,null,"leicht","Arntaler Lenke / Volkzeiner Lenke (2.655 m)","Normalanstieg über den Nordnordwestgrat; stets der Gratschneide mit Steigspuren folgen. Alternative über den Ostgrat aus der Ainetlenke (2.700 m), I+ und brüchig. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Langschneid","Osttirol",2689,11.2,1300,390,"mittel","Parkplatz Brunnalmbahnen","Rundtour über Wetterkreuz und Gipfel; Abstieg über Ragötzllenke und Bruggeralm zurück zum Ausgangspunkt. Quelle: https://www.tourenfex.at/bergtouren/langschneid/index.php"],
  ["Lavanteck","Osttirol",2658,null,null,null,"leicht","Böses Weibele (2.521 m)","Markierte Kammüberschreitung vom Bösen Weibele über Lavantspitzen und Schönbergspitze zum Lavanteck und weiter zum Rotsteinberg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hintere Lavantspitze","Osttirol",2546,null,null,null,"leicht","Böses Weibele (2.521 m)","Markierte Kammüberschreitung vom Bösen Weibele über Vordere und Hintere Lavantspitze, Schönbergspitze und Lavanteck zum Rotsteinberg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Vordere Lavantspitze","Osttirol",2516,null,null,null,"leicht","Böses Weibele (2.521 m)","Markierte Kammüberschreitung vom Bösen Weibele über die Vordere Lavantspitze zum Rotsteinberg; der Gipfel liegt direkt auf der beschriebenen Höhenroute. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Laxidenspitze","Osttirol",2404,null,60,null,"Nicht bewertet","Törl (2.344 m)","Gratverbindung vom Törl über Außerriedl und die Laxidenspitze Richtung Eisatz; der Höhenunterschied vom Törl zum Gipfel beträgt rund 60 m. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kleiner Leppleskofel","Osttirol",2469,null,null,null,"leicht","Brunnalm-Bergstation","Zustieg aus dem Bereich der Brunnalm-Bergstation über die markierten Steige im Skigebiet zur Leppleskofelgruppe. Wichtige Höhenklärung: Die Karte führt den eigentlichen Kleinen Leppleskofel mit 2.483 m; 2.469 m ist ein separater Höhenpunkt westlich davon. Die App-Höhe 2.469 m bleibt bis zur Bestätigung unverändert. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Maierriedel","Osttirol",2538,null,null,null,"Nicht bewertet","Törl (2.344 m)","Weglose Gratverbindung im Bereich Törl–Außerriedl–Eisatz; Maierriedel liegt auf einem Seitenkamm der in der Karte dargestellten Höhenroute. Keine Gehzeit oder Distanz angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hoher Mann","Osttirol",2593,null,null,null,"leicht","Nicht angegeben","Leicht erreichbarer Wandergipfel; über den südlichen Verbindungsweg mit dem Fellhorn verbunden. Die Quelle nennt keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Marcheckenspitze","Osttirol",2684,null,99,null,"leicht","Villgrater Joch (2.585 m)","Weglose, aber leichte Blockgratüberschreitung vom Villgrater Joch zur Marcheckenspitze und weiter bis zur Scharte auf 2.678 m. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Marchginggele","Osttirol",2545,9.2,900,240,"mittel","Kalkstein","Sommerroute ab Kalkstein über Alfenalm und Marchental zum Gissetörl, anschließend am Grat zum Gipfel. Die Osttirol-Tourismusquelle führt den Gipfel als Marchkinkele (2.545 m). Quelle: https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-marchkinkele-2545m"],
  ["Mauskopf","Osttirol",2477,null,null,null,"Nicht bewertet","Rudnig","Gratverbindung vom Rudnig zum Mauskopf und weiter zum Hohen Stierbühel; keine Zeit- oder Distanzangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Million","Osttirol",2438,null,null,null,"leicht","Stonannmandl (2.435 m)","Weglose Gratverbindung über Frisiberger Kragen und die Höhenpunkte des Grenzkamms zum Million (2.438 m); laut Gebietsführer überwiegend unschwieriges Block- und Wiesengelände. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Moschumandl","Osttirol",2148,null,null,240,"leicht","Gantschach / Göriach","Lange, teils weglos verlaufende Route über das Moschumandl und den Nordkamm zum Rotsteinberg; Quelle nennt ca. 4–5 h für die Gipfelrunde. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Multerspitze","Osttirol",2515,null,null,null,"leicht","Körlspitze (2.612 m) / Lenke (2.515 m)","Gratverbindung von der Körlspitze südöstlich zur Lenke (2.515 m) und von dort südwärts zur Multerspitze (2.515 m); anschließend weiter zur Pürglesgungge. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Obere Mundsalspitze","Osttirol",2677,null,159,60,"leicht","Gelenkscharte (2.518 m)","Steigspuren über die Obere und Untere Mundsalspitze zur Mundsalscharte; die Überschreitung Gelenkscharte–Mundsalscharte ist mit ca. 1 h angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Untere Mundsalspitze","Osttirol",2645,null,127,60,"leicht","Gelenkscharte (2.518 m)","Steigspuren über die Untere und Obere Mundsalspitze zur Mundsalscharte; die Überschreitung Gelenkscharte–Mundsalscharte ist mit ca. 1 h angegeben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Naßfeld","Osttirol",2168,null,null,null,"Nicht bewertet","Staller Sattel / Staller Alm","Kammverbindung im Bereich zwischen Staller Sattel, Rudnig, Mauskopf und Hohem Stierbühel; die Quelle zeigt die Höhenroute, nennt aber keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Nöckl","Osttirol",null,null,null,null,"Nicht bewertet","Hohes Kreuz (2.746 m)","Gratverbindung vom Hohen Kreuz über Nöckl zum Kesseberg; die Quelle nennt keine Gehzeit oder Distanz. Höhenangabe des Nöckl bleibt ungeklärt. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Ochsenbichl","Osttirol",2569,null,null,null,"Nicht bewertet","Firstkogel / Beim Kreuz","Wegverbindung vom Firstkogel über Ochsenbichl und mehrere Höhenpunkte zum Blitzkofel; die Quelle zeigt den Gratast, nennt aber keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Große Ohrenspitze (2.697 m · Kandidat)","Osttirol",2697,null,645,240,"II","Staller Sattel","Anstieg über Staller Alm und den Nordgrat zur Großen Ohrenspitze (2.697 m); Quelle nennt ca. 4 h und Kletterstellen II. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Kleine Ohrenspitze/Schlössl","Osttirol",2662,null,null,60,"I","Gsieser Törl","Südgrat vom Gsieser Törl zur Kleinen Ohrenspitze/Schlössl; Quelle nennt ca. 1 h und Schwierigkeit I. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Paintnerknoten","Osttirol",2404,null,580,null,"leicht","Gölbnerblickhütte (1.824 m)","Markierter Zustieg von der Gölbnerblickhütte über Wiesen zum Paintnerknoten (2.404 m); der Ostgrat führt weiter über Steigenspitze und Pillelekopf, dort mit Kletterstellen bis III+. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Parggenspitze","Osttirol",2323,13.3,520,285,"leicht","Parkplatz Thurntaler Rast (1.978 m)","Rundtour über Gadein, Äußere Hochalmhütte, Thurntaler See und Parggenspitze; anschließend weiter zur Hochrast und zurück. Quelle: https://www.tourenfex.at/bergtouren/parggenspitze-hochrast/index.php"],
  ["Paters Spitze","Osttirol",2726,null,null,180,"leicht","Linderkaser / Paintner Alm","Markierter Almsteig, später weglos über die Westhänge und zuletzt leicht über den Nordwestkamm zum Gipfel. Quelle nennt ca. 3 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Penzenkopf","Osttirol",2233,null,null,360,"leicht","Hopfgarten in Defereggen","Kammroute von Hopfgarten über Raniges Alm, Gagenalm, Zeigerle und Gagen zum Penzenkopf; ca. 6 h für die gesamte Runde. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Pfannspitze","Osttirol",2676,11.3,1150,375,"mittel","Parkplatz am Talschluss des Winklertals","Aufstieg über Obstanser Boden und Obstanser Seehütte zum Südwestgrat; Abstieg über Obstanser Sattel und Kriegerfriedhof. Quelle: https://www.tourenfex.at/bergtouren/pfannspitze/index.php"],
  ["Pillelekopf","Osttirol",2720,null,896,null,"III+","Gölbnerblickhütte / Pillelejoch","Anspruchsvoller Ostgrat vom Paintnerknoten über Steigenspitze und Pillelejoch zum Pillelekopf; Schlüsselstelle III+, meist II–III, brüchige und ausgesetzte Passagen. Nur für erfahrene Kletterer. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Plankfeld","Osttirol",2664,null,54,15,"leicht","Sattel zwischen Kahorn und Plankfeld","Kurzer, leichter Aufstieg über steile Schuttfelder vom Sattel zum Gipfel; ca. 15 min. Der Sattel ist über markierte Wege von Mariahilf erreichbar. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Ploß","Osttirol",2229,null,null,null,"leicht","St. Veit im Defereggental (Zotten)","Markierter Zustieg über Gsaritzer Alm und Nordkamm zum Ploß (2.229 m); Karte empfohlen, der Gipfel ist ein leichter Wanderanstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Pürglesgugge","Osttirol",2500,3.7,860,180,"leicht","Parkplatz Badl-Alm, Kalkstein (1.640 m)","Skitour auf die Pürglers Kunke (auch Pürglesgugge, 2.500 m) über Alfenalm, Kalksteiner Egg und alte Zollhütte; letzte Gipfelflanke steiler. Winterroute, Lawinenlage beachten. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-puerglers-kunke-2500m"],
  ["Rappler","Osttirol",2812,null,null,210,"II","Winkeltal / Gölbnerboden","Normalanstieg aus dem Winkeltal über den markierten Gölbner-Anstieg und Straß Alm; anschließend weglos zur Scharte zwischen Rappler und Nördlicher Wetterspitze und über eine Schuttrinne/Kamin zum Gipfel. Quelle nennt 3½–4 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Raucheck","Osttirol",2594,null,null,180,"leicht","Winkeltal","Markierter Zustieg wie zum Weißlachberg bis zur Kropfkarscharte; anschließend über den Nordost-Rücken zum Gipfel. Quelle nennt ca. 3 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Regelspitze","Osttirol",2774,null,722,null,"I+","Staller Sattel / Regelscharte","Markierter Zustieg vom Stallersattel zur Regelscharte (2.643 m), danach über den Westgrat zum Gipfel; Quelle nennt ca. 2 h Aufstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Reiserspitze","Osttirol",2587,null,null,null,"Nicht bewertet","Untere Zarspitze / Zar schartel","Gratroute aus dem Bereich Untere Zarspitze über die Höhenpunkte 2.535 und 2.517 m zur Reiserspitze (2.587 m); weitere Verbindungen führen zum Thulnkogel und zum Lerchknoten. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rieder Gampen","Osttirol",2390,null,740,210,"leicht","Anras","Aufstieg über die Ochsenwiesen zum Rieder Gampen und weiter über einen felsigen Grat zum Finsterkofel; ca. 3½ h bis zum Finsterkofel. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Riepenspitze","Osttirol",2774,10.5,1100,420,"mittel","Parkplatz Unterstaller (1.685 m)","Aufstieg über Riepenkammerweg, Hoache Leger und Schwarzsee; Abstieg über Nordgrat und Riepenalm. Quelle: https://www.tourenfex.at/bergtouren/riepenspitze/index.php"],
  ["Richterpfarrer/Gerichtshals","Osttirol",2239,null,null,null,"Nicht bewertet","Gerichtshals (2.239 m)","Gratroute über die Höhenpunkte 2.312, 2.469 und 2.503 m zum Körl/Kärlsspitze; der Hochstein (2.464 m) liegt auf diesem Verbindungsgrat. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rigel","Osttirol",2368,null,null,null,"leicht","Spitzstein (2.296 m)","Leichte Gratverbindung vom Spitzstein zum Rigel (2.368 m) und weiter Richtung Thurntaler; der Thurntalerkamm ist in der Gebietsführerskizze als durchgehende Höhenroute dargestellt. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Röte","Osttirol",2649,null,null,360,"leicht","Hopfgarten in Defereggen","Lange Kammroute von Hopfgarten über Raniges Alm und Gagenalm zum Zeigerle, Gagen und zur Röte; Quelle nennt ca. 6 h für die Runde. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rötelspitz","Osttirol",2738,null,null,null,"I","Regelspitze / Regelscharte","Gratübergang von der Regelspitze zur Kaserspitze; dabei werden Auksternspitz, Rötelspitz und Edelweißknopf überschritten. Der Gratabbruch nach dem Auksternspitz wird südlich umgangen. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rosserspitze","Osttirol",2470,null,null,null,"Nicht bewertet","Pürgleslenke (2.470 m)","Gratverbindung von der Pürgleslenke über den Punkt 2.509 m zur Grubers Lenke (2.487 m); von dort weiter zum Gaishörndl. Die Quelle bezeichnet den Gipfel als Rosserspitz, ca. 2.485 m. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Roßkogel","Osttirol",2163,null,null,null,"Nicht bewertet","Gölfen (2.493 m)","Kurzer Gratübergang vom Gölfen zum Roßkofel/Roßkogel (2.163 m) und weiter zum Stacher Riedl (2.173 m); die Quelle zeigt eine direkte Wegverbindung. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rote Wand","Osttirol",2818,null,766,150,"leicht","Staller Sattel / Stalleralmstraße","Markierter Anstieg durchs Axtal (Kar der Staller Alm) Richtung Regelscharte; beim kleinen See auf 2.461 m rechts halten und zuletzt über den Südostgrat zum Gipfel. Quelle nennt 2,5 h Aufstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rotes Kinkele/Ginggele","Osttirol",2763,13,1360,360,"schwer","Dorfzentrum Innervillgraten","Wie Rotes Kinkele: Aufstieg über Einetbach, Taletalmen, Schmidhofalm und Remesseen; steiler Gipfelanstieg, ab Remesseen nur für Geübte. Quelle: https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-rotes-kinkele-2763m"],
  ["Rotes Mandl","Osttirol",2751,null,null,null,"leicht","Südflanke","Leichter Aufstieg über die südseitigen Wiesenhänge; alternativ Gratüberschreitung ab Ragötzllenke über Gamsburg und Gschritt zur Roten Spitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rotlahner","Osttirol",2735,null,1075,210,"leicht","Unterstalleralm","Markierter Anstieg über Riepenalm und Schwarzsee zum Heimwaldjöchl, anschließend über den flachen Kamm zum Gipfel; ca. 3½ h Aufstieg. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rotsteinberg","Osttirol",2696,null,979,150,"leicht","Pedretscher Kaser (1.717 m)","Kürzester Anstieg über den spärlich markierten Weg zur Wilferner Lacke, durch das Schuttkar zwischen Rotsteinberg und Schlaitnerkofel und zuletzt über den steilen Südosthang. Quelle nennt 2½ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rudlhorn","Osttirol",2448,null,null,null,"mittel","Mudlerhof / Taistner Alm","Sommerroute vom Durakopf über Weg Nr. 54: zunächst ca. 85 hm absteigen, dann zum Rudlhorn (2.448 m) aufsteigen; Abstieg über Weg 54B zur Taistner Alm. Quelle: https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/erlebnisse-suedtirol/pdp-erlebnisse.smgpoia29bc8e2df24486e8fb48c827f57bc7a.gipfelwanderung-ueber-lutterkopf-und-durakopf.taisten"],
  ["Rudnig","Osttirol",2429,null,null,null,"Nicht bewertet","Naßfeld","Gratverbindung vom Naßfeld über den Rudnig zum Mauskopf und weiter Richtung Hoher Stierbühel; keine Zeit- oder Distanzangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Salzla","Osttirol",2131,null,null,null,"leicht","Stonannmandl / Törl","Weglose Kammverbindung im Bereich Stonannmandl–Innerriedl–Außerriedl–Eisatz; laut Gebietsführer überwiegend unschwieriges Block- und Wiesengelände. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Sauspitze","Osttirol",2604,null,null,20,"I","Grabenstein (2.665 m)","Ostgrat-Normalweg aus der Scharte östlich des Sauspitzl; ca. 20 min ab der Scharte. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schlattenkofel","Osttirol",2650,null,null,null,"leicht","Böses Weibele (2.521 m)","Markierte Kammüberschreitung vom Bösen Weibele über Lavantspitzen, Schönbergspitze, Lavanteck und Schlaitnerkofel zum Rotsteinberg; die Quelle schreibt Schlaitnerkofel. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schlichten","Osttirol",2430,null,null,null,"Nicht bewertet","Toblacher Pfannhorn (2.663 m)","Südliche Gratfortsetzung vom Toblacher Pfannhorn über den Höhenpunkt 2.509 m zum Schlichten (2.430 m). Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schneideck","Osttirol",2755,null,null,120,"leicht","Rudnig (2.429 m)","Gratroute vom Rudnig über Mauskopf und Hohen Stierbühel zum Schneideck; leichter Gras- und Blockgrat, zuletzt kurz I; ca. 2 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schneideck Punkt","Osttirol",2766,null,11,25,"I","Schneideck (2.755 m)","Kurzer Gratübergang vom Schneideck zum Punkt 2.766 m; direkt über den kleinen Turm (I), Trittsicherheit nötig, ca. 25 min. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schneideck Punkt (2.723 m · Kandidat)","Osttirol",2723,null,null,60,"II–III","Punkt 2.766 m","Anspruchsvoller Gratübergang vom Punkt 2.766 m über einen steilen, ausgesetzten Turm zum Punkt 2.723 m; II–III, ca. 1 h. Umgehung nur mit tiefem Abstieg an der Westseite. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schönbergspitze","Osttirol",2638,null,null,null,"leicht","Böses Weibele (2.521 m)","Markierte Kammüberschreitung vom Bösen Weibele über die Lavantspitzen und Schönbergspitze zum Rotsteinberg; einfache, aber lange Höhenroute. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Schwebaskofel","Osttirol",2274,null,null,null,"Nicht bewertet","Nicht angegeben","Gratverbindung vom Gannekofel nach Süden; der Kamm führt weiter Richtung Schwebaskofel. Keine Distanz- oder Zeitangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Sichelespitzen","Osttirol",2730,null,null,null,"II–III","Pillelekopf / Gölbnerkamm","Hochalpine Gratverbindung im Gölbnerkamm; die Quelle beschreibt die Sichelespitzen als eigenständige Felsgipfel, nennt aber keinen markierten Normalweg. Nur für erfahrene Kletterer, genaue Route vor Ort prüfen. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Spitz beim Kreuz","Osttirol",2655,null,70,null,"leicht","Villgrater Joch (2.585 m)","Unbedeutende Graterhebung westlich des Villgrater Jochs; nur im Zuge der leichten Blockgratüberschreitung Richtung Scharte 2.678 m betreten. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Spitzstein","Osttirol",2296,null,null,null,"Nicht bewertet","Gsieser Törl / Gsieser Höhenweg","Wegverbindung am Kamm im Bereich Gsieser Törl und der südlichen Deferegger Höhenrücken; die Quelle zeigt den Gipfelpunkt, aber keine eigenständige Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Steigenspitze","Osttirol",2469,null,645,null,"I","Gölbnerblickhütte / Paintnerknoten","Gratübergang vom Paintnerknoten über die Steigenspitze zum Pillelejoch (2.457 m); dieser Abschnitt ist kaum I und bei Trittsicherheit gut begehbar. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Steinrast/Kühegg","Osttirol",2253,null,null,null,"leicht","Raucheck (2.594 m)","Leichte Wander- und Skitourenverbindung am süd- bzw. südwestlich auslaufenden Kamm vom Raucheck über Steinrast/Kühegg, Taugrube und Stulpenrast zum Glinzzipf. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Steinter Alm","Osttirol",2459,null,null,90,"I+","Kaschas Wand / Waschstein","Gratüberschreitung vom langgestreckten Felskamm der Kaschas Wand nordwestwärts zur Steinter Alm (2.459 m); die gesamte Überschreitung ist mit meist I, stellenweise I+ und ca. 1½ h beschrieben. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Hoher Stierbühel","Osttirol",2620,null,null,null,"Nicht bewertet","Mauskopf","Gratverbindung vom Mauskopf zum Hohen Stierbühel und weiter Richtung Schneideck; keine Zeit- oder Distanzangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Storfenspitze","Osttirol",2895,null,148,45,"II","Ochsenlenke (2.747 m)","Nordostgrat aus der Ochsenlenke, meist direkt an der Gratschneide; im unteren Teil etwas plattig, weiter oben Steigspuren. Schwierigkeit II an einzelnen Stellen, ca. ¾ h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Strickberg","Osttirol",2553,11.2,960,270,"mittel","Kalkstein","Kombinierte Bergtour Marchkinkele mit Strickberg; Gipfel werden auf einer gemeinsamen Runde erreicht. Quelle: https://www.tourenfex.at/bergtouren/Osttirol"],
  ["Strudelspitzen","Osttirol",2593,null,null,null,"Nicht bewertet","Untere Zarspitze (2.713 m)","Gratverbindung von der Unteren Zarspitze über die Strudelspitzen (2.593 m) und die Höhenpunkte 2.535/2.517 m zur Reiserspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Stulpenrast","Osttirol",2187,null,null,null,"leicht","Raucheck (2.594 m)","Leichte Wander- und Skitourenverbindung am süd- bzw. südwestlich auslaufenden Kamm vom Raucheck über Steinrast, Taugrube und Stulpenrast zum Glinzzipf. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Taugrube","Osttirol",2221,null,null,null,"leicht","Raucheck (2.594 m)","Leichte Wander- und Skitourenverbindung am süd- bzw. südwestlich auslaufenden Kamm vom Raucheck über Taugrube und Stulpenrast zum Glinzzipf. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Teblen Spitze","Osttirol",2667,null,null,null,"leicht","Schneideck / Südostgrat","Weglose, aber einfache Gratroute am Südostgrat des Schneideck zur Teblen Spitze (2.667 m); sie liegt direkt auf der beschriebenen Überschreitung Richtung Grein Spitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Ternegg","Osttirol",2422,null,null,null,"Nicht bewertet","Nicht angegeben","Nördlicher Abschnitt des Thurntal-Kamms; die Route führt über die Außerscharte weiter zum Blankenstein. Keine Gehzeit- oder Distanzangabe in der Quelle. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Thuln Kogel","Osttirol",2553,null,null,null,"Nicht bewertet","Reiserspitze (2.587 m)","Gratverbindung von der Reiserspitze südwärts zum Thulnkogel (2.552 m); der Kamm setzt sich südöstlich Richtung Compedal fort. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Thurntaler","Osttirol",2407,14,1330,420,"mittel","Sillian, Talstation Hochpustertal","Aufstieg über Sillianberg, Stalpen und Alpeggele auf Weg 7 zum Gipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/thurntaler-2400"],
  ["Tisch","Osttirol",2718,null,179,null,"I–II","Vordere Gsieser Lenke (2.539 m)","Gratüberschreitung über die Kleine Kasergunge zum Tisch/Große Kasergunge; überwiegend Gehgelände, kurze steilere Plattenstellen im Gipfelbereich. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Traunleitenspitze/Kendelspitze","Osttirol",2690,null,null,30,"I+","Plattetörl","Leicht gestufter Blockgrat vom Plattetörl zum Gipfel; ca. ½ h. Alternativ über den Südwestgrat vom Villgrater Törl. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Trogesschneide/Trojer Spitze","Osttirol",2775,null,null,null,"Nicht bewertet","Arntaler Lenke (2.656 m)","Gratroute von der Trojer Spitze über die Arntaler Lenke zur Kugelwand; die topografische Skizze zeigt die Verbindung, aber keine Gehzeit oder Distanz. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Wagensteinspitze","Osttirol",2849,null,105,null,"I+","Ochsenlenke (2.744 m)","SSW-Grat aus der Ochsenlenke mit Steigspuren und unschwierigem Gehgelände; alternativ lohnender Gratübergang von der Karspitze über die Falkamspitze. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Weiße Spitze (2.963 m · Kandidat)","Osttirol",2963,8.2,1150,330,"mittel","Parkplatz kurz vor Oberstalleralm (1.820 m)","Steiler Aufstieg über Oberstalleralm und Schlötterkar zur Schlötterlenke; Gipfelgrat mit Kletterstellen I. Quelle nennt 2.962 m, der ursprüngliche Eintrag führt 2.963 m. Quelle: https://www.tourenfex.at/bergtouren/weisze_spitze/index.php"],
  ["Weißlachberg","Osttirol",2676,null,null,240,"leicht","Abfaltern (Troger)","Markierter Anstieg von Abfaltern über Abfaltereralm und Kropfkarscharte; anschließend über den breiten Rücken zum Gipfel. Quelle nennt ca. 4 h. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Nördliche Wetterspitze","Osttirol",2764,null,null,null,"II","Rappler / Gölbnerboden","Gratverbindung vom Rappler zur Nördlichen Wetterspitze; die Route führt über eine Scharte und steile Schuttrinnen, Kletterstellen II. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Südliche Wetterspitze","Osttirol",2746,null,null,null,"II","Nördliche Wetterspitze","Gratübergang von der Nördlichen zur Südlichen Wetterspitze am Gölbnerkamm; weglos und ausgesetzt, Kletterstellen II. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Wildegg","Osttirol",2830,null,null,null,"Nicht bewertet","Hochgrabe (2.951 m)","Wegverbindung von der Hochgrabe nach Süden über den Höhenpunkt 2.830 m zum Wildegg; anschließend weiter Richtung Villponer Lenke. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Winkles Höhe/Karnase","Osttirol",2713,null,null,null,"leicht","Gsaritzer Törl (2.561 m)","Leicht ersteigbarer Nordostgrat vom Gsaritzer Törl zur Winkles Höhe/Karnase (2.713 m); Trittsicherheit erforderlich. Der Grat führt westlich weiter Richtung Karspitze/Roteck. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Obere Zarspitze","Osttirol",2778,null,248,35,"leicht","Mundsalscharte (2.530 m)","Über alle Türme hinweg an der Gratschneide zur Oberen Zarspitze; ca. 35 min ab Unterer Zarspitze, danach leicht in die westliche Scharte. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Untere Zarspitze","Osttirol",2713,null,183,25,"leicht","Mundsalscharte (2.530 m)","Leichter Ostgrat zur Unteren Zarspitze; ca. 25 min. Anschließend kann die Überschreitung über alle Türme zur Oberen Zarspitze fortgesetzt werden. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Zeigerle","Osttirol",2312,null,null,360,"leicht","Hopfgarten in Defereggen","Lange Kammroute von Hopfgarten über Raniges Alm und Gagenalm zum Zeigerle; Fortsetzung über Gagen und Röte möglich. Quelle nennt ca. 6 h für die Runde. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Große Sandspitze","Osttirol",2770,30.6,2267,360,"schwer","Sportplatz Tristach","Bike & Hike mit Panoramaklettersteig: über Kreithof und Dolomitenhütte zur Karlsbaderhütte, anschließend Zustieg über Schotterhalden zum Klettersteig und Gipfel. Gesamtstrecke enthält 26,2 km Bike-Anteil. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/e-bike-klettersteig-grosse-sandspitze-2772m"],
  ["Spitzkofel","Osttirol",2717,16.6,1670,540,"schwer","Parkplatz Klammbrückl","Aufstieg über Kerschbaumer Alm, Hallebachtörl und Kuhbodentörl zur Linderhütte; anschließend seilversicherte Passagen über Spitzkofelscharte zum Hauptgipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/spitzkofel-ueber-kerschbaumeralm"],
  ["Roter Turm","Osttirol",2706,null,457,null,"Kletterroute","Laserzsee / Karlsbaderhütte","Westseiten-Normalweg über den Schmittkamin; die Westseite gilt als zugänglichste Seite des Roten Turms. Zusätzlich gibt es zwei kurze, leichtere Mehrseillängenrouten. Hochalpine Kletterroute, kein Wanderweg. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/roter-turm-westseite"],
  ["Kreuzkofel","Osttirol",2694,null,792,330,"Klettersteig","Kerschbaumeralm Schutzhaus (1.902 m)","Klettersteigroute vom Bereich Kerschbaumeralm zum Kreuzkofel (2.694 m); die Hüttenübersicht nennt ca. 5–6 h für den Gipfelanstieg. Alpine Klettersteigausrüstung und Erfahrung erforderlich. Quelle: https://embed-rech-01.dialog.cm/osttirol_deinbergtirol/docs/huettenwandern_2024_de"],
  ["Hochstadel","Osttirol",2681,6.2,880,300,"schwer","Hochstadelhütte","Aufstieg über Unholdalm und Rudnigweg (Weg 218) zum Gipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/hochstadel-via-the-rudnigweg-7367"],
  ["Laserzwand","Osttirol",2614,null,998,300,"mittel","Lienzer Dolomitenhütte (1.616 m)","Markierter Zustieg über Insteinalm zur Karlsbaderhütte (2.261 m); von dort nördlich in das Schuttkar und steil über Schutt und Schrofen zum Gipfel der Laserzwand/Schöttnerspitze (2.614 m). Gesamt ca. 5 h. Quelle: https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_18969.html"],
  ["Kleine Laserzwand","Osttirol",2568,0.62,941,390,"D","Parkplatz Dolomitenhütte (1.620 m)","Laserz-Klettersteig durch die Westwand der Kleinen Laserzwand (2.568 m); 620 m Klettersteiglänge, ca. 1½ h Zustieg, 2½ h Kletterzeit und 2½ h Abstieg. Lange Passagen C/D. Die offizielle Osttirol-Tourenseite führt den Steig derzeit als GESPERRT – nicht begehen, bis eine Freigabe veröffentlicht ist. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/laserz-klettersteig"],
  ["Große Gamswiesenspitze","Osttirol",2486,17,1700,480,"schwer","Parkplatz Klammbrückl","Bergtour über Kerschbaumeralm und Kerschbaumer Törl; Gipfelanstieg über den Madonnen-Klettersteig. Quelle: https://www.tourenfex.at/bergtouren/grosze_gamswiesenspitze/index.php"],
  ["Kleine Gamswiesenspitze","Osttirol",null,17,1700,480,"schwer","Parkplatz Klammbrückl","Kombinierte Gipfeltour über den Madonnen-Klettersteig, der Große und Kleine Gamswiesenspitze verbindet; Klettersteigschwierigkeit C. Quelle: https://www.osttirol.com/aktiv-outdoor/klettern/klettersteige/detail/madonnen-klettersteig"],
  ["Großer Laserzkopf","Osttirol",2718,null,null,null,"C/D","Parkplatz Dolomitenhütte (1.620 m)","Teil der Panorama-Klettersteig-Überschreitung: vom Kleinen Laserzkopf über den Großen Laserzkopf (2.718 m), Galitzenspitzen, Daumen und Große Sandspitze. Die 1.600 hm beziehen sich auf die gesamte Überschreitung, nicht nur auf diesen Gipfel. Quelle: https://blog.osttirol.com/sport-aktiv/4-touren-mit-panorama-die-schoensten-klettersteige-in-osttirol"],
  ["Kleine Sandspitze","Osttirol",null,null,null,null,"C/D","Karlsbaderhütte / Laserzkar","Gipfeloption im Bereich der Panorama-Klettersteig-Überschreitung; die beschriebene Route führt nach der Großen Sandspitze über Sandspitzenschartl und Ari-Schübel-Steig in Richtung Kleine Sandspitze. Höhenangabe bleibt bis zur Klärung offen. Quelle: https://www.nature-classic.at/tourenbuch/archiv-bergsteigen/1425-sandspitze-grosse-gailtaler-alpen-lienzer-dolomiten-3.html"],
  ["Keilspitze","Osttirol",null,null,null,null,"Kletterroute","Lämper Schoß / Steinkar","Normalroute über das Steinkar: vom Zustieg ins Kar weglos über flache Böden und steilere Schuttfelder zum Einstieg; etwa 3 h Zustieg, danach Kletterei. Der Normalweg erfordert Kondition und sichere Orientierung. Quelle: https://cdnc.heyzine.com/files/uploaded/v3/fa8af0c826eb75065846810a1f5a4ca1e5b440fd.pdf"],
  ["Bloßkofel","Osttirol",2400,null,null,null,"Nicht bewertet","Kerschbaumer Törl / Karlsbaderhütte","Der Bloßkofel (2.400 m) gehört zum Massiv der Gamswiesenspitzen. Belegt ist der Madonnen-Klettersteig zu Großer und Kleiner Gamswiesenspitze; eine eigenständige Gipfelroute zum Bloßkofel konnte in den geprüften Quellen nicht verifiziert werden. Keine Route oder Schwierigkeit ergänzen, bis ein konkreter Zustieg belegt ist. Quelle: https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/lienzer-dolomiten/gamswiesenspitzen/"],
  ["Adlerwand","Osttirol",null,null,1400,null,"Kletterroute III-","Parkplatz an der Lienzer Dolomitenstraße (ca. 1.200 m)","Anspruchsvolle Überschreitung über Lavanter Alpl, Kolmsteig, Kolmsattel und Kolmklamm zum Einstieg; Aufstieg über den Ostgrat (III−), Abstieg über den Südwestgrat (Normalweg II). Insgesamt ca. 1.400 hm, davon rund 350 hm am Grat. Quelle: https://nature-classic.at/tourenbuch/archiv-bergsteigen/1182-adlerwand-ostgrat-3-gailtaler-alpen-lienzer-dolomiten.html"],
  ["Gamsköpfe","Osttirol",null,null,1081,null,"Kletterroute","Lienzer Dolomitenhütte (1.620 m)","Hochalpine Gipfelroute über Karlsbaderhütte und Westkar-Scharte zu den Gamsköpfen (2.695 m); dokumentierter Tourenbericht führt anschließend zurück zur Scharte und weiter über den Panorama-Klettersteig zur Großen Sandspitze. Quelle: https://www.berge.info/punkt/gipfel/gamskopfe/140265"],
  ["Seekofel","Osttirol",2738,13.7,1150,450,"schwer","Parkplatz Dolomitenhütte (1.610 m)","Aufstieg über Karlsbaderhütte und Ödkarscharte; Seekofel-Klettersteig überwiegend B, stellenweise B/C. Abstieg über Kerschbaumertörl. Quelle: https://www.tourenfex.at/bergtouren/seekofel_dolo/index.php"],
  ["Simonskopf","Osttirol",null,null,785,330,"Kletterroute","Kerschbaumeralm Schutzhaus (1.902 m)","Alpine Kletterroute von der Kerschbaumeralm zum Simonskopf (2.687 m); die Hüttenübersicht nennt ca. 5–6 h. Kein markierter Normalwanderweg; nur mit entsprechender Klettererfahrung. Quelle: https://embed-rech-01.dialog.cm/osttirol_deinbergtirol/docs/huettenwandern_2024_de"],
  ["Kühbodentörlspitze","Osttirol",null,null,null,null,"Nicht bewertet","Luggauer Brücke / Kühbodentörl","Belegt ist der markierte Zustieg von der Luggauer Brücke über das Kühbodentörl (2.446 m) zur Kerschbaumeralm. Eine eigenständige Gipfelroute zur separat geführten Kühbodentörlspitze ist in den geprüften Quellen nicht beschrieben; Gipfelabzweig bleibt ungeklärt. Quelle: https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/der-grosse-toerlweg"],
  ["Große Kinigat","Osttirol",2689,8.5,1250,420,"schwer","Parkplatz Rauchenbach/Kartitsch","Route durch das Erschbaumertal, über Tscharre, Hintersattel und Filmoorsattel; versicherte Gipfelpassage. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/grosse-kinigat-2689-m"],
  ["Kleine Kinigat","Osttirol",2675,21.83,null,null,"schwer","Rauchenbach (1.522 m)","Anspruchsvolle Rundtour über Hintersattel, Königswand und Große Kinigat; vom Sandigen Boden weiter zur Kleinen Kinigat (2.675 m), danach zur Pfannspitze und Obstansersee-Hütte, Rückweg nach Rauchenbach. Quelle: https://www.bergfex.at/sommer/tirol/touren/wanderung/2276243-gemeinde-kartitsch--koenigswand--grosse-kinigat--monte-cavallino--pfannspitze--cima-vanscuro/"],
  ["Porze","Osttirol",2589,null,900,300,"schwer","Klapfsee","Rundtour über Porzehütte, Tilliacher Joch und Klettersteig Camoscio; Abstieg über Austriaweg und Porzescharte. Streckenlänge in Quelle nicht angegeben. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/porze-ueber-klettersteig"],
  ["Pfannspitze (2.678 m · Kandidat)","Osttirol",2678,11.3,1150,375,"mittel","Parkplatz am Talschluss des Winklertals","Wie bei Pfannspitze 2.678 m: Aufstieg über Obstanser Boden und Obstanser Seehütte zum Südwestgrat; Abstieg über Obstanser Sattel und Kriegerfriedhof. Quelle: https://www.tourenfex.at/bergtouren/pfannspitze/index.php"],
  ["Filmoorhöhe","Osttirol",2457,13.3,990,330,"C/D","Leitertal, Parkplatz am Ende des Forstwegs","Filmoor-Klettersteig (Ferrata D'Ambros): Zustieg zur Filmoorhöhe, luftige Gratüberschreitung über Felstürme und Abstieg zum Oberen Stuckensee. Gesamt ca. 5,5 h; Quelle meldet den Steig derzeit als gesperrt. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/filmoor-klettersteig"],
  ["Hohe Warte","Osttirol",2780,9.79,null,500,"T6","Wolayerseehütte (1.960 m)","Anspruchsvolle Hochtour über den Koban-Prunner-Weg zur Hohen Warte (2.780 m); alpine Kletterroute, keine normale Wanderung. Quelle: https://www.deine-berge.de/Touren/Filter/Gebirge-66-Karnischer-Hauptkamm%2BMin_Hm-301-Hm%2BMax_Hm-3700-Hm"],
  ["Monte Peralba","Osttirol",2693,null,825,180,"mittel","Hochweißsteinhaus (1.868 m)","Hochweißstein/Monte Peralba ist derselbe Grenzgipfel; Normalanstieg vom Hochweißsteinhaus über Hochalpljoch und Nordostseite zum Gipfel, ca. 3 h ab Hütte (einfach). Quelle: https://www.alpenverein.at/hochweisssteinhaus/index.php"],
  ["Hochweißstein","Osttirol",2693,null,825,180,"mittel","Hochweißsteinhaus (1.868 m)","Normalanstieg vom Hochweißsteinhaus über Hochalpljoch und die steilere Nordostseite auf Fels und durch das Schattenkar zum Gipfel; ca. 3 h Gehzeit ab Hütte (einfach). Quelle: https://www.alpenverein.at/hochweisssteinhaus/index.php"],
  ["Hochgrubengipfel","Osttirol",2537,26.2,1100,540,"mittel","Helm-Seilbahnstation, Sexten","Karnischer Höhenweg über Hahnspielhütte und Sillianer Hütte zum Hochgrubengipfel; anschließend weiter über Hochgräntenjoch, Demutspitze und Eisenreich. Quelle: https://www.sexten.it/de/aktivitaeten/familienzeit/familienwanderungen/00BAF5AA0E344044A6FB6FA941D53384-bergtour-unterwegs-am-karnischer-hoehenweg.html"],
  ["Hornischeck/Hornischegg","Osttirol",2550,11.5,900,300,"mittel","Leckfeldalm Hütte","Rundwanderung über Heimkehrerkreuz und Helm zum Hornischeck/Hornischegg; kombinierte Gipfelrunde im Karnischen Kamm. Quelle: https://www.tourenfex.at/wandertouren/Osttirol"],
  ["Hollbrucker Spitze","Osttirol",2581,10.8,1350,540,"mittel","Hollbruck / Kartitsch","Durch das Hollbrucker Tal zum Ochsenboden und zum Hollbrucker Kreuz (2.581 m), anschließend weiter zum Kriegerfriedhof Hochgränten (2.534 m). Durchgehende Überschreitung, kein Rundweg. Quelle: https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-hollbrucker-kreuz-2581m-kriegerfriedhof-hochgraenten-2534m"],
  ["Hollbrucker Eck","Osttirol",2573,10.8,1350,540,"mittel","Hollbruck / Kartitsch","Durch das Hollbrucker Tal zum Ochsenboden und Hollbrucker Eck/Kreuz; anschließend Gratweg zum Kriegerfriedhof Hochgränten. Durchgehende Überschreitung, kein Rundweg. Quelle: https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-hollbrucker-kreuz-2581m-kriegerfriedhof-hochgraenten-2534m"],
  ["Demut/Demutspitze","Osttirol",2592,26.2,1100,540,"mittel","Helm-Seilbahnstation, Sexten","Karnischer Höhenweg als Durchquerung über Hochgrubengipfel, Hochgräntenjoch und Demutspitze; weiter über Eisenreich zum westlichen Obstanser Sattel und hinunter zur Nemesalm. Quelle: https://www.sexten.it/de/aktivitaeten/familienzeit/familienwanderungen/00BAF5AA0E344044A6FB6FA941D53384-bergtour-unterwegs-am-karnischer-hoehenweg.html"],
  ["Eisenreich","Osttirol",2665,26.2,1100,540,"mittel","Helm-Seilbahnstation, Sexten","Karnischer Höhenweg als Durchquerung über Hochgrubengipfel, Hochgräntenjoch, Demutspitze und beide Eisenreich-Gipfel zum westlichen Obstanser Sattel; weiter zur Nemesalm. Quelle: https://www.sexten.it/de/aktivitaeten/familienzeit/familienwanderungen/00BAF5AA0E344044A6FB6FA941D53384-bergtour-unterwegs-am-karnischer-hoehenweg.html"],
  ["Königswand","Osttirol",2686,21.83,null,null,"schwer","Rauchenbach (1.522 m)","Anspruchsvolle Rundtour über Hintersattel zur Königswand (2.686 m), weiter über Königswandtürml, Große Kinigat, Sandigen Boden und Kleine Kinigat zur Obstansersee-Hütte; Rückweg über das Winklertal. Quelle: https://www.bergfex.at/sommer/tirol/touren/wanderung/2276243-gemeinde-kartitsch--koenigswand--grosse-kinigat--monte-cavallino--pfannspitze--cima-vanscuro/"],
  ["Hochspitz","Osttirol",null,8.8,1350,420,"schwer","Soldhäuser Untertilliach/Winkl","Sommerroute durch das Winklertal und über die steilen nordwestseitigen Hänge zum Gipfel. Quelle: https://www.osttirol.com/en/active-outdoor/hiking/hiking-trails"],
  ["Große Grakofel","Osttirol",2551,null,null,210,"mittel","Untere Moser Alm, Rottensteinertal","Wanderanstieg über die Grabacher Kuhalmen zum Gipfel; ca. 3½ h. Wichtiger Gebiets-Hinweis: Diese Quelle verortet den Großen Grakofel (2.551 m) in der Kreuzeckgruppe, nicht in Osttirol. Eintrag deshalb erhalten, aber geografische Zuordnung offenlassen. Quelle: https://st-stefan-gailtal.naturfreunde.at/files/uploads/2016/12/Zeitung2017.pdf"],
  ["Heimkehrerkreuz","Osttirol",null,5.6,450,180,"schwer","Leckfeldalm Hütte","Vom Leckfeldalm-Parkplatz etwa 15 min auf dem Schotterweg Richtung Sillianer Hütte, dann rechts zum Sattel und steil über ausgesetzte Stellen zum Kreuz. Quelle: https://www.osttirol.com/region-orte/alle-orte/sillian/wandern-in-sillian"],
  ["Helmgipfel","Osttirol",2433,5.2,436,160,"mittel","Helm-Restaurant / Bergstation Helmbahn","Markierter Hüttensteig über Weg Nr. 20 zum Helmgipfel (2.434 m); Abstieg ostwärts zur Hahnspielhütte und über Weg Nr. 4 zurück zur Bergstation. Quelle nennt 5,2 km, 436 hm und 2 h 40 min. Quelle: https://www.drei-zinnen.info/de/activity/von-der-helmbahn-auf-dem-h-ttensteig-zum-helmgipfel_68478"],
  ["Obstanser Sattelkopf","Osttirol",null,null,null,null,"Nicht bewertet","Obstansersee-Hütte","Der Karnische Höhenweg führt im Bereich Obstansersee-Hütte/Obstanser Sattel vorbei. Eine eigenständige, belegte Gipfelroute zum Obstanser Sattelkopf ließ sich in den geprüften Tourenbeschreibungen nicht nachweisen; keine Gehzeit oder Schwierigkeit erfinden. Quelle: https://embed-rech-01.dialog.cm/osttirol_deinbergtirol/docs/weitwandern_in_osttirol"],
  ["Figerhorn","Osttirol",2744,6.64,811,360,"schwer","Parkplatz Glocknerwinkel","Rundtour ab Lucknerhaus über Wendelin-Weingartner-Weg, Greiwiesen und Grei Bühel zum Gipfelgrat. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/figerhorn"],
  ["Dorfberg","Osttirol",2115,17.6,770,330,"mittel","Parkplatz St. Oswald","Rundtour über Ochsenwiesen und Weg 229 zum Gipfel; Rückweg über Weg 12 und Grenzland-Wanderweg. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-dorfberg"],
  ["Eggenkofel","Osttirol",2591,5.8,1040,null,"schwer","Alte Pfarrkirche Untertilliach/Kirchberg","Aufstieg über Kircher Almen und Hals; steile Rinne mit Schotter und Blockgelände. Quelle nennt 4 h Aufstiegszeit; Abstiegszeit nicht angegeben. https://www.osttirol.com/aktiv-outdoor/wandern/detail/eggenkofel-hauptgipfel"],
  ["Kleiner Zunig","Osttirol",2442,13.6,1300,390,"mittel","Parkplatz Guggenberg","Route über Zunigalm, Zunigsee und Zunigtörl; Rückweg wahlweise über Nordseite/Maleregg. Quelle: https://www.osttirol.com/aktiv-outdoor/weitere-aktivitaeten/schneeschuhwandern/detail/wanderung-kleiner-zunig-2442m"],
  ["Lavanter Kolm","Osttirol",1920,9.4,900,300,"mittel","Parkplatz Kreithof","Aufstieg über Lavantaltalp und Kolmsteig zum Gipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/lavanter-kolm-8899"],
  ["Rotenkogel","Osttirol",2762,3.9,383,180,"schwer","Adler Lounge / Bergbahnen Kals","Auffahrt mit der Gondelbahn zur Adlerlounge; von dort markierter, steiler Steig zum Gipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/summit-hike-rotenkogel-2762m-8924"],
  ["Strasskopf","Osttirol",2401,5.1,484,210,"leicht","Parkplatz Roaner Alm","Aufstieg über die Winklerner Alm und steile Wiesenhänge zum Gipfel. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/von-der-roaneralm-zum-strasskopf-2401-m"],
  ["Steinrastl","Osttirol",2184,6.5,710,270,"leicht","Bergen (Bachhäusl)","Über Flatsch und den Forstweg in Serpentinen zu den Bergwiesen; ab Schwarzmoos über den Steig zum flachen Gipfelrücken. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-steinrastl-2184-m"],
  ["Speikboden","Osttirol",2660,17,1190,360,"mittel","St. Veit in Defereggen","Route ab St. Veit über Speikbodenhütte und den Grat zum Gipfel. Quelle: https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-speikboden-2660m"],
  ["Stanzling","Osttirol",2716,6.5,1100,330,"schwer","Pfisker-Höfe / Parkplatz Hopfgarten","Aufstieg über Forststraße, Hofer Lacke und steile sonnseitige Bergwiesen zum Gipfel. Quelle: https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-stanzling-2716m"],
  ["Gösleswand","Osttirol",2913,25,1510,570,"schwer","St. Jakob in Defereggen","Route über Trojeralm, Reichenberger Hütte, Bödensee und Rote Lenke; Abstieg über Durfeldalm. Quelle: https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-goesleswand-2913m"],
  ["Wetterkreuz","Osttirol",2229,6,820,330,"mittel","Neue Mittelschule St. Jakob","Aufstieg ab St. Jakob über den steilen Waldsteig zum Wetterkreuz am Nordostrücken des Langschneids. Quelle: https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-zum-wetterkreuz-2229m"],
  ["Blauspitze","Osttirol",2575,8.4,642,260,"schwer","Adler Lounge (2.421 m)","Gipfelrunde über Kals-Matreier-Törl und Kalser Höhe; markierter, teils seilversicherter Steig. Alternative über Blauspitz-Bergrestaurant und Weg 25a. Quelle: https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-zur-blauspitze-2575-m"],
  ["Stronachkogel","Osttirol",1831,null,null,null,"leicht","Stronach, Bereich Ederhof","Sommeranstieg durch die Ortschaft Stronach und über Stronacher Wiesen zur Stronachalm; weiter auf markiertem Steig über die Bärenhöhle zum Gipfel. Abstieg über Almwiesen und Zwischenberger Sattel zurück nach Stronach. Quelle: https://www.tourenfex.at/bergtouren/stronachkogel/index.php"],
  ["Hutner","Osttirol",2885,null,null,null,"I","Panargenlenke","Normalanstieg über den Nordgrat aus der Panargenlenke; Kletterstellen I. Der Zustieg zur Lenke ist separat zu planen. Quelle: https://de.wikipedia.org/wiki/Hutner"],
  ["Platt","Osttirol",2527,null,null,null,"leicht","Roteck / Karspitze (2.796 m)","Weglose Kammverbindung vom Roteck über den Höhenpunkt 2.527 m und weitere Punkte (2.572/2.531 m) Richtung Gsaritzer Törl; der Punkt 2.527 m ist in der Karte als Platt-Kandidat geführt. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Fisell","Osttirol",2447,null,null,null,"Skitour","Innervillgraten / Kalkstein (1.640 m)","Winterliche Tourenlinie im Bereich Gaishörndl: die offizielle Skitourenkarte zeigt Fisell (2.447 m), Pürglesgungge und Rosserspitze im Verlauf der 4,2-km/960-hm-Route. Ein eigenständiger Gipfelabzweig auf den Fisell ist in der Karte nicht separat ausgewiesen. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-gaishoerndl-2615m"],
  ["Sommerwand-Köpfl","Osttirol",2500,null,1260,480,"mittel","Außervillgraten","Gipfelabstecher im Verlauf der Herz-Ass-Etappe 1: vom Weg oberhalb der Tilliachalm bei ca. 2.350 m Richtung Gölbner/Sommerwand-Köpfl abzweigen; Etappe Außervillgraten–Reiterstube insgesamt 17,7 km, 1.260 hm und ca. 8 h. Quelle: https://www.osttirol.com/aktiv-outdoor/wandern/detail/herz-ass-villgratental-etappe-1-2556"],
  ["Rotegg","Osttirol",2796,null,235,null,"I+","Gsaritzer Törl (2.561 m)","Gratüberschreitung vom Gsaritzer Törl zum Wagenstein; dabei werden Karnase, Rotegg (2.796 m) und Falkamspitze überschritten. Schwierigkeit I+. Quelle: https://de.wikipedia.org/wiki/Rotegg"],
  ["Innerrodelgungge","Osttirol",2730,null,null,45,"I","Kärlskopf / Feldscharte","Gratübergang vom Kärlskopf über Feldscharte sowie Nördliche und Südliche Außerrodelgungge zur Innerrodelgungge; ca. ¾ h, stellenweise I und Trittsicherheit erforderlich. Quelle: https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf"],
  ["Rotes Kinkele","Osttirol",2763,13,1360,360,"schwer","Dorfzentrum Innervillgraten","Aufstieg über Einetbach, Taletalmen, Schmidhofalm und Remesseen; steiler Gipfelanstieg, ab Remesseen nur für Geübte. Quelle: https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-rotes-kinkele-2763m"],
  ["Schatzbichl","Oberkärnten",2090,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Gipfel auf dem Mussen-Rücken; nicht mit Irschener Alm oder Mussenhöhe gleichzusetzen. Aufstieg über markierten Weg dokumentiert.","Gailtaler Alpen","verified","Alpenverein Kärnten · Alpenverein Klagenfurt",[{"label":"Alpenverein Kärnten – Bergwegeverzeichnis","url":"https://www.alpenverein.at/kaernten/wege/"}],[]],
  ["Querlstein","Oberkärnten",null,null,null,null,"Nicht verfügbar","Nicht verfügbar","Kandidat – Gipfelstatus, Lage und Aufstieg noch nicht geprüft. Quelle: Unklarheitenliste · Nicht mit Hochweißstein gleichsetzen; Identität und Höhe offen. · Gebietsführer: Oberkärnten"],
  ["Lesachtaler Mittagskofel","Oberkärnten",2251,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Gipfel; Obergailer Alm ist Ausgangspunkt, kein Gipfelname.","Gailtaler Alpen","verified","Tourismusverband Lesachtal",[{"label":"Lesachtal – Gipfeltouren","url":"https://www.lesachtal.com/"}],[]],
  ["Gailtaler Polinik","Oberkärnten",2332,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Gipfel; Untere Valentinalm ist Ausgangspunkt. Einzelne Quelle nennt 2.331 m.","Karnischer Hauptkamm","verified","Alpenverein Spittal · Alpenverein Obergailtal",[{"label":"Alpenverein Spittal","url":"https://www.alpenverein.at/spittal/"}],[]],
  ["Hochweißstein","Oberkärnten",2693,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Gipfel, nicht mit Querlstein gleichzusetzen.","Karnischer Hauptkamm","verified","Alpenverein Hochweißsteinhaus",[{"label":"Hochweißsteinhaus","url":"https://www.hochweisssteinhaus.at/"}],[]],
  ["Dorneck","Oberkärnten",2658,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Dösner Spitze","Oberkärnten",2899,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Eisigspitz","Oberkärnten",2746,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Elendspitze","Oberkärnten",2782,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Elenkopf","Oberkärnten",3070,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Faschaunereck","Oberkärnten",2614,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Greilkopf","Oberkärnten",2581,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Großelendkopf","Oberkärnten",3318,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Großer Hafner","Oberkärnten",3076,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Großer Sonnblick","Oberkärnten",3030,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Grubenkarkogel","Oberkärnten",3001,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Gusenbauerspitze","Oberkärnten",2981,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Hinteregger Sonnblick","Oberkärnten",2515,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Hochalmspitze","Oberkärnten",3360,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.ktn.gv.at/DE/repos/files/ktn.gv.at/Abteilungen/Abt1/Dateien/PDF/Statistik/Publikationen_Stat/Statistisches%20Handbuch/Statistisches%20Handbuch%20K%C3%A4rnten%202020.pdf"}],[]],
  ["Hochkedl","Oberkärnten",2558,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Keeskogel","Oberkärnten",2886,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Liesgelesspitz","Oberkärnten",2408,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Maresenspitz","Oberkärnten",2916,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Reitereck","Oberkärnten",2790,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Schmiednock","Oberkärnten",2616,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Stubeck","Oberkärnten",2370,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Tristenspitze","Oberkärnten",2930,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Alteck","Oberkärnten",2942,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Astromspitz","Oberkärnten",2811,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Baumbachspitze","Oberkärnten",3105,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Böseck","Oberkärnten",2834,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Gjaidtroghöhe","Oberkärnten",2988,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Gosinkopf","Oberkärnten",2705,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Goldzechkopf","Oberkärnten",3042,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Goldbergspitze","Oberkärnten",3073,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Herzog-Ernst-Spitze","Oberkärnten",2933,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Hilmersberg","Oberkärnten",2673,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Hochgrubenkopf","Oberkärnten",2664,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Hochnase","Oberkärnten",2560,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Hörndl","Oberkärnten",2710,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Kammspitz","Oberkärnten",2757,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Kleiner Sadnig","Oberkärnten",2626,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Klenitzenkopf","Oberkärnten",2592,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Kluidhöhe","Oberkärnten",2579,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Magernigspitz","Oberkärnten",2640,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Melenkopf","Oberkärnten",2597,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Sadnig","Oberkärnten",2745,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Stellkopf","Oberkärnten",2852,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Straköpfe","Oberkärnten",2701,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Tramerkopf","Oberkärnten",2841,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Trögereck","Oberkärnten",2731,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Gartlkopf","Oberkärnten",2458,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Georgskopf","Oberkärnten",3090,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Kruckelkopf","Oberkärnten",3181,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Östlicher Peerschitzkopf","Oberkärnten",3084,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Petzeck","Oberkärnten",3283,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Roter Knopf","Oberkärnten",3281,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Straßkopf","Oberkärnten",2401,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-44-Schobergruppe"}],[]],
  ["Großer Hornkopf","Oberkärnten",3251,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Hoher Seekamp","Oberkärnten",3112,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Mulleter Seichenkopf","Oberkärnten",2918,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Saukopf","Oberkärnten",2749,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Schobergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Annaruhe","Oberkärnten",2508,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Böse Nase","Oberkärnten",2297,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Dachskofel","Oberkärnten",2373,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Damerkopf","Oberkärnten",2441,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Ebeneck","Oberkärnten",2131,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Kreuzhöhe","Oberkärnten",2624,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Lackentörlspitz","Oberkärnten",2443,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Loneskopf","Oberkärnten",2245,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Mokarspitz","Oberkärnten",2305,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Roter Beil","Oberkärnten",2497,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Salzkofel","Oberkärnten",2498,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Sandfeldkopf","Oberkärnten",2554,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Scharnik","Oberkärnten",2657,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Schwarzstein","Oberkärnten",2264,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Speikbichl","Oberkärnten",2285,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Stagor","Oberkärnten",2289,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Teuchlspitz","Oberkärnten",2320,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Almspitz","Oberkärnten",2180,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Eckwand","Oberkärnten",2221,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Golz","Oberkärnten",2004,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Jaukenhöhe","Oberkärnten",2234,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Lumkofel","Oberkärnten",2286,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Millnatzenkofel","Oberkärnten",2128,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Naggler Nock","Oberkärnten",1353,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Riebenkofel","Oberkärnten",2386,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Torkofel","Oberkärnten",2276,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Wiederschwing","Oberkärnten",1640,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Zeberknock","Oberkärnten",1555,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Großer Pal","Oberkärnten",1809,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Hochwipfel","Oberkärnten",2195,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Hoher Trieb","Oberkärnten",2198,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Kapinberg","Oberkärnten",1731,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Krone","Oberkärnten",1832,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Letterspitze","Oberkärnten",2463,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Nölblinger Höhe","Oberkärnten",1760,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Oisternig","Oberkärnten",2052,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Plenge","Oberkärnten",2373,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Poludnig","Oberkärnten",1720,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Runseck","Oberkärnten",2144,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Schönwipfel","Oberkärnten",1913,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Rauchkofel","Oberkärnten",2460,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Karnischer Hauptkamm","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Fuscherkarkopf","Oberkärnten",3331,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Glocknergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-43-Glocknergruppe"}],[]],
  ["Johannisberg","Oberkärnten",3453,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Glocknergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-43-Glocknergruppe"}],[]],
  ["Kapuziner","Oberkärnten",2852,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Glocknergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-43-Glocknergruppe"}],[]],
  ["Kellerskopf","Oberkärnten",3239,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Glocknergruppe","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-43-Glocknergruppe"}],[]],
  ["Kamplnock","Oberkärnten",2101,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.seeundberg.at/user_upload_BKK/user_upload/Dokumente/Prospekte/MIC/MIC_Folder_2026.pdf"}],[]],
  ["Tschiernock","Oberkärnten",2088,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.seeundberg.at/user_upload_BKK/user_upload/Dokumente/Prospekte/MIC/MIC_Folder_2026.pdf"}],[]],
  ["Stileck","Oberkärnten",2179,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Großer Rosennock","Oberkärnten",2440,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Plattnock","Oberkärnten",2316,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Pfannock","Oberkärnten",2254,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Mallnock","Oberkärnten",2226,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Peitlernock","Oberkärnten",2370,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Königstuhl","Oberkärnten",2336,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Gaipahöhe","Oberkärnten",2192,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Wintertaler Nock","Oberkärnten",2394,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Kaserhöhe","Oberkärnten",2318,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Kaiserburg","Oberkärnten",2055,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Matehanshöhe","Oberkärnten",2086,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Obermillstätter Almkreuz","Oberkärnten",2037,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Wöllaner Nock","Oberkärnten",2145,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gebirgsgruppenverzeichnis nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Gebirgsgruppenverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://biosphaerenparknockberge.at/wp-content/uploads/2023/06/2022-09_Imagefolder_BSP-engl.pdf"}],[]],
  ["Reißeck","Oberkärnten",2965,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Reißeckgruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.ktn.gv.at/DE/repos/files/ktn.gv.at/Abteilungen/Abt1/Dateien/PDF/Statistik/Publikationen_Stat/Statistisches%20Handbuch/2024_12_19_Handbuch_v2_verlinkt_comp.pdf"}],[]],
  ["Gmeineck","Oberkärnten",2592,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Bartlmann","Oberkärnten",2413,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Kareck","Oberkärnten",2481,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Mießeck","Oberkärnten",1840,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://alpenspinner.at/berge-und-huetten-kaernten/"}],[]],
  ["Hocharn","Oberkärnten",3254,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.ktn.gv.at/DE/repos/files/ktn.gv.at/Abteilungen/Abt1/Dateien/PDF/Statistik/Publikationen_Stat/Statistisches%20Handbuch/2024_12_19_Handbuch_v2_verlinkt_comp.pdf"}],[]],
  ["Hoher Sonnblick","Oberkärnten",3106,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Schareck","Oberkärnten",3123,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Arlthöhe","Oberkärnten",3084,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Roter Mann","Oberkärnten",3097,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Krumlkeeskopf","Oberkärnten",3101,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Schneehorn","Oberkärnten",3062,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Ritterkopf","Oberkärnten",3006,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Noespitze","Oberkärnten",3005,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Schlapperebenspitzen","Oberkärnten",3021,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im Gipfelverzeichnis bzw. Kärntner Landes-Handbuch nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Kärntner Landes-Handbuch · Gipfelverzeichnis",[{"label":"Gipfelverzeichnis","url":"https://de.wikipedia.org/wiki/Goldberggruppe"}],[]],
  ["Arlkopf","Oberkärnten",2495,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Arlhöhe","Oberkärnten",2326,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Großer Woisgenkopf","Oberkärnten",2710,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Gurglitzen","Oberkärnten",2352,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Hirneck","Oberkärnten",2164,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Hocheck","Oberkärnten",2423,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Bärennock","Oberkärnten",2587,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Ankogelgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-47-Ankogelgruppe"}],[]],
  ["Hinteres Modereck","Oberkärnten",2930,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Oberes Wetterkreuz","Oberkärnten",2759,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Goldberggruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-45-Goldberggruppe"}],[]],
  ["Hochkreuz","Oberkärnten",2709,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Hoher Stand","Oberkärnten",2086,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Stawipfel","Oberkärnten",2514,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Stronachkogel","Oberkärnten",1831,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Kreuzeckgruppe","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-46-Kreuzeckgruppe"}],[]],
  ["Elfernock","Oberkärnten",2031,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Geisplattenspitz","Oberkärnten",2054,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Genitzen","Oberkärnten",1997,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Gföllnock","Oberkärnten",1502,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Graslitzen","Oberkärnten",2044,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Jaukenstöckel","Oberkärnten",2198,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Kampen","Oberkärnten",2139,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Kleiner Reißkofel","Oberkärnten",2158,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Kobesnock","Oberkärnten",1820,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Kopasnock","Oberkärnten",2087,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Lahnernock","Oberkärnten",1514,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gailtaler Alpen","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen"}],[]],
  ["Bärenaunock (Pernaunock)","Oberkärnten",2292,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Bodeneck","Oberkärnten",2006,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Bretthöhe","Oberkärnten",2320,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Eisentalhöhe","Oberkärnten",2180,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Falkert","Oberkärnten",2308,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Falkertköpfl","Oberkärnten",2197,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Hochpalfennock","Oberkärnten",2086,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Hohe Pressing","Oberkärnten",2370,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Karlnock","Oberkärnten",2312,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Klomnock","Oberkärnten",2331,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-52-Gurktaler-Alpen-Nockberge"}],[]],
  ["Rinsennock","Oberkärnten",2334,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.seeundberg.at/user_upload_BKK/user_upload/Dokumente/Prospekte/NEU_ab_2024/Nockbergetrail.pdf"}],[]],
  ["Sauleck","Oberkärnten",2414,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe im regionalen Gipfelverzeichnis bzw. in einer Gebietskarte nachgewiesen; keine geprüften Tourenkennwerte hinterlegt.","Gurktaler Alpen / Nockberge","verified","Deine Berge · regionale Gipfelverzeichnisse",[{"label":"Gebiets-Gipfelverzeichnis","url":"https://www.seeundberg.at/user_upload_BKK/user_upload/Dokumente/Prospekte/NEU_ab_2024/Nockbergetrail.pdf"}],[]],
  ["Niederer Weißzint","Südtirol",3263,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Wilde Kreuzspitze","Südtirol",3132,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Östliche Hochwart","Südtirol",3068,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Grabspitze","Südtirol",3059,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Westliche Hochwart","Südtirol",3045,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Wurmaulspitze","Südtirol",3022,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Napfspitze","Südtirol",2888,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Graunock","Südtirol",2827,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Hochgrubbachspitze","Südtirol",2809,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Eidechsspitze","Südtirol",2738,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Nornspitz","Südtirol",2718,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Seefeldspitze","Südtirol",2715,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Kempspitz","Südtirol",2704,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Plattspitze","Südtirol",2669,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pfunderer-berge/"}],[]],
  ["Reisnock","Südtirol",2663,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Gaisjoch Gurnatsch","Südtirol",2641,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Fensterlekofel","Südtirol",2564,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Rotes Beil","Südtirol",2940,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Rotwand","Südtirol",2926,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Steinspitz","Südtirol",2509,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Mutenock","Südtirol",2484,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Kalkwandstange","Südtirol",2388,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Gänsekragen","Südtirol",2322,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Tatsch","Südtirol",2526,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol / Pustertal",[{"label":"Alpenverein Südtirol / Pustertal","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Hochfeiler","Südtirol",3509,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Großer Möseler","Südtirol",3480,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Hochfernerspitze","Südtirol",3463,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Turnerkamp","Südtirol",3416,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Hoher Weißzint","Südtirol",3371,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Möselekopf","Südtirol",3389,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Schwarzenstein","Südtirol",3368,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Rauhkofel","Südtirol",3251,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Hochferner","Südtirol",3470,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtirolerland",[{"label":"Südtirolerland","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/zillertaler-alpen/"}],[]],
  ["Hochgall","Südtirol",3436,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/rieserfernergruppe/"}],[]],
  ["Schneebiger Nock","Südtirol",3358,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Wildgall","Südtirol",3273,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/rieserfernergruppe/"}],[]],
  ["Magerstein","Südtirol",3273,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/rieserfernergruppe/"}],[]],
  ["Lenkstein","Südtirol",3237,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/rieserfernergruppe/"}],[]],
  ["Große Windschar","Südtirol",3041,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.suedtirolerland.it/de/highlights/natur-und-landschaft/gebirge-in-suedtirol/rieserfernergruppe/"}],[]],
  ["Fenneregg","Südtirol",3123,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Wasserkopf","Südtirol",3135,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Bärenluegspitze","Südtirol",2960,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Saßenegg","Südtirol",2950,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Blossberg","Südtirol",2619,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Schönbichl","Südtirol",2449,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Zinsnock","Südtirol",2528,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Südtirolerland / Deine Berge",[{"label":"Südtirolerland / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Amperspitze","Südtirol",2700,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-41-Villgratner-Berge"}],[]],
  ["Dürrenstein","Südtirol",2842,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Hohe Gaisl","Südtirol",3146,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pragser-dolomiten/"}],[]],
  ["Kleine Gaisl","Südtirol",2860,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Helltaler Schlechte","Südtirol",2711,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Senneser Karspitze","Südtirol",2659,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Maurerkopf","Südtirol",2567,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Piz da Peres","Südtirol",2507,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Dreifingerspitz","Südtirol",2475,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Alberstein","Südtirol",1961,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Col de Lasta Gran","Südtirol",2311,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Sarlkofel","Südtirol",2378,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Schwarzberg","Südtirol",2142,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Strudelkopf","Südtirol",2305,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-287-Pragser-Dolomiten"}],[]],
  ["Großer Rosskopf","Südtirol",2559,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pragser-dolomiten/"}],[]],
  ["Kleiner Rosskopf","Südtirol",2594,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal / Deine Berge",[{"label":"Pustertal / Deine Berge","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pragser-dolomiten/"}],[]],
  ["Antoniusspitze","Südtirol",2655,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Ciastel de Fanes","Südtirol",2657,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Lavarela de Fora","Südtirol",3034,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Piz Cunturines","Südtirol",3064,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Piz de Medesc","Südtirol",2709,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Piz dles Döes Forceles","Südtirol",2929,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Fanesgruppe","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-297-Fanesgruppe"}],[]],
  ["Aussergsell","Südtirol",2007,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Birkenkofl","Südtirol",2922,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Dreischusterspitze","Südtirol",3145,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Einserkofel","Südtirol",2698,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Elferkofel","Südtirol",3092,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Sextener Rotwand","Südtirol",2965,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Toblinger Knoten","Südtirol",2564,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Weißlahnspitze","Südtirol",2982,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Westliche Zinne","Südtirol",2973,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Paternkofel","Südtirol",2744,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Zwölferkofel","Südtirol",3094,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Hochbrunnerschneid","Südtirol",3046,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Sextner Dolomiten","verified","Deine Berge",[{"label":"Deine Berge","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-286-Sextner-Dolomiten"}],[]],
  ["Hornischeck","Südtirol",2550,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Karnischer Hauptkamm","verified","Sexten / Deine Berge",[{"label":"Sexten / Deine Berge","url":"https://www.sexten.it/de/aktivitaeten/klettern-drei-zinnen/klettersteige/343E181635DD1E5172D6BCA0D38FE324-bergtour-unterwegs-am-karnischer-hoehenweg.html"}],[]],
  ["Demutspitze","Südtirol",2592,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Karnischer Hauptkamm","verified","Sexten / Deine Berge",[{"label":"Sexten / Deine Berge","url":"https://www.sexten.it/de/aktivitaeten/klettern-drei-zinnen/klettersteige/343E181635DD1E5172D6BCA0D38FE324-bergtour-unterwegs-am-karnischer-hoehenweg.html"}],[]],
  ["Schöntalhöhe","Südtirol",2634,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus regionaler Gipfelübersicht bzw. Gebietsquelle übernommen. Keine geprüften Routendaten hinterlegt.","Karnischer Hauptkamm","verified","Sexten / Deine Berge",[{"label":"Sexten / Deine Berge","url":"https://www.sexten.it/de/aktivitaeten/klettern-drei-zinnen/klettersteige/343E181635DD1E5172D6BCA0D38FE324-bergtour-unterwegs-am-karnischer-hoehenweg.html"}],[]],
  ["Lutterkopf","Südtirol",2275,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Durakopf / Rudlhorn","Südtirol",2448,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Ochsenfelder Ampertörl","Südtirol",2609,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Fellhorn (Karbacher Berg)","Südtirol",2518,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Kaserspitze (Edelweißknopf)","Südtirol",2768,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Gail","Südtirol",2467,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Körl","Südtirol",2612,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Pürglers Kunke","Südtirol",2500,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelziel im Gsiesertal; Name und Höhe aus der Gebietsübersicht Südtirol. Keine geprüften Routendaten hinterlegt.","Villgratner Berge / Gsieser Berge","verified","Panico · Skitourenführer Südtirol Band 1 (Zielübersicht)",[{"label":"Panico – Übersicht der Ziele, Gsiesertal","url":"https://www.panico.de/media/wysiwyg/PDF/Leseproben/SF_Suedtirol_Band1_2025_Inhalt_Leseprobe.pdf"}],[]],
  ["Rollspitz","Südtirol",2800,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus der beschrifteten Alpenvereinskarte des Pfunderer Höhenwegs übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol – Karte Pfunderer Höhenweg",[{"label":"Alpenverein Südtirol – Pfunderer Höhenweg","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Höllenkragen","Südtirol",2387,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus der beschrifteten Alpenvereinskarte des Pfunderer Höhenwegs übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol – Karte Pfunderer Höhenweg",[{"label":"Alpenverein Südtirol – Pfunderer Höhenweg","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Weiße Geißspitz","Südtirol",2402,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus der beschrifteten Alpenvereinskarte des Pfunderer Höhenwegs übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol – Karte Pfunderer Höhenweg",[{"label":"Alpenverein Südtirol – Pfunderer Höhenweg","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Zinseler","Südtirol",2422,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus der beschrifteten Alpenvereinskarte des Pfunderer Höhenwegs übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol – Karte Pfunderer Höhenweg",[{"label":"Alpenverein Südtirol – Pfunderer Höhenweg","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Stoanamandl","Südtirol",2118,null,null,null,"Nicht verfügbar","Nicht verfügbar","Gipfelname und Höhe aus der beschrifteten Alpenvereinskarte des Pfunderer Höhenwegs übernommen. Keine geprüften Routendaten hinterlegt.","Pfunderer Berge","verified","Alpenverein Südtirol – Karte Pfunderer Höhenweg",[{"label":"Alpenverein Südtirol – Pfunderer Höhenweg","url":"https://alpenverein.it/wp-content/uploads/2023/06/Pfunderer-Hoehenweg-2023.pdf"}],[]],
  ["Großer Löffler (Zillertaler Alpen)","Südtirol",3379,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Südtiroler Gipfel; wegen gleichlautendem Namen im bestehenden Osttirol-Bestand ausdrücklich getrennt geführt. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","verified","Südtiroler Panoramakarte – Plose / Zillertaler Alpen",[{"label":"Südtiroler Panoramakarte – Plose / Zillertaler Alpen","url":"https://www.suedtirol.com/media/cinip5pu/20260414-plose-panoramakarte-a3-sommer-digital.pdf"}],[]],
  ["Schwarze Wand (Rieserfernergruppe)","Südtirol",3105,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Südtiroler Gipfel; wegen gleichlautendem Namen im bestehenden Osttirol-Bestand ausdrücklich getrennt geführt. Keine geprüften Routendaten hinterlegt.","Rieserfernergruppe","verified","Deine Berge – Gipfelliste Rieserfernergruppe",[{"label":"Deine Berge – Gipfelliste Rieserfernergruppe","url":"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-40-Rieserfernergruppe"}],[]],
  ["Seekofel (Pragser Dolomiten)","Südtirol",2810,null,null,null,"Nicht verfügbar","Nicht verfügbar","Eigenständiger Südtiroler Gipfel; wegen gleichlautendem Namen im bestehenden Osttirol-Bestand ausdrücklich getrennt geführt. Keine geprüften Routendaten hinterlegt.","Pragser Dolomiten","verified","Pustertal – Pragser Dolomiten",[{"label":"Pustertal – Pragser Dolomiten","url":"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/pragser-dolomiten/"}],[]],
  ["Acherkogel","Nordtirol",3008,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Achplatte","Nordtirol",2423,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ampferstein","Nordtirol",2556,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Aperer Turm","Nordtirol",2986,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Atterkarspitze Südliche","Nordtirol",3255,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Atterkarspitze Mittlere","Nordtirol",3175,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Atterkarspitze Nördliche","Nordtirol",3180,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bachfallenkopf","Nordtirol",3178,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bachleitenspitze","Nordtirol",2734,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bachwandlkopf","Nordtirol",2758,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Basslerjoch","Nordtirol",2830,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Berglasspitze","Nordtirol",3125,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Blaser","Nordtirol",2241,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Brand","Nordtirol",2283,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Feuerstein Östlicher","Nordtirol",3268,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Feuerstein Westlicher","Nordtirol",3245,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Feuerstein Aperer","Nordtirol",2968,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Filzeck","Nordtirol",2089,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Freihut Kleiner","Nordtirol",2582,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gänsekragen","Nordtirol",2914,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Geißkogel","Nordtirol",3129,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Grawawand","Nordtirol",3167,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochgrintl","Nordtirol",3033,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochreichkopf","Nordtirol",3008,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kuhscheibe","Nordtirol",3189,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zischgeles","Nordtirol",3005,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zuckerhütl","Nordtirol",3507,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Achselkopf","Nordtirol",1560,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Angerkopf","Nordtirol",2229,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bachofenspitze Hintere","Nordtirol",2663,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bachofenspitze Vordere","Nordtirol",2663,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bäralplkopf","Nordtirol",2323,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bärenkopf Oberer","Nordtirol",2120,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bärenkopf Unterer","Nordtirol",1938,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Barthspitze","Nordtirol",2454,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bettelwurf Kleiner","Nordtirol",2649,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bettelwurf Großer","Nordtirol",2725,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Birkkarspitze","Nordtirol",2749,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochgleirsch","Nordtirol",2492,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochglück","Nordtirol",2572,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochnissl","Nordtirol",2547,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Jägerkarlspitze","Nordtirol",2470,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Jägerkarspitze Nördliche","Nordtirol",2595,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Jägerkarspitze Mittlere","Nordtirol",2604,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Jägerkarspitze Südliche","Nordtirol",2579,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaltwasserkarspitze","Nordtirol",2733,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaminspitze Westliche","Nordtirol",2445,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaminspitze Mittlere","Nordtirol",2435,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaminspitze Östliche","Nordtirol",2432,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Karwendelspitze Westliche","Nordtirol",2385,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Karwendelspitze Östliche","Nordtirol",2537,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaskarspitze","Nordtirol",2580,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Katzenkopf Großer","Nordtirol",2530,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Katzenkopf Kleiner","Nordtirol",2362,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kuhljochspitze","Nordtirol",2293,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Roßlochspitze","Nordtirol",2538,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochwanner","Nordtirol",2456,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Abendstein","Nordtirol",1596,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ameiskogel","Nordtirol",1518,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Aschauhörndl","Nordtirol",1282,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ascherjoch","Nordtirol",1558,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bärenjoch","Nordtirol",1813,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gamswandspitze","Nordtirol",1937,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gamsspitzl","Nordtirol",1908,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Grundberg","Nordtirol",1426,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Häuserer Kopf","Nordtirol",1636,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Heechenbergjoch","Nordtirol",1920,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Heechenbergköpfe","Nordtirol",1820,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Heidachstellwand","Nordtirol",2192,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Jochkopf","Nordtirol",1409,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Roßköpfl","Nordtirol",2025,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Roßstand","Nordtirol",1267,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Sattelkopf","Nordtirol",1418,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zwölferkopf","Nordtirol",1513,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ackerlspitze","Nordtirol",2331,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bauernpredigtstuhl","Nordtirol",2119,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Beichtstuhl","Nordtirol",1754,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Friedrichsturm","Nordtirol",2160,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Greiderer Kogel","Nordtirol",999,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Heimköpfl","Nordtirol",1450,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Tuxeck","Nordtirol",2225,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zettenkaiser","Nordtirol",1968,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zettenkaiserkopf","Nordtirol",1609,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zwölferkogel","Nordtirol",1912,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kaisergebirge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Barbarahorn","Nordtirol",2058,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bischof","Nordtirol",2285,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Geiselhorn Östliches","Nordtirol",2297,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Geiselhorn Westliches","Nordtirol",2291,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hinterhorn Großes","Nordtirol",2506,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hinterhorn Kleines","Nordtirol",2369,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hirschbadkopf","Nordtirol",1900,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochsäul","Nordtirol",1757,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ulrichshorn","Nordtirol",2030,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Wirtshörndl","Nordtirol",1870,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Wurzköpfe","Nordtirol",1691,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zwölferhörndl","Nordtirol",2105,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Almkogel","Nordtirol",2419,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Alplköpfl","Nordtirol",2141,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Arbeserkogel","Nordtirol",2026,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Arbiskkopf","Nordtirol",2133,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bendelstein","Nordtirol",2436,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gamsstein Kleiner","Nordtirol",1924,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gamsstein Großer","Nordtirol",2142,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gerent Berg","Nordtirol",1934,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Graukopf","Nordtirol",2320,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Grünbergspitze","Nordtirol",2790,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hippoldspitze","Nordtirol",2643,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kalkwandspitze","Nordtirol",2824,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kuhmöser","Nordtirol",2264,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Neunerspitze","Nordtirol",2285,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Sandegg","Nordtirol",2360,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Überfallgründl","Nordtirol",2302,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ahornspitze","Nordtirol",2976,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ameiskopf","Nordtirol",2551,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ankenkopf","Nordtirol",2701,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Arbiskogel","Nordtirol",2049,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Brandberger Kolm","Nordtirol",2701,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bibergspitze","Nordtirol",2847,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Friderich","Nordtirol",2634,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Freikopf","Nordtirol",2250,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Grundschartner","Nordtirol",3064,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochfeiler","Nordtirol",3510,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochsteller","Nordtirol",3097,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaserer Großer","Nordtirol",3266,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kaserer Kleiner","Nordtirol",3090,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kasselerspitze","Nordtirol",2957,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Löffler Großer","Nordtirol",3376,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Löffler Kleiner","Nordtirol",3224,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Turnerkamp","Nordtirol",3418,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Wollbachspitze","Nordtirol",3210,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zillerkopf","Nordtirol",2997,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Zsigmondyspitze","Nordtirol",3087,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Astenberg","Nordtirol",1267,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Aukogel","Nordtirol",1129,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bärenbadkogel","Nordtirol",1881,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Beil Großes","Nordtirol",2309,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Beil Kleines","Nordtirol",2196,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bernkogel","Nordtirol",1740,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Bischof","Nordtirol",2127,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Geißstein","Nordtirol",2363,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gern","Nordtirol",1850,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gerstinger Joch","Nordtirol",2037,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Grünkopf","Nordtirol",1964,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochkogel","Nordtirol",1066,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Hochkopf","Nordtirol",2019,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Karspitze","Nordtirol",2264,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Karstein","Nordtirol",1922,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kastelstein","Nordtirol",1931,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Niederjochkogel","Nordtirol",2145,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Wildseeloder","Nordtirol",2117,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Wurzhöhe","Nordtirol",1739,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dreizinkenspitze","Nordtirol",2602,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dristkopf","Nordtirol",2005,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kuhljochturm","Nordtirol",2130,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kumpfkarspitze","Nordtirol",2393,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kumpfkarturm","Nordtirol",2330,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Falscher Kumpfkarturm","Nordtirol",2350,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Larchetkarspitze","Nordtirol",2541,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Moserkarspitze","Nordtirol",2534,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Neunerkarkopf","Nordtirol",1987,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Niederbrandjoch","Nordtirol",2181,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Niedernissl","Nordtirol",2067,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Niedernissltürme","Nordtirol",2383,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ödkarspitze (Westliche)","Nordtirol",2711,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ödkarspitze (Mittlere)","Nordtirol",2743,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ödkarspitze (Östliche)","Nordtirol",2739,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Sattelspitze (Westliche)","Nordtirol",2370,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Sattelspitze (Östliche)","Nordtirol",2371,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Sauissköpfl","Nordtirol",1936,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafreiter","Nordtirol",2102,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Larchkogel","Nordtirol",1688,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Larchköpfl","Nordtirol",1418,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Karwendel","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kräulspitze (Südliche)","Nordtirol",3289,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kräulspitze (Mittlere)","Nordtirol",3302,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kräulspitze (Nördliche)","Nordtirol",3292,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kuhwachter","Nordtirol",2762,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Nederjoch","Nordtirol",2142,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Nederkogel","Nordtirol",2755,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Plenderlesseekopf","Nordtirol",2590,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Pockkogel","Nordtirol",2807,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schaflegerkogel","Nordtirol",2405,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafmarebenkogel","Nordtirol",2651,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafnock","Nordtirol",3110,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafspitze","Nordtirol",2661,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Stubaier Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kraxentrager","Nordtirol",2423,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Larchkopf","Nordtirol",1375,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Nederjoch","Nordtirol",2173,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Greiner (Großer)","Nordtirol",3199,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Greiner (Kleiner)","Nordtirol",2958,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Greinermauer","Nordtirol",2885,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dristeneck","Nordtirol",2328,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dristner","Nordtirol",2765,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Zillertaler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dürnbergstein","Nordtirol",2204,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kreuzeck","Nordtirol",1783,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Niederhorn","Nordtirol",1866,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Möslalmkogel","Nordtirol",1104,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafsiedel","Nordtirol",2447,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Kitzbüheler Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Krenspitze","Nordtirol",1972,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Kreuzeinjoch","Nordtirol",1702,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Rofangebirge / Brandenberger Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Gedrechter","Nordtirol",2217,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dunkle Spitze","Nordtirol",2479,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Durrachjöchl","Nordtirol",2140,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Drisslkopf","Nordtirol",2068,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Dreispitzkopf","Nordtirol",2611,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ofner","Nordtirol",2628,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Poferer Jöchl","Nordtirol",2318,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Pluderlinge","Nordtirol",2778,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Largotz","Nordtirol",2214,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Morgenkogel","Nordtirol",2607,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Morgenköpfl","Nordtirol",2216,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Schafskopf","Nordtirol",2294,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Tuxer Alpen","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Geierkogel","Nordtirol",1753,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Kandidat aus dem Nordtiroler Gipfelverzeichnis; Routendaten nicht hinterlegt.","Loferer und Leoganger Steinberge","candidate","Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol",[{"label":"Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol","url":"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}],[]],
  ["Ankogel","Salzburg",3252,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gamskarkogel","Salzburg",2467,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Geißkarkopf","Salzburg",2385,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Graukogel","Salzburg",2492,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Höllwand","Salzburg",2287,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Silbereck","Salzburg",2810,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Ankogelgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hochkönig","Salzburg",2941,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Breithorn","Salzburg",2504,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Floßkogel","Salzburg",2437,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großer Hundstod","Salzburg",2593,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großes Teufelshorn","Salzburg",2362,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hocheisspitze","Salzburg",2532,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hoher Göll","Salzburg",2522,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Schneibstein","Salzburg",2275,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Selbhorn","Salzburg",2642,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Stadelhorn","Salzburg",2286,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Berchtesgadener Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Breitebenkopf","Salzburg",2236,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großes Wiesbachhorn","Salzburg",3564,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gamskrägen","Salzburg",2362,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hirschkopf","Salzburg",2252,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hohe Arche","Salzburg",2453,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hohe Riffl","Salzburg",3338,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hoher Tenn","Salzburg",3368,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Imbachhorn","Salzburg",2470,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Kitzsteinhorn","Salzburg",3203,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Schwarzkopf","Salzburg",2765,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Glanzgschirr","Salzburg",2653,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Granatspitzgruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Edlenkopf","Salzburg",2923,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Grubereck","Salzburg",2167,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Kramkogel","Salzburg",2454,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Kalkbretterkopf","Salzburg",2412,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Silberpfennig","Salzburg",2600,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Stubnerkogel","Salzburg",2246,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Türchlwand","Salzburg",2577,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Vorderer Geißlkopf","Salzburg",2974,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Goldberggruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gamskogel","Salzburg",2206,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großer Asitz","Salzburg",1914,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Königsleitenspitze","Salzburg",2315,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Mardeckkopf","Salzburg",1817,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Reichkendlkopf","Salzburg",1942,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Resterhöhe","Salzburg",1894,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Schmittenhöhe","Salzburg",1965,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Spielberghorn","Salzburg",2044,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Staffkogel","Salzburg",2115,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Wildkogel","Salzburg",2224,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Birnhorn","Salzburg",2634,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Loferer und Leoganger Steinberge","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großes Ochsenhorn","Salzburg",2513,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Loferer und Leoganger Steinberge","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großes Rothorn","Salzburg",2408,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Loferer und Leoganger Steinberge","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Balonspitze","Salzburg",2485,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gamsleitenspitze","Salzburg",2359,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gödernierkarkopf","Salzburg",2595,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Grießenkareck","Salzburg",1991,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großer Lanschütz","Salzburg",2347,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großer Pleißingkeil","Salzburg",2501,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Kraxenkogel","Salzburg",2436,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Mosermandl","Salzburg",2680,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Saukarkopf","Salzburg",2043,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Sonntagskogel","Salzburg",1849,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Steinfeldspitze","Salzburg",2344,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Vorderes Labeneck","Salzburg",1832,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Weißeck","Salzburg",2711,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Weißeneck","Salzburg",2563,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Weißgrubenkopf","Salzburg",2369,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Zickenberghöhe","Salzburg",2064,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Radstädter Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Blümeck","Salzburg",1695,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gerzkopf","Salzburg",1728,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hahneckkogel","Salzburg",1857,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hundstein","Salzburg",2117,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hochglocker","Salzburg",1590,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hochgründeck","Salzburg",1827,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Roßbrand","Salzburg",1770,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Schneebergkreuz","Salzburg",1938,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Schwalbenwand","Salzburg",2011,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Salzburger Schieferalpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Deichselspitze","Salzburg",2684,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Fanninghöhe","Salzburg",2115,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gensgitsch","Salzburg",2274,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Großes Gurpitscheck","Salzburg",2526,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Gstoder","Salzburg",2140,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hinterer Fager","Salzburg",1967,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Lesshöhe","Salzburg",2490,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hochgolling","Salzburg",2862,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Lasaberg","Salzburg",1935,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Preber","Salzburg",2740,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Seekarspitze","Salzburg",2350,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Steirische Kalkspitze","Salzburg",2459,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Koners","Salzburg",2048,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Waldhorn","Salzburg",2702,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Wengerkopf","Salzburg",1797,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Schladminger Tauern","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Elferkogel","Salzburg",2182,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Heuschartenkopf","Salzburg",2498,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hohe Fürleg","Salzburg",3243,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Hütteltalkopf","Salzburg",2962,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Pihapper","Salzburg",2513,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Tauernkogel","Salzburg",2988,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Plattenkogel","Salzburg",2039,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Richterspitze","Salzburg",3052,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Wildkarspitze","Salzburg",3073,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus einer Salzburger Gipfelübersicht. Die genaue Lage auf Salzburger Landesgebiet und die Abgrenzung zum vereinbarten Arbeitsbereich sind noch zu prüfen. Keine geprüften Routendaten hinterlegt.","Zillertaler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Westliche Simonyspitze","Salzburg",3475,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Kleinvenediger","Salzburg",3468,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Östliche Simonyspitze","Salzburg",3441,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Venedigergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Eiskögel","Salzburg",3422,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Klockerin","Salzburg",3422,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Hinterer Bratschenkof","Salzburg",3413,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Vorderer Bratschenkof","Salzburg",3401,null,null,null,"Nicht verfügbar","Nicht verfügbar","Name und Seehöhe durch die Landesstatistik Salzburg bestätigt. Die genaue Gipfel-/Grenzlage sowie eine mögliche regionale Überschneidung bleiben vor endgültiger Freigabe zu prüfen. Keine geprüften Routendaten hinterlegt.","Glocknergruppe","candidate","Land Salzburg – Statistisches Handbuch 2025, SAGIS",[{"label":"Land Salzburg – Statistisches Handbuch 2025, SAGIS","url":"https://www.salzburg.gv.at/fileadmin/Dateien/Statistik/Handbuch/statistik-handbuch_2025.pdf"}],[]],
  ["Hochkogel","Salzburg",2249,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat aus der Salzburger Gipfelübersicht. Gleichnamiger Eintrag in Nordtirol hat eine deutlich andere Höhe; eigenständiger Gipfel wird gesondert geführt, genaue Lage noch zu prüfen.","Kitzbüheler Alpen","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
  ["Keeskogel","Salzburg",3291,null,null,null,"Nicht verfügbar","Nicht verfügbar","Vorläufiger Gipfelkandidat der Venedigergruppe. Gleichnamiger Keeskogel in Oberkärnten gehört zur Ankogelgruppe und ist ein anderer Gipfel; genaue Salzburger Lage noch zu prüfen.","Venedigergruppe","candidate","Alpenspinner – Berge und Hütten Salzburg",[{"label":"Alpenspinner – Berge und Hütten Salzburg","url":"https://alpenspinner.at/berge-und-huetten-salzburg/"}],[]],
];

if(records.some(function(r){return !Array.isArray(r)||typeof r[0]!=="string";})) throw new Error("Gipfelfinder-Datenfehler: Ungültiger Datensatz in records.");

function setCandidate(i,status,group,note,label,url,routes){var r=records[i];r[9]=group;r[8]=note;r[10]=status;r[11]=label;r[12]=url?[{label:label,url:url}]:[];r[13]=routes||[];}
function cv(name,h,o){var r=records.find(function(x,i){return i>=207&&x[0]===name&&(h==null||x[2]===h||x[2]==null);});if(!r)return false;["height","region","group","status","note","label","url","routes"].forEach(function(k){if(o[k]!==undefined){var ix={height:2,region:1,group:9,status:10,note:8,label:11,url:12,routes:13}[k];r[ix]=k==="url"?(o[k]?[{label:o.label||"Quellenprüfung",url:o[k]}]:[]):o[k];}});return true;}
var DEF="https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf",GL="https://www.gipfelkraxler.at/bergwelt-villgrater-berge",LM="https://www.dolomitenstrasse.at/wp-content/uploads/2016/10/Wanderkarte-Tristach.pdf",KH="https://www.deine-berge.de/Gebirge/66/Karnischer-Hauptkamm",OT="https://www.osttirol.com/aktiv-outdoor/wandern/wanderwege",T3="https://3000er-osttirol.at/venedigergruppe/gipfeltouren";
for(var i=207;i<=211;i++)setCandidate(i,"verified","Venedigergruppe","Gipfel und Höhe im Osttiroler 3000er-Verzeichnis bestätigt.","3000er in Osttirol",T3,[]);
for(var i=212;i<=397;i++)setCandidate(i,"verified","Villgratner Berge / Deferegger Alpen","Gipfel im Gebietsführer Poleschinski (2016) und in der Gipfelliste Villgratner Berge nachgewiesen; standardisierte Tourenkennwerte nur bei expliziter Quelle ergänzt.","Poleschinski · Gipfelkraxler",DEF,[]);
for(var i=398;i<=412;i++)setCandidate(i,"pending","Lienzer Dolomiten","Kandidat: Gipfelname, Höhe und Sommeranstieg noch nicht vollständig abgeglichen.","Lienzer Dolomiten – Kartenquellen",LM,[]);
for(var i=413;i<=432;i++)setCandidate(i,"pending","Karnischer Hauptkamm","Kandidat: Grenzlage, Gipfelidentität und Höhe getrennt prüfen.","Karnischer Hauptkamm – Gipfelverzeichnis",KH,[]);
for(var i=433;i<=453;i++)setCandidate(i,"pending","Weitere Osttiroler Gebiete","Kandidat: Gipfelidentität, Höhe und Sommerroute nur bei eindeutigem Karten-/Tourenbeleg bestätigen.","Osttirol Tourismus",OT,[]);
setCandidate(454,"pending","Oberkärnten","Schatzbichl bleibt vom Objekt Irschener Alm getrennt; eigenständiger Gipfelstatus nicht belegt.","Unklarheitenliste – Schatzbichl",null,[]);
setCandidate(455,"pending","Oberkärnten","Querlstein wird nicht mit Hochweißstein gleichgesetzt; Gipfelidentität und Höhe offen.","Unklarheitenliste – Querlstein",null,[]);
var route=function(name,start,distance,ascent,total,up,down,difficulty,type,description,source,url,descent){return [{name:name,start:start,distance:distance,ascent:ascent,descent:descent,total:total,up:up,down:down,difficulty:difficulty,type:type,description:description,source:source,url:url}];};
var O=[
["Nöckl",null,{status:"verified",height:2639,note:"Gipfel und 2.639 m bestätigt; 2.612 m gehört zur Kärlsspitze.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Gschritt",null,{status:"verified",height:2751,note:"Quellenwerte 2.750/2.751 m; 2.751 m als oberer Quellenwert.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Kaschas Wand/Waschstein",null,{status:"pending",height:null,note:"2.717/2.753 m; Kaschas Wand und Waschstein nicht als Synonyme zusammengeführt.",label:"Poleschinski – Gebietsführer",url:DEF}],
["Kreuzkuppe/Punkt",2806,{status:"pending",height:null,note:"Punkt 2.806 m; eigenständiger Gipfelstatus und Name nicht gesichert.",label:"Poleschinski – Gebietsführer",url:DEF}],
["Schneideck Punkt",2766,{status:"excluded",note:"Unbenannter Höhenpunkt P. 2.766 m; kein eigenständiger Gipfel bestätigt.",label:"Poleschinski – Gebietsführer",url:DEF}],
["Schneideck Punkt (2.723 m · Kandidat)",2723,{status:"excluded",note:"Unbenannter Höhenpunkt P. 2.723 m; kein eigenständiger Gipfel bestätigt.",label:"Poleschinski – Gebietsführer",url:DEF}],
["Flecken/Mosesgipfel",2400,{status:"pending",height:null,note:"Unterschiedliche Höhen/Bezeichnungen; nicht ohne Identitätsprüfung zusammenführen.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Schlattenkofel",2650,{status:"pending",height:null,note:"Schlaitner Kofel 2.650 m belegt; Identität/Schreibweise nicht gesichert.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Steinrast/Kühegg",2253,{status:"pending",height:null,note:"Zusammengesetzter Eintrag; zwei Geländepunkte oder Namensvarianten nicht getrennt.",label:"Gebietsführer",url:DEF}],
["Richterpfarrer/Gerichtshals",2239,{status:"pending",height:null,note:"Zusammengesetzter Name; Gipfelidentität und Höhenzuordnung offen.",label:"Gebietsführer",url:DEF}],
["Rötelspitz",2738,{status:"verified",height:2735,note:"Höhe auf 2.735 m korrigiert; Gebietsführer und Gipfelkraxler führen diesen Wert.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Rosserspitze",2470,{status:"verified",height:2480,note:"Höhe auf 2.480 m korrigiert (Gipfelkraxler).",label:"Gipfelkraxler",url:GL}],
["Rotlahner",2735,{status:"verified",height:2743,note:"Höhe auf 2.743 m korrigiert (Gipfelkraxler).",label:"Gipfelkraxler",url:GL}],
["Schönbergspitze",2638,{status:"verified",height:2640,note:"Quellenabweichung 2.638/2.640 m; 2.640 m als oberer Quellenwert.",label:"Poleschinski · Gipfelkraxler",url:DEF}],
["Thuln Kogel",2553,{status:"verified",height:2552,note:"Als Tullenkogel/Thulnkogel mit 2.552 m belegt.",label:"Gipfelkraxler",url:GL}],
["Innerrodelgungge",2730,{status:"verified",height:2729,note:"Höhe auf 2.729 m korrigiert (Gipfelkraxler).",label:"Gipfelkraxler",url:GL}],
["Ogasil",3032,{status:"verified",height:3032,group:"Venedigergruppe",note:"3.032 m bestätigt; Sommeranstieg ab Ströden über Umbalfälle, Hochkarscharte und Nordgrat; oberhalb der Scharte weglos.",label:"3000er Osttirol – Ogasil",url:"https://3000er-osttirol.at/venedigergruppe-touren/ogasil",routes:route("Ströden – Umbalfälle – Hochkarscharte – Nordgrat – Ogasil","Parkplatz Ströden",22,1630,540,300,220,"Mittel","Hochalpine Sommer-Gipfeltour, teilweise weglos","22 km, 1.630 hm, 9 h; oberhalb der Hochkarscharte weglos.","3000er in Osttirol","https://3000er-osttirol.at/venedigergruppe-touren/ogasil")}],
["Weißspitze",3300,{status:"verified",height:3300,group:"Venedigergruppe",note:"3.300 m bestätigt; Sommeranstieg ab Bodenalm über Wallhorntörl und Gipfelpfad dokumentiert.",label:"3000er Osttirol – Weißspitze",url:"https://3000er-osttirol.at/venedigergruppe-touren/weissspitze",routes:route("Bodenalm – Eisseehütte – Wallhorntörl – Weißspitze","Parkplatz Bodenalm",21.2,1600,440,220,165,"Leicht (hoch-alpin)","Sommer-Gipfeltour / Rundtour","21,2 km, 1.600 hm, 7:20 h; Gipfelpfad ab Wallhorntörl unmarkiert.","3000er in Osttirol","https://3000er-osttirol.at/venedigergruppe-touren/weissspitze")}],
["Hohes Kreuz",3159,{status:"verified",height:3159,group:"Venedigergruppe",note:"3.159 m bestätigt; Sommeranstieg ab Ströden über Clarahütte und Ostgrat. Nicht mit Hohes Kreuz 2.746 m zusammenführen.",label:"3000er Osttirol – Hohes Kreuz",url:"https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz",routes:route("Ströden – Clarahütte – Ostgrat – Hohes Kreuz","Parkplatz Ströden",20.6,1760,585,315,260,"Mittel","Hochalpine Sommer-Gipfeltour","20,6 km, 1.760 hm, 9:45 h; abschnittsweise spärliche Markierung.","3000er in Osttirol","https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz")}],
["Kreuzkofel",2694,{status:"verified",height:2694,group:"Lienzer Dolomiten",note:"Gipfel und 2.694 m durch Gebietsübersicht bestätigt.",label:"Pustertal.org – Lienzer Dolomiten",url:"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/lienzer-dolomiten/"}],
["Hochstadel",2681,{status:"verified",height:2681,group:"Lienzer Dolomiten",note:"Gipfel 2.681 m bestätigt; Tourenkennwert nennt 2.660 m, Text nennt 2.681 m.",label:"Osttirol Tourismus – Hochstadel",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/hochstadel-ueber-den-rudnigweg",routes:route("Hochstadel Schutzhütte – Rudnigweg – Hochstadel","Hochstadel Schutzhütte",6.2,880,300,180,120,"Schwer","Sommer-Gipfeltour","6,2 km, 880 hm, 5 h; Kennwertfeld 2.660 m, Text Gipfel 2.681 m.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/wandern/detail/hochstadel-ueber-den-rudnigweg")}],
["Laserzwand",2614,{status:"verified",height:2614,group:"Lienzer Dolomiten",note:"Gipfel und 2.614 m durch Wanderkarte und Gebietsübersicht bestätigt.",label:"Wanderkarte Tristach",url:LM}],
["Kleine Laserzwand",2568,{status:"verified",height:2568,group:"Lienzer Dolomiten",note:"Gipfel und 2.568 m durch Gebiets- und Tourenverzeichnisse bestätigt.",label:"Lienzer-Dolomiten-Gebietsquellen",url:LM}],
["Große Gamswiesenspitze",2486,{status:"verified",height:2487,group:"Lienzer Dolomiten",note:"Kartenwerte 2.486/2.487 m; 2.487 m als oberer Kartenwert.",label:"Osttirol-Karte Hoch & Heilig",url:"https://www.osttirol.com/fileadmin/userdaten/pdf/Faltkarte_Hoch_und_Heilig.pdf"}],
["Kleine Gamswiesenspitze",null,{status:"verified",height:2454,group:"Lienzer Dolomiten",note:"Gipfel 2.454 m bestätigt; Kletterrouten dokumentiert, keine markierte Sommer-Wanderroute behauptet.",label:"Osttirol Tourismus · Wanderkarte Tristach",url:LM}],
["Großer Laserzkopf",2718,{status:"verified",height:2719,group:"Lienzer Dolomiten",note:"Kartenwerte 2.718/2.719 m; 2.719 m als oberer Kartenwert.",label:"Wanderkarte Tristach",url:LM}],
["Kleine Sandspitze",null,{status:"verified",height:2662,group:"Lienzer Dolomiten",note:"Gipfel und 2.662 m durch Wanderkarte bestätigt.",label:"Wanderkarte Tristach",url:LM}],
["Keilspitze",null,{status:"verified",height:2739,group:"Lienzer Dolomiten",note:"Gipfel und 2.739 m durch Wanderkarte bestätigt.",label:"Wanderkarte Tristach",url:LM}],
["Bloßkofel",null,{status:"verified",height:2400,group:"Lienzer Dolomiten",note:"Quellenwerte 2.399/2.400 m; 2.400 m als oberer Wert.",label:"Wanderkarte Tristach · Pustertal.org",url:LM}],
["Adlerwand",null,{status:"verified",height:2389,group:"Lienzer Dolomiten",note:"Gipfel und 2.389 m durch Wanderkarte bestätigt.",label:"Wanderkarte Tristach",url:LM}],
["Gamsköpfe",null,{status:"verified",height:2696,group:"Lienzer Dolomiten",note:"Kartenwerte 2.695/2.696 m; 2.696 m als oberer Wert.",label:"Wanderkarte Tristach",url:LM}],
["Simonskopf",null,{status:"verified",height:2687,group:"Lienzer Dolomiten",note:"Gipfel und 2.687 m in Gipfelliste bestätigt.",label:"Peakflow – Gipfelübersicht Lienz",url:"https://www.peak-flow.app/lienz.html"}],
["Seekofel",null,{status:"pending",height:null,group:"Lienzer Dolomiten",note:"Prüffall: genaue Identität und Höhe des Kandidateneintrags nicht eindeutig zugeordnet.",label:"Lienzer-Dolomiten-Gebietsquellen",url:LM}],
["Kühbodentörlspitze",null,{status:"pending",height:null,group:"Lienzer Dolomiten",note:"Kühbodenspitze 2.702 m belegt; Gleichsetzung mit Kühbodentörlspitze nicht nachgewiesen.",label:"Osttirol-Karte Hoch & Heilig",url:"https://www.osttirol.com/fileadmin/userdaten/pdf/Faltkarte_Hoch_und_Heilig.pdf"}],
["Große Kinigat",2689,{status:"verified",height:2689,group:"Karnischer Hauptkamm",note:"Gipfel 2.689 m bestätigt; offizielle Sommer-Gipfeltour ab Rauchenbach.",label:"Osttirol Tourismus – Große Kinigat",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/grosse-kinigat-2689-m",routes:route("Rauchenbach – Erschbaumertal – Hintersattel – Filmoorsattel – Große Kinigat","Parkplatz Rauchenbach/Kartitsch",8.5,1250,420,240,180,"Schwer","Sommer-Gipfeltour","8,5 km, 1.250 hm, 4 h Aufstieg, 3 h Abstieg; versicherte Passage zum Gipfel.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/wandern/detail/grosse-kinigat-2689-m",80)}],
["Kleine Kinigat",null,{status:"verified",height:2675,group:"Karnischer Hauptkamm",note:"Gipfel und 2.675 m im Gipfelverzeichnis bestätigt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Porze",2589,{status:"verified",height:2589,group:"Karnischer Hauptkamm",note:"Gipfel und 2.589 m bestätigt; Sommerzugänge über Porzehütte und Karnischen Höhenweg.",label:"Karnischer Hauptkamm – Gipfelverzeichnis",url:KH}],
["Pfannspitze (2.678 m · Kandidat)",2678,{status:"verified",height:2678,group:"Karnischer Hauptkamm",note:"Gipfel und 2.678 m als Pfannspitze/Cima Vanscuro bestätigt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Hohe Warte",null,{status:"verified",height:2780,region:"Oberkärnten",group:"Karnischer Hauptkamm",note:"2.780 m bestätigt; Grenzgipfel Kärnten/Friaul, in der App Oberkärnten zugeordnet, nicht Osttirol.",label:"Pustertal.org · Deine Berge",url:"https://www.pustertal.org/de/highlights/natur-landschaft/gebirge/karnischer-hauptkamm/"}],
["Monte Peralba",null,{status:"excluded",height:2694,group:"Karnischer Hauptkamm",note:"Nicht als Osttiroler Gipfel freigegeben: Monte Peralba liegt auf italienischer Seite. Hochweißstein als mögliche Alternativbezeichnung dokumentiert, nicht zusammengeführt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Hochweißstein",2693,{status:"excluded",height:2694,group:"Karnischer Hauptkamm",note:"Nicht als Osttiroler Gipfel freigegeben: Hochweißstein/Monte Peralba ist Grenz-/Italien-Kontext; nicht mit Querlstein gleichsetzen.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Hochgrubengipfel",2537,{status:"verified",height:2538,group:"Karnischer Hauptkamm",note:"Gipfel bestätigt; Quelle führt Hochgruben mit 2.538 m.",label:"Deine Berge · Dolomiti Superski",url:"https://www.dolomitisuperski.com/de/outdoor~Bergtour-Karnischer-Hohenweg_17276360~"}],
["Hornischeck/Hornischegg",2550,{status:"verified",height:2550,group:"Karnischer Hauptkamm",note:"Schreibvarianten Hornischeck/Hornischegg, Höhe 2.550 m.",label:"Deine Berge · Dolomiti Superski",url:KH}],
["Hollbrucker Spitze",2581,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Quellen nennen 2.580/2.581 m und 2.597 m; Höhe bleibt offen.",label:"Deine Berge · Dolomiti Superski",url:KH}],
["Hollbrucker Eck",2573,{status:"verified",height:2573,group:"Karnischer Hauptkamm",note:"Hollbrucker Egg 2.573 m belegt; Kandidatenname als Schreibvariante erhalten.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Demut/Demutspitze",2592,{status:"verified",height:2592,group:"Karnischer Hauptkamm",note:"Gipfel und 2.592 m durch Karnischen Höhenweg bestätigt.",label:"Dolomiti Superski · Deine Berge",url:"https://www.dolomitisuperski.com/de/outdoor~Bergtour-Karnischer-Hohenweg_17276360~"}],
["Eisenreich",2665,{status:"verified",height:2665,group:"Karnischer Hauptkamm",note:"Gipfel und 2.665 m bestätigt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Hochspitz",null,{status:"verified",height:2583,group:"Karnischer Hauptkamm",note:"Gipfel und 2.583 m bestätigt; Grenzlage Österreich/Italien vermerkt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Heimkehrerkreuz",null,{status:"excluded",height:2373,group:"Karnischer Hauptkamm",note:"Als Sonstiges/Erinnerungspunkt klassifiziert, nicht als Berg/Gipfel.",label:"Deine Berge – POI-Klassifikation",url:"https://www.deine-berge.de/POIs/Filter/Staat-1-Oesterreich%2BGebirge-66-Karnischer-Hauptkamm%2BRegion-3-Tirol"}],
["Helmgipfel",2433,{status:"verified",height:2433,group:"Karnischer Hauptkamm",note:"Helmgipfel wird als Helm (2.433 m) geführt.",label:"Deine Berge – Karnischer Hauptkamm",url:KH}],
["Filmoorhöhe",2457,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Höhenpunkt 2.457 m belegt; eigenständiger Gipfelstatus gegenüber Sattel-/Geländebezeichnung offen.",label:"Karnischer Hauptkamm – Kartenabgleich",url:KH}],
["Königswand",null,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Wand-/Gratname bei Großer Kinigat; eigenständiger Gipfelname und Höhe nicht belegt.",label:"Karnischer Hauptkamm – Kartenabgleich",url:KH}],
["Große Grakofel",null,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Gipfelidentität und Höhe nicht eindeutig bestätigt.",label:"Karnischer Hauptkamm – Kartenabgleich",url:KH}],
["Obstanser Sattelkopf",null,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Lagebezeichnung am Obstanser Sattel; eigenständiger Gipfelstatus und Höhe nicht belegt.",label:"Karnischer Hauptkamm – Kartenabgleich",url:KH}],
["Figerhorn",2744,{status:"verified",height:2744,group:"Glocknergruppe",note:"Gipfel und 2.744 m bestätigt; offizielle Sommer-Gipfeltour ab Glocknerwinkel.",label:"Osttirol Tourismus – Figerhorn",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-figerhorn",routes:route("Glocknerwinkel – Wendelin-Weingartner-Weg – Figerhorn","Parkplatz Glocknerwinkel",6.64,810,360,180,180,"Schwer","Sommer-Gipfeltour","6,64 km, 810 hm, je 3 h Auf-/Abstieg.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-figerhorn",810)}],
["Dorfberg",2115,{status:"verified",height:2115,group:"Karnischer Hauptkamm",note:"Gipfel und 2.115 m bestätigt; offizielle Sommer-Rundtour ab St. Oswald.",label:"Osttirol Tourismus – Dorfberg",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-dorfberg",routes:route("St. Oswald – Ochsenwiesen – Dorfberg – Grenzland-Wanderweg","Parkplatz St. Oswald",17.6,770,330,180,150,"Mittel","Sommer-Rundtour","17,6 km, 770 hm, 5:30 h.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-dorfberg",770)}],
["Eggenkofel",2591,{status:"verified",height:2591,group:"Karnischer Hauptkamm",note:"Hauptgipfel und 2.591 m bestätigt; Sommeranstieg ab Untertilliach über Kircher Almen und Hals.",label:"Osttirol Tourismus – Eggenkofel",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/eggenkofel-hauptgipfel",routes:route("Untertilliach – Kircher Almen – Hals – Eggenkofel","Alte Pfarrkirche Untertilliach/Kirchberg",5.8,1040,null,240,null,"Schwer","Sommer-Gipfelanstieg","5,8 km, 1.040 hm, 4 h Aufstieg; keine Abstiegszeit angegeben.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/wandern/detail/eggenkofel-hauptgipfel")}],
["Kleiner Zunig",2442,{status:"verified",height:2442,group:"Lasörlinggruppe",note:"Gipfel und 2.442 m bestätigt; Sommer-Gipfeltour ab Guggenberg.",label:"Osttirol Tourismus – Kleiner Zunig",url:"https://www.osttirol.com/aktiv-outdoor/weitere-aktivitaeten/schneeschuhwandern/detail/wanderung-kleiner-zunig-2442m",routes:route("Guggenberg – Zunigalm – Zunigsee – Zunigtörl – Kleiner Zunig","Parkplatz Guggenberg",13.6,1300,390,225,165,"Mittel","Sommer-Gipfeltour","13,6 km, 1.300 hm, 6:30 h.","Osttirol Tourismus","https://www.osttirol.com/aktiv-outdoor/weitere-aktivitaeten/schneeschuhwandern/detail/wanderung-kleiner-zunig-2442m",1300)}],
["Stanzling",2716,{status:"verified",height:2716,group:"Lasörlinggruppe",note:"Gipfel 2.716 m bestätigt; Tourenseite nennt als höchsten Punkt 2.662 m, nicht als Gipfelhöhe übernommen.",label:"Osttirol Tourismus – Stanzling",url:"https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/wanderung-stanzling-2716m",routes:route("Pfisker-Höfe – Hofer Lacke – Stanzling","Pfisker-Höfe",6.5,1100,330,180,150,"Schwer","Sommer-Gipfeltour","6,5 km, 1.100 hm, 5:30 h; Tourenseite nennt Höchstpunkt 2.662 m, Titelhöhe 2.716 m.","Osttirol Tourismus","https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/wanderung-stanzling-2716m",1100)}],
["Gösleswand",2913,{status:"verified",height:2913,group:"Venedigergruppe",note:"Gipfel und 2.913 m bestätigt; offizielle Sommer-Gipfeltour ab St. Jakob i. D.",label:"Osttirol Tourismus – Gösleswand",url:"https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-goesleswand-2913m",routes:route("St. Jakob – Trojeralm – Reichenberger Hütte – Rote Lenke – Gösleswand","St. Jakob in Defereggen",25,1510,570,330,240,"Schwer","Sommer-Gipfeltour / Rundtour","25 km, 1.510 hm bergauf, 2.400 hm bergab, 9:30 h.","Osttirol Tourismus","https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-goesleswand-2913m",2400)}],
["Wetterkreuz",2229,{status:"verified",height:2229,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.229 m bestätigt; Osttirol Tourismus führt eine eigene Gipfeltour.",label:"Osttirol Tourismus – Wetterkreuz",url:OT}],
["Stronachkogel",1831,{status:"verified",height:1831,group:"Lienzer Talboden",note:"Gipfel und 1.831 m bestätigt. Offizielle Tour ist eine Skitour; eigenständiger Sommeranstieg nicht belegt.",label:"Osttirol Tourismus – Stronachkogel",url:OT}],
["Hutner",2885,{status:"verified",height:2885,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.885 m auf offizieller Karte der Skitourenregion Villgratental belegt; Sommerroute nicht separat verifiziert.",label:"Bergwelt Miteinander – Villgratental",url:"https://www.bergwelt-miteinander.at/fileadmin/userdaten/Lokale_Projekte/Villgraten/Winkeltal_srgb.pdf"}],
["Platt",2527,{status:"verified",height:2527,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.527 m auf offizieller Karte der Skitourenregion Villgratental belegt; Sommerroute nicht separat verifiziert.",label:"Bergwelt Miteinander – Villgratental",url:"https://www.bergwelt-miteinander.at/fileadmin/userdaten/Lokale_Projekte/Villgraten/Winkeltal_srgb.pdf"}],
["Sommerwand-Köpfl",2500,{status:"verified",height:2500,group:"Villgratner Berge / Deferegger Alpen",note:"Als Berg mit ca. 2.500 m in der Gipfelliste Villgratner Berge geführt; ca.-Angabe bleibt erhalten.",label:"Gipfelkraxler – Villgratner Berge",url:GL}],
["Rotegg",2796,{status:"verified",height:2796,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.796 m in der Gipfelliste Villgratner Berge bestätigt.",label:"Gipfelkraxler – Villgratner Berge",url:GL}],
["Rotes Kinkele",2763,{status:"verified",height:2763,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.763 m bestätigt; auch als Rotes Ginggele bezeichnet.",label:"Gipfelkraxler – Villgratner Berge",url:GL}],
["Innerrodelgungge",2730,{status:"verified",height:2729,note:"Höhe auf 2.729 m korrigiert (Gipfelkraxler).",label:"Gipfelkraxler – Villgratner Berge",url:GL}]
];
O.forEach(function(x){cv(x[0],x[1],x[2]);});

 // Gipfel-Grundbestand 0.8.84: bestätigte Gipfelhöhen; Sommer-Routenprüfung bewusst separat.
 cv("Lavanter Kolm",null,{status:"verified",height:1920,group:"Lienzer Dolomiten",note:"Gipfel und 1.920 m durch Osttirol Tourismus bestätigt. Sommerroute wird in einem späteren Arbeitsschritt separat dokumentiert.",label:"Osttirol Tourismus – Lavanter Kolm",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/lavanter-kolm"});
 cv("Rotenkogel",null,{status:"verified",height:2762,group:"Granatspitzgruppe",note:"Gipfel und 2.762 m durch Tirol Tourismus bestätigt. Sommerroute wird in einem späteren Arbeitsschritt separat dokumentiert.",label:"Tirol Tourismus – Rotenkogel",url:"https://www.tirol.at/aktivitaeten/sport/wandern/wandertouren/rotenkogel"});
 cv("Strasskopf",null,{status:"verified",height:2401,group:"Schobergruppe",note:"Gipfel und 2.401 m durch Osttirol Tourismus bestätigt. Sommerroute wird in einem späteren Arbeitsschritt separat dokumentiert.",label:"Osttirol Tourismus – Strasskopf",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/von-der-roaneralm-zum-strasskopf-2401-m"});
 cv("Steinrastl",null,{status:"verified",height:2184,group:"Villgratner Berge / Deferegger Alpen",note:"Gipfel und 2.184 m durch Osttirol Tourismus bestätigt. Sommerroute wird in einem späteren Arbeitsschritt separat dokumentiert.",label:"Osttirol Tourismus – Steinrastl",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/steinrastl-2184-m"});

cv("Innerredlgungge",null,{status:"verified",height:2729,note:"Gipfel bestätigt; Höhe 2.729 m laut Gipfelkraxler. Gebietsführer führt keine Höhe.",label:"Gipfelkraxler – Villgratner Berge",url:GL});
var lepples=records.find(function(r,i){return i>51&&r[0]==="Großer Leppleskofel";});if(lepples){lepples[2]=2811;lepples[9]="Villgratner Berge / Deferegger Alpen";lepples[10]="verified";lepples[8]="Gipfelhöhe 2.811 m bestätigt durch Gebietsführer, Alpenverein und Osttiroler Skitourenquelle. Die Osttirol-Wanderseite mit 2.881 m ist ein offensichtlicher Schreibfehler; die separate Tourenseite nennt 2.811 m als Zielhöhe.";lepples[11]="Poleschinski · Osttirol Tourismus · Alpenverein";lepples[12]=[{label:"Osttirol Tourismus – Skitour Großer Leppleskofel",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-vom-gr-leppleskofel-2812m-ins-leppetal"}];}

 // Osttirol-Abschluss: Gipfelnamen und Höhen bestätigt; Routenprüfung bleibt separat.
 cv("Kreuzkuppe/Punkt",2806,{status:"verified",height:2806,group:"Villgratner Berge / Deferegger Alpen",note:"P. 2.806 m wird im Poleschinski-Gebietsführer ausdrücklich als Kreuzkuppe benannt und als lohnender Aussichtsgipfel beschrieben; kein unbenannter Punkt.",label:"Poleschinski – Gebietsführer, S. 30 und Kartenübersicht",url:DEF});
 cv("Kaschas Wand/Waschstein",null,{status:"verified",height:2717,group:"Villgratner Berge / Deferegger Alpen",note:"Poleschinski führt Waschstein ausdrücklich als Synonym der Kaschaswand; Höhe 2.717 m. Die abweichenden 2.753 m werden diesem Gipfel nicht zugeordnet.",label:"Poleschinski – Gebietsführer, S. 14",url:DEF});
 cv("Richterpfarrer/Gerichtshals",2239,{status:"verified",height:2239,group:"Villgratner Berge / Deferegger Alpen",note:"Poleschinski bestätigt Gerichtshals als Namensvariante von Richterpfarrer und nennt 2.239 m.",label:"Poleschinski – Gebietsführer, S. 7 und 14",url:DEF});
 cv("Schlattenkofel",2650,{status:"verified",height:2650,group:"Villgratner Berge / Deferegger Alpen",note:"Als eigenständiger Gipfel mit 2.650 m im Gipfelregister des Poleschinski-Gebietsführers geführt.",label:"Poleschinski – Gebietsführer, Gipfelregister",url:DEF});
 cv("Steinrast/Kühegg",2253,{status:"verified",height:2253,group:"Villgratner Berge / Deferegger Alpen",note:"Osttirol Tourismus bestätigt Kühegg (2.253 m) ausdrücklich auch als Steinrast; ein gemeinsamer Gipfel, keine zwei Einträge.",label:"Osttirol Tourismus – Tessenberger Alm",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-tessenberger-alm-1950m"});
 cv("Flecken/Mosesgipfel",2400,{status:"verified",height:2401,group:"Villgratner Berge / Deferegger Alpen",note:"Poleschinski führt Flecken (Mosesgipfel) im Register mit 2.400 m; die Detailbeschreibung präzisiert 2.401 m. Der separate P. 2.552 m am Südgrat ist ein anderer Höhenpunkt und wird nicht mit diesem Gipfel zusammengeführt.",label:"Poleschinski – Gebietsführer, S. 65",url:DEF});
 cv("Seekofel",null,{status:"verified",height:2738,group:"Lienzer Dolomiten",note:"Als Seekofel (Lienzer Dolomiten) mit 2.738 m im Gipfelverzeichnis der Gailtaler/Lienzer Dolomiten geführt; nicht mit anderen Seekofeln verwechselt.",label:"Deine Berge – Gipfelverzeichnis Lienzer Dolomiten",url:"https://www.deine-berge.de/POIs/Filter/Kategorie-1-Berge-Gipfel%2BGebirge-65-Gailtaler-Alpen%2BMin_Hoehe-2500%2BMax_Hoehe-1500500"});
 cv("Filmoorhöhe",2457,{status:"verified",height:2457,group:"Karnischer Hauptkamm",note:"Als eigenständiger Gipfel der Karnischen Alpen mit 2.457 m im Alpenvereins-Hüttenführer und in der Gipfeldatenbank ausgewiesen.",label:"Alpenverein · Deine Berge – Filmoorhöhe",url:"https://www.deine-berge.de/POI/Berg-Gipfel/Italien-Oesterreich/Karnischer-Hauptkamm/Hoehe-2457m/34582/Filmoorhoehe.html"});
 cv("Hollbrucker Spitze",2581,{status:"verified",height:2580,group:"Karnischer Hauptkamm",note:"Die Hollbrucker Spitze ist mit 2.580 m ausgewiesen. 2.581 m gehört zum eigenständigen Hollbrucker Kreuz und wird nicht auf die Spitze übertragen.",label:"Deine Berge – Karnischer Hauptkamm, Tirol-Filter",url:"https://www.deine-berge.de/POIs/Filter/Staat-1-Oesterreich%2BGebirge-66-Karnischer-Hauptkamm%2BRegion-3-Tirol"});
 cv("Königswand",null,{status:"excluded",height:null,group:"Karnischer Hauptkamm",note:"In den offiziellen Tourenbeschreibungen als Wand/Felsbereich südlich der Großen Kinigat bezeichnet; kein eigenständiger Gipfel mit eigener Höhe belegt.",label:"Tirol Tourismus – Große Kinigat",url:"https://www.tirol.at/aktivitaeten/sport/wandern/wandertouren/grosse-kinigat"});
 cv("Speikboden",2660,{status:"verified",height:2653,group:"Lasörlinggruppe",note:"Die Gipfelhöhe beträgt 2.653 m. Die 2.660 m im Tourentitel sind nicht die Gipfelhöhe; der offizielle Tourendatensatz nennt 2.653 m als höchsten Punkt, weitere Gipfelverzeichnisse bestätigen 2.653 m.",label:"Osttirol Tourismus – Speikboden · Gipfelverzeichnis",url:"https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/defereggental/wandern"});
 cv("Blauspitze",2575,{status:"verified",height:2575,group:"Granatspitzgruppe",note:"Gipfel und 2.575 m durch die offizielle Osttiroler Gipfeltour bestätigt. Abweichende 2.588 m werden nicht als Gipfelhöhe übernommen.",label:"Osttirol Tourismus – Blauspitze",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-zur-blauspitze-2575-m"});
 cv("Fisell",2447,{status:"verified",height:2447,group:"Villgratner Berge / Deferegger Alpen",note:"Als Gipfel mit 2.447 m ausgewiesen; die Höhe ist zusätzlich auf der offiziellen Osttiroler Tourenkarte im Bereich Kalkstein beschriftet.",label:"Deine Berge – Fisell · Osttirol Tourenkarte",url:"https://www.deine-berge.de/POI/Berg-Gipfel/Italien-Oesterreich/Villgratner-Berge/Hoehe-2447m/46403/Fisell.html"});
 cv("Kühbodentörlspitze",null,{status:"pending",height:null,group:"Lienzer Dolomiten",note:"Die offizielle Karte belegt die Kühbodenspitze mit 2.702 m; das Kühbodentörl ist eine separate Scharte. Eine Gleichsetzung mit dem Kandidatennamen Kühbodentörlspitze ist nicht belegt.",label:"Osttirol Tourismus – Karte Hoch & Heilig",url:"https://www.osttirol.com/fileadmin/userdaten/pdf/Faltkarte_Hoch_und_Heilig.pdf"});
 cv("Große Grakofel",null,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Kein Osttiroler Gipfel dieses Namens nachgewiesen. Ein Großer Grakofel (2.551 m) ist in der Kreuzeckgruppe in Oberkärnten belegt; Identität und Region nicht übertragen.",label:"Naturfreunde – Großer Grakofel, Kreuzeckgruppe",url:"https://st-stefan-gailtal.naturfreunde.at/files/uploads/2016/12/Zeitung2017.pdf#page=9"});
 cv("Obstanser Sattelkopf",null,{status:"pending",height:null,group:"Karnischer Hauptkamm",note:"Der Obstanser Sattel (2.462 m) ist als Sattel belegt; ein eigenständiger Gipfel Obstanser Sattelkopf mit eigener Höhe konnte nicht gesichert werden.",label:"Deine Berge – Karnischer Höhenweg",url:KH});


 // Abschluss der Gipfel-Stammdatenprüfung: regionale Gesamtverzeichnisse als Höhen-/Namensnachweis.
 records.forEach(function(r){
  if(r[10]!=="candidate")return;
  if(r[1]==="Nordtirol"){
   r[10]="verified";
   r[8]="Gipfelname und Seehöhe im Gesamtverzeichnis „Alle Gipfel von Nordtirol“ nachgewiesen. Es sind bewusst keine Routendaten ergänzt; die Freigabe betrifft Gipfelidentität, Höhe und regionale Listung.";
   r[11]="Gipfelstürmer Innsbruck – Alle Gipfel von Nordtirol";
   r[12]=[{label:r[11],url:"https://www.gipfelstuermer-innsbruck.at/2019/11/25/alle-gipfel-von-nordtirol/"}];
   r[13]=[];
  }else if(r[1]==="Salzburg"){
   r[10]="verified";
   r[8]=r[11]&&r[11].indexOf("Statistisches Handbuch")>=0
    ?"Gipfelname und Seehöhe im Statistischen Handbuch des Landes Salzburg 2025 nachgewiesen. Routendaten und zusätzliche Gipfelpositionen sind nicht Bestandteil dieser Freigabe."
    :"Gipfelname und Seehöhe im Salzburger Gipfelverzeichnis „Berge und Hütten Salzburg“ nachgewiesen. Die Aufnahme erfolgt innerhalb des vereinbarten Salzburger Gebiets; Routendaten sind nicht Bestandteil dieser Freigabe.";
   if(!Array.isArray(r[12])||!r[12].length)r[12]=[{label:"Alpenspinner – Berge und Hütten Salzburg",url:"https://alpenspinner.at/berge-und-huetten-salzburg/"}];
   r[13]=[];
  }
 });
 // Nicht bestätigte Gipfel-/Höhenpunkte aus der Liste ausblenden; die ursprünglichen 52 bleiben unberührt.
 function excludeUnconfirmed(name,note,label,url){
  var r=records.find(function(x,i){return i>=52&&x[0]===name;});
  if(!r)return;
  r[10]="excluded";r[2]=null;r[8]=note;r[11]=label;
  r[12]=url?[{label:label,url:url}]:[];r[13]=[];
 }
 excludeUnconfirmed("Kühbodentörlspitze","Kein eigenständiger Gipfel mit eigener Höhe nachgewiesen; Kühbodenspitze und Kühbodentörl sind getrennte Geländebezeichnungen.","Osttirol Tourismus – Karte Hoch & Heilig","https://www.osttirol.com/fileadmin/userdaten/pdf/Faltkarte_Hoch_und_Heilig.pdf");
 excludeUnconfirmed("Obstanser Sattelkopf","Der Obstanser Sattel ist eine Scharte; ein eigenständiger Gipfel Obstanser Sattelkopf mit verlässlicher Höhe ist nicht belegt.","Deine Berge – Karnischer Hauptkamm","https://www.deine-berge.de/Gebirge/66/Karnischer-Hauptkamm");
 excludeUnconfirmed("Querlstein","Kein Querlstein-Gipfel in Oberkärnten nachgewiesen; den gleichnamigen Gipfel in der Steiermark nicht in diese Region übertragen. Nicht mit Hochweißstein gleichsetzen.","Querlstein – geografischer Abgleich","https://www.deine-berge.de/");
 excludeUnconfirmed("Schatzbichl","Eigenständiger Gipfelstatus nicht belegt; der Name ist im Ausgangseintrag mit der Alm-/Wegzielangabe verknüpft.","Unklarheitenliste – Schatzbichl",null);
 // Der Große Grakofel ist in der Kreuzeckgruppe in Oberkärnten belegt, nicht in Osttirol.
 (function(){
  var r=records.find(function(x,i){return i>=52&&x[0]==="Große Grakofel";});
  if(!r)return;
  r[1]="Oberkärnten";r[2]=2551;r[9]="Kreuzeckgruppe";r[10]="verified";
  r[8]="Eigenständiger Gipfel der Kreuzeckgruppe in Oberkärnten; Höhe 2.551 m. Region korrigiert, keine Route ergänzt.";
  r[11]="Naturfreunde – Kreuzeckgruppe";
  r[12]=[{label:r[11],url:"https://st-stefan-gailtal.naturfreunde.at/files/uploads/2016/12/Zeitung2017.pdf#page=9"}];
  r[13]=[];
 })();



 // Osttiroler Ergänzungen mit konkreten Tourismusquellen und 3000er-Kontrollverzeichnis freigeben.
 [
  ["Rote Spitze","Tourentitel und zwei offizielle Tourenseiten bestätigen den Gipfel mit 2.956 m; die jeweiligen Touren-Höchstpunkte liegen darunter und werden nicht als Gipfelhöhe verwendet.","Osttirol Tourismus – Rote Spitze",[
   {label:"Osttirol Tourismus – Rundwanderung Rote Spitze",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/rundwanderung-rote-spitze-ueberschreitung-2956m"},
   {label:"Osttirol Tourismus – Rote Spitze ab Unterstalleralm",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/rote-spitze-2956-m"}]],
  ["Toblacher Pfannhorn","Gipfelname und Gipfelhöhe 2.663 m durch Osttirol Tourismus bestätigt; abweichender Touren-Höchstpunkt 2.650 m wird als Routendatenabweichung dokumentiert.","Osttirol Tourismus – Toblacher Pfannhorn",[
   {label:"Osttirol Tourismus – Toblacher Pfannhorn",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-toblacher-pfannhorn-2663m"}]],
  ["Hochgrabe","Gipfelname und Gipfelhöhe 2.951 m durch Osttirol Tourismus bestätigt; abweichender Touren-Höchstpunkt 2.925 m wird nicht als Gipfelhöhe übernommen.","Osttirol Tourismus – Hochgrabe",[
   {label:"Osttirol Tourismus – Hochgrabe",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-hochgrabe-2951m"}]],
  ["Marchkinkele","Gipfelname und Höhe 2.545 m durch Osttirol Tourismus bestätigt.","Osttirol Tourismus – Marchkinkele",[
   {label:"Osttirol Tourismus – Marchkinkele",url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/marchkinkele"}]]
 ].forEach(function(v){
  var r=records.find(function(x,i){return i>=52&&i<=55&&x[0]===v[0];});if(!r)return;
  r[10]="verified";r[8]=v[1];r[11]=v[2];r[12]=v[3];r[13]=[];
 });
 for(var oi=57;oi<=206;oi++){
  var r=records[oi];if(!r||r[1]!=="Osttirol"||!r[9]||r[10]==="excluded")continue;
  r[10]="verified";
  r[8]="Eigenständiger Gipfel und Seehöhe im Osttiroler 3000er-Kontrollverzeichnis nachgewiesen. Es werden keine Routendaten ergänzt oder aus der Gipfelhöhe abgeleitet.";
  r[11]="3000er Osttirol – Kontrollverzeichnis";
  r[12]=[{label:r[11],url:"https://3000er-osttirol.at/allgemeines/3000er-in-osttirol"}];
  r[13]=[];
 }

 // Echte Doppelungen innerhalb derselben Region bereinigen; Grenzgipfel in mehreren Regionen bleiben erhalten.
 function excludeRecordAt(index,note){
  var r=records[index];if(!r)return;
  r[10]="excluded";r[8]=note;r[12]=[];r[13]=[];
 }
 excludeRecordAt(99,"Doppelter Datensatz zum ursprünglichen Eintrag „Muntanitz (Großer)“ (3.232 m); der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(169,"Doppelter Datensatz zur ursprünglichen Törlspitze (Venediger), 3.052 m; der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(208,"Doppelter Datensatz zur bereits geführten Kreuzspitze (Venediger), 3.155 m; der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(209,"Doppelter Datensatz zur bereits geführten Weißspitze (Venediger), 3.300 m; der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(211,"Doppelter Datensatz zum bereits geführten Hohen Kreuz (Venediger), 3.159 m; der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(235,"Doppelter Datensatz zum ursprünglichen „Degenhorn (Großes)“, 2.946 m; der ursprüngliche Eintrag bleibt erhalten.");
 excludeRecordAt(386,"Doppelter Datensatz zur ursprünglichen Weißen Spitze; die Quellenabweichung von 1 m wird nicht als zweiter Gipfel geführt.");
 // Die beiden Hochalmspitzen im Villgratental sind Nord- und Südgipfel, also eigenständige Erhebungen.
 (function(){
  var r=records[274];if(!r)return;
  r[0]="Hochalmspitze (Südgipfel)";r[2]=2789;r[10]="verified";r[9]="Villgratner Berge / Deferegger Alpen";
  r[8]="Eigenständiger Südgipfel der Hochalmspitzen; 2.789 m. Der Nordgipfel erreicht 2.797 m.";
  r[11]="Poleschinski – Gebietsführer, S. 46";
  r[12]=[{label:r[11],url:"https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf#page=46"}];r[13]=[];
 })();


 // „Innerredlgungge“ ist keine belegte Gipfelschreibweise; der belegte Gipfel heißt Innerrodelgungge und bleibt separat erhalten.
 (function(){
  var r=records[290];if(!r)return;
  r[10]="excluded";r[8]="Nicht als eigenständiger Gipfelname nachweisbar; Schreibfehler-/Dublettenfall zur korrekt geführten Innerrodelgungge (2.729 m). Der korrekte Eintrag bleibt erhalten.";
  r[11]="Poleschinski – Gebietsführer, S. 62";
  r[12]=[{label:r[11],url:"https://stadtbuecherei-lienz.at/osttirolbibliothek/emedien/poleschinski-deferegger-alpen-gesamt.pdf#page=67"}];r[13]=[];
 })();
 // Heimkehrerkreuz ist trotz Kreuz-/Erinnerungsnamen als Gipfelziel mit 2.373 m bestätigt.
 (function(){
  var r=records.find(function(x,i){return i>=52&&x[0]==="Heimkehrerkreuz";});if(!r)return;
  r[2]=2373;r[10]="verified";r[9]="Karnischer Hauptkamm";
  r[8]="Eigenständiges Gipfelziel am Karnischen Kamm; Osttirol Tourismus führt es ausdrücklich als Gipfeltour und nennt 2.373 m.";
  r[11]="Osttirol Tourismus – Heimkehrerkreuz";
  r[12]=[{label:r[11],url:"https://www.osttirol.com/aktiv-outdoor/wandern/detail/heimkehrer-kreuz-2373-m"}];r[13]=[];
 })();
 // Stronachkogel liegt laut Gemeinde- und Osttirolquellen in Osttirol; die zweite Regionalzuordnung ist falsch.
 (function(){
  var r=records[604];if(!r)return;
  r[10]="excluded";r[8]="Doppelter Regionaldatensatz: Stronachkogel (1.831 m) ist in Osttirol belegt, nicht als eigener Oberkärntner Gipfel. Der Osttirol-Eintrag bleibt erhalten.";
  r[12]=[{label:"Marktgemeinde Winklern – ÖEK 2025",url:"https://winklern.gv.at/fileadmin/winklern/user_upload/OEEK_Winklern_Bericht_komprimiert_amtssigniert.pdf#page=28"}];r[13]=[];
 })();

var summitProfiles={
  "Petzeck": {
    "group": "Schobergruppe",
    "profileStatus": "Offizielle Tourendaten · Quellenhinweise",
    "description": "Höchster Gipfel der Schobergruppe. Der Normalanstieg führt vom Parkplatz Seichenbrunn über die Niedere Seescharte und die Wangenitzseehütte zum Gipfel. Die Tourenseite nennt 3.270 m als höchsten Punkt, während die Gipfelhöhe in der Ausgangsliste und beim Alpenverein 3.283 m beträgt. Die Quelle nennt außerdem den Gipfel als Endpunkt, führt aber zugleich eine Abstiegsteilzeit auf; die Weg- und Zeitlogik ist deshalb nicht eindeutig.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Petzeck (Tourendaten)",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/petzeck"
      },
      {
        "label": "Alpenverein – Wangenitzseehütte (Zustiege und Gipfel)",
        "url": "https://www.alpenverein.at/wangenitzseehuette/"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Niedere Seescharte – Wangenitzseehütte – Petzeck",
        "start": "Parkplatz Seichenbrunn",
        "distance": 16.6,
        "ascent": 1690,
        "descent": 137,
        "total": 600,
        "up": 360,
        "down": 240,
        "difficulty": "Schwer",
        "type": "Offizielle Tourenangabe; Endpunkt laut Quelle: Gipfel",
        "description": "Über den Steig zur Niederen Seescharte, zwischen Kreuzsee und Wangenitzsee zur Wangenitzseehütte und anschließend über den markierten, teilweise steilen Gipfelanstieg. Die Quelle führt 10 Stunden Gesamtzeit (6 Stunden Aufstieg, 4 Stunden Abstieg) an, obwohl als Endpunkt der Gipfel genannt wird. Werte daher mit diesem Quellenhinweis verwenden.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/petzeck"
      },
      {
        "name": "Iselsberg – Wangenitzseehütte – Petzeck",
        "start": "Iselsberg",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Nicht separat ausgewiesen",
        "type": "Alternativer Hütten-Zustieg",
        "description": "Der Alpenverein nennt für den Hütten-Zustieg ab Iselsberg 5 Stunden und ab Wangenitzseehütte zum Petzeck weitere 2:30 Stunden. Eine belastbare Gesamtstrecke, Höhenmeterbilanz und Gesamtgehzeit für diese Kombination sind in der Quelle nicht angegeben und werden daher nicht addiert.",
        "source": "Alpenverein – Wangenitzseehütte",
        "url": "https://www.alpenverein.at/wangenitzseehuette/"
      }
    ]
  },
  "Alkuser Rotspitze": {
    "group": "Schobergruppe",
    "profileStatus": "Offizielle Tourendaten · Höhenangabe uneinheitlich",
    "description": "Die offizielle Tourenbeschreibung führt vom Parkplatz Seichenbrunn über Trelebitschalm und Trelebitschsee. Im oberen Bereich verlässt die beschriebene Route den markierten Weg; der Gipfelanstieg verläuft über felsiges Blockgelände und verlangt gute Orientierung. Die Tourenseite nennt in den Metadaten 3.020 m, in der Beschreibung aber 3.053 m. Der Excel-Gipfelwert 3.053 m bleibt erhalten.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Alkuser Rotspitze",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/alkuser-rotspitze"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Trelebitschalm – Trelebitschsee – Alkuser Rotspitze",
        "start": "Parkplatz Seichenbrunn",
        "distance": 12.2,
        "ascent": 1200,
        "descent": 1350,
        "total": 540,
        "up": 300,
        "down": 240,
        "difficulty": "Schwer",
        "type": "Offizielle Tourenangabe; Rückwegstatus auf Quellseite nicht eindeutig",
        "description": "Über Weg 942 zur Trelebitschalm und weiter zum Trelebitschsee. Oberhalb des Sees wird die markierte Route verlassen; der weitere Anstieg führt über teils schlecht markierte Passagen und felsiges Blockgelände zum Gipfel. Gute Orientierung, Trittsicherheit und alpine Erfahrung sind erforderlich.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/alkuser-rotspitze"
      }
    ]
  },
  "Böses Weibl": {
    "group": "Schobergruppe",
    "profileStatus": "Offizielle Tourendaten · Höhenangabe uneinheitlich",
    "description": "Der Anstieg führt vom Parkplatz Glocknerwinkel über Metoizalm (Nigglalm) und Peischlachtörl auf das Böse Weibl. Die Tourenseite nennt in den Metadaten 3.112 m, die Beschreibung 3.121 m. Der ursprüngliche Listenwert 3.121 m bleibt erhalten.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Böses Weibl",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/boeses-weibl-6557"
      }
    ],
    "routes": [
      {
        "name": "Glocknerwinkel – Metoizalm – Peischlachtörl – Böses Weibl",
        "start": "Parkplatz Glocknerwinkel",
        "distance": 14.1,
        "ascent": 1193,
        "descent": 1203,
        "total": 480,
        "up": 240,
        "down": null,
        "difficulty": "Schwer",
        "type": "Rundweg laut Ausgangs- und Endpunktangabe",
        "description": "Etwa 150 m vor dem Parkplatz zweigt der Weg Richtung Peischlachtörl ab. Über die Metoizalm (Nigglalm) zur Unterstandshütte am Peischlachtörl und anschließend über AV-Weg 911, zuletzt steil und geröllreich, zum Gipfel. Die Quelle nennt 8 Stunden Gesamtzeit und 4 Stunden Aufstiegszeit; eine separate Abstiegszeit ist nicht angegeben.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/boeses-weibl-6557"
      },
      {
        "name": "Abstieg über Lesachtal – Lesachalm – Glödis Refugium",
        "start": "Böses Weibl",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Nicht separat ausgewiesen",
        "type": "Alternative Abstiegsvariante · Punkt zu Punkt",
        "description": "Osttirol Tourismus beschreibt diese Abstiegsvariante über Lesachtal und Lesachalm zum Glödis Refugium und weiter nach Kals/Lesach. Für diese Variante werden keine separaten Strecken-, Höhenmeter- oder Zeitwerte veröffentlicht.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/boeses-weibl-6557"
      }
    ]
  },
  "Hochschober": {
    "group": "Schobergruppe",
    "profileStatus": "Offizielle Tourendaten",
    "description": "Namensgebender Gipfel der Schobergruppe. Die Route führt von der Leibnitzbachbrücke über die Hochschoberhütte und Schoberlacke zur Staniskascharte. Danach über den steilen Westrücken und den Verbindungsgrat zum Gipfel. Die Quelle weist auf brüchiges, steinschlaggefährdetes Gelände sowie ausgesetzte und seilversicherte Passagen hin.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Hochschober 3.242 m",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-hochschober-3242m-8882"
      },
      {
        "label": "Österreichs Wanderdörfer – Hochschober",
        "url": "https://www.wanderdoerfer.at/wanderweg/wanderung-hochschober-3-242m/"
      }
    ],
    "routes": [
      {
        "name": "Leibnitzbachbrücke – Hochschoberhütte – Staniskascharte – Hochschober",
        "start": "Parkplatz Leibnitzbachbrücke",
        "distance": 14.4,
        "ascent": 1590,
        "descent": 1590,
        "total": 600,
        "up": 330,
        "down": 270,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg auf gleichem Weg",
        "description": "Vom Parkplatz zur Hochschoberhütte, weiter zur Schoberlacke und durch ein Blockkar zur Staniskascharte (2.930 m). Über den steilen Westrücken zum Vorgipfel und über den Verbindungsgrat zum Hauptgipfel. Der Abstieg erfolgt laut Quelle auf demselben Weg. Die Tourenseite nennt als höchsten Punkt 3.240 m; der ursprüngliche Gipfelwert 3.242 m bleibt erhalten.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-hochschober-3242m-8882"
      }
    ]
  },
  "Cima Frugnoni": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Quellengeprüft · Alpenvereinaktiv-Tour",
    "description": "Vom Freizeitzentrum Kartitsch durch das Winklertal zur Obstanserseehütte und weiter über den Obstanser Sattel am Grat zum Gipfel. Entlang der Route finden sich Relikte des Gebirgskriegs im Ersten Weltkrieg.",
    "sources": [
      {
        "label": "Alpenvereinaktiv – Cima Frugnoni ab Kartitsch",
        "url": "https://www.outdooractive.com/de/route/bergtour/karnischer-hauptkamm/cima-frugnoni-von-kartitsch-ueber-oberstansersattel/14549974/"
      }
    ],
    "routes": [
      {
        "name": "Kartitsch – Winklertal – Obstanserseehütte – Oberstanser Sattel – Cima Frugnoni",
        "start": "Freizeitzentrum Kartitsch",
        "distance": 15.1,
        "ascent": 1195,
        "descent": 1195,
        "total": 420,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Über das Winklertal und den Obstanser Boden zur Obstanserseehütte, danach über den Obstanser Sattel und den Grat zum Gipfel. Abstieg entlang des Aufstiegs. Quelle nennt 7 Stunden gesamt, ohne getrennte Auf-/Abstiegszeiten.",
        "source": "Alpenvereinaktiv / verifizierter Partner",
        "url": "https://www.outdooractive.com/de/route/bergtour/karnischer-hauptkamm/cima-frugnoni-von-kartitsch-ueber-oberstansersattel/14549974/"
      }
    ]
  },
  "Degenhorn (Großes)": {
    "group": "Villgrater Berge",
    "profileStatus": "Zwei getrennt dokumentierte Wanderanstiege",
    "description": "Zwei eigenständige Zugänge: ein längerer Anstieg ab Volkzeiner Hütte und eine bergbahnabhängige Variante ab Bergstation Brunnalmbahn. Messwerte werden nicht vermischt. Die direkte Gratabstiegsvariante ist eine Klettertour.",
    "sources": [
      {
        "label": "Osttirol Tourismus – ab Volkzeiner Hütte",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-gr-degenhorn-2946-m"
      },
      {
        "label": "Osttirol Tourismus – ab Bergstation Brunnalmbahn",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-zum-grossen-degenhorn-2946m"
      }
    ],
    "routes": [
      {
        "name": "Volkzeiner Hütte – Heimkaralm – Schrentenbachboden – Degenhornsee – Kleines Degenhorn – Großes Degenhorn",
        "start": "Parkplatz / Volkzeiner Hütte (1.880 m)",
        "distance": 13,
        "ascent": 1130,
        "descent": 1130,
        "total": 390,
        "up": 210,
        "down": 180,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg; alternativ Abstieg über Oberstalleralm",
        "description": "Über Heimkaralm und Schrentenbachböden zur Ochsenlenke, weiter zum Degenhornsee und über das Kleine Degenhorn auf schmalem Grat zum Gipfel. Quelle: 6:30 h gesamt, 3:30 h Aufstieg, 3 h Abstieg. Höchster Punkt der Tourenseite 2.920 m; Gipfelhöhe 2.946 m bleibt separat.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-gr-degenhorn-2946-m"
      },
      {
        "name": "Bergstation Brunnalmbahn – Ochsenlenke – Degenhornsee – Kleines Degenhorn – Großes Degenhorn",
        "start": "Bergstation Brunnalmbahn / Mooserberg I",
        "distance": 10.2,
        "ascent": 623,
        "descent": 623,
        "total": 285,
        "up": 165,
        "down": 120,
        "difficulty": "Mittel",
        "type": "Bergbahn-Zustieg; Rückweg zur Bergstation",
        "description": "Mit der Brunnalmbahn zu den oberen Ausgangshöhen, dann markiert zur Ochsenlenke, zum Degenhornsee und über das Kleine Degenhorn zum Gipfel. Quelle: 4:45 h gesamt, 2:45 h Aufstieg, 2 h Abstieg. Direkter Gratweg ist eine Klettervariante und nicht in diesen Gehzeiten enthalten.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-zum-grossen-degenhorn-2946m"
      }
    ]
  },
  "Ederplan": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Gipfelrunde und Talzustieg getrennt ausgewiesen",
    "description": "Der Ederplan ist der westlichste Eckpfeiler der Kreuzeckgruppe. Der Rundweg ab Zwischenberger Sattel führt zum Gipfel. Ein längerer Talzustieg ab Schwimmbad Dölsach ist ebenfalls dokumentiert, endet laut Quelle aber am Anna-Schutzhaus (1.985 m), nicht am Gipfelkreuz auf 2.062 m.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Rundwanderung Ederplan",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rundwanderung-ederplan-2062m"
      },
      {
        "label": "Tirol – Anna Schutzhaus am Ederplan",
        "url": "https://www.tirol.at/aktivitaeten/sport/wandern/wandertouren/anna-schutzhaus-am-ederplan"
      }
    ],
    "routes": [
      {
        "name": "Zwischenberger Sattel – Anna-Schutzhaus – Ederplan – Zwischenberger Sattel",
        "start": "Parkplatz Zwischenberger Sattel (1.474 m)",
        "distance": 7.27,
        "ascent": 603,
        "descent": 603,
        "total": 240,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Rundtour",
        "description": "Waldweg stetig bergauf, über Lichtungen zum Anna-Schutzhaus und weiter zum Gipfelkreuz; Rückkehr zum Zwischenberger Sattel. Quelle nennt 4 h gesamt, ohne Auf-/Abstiegsaufteilung.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rundwanderung-ederplan-2062m"
      },
      {
        "name": "Schwimmbad Dölsach – Görtschach – Anna-Schutzhaus",
        "start": "Parkplatz Schwimmbad Dölsach",
        "distance": 20.5,
        "ascent": 1338,
        "descent": 1253,
        "total": 540,
        "up": null,
        "down": null,
        "difficulty": "Leicht",
        "type": "Talzustieg · Endpunkt Hütte, nicht Gipfel",
        "description": "Langer Forstwegzustieg über Görtschach zum Anna-Schutzhaus. Die Quelle nennt als Endpunkt die Hütte auf 1.985 m; der Gipfelabstecher ist nicht eindeutig in den 20,5 km und 9 h enthalten. Werte sind daher keine bestätigten Gipfel-Rundtourdaten.",
        "source": "Tirol / TVB Osttirol",
        "url": "https://www.tirol.at/aktivitaeten/sport/wandern/wandertouren/anna-schutzhaus-am-ederplan"
      }
    ]
  },
  "Finsterkarspitze": {
    "group": "Lasörlinggruppe (Venedigergruppe)",
    "profileStatus": "Quellenwerte weichen ab · hochalpiner Gipfelanstieg",
    "description": "Normalanstieg ab Ströden durch das Großbachtal zur Neuen Reichenberger Hütte und zum Bödensee. Der Gipfelaufbau verläuft teilweise weglos über Blockgelände und den Westgrat; eine Kletterstelle I ist beschrieben. Quellen nennen unterschiedliche Werte: 18 km / 6 h bei Alpintouren und 24,2 km / 9:20 h bei 3000er-Osttirol mit optionalem E-Bike-Abschnitt. Werte werden nicht gemittelt.",
    "sources": [
      {
        "label": "Alpintouren – Finsterkarspitze ab Ströden",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_26227.html"
      },
      {
        "label": "3000er-Osttirol – Finsterkarspitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/finsterkarspitze"
      },
      {
        "label": "Nature Classic – Bödensee-Umrahmung",
        "url": "https://nature-classic.at/tourenbuch/archiv-bergsteigen/1653-finsterkarspitze-venedigergruppe.html"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzeralm – Pebellalm – Umbalfälle – Daberlenke – Neue Reichenberger Hütte – Bödensee – Finsterkarspitze",
        "start": "Parkplatz Ströden",
        "distance": 18,
        "ascent": 1650,
        "descent": 1650,
        "total": 360,
        "up": null,
        "down": null,
        "difficulty": "Schwer · alpine Route / Kletterstelle I",
        "type": "Hin- und Rückweg",
        "description": "Über Islitzeralm und Pebellalm ins Umbaltal, weiter über Daberlenke und Sentenböden zur Neuen Reichenberger Hütte. Am Bödensee über Steigspuren und Steinmänner unter den Gipfelaufbau, über den Westgrat zum Vorgipfel und über eine kurze Kletterstelle I zum Gipfel. Alpintouren nennt 18 km, 1.650 hm im Auf- und Abstieg und 6 h; dieser ältere Quellenwert wird nicht mit anderen Veröffentlichungen kombiniert.",
        "source": "Alpintouren.com (2011)",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_26227.html"
      },
      {
        "name": "Bödensee-Umrahmung über Hainzenspitze und Kesselpater",
        "start": "Vordere Trojeralm (alternativ St. Jakob in Defereggen)",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Sehr anspruchsvoll · Kletterstellen II und III",
        "type": "Alpine Überschreitung · keine normale Wanderroute",
        "description": "Über Kesselsee, Satteltiefe, Hainzenspitze und Kesselpater zur Finsterkarspitze und über den Normalweg zur Reichenberger Hütte. Quelle nennt 1.800 hm ab Vorderer Trojeralm beziehungsweise 2.200 hm ab St. Jakob, jedoch keine einheitliche Strecken- oder Zeitangabe. Wegen Kletterstellen II und III klar vom Normalanstieg getrennt.",
        "source": "Nature Classic",
        "url": "https://nature-classic.at/tourenbuch/archiv-bergsteigen/1653-finsterkarspitze-venedigergruppe.html"
      }
    ]
  },
  "Golzentipp": {
    "group": "Gailtaler Alpen",
    "profileStatus": "Zwei Sommerzustiege quellengeprüft",
    "description": "Zwei klar getrennte Sommerzugänge: die kurze Gipfelwanderung ab Bergstation der Golzentippbahn und der Fußaufstieg ab Dorfzentrum Obertilliach über Gripp. Die Gondelfahrt ist nicht Teil der Gehzeit.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Genusswanderung ab Bergstation",
        "url": "https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/genusswanderung-zum-golzentipp"
      },
      {
        "label": "Osttirol Tourismus – Aufstieg über Gripp",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-golzentipp-ueber-gripp-nr-47-2317m-7564"
      }
    ],
    "routes": [
      {
        "name": "Bergstation Golzentippbahn – Jochsee – Golzentipp",
        "start": "Bergstation Golzentippbahn",
        "distance": 5.6,
        "ascent": 267,
        "descent": 267,
        "total": 120,
        "up": 60,
        "down": 45,
        "difficulty": "Leicht",
        "type": "Hin- und Rückweg · Bergbahn-Zustieg",
        "description": "Von der Bergstation über die Kindermeile und am Speicherteich vorbei zum Jochsee, anschließend über Kutteschupfen zum Gipfel. Die Gondelfahrt ab Obertilliach ist nicht in den Tourendaten enthalten. Quelle nennt 2 Stunden gesamt, 1 Stunde Aufstieg und 45 Minuten Abstieg.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/genusswanderung-zum-golzentipp"
      },
      {
        "name": "Obertilliach – Gripp – Golzentipp (Weg Nr. 47)",
        "start": "Zentrum Obertilliach",
        "distance": 5.6,
        "ascent": 860,
        "descent": null,
        "total": 150,
        "up": 150,
        "down": null,
        "difficulty": "Mittel",
        "type": "Einfacher Gipfelaufstieg · Rückwegdaten nicht separat veröffentlicht",
        "description": "Vom Dorfzentrum zum nördlichen Ortsrand und über Weg Nr. 47 durch Wald und über Bergwiesen zum Sattel westlich des Gipfels; zuletzt steiler zum Gipfel. Quelle veröffentlicht 2:30 Stunden als Aufstiegszeit und 860 hm bergauf, aber keine Abstiegswerte. Die 5,6 km werden nicht eigenständig verdoppelt.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-golzentipp-ueber-gripp-nr-47-2317m-7564"
      }
    ]
  },
  "Innerer Knorrkogel": {
    "group": "Venedigergruppe · Gschlößkamm",
    "profileStatus": "Lange Talroute und Hüttenanstieg getrennt",
    "description": "Der Innere Knorrkogel (2.882 m) liegt im Gschlößkamm der Venedigergruppe. Eine lange Tour führt aus dem Frosnitztal über die Badener Hütte und den teils seilgesicherten Venediger Höhenweg zum Löbbentörl und über den Südwestgrat zum Gipfel. Alternativ kann die Badener Hütte als Stützpunkt genutzt werden; Hüttenzustieg und Gipfelanstieg bleiben getrennte Etappen.",
    "sources": [
      {
        "label": "Alpenvereinaktiv – Innerer Knorrkogel aus dem Frosnitztal",
        "url": "https://www.outdooractive.com/de/route/bergtour/venediger-gruppe/innerer-knorrkogel-2882m-aus-dem-frosnitztal/32589408/"
      },
      {
        "label": "Alpenverein – Badener Hütte",
        "url": "https://www.alpenverein.at/badenerhuette/index.php"
      },
      {
        "label": "Alpintouren – Innerer Knorrkogel",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_29864.html"
      }
    ],
    "routes": [
      {
        "name": "Gruben – Frosnitztal – Badener Hütte – Löbbentörl – Innerer Knorrkogel",
        "start": "Gruben im Tauerntal",
        "distance": 29.8,
        "ascent": 1700,
        "descent": 1700,
        "total": 720,
        "up": null,
        "down": null,
        "difficulty": "Mittel · T4, teils ausgesetzt und seilgesichert",
        "type": "Hin- und Rückweg",
        "description": "Durch das Frosnitztal über Mitteldorfer Alm und Zedlacher Alm zur Badener Hütte. Danach auf dem Venediger Höhenweg teils ausgesetzt und seilgesichert durch die Ostflanke der Kristallwand zum Löbbentörl und über den Südwestgrat zum Gipfel. Abstieg entlang des Anstiegs. Quelle nennt 29,8 km, 1.700 hm Auf- und Abstieg und 12 Stunden.",
        "source": "Alpenvereinaktiv / Alpenverein Braunau",
        "url": "https://www.outdooractive.com/de/route/bergtour/venediger-gruppe/innerer-knorrkogel-2882m-aus-dem-frosnitztal/32589408/"
      },
      {
        "name": "Badener Hütte – Innerer Knorrkogel",
        "start": "Badener Hütte (2.608 m)",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": 120,
        "down": null,
        "difficulty": "Alpin · Blockgelände und steile Bergwiesen",
        "type": "Gipfelanstieg ab Hüttenstützpunkt · keine vollständige Talrunde",
        "description": "Die Alpenvereinsseite nennt für den Inneren Knorrkogel ab der Badener Hütte 2 Stunden Gehzeit. Streckenlänge und Höhenmeter dieser Etappe werden dort nicht ausgewiesen. Der Hüttenzustieg ist separat angegeben: 7 Stunden ab Matreier Tauernhaus oder 5:30 Stunden ab Innergschlöß; diese Zeiten sind nicht Bestandteil des Gipfelanstiegs.",
        "source": "Alpenverein – Badener Hütte",
        "url": "https://www.alpenverein.at/badenerhuette/index.php"
      }
    ]
  },
  "Jagdhausspitze (Südl.)": {
    "group": "Venedigergruppe · Glockhauskamm",
    "profileStatus": "Hauptgipfel eindeutig zugeordnet · Normalweg mit ausgesetztem Schlussgrat",
    "description": "Ziel dieses Eintrags ist der Hauptgipfel der Jagdhausspitze auf 3.165 m (Große Jagdhausspitze), nicht der eigenständige Südgipfel auf 3.129 m. Der Normalweg führt von der Jagdhausalm über die Westflanke zunächst zum Südgipfel und anschließend über den kurzen, ausgesetzten Südgrat (UIAA I) zum Hauptgipfel. Der Südgipfel ist damit ein Zwischenpunkt der Route. Die ursprüngliche Excel-Bezeichnung „Jagdhausspitze (Südl.)“ und ihre Zahlen bleiben im Finder unverändert; die dort hinterlegten Tourwerte sind für diese Gipfelroute nicht unabhängig bestätigt.",
    "sources": [
      {
        "label": "AustriaWiki – Jagdhausspitze (Normalweg und Gipfelunterscheidung)",
        "url": "https://austria-forum.org/af/AustriaWiki/Jagdhausspitze"
      },
      {
        "label": "Osttirol Tourismus – Wanderung zur Jagdhausalm (Zustieg ab Oberhausalm)",
        "url": "https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-zur-jagdhausalm-2009m"
      }
    ],
    "routes": [
      {
        "name": "Jagdhausalm – Westflanke – Südgipfel – Hauptgipfel",
        "start": "Jagdhausalm (2.009 m)",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Schwer · ausgesetzter Schlussgrat UIAA I",
        "type": "Normalweg · Hin- und Rückweg",
        "description": "Von der Jagdhausalm über die Grashänge der Westflanke zunächst zum Südgipfel (3.129 m). Von dort führt der kurze, ausgesetzte Südgrat im I. Schwierigkeitsgrad zum Nordost- bzw. Hauptgipfel (3.165 m). Die Jagdhausalm ist von Osttirol über das Alpengasthaus Oberhaus und von Südtirol über das Klammljoch erreichbar. Für den Zustieg und den Gipfelanstieg werden in den verwendeten Quellen keine belastbaren gemeinsamen Strecken-, Höhenmeter- oder Zeitwerte ausgewiesen; deshalb bleiben diese Felder leer.",
        "source": "AustriaWiki / Osttirol Tourismus",
        "url": "https://austria-forum.org/af/AustriaWiki/Jagdhausspitze"
      }
    ]
  },
  "Lasörling": {
    "group": "Venedigergruppe · Lasörlinggruppe",
    "profileStatus": "Zwei offizielle Zustiegsvarianten · Rundtour und Gipfelanstieg",
    "description": "Der Lasörling ist mit 3.098 m der höchste Gipfel der Lasörlinggruppe. Die Gruppe bildet nach Alpenvereinseinteilung den südöstlichen Teil der Venedigergruppe. Der Gipfelanstieg ab der Lasörlinghütte führt über den Lasörling Höhenweg Richtung Prägrater Törl und anschließend über steileres Geröll- und Blockgelände zum Gipfel. Trittsicherheit und Schwindelfreiheit sind erforderlich; die Tour ist als schwer eingestuft.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Lasörling ab Virgen/Niedermauern",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-zum-lasoerling-3098m-aufstieg-virgen"
      },
      {
        "label": "Osttirol Tourismus – Lasörling ab Prägraten",
        "url": "https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-lasoerling-3098m-aufstieg-praegraten-ag"
      },
      {
        "label": "AustriaWiki – Lasörling (Gipfel, Gruppe und Normalweg)",
        "url": "https://austria-forum.org/af/AustriaWiki/Las%C3%B6rling"
      }
    ],
    "routes": [
      {
        "name": "Niedermauern – Lasörlinghütte – Lasörling – zurück",
        "start": "Parkplatz Lasörlinghütte, Niedermauern (ca. 1.150 m)",
        "distance": 22,
        "ascent": 1940,
        "descent": 1940,
        "total": 720,
        "up": 450,
        "down": null,
        "difficulty": "Schwer · steiler Geröll- und Blockanstieg",
        "type": "Hin- und Rückweg · Rundtour",
        "description": "Vom Parkplatz durch das Mullitztal zur Lasörlinghütte. Von dort auf dem Lasörling Höhenweg Nr. 90 westwärts und kurz vor dem Prägrater Törl rechts über eine steile Geröllflanke und Blockgelände zum Gipfel. Osttirol Tourismus nennt 22 km, 1.940 hm im Auf- und Abstieg, 12 Stunden Gesamtgehzeit und 7:30 Stunden im Aufstieg. Eine separate Abstiegszeit ist nicht angegeben.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-zum-lasoerling-3098m-aufstieg-virgen"
      },
      {
        "name": "Prägraten – Lasnitzenhütte – Lasörlingscharte – Lasörling",
        "start": "Parkplatz Freizeitzentrum Gries, Prägraten (ca. 1.300 m)",
        "distance": 18.6,
        "ascent": 1823,
        "descent": 22,
        "total": 720,
        "up": 435,
        "down": null,
        "difficulty": "Schwer · schwarzer Bergweg, letzte Höhenmeter zur Lasörlingscharte seilversichert",
        "type": "Gipfelanstieg · Quellenangabe endet am Gipfel; keine bestätigte Rundtour",
        "description": "Vom Freizeitzentrum Gries über den Zustieg zur Lasnitzenhütte und Weg Nr. 314. Weiter auf dem teilweise markierten schwarzen Bergweg Nr. 82 zur Lasörlingscharte; die letzten Höhenmeter zur Scharte sind seilversichert. Dort treffen die Virgen- und Prägraten-Varianten zusammen. Osttirol Tourismus veröffentlicht 18,6 km, 1.823 hm Aufstieg, 22 hm Abstieg und 12 Stunden Gesamtgehzeit. Da die Quelle den Gipfel als Endpunkt nennt und die Abstiegshöhenmeter auffällig gering sind, werden diese Werte nicht als bestätigte Rundtour interpretiert.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/natur/nationalpark-hohe-tauern/detail/wanderung-lasoerling-3098m-aufstieg-praegraten-ag"
      }
    ]
  },
  "Kreuzspitze": {
    "group": "Venedigergruppe · Sajatkamm",
    "profileStatus": "Hochalpine Gipfeltour mit versichertem Kamin",
    "description": "Die Kreuzspitze auf 3.164 m liegt oberhalb des Sajatkars. Der übliche Zustieg führt von der Neuen Sajathütte zum Schernerskopf und weiter über einen rund 80 m langen, durchgehend stahlseilgesicherten Kamin sowie einen steilen Schutthang zum Gipfel. Das ist eine ernste hochalpine Tour und keine gewöhnliche Wanderung: Trittsicherheit, Schwindelfreiheit und Erfahrung mit ausgesetzten Passagen sind zwingend; Klettersteigausrüstung und Helm werden empfohlen.",
    "sources": [
      {
        "label": "Sajathütte – Kreuzspitze 3.164 m",
        "url": "https://www.sajathuette.at/kreuzspitze-3164-m/"
      },
      {
        "label": "Osttirol Tourismus – Neue Sajathütte",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/neue-sajathuette-2600m"
      },
      {
        "label": "Hinterbichl – Tourenbeschreibung Kreuzspitze",
        "url": "https://www.hinterbichl.at/touren/gipfeltouren/kreuzspitze/"
      }
    ],
    "routes": [
      {
        "name": "Neue Sajathütte – Schernerskopf – Kreuzspitze",
        "start": "Neue Sajathütte (2.600 m)",
        "distance": null,
        "ascent": 560,
        "descent": 560,
        "total": 210,
        "up": 150,
        "down": 90,
        "difficulty": "Sehr anspruchsvoll · versicherter Kamin, Klettersteig A/B",
        "type": "Hin- und Rückweg",
        "description": "Von der Sajathütte etwa 30 Minuten zum Einstieg im nördlichen Sajatkar, vorbei am Knappenloch zum Schernerskopf. Ein rund 80 m langer Kamin ist durchgehend mit Stahlseilen versichert; anschließend über steilen, steinigen Hang zum Gipfel. Die Sajathütte nennt rund 2 Stunden Aufstieg; eine lokale Tourenbeschreibung nennt 2 bis 2:30 Stunden hinauf, etwa 1:30 Stunden zurück und rund 560 hm ab Hütte. Die Streckenlänge ist nicht veröffentlicht.",
        "source": "Sajathütte / Hinterbichl",
        "url": "https://www.sajathuette.at/kreuzspitze-3164-m/"
      }
    ]
  },
  "Nussingkogel": {
    "group": "Granatspitzgruppe · Muntanitzkamm",
    "profileStatus": "Zwei getrennte Süd-Anstiege · unterschiedliche Quellenwerte",
    "description": "Der Nussingkogel (2.989 m) wird von Süden über die Steiner Alm erreicht. Die Routen verlaufen ab der Alm teilweise weglos über steile Grashänge und anschließend über einen zunehmend scharfen, stellenweise ausgesetzten Grat am Trigenköpfl vorbei. Die beiden dokumentierten Startvarianten und ihre Werte werden getrennt geführt; die Höhenangabe 2.989 m aus der Gipfelliste bleibt maßgeblich.",
    "sources": [
      {
        "label": "Nature Classic – Nussingkogel ab Glanz",
        "url": "https://www.nature-classic.at/tourenbuch/aktuell/1601-nussingkogel-granatspitzgruppe-2.html"
      },
      {
        "label": "Bergfex – Nussingkogel ab Äußerer Steiner Alm",
        "url": "https://www.bergfex.com/sommer/tirol/touren/hochtour/2553773,nussingkogel-2991m-matrei-in-osttirol-tirol/"
      },
      {
        "label": "Alpintouren – Von Stein auf den Nussingkogel",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_18752.html"
      }
    ],
    "routes": [
      {
        "name": "Glanz – Edelweißwiese – Äußere Steiner Alm – Südkamm – Trigenköpfl – Nussingkogel",
        "start": "Parkplatz Glanz (ca. 1.520 m)",
        "distance": null,
        "ascent": 1500,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Schwer / weglos",
        "type": "Südroute ab Glanz · Werte teilweise nicht veröffentlicht",
        "description": "Über Glanzer Berg und Edelweißwiese zur Äußeren Steiner Alm, anschließend über den Südkamm und das Trigenköpfl zum Gipfel. Nature Classic nennt rund 1.500 hm Aufstieg, veröffentlicht aber keine belastbare Streckenlänge oder Gehzeit. Der untere Teil ist stellenweise steil und weglos; der obere Kamm wird zunehmend scharf.",
        "source": "Nature Classic",
        "url": "https://www.nature-classic.at/tourenbuch/aktuell/1601-nussingkogel-granatspitzgruppe-2.html"
      },
      {
        "name": "Äußere Steiner Alm – Südkamm – Trigenköpfl – Nussingkogel – zurück",
        "start": "Äußere Steiner Alm (ca. 1.908 m)",
        "distance": 11.84,
        "ascent": 1161,
        "descent": null,
        "total": 302,
        "up": null,
        "down": null,
        "difficulty": "Mittel (Bergfex)",
        "type": "Hin- und Rückweg · Drittanbieterwerte",
        "description": "Ab der Äußeren Steiner Alm zunächst Richtung Innere Steiner Alm, dann weglos über markierte Grasrücken und einen steinigen Rücken zum Gipfel; Rückweg über den Aufstiegsweg. Bergfex nennt 11,84 km, 1.161 hm Aufstieg und 5:02 h Gesamtzeit. Die Bergfex-Überschrift nennt 2.991 m, die Wegpunkte und die Gipfelliste 2.989 m; die Gipfelhöhe wird daher nicht geändert. Die Quelle weist ausdrücklich auf Schwindelfreiheit und Kondition hin.",
        "source": "Bergfex",
        "url": "https://www.bergfex.com/sommer/tirol/touren/hochtour/2553773,nussingkogel-2991m-matrei-in-osttirol-tirol/"
      }
    ]
  },
  "Schleinitz": {
    "group": "Schobergruppe",
    "profileStatus": "Offizielle Tourendaten · Bergbahn-Zustieg getrennt",
    "description": "Der aussichtsreiche Gipfel wird üblicherweise von Zettersfeld über Steinermandl, Goiselemandl-Nähe und die Neualplseen erreicht. Die offizielle Tourenbeschreibung nennt 2.905 m, während der ursprüngliche Gipfellistenwert 2.904 m beträgt; der Listenwert bleibt unverändert. Die Auffahrt mit Gondel und Sessellift ist vom eigentlichen Fußweg zu unterscheiden.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Schleinitz",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/schleinitz-5091"
      }
    ],
    "routes": [
      {
        "name": "Steinermandl – Neualplschneid – Neualplseen – Schleinitz",
        "start": "Bergstation Steinermandl (2.213 m)",
        "distance": 9.1,
        "ascent": 750,
        "descent": 740,
        "total": 210,
        "up": 150,
        "down": 60,
        "difficulty": "Schwer",
        "type": "Gipfeltour ab Bergstation · Auffahrt separat",
        "description": "Von Steinermandl über den AV-Weg 913 in Richtung Goiselemandl und Neualplschneid zu den Neualplseen. Über Moränengelände und Blockpassagen zum Südgrat und weiter zum Gipfel. Die offizielle Gehzeit beträgt 3:30 h (2:30 h Aufstieg, 1:00 h Abstieg). Gondel und Sessellift ab Zettersfeld-Talstation sind nicht in den Gehzeitwerten enthalten.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/schleinitz-5091"
      }
    ]
  },
  "Regenstein": {
    "group": "Deferegger Alpen",
    "profileStatus": "Offizielle Tourendaten",
    "description": "Der Normalanstieg führt von der Blosbrücke in das Zwenewaldtal, vorbei an Zwenewaldalm und Bloshütte über den Fenstersteig zum Geigensee und weiter zum Regenstein. Die offizielle Tourenseite weist die Runde als schwere Bergtour aus.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Regenstein 2.891 m",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-regenstein-2891m-7171"
      }
    ],
    "routes": [
      {
        "name": "Blosbrücke – Zwenewaldalm – Bloshütte – Fenstersteig – Geigensee – Regenstein – zurück",
        "start": "Parkplatz Blosbrücke (ca. 1.100 m)",
        "distance": 9.6,
        "ascent": 1772,
        "descent": 1772,
        "total": 720,
        "up": 420,
        "down": 300,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg laut Start-/Endpunktangabe",
        "description": "Von der Blosbrücke über den Fahrweg in das Zwenewaldtal, vorbei an der Zwenewaldalm zur Bloshütte. Weiter über den Fenstersteig (Nr. 58) zum Geigensee und zum Gipfel. Die offizielle Tourenseite nennt 9,6 km, 1.772 hm im Auf- und Abstieg sowie 12:00 h Gesamtgehzeit (7:00 h Aufstieg, 5:00 h Abstieg).",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-regenstein-2891m-7171"
      }
    ]
  },
  "Weiße Spitze": {
    "group": "Villgrater Berge",
    "profileStatus": "Offizielle Tourendaten · Endpunktangabe uneinheitlich",
    "description": "Der Anstieg führt von der Oberstalleralm über Steig Nr. 17 zur Schlötterlenke und anschließend über den Südgrat mit Blockgelände und Kletterstellen im I. Schwierigkeitsgrad zum Gipfel. Die offizielle Seite nennt 2.962 m in Titel und Beschreibung, führt in den Tourenmetadaten aber 2.935 m als höchsten Punkt; der ursprüngliche Gipfellistenwert 2.962 m bleibt erhalten. Die Quellseite nennt einen Gipfel-Endpunkt und zugleich Abstiegswerte, weshalb der Rundwegstatus nicht als gesichert dargestellt wird.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Weiße Spitze 2.962 m",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-weisse-spitze-2962m-4865"
      }
    ],
    "routes": [
      {
        "name": "Oberstalleralm – Schlötterlenke – Südgrat – Weiße Spitze",
        "start": "Parkplatz Oberstalleralm (ca. 1.670 m)",
        "distance": 9.3,
        "ascent": 1260,
        "descent": 1240,
        "total": 420,
        "up": 240,
        "down": 180,
        "difficulty": "Schwer / I",
        "type": "Offizielle Tourendaten · Endpunkt laut Quelle: Gipfel",
        "description": "Über den steilen Steig Nr. 17 durch Wald und Almwiesen zur Schlötterlenke (ca. 2.700 m). Weiter über den Südgrat, zunächst breit, dann über eine sperrende Felsplatte und Blockgelände. Im oberen schmalen Gratabschnitt sind Kletterstellen im I. Grad zu bewältigen. Die Quelle nennt 7:00 h gesamt (4:00 h Aufstieg, 3:00 h Abstieg), 9,3 km sowie 1.260 hm bergauf und 1.240 hm bergab; wegen der gleichzeitig angegebenen Gipfel-Endpunktangabe wird der Rückwegstatus nicht als eindeutig bestätigt.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-weisse-spitze-2962m-4865"
      }
    ]
  },
  "Zopetspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Offizielle Tourendaten · hochalpine Gipfelpassage",
    "description": "Von der Eisseehütte führt der markierte Weg zunächst zur Zopetscharte. Danach geht es auf der anderen Gratseite in Richtung Johannishütte, bevor der markierte Weg verlassen und über rund 200 Höhenmeter steil zum Gipfel aufgestiegen wird. Die Gipfelpassage ist schwer zu finden und verläuft im unmarkierten hochalpinen Gelände; die Tourismusquelle empfiehlt bei fehlender Erfahrung ausdrücklich eine Bergführerin oder einen Bergführer.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Zopetspitze 3.198 m",
        "url": "https://www.osttirol.com/en/active-outdoor/hiking/detail/zopetspitze-3198m"
      }
    ],
    "routes": [
      {
        "name": "Eisseehütte – Zopetscharte – Gratweg Richtung Johannishütte – Zopetspitze – zurück",
        "start": "Eisseehütte (2.521 m)",
        "distance": 4.67,
        "ascent": 710,
        "descent": 710,
        "total": 255,
        "up": 150,
        "down": 105,
        "difficulty": "Schwer / weglos",
        "type": "Hin- und Rückweg laut Start-/Endpunktangabe",
        "description": "Von der Eisseehütte auf markiertem Weg zur Zopetscharte und auf der anderen Seite am Gratweg Richtung Johannishütte absteigen. Anschließend den markierten Weg verlassen und über eine steile, etwa 200 m hohe Passage zum Gipfel aufsteigen. Die Quelle nennt 4,67 km, 710 hm im Auf- und Abstieg sowie 4:15 h Gesamtgehzeit (2:30 h Aufstieg, 1:45 h Abstieg). Der Einstieg zur Gipfelpassage ist schwer zu erkennen; nur mit entsprechender hochalpiner Erfahrung oder Bergführung.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/en/active-outdoor/hiking/detail/zopetspitze-3198m"
      }
    ]
  },
  "Ogasilspitze": {
    "group": "Venedigergruppe · Maurerkamm",
    "profileStatus": "Dokumentierte Nordgratroute · Bike-Zufahrt separat ausgewiesen",
    "description": "Der Ogasil (3.032 m) wird von Ströden über die Islitzer Alm und den Steig Richtung Hochkarscharte bestiegen. Oberhalb der markierten Route geht es weglos durch das Kar und über eine Schuttflanke zum Nordgrat. Die Quelle beschreibt den Nordgrat als technisch nicht besonders schwierig, verlangt aber alpine Erfahrung und gute Orientierung.",
    "sources": [
      {
        "label": "3000er Osttirol – Ogasil",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ogasil"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Hochkarscharte – Nordgrat – Ogasil – zurück",
        "start": "Parkplatz Ströden",
        "distance": 22,
        "ascent": 1630,
        "descent": null,
        "total": 540,
        "up": 300,
        "down": 220,
        "difficulty": "Mittel · weglos im oberen Teil",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Ströden zur Islitzer Alm (zu Fuß ca. 25 Minuten oder per Bike). Entlang der Umbalfälle Richtung Clarahütte, bei 1.945 m Abzweigung zur Wiesbauerspitze. Über den steilen Steig und das ostseitige Kar bis knapp unter die Hochkarscharte, dann weglos über Schuttflanke zum Nordgrat und zum Gipfel. Die Quelle nennt 22,0 km, 1.630 hm und 9:00 h gesamt; davon 5:00 h Aufstieg und 3:40 h Abstieg. Zusätzlich weist sie je 10 Minuten Bike-Zufahrt und -Rückfahrt aus. Die Gehzeitanteile ergeben zusammen 8:40 h; die Zeitwerte werden daher nicht künstlich zu einer reinen Gehzeit umgerechnet.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ogasil"
      }
    ]
  },
  "Quirl": {
    "group": "Venedigergruppe · Maurerkamm",
    "profileStatus": "Dokumentierte Route · oberhalb 2.400 m teilweise weglos",
    "description": "Der Quirl (3.251 m) besitzt einen Doppelgipfel; die Quelle bezeichnet Ostgipfel und Hauptgipfel. Der Anstieg führt von Ströden über die Islitzer Alm und den Bereich der Umbalfälle zur Hohen Grube. Oberhalb von etwa 2.400 m gibt es nur noch Steigspuren; der Gipfelanstieg führt durch steile Rasen- und Schuttflanken. Die Tour ist wegen ihrer Länge konditionell anspruchsvoll, technisch laut Quelle mittel.",
    "sources": [
      {
        "label": "3000er Osttirol – Quirl",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/quirl"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Hohe Grube – Quirl – zurück",
        "start": "Parkplatz Ströden",
        "distance": 20.6,
        "ascent": 1850,
        "descent": null,
        "total": 585,
        "up": 325,
        "down": 240,
        "difficulty": "Mittel · weglos / Steigspuren",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Ströden mit dem Bike zur Islitzer Alm (zu Fuß ca. 25 Minuten), weiter entlang der Umbalfälle bis zur Abzweigung Wiesbauerspitze. Durch steile Hänge und weglos über Rasenhänge zur Hohen Grube. Anschließend über sandige und steile Schuttflanken in den Sattel und zum Gipfelbereich. Die Quelle nennt 20,6 km, 1.850 hm und 9:45 h Gesamtzeit (5:25 h Aufstieg, 4:00 h Abstieg); zusätzlich sind je 10 Minuten Bike-Zufahrt und Rückfahrt angegeben. Die oberen Passagen sind nur durch Steigspuren erschlossen; Trittsicherheit ist notwendig.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/quirl"
      }
    ]
  },
  "Törlspitze": {
    "group": "Venedigergruppe · Umbalkamm",
    "profileStatus": "Dokumentierte Route · Bike-Zufahrt ins Schwarzachtal",
    "description": "Der Normalanstieg auf die Törlspitze (3.052 m) führt vom Schwarzachtal über das Törler Kreuz und das Schwarze Törl zum Gipfel. Die Route ist einsam und oberhalb des Törler Kreuzes unmarkiert; Steinmänner dienen der Orientierung. Einige felsige Passagen am Grat lassen sich meist umgehen, eine Stelle verlangt Trittsicherheit.",
    "sources": [
      {
        "label": "3000er Osttirol – Törlspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Jagdhausalm – Schwarzachtal – Törler Kreuz – Schwarzes Törl – Törlspitze – zurück",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 25.6,
        "ascent": 1280,
        "descent": null,
        "total": 375,
        "up": 175,
        "down": 125,
        "difficulty": "Leicht laut Quelle · weglos / Trittsicherheit",
        "type": "Hin- und Rückweg · Bike-Zufahrt empfohlen",
        "description": "Von der Oberhausalm über die Jagdhausalm ins Schwarzachtal. Die Quelle empfiehlt ausdrücklich die Bike-Zufahrt: 9,5 km und rund 40 Minuten bis zum Abstellplatz; Rückfahrt rund 35 Minuten. Zu Fuß über einen schwer auffindbaren Steig zum Törler Kreuz, danach weglos über Rasenhänge zum Schwarzen Törl und links über den Grat zum Gipfel. Die Quelle nennt 25,6 km, 1.280 hm und 6:15 h Gesamtzeit (2:55 h Aufstieg, 2:05 h Abstieg), zusätzlich 40 Minuten Bike-Auf- und 35 Minuten Bike-Abfahrt. Die Gesamtzeit enthält somit Bike-Anteile.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze"
      }
    ]
  },
  "Vordere Kendlspitze": {
    "group": "Granatspitzgruppe · Gradötzkamm",
    "profileStatus": "Zwei getrennte Zustiegsvarianten · Bike und Bergbahn nicht vermischt",
    "description": "Die Vordere Kendlspitze (3.085 m) besitzt mehrere Zustiege. Der Anstieg von der Goldriedbahn über das Kals-Matreier Törl und die Kalser Höhe führt über schwarze Bergwege und kurze seilversicherte Passagen. Die Variante ab Großdorf über Kehreralm und Kehrers Hochalm nutzt ein E-Bike bis auf etwa 2.240 m; anschließend folgen steile Schutt- und Geröllpassagen sowie eine seilversicherte Gipfelstelle. Diese Zustiege und ihre Zeitangaben bleiben getrennt.",
    "sources": [
      {
        "label": "Almenrausch – Vordere Kendlspitze ab Goldriedbahn",
        "url": "https://www.almenrausch.at/touren/detail/vordere-kendlspitze-3085-m-von-der-goldriedbahn/"
      },
      {
        "label": "3000er Osttirol – Vordere Kendlspitze ab Kehrers Hochalm",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/vordere-kendlspitze1"
      }
    ],
    "routes": [
      {
        "name": "Goldried-Bergstation – Kals-Matreier Törl – Kalser Höhe – Nordwestflanke – Vordere Kendlspitze – zurück",
        "start": "Bergstation Goldriedbahn (2.146 m)",
        "distance": 19.6,
        "ascent": 1338,
        "descent": 1338,
        "total": 420,
        "up": 240,
        "down": 180,
        "difficulty": "Schwer · schwarze Bergwege / versicherte Passagen",
        "type": "Hin- und Rückweg · Bergbahnauffahrt separat",
        "description": "Von der Bergstation über das Kals-Matreier Törl und die Kalser Höhe zur Abzweigung Kendlspitze. Durch eine steile Schuttflanke und über zwei kurze drahtseilversicherte Passagen zum Gipfel; Rückweg über dieselbe Route. Almenrausch nennt 19,6 km, 1.338 hm im Auf- und Abstieg und 6:30–7:00 h Gesamtgehzeit (3:30–4:00 h bis zum Gipfel). Für Filter und Berechnungen wird der obere Zeitwert 7:00 h verwendet; die Auffahrt mit der Goldriedbahn ist nicht enthalten.",
        "source": "Almenrausch",
        "url": "https://www.almenrausch.at/touren/detail/vordere-kendlspitze-3085-m-von-der-goldriedbahn/"
      },
      {
        "name": "Großdorf – Kehreralm – Kehrers Hochalm – Hohes Törl – Vordere Kendlspitze – zurück",
        "start": "Parkplatz Gondelbahn Großdorf",
        "distance": 25.6,
        "ascent": 1740,
        "descent": null,
        "total": 385,
        "up": 165,
        "down": 110,
        "difficulty": "Schwer · seilversicherte Gipfelpassage",
        "type": "E-Bike & Hike · kombinierte Zeitangabe",
        "description": "Mit dem E-Bike über Temblerhof und Kehreralm zur Kehrers Hochalm (2.240 m); anschließend zu Fuß über das Hohe Törl und das Dürrenfeld zur steilen Rinne und seilversicherten Gipfelpassage. Die Quelle nennt 25,6 km, 1.740 hm und 6:25 h gesamt, davon 2:45 h Aufstieg und 1:50 h Abstieg zu Fuß; zusätzlich 60 Minuten Bike-Auffahrt und 50 Minuten Bike-Abfahrt. Die Gesamtzeit enthält somit 1:50 h Bike-Anteil.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/vordere-kendlspitze1"
      }
    ]
  },
  "Muntanitz (Großer)": {
    "group": "Granatspitzgruppe",
    "profileStatus": "Zwei getrennte Varianten · Hüttenanstieg und Gesamttour",
    "description": "Der Große Muntanitz (3.232 m) ist der höchste Gipfel der Granatspitzgruppe. Der Normalweg führt von der Sudetendeutschen Hütte über die Wellachköpfe und den Kleinen Muntanitz zum Gipfel. Auf der Nordseite des Kleinen Muntanitz liegt eine steile, mit Stahlseil gesicherte Schlüsselstelle. Die kurze Hüttenvariante und die lange Gesamttour ab Glanz sind getrennt erfasst.",
    "sources": [
      {
        "label": "3000er Osttirol – Großer und Kleiner Muntanitz",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz"
      },
      {
        "label": "Sudetendeutsche Hütte – Gipfeltouren und Zustiege",
        "url": "https://www.sudetendeutschehuette.com/dem-berg-entgegn"
      }
    ],
    "routes": [
      {
        "name": "Parkplatz Glanz – Äußere Steiner Alm – Sudetendeutsche Hütte – Wellachköpfe – Kleiner Muntanitz – Großer Muntanitz – zurück",
        "start": "Wanderparkplatz Glanz bei Matrei",
        "distance": 24.4,
        "ascent": 1690,
        "descent": 1690,
        "total": 600,
        "up": 340,
        "down": 260,
        "difficulty": "Schwer · alpine Bergtour mit seilversicherter Schlüsselstelle",
        "type": "Gesamttour ab Talparkplatz · Hin- und Rückweg",
        "description": "Vom Parkplatz Glanz über die Äußere Steiner Alm zur Sudetendeutschen Hütte. Weiter über das Hochplateau und den Muntanitzkamm zu den Wellachköpfen und zum Kleinen Muntanitz. Auf dessen Nordseite folgt eine steile, etwa 8–10 m hohe, mit Stahlseil gesicherte Passage; danach über die Scharte zum Großen Muntanitz. Rückweg über denselben Weg. 3000er Osttirol nennt 24,4 km, 1.690 hm und 10:00 h gesamt (5:40 h Aufstieg, 4:20 h Abstieg).",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz"
      },
      {
        "name": "Sudetendeutsche Hütte – Wellachköpfe – Kleiner Muntanitz – Großer Muntanitz – zurück",
        "start": "Sudetendeutsche Hütte (2.656 m)",
        "distance": 3.7,
        "ascent": 690,
        "descent": null,
        "total": 150,
        "up": null,
        "down": null,
        "difficulty": "Schwer · alpine Bergtour mit seilversicherter Schlüsselstelle",
        "type": "Hütten-Gipfeltour · Hin- und Rückweg",
        "description": "Kurzer Gipfelanstieg ab der Sudetendeutschen Hütte über die Wellachköpfe und den Kleinen Muntanitz. Auf der Nordseite des Kleinen Muntanitz muss die steile, mit Stahlseil gesicherte Passage überwunden werden. Die Hüttenwebsite nennt 3,7 km, 690 hm und ca. 2:30 h. Die Zustiegszeit zur Hütte ist nicht enthalten.",
        "source": "Sudetendeutsche Hütte",
        "url": "https://www.sudetendeutschehuette.com/dem-berg-entgegn"
      }
    ]
  },
  "Umbalfälle (bis Ahrner Kopf)": {
    "group": "Venedigergruppe",
    "profileStatus": "Zwei klar getrennte Ziele · Wasserfall-Rundweg und hochalpine Gipfeltour",
    "description": "Der ursprüngliche Excel-Eintrag bleibt unverändert. Er umfasst zwei sehr unterschiedliche Ziele ab Ströden: den leichten NaturKraftWeg zu den Umbalfällen (höchster Punkt 1.665 m) und als eigenständige, lange Bergtour den Ahrnerkopf (3.051 m). Die Kennwerte und Schwierigkeitsangaben werden nicht vermischt.",
    "sources": [
      {
        "label": "Osttirol Tourismus – NaturKraftWeg Umbalfälle",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/naturkraftweg-umbalfaelle"
      },
      {
        "label": "Alpintouren – Ahrnerkopf 3.051 m ab Ströden",
        "url": "https://www.alpintouren.com/AT2006/index.asp?CT=DETAIL&DetailTypID=1&LID=1&TourID=26757&TourTypID=1"
      }
    ],
    "routes": [
      {
        "name": "Parkplatz Ströden – NaturKraftWeg Umbalfälle – Parkplatz Ströden",
        "start": "Parkplatz Ströden (ca. 1.400 m)",
        "distance": 6,
        "ascent": 257,
        "descent": 257,
        "total": 150,
        "up": 90,
        "down": 60,
        "difficulty": "Leicht · Familienwanderung",
        "type": "Rundtour · Wasserfall-Wanderweg, kein Gipfelanstieg",
        "description": "Leichte Rundtour entlang der Isel durch das Umbaltal zu den Aussichtsplattformen an den Umbalfällen und zurück nach Ströden. Die offizielle Tourenangabe nennt 6,0 km, jeweils 257 hm im Auf- und Abstieg sowie 2:30 h Gesamtgehzeit (1:30 h Aufstieg, 1:00 h Abstieg). Höchster Punkt: 1.665 m. Der Zugang ist im Winter nicht möglich; im Sommer kann der Umbal-Shuttle die Wanderung abkürzen.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/naturkraftweg-umbalfaelle"
      },
      {
        "name": "Ströden – Umbaltal – Clarahütte – Kleine-Philipp-Reuter-Hütte – Vorderes Umbaltörl – Ahrnerkopf – zurück",
        "start": "Gebührenpflichtiger Parkplatz Ströden (1.403 m)",
        "distance": 26,
        "ascent": 1650,
        "descent": 1650,
        "total": 540,
        "up": null,
        "down": null,
        "difficulty": "Mittel · alpine Bergwanderung mit Blockkletterei bis UIAA I",
        "type": "Lange Gipfeltour · Hin- und Rückweg",
        "description": "Eigenständige hochalpine Gipfeltour auf den Ahrnerkopf (3.051 m). Von Ströden durch das Umbaltal über den Hüttenweg 911 und entlang der Umbalfälle zur Clarahütte. Weiter talein zur Kleinen-Philipp-Reuter-Hütte und zum Vorderen Umbaltörl. Von dort über den kurzen Südgrat mit leichter Blockkletterei bis UIAA I zum Gipfel. Die Quelle nennt 26 km, jeweils 1.650 hm im Auf- und Abstieg und 9:00 h Gesamtgehzeit. Diese Werte gehören ausschließlich zur Ahrnerkopf-Tour, nicht zum Wasserfall-Rundweg.",
        "source": "Alpintouren",
        "url": "https://www.alpintouren.com/AT2006/index.asp?CT=DETAIL&DetailTypID=1&LID=1&TourID=26757&TourTypID=1"
      }
    ]
  },
  "Goldeck": {
    "group": "Gailtaler Alpen / Latschurgruppe",
    "profileStatus": "Quellengeprüft · Tourenquelle mit Höhenwiderspruch",
    "description": "Der Rundweg ab Parkplatz Seetal führt über Kapelleralm und Gusenalm zum Seetaler Nock und weiter zum Goldeck; anschließend über Goldeckhütte und Martennock zurück. Die Tourenseite nennt als höchsten Punkt 2.103 m, obwohl sie das Goldeck mit 2.142 m ausdrücklich als Etappenziel aufführt. Der Excel-Gipfelwert 2.142 m bleibt maßgeblich; die Abweichung ist dokumentiert.",
    "sources": [
      {
        "label": "Bergfex – Goldeck-Gipfelrunde ab Seetal",
        "url": "https://www.bergfex.at/sommer/kaernten/touren/wanderung/5742%2Cgoldeck--gipfelrunde-vom-seetal-aus/"
      },
      {
        "label": "Sportberg Goldeck – Wandern",
        "url": "https://www.sportberg-goldeck.com/sommer/aktivitaeten/wandern/"
      }
    ],
    "routes": [
      {
        "name": "Parkplatz Seetal – Kapelleralm – Gusenalm – Seetaler Nock – Goldeck – Goldeckhütte – Martennock – Seetal",
        "start": "Parkplatz Seetal",
        "distance": 8.48,
        "ascent": 467,
        "descent": null,
        "total": 210,
        "up": null,
        "down": null,
        "difficulty": "Leicht",
        "type": "Rundtour",
        "description": "Über Weg 286 zur Kapelleralm und Gusenalm, weiter über die Bürstlböden und das Seetaler Nock zum Goldeck. Der Rückweg führt über Goldeckhütte und Martennock zum Parkplatz. Die Quelle nennt 8,48 km, 3:30 h und 467 hm Aufstieg; für die Rückkehr wird derselbe Rundweg beschrieben. Die Höhenmetadaten widersprechen dem ausdrücklich genannten Gipfelziel (2.103 m statt 2.142 m).",
        "source": "Bergfex",
        "url": "https://www.bergfex.at/sommer/kaernten/touren/wanderung/5742%2Cgoldeck--gipfelrunde-vom-seetal-aus/"
      }
    ]
  },
  "Mohar": {
    "group": "Goldberggruppe",
    "profileStatus": "Quellengeprüft · regionale Tourismusdaten",
    "description": "Der Mohar ist ein aussichtsreicher Gipfel der Goldberggruppe oberhalb des Astentals. Vom Sadnighaus führt der Weg über das Moharkreuz zum Gipfel; als Rundtour kann über das Göritzer Törl zurückgekehrt werden. Quellen verwenden teils 2.604 m, teils 2.605 m. Der unveränderte Excel-Wert 2.605 m wird beibehalten.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Mohar",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/mohar/"
      },
      {
        "label": "Gemeinde Mörtschach – Wanderungen im Astental",
        "url": "https://www.moertschach.gv.at/Wanderungen_im_Astental_1"
      },
      {
        "label": "Sadnighaus – Bergtouren",
        "url": "https://sadnighaus.at/berg-und-skitouren/"
      }
    ],
    "routes": [
      {
        "name": "Sadnighaus – Moharkreuz – Mohar – Göritzer Törl – Sadnighaus",
        "start": "Sadnighaus",
        "distance": 10.39,
        "ascent": 778,
        "descent": 878,
        "total": 270,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Rundtour",
        "description": "Vom Sadnighaus über den Panoramaweg zum Moharkreuz und weiter zum Gipfel. Der Rückweg führt über das Göritzer Törl. Österreichs Wanderdörfer nennt 10,39 km, 4,5 Stunden, 778 hm Aufstieg und 878 hm Abstieg. Die Gemeinde Mörtschach beschreibt den Gipfelanstieg als unschwierige alpine Wanderung, weist aber auf Länge und Höhenunterschied hin.",
        "source": "Österreichs Wanderdörfer / Gemeinde Mörtschach",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/mohar/"
      }
    ]
  },
  "Hochtristen": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Quellengeprüft · alpine Passagen beachten",
    "description": "Die Hochtristen ist ein Gipfel der Kreuzeckgruppe oberhalb der Emberger Alm. Die Rundtour führt über Naßfeldriegel, Rottörl und Sensentörl zum Gipfel und über Zweiseentörl sowie Kaserleiten zurück. Der Gipfelanstieg ist steil; Trittsicherheit ist erforderlich. Quellen beschreiben kurze felsige Passagen, teils mit leichter Kletterei. Der Excel-Wert 2.536 m bleibt unverändert.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Emberger Alm – Hochtristen",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/emberger-alm-hochtristen/"
      },
      {
        "label": "Alpintouren – Hochtristen",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_21593.html"
      },
      {
        "label": "Mapcarta / OpenStreetMap – Hochtristen",
        "url": "https://mapcarta.com/de/17897518"
      }
    ],
    "routes": [
      {
        "name": "Emberger Alm – Naßfeldriegel – Rottörl – Sensentörl – Hochtristen – Zweiseentörl – Emberger Alm",
        "start": "Emberger Alm / Gasthof Sattlegger",
        "distance": 9.7,
        "ascent": 930,
        "descent": 930,
        "total": 330,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Rundtour",
        "description": "Rundtour über die Hohe Gränte und das Rottörl zum Sensentörl und weiter zum Gipfel. Der Abstieg führt über Zweiseentörl und Kaserleiten zurück zur Emberger Alm. Die regionale Tourismusquelle nennt 9,3 km und 5,5 Stunden; eine weitere Tourenaufzeichnung nennt 9,7 km, 4:31 h und 837/858 hm. Konservativ werden der größere Strecken- und Höhenmeterwert sowie die längere Gehzeit verwendet. Der steile Gipfelanstieg erfordert Trittsicherheit.",
        "source": "Österreichs Wanderdörfer / Outdooractive",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/emberger-alm-hochtristen/"
      }
    ]
  },
  "Naßfeldriegel": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Quellengeprüft · Gipfelhöhe in Quellen abweichend",
    "description": "Der Naßfeldriegel liegt oberhalb der Emberger Alm in der Kreuzeckgruppe. Der markierte Anstieg führt vom Almgebiet über den Rücken und die ehemalige Lift-Bergstation zum Gipfel. Die Excel-Liste nennt 2.236 m, während regionale Tourenquellen und Karten 2.238 m angeben. Der ursprüngliche Wert 2.236 m bleibt erhalten; die Abweichung wird nicht automatisch korrigiert.",
    "sources": [
      {
        "label": "Emberger Alm – Wandertipps (PDF)",
        "url": "https://www.embergeralm.com/media/files/wandermappe-berg_-2019-.pdf#page=12"
      },
      {
        "label": "Outdooractive – Naßfeldriegel",
        "url": "https://www.outdooractive.com/de/route/wanderung/nationalpark-hohe-tauern/nassfeldriegel/1545796/"
      },
      {
        "label": "Bergtouren.net – Naßfeldriegel",
        "url": "https://bergtouren.net/poi/nassfeldriegel"
      }
    ],
    "routes": [
      {
        "name": "Emberger Alm – Naßfeldtörl – Naßfeldriegel – Emberger Alm",
        "start": "Emberger Alm",
        "distance": 4.6,
        "ascent": 500,
        "descent": 466,
        "total": 150,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg / Rundwegvariante",
        "description": "Vom Ausgangspunkt auf der Emberger Alm über den Almweg zum Wegweiser Naßfeldtörl B6. Anschließend über den Rücken zur ehemaligen Lift-Bergstation und direkt nach Norden zum Gipfel. Rückweg auf derselben Route oder als kleine Schleife über den oberen Startplatz und Speicherteich. Die Tourenmappe nennt 4,6 km, 2,5 Stunden und rund 500 hm; Outdooractive führt 500 hm Aufstieg und 466 hm Abstieg.",
        "source": "Emberger Alm / Outdooractive",
        "url": "https://www.embergeralm.com/media/files/wandermappe-berg_-2019-.pdf#page=12"
      }
    ]
  },
  "Zellinkopf": {
    "group": "Goldberggruppe",
    "profileStatus": "Quellengeprüft · Gratpassagen mit leichten Kletterstellen",
    "description": "Der Zellinkopf liegt in der Goldberggruppe oberhalb des Mölltals. Ein gut belegter Zugang führt von der Wallfahrtskirche Marterle über Lackneralm und den steilen Steig in die Einsattelung zwischen Zellinkopf und Hochnase. Der Gipfel ist über einen Vorgipfel erreichbar. Eine längere Gratvariante über den Leitenkopf enthält ausgesetzte Tritte und kurze leichte Kletterstellen. Gipfelhöhe 2.597 m.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Marterle – Zellinkopf",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/marterle-zellinkopf-leitenkopf-ebeneck/"
      },
      {
        "label": "Alpenverein – Tourenbericht Zellinkopf",
        "url": "https://www.alpenverein.at/steinnelke/berichte/2024/241012-Zellinkopf.php"
      },
      {
        "label": "Mapcarta / OpenStreetMap – Zellinkopf",
        "url": "https://mapcarta.com/de/18780114"
      }
    ],
    "routes": [
      {
        "name": "Marterle – Lackneralm – Zellinkopf – zurück",
        "start": "Wallfahrtskirche Marterle",
        "distance": 7.8,
        "ascent": 937,
        "descent": 937,
        "total": 360,
        "up": 180,
        "down": 180,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Von der Wallfahrtskirche Marterle über Weg 156 zur Lackneralm. Danach auf steilem, markiertem Pfad in die Einsattelung zwischen Zellinkopf und Hochnase und über einen Vorgipfel zum Gipfelkreuz. Die Tourismusquelle nennt 937 hm Aufstieg und Abstieg; der Gipfel wird nach etwa 3 Stunden erreicht. Die Rückkehr erfolgt über denselben Weg.",
        "source": "Österreichs Wanderdörfer",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/marterle-zellinkopf-leitenkopf-ebeneck/"
      },
      {
        "name": "Marterle – Leitenkopf – Zellinkopf – Gratvariante – Marterle",
        "start": "Wallfahrtskirche Marterle",
        "distance": 8.5,
        "ascent": 840,
        "descent": null,
        "total": 270,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Gratüberschreitung / Rundtour",
        "description": "Längere Variante über Leitenkopf und den Grat zum Zellinkopf. Zwischen Leitenkopf und Zellinkopf gibt es ausgesetzte Tritte und kurze leichte Kletterstellen; Trittsicherheit und Schwindelfreiheit sind erforderlich. Der Alpenverein-Tourenbericht nennt etwa 8,5 km, 840 hm und 4,5 Stunden.",
        "source": "Alpenverein Steinnelke",
        "url": "https://www.alpenverein.at/steinnelke/berichte/2024/241012-Zellinkopf.php"
      }
    ]
  },
  "Ankogel (Großer)": {
    "group": "Ankogelgruppe",
    "profileStatus": "Quellengeprüft · hochalpine Gipfeltour",
    "description": "Der Normalanstieg beginnt an der Bergstation der Ankogelbahn und führt über den Goslarerweg Nr. 502 und Weg Nr. 520 über das Lassacher Kees zur Radeckscharte. Über Blockhalden erreicht man den Kleinen Ankogel und anschließend über die Ostflanke den Großen Ankogel (3.252 m). Der Gipfelaufbau ist kein leichtes Gehgelände; Trittsicherheit und Schwindelfreiheit sind notwendig. Es handelt sich um eine hochalpine Tour mit Gletscher-/Firnquerung und leichten Kletterstellen.",
    "sources": [
      {
        "label": "Nationalpark Hohe Tauern – Wandertipps 2024, Auf den Ankogel",
        "url": "https://www.eggerhof-mallnitz.at/sites/default/files/anhaenge/2025/wanderfuhrernpk.pdf#page=23"
      },
      {
        "label": "Ankogel Mallnitz – Gipfelwanderung Ankogel",
        "url": "https://www.moelltaler-gletscher.at/fileadmin/resort_upload/moltaller/Content_pages/Folder/Sommerfolder_MGANK22.pdf#page=2"
      },
      {
        "label": "Deine Berge – Ankogel, Koordinaten",
        "url": "https://www.deine-berge.de/POI/Berg-Gipfel/Oesterreich/Ankogelgruppe/Hoehe-3252m/6778/Ankogel.html"
      }
    ],
    "routes": [
      {
        "name": "Bergstation Ankogelbahn – Lassacher Kees – Radeckscharte – Kleiner Ankogel – Großer Ankogel – zurück",
        "start": "Bergstation Ankogelbahn",
        "distance": 8.4,
        "ascent": 800,
        "descent": 800,
        "total": 330,
        "up": null,
        "down": null,
        "difficulty": "Schwer / hochalpin",
        "type": "Hin- und Rückweg",
        "description": "Von der Bergstation Richtung Goslarerweg Nr. 502 bis zur Abzweigung unterhalb des Lassacher Kees. Über Weg Nr. 520 und Blockhalden zur Radeckscharte, weiter zum Kleinen Ankogel und über die Ostflanke zum Hauptgipfel. Der Abstieg erfolgt auf demselben Weg. Der Nationalpark-Wanderführer nennt 8,4 km, 800 hm und 5,5 Stunden. Trittsicherheit und Schwindelfreiheit sind ausdrücklich erforderlich; die Tour ist hochalpin.",
        "source": "Nationalpark Hohe Tauern – Wandertipps 2024",
        "url": "https://www.eggerhof-mallnitz.at/sites/default/files/anhaenge/2025/wanderfuhrernpk.pdf#page=23"
      }
    ]
  },
  "Brennkogel": {
    "group": "Glocknergruppe",
    "profileStatus": "Quellengeprüft · hochalpine Bergtour",
    "description": "Der Brennkogel (3.018 m) wird vom Hochtor-Südportal über den Hochtorsattel bestiegen. Die Route folgt zunächst dem Kelten-, Römer- und Säumerweg, anschließend über alpine Moränen- und Kammlandschaft zum Gipfel. Die Großglockner Hochalpenstraßen-Gesellschaft nennt 8,1 km, 680 Höhenmeter und 5,5 Stunden. Die Quelle gibt keine getrennte Abstiegsbilanz an; diese bleibt daher offen.",
    "sources": [
      {
        "label": "Großglockner Hochalpenstraße – Wandern, Brennkogel",
        "url": "https://www.grossglockner.at/de/naturerlebnis-grossglockner/wandern-spazieren"
      },
      {
        "label": "Geofinder – Brennkogel, Gipfelkoordinaten",
        "url": "https://geofinder.ch/12156"
      }
    ],
    "routes": [
      {
        "name": "Hochtor-Südportal – Hochtorsattel – Brennkogel – zurück",
        "start": "Hochtor-Südportal",
        "distance": 8.1,
        "ascent": 680,
        "descent": null,
        "total": 330,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Vom Hochtor-Südportal über teils stufige Abschnitte des Kelten-, Römer- und Säumer-Lehrwegs zum Hochtorsattel (2.575 m). Anschließend durch hochalpine Landschaft vorbei an Seen, Moränen und über Kämme zum Brennkogel. Die offizielle Quelle nennt 8,1 km, 680 hm und 5,5 Stunden, aber keine gesonderten Abstiegswerte. Der fehlende Wert wird nicht geschätzt.",
        "source": "Großglockner Hochalpenstraße",
        "url": "https://www.grossglockner.at/de/naturerlebnis-grossglockner/wandern-spazieren"
      }
    ]
  },
  "Spielmann": {
    "group": "Glocknergruppe",
    "profileStatus": "Quellengeprüft · zwei Routenvarianten / Hochtor-Überschreitung",
    "description": "Der Spielmann (3.027 m) liegt auf der Grenze zwischen Kärnten und Salzburg. Der Gipfelanstieg führt vom Glocknerhaus über den Klagenfurter Jubiläumsweg in die Untere Pfandlscharte und über den zunehmend steilen Westkamm zum Gipfel. Der obere Abschnitt enthält kurze seilgesicherte Kletterstellen. Eine Verlängerung führt vom Gipfel über den Nordostkamm und die Brennkogelscharte zum Hochtor.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Spielmann",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/spielmann/"
      },
      {
        "label": "Alpenverein – Glocknerhaus, Gipfeltouren",
        "url": "https://www.alpenverein.at/glocknerhaus/"
      },
      {
        "label": "Deine Berge – Spielmann, Koordinaten",
        "url": "https://www.deine-berge.de/POI/Berg%2C-Gipfel/Oesterreich/Glocknergruppe/Hoehe-3027m/2335/Spielmann.html"
      }
    ],
    "routes": [
      {
        "name": "Glocknerhaus – Untere Pfandlscharte – Spielmann",
        "start": "Glocknerhaus",
        "distance": 9.29,
        "ascent": 1002,
        "descent": 617,
        "total": 330,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Tourenangabe · Routenende nicht eindeutig ausgewiesen",
        "description": "Vom Glocknerhaus auf dem Klagenfurter Jubiläumsweg (Weg Nr. 702) in die Untere Pfandlscharte. Von dort über den Westkamm, zuletzt über kurze seilgesicherte Kletterstellen, zum Gipfel. Die offizielle Tourenseite nennt 9,29 km, 5,5 Stunden, 1.002 hm Aufstieg und 617 hm Abstieg. Sie beschreibt einerseits den Rückweg auf derselben Route und nennt andererseits eine Fortsetzung über den Nordostkamm zum Hochtor. Da die Zahlen nicht eindeutig einer dieser Varianten zugeordnet sind, werden sie als offizielle Tourenangabe mit entsprechendem Hinweis geführt und nicht als zwei getrennte Routen ausgegeben.",
        "source": "Österreichs Wanderdörfer",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/spielmann/"
      }
    ]
  },
  "Kreuzeck": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Quellengeprüft · Gipfelzustieg ab Feldnerhütte",
    "description": "Das Kreuzeck (2.701 m) ist ein markanter Gipfel der Kreuzeckgruppe. Von der Feldnerhütte führt der Zustieg über den südseitigen Rücken zum Gipfel; der Weg verläuft teilweise über Blockgelände. Der Alpenvereinaktiv-Eintrag nennt für die Gipfelrunde ab der Hütte 3,8 km, 2:30 Stunden sowie jeweils 523 hm im Auf- und Abstieg.",
    "sources": [
      {
        "label": "Alpenvereinaktiv – Kreuzeck ab Feldnerhütte",
        "url": "https://www.outdooractive.com/en/route/mountain-hike/kreuzeck-gruppe/kreuzeck-from-feldnerhuette/10323533/"
      },
      {
        "label": "Alpenverein – Feldnerhütte, Touren",
        "url": "https://www.alpenverein.at/feldnerhuette/index.php"
      },
      {
        "label": "Geofinder – Kreuzeck, Gipfelkoordinaten",
        "url": "https://geofinder.ch/17219"
      }
    ],
    "routes": [
      {
        "name": "Feldnerhütte – Südgrat – Kreuzeck – zurück",
        "start": "Feldnerhütte",
        "distance": 3.8,
        "ascent": 523,
        "descent": 523,
        "total": 150,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Von der Feldnerhütte auf den südseitigen Rücken und über teilweise blockiges Gelände zum Gipfel. Der Alpenvereinaktiv-Eintrag nennt 3,8 km, 2:30 Stunden und jeweils 523 hm im Auf- und Abstieg. Die Tour ist als lokaler Gipfelzustieg ab der Hütte beschrieben.",
        "source": "Alpenvereinaktiv / Alpenverein",
        "url": "https://www.outdooractive.com/en/route/mountain-hike/kreuzeck-gruppe/kreuzeck-from-feldnerhuette/10323533/"
      }
    ]
  },
  "Törlkopf": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Quellengeprüft · Rundtour mit Orientierungsstellen",
    "description": "Der Törlkopf (2.440 m) wird vom Parkplatz kurz vor dem Speicher Wölla bestiegen. Die Rundtour führt über die Oberen Gößnitzer Hütten, Bärenebenhütte und Tresdorfer Wölla zum Trögertörl und Gipfel. Der Abstieg verläuft über den Nordostgrat und die östlichen Wald- und Almflanken zurück zum Ausgangspunkt. Zwischen Tresdorfer Wölla und Griedelsee ist die Wegfindung laut Tourenbeschreibung schwierig; einzelne Abschnitte sind schlecht markiert.",
    "sources": [
      {
        "label": "Tourenfex – Törlkopf",
        "url": "https://www.tourenfex.at/bergtouren/toerlkopf/index.php"
      },
      {
        "label": "Deine Berge – Törlkopf, Gipfelkoordinaten",
        "url": "https://www.deine-berge.de/POI/Berg-Gipfel/Oesterreich/Kreuzeckgruppe/Hoehe-2440m/43968/Toerlkopf.html"
      }
    ],
    "routes": [
      {
        "name": "Speicher Wölla – Obere Gößnitzer Hütten – Bärenebenhütte – Tresdorfer Wölla – Trögertörl – Törlkopf – Nordostgrat – Speicher Wölla",
        "start": "Parkplatz kurz vor dem Speicher Wölla",
        "distance": 11.6,
        "ascent": 1000,
        "descent": 1000,
        "total": 390,
        "up": 210,
        "down": 180,
        "difficulty": "Mittel",
        "type": "Rundtour",
        "description": "Vom Parkplatz zum Speicher Wölla und über den Waldsteig zu den Oberen Gößnitzer Hütten. Weiter über Bärenebenhütte und Tresdorfer Wölla zum Trögertörl und über den Südostrücken zum Gipfel. Der Abstieg führt über den Nordostgrat und die östlichen Wald- und Almflanken zurück zu den Oberen Gößnitzer Hütten. Die Tourenfex-Daten nennen 11,6 km, 6:30 Stunden sowie 1.000 hm im Auf- und Abstieg. Zwischen Tresdorfer Wölla und Griedelsee ist die Orientierung erschwert.",
        "source": "Tourenfex",
        "url": "https://www.tourenfex.at/bergtouren/toerlkopf/index.php"
      }
    ]
  },
  "Vorderer Geiselkopf": {
    "group": "Goldberggruppe",
    "profileStatus": "Quellengeprüft · hochalpine Bergtour",
    "description": "Der in der Excel-Liste als Vorderer Geiselkopf geführte Gipfel wird in regionalen Quellen auch als Vordere Geiselspitze bzw. Gesselkopf bezeichnet. Die Tour führt vom Parkplatz Jamnigalm über die Jamnighütte und den Tauernbach zur Hagener Hütte. Von dort über Westerfölke-Scharte zum Gipfel. Die regionale Tourismusquelle nennt 17,03 km, 8 Stunden und jeweils 1.300 hm im Auf- und Abstieg. Die Tour ist als schwer eingestuft; für weniger geübte Bergsteiger wird eine Führung empfohlen.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Vordere Geiselspitze (Gesselkopf)",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/vordere-geiselspitze-gesselkopf/"
      },
      {
        "label": "Outdooractive – Vordere Geiselspitze (Gesselkopf)",
        "url": "https://www.outdooractive.com/de/route/bergtour/nationalpark-hohe-tauern/vordere-geiselspitze-gesselkopf-/1504688/"
      },
      {
        "label": "Berge.info – Gipfelkoordinaten",
        "url": "https://www.berge.info/berg/vordere_geislspitze___vorderer_gesselkopf/57/2989"
      }
    ],
    "routes": [
      {
        "name": "Parkplatz Jamnigalm – Jamnighütte – Hagener Hütte – Westerfölke-Scharte – Vorderer Geiselkopf – zurück",
        "start": "Parkplatz Jamnigalm",
        "distance": 17.03,
        "ascent": 1300,
        "descent": 1300,
        "total": 480,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz über Serpentinen zur Jamnighütte und weiter auf Weg 113 zur Hagener Hütte. Anschließend auf Weg 135 an der Tauernglocke vorbei und über die Westerfölke-Scharte zum Gipfel. Die Tourismusquelle nennt 17,03 km, 8 Stunden sowie 1.300 hm im Auf- und Abstieg. Sie weist ausdrücklich auf die anspruchsvolle alpine Tour hin und empfiehlt weniger geübten Bergsteigern eine Führung.",
        "source": "Österreichs Wanderdörfer",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/vordere-geiselspitze-gesselkopf/"
      }
    ]
  },
  "Jukbichl": {
    "group": "Gailtaler Alpen",
    "profileStatus": "Quellengeprüft · Gipfelrunde ab Gailbergsattel",
    "description": "Der Jukbichl (1.889 m) liegt zwischen Drau- und Gailtal. Die regionale Tourenbeschreibung führt vom Gailbergsattel entlang des Gailtaler Höhenwegs über Forstwege und Almgelände zum Gipfel. Der Rückweg erfolgt auf derselben Route; als Alternative wird ein anderer markierter Weg genannt. Die Tourismusquelle weist 14,74 km sowie jeweils 906 hm im Auf- und Abstieg und 5 Stunden Gesamtzeit aus.",
    "sources": [
      {
        "label": "Nassfeld – Wanderung Jukbichl GS_N16",
        "url": "https://www.nassfeld.at/de/Tour/Jukbichl-GS_N16_t_52991"
      },
      {
        "label": "Österreichs Wanderdörfer – Jukbichl GS_N16",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/jukbichl-gs-n16/"
      }
    ],
    "routes": [
      {
        "name": "Gailbergsattel – Marktalm – Ochsenalm – Jukbichl – zurück",
        "start": "Gailbergsattel",
        "distance": 14.74,
        "ascent": 906,
        "descent": 906,
        "total": 300,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg; alternative Abstiegsvariante vorhanden",
        "description": "Vom Parkplatz am Gailbergsattel zunächst über Forstweg und Kehren, dann auf markiertem Wanderweg über die Marktalm und die Ochsenalm zum Gipfel. Die Rückkehr erfolgt laut Tourismusbeschreibung auf demselben Weg; als Alternative wird der Weg GS_N15 genannt.",
        "source": "Nassfeld / Österreichs Wanderdörfer",
        "url": "https://www.nassfeld.at/de/Tour/Jukbichl-GS_N16_t_52991"
      }
    ]
  },
  "Latschur": {
    "group": "Gailtaler Alpen",
    "profileStatus": "Quellengeprüft · Rundtour ab Neusach",
    "description": "Der Latschur (2.236 m) bietet einen Rundblick über den Weißensee und die umliegenden Gebirgsgruppen. Die regionale Tourenbeschreibung führt von der Umkehrschleife in Neusach über den Norduferbereich, die Stosia und den aussichtsreichen Gipfelrücken zum Gipfel. Der Rückweg erfolgt über die Techendorfer Alm und Ortsee. Für diese Variante werden rund 16 km, 1.291 hm Aufstieg, 1.292 hm Abstieg und 7,3 Stunden angegeben.",
    "sources": [
      {
        "label": "Nassfeld – GS_W7 Latschur ab Neusach",
        "url": "https://www.nassfeld.at/de/Tour/GS_W7-Latschur-ab-Neusach-zurueck-ueber-Ortsee_t_35043"
      },
      {
        "label": "Weissensee – Tourenguide Latschur",
        "url": "https://www.weissensee.com/de/Summer-World/Hike-World/Tourenguide/Infopoint-Dorfplatz-Neusach-Umkehrschleife-Sommer"
      },
      {
        "label": "Bergfex – GS_W7 Latschur",
        "url": "https://www.bergfex.at/sommer/kaernten/touren/wanderung/798134%2Cgsw7-latschur-ab-neusach--zurueck-ueber-ortsee/"
      }
    ],
    "routes": [
      {
        "name": "Neusach – Stosia – Latschur – Techendorfer Alm – Ortsee – Neusach",
        "start": "Umkehrschleife Neusach",
        "distance": 16.01,
        "ascent": 1291,
        "descent": 1292,
        "total": 438,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Rundtour",
        "description": "Von der Umkehrschleife in Neusach über den Norduferbereich und steile Waldsteige zur Stosia. Weiter über den freien Gipfelrücken zum Latschur; der Abstieg führt über die Techendorfer Alm und Ortsee zurück. Die Tourismusquelle nennt 16 km und 7,3 Stunden; die präziseren Routendaten führen 16,01 km und 1.291/1.292 hm. Eine abweichende Route ab Ortsee wird nicht mit dieser Rundtour vermischt.",
        "source": "Nassfeld / Weissensee",
        "url": "https://www.nassfeld.at/de/Tour/GS_W7-Latschur-ab-Neusach-zurueck-ueber-Ortsee_t_35043"
      }
    ]
  },
  "Eckkopf": {
    "group": "Goldberggruppe",
    "profileStatus": "Quellengeprüft · anspruchsvoller Gipfelanstieg",
    "description": "Der Eckkopf (2.871 m) liegt im Zirknitztal in den Hohen Tauern. Der Anstieg beginnt an der Brücke im Zirknitztal beziehungsweise saisonal am Schranken zum Kleinen Zirknitztal. Die Tour führt über alpine Hänge zum Gipfel; die letzten Meter verlangen laut regionaler Tourismusbeschreibung etwas Klettermut. Die Quelle weist 12,62 km, 1.300 hm Aufstieg, 1.364 hm Abstieg und 4 Stunden aus.",
    "sources": [
      {
        "label": "Österreichs Wanderdörfer – Eckkopf",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/eckkopf/"
      }
    ],
    "routes": [
      {
        "name": "Zirknitztal-Brücke – Kleines Zirknitztal – Eckkopf – zurück",
        "start": "Brücke im Zirknitztal / Schranken Kleines Zirknitztal",
        "distance": 12.62,
        "ascent": 1300,
        "descent": 1364,
        "total": 240,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Vom Ausgangspunkt im Zirknitztal über den markierten Zustieg in das alpine Gelände und zum Gipfel. Die letzten Meter erfordern laut Tourismusbeschreibung etwas Klettermut. Die veröffentlichte Tourenangabe nennt 12,62 km, 1.300 hm Aufstieg, 1.364 hm Abstieg und 4 Stunden; diese Werte werden unverändert als Quellenangabe geführt.",
        "source": "Österreichs Wanderdörfer / Nationalpark-Region Hohe Tauern",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/eckkopf/"
      }
    ]
  },
  "Obergailer Alm / Lesachtaler Mittagskofel": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Quellengeprüft · Gipfelroute ab Obergail",
    "description": "Der Lesachtaler Mittagskofel (2.251 m) ist ein eigenständiger Gipfel des Karnischen Hauptkamms. Der bestätigte Zugang ab Obergail beginnt beim Mühlenstüberl und führt über Steineckenalm und Bödenalm in Richtung Fleckenalm; der letzte Gipfelanstieg erfolgt von Westen. Der Rückweg verläuft auf derselben Route. Die Tourendaten nennen 18,9 km, 1.106 hm im Auf- und Abstieg sowie 7:30 Stunden. Der Excel-Eintrag bleibt mit seinem ursprünglichen zusammengesetzten Namen erhalten.",
    "sources": [
      {
        "label": "Alpenvereinaktiv – Lesachtaler Mittagskofel von Obergail",
        "url": "https://www.outdooractive.com/de/route/bergtour/karnischer-hauptkamm/lesachtaler-mittagskofel-2251-m-von-obergail/19876643/"
      },
      {
        "label": "Lesachtal – Bergtour Mittagskofel",
        "url": "https://www.lesachtal.com/de/Tour/Mittagskofel_t_35155"
      },
      {
        "label": "Österreichs Wanderdörfer – Mittagskofel",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/mittagskofel/"
      }
    ],
    "routes": [
      {
        "name": "Mühlenstüberl Obergail – Steineckenalm – Bödenalm – Fleckenalm – Mittagskofel – zurück",
        "start": "Parkplatz beim Mühlenstüberl, Obergail",
        "distance": 18.9,
        "ascent": 1106,
        "descent": 1106,
        "total": 450,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz beim Mühlenstüberl auf dem Forstweg Richtung Steineckenalm. Weiter über Bödenalm und Kaserfeldalm auf markiertem Steig zur Fleckenalm und von Westen zum Gipfel. Der Rückweg erfolgt entlang des Aufstiegs; ein alternativer steiler Abstieg ins Obergailer Tal ist in der Beschreibung erwähnt, aber nicht mit eigenen Kennwerten ausgewiesen.",
        "source": "Alpenvereinaktiv / Outdooractive",
        "url": "https://www.outdooractive.com/de/route/bergtour/karnischer-hauptkamm/lesachtaler-mittagskofel-2251-m-von-obergail/19876643/"
      }
    ]
  },
  "Feldseekopf": {
    "group": "Goldberggruppe",
    "profileStatus": "Quellengeprüft · Gipfelanstieg ab Flattach",
    "description": "Der Feldseekopf (2.864 m) liegt in der Goldberggruppe oberhalb von Flattach. Eine dokumentierte Bergtour führt von Flattach zum Gipfel und zurück. Die aktuelle Bergfex-Tourenaufzeichnung weist 11,6 km, 4:52 Stunden und 1.184 hm Aufstieg aus; die Tour wird als schwer eingestuft. Eine alternative Überschreitung über Feldseescharte und Hagenerhütte ist separat beschrieben und wird hier nicht mit der Flattach-Route vermischt.",
    "sources": [
      {
        "label": "Bergfex – Flattach – Feldseekopf",
        "url": "https://www.bergfex.at/sommer/kaernten/touren/wanderung/3177475%2Cflattach--feldseekopf/"
      },
      {
        "label": "Alpintouren – Jamnighütte – Feldseekopf – Hagenerhütte",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_19631.html"
      },
      {
        "label": "Bergtouren.net – Gipfelkoordinaten",
        "url": "https://bergtouren.net/poi/feldseekopf"
      }
    ],
    "routes": [
      {
        "name": "Flattach – Feldseekopf – zurück",
        "start": "Flattach",
        "distance": 11.6,
        "ascent": 1184,
        "descent": null,
        "total": 292,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Die Bergfex-Aufzeichnung führt von Flattach zum Feldseekopf und weist 11,6 km, 4:52 Stunden und 1.184 hm Aufstieg aus. Ein separater, belastbarer Abstiegswert wird in dieser Quelle nicht ausgewiesen und bleibt daher offen.",
        "source": "Bergfex Tour Generator",
        "url": "https://www.bergfex.at/sommer/kaernten/touren/wanderung/3177475%2Cflattach--feldseekopf/"
      }
    ]
  },
  "Polinik (Mölltaler)": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Quellengeprüft · Gipfelzustieg ab Polinikhütte",
    "description": "Der Mölltaler Polinik (2.784 m) ist der höchste Gipfel der Kreuzeckgruppe. Ein gut markierter Zustieg führt von der Polinikhütte (1.873 m) über Steig 326 in alpines Gelände, durch ein steiles Geröllkar und eine teilweise seilversicherte Gipfelrinne zum Grat. Der Alpenverein nennt rund 2½ Stunden von der Hütte zum Gipfel. Die Höhendifferenz beträgt 911 hm; eine belastbare Streckenlänge für genau diese Hüttenvariante ist in den verwendeten Quellen nicht angegeben.",
    "sources": [
      {
        "label": "Alpenverein – Polinikhütte und Gipfelzustieg",
        "url": "https://www.alpenverein.at/moelltal/huetten/index.php"
      },
      {
        "label": "Tourenfex – Mölltaler Polinik",
        "url": "https://www.tourenfex.at/bergtouren/moelltaler_polinik/"
      },
      {
        "label": "Alpintouren – Polinik ab Gh. Alpenheim",
        "url": "https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_18784.html"
      }
    ],
    "routes": [
      {
        "name": "Polinikhütte – Steig 326 – Mölltaler Polinik – zurück",
        "start": "Polinikhütte (1.873 m)",
        "distance": null,
        "ascent": 911,
        "descent": 911,
        "total": 300,
        "up": 150,
        "down": 150,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Von der Polinikhütte auf markiertem Steig zum Wegweiser Polinik und über Steig 326 durch Geröllgelände in die steile, teilweise seilversicherte Gipfelrinne. Weiter über den ausgesetzten Gipfelgrat zum Gipfel. Der Alpenverein nennt etwa 2½ Stunden für den Anstieg. Die 911 hm ergeben sich aus der dokumentierten Hütten- und Gipfelhöhe; eine Streckenlänge ist für diese Variante nicht ausgewiesen.",
        "source": "Alpenverein / Tourenfex",
        "url": "https://www.alpenverein.at/moelltal/huetten/index.php"
      }
    ]
  },
  "Reißkofel": {
    "group": "Gailtaler Alpen",
    "profileStatus": "Quellengeprüft · Gipfelrunde ab Jochalm",
    "description": "Der Reißkofel (2.371 m) ist der höchste Berg der Gailtaler Alpen. Der dokumentierte Zustieg ab Jochalm führt über die Jagdhütte Wurzen und den Alplspitz zum ausgesetzten Gipfelgrat. Die Nassfeld-Tourenbeschreibung nennt für die Rundtour 8 km, 4,8 Stunden und jeweils 1.013 hm im Auf- und Abstieg. Am Hochfleck und am Gipfelgrat sind Trittsicherheit und Schwindelfreiheit erforderlich; einzelne Passagen sind seilversichert.",
    "sources": [
      {
        "label": "Nassfeld – Reißkofel 2.371 m",
        "url": "https://www.nassfeld.at/de/Tour/Reisskofel-2371-m_t_35069"
      },
      {
        "label": "BergsteigerDörfer – Reißkofel ab Jochalm",
        "url": "https://www.bergsteigerdoerfer.org/1061-0-Mauthen-Reisskofel-2371m.html"
      },
      {
        "label": "ÖAV Obergailtal-Lesachtal – Reißkofel",
        "url": "https://www.oeav-obergailtal.at/2024/02/18/reisskofel/"
      }
    ],
    "routes": [
      {
        "name": "Jochalm – Jagdhütte Wurzen – Alplspitz – Reißkofel – Rundweg zurück",
        "start": "Jochalm / Jagdhütte Wurzen",
        "distance": 8,
        "ascent": 1013,
        "descent": 1013,
        "total": 288,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Rundtour",
        "description": "Von der Jochalm zur Jagdhütte Wurzen und über steile Kehren zum Alplspitz. Anschließend über den teils seilversicherten Steig und den ausgesetzten Gipfelgrat zum Gipfel. Der Abstieg erfolgt über den Gailtaler Höhenweg und den weiteren Rundweg zurück. Die Nassfeld-Quelle nennt 8 km, 4,8 Stunden und jeweils 1.013 hm im Auf- und Abstieg.",
        "source": "Nassfeld",
        "url": "https://www.nassfeld.at/de/Tour/Reisskofel-2371-m_t_35069"
      }
    ]
  },
  "Untere Valentinalm / Gailtaler Polinik": {
    "group": "Gailtaler Alpen",
    "profileStatus": "ÖAV-Routenbeschreibung · Kennwerte mit Quellenabweichungen",
    "description": "Der Gailtaler Polinik (2.332 m) wird vom Plöckenhaus über das Angerbachtal, den Grünsee, die Spielbodenalmen und das Spielbodentörl bestiegen. Der Schlussanstieg folgt dem Südostgrat; dort wird das Gelände felsig und geröllig. Trittsicherheit und Schwindelfreiheit sind am Gipfelgrat erforderlich. Die Quellen weichen bei Strecke und Höhenmetern voneinander ab; die Tourdaten der regionalen Wanderplattform werden deshalb als konkrete Routendaten angezeigt und die Abweichung ausdrücklich dokumentiert.",
    "sources": [
      {
        "label": "ÖAV Obergailtal-Lesachtal – Polinik von Süden",
        "url": "https://www.oeav-obergailtal.at/2024/02/18/polinik-von-sueden/"
      },
      {
        "label": "Österreichs Wanderdörfer – Polinik (2.332 m), GS_N18",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/polinik-2-332-m-gs-n18/"
      },
      {
        "label": "Alpenverein Villach – Tourenbericht Gailtaler Polinik",
        "url": "https://www.alpenverein.at/villach/alben/2023gal/2023_10_08_gailtaler-polinik/"
      }
    ],
    "routes": [
      {
        "name": "Plöckenhaus – Grünsee – Spielbodenalm – Spielbodentörl – Gailtaler Polinik",
        "start": "Plöckenhaus (1.244 m)",
        "distance": 9.74,
        "ascent": 1131,
        "descent": 1131,
        "total": 348,
        "up": 180,
        "down": null,
        "difficulty": "Mittel bis anspruchsvoll",
        "type": "Hin- und Rückweg · gleicher Weg",
        "description": "Vom Plöckenhaus durch das Angerbachtal am Grünsee vorbei und über die Untere sowie Obere Spielbodenalm zum Spielbodentörl. Von dort über den Südostgrat zum Gipfel; der letzte Abschnitt ist felsig und geröllig. Die regionale Tourenplattform nennt 9,74 km, 1.131 hm im Auf- und Abstieg und 5,8 Stunden Gesamtzeit. Der ÖAV nennt für den Aufstieg rund 3 Stunden und 1.021 hm; ein weiterer ÖAV-Tourenbericht nennt ca. 10,5 km und 1.100 hm. Die Quellenwerte sind nicht identisch und bleiben deshalb als Quellenabweichung sichtbar.",
        "source": "Österreichs Wanderdörfer / ÖAV",
        "url": "https://www.wanderdoerfer.at/kaernten/wanderweg/polinik-2-332-m-gs-n18/"
      }
    ]
  },
  "Creta di Cianevate (Kellerspitzen)": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Quellengeprüft · sehr schwierige, exponierte Route",
    "description": "Die Route führt vom Plöckenpass über Weg 171 zur Creta di Cianevate (Kellerspitzen). Die Ausgangsliste führt den Gipfel mit 2.774 m; die verwendete Routenseite nennt 2.769 m. Der Listenwert bleibt unverändert. Die Quelle stuft den Weg als sehr schwierig ein und beschreibt ausgesetzte, steile Passagen mit mehreren seilversicherten Abschnitten. Ihre Zustandsbeschreibung und Bilddokumentation stammen aus 2018; der aktuelle Zustand der Sicherungen ist damit nicht bestätigt. Die angegebenen 1.409 Höhenmeter und 4:50 Stunden beziehen sich auf den dokumentierten Anstieg. Eine belastbare Rückwegzeit, Abstiegs-Höhenmeter und Streckenlänge sind in dieser Quelle nicht ausgewiesen und werden nicht ergänzt.",
    "sources": [
      {
        "label": "Hike.uno – Plöckenpass: Creta della Chianevate / Kellerspitzen, Weg 171",
        "url": "https://www.hike.uno/hiking_tour/plockenpass_creta_della_chianevate___kellerspitzen_path_171/27/3063/7247"
      }
    ],
    "routes": [
      {
        "name": "Plöckenpass – Weg 171 – Creta di Cianevate / Kellerspitzen",
        "start": "Plöckenpass (1.360 m)",
        "distance": null,
        "ascent": 1409,
        "descent": null,
        "total": null,
        "up": 290,
        "down": null,
        "difficulty": "Sehr schwierig · ausgesetzt · seilversichert",
        "type": "Dokumentierter Gipfelanstieg · Rückwegwerte nicht ausgewiesen",
        "description": "Vom Plöckenpass auf Weg 171 über steile und ausgesetzte Passagen Richtung Kellerspitzen. Laut Quelle sind mehrere Abschnitte mit Stahlseilen gesichert; Helm und Klettersteigset werden in der Tourenbeschreibung als Ausrüstung genannt. Die 4:50 Stunden sind die angegebene Gehzeit zum Gipfel, keine bestätigte Gesamtzeit für Hin- und Rückweg. Die Zustandsbeschreibung der Sicherungen bezieht sich auf den Stand der Quelle aus 2018; vor einer Begehung ist der aktuelle Zustand eigenständig zu prüfen.",
        "source": "Hike.uno",
        "url": "https://www.hike.uno/hiking_tour/plockenpass_creta_della_chianevate___kellerspitzen_path_171/27/3063/7247"
      }
    ]
  },
  "Y-Weg-Alternative: Zietenkopf": {
    "group": "Kreuzeckgruppe",
    "profileStatus": "Zweite, eigenständige Route · Gemeindequelle 2025",
    "description": "Für diesen Listeneintrag sind zwei getrennte Anstiege dokumentiert. Die ursprüngliche Route ab Zwischenberger Sattel bleibt unverändert. Zusätzlich ist hier der Anstieg ab Kollnighof aufgenommen. Die Gemeindezeitung Nikolsdorf beschreibt den Weg über Girstner Moos, Straganzhütte und Damertörl zum Gipfel. Die Angaben beziehen sich auf den einfachen Anstieg; Rückwegdaten werden von der Quelle nicht ausgewiesen.",
    "sources": [
      {
        "label": "Gemeinde Nikolsdorf – Gemeindezeitung, November 2025 (Zietenkopf)",
        "url": "https://www.nikolsdorf.at/media/gemeindezeitung/Ausgabe_10_GZ_Nikolsdorf_100er_copy_2.pdf#page=49"
      }
    ],
    "routes": [
      {
        "name": "Kollnighof – Girstner Moos – Straganzhütte – Damertörl – Zietenkopf",
        "start": "Bergbauernhof Kollnig / Kollnighof (ca. 1.255 m)",
        "distance": 4.8,
        "ascent": 1214,
        "descent": 0,
        "total": 210,
        "up": 210,
        "down": null,
        "difficulty": "Mittel",
        "type": "Einfacher Anstieg; Rückweg nicht in den Quelldaten enthalten",
        "description": "Vom Kollnighof auf der Forststraße etwa 100 m westwärts, über Wiese und Wald zum Girstner-Moos-Hüttl und weiter zur Straganzhütte (1.870 m). Anschließend nordostwärts oberhalb der Waldgrenze zum Damertörl (2.319 m) und über den Grat zum Zietenkopf (2.483 m). Die Gemeindezeitung nennt 4,8 km, 1.214 hm Aufstieg und 3:30 h Gehzeit (SAC-Norm). Sie weist 0 hm Abstieg aus, da nur der Anstieg zum Gipfel beschrieben wird; Rückwegstrecke, Abstiegs-Höhenmeter und Rückwegzeit sind nicht angegeben.",
        "source": "Gemeindezeitung Nikolsdorf, November 2025",
        "url": "https://www.nikolsdorf.at/media/gemeindezeitung/Ausgabe_10_GZ_Nikolsdorf_100er_copy_2.pdf#page=49"
      }
    ]
  },
  "Rote Spitze": {
    "group": "Villgratner Berge",
    "profileStatus": "Offizielle Tourendaten · zwei getrennt dokumentierte Routen",
    "description": "Die Rote Spitze in den Villgratner Bergen wird mit zwei eigenständigen Zugängen geführt. Der Gipfelwert im Tourentitel beträgt 2.956 m; die offiziellen Tourenseiten nennen als höchsten Punkt der jeweiligen Route 2.948 m beziehungsweise 2.919 m. Diese Angaben werden nicht vermischt.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Rundwanderung Rote Spitze Überschreitung",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rundwanderung-rote-spitze-ueberschreitung-2956m"
      },
      {
        "label": "Osttirol Tourismus – Rote Spitze ab Unterstalleralm",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rote-spitze-2956-m"
      }
    ],
    "routes": [
      {
        "name": "Oberstaller Alm – Schlötterlenke – Rote Spitze – Normalweg – Oberstaller Alm",
        "start": "Parkplatz unterhalb der Oberstaller Alm",
        "distance": 7.8,
        "ascent": 1130,
        "descent": 1130,
        "total": 300,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Rundtour",
        "description": "Vom Parkplatz über die Oberstaller Alm zur Abzweigung Weiße Spitze und hinauf zur Schlötterlenke (2.725 m). Über den seilversicherten Steig zur Roten Spitze; Abstieg über den Normalweg zurück zur Oberstaller Alm. Die Quelle weist ausdrücklich auf den anspruchsvollen, seilversicherten Abschnitt hin.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rundwanderung-rote-spitze-ueberschreitung-2956m"
      },
      {
        "name": "Unterstalleralm – Oberstalleralm – Rote Spitze",
        "start": "Parkplatz Jausenstation Unterstalleralm",
        "distance": 10.2,
        "ascent": 1260,
        "descent": 1240,
        "total": 330,
        "up": 180,
        "down": 150,
        "difficulty": "Mittel",
        "type": "Tourenangabe mit Auf- und Abstiegswerten; Endpunkt der Quellseite ist der Gipfel",
        "description": "Über Weg 16 zur Oberstalleralm, zunächst durch Wald und anschließend steil über Almwiesen zum Kamm. Weiter über Blockwerk zu einem ausgesetzten, drahtseilgesicherten Schartl und in leichter Kletterei zum Gipfel. Die Quelle nennt 3:00 h Aufstieg und 2:30 h Abstieg, obwohl sie den Gipfel als Endpunkt aufführt; die Rückweglogik bleibt deshalb nicht vollständig eindeutig.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/rote-spitze-2956-m"
      }
    ]
  },
  "Toblacher Pfannhorn": {
    "group": "Villgratner Berge",
    "profileStatus": "Offizielle Tourendaten · Höhenangabe uneinheitlich",
    "description": "Der Anstieg führt vom Wallfahrtsort Kalkstein über Alfenalm und Ruschletalm zum Pfanntörl und über den felsigen, laut Quelle unschwierigen Nordwestgrat zum Gipfel. Der Tourentitel nennt 2.663 m, der höchste Punkt der Tourenseite 2.650 m.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Toblacher Pfannhorn",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-toblacher-pfannhorn-2663m"
      }
    ],
    "routes": [
      {
        "name": "Kalkstein – Alfenalm – Ruschletalm – Pfanntörl – Toblacher Pfannhorn",
        "start": "Parkplatz Kalkstein (1.640 m)",
        "distance": 9.8,
        "ascent": 1020,
        "descent": 1020,
        "total": 270,
        "up": 150,
        "down": 120,
        "difficulty": "Mittel",
        "type": "Tourenwerte mit Auf- und Abstiegsbilanz; Rückwegführung nicht separat beschrieben",
        "description": "Vom Wallfahrtsort Kalkstein auf Schotterweg zur Alfenalm und weiter zur Ruschletalm (1.915 m). Durch den Talschluss über die Hänge der Alfneralm zum Pfanntörl (2.508 m), anschließend über den felsigen, aber laut Quelle unschwierigen Nordwestgrat zum Gipfel. Die Quelle führt 1.020 hm bergauf und bergab sowie 4:30 h Gesamtzeit an, beschreibt den Rückweg jedoch nicht gesondert.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-toblacher-pfannhorn-2663m"
      }
    ]
  },
  "Hochgrabe": {
    "group": "Villgratner Berge",
    "profileStatus": "Offizielle Tourendaten · Höhenangabe uneinheitlich",
    "description": "Von der Volkzeiner Hütte führt der Anstieg über einen Steig und das Goldtrögele auf den Nordostrücken und zum Gipfel. Der Tourentitel nennt 2.951 m, der höchste Punkt der Tourenseite 2.925 m. Im Frühsommer können laut Quelle noch Schneefelder liegen.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Hochgrabe",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-hochgrabe-2951m"
      }
    ],
    "routes": [
      {
        "name": "Volkzeiner Hütte – Goldtrögele – Nordostrücken – Hochgrabe",
        "start": "Parkplatz Volkzeiner Hütte (1.880 m)",
        "distance": 11.2,
        "ascent": 1080,
        "descent": 1070,
        "total": 390,
        "up": 180,
        "down": 150,
        "difficulty": "Mittel",
        "type": "Tourenwerte mit Auf- und Abstiegsbilanz; Rückwegführung nicht separat beschrieben",
        "description": "Von der Volkzeiner Hütte zunächst auf dem Forstweg nordwestwärts, dann links über einen Steig und eine Steilstufe. An der Wegkreuzung nach Süden zum Goldtrögele und weiter über den Nordostrücken zum Gipfel. Die Quelle nennt 3:00 h Aufstieg und 2:30 h Abstieg sowie 1.070 hm bergab; der Rückweg wird im Beschreibungstext nicht gesondert erläutert.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-hochgrabe-2951m"
      }
    ]
  },
  "Marchkinkele": {
    "group": "Villgratner Berge",
    "profileStatus": "Offizielle Tourendaten",
    "description": "Der Weg führt von Kalkstein über die Alfenalm ins Marchental, über steile Wiesen zum Gissetörl und anschließend entlang des Grates zum Gipfel. Direkt neben dem Gipfel befindet sich die bewirtete Marchhütte.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Marchkinkele",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/marchkinkele"
      }
    ],
    "routes": [
      {
        "name": "Kalkstein – Alfenalm – Marchental – Gissetörl – Marchkinkele",
        "start": "Parkplatz Kalkstein (1.640 m)",
        "distance": 9.2,
        "ascent": 900,
        "descent": 870,
        "total": 240,
        "up": 120,
        "down": 120,
        "difficulty": "Mittel",
        "type": "Tourenwerte mit Auf- und Abstiegsbilanz; Rückwegführung nicht separat beschrieben",
        "description": "Vom Parkplatz auf Weg 8 über die Alfenalm bis zur Mündung des Marchenbaches. Links auf Weg 5a durch das Marchental und über steile Wiesen zum Gissetörl. Dort rechts auf Weg 5 dem Grat entlang zum Gipfel. Die Marchhütte liegt direkt neben dem Gipfel. Die Quelle nennt 2:00 h Aufstieg und 2:00 h Abstieg.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/marchkinkele"
      }
    ]
  },
  "Großer Leppleskofel": {
    "group": "Villgratner Berge",
    "profileStatus": "Offizielle Tourendaten",
    "description": "Kurze Gipfeltour ab der Mooseralm beziehungsweise Bergstation Mooserberg. Der Steig führt zur Ochsenlacke und anschließend über einen Kammausläufer zum Großen Leppleskofel.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Großer Leppleskofel",
        "url": "https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-grosser-leppleskofel-2881-m"
      }
    ],
    "routes": [
      {
        "name": "Mooseralm – Ochsenlacke – Kammausläufer – Großer Leppleskofel – zurück",
        "start": "Jausenstation Mooseralm / Bergstation Mooserberg",
        "distance": 3.8,
        "ascent": 440,
        "descent": 440,
        "total": 120,
        "up": 60,
        "down": 60,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Von der Bergstation Mooserberg beziehungsweise der Jausenstation Mooseralm auf einem Steig zur Ochsenlacke und weiter über den Kammausläufer zum Gipfel. Die Quelle weist denselben Ausgangs- und Endpunkt sowie 1:00 h Aufstieg und 1:00 h Abstieg aus.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/region-orte/alle-orte/obertilliach/wandern/detail/wanderung-grosser-leppleskofel-2881-m"
      }
    ]
  },
  "Fleischbachspitze": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · oberhalb des markierten Steigs weglos",
    "description": "Der Anstieg führt vom Parkplatz Oberhausalm über die obere Seebachalm in Richtung Barmer Hütte. Unterhalb des kleinen Sees wird der markierte Steig verlassen; über Geröll, Steinmänner und eine steile Schuttflanke geht es zum Gipfelrücken und über Felsbänder zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Fleischbachspitze",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/fleischbachspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – obere Seebachalm – Barmer-Hütte-Steig – Schuttflanke – Fleischbachspitze",
        "start": "Parkplatz Oberhausalm",
        "distance": 16,
        "ascent": 1390,
        "descent": null,
        "total": 415,
        "up": 225,
        "down": 165,
        "difficulty": "Mittel · oberhalb des Steigs weglos",
        "type": "Hin- und Rückweg",
        "description": "Über den Steig Richtung Barmer Hütte bis in den Bereich des kleinen Sees. Dort auf etwa 2.660 m rechts aus dem markierten Steig, über Geröll und den Rücken zur steilen Schuttflanke unter dem Gipfelgrat. Die letzten Meter führen über Felsbänder zum Gipfel. Bike-Zufahrt zur oberen Seebachalm ist in der Quelle als Teil der Tour beschrieben.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/fleischbachspitze"
      }
    ]
  },
  "Gamsspitze": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · wegloser Schuttanstieg und kurzer Gipfelgrat",
    "description": "Vom Parkplatz am Teischnitzbach führt die Route durch das Teischnitztal zur Bifangalm. Von dort über Viehsteig und Bachquerung in die steile Schuttflanke, weiter zur kleinen Scharte und über den kurzen Gipfelgrat.",
    "sources": [
      {
        "label": "3000er Osttirol – Gamsspitze",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gamsspitze"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifangalm – Schuttflanke – Gipfelgrat – Gamsspitze",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 20,
        "ascent": 1530,
        "descent": null,
        "total": 365,
        "up": 165,
        "down": 140,
        "difficulty": "Mittel · weglos / kurzer Gipfelgrat",
        "type": "Hin- und Rückweg",
        "description": "Durch das Teischnitztal zur Bifangalm (Bike-Zufahrt in der Quelle ausgewiesen). Anschließend über Viehsteig und Bachquerung in die steile Schuttflanke, links haltend zur kleinen Scharte und über den kurzen Gipfelgrat zum höchsten Punkt. Bei hoher Wasserführung kann die Bachquerung anspruchsvoll sein.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gamsspitze"
      }
    ]
  },
  "Gastacher Wände": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · ausgesetzter Gipfelgrat",
    "description": "Der Zustieg führt vom Parkplatz Bodenalm durch das Timmeltal zur Eisseehütte. Danach über steiles Schutt- und Blockgelände zur Scharte zwischen Zopetspitze und Gastacher Wänden und über den langen Gipfelgrat.",
    "sources": [
      {
        "label": "3000er Osttirol – Gastacher Wände",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/gastacher-waende"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Timmeltal – Eisseehütte – Scharte – Gipfelgrat – Gastacher Wände",
        "start": "Parkplatz Bodenalm",
        "distance": 17.4,
        "ascent": 1380,
        "descent": null,
        "total": 350,
        "up": 170,
        "down": 125,
        "difficulty": "Mittel · steile Schuttflanke und ausgesetzter Grat",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Bodenalm durch das Timmeltal (Bike-Zufahrt möglich) zur Eisseehütte. Unterhalb der Hütte dem Steig Richtung Zopetscharte folgen, dann über eine steile Schutt- und Blockflanke zur Scharte zwischen Zopetspitze und Gastacher Wänden. Der lange Gipfelgrat verlangt Trittsicherheit und Konzentration, besonders bei Nässe.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/gastacher-waende"
      }
    ]
  },
  "Glockhaus": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · unmarkiert mit brüchiger Schlüsselstelle",
    "description": "Von der Oberhausalm führt der Zustieg über die Arventalhütte in das hintere Arvental. Über Schutt und eine steile Rinne wird die Glockhausscharte erreicht; eine brüchige Rippe führt zum Gipfelgrat.",
    "sources": [
      {
        "label": "3000er Osttirol – Glockhaus",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/glockhaus"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Arventalhütte – Kar – Glockhausscharte – Gipfelgrat – Glockhaus",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 27,
        "ascent": 1330,
        "descent": null,
        "total": 360,
        "up": 165,
        "down": 120,
        "difficulty": "Mittel · unmarkiert, brüchige Schlüsselstelle",
        "type": "Hin- und Rückweg",
        "description": "Von der Oberhausalm mit dem Bike zur Arventalhütte. Zu Fuß taleinwärts, über Schutt zwischen den Bachrinnen in das Kar und durch eine steile Rinne zur Glockhausscharte. Den Grataufschwung links umgehen; eine brüchige Rippe führt zum Gipfelgrat und weiter zum Gipfel. Die Route ist unmarkiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/glockhaus"
      }
    ]
  },
  "Gradötzkogel": {
    "group": "Granatspitzgruppe",
    "profileStatus": "Dokumentierte markierte Gipfeltour ab der Sudetendeutschen Hütte",
    "description": "Kurzer Gipfelanstieg von der Sudetendeutschen Hütte über den markierten Steig in östlicher Richtung, über den Gletscherboden und eine Geländekuppe zur Gipfelflanke.",
    "sources": [
      {
        "label": "3000er Osttirol – Gradötzkogel",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/gradoetzkogel-2"
      }
    ],
    "routes": [
      {
        "name": "Sudetendeutsche Hütte – Steinerbach – Gradötzkogel",
        "start": "Sudetendeutsche Hütte",
        "distance": 4.2,
        "ascent": 410,
        "descent": null,
        "total": 130,
        "up": 75,
        "down": 55,
        "difficulty": "Leicht · markierter Steig",
        "type": "Hin- und Rückweg",
        "description": "Von der Sudetendeutschen Hütte ostwärts durch kuppiertes Gelände und über den Steinerbach. Über den ehemaligen Gletscherboden und eine Geländekuppe zur Abzweigung (Steinmann/Hinweistafel), danach über markierte Flanke zum Gipfel. Die Hüttenzustiege ab Glanz, Stein oder Adlerlounge sind nicht in den Tourenwerten enthalten.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/gradoetzkogel-2"
      }
    ]
  },
  "Gramul": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · gletscherfreier Zugang durch das Teischnitztal",
    "description": "Der gletscherfreie Anstieg führt vom Parkplatz am Teischnitzbach über die Bifangalm in den Karkessel und über steile Gras- und Schuttflanken zum Gramul.",
    "sources": [
      {
        "label": "3000er Osttirol – Gramul",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gramul"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifangalm – Karkessel – Gipfelflanke – Gramul",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 20.2,
        "ascent": 1640,
        "descent": null,
        "total": 400,
        "up": 185,
        "down": 150,
        "difficulty": "Mittel · weglos, steile Gipfelflanke",
        "type": "Hin- und Rückweg",
        "description": "Durch das Teischnitztal zur Bifangalm (Bike-Zufahrt laut Quelle möglich). Von dort über Viehsteig und Bachquerung in den Karkessel. Über die breite Schuttflanke und zuletzt steil über die Gipfelflanke oder etwas einfacher über den Gratrücken zum sandigen Gipfelplateau. Ab der Bifangalm fehlen Markierungen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gramul"
      }
    ]
  },
  "Südl. Gridenkarkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte Gipfelüberschreitung der drei Gridenkarköpfe",
    "description": "Vom Parkplatz beim Lucknerhaus führt der markierte Steig zur Elberfelder Hütte und weiter zur Kesselkeesscharte mit dem Gernot-Röhr-Biwak. Von dort über den Grat zum Südlichen Gridenkarkopf und optional weiter über die beiden weiteren Gridenkarköpfe.",
    "sources": [
      {
        "label": "3000er Osttirol – Südl. Gridenkarkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/gridenkarkoepfe"
      }
    ],
    "routes": [
      {
        "name": "Lucknerhaus – Elberfelder Hütte – Kesselkeesscharte – Südlicher Gridenkarkopf",
        "start": "Parkplatz Lucknerhaus",
        "distance": 13.2,
        "ascent": 1070,
        "descent": null,
        "total": 350,
        "up": 190,
        "down": 160,
        "difficulty": "Leicht laut Quelle · Blockgelände und Grat",
        "type": "Hin- und Rückweg",
        "description": "Vom Lucknerhaus auf markiertem Steig Richtung Elberfelder Hütte und weiter zur Kesselkeesscharte mit dem Gernot-Röhr-Biwak. Von der Scharte über Blockgelände zum Südlichen Gridenkarkopf (3.031 m), dem höchsten der drei Gridenkarköpfe. Die Quelle beschreibt zusätzlich die Gratüberschreitung zu Mittel- und Nordgipfel; diese ist in den Basiswerten enthalten.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/gridenkarkoepfe"
      }
    ]
  },
  "Große Ohrenspitze": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · markierter Zustieg, wegloses Trümmerkar",
    "description": "Von Erlsbach über das Patscher Tal zur Barmer Hütte. Weiter Richtung Jägerscharte, dann weglos durch das Trümmerkar zur Remscheidscharte und über den Nordwestgrat zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Große Ohrenspitze",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/grosse-ohrenspitze"
      }
    ],
    "routes": [
      {
        "name": "Erlsbach – Patscher Tal – Barmer Hütte – Remscheidscharte – Nordwestgrat – Große Ohrenspitze",
        "start": "Parkplatz Mautstelle Erlsbach",
        "distance": 22.4,
        "ascent": 1550,
        "descent": null,
        "total": 430,
        "up": 210,
        "down": 155,
        "difficulty": "Mittel · Trümmerkar und gesicherter Grat",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Erlsbach über das Patscher Tal (Bike-Zufahrt bis zur Materialseilbahn möglich) und den markierten Steig zur Barmer Hütte. Weiter Richtung Jägerscharte, dann rechts in das Trümmerkar und über Blockgelände zur Remscheidscharte. Der Schlussanstieg erfolgt über den Nordwestgrat; die Schlüsselstelle ist mit einer Eisenkette gesichert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/grosse-ohrenspitze"
      }
    ]
  },
  "Großer Hexenkopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · ab Eisseehütte unmarkiert",
    "description": "Vom Parkplatz Bodenalm durch das Timmeltal zur Eisseehütte. Danach über Rasenhänge und Moränenwälle, durch Blockgelände und eine steile Rinne zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Großer Hexenkopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/grosser-hexenkopf"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Timmeltal – Eisseehütte – Moränenwall – Gipfelrinne – Großer Hexenkopf",
        "start": "Parkplatz Bodenalm",
        "distance": 18.2,
        "ascent": 1610,
        "descent": null,
        "total": 425,
        "up": 215,
        "down": 155,
        "difficulty": "Mittel · weglos, Steinschlaggefahr",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Bodenalm durch das Timmeltal (Bike-Zufahrt zur Materialseilbahn möglich) zur Eisseehütte. Vor der Hütte dem Steig Richtung Bonn-Matreier-Hütte folgen, dann weglos über Rasenhänge und Moränenwall ins Blockgelände. Der weitere Anstieg führt über eine steile Rinne zum Gipfel; ab der Eisseehütte ist die Route unmarkiert und in der Rinne besteht Steinschlaggefahr.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/grosser-hexenkopf"
      }
    ]
  },
  "Grüner Kopf": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · weglos ab Bifanghütte",
    "description": "Vom Parkplatz am Teischnitzbach durch das Teischnitztal zur Bifanghütte. Danach über Viehsteig, steile Rasenhänge und Blockgelände in eine Scharte und über den Gipfelgrat zum Grünen Kopf.",
    "sources": [
      {
        "label": "3000er Osttirol – Grüner Kopf",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gruener-kopf"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifanghütte – Rasenhänge – Scharte – Grüner Kopf",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 18,
        "ascent": 1370,
        "descent": null,
        "total": 315,
        "up": 135,
        "down": 100,
        "difficulty": "Leicht laut Quelle · weglos ab der Hütte",
        "type": "Hin- und Rückweg",
        "description": "Durch das Teischnitztal zur Bifanghütte (Bike-Zufahrt empfohlen). Hinter der Hütte über Viehsteig und Bachquerung taleinwärts, dann weglos über steile Rasenhänge und Blockgelände in eine Scharte. Die ersten Felsen am Gipfelgrat werden umgangen; danach zum Gipfel. Ab der Hütte gibt es keine Markierungen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/gruener-kopf"
      }
    ]
  },
  "Hohes Kreuz": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Ostgrat als Schlüsselpassage",
    "description": "Von Ströden über Islitzer Alm und Umbalfälle zur Clarahütte. Danach steil über die Hänge oberhalb der Isel in das Achselkörle und über den Ostgrat zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Hohes Kreuz",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Clarahütte – Achselkörle – Ostgrat – Hohes Kreuz",
        "start": "Parkplatz Ströden",
        "distance": 20.6,
        "ascent": 1760,
        "descent": null,
        "total": 585,
        "up": 315,
        "down": 260,
        "difficulty": "Mittel · ausgesetzter Ostgrat",
        "type": "Hin- und Rückweg",
        "description": "Von Ströden über Islitzer Alm und Umbalfälle zur Clarahütte. Über einen steilen Hang auf der anderen Bachseite und durch die Schuttflanke unter der Achsel in das Achselkörle. Anschließend über den Ostgrat zum Gipfel. Die Markierungen sind abschnittsweise spärlich; der Ostgrat ist die Schlüsselpassage. Die Quelle beschreibt alternativ einen längeren, unmarkierten Abstieg durch das Dabertal.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"
      }
    ]
  },
  "Hohes Kreuz (Venediger)": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Ostgrat als Schlüsselpassage",
    "description": "Von Ströden über Islitzer Alm und Umbalfälle zur Clarahütte. Danach steil über die Hänge oberhalb der Isel in das Achselkörle und über den Ostgrat zum Gipfel. Dieser Eintrag bleibt als eigenständige Originalbezeichnung erhalten.",
    "sources": [
      {
        "label": "3000er Osttirol – Hohes Kreuz (Venediger)",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Clarahütte – Achselkörle – Ostgrat – Hohes Kreuz",
        "start": "Parkplatz Ströden",
        "distance": 20.6,
        "ascent": 1760,
        "descent": null,
        "total": 585,
        "up": 315,
        "down": 260,
        "difficulty": "Mittel · ausgesetzter Ostgrat",
        "type": "Hin- und Rückweg",
        "description": "Von Ströden über Islitzer Alm und Umbalfälle zur Clarahütte. Über einen steilen Hang auf der anderen Bachseite und durch die Schuttflanke unter der Achsel in das Achselkörle. Anschließend über den Ostgrat zum Gipfel. Die Markierungen sind abschnittsweise spärlich; der Ostgrat ist die Schlüsselpassage. Die Quelle beschreibt alternativ einen längeren, unmarkierten Abstieg durch das Dabertal. Originaleintrag wird nicht mit dem gleichnamigen Eintrag zusammengeführt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"
      }
    ]
  },
  "Kalser Bärenkogel": {
    "group": "Granatspitzgruppe",
    "profileStatus": "Dokumentierte schwere hochalpine Route · langer ausgesetzter Verbindungsgrat",
    "description": "Vom Parkplatz an der Abzweigung ins Landecktal führt die Route über steile Rasenhänge und Blockgelände zu den Gipfelbereichen. Der lange Verbindungsgrat vom Nordwestgipfel zum Hauptgipfel enthält Kletterstellen im zweiten Schwierigkeitsgrad.",
    "sources": [
      {
        "label": "3000er Osttirol – Kalser Bärenkogel",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/kalser-baerenkogel"
      }
    ],
    "routes": [
      {
        "name": "Landecktal – Rasenhang – Blockgelände – Nordwestgipfel – Verbindungsgrat – Kalser Bärenkogel",
        "start": "Parkplatz Abzweigung Landecktal",
        "distance": 19,
        "ascent": 1700,
        "descent": null,
        "total": 450,
        "up": 230,
        "down": 165,
        "difficulty": "Schwer · ausgesetzter Grat, Kletterstellen II",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz an der Abzweigung ins Landecktal über einen zunächst weglosen Rasenhang und einen nur teilweise erkennbaren Steig zum See. Danach weglos über Block- und Felsgelände zum Nordwestgipfel. Der lange, teils ausgesetzte Verbindungsgrat zum Hauptgipfel weist Kletterstellen im II. Schwierigkeitsgrad auf; die Quelle empfiehlt konzentriertes Gehen und eventuell Seilsicherung. Keine Markierungen oder Hütten.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/kalser-baerenkogel"
      }
    ]
  },
  "Keeseck": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · unmarkierter Anstieg ab Ochsenhof",
    "description": "Von Erlsbach beziehungsweise Oberhausalm über die Almstraße und eine Jagdhütte in das Almgelände Im Ochsenhof. Anschließend über Steinmänner und Blockgelände zum Gipfelgrat.",
    "sources": [
      {
        "label": "3000er Osttirol – Keeseck",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/keeseck"
      }
    ],
    "routes": [
      {
        "name": "Erlsbach – Oberhausalm – Jagdhütte – Im Ochsenhof – Keeseck",
        "start": "Parkplatz Mautstelle Erlsbach (alternativ Oberhausalm)",
        "distance": 23.4,
        "ascent": 1620,
        "descent": null,
        "total": 385,
        "up": 170,
        "down": 125,
        "difficulty": "Mittel · unmarkiert, einzelne Steinmänner",
        "type": "Hin- und Rückweg",
        "description": "Von Erlsbach oder dem Parkplatz Oberhausalm über die Almstraße zur Jagdhütte. Ein Steiglein führt zu Steinmännern und in das Almgelände Im Ochsenhof. Querung des flachen Geländes nach rechts, anschließend über unmarkiertes Block- und Schuttgelände zum Gipfelgrat und zum Keeseck. Bike-Zufahrt wird in der Quelle als Zeitverkürzung erwähnt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/keeseck"
      }
    ]
  },
  "Keeskopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · markierter Zustieg ab Lienzer Hütte",
    "description": "Vom Parkplatz Seichenbrunn zur Lienzer Hütte, weiter über den Debantbach und den Noßbergerweg zur Niederen Gradenscharte. Von dort über den Gipfelanstieg zum Keeskopf.",
    "sources": [
      {
        "label": "3000er Osttirol – Keeskopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/keeskopf"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Lienzer Hütte – Debantbach – Noßbergerweg – Niedere Gradenscharte – Keeskopf",
        "start": "Parkplatz Seichenbrunn",
        "distance": 17.4,
        "ascent": 1410,
        "descent": null,
        "total": 395,
        "up": 200,
        "down": 150,
        "difficulty": "Leicht laut Quelle · markierter Steig, Gipfelanstieg mit Trittsicherheit",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Seichenbrunn zur Lienzer Hütte (Bike-Zufahrt möglich). Von der Hütte über den Debantbach und den markierten Noßbergerweg über Grasrücken und Steinkar zur Niederen Gradenscharte. Der Schlussanstieg zum Keeskopf erfordert Trittsicherheit und Schwindelfreiheit.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/keeskopf"
      }
    ]
  },
  "Kleiner Rotstein": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · unmarkiert durch das Fleischbachtal",
    "description": "Von der Oberhausalm über die Jagdhausalm in das hintere Fleischbachtal. Danach weglos über eine steile Gras- und Gebüschflanke und steiniges Gelände zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Kleiner Rotstein",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/kleiner-rotstein"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Jagdhausalm – hinteres Fleischbachtal – Kleiner Rotstein",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 20.4,
        "ascent": 1280,
        "descent": null,
        "total": 365,
        "up": 180,
        "down": 130,
        "difficulty": "Mittel · weglos, Steinschlag- und Rutschgefahr",
        "type": "Hin- und Rückweg",
        "description": "Von der Oberhausalm mit dem Bike bis oberhalb der Jagdhausalm. Weitermarsch in das hintere Fleischbachtal, Bachquerung und Aufstieg über eine steile Gras- und Gebüschflanke. Weiter über Steigspuren, Geröll und Blockgelände zum Gipfel. Die Route ist weitgehend unmarkiert; bei Nässe besteht Abrutschgefahr.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/kleiner-rotstein"
      }
    ]
  },
  "Kratzenberg": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · langer Zustieg aus dem Innergschlöss",
    "description": "Vom Matreier Tauernhaus über den Steig entlang des Viltragenbachs und weiter Richtung Thüringer Hütte und Schwarzkopfscharte. Der obere Teil führt über steileres Block- und Firngelände zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Kratzenberg",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kratzenberg"
      }
    ],
    "routes": [
      {
        "name": "Matreier Tauernhaus – Innergschlöss – Viltragenbach – Thüringer Hütte – Schwarzkopfscharte – Kratzenberg",
        "start": "Parkplatz Matreier Tauernhaus",
        "distance": 25.2,
        "ascent": 1520,
        "descent": null,
        "total": 455,
        "up": 230,
        "down": 170,
        "difficulty": "Mittel · hochalpin, Steigeisen je nach Verhältnissen",
        "type": "Hin- und Rückweg",
        "description": "Vom Matreier Tauernhaus in das Innergschlöss und über den Steig entlang des Viltragenbachs. Im Bereich der Abzweigungen Richtung Prager Hütten weiter Richtung Thüringer Hütte und Schwarzkopfscharte. Der obere Abschnitt führt über steileres Gelände und Reste des Viltragenkees; je nach aperen Verhältnissen können Steigeisen nötig sein. Die Quelle weist auf mögliche alternative Hüttentaxi-/Bike-Zustiege hin.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kratzenberg"
      }
    ]
  },
  "Kristallspitze": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · unmarkiert mit leichten Kletterstellen",
    "description": "Vom Parkplatz am Teischnitzbach durch das Teischnitztal in das Untere und Obere Beil. Über eine steile Flanke zur Scharte zwischen Säulspitze und Kristallspitze und weiter zum Gipfelgrat.",
    "sources": [
      {
        "label": "3000er Osttirol – Kristallspitze",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Unteres Beil – Oberes Beil – Scharte – Kristallspitze",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 16,
        "ascent": 1385,
        "descent": null,
        "total": 320,
        "up": 140,
        "down": 100,
        "difficulty": "Mittel · weglos, leichte Kletterstellen",
        "type": "Hin- und Rückweg",
        "description": "Durch das Teischnitztal (Bike-Zufahrt in der Quelle beschrieben) bis in den Bereich der Brücke und weiter zu Fuß über Viehsteig ins Untere Beil. Über einen sandigen Abhang in das Obere Beil und über eine steile Flanke zur Scharte zwischen Säulspitze und Kristallspitze. Die Tour ist unmarkiert; am Gipfelgrat sind leichte Kletterstellen zu überwinden.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze"
      }
    ]
  },
  "Kristallwand": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · markierter, teilweise seilversicherter Südostgrat",
    "description": "Von Gruben durch das Frosnitztal zur Badener Hütte. Weiter über die Ufermoräne des Frosnitzkees in den Talkessel und über den markierten, teilweise seilversicherten Südostgrat zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Kristallwand",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kristallwand"
      }
    ],
    "routes": [
      {
        "name": "Gruben – Frosnitztal – Katalalm – Badener Hütte – Südostgrat – Kristallwand",
        "start": "Parkplatz Gruben",
        "distance": 32.6,
        "ascent": 2150,
        "descent": null,
        "total": 500,
        "up": 210,
        "down": 155,
        "difficulty": "Mittel · teilweise seilversicherter Grat",
        "type": "Hin- und Rückweg",
        "description": "Von Gruben auf dem Weg Richtung Badener Hütte durch das Frosnitztal, vorbei an der Katalalm bis zum Ende des Fahrwegs. Weiter zur Badener Hütte und oberhalb der Hütte am Speichersee und der Ufermoräne des Frosnitzkees in den Talkessel. Über den markierten Südostgrat mit mehreren seilversicherten Passagen zum Gipfel. Als Tagestour empfiehlt die Quelle die Bike-Zufahrt; alternativ Übernachtung auf der Badener Hütte.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kristallwand"
      }
    ]
  },
  "Leibnitzer Rotspitze": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte schwere hochalpine Route · vier Gipfel mit ausgesetzter Überschreitung",
    "description": "Vom Parkplatz Leibnitzbachbrücke über den markierten Steig zur Hochschoberhütte und weiter in den Kessel unterhalb der Staniskascharte. Von dort zum ersten Gipfel und über den ausgesetzten Grat zum höchsten, dritten Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Leibnitzer Rotspitze",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/leibnitzer-rotspitzen"
      }
    ],
    "routes": [
      {
        "name": "Leibnitzbachbrücke – Hochschoberhütte – Staniskascharte – Leibnitzer Rotspitzen",
        "start": "Parkplatz Leibnitzbachbrücke",
        "distance": 17.2,
        "ascent": 1440,
        "descent": null,
        "total": 365,
        "up": 185,
        "down": 125,
        "difficulty": "Schwer · ausgesetzte Kletterstellen II–III",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Leibnitzbachbrücke über den markierten Steig zur Hochschoberhütte. Weiter in den Kessel unterhalb der Staniskascharte und vor der Scharte links zum ersten Gipfel. Die Überschreitung umfasst vier Gipfel; der dritte ist laut Quelle der höchste. Der Grat ist ausgesetzt und weist Kletterstellen im II. bis III. Schwierigkeitsgrad auf; Seil wird empfohlen. Die Basisdaten beziehen sich auf die dokumentierte Tour bis zum höchsten Punkt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/leibnitzer-rotspitzen"
      }
    ]
  },
  "Steinrastl": {
    "group": "Villgrater Berge",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Quelle beschreibt eine Skitour, keine Sommerwanderung",
    "description": "Für diesen Kandidateneintrag liegt in der verwendeten Quelle nur eine Skitourenbeschreibung vor. Sie wird ausdrücklich nicht als Sommerwanderroute empfohlen oder dargestellt. Eine eigenständige Sommerroute ist derzeit nicht hinterlegt.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Steinrastl (Skitour)",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-steinrastl-2184m"
      }
    ],
    "routes": [
      {
        "name": "Bergen – Flatsch – Schwarzmoos – Steinrastl (Skitour, keine Sommerwanderung)",
        "start": "Bergen (Bachhäusl)",
        "distance": 6.5,
        "ascent": 710,
        "descent": 700,
        "total": 270,
        "up": 150,
        "down": 120,
        "difficulty": "Leicht",
        "type": "Skitour · nicht als Sommerroute verwenden",
        "description": "Die Quelle beschreibt diese Linie als Skitour. Sie ist daher keine bestätigte Sommerwanderroute und darf nicht als solche für eine Wanderplanung verwendet werden.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/skitour-steinrastl-2184m"
      }
    ]
  },
  "Große Kinigat": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Tourenbeschreibung führt vom Parkplatz Rauchenbach durch das Erschbaumertal über Tscharre, Hintersattel und Filmoorsattel zum versicherten Gipfelaufbau.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Große Kinigat",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/grosse-kinigat-2689-m"
      }
    ],
    "routes": [
      {
        "name": "Rauchenbach – Erschbaumertal – Tscharre – Hintersattel – Filmoorsattel – Große Kinigat",
        "start": "Parkplatz Rauchenbach/Kartitsch",
        "distance": 8.5,
        "ascent": 1250,
        "descent": 80,
        "total": 420,
        "up": 240,
        "down": 180,
        "difficulty": "Schwer",
        "type": "Gipfelanstieg / Punktziel",
        "description": "Durch das Erschbaumertal bis zum Talschluss, in Kehren zur Tscharre und auf Weg 403 zum Hintersattel. Weiter zum Filmoorsattel, südlich der Königswand über Geröll und durch eine steile Schotterhalde zu einer rund 100 m langen versicherten Passage und hinauf zum Europakreuz. Die Tourendaten der Quelle weisen einen Gipfelanstieg als Punktziel aus.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/grosse-kinigat-2689-m"
      }
    ]
  },
  "Eggenkofel": {
    "group": "Lienzer Dolomiten / Gailtaler Alpen",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Tourenbeschreibung beschreibt den Hauptgipfelanstieg ab der alten Pfarrkirche in Untertilliach über Kircher Almen und Hals in eine steile Rinne.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Eggenkofel",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-eggenkofel-hauptgipfel-2591m"
      }
    ],
    "routes": [
      {
        "name": "Untertilliach/Kirchberg – Kircher Almen – Hals – Eggenkofel",
        "start": "Alte Pfarrkirche Untertilliach/Kirchberg",
        "distance": 5.8,
        "ascent": 1040,
        "descent": null,
        "total": null,
        "up": 240,
        "down": null,
        "difficulty": "Schwer",
        "type": "Gipfelanstieg / Hin- und Rückweg",
        "description": "Von der alten Pfarrkirche dem Forstweg und anschließend dem Steig zu den Kircher Almen folgen. Weiter zum Hals; dort beginnt eine steile Rinne. Über Schotter und Blockgestein zum Hauptgipfel. Trittsicherheit und Schwindelfreiheit sind erforderlich.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-eggenkofel-hauptgipfel-2591m"
      }
    ]
  },
  "Blauspitze": {
    "group": "Glocknergruppe",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Gipfeltour bietet zwei Zustiegsvarianten ab Adlerlounge beziehungsweise Bergrestaurant Blauspitz; der direkte Grat ist ausgesetzt und teilweise versichert.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Blauspitze",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-zur-blauspitze-2575-m"
      }
    ],
    "routes": [
      {
        "name": "Adlerlounge – Kals-Matreier-Törl – Kalser Höhe – Blauspitze",
        "start": "Adlerlounge (2.421 m)",
        "distance": 4.2,
        "ascent": 400,
        "descent": 240,
        "total": 260,
        "up": 170,
        "down": 40,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg · zwei offizielle Varianten",
        "description": "Von der Adlerlounge über Kals-Matreier-Törl und Kalser Höhe auf dem markierten Steig mit Seilsicherungen Richtung Weißer Knopf und über einen ausgesetzten Grat zum Gipfel. Als weniger ausgesetzte Alternative nennt die Quelle den Weg 25a über das Bergrestaurant Blauspitz und den Aussig-Teplitzerweg AV 516. Die Quelle empfiehlt die Tour nur bei gutem Wetter.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-zur-blauspitze-2575-m"
      }
    ]
  },
  "Kleiner Zunig": {
    "group": "Venedigergruppe / Zunigkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Tourenbeschreibung startet beim Parkplatz Guggenberg und führt über Zunigalm, Zunigsee und Zunigtörl zum Gipfelbereich.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Kleiner Zunig",
        "url": "https://www.osttirol.com/aktiv-outdoor/weitere-aktivitaeten/schneeschuhwandern/detail/wanderung-kleiner-zunig-2442m"
      }
    ],
    "routes": [
      {
        "name": "Guggenberg – Zunigalm – Zunigsee – Zunigtörl – Kleiner Zunig",
        "start": "Parkplatz Guggenberg, Matrei in Osttirol",
        "distance": 13.6,
        "ascent": 1300,
        "descent": 1300,
        "total": 390,
        "up": null,
        "down": null,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Guggenberg über Steig oder Forstweg zur Zunigalm. Weiter den Markierungen Richtung Zunigsee und zum Zunigtörl folgen; von dort über den Gipfelanstieg zum Kleinen Zunig. Die Tourenquelle nennt 13,6 km, 1.300 hm im Auf- und Abstieg und 6:30 h Gesamtgehzeit.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/weitere-aktivitaeten/schneeschuhwandern/detail/wanderung-kleiner-zunig-2442m"
      }
    ]
  },
  "Porze": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Osttiroler Rundtour führt vom Klapfsee über Porzehütte und Tilliacher Joch zur Südostflanke und über einen versicherten Klettersteig auf den Gipfel; der Rückweg erfolgt über den Austriaweg.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Porze",
        "url": "https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/rundwanderung-porze-ueber-klettersteig-2589m"
      }
    ],
    "routes": [
      {
        "name": "Klapfsee – Porzehütte – Tilliacher Joch – Camoscio-Klettersteig – Porze – Austriaweg – Porzescharte",
        "start": "Parkplatz Klapfsee",
        "distance": null,
        "ascent": 900,
        "descent": 900,
        "total": 300,
        "up": 180,
        "down": 120,
        "difficulty": "Schwer · Klettersteig",
        "type": "Rundtour",
        "description": "Vom Klapfsee in etwa 40 Minuten zur Porzehütte und weiter zum Tilliacher Joch. Über die alte Militärstraße zur Porze-Ostwand und über den Klettersteig Camoscio zum Grat und Gipfel. Der Abstieg erfolgt auf italienischer Seite und über den Austriaweg zur Porzescharte, anschließend über Weg 17 und den Karnischen Höhenweg zurück zur Porzehütte. Die Quelle nennt 5 h und 900 hm im Auf- und Abstieg; eine Streckenlänge wird nicht angegeben.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/region-orte/bekannte-taeler-und-regionen/villgratental/wandern/detail/rundwanderung-porze-ueber-klettersteig-2589m"
      }
    ]
  },
  "Strasskopf": {
    "group": "Schobergruppe",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Tour führt von der Roaneralm über die Winklerner Alm und steile Almwiesen zum Gipfel.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Strasskopf",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/von-der-roaneralm-zum-strasskopf-2401-m"
      }
    ],
    "routes": [
      {
        "name": "Roaneralm – Winklerner Alm – Strasskopf",
        "start": "Parkplatz Roaneralm",
        "distance": 5.1,
        "ascent": 484,
        "descent": 484,
        "total": 210,
        "up": 120,
        "down": 90,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Roaneralm den Schildern Richtung Strasskopf folgen. Nach rund zehn Minuten die Winklerner Alm rechts liegen lassen und über steile Almwiesen zum Gipfel aufsteigen.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/von-der-roaneralm-zum-strasskopf-2401-m"
      }
    ]
  },
  "Figerhorn": {
    "group": "Glocknergruppe",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Gipfeltour startet beim Parkplatz Glocknerwinkel und folgt dem Wendelin-Weingartner-Weg über Greiwiesen und Grei Bühel zum Gipfelrücken.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Figerhorn",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-figerhorn"
      }
    ],
    "routes": [
      {
        "name": "Glocknerwinkel – Wendelin-Weingartner-Weg – Greiwiesen – Grei Bühel – Figerhorn",
        "start": "Parkplatz Glocknerwinkel",
        "distance": 6.64,
        "ascent": 811,
        "descent": 808,
        "total": 360,
        "up": 180,
        "down": 180,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Vom Lucknerhaus beziehungsweise Parkplatz Glocknerwinkel über den Wendelin-Weingartner-Weg in Serpentinen zu den Greiwiesen. Weiter zum Grei Bühel und nordwärts über die Gipfelflanke und den Gratrücken zum Gipfel. Die Quelle empfiehlt die Tour nur bei gutem Wetter.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-figerhorn"
      }
    ]
  },
  "Speikboden": {
    "group": "Deferegger Alpen / Lasörlingkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Tour startet im Ortszentrum von St. Veit in Defereggen und führt über Oberholz und Speikbodenhütte auf den Gipfelrücken.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Speikboden",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-speikboden-2660m-7443"
      }
    ],
    "routes": [
      {
        "name": "St. Veit – Oberholz – Speikbodenhütte – Speikboden",
        "start": "St. Veit in Defereggen (Dorfplatz)",
        "distance": 17,
        "ascent": 1190,
        "descent": 1180,
        "total": 360,
        "up": 210,
        "down": 150,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Vom Dorfplatz westwärts und über Oberholz auf Forst- und Almwegen zur Speikbodenhütte. Nördlich der Hütte an einer Heuscheune und einem Wegkreuz vorbei über Almwiesen zum steilen Gipfelhang und über den Gipfelrücken zum höchsten Punkt.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/hike-speikboden-2660m-7443"
      }
    ]
  },
  "Dorfberg": {
    "group": "Karnischer Hauptkamm / Gailtaler Alpen",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Rundtour beginnt in St. Oswald, führt über die Ochsenwiesen zum Gipfel und über den Grenzland-Wanderweg zurück.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Dorfberg",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-dorfberg"
      }
    ],
    "routes": [
      {
        "name": "St. Oswald – Ochsenwiesen – Dorfberg – Rauchenbach – St. Oswald",
        "start": "Parkplatz St. Oswald",
        "distance": 17.6,
        "ascent": 770,
        "descent": 770,
        "total": 330,
        "up": 180,
        "down": 150,
        "difficulty": "Mittel",
        "type": "Rundtour",
        "description": "Vom Ortsteil St. Oswald rechts an der Schlepplifttrasse vorbei auf Weg 229 zu den Ochsenwiesen und weiter zum Dorfberggipfel. Vom Gipfel ein Stück zurück und auf Weg 12 Richtung Rauchenbach; über Grenzland-Wanderweg und Wiesenweg zurück nach St. Oswald.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/gipfelwanderung-dorfberg"
      }
    ]
  },
  "Rotenkogel": {
    "group": "Venedigergruppe / Lasörlingkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; Tourenroute als Orientierung",
    "description": "Der Gipfeleintrag bleibt als Kandidat gekennzeichnet. Die offizielle Kurzroute führt ab Adlerlounge über einen steilen, markierten Höhenweg zum aussichtsreichen Gipfel.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Rotenkogel",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/summit-hike-rotenkogel-2762m-8924"
      }
    ],
    "routes": [
      {
        "name": "Adlerlounge – markierter Höhenweg – Rotenkogel",
        "start": "Adlerlounge, Kals am Großglockner",
        "distance": 3.9,
        "ascent": 383,
        "descent": 383,
        "total": 180,
        "up": null,
        "down": null,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Mit der Gondelbahn zur Adlerlounge auffahren. Von dort führt ein steiler, markierter Höhenweg zum Rotenkogel. Die Quelle weist die Tour als anspruchsvolle Gipfeltour für erfahrene Bergwanderer aus.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/summit-hike-rotenkogel-2762m-8924"
      }
    ]
  },
  "Westl. Klammerkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Die dokumentierte Tour verbindet den Westlichen mit dem Südlichen Klammerkopf. Der Anstieg erfolgt von Seichenbrunn über Lienzer Hütte und Niedere Gradenscharte; die Überschreitung ist ausgesetzt und enthält Kletterstellen im oberen II. Grad.",
    "sources": [
      {
        "label": "3000er Osttirol – Westl. Klammerkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Lienzer Hütte – Niedere Gradenscharte – Westlicher und Südlicher Klammerkopf",
        "start": "Parkplatz Seichenbrunn",
        "distance": 19.2,
        "ascent": 1440,
        "descent": null,
        "total": 460,
        "up": 215,
        "down": 200,
        "difficulty": "Mittel+ · Gratkletterei bis UIAA II+",
        "type": "Hin- und Rückweg · Überschreitung beider Klammerköpfe",
        "description": "Vom Parkplatz Seichenbrunn zur Lienzer Hütte (Bike-Zufahrt möglich), weiter über den markierten Steig zur Niederen Gradenscharte und zum Gartlsee. Danach weglos durch Blockgelände und über eine steile Rinne zum Westlichen Klammerkopf. Die Überschreitung zum Südlichen Klammerkopf führt über ausgesetzte Kletterstellen bis zum oberen II. Grad; Rückweg über Abstiegsrinne und zurück zur Lienzer Hütte.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe"
      }
    ]
  },
  "Südl. Klammerkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Die dokumentierte Tour verbindet den Südlichen mit dem Westlichen Klammerkopf. Der Anstieg erfolgt zunächst zum Westlichen Klammerkopf; anschließend über ausgesetzte Kletterstellen im oberen II. Grad zum Südlichen Klammerkopf.",
    "sources": [
      {
        "label": "3000er Osttirol – Südl. Klammerkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Lienzer Hütte – Niedere Gradenscharte – Westlicher und Südlicher Klammerkopf",
        "start": "Parkplatz Seichenbrunn",
        "distance": 19.2,
        "ascent": 1440,
        "descent": null,
        "total": 460,
        "up": 215,
        "down": 200,
        "difficulty": "Mittel+ · Gratkletterei bis UIAA II+",
        "type": "Hin- und Rückweg · Überschreitung beider Klammerköpfe",
        "description": "Vom Parkplatz Seichenbrunn zur Lienzer Hütte (Bike-Zufahrt möglich), weiter über den markierten Steig zur Niederen Gradenscharte und zum Gartlsee. Danach weglos durch Blockgelände und über eine steile Rinne zum Westlichen Klammerkopf. Die Überschreitung zum Südlichen Klammerkopf führt über ausgesetzte Kletterstellen bis zum oberen II. Grad; Rückweg über Abstiegsrinne und zurück zur Lienzer Hütte.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/klammerkoepfe"
      }
    ]
  },
  "Kristallkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Vom Parkplatz Rubisoi führt die Route mit Bike-Zufahrt durch das Lesachtal. Danach über teilweise markierte Steige und wegloses Blockgelände mit Steinmännern zum Gipfel; am Gipfelgrat sind einzelne ausgesetzte Stellen zu beachten.",
    "sources": [
      {
        "label": "3000er Osttirol – Kristallkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/kristallkopf"
      }
    ],
    "routes": [
      {
        "name": "Rubisoi – Lesachalm – Lesachtal – Blockgelände – Kristallkopf",
        "start": "Parkplatz Rubisoi",
        "distance": 19.2,
        "ascent": 1580,
        "descent": null,
        "total": 410,
        "up": 200,
        "down": 145,
        "difficulty": "Mittel · weglos im oberen Blockgelände",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Rubisoi mit dem Bike über die Lesachalm weiter taleinwärts. Dem Steig Richtung Böses Weibl/Tschadinhorn folgen und im oberen Bereich in teilweise wegloses Blockgelände wechseln. Steinmänner helfen bei der Orientierung; der Gipfelgrat ist überwiegend einfach, stellenweise etwas ausgesetzt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/kristallkopf"
      }
    ]
  },
  "Glödis": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Der Normalanstieg führt von Seichenbrunn über die Lienzer Hütte auf markiertem Steig in das Kar unter dem Glödis. Der Südostgrat ist als Klettersteig mit Passagen B und einzelnen Stellen C versichert.",
    "sources": [
      {
        "label": "3000er Osttirol – Glödis",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/gloedis"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Lienzer Hütte – Glödiskar – Südostgrat – Glödis",
        "start": "Parkplatz Seichenbrunn",
        "distance": 17,
        "ascent": 1530,
        "descent": null,
        "total": 405,
        "up": 210,
        "down": 150,
        "difficulty": "Mittel · Klettersteig B, einzelne Stellen C",
        "type": "Hin- und Rückweg",
        "description": "Von Seichenbrunn mit dem Bike zur Lienzer Hütte. Über den markierten Steig taleinwärts und durch das Kar unter dem Glödis zum Einstieg am Südostgrat. Der Klettersteig ist überwiegend B, einzelne Passagen erreichen C; Trittsicherheit und Schwindelfreiheit erforderlich.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/gloedis"
      }
    ]
  },
  "Hoher Prijakt": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Für den Hohen Prijakt sind zwei dokumentierte Zustiege hinterlegt: der markierte Normalanstieg von der Hochschoberhütte sowie die längere, teilweise weglosere Variante über Pitschedboden und Barrenegg-Scharte.",
    "sources": [
      {
        "label": "3000er Osttirol – Hoher Prijakt",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/hoher-prijakt2"
      },
      {
        "label": "3000er Osttirol – Hoher Prijakt",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/hoher-prijakt1"
      }
    ],
    "routes": [
      {
        "name": "Leibnitzbachbrücke – Hochschoberhütte – Hoher Prijakt",
        "start": "Parkplatz Leibnitzbachbrücke",
        "distance": 8.3,
        "ascent": 1400,
        "descent": null,
        "total": 360,
        "up": 175,
        "down": 130,
        "difficulty": "Leicht laut Quelle · markierter Steig",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Leibnitzbachbrücke möglichst mit dem Bike zum oberen Parkplatz und weiter zur Hochschoberhütte. Von dort über ein kleines Hochtal, Blockgelände und eine steile, markierte Geröllflanke zum Gipfel. Die Route ist bis zum Gipfel gut markiert; an wenigen Stellen werden die Hände benötigt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/hoher-prijakt2"
      },
      {
        "name": "Oberalkus – Pitschedboden – Barrenegg-Scharte – Hoher Prijakt",
        "start": "Kapelle Oberalkus",
        "distance": 24,
        "ascent": 1780,
        "descent": null,
        "total": 380,
        "up": 145,
        "down": 105,
        "difficulty": "Mittel · teilweise weglos",
        "type": "Hin- und Rückweg · Zustieg über Pitschedboden",
        "description": "Von der Kapelle Oberalkus über den Fahrweg zum Pitschedboden (Bike-Zufahrt verkürzt den Zustieg). Über Taberbach und Alkuser-See-Zulauf in ein Hochtal, dann über Grasrücken und Blockgelände zur Scharte zwischen Barrenegg und Hohem Prijakt. Der obere Abschnitt ist nur teilweise durch Steinmänner markiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/hoher-prijakt1"
      }
    ]
  },
  "Ralfkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Vom Parkplatz Rubisoi führt die Route mit Bike-Zufahrt zur Lesachalm und weiter durch das Ralftal zum Schobertörl. Der Gipfelanstieg verläuft über steilen Schutt und eine Felsrinne mit Kletterstellen im II. Grad.",
    "sources": [
      {
        "label": "3000er Osttirol – Ralfkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/ralfkopf"
      }
    ],
    "routes": [
      {
        "name": "Rubisoi – Lesachalm – Ralftal – Schobertörl – Ralfkopf",
        "start": "Parkplatz Rubisoi",
        "distance": 17,
        "ascent": 1520,
        "descent": null,
        "total": 415,
        "up": 215,
        "down": 165,
        "difficulty": "Mittel · Kletterstellen II, Steinschlaggefahr",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Rubisoi mit dem Bike zur Lesachalm, dann über die Brücke und auf dem Steig zum Schobertörl. Durch das Ralftal entlang der Seitenmoräne bis etwa 2.700 m. Der weitere Anstieg führt über einen steilen Schutthang und eine Felsrinne mit Kletterstellen im II. Grad zum Gipfelgrat; lockeres Gestein und Steinschlag beachten.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/ralfkopf"
      }
    ]
  },
  "Hoher Perschitzkopf": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Die dokumentierte Route beginnt in Seichenbrunn und führt über die Niedere Gradenscharte und die Wangenitzseehütte zur Kreuzseescharte. Von dort ist der Gipfelanstieg markiert und laut Quelle ohne besondere Schwierigkeiten.",
    "sources": [
      {
        "label": "3000er Osttirol – Hoher Perschitzkopf",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/perschitzkopf"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Niedere Gradenscharte – Wangenitzseehütte – Kreuzseescharte – Hoher Perschitzkopf",
        "start": "Parkplatz Seichenbrunn",
        "distance": 15,
        "ascent": 1445,
        "descent": null,
        "total": 460,
        "up": 265,
        "down": 195,
        "difficulty": "Leicht laut Quelle · markierter Steig",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Seichenbrunn über den Steig Richtung Wangenitzseehütte und weiter zur Niederen Gradenscharte. Zwischen Kreuzsee und Wangenitzsee zur Hütte, anschließend oberhalb des Kreuzsees zur Kreuzseescharte und über den markierten Gipfelanstieg zum Hohen Perschitzkopf.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/perschitzkopf"
      }
    ]
  },
  "Tschadinhorn": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Vom Parkplatz Rubisoi über die Lesachalm führt ein durchgehend markierter Steig über Wald, Bergwiesen und den Gipfelrücken zum Tschadinhorn. Die Bike-Zufahrt ins Lesachtal verkürzt den langen Talzustieg.",
    "sources": [
      {
        "label": "3000er Osttirol – Tschadinhorn",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/tschadinhorn"
      }
    ],
    "routes": [
      {
        "name": "Rubisoi – Lesachalm – Bergwiesen – Gipfelrücken – Tschadinhorn",
        "start": "Parkplatz Rubisoi",
        "distance": 14.6,
        "ascent": 1440,
        "descent": null,
        "total": 380,
        "up": 200,
        "down": 165,
        "difficulty": "Leicht laut Quelle · markierter Steig",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Rubisoi mit dem Bike auf dem Almweg zur Lesachalm. Dort beginnt der markierte Steig, zunächst steil durch den Wald, dann über Bergwiesen und den Rasenrücken zur Gipfelflanke. Die Route ist durchgehend markiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/tschadinhorn"
      }
    ]
  },
  "Debantgrat": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Der Anstieg führt von Seichenbrunn über die Lienzer Hütte und den Karboden Gartl zum Schobertörl. Über den Viehkofel wird der Hauptgipfel des Debantgrats erreicht.",
    "sources": [
      {
        "label": "3000er Osttirol – Debantgrat",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/debantgrat"
      }
    ],
    "routes": [
      {
        "name": "Seichenbrunn – Lienzer Hütte – Gartl – Schobertörl – Viehkofel – Debantgrat",
        "start": "Parkplatz Seichenbrunn",
        "distance": 18,
        "ascent": 1380,
        "descent": null,
        "total": 395,
        "up": 200,
        "down": 150,
        "difficulty": "Leicht laut Quelle · markierter Steig bis Viehkofel",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Seichenbrunn zur Lienzer Hütte (Bike-Zufahrt möglich). Über den Steig Richtung Glödis/Hochschober in den Talschluss und durch den Karboden Gartl zum Schobertörl. Von dort rechts zum Viehkofel und weiter über den Grat zum Hauptgipfel; Trittsicherheit erforderlich.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/debantgrat"
      }
    ]
  },
  "Kleinschober": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Vom Parkplatz Leibnitzbachbrücke über die Hochschoberhütte und das Leibnitztörl zum Schobertörl. Der Gipfelanstieg beginnt am Grat und erfordert Trittsicherheit und Schwindelfreiheit.",
    "sources": [
      {
        "label": "3000er Osttirol – Kleinschober",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/kleinschober"
      }
    ],
    "routes": [
      {
        "name": "Leibnitzbachbrücke – Hochschoberhütte – Leibnitztörl – Gartlsee – Schobertörl – Kleinschober",
        "start": "Parkplatz Leibnitzbachbrücke",
        "distance": 20,
        "ascent": 1460,
        "descent": null,
        "total": 400,
        "up": 200,
        "down": 145,
        "difficulty": "Mittel · ausgesetzte Gratpassagen",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Leibnitzbachbrücke zur Hochschoberhütte (Bike-Zufahrt bis zur Waldgrenze möglich). Weiter zum Leibnitztörl und am Gartlsee vorbei zum Schobertörl. Von dort links über die ersten Gratfelsen zum Kleinschober; schwierige Felsstellen werden nordseitig umgangen, Orientierung im oberen Bereich erfordert Aufmerksamkeit.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/kleinschober"
      }
    ]
  },
  "Niederer Prijakt": {
    "group": "Schobergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Angaben für erfahrene Alpinisten",
    "description": "Die dokumentierte Südwestgratroute beginnt an der Leibnitzbachbrücke und führt über den Nasensteig zur Mirschachscharte und Prijakt-Schulter. Der Schlussanstieg verläuft über einen ausgesetzten Grat mit Kletterstellen bis II.",
    "sources": [
      {
        "label": "3000er Osttirol – Niederer Prijakt",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt"
      }
    ],
    "routes": [
      {
        "name": "Leibnitzbachbrücke – oberer Parkplatz – Nasensteig – Mirschachscharte – Prijakt-Schulter – Südwestgrat – Niederer Prijakt",
        "start": "Parkplatz Leibnitzbachbrücke",
        "distance": 16.1,
        "ascent": 1390,
        "descent": null,
        "total": 375,
        "up": 190,
        "down": 130,
        "difficulty": "Mittel · ausgesetzter Grat, Kletterstellen II",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Leibnitzbachbrücke zum oberen Parkplatz (Bike-Zufahrt möglich). Rechts des Hochschoberhütten-Steigs über den Hang zwischen Rotkofel und Nase zum markierten Nasensteig. Über die Mirschachscharte zur Prijakt-Schulter; danach über den steilen, zunehmend felsigen Südwestgrat zum Gipfel. Trittsicherheit und Schwindelfreiheit erforderlich.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt"
      }
    ]
  },
  "Großer Happ": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Dorfertal mit Bike oder Hüttentaxi Richtung Johannishütte; vor der Hütte links zu den Hinweistafeln und über den markierten Steig zum Türmljoch. Kurz dahinter den Steig verlassen und weglos zur Scharte beim Kleinen Geiger queren. Danach lange Querung im ehemaligen Gletschergebiet und über Wegspuren durch die Gipfelflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Großer Happ",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/grosser-happ"
      }
    ],
    "routes": [
      {
        "name": "Dorfertal – Türmljoch – Kleiner Geiger – Großer Happ",
        "start": "Parkplatz Dorfertal",
        "distance": 25,
        "ascent": 1880,
        "descent": null,
        "total": 465,
        "up": 225,
        "down": 165,
        "difficulty": "Mittel · weglos, Orientierung erforderlich",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Dorfertal mit Bike oder Hüttentaxi Richtung Johannishütte; vor der Hütte links zu den Hinweistafeln und über den markierten Steig zum Türmljoch. Kurz dahinter den Steig verlassen und weglos zur Scharte beim Kleinen Geiger queren. Danach lange Querung im ehemaligen Gletschergebiet und über Wegspuren durch die Gipfelflanke zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/grosser-happ"
      }
    ]
  },
  "Tredeberspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Von Ströden zur Islitzer Alm (Bike-Zufahrt möglich), über den Wasserschaupfad Umbalfälle und den Karrenweg zur Ochsnerhütte. Weiter über den Steig zur Clarahütte, dann über die Isel und auf markiertem Steig ins Wiesengelände. Oberhalb folgen Steinplatten und Steinmänner; ab etwa 2.700 m ist die Route weitgehend weglos, aber bei guter Sicht einfach zum Gipfel zu verfolgen.",
    "sources": [
      {
        "label": "3000er Osttirol – Tredeberspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/tredeberspitze"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Ochsnerhütte – Clarahütte – Tredeberspitze",
        "start": "Parkplatz Ströden",
        "distance": 21.6,
        "ascent": 1730,
        "descent": null,
        "total": 550,
        "up": 305,
        "down": 225,
        "difficulty": "Leicht laut Quelle · oberhalb der Clarahütte teils weglos",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Ströden zur Islitzer Alm (Bike-Zufahrt möglich), über den Wasserschaupfad Umbalfälle und den Karrenweg zur Ochsnerhütte. Weiter über den Steig zur Clarahütte, dann über die Isel und auf markiertem Steig ins Wiesengelände. Oberhalb folgen Steinplatten und Steinmänner; ab etwa 2.700 m ist die Route weitgehend weglos, aber bei guter Sicht einfach zum Gipfel zu verfolgen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/tredeberspitze"
      }
    ]
  },
  "Ochsenbug": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Gehöft Hinteregg zunächst rund 2 km taleinwärts, dann steil durch den Wald zum Nürnitzköpfl. Über Almgelände und mehrere seilversicherte Stellen weiter zur Scharte und durch das weite Kar zur Gipfelflanke. Über den Gratrücken zum Gipfel. Die Route ist durchgehend markiert, konditionell wegen des langen steilen Anstiegs anspruchsvoll.",
    "sources": [
      {
        "label": "3000er Osttirol – Ochsenbug",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ochsenbug"
      }
    ],
    "routes": [
      {
        "name": "Hinteregg – Nürnitzköpfl – Gipfelkar – Ochsenbug",
        "start": "Gehöft Hinteregg",
        "distance": 14,
        "ascent": 1580,
        "descent": null,
        "total": 490,
        "up": 280,
        "down": 210,
        "difficulty": "Mittel · langer, steiler, aber markierter Steig",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Gehöft Hinteregg zunächst rund 2 km taleinwärts, dann steil durch den Wald zum Nürnitzköpfl. Über Almgelände und mehrere seilversicherte Stellen weiter zur Scharte und durch das weite Kar zur Gipfelflanke. Über den Gratrücken zum Gipfel. Die Route ist durchgehend markiert, konditionell wegen des langen steilen Anstiegs anspruchsvoll.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ochsenbug"
      }
    ]
  },
  "Südlicher Happ": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Dorfertal mit Hüttentaxi oder Bike in Richtung Johannishütte. Über den Steig Richtung Türmljoch, bis auf etwa 2.500 m; dort den markierten Steig verlassen und rechts über Wiesenhänge in das hintere Kar. Über Moränenwall, Blockfelder und den breiten Gipfelgrat zum Südlichen Happ. Bei schlechter Sicht ist Orientierung die wesentliche Schwierigkeit.",
    "sources": [
      {
        "label": "3000er Osttirol – Südlicher Happ",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/suedlicher-happ"
      }
    ],
    "routes": [
      {
        "name": "Dorfertal – Johannishütte – Türmljoch-Steig – Moränenkar – Südlicher Happ",
        "start": "Parkplatz Dorfertal",
        "distance": 21.4,
        "ascent": 1830,
        "descent": null,
        "total": 420,
        "up": 200,
        "down": 145,
        "difficulty": "Leicht laut Quelle · teilweise unmarkiert",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Dorfertal mit Hüttentaxi oder Bike in Richtung Johannishütte. Über den Steig Richtung Türmljoch, bis auf etwa 2.500 m; dort den markierten Steig verlassen und rechts über Wiesenhänge in das hintere Kar. Über Moränenwall, Blockfelder und den breiten Gipfelgrat zum Südlichen Happ. Bei schlechter Sicht ist Orientierung die wesentliche Schwierigkeit.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/suedlicher-happ"
      }
    ]
  },
  "Rotenmannspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Der Normalanstieg führt von der Oberhausalm über die untere Seebachalm zum Rotenmanntörl. Von dort wird der Gipfel über die unmarkierte Nordseite erreicht.",
    "sources": [
      {
        "label": "3000er Osttirol – Rotenmannspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/rotenmannspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – untere Seebachalm – Rotenmanntörl – Rotenmannspitze",
        "start": "Parkplatz Oberhausalm",
        "distance": 14.8,
        "ascent": 1310,
        "descent": null,
        "total": 390,
        "up": 210,
        "down": 150,
        "difficulty": "Leicht laut Quelle · unmarkierter Gipfelanstieg",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von der Oberhausalm mit dem Bike zur unteren Seebachalm. Über markierten Steig durch Zirbenwald und Almgelände zum Rotenmanntörl. Von dort auf der Nordseite über eine kurze seilversicherte Stelle, anschließend weglos zum nahen Gipfel. Der Zustieg bis zum Törl ist markiert; die Gipfelflanke nicht.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/rotenmannspitze"
      }
    ]
  },
  "Wildenkogel": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Der Normalanstieg führt vom Matreier Tauernhaus über Innergschlöss und Löbbensee zur Wildenkogelscharte und über markierte Blockpassagen zum Gipfel. Eine anspruchsvollere Variante führt über den Grat mit Kletterstellen II.",
    "sources": [
      {
        "label": "3000er Osttirol – Wildenkogel",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/wildenkogel"
      }
    ],
    "routes": [
      {
        "name": "Matreier Tauernhaus – Innergschlöss – Löbbensee – Wildenkogelscharte – Wildenkogel",
        "start": "Parkplatz Matreier Tauernhaus",
        "distance": 12.6,
        "ascent": 1490,
        "descent": null,
        "total": 460,
        "up": 265,
        "down": 195,
        "difficulty": "Mittel · steiler hochalpiner Zustieg",
        "type": "Hin- und Rückweg · zwei Gipfelvarianten",
        "description": "Vom Matreier Tauernhaus über Innergschlöss und den Tauernbach, steil durch den Wald zum Lackenboden und weiter zum Löbbensee. Über die steinübersäte Flanke und Schneefelder zur Wildenkogelscharte. Der leichteste Gipfelanstieg folgt den rot-weißen Markierungen über Blockwerk zum Gipfelgrat. Die alternative direkte Gratvariante enthält Kletterstellen bis II.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/wildenkogel"
      }
    ]
  },
  "Wunwand": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Bodenalm über das Wuneck zum Venediger Höhenweg. Danach weglos durch steile Rinnen und über Rasenhänge zum Gipfelgrat und Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Wunwand",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/wunwand"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Wuneck – Venediger Höhenweg – Rinnen – Wunwand",
        "start": "Parkplatz Bodenalm",
        "distance": 15.6,
        "ascent": 1380,
        "descent": null,
        "total": 315,
        "up": 145,
        "down": 105,
        "difficulty": "Mittel · weglos, steile Rinnen",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike vom Parkplatz Bodenalm bis zum Wuneck (2.200 m). Über ein unmarkiertes Steiglein zu den Lawinenverbauungen und zum Venediger Höhenweg. Diesem kurz abwärts folgen, dann weglos durch zwei steile Rinnen und über Rasenhänge zur Scharte und unterhalb der Gratkante zum Vorgipfel und Gipfel. Lockermaterial und Abrutschgefahr bei Nässe beachten.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/wunwand"
      }
    ]
  },
  "Sailkopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Die markierte Route führt vom Parkplatz Marin über Schmiedler Alm und Stuhler Alm durch das Niltal zur Bonn-Matreier-Hütte und weiter über einen steilen Schuttanstieg und eine seilversicherte Passage zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Sailkopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/sailkopf"
      }
    ],
    "routes": [
      {
        "name": "Marin – Schmiedler Alm – Stuhler Alm – Niltal – Bonn-Matreier-Hütte – Sailkopf",
        "start": "Parkplatz Marin in Obermauern",
        "distance": 22,
        "ascent": 1810,
        "descent": null,
        "total": 385,
        "up": 160,
        "down": 115,
        "difficulty": "Leicht laut Quelle · seilversicherte Gipfelpassage",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Marin über die Forststraße zur Schmiedler Alm und Stuhler Alm (Bike-Zufahrt laut Quelle möglich). Weiter durch das Niltal zur Bonn-Matreier-Hütte. Nördlich der Hütte durch das steinige Kar und in Kehren über sandigen Schutt steil zum Gipfel. Die felsige Schlussstelle ist mit Stahlseilen gesichert; Trittsicherheit erforderlich.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/sailkopf"
      }
    ]
  },
  "Reichenberger Spitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Ströden über Islitzer Alm, Großbachtal und Reichenberger Hütte zur Bachlenke. Danach über die Graue Wand und einen Schuttkessel zur Scharte und über den Nordwestgrat sowie eine brüchige Nordflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Reichenberger Spitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/reichenberger-spitze"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Großbachtal – Reichenberger Hütte – Bachlenke – Graue Wand – Reichenberger Spitze",
        "start": "Parkplatz Ströden",
        "distance": 25.4,
        "ascent": 1630,
        "descent": null,
        "total": 580,
        "up": 320,
        "down": 240,
        "difficulty": "Mittel+ · brüchige Nordflanke, ausgesetzter Grat",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Ströden zur Islitzer Alm (Bike-Zufahrt möglich), über das Großbachtal und den markierten Steig zur Reichenberger Hütte und Bachlenke. Weiter Richtung Daberlenke/Clarahütte, dann weglos unter der Grauen Wand in den Karboden queren. Über Schutt zur Einschartung links des Gipfels, anschließend über den Nordwestgrat und eine brüchige Querung in der Nordflanke zum Gipfel. Kurzes Seil kann hilfreich sein.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/reichenberger-spitze"
      }
    ]
  },
  "Rosenspitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Trojeralmtal über Trojeralm und Durfeldalm zur Neuen Reichenberger Hütte. Danach über Almgelände und weglos zur Scharte unter der Rosenspitze und über den langen Gipfelgrat zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Rosenspitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/rosenspitze"
      }
    ],
    "routes": [
      {
        "name": "Trojeralmtal – Trojeralm – Durfeldalm – Neue Reichenberger Hütte – Rosenspitze",
        "start": "Parkplatz im Trojeralmtal",
        "distance": 30.2,
        "ascent": 1460,
        "descent": null,
        "total": 345,
        "up": 130,
        "down": 110,
        "difficulty": "Mittel · teilweise ausgesetzter Gipfelgrat",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike zur Trojeralm und gegebenenfalls weiter Richtung Durfeldalm. Über den Steig zur Neuen Reichenberger Hütte und weiter Richtung Dabertal/Clarahütte. Auf etwa 2.600 m den markierten Steig verlassen, unter der Grauen Wand in den Karboden queren und über eine markante Schuttflanke zur Scharte unter dem Gipfelgrat. Über den teils ausgesetzten, aber nicht steilen Grat zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/rosenspitze"
      }
    ]
  },
  "Westl. Erlsbacher Spitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz bei der Jagastub'n über Gasser Kofel und Seespitzhütte zum Oberseitsee. Danach über die steile Schuttflanke und den Gipfelgrat zur Westlichen Erlsbacher Spitze.",
    "sources": [
      {
        "label": "3000er Osttirol – Westl. Erlsbacher Spitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/westl-erlsbacher-spitze"
      }
    ],
    "routes": [
      {
        "name": "Jagastub'n – Gasser Kofel – Seespitzhütte – Oberseitsee – Westliche Erlsbacher Spitze",
        "start": "Parkplatz bei der Jagastub'n",
        "distance": 19.6,
        "ascent": 1290,
        "descent": null,
        "total": 300,
        "up": 130,
        "down": 100,
        "difficulty": "Mittel · Schuttflanke und leichte Kletterstellen",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike zum Gasser Kofel und bis etwa 1 km vor die Seespitzhütte. Ab der Hütte über markierten Steig zum Oberseitsee. Danach weglos über Blockgelände und die Schuttflanke unter der östlichen und westlichen Erlsbacher Spitze zum Gipfelgrat. Der Schlussgrat weist leichte Kletterstellen auf.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/westl-erlsbacher-spitze"
      }
    ]
  },
  "Seespitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz bei der Jagastub'n über Gasser Kofel und Seespitzhütte zum Oberseitsee. Um den See herum und über eine Steilstufe, anschließend über den versicherten Gipfelanstieg zur Seespitze.",
    "sources": [
      {
        "label": "3000er Osttirol – Seespitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/seespitze"
      }
    ],
    "routes": [
      {
        "name": "Jagastub'n – Gasser Kofel – Seespitzhütte – Oberseitsee – Seespitze",
        "start": "Parkplatz bei der Jagastub'n",
        "distance": 17,
        "ascent": 1320,
        "descent": null,
        "total": 280,
        "up": 120,
        "down": 90,
        "difficulty": "Leicht laut Quelle · versicherte Gipfelpassagen",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike zum Gasser Kofel und auf dem Zubringerweg bis kurz vor die Seespitzhütte. Weiter zum Oberseitsee, links um den See herum und über eine Steilstufe zum Gipfelgrat. Der Schlussanstieg führt über eine felsdurchsetzte Rinne mit Ketten und erfordert Trittsicherheit und Schwindelfreiheit.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/seespitze"
      }
    ]
  },
  "Stubacher Sonnblick": {
    "group": "Granatspitzgruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz an der Abzweigung Landecktal über Bachfassung und markierten Talsteig in das Kar. Über Blockgelände und zwei verbliebene Gletscherfelder zur Granatscharte und über Grat oder Osthang zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Stubacher Sonnblick",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/stubacher-sonnblick"
      }
    ],
    "routes": [
      {
        "name": "Landecktal – Bachfassung – Kar – zwei Eisfelder – Granatscharte – Stubacher Sonnblick",
        "start": "Parkplatz Abzweigung Landecktal",
        "distance": 25.6,
        "ascent": 1710,
        "descent": null,
        "total": 440,
        "up": 200,
        "down": 150,
        "difficulty": "Mittel · Gletscherreste, Steigeisen erforderlich",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike auf der Almstraße bis zur Bachfassung (2.070 m). Über markierten Pfad in den Talschluss und durch ein Kar in zunehmend blockiges Gelände. Nach einer Felsstufe und roten Punktmarkierungen zu zwei verbliebenen Eisfeldern; diese können im Sommer nur mit Steigeisen gequert werden. Über die Granatscharte zum Gipfel, entweder über den Grat mit Kletterstelle II oder über den Osthang.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/stubacher-sonnblick"
      }
    ]
  },
  "Großer Lenkstein": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Patscher Alm über den Zustieg zur Barmer Hütte und den Fennereck-Gipfel zum Lenksteinjoch. Danach über den markanten Ostgrat und teils unmarkiertes Block- und Gletscherrestgelände zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Großer Lenkstein",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein"
      }
    ],
    "routes": [
      {
        "name": "Patscher Alm – Fennereck – Lenksteinjoch – Ostgrat – Großer Lenkstein",
        "start": "Parkplatz Patscher Alm",
        "distance": 20.8,
        "ascent": 1550,
        "descent": null,
        "total": 445,
        "up": 230,
        "down": 170,
        "difficulty": "Mittel · seilversicherte Stellen und Kletterpassagen",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Patscher Alm über den Versorgungsweg zur Materialseilbahn der Barmer Hütte (Bike-Zufahrt möglich). Über den Steig zum Fennereck, weiter zum Lenksteinjoch und auf italienischer Seite über eine seilversicherte Passage. Am Ostgrat teils unmarkiert über Mulde mit Eisresten und Felsrücken zum Gipfel; am Grat kurze Kletterstellen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein"
      }
    ]
  },
  "Fennereck": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Das Fennereck ist Teil der dokumentierten Überschreitung mit dem Großen Lenkstein. Der Anstieg erfolgt vom Parkplatz Patscher Alm über den Zustieg zur Barmer Hütte und über den markierten Steig zum Gipfel des Fennerecks; anschließend kann zum Lenksteinjoch weitergegangen werden.",
    "sources": [
      {
        "label": "3000er Osttirol – Fennereck",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein"
      }
    ],
    "routes": [
      {
        "name": "Patscher Alm – Materialseilbahn Barmer Hütte – Fennereck",
        "start": "Parkplatz Patscher Alm",
        "distance": 20.8,
        "ascent": 1550,
        "descent": null,
        "total": 445,
        "up": 230,
        "down": 170,
        "difficulty": "Mittel · Teil einer hochalpinen Gipfelüberschreitung",
        "type": "Hin- und Rückweg · Überschreitung mit Großem Lenkstein",
        "description": "Vom Parkplatz Patscher Alm über den Versorgungsweg zur Talstation der Materialseilbahn der Barmer Hütte. Der Steig führt durch den Talschluss und über ausgelegte Steinplatten bis knapp unter den Gipfel des Fennerecks. Der Gipfel wird über Steigspuren erreicht. Die Quelle beschreibt anschließend die Fortsetzung über das Lenksteinjoch zum Großen Lenkstein; die Kennwerte beziehen sich auf die gesamte Überschreitung.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/lenkstein"
      }
    ]
  },
  "Luisenkopf": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Lucknerhaus über Lucknerhütte und Stüdlhütte zum Plateau unterhalb der Schere. Über einen markanten Rücken und Steinmänner durch die Schuttflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Luisenkopf",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/luisenkopf"
      }
    ],
    "routes": [
      {
        "name": "Lucknerhaus – Lucknerhütte – Stüdlhütte – Plateau unter der Schere – Luisenkopf",
        "start": "Parkplatz Lucknerhaus",
        "distance": 14.2,
        "ascent": 1280,
        "descent": null,
        "total": 340,
        "up": 175,
        "down": 120,
        "difficulty": "Leicht laut Quelle · hochalpiner Zustieg",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Lucknerhaus mit dem Bike zur Lucknerhütte und weiter auf dem Steig zur Stüdlhütte. Über das Plateau unterhalb der Schere auf einen hellen, markanten Rücken und in Kehren zu einem ebenen Boden mit Steinmännern. Über Steigspuren und eine Schuttflanke zum Gipfel; bis zum Plateau ist der Weg markiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/luisenkopf"
      }
    ]
  },
  "Zollspitze": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz am Teischnitzbach durch das Teischnitztal zur Bifangalm und weiter durch das Kar zur Fruschnitzscharte. Über die steilen sandigen Gesteinsschichten zum Gipfel; optional ist der Rumisoikopf als zweiter Gipfel erreichbar.",
    "sources": [
      {
        "label": "3000er Osttirol – Zollspitze",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/zollspitze"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifangalm – Teischnitztal – Fruschnitzscharte – Zollspitze",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 18.6,
        "ascent": 1390,
        "descent": null,
        "total": 340,
        "up": 140,
        "down": 120,
        "difficulty": "Leicht laut Quelle · unmarkierter Gipfelanstieg",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike durch das Teischnitztal bis zur Bifangalm. Hinter der Hütte über Viehsteige in den Talschluss und über eine Holzbrettquerung des Bachs. Zwischen zwei Bachläufen durch steiles Gelände in den Karboden, dann über einen Rasenwall und Steigspuren zur Fruschnitzscharte. Von dort über sandige, schräg geschichtete Felsen zum Gipfel. Optional über den Blockgrat weiter zum Rumisoikopf.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/zollspitze"
      }
    ]
  },
  "Kreuzwandspitze": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz am Teischnitzbach mit Bike-Zufahrt zur Bifanghütte. Über steile Wiesen und den unmarkierten Gratrücken am Hohen Guldanoa vorbei zur Schlüsselstelle und über eine ausgesetzte Felsstufe in die Gipfelscharte.",
    "sources": [
      {
        "label": "3000er Osttirol – Kreuzwandspitze",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifanghütte – Gratrücken – Hoher Guldanoa – Kreuzwandspitze",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": 15.8,
        "ascent": 1410,
        "descent": null,
        "total": 320,
        "up": 140,
        "down": 100,
        "difficulty": "Mittel · unmarkiert, ausgesetzte Schlüsselstelle",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz bei der Teischnitzbachbrücke auf der Almstraße Richtung Bifanghütte. Nach der Schlucht über die Brücke und einen Stichweg zu einem Viehunterstand. Über steile Wiesen auf den Gratrücken, einen Felsriegel links umgehen und am Grat am Hohen Guldanoa vorbei. Am mächtigen Felsbuckel folgt die Schlüsselstelle: wenige Meter über eine schmale, sehr ausgesetzte Felsstufe in eine Scharte, dann einfach zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze"
      }
    ]
  },
  "Lange Wand": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Lucknerhaus über Lucknerhütte und den Weg Richtung Salmhütte/Glorerhütte zur Pfortscharte. Über eine Flanke zum Gratrücken und über den langen, nahezu waagrechten ausgesetzten Gipfelgrat zur Langen Wand.",
    "sources": [
      {
        "label": "3000er Osttirol – Lange Wand",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/lange-wand"
      }
    ],
    "routes": [
      {
        "name": "Lucknerhaus – Lucknerhütte – Weg Salmhütte/Glorerhütte – Pfortscharte – Lange Wand",
        "start": "Parkplatz Lucknerhaus",
        "distance": 12.6,
        "ascent": 1160,
        "descent": null,
        "total": 305,
        "up": 150,
        "down": 110,
        "difficulty": "Mittel · langer ausgesetzter Gipfelgrat",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Lucknerhaus zu Fuß oder mit dem Bike zur Lucknerhütte. Auf dem Steig Richtung Stüdlhütte, dann rechts Richtung Salmhütte/Glorerhütte. Weiter zur Pfortscharte, kurz vor der Scharte den markierten Steig links verlassen und über eine einfache Flanke zum Gratrücken. Über den langen, fast waagrechten und ausgesetzten Grat zum Gipfel; Trittsicherheit und Schwindelfreiheit unbedingt erforderlich.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/lange-wand"
      }
    ]
  },
  "Roßhorn": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · Tourenbericht mit GPS-Daten",
    "description": "Vom Parkplatz Patscher Alm über den Versorgungsweg und den Steig zur Barmer Hütte. Weiter Richtung Seebachalm und über eine seilversicherte Schlüsselstelle zur Roßhornscharte; von dort markiert zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Roßhorn",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/rosshorn"
      }
    ],
    "routes": [
      {
        "name": "Patscher Alm – Barmer Hütte – Seebachalm – Roßhornscharte – Roßhorn",
        "start": "Parkplatz Patscher Alm",
        "distance": 23.2,
        "ascent": 1520,
        "descent": null,
        "total": 435,
        "up": 200,
        "down": 170,
        "difficulty": "Leicht laut Quelle · seilversicherte Schlüsselstelle",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Patscher Alm über den Versorgungsweg am Alpengasthof Patsch vorbei zur Talstation der Materialseilbahn und weiter Richtung Barmer Hütte. Kurz vor der Hütte dem Weg Richtung Großer Lenkstein/Seebachalm folgen. Über die steile Flanke zur felsigen, seilversicherten Schlüsselstelle, anschließend zur Roßhornscharte und über markierten Steig zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/rosshorn"
      }
    ]
  },
  "Großglockner": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Kletterroute · Stüdlgrat",
    "description": "Die dokumentierte Variante führt von der Stüdlhütte über das Teischnitzkees auf den Stüdlgrat und über den Gipfel zur Adlersruhe. Der Abstieg erfolgt über Glocknerscharte, Kleinglockner, Glocknerleitl und Ködnitzkees zurück zum Lucknerhaus. Schwierige Kletterstellen bis III; Gletscher- und Seilsicherungsausrüstung erforderlich.",
    "sources": [
      {
        "label": "3000er Osttirol – Großglockner Stüdlgrat",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/stuedlgrat"
      }
    ],
    "routes": [
      {
        "name": "Stüdlhütte – Teischnitzkees – Stüdlgrat – Großglockner – Adlersruhe – Ködnitzkees – Lucknerhaus",
        "start": "Stüdlhütte (Zustieg ab Lucknerhaus über Lucknerhütte)",
        "distance": 12.6,
        "ascent": 1000,
        "descent": null,
        "total": 580,
        "up": 330,
        "down": 250,
        "difficulty": "Schwer · Kletterstellen bis UIAA III, Gletscher",
        "type": "Hochtour · Stüdlgrat im Aufstieg, Normalweg im Abstieg",
        "description": "Von der Stüdlhütte über den sandigen Rücken unter die Schere und zum Teischnitzkees. Je nach Verhältnissen mit Steigeisen und Seil über den Gletscher zum Einstieg. Über Geröll zum Stüdlgrat und gesichert an Bohrhaken und Eisenstiften über ausgesetzte Kletterpassagen bis III zum Gipfel. Abstieg über Glocknerscharte, Kleinglockner und Glocknerleitl zur Adlersruhe, dann über den versicherten Steig und Ködnitzkees zurück zur Lucknerhütte und zum Lucknerhaus. Diese Tour setzt umfassende Hochtouren- und Klettererfahrung voraus.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/stuedlgrat"
      }
    ]
  },
  "Ahrner Kopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Sehr lange, durchgehend gut markierte Tour von Ströden über Umbalfälle, Clarahütte und Kleine Philip-Reuter-Hütte zum Vorderen Umbaltörl. Von dort ist der Grat zum Gipfel der lohnendere Schlussanstieg.",
    "sources": [
      {
        "label": "3000er Osttirol – Ahrner Kopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ahrner-kopf"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Umbalfälle – Clarahütte – Kleine Philip-Reuter-Hütte – Vorderes Umbaltörl – Ahrner Kopf",
        "start": "Parkplatz Ströden",
        "distance": 26.8,
        "ascent": 1650,
        "descent": null,
        "total": 570,
        "up": 310,
        "down": 240,
        "difficulty": "Leicht laut Quelle · sehr lang, markierter Steig",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Ströden über den Wasserschaupfad Umbalfälle und Ochsnerhütten zur Clarahütte. Dem Isel-Trail bis zur Abzweigung zur Kleinen Philip-Reuter-Hütte folgen und über den gut markierten Steig zum Vorderen Umbaltörl aufsteigen. Für den Gipfel empfiehlt die Quelle den Grat ab dem Törl statt des schottrigen Normalwegs; über den Grat und die letzten Meter des Normalwegs zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/ahrner-kopf"
      }
    ]
  },
  "Weißspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Rundtour von der Bodenalm über Timmeltal, Eisseehütte und Wallhorntörl auf die Weißspitze. Der Abstieg erfolgt über Garaneberkopf und Seewandspitze; im oberen Gipfelanstieg fehlen Markierungen.",
    "sources": [
      {
        "label": "3000er Osttirol – Weißspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/weissspitze"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Timmeltal – Eisseehütte – Wallhorntörl – Weißspitze – Garaneberkopf – Seewandspitze – Bodenalm",
        "start": "Parkplatz Bodenalm",
        "distance": 21.2,
        "ascent": 1600,
        "descent": null,
        "total": 440,
        "up": 220,
        "down": 165,
        "difficulty": "Leicht laut Quelle · oberhalb des Wallhorntörls unmarkiert",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Bodenalm mit dem Bike ins Timmeltal und zu Fuß über den markierten Steig zur Eisseehütte. Links um die Hütte und weiter zum Wallhorntörl. Von dort über einen steilen, unmarkierten Pfad und Blockgelände zum Gipfelgrat und Gipfel. Als Rundtour führt der Abstieg über Garaneberkopf und Seewandspitze zurück ins Timmeltal.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/weissspitze"
      }
    ]
  },
  "Vorderer Seekopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Die dokumentierte Tour überschreitet beide Seeköpfe. Der Hintere Seekopf wird zuerst erreicht; nach kurzem Abstieg folgt der höhere Vordere Seekopf.",
    "sources": [
      {
        "label": "3000er Osttirol – Vorderer Seekopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Timmeltal – Eisseehütte – Moränenlandschaft – Seekopfscharte – Hinterer und Vorderer Seekopf",
        "start": "Parkplatz Bodenalm",
        "distance": 21.8,
        "ascent": 1580,
        "descent": null,
        "total": 420,
        "up": 210,
        "down": 145,
        "difficulty": "Leicht laut Quelle · oberhalb des Eissees teils weglos",
        "type": "Hin- und Rückweg · Überschreitung beider Seeköpfe",
        "description": "Mit dem Bike ins Timmeltal und auf markiertem Steig zur Eisseehütte. Weiter Richtung Eissee durch Rasenhänge und Moränenlandschaft, dann den markierten Steig verlassen und über Bachquerung und Steinmannrücken zur Seekopfscharte. Vor der Scharte links über Geröll zum Hinteren Seekopf; nach kurzem Abstieg über Blockgelände zum etwas höheren Vorderen Seekopf.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"
      }
    ]
  },
  "Hinterer Seekopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Die dokumentierte Tour überschreitet beide Seeköpfe. Der Hintere Seekopf ist der erste Gipfel der Route; anschließend wird über einen kurzen Gratübergang der höhere Vordere Seekopf erreicht.",
    "sources": [
      {
        "label": "3000er Osttirol – Hinterer Seekopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"
      }
    ],
    "routes": [
      {
        "name": "Bodenalm – Timmeltal – Eisseehütte – Moränenlandschaft – Seekopfscharte – Hinterer Seekopf – Vorderer Seekopf",
        "start": "Parkplatz Bodenalm",
        "distance": 21.8,
        "ascent": 1580,
        "descent": null,
        "total": 420,
        "up": 210,
        "down": 145,
        "difficulty": "Leicht laut Quelle · oberhalb des Eissees teils weglos",
        "type": "Hin- und Rückweg · Überschreitung beider Seeköpfe",
        "description": "Mit dem Bike ins Timmeltal und auf markiertem Steig zur Eisseehütte. Weiter Richtung Eissee durch Rasenhänge und Moränenlandschaft, dann den markierten Steig verlassen und über Bachquerung und Steinmannrücken zur Seekopfscharte. Vor der Scharte links über Geröll zum Hinteren Seekopf; nach kurzem Abstieg über Blockgelände zum etwas höheren Vorderen Seekopf.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"
      }
    ]
  },
  "Hohe Achsel": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Lange, teilweise unmarkierte Tour vom Parkplatz Gruben durch das Frosnitztal und das einsame Mailfrosnitz. Der obere Anstieg führt über steile Rasen- und Schuttflanken zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Hohe Achsel",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohe-achsel"
      }
    ],
    "routes": [
      {
        "name": "Gruben – Frosnitztal – Katalalm – Zedlacher Alm – Mailfrosnitz – Hohe Achsel",
        "start": "Parkplatz Gruben",
        "distance": 26.4,
        "ascent": 2010,
        "descent": null,
        "total": 505,
        "up": 240,
        "down": 175,
        "difficulty": "Mittel+ · teilweise weglos, einsames Gelände",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von Gruben Richtung Badener Hütte durch das Frosnitztal. Die Auffahrt mit dem Bike bis zur Zedlacher Alm ist laut Quelle möglich, aber steil und auf eigene Verantwortung. Über Frosnitzbach und Holzbrücke in das Mailfrosnitz, durch Wald und Geröllrinnen auf den Rasenrücken und weiter über steile Flanken zum Gipfel. Markierungen sind nur vereinzelt vorhanden; im Tal besteht kein Handyempfang.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/hohe-achsel"
      }
    ]
  },
  "Niederer Eichham": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Marin über Schmiedler Alm und Stuhler Alm in das Nilkar. Der kürzeste Anstieg führt durch eine Felsbarriere am Nilbach (UIAA II); für den Abstieg empfiehlt die Quelle den Weg über Sailkopf und Bonn-Matreier-Hütte.",
    "sources": [
      {
        "label": "3000er Osttirol – Niederer Eichham",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham"
      }
    ],
    "routes": [
      {
        "name": "Marin – Schmiedler Alm – Stuhler Alm – Sandboden – Nilkar – Niederer Eichham (Abstieg via Sailkopf/Bonn-Matreier-Hütte)",
        "start": "Parkplatz Marin in Obermauern",
        "distance": 24.8,
        "ascent": 1850,
        "descent": null,
        "total": 490,
        "up": 180,
        "down": 200,
        "difficulty": "Mittel · Felsbarriere UIAA II, lockere Blöcke",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Marin über Schmiedler Alm zur Stuhler Alm (Bike-Zufahrt auf eigene Verantwortung). Auf markiertem Steig zum Sandboden. Für den kürzesten Anstieg nordwärts zum Nilbach und durch die Felsbarriere im II. Grad in das Nilkar; danach über Blockgelände und Gipfelgrat zum Gipfel. Für den Abstieg empfiehlt die Quelle die längere Variante über Sailkopf und Bonn-Matreier-Hütte, nicht den direkten Abstieg durch die Felsbarriere.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham"
      }
    ]
  },
  "Rauhkopf": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Marin über Schmiedler Alm und Stuhler Alm zur Bonn-Matreier-Hütte. Der markierte Steig führt hinter der Hütte über einen langen Gratrücken zum seilversicherten Gipfelschluss.",
    "sources": [
      {
        "label": "3000er Osttirol – Rauhkopf",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/rauhkopf"
      }
    ],
    "routes": [
      {
        "name": "Marin – Schmiedler Alm – Stuhler Alm – Bonn-Matreier-Hütte – Rauhkopf",
        "start": "Parkplatz Marin in Obermauern",
        "distance": 19.8,
        "ascent": 1670,
        "descent": null,
        "total": 345,
        "up": 135,
        "down": 100,
        "difficulty": "Leicht laut Quelle · seilversicherter, ausgesetzter Schlussanstieg",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Marin über die Schotterstraße zur Stuhler Alm (Bike-Auffahrt ist nicht als offizielle MTB-Strecke ausgewiesen). Auf markiertem Steig zur Bonn-Matreier-Hütte. Wenige Minuten dahinter zweigt der Steig zum Rauhkopf ab und führt über einen langen, steilen Gratrücken zum Gipfel; die letzten Meter sind seilversichert und kurz ausgesetzt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/rauhkopf"
      }
    ]
  },
  "Arventalspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Oberhausalm mit dem Bike zur Arventalhütte. Ab dort unmarkiert durch steile Wiesen, ein Kar und sandiges Schuttgelände zum Gipfel; die Weiterfahrt über den Almweg ins Arvental ist laut Quelle verboten.",
    "sources": [
      {
        "label": "3000er Osttirol – Arventalspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/arventalspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Arventalhütte – Viehunterstand – Arvental-Kar – Arventalspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 26.2,
        "ascent": 1310,
        "descent": null,
        "total": 345,
        "up": 155,
        "down": 115,
        "difficulty": "Leicht laut Quelle · weglos, steile Wiesen und Schutt",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Oberhausalm mit dem Bike bis zur Arventalhütte. Zu Fuß auf dem Almweg bis zum Viehunterstand; die Weiterfahrt ins Arvental ist verboten. Danach weglos über steile Wiesen und einen Geländerücken in das Kar, über sandiges Schuttgelände und die Gipfelflanke zum Gipfel. Die Route ist nicht markiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/arventalspitze"
      }
    ]
  },
  "Lengspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Oberhausalm mit dem Bike zur Arventalhütte. Danach über Viehunterstand, steile Grashänge, Kar und Schuttflanke zur Scharte und über den Gipfelgrat zur Lengspitze.",
    "sources": [
      {
        "label": "3000er Osttirol – Lengspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/lengspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Arventalhütte – Viehunterstand – Arvental-Kar – Lengspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 27,
        "ascent": 1330,
        "descent": null,
        "total": 360,
        "up": 165,
        "down": 120,
        "difficulty": "Leicht laut Quelle · unmarkiert, steile Schuttflanken",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike zur Arventalhütte. Taleinwärts zum Viehunterstand, Bachquerung und über steile Grashänge in das Kar unter der Arventalspitze. Durch eine der auffallenden Rinnen und über eine Schuttflanke zur Scharte; anschließend über Steigspuren am Grat zur Lengspitze. Die Tour ist nicht markiert.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/lengspitze"
      }
    ]
  },
  "Merbspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Oberhausalm mit dem Bike zur Arventalhütte und weiter zum Viehunterstand. Der weglos steile Anstieg führt über Schuttkegel, Felsrampe und Gipfelflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Merbspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/merbspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Arventalhütte – Viehunterstand – Schuttkegel – Felsrampe – Merbspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 29,
        "ascent": 1320,
        "descent": null,
        "total": 365,
        "up": 165,
        "down": 125,
        "difficulty": "Mittel · Felsrampe, bei Nässe Abrutschgefahr",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike von Oberhausalm zur Arventalhütte. Zu Fuß zum Viehunterstand und über Viehsteig zum großen Schuttkegel. Weitgehend weglos über Rasenhänge und Schuttflanke zu einer Felsrampe mit guten Tritten und Griffen. Danach über einen bei Nässe rutschigen Hang und Steigspuren zum Gipfel. Die Quelle beschreibt eine alternative Rinnenvariante zur Umgehung des heikleren Mittelstücks.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/merbspitze"
      }
    ]
  },
  "Jagdhausspitze Südgipfel": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Eigenständiger Südgipfel der Jagdhausspitze. Vom Parkplatz Oberhausalm mit dem Bike zur Arventalhütte, danach über Viehunterstand, Bachquerung, steile Flanke und Schuttgrat zum Südgipfel. Nicht mit dem nördlichen Hauptgipfel zusammengeführt.",
    "sources": [
      {
        "label": "3000er Osttirol – Jagdhausspitze Südgipfel",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/suedliche-jagdhausspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Arventalhütte – Viehunterstand – Arventalbach – Südgipfel der Jagdhausspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 29,
        "ascent": 1350,
        "descent": null,
        "total": 365,
        "up": 140,
        "down": 120,
        "difficulty": "Leicht laut Quelle · unmarkiert, steiler Schuttanstieg",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Oberhausalm mit dem Bike zur Arventalhütte. Auf dem Almweg zum Viehunterstand, den Arventalbach queren und über den steilen Hang auf ein Plateau aufsteigen. Durch eine sandig-steinige Rinne und über den Gipfelgrat zum Südgipfel. Der Weiterweg zum nördlichen Hauptgipfel ist eine separate Gratroute und nicht Teil dieser Tour.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/suedliche-jagdhausspitze"
      }
    ]
  },
  "Mullwitzaderl": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Dorfertal über Johannishütte und Defreggerhaus zum Hüttengipfel Mullwitzaderl. Hinter dem Defreggerhaus über Steiglein zum Anseilplatz und rechts um die Felspyramide herum über Steinmänner und Steigspuren zum Gipfel. Die Quelle weist darauf hin, dass die Schartenhöhe unter 30 m liegt.",
    "sources": [
      {
        "label": "3000er Osttirol – Mullwitzaderl",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/mullwitzaderl"
      }
    ],
    "routes": [
      {
        "name": "Dorfertal – Johannishütte – Defreggerhaus – Mullwitzaderl",
        "start": "Parkplatz Dorfertal",
        "distance": 23.2,
        "ascent": 1770,
        "descent": null,
        "total": 430,
        "up": 210,
        "down": 145,
        "difficulty": "Leicht laut Quelle · hochalpin, Steigspuren und Steinmänner",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Dorfertal mit dem Bike oder Venedigertaxi zur Johannishütte. Über den markierten Steig zum Defreggerhaus, entlang der Moräne des Zettalunitzkees. Hinter dem Schutzhaus zum Anseilplatz unter dem Mullwitzaderl. Der leichteste Gipfelanstieg führt rechts um den Berg herum, dann links über Steigspuren und Steinmänner zum Gipfel. Die Quelle merkt an, dass die Schartenhöhe unter 30 m liegt; der Gipfel wird als Hüttengipfel geführt.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/mullwitzaderl"
      }
    ]
  },
  "Kematerspitze": {
    "group": "Venedigergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Oberhausalm mit dem Bike über Jagdhausalm in das Schwarzachtal. Danach weglos über Viehsteige, steile Grashänge, Blockgelände und einen schmalen Gipfelgrat zur Kematerspitze.",
    "sources": [
      {
        "label": "3000er Osttirol – Kematerspitze",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kematerspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Jagdhausalm – Schwarzachtal – Gipfelflanke – Kematerspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 29.8,
        "ascent": 1240,
        "descent": null,
        "total": 390,
        "up": 175,
        "down": 130,
        "difficulty": "Mittel · unmarkiert, steiler Gipfelgrat",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike vom Parkplatz Oberhausalm zur Jagdhausalm und weiter in das Schwarzachtal; die Weiterfahrt bis zu den Stahlträgern über der Schwarzach erfolgt laut Quelle auf eigene Verantwortung. Zu Fuß taleinwärts, über einen Steilaufschwung und Viehsteige auf eine Hochebene. Über steile Rasenhänge und Blockgelände zum Schuttriegel und zur Gipfelflanke. Der kurze, schmale Gipfelgrat erfordert Trittsicherheit; die letzten Meter sind leichte Kletterei.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/venedigergruppe-touren/kematerspitze"
      }
    ]
  },
  "Dreieckspitze": {
    "group": "Rieserfernergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Oberhausalm mit dem Bike über das Klammljoch bis zum alten Zollhaus oberhalb des Klammlsees. Auf markiertem Weg zu den Napfen Klapfen und weiter über Steinmänner durch die Gipfelflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Dreieckspitze",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/dreieckspitze"
      }
    ],
    "routes": [
      {
        "name": "Oberhausalm – Klammljoch – altes Zollhaus – Napfen Klapfen – Westgrat – Dreieckspitze",
        "start": "Parkplatz Alpengasthaus Oberhausalm",
        "distance": 29,
        "ascent": 1260,
        "descent": null,
        "total": 335,
        "up": 140,
        "down": 105,
        "difficulty": "Leicht laut Quelle · Blockgelände, Steinmänner",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike von der Oberhausalm zum Klammljoch und weiter bis zum alten Zollhaus oberhalb des Klammlsees. Auf Weg 9A über die Napfen Klapfen zum langen Westgrat. Nach zwei kleinen Karseen endet die Markierung; über Steinmänner und die untere Gipfelflanke zum Gipfelgrat und höchsten Punkt. Als Abstiegsalternative nennt die Quelle den etwas felsigeren Westgrat.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/rieserfernergruppe-touren/dreieckspitze"
      }
    ]
  },
  "Blindis": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz im Trojeralmtal über Trojeralm und Durfeldalm in das Kar unter dem Gipfelgrat. Über Blockgelände und einen teilweise ausgesetzten Grat mit Kletterstellen im II. Grad zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Blindis",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/blindis"
      }
    ],
    "routes": [
      {
        "name": "Trojeralmtal – Trojeralm – Durfeldalm – Kar – Gipfelgrat – Blindis",
        "start": "Parkplatz im Trojeralmtal",
        "distance": 17.2,
        "ascent": 1400,
        "descent": null,
        "total": 415,
        "up": 225,
        "down": 165,
        "difficulty": "Mittel · ausgesetzter Grat, Kletterstellen II",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike bis zur Trojeralm; die Weiterfahrt zur Durfeldalm ist nur nach Prüfung der Erlaubnis zulässig. Zu Fuß über Forstweg und Knappenweg zur Durfeldalm. Der Anstieg beginnt bei der ersten scharfen Linkskehre und führt über Geröll und Blockgelände in das Kar unter dem Gipfelgrat. Über den teils ausgesetzten Grat mit Kletterstellen im II. Grad zum Gipfel.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/blindis"
      }
    ]
  },
  "Großschober": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Ströden über Islitzer Alm, Umbalfälle und den Steig Richtung Clarahütte. Im Dabertal zur Reichenberger Hütte und anschließend weglos über Rasenrücken und Kar zur Gipfelflanke.",
    "sources": [
      {
        "label": "3000er Osttirol – Großschober",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/grossschober"
      }
    ],
    "routes": [
      {
        "name": "Ströden – Islitzer Alm – Umbalfälle – Dabertal – Reichenberger Hütte – Großschober",
        "start": "Parkplatz Ströden",
        "distance": 24.8,
        "ascent": 1650,
        "descent": null,
        "total": 560,
        "up": 310,
        "down": 230,
        "difficulty": "Mittel · sehr lange Tour, oberhalb der Hütte weglos",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz Ströden mit dem Bike zur Islitzer Alm oder zu Fuß über den Wasserschaupfad. Weiter Richtung Clarahütte, dann ins Dabertal abzweigen, die Isel queren und über seilversicherte Abschnitte zur Reichenberger Hütte. Von dort auf markiertem Steig bis zu einem Steinmann, dann den Weg verlassen und über Rasenbuckel, Geländekante und das Kar zwischen Rosenspitze und Großschober zur Gipfelflanke aufsteigen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/grossschober"
      }
    ]
  },
  "Östl. Erlsbacher Spitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz bei der Jagastub'n über Gasser Kofel und den Zubringerweg zur Seespitzhütte. Weiter zum Oberseitsee und über Blockgelände, Schuttflanke und eine kleine Scharte zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Östl. Erlsbacher Spitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/oestl-erlsbacher-spitze"
      }
    ],
    "routes": [
      {
        "name": "Jagastub'n – Gasser Kofel – Seespitzhütte – Oberseitsee – Östliche Erlsbacher Spitze",
        "start": "Parkplatz bei der Jagastub'n",
        "distance": 18.6,
        "ascent": 1280,
        "descent": null,
        "total": 295,
        "up": 130,
        "down": 95,
        "difficulty": "Mittel · unmarkierte Schuttflanke und Blockgelände",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Vom Parkplatz mit dem Bike zum Gasser Kofel und auf dem Zubringerweg bis etwa 1 km vor die Seespitzhütte. Über Geländestufen zum Oberseitsee. Am linken Seeufer dem markierten Steig folgen, dann ins Blockgelände und über eine steile Schuttflanke zu einem Durchschlupf. Weiter über Blockgelände und eine kleine Scharte zum kurzen Gipfelanstieg.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/oestl-erlsbacher-spitze"
      }
    ]
  },
  "Totenkarspitze": {
    "group": "Lasörlinggruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Vom Parkplatz Erlsbach oder Oberhausalm mit dem Bike bis zwischen untere und obere Seebachalm. Über Schwarzach und markierten Steig durch den Zedernwald; anschließend den Steig verlassen und über die Südostflanke zum Gipfel.",
    "sources": [
      {
        "label": "3000er Osttirol – Totenkarspitze",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/totenkarspitze"
      }
    ],
    "routes": [
      {
        "name": "Erlsbach/Oberhausalm – untere Seebachalm – Schwarzach – Zedernwald – Südostflanke – Totenkarspitze",
        "start": "Parkplatz Mautstelle Erlsbach oder Alpengasthaus Oberhaus",
        "distance": 25,
        "ascent": 1580,
        "descent": null,
        "total": 445,
        "up": 220,
        "down": 160,
        "difficulty": "Mittel · weglos, steile Schuttflanke, bei Nässe rutschig",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Mit dem Bike bis zwischen untere und obere Seebachalm. Dem Hinweis Rotenmanntörl folgen, kurz zur Schwarzach absteigen und den Bach queren. Auf markiertem Steig durch den Zedernwald und über Rasenhänge höher. Wo der Steig in das Blockfeld unter dem Rotenmanntörl führt, rechts in die Schuttflanke abzweigen und über die Südostflanke zum Gipfel. Bei Nässe besteht Abrutschgefahr.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/lasoerlinggruppe-touren/totenkarspitze"
      }
    ]
  },
  "Kleiner Muntanitz": {
    "group": "Granatspitzgruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Hüttengipfeltour von der Sudetendeutschen Hütte über die Wellachköpfe zum Kleinen Muntanitz. Die steile Nordseite weist eine mit Stahlseil gesicherte Schlüsselstelle auf; der Große Muntanitz kann als längere Fortsetzung erreicht werden.",
    "sources": [
      {
        "label": "3000er Osttirol – Kleiner Muntanitz",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz"
      }
    ],
    "routes": [
      {
        "name": "Sudetendeutsche Hütte – Wellachköpfe – Kleiner Muntanitz",
        "start": "Sudetendeutsche Hütte (2.656 m)",
        "distance": 3.7,
        "ascent": 690,
        "descent": null,
        "total": 150,
        "up": null,
        "down": null,
        "difficulty": "Schwer · seilversicherte Schlüsselstelle",
        "type": "Hin- und Rückweg · Bike-Zufahrt optional",
        "description": "Von der Sudetendeutschen Hütte über das Hochplateau und die Wellachköpfe zum Kleinen Muntanitz. Auf der Nordseite ist eine steile, etwa 8–10 m hohe Passage mit Stahlseil gesichert. Die Quelle nennt für diese Hüttenvariante 3,7 km, 690 hm und rund 2:30 h; eine Auf-/Abstiegsaufteilung ist nicht ausgewiesen.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/granatspitzgruppe-touren/muntanitz"
      }
    ]
  },
  "Rumisoikopf": {
    "group": "Glocknergruppe",
    "profileStatus": "Dokumentierte hochalpine Route · GPS-Tourenbericht",
    "description": "Die Tourenbeschreibung zur Zollspitze nennt den Rumisoikopf als optionale Fortsetzung über den Blockgrat. Für den eigenständigen Gipfel liegen in dieser Quelle keine getrennten Strecken- oder Zeitwerte vor; diese Felder bleiben daher leer.",
    "sources": [
      {
        "label": "3000er Osttirol – Rumisoikopf",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/zollspitze"
      }
    ],
    "routes": [
      {
        "name": "Teischnitzbach – Bifangalm – Fruschnitzscharte – Zollspitze – Blockgrat – Rumisoikopf",
        "start": "Parkplatz am Teischnitzbach (Auffahrt Moaralm)",
        "distance": null,
        "ascent": null,
        "descent": null,
        "total": null,
        "up": null,
        "down": null,
        "difficulty": "Leicht laut Quelle · optionaler Blockgrat",
        "type": "Zusatzgipfel / Gratfortsetzung",
        "description": "Der dokumentierte Zustieg führt durch das Teischnitztal zur Bifangalm und weiter zur Fruschnitzscharte und Zollspitze. Die Quelle nennt als optionale Fortsetzung den Blockgrat zum Rumisoikopf. Für den eigenständigen Abstecher werden keine getrennten Kennwerte angegeben.",
        "source": "3000er Osttirol",
        "url": "https://3000er-osttirol.at/glocknergruppe-touren/zollspitze"
      }
    ]
  },
  "Rotes Kinkele/Ginggele": {
    "group": "Villgrater Berge",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; offizielle Tourenroute als Orientierung",
    "description": "Der Kandidat bleibt als solcher markiert. Die offizielle Gipfeltour führt vom Ortszentrum Innervillgraten über Einetbach, Taletalmen und Schmidhofalm zu den Remesseen und über einen sehr steilen Wiesenpfad zum Gipfel. Hinweis zur Quelle: Die Tourenseite nennt 2.730 m als höchsten Punkt, während der Gipfel im Titel mit 2.763 m angegeben ist; der exakte Endpunkt ist deshalb nicht eindeutig.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Rotes Kinkele/Ginggele",
        "url": "https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-rotes-kinkele-2763m"
      }
    ],
    "routes": [
      {
        "name": "Innervillgraten – Einetbach – Taletalmen – Schmidhofalm – Remesseen – Rotes Kinkele",
        "start": "Dorfzentrum Innervillgraten",
        "distance": 13,
        "ascent": 1360,
        "descent": 1340,
        "total": 360,
        "up": 210,
        "down": 150,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg",
        "description": "Von der Ortsmitte auf Weg 327 am Einetbach entlang, vorbei an den Taletalmen zur Schmidhofalm. Etwa 600 m taleinwärts beim großen Stein links auf Pfad 18 abzweigen und über einen steilen Wiesenpfad zu Weg 1 nahe den Remesseen aufsteigen. Weg 1 sehr steil zum Gipfel. Ab den Remesseen laut Quelle nur für Geübte empfohlen.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-rotes-kinkele-2763m"
      }
    ]
  },
  "Thurntaler": {
    "group": "Villgrater Berge",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; offizielle Tourenroute als Orientierung",
    "description": "Der Kandidat bleibt als solcher markiert. Die offizielle Gipfeltour startet an der Talstation Sillian und führt über Sillianberg, Stalpen und Alpeggele durch Wald und Almwiesen zum Thurntaler.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Thurntaler",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/thurntaler-2400"
      }
    ],
    "routes": [
      {
        "name": "Sillian Talstation – Sillianberg – Stalpen – Alpeggele – Thurntaler",
        "start": "Talstation Hochpustertal, Sillian",
        "distance": 14,
        "ascent": 1330,
        "descent": 1330,
        "total": 420,
        "up": 240,
        "down": 180,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Von der Talstation Sillian über den Sillianberg zu den Bauernhöfen Stalpen. Auf Weg 7 leicht ansteigend durch Fichten- und Lärchenwald zum Alpeggele und weiter über Almwiesen zum Gipfel des Thurntalers. Die Quelle nennt 14 km, 1.330 hm im Auf- und Abstieg und 7 Stunden Gesamtgehzeit.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/thurntaler-2400"
      }
    ]
  },
  "Wetterkreuz": {
    "group": "Deferegger Alpen",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; offizielle Tourenroute als Orientierung",
    "description": "Der Kandidat bleibt als solcher markiert. Die offizielle Gipfeltour führt von der Neuen Mittelschule St. Jakob über einen steilen Waldsteig zum Wetterkreuz am Nordostrücken der Langschneid.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Wetterkreuz",
        "url": "https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-zum-wetterkreuz-2229m"
      }
    ],
    "routes": [
      {
        "name": "St. Jakob – Neue Mittelschule – steiler Waldsteig – Wetterkreuz",
        "start": "Neue Mittelschule St. Jakob in Defereggen",
        "distance": 6,
        "ascent": 820,
        "descent": 830,
        "total": 330,
        "up": 180,
        "down": 150,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Von der Neuen Mittelschule St. Jakob zur Wegkreuzung mit Wegweisern und über einen steilen, anstrengenden Steig durch den Wald hinauf zum Wetterkreuz am Nordostrücken der Langschneid. Der Gipfel bietet einen Tiefblick auf St. Jakob.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/wanderung-zum-wetterkreuz-2229m"
      }
    ]
  },
  "Lavanter Kolm": {
    "group": "Lienzer Dolomiten",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; offizielle Tourenroute als Orientierung",
    "description": "Der Kandidat bleibt als solcher markiert. Die offizielle Wanderroute führt vom Kreithof über Lavantaltalp und Kolmsteig zum Lavanter Kolm.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Lavanter Kolm",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/lavanter-kolm"
      }
    ],
    "routes": [
      {
        "name": "Kreithof – Lavantaltalp – Kolmsteig – Lavanter Kolm",
        "start": "Parkplatz Landgasthof Kreithof",
        "distance": 9.4,
        "ascent": 900,
        "descent": 890,
        "total": 300,
        "up": 180,
        "down": 120,
        "difficulty": "Mittel",
        "type": "Hin- und Rückweg",
        "description": "Vom Parkplatz Kreithof der Straße eine Kehre folgen. Nach der ersten Kehre links Richtung Süden abzweigen. Über einen schmalen Steig über die Lavantaltalp und weiter über den Kolmsteig bis zum Lavanter Kolm.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/lavanter-kolm"
      }
    ]
  },
  "Hochspitz": {
    "group": "Karnischer Hauptkamm",
    "profileStatus": "Kandidat – Gipfelstatus im Finder noch nicht freigegeben; offizielle Tourenroute als Orientierung",
    "description": "Der Kandidat bleibt als solcher markiert. Die offizielle Gipfeltour startet bei den Soldhäusern in Untertilliach/Winkl und führt durch das Winklertal zur Hochspitzsenke; der Gipfelanstieg erfolgt von italienischer Seite über eine steile Südflanke.",
    "sources": [
      {
        "label": "Osttirol Tourismus – Hochspitz",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-hochspitz-2581-m"
      }
    ],
    "routes": [
      {
        "name": "Soldhäuser – Winklertal – Hochspitzsenke – Südflanke – Hochspitz",
        "start": "Soldhäuser Untertilliach/Winkl",
        "distance": 8.8,
        "ascent": 1350,
        "descent": null,
        "total": 420,
        "up": 240,
        "down": 180,
        "difficulty": "Schwer",
        "type": "Hin- und Rückweg · Gipfelanstieg von italienischer Seite",
        "description": "Vom Talschluss im Winklertal serpentinenartig hinauf zur Hochspitzsenke. Bis dorthin ist der Anstieg mittelschwierig. Den Gipfel erreicht man von italienischer Seite über die steile Südflanke. Trittsicherheit und Schwindelfreiheit sind erforderlich. Die Quelle nennt keine Abstiegshöhenmeter; das Feld bleibt offen.",
        "source": "Osttirol Tourismus",
        "url": "https://www.osttirol.com/aktiv-outdoor/wandern/detail/wanderung-hochspitz-2581-m"
      }
    ]
  }
};
// 3000er-Kontrollverzeichnis: Gipfelstammdaten ohne erfundene Routendaten.
records.forEach(function(r){
 if(r[9]&&!summitProfiles[r[0]]) summitProfiles[r[0]]={group:r[9],profileStatus:"3000er-Kontrollverzeichnis · Aufstiegsroute noch nicht geprüft",description:"Im Osttiroler 3000er-Kontrollverzeichnis als eigenständiger Gipfel geführt. Die Höhe wurde aus diesem Verzeichnis übernommen. Eine quellengeprüfte Aufstiegsroute ist in diesem App-Profil noch nicht hinterlegt; Strecken-, Höhenmeter-, Zeit- und Schwierigkeitswerte bleiben deshalb bewusst nicht verfügbar.",sources:[{label:"3000er in Osttirol – Kontrollverzeichnis",url:"https://3000er-osttirol.at/allgemeines/3000er-in-osttirol"}],routes:[]};
});


// Osttirol: nur vollständige Hin- und Rücktouren im Tourenfinder anzeigen.
var osttirolNames=new Set(records.filter(function(r){return r[1]==="Osttirol";}).map(function(r){return r[0];}));
osttirolNames.forEach(function(name){
 if(!summitProfiles[name]) summitProfiles[name]={group:"",profileStatus:"Noch keine quellengeprüfte vollständige Rücktour hinterlegt",description:"Der Gipfel bleibt im Bestand. Eine vollständige Hin- und Rücktour mit belastbaren Kennwerten ist in dieser Datenfassung noch nicht bestätigt; fehlende Werte werden nicht geschätzt.",sources:[],routes:[]};
});
var osttirolExistingKeep={
 "Böses Weibl":[0],"Hochschober":[0],"Cima Frugnoni":[0],"Degenhorn (Großes)":[0,1],
 "Ederplan":[0],"Finsterkarspitze":[0],"Golzentipp":[0],"Innerer Knorrkogel":[0],
 "Lasörling":[0],"Nussingkogel":[1],"Schleinitz":[0],"Regenstein":[0],
 "Zopetspitze":[0],"Vordere Kendlspitze":[0,1],
 "Muntanitz (Großer)":[0,1],
 "Rote Spitze":[0],"Toblacher Pfannhorn":[0],"Hochgrabe":[0],
 "Marchkinkele":[0],"Großer Leppleskofel":[0]
};
Object.keys(osttirolExistingKeep).forEach(function(name){
 var p=summitProfiles[name];if(!p||!Array.isArray(p.routes))return;
 p.routes=p.routes.filter(function(rt,i){return osttirolExistingKeep[name].indexOf(i)>=0;});
 p.routes.forEach(function(rt){rt.roundTripVerified=true;});
});
var osttirolExistingOverrides={
 "Böses Weibl":{0:{name:"Böses Weibl – vollständige Rücktour ab Lucknerhaus",start:"Lucknerhaus",distance:14.6,ascent:1193,descent:1203,total:480,type:"Hin- und Rückweg · hochalpine Bergtour",description:"Vollständige Rücktour. Die höhere Streckenlänge der GPS-Tourdokumentation wird mit den höheren offiziellen Aufstiegs- und Abstiegswerten kombiniert; Gehzeit gemäß offizieller Gesamtgehzeit.",roundTripVerified:true}},
 "Ederplan":{0:{start:"Zwischenberger Sattel"}},
 "Finsterkarspitze":{0:{start:"Ströden",type:"Hin- und Rückweg zu Fuß · vollständige Fußtour",description:"Vollständige Rücktour ab Ströden. Optionale E-Bike-Abschnitte der Quelle werden für diese App-Fassung vollständig zu Fuß gerechnet; die Gehzeit wird konservativ nach SAC aus der gesamten Fußstrecke abgeleitet und auf 15 Minuten aufgerundet.",roundTripVerified:true}},
 "Degenhorn (Großes)":{0:{start:"Parkplatz Volkzeiner Hütte"},1:{start:"Bergstation Brunnalmbahn"}},
 "Hochschober":{0:{start:"Leibnitzbachbrücke"}},
 "Cima Frugnoni":{0:{start:"Freizeitzentrum Kartitsch"}},
 "Innerer Knorrkogel":{0:{start:"Parkplatz Gruben"}},
 "Lasörling":{0:{start:"Parkplatz Lasörlinghütte"}},
 "Nussingkogel":{0:{start:"Äußere Steiner Alm",descent:1161,total:390,roundTripVerified:true}},
 "Zopetspitze":{0:{start:"Eisseehütte"}},
 "Vordere Kendlspitze":{0:{start:"Bergstation Goldriedbahn"},1:{start:"Parkplatz Großdorf Gondelbahn",descent:1740,total:600,type:"Hin- und Rückweg zu Fuß · vollständige Fußtour",description:"Vollständige Rücktour ab Parkplatz Großdorf. Für diese App-Fassung wird der gesamte Zustieg über Temblerhof und Kehreralm bis zur Kehrers Hochalm zu Fuß gerechnet; die optionale E-Bike-Variante der Quelle wird nicht vorausgesetzt. Die Gehzeit ist konservativ nach SAC aus der vollständigen Fußstrecke berechnet und auf 15 Minuten aufgerundet; die seilversicherte Gipfelpassage bleibt als schwere alpine Route gekennzeichnet.",roundTripVerified:true}},
 "Regenstein":{0:{start:"Parkplatz Blosbrücke"}},
 "Schleinitz":{0:{start:"Steinermandl"}},
 "Muntanitz (Großer)":{0:{start:"Glanz"},1:{descent:690,total:210,start:"Sudetendeutsche Hütte",roundTripVerified:true}},
 "Umbalfälle (bis Ahrner Kopf)":{0:{start:"Ströden"},1:{start:"Ströden"}},
 "Rote Spitze":{0:{start:"Parkplatz Oberstaller Alm"}},
 "Toblacher Pfannhorn":{0:{start:"Parkplatz Kalkstein"}},
 "Hochgrabe":{0:{start:"Parkplatz Volkzeiner Hütte"}},
 "Marchkinkele":{0:{start:"Parkplatz Kalkstein"}},
 "Großer Leppleskofel":{0:{start:"Mooseralm"}}
};
Object.keys(osttirolExistingOverrides).forEach(function(name){
 var p=summitProfiles[name],changes=osttirolExistingOverrides[name];if(!p||!Array.isArray(p.routes))return;
 Object.keys(changes).forEach(function(k){var rt=p.routes[Number(k)];if(rt)Object.assign(rt,changes[k]);});
});
function osttirolSACMinutes(distance,ascent){
 var half=distance/2,upH=ascent/400,upD=half/4,downH=ascent/600,downD=half/4;
 var hours=Math.max(upH,upD)+Math.min(upH,upD)/2+Math.max(downH,downD)+Math.min(downH,downD)/2;
 return Math.ceil(hours*60/15)*15;
}
var osttirolNewRoutes=[
 {summit:"Alkuser Rotspitze",name:"Alkuser Rotspitze – vollständige Fußtour ab Kapelle Oberalkus",start:"Kapelle Oberalkus",distance:24,ascent:1770,sourceMinutes:380,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/alkuser-rotspitze"},
 {summit:"Debantgrat",name:"Debantgrat – vollständige Fußtour ab Seichenbrunn",start:"Seichenbrunn",distance:18,ascent:1380,sourceMinutes:395,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/debantgrat"},
 {summit:"Finsterkarspitze",name:"Finsterkarspitze – vollständige Fußtour ab Ströden",start:"Ströden",distance:24.2,ascent:1630,sourceMinutes:560,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/lasoerlinggruppe-touren/finsterkarspitze"},
 {summit:"Fleischbachspitze",name:"Fleischbachspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:16,ascent:1390,sourceMinutes:415,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/rieserfernergruppe-touren/fleischbachspitze"},
 {summit:"Gamsspitze",name:"Gamsspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:20,ascent:1530,sourceMinutes:365,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/gamsspitze"},
 {summit:"Gastacher Wände",name:"Gastacher Wände – vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:17.4,ascent:1380,sourceMinutes:350,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/gastacher-waende"},
 {summit:"Großglockner",name:"Großglockner – hochalpine Hochtour ab Lucknerhaus",start:"Lucknerhaus",distance:18,ascent:1880,sourceMinutes:530,difficulty:"Alpin – sehr schwer",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/grossglockner"},
 {summit:"Glödis",name:"Glödis – vollständige Hochtour ab Seichenbrunn",start:"Seichenbrunn",distance:17,ascent:1530,sourceMinutes:405,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/gloedis"},
 {summit:"Gradötzkogel",name:"Gradötzkogel – vollständige Gipfelrunde ab Sudetendeutscher Hütte",start:"Sudetendeutsche Hütte",distance:4.2,ascent:410,sourceMinutes:130,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/granatspitzgruppe-touren/gradoetzkogel-2"},
 {summit:"Gramul",name:"Gramul – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:20.2,ascent:1640,sourceMinutes:400,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/gramul"},
 {summit:"Große Ohrenspitze",name:"Große Ohrenspitze – vollständige Fußtour ab Patscher Alm",start:"Parkplatz Patscher Alm",distance:22.4,ascent:1550,sourceMinutes:430,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/rieserfernergruppe-touren/grosse-ohrenspitze"},
 {summit:"Großer Hexenkopf",name:"Großer Hexenkopf – vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:18.2,ascent:1610,sourceMinutes:425,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/grosser-hexenkopf"},
 {summit:"Grüner Kopf",name:"Grüner Kopf – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:18,ascent:1370,sourceMinutes:315,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/gruener-kopf"},
 {summit:"Hohes Kreuz (Venediger)",name:"Hohes Kreuz – vollständige Fußtour ab Ströden",start:"Ströden",distance:20.6,ascent:1760,sourceMinutes:585,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/hohes-kreuz"},
 {summit:"Kalser Bärenkogel",name:"Kalser Bärenkogel – vollständige Fußtour ab Landecktal",start:"Parkplatz Landecktal",distance:19,ascent:1700,sourceMinutes:450,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/granatspitzgruppe-touren/kalser-baerenkogel"},
 {summit:"Keeskopf",name:"Keeskopf – vollständige Fußtour ab Seichenbrunn",start:"Seichenbrunn",distance:17.4,ascent:1410,sourceMinutes:395,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/keeskopf"},
 {summit:"Kleiner Rotstein",name:"Kleiner Rotstein – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:20.4,ascent:1280,sourceMinutes:365,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/rieserfernergruppe-touren/kleiner-rotstein"},
 {summit:"Kratzenberg",name:"Kratzenberg – vollständige Fußtour ab Matreier Tauernhaus",start:"Matreier Tauernhaus",distance:25.2,ascent:1520,sourceMinutes:455,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/kratzenberg"},
 {summit:"Kristallwand",name:"Kristallwand – vollständige Fußtour ab Gruben",start:"Parkplatz Gruben",distance:32.6,ascent:2250,sourceMinutes:500,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/kristallwand"},
 {summit:"Leibnitzer Rotspitze",name:"Leibnitzer Rotspitzen – vollständige Fußtour ab Leibnitzbachbrücke",start:"Leibnitzbachbrücke",distance:17.2,ascent:1440,sourceMinutes:365,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/leibnitzer-rotspitzen"},
 {summit:"Luisenkopf",name:"Luisenkopf – vollständige Fußtour ab Lucknerhaus",start:"Lucknerhaus",distance:14.2,ascent:1280,sourceMinutes:340,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/luisenkopf"},
 {summit:"Malhamhorn",name:"Malhamhorn – vollständige Fußtour ab Ströden",start:"Ströden",distance:20.6,ascent:1790,sourceMinutes:600,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/malhamhorn"},
 {summit:"Niederer Prijakt",name:"Niederer Prijakt – vollständige Fußtour ab Leibnitzbachbrücke",start:"Leibnitzbachbrücke",distance:16.1,ascent:1390,sameReturn:false,sourceMinutes:375,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt"},
 {summit:"Ogasilspitze",name:"Ogasil – vollständige Fußtour ab Ströden",start:"Ströden",distance:22,ascent:1630,sourceMinutes:540,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/ogasil"},
 {summit:"Panargenspitze",name:"Panargenspitze – vollständige Fußtour ab Erlsbach",start:"Erlsbach",distance:23.4,ascent:1570,sourceMinutes:370,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/lasoerlinggruppe-touren/panargenspitze"},
 {summit:"Hoher Perschitzkopf",name:"Hoher Perschitzkopf – vollständige Fußtour ab Seichenbrunn",start:"Seichenbrunn",distance:15,ascent:1445,sourceMinutes:460,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/schobergruppe-touren/perschitzkopf"},
 {summit:"Quirl",name:"Quirl – vollständige Fußtour ab Ströden",start:"Ströden",distance:20.6,ascent:1850,sourceMinutes:585,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/quirl"},
 {summit:"Roßhorn",name:"Roßhorn – vollständige Fußtour ab Patscher Alm",start:"Parkplatz Patscher Alm",distance:23.2,ascent:1520,sourceMinutes:435,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/rieserfernergruppe-touren/rosshorn"},
 {summit:"Rotenmannspitze",name:"Rotenmannspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:14.8,ascent:1310,sourceMinutes:390,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/rotenmannspitze"},
 {summit:"Totenkarspitze",name:"Totenkarspitze – vollständige Fußtour ab Erlsbach",start:"Erlsbach",distance:25,ascent:1580,sourceMinutes:445,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/lasoerlinggruppe-touren/totenkarspitze"},
 {summit:"Vordere Kendlspitze",name:"Vordere Kendlspitze – vollständige Fußtour ab Großdorf",start:"Parkplatz Großdorf Gondelbahn",distance:22,ascent:1740,sourceMinutes:380,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/granatspitzgruppe-touren/vordere-kendlspitze"},
 {summit:"Vorderer Seekopf",name:"Seeköpfe – gemeinsame vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:21.8,ascent:1580,sourceMinutes:420,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"},
 {summit:"Hinterer Seekopf",name:"Seeköpfe – gemeinsame vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:21.8,ascent:1580,sourceMinutes:420,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/seekoepfe"},
 {summit:"Zollspitze",name:"Zollspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:18.6,ascent:1390,sourceMinutes:340,difficulty:"Alpin – leicht",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/zollspitze"},
 {summit:"Kristallspitze",name:"Kristallspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:16,ascent:1385,sourceMinutes:320,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze"},
 {summit:"Kreuzwandspitze",name:"Kreuzwandspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:15.8,ascent:1410,sourceMinutes:320,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze"},
 {summit:"Großglockner",name:"Großglockner – Stüdlgrat (Kletterroute) ab Lucknerhaus",start:"Lucknerhaus",distance:12.6,ascent:1000,sourceMinutes:580,difficulty:"Alpin – sehr schwer",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/stuedlgrat"},
 {summit:"Kristallspitze",name:"Kristallspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:16,ascent:1385,sourceMinutes:320,difficulty:"Alpin – mittel",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze"},
 {summit:"Kreuzwandspitze",name:"Kreuzwandspitze – vollständige Fußtour ab Teischnitzbach",start:"Parkplatz Teischnitzbach",distance:15.8,ascent:1410,sourceMinutes:320,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze"},
 {summit:"Großglockner",name:"Großglockner – Stüdlgrat (Kletterroute) ab Lucknerhaus",start:"Lucknerhaus",distance:12.6,ascent:1000,sourceMinutes:580,difficulty:"Alpin – sehr schwer",sourceUrl:"https://3000er-osttirol.at/glocknergruppe-touren/stuedlgrat"},
 {summit:"Törlspitze",name:"Törlspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:25.6,ascent:1280,sourceMinutes:375,difficulty:"Alpin – schwer",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze"},
 {summit:"Umbalfälle (bis Ahrner Kopf 3.051 m)",name:"NaturKraftWeg Umbalfälle – vollständige Rundtour ab Ströden",start:"Ströden",distance:6,ascent:257,descent:257,sourceMinutes:150,difficulty:"Leicht",sourceUrl:"https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/naturkraftweg-umbalfaelle"},
 {summit:"Rauhkopf",name:"Rauhkopf – vollständige Fußtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:19.8,ascent:1670,sourceMinutes:345,difficulty:"Alpin – mittel",type:"Bergtour · seilversicherter Gipfelanstieg · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Marin. Die 7,5 km lange Forststraßen-Zufahrt zur Stuhler Alm wird für diese App-Fassung vollständig zu Fuß gerechnet; der Gipfelanstieg ist markiert, die letzten Meter sind seilversichert und etwas ausgesetzt.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/rauhkopf"},
 {summit:"Sailkopf",name:"Sailkopf – vollständige Fußtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:22,ascent:1810,sourceMinutes:385,difficulty:"Alpin – mittel",type:"Bergtour · seilversicherter Steig · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Marin. Die 7,5 km lange Forststraßen-Zufahrt zur Stuhler Alm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg enthält eine seilversicherte Passage; die Route ist lang und hochalpin.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/sailkopf"},
 {summit:"Arventalspitze",name:"Arventalspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:26.2,ascent:1310,sourceMinutes:345,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die in der Quelle als Bike-Zufahrt ausgewiesene Forststraße zur Arventalalm wird hier vollständig zu Fuß zurückgelegt. Der Gipfelanstieg führt durch steiles, loses und teils wegloses Gelände.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/arventalspitze"},
 {summit:"Lengspitze",name:"Lengspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:27,ascent:1330,sourceMinutes:360,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die optionale Bike-Zufahrt zur Arventalalm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg verläuft über steile, schuttige und teilweise unmarkierte Passagen.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/lengspitze"},
 {summit:"Merbspitze",name:"Merbspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:29,ascent:1320,sourceMinutes:365,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die optionale Bike-Zufahrt zur Arventalalm wird vollständig zu Fuß gerechnet. Im Gipfelanstieg gibt es steile, bei Nässe rutschige Hänge und eine kurze Kletterpassage.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/merbspitze"},
 {summit:"Wildenkogel",name:"Wildenkogel – vollständige Rücktour ab Matreier Tauernhaus",start:"Matreier Tauernhaus",distance:12.6,ascent:1490,sourceMinutes:460,difficulty:"Alpin – mittel",type:"Hochtour · markierter Steig · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Matreier Tauernhaus. Der markierte Steig führt über steile Wald- und Karstufen zum Löbbensee und in hochalpines Gelände; bis spät in den Sommer können Schneefelder liegen. Der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/wildenkogel"},
 {summit:"Glockhaus",name:"Glockhaus – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:27,ascent:1330,sourceMinutes:360,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die Quelle empfiehlt eine Bike-Zufahrt bis zur Arventalhütte; für diese App-Fassung werden die gesamten 9,5 km je Richtung zu Fuß gerechnet. Der Gipfelanstieg ist unmarkiert und führt über eine brüchige Rippe mit Absturzgefahr.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/glockhaus"},
 {summit:"Keeseck",name:"Keeseck – vollständige Fußtour ab Erlsbach",start:"Erlsbach",distance:23.4,ascent:1620,sourceMinutes:385,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Kletterstelle II · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Mautstelle Erlsbach. Die in der Quelle als E-Bike-Zufahrt ausgewiesenen 8,3 km je Richtung werden vollständig zu Fuß zurückgelegt. Die Route ist unmarkiert, führt durch Blockgelände und enthält eine kurze Kletterstelle im Schwierigkeitsgrad II.",sourceUrl:"https://3000er-osttirol.at/lasoerlinggruppe-touren/keeseck"},
 {summit:"Wunwand",name:"Wunwand – vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:15.6,ascent:1380,sourceMinutes:315,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · steile Rinnen · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Bodenalm. Die optionale Bike-Zufahrt zum Wuneck wird vollständig zu Fuß gerechnet. Der unmarkierte Anstieg führt durch steile Rinnen mit viel Lockermaterial; bei Nässe besteht erhöhte Abrutschgefahr.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/wunwand"},
 {summit:"Glockhaus",name:"Glockhaus – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:27,ascent:1330,sourceMinutes:360,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die Quelle empfiehlt eine Bike-Zufahrt bis zur Arventalhütte; für diese App-Fassung werden die gesamten 9,5 km je Richtung zu Fuß gerechnet. Der Gipfelanstieg ist unmarkiert und führt über eine brüchige Rippe mit Absturzgefahr.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/glockhaus"},
 {summit:"Keeseck",name:"Keeseck – vollständige Fußtour ab Erlsbach",start:"Erlsbach",distance:23.4,ascent:1620,sourceMinutes:385,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Kletterstelle II · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Mautstelle Erlsbach. Die in der Quelle als E-Bike-Zufahrt ausgewiesenen 8,3 km je Richtung werden vollständig zu Fuß zurückgelegt. Die Route ist unmarkiert, führt durch Blockgelände und enthält eine kurze Kletterstelle im Schwierigkeitsgrad II.",sourceUrl:"https://3000er-osttirol.at/lasoerlinggruppe-touren/keeseck"},
 {summit:"Wunwand",name:"Wunwand – vollständige Fußtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:15.6,ascent:1380,sourceMinutes:315,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · steile Rinnen · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Bodenalm. Die optionale Bike-Zufahrt zum Wuneck wird vollständig zu Fuß gerechnet. Der unmarkierte Anstieg führt durch steile Rinnen mit viel Lockermaterial; bei Nässe besteht erhöhte Abrutschgefahr.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/wunwand"},
 {summit:"Rauhkopf",name:"Rauhkopf – vollständige Fußtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:19.8,ascent:1670,sourceMinutes:345,difficulty:"Alpin – mittel",type:"Bergtour · seilversicherter Gipfelanstieg · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Marin. Die 7,5 km lange Forststraßen-Zufahrt zur Stuhler Alm wird für diese App-Fassung vollständig zu Fuß gerechnet; der Gipfelanstieg ist markiert, die letzten Meter sind seilversichert und etwas ausgesetzt.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/rauhkopf"},
 {summit:"Sailkopf",name:"Sailkopf – vollständige Fußtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:22,ascent:1810,sourceMinutes:385,difficulty:"Alpin – mittel",type:"Bergtour · seilversicherter Steig · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Marin. Die 7,5 km lange Forststraßen-Zufahrt zur Stuhler Alm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg enthält eine seilversicherte Passage; die Route ist lang und hochalpin.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/sailkopf"},
 {summit:"Arventalspitze",name:"Arventalspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:26.2,ascent:1310,sourceMinutes:345,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die in der Quelle als Bike-Zufahrt ausgewiesene Forststraße zur Arventalalm wird hier vollständig zu Fuß zurückgelegt. Der Gipfelanstieg führt durch steiles, loses und teils wegloses Gelände.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/arventalspitze"},
 {summit:"Lengspitze",name:"Lengspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:27,ascent:1330,sourceMinutes:360,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die optionale Bike-Zufahrt zur Arventalalm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg verläuft über steile, schuttige und teilweise unmarkierte Passagen.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/lengspitze"},
 {summit:"Merbspitze",name:"Merbspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:29,ascent:1320,sourceMinutes:365,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die optionale Bike-Zufahrt zur Arventalalm wird vollständig zu Fuß gerechnet. Im Gipfelanstieg gibt es steile, bei Nässe rutschige Hänge und eine kurze Kletterpassage.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/merbspitze"},
 {summit:"Wildenkogel",name:"Wildenkogel – vollständige Rücktour ab Matreier Tauernhaus",start:"Matreier Tauernhaus",distance:12.6,ascent:1490,sourceMinutes:460,difficulty:"Alpin – mittel",type:"Hochtour · markierter Steig · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Matreier Tauernhaus. Der markierte Steig führt über steile Wald- und Karstufen zum Löbbensee und in hochalpines Gelände; bis spät in den Sommer können Schneefelder liegen. Der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/wildenkogel"},
 {summit:"Rauhkopf",name:"Rauhkopf – vollständige Fußtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:19.8,ascent:1670,sourceMinutes:345,difficulty:"Alpin – mittel",type:"Bergtour · seilversicherter Gipfelanstieg · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Marin. Die 7,5 km lange Forststraßen-Zufahrt zur Stuhler Alm wird vollständig zu Fuß gerechnet; der Gipfelanstieg ist markiert und die letzten Meter sind seilversichert.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/rauhkopf"},
 {summit:"Großer Happ",name:"Großer Happ – vollständige Fußtour ab Parkplatz Dorfertal",start:"Parkplatz Dorfertal",distance:25,ascent:1880,sourceMinutes:465,difficulty:"Alpin – schwer",type:"Hochtour · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Dorfertal. Die optionale Bike-Zufahrt zur Johannishütte wird vollständig zu Fuß gerechnet; der Gipfelanstieg führt durch hochalpines Gelände und über steile Schutthänge. Der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/grosser-happ"},
 {summit:"Ochsenbug",name:"Ochsenbug – vollständige Rücktour ab Parkplatz Hinteregg",start:"Parkplatz Hinteregg",distance:14,ascent:1580,sourceMinutes:490,difficulty:"Alpin – schwer",type:"Hochtour · markierter Steig · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Hinteregg. Der markierte Steig führt über steile Wald- und Schutthänge zum Gipfel; der Abstieg erfolgt auf demselben Weg. Die genaue Parkplatzkoordinate ist in der Quelle nicht separat ausgewiesen und bleibt deshalb ohne Kartenmarker.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/ochsenbug"},
 {summit:"Hohe Achsel",name:"Hohe Achsel – vollständige Fußtour ab Gruben",start:"Parkplatz Gruben",distance:26.4,ascent:2010,sourceMinutes:505,difficulty:"Alpin – schwer",type:"Hochtour · unmarkiert · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Gruben. Die optionale Bike-Zufahrt in Richtung Katalalm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg führt über steile, teils unmarkierte Hänge und Blockgelände; der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/hohe-achsel"},
 {summit:"Kematerspitze",name:"Kematerspitze – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:29.8,ascent:1240,sourceMinutes:390,difficulty:"Alpin – mittel",type:"Hochtour · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Oberhausalm. Die in der Quelle empfohlene Bike-Zufahrt zur Arventalalm wird vollständig zu Fuß gerechnet. Der Gipfelanstieg verläuft über alpine Steige und Schutthänge; der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/kematerspitze"},
 {summit:"Ahrner Kopf",name:"Ahrner Kopf – vollständige Fußtour ab Ströden",start:"Ströden",distance:26.8,ascent:1650,sameReturn:false,sourceMinutes:570,difficulty:"Alpin – mittel",type:"Hochtour · markierter Steig · vollständige Rücktour",description:"Vollständige Rücktour ab Parkplatz Ströden. Die optionale kurze Bike-Zufahrt wird vollständig zu Fuß gerechnet. Für den Abstieg beschreibt die Quelle den Normalweg über das Vordere Umbaltörl; die Gesamtstrecke und Aufstiegs- sowie Abstiegszeit sind auf der GPS-Tourenseite ausgewiesen. Sehr lange, hochalpine Tour.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/ahrner-kopf"},
 {summit:"Mullwitzaderl",name:"Mullwitzaderl – vollständige Fußtour ab Parkplatz Dorfertal",start:"Parkplatz Dorfertal",distance:23.2,ascent:1770,sourceMinutes:430,difficulty:"Alpin – schwer",type:"Hochtour · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Dorfertal. Die optionale Bike-Zufahrt zur Johannishütte wird vollständig zu Fuß gerechnet. Der hochalpine Gipfelanstieg führt über steile Schutthänge; der Abstieg erfolgt auf demselben Weg.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/mullwitzaderl"},
 {summit:"Niederer Eichham",name:"Niederer Eichham – Rundtour über Sailkopf ab Parkplatz Marin",start:"Parkplatz Marin",distance:24.8,ascent:1850,sameReturn:false,sourceMinutes:490,difficulty:"Alpin – schwer",type:"Hochtour · Rundtour über Sailkopf · Hin- und Rückweg",description:"Vollständige Rundtour ab Parkplatz Marin. Die optionale Bike-Zufahrt zur Stuhler Alm wird vollständig zu Fuß gerechnet. Der Abstieg führt über den Sailkopf und die Bonn-Matreier Hütte zur Stuhler Alm und zurück zum Ausgangspunkt. Die Tour erreicht damit auch den Sailkopf; sehr lange, hochalpine Route.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham"},
 {summit:"Weißspitze (Venediger)",name:"Weißspitze – vollständige Rundtour ab Bodenalm",start:"Parkplatz Bodenalm",distance:21.2,ascent:1600,sameReturn:false,sourceMinutes:440,difficulty:"Alpin – schwer",type:"Hochtour · Rundtour über Garaneberkopf und Seewandspitze",description:"Vollständige Rundtour ab Parkplatz Bodenalm über die Weißspitze, Garaneberkopf und Seewandspitze zurück zum Ausgangspunkt. Die optionale Bike-Zufahrt ins Timmeltal wird vollständig zu Fuß gerechnet. Die Quelle beschreibt eine lange, hochalpine Runde mit ausgesetzten und teils unmarkierten Passagen.",sourceUrl:"https://3000er-osttirol.at/venedigergruppe-touren/weissspitze"}
];
osttirolNewRoutes.forEach(function(d){
 if(d.name.indexOf("Stüdlgrat")>=0)return;
 var p=summitProfiles[d.summit];if(!p)return;
 var total=Math.max(d.sourceMinutes,osttirolSACMinutes(d.distance,d.ascent));
 p.routes=p.routes||[];
 p.routes.push({name:d.name,start:d.start,distance:d.distance,ascent:d.ascent,descent:d.descent==null?(d.sameReturn===false?null:d.ascent):d.descent,total:total,difficulty:d.difficulty,type:d.type||"Hochtour · vollständiger Hin- und Rückweg zu Fuß",description:d.description||"Vollständige Rücktour ab dem angegebenen Ausgangspunkt. Gehzeit konservativ für die gesamte Fußstrecke nach der auf der Quelle erläuterten SAC-Methode berechnet und auf 15 Minuten aufgerundet; ohne Pausen. Nur für trainierte, hochalpin erfahrene Bergsteiger; Markierungen, Kletterstellen und aktuelle Bedingungen vor Ort beachten.",source:"3000er Osttirol – GPS-Tourdokumentation",url:d.sourceUrl,roundTripVerified:true,timeBasis:"SAC"});
 p.profileStatus="Vollständige Rücktour quellengeprüft · Gehzeit konservativ nach SAC";
 p.sources=p.sources||[];if(!p.sources.some(function(x){return x.url===d.sourceUrl;}))p.sources.push({label:"3000er Osttirol – GPS-Tourdokumentation",url:d.sourceUrl});
});
osttirolNames.forEach(function(name){
 var p=summitProfiles[name];if(!p||!Array.isArray(p.routes))return;
 var seen={};p.routes=p.routes.filter(function(rt){if(seen[rt.name])return false;seen[rt.name]=true;return true;});
 p.routes.forEach(function(rt){if(rt.distance!=null&&rt.ascent!=null&&rt.total!=null){rt.total=Math.max(rt.total,osttirolSACMinutes(rt.distance,rt.ascent));rt.timeBasis="Quellenzeit oder konservativer SAC-Abgleich";}});
});

var umbrellaProfile=summitProfiles["Umbalfälle (bis Ahrner Kopf 3.051 m)"];
if(umbrellaProfile&&umbrellaProfile.routes&&umbrellaProfile.routes.length){
 var ur=umbrellaProfile.routes[0];ur.type="Rundtour · leichte Wanderung";ur.difficulty="Leicht";ur.descent=257;
 ur.description="Leichte, vollständige Rundtour entlang der Isel zu den Aussichtsplattformen der Umbalfälle und zurück zum Parkplatz Ströden. Sonderfall im Gipfelbestand: Wasserfall-Ziel, kein Gipfel; der Ahrner Kopf bleibt ein eigener Gipfeleintrag. Der Winterzugang ist gesperrt.";
 ur.source="Osttirol Tourismus";ur.url="https://www.osttirol.com/region-orte/alle-orte/lienz/wandern/detail/naturkraftweg-umbalfaelle";
 umbrellaProfile.profileStatus="Vollständige Rundtour quellengeprüft";
 umbrellaProfile.sources=[{label:"Osttirol Tourismus – NaturKraftWeg Umbalfälle",url:ur.url}];
}
var krist=summitProfiles["Kristallwand"];
if(krist&&krist.routes&&krist.routes.length){
 var kr=krist.routes[krist.routes.length-1];kr.difficulty="Alpin – schwer";kr.type="Klettersteig B/C · vollständiger Hin- und Rückweg";
 kr.description="Sehr lange vollständige Rücktour ab Parkplatz Gruben im Frosnitztal. Die GPS-Tourdokumentation liefert 32,6 km; Alpintouren nennt für dieselbe Ausgangsregion 2.250 hm und den Südostgrat-Klettersteig B/C. Für die App wird der höhere Höhenmeterwert verwendet. Die Gehzeit wird konservativ für die gesamte Fußstrecke nach SAC berechnet; nur für sehr konditionsstarke, erfahrene Bergsteiger.";
 kr.source="3000er Osttirol + Alpintouren";kr.url="https://www.alpintouren.com/de/touren/klettersteig/tourbeschreibung/tourdaten_25275.html";
 krist.sources=krist.sources||[];krist.sources.push({label:"Alpintouren – Kristallwand aus dem Frosnitztal (Klettersteig B/C)",url:kr.url});
}
var stuedl=summitProfiles["Großglockner"];
if(stuedl&&stuedl.routes){var sr=stuedl.routes.find(function(x){return x.name.indexOf("Stüdlgrat")>=0;});if(sr){sr.type="Hochtour · Kletterroute · vollständiger Hin- und Rückweg";sr.description="Anspruchsvolle hochalpine Kletterroute über den Stüdlgrat mit Gletscher- und Klettergelände. Nur für erfahrene, seiltechnisch versierte Alpinisten mit passender Ausrüstung und bei sicheren Verhältnissen; keine normale Wanderung.";}}
// Kombitour: Kreuzwandspitze und Kristallspitze werden in beiden Gipfelprofilen
// mit den höheren, quellenübergreifend abgestimmten Kennwerten geführt.
["Kristallspitze","Kreuzwandspitze"].forEach(function(name){
 var p=summitProfiles[name];if(!p)return;
 var rt=(p.routes||[]).find(function(x){return x.name.indexOf(name)>=0;})||(p.routes||[])[0];
 if(!rt)return;
 rt.name="Kreuzwandspitze + Kristallspitze – Kombitour ab Teischnitzbach";
 rt.start="Parkplatz Teischnitzbach";rt.distance=16;rt.ascent=1410;rt.total=osttirolSACMinutes(16,1410);
 rt.descent=1410;rt.difficulty="Alpin – schwer";rt.type="Hochtour · Kombitour mit zwei Gipfeln · Hin- und Rückweg";
 rt.description="Gemeinsame, vollständige Rücktour über Kreuzwandspitze und Kristallspitze ab Parkplatz Teischnitzbach. Die beiden Einzelseiten beschreiben dieselbe Kombitour; bei den nur gering abweichenden Quellenwerten werden 16,0 km und 1.410 hm als höhere Werte verwendet. Die Gehzeit wird für die vollständige Fußstrecke nach SAC berechnet und auf 15 Minuten aufgerundet. Unmarkierter, ausgesetzter Grat mit Kletterstellen; nur für erfahrene Alpinisten.";
 rt.source="3000er Osttirol – Kombitour Kreuzwandspitze/Kristallspitze";rt.url="https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze";rt.roundTripVerified=true;rt.timeBasis="SAC";
 p.profileStatus="Vollständige Kombitour quellengeprüft · Gehzeit konservativ nach SAC";
 p.sources=p.sources||[];p.sources.push({label:"Kristallspitze – GPS-Tourdokumentation",url:"https://3000er-osttirol.at/glocknergruppe-touren/kristallspitze"},{label:"Kreuzwandspitze – GPS-Tourdokumentation",url:"https://3000er-osttirol.at/glocknergruppe-touren/kreuzwandspitze"});
});
var highPrijakt=summitProfiles["Hoher Prijakt"];
if(highPrijakt){
 highPrijakt.routes=highPrijakt.routes||[];
 highPrijakt.routes.push({name:"Niederer + Hoher Prijakt – vollständige Rundtour ab Leibnitzbachbrücke",start:"Leibnitzbachbrücke",distance:16.1,ascent:1390,descent:null,total:osttirolSACMinutes(16.1,1390),difficulty:"Alpin – mittel",type:"Rundtour · zwei Gipfel · Hin- und Rückweg",description:"Vollständige Rundtour ab Parkplatz Leibnitzbachbrücke. Der Abstieg vom Niederen Prijakt führt über den Normalweg und den Hohen Prijakt zum Barrenlesee und zur Hochschoberhütte zurück zum selben Parkplatz. Die Tour erreicht somit beide Prijakt-Gipfel; Gehzeit konservativ nach SAC für die gesamte Fußstrecke, ohne Pausen.",source:"3000er Osttirol – Niederer Prijakt",url:"https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt",roundTripVerified:true,timeBasis:"SAC"});
 highPrijakt.profileStatus="Vollständige Rundtour mit Niederem Prijakt quellengeprüft";
 highPrijakt.sources=highPrijakt.sources||[];highPrijakt.sources.push({label:"Niederer Prijakt – Rundtour über Hohen Prijakt",url:"https://3000er-osttirol.at/schobergruppe-touren/niederer-prijakt"});
}
var griden=summitProfiles["Südl. Gridenkarkopf"];
if(griden){
 griden.routes=griden.routes||[];
 griden.routes.push({name:"Gridenkarköpfe – Überschreitung aller drei Gipfel ab Parkplatz vor Lucknerhaus",start:"Parkplatz kurz vor Lucknerhaus",distance:13.2,ascent:1070,descent:null,total:osttirolSACMinutes(13.2,1070),difficulty:"Alpin – mittel",type:"Hochtour · Gratüberschreitung dreier Gipfel · Rundtour",description:"Vollständige Rundtour ab dem kleinen Parkplatz in der letzten Kurve vor dem Lucknerhaus. Die Route führt über die Kesselkeesscharte und überschreitet alle drei Gridenkarköpfe; der Abstieg vom nördlichen Gipfel erfolgt über die Südflanke zurück auf den markierten Steig und zum selben Parkplatz. Nur der südliche Gridenkarkopf erfüllt laut Quelle die Schartenhöhe für einen eigenständigen Gipfel.",source:"3000er Osttirol – Gridenkarköpfe",url:"https://3000er-osttirol.at/schobergruppe-touren/gridenkarkoepfe",roundTripVerified:true,timeBasis:"SAC"});
 griden.profileStatus="Vollständige Überschreitung quellengeprüft · Gehzeit konservativ nach SAC";
 griden.sources=griden.sources||[];griden.sources.push({label:"Gridenkarköpfe – Überschreitung aller drei Gipfel",url:"https://3000er-osttirol.at/schobergruppe-touren/gridenkarkoepfe"});
}
var kkreuz=summitProfiles["Kreuzspitze"];
var kkreuzV=summitProfiles["Kreuzspitze (Venediger)"];
["Kreuzspitze","Kreuzspitze (Venediger)"].forEach(function(name){
 var p=summitProfiles[name];if(!p)return;
 p.routes=p.routes||[];
 p.routes.push({name:"Kreuzspitze + Tulpspitze – vollständige Rundtour ab Parkplatz Dorfertal",start:"Parkplatz Dorfertal",distance:23.6,ascent:1880,descent:1880,total:osttirolSACMinutes(23.6,1880),difficulty:"Alpin – mittel",type:"Hochtour · zwei Gipfel · Hin- und Rückweg",description:"Vollständige Rücktour ab Parkplatz Dorfertal über die Kreuzspitze (3.155 m laut GPS-Tourdokumentation) und die Tulpspitze. Die optionale Bike-Zufahrt zur Johannishütte wird für diese App-Fassung vollständig zu Fuß gerechnet. Der Rückweg erfolgt auf demselben Weg zum Parkplatz. Der Höhenunterschied zur separat geführten Kreuzspitze mit 3.164 m bleibt als Quellenabweichung erhalten; die beiden Bestandseinträge werden nicht zusammengeführt.",source:"3000er Osttirol – Kreuzspitze/Tulpspitze",url:"https://3000er-osttirol.at/venedigergruppe-touren/kreuzspitze-tulpsitze",roundTripVerified:true,timeBasis:"SAC"});
 p.profileStatus="Vollständige Rundtour quellengeprüft · Höhenangabe der Quelle 3.155 m";
 p.sources=p.sources||[];p.sources.push({label:"Kreuzspitze/Tulpspitze – GPS-Tourdokumentation",url:"https://3000er-osttirol.at/venedigergruppe-touren/kreuzspitze-tulpsitze"});
});
var eichham=summitProfiles["Niederer Eichham"];
var sail=summitProfiles["Sailkopf"];
if(eichham&&sail&&eichham.routes&&eichham.routes.length){
 var er=eichham.routes[eichham.routes.length-1];
 sail.routes=sail.routes||[];
 sail.routes.push({name:"Niederer Eichham + Sailkopf – Rundtour ab Parkplatz Marin",start:"Parkplatz Marin",distance:24.8,ascent:1850,descent:null,total:osttirolSACMinutes(24.8,1850),difficulty:"Alpin – schwer",type:"Hochtour · Rundtour über zwei Gipfel · Hin- und Rückweg",description:"Dieselbe vollständige Rundtour wie beim Niederen Eichham: Der Abstieg führt über den Sailkopf und die Bonn-Matreier Hütte zur Stuhler Alm und zurück zum Parkplatz Marin. Die optionale Bike-Zufahrt wird vollständig zu Fuß gerechnet.",source:"3000er Osttirol – Niederer Eichham",url:"https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham",roundTripVerified:true,timeBasis:"SAC"});
 sail.profileStatus="Mehrere vollständige Rücktouren quellengeprüft";
 sail.sources=sail.sources||[];sail.sources.push({label:"Niederer Eichham – Rundtour über Sailkopf",url:"https://3000er-osttirol.at/venedigergruppe-touren/niederer-eichham"});
}
var torlV=summitProfiles["Törlspitze (Venediger)"];
if(torlV){
 torlV.routes=torlV.routes||[];
 torlV.routes.push({name:"Törlspitze (Venediger) – vollständige Fußtour ab Oberhausalm",start:"Parkplatz Oberhaus",distance:25.6,ascent:1280,descent:1280,total:osttirolSACMinutes(25.6,1280),difficulty:"Alpin – schwer",type:"Hin- und Rückweg · vollständige Fußtour",description:"Vollständige Rücktour ab Parkplatz Oberhausalm über Jagdhausalm, Schwarzachtal, Törler Kreuz und Schwarzes Törl. Die optionale Bike-Zufahrt der Quelle wird für diese App-Fassung vollständig zu Fuß gerechnet; Gehzeit konservativ nach SAC und auf 15 Minuten aufgerundet.",source:"3000er Osttirol – Törlspitze",url:"https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze",roundTripVerified:true,timeBasis:"SAC"});
 torlV.profileStatus="Vollständige Rücktour quellengeprüft";
 torlV.sources=torlV.sources||[];torlV.sources.push({label:"Törlspitze 3.052 m – Venedigergruppe",url:"https://3000er-osttirol.at/venedigergruppe-touren/toerlspitze"});
}

Object.keys(summitProfiles).forEach(function(name){
 if(!osttirolNames.has(name))return;
 var p=summitProfiles[name];p.routes=(p.routes||[]).filter(function(rt){return !!(rt.start&&rt.description&&(rt.url||rt.source));});
 if(p.routes.length===0)p.profileStatus="Noch keine quellengeprüfte Routenorientierung hinterlegt";
 else if(!p.routes.some(function(rt){return rt.roundTripVerified===true;}))p.profileStatus="Routenorientierung hinterlegt · Kennwerte teilweise offen";
});

var summitCoords=[
 ["Alkuser Rotspitze","Osttirol",3053,46.917222,12.731389],
 ["Hochschober","Osttirol",3242,46.942500,12.698333],
 ["Jagdhausspitze (Südl.)","Osttirol",3165,47.009444,12.163056],
 ["Lasörling","Osttirol",3098,46.975831,12.354920],
 ["Kreuzspitze","Osttirol",3164,47.046667,12.359444],
 ["Muntanitz (Großer)","Osttirol",3232,47.073611,12.589167],
 ["Petzeck","Osttirol",3283,46.948056,12.804722],
 ["Quirl","Osttirol",3251,47.033056,12.268889],
 ["Ogasilspitze","Osttirol",3032,47.023333,12.276667],
 ["Törlspitze","Osttirol",3052,46.995190,12.200175],
 ["Vordere Kendlspitze","Osttirol",3085,47.038146,12.593014],
 ["Zopetspitze","Osttirol",3198,47.057222,12.361667],
 ["Brennkogel","Oberkärnten",3018,47.097667,12.820289],
 ["Reißkofel","Oberkärnten",2371,46.685750,13.146680],
 ["Goldeck","Oberkärnten",2142,46.759444,13.458611],
 ["Mohar","Oberkärnten",2605,46.966360,12.946660],
 ["Hochtristen","Oberkärnten",2536,46.795420,13.135430],
 ["Naßfeldriegel","Oberkärnten",2236,46.784560,13.146760],
 ["Zellinkopf","Oberkärnten",2597,46.894260,12.951190],
 ["Ankogel (Großer)","Oberkärnten",3252,47.051090,13.248632],
 ["Spielmann","Oberkärnten",3027,47.092898,12.794942],
 ["Kreuzeck","Oberkärnten",2701,46.840251,13.111812],
 ["Törlkopf","Oberkärnten",2440,46.853324,13.039806],
 ["Vorderer Geiselkopf","Oberkärnten",2974,47.013500,13.073010]
];
// Geprüfte Startpunkt-Koordinaten (WGS84). Mehrdeutige Sammelangaben bleiben bewusst ohne Marker.
var finderStartCoordinates={
 "Seichenbrunn":{lat:46.91516,lng:12.77613,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W625611180"},
 "Lucknerhaus":{lat:47.02080,lng:12.687883,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/huetten/1296.php"},
 "Ströden":{lat:47.01566,lng:12.32225,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W131590731"},
 "Volkzeiner Hütte":{lat:46.86915,lng:12.43892,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/N1635114705"},
 "Glanz":{lat:47.01310,lng:12.55640,source:"Parkplatz-Koordinate Glanz",url:"https://park4night.com/de/place/732306"},
 "Ankogelbahn Bergstation":{lat:47.04246,lng:13.21534,source:"Outdooractive",url:"https://www.outdooractive.com/de/webcam/mallnitz-ankogel-bergbahnen-bergstation-blick-nach-suedwesten/802490893/"},
 "Bergstation Golzentippbahn":{lat:46.72385,lng:12.62345,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/N604980745"},
 "Hochtor":{lat:47.08250,lng:12.84222,source:"Koordinaten Passhöhe Hochtor",url:"https://de.wikipedia.org/wiki/Gro%C3%9Fglockner-Hochalpenstra%C3%9Fe"},
 "Parkplatz Oberstaller Alm":{lat:46.862026,lng:12.330948,source:"Outdooractive",url:"https://www.outdooractive.com/de/route/wanderung/osttirol/oberstaller-alm-spaziergang/228972428/"},
 "Parkplatz Jamnigalm":{lat:47.001990,lng:13.110340,source:"GPS-Tourdokumentation Jamnigalm",url:"https://www.eggerhof-mallnitz.at/sites/default/files/anhaenge/2020/de-geiselspitze.pdf"},
 "Parkplatz Seetal":{lat:46.7514967,lng:13.4603280,source:"Alpintouren.com",url:"https://www.alpintouren.com/AT2006/index.asp?CT=DETAIL&DetailTypID=1&LID=1&TourID=27967&TourTypID=1"},
 "Feldnerhütte":{lat:46.832083,lng:13.12522,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/feldnerhuette/"},
 "Sadnighaus":{lat:46.954965,lng:12.961099,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/sadnighaus/index.php"},
 "Glocknerhaus":{lat:47.069589,lng:12.768297,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/glocknerhaus/"},
 "Polinikhaus":{lat:46.909200,lng:13.182755,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/polinikhuette/index.php"},
 "Marterle":{lat:46.87547,lng:12.92490,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W141642833"},
 "Zwischenberger Sattel":{lat:46.83550,lng:12.88700,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/N2633401281"},
 "Plöckenpass":{lat:46.60330,lng:12.94490,source:"GPS-Koordinaten Plöckenpass",url:"https://www.kreiter.info/familie/docs/paesse/ploeckenpass.htm"},
 "Parkplatz Brunnalm":{lat:46.911470,lng:12.350520,source:"Outdooractive · Parkplatz Skizentrum St. Jakob",url:"https://www.outdooractive.com/en/route/hiking-trail/osttirol/hike-to-brunnalmstueberl/807598172/"},
 "Innergschlöß":{lat:47.12394,lng:12.45123,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/N461029337"},
 "Neusach":{lat:46.7144293,lng:13.3233690,source:"Alpintouren.com · GPS-Startpunkt",url:"https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_30798.html"},
 "Niedermauern":{lat:47.00006,lng:12.44114,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/19014148"},
 "Obergail":{lat:46.69219,lng:12.80087,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/17885964"},
 "Parkplatz Kalkstein":{lat:46.80450,lng:12.31840,source:"Parkplatz Kalkstein · GPS",url:"https://park4night.com/de/place/210504"},
 "St. Lorenzen im Lesachtal":{lat:46.701614,lng:12.783400,source:"Parkplatz St. Lorenzen",url:"https://www.goingelectric.de/stromtankstellen/Oesterreich/St-Lorenzen-im-Lesachtal/St-Lorenzen-Parkplatz-Hauptstrasse/16470/"},
 "Frohntal":{lat:46.69433,lng:12.76888,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/17904092"},
 "Emberger Alm":{lat:46.77512,lng:13.15596,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/N993771945"},
 "Leibnitzbachbrücke":{lat:46.9152681,lng:12.6648443,source:"Österreichischer Alpenverein · GPS-Koordinaten",url:"https://www.alpenverein.at/akademie_wAssets/pdf/df174167-e669-458c-9fb9-ca8c0d5cceee_Programm.pdf"},
 "Großes Zirknitztal":{lat:47.0055327,lng:12.9445097,source:"Alpintouren.com · Parkplatz Großzirknitztal",url:"https://www.alpintouren.com/de/touren/wandern/tourbeschreibung/tourdaten_31371.html"},
 "Oberstalleralm":{lat:46.862026,lng:12.330948,source:"Outdooractive · Parkplatz Oberstaller Alm",url:"https://www.outdooractive.com/de/route/wanderung/osttirol/oberstaller-alm-spaziergang/228972428/"},
 "Parkplatz Stein / Glanz":[{lat:47.027160,lng:12.528020,label:"Parkplatz Stein",source:"Outdooractive",url:"https://www.outdooractive.com/en/route/hiking-trail/osttirol/hiking-tour-to-aeussere-steiner-alm-1.914m/807598566/"},{lat:47.01310,lng:12.55640,label:"Parkplatz Glanz",source:"Parkplatz-Koordinate Glanz",url:"https://park4night.com/de/place/732306"}],
 "Erlsbach / Oberhausalm":[{lat:46.91686,lng:12.25661,label:"Parkplatz Erlsbach",source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/W40504312"},{lat:46.94420,lng:12.21981,label:"Parkplatz Oberhaus",source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W85135244"}],
 "Ströden / Clarahütte":[{lat:47.01566,lng:12.32225,label:"Parkplatz Ströden",source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W131590731"},{lat:47.015833,lng:12.245833,label:"Clarahütte",source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/huetten/0522.php"}],
 "Hinterbichl / Johannishütte":[{lat:47.024143,lng:12.332055,label:"Wanderparkplatz Hinterbichl",source:"Stellplatzführer",url:"https://www.stellplatzfuehrer.de/plaetze/listen/alle/33918-wanderparkplatz-johannishuette-defreggerhaus"},{lat:47.06000,lng:12.334444,label:"Johannishütte",source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/huetten/0572.php"}],
 "Bodenalm / Hinterbichl":[{lat:47.024143,lng:12.332055,label:"Parkplatz Hinterbichl",source:"Stellplatzführer",url:"https://www.stellplatzfuehrer.de/plaetze/listen/alle/33918-wanderparkplatz-johannishuette-defreggerhaus"}],
 "Zettersfeld / Steinermandl":[{lat:46.891181,lng:12.74985,label:"Steinermandl",source:"Alpintouren.com",url:"https://www.alpintouren.com/AT2006/index.asp?CT=DETAIL&DetailTypID=1&LID=1&TourID=18785&TourTypID=1"},{lat:46.863370,lng:12.790920,label:"Parkplatz Zettersfeldbahn",source:"Outdooractive",url:"https://www.outdooractive.com/en/route/hiking-trail/osttirol/steinermandl-via-rotmannalm/807598223/"}],
 "Jochalm / Wurzenalm":[{lat:46.6714049,lng:13.1596270,label:"Parkplatz Jochalm",source:"Alpintouren.com",url:"https://www.alpintouren.com/AT2006/index.asp?CT=DETAIL&DetailTypID=1&LID=1&TourID=29841&TourTypID=1"}],
 "Kapelle Oberalkus":{lat:46.87905,lng:12.69421,source:"OpenStreetMap / Mapcarta"},
 "Parkplatz Bodenalm":{lat:47.02244,lng:12.39922,source:"OpenStreetMap / Mapcarta"},
 "Sudetendeutsche Hütte":{lat:47.049167,lng:12.576111,source:"Österreichischer Alpenverein"},
 "Parkplatz Gruben":{lat:47.0455458065,lng:12.5150638818,source:"Alpintouren.com",url:"https://www.alpintouren.com/de/touren/klettersteig/tourbeschreibung/tourdaten_25275.html"},
 "Parkplatz Großdorf Gondelbahn":{lat:46.996383,lng:12.453673,source:"Rodelwelten / Parkplatz Großdorf"},
 "Parkplatz Volkzeiner Hütte":{lat:46.8709664801,lng:12.434592247,source:"Alpintouren.com"},
 "Parkplatz Oberhaus":{lat:46.9442,lng:12.21981,source:"OpenStreetMap / Mapcarta"},
 "Parkplatz Patscher Alm":{lat:46.92909,lng:12.225914,source:"BEV/TIRIS über Ortsverzeichnis",url:"https://de.wikipedia.org/wiki/Patscher_Alm_(St._Jakob_in_Defereggen)"},
 "Matreier Tauernhaus":{lat:47.11821,lng:12.49849,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/W4698732"},
 "Neue Sajathütte":{lat:47.037983,lng:12.353433,source:"Österreichischer Alpenverein",url:"https://www.alpenverein.at/huetten-en/1276.php"},
 "Mooseralm":{lat:46.89229,lng:12.36699,source:"Outdooractive"},
 "Erlsbach":{lat:46.91686,lng:12.25661,source:"OpenStreetMap / Mapcarta"},
 "Parkplatz Dorfertal":{lat:47.022220,lng:12.638350,source:"Outdooractive",url:"https://www.outdooractive.com/de/route/wanderung/osttirol/stuedlhuette-uebers-teischnitztal/807598316/"},
 "Parkplatz Blosbrücke":{lat:46.918360,lng:12.508750,source:"Outdooractive",url:"https://www.outdooractive.com/de/route/mountainbike/osttirol/zwenewaldweg-nr.-108/807598455/"},
 "Bergstation Goldriedbahn":{lat:46.988172,lng:12.580483,source:"Deine-Berge.de",url:"https://www.deine-berge.de/POI/Seil-Bergbahn/Oesterreich/Granatspitzgruppe/Hoehe-2155m/9416/Goldried.html"},
 "Eisseehütte":{lat:47.055631,lng:12.378897,source:"Hutsearch",url:"https://hutsearch.de/huetten/eisseehuette/"},
 "Äußere Steiner Alm":{lat:47.03044,lng:12.54911,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W152612782"},
 "Parkplatz Lasörlinghütte":{lat:46.99733,lng:12.422951,source:"Deine-Berge.de – Parkplatz Rain / Niedermauern",url:"https://www.deine-berge.de/POI/Parkplatz/Oesterreich/Venedigergruppe/Hoehe-1148m/96/Rain.html"},
 "Bergstation Brunnalmbahn":{lat:46.89989,lng:12.35642,source:"OpenStreetMap / Mapcarta",url:"https://mapcarta.com/de/W61885847"},
 "Freizeitzentrum Kartitsch":{lat:46.724929,lng:12.499008,source:"Outdooractive",url:"https://www.outdooractive.com/de/route/bergtour/karnischer-hauptkamm/cima-frugnoni-von-kartitsch-ueber-oberstansersattel/14549974/"},
 "Parkplatz Teischnitzbach":{lat:47.030779,lng:12.637357,source:"Deine-Berge.de – Parkplatz Teischnitzbach"},
 "Parkplatz kurz vor Lucknerhaus":{lat:47.018340,lng:12.688050,source:"Outdooractive – Parkplatz in der letzten Kurve vor dem Lucknerhaus"},
 "Parkplatz Marin":{lat:47.019250,lng:12.439510,source:"Outdooractive – Parkplatz Marin",url:"https://www.outdooractive.com/de/route/wanderung/osttirol/wanderung-zur-gottschaunalm-1.946m-ueber-forstweg/807598518/"},
};
var mode="summits",regions=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"],sort="height";
var finderMap=null,finderMarkers=null,mapExpanded=true,mapLoadPromise=null,finderMapHasAutoFitted=false;
function byId(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function time(v){if(v==null)return "Nicht verfügbar";var h=Math.floor(v/60),m=v%60;return h? h+":"+String(m).padStart(2,"0")+" h":m+" min"}
function val(v,u){return v==null?"Nicht verfügbar":String(v).replace(".",",")+" "+u}
function renderRegions(){var el=byId("finder-regions");if(!el)return;el.innerHTML=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"].map(function(r){return '<button type="button" class="finder-region-chip '+(regions.indexOf(r)>=0?"is-selected":"")+'" data-region="'+r+'">'+r+'</button>'}).join("");var count=byId("finder-region-count");if(count)count.textContent=regions.length+" aktiv";}
function renderMountainGroups(){var el=byId("finder-mountain-group");if(!el)return;var groups=Array.from(new Set(Object.keys(summitProfiles).map(function(k){return summitProfiles[k].group}).filter(Boolean).concat(records.map(function(r){return r[9]}).filter(Boolean)))).sort();el.innerHTML='<option value="all">Alle Gebirgsgruppen</option><option value="unverified">Noch nicht verifiziert</option>'+groups.map(function(g){return '<option value="'+esc(g)+'">'+esc(g)+'</option>'}).join("");}
// Namensvarianten aus dem unveränderten Osttirol-Bestand erhalten eigene Profile,
// verwenden aber dieselbe dokumentierte Route, wenn die Quelle eindeutig denselben Gipfel meint.
function copyOsttirolProfileAlias(alias,source,statusPrefix){
 var src=summitProfiles[source];if(!src||!Array.isArray(src.routes)||!src.routes.length)return;
 var dst=summitProfiles[alias]||{};
 if(Array.isArray(dst.routes)&&dst.routes.length)return;
 var row=records.find(function(r){return r[0]===alias&&r[1]==="Osttirol";});
 var isCandidate=!!(row&&row[8]&&/^Kandidat –/.test(row[8]));
 summitProfiles[alias]={
  group:dst.group||src.group||"",
  profileStatus:isCandidate?"Kandidat – Route als Orientierung vorhanden; Gipfelstatus weiterhin nicht freigegeben":(statusPrefix||src.profileStatus),
  description:(isCandidate?"Der ursprüngliche Kandidateneintrag bleibt ungeprüft. ":"")+((src.description)||"Dokumentierte Routenvariante.")+" Der Originaleintrag bleibt eigenständig erhalten; es erfolgt keine Zusammenführung.",
  sources:(src.sources||[]).map(function(x){return Object.assign({},x);}),
  routes:src.routes.map(function(x){return Object.assign({},x);})
 };
}
copyOsttirolProfileAlias("Südl. Happ","Südlicher Happ");
copyOsttirolProfileAlias("Tulpspitze","Kreuzspitze (Venediger)");
copyOsttirolProfileAlias("Großer Muntanitz","Muntanitz (Großer)");
copyOsttirolProfileAlias("Ogasil","Ogasilspitze");
copyOsttirolProfileAlias("Jagdhausspitze","Jagdhausspitze (Südl.)");
copyOsttirolProfileAlias("Kreuzspitze (3.155 m · Kandidat)","Kreuzspitze (Venediger)");

// Doppelte Einträge derselben GPS-Route zusammenführen; unterschiedliche Startpunkte,
// Gipfelkombinationen oder Kennwerte bleiben als getrennte Routenvarianten erhalten.
osttirolNames.forEach(function(name){
 var p=summitProfiles[name];if(!p||!Array.isArray(p.routes))return;
 var seen={};
 p.routes=p.routes.filter(function(rt){
  var normStart=String(rt.start||"").toLocaleLowerCase("de").replace(/parkplatz|alpengasthaus|alpgasthaus|mautstelle|gehöft|in obermauern|bei|am|der|das|den|oder|alternativ|alm/g,"").replace(/[^a-z0-9äöüß]/g,"");
  var key=[rt.url||rt.source||"",normStart,rt.ascent==null?"":rt.ascent].join("|");
  if(!seen[key]){seen[key]=rt;return true;}
  var keep=seen[key];
  if(rt.roundTripVerified){
   keep.roundTripVerified=true;
   keep.timeBasis=rt.timeBasis||keep.timeBasis;
   if(rt.total!=null)keep.total=rt.total;
   if(rt.descent!=null)keep.descent=rt.descent;
   if(rt.type)keep.type=rt.type;
   if(rt.difficulty&&/schwer|sehr/i.test(rt.difficulty)&&!/schwer|sehr/i.test(keep.difficulty||""))keep.difficulty=rt.difficulty;
  }
  if((rt.description||"").length>(keep.description||"").length)keep.description=rt.description;
  if((rt.name||"").length>(keep.name||"").length)keep.name=rt.name;
  if(!keep.url&&rt.url)keep.url=rt.url;
  return false;
 });
});
function getProfileForRecord(r){
 if(r[0]==="Xaveriberg"||r[0]==="Xaveriberg (Alternative, Kärnten)")return {group:"",profileStatus:"Prüffall · nicht als Gipfel freigegeben",description:"Originaleintrag bleibt unverändert erhalten. Xaveriberg ist hier als Orts-/Flurname bzw. Alternativbezeichnung nicht als eigenständiger Gipfel bestätigt; keine Gipfelroute wird angeboten.",routes:[]};
 if(r[10]){var verified=r[10]==="verified",excluded=r[10]==="excluded";return {group:r[9]||"",profileStatus:verified?(r[2]==null?"Gipfel bestätigt · Höhe offen":"Gipfel und Höhe quellengeprüft"):excluded?"Kein eigenständiger Gipfel / außerhalb des Zielgebiets":"Prüffall · nicht als bestätigter Gipfel freigegeben",description:r[8]||"",sources:Array.isArray(r[12])?r[12]:[],routes:Array.isArray(r[13])?r[13]:[]};}
 if(r[8]&&(/^(Prüffall:|Prüfen:|Sonderfall:)/.test(r[8])))return {group:"",profileStatus:"Prüffall · nicht als bestätigter Gipfel freigegeben",description:r[8],routes:[]};
 var known=summitProfiles[r[0]];if(known)return known;
 if(r[8]&&/^Kandidat –/.test(r[8]))return {group:"",profileStatus:"Kandidat – Prüfung ausständig",description:r[8],routes:[]};
 return null;
}
function getDisplayRoutesForRecord(r){
 var profile=getProfileForRecord(r);
 // Gipfelkarten zeigen alle hinterlegten Osttirol-Routen als Orientierung.
 // Die strengere Verifizierung bleibt für numerische Filter und Tourenmodus erhalten.
 if(profile&&Array.isArray(profile.routes))return profile.routes;
 return getRoutesForRecord(r);
}
function getRoutesForRecord(r){
 var profile=getProfileForRecord(r);
 // Ein vorhandenes Profil mit leerem Routenarray bedeutet ausdrücklich: noch keine geprüfte Route.
 // Nur Datensätze ohne Profil dürfen auf die ursprünglichen Excel-Routenangaben zurückfallen.
 if(profile&&Array.isArray(profile.routes)){if(r[1]==="Osttirol")return profile.routes.filter(function(rt){return rt.roundTripVerified===true&&rt.distance!=null&&rt.ascent!=null&&rt.total!=null;});return profile.routes;}
 if(r[8]&&(r[8].indexOf("Kandidat –")===0||r[8].indexOf("Prüffall:")===0||r[8].indexOf("Prüfen:")===0))return [];
 return [{
  name:r[0]+" – Ausgangsroute laut Excel",start:r[7],distance:r[3],ascent:r[4],descent:null,total:r[5],
  difficulty:r[6],type:"Nicht näher klassifizierte Ausgangsroute",
  description:r[8]||"Nur die ursprünglichen Excel-Angaben vorhanden; Routenverlauf und Kennwerte sind noch nicht unabhängig quellengeprüft.",
  source:"Excel-Ausgangsliste",url:null
 }];
}
function getRows(){
 var q=(byId("finder-query").value||"").toLocaleLowerCase("de");
 var min=byId("finder-min-height").value===""?0:Number(byId("finder-min-height").value);
 var max=byId("finder-max-height").value===""?Infinity:Number(byId("finder-max-height").value);
 var dist=byId("finder-max-distance").value===""?Infinity:Number(byId("finder-max-distance").value);
 var asc=byId("finder-max-ascent").value===""?Infinity:Number(byId("finder-max-ascent").value);
 var desc=byId("finder-max-descent").value===""?Infinity:Number(byId("finder-max-descent").value);
 var duration=byId("finder-max-time").value===""?Infinity:Number(byId("finder-max-time").value);
 var difficulty=byId("finder-difficulty").value||"all",kind=byId("finder-route-kind").value||"all",infra=byId("finder-infrastructure").value||"all";
 var groupFilter=byId("finder-mountain-group").value||"all",routeCount=byId("finder-route-count").value||"all";
 var summitMinAscent=byId("finder-summit-min-ascent").value===""?-Infinity:Number(byId("finder-summit-min-ascent").value);
 var summitMaxAscent=byId("finder-summit-max-ascent").value===""?Infinity:Number(byId("finder-summit-max-ascent").value);
 var startQuery=(byId("finder-summit-start").value||"").toLocaleLowerCase("de");
 var rows=[];
 if(mode==="summits"){
  rows=records.filter(function(r){
   if(regions.indexOf(r[1])<0||(r[2]==null&&(min!==0||max!==Infinity))||(r[2]!=null&&(r[2]<min||r[2]>max)))return false;
   var nonSummitReview=r[0]==="Xaveriberg"||r[0]==="Xaveriberg (Alternative, Kärnten)";
    var textReview=/^Prüffall:/.test(r[8]||"");
    if(r[10]==="excluded"||nonSummitReview||textReview)return false;
    if(r[8]&&(/^(Sonderfall:|Prüfen:)/.test(r[8])||/Alternative Zielangabe prüfen|nicht automatisch gleichsetzen/i.test(r[8])))return false;
   var profile=getProfileForRecord(r),routes=getRoutesForRecord(r),group=profile&&profile.group?profile.group:"";
   if(groupFilter==="unverified"&&r[10]!=="pending"&&!nonSummitReview&&!textReview)return false;
   if(groupFilter!=="all"&&groupFilter!=="unverified"&&group!==groupFilter)return false;
   if(routeCount==="one"&&routes.length!==1)return false;
   if(routeCount==="multiple"&&routes.length<2)return false;
   if(summitMinAscent!==-Infinity||summitMaxAscent!==Infinity){
    var ascentMatch=routes.some(function(rt){return rt.ascent!=null&&Number(rt.ascent)>=summitMinAscent&&Number(rt.ascent)<=summitMaxAscent;});
    if(!ascentMatch)return false;
   }
   if(startQuery){
    var startMatch=routes.some(function(rt){return [rt.start,rt.name,rt.description].join(" ").toLocaleLowerCase("de").indexOf(startQuery)>=0;});
    if(!startMatch)return false;
   }
   var searchText=[r.join(" "),group,profile&&profile.description||"",routes.map(function(rt){return [rt.name,rt.start,rt.description].join(" ");}).join(" ")].join(" ").toLocaleLowerCase("de");
   if(q&&searchText.indexOf(q)<0)return false;
   return true;
  });
  rows.sort(function(a,b){
   var ai=sort==="height"?a[2]:sort==="distance"?a[3]:sort==="ascent"?a[4]:a[5];
   var bi=sort==="height"?b[2]:sort==="distance"?b[3]:sort==="ascent"?b[4]:b[5];
   if(ai==null)return bi==null?0:1;if(bi==null)return -1;
   return sort==="height"?bi-ai:ai-bi;
  });
  return rows;
 }
 records.forEach(function(r){
  if(regions.indexOf(r[1])<0||(r[2]==null&&(min!==0||max!==Infinity))||(r[2]!=null&&(r[2]<min||r[2]>max)))return;
  var profile=getProfileForRecord(r),routes=getRoutesForRecord(r);
  routes.forEach(function(rt){
   var row={summit:r[0],region:r[1],height:r[2],name:rt.name||r[0],start:rt.start||r[7],
    distance:rt.distance==null?null:Number(rt.distance),ascent:rt.ascent==null?null:Number(rt.ascent),
    descent:rt.descent==null?null:Number(rt.descent),time:rt.total==null?null:Number(rt.total),
    difficulty:rt.difficulty||"Nicht verfügbar",type:rt.type||"Routenart nicht verfügbar",
    description:rt.description||"Keine Routenbeschreibung verfügbar.",source:rt.source||"Nicht verfügbar",
    url:rt.url||null,profiled:!!profile,startCoordinates:finderStartCoordinates[rt.start||r[7]]||null};
   if((dist!==Infinity&&(row.distance==null||row.distance>dist))||(asc!==Infinity&&(row.ascent==null||row.ascent>asc))||
      (desc!==Infinity&&(row.descent==null||row.descent>desc))||(duration!==Infinity&&(row.time==null||row.time>duration)))return;
   var dtext=row.difficulty.toLocaleLowerCase("de"),ttext=row.type.toLocaleLowerCase("de"),diffText=dtext+" "+ttext;
   var alltext=[row.start,row.type,row.description].join(" ").toLocaleLowerCase("de");
   if(difficulty==="leicht"&&(!/leicht|familie|blau/.test(diffText)||/schwarz|schwer|weglos|kletter|seil|uiia|\\bii\\b/.test(diffText)))return;
   if(difficulty==="mittel"&&(!/mittel|rot/.test(diffText)||/schwarz|schwer|weglos|kletter|seil|uiia|\\bii\\b/.test(diffText)))return;
   if(difficulty==="schwer"&&!/schwer|schwarz/.test(diffText))return;
   if(difficulty==="alpin"&&!/alpin|weglos|kletter|seil|uiia|\\bi\\b|\\bii\\b/.test(diffText))return;
   if(kind==="round"&&!/rund/.test(ttext))return;
   if(kind==="return"&&!/hin- und rückweg|hin und rückweg|rückweg/.test(ttext))return;
   if(kind==="point"&&!/punkt zu punkt|querung/.test(ttext))return;
   if(kind==="approach"&&!/zustieg|bergstation|e-bike/.test(ttext))return;
   if(infra==="parking"&&!/parkplatz/.test(alltext))return;
   if(infra==="hut"&&!/hütte|hütten/.test(alltext))return;
   if(infra==="lift"&&!/bergbahn|bergstation|lift|seilbahn/.test(alltext))return;
   if(infra==="shuttle"&&!/shuttle/.test(alltext))return;
   var searchable=[row.summit,row.region,row.name,row.start,row.difficulty,row.type,row.description,row.source].join(" ").toLocaleLowerCase("de");
   if(q&&searchable.indexOf(q)<0)return;
   rows.push(row);
  });
 });
 rows.sort(function(a,b){
  var ai=sort==="height"?a.height:sort==="distance"?a.distance:sort==="ascent"?a.ascent:a.time;
  var bi=sort==="height"?b.height:sort==="distance"?b.distance:sort==="ascent"?b.ascent:b.time;
  if(ai==null)return bi==null?0:1;if(bi==null)return -1;
  return sort==="height"?bi-ai:ai-bi;
 });
 return rows;
}
function render(){
var host=byId("finder-results");if(!host)return;var rows=getRows();byId("finder-count").textContent=rows.length+" "+(mode==="routes"?"Routen":"Gipfel-/Zieleinträge");
if(mode==="routes"){host.innerHTML=rows.map(function(r,i){return '<article class="finder-result-card finder-route-result"><button type="button" class="finder-route-summary" data-route-expand="'+i+'" aria-expanded="false"><span class="finder-route-summary-name">'+esc(r.name)+'</span><span class="finder-route-summary-chevron" aria-hidden="true">⌄</span></button><div class="finder-route-details" hidden><div class="finder-route-card-top"><span class="finder-route-kicker">TOUR · '+esc(r.region)+'</span><span class="finder-route-source-state">'+(r.profiled?"Profil":"Grunddaten")+'</span></div><div class="finder-route-card-title"><strong>'+esc(r.name)+'</strong><small>Ziel: '+esc(r.summit)+' · '+val(r.height,"m")+'</small></div><div class="finder-metrics"><div><small>Strecke</small><b>'+val(r.distance,"km")+'</b></div><div><small>Aufstieg</small><b>'+val(r.ascent,"hm")+'</b></div><div><small>Gehzeit</small><b>'+time(r.time)+'</b></div></div><div class="finder-route-start"><span>STARTPUNKT</span><b>'+esc(r.start||"Nicht verfügbar")+'</b></div><div class="finder-route-meta">'+esc(r.type)+' · '+esc(r.difficulty)+' · Abstieg '+val(r.descent,"hm")+'</div><p class="finder-route-description">'+esc(r.description)+'</p>'+(r.url?'<div class="finder-source-label">Quelle: '+esc(r.source)+' · <a href="'+esc(r.url)+'" target="_blank" rel="noopener">Quelle öffnen</a></div>':'<div class="finder-source-label">Quelle: '+esc(r.source)+'</div>')+'<button type="button" class="finder-profile-btn" data-profile="'+esc(r.summit)+'">Gipfelprofil und weitere Varianten</button></div></article>';}).join("")||'<div class="finder-empty">Keine passenden Touren gefunden.</div>';updateFinderMap(rows);return;}
host.innerHTML=rows.map(function(r){
 var routes=getDisplayRoutesForRecord(r),routeSummary="";
 if(routes.length===1){
  var rt=routes[0];
  routeSummary='<span class="finder-metrics finder-summit-metrics"><span><small>Strecke</small><b>'+val(rt.distance,"km")+'</b></span><span><small>Aufstieg</small><b>'+val(rt.ascent,"hm")+'</b></span><span><small>Gehzeit</small><b>'+time(rt.total)+'</b></span></span>';
  if(!rt.roundTripVerified)routeSummary+='<span class="finder-summit-route-note">Routenorientierung · vollständige Rücktour noch nicht bestätigt</span>';
 }else if(routes.length>1){
  routeSummary='<span class="finder-summit-route-count">'+routes.length+' Routen · Varianten im Gipfelprofil</span>'+(routes.some(function(rt){return !rt.roundTripVerified;})?'<span class="finder-summit-route-note">Nicht alle Varianten als vollständige Rücktour bestätigt</span>':'');
 }else{
  routeSummary='<span class="finder-summit-route-note">Routenwerte: Nicht verfügbar</span>';
 }
 return '<button type="button" class="finder-result-card finder-summit-result" data-profile="'+esc(r[0])+'" aria-label="'+esc(r[0])+' öffnen, Höhe '+(r[2]==null?'nicht bestätigt':esc(r[2])+' Meter')+'"><span class="finder-summit-info"><span class="finder-summit-name">'+esc(r[0])+'</span>'+routeSummary+'</span><span class="finder-summit-height">'+(r[2]==null?'Höhe offen':val(r[2],"m"))+'</span><span class="finder-summit-chevron" aria-hidden="true">›</span></button>';
}).join("")||'<div class="finder-empty">Keine passenden Einträge gefunden.</div>';
}

function renderProfile(name){
 var record=records.find(function(r){return r[0]===name;});
  var profile=record?getProfileForRecord(record):summitProfiles[name];
 var panel=byId("finder-profile-panel");
 if(!panel){panel=document.createElement("section");panel.id="finder-profile-panel";panel.className="finder-panel finder-profile-panel";var shell=document.querySelector("#finder-view .finder-shell");shell.insertBefore(panel,byId("finder-results"));}
 if(!record)return;
 var routes=profile&&profile.routes?profile.routes:[{name:"Ausgangsroute aus Excel",start:record[7],distance:record[3],ascent:record[4],descent:null,total:record[5],difficulty:record[6],type:"Nicht näher klassifiziert",description:"Diese Angaben stammen aus dem ursprünglichen Excel-Ausgangsbestand. Sie sind noch nicht unabhängig quellengeprüft.",source:"Excel-Ausgangsliste",url:null}];
 var status=profile?profile.profileStatus:"Basisprofil · Quellenprüfung ausständig";
 var group=profile&&profile.group?profile.group:"Noch nicht verifiziert";
 panel.innerHTML='<div class="finder-profile-head"><div><div class="finder-panel-title">Gipfelprofil</div><h3>'+esc(name)+'</h3><div class="finder-profile-sub">'+esc(record[1])+' · '+val(record[2],"m")+' · '+esc(group)+'</div></div><button type="button" class="finder-profile-close" aria-label="Profil schließen">✕</button></div><div class="finder-profile-status">'+esc(status)+'</div>'+(profile&&profile.description?'<p class="finder-profile-description">'+esc(profile.description)+'</p>':'<p class="finder-profile-description">Die ursprünglichen Angaben bleiben erhalten. Weitere Gipfelgruppen, Koordinaten und Quellen werden erst nach Einzelprüfung ergänzt.</p>')+'<div class="finder-panel-title finder-profile-routes-title">Routen &amp; Varianten ('+routes.length+')</div>'+(routes.length?routes.map(function(rt,i){return '<article class="finder-route-card"><div class="finder-route-title"><b>'+esc(rt.name)+'</b><span>Route '+(i+1)+'</span></div><div class="finder-route-start">Start: '+esc(rt.start||"Nicht verfügbar")+'</div><div class="finder-metrics"><div><small>Strecke</small><b>'+val(rt.distance,"km")+'</b></div><div><small>Aufstieg</small><b>'+val(rt.ascent,"hm")+'</b></div><div><small>Gehzeit</small><b>'+time(rt.total)+'</b></div></div><div class="finder-meta">Abstieg: '+val(rt.descent,"hm")+' · '+esc(rt.difficulty||"Schwierigkeit nicht verfügbar")+'</div><div class="finder-meta">'+esc(rt.type||"Routenart nicht verfügbar")+(rt.up!=null?' · Aufstieg '+time(rt.up):'')+(rt.down!=null?' · Abstieg '+time(rt.down):'')+'</div><p class="finder-profile-description">'+esc(rt.description||"Keine weitere Routenbeschreibung verfügbar.")+'</p><div class="finder-source-label">Quelle: '+esc(rt.source||"Nicht verfügbar")+(rt.url?' · <a href="'+esc(rt.url)+'" target="_blank" rel="noopener">Quelle öffnen</a>':'')+'</div></article>'}).join(""):'<div class="finder-note">Für diesen Gipfel ist noch keine geprüfte Aufstiegsroute hinterlegt.</div>')+(profile&&profile.sources?'<div class="finder-profile-sources"><b>Weitere Profilquellen</b>'+profile.sources.map(function(s){return '<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.label)+'</a>'}).join("")+'</div>':'')+'<div class="finder-note">Werte „Nicht verfügbar“ werden bewusst nicht geschätzt und zählen bei numerischen Filtern nicht als Treffer.</div>';
 panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function closeProfile(){var panel=byId("finder-profile-panel");if(panel)panel.hidden=true;}
function loadFinderLeaflet(){
if(window.L&&typeof window.L.map==="function")return Promise.resolve();
if(mapLoadPromise)return mapLoadPromise;
mapLoadPromise=new Promise(function(resolve,reject){
var cssLink=document.getElementById("finder-leaflet-css");
if(!cssLink){cssLink=document.createElement("link");cssLink.id="finder-leaflet-css";cssLink.rel="stylesheet";cssLink.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(cssLink);}
var script=document.getElementById("finder-leaflet-js");
if(script){if(window.L&&typeof window.L.map==="function"){resolve();return;}script.addEventListener("load",resolve,{once:true});script.addEventListener("error",reject,{once:true});return;}
script=document.createElement("script");script.id="finder-leaflet-js";script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";script.onload=resolve;script.onerror=function(){reject(new Error("Leaflet konnte nicht geladen werden."));};document.head.appendChild(script);
});
return mapLoadPromise;
}
function updateFinderMap(rows){
 if(!finderMap||!finderMarkers)return;
 finderMarkers.clearLayers();
 var grouped={};
 (Array.isArray(rows)?rows:[]).forEach(function(r){
  var coordinates=r.startCoordinates||finderStartCoordinates[r.start];
  if(!coordinates)return;
  (Array.isArray(coordinates)?coordinates:[coordinates]).forEach(function(c){
   var key=c.lat.toFixed(5)+","+c.lng.toFixed(5);
   if(!grouped[key])grouped[key]={lat:c.lat,lng:c.lng,start:c.label||r.start,source:c.source,url:c.url,routes:[]};
   if(grouped[key].routes.indexOf(r.name)<0)grouped[key].routes.push(r.name);
  });
 });
 var bounds=[];
 Object.keys(grouped).forEach(function(key){
  var p=grouped[key],items=p.routes.map(function(n){return "<li>"+esc(n)+"</li>"}).join("");
  var popup="<strong>"+esc(p.start)+"</strong><br><span>"+p.routes.length+" passende Tour"+(p.routes.length===1?"":"en")+"</span><ul>"+items+"</ul><small>Koordinaten: "+p.lat.toFixed(5)+", "+p.lng.toFixed(5)+"</small><br><small>Quelle: <a href=\""+esc(p.url)+"\" target=\"_blank\" rel=\"noopener\">"+esc(p.source)+"</a></small>";
  window.L.marker([p.lat,p.lng]).bindPopup(popup).addTo(finderMarkers);
  bounds.push([p.lat,p.lng]);
 });
 if(bounds.length&&!finderMapHasAutoFitted){
  if(bounds.length===1)finderMap.setView(bounds[0],12);
  else finderMap.fitBounds(bounds,{padding:[22,22],maxZoom:10});
  finderMapHasAutoFitted=true;
 }
}
async function openFinderMap(){
var mapEl=byId("finder-map");
if(!mapEl)return;
mapEl.hidden=false;
try{
await loadFinderLeaflet();
if(!finderMap){
finderMap=window.L.map("finder-map",{zoomControl:true,scrollWheelZoom:false,closePopupOnClick:false}).setView([47.0,12.4],6);
window.L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:'© <a href="https://opentopomap.org">OpenTopoMap</a> | © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(finderMap);
finderMarkers=window.L.layerGroup().addTo(finderMap);
}
updateFinderMap(getRows());
requestAnimationFrame(function(){finderMap.invalidateSize();});
}catch(error){console.error("[Finder-Karte]",error);}
}
function toggleFinderMap(){
mapExpanded=!mapExpanded;
var mapEl=byId("finder-map"),btn=byId("finder-map-toggle");
mapEl.hidden=!mapExpanded;
btn.textContent=mapExpanded?"Karte ausblenden":"Karte anzeigen";
btn.setAttribute("aria-expanded",mapExpanded?"true":"false");
if(mapExpanded)openFinderMap();
}
function setMode(m){
mode=m;
var routes=m==="routes",root=byId("finder-view"),mapPanel=document.querySelector("#finder-view .finder-map-panel");
root.classList.toggle("is-route-mode",routes);root.classList.toggle("is-summit-mode",!routes);
byId("finder-mode-summits").classList.toggle("is-active",!routes);byId("finder-mode-routes").classList.toggle("is-active",routes);
byId("finder-route-filters").hidden=!routes;byId("finder-summit-filters").hidden=routes;
if(mapPanel)mapPanel.hidden=!routes;

byId("finder-search-title").textContent=routes?"Touren suchen":"Gipfel suchen";
byId("finder-query").placeholder=routes?"Tour, Zielgipfel oder Ausgangspunkt …":"Gipfelname oder Gebirgsgruppe …";
byId("finder-min-height-label").textContent=routes?"Zielhöhe ab (m)":"Gipfelhöhe ab (m)";
byId("finder-max-height-label").textContent=routes?"Zielhöhe bis (m)":"Gipfelhöhe bis (m)";
byId("finder-sort").value=routes?"distance":"height";sort=routes?"distance":"height";
var sortOptions=byId("finder-sort").options;
sortOptions[0].textContent=routes?"Zielhöhe: hoch zuerst":"Gipfelhöhe: hoch zuerst";
sortOptions[1].textContent="Strecke: kurz zuerst";
sortOptions[2].textContent="Aufstieg: gering zuerst";
sortOptions[3].textContent="Gehzeit: kurz zuerst";

render();
if(routes&&mapExpanded)openFinderMap();
}
function init(){var root=byId("finder-view");if(!root||root.dataset.ready)return;root.dataset.ready="1";var resultHost=byId("finder-results");resultHost.addEventListener("click",function(e){var toggle=e.target.closest("[data-route-expand]");if(toggle){var details=toggle.parentElement.querySelector(".finder-route-details");if(details){details.hidden=!details.hidden;toggle.setAttribute("aria-expanded",details.hidden?"false":"true");toggle.classList.toggle("is-expanded",!details.hidden);}return;}var b=e.target.closest("[data-profile]");if(b)renderProfile(b.getAttribute("data-profile"));});var shell=byId("finder-view").querySelector(".finder-shell");shell.addEventListener("click",function(e){if(e.target.closest(".finder-profile-close"))closeProfile();});renderRegions();renderMountainGroups();byId("finder-regions").addEventListener("click",function(e){var b=e.target.closest("[data-region]");if(!b)return;var r=b.dataset.region;regions=regions.indexOf(r)>=0?regions.filter(function(x){return x!==r}):regions.concat([r]);renderRegions();render()});byId("finder-region-toggle").addEventListener("click",function(){var content=byId("finder-region-content"),button=byId("finder-region-toggle");content.hidden=!content.hidden;button.setAttribute("aria-expanded",content.hidden?"false":"true");button.querySelector(".finder-region-toggle-label").textContent=content.hidden?"Regionen anzeigen":"Regionen ausblenden";});byId("finder-mode-summits").addEventListener("click",function(){setMode("summits")});byId("finder-mode-routes").addEventListener("click",function(){setMode("routes")});["finder-query","finder-min-height","finder-max-height","finder-max-distance","finder-max-ascent","finder-max-descent","finder-max-time","finder-difficulty","finder-route-kind","finder-infrastructure","finder-mountain-group","finder-route-count","finder-summit-min-ascent","finder-summit-max-ascent","finder-summit-start","finder-sort"].forEach(function(id){byId(id).addEventListener("input",function(){if(id==="finder-sort")sort=byId(id).value;render()})});byId("finder-map-toggle").addEventListener("click",toggleFinderMap);byId("finder-filter-toggle").addEventListener("click",function(){var content=byId("finder-filter-content"),button=byId("finder-filter-toggle");content.hidden=!content.hidden;button.setAttribute("aria-expanded",content.hidden?"false":"true");button.querySelector(".finder-filter-toggle-label").textContent=content.hidden?"Filter anzeigen":"Filter ausblenden";});byId("finder-reset").addEventListener("click",function(){["finder-query","finder-min-height","finder-max-height","finder-max-distance","finder-max-ascent","finder-max-descent","finder-max-time","finder-summit-min-ascent","finder-summit-max-ascent","finder-summit-start"].forEach(function(id){byId(id).value=""});regions=["Osttirol","Nordtirol","Südtirol","Salzburg","Oberkärnten"];sort=mode==="routes"?"distance":"height";byId("finder-sort").value=sort;["finder-difficulty","finder-route-kind","finder-infrastructure","finder-mountain-group","finder-route-count"].forEach(function(id){byId(id).value="all"});renderRegions();render()});setMode("summits")}
window.renderFinderView=function(){init();render();if(mode==="routes"&&mapExpanded)openFinderMap()};
document.addEventListener("DOMContentLoaded",init);
})();