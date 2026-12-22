# Optionale Darstellungsdichte und Schnellzugriff im Arbeitsbereich

[English](WORKSPACE-PREFERENCES.md)

Erster Ausschnitt für [RM-07](../ROADMAP.de.md), AUI-001, AUI-004 und AUI-010. Das Muster bietet zwei unabhängige, benutzergesteuerte Einstellungen zur Untersuchung von H-C09. Die Standardansicht ist beim ersten Aufruf direkt nutzbar.

| Aktion | Verhalten |
|---|---|
| Kompaktansicht ausprobieren | Listenabstände im ausgewählten Arbeitsbereich verkleinern. Datensatz, Filter, Befehle, Beschriftungen, Tastaturreihenfolge und verfügbare Aktionen bleiben gleich. Aktuelle Eingabe und sichtbaren Fokus erhalten. |
| Dichte merken | Die gewählte Dichte nur für den aktuellen Arbeitsbereich speichern. Erfolg oder einen konkreten Speicherfehler anzeigen. Die Vorschau bleibt bis zur ausdrücklichen Übernahme vorläufig. |
| Standard wiederherstellen | Standardabstände wiederherstellen und nur die gemerkte Dichte des aktuellen Arbeitsbereichs entfernen. Datensatz, Filter, Entwurf und Einstellungen anderer Arbeitsbereiche erhalten. |
| Gespeicherte Ansicht nach einem Formatwechsel öffnen | Eine unterstützte Kompakt-Einstellung der Version 1 in die entsprechende aktuelle Wahl übersetzen. Version 2 erst beim ausdrücklichen Merken schreiben. Bei unbekannter oder unlesbarer Einstellung Standard verwenden. Unbekannte Daten bleiben bis zum ausdrücklichen Speichern oder Zurücksetzen erhalten. |

Die Dichte so wählen, dass Bedienelemente lesbar und erreichbar bleiben. Das Beispiel ändert nur Listenabstände. Schriftgröße, Schaltflächengröße und Tastaturzugang bleiben davon unabhängig. Die Präferenz betrifft die Darstellung im Arbeitsbereich. Berechtigungen und Fachdaten bleiben getrennt. Vor einer Übernahme ins Produkt den Aufwand fürs Auffinden, Ändern und Zurücksetzen gegen den Nutzen in einer wiederkehrenden Aufgabe prüfen.

## Freiwilliger Schnellzugriff

Beim ersten Aufruf ist keine Aktion angeheftet. Im Bereich „Schnellzugriff“ lässt sich die Prüfaktion für den gewählten Arbeitsbereich anheften und wieder lösen. Der Standardbefehl steht weiterhin an seiner gewohnten Stelle und löst dieselbe Aktion aus. Anheften und Lösen ändern nur die Einstellung. Der Tastaturfokus bleibt auf der Schaltfläche für die Einstellung. Auftrag, Filter, Notiz, Bearbeitungsstatus und Dichte bleiben erhalten.

Die Auswahl wird pro Arbeitsbereich im Browser gespeichert. Beim Zurücksetzen der Dichte bleibt die angeheftete Aktion erhalten. Eine unbekannte gespeicherte Aktion wird übergangen, bis die Person eine neue Auswahl trifft. Falls das Speichern fehlschlägt, meldet die Oberfläche, dass die Änderung nur bis zum nächsten Laden gilt.

Für einen späteren Vergleich unter H-C09 dieselbe Prüfaufgabe einmal über den Standardbefehl und einmal nach eigenständigem Anheften ausführen. Auffindbarkeit, Aufwand der Einrichtung, wiederholte Nutzung und Lösen im jeweiligen Arbeitsablauf beurteilen. Die technische Prüfung deckt Tastaturfokus, Arbeitsbereichswechsel, Wiederherstellung nach Neuladen und den Betrieb ohne verfügbaren Speicher ab.

## Technischer Probelauf — 2026-12-19

Die [lokale HTML-Musteroberfläche](../examples/rm-07/SASD-RM-07-Darstellungsdichte.html) verwendet zwei fiktive Arbeitsbereiche und speichert Darstellungsdichte und Schnellzugriff getrennt im Browserspeicher. Die Notiz bleibt in der laufenden Seite. Die [Playwright-Prüfung](../examples/rm-07/check-workspace-density.cjs) bestand in Chromium bei 1.100 und 320 CSS-Pixeln. Sie prüfte Standard, Tastaturvorschau, Neuladen vor und nach der Übernahme, getrennte Arbeitsbereiche, Zurücksetzen mit ungespeicherter Notiz und Filter, Version 1 und unbekannte Versionen, nicht verfügbaren Speicher sowie stabile Schaltflächengröße und Fokus.

Mit installiertem Playwright und Chromium lässt sich der Ablauf über `node examples/rm-07/check-workspace-density.cjs` wiederholen. Optional zeigt `SDP_CHROMIUM_PATH` auf die Chromium-Datei. Geprüft ist der konkrete Ablauf mit Testdaten. Die Wirkung auf Akzeptanz, individuelle Zugänglichkeit und Einrichtungsaufwand bleibt offen. Diese Fragen im Nutzungskontext prüfen, bevor weitere Einstellungen hinzukommen.
