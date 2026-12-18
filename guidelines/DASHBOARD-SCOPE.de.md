# Dashboard-Zusammenfassungen, Filter und Detailzugriff

[English](DASHBOARD-SCOPE.md)

Vorläufige Gestaltungshilfe für [RM-03](../ROADMAP.de.md). Sie vertieft die [Gestaltungsempfehlungen](SCREEN-DESIGN.de.md) und verbindet SDP-007, SDP-008 und SDP-027 mit einem synthetischen Prüffall. Das Beispiel prüft die Gestaltung im Zusammenhang mit H-C05. Es erhebt keine Nutzungsdaten und untersucht keine Expertenansichten (H-C03, SDP-014 und SDP-031).

## Einstieg nach Aufgabe wählen

| Aufgabe beim Einstieg | Naheliegende Startansicht | Im Design Review prüfen |
|---|---|---|
| Zwischen mehreren Aufgaben wählen oder auf einen geänderten Zustand reagieren | Dashboard mit aktuellen Prioritäten, kurzer Aktivitätsübersicht und Wegen zu den passenden Listen | Jede Zusammenfassung unterstützt eine erkennbare Entscheidung. Routinearbeit bleibt ohne überladene Übersicht erreichbar. |
| Viele Einträge finden und vergleichen | Liste oder Explorer mit sichtbarem Suchbereich, Filtern und Sortierung | Der Anwender erkennt, ob nur der Filter keine Treffer liefert oder der Bestand leer ist, und kann nach der Detailansicht zur vorherigen Ansicht zurückkehren. |
| Eine konkrete Arbeit wiederaufnehmen | Arbeitsbereich mit sichtbarem Objekt, Projekt und Speicherstatus wieder öffnen | Einen Weg zur Übersicht anbieten. Bei geändertem Zugriff oder nicht mehr verfügbarem Objekt erklären, was sich wiederaufnehmen lässt und wo es weitergeht. |

Zusammenfassungen auf dem Dashboard zeigen und längere Vergleiche oder Bearbeitungen in der passenden Arbeitsansicht unterbringen. Eine Dashboard-Warnung soll den betroffenen Kontext benennen und eine passende Handlung anbieten. Der Weg dorthin soll auch im schmalen Fenster, per Tastatur und mit assistiver Technik erreichbar sein. Die Anzahl der Zusammenfassungen ergibt sich aus Aufgaben und verfügbarem Platz.

## Zusammenfassung und Trefferliste aufeinander abstimmen

1. **Benennen, was gezählt wird.** „2 aktive Einträge zur Prüfung“ benennt Status und Geltungsbereich. Falls nötig, Arbeitsbereich oder Zeitraum in der umgebenden Überschrift zeigen. Beim Zählen und Öffnen der Treffer dieselben Regeln für Berechtigungen, fachlichen Zustand und Filter anwenden. Zugriffsbeschränkungen prüfen, bevor Anzahl, Vorschau oder Kennungen sichtbar werden.
2. **Filter der Zusammenfassung in die Zielansicht übernehmen.** Ein Link mit dieser Beschriftung öffnet die aktive Prüfliste unabhängig von einer zuvor verwendeten gespeicherten Ansicht. Den Filter der Zusammenfassung in der Liste sichtbar halten. „Zurück“ kann den vorherigen Listenkontext einschließlich Suche, Sortierung und Position wiederherstellen, sofern der Eintrag noch existiert.
3. **Abweichungen erklären.** „2 von 12 Treffern“ unterscheidet die Vorschau von der Gesamtzahl im sichtbaren Bereich. Haben sich Daten seit dem Laden des Dashboards geändert, die aktuelle Anzahl und die Aktualisierung erkennbar machen. Bei unbekannter Anzahl „Wird geladen“ oder „Nicht verfügbar“ anzeigen. Eine bestätigte Null bedeutet, dass die Abfrage ausgeführt wurde und keine Treffer lieferte.
4. **Dem Zurücksetzen ein klares Ziel geben.** Das Archiv separat erreichbar halten. „Filter zurücksetzen“ zeigt in diesem Beispiel alle aktiven Einträge im aktuellen Arbeitsbereich. Die Grenze des Arbeitsbereichs bleibt bestehen. Eine gespeicherte Ansicht stellt ihre sichtbaren Kriterien wieder her, einschließlich Sortierung, wenn diese zur Ansicht gehört. Favoriten und Aktualität erleichtern das Auffinden. Auch ein älterer Eintrag ohne Favoritenmarkierung kann Aufmerksamkeit brauchen.
5. **Übergang ins Archiv sichtbar machen.** Erklären, wohin der Eintrag verschoben wird, und einen Weg zum Archiv zeigen. Fällt der Eintrag nach der Bearbeitung aus der Trefferliste, die Änderung erklären, die Anzahl aktualisieren und den nächsten Treffer oder den Weg ins Archiv anbieten. Einträge nach den vereinbarten Produktregeln in den aktiven Bestand zurückholen.

Gegenbeispiel: Eine Kachel meldet „2 zur Prüfung“, öffnet aber „Favoriten“, eine gespeicherte Ansicht, die einen älteren passenden Eintrag ausblendet. Anzahl und Zielansicht beschreiben verschiedene Mengen. Explizite Filter machen diese Abweichung im Review erkennbar.

## Synthetischer Prüffall

Das Beispiel verwendet einen Arbeitsbereich. „Sichtbar“ bedeutet, dass die aktuelle Person auf den Datensatz zugreifen darf. Der zugriffsbeschränkte Datensatz erscheint nur in den Testdaten, in der gedachten Oberfläche bleibt er verborgen.

| Datensatz | Lebenszyklus | Status | Favorit | Zugriff |
|---|---|---|---|---|
| P-101 | Aktiv | Prüfung | Ja | Sichtbar |
| P-102 | Aktiv | Wartet | Nein | Sichtbar |
| P-103 | Aktiv | Prüfung | Nein | Sichtbar |
| P-104 | Aktiv | Erledigt | Nein | Sichtbar |
| P-105 | Archiviert | Prüfung | Ja | Sichtbar |
| P-106 | Archiviert | Erledigt | Nein | Sichtbar |
| P-107 | Aktiv | Wartet | Ja | Sichtbar |
| P-108 | Aktiv | Prüfung | Nein | Beschränkt |

P-103 ist der älteste aktive Datensatz. Die gespeicherte Ansicht „Aktive Favoriten“ zeigt P-101 und P-107.

| Schritt | Prüfung | Erwartetes Ergebnis |
|---|---|---|
| 1 | Dashboard öffnen und „2 aktive Einträge zur Prüfung“ folgen | Die Liste zeigt P-101 und P-103 mit den sichtbaren Filtern Aktiv und Prüfung, auch wenn zuletzt Aktive Favoriten verwendet wurde. |
| 2 | Filter zurücksetzen, dann Aktive Favoriten öffnen | Nach dem Zurücksetzen erscheinen alle fünf zugänglichen aktiven Einträge. Favoriten zeigt P-101 und P-107 mit sichtbarem Filter. |
| 3 | Archiv öffnen | Es zeigt P-105 und P-106. P-105 bleibt trotz Prüfstatus außerhalb der aktiven Prüfliste und ihrer Anzahl. |
| 4 | Mit den ursprünglichen Testdaten beginnen, P-103 aus der aktiven Prüfliste archivieren und zurückkehren | Die Prüfliste zeigt einen Treffer (P-101), dazu eine Meldung und einen Weg zu P-103 im Archiv. P-108 bleibt verborgen. |
| 5 | In einer frischen Kopie die aktive Liste nach einer fehlenden Kennung durchsuchen, dann eine nicht verfügbare Anzahl nachstellen | Die Suche zeigt bestätigte null Treffer und einen Weg zum Zurücksetzen. Eine unbekannte Anzahl wird als nicht verfügbar angezeigt. Der Weg zur passenden Liste bleibt erreichbar. |
| 6 | Denselben Weg bei schmaler Breite, per Tastatur und mit assistiver Technik prüfen | Aktion, Filterbeschriftungen, Anzahl und Zurücksetzen bleiben erreichbar. Nach Archivierung sind geänderte Treffer und das Fokusziel nachvollziehbar. |

Die Schritte 1–4 lassen sich anhand der Testdaten einschließlich des Archivwechsels prüfen. Die Schritte 5–6 erfordern eine bedienbare Oberfläche. Bei einem späteren Produktvergleich Abschluss, falsche Annahmen über den Geltungsbereich, Auffinden des älteren Prüfeintrags und Aufwand für die Rückkehr zur vertrauten Ansicht erfassen. Übereinstimmung von Anzahl und Zielansicht lässt sich vor der Prüfung der Gebrauchstauglichkeit feststellen.
