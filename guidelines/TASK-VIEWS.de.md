# Aufgabenbezogene Ansichten

[English](TASK-VIEWS.md)

Vorläufige Gestaltungshilfe für [RM-03](../ROADMAP.de.md), SDP-014 und SDP-031. Der Prüffall konkretisiert die Annahmen aus [H-C03](../research/COMPLEXITY-AND-ACCEPTANCE.de.md). Er beschreibt das erwartete Verhalten eines fiktiven Arbeitsbereichs.

## Ansicht nach Aufgabe wählen

Mit einer direkt nutzbaren Standardansicht beginnen. Eine benannte Aufgabenansicht ergänzen, wenn eine wiederkehrende Tätigkeit mehrere zusammengehörige Angaben oder Bedienelemente gleichzeitig braucht, etwa beim Vergleich von Prüfergebnissen. Reicht ein einzelner optionaler Abschnitt, zunächst einen Expander oder ein Detailpanel erwägen. Eine geteilte Ansicht eignet sich als Kandidat, wenn der direkte Vergleich nebeneinander im Vordergrund steht. Eine Einstellung für den ganzen Arbeitsbereich braucht einen übergreifenden Zweck, etwa eine dauerhaft gewünschte Informationsdichte.

| Aspekt | Beispiel | Folge für die Gestaltung |
|---|---|---|
| Fachliche Tiefe | Messwerte neben dem Prüfurteil anzeigen | Ansicht nach der Tätigkeit benennen, etwa „Diagnose“, und einen sichtbaren Rückweg anbieten. |
| Darstellungsdichte | Mit geringeren Abständen mehr Zeilen zeigen | Daten, Befehle und Geltungsbereich beibehalten. Fokus, Lesbarkeit und Vergrößerung unabhängig von der gewählten Tätigkeit prüfen. |
| Unterstützung | Erläuterungen oder eine geführte Abfolge bei Bedarf anzeigen | Unterstützung unabhängig von der fachlichen Tiefe anbieten. Auch eine Fachperson kann Hilfe beim Bedienen der Anwendung brauchen. |
| Rolle und Berechtigungen | Prüfer dürfen bearbeiten. Beobachter sehen freigegebene Details. | Zugriff anhand von Rolle und Objekt bestimmen. Die Auswahl der Aufgabenansicht vergibt keine Berechtigungen. |
| Situativer Bedarf | Dieselbe Person wechselt zwischen schneller Sichtung und genauer Prüfung | Die gewählte Darstellung bei Bedarf je Arbeitskontext beibehalten. Die Wahl bleibt beim Anwender. |

## Ansichtswechsel nachvollziehbar gestalten

- **Die aktuelle Aufgabe erkennbar halten.** Objekt, aktuelle Ansicht, Speicherstatus und handlungsrelevante Warnungen oder Konflikte in beiden Ansichten zeigen. „Speichern“, „Verwerfen“ und „Zur Standardansicht“ erreichbar halten, wo sie relevant sind. Vertiefende Angaben über einen benannten Zugang mit vorhersehbarer Wirkung anbieten.
- **Den Arbeitsstand beim Wechsel mitnehmen.** Datensatz, Entwurf und geltende Filter beibehalten. Wird der Wechsel aus einem in beiden Ansichten sichtbaren Arbeitsfeld ausgelöst, den Fokus dort lassen. Schließt sich der Abschnitt, den Fokus auf ein sichtbares Bedienelement setzen, das ihn wieder öffnet. Bei der Rückkehr in denselben Kontext die vorherige Scrollposition wiederherstellen, sofern dies die Fortsetzung unterstützt.
- **Verdeckte Fehler sichtbar machen.** Blockiert ein Feld aus der Diagnose das Speichern, den konkreten Fehler in der Standardansicht zeigen. Ein direkter Sprung öffnet die Diagnose und fokussiert das Feld. Fehlt der Zugriff zur Korrektur, den möglichen Weg erläutern und den zulässigen Teil des Entwurfs nach den Zugriffsregeln des Produkts erhalten. Bei einem verborgenen oder unzugänglichen Feld darf kein erfolgreicher Speichervorgang vorgetäuscht werden.
- **Einstellungen lokal und umkehrbar halten.** Die gewählte Aufgabenansicht als Sitzungszustand des jeweiligen Panels oder Tabs behandeln. Eine Voreinstellung für künftige Sitzungen ausdrücklich und widerrufbar wählen lassen. „Ansicht zurücksetzen“ stellt die Standarddarstellung wieder her und erhält Datensatz, Filter und Entwurf. Ist eine gemerkte Ansicht nicht mehr verfügbar, zur Standardansicht wechseln und den Grund erläutern. Vor dem Anzeigen zwischengespeicherter Details den Zugriff nach Rollenwechsel oder Neuladen erneut prüfen.
- **Die Bedienwege für mehrere Eingabeformen prüfen.** Kennzeichnung der aktiven Ansicht, Rückkehrfokus, Fehlersprung und Tastaturbefehle im schmalen Fenster, mit Vergrößerung, per Tastatur und mit Screenreader prüfen. Ein unbeschrifteter Expertenschalter oder Farbe allein macht die aktive Ansicht nicht hinreichend erkennbar.

Gegenbeispiel: Ein globaler „Experte“-Schalter ändert alle geöffneten Tabs, verschiebt den Speichern-Befehl und verbirgt beim Ausschalten einen Fehler im Entwurf. Der Schalter verteuert den Aufgabenwechsel. Für diesen Fall bietet sich eine lokal gewählte, benannte Ansicht mit stabilem Arbeitszustand an.

## Synthetischer Prüffall

Im Prüfbereich sind zwei Tabs gleichzeitig geöffnet. Tab 1 wurde aus einer auf aktive Prüfungen gefilterten Liste geöffnet. In Tab 1 liegt der Datensatz I-101. Dort darf die prüfende Person Notiz und Kalibrierabweichung bearbeiten. In Tab 2 sieht dieselbe Person I-202 nur als Beobachter, einschließlich der freigegebenen Diagnosewerte. Für die Abweichung gilt der Bereich −2 bis +2. Als gültiger und ungültiger Entwurfswert dienen 0 und 5. Ansichtswechsel und Darstellungsdichte lassen sich im Beispiel getrennt einstellen.

| Fall | Aktion | Erwartetes Ergebnis |
|---|---|---|
| TV-1 | In Tab 1 in der Standardansicht eine ungespeicherte Notiz eingeben und die Diagnose per Tastaturbefehl aus dem Notizfeld öffnen. | I-101, die Notiz und der ungespeicherte Zustand bleiben erhalten. Ist das Notizfeld weiterhin sichtbar, behält es den Fokus. Tab 2 bleibt in der Standardansicht. |
| TV-2 | In Tab 1 als Kalibrierabweichung 5 eingeben, zur Standardansicht zurückkehren und speichern. Dem Fehlersprung folgen, 0 eintragen und erneut speichern. | Das erste Speichern wird verhindert. Standard zeigt den Abweichungsfehler. Der Sprung öffnet die Diagnose und fokussiert das Feld. Das korrigierte Speichern übernimmt beide Entwurfsfelder von I-101. |
| TV-3 | In Tab 2 als Beobachter die Diagnose öffnen. Dieselbe Bearbeitung über die zugrunde liegende Operation versuchen. | Freigegebene Messwerte sind sichtbar. Änderungen an I-202 werden ohne Zustandsänderung abgelehnt. Tab 1 behält seine Prüferrechte und die aktuelle Ansicht. |
| TV-4 | In Tab 1 mit ungespeicherter Notiz „Kompakt“ und danach „Ansicht zurücksetzen“ wählen. | Tab 1 kehrt zur Standardansicht und Standarddichte zurück. Notiz, Datensatz und Filter bleiben erhalten. Tab 2 behält seine gewählte Ansicht und Darstellungspräferenzen. |
| TV-5 | Tab 2 nach Entzug des Leserechts für Diagnosedaten mit gemerkter Diagnoseansicht erneut öffnen. | Die Standardansicht öffnet sich mit einer Erklärung. Der Datensatz bleibt über das allgemeine Leserecht sichtbar. Alte Diagnosedaten erscheinen nicht. |

Die Fälle definieren Anforderungen an Zustand und Zugriff. An einer bedienbaren Oberfläche außerdem die Tastaturreihenfolge, sichtbaren Fokus, Screenreader-Ansagen und Verständlichkeit bei geringer Breite prüfen.

## Technischer Probelauf — 2026-12-18

Die deutschsprachige [Musteroberfläche](../examples/rm-03/SASD-RM-03-Aufgabenansichten.html) lässt sich als lokale HTML-Datei öffnen. Der fiktive Entwurf bleibt während der Sitzung im Speicher. In „Prüfsteuerung“ lassen sich der direkte Schreibversuch in I-202, das Merken der Diagnoseansicht und der Entzug des Leserechts auslösen. Der Prototyp simuliert die Berechtigungen im Browser.

| Fall | Beobachtung im Browser |
|---|---|
| TV-1 | Alt+Umschalt+D aus dem Notizfeld öffnete die Diagnose in Tab 1. Fokus, Notiz, Datensatz und Zustand blieben erhalten. Tab 2 blieb in Standard. |
| TV-2 | Mit Abweichung 5 blockierte „Speichern“. Standard zeigte den Fehler. Der Sprung öffnete Diagnose und fokussierte das Feld. Mit 0 ließen sich beide Entwurfsfelder speichern. Nach einer weiteren Änderung stellte „Verwerfen“ die gespeicherte Notiz und die 0 wieder her. |
| TV-3 | Die freigegebenen Messwerte waren sichtbar. Der direkte Speicherversuch durch dieselbe Operation wurde für I-202 abgelehnt. Notiz und Wert blieben unverändert. I-101 blieb bearbeitbar. |
| TV-4 | „Ansicht zurücksetzen“ stellte in Tab 1 Standardansicht und Standarddichte wieder her. Datensatz, Filter und ungespeicherte Notiz blieben erhalten. Tab 2 behielt Diagnose und Kompaktdichte. |
| TV-5 | Die gemerkte Diagnose öffnete vor Rechteentzug. Danach öffnete Tab 2 in Standard mit einer Erklärung. Die allgemeine Notiz blieb sichtbar. Die alten Diagnosewerte wurden aus der Oberfläche und dem Accessibility-Baum entfernt. |

Alle Fälle bestanden im automatisierten [Browserdurchlauf](../examples/rm-03/check-task-views.cjs) bei 1.100 und 320 CSS-Pixeln Breite (Chromium 158.0.8127.0, Playwright 1.62.1, Node.js 24.24.0). In den geprüften Ansichten trat kein horizontaler Überlauf auf. Tastaturwege, Fokus und ausgewählte Einträge im Accessibility-Baum wurden geprüft. Aufruf aus dem Repository mit installiertem Playwright und Chromium über `node examples/rm-03/check-task-views.cjs`. Bei einem separat installierten Chromium kann `SDP_CHROMIUM_PATH` auf dessen ausführbare Datei zeigen.

Offen bleiben gesprochene Ansagen mit einem echten Screenreader, Plattformvergleich und die Frage, ob Anwender die benannte Diagnoseansicht einem Detailpanel vorziehen. Der Browserdurchlauf prüft die technische Umsetzung der fünf Fälle. Die simulierte Rechteprüfung ist keine Sicherheitsprüfung eines Produktdienstes.

## Bei Bedarf eine Gestaltungsfrage vergleichen

Eine Standardansicht mit integriertem Detailpanel mit derselben Standardansicht plus benannter Diagnoseansicht vergleichen. Datensätze, Inhalte, Befehle, Rollenregeln, Warnungen, Beschriftungen der Navigation und Darstellungsdichte möglichst gleich halten. Nur die Platzierung desselben Diagnoseinhalts variieren. Beide Varianten in Standard beginnen, je eine Routine- und Diagnoseaufgabe vorsehen und die Reihenfolge gleichwertiger Datensätze und Varianten abwechseln. Auffindbarkeit ohne Hilfe, korrekte Änderungen, Aktionen am falschen Datensatz, erfolgreiche Rückkehr zu Standard und empfundenen Aufwand gesondert erfassen. Die Aufgabenansicht überarbeiten oder verwerfen, wenn eine wesentliche Funktion dadurch schwerer auffindbar oder wieder erreichbar wird. Leichtere Orientierung oder geringerer Aufwand bleiben bis zur Beobachtung Hypothesen. Für eine spätere Untersuchung die [Experimentvorlage](../templates/EXPERIMENT.de.md) und die [Forschungsethik](../ethics/RESEARCH-ETHICS.de.md) berücksichtigen.
