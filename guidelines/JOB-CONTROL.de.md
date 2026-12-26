# RM-16-Kandidat — Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge

[English](JOB-CONTROL.md) · [RM-13-Ungewisser Aktionsausgang](UNCERTAIN-OPERATION.de.md) · [RM-14-Auswahlumfang](BATCH-SCOPE.de.md) · [RM-15-Aktionsrücknahme](ACTION-REVERSAL.de.md) · [RM-11-Evidenzpraxis](REVIEW-EVIDENCE-PRACTICE.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Kandidat der zweiten Phase im Anschluss an RM-15, zuvor nicht in Roadmap festgelegt. SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 motivieren Orientierung, Fortschritt und Anwenderkontrolle bei längerer Verarbeitung. Ergänzt SDP-P01, SDP-P03, SDP-P04, SDP-P07, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-03 und SDP-PAT-04. Synthetische Dokumentindexierung als Einzelauftrag mit fester Liste von fünf Dokumentidentitäten und unabhängig bestätigten Einheiten. Keine Produktintegration, tatsächlicher Verarbeitungsdienst, neue normative Anforderung oder 1.0; Foundation 0.1 und D-32 unverändert. Alle 74 Originalaufgaben offen.

## RM-16.01 — Problem, Alternativen und Fortschrittssemantik

Ein Vorgang kann Sekunden oder Stunden dauern. Ein Aktivitätsindikator zeigt nicht eindeutig, ob Verarbeitung erfolgt, pausiert, auf Antwort wartet oder beendet ist. Ein Abbruchbefehl kann nicht zusichern, dass sämtliche Wirkungen zurückgerollt werden; eine Pausenanforderung kann eine nicht unterbrechbare Einheit nicht mittendrin stoppen. 100 % Verarbeitung belegt nicht, dass jede Einheit erfolgreich war.

| Alternative | Nutzen | Grenze |
|---|---|---|
| Blockierender Vorgang mit Status | Geeignet für kurze, unteilbare Verarbeitung | Verdrängt Arbeit; langsame/hängende Verarbeitung kann eingefroren wirken |
| Hintergrundauftrag mit stabiler Identität und zugänglichem Status | Andere Aufgaben möglich | Lebensdauer, Meldungen, Berechtigung und sichere Rückkehr benötigen echten Dienstvertrag |
| Sofortiger Abbruch/Rollback | Nur bei nachweislich abbrechbarer oder transaktionaler Aktion geeignet | Keine Rücksetzung irreversibler oder bereits bestätigter Wirkungen zusichern |
| Kooperative Pause/Abbruch an sicheren Einheitengrenzen (Kandidat) | Bestätigte Teilergebnisse bleiben; explizite Fortsetzung möglich | Aktuelle Einheit kann noch abschließen; Grenzen, Voraussetzungen, Recovery entwerfen |
| Keine Pause; nur sicherer Status/Abfrage und späterer Ausgang | Geeignet wenn Unterbrechung unsicher | Einschränkung verständlich machen und sinnvolle Eskalation anbieten |

Das Muster verwendet kooperative Grenzsemantik und festen Nenner. **Bestätigt abgeschlossene Einheiten / exakte feste Zielanzahl** anzeigen, einschließlich getrennter Erfolgs-/Ablehnungszahlen, laufender/ungeklärter Identität und Anzahl noch nicht begonnener/nicht ausgeführter Einheiten. Fortschritt keinesfalls als Erfolgsquote interpretieren. Bei unbekanntem oder wechselndem Nenner einen ehrlich unbestimmten Indikator mit sinnvollen Mengen/Phasen anzeigen, keine erfundenen Prozentzahlen oder Restzeiten. Kandidat implementiert bewusst weder dynamische Nenner noch Zeitschätzung. Bei echtem Hintergrundauftrag müssen Ansicht schließen, Verbindungsverlust und Verarbeitung pausieren getrennt sein; Ansicht verlassen darf nicht unbemerkt abbrechen oder Persistenz behaupten. Keine personenbezogene Forschungsaussage besserer Produktivität, geringerer Belastung oder höheren Vertrauens.

## RM-16.02 — Kandidatenvertrag für Zustand, Auftrag und Beleg

Eine unveränderliche Auftrags-ID, feste Zielliste, monoton verschiedene Schritt-/Abfrageidentitäten innerhalb der Mustersitzung. Höchstens ein aktiver Schritt; je Ziel höchstens ein bestätigtes Endergebnis. Start ausdrücklich, nicht implizit beim Öffnen einer Ansicht. Schrittplanung durch manuelle Teststeuerung; kein echter Zeitgeber, Worker, Netz oder Dateiindexierung.

| Zustand/Übergang | Beobachtbarer Vertrag |
|---|---|
| Bereit | Kein Auftrag gestartet; exakte Zielliste; expliziter Start. |
| Läuft | Höchstens ein ausstehender Schritt. Ziel- und Schritt-ID anzeigen; Zustellung, verstrichene Zeit oder lokale Wirkung allein zählen nicht zum bestätigten Fortschritt. |
| Pause angefordert | Ohne aktiven Schritt sofort pausieren; ansonsten keine neue Zustellung und endgültigen Schrittbeleg abwarten. Keine Fortsetzung vor Pause. |
| Pausiert | Keine neue Verarbeitung; Identität, exakte Zielliste und bestätigte Ergebnisse erhalten; Fortsetzen desselben Auftrags beim ersten unbearbeiteten Ziel, kein Neustart. |
| Abbruch angefordert | Erhalt der Teilwirkungen erläutern. Explizite Bestätigung; ohne aktiven Schritt sofort abbrechen, sonst dessen endgültigen Beleg abwarten. Abbruch kann ausstehende Pause ersetzen; aktuelle Verarbeitung wird nicht zurückgenommen. |
| Abgebrochen | Bestätigte Ergebnisse erhalten, verbleibende unberührte Ziele als nicht ausgeführt kennzeichnen. Keine weitere Zustellung, Fortsetzung oder Neustart im Einzelauftragsmuster. |
| Ungeklärt/gesperrt | Fehlender, falscher oder fehlerhafter Beleg belegt weder Erfolg noch Ablehnung; nicht zum bestätigten Fortschritt zählen. Keine neue Zustellung; ungeklärtes Ziel und Stoppabsicht erhalten. Abbruchanforderung während Ungewissheit erfasst, aber nicht bestätigt. |
| Statusabfrage | Explizite lesende Abfrage an ungeklärten Schritt und eindeutige Abfrage-ID gebunden. Fehlende, nicht passende oder leere Journalantwort hält Sperre. Gültiger passender Beleg klärt Schritt; bei verbleibender Arbeit standardmäßig pausieren oder zuvor angeforderten Abbruch erfüllen. Keine automatische Wiederholung, kein Neustart, keine automatische Fortsetzung. |
| Abgeschlossen | Alle fünf Schritte haben bestätigte Endergebnisse. Erfolg und Ablehnung getrennt; wenn letzte Einheit bei Stoppanforderung abgeschlossen wurde, hat Abschluss Vorrang, weil nichts mehr zu stoppen ist. Kein irreführendes Gesamterfolgslabel. |

Schrittbeleg gegen Auftrag, Schritt, Ziel und erlaubtes Endergebnis abgleichen; alte Antwort kann neuen Schritt nicht abschließen. Simuliertes Dienstjournal und beobachtbares Ergebnismodell getrennt; Orakel ist kein Beleg. Fehlender Journaleintrag belegt keine fehlende Wirkung. Kann Ausgang nicht maßgeblich festgestellt werden, gesperrt lassen, Identitäten zur berechtigten Klärung nutzen und betroffene Arbeit nicht wiederholen/starten. RM-13 erläutert Grenzen expliziter Wiederzustellungsverträge, RM-15 Kompensation als getrennte Fachaktion, nicht Abbruch.

**Produktgrenze:** Einprozessige Arbeitsspeichersimulation belegt weder dauerhaften Auftragslebenszyklus, reale Nebenläufigkeit, Berechtigung, transaktionale Zwischenstände, verteilte Deduplizierung, Exactly-once-Verarbeitung, sichere Stornierung, Neustartwiederaufnahme noch Fortführung nach Schließen der Seite. Echter Dienst muss stabile berechtigte Identität und Zielliste, dauerhaften Status/Beleg/Checkpoint, unabhängige Voraussetzungen-/Rechteprüfung je Einheit/Fortsetzung, sichere Planung und Abbruchbestätigung, explizite Wiederholungssemantik, Ablauf, Fehlerwiederaufnahme und verantwortliche Eskalation umsetzen. Ist Einheit nicht atomar unterbrechbar, Grenze offenlegen; wenn Stoppen unmöglich, nicht behaupten. Läuft Verarbeitung außerhalb des Clients, muss der Server auch bei Verbindungsverlust maßgeblichen Status liefern. Abbruchvorschau im Muster sperrt andere manuell gesteuerte Befehle vorübergehend; keine echte Worker-Sperre. Kein Mehrfachauftragsplaner, parallele Einheiten, Zeitsimulation, Hintergrundaufruf, Persistenz beim Schließen/Öffnen oder automatischer Neustart. Fehlerhafte/abgelehnte Einheit ist synthetisch endgültig und von späteren Einheiten unabhängig; reale Abhängigkeiten können Stoppen erfordern.

## RM-16.03 — Lokales synthetisches Muster

[Deutsches HTML](../examples/rm-16/SASD-RM-16-Auftragssteuerung.html) und [gemeinsames Modell](../examples/rm-16/job-model.js) in dasselbe lokale Verzeichnis herunterladen. Fünf synthetische Dokument-IDs; Fortschrittsbalken ausdrücklich als bestätigt abgeschlossene Einheiten einschließlich Ablehnungen beschriftet, daneben Textmengen und Einzelergebnisse. Pause, Fortsetzen, explizite Abbruchbestätigung mit sicherem Standardfokus, sichtbare ausstehende/gesperrte Zustände und getrennte Teststeuerung. Native Bedienelemente, Fokusziel und textlicher Status (kein rein farblicher Status), responsive Anordnung. Teststeuerung wählt normale/abgelehnte/vor Ausführung verlorene/nach Wirkung verlorene/auf falsches Ziel bezogene Antwort und unabhängige Statusantwort. Orakel zeigt simulierte Wirkungen separat, niemals als endgültige Fachbestätigung. Keine personenbezogenen Daten, Aufzeichnung oder Zeitmessung.

## RM-16.04 — Nachweis und Reproduktion

Vom Repository-Stamm mit Node.js ausführen:

```bash
node --test examples/rm-16/check-job-model.cjs
```

Lokal Node.js 24.24.0: 20/20 Tests bestanden.

| Fall | Erwartete Beobachtung | Lokal |
|---|---|---|
| JB-01 | Ein unveränderlicher Auftrag und Zielliste, kein impliziter Start | Bestanden |
| JB-02 | Zustellung/Wirkung vor Beleg zählt nicht als bestätigter Fortschritt | Bestanden |
| JB-03 | Fester Nenner und getrennte Erfolgs-/Ablehnungszahlen | Bestanden |
| JB-04 | Pause an Grenze ohne Verarbeitung | Bestanden |
| JB-05 | Pausenanforderung wartet auf aktuellen Beleg | Bestanden |
| JB-06 | Gleichen Auftrag beim nächsten exakten unbearbeiteten Ziel fortsetzen | Bestanden |
| JB-07 | Abbruch an Grenze erhält Ergebnisse und markiert unberührte Einheiten | Bestanden |
| JB-08 | Ausstehender Abbruch wartet, kein Rollback | Bestanden |
| JB-09 | Abbruch ersetzt Pause; keine vorzeitige Fortsetzung | Bestanden |
| JB-10 | Abgebrochener pausierter Auftrag nicht neu startbar/fortsetzbar | Bestanden |
| JB-11 | Letzte abgeschlossene Einheit hat Vorrang vor später Stoppanforderung; Ablehnung sichtbar | Bestanden |
| JB-12 | Verlorene Antwort nach Wirkung sperrt Fortschritt und weitere Zustellung | Bestanden |
| JB-13 | Passende Abfrage klärt Ausgang, keine automatische Fortsetzung | Bestanden |
| JB-14 | Fehlende Zustellung/Journal bleibt ungeklärt, keine Wiederholung | Bestanden |
| JB-15 | Abbruch bei Ungewissheit wartet auf passende Abfrage | Bestanden |
| JB-16 | Verlorene/späte Abfrage kann neue Abfrage nicht abschließen | Bestanden |
| JB-17 | Späte Schrittantwort zählt nicht doppelt und ändert aktuellen Schritt nicht | Bestanden |
| JB-18 | Nachgebildeter Auftrag abgelehnt; doppelte Musterzustellung/Antwort ohne zweite Wirkung | Bestanden |
| JB-19 | Pausenabsicht bleibt bei Ungewissheit und Abfrage erhalten | Bestanden |
| JB-20 | Fehlerhafter Beleg kein Erfolg; normaler Abschluss vollständig bestätigt | Bestanden |

[Browserprüfungen](../examples/rm-16/check-job-browser.cjs) decken drei Szenarien bei 1.100 und 320 CSS-Pixeln ab: Pausengrenze/Fortsetzung/Abschluss mit Ablehnung; Abbruchvorschau/ausstehender Stopp/Ergebniserhalt; ungewisse Antworten/Statusabfrage/verzögerter Abbruch. Prüfung von Tastaturaktivierung, Fokus auf sichere Abbruchentscheidung und Statusüberschrift, gesperrten unsicheren Wegen, expliziten Fortschrittswerten, Ziel-/Zustands-/Mengentext, Statusrolle, fehlenden JS-Ausnahmen und horizontalem Überlauf bei Start, Endpunkten und ausgewählten Zwischenzuständen. Reproduktion in [isolierter RM-10-Testumgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md).

**Erster gehosteter Lauf (negativer Befund):** [Lauf 51976238813](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51976238813) auf [Commit 2ea7403](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/2ea7403a45962d0c45b3c3a532a9485173eba4b2) scheiterte am horizontalen Überlauf des neuen Musters bei 320 CSS-Pixeln nach dem ersten schmalen Szenario. Die drei breiten Szenarien, alle 20 Modelltests und 17 bisherige Skripte waren erfolgreich; der restliche schmale Browserlauf wurde nicht ausgeführt. Die flexiblen Steuerungsgruppen erhielten begrenzte Wrapper-/Select-Breiten und umbruchfähige Schaltflächen sowie Textumbruch; die Überlaufprüfung wurde auf Anfang, Endpunkte und ausgewählte Zwischenzustände erweitert und meldet Breiten/überstehende Elemente. Domänenmodell und Modelltests unverändert.

**Korrigierter gehosteter Lauf:** [GitHub Actions 51976557095](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51976557095) erfolgreich abgeschlossen für [technischen Korrekturcommit ee82e95](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/ee82e9582919b244c47958d832d2699631a76aa0); 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Insgesamt 19/19 Skripte (14 Browser-, 5 Modellprüfskripte). Playwright 1.62.1, Chromium 151.0.7922.34. Kein nativer Windows-/Hilfsmittelnachweis.

Vorhandenen gezielten Workflow für exakten Branch und Dateien erweitert; kein Zeitplan oder Repository-Schreibrecht. Synthetische technische Aussagen belegen keine echte Dienstkorrektheit, tatsächliche Hilfsmittelausgabe, Bedienbarkeit oder Geschwindigkeit.

**Strukturprüfung:** 123 Dateien, 42 DE/EN-Markdown-Paare, 864 lokale Verweise einschließlich 40 geprüfter Markdown-Anker; keine fehlenden Ziele oder abweichenden geprüften ID-Mengen. Im neuen HTML 24 statische IDs und sechs Beschriftungs-/Referenzbezüge ohne Duplikate oder fehlende Ziele. Alle 74 Original-Checkboxen je Sprache und sämtliche bisherigen Prototyp-/Testdateien gegenüber RM-15 unverändert; keine Dateien gelöscht.

## RM-16.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-16.01 | Alternativen vergleichen; Fortschritt, bestätigten Ausgang, Pause, Abbruch und Rücksetzung unterscheiden. |
| RM-16.02 | Unveränderliche Identität/Zielliste, kooperative Grenzen, Ungewissheit und Statusvertrag definieren. |
| RM-16.03 | Lauffähiges synthetisches Modell und UI mit getrennten manuell gesteuerten Schritten und Belegen liefern. |
| RM-16.04 | Reproduzierbare Tests durchführen; beobachtete Ergebnisse und Grenzen dokumentieren. |
| RM-16.05 | Zweisprachige Übergabe, bisherigen Status, Aufgaben und Gates erhalten. |

RM-16.01–RM-16.05 technisch und dokumentarisch bearbeitet; Inhaberprüfung und echte Produkt-/Dienst-/Hilfsmittelerprobung offen.

Für spätere isolierte Produktprüfung [RM-11-Praxis](REVIEW-EVIDENCE-PRACTICE.de.md) nutzen. Legitimen länger laufenden Vorgang wählen; sichere Grenzen und Teilwirkungen definieren. Verzögerte Schritt-/Stoppbestätigungen, Ablehnung/Ungewissheit, Verbindungsverlust, Absturz zwischen Wirkung und Checkpoint, berechtigte Wiederaufnahme nach Neustart, geänderte Rechte/Zielliste, tatsächliches Worker-Beenden und konkurrierende Aufträge, echte Tastatur/Fokus sowie Sprachausgabe prüfen. Bei nicht feststellbarem Ausgang betroffene Arbeit nicht starten. Keine Teilnehmerforschung, Telemetrie oder unabhängige Validierung; für getrennte Personenforschung gilt [Ethik](../ethics/RESEARCH-ETHICS.de.md). Bestehende RM-10-Gates bleiben. Nächster praktischer Schritt: ausstehende native Windows-/Hilfsmittelerprobung und berechtigte Diensttests in Isolation. RM-17–RM-18 noch nicht festgelegt.

**RM-17-Ergänzung:** [Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](NOTICE-MANAGEMENT.de.md) trennt Meldungs-/Kenntnisnahmezustand von tatsächlichem Auftragsausgang und Umfang der Sperre. 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich. Keine Ableitung von Erfolg, Wiederholung oder Freigabe allein aus Meldung oder ihrer Kenntnisnahme.
