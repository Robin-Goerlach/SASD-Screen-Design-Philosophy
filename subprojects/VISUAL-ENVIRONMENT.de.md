# Forschungsbrief: Farblehre und visuelle Umgebungsmessung

**Status:** eigenständige Vertiefung im separaten Chat; VIS-001–009. Der Initiator hat eine eigene Idee zur Kalibrierung, die hier nicht vorweggenommen wird.

## Ziel

Untersuchen, wie Helligkeit, Farbe, Kontrast, Polarität, Schriftgröße, Umgebungslicht und individuelle Bedürfnisse die tatsächliche Nutzbarkeit beeinflussen. Physikalische Messwerte, rechnerische Kontrastwerte und menschliche Wahrnehmung nicht verwechseln. Helle Sonne, Regen, Dämmerung und pechschwarze Nacht können verschiedene Bedürfnisse erzeugen; Außenwetter ist kein zuverlässiges Maß für die Beleuchtung am Arbeitsplatz.

| Größe | Mögliche Quelle | Grenze |
|---|---|---|
| Beleuchtungsstärke (Lux) | Geeigneter kalibrierter Sensor | Messort und Geometrie wichtig |
| Relative Raumhelligkeit | Webcam oder Lichtsensor | Automatische Belichtung kann Änderungen maskieren |
| Leuchtdichte (cd/m²) | Photometer oder validiertes Messverfahren | Nicht aus RGB-Werten allein bestimmbar |
| Rechnerischer Farbkontrast | Farbcodes der Anwendung | Reflexion, Display und Wahrnehmung nicht abgebildet |
| Reflexion/Farbtemperatur | Kalibrierte optische Messung | Sensor, Weißabgleich und Referenz beachten |
| Wahrgenommener Kontrast | Kontrollierte Beobachtungen und Aufgaben | Individuelle Unterschiede, kein universeller Wert |

## Kalibrierung als offene Forschungsfrage

Monitorhelligkeit, Kamera-Autobelichtung, Gain, Weißabgleich, Position, Winkel und Umgebungslicht können gleichzeitig verändert sein. Gleicher Kamerapixelwert bedeutet nicht gleiches Raumlicht. Referenzflächen, unabhängige Vergleichssensoren, definierte Einstellungen und Messunsicherheit prüfen. Keine absolute Lux- oder Leuchtdichtemessung mit unkalibrierter Webcam versprechen. Eine nutzbare relative Schätzung kann bereits genügen, muss aber empirisch geprüft werden. Der eigene Kalibrierungsplan wird im dafür vorgesehenen Chat diskutiert.

## Kurze periodische Webcam-Lichtmessung

Technischer Kandidat: nach ausdrücklicher, zweckspezifischer Freigabe und konfiguriertem Intervall Kamera kurz öffnen, Stabilisierung abwarten, Lichtindikator im Speicher bestimmen, Kamera schließen, Messwert plausibilisieren, gegebenenfalls UI anpassen. Initialisierungszeit und Belichtungsstabilisierung sind offene Messfragen. Einmalige Zustimmung innerhalb der SASD-Anwendung hebt Betriebssystem-/Browserfreigaben, erneute Abfragen oder sichtbare Kameraindikatoren nicht auf. Bei Kameranutzung durch andere Anwendungen, fehlender Berechtigung, gesperrtem Rechner, Fehler oder Timeout Messung auslassen und statische Ansicht beibehalten. Keine Aufnahmen, Übertragung, Gesichtsverarbeitung, Identifikation oder Audio für reine Lichtmessung. Vorhandenen geeigneten Umgebungslichtsensor bevorzugt untersuchen. Datenschutz siehe [Ethik](../ethics/RESEARCH-ETHICS.de.md).

## Weitere Kontextquellen

Systemzeit/Datum und freiwillig bereitgestelltes lokales Wetter bzw. manuell gewählter Ort sind getrennte Quellen. Keine präzise Standorterfassung erzwingen; Wetterservice und Kamerafreigabe getrennt. Tatsächliche Beleuchtung, Nutzervorgabe und zugängliche statische Ansicht höher gewichten als aus dem Wetter abgeleitete Schätzungen. Informationen können sich widersprechen; Fallback und Priorisierung sind offen.

## Untersuchungsplan

Zunächst Messbarkeit, Fehlergrenzen und Wiederholbarkeit ermitteln. Danach in kleinen Aufgaben verschiedene Hintergrundfarben, Schriftgrößen, Kontraste, helle/dunkle Polarität und Beleuchtung vergleichen. Nicht voraussetzen, dass Dark Mode nachts immer besser oder Light Mode tagsüber immer besser ist. Individuelle Sehbedürfnisse und Blendempfindlichkeit berücksichtigen, nicht auf Rot-Grün-Schwäche beschränken. Einstellungen einzeln freigeben, deaktivieren und manuell konfigurieren; keine Diagnose voraussetzen. [Adaptive Interfaces](ADAPTIVE-INTERFACES.de.md) vertieft die eigentliche Darstellungssteuerung.
