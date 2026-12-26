# SASD Human Interface Standard (SHIS) – TODO und Forschungsbacklog

**Stand:** 2026-12-16 · **Status:** offen, iterativ zu bearbeiten

Begleitdokument zur [Philosophical Foundation 0.1](PHILOSOPHY.de.md).

**Übergangshinweis (26.12.2026):** Alle 74 Originalaufgaben, ihr Wortlaut, ihre Kennungen (einschließlich SDP-Präfix) und Offenstände bleiben erhalten. Die Standardarbeit wird separat im [Roadmap-Übergang](ROADMAP.de.md#shis-übergang--26122026) und [Rahmen](STANDARD.de.md) verfolgt; keine Originalaufgabe wird geschlossen oder neu zugeordnet.

Dieses Dokument sichert die offenen Ideen aus der bisherigen Diskussion. Es ist keine verbindliche Roadmap und kein Auftrag, alle Funktionen zu implementieren. Prioritäten sind Vorschläge. Jeder Arbeitsstrang kann in einem eigenen Projektchat vertieft werden; noch nicht besprochene Entscheidungen bleiben offen. Aufgaben werden erst nach einem nachvollziehbaren Ergebnis als erledigt markiert.

## 1. Kurzfristig: Philosophie praktisch nutzen

- [ ] **SDP-001** Foundation 0.1 gemeinsam prüfen, Formulierungen bestätigen oder korrigieren.
- [ ] **SDP-002** Den kurzen Screen Design Review bei einem geeigneten Entwicklungszyklus erproben; bestehende gute Oberflächen nicht grundlos umbauen.
- [ ] **SDP-003** Erste praktische Guidelines für Dashboards, Orientierung, Breadcrumbs, sichtbare nächste Schritte, Komponentenreduktion und Expertenansichten ausarbeiten.
- [ ] **SDP-004** Für eine vorhandene oder geplante Oberfläche eine kleine Vergleichsuntersuchung durchführen; Ausgangszustand dokumentieren, genau eine Gestaltungsfrage isolieren, Ergebnis festhalten.
- [ ] **SDP-005** Nutzerakzeptanz explizit untersuchen: freiwillige Nutzung, Präferenz, Ablehnungsgründe, Lernaufwand, Wirkung nach Gewöhnung; Akzeptanz nicht mit Geschwindigkeit gleichsetzen.
- [ ] **SDP-006** Rückmeldungen, beobachtete Probleme, verworfene Ideen und Entscheidungen in die nächste Version aufnehmen.

## 2. Komponentenreduktion und Komplexitätsverlagerung

- [ ] **SDP-010** Desktop-Expander/Akkordeon versus dauerhaft sichtbare Bereiche, Tabs, Seitenpanel und separates Fenster vergleichen. Verbreitung in Desktop-Anwendungen nicht ohne Daten behaupten.
- [ ] **SDP-011** Auffindbarkeit, Fehlbedienungen, zusätzliche Klicks, Fensterwechsel, Suchzeit, Kontextverlust und wahrgenommene Belastung messen.
- [ ] **SDP-012** Erhalt des Kontextes beim Ein- und Ausklappen, sichtbare Fehler in geschlossenen Bereichen, Tastaturbedienung und Fokusführung prüfen.
- [ ] **SDP-013** Untersuchen, wann Nutzer vertraute Desktop-Muster neuartigen Konzepten vorziehen und ob anfängliche Ablehnung nach Übung bestehen bleibt.
- [ ] **SDP-014** Mehrschichtige, aufgabenspezifische Expertenansichten untersuchen; Darstellungsdichte, Unterstützung, Informationsmenge und fachliche Tiefe getrennt betrachten.

## 3. Eigenes Subprojekt: Eye-Tracking / Usability-Messwerkzeug

**Ziel:** freiwillige, anwendungsübergreifende Untersuchung der Qualität visueller Mensch-Maschine-Schnittstellen. Arbeitsname SASD Usability Research Toolkit (URT), noch nicht beschlossen. Hier nur Fragen sichern; Konzeption und Umsetzung im separaten Chat.

### Messverfahren und technische Machbarkeit

- [ ] **URT-001** Bestehende Webcam-Eye-Tracking-Verfahren, verfügbare Modelle und wissenschaftliche Vergleichsstudien auswerten.
- [ ] **URT-002** Einzelkamera gegen zwei Kameras vergleichen: Kalibrierung, Synchronisation, Kamerageometrie, Blickrichtung, Kopfbewegung, Latenz, Aufwand, Messunsicherheit. Zwei Kameras sind keine Garantie für höhere Genauigkeit.
- [ ] **URT-003** Prüfen, welche realen Zielgrößen auf dem Monitor zuverlässig unterscheidbar sind; Winkelabweichung in Bildschirmabstand umrechnen und empirisch validieren (bei 60 cm und 1,4° ungefähr 1,47 cm, geometrisches Beispiel, keine eigene Messung).
- [ ] **URT-004** Kalibrierung mit unabhängigen Prüfpunkten, Wiederholung, Drift, Brille, Beleuchtung, Sitzposition, Auflösung und Bildfrequenz untersuchen.
- [ ] **URT-005** Messgenauigkeit, Präzision, Datenverlust, Zeitstempelqualität und Abdeckung ausweisen; Messwerte ohne ausreichende Qualität verwerfen. Unsicherheitsbereiche für Blickkoordinaten berücksichtigen.
- [ ] **URT-006** Betriebssystemübergreifende, anwendungsunabhängige Messarchitektur untersuchen; Einschränkungen durch Berechtigungen, Fensterverwaltung und Wayland getrennt prüfen. Optionale Integration in SASD-Anwendungen später.
- [ ] **URT-007** Messsitzung per Nutzer starten/stoppen; eine Anwendung darf eine Sitzung anfragen, aber nicht heimlich aktivieren. Kameraauswahl, sichtbarer Status und jederzeitiger Stopp.

### Kernfrage: Sucht der Anwender oder arbeitet er zielgerichtet?

- [ ] **URT-010** Suchverhalten operationalisieren: erwarteter Zielbereich, bekannte Aufgabe, Zeitpunkt des Aufgabenbeginns, erster Blick auf Ziel, wiederholte Blickwechsel, erste Aktion, erfolgreiches Ende.
- [ ] **URT-011** Suche, Lesen, Vergleichen, Nachdenken, Unterbrechung, Unsicherheit und Blick außerhalb des Bildschirms als alternative Erklärungen unterscheiden.
- [ ] **URT-012** Blickdaten mit freiwillig erhobenen Aufgabenereignissen, Mausaktionen, Abschlusszeit, Fehlern und Nutzerfeedback kombinieren. Keine Tastatureingaben als Inhalt aufzeichnen; sensible Fenstertitel und Screenshots standardmäßig vermeiden.
- [ ] **URT-013** Geeignete Messgrößen (Dwell Time, Time to First Fixation, Revisit Count, Zeit bis zur Aktion) und Grenzen von Webcam-Messungen prüfen; bei geringer Qualität grobe Bildschirmregionen statt Einzelbuttons auswerten.
- [ ] **URT-014** Einfache Vergleichsaufgaben mit gleicher fachlicher Schwierigkeit und wechselnder Reihenfolge entwerfen; Übungs- und Ermüdungseffekte beachten. Subjektive Rückmeldungen einbeziehen.
- [ ] **URT-015** Eine Heuristik oder ein späteres Modell zur Erkennung von Suchphasen erst nach validierter Datengrundlage untersuchen. Nicht aus Blickdaten allein Emotionen, Kompetenz oder Arbeitsleistung ableiten.
- [ ] **URT-016** Auswertung in Heatmaps/Blickpfaden mit Messunsicherheit und Kontext; keine automatische Bewertung von Personen.

## 4. Eigenes Subprojekt: Farblehre und visuelle Umgebungsmessung

**Ziel:** nachvollziehbare Messung der tatsächlichen visuellen Arbeitsumgebung und Untersuchung von Helligkeit, Leuchtdichte, Kontrast, Farbgestaltung und Wahrnehmung. Der Nutzer hat eine eigene Idee zur Kalibrierung; deren Ausarbeitung bleibt ausdrücklich dem separaten Chat vorbehalten.

- [ ] **VIS-001** Physikalische Größen unterscheiden: Beleuchtungsstärke in Lux, Leuchtdichte in cd/m², rechnerischer Farbkontrast, reflektiertes Licht, individuelle Wahrnehmung.
- [ ] **VIS-002** Kamera-Autobelichtung, Verstärkung, Weißabgleich, Monitorhelligkeit, Bildschirmreflexionen, Kameraposition und Umgebungslicht als Störgrößen erfassen.
- [ ] **VIS-003** Kalibrierungsplan des Nutzers besprechen; Referenzsensoren, Referenzflächen und unabhängige Validierung prüfen, ohne die Messmethode vorwegzunehmen.
- [ ] **VIS-004** Prüfen, ob ein vorhandener Umgebungslichtsensor gegenüber der Webcam besser geeignet ist; relative Webcam-Schätzung nicht als absolute Lux-Messung ausgeben.
- [ ] **VIS-005** Optional kurze, periodische Webcam-Aktivierung untersuchen: Initialisierungszeit, Stabilisierung, Messfenster, Zeitlimit, Kamera-Freigabe, Treiberverhalten, Konkurrenz mit Videokonferenzen, Energieverbrauch.
- [ ] **VIS-006** Getrennte Freigabe für Lichtmessung; standardmäßig aus; klare Konfiguration von Intervall und Zweck, sichtbarer Messstatus, jederzeit widerrufbar. Nur aggregierten Lichtindikator im Speicher halten; keine Bilddateien, Übertragung, Audio- oder Gesichtsverarbeitung. Kamera nach jeder Messung und bei Fehlern freigeben. Messung bei gesperrtem Rechner bzw. in nicht freigegebenen Situationen unterlassen.
- [ ] **VIS-007** Desktop- und Web-Berechtigungen prüfen; eine SASD-Freigabe ersetzt keine OS-/Browserfreigabe. Kein Umgehen von erneuten Berechtigungsabfragen oder Kameraindikatoren.
- [ ] **VIS-008** Farbe, Kontrast, Schriftgröße, Polarität (hell/dunkel) und Umgebungslicht in kontrollierten Vergleichen untersuchen; individuelle Präferenzen und Sehbedürfnisse berücksichtigen.

## 5. Eigenes Subprojekt: Adaptive und selbstlernende Oberflächen

- [ ] **AUI-001** Umwelt-, Kontext-, Expertise-, Geräte- und Verhaltensanpassung voneinander trennen. Regelbasierte Anpassung benötigt nicht zwingend KI.
- [ ] **AUI-002** Anpassung an Zeit/Datum, Wetter und Licht separat ein-/ausschaltbar und konfigurierbar machen; feste manuelle Vorgaben und Vorschau/Reset untersuchen.
- [ ] **AUI-003** Keine Standorterfassung für Wetter erzwingen; manueller Ortsname oder grobe Ortsangabe als Option. Wetterabrufe und Standortfreigabe getrennt von Kameraerlaubnis betrachten. Wetter ist nur indirekter Hinweis auf Raumlicht.
- [ ] **AUI-004** Individuelle Farben, Kontrast, Schrift, Hintergrund, Blendempfindlichkeit und weitere Anforderungen berücksichtigen. Betriebssystempräferenzen respektieren; keine Diagnose voraussetzen.
- [ ] **AUI-005** Wechselgrenzen, Mittelung, Hysterese, manuelle Sperre und sinnvolle Fallbacks prüfen, um Flackern und überraschende Wechsel zu vermeiden.
- [ ] **AUI-006** Stabile Navigation und räumliche Bedienmuster erhalten. Adaptive Hervorhebung oder Größenänderung innerhalb fester Layoutbereiche vergleichen; Auswirkungen auf Nachbarpositionen, Fokus und Akzeptanz testen.
- [ ] **AUI-007** Benutzergesteuerte Anpassung, kontextabhängige Regeln, lernende Vorschläge und automatische Änderungen unterscheiden. Selbstlernende Verfahren als eigenständige Forschung behandeln.
- [ ] **AUI-008** Vorschläge erklärbar, ablehnbar, widerrufbar und abschaltbar gestalten; seltene wichtige Funktionen niemals aufgrund ihrer Nutzungshäufigkeit automatisch entfernen. Datenschutz für lokale Nutzungsmodelle untersuchen.

Technisches Arbeitspaket RM-07 abgeschlossen (AUI-001, AUI-004, AUI-010). Das [RM-07-Ergebnis](guidelines/WORKSPACE-PREFERENCES.de.md#ergebnis-des-arbeitspakets-rm-07) dokumentiert Konfigurationen, Vergleich und Wiederherstellungsnachweise. Die Aufgaben bleiben für individuelle Zugänglichkeit, Produkttransfer und Akzeptanz offen.

Entwurfs- und Evidenzprüfung zu RM-08 abgeschlossen. Siehe [statischen Rückfall, Evidenz und Vergleichsplan](guidelines/ADAPTIVE-WORKSPACES.de.md). Umsetzung, Prüfung mit Nutzenden sowie AUI-002, AUI-003, AUI-005, AUI-006, AUI-007, AUI-008 und AUI-009 bleiben offen.

Konsolidierung zu RM-09 zur Prüfung abgeschlossen (SDP-041, SDP-043). Siehe [fünf Musterkandidaten](guidelines/DESIGN-PATTERNS.de.md) und [priorisierte Transferprüfung](guidelines/PRODUCT-TRANSFER.de.md). Produktprüfung und künftige Überarbeitung der Muster bleiben offen.

## 6. Weitere eigenständige Vertiefungen

- [ ] **SDP-020** Unterstützende Eingabevalidierung: Zeitpunkt der Fehleranzeige, neutrale Pflichtfelder, positive Bestätigung, verständliche Korrekturhinweise; Farbe nicht als einziges Signal.
- [ ] **SDP-021** Prägnante Tooltips, tastaturzugängliche Hilfe und Wirkungserklärungen; wichtige Informationen nicht ausschließlich in Tooltips hinterlegen.
- [ ] **SDP-022** Vorschlagsbelegungen, Defaults, Autovervollständigung, Vorlagen und deren Herkunft; keine unbemerkte Übernahme folgenreicher Entscheidungen.
- [ ] **SDP-023** Tastaturkürzel, Befehlssuche, alternative Bedienwege, Fokusführung und Lernbarkeit.
- [ ] **SDP-024** Orientierung unter Zeitdruck und nach Unterbrechung, Breadcrumbs, Navigation, Zustands- und Fortschrittsinformationen, nächste sinnvolle Aktionen.
- [ ] **SDP-025** Emotionale Ergonomie, Vertrauen, Kontrollgefühl und Langzeitproduktivität: Messgrößen und Grenzen festlegen.
- [ ] **SDP-026** Präsentationsarchitektur: Single Window, Multi Window, Tabs, modale/nichtmodale Dialoge, Kontextmanagement, Konflikte, ungespeicherte Daten, Sitzungswiederherstellung.
- [ ] **SDP-027** Informationsskalierbarkeit: Filter, Suche, Favoriten, Archiv, gespeicherte Ansichten; explizite Darstellung aktiver Einschränkungen.
- [ ] **SDP-028** Barrierefreiheit und individuelle Anforderungen als Querschnittsthema in allen Arbeitssträngen berücksichtigen.

## 7. Forschung, Wissensverwaltung und Ethik

- [ ] **RES-001** Leichtgewichtige Wissensverwaltung für Literatur, Normen, Hypothesen, Beobachtungen, Experimente und daraus abgeleitete Entscheidungen planen. Zunächst Markdown; kein eigenes großes Softwaresystem voraussetzen.
- [ ] **RES-002** Wissenschaftliche Quellen strukturiert erfassen: Titel, Autoren, Datum, DOI/URL, Methodik, Stichprobe, Ergebnisse, Grenzen, Übertragbarkeit, SASD-Ableitung, Validierungsstatus.
- [ ] **RES-003** ISO 9241 (insb. Teile 11, 110, 115) sowie einschlägige Accessibility-Richtlinien systematisch auswerten, sofern Volltexte zugänglich sind. Fehlenden Zugriff kennzeichnen.
- [ ] **RES-004** Forschungsradar für HCI, Ergonomie, Unterbrechungen, adaptive Oberflächen und Usability erwägen. Aktuelle Studien und ältere robuste Befunde berücksichtigen; Preprints von begutachteter Forschung unterscheiden.
- [ ] **RES-005** Vorläufige Datenschutz- und Ethik-Checkliste für Experimente erstellen: Zweck, Einwilligung, Datenfluss, Speicherfristen, Löschung, Risiken, Abbruch, Dritte im Kamerabild, keine Mitarbeiterüberwachung. Vor einem Versuch mit Personen anwenden.
- [ ] **RES-006** SASD Ethics Standard später einbinden. Bis dahin Selbstprüfung und Entscheidungsprotokoll; für risikoreiche Forschung nach Möglichkeit unabhängige Rückmeldung. Keine Behauptung unabhängiger Kontrolle oder rechtlicher Konformität.
- [ ] **RES-007** Einheitliches Format für kleine A/B-Experimente, Aufgabenstellung, Erfolgskriterien, Messgrenzen, Akzeptanz und dokumentierte Negativergebnisse entwickeln. Einzeltests als explorativ kennzeichnen.

Stand zu RM-06 (RES-001, RES-002, RES-007): [Evidenzregister und Versuchsentwurf VAL-01](research/VALIDATION-EVIDENCE.de.md) liegen vor. Die Varianten A und B sind technisch geprüft. Ergebnisse mit Teilnehmenden stehen aus.

## 8. Spätere organisatorische Entscheidungen

- [ ] **SDP-040** Eigenständiges Repository nutzen; Ablage, langfristige Sprachstrategie und Verlinkung mit SASD-Projekten bestätigen. Die vorliegende Struktur ist ein Vorschlag; der GitHub-Publikationsstatus ist separat zu prüfen.
- [ ] **SDP-041** Ausgereifte Empfehlungen in Guidelines und Design Patterns überführen.
- [ ] **SDP-042** Verbindlichkeit und mögliche Integration in den SASD Development Standard erst bei ausreichender Reife bewerten; keine künstlichen Zeit- oder Umsetzungsvorgaben.
- [ ] **SDP-043** Relevante Verbesserungen in konkreten Produktprojekten bei erkannten Problemen oder passenden Entwicklungszyklen verfolgen. PIMS bleibt hier ein Beispiel, kein Änderungsauftrag.

## 9. Quellen für die nächste Recherche

Die folgenden Links sind ein kleiner Einstieg, keine vollständige Literaturauswertung. Technische Dokumentationen belegen Verfügbarkeit bzw. Schnittstellen, nicht den ergonomischen Nutzen einer Gestaltung.

- Microsoft WPF Expander: https://learn.microsoft.com/en-us/dotnet/desktop/wpf/controls/expander
- Microsoft WinUI Expander: https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander
- Windows Kamera-Datenschutz: https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy
- MDN MediaDevices.getUserMedia: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
- W3C Media Capture and Streams: https://www.w3.org/TR/mediacapture-streams/
- Microsoft Ambient light sensors: https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/ambient-light-sensors
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- ISO 9241-11: https://www.iso.org/standard/63500.html
- ISO 9241-110: https://www.iso.org/standard/75258.html

## 10. Arbeitsweise

Den nächsten überschaubaren Abschnitt auswählen, die Fragestellung konkretisieren, eine kleine nutzbare Lösung oder Untersuchung erarbeiten und die Erkenntnisse zurückführen. Mehrere Iterationsschleifen sind ausdrücklich vorgesehen. Noch nicht validierte Ideen bleiben als Hypothesen sichtbar. Die Philosophie soll bereits jetzt helfen, nicht erst nach Abschluss sämtlicher Forschungsarbeiten.


## 11. Ergänzungen zur Vollständigkeit des Backlogs

- [ ] **SDP-007** Dashboard als begrüßenden Einstieg und Übersicht erhalten; Startseite versus Wiederaufnahme als produktabhängige Option prüfen.
- [ ] **SDP-008** Bildschirmtypen, klassische Desktop-Bedienmuster, responsive Web-/Mobilansichten, visuelle Ruhe und Informationsdichte untersuchen.
- [ ] **SDP-029** Anforderungen an Versionswechsel, Wiedererkennung, selten genutzte Funktionen und langfristige Beherrschbarkeit messen.
- [ ] **SDP-030** UI-Erweiterungen in KI-gestützter Entwicklung auf unnötige permanente Bedienelemente prüfen; Platzierungsentscheidung explizit dokumentieren.
- [ ] **SDP-031** Rollen, Erfahrung, situative Belastung und individuelle Vorlieben getrennt betrachten; keine erzwungene Expertenklassifizierung.
- [ ] **URT-008** Ein-Monitor-MVP und plattformspezifische Grenzen prüfen; Mehrmonitorbetrieb später; keine automatische Bewertung außerhalb einer genehmigten Sitzung.
- [ ] **URT-017** Validieren, ob Messinstrument und Statusindikator selbst das Nutzerverhalten verändern; Messlücken und Ausfälle ausweisen.
- [ ] **VIS-009** Kalibrierung unabhängig von Kamera- und Monitoreinstellungen prüfen; Referenzen und Vergleichsmessungen planen.
- [ ] **AUI-009** Selbstlernende UI separat von regelbasierter Umweltanpassung vertiefen; Marketingaussagen nur anhand belegter Ergebnisse.
- [ ] **AUI-010** Individuelle Barrierefreiheit, Konfigurationskosten, Akzeptanz und Rückkehr zur vertrauten Ansicht prüfen.
- [ ] **RES-008** Forschungsfragen in getrennten Projektchats vertiefen; Ergebnisse, Aufgaben-IDs und Entscheidungen in dieses Repository zurückführen.
- [ ] **RES-009** Bei Forschung mit Personen Risiko und Einwilligung prüfen; fehlende unabhängige externe Kontrolle offen benennen; keine Freigabe bei unvertretbaren oder ungeklärten Risiken.
- [ ] **RES-010** Methoden für langfristige Beobachtungen und qualitative Rückmeldungen entwickeln; Abbruch und negative Ergebnisse festhalten.

## 12. Zuordnung zu Arbeitsdokumenten

| Bereich | Dokument | Aufgaben |
|---|---|---|
| Philosophie, Guidelines, Review | [Guidelines](guidelines/SCREEN-DESIGN.de.md), [Review](templates/SCREEN-DESIGN-REVIEW.de.md) | SDP-001–008, 020–024, 027–031 |
| Komplexitätsverlagerung und Akzeptanz | [Forschungsfragen](research/COMPLEXITY-AND-ACCEPTANCE.de.md) | SDP-004–005, 010–014, 025 |
| Eye-Tracking | [Subprojekt](subprojects/EYE-TRACKING.de.md) | URT-* |
| Visuelle Umgebung/Farblehre | [Subprojekt](subprojects/VISUAL-ENVIRONMENT.de.md) | VIS-* |
| Adaptive und selbstlernende UI | [Subprojekt](subprojects/ADAPTIVE-INTERFACES.de.md) | AUI-* |
| Architektur | [Architektur](architecture/PRESENTATION-ARCHITECTURE.de.md) | SDP-026 |
| Forschung und Ethik | [Agenda](research/RESEARCH-AGENDA.de.md), [Quellen](research/SOURCES.de.md), [Ethik](ethics/RESEARCH-ETHICS.de.md) | RES-* |
| Organisation | [Entscheidungen](decisions/FOUNDATION-DECISIONS.de.md) | SDP-040–043 |

Keine der neuen Aufgaben ist durch die bloße Erstellung der Dokumente experimentell erledigt.

## 13. Stand der Repository-Initialisierung – 2026-12-18

SDP-040: Repository und vollständige englische/deutsche Dokumentation etabliert. Siehe [Übernahmeprotokoll](decisions/REPOSITORY-INITIALIZATION.de.md); verbleibende Verlinkung und Automatisierungsfragen werden getrennt verfolgt, die Aufgabe bleibt offen. Alle ursprünglichen 74 Aufgaben behalten ihre IDs und ihren offenen Status.

Stand zu RM-03 (SDP-007, SDP-008, SDP-027): Die [Gestaltungshilfe](guidelines/DASHBOARD-SCOPE.de.md) und die Soll-Ergebnisse für den synthetischen Prüffall liegen vor. Für SDP-014 und SDP-031 beschreibt die [Gestaltungshilfe zu Aufgabenansichten](guidelines/TASK-VIEWS.de.md) Zustands-, Zugriffs- und Fokusprüfungen. Die fünf Fälle zu Aufgabenansichten bestanden im Browserprototyp. Die [sechs Schritte zu Dashboard und Filtern](guidelines/DASHBOARD-SCOPE.de.md#technischer-probelauf--2026-12-18) bestanden ebenfalls im Browserprototyp. Prüfungen der Gebrauchstauglichkeit und des Produkttransfers bleiben offen.

## Stand zu RM-05

SDP-026: [Entwurf und Rückkehrkontext](architecture/WORK-CONTINUITY.de.md) sind konkretisiert. Wiederholte Revisionskonflikte und der getrennte Abgleich wurden im Browserprototyp geprüft. Die Wiederaufnahme nach Browserneustart wurde ebenfalls geprüft. Sieben Fälle zur Fensterwiederherstellung sind in der Simulation geprüft. Berechtigungen und nativer Fensterlebenszyklus bleiben offen.

## 14. Arbeitsstand zur vorgeschlagenen Iteration 0.2 — 2026-12-18

- SDP-003, SDP-024, SDP-026 und SDP-027: [Gestaltungsempfehlungen](guidelines/SCREEN-DESIGN.de.md) um Auswahlkriterien für Orientierung, Navigation, Wiederaufnahme und Komponentensichtbarkeit ergänzt. Konkrete Produktentscheidungen und Nachweise bleiben offen.
- SDP-002: [Review](templates/SCREEN-DESIGN-REVIEW.de.md) um einen kurzen Durchgang ab Direkteinstieg und nach Unterbrechung ergänzt. Die Anwendung in einem Produktzyklus steht aus.
- SDP-004, SDP-005 und SDP-010–012: [Versuchsplan](research/DESKTOP-EXPANDER-PILOT.de.md) für einen einzelnen Desktop-Expander liegt zur Prüfung vor. Der [technischer Probelauf](research/DESKTOP-EXPANDER-PILOT.de.md#technischer-probelauf--2026-12-18) mit synthetischen Daten ist dokumentiert. Die manuelle Prüfung mit Browser, Tastatur und Screenreader steht aus. Akzeptanz nach Gewöhnung (SDP-013) und Expertenansichten (SDP-014) bleiben eigenständige Fragen.
- SDP-001 bleibt zur gemeinsamen Prüfung offen. Der Stand aller ursprünglichen 74 Aufgaben wird durch diesen Entwurf nicht auf erledigt gesetzt.

## Stand zu RM-04 — 2026-12-19

SDP-020 und SDP-028: [Eingabevalidierung](guidelines/INPUT-VALIDATION.de.md) im Browserprototyp geprüft. Gesprochene Screenreader-Rückmeldung und Belastungsvergleich stehen aus. Für SDP-021 und SDP-022 ist eine tastaturzugängliche Hilfe mit sichtbarer Vorlagenherkunft und ausdrücklicher Übernahme im Musterformular geprüft. Für SDP-023 ist Speichern über Schaltfläche und formularbezogenes Kürzel geprüft. Weitere Befehlswege, Lernbarkeit und reale Kürzelkonflikte stehen aus.

## Stand RM-10 — 26.12.2026

Die [Reifeprüfung](decisions/RM-10-READINESS.de.md) dokumentiert zehn Teilpakete RM-10.01 bis RM-10.10. SDP-001 (gemeinsame Foundation-Prüfung), SDP-042 (Entscheidung über späteren Standard) und die übrigen Originalaufgaben bleiben offen. D-32 ist ein Entscheidungsvorschlag, keine Freigabe. Die priorisierten Folgearbeiten sind verknüpft; insbesondere neue Browserläufe, reale Hilfsmittel-/Produktprüfungen, gegebenenfalls freigegebene Teilnehmervergleiche und der ausdrückliche Inhaberentscheid. Keine Checkbox einer der 74 bestehenden Aufgaben wurde geändert.


Nach Integration: [RM-10-Nachprüfung](research/RM-10-FOLLOWUP-2026-12-26.de.md) dokumentiert neuen technischen Nachweis und offene Praxis-/Inhaberkriterien; alle 74 Checkboxen unverändert.

[RM-11-Kandidat](guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) ergänzt freiwillige Evidenzübergabe; keine neue Pflicht, keine Änderung der Originalaufgaben.

[RM-12-Kandidat](guidelines/CONTEXT-INTEGRITY.de.md) ergänzt technischen Nachweis für SDP-024, SDP-026 und SDP-027 (12/12 Modelltests, 6/6 Browserdurchgänge); keine dieser oder anderer Originalaufgaben abgeschlossen. Nativer Produkt-/Hilfsmittelnachweis offen.

[RM-13-Kandidat](guidelines/UNCERTAIN-OPERATION.de.md) ergänzt technischen Nachweis für SDP-024, SDP-025, SDP-026 und SDP-028 (15/15 Modelltests, 6/6 Browserdurchgänge); keine dieser oder anderer Originalaufgaben abgeschlossen. Dauerhafter Dienst und tatsächliche Ergonomie-/Hilfsmittelnachweise offen.

[RM-14-Kandidat](guidelines/BATCH-SCOPE.de.md) ergänzt technischen Nachweis für SDP-024, SDP-026, SDP-027 und SDP-028 (16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich); keine dieser oder anderer Originalaufgaben abgeschlossen. Echte Produkt-/Dienst-, Ergonomie- und Hilfsmittelnachweise offen.

[RM-15-Kandidat](guidelines/ACTION-REVERSAL.de.md) ergänzt technischen Nachweis für SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 (16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich); keine dieser oder anderer Originalaufgaben abgeschlossen. Echte Produkt-/Dienst-, Ergonomie- und Hilfsmittelnachweise offen.

[RM-16-Kandidat](guidelines/JOB-CONTROL.de.md) ergänzt technischen Nachweis für SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 (20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich); keine dieser oder anderer Originalaufgaben abgeschlossen. Echte Produkt-/Dienst-, Ergonomie- und Hilfsmittelnachweise offen.

[RM-17-Kandidat](guidelines/NOTICE-MANAGEMENT.de.md) ergänzt technischen Nachweis für SDP-020, SDP-021, SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 (24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich); keine dieser oder anderer Originalaufgaben abgeschlossen. Echte Produkt-/Dienst-, Ergonomie- und Hilfsmittelnachweise offen.

[RM-18-Abschlusskandidat](decisions/RM-18-READINESS.de.md) konsolidiert die bisherigen Nachweise bei unveränderten IDs und ergänzt [Produkttransferprüfungen](templates/PRODUCT-TRANSFER-CHECKLIST.de.md). 23/23 Prüfscripte bestanden einschließlich RM-12-Sicherung bei Ungewissheit. Keine Originalaufgabe abgeschlossen; tatsächliche Produkt-/Hilfsmittelnachweise, Inhaber- und Forschungsentscheidungen bleiben offen.
