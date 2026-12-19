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

## Hilfe und Vorschläge zur Dauer

Pflichtangabe und zulässiger Bereich stehen direkt am Feld. Zusatzhilfe und Vorschlag lassen sich über „Hilfe und Vorschlag zur Dauer“ mit Tastatur und Zeiger öffnen. Die Hilfe erklärt die Wirkung der Dauer, der Vorschlag nennt die Mustervorlage „Standardprüfung“ als Herkunft. Beim Öffnen bleibt das Feld unverändert.

- Im leeren Feld bietet „30 Minuten übernehmen“ die Eintragung an. Bei einer vorhandenen abweichenden Eingabe nennt „Eingabe durch 30 Minuten ersetzen“ die konkrete Folge. Das Öffnen oder Schließen der Hilfe verändert den manuell eingegebenen Wert nicht.
- Nach ausdrücklicher Übernahme erhält das Dauerfeld wieder den Fokus. Der Wert bleibt bis zum Speichern ein Entwurf, andere Felder bleiben erhalten. Korrigiert der Vorschlag einen bereits angezeigten Fehler, greift dieselbe Prüfung wie bei manueller Eingabe.
- Erläuterungen zum Zweck können in der Zusatzhilfe stehen. Angaben, die jeder zum Ausfüllen braucht, gehören zum Feld. Vorschläge mit fachlichen Folgen sollen Wert und Herkunft sichtbar machen, bevor die Übernahme möglich ist.

Im zusätzlichen Browserdurchlauf bei 1.100 und 320 CSS-Pixeln wurde die Hilfe per Tastatur geöffnet. Das Feld blieb zunächst leer. Die ausdrückliche Übernahme setzte 30 und führte den Fokus zum Dauerfeld zurück. Ein manuell eingetragener Wert von 45 blieb beim erneuten Anzeigen erhalten und wurde erst durch den benannten Ersetzen-Befehl geändert. Die Notiz blieb erhalten. Gesprochene Screenreader-Ansagen und der Nutzen in der Praxis stehen aus.

## Speichern über zwei Befehlswege

„Prüfauftrag speichern“ bleibt sichtbar und per Tastatur oder Zeiger erreichbar. Der Hinweis am Befehl nennt Strg+Enter und Befehlstaste+Enter. Beide Kürzel gelten nur bei Fokus im Formular. Schaltfläche und Kürzel lösen denselben Submit-Vorgang aus, einschließlich Validierung, Fehlersprung und Speicherstatus. Einfaches Enter bleibt in der Notiz ein Zeilenumbruch. Laufende Eingabekomposition und automatische Tastenwiederholungen lösen keinen zusätzlichen Speichervorgang aus.

Die Browserprüfung bei 1.100 und 320 CSS-Pixeln bestätigte dieselbe Fehlerzusammenfassung nach Strg+Enter und einem Klick. Nach der Korrektur funktionierte Befehlstaste+Enter über das simulierte Meta-Tastensignal in Chromium. Geprüft wurden außerdem die mehrzeilige Notiz, Fokus außerhalb des Formulars und synthetische Kompositions- und Wiederholungsereignisse. Reale Betriebssystem-Kürzelkonflikte und gesprochene Assistenzmeldungen stehen aus.

## Technischer Probelauf — 2026-12-19

Die [HTML-Musteroberfläche](../examples/rm-04/SASD-RM-04-Eingabevalidierung.html) arbeitet mit fiktiven Daten und zeigt den Speicherstatus innerhalb der Sitzung. Die [Playwright-Prüfung](../examples/rm-04/check-validation.cjs) spielt diese Fälle in Chromium bei 1.100 und 320 CSS-Pixeln durch.

- Pflichtfelder bleiben beim Einstieg und beim ersten Tippen neutral. Die Tastatur erreicht Bezeichnung und Notiz.
- Ein Speicherversuch mit leerer Bezeichnung und Dauer 1 zeigt zwei Fehler. Der Sprung zur Dauer öffnet den Prüfumfang und setzt den Fokus. Die vorher eingegebene Notiz bleibt erhalten.
- Korrekturen aktualisieren die Fehler, während der Status auf ungespeichert bleibt. Eine gültige Eingabe und das erfolgreiche Speichern sind getrennt erkennbar. Die Grenzen 14, 15, 120 und 121 sowie der Dezimalwert 15.5 werden geprüft.

Zur Wiederholung mit installiertem Playwright und Chromium `node examples/rm-04/check-validation.cjs` im Repository aufrufen. Bei separat installiertem Chromium kann `SDP_CHROMIUM_PATH` auf dessen ausführbare Datei zeigen. Der Probelauf prüft Browserzustände und Fokus. Gesprochene Screenreader-Ansagen und eine Prüfung der tatsächlichen Belastung fehlen. H-C06 bleibt offen. Die Hilfe und der Vorschlag wurden im selben Musterformular ergänzt und separat durchgespielt.
