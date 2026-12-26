# Produkttransfer-Prüfliste — RM-18-Kandidat

[English](PRODUCT-TRANSFER-CHECKLIST.md) · [Reife- und Integrationsprüfung](../decisions/RM-18-READINESS.de.md)

Zusammen mit dem vorhandenen [Screen Design Review](SCREEN-DESIGN-REVIEW.de.md) und der [RM-11-Nachweispraxis](../guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) verwenden, nicht als zweites verbindliches Quality Gate. Eine reale Aufgabe und die kleinste angemessene Prüfung wählen; eine gute vorhandene UI bewahren. Diese Prüfungen sind Vorschläge für einschlägige Produktänderungen; sie ändern keinen Approved-Standard.

## Prüfprotokoll (in den Produkt-PR übernehmen)

- Produkt/Revision, SDP-Revision, tatsächlicher Host/Plattform und Aufgabe:
- Kontext, Akteure/Berechtigungen, Datensensibilität, Ausgangslage und Alternativen (auch keine Änderung):
- Prüftiefe A/B/C nach RM-11, Begründung; Produktverantwortlicher, Implementierer, Prüfer:
- Szenario, beobachtet und erwartet, Ergebnis und Nachweisreferenz je einschlägiger ID:
- Nachweisart D (dokumentarisch), T (synthetisch-technisch), L (begrenzte Literatur), P (reales Produkt), U (empirisch mit Nutzern); N für negative/uneindeutige Ergebnisse ergänzen. Nie P/U aus T ableiten.
- Status je Zeile: PASS (Umfang/Revision und Beleg), FAIL (Mangel + Umgang), OPEN (Nachweis fehlt), N/A (Grund, Prüfer). Fehlend oder ungeprüft ist nicht N/A. Kein Mittelwert.
- Restrisiko, Abbruchkriterien, Rückfall/Wiederherstellung, Inhaberentscheidung, Prüfdatum und Nachverfolgung:

## Vor Implementierung: Aufgabe und Vertrag definieren

| ID | Prüffrage und Abnahmenachweis | Bezug |
|---|---|---|
| TR-01 | Gibt es eine reale Aufgabe oder Schwierigkeit? Ausgangslage und Alternative bei gleicher Leistung, Aufgabe und Datenbasis vergleichen. Zusätzliche Komponenten und Prüftiefe begründen; kein spekulativer Umbau. | SDP-P01/P02/P04/P06; RM-02/RM-06 |
| TR-02 | Erkennt der Mensch Datensatz, Filter/Umfang, Zustand, nächsten Schritt und Rückweg? Zeilennummer, ähnlicher Name oder sichtbare Teilmenge sind keine stabile Identität. Beschriftung/Zahlen und Rückweg bestimmen. | SDP-P03/P05; SDP-PAT-01; RM-03/RM-12/RM-14 |
| TR-03 | Verantwortung für Fachdaten, Entwurf/Basisrevision, Darstellungszustand, Vorgangsidentität, Belege und Meldungsbedingungen definieren. Berechtigungen, Revisions- und Fachprüfung liegen beim Dienst, nicht bei der Darstellung. Lesegenerationen, bestätigte Absicht, veraltete/fehlerhafte Antworten und Navigation während laufender Aktion festlegen. | SDP-P07/P08/P10; SDP-PAT-04; RM-05/RM-12/RM-13 |
| TR-04 | Autorität für Erfolg, Ablehnung, Konflikt und ungewissen Ausgang, dauerhafte Klärung und ausdrückliche Wiederholungsregeln definieren. Vorgangsbeleg von aktuellem Datensatzzustand, Meldungskenntnisnahme und Fortschritt trennen. Rücknahmefähigkeit, Zulässigkeit, Revision und Folgen bestimmen. | SDP-P10/P12; SDP-PAT-03; RM-13–RM-17 |
| TR-05 | Nutzbare Vorgabe, stabile Bedienelemente, sichtbare Tastaturwege und Systembarrierefreiheit bewahren; adaptive Einstellung/Vorschlag begründen. Manuellen Reset und Rückfall definieren. Berechtigung von Experten-/Dichteeinstellung trennen. | SDP-P09/P10/P13; SDP-PAT-02/05; RM-07/RM-08 |
| TR-06 | Ist Beobachtung nötig? Für technische Prüfung synthetische Daten nutzen; Mindestdaten, Umfang und Abbruchregeln definieren. Ethikfreigabe von Engineering trennen; keine heimliche Beobachtung oder Personenbewertung. Fehlende unabhängige externe Aufsicht weiterhin offenlegen. | SDP-P11/P12; [Ethik](../ethics/RESEARCH-ETHICS.de.md) |

## Vor Merge: Implementierung einschließlich Fehlerfällen prüfen

| ID | Abnahmenachweis für einschlägiges Verhalten | Bezug |
|---|---|---|
| TR-07 | Tastatur und Fokus, sichtbare Beschriftung/Status (nicht nur Farbe), korrigierbare Fehler auch in eingeklappten Bereichen, reguläre und optionale Befehlswege prüfen; Entwurf erhalten, konkurrierende Änderungen nicht überschreiben. Schmale/vergrößerte Darstellung und Systemfarben soweit einschlägig prüfen. | SDP-PAT-02/03/04; RM-02/RM-04/RM-05/RM-07 |
| TR-08 | Mit zwei ähnlich benannten Datensätzen Leseantworten inkl. Fehler umordnen; Filter/Auswahl vor Bestätigung ändern und bei erlaubter Navigation während laufender Aktion wechseln. ID-/Revisionsbindung, keine veralteten Ergebnisse oder Änderung am falschen Ziel. Neuladen nach Antwortverlust vor/nach Wirkung prüfen; ungeklärte Ziele gesperrt, unabhängige Arbeit sicher möglich. | SDP-PAT-01/04; RM-12/RM-13; INT-01–04 |
| TR-09 | Bei Sammelaktion genaue IDs/Revisionen über Seiten, ausdrückliche Bestätigung, veralteten Umfang/Vorschau, unveränderte nicht gewählte Datensätze prüfen; gemischte bestätigte/abgelehnte/konfliktbehaftete/ungewisse Ergebnisse. Neue Momentaufnahme klärt keinen ungewissen Ausgang. Keine blinde Wiederholung oder Rücknahme ungewisser Wirkungen. | RM-14/RM-15; INT-05 |
| TR-10 | Absichtsgleiche erneute Zustellung nur bei unabhängig nachgewiesenem Dienstvertrag, sonst sicher sperren. Ausdrückliche Rücknahme nur mit passendem Originalbeleg, aktueller Zulässigkeit und Revision. Neue Wirkung/neuer Beleg statt Löschen der Historie; konkurrierende Änderung prüfen. | RM-13/RM-15; INT-06/07/09 |
| TR-11 | Bei Aufträgen festes Manifest, Pause/Abbruch an sicherer Grenze, getrennte bestätigte/erfolgreiche/abgelehnte/nicht ausgeführte/ungewisse Anzahl, verlorenes Ergebnis und ausdrückliche Klärung/Fortsetzung prüfen; Abbruch ist keine Rücknahme. Bei Meldungen Stufe/Kontext, Deduplizierung, Meldungsversion, Quelle/Ziel, veraltete Klärung/Kenntnisnahme und Wiederherstellung prüfen. Klärung/Kenntnisnahme einer Meldung darf keinen Fachvorgang abschließen. | RM-16/RM-17; INT-07–10 |
| TR-12 | Tatsächliche Dienstgrenzen prüfen: verweigerte Berechtigung, konkurrierende Revision, Transportverlust, Prozessneustart, Doppelzustellung, Dauerhaftigkeit/Aufbewahrung der Belege, Atomizität oder ausdrückliche Teilwirkungen (soweit einschlägig). Keine ID-Übernahme zwischen Mocks oder prozessinterne Objektidentität als Produktberechtigung. Unabhängiges Lesen autoritativer Daten, Beleg und Audit-Verknüpfung dokumentieren; Testdaten schützen. | RM-05/RM-12–RM-17; Nachweis P erforderlich |

## Vor Release: tatsächliche Plattform und Verantwortung prüfen

| ID | Abnahmenachweis | Bezug |
|---|---|---|
| TR-13 | Im tatsächlich unterstützten Host Tastatur allein und reale Hilfsmittel manuell erproben (z. B. Windows NVDA mit tatsächlicher Desktopanwendung); Versionen, Schritte, Sprachausgabe/Fokus, Soll/Ist festhalten. Web zusätzlich responsive Umbrüche und Semantik prüfen; nativ separat Fenster/Skalierung/Dialoge und Kürzelkonflikte soweit relevant. Nur CLI: Text/Status/Exitcodes/Wiederherstellung sowie tatsächliches Terminal/Hilfsmittel; keine GUI-Widgets erzwingen. | RM-04/RM-05/RM-07; G10-04 |
| TR-14 | Entdeckbarkeit, Korrektur, Rückkehr und Wiederaufnahmeaufwand ebenso wie Akzeptanz, Einrichtungskosten und unbeabsichtigte Belastung untersuchen. DOM-Momentaufnahme oder weniger Klicks allein belegen keinen Nutzen. N-Ergebnisse festhalten; für U-Aussagen separat freigegebene Methode. | H-C01–H-C09; RM-06/RM-08; G10-03/05 |
| TR-15 | Tatsächliche Produktnachweise, Lücken, Ausnahmen und Prüfer-/Inhaberentscheidung dokumentieren. Änderung am falschen Ziel, unzugängliche notwendige Handlung oder falschen Erfolg vor Empfehlung im betreffenden Umfang beheben; ungeklärtes kritisches Risiko stoppt Kandidaten. Reproduzierbare Regression und Pflegeverantwortung sichern. Gemeinsame Komponente erst bei >1 glaubwürdigen Abnehmer vorschlagen. Tatsächliche Produkt-Release-Gates gelten; SDP 1.0 verlangt separat G10-01–07. | RM-09/RM-10/RM-11/RM-18; G10-06/07 |

## Kleines Beispiel (nur Papierprüfung)

Ein lokaler Einzeldatensatz-Editor: Tiefe A/B/C nach tatsächlichem Schreibrisiko wählen (bei Persistenz mindestens B erwägen). TR-01–04, TR-06–08, TR-12–15 einschlägig; TR-05 zumindest für barrierefreie Vorgabe; TR-09 und Auftragsanteil von TR-11 nur bei fehlender Sammel-/Auftragsfunktion N/A; Meldungsanteil und Rücknahme TR-10 je nach Relevanz prüfen. Zwei fiktive Datensätze, veraltete Revision, verlorener Beleg, Tastaturweg. Erwartetes sicheres Verhalten festhalten, Ist-Status OPEN lassen bis geprüft. Kein Produkt-, Übernahme- oder Teilnehmerergebnis behauptet. Bei reiner CLI dieselben Zustands-/Ergebnisregeln ohne Screen-Widgets erwägen.

Weiter: [Produkttransfer-Prioritäten](../guidelines/PRODUCT-TRANSFER.de.md); ausgefüllten Nachweis in Produkt-PR zurückführen und dessen Revision in SDP erst bei Freigabe referenzieren.


**Prüfhinweis (26.12.2026, Vorschlag):** [kritische Zweitprüfung](../decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md) identifiziert Mehrdeutigkeiten in Sammelzeilen und Verhältnismäßigkeit. Prüflistenkandidat und ursprüngliche Evidenz erhalten; vorgeschlagene Trennung der Evidenzergebnisse sowie risikoabhängige Anwendung vor Produktkorrekturen berücksichtigen. Kein neues Pflichtgate.
