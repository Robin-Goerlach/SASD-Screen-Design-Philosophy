# RM-18 — Konsolidierung, integrative Qualitätssicherung und Produkttransfer

[English](RM-18-READINESS.md) · [Roadmap](../ROADMAP.de.md) · [Produkttransfer-Prüfliste](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md)

**26.12.2026 · technischer/dokumentarischer Kandidat bereit zur Inhaberprüfung.** Abschlussvorschlag der zweiten Phase; Foundation 0.1 und D-32 unverändert. Kein 1.0, verbindlicher Standard, Produktabnahme, Forschungsfreigabe, Projektumbenennung oder neue Plattformkomponente.

## RM-18.01 — Umfang, Abstammung und offene Fragen bewahren

Ursprüngliche Roadmap endet mit RM-10; RM-11–RM-17 erweitern sie als Arbeitsvorschläge. RM-18 als Konsolidierung statt weiterem isoliertem Muster oder spekulativer integrierter Anwendung definieren. Drei Möglichkeiten: (1) nur Einzelmuster erneut prüfen (an Übergängen unzureichend); (2) gemeinsame Anwendung/Belegdienste bauen (ohne reale Abnehmer und Dienstverträge unbegründet); (3) eigenständige Muster bewahren, Verträge vergleichen, gefundene Widersprüche beheben, Prüfliste für Transfer und Reifeprüfung erarbeiten. Auswahl (3).

Vor Bearbeitung auf GitHub geprüft: main `b9dac4dbbba544e9293a834149238fe97fc1ba5a` (RM-10, PR #11). PRs #12–#18 offen gegen main. Vergleich jedes Heads mit dem RM-17-Ausgangspunkt ergibt behind=0 und jeweiligen früheren Head als Merge-Basis. Somit alle sieben Heads im RM-18-Ausgangspunkt erreichbar; keine sieben unabhängigen Änderungssätze. Alle 129 Ausgangsdateien lokal mit Remote-Blob-Hashes ohne Abweichung verglichen.

| PR | Kandidat | Geprüfter Head |
|---|---|---|
| [#12](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/12) | RM-10-Nachprüfung/RM-11 | `c9594a65d71db8ffc99be391d36a29837be296e9` |
| [#13](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/13) | RM-12 | `a32dbbfee07574108b72ae52fa8ad6f309c8520b` |
| [#14](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/14) | RM-13 | `88ed7e56a047e6ca5216aaad0ef1ca3c05ea065f` |
| [#15](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/15) | RM-14 | `7c55c9675de05a9dd1d7c6523ca7595396bd500f` |
| [#16](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/16) | RM-15 | `d4bab96c9116c1879020a0cc4168dd078c702bb1` |
| [#17](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/17) | RM-16 | `141ab92855f2e241d16831d323c1788f5b7b3ebc` |
| [#18](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/18) | RM-17 (RM-18-Basis) | `db11a6db19544e13761716259463bf3ac698d6f0` |

Kein Merge oder Löschen hier beauftragt. Einen kumulativen Merge mit erhaltener Abstammung nach Inhaberprüfung und erneuter Basis-/Head-/Check-Prüfung empfehlen; erst danach Erreichbarkeit aller früheren Heads in main prüfen, bevor redundante PRs geschlossen oder Branches gelöscht werden. Squash/Rebase kann Erreichbarkeit verlieren; sichere Löschung nicht aus Inhaltsähnlichkeit ableiten.

### Abdeckung und Phasenergebnis

| Arbeit | Nachweis und erhaltenes Ergebnis | Verbleibende Grenze |
|---|---|---|
| RM-00 | D: Foundation, initialisiertes zweisprachiges Repo, Archiv, Roadmap | Inhaberformulierungen/SDP-001 offen; kein Arbeitspaket RM-01 in ursprünglicher Nummerierung |
| RM-02 | T: Expander, Orientierung, Fokus und Fehlerweg | Tatsächlicher manueller Vergleich; fehlendes HTML und frühere Testabweichung in Nachprüfung behoben |
| RM-03 | T: Dashboard und Aufgabensichten, Umfang/Rückkehr | Entdeckbarkeit/Nutzung bei realem Volumen; Nutzen Expertenansicht |
| RM-04 | T: Validierung, Hilfe, optionale Vorschläge, gemeinsamer Befehl | Native Kürzel, gesprochene Ausgabe, Validierungszeitpunkt/Akzeptanz |
| RM-05 | T: Konflikt, Entwurfswiederherstellung, Geometrie | Tatsächliche Persistenz, Berechtigung, nativer Host und Monitorlebenszyklus |
| RM-06 | D/L/T: Nachweisregister, Literaturhinweise, Vergleichstrockenlauf | U-Nachweis und Nutzen; eingeschränkter Quellenzugang und Umfang bleiben |
| RM-07 | T/N: Arbeitsplatzeinstellungen, Reset, Layout/Systemfarben; Pin-Weg nicht kürzer | Reale Barrierefreiheit, Konfigurationskosten und Akzeptanz |
| RM-08 | D/L: Anpassungsalternativen und Papierfälle | Keine adaptive Implementierung/Teilnehmenden-Ergebnisse; statische Vorgabe |
| RM-09 | D/T: fünf Pattern-Kandidaten und Transferprüfung | Produkttransfer/Übernahme, Pflegeverantwortung |
| RM-10 | D/T: sieben Gates, D-32, 9/9 Regression in Nachprüfung | Native/Produkt-, Zustimmungs- und Release-Gates |
| RM-11 | D: A/B/C-Prüftiefe, acht Papierfälle, Nachweis und Übergabe | Tatsächlich abgeschlossene Produktprüfung |
| RM-12 | T: Kontext/Identität + RM-18-Korrektur unten | Dauerhafte Klärung, tatsächlicher Dienst/Host |
| RM-13 | T: unveränderliche Absicht, Belegabfrage und bedingte absichtsgleiche Zustellung | Realer Idempotenz-/Journalvertrag |
| RM-14 | T: expliziter Umfang, feste Auswahl, Teilergebnisse | Dauerhafte Klärung, tatsächlicher Dienst |
| RM-15 | T: beleggebundene Kompensation/neue Revision | Fachliche Rücknahmeregeln, Berechtigung und Persistenz |
| RM-16 | T/N: sicherer Auftragsübergang, getrennte Zahlen, Pause/Fortsetzung; erster schmaler Layoutfehler korrigiert | Nativer Scheduler, Prozesswiederherstellung und realer Dienst |
| RM-17 | T: Meldungslebenszyklus, Kenntnisnahme getrennt von Klärung | Reale Zustellung/Quellenautorität, Sprache und Belastung |
| RM-18 | D/T: Vertragsvergleich, gezielte Korrektur, Strukturprüfung und Transferprüfliste | Keine gemeinsame Produktintegration; Inhaber-/Produktprüfung offen |

Ursprüngliche 13 Grundsätze, alle 74 offenen Aufgaben (29 SDP, 16 URT, 9 VIS, 10 AUI, 10 RES), neun H-C-Hypothesen, 32 Quellen, D-01–D-32 und fünf Pattern-Kandidaten bleiben. Ursprünglicher Aufgabenwortlaut/-status und Archiv erhalten; ursprüngliche primäre Zuordnung weiterhin genau einmal. Negative/uneindeutige Befunde nicht überschrieben. Forschungswege URT/VIS/AUI nicht implementiert oder geschlossen; keine Kamera/Telemetrie, Teilnehmendendaten oder unabhängige Aufsicht. RM-18 ist keine erneute Literaturrecherche; RM-10-Quellenzugangsgrenzen gelten weiter.

## RM-18.02 — Verträge vergleichen statt Mocks zusammenzusetzen

| Grenze | Abgestimmte Auslegung | Test / Transfersicherung |
|---|---|---|
| Kontext und Umfang (RM-12/14) | Geänderte Auswahl entwertet unbestätigte Absicht; Umfang/Seite sind keine Identität. RM-12 lässt Lesenavigation während Aktion zu; RM-14 sperrt Navigation bei Sammelaktion. Beide erhalten unveränderliche Ziele; je tatsächlicher Aufgabe und Sicherheit wählen, keine allgemeine Regel. | INT-01/02; TR-02/03/08/09 |
| Ungewisser Ausgang (RM-12/13/14/15/16) | Neuladen zeigt Datenzustand, nicht Verursachung durch Vorgang. Ungewiss ist weder Erfolg noch Fehler. Betroffenes Ziel sperren; unabhängige Arbeit nur bei unabhängigen Prüfungen. | INT-03–05; TR-04/08/09/12 |
| Erneute Zustellung (RM-13/14/15/16) | RM-13 erlaubt ausdrücklich *dieselbe* Absicht nur bei Dienstfreigabe. Andere Mocks haben den Vertrag nicht. Fehlendes Journal nicht als Wiederholungsfreigabe ansehen oder generischen Retry/Restart anwenden. | INT-06; TR-10/12 |
| Rücknahme vs. Abbruch (RM-15/16) | Kompensation ist neue begrenzte Schreibaktion gegen bestätigten Originalbeleg/aktuelle Revision. Stopp verhindert künftige Schritte, nicht vergangene Wirkungen. Reaktivierung in RM-12 ist separat gewählte Zustandsänderung, kein beleggebundenes Undo. | INT-07/09; TR-10/11 |
| Meldung vs. Fachzustand/Beleg (RM-13/16/17) | Kenntnisnahme ändert Aufmerksamkeit, nicht Fachzustand. Aktuelle autoritative Klärung beseitigt nur diese Bedingung, erteilt keine Berechtigung, klärt keinen Schreibvorgang oder setzt Auftrag fort. Alle einschlägigen Gates im Produkt unabhängig zusammensetzen. | INT-08/09; TR-11/12 |
| Fortschritt und Ausgang (RM-14/16) | Geklärt enthält bestätigte Ablehnung; abgeschlossen bedeutet nicht gesamterfolgreich. Ungewiss/nicht ausgeführt sichtbar, Nenner fest. | INT-10; TR-09/11 |
| Darstellung vs. Autorität (RM-05/07/08/12–17) | Entwurf/Revision/Vorgang getrennt von Darstellung/Filter/Einstellung; statische Vorgabe, keine automatische Umordnung oder Rechteänderung. Tatsächlichen Host/Dienstvertrag statt prozessinterner Objektidentität prüfen. | TR-03/05/07/12/13 |

**Konkreter Mangel (N, danach T).** Auf exaktem RM-17-Ausgangspunkt RM-12 P-101 bei Archiveinschluss archiviert, eingetretene Wirkung mit verlorener Antwort simuliert, neu geladen und erneut gewählt: Status `uncertain`, dennoch `canAct=true` und prepare lieferte Reaktivierung für Revision 2. Widerspruch zu späteren Ungewissheitsverträgen: scheinbar gegenteilige Zustandsänderung ist keine belegte Kompensation. Außerdem dereferenzierten aktuelle null-Lese-/Schreibantworten die Antwort. Nur RM-12 korrigiert: sitzungslokale Menge ungeklärter Ziel-IDs, prepare/confirm trotz neuem Zustand oder anderer erfolgreicher Aktion sperren, Textstatus erhält betroffene IDs, fehlende Antwort als Fehler/ungewiss behandeln. Kein Entsperrvertrag erfunden. Reset verwirft nur Testdaten; nie als Produktklärung nutzen. Bestätigter Konflikt weiter nach bisheriger Prüfung; keine pauschale Sperre anderer Ziele. Browser injiziert Verlust vor Wirkung; INT-03 vor/nach Wirkung und INT-04 null-Antwort. Historischen Nachweis und Unterschied zwischen beobachtetem Negativbefund und später bestandenen Tests bewahren.

Kein gemeinsamer Live-Datenspeicher, modulübergreifende Belegbrücke, dauerhafte Sperre, automatisierte Wiederherstellung, gemeinsame Vorgangs-ID oder Produktberechtigung eingeführt. Testumgebungen haben verschiedene Domänen, IDs und Revisionen selbst bei gleichen Zeichenfolgen; INT-Tests vergleichen Verhalten separater Instanzen. Produktadapter/-verträge, Konkurrenz-, Persistenz-, Sicherheits- und Barrierefreiheitstests bleiben separat. Es ist nicht belegt, dass eine tatsächlich zusammengesetzte Anwendung sicher ist.

## RM-18.03 — Transfer und Prüfpraxis

[Zweisprachige Vorlage mit 15 Prüfungen](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md), zu allen 13 Grundsätzen und fünf Patterns passend, gliedert einschlägige Nachweise vor Implementierung, Merge und Release. Tiefe A/B/C, explizit PASS/FAIL/OPEN/N/A, Quellrevision, Risiken, Ausnahmen, negative Evidenz und Verantwortlicher. Kein Durchschnittswert, kein alternatives Approved-Gate, keine Übernahme allein durch Prüfliste.

Prioritäten unverändert: zuerst isoliertes reales PIMS-Desktopszenario (Suchen/Bearbeiten/Archivieren/Klären), dann Workbench mit konkurrierender Bearbeitung, danach geeignetes kleines RDS-Werkzeug; UI Toolkit erst bei mehr als einem glaubwürdigen Abnehmer. 26.12.2026 lesende Referenzprüfung: PIMS main weiter `9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad`, Toolkit main `4ffc6b02fff11f15fe65b8646bef470471fba58e`. [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) weiter offen bei `51f11800cc341ada9cf8b87ea0b76cc933c1a52c`, Basis `f12e2c038205892107440b4a58bfd41f21214036`; frühere fehlgeschlagene Quality Gates und erfolgreicher TaskHost-Check bleiben historischer Nachweis, keine Übernahme/Behebung behauptet. Keine neue Produktausführung oder Repo-Änderung.

## RM-18.04 — reproduzierbare Verifikation

Technischer Commit [28a2a85](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/28a2a85f7a48c21c46a4c5d7b625d95385bec2bf), gehosteter [Lauf 51982706225](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51982706225), Job 160722657124, erfolgreich abgeschlossen. Tatsächliches Joblog gelesen, nicht nur Status. Ubuntu-Runner; Node 24, Playwright 1.62.1, Chromium 151.0.7922.34. Vorhandener Workflow nur um exakten RM-18-Branch erweitert, kein Zeitplan oder Schreibrecht. 23/23 Prüfscripte (15 Browser, 6 bisherige Modellprüfscripte = 103 benannte Tests, 10 neue benannte Vertragstests und 6 Strukturprüfungen; insgesamt 119 benannte Nicht-Browsertests, kein fehlerhaftes Script). RM-12 Browser jetzt 8/8 Durchgänge inkl. neuem Szenario bei 1.100 und 320 CSS px, bisherige 6 erhalten. Technisch, kein nativer Hilfsmittel- oder Nutzernachweis.

Im Repository-Wurzelverzeichnis ausführen:
```sh
node examples/rm-18/check-integration-model.cjs
node examples/rm-18/check-repository.cjs
# Gesamtsuite mit installiertem Playwright 1.62.1 und Chromium (siehe Workflow):
for script in examples/*/check-*.cjs; do
  node --check "$script" && node "$script" || exit 1
done
```

[Integrationsprüfungen](../examples/rm-18/check-integration-model.cjs) INT-01–10 vergleichen obige Verträge; [Repository-Audit](../examples/rm-18/check-repository.cjs) AUD-01–06 prüft Sprachgegenstücke, exakte ursprüngliche offene IDs, Tabellenanzahl und genau einmalige Roadmap-Zuordnung, ursprüngliche Grundsatz-/Quellen-/Hypothesen-/Pattern-/Gate-/Entscheidungs-IDs und Existenz relativer Inline-Linkpfade. Kein vollständiger Markdown-Parser, keine Anker-/externe URL-Prüfung, semantische Übersetzungsprüfung oder Abdeckungsbeweis. Rein dokumentarischer Folgecommit prüft Struktur lokal erneut und gleicht beide Sprachfassungen ab; gehosteter Lauf an technischen Commit gebunden, keine CI-Behauptung für spätere Dokumentationsrevision.

## RM-18.05 — Reifeentscheidung und Übergabe

| RM-10-Gate | RM-18-Bewertung |
|---|---|
| G10-01 | Kandidat bestanden: Abstammung, exakte ursprüngliche IDs, Sprachpaare und Archiv; Übernahme in main offen. |
| G10-02 | Dokumentarischer Kandidat bestanden mit korrigiertem Widerspruch, ausdrücklichen Pending-/Retry-/Meldungsgrenzen; Inhaberzustimmung offen. |
| G10-03 | Bedingt: frische 23/23 synthetische Regression und nachvollziehbarer Prüfumfang; frühere Review-/Quellengrenzen und empirische Fragen unverändert. |
| G10-04 | OPEN: reales Produkt und native/reale Hilfsmittel; sperrt 1.0. |
| G10-05 | CONDITIONAL: keine Studie/Telemetrie; Datenschutz-/Ethikgrenzen erhalten, unabhängige Aufsicht fehlt; separate Prüfung bei Forschungsvorschlag. |
| G10-06 | OPEN: Inhaberprüfung, akzeptierter integrierter Branch, Pflegeverantwortung; keine Übernahme des Standard-PR #8. |
| G10-07 | OPEN: ausdrückliche Entscheidung über Status, Release und Wortlaut; keine Versions-/Tag-Änderung. |

Empfehlung: **begrenzte technische/dokumentarische Arbeit der zweiten Phase abschließen und eigenständige informative Foundation 0.1 bewahren.** Forschung nicht als abgeschlossen oder alle Originalaufgaben als erledigt erklären. Entscheidung D-32 unverändert. Inhaber kann später über Namen/Status und Produktumfang entscheiden; keine Umbenennung oder Verbindlichkeitsänderung in RM-18. Kein RM-19 erfinden. Nach Inhaberprüfung und Integration des kumulativen PR ist die nächste einzelne Aufgabe ein autorisierter isolierter realer PIMS-Desktop-/Tastatur-/Hilfsmitteldurchgang nach TR-08/12/13 mit fiktiven Daten und kontrollierbaren Dienstfehlern soweit unterstützt; genaue Revision, Umgebung, tatsächliche Sprachausgabe, Soll/Ist, Fehler und Umgang dokumentieren. Fehlen Host oder Fehlerinjektion, OPEN statt Erfindung. Bei falschem Ziel, unzugänglichem Pflichtbefehl oder gefährlichem falschem Erfolg stoppen. Danach G10-04/06/07 ausdrücklich neu bewerten.

**Integrationsnachtrag 26.12.2026:** [PR #19 Merge- und Bereinigungsprüfung](RM-18-MERGE-REVIEW.de.md) aktualisiert den obigen offenen Integrationsstatus bei Erhalt des ursprünglichen Kandidatennachweises. Vollständige Abstammung und identischer Merge-Baum geprüft. Keine Release-/Standardübernahme; reale Produkt-/Hilfsmittel- und Verantwortungs-Gates offen.


**Ergänzung PIMS-Prüfung 26.12.2026 (Entscheidungsvorschlag):** [Tatsächliche Produkttransferevidenz](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.de.md) dokumentiert nun alle 15 Kriterien und zwei reproduzierte native UI-Defekte. Tatsächliche technische Produktevidenz liegt vor, der geprüfte Ablauf ist aber nicht transferreif. G10-04 bleibt OPEN (echte Assistenztechnik, Tastatur-/Plattformprüfung und Korrekturen ausstehend); G10-06/07 und alle übrigen Gate-/Entscheidungszustände unverändert. Keine Freigabe oder normative Übernahme.
