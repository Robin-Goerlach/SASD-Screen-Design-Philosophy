# Forschung: Komplexitätsverlagerung, Akzeptanz und Langzeitproduktivität

Stand 0.1 · Hypothesen und experimentelle Fragen, keine nachgewiesenen Effekte. Aufgaben SDP-004/005, SDP-010–014, SDP-024/025/029.

## Ausgangspunkt

Eine optisch ruhige Oberfläche kann Bedienaufwand an andere Stellen verschieben. Weniger sichtbare Komponenten bedeuten möglicherweise mehr Navigation, Fensterwechsel, Gedächtnisbelastung, Konfiguration oder verborgenes Wissen. Umgekehrt kann eine dichte Oberfläche erfahrenen Anwendern Vergleiche erleichtern. Wir minimieren vermeidbare Gesamtbelastung, nicht eine einzelne Zahl. Akzeptanz ist eigenständig: Was nicht freiwillig genutzt wird, entfaltet möglicherweise keinen Nutzen; Gewöhnung kann aber Nachteile verdecken.

## Hypothesen zur Überprüfung

| ID | Hypothese | Alternative Erklärung/Risiko |
|---|---|---|
| H-C01 | Expander/Akkordeon verbessert Orientierung und reduziert Ablenkung gegenüber permanent offenen Details | Funktionen werden übersehen oder Suchzeit steigt |
| H-C02 | Breadcrumbs und erkennbare nächste Schritte erleichtern Kontextwiederherstellung unter Unterbrechung | Zusätzliche Leiste verbraucht Fläche; fachliche Struktur unklar |
| H-C03 | Mehrschichtige Expertendarstellung erleichtert Einstieg und Fortentwicklung | Nutzer finden versteckte Funktionen nicht oder sind unsicher über Modus |
| H-C04 | Multi Window unterstützt Vergleiche und parallele Aufgaben | Fensterwechsel und Kontextverwechslung überwiegen |
| H-C05 | Relevanzfilter reduzieren Informationsüberlastung | Wichtige ausgeschlossene Informationen werden nicht erkannt |
| H-C06 | Unterstützende Validierung und gute Hinweise senken Unsicherheit | Zu viele Hinweise und grüne/rote Signale erzeugen Reizüberflutung |
| H-C07 | Stabile Bedienorte plus optionale Hervorhebung fördern schnelle wiederholte Arbeit | Visuelle Hervorhebung lenkt ab, Größenänderung verschiebt Nachbarelemente |
| H-C08 | Wiederaufnahmehinweise reduzieren Aufwand nach Unterbrechung | Wiederherstellung alter Kontexte verwirrt, wenn Arbeit sich verändert hat |
| H-C09 | Gute Voreinstellungen und konfigurierbare Ansichten erhöhen Akzeptanz | Konfigurationskosten bzw. ungewohnte Anpassung wirken entgegen |

Der [Nachweisstand der ausgewählten Hypothesen](VALIDATION-EVIDENCE.de.md) nennt technische Ergebnisse und offene Validierungsfragen.

## Erster Vergleichsvorschlag: Desktop-Komponentenreduktion

Ein identischer fachlicher Vorgang, z.B. Datensatz erfassen und seltenes Detail finden. Varianten A dauerhaft sichtbar, B Expander/Akkordeon, C Tabs, D separates Fenster, E kontextbezogenes Panel. Für den ersten Versuch nur zwei Varianten auswählen, Funktionalität, Daten, Labels, Bildschirmgröße und Aufgabe konstant halten. Variante-Reihenfolge wechseln, Vorwissen dokumentieren, Lern- und Ermüdungseffekte berücksichtigen. Auch Fehler in einem eingeklappten Bereich, Tastaturbedienung und Wiederaufnahme nach einer kurzen Unterbrechung testen. Nutzerfeedback nach beiden Varianten, nicht nur Beobachterurteil. Verbreitung von Akkordeons auf Desktop versus Web zunächst recherchieren; technische Verfügbarkeit ist kein ergonomischer Beleg.

Der [Desktop-Expander-Versuchsplan](DESKTOP-EXPANDER-PILOT.de.md) konkretisiert A und B für einen fiktiven Datensatzeditor. Er nutzt dieselbe Aufgabe und dieselbe sichtbare Fehlermeldung. Ein Probedurchlauf soll prüfen, ob Auffinden, Wiederaufnahme und Fehlerbehebung getrennt beobachtbar sind.

## Messgrößen und Grenzen

Effektivität (Aufgabe korrekt abgeschlossen), Zeit bis zum ersten Erfolg, Bearbeitungszeit, Fehlerrate, Fehlerbehebungszeit, Klicks und Mauswege, Wechsel zwischen Fenstern, Such- und Orientierungsaufwand, Wiederaufnahmezeit, Auffindbarkeit, Konfigurationsaufwand. Subjektive Belastung, Vertrauen, Kontrollgefühl, Akzeptanz und Begründung der Präferenz getrennt erheben. Erlernbarkeit beim ersten Kontakt, Wiedererkennung nach Pause, erfahrene Nutzung und nachhaltige Beherrschbarkeit bei wachsenden Funktionen und Daten betrachten. Fachkompetenz nicht mit Bedienkompetenz gleichsetzen.

Ein einzelner Selbsttest ist explorativ und nicht repräsentativ. Geschwindigkeit kann auf Kosten der Fehlerfreiheit oder Akzeptanz gehen. Aussagen über Emotionen sind ohne geeignete Messung nicht begründet; keine Emotionen aus Blickdaten ableiten. Kein unnötiger Stressversuch. Prüfen, ob neue Muster nach Gewöhnung angenommen werden und ob vertraute Oberflächen Nachteile haben, die Gewöhnung kaschiert. Ergebnisse auch bei Widerlegung dokumentieren.

## Langfristige Forschungsfragen

Wie lassen sich Learnability, Masterability (Arbeitsbegriff), Memorability und Sustainable Usability (Arbeitsbegriff) unterscheiden? Wie erheben wir Resumption Lag und Orientation Recovery Time nachvollziehbar? Welche Rollen spielen Entscheidungsaufwand, Gedächtnisbelastung, Interaktionsunsicherheit, Vorhersehbarkeit und Wiederherstellbarkeit? Wie bleiben bestehende Arbeitsabläufe nach Versionswechseln vertraut? Welche Auswirkungen haben Barrierefreiheit, Zeitdruck, Erfahrung und individuelle Konfiguration? Welche Kriterien rechtfertigen, eine beliebte Lösung zu ändern, oder eine technisch schnellere Lösung zu verwerfen?

[Experimentvorlage](../templates/EXPERIMENT.de.md) nutzen; optionale Eye-Tracking-Messungen erst nach gesonderter Validierung und Ethikprüfung. Vorläufige Empfehlungen bereits ohne Messhardware einsetzbar.
