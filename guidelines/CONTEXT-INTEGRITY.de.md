# RM-12-Kandidat — Kontextintegrität bei asynchroner Arbeit erhalten

[English](CONTEXT-INTEGRITY.md) · [RM-11-Reviewpraxis](REVIEW-EVIDENCE-PRACTICE.de.md) · [RM-10-Produktquellcodereview](../research/RM-10-FOLLOWUP-2026-12-26.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Meilenstein der zweiten Phase nach RM-11 auf den Auftrag des Inhabers zur Weiterentwicklung hin. RM-12 war in der Roadmap noch nicht zugeordnet. Die begrenzte Frage lautet, ob Auswahl- oder Geltungsbereichswechsel bei ausstehenden Anfragen zu irreführenden Details oder einer Aktion auf dem falschen Datensatz führen können. Die vorherige PIMS-Inspektion identifizierte eine *Risikohypothese*, keinen reproduzierten PIMS-Defekt. Dies ist eine technische Untersuchung mit synthetischen Daten im SDP-Repository, keine PIMS-Korrektur oder Produktanforderung. Alle 74 Originalaufgaben bleiben offen, insbesondere SDP-024, SDP-026 und SDP-027. Foundation 0.1, informativer Status, D-32 und RM-10-Freigabekriterien bleiben unverändert.

## RM-12.01 — Problem und Alternativen modellieren

Ein Anwender wählt zuerst Projekt A und dann B, während die Antwort für A noch aussteht. Ein späteres Ergebnis für A darf B nicht überschreiben. Ein ähnliches Problem entsteht bei wechselnden Suchfiltern oder Abschluss einer bestätigten Aktion nach Verlassen des Datensatzes. Eine A→B→A-Folge muss erstes und letztes A trotz gleicher Objekt-ID unterscheiden. Namen, Listenpositionen und sichtbare Schaltflächen allein sichern keine Identität.

Dies betrifft SDP-P01, SDP-P03, SDP-P08, SDP-P10 und SDP-P12 und ergänzt SDP-PAT-01 (Geltungsbereich/Rückkehr) und SDP-PAT-04 (Datensatzidentität und Revision). Eingabetext vom **abgesendeten aktiven Geltungsbereich** trennen. Zuletzt akzeptiertes Ergebnis und Status zeigen, nicht bloß die zuletzt eingetroffene Netzwerkantwort.

| Ansatz | Vorteile | Abwägung / geeigneter Einsatz |
|---|---|---|
| Serieller Ablauf, Wechsel während Wartezeit sperren | Einfacherer Zustand, weniger konkurrierende Anfragen | Blockiert andere Arbeit; geeignet für kurze tatsächlich unteilbare Aktionen oder wenn sichere Abbruchmöglichkeit fehlt. |
| Überholte Leseanfragen abbrechen | Spart Arbeit bei unterstütztem Abbruch | Abbruch ist Best Effort; bereits abgeschlossener Callback kann noch eintreffen. Abbruch allein ist keine Korrektheitsregel. |
| Generation letzter Absicht und Identitätsprüfung (Kandidat) | Erlaubt neue Suche/Auswahl bei noch ausstehenden Antworten | Erfordert expliziten Zustand und Generationsprüfung; Ladezustand darf nicht wie vorheriger Datensatz aussehen. |
| Vorheriges Ergebnis als ausdrücklich veraltete schreibgeschützte Referenz erhalten | Bei geeigneten Aufgaben zum Vergleich nützlich | Muss unmissverständlich veraltet sein; Bearbeitungs-/Aktionsziele separat schützen. Das Muster leert veraltete Details als einfachen Ausgangspunkt. |
| Parallele Arbeitsbereiche | Nützlich bei nachgewiesenem Bedarf paralleler unabhängiger Aufgaben | Je Arbeitsplatz eigener Kontext und Aktionsbindung. Nicht allein zur Lösung veralteter Antworten mehrere Fenster einführen. |

Aus erfolgreicher Regression keinen Bedienvorteil oder Zwang zu asynchroner Arbeit ableiten.

## RM-12.02 — Minimalen Zustands- und Befehlsvertrag definieren

Je abgesendeter Such- oder Detailanfrage unveränderliche Anfrageidentität/Generation verwenden; beabsichtigten Umfang (Suchbegriff, Archivfilter, optional bevorzugte ID) erfassen. Antwort nur annehmen, wenn sie die aktuell ausstehende Anfrage dieses Zustands trifft. Veraltete Erfolge **und Fehler** ignorieren; alte Antwort darf aktuellen Fehler nicht löschen oder veraltete Aktion wiederherstellen. Der Kandidat nutzt Objektidentität im Prozess und steigende Seriennummern; realer Transport benötigt einen geeigneten ausdrücklichen Korrelationsmechanismus.

| Zustand oder Übergang | Beobachtbarer Vertrag |
|---|---|
| Suche angefordert | Aktiver Geltungsbereich sichtbar; alte Liste und Details nicht mehr aktiv; Auswahl und unbestätigte Absicht entfernt. |
| Aktuelle Suche beendet | Akzeptierte Liste oder ausdrücklicher Fehler sichtbar; keine implizite Auswahl fremder Zeile. Optional bevorzugte ID nur wiederherstellen, wenn in neuer Liste enthalten. |
| Details angefordert | Gewählte ID und Ladestatus sichtbar, alte Details entfernt, Aktion nicht verfügbar. |
| Details eingetroffen | Nur aktuelle Anfrage mit übereinstimmender unveränderlicher Datensatz-ID kann Details liefern; unvollständige/fehlgeschlagene/falsche Antwort lässt Aktionen gesperrt. |
| Aktion vorbereiten | Nur fertige Liste und Details mit gleicher ID erlauben Vorbereitung; Ziel-ID, erwartete Revision und gewünschten Zustand festhalten; Ziel und Abbruchweg zeigen. |
| Abbruch/Kontextwechsel vor Bestätigung | Unbestätigte Absicht verwerfen; keine Mutation. Bestätigung prüft aktuelle ID, Revision, gewünschten Zustand und fehlende ausstehende Schreiboperation erneut. |
| Bestätigte Aktion ausstehend | An unveränderliche ID/Revision gebunden, unabhängig von aktueller Auswahl; kein zweites Schreiben oder implizites Umadressieren. Kandidat serialisiert Schreibzugriffe global, erlaubt jedoch Navigation. |
| Aktionsergebnis | Ursprüngliches Ziel ausdrücklich melden. Erfolg verlangt passende ID, erwartete neue Revision und gewünschten Zustand. Konflikt und ungewisse Antwort bleiben unterscheidbar. Veraltete Leseanfragen ungültig machen und aktuellen Umfang neu laden; nur noch sichtbare bevorzugte Identität erhalten. |

Produktgrenze: Produktdienst muss Zugang, Fachregeln und stabile Datensatzidentität unabhängig prüfen, erwartete Revision atomar durchsetzen und Konflikt-/Ungewissheitswiederherstellung definieren. Deaktiviertes Steuerelement, UI-Prüfung oder gelieferte ID nie als Berechtigung vertrauen. Abbruch ist kein Rollback; verlorene Antwort bedeutet nicht, dass Schreiben ausblieb. Maßgeblichen Zustand aktualisieren statt blind erneut auszuführen. Der synthetische Dienst demonstriert im Speicher Identitäts-/Revisionsprüfung, keine Berechtigungs- oder Transaktionsimplementierung. Revisionsinkrement exakt um eins ist musterspezifisches Protokoll, keine universelle Anforderung.

## RM-12.03 — Begrenzter Prototyp

- [Deutschsprachiger lokaler Katalog](../examples/rm-12/SASD-RM-12-Kontextintegritaet.html) und benachbartes [gemeinsames Modell](../examples/rm-12/context-model.js). Beide Dateien in gleiches Verzeichnis herunterladen und HTML lokal öffnen. Kein Netzwerk, keine Persistenz, keine realen Produktdaten oder Fremdassets. Zurücksetzen betrifft ausdrücklich nur synthetische Sitzung.
- Drei fiktive Projekte: P-101 und P-102 mit ähnlichen Namen, P-103 ist archiviert. Suche nach ID/Name und Einschluss archivierter Einträge. Aktiver Umfang, ausgewählte Identität, Aktionsstatus und ausdrückliche Bestätigung sind getrennt sichtbar.
- Die separate Prüfsteuerung stellt Snapshots gezielt in beliebiger Reihenfolge zu, injiziert Lese- oder ungewisse Aktionsfehler, simuliert konkurrierende Revisionsänderung und zeigt synthetischen Dienstzustand. Leseanfragen erfassen Snapshot bei Anfrageerzeugung; Schreibanfragen prüfen ID und Revision bei Zustellung. Eingespritzter Fehler per Schaltfläche überspringt künstlichen Schreibzugriff; Modelltest simuliert separat ausgeführtes Schreiben mit verlorener Antwort. Weder Prüfpanel noch manuelle Zustellung als Produktoberfläche empfohlen.
- Semantische HTML-Überschriften, beschriftete Eingaben, native Schaltflächen, textliche Statusangaben, sichtbarer Fokus, Fokus zunächst auf Abbrechen bei Bestätigung und schmale Ansicht. Fokus auf Ergebniszeile nach Neudarstellung erhalten, wenn Zeile bleibt. Bestätigung inline, kein modaler Dialog. Testzustellung fokussiert Prüfüberschrift, weil zugehöriges Bedienelement verschwindet. Keine Aussage über tatsächliche Sprachausgabe oder Nutzerverhalten.

## RM-12.04 — Evidenz und reproduzierbare Prüfungen

[Abhängigkeitsfreie Modelltests](../examples/rm-12/check-context-model.cjs) im Repository-Wurzelverzeichnis mit Node.js ausführen:

```bash
node --test examples/rm-12/check-context-model.cjs
```

Lokal Node.js 24.24.0: 12/12 benannte Tests bestanden; die ersten beiden prüfen jeweils alle sechs Permutationen dreier Anfragen einschließlich A→B→A. Keine Wartezeit-Sleeps, kein Netzwerk oder Produktivdaten. Kriterien und tatsächliche lokale Ergebnisse:

| Fall | Erwartete Beobachtung | Lokales Ergebnis |
|---|---|---|
| CI-01 | Neueste Suche gewinnt alle Antwortreihenfolgen, auch wiederholte ID/Umfang | Bestanden |
| CI-02 | Neueste Details gewinnen alle Antwortreihenfolgen, alter Fehler ignoriert | Bestanden |
| CI-03 | Filterwechsel entfernt alte Identität und Bestätigung | Bestanden |
| CI-04 | Aktueller Lesefehler und Antwort mit falscher ID sperren Aktion; Wiederholung funktioniert | Bestanden |
| CI-05 | Abbruch oder Auswahlwechsel verhindert unbestätigtes Schreiben | Bestanden |
| CI-06 | Bestätigter ausstehender Befehl betrifft ursprüngliche ID; Ergebnis benennt sie; aktuelle Auswahl bei Sichtbarkeit wiederhergestellt; doppelter Callback ignoriert | Bestanden |
| CI-07 | Snapshot vor Schreiben stellt archiviertes Ergebnis nicht wieder her | Bestanden |
| CI-08 | Veraltete erwartete Revision abgelehnt; Neuladen ohne automatischen Wiederholungsversuch | Bestanden |
| CI-09 | Reaktivierung erhält ID und andere Felder, erhöht künstliche Revision | Bestanden |
| CI-10 | Ausführung mit verlorener Antwort bleibt ungewiss, keine automatische Wiederholung | Bestanden |
| CI-11 | Doppelte Ergebnis-IDs und fehlerhafte Aktionsantwort begründen keinen gültigen Zustand/Erfolg | Bestanden |
| CI-12 | Archivieren mit Aktivfilter wählt Nachbarn nicht automatisch | Bestanden |

[Browserskript](../examples/rm-12/check-context-browser.cjs) führt drei Szenarien bei 1.100 und 320 CSS-Pixeln aus: umsortierte Such-/Detailantworten und Abbruch/Auswahlwechsel; gebundene Archivierung trotz Navigation und reversible Reaktivierung; aktuelle Lesefehler, Revisionskonflikt und Wiederholung. Enthält Tastaturaktivierung, Fokuswiederherstellung, textliche Statusmeldungen, gewählte Identität, keine veraltet sichtbaren Details, keinen horizontalen Überlauf am Szenarioende, ausgewählte Chromium-Accessibility-Baumeinträge und keine Seiten-JavaScript-Fehler. Nutzt Playwright 1.62.1; [RM-10-Umgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md) einrichten oder `SDP_CHROMIUM_PATH` angeben. `node examples/rm-12/check-context-browser.cjs` ausführen. Lokale Browserdatei fehlte, gehostete Ausführung separat.

**Gehosteter Lauf:** Auf Codecommit [fc7247df](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/fc7247dff5ae3e7019cc182ce04d10597dc050f7) wurde GitHub-Actions-[Lauf 51956094371](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/actions/runs/51956094371) erfolgreich abgeschlossen. Joblogs bestätigen 12/12 Modelltests, 6/6 neue Browser-Szenario-Breiten-Kombinationen (3 Szenarien bei 1.100 und 320 CSS-Pixeln, Chromium 151.0.7922.34, Playwright 1.62.1) und 9/9 übernommene Browserskripte. Insgesamt 11/11 Skripte erfolgreich (10 Browserskripte und ein Modelltestskript); keine Assertion fehlgeschlagen. Code und Workflow werden durch nachfolgende Dokumentation nicht geändert.

Vorhandenen gezielten Workflow um exakten Testbranch und relevante Dateien erweitert (kein Zeitplan, Deployment oder Schreibrecht). Er führt auch alle älteren Prototypprüfungen aus. Dies ist technische Evidenz, keine Aussage über Funktionsabdeckung realer Backends, atomare Datenbankschreibvorgänge, plattformunabhängige Barrierefreiheit, geringeren Aufwand oder Nutzerakzeptanz. Modelltests unterscheiden Fehler und Unsicherheit ausdrücklich statt fehlgeschlagenen Start oder Papierprüfung als Erfolg zu zählen.

**Strukturprüfung:** 99 Dateien, 38 Markdown-Paare, 700 relative Dateiverweise und 40 Überschriftenfragmente (angenäherte Ankerprüfung); keine fehlenden Ziele oder ID-Mengenabweichungen. Beide Backlogs erhalten alle 74 ursprünglichen offenen Checkboxen; Foundation und sämtliche früheren HTML-/Prüfskriptdateien bytegleich. Das ist keine professionelle Übersetzungs-, semantische oder externe Linkprüfung.

## RM-12.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-12.01 | Asynchrones Falschkontextrisiko und Alternativen ohne Behauptung eines PIMS-Fehlers beschreiben. |
| RM-12.02 | Invarianten für aktuellen Umfang, Generation/Identität, ausdrückliche Bestätigung und Ergebnis mit Produktgrenze definieren. |
| RM-12.03 | Lauffähiges synthetisches Muster mit separater Prüfsteuerung und gemeinsamem Modell liefern. |
| RM-12.04 | Benannte reproduzierbare Modell-/Browserprüfungen mit beobachteten Ergebnissen und Grenzen. |
| RM-12.05 | Zweisprachige Übergabe, nachvollziehbare Evidenz, unveränderte offene Aufgaben und Freigabestatus. |

**Kandidatenstatus:** Alle fünf begrenzten technischen/dokumentarischen Teilpakete abgeschlossen; Inhaberprüfung und tatsächliche Produkt-/Hilfsmittelprüfung offen. Quellcodebefund bleibt Hypothese bis zur Reproduktion in nativem Produkt. Für Transfer [RM-11-Evidenzdatensatz](REVIEW-EVIDENCE-PRACTICE.de.md) anpassen: zwei ähnlich benannte Datensätze und kontrollierbar verzögerte Testdienstantworten in isolierter Datenbank, aktuelle Identität, Aktionsziel, Revision, Abbruch, Fehler/ungewisses Ergebnis, Fokus und tatsächliche Screenreader-Ausgabe prüfen. Bei falschem Aktionsdatensatz abbrechen. Bestehenden Produktreview/PR nutzen, kein pauschales Redesign. Inhaber wählt Produkt, Plattform und eventuelle Änderung. Keine Teilnehmerstudie, Telemetrie, personenbezogenen Daten oder unabhängige Kontrolle; bei gesondert genehmigter Forschung [Forschungsethik](../ethics/RESEARCH-ETHICS.de.md) berücksichtigen.

Nächste konkrete Praxisaufgabe: offener nativer RM-10-Windows-/Hilfsmitteldurchgang mit RM-11-Verfahren und diesem konkreten asynchronen Szenario. Kein Release 1.0; keine Originalaufgabe abgeschlossen. Spätere RM-Nummern bleiben bis zu konkretem Folgebedarf unbelegt.

**Nachtrag RM-13:** [Unbestätigter Aktionsausgang](UNCERTAIN-OPERATION.de.md) vertieft die ungewisse Antwort aus CI-10 durch separates synthetisches Beleg-/Wiederzustellungsmodell (15/15 Modelltests, 6/6 Browserdurchgänge). Kein blindes Wiederholen; optional ausdrücklich identische Wiederzustellung nur bei geprüftem Dienstvertrag. Reale Persistenz und Dienstnachweis offen.

**RM-14-Ergänzung:** [Expliziter Auswahlumfang und sichere Sammelaktionen](BATCH-SCOPE.de.md) erweitert die Zielbindung auf mehrere stabile IDs, mit Verwerfen der Auswahl bei Umfangsänderung und zielbezogenen Belegen. 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich. Kein Rückschluss aus aktuellem Listenstand auf unbestätigten Aktionsausgang; dauerhafte Klärung offen.

**RM-18-Korrektur (26.12.2026):** Die integrierte [Prüfung](../decisions/RM-18-READINESS.de.md) reproduzierte eine Lücke nach Neuladen bei verlorenem Schreibbeleg (Reaktivierung vorbereitbar). Sitzungsbezogene ungeklärte IDs sperren jetzt weitere Aktionen am betroffenen Ziel auch nach Neuladen oder anderer erfolgreicher Schreibaktion. Andere Datensätze bleiben unabhängig nutzbar. Fehlende Antwort als Lesefehler/ungewisse Schreibaktion behandeln; Text zeigt ungeklärte Ziele. Kein Produktbeleg-/Klärungsdienst; Reset nur im Test. INT-03/04 und zwei weitere Browserdurchgänge bestanden (8/8 insgesamt). Bisherige CI-01–12 erhalten.
