# RM-11-Kandidat — praxisnaher Design-Review und Evidenzübergabe

[English](REVIEW-EVIDENCE-PRACTICE.md) · [Kurzvorlage](../templates/SCREEN-DESIGN-REVIEW.de.md) · [RM-10-Nachprüfung](../research/RM-10-FOLLOWUP-2026-12-26.de.md)

**Umfang und Status:** Vorgeschlagenes Arbeitspaket der zweiten Phase, 26.12.2026. Die maßgebliche Roadmap endete bisher bei RM-10. Auf den Auftrag des Inhabers, mit dem nächsten RM fortzufahren, überführt dieser Kandidat die Folgearbeitsprioritäten von RM-10 in ein verhältnismäßiges, wiederverwendbares Reviewverfahren. Er behauptet keine Freigabe von Release 1.0, normativem Standard, neuer Forschungsphase, Produktänderung oder Teilnehmerstudie. Die Kurzvorlage bleibt gültig und freiwillig. Das Paket ist als dokumentarischer Kandidat abgeschlossen, nicht als empirisch validiertes Verfahren.

## RM-11.01 — Angemessene Prüftiefe wählen

Vorhandene Produktreviews/Issues/PRs nutzen statt doppelte Dokumentation zu erzeugen. Eine konkrete Aufgabe und einen Ausgangsstand festhalten. Nur relevante Kriterien wählen; Ausschlüsse begründen.

| Tiefe | Anlass | Mindestens nützliche Evidenz |
|---|---|---|
| A — leichtgewichtig | Kleine CLI- oder GUI-Änderung, geringe Auswirkungen, einfach reversibel | Definierte Aufgabe, beobachtetes Ergebnis, bekannte Grenzen und nächste Aktion. Bei reiner CLI nur relevante Grundsätze nutzen; keine visuellen Komponenten verlangen. |
| B — Arbeitsablauf | Neuer Editor/Navigation/Filter, geänderte Interaktion oder Zustand, wiederkehrendes Nutzerproblem | Repräsentative Aufgabe und Alternativen, korrekter Datensatz/Geltungsbereich, Validierung und Wiederherstellung, Tastatur, tatsächliche Plattform und visuelle Randbedingungen; ggf. echte Hilfsmittel. |
| C — größere Auswirkungen / Forschung | Irreversible Aktion, sensible Daten, Berechtigungsgrenze, Automation/Adaptivität oder empirische Aussage über Menschen | Produktrisikoprüfung, geeignete Fach- und Barrierefreiheitsbeteiligung, ausdrückliche Freigabe, geeignete Evidenz und Abbruchkriterien. Bei Personenforschung zuerst separates Ethikverfahren anwenden. |

Die Tiefe ist eine Empfehlung nach Folgen und Unsicherheit, nicht Projektgröße oder verpflichtendes Quality Gate. Auch kleine Werkzeuge können Tiefe C erfordern. Irrelevante Kriterien mit Begründung als nicht anwendbar, zutreffende aber nicht geprüfte als offen kennzeichnen.

## RM-11.02 — Evidenz je Befund interpretierbar machen

Für den eigentlichen Review die vorhandene Kurzvorlage nutzen. Bei der Übergabe eines Befundes nur bei Bedarf diesen Mindestdatensatz ergänzen:

| Feld | Was festzuhalten ist |
|---|---|
| Kontext | Produkt, unveränderliche Revision, Plattform/Version, Aufgabe, Eingabemodus, ggf. Darstellungsgröße/Skalierung/Screenreader; Ausgangsstand und Vergleich. |
| Kriterium | Ggf. stabile Grundsatz-/Muster-/Aufgaben-ID, erwartetes beobachtbares Ergebnis einschließlich Widerlegungskriterium. |
| Methode | Quellcodeinspektion, statische Prüfung, simulierte Interaktion, tatsächlicher technischer Lauf, manuelle native/Hilfsmittelprüfung oder separat genehmigte Teilnehmerstudie; exakter Befehl oder Schritte. |
| Ergebnis | Bestanden, nicht bestanden, teilweise, blockiert, nicht durchgeführt oder nicht anwendbar; tatsächlichen Verlauf angeben und reproduzierbare Evidenz einschließlich negativer Ergebnisse beifügen. |
| Grenzen | Nicht durch Methode Nachweisbares; Umgebungsprobleme, Unsicherheit, fehlende Abdeckung, ggf. Stichprobe und Übertragbarkeit. |
| Umgang | Beibehalten, gezielt verbessern, untersuchen, zurückstellen oder verwerfen; verantwortliches Produktprojekt, nächste Aktion und Abschlussnachweis. |

Das Ergebnis gehört zum Kriterium, zur Revision und zur Methode, nicht zum gesamten Produkt. Nie einen nativen oder empirischen Erfolg aus einer Browser-/DOM-Assertion ableiten. Fehler vor Testausführung sind eine Umgebungsblockade; fehlgeschlagene Assertion bleibt fehlgeschlagenes Kriterium bis zur Untersuchung. Auch nach Korrektur einen früheren Fehler mit beiden Revisionen und neuem Ergebnis erhalten. Keine Prozentzahl oder Gesamtwertung ersetzt ungelöste folgenschwere Kriterien.

## RM-11.03 — Ganze Interaktion statt nur Bildschirm prüfen

Synthetische Aufgabe mit zwei ähnlichen Objekten wählen, wenn falsche Identität Schaden verursachen könnte. Nur zutreffende Pfade abdecken; tatsächliche Evidenz je Pfad getrennt festhalten.

| Pfad | Beobachtbares Kriterium |
|---|---|
| Einsteigen | Über normalen Weg und relevante Suche/Direkteinstieg sind gewählter Kontext und Objekt klar. |
| Handeln | Nutzer erkennt beabsichtigte nächste Aktion samt Geltungsbereich; fremde Daten oder Berechtigungen bleiben unverändert. |
| Korrigieren | Ungültige Eingabe erhält wahrnehmbare, handlungsleitende Rückmeldung; korrigierbare Werte bleiben erhalten. |
| Verlassen und fortsetzen | Zustand und Kontext bleiben erhalten oder Verlust wird ausdrücklich erklärt; Ankunftsfokus und Navigation sind vorhersehbar. |
| Rückgängig machen oder stoppen | Abbruch, Rückgängig oder Wiederherstellung funktionieren wie versprochen; keine irreführende Reversibilitätsbehauptung bei irreversiblen Aktionen. |
| Zugang | Tatsächliche Zielplattform, Tastatur, Skalierung, Kontrast und zutreffende Hilfsmittel; tatsächliche Sprachausgabe und Fokus von DOM-/AX-Prüfungen unterscheiden. |
| Wechseln | Können asynchrone Ergebnisse in anderer Reihenfolge eintreffen, zählt der zuletzt beabsichtigte Kontext; veraltete Antwort kann keinen anderen Datensatz adressieren. |

Akzeptanz oder subjektiven Aufwand nur mit geeigneter, genehmigter Methode messen. Komponenten-/Klickzahlen oder Aufgabenzeit allein beweisen keine geringere kognitive Belastung. Dashboards, Tabs oder Expander nicht ohne konkreten Aufgabenvorteil vorschreiben.

## RM-11.04 — Papierprobelauf zur Evidenzklassifikation

Dies sind Papierbeispiele im Abgleich mit den tatsächlichen RM-10-Unterlagen, keine neuen Laufzeit-, Produkt- oder Teilnehmerprüfungen. Sie prüfen, ob das Verfahren gute, unvollständige und ungünstige Evidenz unterscheidet.

| Fall | Beispieleingabe | Richtiger Umgang |
|---|---|---|
| RC-01 | PIMS-Archivbestätigung hat Abbruch als Standard und reversiblen Zustand im Quellcode. | Nur positiver Quellcodenachweis; Praxiskriterium teilweise bis tatsächlicher Katalog-/Identitätsprüfung. |
| RC-02 | Browserdatei fehlt; alle Starts scheitern vor Assertions. | Umgebung blockiert, kein Funktionsurteil; Reproduktion auf Testhost nötig. |
| RC-03 | Acht Skripte erfolgreich, RM-02 mit fehlgeschlagener barrierefreiheitsbezogener Assertion. | Acht begrenzte Laufzeiterfolge; fehlgeschlagene Assertion gesondert untersuchen; kein Gesamterfolg und keine Aussage über echten Screenreader. |
| RC-04 | Ein Prototyp hat weniger Steuerelemente, aber keinen realen Aufgabenvergleich. | Keine nachgewiesene Aufwandsreduktion oder Akzeptanzverbesserung; ganze Arbeitsabläufe vergleichen. |
| RC-05 | PIMS-Quellcode deutet veraltete asynchrone Auswahl an, nicht reproduziert. | Risikohypothese, mit isolierten Testdaten reproduzieren; bei Identitätsabweichung abbrechen; kein bestätigter Defekt oder ungenehmigter Fix. |
| RC-06 | Reines CLI-Werkzeug ohne grafisches Layout; tastaturgesteuerte Validierung bleibt relevant. | Grafisches Layout begründet nicht anwendbar; zutreffende Eingabe-/Fehler-/Kontinuitätspfade weiter prüfen. |
| RC-07 | Personenbezogener Vergleich ohne Ethikfreigabe. | Nicht durchgeführt, stoppen und gesonderte Entscheidung einholen; keine Kamera/Aufzeichnung oder Teilnehmerrekrutierung. |
| RC-08 | Neue Version oder widersprechende Evidenz nach vorherigem Bestehen. | Historisches Ergebnis bewahren, genaue Revision/Methode ergänzen, betroffenes Kriterium wieder öffnen, Umfang erneut bewerten. |

Papierprobelaufergebnis: Alle acht Klassifikationen unterscheiden Methode, Ergebnis und Folgearbeit ohne Behauptung eines produktweiten Bestehens; offene Fragen bleiben offen. Keine externe unabhängige Validierung oder Untersuchung des Nutzens des Verfahrens.

## RM-11.05 — Übergabe und Pflege

- Produktprojekt verantwortet zutreffende Gestaltungsentscheidungen, Tests, Schutzmaßnahmen und Freigabe. SHIS pflegt Evidenzkonvention, stabile IDs, Empfehlungen und Grenzen. UI Toolkit verantwortet gemeinsame Bedienelementimplementierung nur bei Freigabe; wiederverwendbares Muster erzwingt kein Redesign.
- Nur ausgewählte Evidenzdatensätze im bestehenden Issue/PR/Review ergänzen. Exakte SHIS- und Produktrevision verlinken. Ändert sich eine Aussage, beide Sprachen, einschlägiges Evidenzregister/Entscheidungsprotokoll und Changelogs fortschreiben; frühere Befunde mit Datum und Nachfolgeverweis erhalten.
- Verantwortlicher und Rhythmus bleiben Inhaberentscheidungen; vorgeschlagener Standardfall ist anlassbezogene Prüfung bei Änderung des Arbeitsablaufs, der Plattform, einschlägiger Evidenz oder behaupteten Geltungsbereichs. Keine geplanten Aufgaben oder verpflichtendes Gate.
- Ungeklärtes Identitäts-, Datenverlust-, Zugriffs- oder Einwilligungsrisiko vor Nutzung betroffener Funktion an verantwortlichen Produktinhaber eskalieren. Quellcodeinspektion ersetzt keine nötigen Plattform-/Forschungsprüfungen.
- Foundation 0.1 und ursprüngliche 74 Aufgaben unverändert erhalten. D-32 bleibt vorgeschlagen. Kein Release 1.0 oder Verpflichtung für Development Standard/RDS.

## Abnahme und nächster Schritt

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-11.01 | Drei verhältnismäßige Prüftiefen, Auswahlregeln und Ausschlüsse dokumentiert. |
| RM-11.02 | Evidenzdatensatz definiert Revision, Methode, Ergebnis, Grenzen und Umgang ohne Vermischung der Evidenztypen. |
| RM-11.03 | Sieben Arbeitsablaufpfade einschließlich Fehler, Orientierung, Kontinuität, Zugang und asynchroner Identität. |
| RM-11.04 | Acht Papierfälle einschließlich negativer, blockierter und nicht anwendbarer Evidenz geprüft. |
| RM-11.05 | Zuständigkeitsgrenze, zweisprachige Pflege und sichere Übergabe dokumentiert. |

Alle fünf dokumentarischen Abnahmekriterien bearbeitet. Inhaberprüfung dieses vorgeschlagenen Meilensteins und tatsächliche Anwendung in nativem Produktreview bleiben erforderlich, bevor Praxistauglichkeit behauptet wird. Keine Originalaufgabe wird automatisch abgeschlossen. Nächste konkrete Praxisaufgabe bleibt der RM-10-Windows-/Hilfsmittelprobelauf; diese Evidenzkonvention für die Übergabe nutzen. Spätere RM erst bei bestimmtem Bedarf und Inhaberentscheidung definieren, nicht um RM-10-Gates zu umgehen.

**Nachtrag RM-12:** [Kontextintegrität](CONTEXT-INTEGRITY.de.md) greift RC-05 in einer synthetischen Prüfung auf (12/12 Modelltests, 6/6 Browserdurchgänge). PIMS-Risiko weiterhin nicht nativ reproduziert; kein produktweiter Erfolg oder Defekt behauptet.

**RM-18-Ergänzung:** [Transferprüfliste](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md) konkretisiert die Prüfung vor Implementierung, Merge und Release. Gleiches Nachweisprotokoll, A/B/C-Tiefe und N-Befunde nutzen. [Phasenprüfung](../decisions/RM-18-READINESS.de.md) enthält synthetische technische Evidenz, keine abgeschlossene Produktprüfung; fehlgeschlagene oder fehlende Nachweise sichtbar halten.
