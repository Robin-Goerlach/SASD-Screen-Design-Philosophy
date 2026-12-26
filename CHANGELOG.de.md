# Änderungsprotokoll

## Kandidat — kritische Transferprüfung vor PIMS-Überarbeitung (26.12.2026)

- [Kritische Zweitprüfung](decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.de.md): 14 Prüfbefunde und minimale Alternativen, ursprüngliche PIMS-Evidenz präzisiert, fehlerhafte PIMS-Baseline-Links korrigiert und Engineering-Invarianten von ergonomischem Nutzen getrennt. Kein neuer PIMS-Test, Produktcodeänderung, RM, Gate-Abschluss oder normative Entscheidung.

## Kandidat — erste tatsächliche PIMS-Produkttransferprüfung (26.12.2026)

- [PIMS-Transferevidenz](research/PIMS-PRODUCT-TRANSFER-2026-12-26.de.md): alle 15 Kriterien; Windows 129/131, zwei reproduzierte fehlgeschlagene Kontextintegritätsassertionen, Mehrdeutigkeit nach simuliertem Commit-Fehler. Positive SQLite-/Revisionsevidenz erhalten. PIMS-Dokumentations-PR und separater roter Diagnoseentwurf; keine Produktkorrekturen. G10-04 und übrige ungelöste Gates offen, alle 74 Aufgaben unverändert; kein Release oder normative Übernahme.

## Integriert — RM-18 (26.12.2026)

- PR #19 mit erhaltener Abstammung gemergt. [Merge- und Branchprüfung](decisions/RM-18-MERGE-REVIEW.de.md): 135/135 Dateien überprüft, 119/119 Nicht-Browsertests erneut bestanden, gehostete 23/23 Prüfscripte am unveränderten technischen Stand bestätigt; 19 Branches ohne exklusive Commits. Keine Löschung ausgeführt. Kein Release oder normative Übernahme.


## In Arbeit — RM-18-Abschlusskandidat (26.12.2026)

- [Reifeprüfung](decisions/RM-18-READINESS.de.md) für beide Phasen; kumulative Abstammung #12–#18, erhobene Vertragsgrenzen, D-32 und offene RM-10-Gates bewahrt.
- [Produkttransfer-Prüfliste](templates/PRODUCT-TRANSFER-CHECKLIST.de.md) mit 15 IDs, Prüfschritten vor Implementierung, Merge und Release, Nachweisstatus und Plattformgrenzen.
- RM-12-Mangel reproduziert: erneute Aktion bei ungewissem Ausgang möglich. Sitzungslokale Zielsperre und sichtbaren Status ergänzen, fehlende Antwort sicher behandeln; keine dauerhafte Klärung erfunden. Zehn übergreifende Modell- und sechs Strukturtests; 23/23 Prüfscripte im gehosteten Lauf erfolgreich, RM-12 nun 8/8 Browserdurchgänge. Workflow nur um exakten Branch ergänzt.
- Alle 74 Originalaufgaben offen; keine Produktänderung, Personenforschung, normative Freigabe, Namensänderung oder 1.0.


## In Arbeit — RM-17-Kandidat (26.12.2026)

- [Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](guidelines/NOTICE-MANAGEMENT.de.md) als vorgeschlagener Folgemeilenstein: Informations-/Warnungs-/Sperrstatus, getrennte Kenntnisnahme und Klärung, kontextbezogene Aufmerksamkeit, Revisionen, explizite Rückkehr und Erhalt von Entwürfen; 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich.
- Vorhandenen gezielten GitHub-Actions-Workflow für exakten RM-17-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-16-Kandidat (26.12.2026)

- [Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](guidelines/JOB-CONTROL.de.md) als vorgeschlagener Folgemeilenstein: fester Auftragsumfang, bestätigter Fortschritt, kooperative Pause/Abbruch, Erhalt von Teilwirkungen, lesende Klärung ohne automatische Fortsetzung; 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Ersten schmalen Layoutfehler und Korrektur dokumentiert.
- Vorhandenen gezielten GitHub-Actions-Workflow für exakten RM-16-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-15-Kandidat (26.12.2026)

- [Sichere Rücknahme bestätigter Aktionen](guidelines/ACTION-REVERSAL.de.md) als vorgeschlagener Folgemeilenstein: beleggebundene Einzelziel-Kompensation mit neuer Revision und eigener Auftrags-ID, Konflikt/Ablehnung/Ungewissheit getrennt; 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich.
- Vorhandenen gezielten GitHub-Actions-Workflow für exakten RM-15-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-14-Kandidat (26.12.2026)

- [Expliziter Auswahlumfang und sichere Sammelaktionen](guidelines/BATCH-SCOPE.de.md) als vorgeschlagener Folgemeilenstein: fester Geltungsbereich, seitenübergreifende Auswahl, unveränderliche Ziel-/Revisionsliste, zielbezogene Ergebnisse und lokale Sperre ungeklärter IDs; 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich.
- Vorhandenen gezielten GitHub-Actions-Workflow für exakten RM-14-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-13-Kandidat (26.12.2026)

- [Unbestätigter Aktionsausgang](guidelines/UNCERTAIN-OPERATION.de.md) als vorgeschlagener Folgemeilenstein: Beleg-/Wiederzustellungsvertrag, lokales Prüfvermerkmuster, gemeinsames Modell; 15/15 neue Modelltests, 6/6 neue Browserdurchgänge und 11/11 bisherige Skripte erfolgreich.
- Vorhandenen gezielten GitHub-Actions-Workflow für exakten RM-13-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-12-Kandidat (26.12.2026)

- [Kontextintegrität bei asynchroner Arbeit](guidelines/CONTEXT-INTEGRITY.de.md) als vorgeschlagener Folgemeilenstein: Zustandsvertrag, lokaler Katalog, gemeinsames Modell, 12/12 Modelltests, 6/6 neue Browserdurchgänge und 9/9 ältere Skripte erfolgreich.
- Vorhandenen gezielten GitHub-Actions-Workflow für den exakten RM-12-Testbranch ergänzt; kein Zeitplan.
- Keine Produktänderung, Personenforschung, normative Freigabe oder 1.0; alle 74 Originalaufgaben offen.

## In Arbeit — RM-11-Kandidat (26.12.2026)

- [Praxisnaher Design-Review und Evidenzübergabe](guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) als vorgeschlagener Folgemeilenstein; fünf dokumentarische Teilpakete, drei Prüftiefen, sieben Arbeitsablaufpfade und acht Papierfälle. Keine neue verbindliche Vorgabe oder empirische Validierung; RM-10-Gates bleiben bestehen.

## In Arbeit — RM-10-Nachprüfung (26.12.2026)

- PR #11 integriert; elf Branch-Heads vollständig in main enthalten, keine Löschung.
- [Nachprüfung](research/RM-10-FOLLOWUP-2026-12-26.de.md) mit portabler RM-02-Regression, GitHub-Actions-Läufen (erster 8/9, korrigierter 9/9), PIMS-Quellcodereview sowie offenen Praxis-/Ethik-/Freigabekriterien.
- Keine Produktänderung, keine Personenforschung, kein Release 1.0; alle 74 Aufgaben weiter offen.

## In Arbeit — RM-10-Reifeprüfung (26.12.2026)

- [Reifeprüfung RM-10.01 bis RM-10.10](decisions/RM-10-READINESS.de.md) mit Grundsatzabdeckung, Evidenz- und Freigabeprüfung, priorisierten Folgearbeiten und D-32 als Entscheidungsvorschlag ergänzt.
- Integrierten Prüfkandidaten aus main und offenen PRs #5–#10 ohne Änderung ihrer Branches oder Freigabe von 1.0 vorbereitet; ursprüngliche 74 Aufgaben weiter offen. Den wiederhergestellten RM-02-Editor per SHA-256 abgeglichen.
- Alle acht Prüfscripte syntaktisch überprüft; Chromium-Neulauf wegen fehlender Browserdatei nicht möglich. Historische technische Nachweise nicht als neue Ergebnisse dargestellt.
- Vier bereits geprüfte RM-08-Quellen mit stabilen IDs SRC-029–SRC-032 registriert (keine erneute Literaturprüfung); Einstieg und Übergabe aktualisiert.

## In Arbeit — RM-04

- [Eingabevalidierung](guidelines/INPUT-VALIDATION.de.md) mit Musterformular und Browserprüfung für Fehlersprung, Entwurfserhalt und Speicherstatus ergänzt.
- Tastaturzugängliche Zusatzhilfe und einen ausdrücklich übernehmbaren Vorlagenwert ergänzt und im Browser geprüft.
- Sichtbare Speichern-Schaltfläche und formularbezogenes Tastaturkürzel mit gemeinsamer Validierung geprüft.

## In Arbeit — Vorbereitung zu RM-03

- [Gestaltungshilfe](guidelines/DASHBOARD-SCOPE.de.md) für den Einstieg und prüfbare Dashboard-Zähler mit synthetischem Fall zu Filtern und Archiv ergänzt.
- [Aufgabenbezogene Ansichten](guidelines/TASK-VIEWS.de.md) mit Prüffällen zu Entwurfserhalt, Fehlersprung, Rückkehr, Zugriff und getrennten Tabs ergänzt.
- Lokale Musteroberfläche und reproduzierbaren Browserdurchlauf für TV-1 bis TV-5 ergänzt. Alle Fälle bestanden bei 1.100 und 320 CSS-Pixeln.
- Dashboard-Musteroberfläche und reproduzierbaren Browserdurchlauf für Zähler, Filter, Archiv und Tastatur ergänzt. Sechs Schritte bestanden bei 1.100 und 320 CSS-Pixeln.

## In Arbeit — RM-05

- [Entwurfserhalt beim Ansichtswechsel](architecture/WORK-CONTINUITY.de.md) mit Prüffällen für Datensatzwechsel, Revisionskonflikte, Filter und Neustart ausgearbeitet.
- Revisionskonflikte mit wiederholtem Parallelstand und getrenntem Abgleich in einer [Musteroberfläche](examples/rm-05/SASD-RM-05-Revisionskonflikt.html) geprüft.
- Ausdrückliche Entwurfssicherung und Wiederaufnahme nach Browserneustart geprüft.
- Sieben Szenarien zur Fensterwiederherstellung nach Monitor- oder Layoutwechsel im Browser simuliert und geprüft.
- Den dokumentierten RM-02-Mustereditor bytegenau ins Repository übernommen.

## In Arbeit — Vorschlag für Iteration 0.2

- Auswahlkriterien und Beispiele zu Navigation, Orientierung, Wiederaufnahme und bedarfsgerechter Sichtbarkeit ergänzt.
- Den freiwilligen Screen Design Review und einen explorativen Versuchsplan zu einem Desktop-Expander ausgearbeitet.
- Quellen zu Breadcrumbs, Expandern und Wiederaufnahme geprüft und Grenzen der Übertragbarkeit dokumentiert.
- Backlog und Entscheidungsregister fortgeschrieben. Ergebnisse aus dem geplanten Versuch stehen aus.
- Roadmap nach beiden Merges abgeglichen und [technischer Probelauf](research/DESKTOP-EXPANDER-PILOT.de.md#technischer-probelauf--2026-12-18) für den lokalen Mustereditor dokumentiert. Manuelle Browser- und Screenreader-Prüfung steht aus.

## In Arbeit — RM-06

- [Evidenzregister und Vergleichsentwurf VAL-01](research/VALIDATION-EVIDENCE.de.md) sowie zwei Quellen zur Formularvalidierung ergänzt.
- Den A/B-Probelauf zur ersten Fehlermeldung als HTML-Beispiel und Playwright-Prüfung ergänzt.

## 0.1 — Repository-Initialisierung und zweisprachige Fassung (2026-12-18)

- Ursprünglichen Foundation-Stand mit 18 Dateien vollständig übernommen und zwei frühere Entwürfe sowie datierten Fortsetzungsprompt bewahrt.
- Vollständige englische/deutsche Parallelfassungen, zweisprachige Navigation, Arbeitsanweisungen für Agenten und Übernahmeprotokoll ergänzt.
- Eigenständiges Repository etabliert und Sprachkonvention dokumentiert. Alle 74 ursprünglichen Backlog-Aufgaben bleiben bis zum Nachweis offen.
- 0.1 bleibt Arbeitsfassung; keine Produktänderung, normative Änderung oder experimentelle Validierung.
- Zweisprachige [Roadmap](ROADMAP.de.md) bis zu einer möglichen 1.0 vorgeschlagen: alle 74 ursprünglichen Aufgaben, separate bedingte Forschungsstränge, Prüfkriterien und offene Entscheidungen berücksichtigt; keine Aufgabe abgeschlossen oder neue Version freigegeben.

## 0.1 — Philosophical Foundation (2026-12-16, Arbeitsfassung)

- Die Gestaltungsdiskussion in dreizehn philosophischen Grundsätzen und praktischen Empfehlungen zusammengeführt.
- Orientierung und Handlungsführung, beherrschbare Komplexität, Akzeptanz und langfristige Usability als zentrale Themen etabliert.
- Offene Fragen in einem Backlog mit stabilen Kennungen und gesonderten Forschungsbriefen gesichert.
- Überlegungen zur Präsentationsarchitektur, vorläufige Ethikleitlinien, Quellenregister und leichtgewichtige Review- und Experimentvorlagen ergänzt.
- Mit dieser Dokumentationsgrundlage sind keine Produktänderungen, externe Validierung, Zertifizierung oder Implementierung eines Forschungswerkzeugs verbunden.

## In Arbeit — RM-07

- [Optionale Darstellungsdichte](guidelines/WORKSPACE-PREFERENCES.de.md) mit getrennten Einstellungen, Vorschau, Reset und Versionswechsel im Browser geprüft.
- Freiwilligen [Schnellzugriff je Arbeitsbereich](guidelines/WORKSPACE-PREFERENCES.de.md) ergänzt und im Browser geprüft.
- [Standardbefehl und Schnellzugriff per Tastatur](guidelines/WORKSPACE-PREFERENCES.de.md#tastaturvergleich-für-h-c09) verglichen und den Ablauf für einen späteren Pilotversuch dokumentiert.
- Die beiden Schaltflächen für die Prüfaktion unterscheidbar beschriftet und Überschrift, Fokus und Statusbereiche in Chromium geprüft.
- Das [technische Arbeitspaket RM-07](guidelines/WORKSPACE-PREFERENCES.de.md#ergebnis-des-arbeitspakets-rm-07) abgeschlossen, Überlauf bei 200 % Grundschriftgröße im schmalen Fenster behoben und erzwungene Systemfarben sowie teilweise Speicherfehler geprüft.

## In Arbeit — RM-08

- Die [Entwurfs- und Evidenzprüfung](guidelines/ADAPTIVE-WORKSPACES.de.md) mit statischem Rückfall, manuellem Vorrang, drei Forschungszusammenfassungen, zehn Prüffällen auf Papier und einem abgegrenzten Vergleichsplan abgeschlossen.

## In Arbeit — RM-09

- [Musterkatalog](guidelines/DESIGN-PATTERNS.de.md) und [Produkttransferprüfung](guidelines/PRODUCT-TRANSFER.de.md) ergänzt. Acht Browser-Prüfskripte erneut ausgeführt, den Desktop-Vorschlag für den Development Standard geprüft und seine ausstehende Einbindung festgehalten.
