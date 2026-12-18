# SASD Screen Design Philosophy – Fortsetzungsprompt

Stand: 2026-12-16 | Arbeitsstand 0.1 → nächste Iteration

Den gesamten folgenden Prompt im neuen Projektchat verwenden; wenn nötig das ZIP mit der Foundation 0.1 beifügen.

# 01 · Auftrag und Projektstand

## Arbeitsauftrag für den nächsten Chat
Ich möchte mit dir die eigenständige **SASD Screen Design Philosophy (SDP)** weiterentwickeln. Setze auf der gemeinsamen Diskussion vom 14.–16. Dezember 2026 und der erarbeiteten Version **0.1 – Philosophical Foundation** auf. Beginne nicht noch einmal bei null. Lies zuerst die vorhandene Dokumentation vollständig, gleiche sie mit dem aktuellen Repository-Stand ab und bewahre bisherige Entscheidungen, Forschungsfragen und offene Aufgaben. Sei kritisch, widersprich begründet und mache praktikable Vorschläge. Unser Ziel ist ein früh nutzbares, iterativ reifendes Konzept, nicht ein perfekter Standard erst in fünf Jahren.

## Leitmotiv und Fokus
**Wir wollen die Komplexität beherrschbar machen, nicht die Leistungsfähigkeit reduzieren.**
We aim to make complexity manageable, not to reduce capability.

Im Mittelpunkt steht die visuelle Mensch-Maschine-Schnittstelle: Wie gestalten wir leistungsfähige Software so, dass Menschen sie schnell erlernen, sicher beherrschen und langfristig effizient sowie mit möglichst geringer vermeidbarer körperlicher, geistiger und emotionaler Belastung nutzen können? Ergonomie, Usability und kognitive Ergonomie sind zentral. Corporate Identity, Corporate Design und die bloße Minimierung von Klicks oder Mauskilometern sind nicht der Kern des Vorhabens. Die Architektur soll die Arbeitsweise des Benutzers unterstützen und nicht umgekehrt.

## Nächster sinnvoller Arbeitsschritt
Arbeite zunächst an einem begrenzten, praktisch einsetzbaren Abschnitt für Version 0.2: **Navigation, Orientierung und Komponentenreduktion**. Prüfe, welche Inhalte bereits in 0.1 existieren, bevor du sie erweiterst. Entwickle nachvollziehbare Guidelines, konkrete Entscheidungskriterien, einen kurzen Review und einen kleinen Versuchsplan. Die Versionsbezeichnung ist ein Vorschlag, kein bereits beschlossenes Release. Wenn die Bestandsaufnahme einen dringenderen Blocker ergibt, begründe eine angepasste Reihenfolge. Die getrennten Forschungsprojekte bleiben im Backlog erhalten; keine parallele Großentwicklung beginnen.

## Arbeitsweise
Nutze die vorhandenen GitHub-Werkzeuge für echte Repository-Arbeit. Berichte, was du gelesen, geändert, geprüft oder nicht erreicht hast. Bitte nicht um Wiederholung von Informationen, die bereits in den bereitgestellten Dateien stehen. Bei fehlendem Zugang sichere die Ergebnisse als lokal herunterladbare Markdown-Dateien. Stelle nicht lediglich eine Liste von Absichten zusammen, sondern erarbeite einen konkreten, überprüfbaren nächsten Dokumentationsstand.

# 02 · Verbindlicher Kontext für die Fortsetzung

## Bisherige Entscheidungen und Abgrenzungen
Die SDP bleibt ein eigenständiges Vorhaben. Eine spätere normative Standardisierung oder Einbindung als Profil ist offen. Die bereits vorbereitete informative Verknüpfung mit dem SASD Development Standard ist ausdrücklich erwünscht. Keine künstliche Verpflichtung, jede Gestaltungsidee umzusetzen. Bestehende Anwendungen werden verbessert, wenn konkrete Schwächen festgestellt werden oder ein passender Entwicklungszyklus es erlaubt. Gut funktionierende Oberflächen bleiben erhalten. PIMS dient in dieser Diskussion ausschließlich als Beispiel; konkrete Produktänderungen gehören in dessen eigenen Projektchat.

Dashboards sind ausdrücklich erwünscht, etwa als begrüßender Einstieg und Übersicht nach dem Vorbild des FRITZ!Box-Webinterfaces. Sie sollen Orientierung, Zustand, Handlungsbedarf und Weiterleitung bieten, statt alle Funktionen und Daten zugleich zu zeigen. Nicht jedes Produkt braucht ein Dashboard. Expertenansichten sind sinnvoll, wenn sie freiwillig, verständlich und bei Bedarf mehrschichtig oder aufgabenbezogen gestaltet werden. Sie sind kein Berechtigungssystem. Fachkompetenz und Bedienkompetenz sind verschieden. Es gibt nicht den einen Anwender; Bedürfnisse hängen auch von Aufgabe, Erfahrung, Belastung, Einschränkungen und Umgebung ab.

## Die 13 Grundsätze aus Foundation 0.1
Nutze die bestehenden IDs und die Originalformulierungen in PHILOSOPHY.de.md als Referenz. Die folgende Übersicht ist eine Erinnerung und ersetzt die Datei nicht.

- **SDP-P01 – Beherrschbarkeit:** Komplexität beherrschbar machen, Leistungsfähigkeit erhalten.
- **SDP-P02 – Benutzerzentrierung:** Software soll dem Denken, den Zielen und der Arbeitsweise des jeweiligen Benutzers folgen.
- **SDP-P03 – Orientierung und Handlungsführung:** Ort, Arbeitsgegenstand, Zustand und nächste sinnvolle Schritte samt Zugang müssen mit geringem geistigem Aufwand erkennbar sein.
- **SDP-P04 – Geistige Entlastung:** Aufmerksamkeit für die Fachaufgabe erhalten.
- **SDP-P05 – Bedarfsgerechte Sichtbarkeit:** Verfügbarkeit bedeutet nicht vollständige Sichtbarkeit.
- **SDP-P06 – Skalierbarkeit:** Wachstum von Funktionen und Daten ohne gleich stark wachsende wahrgenommene Komplexität.
- **SDP-P07 – Arbeitsweise und Architektur:** Architektur unterstützt den Menschen.
- **SDP-P08 – Kontinuität:** Arbeiten und Wiederaufnahme unterstützen.
- **SDP-P09 – Anpassbarkeit:** Individuelle Bedürfnisse ohne Verlust der Verlässlichkeit berücksichtigen.
- **SDP-P10 – Menschliche Kontrolle:** Anpassungen bleiben unter Nutzerkontrolle.
- **SDP-P11 – Wissenschaftliche Überprüfbarkeit:** Entscheidungen nachvollziehbar untersuchen.
- **SDP-P12 – Unterstützende Interaktion:** Fehler vermeiden helfen, ohne unnötigen Druck aufzubauen.
- **SDP-P13 – Anpassung bei Beständigkeit:** Vertraute Orientierungspunkte und Bedienmuster nicht unnötig verändern.

Die Foundation ist eine Arbeitsfassung, keine Liste neuer normativer Pflichten. Änderungsbedarf begründen und in den Entscheidungsaufzeichnungen nachvollziehbar machen.

# 03 · Repository und Übergabe

## Vorhandene Dokumentation
Als Ausgangsmaterial existiert das Archiv **SASD-Screen-Design-Philosophy-0.1.zip** mit 18 Markdown-Dateien. Wenn es im neuen Chat nicht verfügbar ist, fordere es gezielt an oder lies die veröffentlichte Fassung, sofern vorhanden. Nutze das Archiv als zusammenhängenden Stand; prüfe Unterschiede zu separat bereitgestellten Dateien. Die Dokumentation ist eine inhaltliche Verdichtung, keine wortgetreue Chatabschrift.

- Einstieg und Version: README.md, README.de.md, PHILOSOPHY.de.md, TODO.de.md, CHANGELOG.md
- guidelines/SCREEN-DESIGN.de.md
- architecture/PRESENTATION-ARCHITECTURE.de.md
- decisions/FOUNDATION-DECISIONS.de.md
- research/RESEARCH-AGENDA.de.md, research/COMPLEXITY-AND-ACCEPTANCE.de.md, research/SOURCES.de.md
- subprojects/EYE-TRACKING.de.md, subprojects/VISUAL-ENVIRONMENT.de.md, subprojects/ADAPTIVE-INTERFACES.de.md
- ethics/RESEARCH-ETHICS.de.md
- templates/SCREEN-DESIGN-REVIEW.de.md, templates/EXPERIMENT.de.md, templates/LITERATURE.de.md

## GitHub-Status am 16.12.2026 (letzter bekannter Stand)
Das vorgesehene eigenständige Repository war über den GitHub-Zugang nicht erreichbar (404); ein Upload wurde nicht bestätigt. Prüfe zunächst, ob es inzwischen angelegt wurde. Nicht eigenmächtig in einem anderen Repository ablegen. Falls verfügbar, vorhandene Dateien und Branches prüfen und die vorbereitete Dokumentation ohne Verlust fremder Änderungen integrieren. Wenn nicht verfügbar, den Blocker benennen und die Arbeit lokal fortsetzen.
https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy

Im SASD Development Standard wurde PR #8 auf dem Branch docs/screen-design-philosophy-adoption erstellt. Fünf Dateien wurden ergänzt und zurückgelesen: README.md, QUICKSTART.md, templates/documents/PROJECT-BRIEF-TEMPLATE.md, docs/20-profiles/desktop/README.md und checklists/project-initiation/DESKTOP-PROFILE-ADOPTION-CHECKLIST.md. Der letzte bekannte PR-Status war offen, nicht gemergt; CI nicht verifiziert. Prüfe den tatsächlichen Stand, bevor du weitere Änderungen machst.
https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8

Die Hinweise sollen Desktopprojekte technologieunabhängig bei der Initialisierung und später bei wesentlichen UI-Änderungen an die SDP erinnern. Keine Änderung der Approved-Baseline und keine neuen Release-Gates. Die direkte Verlinkung auf eine verifizierte SDP-Fassung sowie technische Weitergabe in Prompt-Pakete und Projektgeneratoren sind offen. Bei einer späteren Prompt-Paket-Änderung Katalog/Hashes konsistent regenerieren und Desktop-/Nicht-Desktop-Routing testen. Eine dokumentierte Erinnerung ist noch keine nachgewiesene Automatisierung.

# 04 · Fokus für die nächste Iteration

## A. Orientierung und Navigation vertiefen
Erarbeite Gestaltungsempfehlungen, mit denen Anwender insbesondere unter Zeitdruck oder nach Unterbrechungen erkennen, wo sie sich befinden, was sie bearbeiten, ob es gespeichert ist und wie es weitergeht. Unterscheide fachliche Hierarchie (Breadcrumbs), tatsächlich durchlaufene Historie (Zurück), Hauptnavigation, Objekt- und Fenstertitel, Prozessfortschritt und Status. Breadcrumbs sind auch auf dem Desktop ein Kandidat, keine universelle Pflicht. Betrachte direkteinstieg über Suche, wechselnde Projekte, mehrere Fenster, parallele Aufgaben, aktive Filter und unsichtbare/ungespeicherte Zustände. Nächste Schritte sollen erkennbar sein, ohne unnötig eine starre Reihenfolge zu erzwingen. Kritische Aktionen müssen ihren Zielkontext und ihre Auswirkungen eindeutig zeigen.

## B. Komponentenreduktion und Komplexitätsverlagerung
Vergleiche dauerhaft sichtbare Bereiche mit Expander/Akkordeon, Registerkarten, Seitenpanel, Kontextmenü, modalem bzw. nichtmodalem Dialog und separatem Fenster. Begründe Auswahl anhand von Nutzungshäufigkeit, Wichtigkeit, räumlichem Vergleichsbedarf, Abhängigkeiten, Fehlerrisiko, Auffindbarkeit und Wiederaufnahme. Selten genutzt bedeutet nicht unwichtig. Berücksichtige Fokus, Tastatur, Screenreader, sichtbare Fehler in geschlossenen Bereichen und Layout bei kleinen Displays. Untersuche, ob Desktop-Akkordeons angenommen werden; die vermutete geringere Verbreitung gegenüber Webanwendungen ist zunächst unbestätigt.

Unsere Querschnittshypothese: Eine optisch ruhige Oberfläche kann lediglich Such-, Navigations- oder Konfigurationsaufwand verlagern. Bewerte deshalb die vermeidbare Gesamtbelastung und nicht nur die Zahl sichtbarer Elemente. Mehrere Fenster können parallele Arbeit erleichtern, aber auch Kontextverlust und Fensterchaos verursachen. Ordne notwendige Präsentationsarchitektur proportional ein: Navigation, Zustand, unabhängige Arbeitsbereiche, Konfliktschutz, Sitzungswiederherstellung; keine generischen Manager auf Vorrat.

## C. Eine kleine praktische Untersuchung planen
Wähle genau eine Gestaltungsfrage für einen ersten Vergleich, z. B. immer sichtbare Detailfelder versus Expander oder Navigation mit/ohne Breadcrumb. Beschreibe gleiche Aufgaben und Inhalte, Testvarianten, Zielgruppe, Ausgangslage und Reihenfolge. Beobachte Zielerreichung, Zeit, Fehler, Auffindbarkeit, Orientierungs- und Wiederaufnahmeaufwand sowie subjektive Akzeptanz und Gründe für Ablehnung. Berücksichtige Übungseffekte. Plane zunächst eine kleine explorative Untersuchung ohne Kamera und ohne große Forschungssoftware. Keine statistische Allgemeingültigkeit aus einem Selbsttest ableiten. Nutzerakzeptanz nicht mit Geschwindigkeit verwechseln. Lege Kriterien fest, bei denen eine bevorzugte Idee verworfen oder überarbeitet wird.

Nutze die bestehenden TODO-IDs, insbesondere SDP-001 bis SDP-005, SDP-010 bis SDP-014, SDP-024, SDP-026 und SDP-027. Prüfe ihre tatsächlichen Beschreibungen im Archiv; keine IDs umdeuten oder ohne Nachweis abhaken.

# 05 · Offene Arbeitsstränge bewahren

## Eigenständige Forschungsbereiche (nicht jetzt implementieren)
**Eye-Tracking / Usability Research Toolkit (URT):** anwendungsunabhängige, freiwillige Webcam-Blickmessung; eine oder zwei Kameras vergleichen. Kalibrierung, Blickgenauigkeit, Präzision, Drift, Brille, Kopfbewegung, Synchronisation, Betriebssystemgrenzen, Messunsicherheit und fehlende Daten untersuchen. Bei 60 cm Betrachtungsabstand entsprechen 1,4° rechnerisch rund 1,47 cm; dies ist keine eigene gemessene Genauigkeit. Zweite Kamera garantiert keine Verbesserung. Suchverhalten von Lesen, Nachdenken, Vergleichen und Unterbrechung unterscheiden. Blickdaten nicht als Beweis für Absichten, Emotionen oder Produktivität interpretieren. Kombination mit freiwilligen Aufgabenereignissen, Zeiten, Fehlern und Rückmeldungen prüfen; Heatmaps nur mit Kontext und Unsicherheit. URT-IDs bewahren.

**Farblehre und visuelle Umgebung (VIS):** Beleuchtungsstärke, Leuchtdichte, rechnerischen und wahrgenommenen Kontrast, Reflexionen und Farbwirkung unterscheiden. Monitor und Kamera können gleichzeitig verstellt werden; automatische Belichtung, Verstärkung und Weißabgleich verfälschen Messwerte. Meine eigene Kalibrierungsidee soll erst im gesonderten Chat ausgearbeitet werden. Umgebungslichtsensor bevorzugen, wenn geeignet. Kurze periodische Webcam-Aktivierung nach separater ausdrücklicher, widerrufbarer Freigabe ist eine zu prüfende Option: Messfenster, Stabilisierung, Zeitlimit, sichtbare Aktivität, sofortige Freigabe bei Fehlern und Kamera-Konflikten. Keine Speicherung/Übertragung von Bildern, kein Audio, keine Gesichtsauswertung; nicht am gesperrten Rechner messen. OS-/Browserfreigaben respektieren.

**Adaptive und selbstlernende Oberflächen (AUI):** Zeit/Datum, Wetter, tatsächlich gemessenes Licht, Geräte-, Aufgaben- und Nutzungskontext getrennt behandeln. Wetter ist kein verlässliches Maß für Raumlicht. Jede Anpassung separat aktivierbar, deaktivierbar und individuell konfigurierbar machen; feste manuelle Vorgaben, Vorschau, Reset, barrierefreie Fallbacks und Betriebssystempräferenzen berücksichtigen. Keine Standortfreigabe erzwingen. Stabile Positionen der Bedienelemente erhalten; dezente Hervorhebung oder Größenänderung innerhalb fester Bereiche untersuchen, ohne Nachbarelemente zu verschieben. Lernende Vorschläge erklärbar, ablehnbar und reversibel; keine ungefragte Umordnung. Stable Core – Adaptive Workspace ist ein Arbeitsmodell, nicht validiert. Regelbasierte Anpassung und selbstlernende Verfahren separat betrachten; auch Marketing nur mit belegbarem Nutzen.

## Weitere spätere Vertiefungen
Eingabeergonomie (Pflichtfeldkennzeichnung, passend getimte rote/grüne Rückmeldung, neutrale Startzustände, nicht nur Farbe), prägnante Tooltips, nachvollziehbare Vorschlagswerte, Tastaturkürzel, alternative Bedienwege, Barrierefreiheit, mehrschichtige Expertenansichten, Informationsskalierbarkeit durch Favoriten/Filter/Suche/Archiv und Langzeitproduktivität. Als eigene Arbeitspakete erhalten, nicht nebenbei vollständig lösen.

# 06 · Wissenschaft, Ethik und Abnahmekriterien

## Forschung und Wissensverwaltung
Nutze ISO 9241 (insbesondere Teile 11, 110, 115), Accessibility-Richtlinien und wissenschaftliche HCI-/Ergonomieforschung als Ausgangspunkte. Suche bei der Vertiefung gezielt auch aktuelle Primärstudien, systematische Übersichten und ältere robuste Befunde, etwa aus ACM CHI, IUI und Human Factors. Prüfe Veröffentlichung, Methodik, Stichprobe, Messunsicherheit, Reproduzierbarkeit und Übertragbarkeit. Volltexte nur als gelesen bezeichnen, wenn tatsächlich verfügbar. Trenne Normanforderung, empirischen Befund, SASD-Ableitung, Hypothese und Gestaltungsempfehlung. Keine angeblich wissenschaftlich bestätigten Vorteile ohne Evidenz. Quellen mit Autor, Jahr, DOI/URL, Ergebnis, Grenzen und Relevanz erfassen. Quellenregister und Vorlagen weiterverwenden; zunächst genügt Markdown, später Wissensverwaltung über Workbench/Research Notebook oder einen Forschungsradar erwägen. Kein neues großes System voraussetzen.

## Forschungsethik
**Wir untersuchen die Qualität der Benutzeroberfläche, nicht die Qualität des Benutzers.** Forschung mit Personen erst nach angemessener Prüfung von Freiwilligkeit, informierter und widerrufbarer Teilnahme, Zweckbindung, sichtbarer Aktivität, Datenminimierung, lokaler Verarbeitung, Schutz von Dritten, Speicherfristen, Löschung und Abbruchkriterien. Keine heimliche Überwachung oder personenbezogene Leistungsbewertung. Eye-Tracking und Lichtmessung haben getrennte Freigaben. Der SASD Ethics Standard ist noch keine verlässlich implementierte Kontrollinstanz. Sachlich dokumentieren: Es besteht derzeit keine unabhängige externe Kontrolle; Selbstprüfung und gegebenenfalls externe Rückmeldungen ersetzen keine unabhängige Prüfung und belegen keine rechtliche Konformität. Bei unvertretbaren oder ungeklärten Risiken nicht experimentieren.

## Erwartete Ergebnisse des nächsten Arbeitsabschnitts
- Bestandsaufnahme mit überprüftem GitHub- und Dokumentenstatus, Widersprüchen und offenen Blockern.
- Konkrete erweiterte Guidelines zu Navigation, Orientierung, Handlungsführung und Komponentenreduktion, mit Beispielen, Gegenbeispielen und Auswahlkriterien; keine unvalidierten Regeln als Pflicht ausgeben.
- Kompakter erweiterter Screen Design Review und ein kleiner, reproduzierbarer Vergleichsversuch mit klarer Fragestellung und Akzeptanzkriterien.
- Aktualisierte TODO-Liste mit stabilen IDs, Forschungs- und Entscheidungsdokumentation, CHANGELOG und passenden Querverweisen. Bestehende Inhalte nicht stillschweigend entfernen; erledigt nur mit nachvollziehbarem Ergebnis.
- Bei verfügbarem Repository: Änderungen versioniert ablegen, bevorzugt in einem überprüfbaren Branch/PR, Dateien zurücklesen, Links prüfen und tatsächlichen CI-/Merge-Status nennen. Keine Freigabe behaupten, die nicht erfolgt ist. Bei fehlendem Zugang Markdown-Paket zum Download liefern.

Dokumentiere ausführlich, aber arbeite in kleinen Iterationen. Die bisherige Sprachstrategie war eine englische README mit deutschen Arbeitsdokumenten; vollständige englische Fassungen stehen aus. Berücksichtige die SASD-Präferenz für Englisch mit vollständiger deutscher Parallelfassung, ohne die nächste kleine Iteration von einer Gesamtübersetzung abhängig zu machen. Nenne zum Abschluss Entscheidungen, die noch meine Zustimmung brauchen, sowie die sinnvollste nächste einzelne Aufgabe.
