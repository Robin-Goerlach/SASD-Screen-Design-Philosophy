# RM-13-Kandidat — nach unbestätigtem Aktionsausgang sicher weiterarbeiten

[English](UNCERTAIN-OPERATION.md) · [RM-12-Kontextintegrität](CONTEXT-INTEGRITY.de.md) · [RM-11-Evidenzpraxis](REVIEW-EVIDENCE-PRACTICE.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Folgemeilenstein der zweiten Phase, zuvor nicht in Roadmap zugeordnet. RM-12 unterschied verlorene Antwort von bestätigtem Erfolg und schloss blindes Wiederholen aus; RM-13 untersucht, wie Nutzer Unsicherheit ohne versehentliche doppelte Wirkung auflösen können. Bewusst additive Aktion (fiktiven Prüfvermerk zu P-101 hinzufügen) als Gegensatz zum Aktualisieren eines Zustands. Lokaler synthetischer technischer Kandidat, keine tatsächliche Änderung von PIMS, Education Manager oder anderem Produkt. Alle 74 Originalaufgaben offen, insbesondere SDP-024, SDP-025, SDP-026 und SDP-028. Foundation 0.1 und D-32 unverändert, keine Freigabe 1.0.

## RM-13.01 — Problem, Alternativen und angestrebtes Ergebnis

Ein Schreibvorgang kann beim Dienst erfolgreich sein, während seine Antwort verloren geht. „Fehlgeschlagen“ und uneingeschränktes „Erneut versuchen“ riskieren zweiten Vermerk; „Gespeichert“ riskiert fehlenden Vermerk. Umgekehrter Fehler wäre, tatsächlich neuen Vermerk allein wegen gleichen Textes zu verbieten. Ausgang, Objektidentität und Nutzerabsicht brauchen getrennte Darstellung.

Relevante Grundsätze: SDP-P03 (Orientierung), SDP-P07 (Arbeitsweisen und Architektur), SDP-P08 (Kontinuität), SDP-P10 (menschliche Kontrolle), SDP-P12 (unterstützende Interaktion). Ergänzt SDP-PAT-03 und SDP-PAT-04 ohne weiteres angenommenes Muster.

| Ansatz | Vorteil | Grenze |
|---|---|---|
| Sperren und manuelle Klärung durch verantwortliche Person | Geeignet, wenn sichere Wiederzustellung nicht feststeht | Verzögert Arbeit; genaue Aktionskennung und sinnvollen Klärungsweg anzeigen. |
| Aktuellen fachlichen Zustand nach Unsicherheit lesen | Kann feststellen, was aktuell sichtbar ist | Gleicher Text oder Wert beweist nicht, welche Aktion ihn erzeugte; spätere Änderungen können ursprünglichen Ausgang verdecken. |
| Maßgeblichen Aktionsbeleg zur ursprünglichen Aktion abrufen (Kandidat) | Kann bestätigten Erfolg, endgültige Ablehnung und ungeklärten Ausgang unterscheiden | Erfordert Produktdienstvertrag und berechtigten Belegzugriff; Statusabfrage kann selbst fehlschlagen. |
| Identische Aktion bei nachgewiesenem Wiederzustellungsvertrag ausdrücklich erneut zustellen (optionaler Kandidat) | Kann fehlende Zustellung klären, ohne absichtlich zweite Aktion auszulösen | Erfordert stabile Aktions-ID, identischen Inhalt, bereichsgebundene Deduplizierung, sichere Aufbewahrung/Ablauf und atomare Konsistenz; kein bedingungsloses oder automatisches Wiederholen. |
| Wo passend natürlich wiederholbare Fachoperation gestalten | Kann Wirkungssemantik vereinfachen | Ausgang und Nebenwirkungen weiterhin klären; additive Aktionen ggf. nicht natürlich wiederholbar. |

Unsicherheit sichtbar lassen, ohne Nutzer Schuld zu geben oder künstliche Frist aufzuerlegen. Weniger Klicks oder ruhige Oberfläche beweisen kein Vertrauen oder geringeren Aufwand.

## RM-13.02 — Minimaler Aktions-/Belegvertrag

Unveränderliche Aktionsidentität, Ziel und normalisierten Inhalt getrennt von jedem flüchtigen Anfrageversuch verwenden. Nutzerentscheidungen und Dienstzustandsübergänge getrennt. Muster vergibt sitzungslokale Serienkennungen, keine produktiven global eindeutigen IDs. Dieselbe Aktion und ihren Inhalt bis zur endgültigen Klärung erhalten; neue Aktion benötigt ausdrückliche neue Absicht. Dienst darf spätere Nutzeraktion mit gleichem Text nicht als Wiederzustellung behandeln.

| Zustand | Sichtbare Information und verfügbare Aktion |
|---|---|
| Entwurf | Nicht gesendet; bearbeitbar; nur nichtleeren Vermerk absenden. |
| Zustellung läuft | Genaue Aktion und Ziel, kein bestätigter Ausgang; doppelte Auslösung und Änderung der Absicht verhindern. |
| Ungewiss | Kein falscher Erfolg oder endgültiger Misserfolg; unveränderlichen Entwurf und Aktions-ID erhalten. Beleg/Status lesen; keine neue Aktion oder blindes Wiederholen. Bei ungeklärtem Ergebnis Aktions-ID zur Klärung nutzen. |
| Statusprüfung | Lesende Statusanfrage, kein weiterer Schreibvorgang. |
| Ungewiss mit ausdrücklicher Wiederzustellungsfreigabe | Weiterhin nicht bestätigt. Nur ausdrückliche identische Wiederzustellung nach simuliertem Dienstvertrag; fehlender Beleg beweist fehlende Wirkung nicht. Freigabe kann vor Zustellung entfallen, deshalb beim Ausführen auch im Dienst prüfen. |
| Bestätigt | Passender Beleg identifiziert Aktion, Ziel, Inhalt und erfassten Eintrag; Ergebnis anzeigen. Neuer Vermerk ist gesonderte ausdrückliche Entscheidung. |
| Endgültig abgelehnt | Passende protokollierte Ablehnung, Grund und erhaltene Eingabe; korrigieren und ggf. ausdrücklich neue Aktion beginnen. Keine automatische Wiederholung. |

Nur aktuell ausstehender Anfrageversuch darf angezeigten Zustand abschließen. Fehlerhafte, unpassende, verlorene oder mehrdeutige Antwort bleibt unbestätigt. Gültige Statusantwort kann früheren Ausgang trotz verlorener ursprünglicher Antwort klären. Veralteter/doppelter Callback ändert aktuellen Zustand nicht. Musterjournal liefert vorhandenen endgültigen Beleg für gleiche ID und Inhalt, lehnt Abweichungen ohne zweite Wirkung ab und verweigert neue Wiederzustellung bei nicht verfügbarer Freigabe.

**Produktgrenze:** Produktinhaber/Dienst muss Identität, Berechtigungen und Fachregeln festlegen und unabhängig prüfen. Produktiver Deduplizierungsvertrag erfordert passend abgegrenzte stabile Kennung, exakten Absichtsvergleich, atomare/dauerhafte Behandlung von Wirkung und Beleg (auch Fehler dazwischen), Konkurrenz- und Aufbewahrungs-/Ablaufregeln, autorisierte Statusabfrage und Klärung ungewisser Wirkungen. Timeout ist kein Rollback; fehlender Beleg nicht zwingend Misserfolg. Fehlende aufbewahrte Kennung nicht bei unklarer Aufbewahrung als sicher behandeln. Keine Wiederholungsfunktion allein auf Grundlage dieses Musters einsetzen. Wenn Wiederzustellung nicht nachweislich sicher, Aktion ungeklärt lassen und eskalieren. Einfache Map/Array im Speicher demonstriert Vertrag in einem JavaScript-Prozess, keine dauerhafte, verteilte oder Exactly-once-Semantik.

## RM-13.03 — Synthetischer lokaler Prototyp

- [Deutschsprachiges Prüfvermerkmuster](../examples/rm-13/SASD-RM-13-Ungewisser-Speicherausgang.html) neben [gemeinsamem Aktionsmodell](../examples/rm-13/operation-model.js). Beide Dateien ins gleiche lokale Verzeichnis herunterladen. Keine realen Daten, Netzwerk, dauerhaftes Journal oder Fremdassets. Zurücksetzen löscht ausdrücklich synthetische Sitzung; Wiederherstellung nach Browserneustart nicht implementiert.
- Ausdrückliche ursprüngliche Aktions-ID, aktueller Entscheidungsstatus, erhaltene Eingabe und separate Liste bestätigter Vermerke. Liste entspricht nur in Ansicht bestätigten Belegen, kein maßgeblicher Katalog. Sichtbares Test-Orakel zeigt getrennt synthetische Dienstanzahl; nie Beleg aus gleichem Facheintrag ableiten.
- Prüfsteuerung stellt normale Antworten zu, verwirft vor/nach Ausführung, liefert ausdrückliche Ablehnung oder falsche Antwort und aktiviert/deaktiviert simulierten Wiederzustellungsvertrag. Keine empfohlene Produkt-UI. Synthetischer Dienst nutzt Journal und liefert vorhandenen Beleg für passende Absicht. Einthreadige Implementierung beweist keine Atomarität bei realer Konkurrenz, Absturzsicherheit oder Berechtigungsprüfung.
- Semantisches HTML, beschriftetes Textfeld, native Steuerelemente, sichtbarer Tastaturfokus, textlicher Statusbereich und schmale Ansicht. Statusmeldungen von Bestätigung unterschieden, kein automatisch gewählter neuer Schreibvorgang. UI führt Fokus von deaktiviertem Auslöser weg und bei ausdrücklichem neuen Eintrag zum Entwurf. Native Sprachausgabe und tatsächliches Nutzerverständnis/Aufwand ungeprüft.

## RM-13.04 — Evidenz und Reproduktion

[Modelltests](../examples/rm-13/check-operation-model.cjs) im Repository-Wurzelverzeichnis mit Node.js ausführen:

```bash
node --test examples/rm-13/check-operation-model.cjs
```

Lokal Node.js 24.24.0: 15/15 benannte Tests ohne externe Abhängigkeit bestanden. Keine Wartezeit-Sleeps, kein Netzwerk oder Produktivdaten.

| Fall | Erwartete Beobachtung | Lokales Ergebnis |
|---|---|---|
| OP-01 | Leere/ausstehende Eingabe nicht doppelt senden, eingefrorene Absicht ändern oder neue Aktion beginnen | Bestanden |
| OP-02 | Passender bestätigter Beleg begründet Erfolg | Bestanden |
| OP-03 | Ausführung mit verlorener Antwort bleibt ungewiss bis Statusabfrage | Bestanden |
| OP-04 | Fehlende Zustellung, gültige Statusfreigabe, ausdrückliche Wiederzustellung genau derselben Absicht | Bestanden |
| OP-05 | Original und identische Wiederzustellung in beiden Ankunftsreihenfolgen ergeben eine synthetische Wirkung | Bestanden |
| OP-06 | Verlorene Statusantwort erlaubt keinen Schreibvorgang | Bestanden |
| OP-07 | Falsche ID/Ziel/Inhalt oder unvollständiger Beleg begründen keinen Erfolg | Bestanden |
| OP-08 | Nicht-erfasst-Antwort auf erste Zustellung ist keine Statusfreigabe | Bestanden |
| OP-09 | Fehlende Freigabe sperrt weitere Zustellung und neue Absicht | Bestanden |
| OP-10 | Freigabe entfällt zwischen Statusabfrage und Wiederzustellung; Muster verweigert Schreiben | Bestanden |
| OP-11 | Protokollierte Ablehnung erhält Entwurf; korrigierte neue Aktion hat neue ID | Bestanden |
| OP-12 | Später/doppelter Callback überschreibt aktuellen Ausgang nicht | Bestanden |
| OP-13 | Gleiche Kennung mit geändertem Ziel oder Inhalt erzeugt keinen weiteren Eintrag | Bestanden |
| OP-14 | Gesondert ausdrücklich gewählte Aktion mit gleichem Text wird nicht falsch dedupliziert | Bestanden |
| OP-15 | Verlorener Ablehnungsbeleg bleibt ungewiss bis maßgebliche Statusabfrage | Bestanden |

[Browsertest](../examples/rm-13/check-operation-browser.cjs) durchläuft drei Szenarien bei 1.100 und 320 CSS-Pixeln: Ausführung mit verlorener Antwort und bewusst separater neuer Absicht; fehlende Zustellung mit entfallender Freigabe und ausdrücklicher identischer Wiederzustellung; falsche Antwort, fehlgeschlagene Statusabfrage, fehlende Freigabe, endgültige Ablehnung und Korrektur. Prüft Tastaturaktivierung, gesperrte unsichere Wege, erhaltenen Text, Ziel/Aktions-ID, bestätigte Liste gegenüber Test-Orakel, Fokus, ausgewählte Chromium-Accessibility-Baumsemantik, keine Seiten-JS-Ausnahmen und keinen horizontalen Überlauf an Prüfpunkten. Mit [RM-10-Testumgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md) und node examples/rm-13/check-operation-browser.cjs reproduzieren. Lokale Browserdatei fehlt, gehostete Tests getrennt.

**Gehosteter Lauf:** Auf Codecommit [8420d70a](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/8420d70a2d8db37ea01a4b547cd60973eb6446c2) war GitHub-Actions-[Lauf 51960666951](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/actions/runs/51960666951) erfolgreich. Joblogs bestätigen 15/15 neue Modelltests, 6/6 neue Browser-Szenario-Breiten-Kombinationen (3 Szenarien bei 1.100 und 320 CSS-Pixeln, Chromium 151.0.7922.34, Playwright 1.62.1) und 11/11 bisherige Skripte (zehn Browserskripte und ein Modelltestskript); insgesamt 13/13 Skripte (elf Browserskripte und zwei Modelltestskripte). Nachfolgende Dokumentation ändert geprüften Code und Workflow nicht.

Vorhandenen gezielten Workflow um exakten Branch und relevante Dateien ergänzt, kein Zeitplan oder Repository-Schreibrecht. Führt auch ältere Prototypabläufe aus. Synthetische technische Assertions, kein Beweis erfolgreicher realer Transaktionen, dauerhafter Wiederaufnahme, echter Hilfsmittelbedienung, ergonomischen Vorteils, Nutzerakzeptanz, externer Kontrolle oder Konformität.

**Strukturprüfung:** 105 Dateien, 39 Markdown-Paare, 740 relative Dateiverweise und 40 Überschriftenfragmente (angenäherte Ankerprüfung); keine fehlenden Ziele oder ID-Mengenabweichungen. Beide Backlogs erhalten alle 74 ursprünglichen offenen Checkboxen; Foundation und sämtliche früheren HTML-/JavaScript-Dateien bytegleich. Keine professionelle Übersetzungs-, semantische oder externe Linkprüfung.

## RM-13.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-13.01 | Problem unbestätigten Ausgangs, Alternativen und Abwägungen beschreiben, Wirkung von Nutzerabsicht trennen. |
| RM-13.02 | Ausdrücklichen Zustands-/Beleg- und begrenzten Wiederzustellungsvertrag mit Produktgrenze definieren. |
| RM-13.03 | Lauffähiges synthetisches Modell und UI mit separater Fehlerinjektion liefern. |
| RM-13.04 | Reproduzierbare Modell-/Browsertests mit beobachteten Ergebnissen und Grenzen. |
| RM-13.05 | Zweisprachige Übergabe, ursprüngliche Aufgaben/Freigabestatus erhalten, offene produktspezifische Gates deutlich machen. |

**Kandidatenstatus:** Alle fünf begrenzten technischen/dokumentarischen Teilpakete abgeschlossen; Inhaberprüfung, dauerhafter Dienst-/tatsächlicher Produkt- und Hilfsmittelnachweis offen. Bei späterem Produkttransfer [RM-11-Reviewpraxis](REVIEW-EVIDENCE-PRACTICE.de.md) nutzen: reale additive Aktion und isolierte Testdatenbank wählen, Schreiben vor Timeout und Timeout vor Schreiben, konkurrierende doppelte Zustellung, Absturz zwischen dauerhafter Wirkung/Beleg und Ablauf simulieren. Autorisierte Belegabfrage, gespeicherte Daten, exakt beabsichtigten Inhalt, Wiederaufnahme nach Neustart und fehlende unbeabsichtigte Mehrfachwirkung prüfen. Nativen Fokus/Text/Skalierung/tatsächliche Sprachausgabe einschließlich Verbindungsverlust prüfen. Stoppen, falls Ausgang nicht klärbar oder Dienstvertrag unzureichend. Keine Integration oder verbindlicher Standard freigegeben. Keine neue Teilnehmerstudie, Telemetrie, personenbezogene Daten oder unabhängige Validierung; bei separater Forschung [Ethik](../ethics/RESEARCH-ETHICS.de.md) beachten.

Nächste konkrete Praxisaufgabe: offener nativer Windows-/Hilfsmitteldurchgang mit RM-11-Verfahren und RM-12-/RM-13-Fällen in geeigneten isolierten Produktumgebungen. Alle ursprünglichen Aufgaben offen; RM-10-Gates bleiben. Spätere RM-Nummern erst bei konkretem Bedarf belegen.
