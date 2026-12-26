# Erste praktische Screen Design Guidelines

Stand 0.1 · vorläufige Empfehlungen, keine verbindliche Norm. Grundlage: [Philosophie](../PHILOSOPHY.de.md). Bei Zielkonflikten den Nutzungskontext, Risiken und beobachteten Nutzen höher gewichten als formale Einhaltung eines Musters.

## 1. Einstiegsseiten und Dashboard

Ein Dashboard begrüßt den Anwender, vermittelt Zustand, Orientierung, Handlungsbedarf und einen Weg zur nächsten Arbeit. Die FRITZ!Box ist ein inspirierendes Beispiel für die Trennung von Überblick und Detailkonfiguration. Ein Dashboard kann selbst der Produktzweck sein (Personal Desktop Dashboard); für Taschenrechner oder einen konzentrierten Editor kann der direkte Arbeitsplatz geeigneter sein. Wiederaufnahme des zuletzt verwendeten Arbeitskontextes ist eine Option, kein allgemeiner Ersatz für Dashboards.

- Zusammenfassungen, relevante Aktivitäten, nächste Meilensteine, priorisierte Hinweise und Zugänge zu Arbeitsbereichen statt vollständiger Tabellen, Editoren und Konfigurationen.
- Begrenzte Vorschauen mit erkennbarer Gesamtmenge; nicht jede Kennzahl braucht eine Kachel oder ein Diagramm. Platz darf frei bleiben. Hierarchie, Typografie, Abstände und Farbe sollen die Bedeutung vermitteln.
- Bei neuen Features zunächst entscheiden, in welchem fachlichen Bereich der Befehl sinnvoll ist. Dashboard-Fläche wächst nicht automatisch mit dem Funktionsumfang.
- Warnungen mit klarer Bedeutung und nächster Aktion; kritische Warnungen nicht hinter Detailbereichen verbergen. Routinezustände nicht permanent alarmierend darstellen.

Die [Gestaltungshilfe zu Dashboard und Filtern](DASHBOARD-SCOPE.de.md) zeigt am selben Datenbestand, wie Zusammenfassung, Filter, Trefferliste und Archiv zusammenpassen.

## 2. Bildschirmtypen und Aufgabenorientierung

| Typ | Primärer Zweck |
|---|---|
| Dashboard | Orientierung und Übersicht |
| Workspace | Fachliche Tätigkeit, ggf. mehrere Werkzeuge |
| Explorer | Informationen suchen, auswählen und strukturieren |
| Editor | Inhalte bearbeiten |
| Inspector | Details des ausgewählten Objekts |
| Wizard | Durch einen abgegrenzten Vorgang führen |
| Report | Auswertung und Analyse |
| Settings | Präferenzen und Konfiguration |
| Administration | Technische Verwaltung |

Nicht jeder Typ braucht einen eigenen Bildschirm. Entscheidend ist, dass der Hauptzweck erkennbar bleibt. Die UI ist kein grafisches Abbild der Datenbank oder der internen Modulstruktur. Öffentliche Webseiten, Produktseiten, Kundenportale, fachliche Webanwendungen, Monitoring und Administration besitzen unterschiedliche Ziele. Rollen und fachliche Aufgaben können unterschiedliche Einstiegsansichten erfordern; Rollenrechte bleiben davon unabhängig.

## 3. Orientierung, Navigation und Handlungsführung

Der Benutzer soll jederzeit erkennen: wo er sich befindet, welches Objekt und Projekt betroffen sind, was er gerade tut, was gespeichert ist, welche sinnvollen nächsten Schritte bestehen und wie er sie erreicht. Unter Zeitdruck, Unterbrechung und bei ähnlichen Fenstern besonders wichtig.

| Element | Frage | Gestaltungshinweis |
|---|---|---|
| Breadcrumb | Wo bin ich in der fachlichen Struktur? | Logischer Pfad, navigierbare Vorfahren, auch auf Desktop; nicht mit Verlauf verwechseln |
| Zurück/Verlauf | Wie kam ich hierher? | Bei Einstieg aus Suche sinnvoll zum Suchzustand zurückkehren |
| Hauptnavigation | Welche Bereiche existieren? | Stabile Position und verständliche Begriffe |
| Fenstertitel/Tabs | Welcher Kontext ist offen? | Objekt und Projekt auch in eigenständigem Fenster erkennbar |
| Status/Dirty-State | Was ist gespeichert? | Sichtbarer Zustand, Fehler und Konflikte |
| Prozessanzeige | Wie weit bin ich? | Bei linearem Vorgang, nicht für beliebige kreative Arbeit erzwingen |
| Nächste Aktion | Was kann ich jetzt tun? | Erkennbarer Weg und verständliche Folgen; keine unnötig starre Reihenfolge |

Hypothetisches PIMS-Beispiel: `Start › Projekte › Projekt Alpha › Anforderungen › REQ-042`. Bei Aufruf aus globaler Suche beschreibt der Breadcrumb weiterhin die fachliche Zugehörigkeit, Zurück dagegen den realen Verlauf. Bei kleinen Werkzeugen ohne Hierarchie genügen Titel und Status.

Unterbrechungen: Kontext, Suchergebnis, aktive Filter, Scroll-/Cursorposition und bei Bedarf Entwürfe erhalten. Unsaved-State und Wiederaufnahme müssen auch bei mehreren Fenstern erkennbar bleiben. Keine blinde Wiederherstellung veralteter Daten; Konflikte sichtbar behandeln.

### Orientierungshilfe nach der Frage des Anwenders wählen

- **Breadcrumbs sind sinnvoll, wenn** Anwender häufig unterhalb der obersten Ebene einsteigen und eine fachlich sinnvolle übergeordnete Ebene ein nützliches Ziel ist. Den Pfad auch beim Direkteinstieg aus dem fachlichen Kontext ableiten. Gehört ein Objekt zu mehreren Projekten, die aktuelle Zuordnung ausdrücklich kennzeichnen. In einem kleinen Editor mit einem Arbeitsbereich können Titel und Status genügen.
- **Den tatsächlichen Weg bei Bedarf wiederherstellen.** Im PIMS-Beispiel kann „Zurück“ von REQ-042 zur Suchanfrage mit ihren Filtern und dem ausgewählten Treffer führen. Ein Klick auf „Projekt Alpha“ im Breadcrumb öffnet das Projekt. Bei einem Direktlink fehlt unter Umständen ein Verlauf innerhalb der Anwendung. Dann einen ausdrücklich benannten Weg anbieten, etwa „Projekt öffnen“.
- **Geltungsbereich und Zustand über Ansichten hinweg sichtbar halten.** Gleichnamige Einträge durch Titel wie „Alpha · REQ-042“ und „Beta · REQ-042“ unterscheiden. „Ungespeicherte Änderungen“, „Wird gespeichert“, „Gespeichert“ oder den konkreten Fehler bzw. Konflikt am betroffenen Objekt anzeigen. Bei der Rückkehr zur Ergebnisliste Filter und Trefferzahl zeigen. Fällt ein geänderter Eintrag aus der Trefferliste, die aktive Einschränkung erklären und einen Weg zum Einblenden anbieten.
- **Wiederaufnahme ermöglichen.** Nach Fenster- oder Projektwechsel relevante Auswahl, Entwurf, Filter und Position wiederherstellen, soweit es für die Aufgabe praktikabel ist. Bei einer zwischenzeitlichen Änderung oder verlorenen Berechtigung zeigen, welcher Kontext wiederherstellbar ist, und einen konkreten Schritt wie „Konflikt prüfen“ anbieten. Der Speicherstatus muss zur tatsächlich gespeicherten Version passen.
- **Nächste Aktion und deren Geltungsbereich zeigen.** Bei einem linearen Import den aktuellen Schritt, noch offene Voraussetzungen und verfügbare Aktionen anzeigen. Im offenen Arbeitsbereich sinnvolle Alternativen anbieten, etwa „Weiter bearbeiten“ oder „Änderungen prüfen“. Beim Archivieren vor der Bestätigung Projekt und Objekt nennen und die Folge erklären. Ein bloßes „Weiter“ oder eine Statusanzeige ohne Handlungsweg lässt den nächsten Schritt offen.

In schmalen Fenstern müssen aktuelles Projekt und Objekt erkennbar bleiben. Werden übergeordnete Links gekürzt oder eingeklappt, diese erreichbar halten und den Zugriff per Tastatur, Vergrößerung und assistiver Technik prüfen. Im Web orientieren sich der benannte Navigationsbereich und die Kennzeichnung der aktuellen Seite am Breadcrumb-Muster des W3C. Native Desktop-Anwendungen verwenden die entsprechenden Vorkehrungen des Toolkits und prüfen sie auf den unterstützten Plattformen. Siehe [Quellenregister](../research/SOURCES.de.md).

## 4. Informationsskalierbarkeit und Relevanz

Funktionale Komplexität und informationelle Komplexität sind verschieden. Ein einfacher Bildschirm mit tausenden Objekten kann überfordern. Suchfunktionen, Filter, Gruppierung, Sortierung, Favoriten, zuletzt bearbeitete, aktive und archivierte Objekte sowie gespeicherte Ansichten sind mögliche funktionale Anforderungen eines Produktes, keine allgemeine Pflicht. Die Philosophie liefert das übertragbare Ziel: persönliche, zeitliche, fachliche, situative, organisatorische, historische und dringlichkeitsbezogene Relevanz sichtbar machen.

Beispiel PIMS: fünf ausgewählte Projekte mit umfangreichen Fachdetails oder viele Projekte mit knappen Basisinformationen; beides kann sinnvoll sein. Bei gefilterten Daten die Auswahl, Trefferzahl und Möglichkeit zum Zurücksetzen erkennbar machen. Archivierung ist keine Löschung. Keine heimliche Reduktion des Bestandes durch Relevanzalgorithmen. Seltene Informationen können entscheidend sein.

## 5. Bedarfsgerechte Sichtbarkeit und Komponentenreduktion

| Muster | Sinnvoll wenn | Gegenrisiko |
|---|---|---|
| Expander/Akkordeon | Zusammengehörige Details selten benötigt | Fehler und Funktionen verborgen, zusätzlicher Suchaufwand |
| Registerkarte | Gleichwertige Bereiche, häufige Wechsel | Zu viele Tabs, wichtige Informationen nicht gleichzeitig sichtbar |
| Seitenpanel/Inspector | Kontextbezogene Details | Weniger Platz für Kerninhalt |
| Modaler Dialog | Kurzer, abgegrenzter Vorgang | Unterbricht und blockiert andere Arbeit |
| Nichtmodales/separates Fenster | Parallele Arbeit oder Vergleich | Fensterchaos, Kontextverlust |
| Kontextmenü | Objektbezogene Befehle | Geringe Entdeckbarkeit |
| Menü und Symbolleiste | Gesamtzugriff bzw. häufige Befehle | Überfrachtung oder lange Wege |
| Befehlssuche | Seltene Funktionen | Nutzer kennt Suchbegriff nicht |
| Wizard | Abgegrenzter komplexer Prozess | Zu starre Reihenfolge |
| Zusammenfassung/Detail | Große Informationsbestände | Entscheidende Einzelwerte fehlen |

Sichtbare Komponenten reduzieren, ohne bloß Komplexität zu verlagern. In geschlossenen Abschnitten Status und Fehler nach außen signalisieren; bei Bedarf direkt zum betroffenen Feld navigieren. Keyboard-Fokus, Screenreader-Zustand, konsistente Abstände und verständliche Bezeichnungen berücksichtigen. Keine pauschale Kachelzahl, Fensterzahl oder maximale Klickzahl. Klassische Desktop-Muster (TreeView, Statusleiste, Menüs, Kontextmenüs, Docking) gleichberechtigt mit Webmustern betrachten. Die Häufigkeit von Akkordeons im Desktop gegenüber Web ist eine offene empirische Frage.

### Entscheiden, welche Informationen sichtbar bleiben

| Situation | Naheliegendes Muster | Vor der Übernahme prüfen |
|---|---|---|
| Häufige Nutzung, kritische Warnung, Abhängigkeit für den nächsten Schritt oder wiederkehrender Vergleich | Relevante Felder oder Zusammenfassung sichtbar halten | Lassen sich dichte Details auslagern, ohne einen handlungsrelevanten Wert zu verdecken? |
| Selten benötigte, zusammengehörige Details mit verständlicher Bezeichnung und geringem Vergleichsbedarf | Expander oder Akkordeon | Kann ein neuer Anwender sie finden? Falls zwei Abschnitte verglichen werden, können beide offen bleiben? |
| Gleichrangige, unabhängige Bereiche, die abwechselnd genutzt werden | Registerkarten | Bleiben Position und Entwurf je Registerkarte erhalten und sind wichtige Zustände auch bei inaktiven Karten erkennbar? Eine geteilte Ansicht erwägen, wenn man häufig direkt vergleichen muss. |
| Details zur jeweils aktuellen Auswahl | Seitenpanel | Bleibt das Zielobjekt bei einem Auswahlwechsel erkennbar? Kann der Anwender das Panel im schmalen Fenster öffnen und verlassen, ohne die Stelle zu verlieren? |
| Nachrangiger, objektbezogener Befehl | Kontextmenü | Gibt es für wichtige oder wenig bekannte Befehle einen auffindbaren Weg über Menü, Symbolleiste oder einen gleichwertigen Zugang? |
| Eine Entscheidung ist vor dem Fortfahren erforderlich | Kurzer modaler Dialog | Sind Ziel, Wirkung und Abbruchmöglichkeit klar? Kehrt der Fokus zu einem verlässlichen Bedienelement zurück? |
| Parallele Prüfung oder längerer Vergleich | Nichtmodaler Dialog oder separates Fenster | Ist das bearbeitete Objekt immer eindeutig? Sind beide Kontexte auf einem Bildschirm nutzbar und ihre Entwürfe ohne stilles Überschreiben wiederherstellbar? |

Beispiel: Selten genutzte Angaben können unter „Lieferdetails“ stehen. Bei einem ungültigen Liefercode „Lieferdetails · 1 Fehler“ anzeigen und aus der Fehlerübersicht einen Sprung anbieten, der den Abschnitt öffnet und das Feld fokussiert. Ein häufig verglichenes Lieferziel sichtbar lassen. Ein zweites Fenster würde Platz gewinnen, aber Fensterwechsel und erneute Orientierung erfordern. Wird ein Bereich geschlossen, während sein Inhalt den Fokus hat, den Fokus zum zugehörigen Bedienelement zurückführen. Aufklappzustand, Fehleransagen, Tastaturbedienung und kleine Fenster prüfen. Für das Webmuster siehe [Quellenregister](../research/SOURCES.de.md).

Einen konkreten Arbeitsvorgang in der bisherigen und geplanten Anordnung vergleichen. Erfassen, welche Angaben übersehen werden, wie die Arbeit nach Unterbrechungen weitergeht und was der Anwender suchen oder im Kopf behalten muss. Aufwand beim ersten Auffinden und bei wiederholter Nutzung zusammen mit dem Platzgewinn betrachten. Der [Screen Design Review](../templates/SCREEN-DESIGN-REVIEW.de.md) und der [Desktop-Expander-Versuchsplan](../research/DESKTOP-EXPANDER-PILOT.de.md) zeigen, wie sich diese Abwägungen prüfen lassen.

## 6. Mehrschichtige Expertenansichten

Die Expertenschaltung der FRITZ!Box ist eine Inspiration. Mögliche Ebenen: Guided (Hilfestellung), Standard (reguläre Bedienung), Advanced (erweiterte Fachfunktionen), Expert (spezialisierte Werkzeuge), Diagnostic (technische Zustände). Die Zahl und Bezeichnung sind Vorschläge. Der Anwender kann fachlich Experte und bezüglich der Software Anfänger sein. Je nach Aufgabe kann er unterschiedliche Tiefe bevorzugen.

Informationsmenge, Informationstiefe, Funktionsangebot, Dichte, Führung und Fensterorganisation voneinander trennen. Standardansicht soll keine künstlich minderwertige Anwendung sein; erweiterte Funktionen bleiben auffindbar. Moduswechsel sichtbar, reversibel und ohne Rechteänderung; bevorzugten Modus gegebenenfalls speichern. Kritische Zustände nicht verstecken. Focus, Compact, Presentation und Custom Workspace sind unabhängige optionale Ausprägungen, keine verpflichtenden Modi.

Die [Gestaltungshilfe zu aufgabenbezogenen Ansichten](TASK-VIEWS.de.md) konkretisiert den Wechsel zwischen Standardansicht und Diagnose mit getrennten Tab-Zuständen, unveränderten Berechtigungen und einem direkt erreichbaren Fehler.

## 7. Eingabeergonomie, Farbe und Validierung

| Zustand | Vorschlag |
|---|---|
| Neues Pflichtfeld | Neutral und als Pflichtfeld gekennzeichnet |
| Eingabe unvollständig | Geeigneter Hinweis, nicht voreilig alarmieren |
| Valide Eingabe | Ggf. diskrete Bestätigung mit Text/Symbol, nicht zwangsläufig dauerhaft grün |
| Ungültig nach sinnvoller Validierung | Verständlicher Hinweis: Problem und Korrektur |
| Fehlendes Pflichtfeld bei Abschluss | Deutlich kennzeichnen und zum Feld führen |
| Kritische Aktion | Klare Folgen und angemessene Schutzmaßnahmen |

Ein roter Rahmen kann hilfreich, aber auch belastend sein. Ein grüner Rahmen kann Sicherheit vermitteln, aber viele grüne Rahmen erzeugen neue visuelle Unruhe. Nicht ausschließlich Farbe verwenden; auch Text, Symbol und zugängliche Zustandsbeschreibung. Keine Fehlermeldungswüste beim ersten Öffnen. Validität einer Formateingabe bedeutet nicht fachliche Richtigkeit. Vorbelegung (Datum, Projekt, zuletzt genutzter Wert, Vorlagen), Autovervollständigung und Vorschläge können Arbeit sparen; Herkunft und Verbindlichkeit müssen klar sein, folgenschwere Entscheidungen nicht unbemerkt übernehmen.

Die [Gestaltungshilfe zur Eingabevalidierung](INPUT-VALIDATION.de.md) zeigt den Ablauf von der neutralen Pflichtfeldkennzeichnung bis zum erfolgreichen Speichern.

## 8. Tooltips, Tastatur und alternative Wege

Prägnante Tooltips erläutern Zweck, Wirkung, Voraussetzungen oder Konsequenzen; sie wiederholen nicht nur die Beschriftung. Beispiel: „Projekt archivieren – entfernt das Projekt aus der aktiven Übersicht; es bleibt wiederherstellbar.“ Ein Tastaturkürzel kann ergänzend angezeigt werden. Wichtige Informationen bleiben ohne Maus/Tooltip zugänglich. Konsistente Tastaturkürzel, Fokusführung, Menüs, Kontextmenüs, Schnellzugriff und Befehlssuche dort einsetzen, wo sie Nutzen bringen. Keine überraschende automatische Umbelegung. Nicht jeder Befehl braucht alle Wege.

## 9. Visuelle Ruhe, Barrierefreiheit und Anpassung

Kein Corporate-Design-Zwang. Lesbarkeit, Kontrast, Hierarchie, Größen, angemessene Dichte, Fokusindikatoren und alternative Bedienwege unterstützen Aufgaben. Kleine Notebooks, große Monitore, Touch, Desktop und Web gesondert betrachten. Motorische, kognitive und visuelle Bedürfnisse können sich unterscheiden; nicht auf Rot-Grün-Sehschwäche beschränken. Betriebssystempräferenzen und individuelle Einstellungen respektieren. Automatisches Farbschema und adaptive Hervorhebung sind optional und separat zu erforschen; keine überraschend wandernden Schaltflächen. Siehe [Adaptive Interfaces](../subprojects/ADAPTIVE-INTERFACES.de.md).

Das [RM-07-Beispiel zur Darstellungsdichte](WORKSPACE-PREFERENCES.de.md) zeigt eine umkehrbare Darstellungspräferenz bei unverändertem Arbeitskontext.

## 10. Produktentwicklung und Review

Bei jeder wesentlichen UI-Erweiterung die Platzierung bewusst begründen, insbesondere bei KI-generierten Änderungen. Bestehende, gut funktionierende Bedienkonzepte nicht grundlos ersetzen. Erkannte Defizite gezielt beheben, passende Entwicklungszyklen nutzen. Keine pauschale Pflicht zur Umstellung auf neue Muster. Beispiele aus PIMS, Workbench, Finance Control, Health Research Notebook, Notes, Mail Workbench und anderen Programmen dienen der Diskussion, nicht als abschließende visuelle Bestandsaufnahme. Die bisherigen README-Konzeptansichten sind teilweise Mockups, nicht verifizierte Implementierungen.

[Screen Design Review](../templates/SCREEN-DESIGN-REVIEW.de.md) und [Backlog](../TODO.de.md) nutzen. Bei schwierigen Zielkonflikten eine Vergleichsvariante und Nutzerfeedback vorsehen.
