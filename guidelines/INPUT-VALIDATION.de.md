# Eingaben prüfen und Korrekturen erleichtern

[English](INPUT-VALIDATION.md)

Arbeitsfassung für [RM-04](../ROADMAP.de.md), SDP-020 und SDP-028. Der fiktive Prüfauftrag hat eine Pflichtbezeichnung, eine optionale Notiz und eine Pflichtdauer von 15 bis 120 ganzen Minuten im zunächst geschlossenen Prüfumfang.

| Zustand | Verhalten im Beispiel |
|---|---|
| Feld noch unberührt | Pflichtfeld und erlaubten Bereich in Textform kennzeichnen. |
| Erste Eingabe läuft | Die Eingabe stehen lassen. Erstmals beim Speicherversuch prüfen, damit ein teilweise getippter Wert wie 1 nicht sofort als Fehler erscheint. |
| Speichern blockiert | Fehler als Text am Feld und in Formularreihenfolge in einer Zusammenfassung zeigen. Fokus auf die Überschrift setzen. Ein Fehlersprung öffnet bei Bedarf den geschlossenen Abschnitt und fokussiert das Feld. |
| Fehler wird behoben | Ein bereits beanstandetes Feld erneut prüfen. Aktualisierte Fehlerursache oder Korrektur anzeigen, Fokus und andere Eingaben erhalten. „Ungespeicherte Eingaben“ bleibt sichtbar. |
| Speichern erfolgreich | Erst nach erfolgreichem Abschluss einen separaten Speicherstatus ausgeben. Die letzten Eingaben bleiben sichtbar. |

Im Web sind die W3C-Erläuterungen zu [Beschriftungen und Anweisungen](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html), [Fehlererkennung](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [Korrekturvorschlägen](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) und [Statusmeldungen](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) die Grundlage für Beschriftung, Fehlertext, Korrekturhinweis und zugängliche Statusmeldung. Den Prüfzeitpunkt wählt SASD hier als Arbeitshypothese. Bei anderen Aufgaben kann eine frühere Rückmeldung sinnvoll sein, wenn sie einen klaren, sofort behebbaren Fehler betrifft. Farbe ergänzt die Textmeldung.

## Technischer Probelauf — 2026-12-19

Die [HTML-Musteroberfläche](../examples/rm-04/SASD-RM-04-Eingabevalidierung.html) arbeitet mit fiktiven Daten und zeigt den Speicherstatus innerhalb der Sitzung. Die [Playwright-Prüfung](../examples/rm-04/check-validation.cjs) spielt diese Fälle in Chromium bei 1.100 und 320 CSS-Pixeln durch.

- Pflichtfelder bleiben beim Einstieg und beim ersten Tippen neutral. Die Tastatur erreicht Bezeichnung und Notiz.
- Ein Speicherversuch mit leerer Bezeichnung und Dauer 1 zeigt zwei Fehler. Der Sprung zur Dauer öffnet den Prüfumfang und setzt den Fokus. Die vorher eingegebene Notiz bleibt erhalten.
- Korrekturen aktualisieren die Fehler, während der Status auf ungespeichert bleibt. Eine gültige Eingabe und das erfolgreiche Speichern sind getrennt erkennbar. Die Grenzen 14, 15, 120 und 121 sowie der Dezimalwert 15.5 werden geprüft.

Zur Wiederholung mit installiertem Playwright und Chromium `node examples/rm-04/check-validation.cjs` im Repository aufrufen. Bei separat installiertem Chromium kann `SDP_CHROMIUM_PATH` auf dessen ausführbare Datei zeigen. Der Probelauf prüft Browserzustände und Fokus. Gesprochene Screenreader-Ansagen und eine Prüfung der tatsächlichen Belastung fehlen. H-C06 bleibt offen. Der nächste Teil von RM-04 ist zugängliche Hilfe bei Eingaben und Vorschlägen.
