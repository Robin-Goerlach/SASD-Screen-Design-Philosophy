# Forschungsbrief: Adaptive und selbstlernende Benutzeroberflächen

**Status:** strategisches Forschungsgebiet, gesonderter Projektchat. Keine Implementation als Teil der Foundation. AUI-001–010.

## Ausgangspunkt

Eine Oberfläche kann sich an den Anwender und die Umwelt anpassen, ohne vertraute Orientierungspunkte zu zerstören. Es gibt nicht den einen Anwender; Bedürfnisse ändern sich situativ. Eine gut benutzbare Standardansicht muss ohne Konfiguration funktionieren. Anpassung ist ein Angebot, keine Voraussetzung. Die Fähigkeit zum Lernen ist interessant für das Science in SASD und potenziell Marketing, sofern ein wirklicher Nutzen nachgewiesen wird.

| Ansatz | Entscheidung |
|---|---|
| Statisch | Entwickler definiert die Grundansicht |
| Konfigurierbar | Anwender gestaltet bewusst |
| Kontextabhängig | Vorhersehbare Regeln auf Basis der aktuellen Aufgabe |
| Adaptiv | System reagiert auf beobachtete Nutzung oder Umwelt |
| Mixed Initiative | System schlägt vor, Anwender entscheidet |
| Selbstlernend | Lernmodell bildet Nutzungsmuster ab; gesondert untersuchen |

Adaptivität kann Umwelt, visuelle Darstellung, Verhalten, Aufgabe, Expertise, Gerät, Zugänglichkeit, Workflow oder Informationsrelevanz betreffen. Nicht jede Anpassung benötigt KI. Regelbasierte Umweltanpassung und selbstlernende Oberflächen werden getrennt entwickelt.

## Arbeitshypothese: Stable Core – Adaptive Workspace

Stabil bleiben Hauptnavigation, Orientierungsmerkmale, sicherheitsrelevante Funktionen, grundlegende Bedienorte und Befehlsbedeutungen. Konfigurierbar sind Dashboard-Inhalte, Favoriten, Expertenstufen, Fenster und Layout; kontextabhängig Detailbereiche. Optionale Vorschläge können häufige Funktionen für Schnellzugriff empfehlen. Seltene Nutzung allein ist kein Grund, Wiederherstellungs- oder andere wichtige Funktionen zu verbergen.

Der automatische Wechsel der Position oder Menüreihenfolge von Bedienelementen wird kritisch gesehen. Alternative Hypothesen: häufig genutzte Schaltfläche dezent hervorheben oder innerhalb eines festen Bereichs vergrößern, ohne Nachbarelemente zu verschieben. Auch so kann zusätzliche Ablenkung entstehen. Ein optionaler Schnellzugriff könnte besser sein. Tastaturkürzel nicht automatisch umbelegen. Nutzungsstatistik nicht mit fachlicher Wichtigkeit verwechseln.

## Umweltanpassung als eigener Teilstrang

Beispiele: stärker wahrnehmbarer Kontrast bei hellem Licht, andere Hintergrundfarbe bei Dämmerung, reduzierte Leuchtdichte großer Flächen nachts; Regen und Sonnenschein nur indirekte Hinweise. Separat konfigurierbar: Zeit/Datum, Wetter, Ort, Umgebungslichtsensor, optionale Webcam, Intervalle, Hintergrund, Text, Hervorhebungsfarben, Mindestkontrast, Schriftgröße, Übergangsgeschwindigkeit und manuelle Übersteuerung. Nicht alle Optionen müssen jedes Produkt implementieren. Nutzer mit individuellen Bedürfnissen können die Anpassung ganz oder teilweise abschalten. Keine Farbanpassung, die Warnungen unkenntlich macht oder Information allein durch Farbe vermittelt. Systemweite Zugänglichkeitseinstellungen berücksichtigen.

Widersprüchliche Daten, Wechselgrenzen, Mittelung, Hysterese, manuelle Sperre, Vorschau, Reset und statischer Fallback untersuchen. Keine überraschenden Änderungen während kritischer Eingaben. Reine Lichtmessung und Eye-Tracking nicht miteinander verknüpfen ohne separate Freigaben. Siehe [Farblehre](VISUAL-ENVIRONMENT.de.md).

## Selbstlernende Oberfläche – offene Fragen

Welche Daten sind erforderlich und rechtfertigen den Nutzen? Wie bleibt Lernen lokal, datensparsam und transparent? Wie unterscheiden wir Gewohnheit, Routine, fachliche Bedeutung und Fehlbedienung? Wann ist ein Vorschlag hilfreich, wann störend? Kann der Nutzer Ablehnung, Rücknahme, Zurücksetzen und Abschalten jederzeit ausüben? Welche Modelle oder einfache Heuristiken sind ausreichend? Welche langfristigen Auswirkungen haben Vorschläge, Konfiguration und Positionsstabilität auf Akzeptanz und Arbeitsleistung? Keine automatische Bewertung von Personen und keine Berechtigungsänderung. Nicht heimlich lernen.

Forschung mit kleinen reproduzierbaren Varianten beginnen: stabile Ansicht, nutzerkonfigurierter Schnellzugriff, dezente Hervorhebung, erklärbarer Vorschlag. Erst bei ausreichender Evidenz über weitergehende automatisierte Anpassung diskutieren. Die eigentliche technische Architektur und Roadmap bleiben offen.

**Ergebnis RM-08:** Die [Entwurfs- und Evidenzprüfung](../guidelines/ADAPTIVE-WORKSPACES.de.md) beschreibt bedingte Muster, den statischen Rückfall, Prüffälle auf Papier und den vorgesehenen Vergleich für H-C07.
