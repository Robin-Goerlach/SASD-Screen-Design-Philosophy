# Präsentationsarchitektur – offene Gestaltungs- und Architekturfragen

Stand 0.1 · Diskussion, keine Architekturvorgabe. Zuordnung: SDP-P07, SDP-026 und SDP-030.

## 1. Vom Arbeitsablauf zur Architektur

Eine visuelle Schnittstelle ist nicht nur Gestaltung, sondern beeinflusst die technische Struktur. Die fachliche Aufgabe und parallele Arbeitsweise bestimmen die geeignete Fensterarchitektur, nicht umgekehrt. Ein späterer Wechsel kann erheblichen Umbau der Präsentationsschicht erfordern. Daher früh Optionen prüfen, aber nicht alles auf Vorrat abstrahieren.

| Architektur | Nutzen | Risiko |
|---|---|---|
| Single Window mit wechselnden Views | Übersichtlicher zentraler Kontext | Wechsel zwischen parallelen Aufgaben |
| SDI | Ein Dokument pro Hauptfenster | Verteilung auf viele Fenster |
| MDI | Mehrere interne Dokumentfenster | Verschachtelte Fensterverwaltung |
| TDI/Tabbed Workspace | Mehrere offene Kontexte | Tab-Überlastung |
| Multi Window | Vergleich, paralleles Arbeiten, mehrere Monitore | Konflikte, Positionierung, Fokus und Orientierung |
| Dockable Workspace | Individuelle Arbeitsumgebung | Einrichtungsaufwand und Layoutkomplexität |
| Dialog-/Wizard-basiert | Abgegrenzter oder geführter Vorgang | Unterbrechung der Arbeit, starre Abfolge |
| Hybrid | Aufgabenangemessene Kombination | Mehrere konsistente Interaktionsmodelle nötig |

PIMS nur als Gedankenexperiment: Anforderung bearbeiten, Architekturentscheidung lesen, Pflichtenheft betrachten, Abhängigkeiten prüfen. Single Window bietet einen klaren Kontext, Tabs ermöglichen offene parallele Kontexte, separate Fenster ermöglichen direkten Vergleich. Keine tatsächliche Produktentscheidung.

## 2. Verantwortlichkeiten statt vorgeschriebener Klassen

- Application Shell: stabile Grundstruktur, Hauptnavigation, Dashboard und Workspace-Host.
- Feature Presentation: Views, ViewModels/Presenter und Präsentationszustand; fachlicher Use Case nicht an Fensterinstanz koppeln.
- Navigation, Context und Breadcrumb: logischer Pfad, tatsächlicher Verlauf, Objektidentität und nächste Aktionen trennen.
- Workspace, Window, Dialog: unabhängige Kontexte, Lebenszyklus, Modals, Fokus, Position und Multi-Monitor-Verhalten; auf einem Monitor sicher wieder öffnen.
- Command Registry: ein fachlicher Befehl, mehrere geeignete Auslöser; aktiven Kontext klar bestimmen.
- View State, Session: Entwürfe, Dirty-State, Auswahl, Scrollposition, Filter, Sitzung; Wiederherstellung ohne stille Datenüberschreibung.
- Presentation Profiles, Component Registry, Layout und Preferences: Anzeige- und Dichtemodi, Ein-/Ausblenden, benutzergesteuerte Anordnung; keine verstreute unkontrollierte Expert-Mode-Logik.
- Query/Search Services, Presentation Models und Saved Views: zielgerichteter Ausschnitt großer Datenbestände, sichtbare Filter; vollständiger fachlicher Datenbestand bleibt unabhängig.
- Accessibility und optionale Adaptation Engine: zugängliche Interaktion, nachvollziehbare Vorschläge, keine Rechteausweitung.

Nicht jede Verantwortung erfordert eine Klasse oder einen Dienst. Der Application Layer stellt Use Cases bereit; Domain und Infrastruktur sichern Fachregeln, Persistenz und Zugriff. Präsentationspräferenzen sind keine Autorisierungsentscheidung. Mehrere Ansichten sollen sich auf denselben fachlichen Zustand beziehen, aber unabhängige Bearbeitungskontexte haben können. Keine Datenhoheit in einem Fenster.

## 3. Mehrfensterbetrieb und Konsistenz

Wenn ein Objekt in Dashboard, Liste und Editor angezeigt wird, müssen Änderungen korrekt propagiert werden. Leseansichten aktualisieren, offene Entwürfe nicht unbemerkt überschreiben. Optimistische Nebenläufigkeitskontrolle, Konfliktanzeige, Undo/Redo-Kontext, Schließen mit ungespeicherten Änderungen, unabhängige Fensterlebenszyklen und Wiederherstellung prüfen. Bei SASD Workbench existieren dokumentierte Grundlagen für optimistische Nebenläufigkeitskontrolle und Schutz ungespeicherter Editorinhalte; tatsächliche Übertragbarkeit prüfen.

Weitere Prüfpunkte: Ressourcen und Event-Abonnements beim Schließen freigeben, Tastaturbefehle nur auf richtigen Kontext anwenden, Versionswechsel gespeicherter Layouts behandeln, fehlerhafte gespeicherte Fensterpositionen zurücksetzen. Web, Desktop und Mobile besitzen unterschiedliche Möglichkeiten, z.B. Browser-Tabs und OS-Fenster.

## 4. Proportionalität

P1 einfaches Werkzeug; P2 Hauptfenster mit Ansichten und Dialogen; P3 mehrere Arbeitsbereiche/Tabs; P4 Mehrfenster- und Workspace-Management; P5 konfigurierbare erweiterbare Arbeitsumgebung. Dieses Modell ist eine Diskussionshilfe, keine Reife- oder Qualitätsrangfolge. Ein Taschenrechner benötigt keine allgemeine Workspace-Plattform. Bei komplexen Research- oder Engineering-Tools können unabhängige Kontexte sinnvoll sein.

[Entwurfserhalt beim Ansichtswechsel](WORK-CONTINUITY.de.md) konkretisiert die Zuständigkeit für Arbeitskontext, Entwurf und Revisionskonflikte.

## 5. Offene Forschungsfragen

Wie spät kann die Host-Entscheidung (eingebettete View, Tab, Fenster) getroffen werden? Welche Interaktionskosten entstehen bei Multi Window? Welcher technische Aufwand ist gerechtfertigt? Welche Informationen müssen in jedem Fenster stabil bleiben? Welche Muster lassen sich plattformübergreifend übertragen, welche nicht? Wie beeinflussen Darstellungsmodi, Konfiguration und Adaptivität die Testbarkeit? Wie lassen sich Architekturänderungen mit vorhandenen Produktzyklen verbinden?

Ergebnisse als konkrete Architekturentscheidung im jeweiligen Produkt dokumentieren. Keine aktuelle Implementierung gefordert.
