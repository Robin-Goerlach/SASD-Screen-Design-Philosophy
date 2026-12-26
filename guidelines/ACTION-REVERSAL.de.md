# RM-15-Kandidat — Sichere Rücknahme bestätigter Aktionen

[English](ACTION-REVERSAL.md) · [RM-14-Auswahlumfang](BATCH-SCOPE.de.md) · [RM-13-Ungewisser Aktionsausgang](UNCERTAIN-OPERATION.de.md) · [RM-11-Evidenzpraxis](REVIEW-EVIDENCE-PRACTICE.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Kandidat der zweiten Phase, zuvor nicht festgelegt. SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 motivieren Orientierung und Kontrolle nach bestätigten Änderungen. RM-14 archiviert exakt ausgewählte Datensätze mit getrennten Ergebnissen; RM-13 warnt, dass eine verlorene Antwort kein Fehlschlagbeleg ist. RM-15 untersucht die absichtliche Korrektur einer bestätigten Archivierung ohne Überschreiben neuerer Arbeit. Ergänzt SDP-P01, SDP-P03, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-01 und SDP-PAT-03. Keine Produktänderung, neue verbindliche Anforderung oder 1.0; Foundation 0.1 und D-32 unverändert. Alle 74 Originalaufgaben offen.

## RM-15.01 — Problem und Alternativen

Ein vermeintlich harmloser Rückgängig-Befehl kann spätere Änderungen unbemerkt löschen, ungewisse Wirkungen wiederholen oder nach einem Ansichtswechsel einen anderen Datensatz betreffen. Eine bestätigte Archivierung ist eine bestimmte Änderung mit einem konkreten Beleg; der aktuelle archivierte Zustand belegt ihre Ursache nicht. Rücknahme ist weder Stornierung eines ausstehenden Auftrags noch Verwerfen eines ungespeicherten Entwurfs, Datenbanksicherung wiederherstellen oder sämtliche Folgeeffekte umkehren.

| Alternative | Nutzen | Grenze |
|---|---|---|
| Keine direkte Rücknahme; berechtigte manuelle Korrektur | Geeignet bei irreversiblen/komplexen Folgen | Mehr Aufwand und möglicher Kontextverlust |
| Kurzlebige Rückgängig-Meldung | Schnell bei einfachem lokalem Zustand | Zeitdruck, übersehene Meldung, unzureichender Nachweis von Folgeeffekten |
| Globaler Undo-Stapel/Snapshot-Rollback | Komfortabel beim isolierten Editieren | Kann unabhängige Änderungen überschreiben; ungeeignet als universeller Dienstvertrag |
| Beleggebundene Einzelziel-Kompensation (Kandidat) | Stabiles Ziel, sichtbare Zulässigkeit, separates Ergebnis | Benötigt Beleg, Nebenläufigkeitsregeln, Berechtigung und Klärung; nicht universell |

Das Muster verwendet eine innerhalb der Sitzung sichtbare Historie statt einer befristeten Meldung. Keine zusätzliche Bestätigung für alle harmlosen lokalen Bearbeitungen vorschreiben; Risiko und Aufgabenaufwand abwägen. Keine empirische Behauptung besseren Vertrauens, höherer Geschwindigkeit oder einfacherer Bedienung.

## RM-15.02 — Kandidatenvertrag für Zustand und Dienst

| Schritt | Vertrag |
|---|---|
| Ursprungsaktion | Nur ein maßgeblicher bestätigter Archivierungsbeleg mit stabiler Ursprungs-ID, Projekt-ID und Vorher-/Nachher-Revision kommt infrage. Abgelehnte/ungeklärte Ursprungsaktionen ausgeschlossen, auch wenn der Datensatz aktuell archiviert erscheint. |
| Zulässigkeit | Letzten angezeigten Stand mit Nachher-Revision und archiviertem Zustand des Belegs vergleichen. Geänderte Revision/Zustand bedeutet Konflikt. Vorheriges Rücknahmeergebnis (Erfolg, Konflikt, Ablehnung oder ungewiss) schließt diesen Belegweg in der Mustersitzung; keine Wiederholung oder erneute Ausführung. |
| Umfang | Historie nach ID/Name durchsuchen. Suchwechsel oder Aktualisierung verwirft unbestätigte Vorschau. Äquivalente normalisierte Suche erhält sie. Aktueller Filter definiert niemals das Rücknahmeziel. |
| Vorschau | Ursprungsbeleg, exakte Projekt-ID/Name, erwartete Revision, beabsichtigte Reaktivierung, Wirkung und Abbruch zeigen. Geänderter Umfang kann alte Vorschau nicht bestätigen. |
| Bestätigung | Eigene Rücknahmeauftrags-ID, Ursprungsbeleg-ID, Ziel-ID und erwartete Revision unveränderlich binden. Ausstehend: Umfangswechsel, Aktualisierung, andere Aufträge und Abbruch sperren. Ausstehend bedeutet nicht Erfolg. |
| Dienst | Ursprungsbeleg, exaktes Ziel, Berechtigung und aktuelle Revision/Zustand eigenständig prüfen; nur bei fortbestehender Zulässigkeit reaktivieren. Neue Revision erzeugen, niemals Revision zurücksetzen; andere Datensätze unverändert. |
| Beleg | Rücknahmeauftrag, Ursprungs-ID, Ziel und erwartete Revision abgleichen. Nur korrekten reaktivierten Zustand und neue Revision bestätigen; Ablehnung/Konflikt getrennt. Fehlender/fehlerhafter Beleg => ungeklärt; vom aktuellen Versuch losgelöste späte Antwort ignorieren. |
| Abschluss | Ergebnis je Ursprungsbeleg und letztes Ergebnis über Suche/Refresh erhalten. Ungewiss sperrt den Beleg in dieser Sitzung; aktueller Listenstand kein Beweis. Andere zulässige Datensätze verarbeitbar. |

Ein Konflikt kann eine neue, eigenständige berechtigte Fachaktion auf Grundlage aktueller Fakten erfordern; keine erzwungene Wiederverwendung des alten Belegs. Bei ungewisser Ursprungs- oder Rücknahmeaktion ist vor weiterer betroffener Aktion maßgebliche Klärung nach RM-13 erforderlich. Kann dies nicht festgestellt werden, stoppen und verantwortliche berechtigte Person einbeziehen. Absichtlich keine dauerhafte Statusabfrage, Wiederholung, globale Rücksetzung, Sammelrücknahme oder Redo.

**Produktgrenze:** Datensätze und Belege sind vorgegebene synthetische Testdaten, kein Live-Import aus RM-14. Dienst als Arbeitsspeichersimulation; seine unabhängigen Prüfungen und je Auftrag zwischengespeicherte Antwort sind keine echte Transaktion, Rechteimplementierung oder verteilte Idempotenzgarantie. UI-Sperre ist keine Sicherheit. Reale Produkte müssen Revision/Zustand und Berechtigung atomar prüfen, Belegherkunft nachweisen, Abhängigkeiten/Folgen prüfen, dauerhaft Audit und Klärung gewährleisten sowie Aufbewahrung und Zugriff auf Historie regeln. Archivierung kann umkehrbar sein, Benachrichtigungen, externe Übertragungen oder abhängige Prozesse hingegen nicht. Nur bei begründeter Semantik fachliche Kompensation anbieten. Das Muster kehrt solche Wirkungen nicht um.

## RM-15.03 — Lokales synthetisches Muster

[Deutsches HTML](../examples/rm-15/SASD-RM-15-Aktionsruecknahme.html) und [Modell](../examples/rm-15/reversal-model.js) in dasselbe lokale Verzeichnis herunterladen. Sechs fiktive Projekte; vier bestätigte Belege, eine Ablehnung, ein ungeklärter Fall. Zustandsbeschriftung, stabile IDs, Revision, explizite Vorschau/Abbruch, ausstehender Zustand, letztes Ergebnis und Historie je Beleg. Getrennte Teststeuerung simuliert zwischenzeitliche Änderung, Berechtigungsablehnung, verlorene Antwort und falsches Ziel; Testorakel ist kein realer Beleg. Suche und Aktualisierung außerhalb ausstehender Aufträge möglich. Tastaturbedienung, sichtbarer Fokus, lesbarer Text und responsive Anordnung; kein rein farblicher Status.

## RM-15.04 — Nachweis und reproduzierbare Prüfungen

Vom Repository-Stamm mit Node.js ausführen:

```bash
node --test examples/rm-15/check-reversal-model.cjs
```

Lokal Node.js 24.24.0: 16/16 Tests erfolgreich.

| Fall | Erwartete Beobachtung | Lokal |
|---|---|---|
| RV-01 | Nur bestätigte Archivierungsbelege zulässig | Bestanden |
| RV-02 | Vorschau bindet exakten Ursprungsbeleg, Ziel, Revision | Bestanden |
| RV-03 | Abbruch ändert Modell nicht | Bestanden |
| RV-04 | Suchwechsel verwirft Vorschau, verborgenes Ziel nicht verfügbar | Bestanden |
| RV-05 | Äquivalente normalisierte Suche erhält Vorschau | Bestanden |
| RV-06 | Aktualisierung verwirft Vorschau, neuere Revision führt zu Konflikt | Bestanden |
| RV-07 | Unveränderlicher ausstehender Auftrag sperrt Kontextwechsel | Bestanden |
| RV-08 | Neue Revision; ausschließlich exaktes Ziel reaktiviert | Bestanden |
| RV-09 | Zwischenzeitliche Änderung nach Bestätigung bleibt erhalten | Bestanden |
| RV-10 | Berechtigungsablehnung ändert Speicherzustand nicht | Bestanden |
| RV-11 | Verlorene Antwort bleibt ungeklärt trotz aktivem Zustand | Bestanden |
| RV-12 | Beleg mit falschem Ziel bleibt ungeklärt | Bestanden |
| RV-13 | Fehlerhafter Erfolgsbeleg bleibt ungeklärt | Bestanden |
| RV-14 | Späte Antwort kann anderen Auftrag nicht abschließen | Bestanden |
| RV-15 | Ungeklärt bleibt über Filterwechsel erhalten; anderes Ziel möglich | Bestanden |
| RV-16 | Nachgebildeter Auftrag abgelehnt; doppelte Musterzustellung/Antwort ohne zweite Wirkung | Bestanden |

[Browserprüfungen](../examples/rm-15/check-reversal-browser.cjs) decken drei Szenarien bei 1.100 und 320 CSS-Pixeln ab: Identität/Abbruch/Filter/Erfolg, Konflikt und Ablehnung, Ungewissheit und Historie. Prüfung von Tastaturaktivierung, Fokus, gesperrten Auftragsbedienelementen, genau sichtbarem Ziel/Revision, Erhalt von Ergebnissen je Beleg, Status- und Überschriftensemantik, fehlenden JS-Ausnahmen und horizontalem Überlauf an Endprüfpunkten. Reproduktion in [isolierter RM-10-Testumgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md). Gehosteter Nachweis: [GitHub Actions 51975163464](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/actions/runs/51975163464) erfolgreich abgeschlossen für [technischen Commit 0f53acd](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/0f53acd6b3cf0ff8ba2849041c8d5cbe2c4ce9b7); 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich. Insgesamt 17/17 Skripte (13 Browser, 4 Modell). Playwright 1.62.1, Chromium 151.0.7922.34. Kein nativer Windows-/Hilfsmittelnachweis.

Vorhandenen Workflow für exakten Branch und Dateien erweitert; kein Zeitplan oder Repository-Schreibrecht. Technische Prüfungen belegen keine native Hilfsmittelausgabe, Bedienbarkeit, Dienstkorrektheit oder tatsächliche Sicherheit.

**Strukturprüfung:** 117 Dateien, 41 DE/EN-Markdown-Paare, 822 lokale Verweise einschließlich 40 geprüfter Markdown-Anker; keine fehlenden Ziele oder abweichenden geprüften ID-Mengen. Alle 74 Original-Checkboxen je Sprache und sämtliche bisherigen Prototyp-/Testdateien gegenüber RM-14 unverändert; keine Dateien gelöscht.

## RM-15.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-15.01 | Alternativen vergleichen, Rücksetzung, Abbruch und Kompensation unterscheiden. |
| RM-15.02 | Ursprungsbeleg, Zulässigkeit, unveränderlichen Auftrag, erneute Prüfung und Ergebnisvertrag definieren. |
| RM-15.03 | Lauffähiges synthetisches Modell und UI mit getrennter Fehlersimulation liefern. |
| RM-15.04 | Reproduzierbare Prüfungen durchführen, beobachtete Ergebnisse und Grenzen dokumentieren. |
| RM-15.05 | Zweisprachige Übergabe und Erhalt von Release-/Backlog-Status. |

RM-15.01–RM-15.05 technisch und dokumentarisch bearbeitet; Inhaberprüfung und echte Produkt-/Dienst-/Hilfsmittelerprobung offen.

Für spätere isolierte Produktprüfung [RM-11-Praxis](REVIEW-EVIDENCE-PRACTICE.de.md) nutzen: tatsächlich reversible Aktion wählen, Folgeeffekte identifizieren, Revisions-/Rechteänderung, fehlende oder irreführende Antworten, dauerhaften Beleg/Klärung, echte native Tastatur/Fokus sowie Sprachausgabe prüfen. Keine Teilnehmerstudie, Telemetrie, personenbezogenen Daten oder unabhängige Validierung; für getrennte Personenforschung gilt [Ethik](../ethics/RESEARCH-ETHICS.de.md). Bestehende RM-10-Gates bleiben. Nächster praktischer Schritt: ausstehende native Windows-/Hilfsmittelerprobung und berechtigte Integrationstests relevanter Kandidatenpfade. RM-16–RM-18 noch nicht festgelegt.

**RM-16-Ergänzung:** [Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](JOB-CONTROL.de.md) trennt Stoppen zukünftiger Einheiten von Kompensation bereits bestätigter Teilwirkungen. 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Kein automatisches Rollback, keine echte dauerhafte Auftragssteuerung.
