# Forschungsbrief: Anwendungsübergreifendes Eye-Tracking

**Status:** offenes Subprojekt, gesonderter Projektchat vorgesehen. **Arbeitsname:** SASD Usability Research Toolkit (URT), nicht beschlossen. **Backlog:** URT-001–017 in [TODO](../TODO.de.md).

## Ziel und Nichtziele

Freiwillig und anwendungsübergreifend messen, wie sich Menschen in visuellen Oberflächen orientieren, welche Bereiche betrachtet werden und ob Gestaltungsvarianten die Arbeit unterstützen. Der Benutzer startet die Messung; eine Anwendung kann eine sichtbar genehmigte Sitzung anfordern. Das Werkzeug kann währenddessen im Hintergrund laufen, darf aber nie verdeckt beobachten. Untersucht wird die Oberfläche, nicht die Qualität oder Leistungsfähigkeit der Person. Keine Emotionserkennung oder Mitarbeiterbewertung.

## Machbarkeit und Messunsicherheit

Kandidaten: gewöhnliche Webcam, optional zwei Kameras; später gegebenenfalls geeignete Referenzhardware. Bei 60 cm Abstand ergibt ein Winkel von 1,4° rechnerisch 60 cm × tan(1,4°) ≈ 1,47 cm seitliche Abweichung. Das ist Geometrie, kein eigener Messwert. Schon eine solche Abweichung könnte grobe Regionen unterscheiden, aber kleine benachbarte Bedienelemente nicht zuverlässig. Die zweite Kamera könnte Kopfpose und Geometrie besser erfassen, ist aber keine Garantie für genauere Blickrichtung. Kalibrierung, Synchronisation, Auflösung, Bildrate, Brille, Beleuchtung, Abstand, Drift, Bewegungsfreiheit und Messunsicherheit untersuchen. Unabhängige Prüfpunkte, Wiederholungen und Fehlerverteilungen statt nur eines Mittelwerts nutzen. Bei zu schlechter Datenqualität keine Klassifizierung kleiner Ziele.

Aus der Diskussion erhaltene **unbestätigte Recherchehinweise**: „Webcam Eye Tracking Close to Laboratory Standards“ (2024, behauptete 1,4° Genauigkeit und 1,1° Präzision); „Webcams as Windows to the Mind?“ (2024); „Systematic Performance Evaluation of WebGazer“ (2026); „Webcams Can Be Used to Study Eye Movements During Reading“ (2026). Titel, Publikationsstatus, Zuordnung, Messbedingungen und Zahlen vor Zitierung überprüfen; nicht als gesicherte Literaturbefunde übernehmen. Siehe [Quellenregister](../research/SOURCES.de.md).

## Technischer Kandidat, kein festgelegter Entwurf

Webcam → Gesichts-/Augenlandmarken (keine Identifikation) → kalibriertes Blickmodell → geschätzte Bildschirmkoordinaten plus Qualität und Zeitstempel. Separat optionale Maus- und Fensterereignisse, aktive Bildschirmregion, Aufgabenmarkierung und freiwillig bereitgestellte fachliche Kontextinformationen. Synchronisierte lokale Messdaten → Heatmap, Blickpfade, regionsbezogene Statistiken, Messunsicherheit.

Python, OpenCV, NumPy und ein geeignetes Landmarkenmodell als Kandidaten prüfen. Ein Monitor und eine Kamera als kleiner technischer Ausgangspunkt; danach Mehrmonitor- und Mehrkameravergleich. Plattformgrenzen (Windows, Linux einschließlich Wayland, macOS) und Berechtigungen prüfen; keine Umgehung von OS-Schutzmechanismen. Eine Zielanwendung muss nicht verändert werden; für SASD-Anwendungen später optionale semantische Messpunkte möglich. Keine dauerhafte Aufzeichnung des Bildschirms oder Tastaturinhalts. Sensible Fenstertitel vermeiden.

## Kernfrage: Suche oder zielgerichtete Arbeit?

Blickwechsel und lange Verweildauer allein beweisen weder Suche noch Überforderung. Alternativen: Lesen, Vergleichen, fachliches Nachdenken, Unterbrechung, Unsicherheit oder kurze Blickabwendung. Für eine erste Untersuchung bekannte Aufgaben mit definierter Zielregion verwenden und Start, ersten Zielblick, erste Aktion, Abschluss und Fehler erfassen. Nutzer nach der Aufgabe freiwillig nach dem Grund für beobachtete Verzögerungen fragen. Mehrere plausible Erklärungen zulassen und unsichere Abschnitte nicht klassifizieren.

Mögliche Messgrößen: Time to First Fixation, Dwell Time, Fixation Duration/Count, Scan Path Length, Revisit Count, Time to First Click, Fixation-to-Click Time, Task Completion Time/Success, Navigation Effort, Mouse Travel Distance, Error Rate, Calibration Error, Tracking Confidence. Welche Werte aus einer normalen Kamera zuverlässig bestimmbar sind, ist offen. Die Messsoftware selbst kann das Nutzerverhalten beeinflussen; Ausfallzeiten und Messlücken dokumentieren.

## Vergleichsanwendungen und Versuche

PIMS, Workbench, FRITZ!Box, LibreOffice, Visual Studio, GIMP, Total Commander, Thunderbird und Webanwendungen sind Ideen für spätere Vergleiche, keine bereits untersuchten Programme. Unterschiede von Aufgabe, Übung und Kontext kontrollieren. Für erste A/B-Experimente dieselbe Funktionalität und Datengrundlage bei zwei Oberflächen (z.B. Breadcrumbs oder Expander) nutzen. Ohne Eye-Tracking bleiben Zeitmessung, Beobachtung und Feedback wertvoll.

## Vorläufiger Entwicklungsweg

Technischer Machbarkeitsnachweis → Kalibrierung und unabhängige Validierung → Qualitätsmetriken → Synchronisation optionaler Ereignisse → lokale Messsitzungen → Auswertung → kleine kontrollierte Vergleiche → ggf. semantische App-Integration. Die früher diskutierte Abfolge 0.1–1.0 ist ein Vorschlag, keine Verpflichtung. Keine aufwendige Softwareentwicklung vor dem Machbarkeitsnachweis. [Forschungsethik](../ethics/RESEARCH-ETHICS.de.md) vor Personenversuchen anwenden.

## Übergabefragen an den separaten Chat

Welche Hardware und Referenzmessung? Welche Zielgrößen auf dem Monitor? Welche Ein- und Zweikamera-Geometrien? Wie lässt sich Suchverhalten operationalisieren und validieren? Welche Rohdaten sind tatsächlich erforderlich? Was sind akzeptable Fehlergrenzen, Abbruchkriterien, Betriebsplattformen und erste Vergleichsaufgaben? Alle Ergebnisse anhand der URT-IDs zurückführen.
