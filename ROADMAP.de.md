# SASD Human Interface Standard (SHIS) — Roadmap

[English](ROADMAP.md)

**Planungsfassung:** 0.1 · 2026-12-18  
**Foundation:** 0.1 — Philosophical Foundation (Arbeitsfassung)  
**Status:** Vorschlag zur Prüfung; keine Releasefreigabe, Implementierungspflicht, feste Frist oder normative Produktanforderung  
**Ausgangsstand:** [main, 3ce8db7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/3ce8db7ee9e3708a004e35afddead0fe7522c958)

> **Wir wollen die Komplexität beherrschbar machen, nicht die Leistungsfähigkeit reduzieren.**

## 1. Zweck und langfristiges Ziel

SHIS entwickelt den eigenständigen Ansatz der SASD Screen Design Philosophy (SDP) zur visuellen Mensch-Maschine-Schnittstelle zu einem Standardprojekt für Mensch-Computer-Interaktion weiter. Die dokumentierte bisherige Abgrenzung bleibt erhalten; zusätzliche Profile sind Vorschläge. Ihr Ziel ist, leistungsfähige Software für Menschen mit unterschiedlichen Fähigkeiten, Erfahrungen, Aufgaben, Arbeitsbedingungen und situativen Bedürfnissen schnell erlernbar, sicher beherrschbar und langfristig gut nutzbar zu machen. Die Software soll dem Denken und der Arbeitsweise des Benutzers folgen, statt ihm die Architektur der Anwendung als Arbeitsweise aufzuzwingen.

Die Roadmap überführt die vorhandene [Foundation](PHILOSOPHY.de.md), die [Entscheidungen](decisions/FOUNDATION-DECISIONS.de.md), [Guidelines](guidelines/SCREEN-DESIGN.de.md), die [Forschungsagenda](research/RESEARCH-AGENDA.de.md) und die [TODO-Liste](TODO.de.md) in eine praktikable Entwicklungsrichtung. Sie ersetzt diese Dokumente nicht. Sie macht Abhängigkeiten, konkrete Ergebnisse, Kriterien für deren Bewertung und Gründe für die Zurückstellung von Themen sichtbar. Sie ist bewusst weder ein Katalog obligatorischer Bedienelemente noch ein Plan zur Umsetzung jeder Idee.

Die übergeordneten Fragen bleiben:

- Hilft die Oberfläche dem Anwender, sich auf die eigentliche Aufgabe statt auf die Bedienung der Software zu konzentrieren?
- Erkennt der Anwender mit geringem geistigem Aufwand, wo er sich befindet, woran er arbeitet, in welchem Zustand seine Arbeit ist und wie es weitergeht?
- Kann der Anwender wichtige Funktionen finden und nutzen, auch wenn sie nicht ständig sichtbar sind?
- Können Leistungsfähigkeit und Informationsbestand wachsen, ohne dass die wahrgenommene Komplexität im gleichen Maße wächst?
- Senkt eine Änderung die vermeidbare Gesamtbelastung, oder verlagert sie diese in Suche, Navigation, Konfiguration, Fensterwechsel, erneutes Lernen oder Unsicherheit?
- Wird die Änderung angenommen, ist sie zugänglich, vorhersehbar und gegebenenfalls reversibel?
- Welche Evidenz stützt eine Änderung, und welche Evidenz würde uns veranlassen, sie zurückzunehmen?

Corporate Identity, Corporate Design und visuelle Modetrends sind nicht der Kern von SHIS. Klickzahlen und Mauswege sind nützliche ergänzende Beobachtungen, keine isolierten Optimierungsziele. Dashboards sind erwünscht, wenn sie einen hilfreichen Einstieg und Überblick bieten. PIMS und andere SASD-Anwendungen bleiben hier Beispiele, keine Implementierungsaufträge.

## 2. Aktueller Ausgangsstand und laufende getrennte Arbeiten

| Thema | Überprüfter Stand zum Planungszeitpunkt | Konsequenz |
|---|---|---|
| Foundation 0.1 | Dreizehn Grundsätze, erste Guidelines, Review und Arbeitsdokumente bereits nutzbar | Auf dem vorhandenen Text aufbauen; Grundlagendiskussion nicht neu beginnen |
| Repository | Eigenständiges öffentliches Repository mit zweisprachiger Dokumentation, verifizierter Übernahme und bestehender MIT-Lizenz | Englische .md- und vollständige deutsche .de.md-Dateien gemeinsam pflegen |
| Backlog | 74 ursprüngliche offene Aufgaben: SDP 29, URT 16, VIS 9, AUI 10, RES 10 | IDs und genaue Aufgabenbeschreibung bleiben in TODO maßgeblich; keine Aufgabe durch Planung abschließen |
| Forschung | 22 ursprüngliche Quellen-IDs, neun Querschnittshypothesen, Forschungsbriefe und Vorlagen | Erste Rechercheansätze, keine systematische Literaturauswertung oder empirische Validierung |
| Arbeiten an 0.2 | [Navigation und Expander-Protokoll](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/1) in [0a666a7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/0a666a73af3dd11d23fe71a95f2c7531482c1e3d) gemergt. Die [Roadmap](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/2) ging unmittelbar voraus | Lokaler Mustereditor und [technischer Probelauf](research/DESKTOP-EXPANDER-PILOT.de.md#technischer-probelauf--2026-12-18) liegen vor. Manueller Browserdurchgang und Ergebnisse mit Teilnehmenden stehen aus |
| Development Standard | [PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) offen und ungemergt, kanonische zweisprachige Foundation auf dessen Feature-Branch verlinkt | Nur informativer Hinweis. [Quality Gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) fehlgeschlagen; [TaskHost-Referenzbaseline](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) bestanden im geprüften Stand. In diesem Projekt beheben und verifizieren; Generator-Integration nicht nachgewiesen |
| Forschungsethik | Vorläufige Selbstverpflichtung; keine unabhängige externe Kontrolle | Jeden Versuch vor Beginn prüfen; keine externe Freigabe oder rechtliche Konformität behaupten |

Die Planungsausgabe hält ihren ursprünglichen Ausgangspunkt in der Kopfzeile fest. Die Übersicht enthält den abgeglichenen Arbeitsstand nach beiden Merges.

## 3. Planungsmodell

### 3.1 Drei zusammenarbeitende Arbeitsebenen

1. **Grundsätze und praktische Gestaltung:** unmittelbar nutzbare Empfehlungen, Entscheidungshilfen und Review-Routinen. Hauptarbeitsstrang; unabhängig von spezieller Forschungshardware.
2. **Forschung und Evidenz:** kritische Auswertung von Normen und Studien, kleine Vergleichsuntersuchungen, längerfristige Beobachtungen, Ethikleitplanken, Wissensverwaltung und eigenständige Forschungssubprojekte. Wo sinnvoll parallel beginnen; Erkenntnisse fließen in die praktische Ebene zurück.
3. **Produkt- und Architekturtransfer:** angemessene Anwendung in einem geeigneten Produktentwicklungszyklus, optionale wiederverwendbare Toolkit-Patterns und informative Hinweise im Development Standard. Konkrete Änderungen, Implementierungsverantwortung und Releasefreigabe verbleiben im übernehmenden Projekt.

Ein Thema kann mehrere Ebenen betreffen. Architektur und Barrierefreiheit sollen früh berücksichtigt und nicht bis zu ihrem eigenen Meilenstein aufgeschoben werden. Jede Iteration sollte eine klar begrenzte Fragestellung auswählen, auch bei vielen zukünftigen Roadmap-Themen.

### 3.2 Priorität und Status

- **Jetzt:** Ausgangsstand bewahren, Roadmap abstimmen und Review der vorgeschlagenen 0.2-Inhalte abschließen. Den bestehenden hilfreichen Review freiwillig anwenden.
- **Als Nächstes:** Orientierung verbessern, danach Informations- und Interaktionsbelastung, Eingabeunterstützung und angemessene Architektur entsprechend realer Probleme bearbeiten.
- **Parallel:** Evidenz, Ethik, Barrierefreiheit und leichtgewichtige Wissensverwaltung in einem dem verfügbaren Ressourcenrahmen entsprechenden Umfang.
- **Bedingt/später:** Messwerkzeuge, Umweltanpassung und selbstlernende UI nur nach ausdrücklicher gesonderter Entscheidung sowie einschlägiger Machbarkeits-, Sicherheits- und Nutzenprüfung.
- **Zurückgestellt/verworfen:** Grund und mögliche Voraussetzungen für eine erneute Betrachtung festhalten. Das Verwerfen eines Patterns ist ein gültiges Ergebnis.

Die vorhandenen Abschlussregeln der TODO-Liste verwenden. Für die Meilensteinplanung zwischen *vorgeschlagen*, *in Bearbeitung*, *reviewfähig*, *im angegebenen Kontext beobachtet/getestet*, *zurückgestellt*, *verworfen* und *mit Nachweis abgeschlossen* unterscheiden. Ein Versionslabel oder fertiggestellte Dokumentation ist kein Beweis für Usability. Kein verbindlicher Zeitplan, keine Personalschätzung, keine künstliche Frist, keine Festlegung auf ein Toolkit und keine Erwartung, dass jede explorative Aufgabe in Software mündet.

### 3.3 Meilensteine und Versionen

Die folgenden Bezeichnungen sind ein Vorschlag zur Konkretisierung der früheren Themenfolge. Sie sind keine unumstößlichen Release-Nummern. Frühere getrennte Ideen für Guidelines-, Review- und Vergleichsuntersuchungs-Releases können kombiniert oder unterteilt werden, denn jede Iteration sollte nützliche Empfehlungen, einen Prüfweg und einen angemessenen Evidenzplan liefern. Kritische Rückmeldungen vor Festlegung der Versionsgrenzen berücksichtigen.

| Meilenstein | Vorgeschlagene Version/Thema | Geplantes Ergebnis | Reihenfolge |
|---|---|---|---|
| RM-00 | 0.1 — Foundation und Planung | Nutzbare Grundlage, Roadmap und nachvollziehbare Überprüfung | Foundation besteht; Roadmap zur Prüfung |
| RM-02 | 0.2 — Navigation, Orientierung und Komponentenreduktion | Praktische Entscheidungshilfen, erweiterter Review, kleiner Vergleich ohne Kamera | Unmittelbar |
| RM-03 | 0.3 — Dashboards, Informationsskalierbarkeit und Expertenansichten | Hilfreicher Einstieg/Überblick, auffindbare Funktionen, skalierbare Information | Baut auf Orientierung auf; dringende Probleme vorziehbar |
| RM-04 | 0.4 — Eingabeergonomie und inklusive Interaktion | Unterstützende Validierung, prägnante Hilfe, alternative Bedienwege | Überlappung mit früheren Meilensteinen möglich |
| RM-05 | 0.5 — Präsentationsarchitektur und Kontinuität | Angemessene Architekturentscheidungen, sicherer Arbeitskontext und Wiederaufnahme | Früh berücksichtigen; eigene Vertiefung hier |
| RM-06 | 0.6 — Forschungsgrundlage und Validierung | Evidenzregister, wiederholbare Reviews, Akzeptanz und Langzeitbeobachtung | Beginnt jetzt, wird hier konsolidiert; keine Voraussetzung für Grundnutzung |
| RM-07 | 0.7 — Konfigurierbare Arbeitsbereiche und individuelle Bedürfnisse | Stabiler Standard und benutzergesteuerte Varianten | Nur bei gerechtfertigtem Produktbedarf |
| RM-08 | 0.8 — Adaptive Oberflächen und Forschungsintegration | Evidenzgestützte, getrennt kontrollierbare Anpassungskandidaten | Bedingt; eigenständige Forschungsinstrumente nicht obligatorisch |
| RM-09 | 0.9 — Konsolidierung und Produkttransfer | Wiederverwendbare Patterns, projektübergreifende Evidenz und Integrationsvorschläge | Nach ausreichenden ausgewählten Ergebnissen |
| RM-10 | 1.0 — Entscheidung über reife Philosophie | Geprüfte, kohärente Grundlage mit bekannten Grenzen und Pflegeprozess | Reifeentscheidung, keine Frist oder Zertifizierung |

Die Forschungsstränge URT, VIS und AUI haben eigene Entscheidungsetappen, keine synchronisierten Software-Releases. Eine nutzbare SHIS 1.0 darf nicht von kamerabasierter Messung oder erfolgreichem selbstlernendem Verhalten abhängen. Der vorgeschlagene Meilenstein 0.8 kann sich auf dokumentierte Forschungsergebnisse oder bewusst zurückgestellte Funktionen beschränken.

## 4. Hauptmeilensteine im Detail

### RM-00 — Foundation und Planung (0.1)

**Zweck:** die vereinbarte Ausrichtung bewahren und die weitere Arbeit nachvollziehbar machen.

- Die ursprünglichen dreizehn Grundsätze gemeinsam mit dem Projektinhaber prüfen; IDs erhalten und begründete Änderungen dokumentieren statt sie stillschweigend umzuschreiben.
- Den vorhandenen freiwilligen Review und die ersten Patterns bereits nutzen, ohne auf die gesamte Roadmap zu warten.
- Das etablierte eigenständige Repository und die zweisprachige Konvention berücksichtigen. Die verbleibende informative Desktop-Verknüpfung im Development Standard in dessen eigenem Review einschließlich fehlgeschlagener Qualitätsprüfung abschließen; Approved-Baseline und Releaseanforderungen nicht ändern.
- Vorgeschlagene Reihenfolge abstimmen oder revidieren; Foundation, Roadmap, Backlog, Forschungsbriefe und produktspezifische Anforderungen unterscheiden.

**Ergebnisse:** geprüfte Roadmap; datierter Ausgangs- und Entscheidungsstand; unversehrter Backlog; Repository-Verknüpfungen.

**Prüfkriterium:** Foundation und offene Fragen bleiben nachvollziehbar; Prioritäten sind verständlich; keine falsche Behauptung von Validierung, externer Kontrolle oder abgeschlossener Automatisierung. Ungeklärte Repository-Integrationsaspekte bleiben offen.

### RM-02 — Navigation, Orientierung und Komponentenreduktion (0.2)

**Zweck:** Ort, Arbeitsgegenstand, Zustand und nächste sinnvolle Schritte erkennbar machen, insbesondere unter Zeitdruck oder nach Unterbrechungen. Sichtbare Belastung reduzieren, ohne kritische Funktionen zu verstecken.

1. Fachliche Hierarchie (Breadcrumbs, wo sinnvoll auch Desktop), tatsächlichen Navigationsverlauf (Zurück), Hauptnavigation, Objekt-/Projekt-/Fenstertitel, Prozessfortschritt, Speicher-/Dirty-State und nächste Aktionen unterscheiden.
2. Beispiele für Direkteinstieg über Suche, zwei ähnlich benannte Objekte in verschiedenen Projekten, aktive Filter, überlappende Kontexte, unterbrochene Arbeit, ungespeicherte Entwürfe und kritische Aktionen mit eindeutigem Ziel und Folgen definieren. Bei nichtlinearen Aufgaben keine starre Reihenfolge vorschreiben.
3. Dauerhaft sichtbare Bereiche, Expander/Akkordeons, Tabs, Seitenpanels, Kontextmenüs, modale/nichtmodale Dialoge und separate Fenster vergleichen. Auswahl anhand Wichtigkeit und Häufigkeit, Vergleichsbedarf, Abhängigkeiten, Fehlerrisiko, Auffindbarkeit, Fokus, Platz und Wiederaufnahme begründen. Seltenheit allein rechtfertigt kein Verbergen wichtiger Funktionen.
4. Tastatur/Fokus, für Screenreader erkennbare Zustände, sichtbare Fehler in geschlossenen Bereichen, kontextbezogene Verweise zum betroffenen Eingabefeld und kleine Displays berücksichtigen. Gleiche Funktionalität in Vergleichsvarianten erhalten.
5. Platzierung neuer KI-generierter UI-Komponenten nach fachlichem Zweck statt standardmäßig auf dem Dashboard definieren. Bestehende gute Bedienmuster berücksichtigen und Notwendigkeit neuer dauerhaft sichtbarer Elemente begründen.
6. Der integrierte [Versuchsplan](research/DESKTOP-EXPANDER-PILOT.de.md) verwendet denselben fiktiven Datensatzeditor mit dauerhaft sichtbaren oder anfänglich geschlossenen Lieferdetails. Die Versuchsgrenzen bleiben vorläufig. Der alternative Breadcrumb-Vergleich bleibt ein späteres Arbeitspaket.

**Ergebnisse:** versionierte erweiterte Guidelines, praktische Auswahlmatrix für Patterns, kurzer erweiterter Review, ein exploratives Protokoll mit synthetischen Daten; nach Freigabe ein lokales minimales Mock-up und dokumentierter Probelauf; später optionaler Vergleich und Gestaltungsempfehlung oder Überarbeitung/Negativergebnis.

**Evidenz/Review:** korrekte Aufgabenerfüllung, Auffindbarkeit, Fehlerbehebung, Wiederaufnahme, Navigationsaufwand, Zeit sowie subjektive Belastung und Präferenz getrennt erheben; keine Kamera nötig. Selbstprobelauf prüft den Aufbau, nicht die allgemeine Wirksamkeit. Eine Untersuchung mit Teilnehmenden setzt Ethikprüfung, freiwillige informierte Einwilligung, Zugänglichkeit und abgestimmte Methode voraus.

**Abschlussgrenze:** Eine nützliche Arbeitsfassung kann nach Freigabe durch den Projektinhaber mit ausdrücklich noch ausstehender Evidenz veröffentlicht werden. Akkordeons nicht als universell überlegen bezeichnen und Akzeptanz- oder Validierungsaufgaben nicht ohne Ergebnisse abschließen. Dieser Meilenstein gibt weder PIMS-Änderungen noch den Bau einer Forschungsplattform frei.

### RM-03 — Dashboards, Informationsskalierbarkeit und Expertenansichten (0.3)

**Zweck:** Dashboards als begrüßende Übersicht statt als überladenen Allzweckarbeitsplatz bewahren; wachsenden Daten- und Funktionsumfang bei erhaltener Orientierung ermöglichen.

- Dashboard-Zweck produktspezifisch bestimmen: Zustandsübersicht, Prioritäten, aktuelle Arbeit, letzte Aktivitäten und nächste sinnvolle Aktionen; Einstieg, Workspace, Liste/Explorer, Editor, Inspector, Einstellungen, Monitoring und Bericht unterscheiden. Bei kleinen Werkzeugen mit Einzelzweck Direkteinstieg oder Wiederaufnahme erwägen statt Dashboard zu erzwingen.
- Zusammenfassungen, Detailzugriff, relevante Zahlen und Warnungen gezielt einsetzen. Redundante Widgets, dauerhafte Einstellungen/Editoren und irreführende leere oder abgeschnittene Zustände vermeiden. Keine universelle Kachelzahl festlegen.
- Produktabhängige Anforderungen an Suche, Filter, Favoriten, letzte/aktive Objekte, Archiv, Sortierung/Gruppierung, gespeicherte Ansichten und sichtbare aktive Einschränkungen/Trefferzahlen untersuchen; Zugriff auf ausgeschlossene Daten und Reset erhalten. Archivierung ist keine Löschung. Wichtigkeit ist nicht mit Aktualität oder Häufigkeit gleichzusetzen.
- Informationstiefe, Dichte, Führung, fachliche Rolle und Expertise getrennt untersuchen. Guided, Standard, Advanced, Expert, Diagnostic als mögliche Ebenen oder aufgabenbezogene Ansichten erkunden, nicht als Pflichtauswahl oder Berechtigungshierarchie. Standard muss ohne Konfiguration nützlich sein. Wechselzustand und Folgen müssen vorhersehbar und reversibel bleiben; keine Warnungen oder bedeutenden Funktionen verstecken.
- Wo zutreffend Desktop-, Web- und Mobilkontexte vergleichen: Menüs, Baumnavigation, Kontextmenüs, Docking, Panels, responsive Anordnung und kleine Bildschirme; Verbreitung oder Nutzen eines Patterns nicht ohne Daten unterstellen.

**Arbeitsstand:** [Dashboard und Filter](guidelines/DASHBOARD-SCOPE.de.md) sowie [aufgabenbezogene Ansichten](guidelines/TASK-VIEWS.de.md) sind mit synthetischen Prüffällen beschrieben. Der Ansichtswechsel berücksichtigt Entwurf, Fokus, Berechtigungen und getrennte Tabs. Die [fünf Fälle für Aufgabenansichten](guidelines/TASK-VIEWS.de.md#technischer-probelauf--2026-12-18) bestanden im Browserprototyp. Auch die [sechs Schritte für Dashboard und Filter](guidelines/DASHBOARD-SCOPE.de.md#technischer-probelauf--2026-12-18) bestanden im Browserprototyp. Gesprochene Screenreader-Ansagen, praktische Produktprüfungen und mögliche Vergleiche stehen aus.

**Ergebnisse:** Gestaltungshilfe für Dashboard und Informationsskalierung, mögliche Darstellungsprofile, beispielhafte Gegenmuster, Zugänglichkeits-/Auffindbarkeitsreview und kleiner Vergleich bei begründetem Bedarf.

**Prüfkriterium:** häufige Arbeit erkennbar, seltene Aufgaben weiterhin erreichbar, sichtbarer Ausschnitt/Kontext klar, vertraute Ansicht auffindbar und wiederherstellbar. H-C03 und H-C05 soweit machbar untersuchen. Evidenz eines Projekts gilt in dessen Daten-, Rollen- und Aufgabenkontext.

### RM-04 — Eingabeergonomie und inklusive Interaktion (0.4)

**Zweck:** Fehlervermeidung und Bedienung unterstützen, ohne unnötigen Alarm, Mehrdeutigkeit automatisierter Vorschläge oder Zugangsbarrieren zu erzeugen.

- Zeitpunkt der Validierung untersuchen; neutrale Pflichtfeldkennzeichnung vor Eingabe, sinnvolle unvollständige versus ungültige Zustände, Korrekturhinweise und angemessen sichtbare Speicher-/Validitätszustände. Prüfen, ob rote/grüne Rahmen Sicherheit vermitteln oder visuelle Belastung erzeugen. Nie ausschließlich auf Farbe setzen; syntaktisch valider Wert kann fachlich falsch sein.
- Positive Rückmeldung, Fehlerzusammenfassung, Weg zur betroffenen Eingabe (auch in verdeckten/geschlossenen Abschnitten), Erhalt eingegebener Daten und Fehlerbehebung betrachten. Rückmeldung kritischer Aktionen muss verständlich sein.
- Tooltips prägnant und hilfreich gestalten (Zweck, Wirkung, Voraussetzung), ohne wesentliche Informationen ausschließlich beim Maus-Hover zu verstecken. Zugängliche Alternativen anbieten.
- Defaults, Vorschläge, Autovervollständigung, Vorbelegung und Vorlagen untersuchen. Vorgeschlagene von bestätigten Daten unterscheiden; Herkunft und Folgen erklären; endgültige Entscheidung beim Anwender belassen.
- Tastaturkürzel, Fokusreihenfolge, alternative Bedienwege und auffindbare Befehle sinnvoll unterstützen. Keine automatische Umbelegung etablierter Kürzel.
- Barrierefreiheit und individuelle Bedürfnisse als Querschnitt: visuelle, motorische und kognitive Anforderungen, Kontrast, lesbare Schrift, Zielgrößen, OS-Einstellungen und assistive Technik, Tastatur sowie nichtfarbliche Signale. Keine Diagnose voraussetzen und Rot-Grün-Schwäche nicht als einzigen Fall betrachten.

**Arbeitsstand:** [Eingabevalidierung](guidelines/INPUT-VALIDATION.de.md) mit Musterformular und Browserprüfung ausgearbeitet. Zugängliche Hilfe und die ausdrückliche Übernahme eines Vorschlagswerts sind im selben Formular geprüft. Schaltfläche und Kürzel zum Speichern verwenden denselben geprüften Ablauf. Vergleichsbefunde und Prüfungen mit assistiver Technik stehen aus.

**Ergebnisse:** Guideline für unterstützende Eingaben, Beispiele für Rückmeldungs-/Validierungszustände, Review alternativer Bedienwege, Beispielaufgaben und begrenzter Vergleich eines Interaktionsdetails.

**Prüfkriterium:** keine vermeidbaren kritischen Fehler oder Zugangsbarrieren im untersuchten Kontext; Abschluss und Fehlerbehebung geprüft; Belastung, Vertrauen und Präferenz nicht aus Geschwindigkeit abgeleitet. H-C06-Ergebnisse und verbleibende Barrierefreiheitsgrenzen festhalten. Barrierefreiheit ist ab 0.2 Arbeitsbedingung, kein bis zu diesem Meilenstein aufgeschobenes Feature.

### RM-05 — Präsentationsarchitektur und Kontinuität (0.5)

**Zweck:** sicherstellen, dass die technische Präsentationsarchitektur die Aufgabe unterstützt, statt den Workflow vorzugeben; späteren Umbau und vorsorglich überdimensionierte Infrastruktur vermeiden.

- Single Window, SDI, MDI, Tabs, mehrere/separate Fenster, modale und nichtmodale Dialoge, Docking und hybride Ansätze anhand vorhandenen [Architekturbriefs](architecture/PRESENTATION-ARCHITECTURE.de.md) untersuchen. Parallele Arbeitsabläufe, direkte visuelle Vergleiche, Fokus, Ressourcen-/Lebenszyklusmanagement, Kontextverlust und Monitorwechsel vergleichen.
- Fachliche Use Cases, Datenintegrität und Autorisierung von Präsentationshost, Navigationsverlauf, Ansichts-/Bearbeitungszustand und Präferenzen trennen. Darstellungsmodus ist niemals Berechtigungsentscheidung. Ein Befehl kann mehrere geeignete Zugangswege besitzen.
- Explizite Kontexte, Konfliktbehandlung versionierter Daten, Entwurfs- und Dirty-State-Verwaltung, Schutz ungespeicherter Änderungen, Aktualisierungsregeln, Sitzungswiederherstellung und Recovery planen. Entwürfe nicht unbemerkt überschreiben oder veraltete Arbeit blind wiederherstellen.
- Nutzen des vorhandenen Proportionalitätsmodells P1–P5 prüfen: einfaches Werkzeug bis konfigurierbarer Workspace, keine Qualitätsrangfolge oder Pflicht zum Bau eines universellen Fenstermanagers.
- Fehlerpfade und Regressionen untersuchen: falscher aktiver Kontext, gleichzeitige Bearbeitung, geschlossene oder ungültige Fensterpositionen, verschiedene Monitore, veraltete Präferenzen, Neustart, Layout-/Versionswechsel und Fallback.

**Arbeitsstand:** [Entwurfserhalt beim Ansichtswechsel](architecture/WORK-CONTINUITY.de.md) mit Zustandsgrenzen und vier Prüffällen ausgearbeitet. Revisionskonflikte wurden im Browserprototyp geprüft. Entwurfswiederherstellung nach Browserneustart wurde ebenfalls geprüft. Fensterwiederherstellung nach Monitor- oder Layoutwechsel ist simuliert und browsergetestet. Nativer Fensterlebenszyklus und Produkttransfer sind offen.

**Ergebnisse:** Architekturentscheidungshilfe, bei Nutzen UML-/Modulverantwortungsskizzen, Risiko- und Testmatrix, Beispiel-Use-Cases ohne werkzeugspezifische Vorgaben. Endgültige Architekturentscheidungen bei separater Freigabe im betreffenden Produkt treffen.

**Prüfkriterium:** eindeutiger Kontext, sicherer Speicher-/Entwurfszustand, angemessener Fensterlebenszyklus und Wiederherstellung; fachliche Integrität und Zugriffsgrenzen sind unabhängig vom Aussehen. H-C04 und H-C08 in relevanten Workflows untersuchen und Zielkonflikte festhalten.

### RM-06 — Forschungsgrundlage, Akzeptanz und Validierung (0.6)

**Zweck:** eine nachvollziehbare wissenschaftliche und praktische Grundlage etablieren, ohne frühe Nutzbarkeit aufzugeben.

- [Forschungsagenda](research/RESEARCH-AGENDA.de.md) und [Quellenregister](research/SOURCES.de.md) systematisch bearbeiten. ISO 9241 (insb. Teile 11, 110 und 115, unter Vorbehalt geprüfter Titel, Ausgabe und Zugang), Accessibility-Richtlinien und neuere/ältere HCI-/Ergonomiestudien einschließlich Primärstudien und systematischer Reviews auswerten. Quellentyp, tatsächlichen Volltextzugang, Methodik, Stichprobe, Kontext, Effekt, Unsicherheit, Grenzen und Übertragbarkeit unterscheiden. Technische Dokumentation nicht als ergonomische Evidenz behandeln.
- Quellenmetadaten, normative Anforderungen, berichtete Ergebnisse, SASD-Interpretationen, konkurrierende Hypothesen, Empfehlungen und Grenzen trennen. Mit [Literaturvorlage](templates/LITERATURE.de.md) zunächst Markdown-Wissensbasis aufbauen; Forschungsradar und spätere Workbench-/Research-Notebook-Integration nur bei erkennbarem Nutzen erwägen.
- Praktische Vergleichs- und Beobachtungsmethoden anhand [Experimentvorlage](templates/EXPERIMENT.de.md) entwickeln. Je kleinen Versuch eine Frage untersuchen. Aufgaben, Funktionalität und Daten vergleichbar halten; Nutzervertrautheit, Gerät und Konfiguration dokumentieren. Reihenfolge-, Übungs- und Ermüdungseffekte verringern; fehlende Daten/Hilfen, Messgrenzen und Negativergebnisse beschreiben.
- Erlernbarkeit beim ersten Kontakt, Beherrschung, Wiedererkennung nach Pause/Versionswechsel, nachhaltige Usability bei Daten- und Funktionswachstum, Unterbrechungen und Wiederaufnahme untersuchen. Abschluss, Korrektheit, Zeit, Fehler/Behebung, Auffindbarkeit, Wechsel, Konfigurationsaufwand und Belastung erfassen; subjektives Vertrauen, Akzeptanz, Kontrollgefühl und Ablehnungsgründe unabhängig ermitteln. Keine geistigen Zustände aus Blickdaten ableiten.
- Prüfen, ob Forschungsmethoden selbst Belastung erzeugen oder Verhalten beeinflussen. Unnötige Stressversuche vermeiden; wo möglich kontrollierte synthetische Aufgaben verwenden. Unabhängige Rückmeldung insbesondere bei erhöhten Risiken erwägen.
- Kleinen wiederholbaren Review und Evidenzmatrix pro ausgewählter Guideline entwickeln. Empfehlung kann vorläufig bleiben, auf Kontext beschränkt, überarbeitet oder verworfen werden. Keine universelle Wirksamkeit aus individuellem Selbsttest oder kleiner explorativer Stichprobe ableiten.

**Arbeitsstand:** [Evidenzregister und VAL-01](research/VALIDATION-EVIDENCE.de.md) verbinden vorhandene Prüfungen mit offenen Hypothesen. Zwei Quellen zur Formularvalidierung mit jeweiligem Zugriffsstand ergänzt. Beide Varianten wurden im Browser durchgespielt. Befunde mit Teilnehmenden stehen aus.

**Ergebnisse:** strukturierte Quellen- und Erkenntniseinträge, Protokolle und anonymisierte/nicht personenbezogene Ergebnisse, Hypothesenstatusübersicht, dokumentierte Grenzen und aktualisierte Empfehlungen. Zunächst kein eigenes Softwaresystem erforderlich.

**Prüfkriterium:** Prüfer können Aussagen auf Quellen oder Experimente zurückführen, Grenzen und Begründung nachvollziehen und widersprechende Befunde erkennen. Ethik und Barrierefreiheit sind integriert; Forschungsleitplanken nicht bis 0.6 aufschieben.

### RM-07 — Konfigurierbare Arbeitsbereiche und individuelle Bedürfnisse (0.7)

**Zweck:** untersuchen, ob Software mit Anwendern wachsen kann, ohne ihnen die Pflege der Oberfläche aufzubürden.

- Wirksame Standardoberfläche plus optionale benutzergesteuerte Konfigurationen untersuchen: Favoriten, gespeicherte Ansichten, Workspace-Anordnung, Informationsdichte, aufgabenbezogene Expertentiefe, Schnellzugriff und individuelle Zugänglichkeit.
- Konfigurierbare Präferenzen von kontextabhängigen Regeln und gelernten Vorschlägen unterscheiden. **Stable Core – Adaptive Workspace** als Hypothese verwenden: stabile Navigation, Orientierungspunkte, grundlegende Position/Bedeutung von Befehlen und sicherheitskritische Funktionen; ausgewählte Detailbereiche oder Ansichten können variieren.
- Konfigurationskosten, Auffindbarkeit, Erklärbarkeit, Vorschau/Reset, manuelle Übersteuerung und sicheren Fallback betrachten. Versionsmigration und Wiederherstellung vertrauter Anordnung/zugänglicher Standardansicht berücksichtigen.
- Konventionelles festes Layout, nutzergesteuerten Schnellzugriff und individuell konfigurierte Ansichten vor automatischen Positionsänderungen vergleichen. Mit H-C09 Nutzen gegen Einrichtungsaufwand prüfen.

**Technisches Arbeitspaket abgeschlossen.** Das [RM-07-Ergebnis](guidelines/WORKSPACE-PREFERENCES.de.md#ergebnis-des-arbeitspakets-rm-07) dokumentiert das Konfigurationsmodell und vergleicht festen Standard, kompakte Ansicht und angehefteten Befehl. Die Chromium-Prüfungen decken Wiederherstellung, Migration, Speicherfehler, schmale Fenster mit vergrößerter Schrift und erzwungenen Systemfarben sowie die Semantik im Barrierefreiheitsbaum ab. Der angeheftete Befehl erfordert von der Notiz aus zwei zusätzliche Tab-Schritte. Der Standardbefehl bleibt der Ausgangspunkt, das Anheften eine Vergleichsvariante. Manueller Pilotversuch, Screenreader-Nutzung, individuelle Zugänglichkeit und Akzeptanz gemäß H-C09 bleiben offen.

**Ergebnisse:** Konfigurationsmodell und Interaktionsempfehlungen, Testfälle zu Wiederherstellung/Kompatibilität, ein begrenzter Vergleich oder Entscheidung gegen unnötige Konfiguration. Keine Pflicht-Workspace-Plattform.

**Prüfkriterium:** Standard ohne Einrichtung nutzbar; Einstellungen nachvollziehbar, veränderbar und rücksetzbar; Zugang und sicherheitskritische Funktionen erhalten. Ein Ergebnis gegen Konfiguration ist legitim.

### RM-08 — Adaptive Oberflächen und Integration optionaler Forschung (0.8)

**Zweck:** Anpassung nur bei Unterstützung realer Bedürfnisse untersuchen; stabile Orientierung und menschliche Kontrolle erhalten.

- Regelbasierte Umweltanpassung getrennt von verhaltensbasiertem Lernen bearbeiten. Systemzeit/Datum, Wetter, tatsächlich gemessenes Licht, Gerät, Aufgabe und individuelle Bedürfnisse unterscheiden. Für angebotene Signale separate Schalter/Einstellungen, Vorschau/Reset, statischen zugänglichen Fallback und vorrangige manuelle Präferenzen vorsehen.
- Statt automatisch wandernder häufig genutzter Befehle stabile unaufdringliche Hervorhebung oder Größenänderung innerhalb fester Layoutbereiche untersuchen. Fokus, Nachbarpositionen, Zugriff auf seltene wichtige Befehle, Akzeptanz und Vorhersehbarkeit prüfen (H-C07).
- Mixed Initiative bevorzugt untersuchen: erklärbare Vorschläge, die Anwender annehmen oder ablehnen; Abschalten, Widerruf, Zurücksetzen und sicherer Fallback. Lokale und minimale Nutzungsdaten untersuchen. Kein heimliches Lernen, erzwungene Telemetrie oder Berechtigungsänderungen.
- Bestätigte oder eingeschränkte Ergebnisse der gesonderten URT-/VIS-/AUI-Untersuchungen in Gestaltungsempfehlungen zurückführen. Wetter ist indirekter Kontexthinweis, kein verlässliches Maß der tatsächlichen Raumbeleuchtung. Gewöhnliche Webcam ist nur Kandidat, kein Pflichtmessinstrument.

**Ergebnisse:** bedingte Anpassungsmuster und Evidenz, statische Fallback-Spezifikation und Zusammenfassungen unabhängiger Forschungsstränge; Prototyp nur nach ausdrücklicher Freigabe und erforderlichen Prüfungen.

**Prüfkriterium:** messbarer Nutzen über Neuigkeitsreiz hinaus, keine unvertretbare Störung oder Datenschutzgefahr, stabile Bedienelemente und Nutzerkontrolle erhalten. Wenn Nutzen oder Machbarkeit unzureichend, Negativergebnis dokumentieren oder Umsetzung zurückstellen; übrige SHIS bleibt nutzbar.

**Entwurfs- und Evidenzprüfung abgeschlossen.** Die [RM-08-Prüfung](guidelines/ADAPTIVE-WORKSPACES.de.md) beschreibt den statischen Rückfall und den manuellen Vorrang, trennt Signalarten und Forschung und spielt zehn fiktive Fälle durch. Die feste Ansicht bleibt der Ausgangspunkt. Ein erklärbarer, widerrufbarer Vorschlag an fester Stelle bleibt Vergleichskandidat. Umsetzung und Tests mit Teilnehmenden sind zurückgestellt. H-C07 bleibt offen.

### RM-09 — Konsolidierung, Design Patterns und Produkttransfer (0.9)

**Zweck:** reife Teile vorangegangener Arbeit konsolidieren, ohne die Philosophie zu einem übergroßen Toolkit zu machen oder alle bestehenden Produkte zu belasten.

- Kontextübergreifende Ergebnisse prüfen; ermitteln, welche Empfehlungen auf Desktop oder Web übertragbar, welche produktspezifisch und welche noch Hypothesen sind. Kleine Werkzeuge und komplexe Workspaces berücksichtigen; nicht aus einer einzelnen Vorzeigeanwendung verallgemeinern.
- Ausreichend reife Guidelines zu dokumentierten Pattern-Kandidaten überführen: Kontext, Problem, Zielkonflikte, Alternativen, Beispiel/Gegenbeispiel, Barrierefreiheit, Architekturfolgen, Evidenzstatus und Änderungshistorie.
- Konkrete Möglichkeiten bei erkannten Schwächen oder geeigneten Zyklen in Produktprojekten beurteilen; funktionierende Oberflächen nicht wahllos umgestalten. PIMS-Beispiele bleiben illustrativ, sofern nicht gesondert freigegeben.
- Passung zu SASD UI Toolkit, Design System, Development Standard und RDS prüfen. Bewährte wiederverwendbare Patterns nur bei gerechtfertigtem Wiederverwendungsnutzen implementieren; Verantwortlichkeiten zur Vermeidung doppelter/vorschneller Infrastruktur klären.
- Informative Desktop-Berücksichtigung im Development Standard und zukünftige optionale Projektprompt-/Generator-Verknüpfung verifizieren. Bei späterer Freigabe Katalog/Hashes konsistent regenerieren und Desktop-/Nicht-Desktop-Routing prüfen. Automatische Berücksichtigung nicht allein aufgrund eines Links behaupten.

**Ergebnisse:** pflegbare Pattern-Sammlung, eindeutige Geltungsbereichs-/Evidenzkennzeichnung, Kompatibilitäts- und Transferhinweise, projektübergreifende Referenzen und priorisierte Verbesserungsvorschläge. Kein verbindliches Release-Gate für Produkte.

**Prüfkriterium:** praktische Rückmeldungen und Grenzen fließen in Patterns ein; widersprechende Evidenz und Änderungen bleiben nachvollziehbar; Architektur- und Forschungsvorschläge bleiben angemessen.

**Konsolidierung zur Prüfung abgeschlossen.** Der [RM-09-Musterkatalog](guidelines/DESIGN-PATTERNS.de.md) enthält fünf Kandidaten mit Evidenz und Grenzen. Die [Transferprüfung](guidelines/PRODUCT-TRANSFER.de.md) berücksichtigt kleine Werkzeuge und komplexe Arbeitsbereiche, priorisiert Produktprüfungen, verifiziert den informativen Desktop-Vorschlag und hält Zuständigkeiten sowie künftige Routing-Prüfungen fest. Acht Browser-Prüfskripte wurden erneut ausgeführt. Produktänderungen, Evidenz mit Teilnehmenden und die automatische Prompt-Auswahl bleiben offen.

### RM-10 — Entscheidung über reife Philosophie (1.0)

**Zweck:** entscheiden, ob eine stabile 1.0-Fassung gerechtfertigt ist und wie sie sich zu anderen SASD-Standards verhält.

Ein Kandidat für 1.0 ist diskussionsreif, wenn:

- Vereinbarte Grundsätze, Guidelines, Review-Ansatz und praktische Architekturempfehlungen kohärent, zweisprachig, nachvollziehbar und in relevanten Kontexten nützlich sind.
- Ausgewählte Aussagen über angemessene Quellenauswertung oder praktische Evidenz mit klar angegebenem Geltungsbereich verfügen; ungeklärte Fragen, negative Befunde und ausgeschlossene Themen ausdrücklich benannt sind. Nicht jede Forschungsidee muss zuerst gelöst sein.
- Barrierefreiheit, Kontinuität, Fehlervermeidung, Akzeptanz, Datenschutz und menschliche Kontrolle innerhalb des erklärten Geltungsbereichs angemessen berücksichtigt sind.
- Produkttransfer- und Pflegeverantwortlichkeiten geklärt sind; die Dokumentation sich weiterentwickeln kann, ohne stabile IDs zu brechen oder stillschweigend Verpflichtungen einzuführen.
- Der verfügbare Grad an Prüfung und Kontrolle transparent ist und Risiken nicht als gelöst kaschiert werden.

Die Namens- und Richtungsentscheidung D-33 legt SHIS als eigenständiges Standardprojekt mit informativer Foundation fest. Weiterhin ausdrücklich entscheiden, ob und welche Anforderungskandidaten verbindlich werden oder ein Development-Standard-Profil informieren. Geltungsbereich, Reifekriterien, Ausnahmen, Review- und Übergangsregeln vor jeder verbindlichen Anforderung festlegen. Ausdrückliche Freigabe des Projektinhabers einholen; 1.0 bedeutet an sich weder Zertifizierung, vollständige ISO-Konformität, universelle Gültigkeit, Abschluss aller 74 Aufgaben noch externe Ethikfreigabe.

**Prüfstand 26.12.2026 (vor Merge):** [RM-10.01–RM-10.10](decisions/RM-10-READINESS.de.md) sind dokumentarisch bearbeitet. Der integrierte Prüfkandidat bewahrt die offenen Vorgänger-PRs #5–#10; keine Annahme auf main oder Releasefreigabe wird dadurch behauptet. Geltungsbereich, Evidenz, Barrierefreiheit, Pflege und normative Abgrenzung sind bewertet. Der Inhaberentscheid und ausstehende Praxis-/Techniknachweise verhindern derzeit den vollständigen Abschluss von RM-10.

**Nachprüfung 26.12.2026:** PR #11 gemergt; 9/9 Browserprüfscripte nach Testkorrektur erfolgreich; PIMS-Quellcodereview durchgeführt. [Befunde, Grenzen und offene Gates](research/RM-10-FOLLOWUP-2026-12-26.de.md). Nächste Praxisaufgabe: Windows- und tatsächlicher Hilfsmittelprobelauf. Keine Freigabe 1.0.

## 5. Eigenständige Forschungsstränge und Entscheidungsetappen

Diese Stränge bleiben unabhängige Forschungsbereiche. Ihre geplanten Etappen geben keine Anwendungs- oder Sensorimplementierung frei. Auch ohne gebauten Prototyp können Ergebnisse in die Hauptroadmap zurückgeführt werden. Namen, Repositories, technische Stacks, Aufwand/Kosten und weitere Meilensteine erst nach gesonderter Diskussion auswählen.

### URT — Eye-Tracking / Usability Research Toolkit (vorläufiger Name)

Primärer Forschungsbrief: [EYE-TRACKING](subprojects/EYE-TRACKING.de.md). Arbeitsfrage ist, ob visuelle Gestaltung zielgerichtetes Arbeiten unterstützt; nicht, ob eine Person gute Leistung erbringt.

| Etappe | Untersuchung und Ergebnis | Weiterführungs-/Abbruchbedingung |
|---|---|---|
| URT-A — Literatur und Messanforderungen | Bestehende Webcam-Verfahren, überprüfte Studien, Zielregionen auf Bildschirm, Einzel- vs. Zweikamera, Kamerageometrie, Bildrate, Synchronisation und Grenzen bewerten | Aufgabenspezifische Anforderungen an Genauigkeit/Präzision und Zielunterscheidung vor Hardwareauswahl definieren; keine erfundenen Genauigkeitsangaben |
| URT-B — Machbarkeit und Kalibrierung | Kleine synthetische/technische Machbarkeitstests; Ein-Monitor-Kandidat; unabhängige Kalibrier-/Prüfpunkte, Drift, Brille, Kopfpose, Abstand, Beleuchtung, Wiederholbarkeit, Datenlücken und Unsicherheit | Gemessene Fehlerverteilungen, Latenz und Abdeckung anhand vorab formulierter Anforderungen validieren; eine zweite Kamera garantiert keine Verbesserung. Bei ungenügender Qualität auf grobe Regionen begrenzen oder stoppen |
| URT-C — kontrollierter lokaler Messentwurf | Grenzen von Windows/Linux/Wayland/macOS prüfen; sichtbare nutzergestartete/-gestoppte Sitzungen, Kameraauswahl, Berechtigungen, Zeitlimits, sichere Ressourcenfreigabe, optionale Ereignisse ohne Inhaltsaufzeichnung und Datenminimierung | Keine verdeckte Beobachtung, Berechtigungsumgehung, Aufzeichnung von Tastaturinhalten oder Mitarbeiterüberwachung. Studienspezifische Ethikprüfung und Einwilligung vor jeder Messung mit Personen |
| URT-D — Kernfrage Suche oder zielgerichtete Arbeit? | Bekannte Aufgaben und Zielregionen, Start, erster Blick/erste Aktion, Wiederbesuche, erfolgreicher Abschluss und unabhängige Rückmeldung; Lesen, Vergleichen, Denken, Ablenkung, Unterbrechung und Blickabwendung als alternative Erklärungen berücksichtigen | Messgrößen nur bei validierter räumlicher/zeitlicher Auflösung auswerten. Unklare Fälle bleiben unklassifiziert; aus Blickdaten keine Kompetenz, Emotionen oder individuelle Produktivität ableiten |
| URT-E — Auswertung und optionale Integration | Heatmaps und Blickpfade mit Unsicherheit, bei Bedarf grobe Regionen; freiwillige Daten, Aufgabenereignisse, Zeiten, Fehler, Rückmeldungen und Instrumenteffekte auf Verhalten vergleichen | Grenzen und Fehler ausweisen; Suchphasen-Heuristik/Modell erst nach Validierung erwägen. Optionale semantische Integration in SASD-Produkte ist eine später separat freizugebende Entscheidung |

Das geometrische Beispiel des Forschungsbriefs (60 cm und 1,4° ungefähr 1,47 cm seitliche Abweichung) dient der Betrachtung sinnvoller Zielgrößen, nicht als Messung der Webcam-Genauigkeit. Können gewöhnliche Kameras erforderliche Ziele nicht unterscheiden, sind Untersuchungen ohne Kamera, grobe Regionen oder ein angemessen validiertes Referenzinstrument unbegründeter Präzision vorzuziehen. Kameradaten sind für einen nützlichen Screen Design Review nicht erforderlich.

### VIS — Farblehre und visuelle Umgebungsmessung

Primärer Forschungsbrief: [VISUAL-ENVIRONMENT](subprojects/VISUAL-ENVIRONMENT.de.md). Die eigene Kalibrierungsidee des Initiators bleibt der gesonderten Diskussion vorbehalten; die Roadmap entscheidet sie nicht vorweg.

| Etappe | Untersuchung und Ergebnis | Weiterführungs-/Abbruchbedingung |
|---|---|---|
| VIS-A — Größen und Referenzplan | Beleuchtungsstärke, Leuchtdichte, rechnerischen und wahrgenommenen Kontrast, Reflexionen und individuelle Wahrnehmung unterscheiden; unabhängige Referenzen, Sensorgeometrie und störende Kamera-/Displayeinstellungen untersuchen | Messfrage und Referenzmethode einschließlich vorgeschlagener Kalibrierung des Initiators abstimmen; keine absolute Lux-/Leuchtdichtebehauptung aus unkalibrierter Webcam |
| VIS-B — Machbarkeit und Kalibrierung | Geeigneten Umgebungslichtsensor und relative Webcam-Schätzung vergleichen; Wiederholbarkeit, von Monitor-/Kameraeinstellungen unabhängige Kalibrierung, automatische Belichtung, Verstärkung und Weißabgleich prüfen | Unsicherheit und nutzbaren Bereich quantifizieren; bei unzureichender Eignung stoppen oder einfacheren Sensor/Referenz wählen |
| VIS-C — kurze optionale Lichtmessung | Initialisierung/Stabilisierungszeit, konfiguriertes Intervall und Zeitlimit, Berechtigungen, sichtbaren Zustand, Energie und Konkurrenz mit Videokonferenzen untersuchen; Kamera bei jedem Ende/Fehler freigeben | Ausdrücklicher zweckspezifischer widerrufbarer Opt-in, standardmäßig aus, nur abgeleiteter Lichtindikator im Speicher; keine Bilder, Übertragung, Audio, Gesichtsverarbeitung oder Messung an gesperrtem Rechner/in nicht freigegebener Situation; keine Umgehung von OS-/Browserbeschränkungen |
| VIS-D — visuelle Gestaltungsstudien | Kontrast, Schriftgröße, Vorder-/Hintergrund, Polarität und Beleuchtung in kontrollierten Aufgaben vergleichen, individuelle Bedürfnisse/Präferenzen berücksichtigen | Keine pauschalen Tag-hell-/Nacht-dunkel-Annahmen. Evidenz muss Sensorwerte von wahrgenommener Nutzbarkeit unterscheiden; Kontext, Unsicherheit und Akzeptanz ausweisen |
| VIS-E — Eingang für Umweltanpassung | Validierte Messbefunde oder Negativergebnisse in AUI zurückführen; tatsächliches Licht von Uhrzeit und Außenwetter unterscheiden | Keine Pflicht zur Webcam-Integration; manuelle Vorgaben und statische zugängliche Standards haben Vorrang |

### AUI — Adaptive und selbstlernende Oberflächen

Primärer Forschungsbrief: [ADAPTIVE-INTERFACES](subprojects/ADAPTIVE-INTERFACES.de.md). Regelbasierte Anpassung, konfigurierbare Ansichten, Mixed Initiative und Selbstlernen getrennt halten.

| Etappe | Untersuchung und Ergebnis | Weiterführungs-/Abbruchbedingung |
|---|---|---|
| AUI-A — stabiler Kern und konfigurierbare Ansichten | Umwelt-, Aufgaben-, Expertise-, Geräte- und Nutzungskontext unterscheiden; brauchbare Standardansicht und freiwillige Einstellungen, individuelle Zugänglichkeit und Kosten untersuchen | Stabile Orientierung, auffindbare Funktionen, Vorschau/Reset, reversible Nutzerkontrolle |
| AUI-B — regelbasierte Umweltanpassung | Zeit/Datum, Wetter/Ort und Licht einzeln konfigurierbar machen; kein erzwungener präziser Standort; unabhängige Kontextquellen, Schwellen/Mittelung/Hysterese, Widersprüche, statischen Fallback und manuelle Sperre untersuchen | Nützliches flackerfreies Verhalten validieren; OS-Barrierefreiheit und manuelle Vorlieben respektieren; VIS-Ergebnisse nur bei Bedarf, kein Pflichtsensor |
| AUI-C — stabile Interaktionsanpassung | Feste Bedienelementpositionen, optionalen Schnellzugriff, dezente Hervorhebung oder Größenänderung in festen Bereichen vergleichen; keine ungefragte Umordnung oder Kürzeländerung | Nachbarpositionen, Fokus, Zugriff auf seltene Funktionen, Fehler-/Sicherheitsfolgen und Akzeptanz testen; störendes Verhalten verwerfen |
| AUI-D — Lernen und Mixed Initiative | Erklärbare Vorschläge, lokale datenschutzschonende Modelle oder einfache Heuristiken, Unterscheidung von Gewohnheit/Wichtigkeit und Fehlbedienung, Annehmen/Ablehnen/Rücknahme/Abschalten/Reset untersuchen | Getrennte Machbarkeit und ausdrückliche Ethikfreigabe soweit erforderlich; kein heimliches Lernen, keine automatische Personenbewertung, Rechteänderung oder Entfernung wichtiger Funktionen nach Nutzungshäufigkeit |
| AUI-E — Evidenz und Transfer | Benutzergesteuerte Alternativen gegen Lernen vergleichen; Langzeiteffekte und notwendige Erklärbarkeit untersuchen | Tatsächlichen Nutzen und Grenzen vor Implementierung oder Marketing dokumentieren. Ohne Evidenz keine Nutzenbehauptung; statische Standard-UI nützlich erhalten |

## 6. Querschnittspraktiken und Prüfkriterien

### 6.1 Forschungsethik, Datenschutz und menschliche Kontrolle

Die [vorläufigen Ethikleitlinien](ethics/RESEARCH-ETHICS.de.md) gelten vor jeder Untersuchung mit Personen, auch frühen Vergleichen ohne Kamera. Zweck, weniger eingriffsintensive Alternativen, Datenfluss und Erforderlichkeit, Zugriff/Aufbewahrung/Löschung, Einwilligung und Widerruf, Schutz Dritter, sichtbare Aktivität, sofortigen Stopp und Fehlerbehandlung klären. Keine verdeckte Überwachung, Ableitung von Emotionen oder personenbezogene Leistungsbewertung. Reine Lichtmessung und Eye-Tracking haben verschiedene Zwecke und getrennte Freigaben. Keine personenbezogenen/Rohdaten, privaten Chats oder Aufzeichnungen in diesem öffentlichen Repository veröffentlichen.

Es besteht derzeit keine unabhängige externe Kontrolle. Selbstprüfung dokumentieren, wo möglich und bei erhöhten Risiken unabhängige fachliche Rückmeldung einholen und den SASD Ethics Standard bei ausreichender Reife einbinden. Selbstprüfung belegt keine rechtliche Konformität. Versuche bei ungeklärten oder unvertretbaren Risiken nicht beginnen oder abbrechen. Diese Roadmap gibt keine Versuche und Werkzeuge frei.

### 6.2 Evidenz und Messung

[Review](templates/SCREEN-DESIGN-REVIEW.de.md)-, [Literatur](templates/LITERATURE.de.md)- und [Experiment](templates/EXPERIMENT.de.md)-Vorlagen angemessen angepasst verwenden. Erfolgskriterien, Überarbeitung, Ausschluss und Abbruch vor Messung planen; keine universellen Zahlenziele. Betrachtet werden:

| Dimension | Beispiele beobachtbarer Messgrößen oder Fragen |
|---|---|
| Effektivität und Sicherheit | Aufgabenerfolg, Korrektheit, falsches Objekt/falsche Aktion, kritische Fehler, möglicher/tatsächlicher Datenverlust |
| Effizienz | Abschlusszeit, erste korrekte Aktion, Behebungszeit, Suche, Klicks und Mauswege als ergänzende Maße |
| Orientierung und Kontinuität | Ort/Objekt/Zustand/nächste Aktion erkennen, Aufgabe über Suche erreichen, Wiederaufnahmezeit, Fenster-/Kontextwechsel |
| Lernbarkeit und nachhaltige Usability | Erster Aufgabenerwerb, wiederholte Nutzung, Wiedererkennung nach Pause oder Versionswechsel, Daten-/Funktionswachstum |
| Akzeptanz und kognitive/emotionale Ergonomie | Vom Nutzer berichtete Belastung, Präferenz und Gründe, Sicherheit, Vertrauen, Kontrollgefühl, freiwillige Nutzung und Ablehnungsgründe |
| Barrierefreiheit | Tastaturbedienung, sichtbarer/exponierter Fokus und Zustand, nichtfarbliche Signale, Kontrast-/Schrift-/Größenbedürfnisse, assistive Technik soweit relevant |
| Konfiguration und Adaptivität | Einrichtungszeit, Auffindbarkeit, Reversibilität, Stabilität, Fallback und Möglichkeit zum Stoppen/Ändern |
| Messqualität | Stichprobe/Kontext, Reihenfolgeeffekte, gegebenenfalls Kalibrierung/Referenz, Unsicherheit, Datenlücken und Instrumenteffekte auf Verhalten |

Für Vergleich identische fachliche Funktionalität, gleichwertige Daten und Aufgaben bewahren, Version/Gerät/Bedingungen dokumentieren und Reihenfolge wo geeignet variieren. Vorab Kriterien für Beibehalten, Überarbeiten, erneuten Test oder Verwerfen eines Kandidaten bestimmen. Pilotgrenzwerte aus PR #1 nicht zu allgemeinen Gestaltungsanforderungen machen. Explorative Selbsttests oder kleine Stichproben belegen keine statistische Allgemeingültigkeit oder Kausalität. Widersprechende/negative Ergebnisse und qualitative Rückmeldungen ebenso ernst nehmen wie positive Ergebnisse.

### 6.3 Wissensverwaltung und Nachvollziehbarkeit der Evidenz

Eine leichtgewichtige Kette pflegen: Grundsatz → Aufgabe/Frage → Quelle und/oder Hypothese → Protokoll → Beobachtungen/Ergebnisse (auch negative) → Entscheidung → Guideline/Pattern → optionaler Produkttransfer. Stabile IDs, Git-Historie und zweisprachiges Markdown verwenden. Je Erkenntnis Datum, Status, Geltungsbereich, Quelle oder Experiment, Methode, Grenzen, Alternativen, Konsequenzen und Folgeschritte erfassen. Nicht zugängliche Normen oder unbestätigte bibliografische Hinweise ausdrücklich kennzeichnen.

Mit Markdown und aktuellen Vorlagen beginnen. Später entscheiden, ob Research Notebook, Workbench, Forschungsradar oder eigenständige Wissensverwaltung ausreichenden Nutzen für den Aufwand liefert. Chats zur Vertiefung verwenden; fachliche Ergebnisse mit Aufgaben-IDs zurückführen, keine vollständigen privaten Chatverläufe. Nicht voraussetzen, dass ein Werkzeug entwickelt oder ausgewählt ist.

### 6.4 Akzeptanz, Überarbeitung und Umgang mit Zielkonflikten

Eine erfolgreiche Gestaltung für eine Gruppe oder Situation kann anderswo scheitern; Unterschiede in Fachkompetenz, Bedienerfahrung, Rolle, Belastung, Zugänglichkeit und Vorlieben sind keine Mängel des Anwenders. Gewöhnung und Lernaufwand getrennt untersuchen. Funktionierende Alternativen bewahren, Ablehnungsgründe erfassen und Lieblingsmuster nicht gegen Evidenz durchsetzen. Bei unauflösbarem Zielkonflikt ausdrückliche Auswahl oder kontextbezogene Empfehlung statt universeller Regel anbieten.

### 6.5 Praktischer Arbeitsablauf pro Iteration

1. Aktuellen main, offene PRs, Foundation, TODO, Entscheidungsübersicht und einschlägigen Forschungsbrief lesen. Eine Frage und relevante Aufgaben-ID(s) auswählen; Umfang, Abhängigkeiten und ausdrücklich Ausgenommenes festhalten.
2. Aktuelles Verhalten/Ausgangslage, Zielanwender/-aufgaben, Plattform und Kontext erfassen. Risiken, Alternativen, Barrierefreiheit und Architekturfolgen früh identifizieren.
3. Kleinste nützliche Guideline, Reviewänderung, Beispiel, Prototyp oder Versuchsplan entwickeln. Keine Produktimplementierung oder spezielle Forschungssensorik ohne separate Freigabe.
4. Angemessene Methode und ethische Voraussetzungen nutzen. Beobachtbare Ergebnisse dokumentieren, soweit verfügbar; ausstehende oder explorative Evidenz deutlich kennzeichnen.
5. Gegen vorab formulierte Kriterien vergleichen; beibehalten/überarbeiten/erneut testen/verwerfen/zurückstellen entscheiden. Ungetestete Ideen als Hypothesen erhalten, einzelne TODO-Aufgaben nur nach nachvollziehbaren Abschlusskriterien schließen.
6. Englische und deutsche Fassungen, Aufgabenstatus, Verweise, Entscheidungsbegründung und beide Changelogs aktualisieren. Links, stabile IDs, Branch/Head und tatsächliche Tests/CI prüfen. Freigabe oder Release erst bei tatsächlichem Vorliegen behaupten.
7. Kompakte Übergabe mit verbleibender Arbeit, Blockern, Risiken und genau einer vorgeschlagenen nächsten Aufgabe liefern; Roadmap-Reihenfolge bei neuer Evidenz prüfen.

## 7. Vollständigkeitsregister — primäre Zuordnung aller ursprünglichen Backlog-Aufgaben

Die Tabelle ist eine Abdeckungsprüfung, keine zweite TODO-Liste. Jede der 74 ursprünglichen Aufgaben-IDs erscheint einmal in der primären Zuordnungsspalte; vollständige Beschreibung und Status bleiben in [TODO](TODO.de.md) maßgeblich. Abhängigkeiten und überschneidende Relevanz gelten weiterhin; primäre Zuordnung schließt frühere Betrachtung nicht aus. Neue Erkenntnisse/Aufgaben zunächst mit stabilen IDs in TODO aufnehmen und anschließend hier zuordnen.

| Primäres Arbeitspaket | Aufgaben-IDs (vollständiger ursprünglicher Bestand) | Anzahl |
|---|---|---:|
| RM-00 Foundation und Repository-Verknüpfung | SDP-001, SDP-040 | 2 |
| RM-02 Navigation, Komponentenauswahl, Review und erster Vergleich | SDP-002, SDP-003, SDP-004, SDP-005, SDP-006, SDP-010, SDP-011, SDP-012, SDP-013, SDP-024, SDP-030 | 11 |
| RM-03 Dashboards, Informationsskalierung und Expertise/Kontext | SDP-007, SDP-008, SDP-014, SDP-027, SDP-031 | 5 |
| RM-04 Eingabeunterstützung, Bedienwege und Barrierefreiheit | SDP-020, SDP-021, SDP-022, SDP-023, SDP-028 | 5 |
| RM-05 Präsentationsarchitektur | SDP-026 | 1 |
| RM-06 Emotionale Ergonomie und langfristige Usability | SDP-025, SDP-029 | 2 |
| RM-06 Forschungsmethoden, Quellen und Wissensverwaltung (von Anfang an parallel) | RES-001, RES-002, RES-003, RES-004, RES-007, RES-008, RES-010 | 7 |
| Querschnitt Ethik (vor jeder betreffenden Forschung) | RES-005, RES-006, RES-009 | 3 |
| RM-09 Patterns und Produkttransfer | SDP-041, SDP-043 | 2 |
| RM-10 Standardisierungsentscheidung | SDP-042 | 1 |
| URT-A/B Machbarkeit, Kalibrierung und Umfang | URT-001, URT-002, URT-003, URT-004, URT-005, URT-008 | 6 |
| URT-C Sitzungsentwurf und Plattformgrenzen | URT-006, URT-007, URT-012 | 3 |
| URT-D Suchfrage und Vergleichsmethode | URT-010, URT-011, URT-013, URT-014 | 4 |
| URT-E Interpretation, Qualität und Modellfrage | URT-015, URT-016, URT-017 | 3 |
| VIS-A/B Größen, Kalibrierung und Sensorwahl | VIS-001, VIS-002, VIS-003, VIS-004, VIS-009 | 5 |
| VIS-C Optionale Lichtmessung | VIS-005, VIS-006, VIS-007 | 3 |
| VIS-D/E Gestaltungsversuche und Transfer | VIS-008 | 1 |
| AUI-A / RM-07 Konfigurierbarkeit und individuelle Zugänglichkeit | AUI-001, AUI-004, AUI-010 | 3 |
| AUI-B Umweltregeln | AUI-002, AUI-003, AUI-005 | 3 |
| AUI-C Stabile Bedienelementpositionen | AUI-006 | 1 |
| AUI-D/E Lernen, Kontrolle und Evidenz | AUI-007, AUI-008, AUI-009 | 3 |
| **Summe** | **SDP 29 + URT 16 + VIS 9 + AUI 10 + RES 10** | **74** |

### Querschnittshypothesen

Die neun vorhandenen Hypothesen aus [Komplexität und Akzeptanz](research/COMPLEXITY-AND-ACCEPTANCE.de.md) bleiben evidenzoffen; diese Zuordnung nimmt ihre Ergebnisse nicht vorweg.

| Hypothese | Primärer Meilenstein oder Etappe |
|---|---|
| H-C01 — Expander/Akkordeon und sichtbare Details | RM-02 |
| H-C02 — Breadcrumbs und Orientierungswiederherstellung | RM-02 |
| H-C03 — mehrschichtige Expertendarstellung | RM-03/RM-07 |
| H-C04 — Mehrfensterbetrieb und parallele Arbeit | RM-05 |
| H-C05 — Relevanzfilter und Informationsbelastung | RM-03 |
| H-C06 — unterstützende Validierung und Hinweise | RM-04 |
| H-C07 — stabile Bedienelementpositionen und Hervorhebung | RM-08 / AUI-C |
| H-C08 — Wiederaufnahmehinweise | RM-02/RM-05 |
| H-C09 — Defaults und konfigurierbare Ansichten | RM-07 |

Die [Foundation](PHILOSOPHY.de.md) mit SDP-P01–SDP-P13, die ursprünglichen Entscheidungen und SRC-001–SRC-022 bleiben unveränderte maßgebliche Referenzen. Neue Quellennotizen aus anderen offenen Arbeiten über deren eigenen Review abgleichen; IDs nicht überschreiben oder wiederverwenden.

## 8. Abhängigkeiten, Risiken und noch offene Entscheidungen

### 8.1 Abhängigkeitsregeln

- Orientierung und praktischen Review zuerst; keine Abhängigkeit von validiertem Eye-Tracking, Umgebungssensoren, maschinellem Lernen oder vollständiger Literaturauswertung.
- Forschungsmethodik, Ethik und Barrierefreiheit laufen von Beginn an; spezifische Meilensteine konsolidieren, statt Leitplanken aufzuschieben.
- Präsentationsarchitektur früh beachten; eine vollständige generische Workspace-Architektur ist keine Voraussetzung für einfache Verbesserungen.
- Sensorabhängige Anpassung setzt ausreichende Messqualität, Einwilligung/Berechtigung und Fallback voraus; zeitbasierte oder nutzerkonfigurierte Anpassung kann getrennt beurteilt werden.
- Forschung zum Selbstlernen benötigt definierten Nutzen, verlässliche und ethisch vertretbare Datengrundlage, Erklärbarkeit, Kontrolle und getestete Alternativen, keinen spezifischen ML-Stack.
- Produkt-/Toolkit-Integration und mögliche Standardisierung hängen von nachgewiesenem Bedarf, Übertragbarkeit und ausdrücklichen organisatorischen Entscheidungen ab.

### 8.2 Risikoregister (vorgeschlagene Beobachtung, kein Nachweis bereits eingetretener Risiken)

| Risiko | Gegenmaßnahme oder Entscheidungsauslöser |
|---|---|
| Roadmap wächst zu einem Pflicht-Feature-Katalog | Eine begrenzte Frage pro Iteration, dem Produkt angemessener Umfang; ausdrückliche Zurückstellungs-/Verwerfungsentscheidungen |
| Visuell ruhig, aber schlechter bedienbar | Gesamtbelastung, Erreichbarkeit wichtiger Aufgaben, Fehler und Wiederaufnahme statt Komponentenzahl messen |
| Expertenfunktionen verborgen oder Standard künstlich verschlechtert | Nutzergesteuerte Darstellung, unabhängige Rechte, wichtige Zustände sichtbar, Auffindbarkeitstests |
| Architektur überdimensioniert oder für parallele Arbeit ungeeignet | Früher Vergleich, Verantwortungsgrenzen, produktspezifische Entscheidungen, keine Plattformmanager auf Vorrat |
| Neuigkeit oder Gewöhnung mit Usability verwechselt | Vergleich, wiederholte Beobachtung, unabhängige Akzeptanzmaße, alternative Erklärungen |
| Literatur/Selbsttests überbewertet | Evidenz und Unsicherheit kennzeichnen, Quellen prüfen, keine universellen Schlüsse aus kleinen Versuchen |
| Kamera-/Telemetrie-/Datenschutzrisiken oder ungenügende Messqualität | Getrennte Freigabe, minimierte lokale Verarbeitung, sichtbare Sitzungen, Abbruchkriterien, begrenzte Forschung, keine verdeckte Beobachtung |
| Automatische Anpassung überrascht oder schließt Nutzer aus | Stabile Controls, zugänglicher Standard, getrennte Freigaben/Einstellungen, manuelle Übersteuerung und Rücknahme |
| Begrenzte unabhängige Kontrolle | Transparente Grenzen, dokumentierte Entscheidungen und Risiken, wo möglich externe Rückmeldung; ungeklärte risikoreiche Versuche stoppen |
| Zweisprachige/parallel entwickelte Branches divergieren | Beide Sprachen je Änderung, stabile IDs, aktuellen Branch prüfen und reviewfähige PRs abgleichen |
| Produkt-/Standard-Berücksichtigung überbehauptet | Tatsächlichen PR, CI, Merge und Generatorverhalten prüfen; Approved-Baseline nicht ohne ausdrückliche Entscheidung ändern |

### 8.3 Entscheidungspunkte für die Prüfung durch den Projektinhaber

- Vorgeschlagene Versionsfolge und erstes begrenztes Thema akzeptieren oder anpassen; keine Terminzusagen.
- Ausgewählte 0.2-Vergleichsfrage, synthetischen Mock-up-Umfang und vorgeschlagenes Protokoll insbesondere Grenzwerte und gegebenenfalls Teilnehmerplan bestätigen. Nur die jeweils nächste notwendige Aktivität freigeben.
- Später passende Produkte/Zyklen, Plattformen, Geräte und Teilnahmekontexte für Forschung und Transfer entscheiden.
- Getrennt entscheiden, ob und wie URT (einschließlich Name), VIS-Kalibrierung, AUI und Selbstlernen verfolgt werden; ob externe Rückmeldung, Referenzhardware oder eigenes Repository machbar und gerechtfertigt sind.
- Entscheiden, ob Forschungsradar oder Wissenswerkzeug den Betrieb wert sind; keine neue Plattform vor erkennbarem praktischem Bedarf.
- Integrationsgrenzen mit SASD Ethics Standard, Development Standard, RDS, UI Toolkit und möglichem künftigem Design System entscheiden. Externe Kontrolle und Evidenz vor risikoreicherer Forschung erneut prüfen.
- Erst bei ausreichender Reife entscheiden, ob und inwieweit normativer Standard oder Profil sinnvoll ist. Keine automatische Veröffentlichung oder Normativität von 1.0.

## 9. Nächstes konkretes Arbeitspaket und Übergabe

1. Diese Roadmap als Planungsdokument prüfen und freigeben oder anpassen. Foundation 0.1 durch die Planungsentscheidung nicht ändern.
2. Abgeglichen: Roadmap, Guidelines und Versuchsplan liegen seit beiden Merges gemeinsam auf main.
3. Bearbeitet: lokaler Mustereditor für den Vergleich eines einzelnen Detailbereichs. Der [technischer Probelauf](research/DESKTOP-EXPANDER-PILOT.de.md#technischer-probelauf--2026-12-18) prüfte Navigation, Entwurfserhalt, Unterbrechung und Fehlerbehebung in beiden Varianten mit synthetischen Daten.
4. Als Nächstes Fall X manuell in A und B gleich durchspielen. Schmale Ansicht, reine Tastaturbedienung, Screenreader-Ansagen und Stoppuhr prüfen. Erst danach über eine getrennt freizugebende Untersuchung mit Teilnehmenden entscheiden.
5. Ergebnisse in Guidelines, Review, Backlog und Entscheidungsübersicht zurückführen. Entscheiden, ob eine nützliche 0.2-Arbeitsfassung mit sichtbar ausstehender Evidenz bereitsteht, sonst eine weitere kleine Schleife durchführen.

**Planungsbegründung:** Philosophie früh nutzbar machen, dabei alle zukünftigen Fragen bewahren und Forschungsambition von Implementierungsfreigabe trennen. Der 0.2-Vergleich bleibt als erste begrenzte Aktivität vorgeschlagen, weil er die zentrale Frage der Komplexitätsverlagerung unmittelbar und ohne Abhängigkeit von spezieller Hardware untersucht. Meilensteine, Reihenfolge und Bewertungsansatz sind Vorschläge, keine validierten oder verbindlichen Entscheidungen. An beobachtete Ergebnisse anpassen, statt die Arbeit zur Erfüllung dieses Dokuments zu zwingen.

## 10. Aktualisierte Übergabe nach der RM-10-Reifeprüfung

Die obige Übergabe zu RM-02 bleibt als historische Planung und konkrete offene Prüfung erhalten. Die [Reifeprüfung](decisions/RM-10-READINESS.de.md) und [Nachprüfung](research/RM-10-FOLLOWUP-2026-12-26.de.md) enthalten den integrierten Stand, Freigabekriterien und Folgearbeiten. Nächste Praxisaufgabe: Windows- und tatsächlicher Hilfsmittelprobelauf. Alle 74 Originalaufgaben bleiben offen; keine neue verbindliche Vorgabe.

## 11. Zweite Phase — Vorschlag RM-11

Auf den Auftrag zur Weiterentwicklung hin ist [RM-11 — Praxisnaher Design-Review und Evidenzübergabe](guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) als dokumentarisch bearbeiteter Kandidat ergänzt: RM-11.01 Prüftiefe, RM-11.02 Evidenzdatensatz, RM-11.03 Interaktionspfade, RM-11.04 acht Papierfälle, RM-11.05 Übergabe und Pflege. Inhaberprüfung der Zuordnung und native Erprobung offen; kein Umgehen der RM-10-Gates. RM-12 ist im Folgeschritt vorgeschlagen; RM-13 ist als Folgeschritt vorgeschlagen; RM-14 ist im Folgeschritt vorgeschlagen; RM-15 ist im Folgeschritt vorgeschlagen; RM-16 ist im Folgeschritt vorgeschlagen; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 12. Zweite Phase — Vorschlag RM-12

[RM-12 — Kontextintegrität bei asynchroner Arbeit](guidelines/CONTEXT-INTEGRITY.de.md) greift die Risikohypothese aus RM-10 und RM-11 auf. RM-12.01 Problem/Alternativen, RM-12.02 Zustandsvertrag, RM-12.03 synthetisches Muster, RM-12.04 reproduzierbare Prüfungen, RM-12.05 Übergabe. Technisch/dokumentarisch abgeschlossen: 12/12 Modelltests einschließlich je sechs Antwortreihenfolgen, 6/6 neue Browserdurchgänge, 9/9 ältere Browserskripte im gehosteten Lauf erneut bestanden. Keine reale PIMS-Änderung oder bestätigter PIMS-Defekt. Inhaberprüfung und native Hilfsmittel-/Produktprüfung offen. RM-10-Gates und Foundation 0.1 unverändert; RM-13 ist als Folgeschritt vorgeschlagen; RM-14 ist im Folgeschritt vorgeschlagen; RM-15 ist im Folgeschritt vorgeschlagen; RM-16 ist im Folgeschritt vorgeschlagen; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 13. Zweite Phase — Vorschlag RM-13

[RM-13 — Unbestätigter Aktionsausgang](guidelines/UNCERTAIN-OPERATION.de.md) konkretisiert die ungewisse Schreibantwort aus RM-12. RM-13.01 Problem/Alternativen, RM-13.02 Aktions-/Belegvertrag, RM-13.03 synthetisches Muster, RM-13.04 reproduzierbare Prüfungen, RM-13.05 Übergabe. Technisch/dokumentarisch abgeschlossen: 15/15 neue Modelltests, 6/6 neue Browserdurchgänge und 11/11 bisherige Skripte im gehosteten Lauf erneut bestanden. Keine reale Transaktions-/Exactly-once-Garantie, Produktänderung oder native Hilfsmittelprüfung. Inhaberprüfung und dauerhafter Dienst-/Produktnachweis offen. RM-10-Gates und Foundation 0.1 unverändert; RM-14 ist im Folgeschritt vorgeschlagen; RM-15 ist im Folgeschritt vorgeschlagen; RM-16 ist im Folgeschritt vorgeschlagen; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 14. Zweite Phase — Vorschlag RM-14

[RM-14 — Expliziter Auswahlumfang und sichere Sammelaktionen](guidelines/BATCH-SCOPE.de.md) greift SDP-027 sowie RM-12/RM-13 auf: RM-14.01 Problem/Alternativen, RM-14.02 Auswahl-/Aktionsvertrag, RM-14.03 synthetisches Muster, RM-14.04 reproduzierbare Prüfungen, RM-14.05 Übergabe. Technisch/dokumentarisch bearbeitet: 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich. Keine echte Berechtigungs-, Transaktions- oder dauerhafte Klärungsgarantie, Produktänderung oder native Hilfsmittelprüfung. Inhaberprüfung und realer Produkt-/Dienstnachweis offen. RM-10-Gates und Foundation 0.1 unverändert; RM-15 ist im Folgeschritt vorgeschlagen; RM-16 ist im Folgeschritt vorgeschlagen; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 15. Zweite Phase — Vorschlag RM-15

[RM-15 — Sichere Rücknahme bestätigter Aktionen](guidelines/ACTION-REVERSAL.de.md) greift RM-13/RM-14 auf: RM-15.01 Problem/Alternativen, RM-15.02 Beleg-/Rücknahmevertrag, RM-15.03 synthetisches Muster, RM-15.04 reproduzierbare Prüfungen, RM-15.05 Übergabe. Technisch/dokumentarisch bearbeitet: 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich. Keine echte Berechtigungs-, Transaktions- oder dauerhafte Klärungsgarantie, Produktänderung oder native Hilfsmittelprüfung. Inhaberprüfung und realer Produkt-/Dienstnachweis offen. RM-10-Gates und Foundation 0.1 unverändert; RM-16 ist im Folgeschritt vorgeschlagen; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 16. Zweite Phase — Vorschlag RM-16

[RM-16 — Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](guidelines/JOB-CONTROL.de.md) greift RM-13/RM-14/RM-15 auf: RM-16.01 Problem/Alternativen, RM-16.02 Auftrags-/Fortschrittsvertrag, RM-16.03 synthetisches Muster, RM-16.04 reproduzierbare Prüfungen, RM-16.05 Übergabe. Technisch/dokumentarisch bearbeitet: 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Keine echte Auftragsplanung, Berechtigungs-, Persistenz- oder Wiederaufnahmegarantie, Produktänderung oder native Hilfsmittelprüfung. Inhaberprüfung und realer Produkt-/Dienstnachweis offen. RM-10-Gates und Foundation 0.1 unverändert; RM-17 ist im Folgeschritt vorgeschlagen; RM-18 ist im Folgeschritt vorgeschlagen.

## 17. Zweite Phase — Vorschlag RM-17

[RM-17 — Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](guidelines/NOTICE-MANAGEMENT.de.md) greift RM-12/RM-13/RM-16 auf: RM-17.01 Problem/Alternativen, RM-17.02 Meldungs-/Aufmerksamkeitsvertrag, RM-17.03 synthetisches Muster, RM-17.04 reproduzierbare Prüfungen, RM-17.05 Übergabe. Technisch/dokumentarisch bearbeitet: 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich. Keine echte Meldungszustellung, Berechtigungs-, Persistenz- oder Entlastungsgarantie, Produktänderung oder native Hilfsmittelprüfung. Inhaberprüfung und realer Produkt-/Dienstnachweis offen. RM-10-Gates und Foundation 0.1 unverändert; RM-18 ist im Folgeschritt vorgeschlagen.

## 18. Zweite Phase — vorgeschlagener RM-18-Abschluss

[RM-18 — Konsolidierung, integrative Qualitätssicherung und Produkttransfer](decisions/RM-18-READINESS.de.md): RM-18.01 Abstammung/Umfang und Originalaufgaben, RM-18.02 Vertragsvergleich und Korrektur, RM-18.03 [praktische Transferprüfliste](templates/PRODUCT-TRANSFER-CHECKLIST.de.md), RM-18.04 Regression und Audit, RM-18.05 Reife/nächster Schritt. Technisch/dokumentarisch bearbeitet: 23/23 Prüfscripte, darunter zehn neue Vertrags- und sechs Strukturprüfungen; RM-12-Sicherung ungeklärter Ziele korrigiert und zwei zusätzliche Browserdurchgänge bestanden. Prüfbarer kumulativer Kandidat, kein abgenommenes Release. Foundation 0.1, alle ursprünglichen 74 offenen Aufgaben und RM-10-Gates unverändert. Inhaberprüfung/Integration und tatsächlicher PIMS-/nativer Hilfsmitteldurchgang folgen; kein RM-19 definiert.

**Integrationsnachtrag 26.12.2026:** PR #19 mit vollständiger Abstammung gemergt. [Merge-Prüfung](decisions/RM-18-MERGE-REVIEW.de.md) dokumentiert Nachweise und löschbare Branches. Nächste einzelne Aufgabe: begrenzter tatsächlicher PIMS-Desktop-/Tastatur-/Hilfsmitteldurchgang. Produkt-/Release-Gates offen.


## SHIS-Übergang — 26.12.2026

Der Projektinhaber hat den Namen SASD Human Interface Standard gewählt und dasselbe Repository umbenannt. [D-33](decisions/SHIS-TRANSITION-2026-12-26.de.md) ergänzt D-32 nur hinsichtlich Name und Entwicklungsrichtung; keine Abnahme von 1.0, kein normativer Statuswechsel. Alle älteren RM- und Backlog-Zuordnungen bleiben erhalten. Die früheren datierten Aussagen sind Momentaufnahmen.

Separater Arbeitsstrang, kein RM-19 und keine neue Zuordnung der 74 Originalaufgaben:

| Schritt | Ergebnis / Abnahmekriterium | Status |
|---|---|---|
| SHIS-T01 | Identität, [Standardrahmen](STANDARD.de.md), Verweisinventar und Historie zweisprachig erhalten; Revisions- und Diff-Prüfung | Dokumentationskandidat |
| SHIS-T02 | [Anforderungskandidaten](standard/REQUIREMENTS.de.md) auf Anwendbarkeit, Prüfbarkeit, Widersprüche, Aufwand und Evidenz prüfen; keine verbindlichen Regeln vor Inhaberentscheidung | Entwurf |
| SHIS-T03 | Ergebnisse der noch offenen [PIMS-Transferprüfung #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20) sichten; minimalen realen Produkt-/Tastatur-/Hilfsmittelnachweis und Rückfallprüfung getrennt planen; G10-04 offen | Offen |
| SHIS-T04 | Profile nach Bedarf (Desktop/Web zuerst, CLI/TUI als nächste Transferkandidaten; Touch, Sprache, KI separat), Zuständigkeiten, Ausnahme- und Übergangsregeln; ausdrückliche Freigabe und erst dann Integration in Development Standard/Quality Gates | Offen |

T03 benötigt keine Produktänderung allein durch diese Umstellung. T04 setzt kein positives Ergebnis jeder Forschung voraus; die Freigabegrenzen und negativen Befunde bleiben sichtbar. Kein automatischer Zeitplan.
