# RM-14-Kandidat — expliziter Auswahlumfang und sichere Sammelaktionen

[English](BATCH-SCOPE.md) · [RM-12-Kontextintegrität](CONTEXT-INTEGRITY.de.md) · [RM-13-Unbestätigter Aktionsausgang](UNCERTAIN-OPERATION.de.md) · [RM-11-Evidenzpraxis](REVIEW-EVIDENCE-PRACTICE.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Meilenstein der zweiten Phase, zuvor nicht zugeordnet. SDP-027 verlangt explizite Filter und Geltungsbereiche; RM-12 schützt die Identität eines einzelnen Datensatzes und RM-13 trennt Wirkung von Beleg. RM-14 untersucht, wie mehrere gewählte Objekte bei Seiten-/Filterwechsel verständlich bleiben und Aktionsziele exakt erhalten werden. Synthetischer Aktivprojekt-Archivkatalog; keine Änderung von PIMS, Education Manager oder anderem Produkt. Alle 74 Originalaufgaben offen, insbesondere SDP-024, SDP-026, SDP-027 und SDP-028. Foundation 0.1 und D-32 unverändert; keine Freigabe 1.0.

## RM-14.01 — Auswahl ist nicht Ergebnismenge

Eine Suche zeigt nur Teilmenge von Datensätzen. Ein Nutzer kann drei auf Seite eins auswählen und einen weiteren auf Seite zwei. „Alle“ kann sichtbare Zeilen, passende Zeilen aller Seiten, bisher gewählte Datensätze oder gesamten Katalog bedeuten. Mehrdeutiger Umfang kann unbeabsichtigte Aktion verursachen, selbst wenn jeder Schreibvorgang korrekt ist.

| Gestaltungsalternative | Vorteil | Kosten/Grenze |
|---|---|---|
| Seitenlokale Auswahl bei Seitenwechsel leeren | Einfachster Umfang | Erschwert absichtliche Mehrseitenauswahl. |
| Ausdrückliche seitenübergreifende Auswahl innerhalb einer abgesendeten Suche (Kandidat) | Erlaubt bewusste Sammlung exakter IDs | Gewählte Gesamtzahl, Zahl auf anderen Seiten, Identitäten und Leerungsaktion anzeigen. |
| Auswahl bei Filterwechsel erhalten | Bei Sammlung aus voneinander unabhängigen Suchanfragen nützlich | Verborgene Ziele erhöhen Risiko; getrennten Sammel-/Reviewmechanismus erfordern. Für Ausgangspunkt nicht gewählt. |
| Alle passenden Ergebnisse auswählen | Bei großen Mengen effizient | Von sichtbarer Seite unterscheiden, Snapshot/Version, Ausschlüsse und Risiko großer Mengen definieren. Nicht implementiert. |
| Nur Einzelaktionen | Geringe operative Komplexität | Wiederholungsarbeit bei berechtigtem Sammelbedarf. Tatsächlichen Nutzungsbedarf berücksichtigen. |

SDP-P01, SDP-P03, SDP-P06, SDP-P10 und SDP-P12 relevant; ergänzt SDP-PAT-01 (Geltungsbereich/Rückkehr) und SDP-PAT-03 (korrigierbarer Zustand und ausdrückliches Ergebnis). Weniger Klicks beweisen keinen ergonomischen Vorteil. Sammelaktionen bei fehlendem Produktbedarf nicht vorschreiben.

## RM-14.02 — Kandidatenvertrag für Umfang und Befehl

Abgesendete normalisierte Suchanfrage ist aktiver Umfang, nicht ungesendete Eingabe. Muster filtert Aktivsnapshot nach ID/Name und teilt ihn in Seiten. Aktuelle Trefferzahl, sichtbare Seite, Anzahl insgesamt und auf anderen Seiten Gewählter unterscheiden. Seitenauswahl fügt nur auswählbare Datensätze dieser sichtbaren Seite hinzu; niemals alle passenden Ergebnisse oder alle Datensätze. IDs, nicht Namen oder Zeilenpositionen, identifizieren gewählte Objekte.

| Übergang | Beobachtbarer Vertrag |
|---|---|
| Neue abgesendete Suchanfrage | Auswahl und unbestätigte Vorschau leeren, Änderung zeigen; kein verborgener Übertrag selbst bei weiterhin sichtbarer ID. Gleichwertig normalisierte Anfrage ändert Umfang nicht. |
| Seitennavigation | Gewählte Identitäten im selben abgesendeten Umfang erhalten; Anzahl auf anderen Seiten und vollständige Auswahlliste zeigen. Keine implizite Nachbarauswahl. |
| Wählen/Abwählen/Leeren | Nur sichtbare auswählbare Datensätze wählbar; Leeren betrifft ganze Menge. Geänderte Auswahl macht alte Vorschau ungültig. |
| Ausdrückliches Neuladen | Snapshot ersetzen, Auswahl/Vorschau leeren, Seite ggf. auf vorhandene begrenzen; letztes abgeschlossenes Ergebnis und Sperre ungeklärter IDs erhalten. |
| Archivierung vorbereiten | Exakte Liste aus IDs, Namen und erwarteten Revisionen einfrieren, unabhängig von späterer Listenposition; alle Ziele und Anzahl einschließlich anderer Seiten zeigen. Abbruch verfügbar. |
| Bestätigen | Generation, aktuellen Umfang, gewählte IDs/Revisionen gegen Snapshot erneut prüfen; unveränderliche Sammelaktionskennung und Ziele ausgeben. Während Ausführung sperrt einfaches Muster Umfang/Auswahl/Neuladen/neue Befehle; kein automatischer Abbruch oder Umadressieren. |
| Ergebnis verarbeiten | Nur passende ausstehende Anfrage annehmen. Sammelaktions-ID und Einzelbelege gegen exakten Befehl prüfen. Fehlender, fehlerhafter oder mehrdeutiger Zielbeleg ungewiss; fremde/doppelte ID oder falsche Sammel-ID machen ganze Antwort ungültig. Bestätigte Archivierung erfordert passende Revisionssteigerung und Archivzustand im Muster. Ausdrücklicher Konflikt und Ablehnung getrennt. |
| Nach Aktion | Getrennte Anzahlen und Zustände je ursprünglichem Ziel, auch nicht mehr sichtbarer; aktuellen Umfang neu laden und Auswahl leeren. Keine automatische Wiederholung oder Alles-oder-Nichts-Erfolgsbehauptung. Ungewisse IDs in künstlicher Sitzung nicht erneut wählbar; Identität zur Klärung nutzen. |

Sperre ungeklärter Ziele ist sitzungslokal; keine reale dauerhafte Reservierung. Letztes Ergebnis bleibt über Filterwechsel/Neuladen hinweg bis zu einer ausdrücklich neuen Sammelaktion sichtbar; keine dauerhafte Ergebnishistorie. RM-13 erläutert getrennte Belegklärung; das Muster implementiert diesen Statusdienst nicht. Produkt braucht bewussten Klärungsweg, keine dauerhaft unauflösbare Oberfläche. Wenn Unsicherheit nicht klärbar, erneute betroffene Vorgänge stoppen und berechtigt verantwortliche Personen einbeziehen. Andere unbetroffene Datensätze bleiben im Kandidaten auswählbar.

**Produktgrenze:** Auswahl/Bestätigung und deaktivierte Steuerelemente sind keine Berechtigungsprüfung. Produkt/Backend muss Identität, Umfang, erlaubte Aktionen, Fachbedingungen, erwartete Revisionen, Anfragekorrelation und Konkurrenz unabhängig prüfen. Für realen Dienst Einzelelement- oder atomare Semantik im Voraus festlegen; Muster verarbeitet je Ziel, keine Transaktion. Atomare Sammelaktionen haben andere Fehler-/Rollbacksemantik. Aktuelle Liste oder verschwundener Datensatz beweist nicht, welche Sammelaktion Wirkung erzeugte. Batchgröße, Datensensibilität, irreversible gegenüber reversibler Aktion, Eignung, dauerhafte Auditierung und sichere Klärung produktspezifisch entscheiden. Exakte Revisionssteigerung ist musterspezifisches Protokoll. Kein Anfragetransport, Dienstsicherheits-, persistenter Transaktions-, skalierbarer serverseitiger Paginierungs- oder „alle passenden auswählen“-Token-Nachweis.

## RM-14.03 — Synthetischer lokaler Prototyp

- [Deutschsprachiges Sammelauswahlmuster](../examples/rm-14/SASD-RM-14-Sammelaktionen.html) neben [gemeinsamem Modell](../examples/rm-14/batch-model.js). Beide Dateien ins gleiche lokale Verzeichnis herunterladen. Sieben aktive synthetische Projekte (drei je Seite), ein bereits archiviertes. Ähnliche Namen; stabile IDs; Suche nach ID/Name.
- Native Checkboxen, ausdrückliche Seitenauswahl und globales Leeren, sichtbarer aktiver Umfang, Auswahlliste und Anzahl auf anderen Seiten. Inline-Vorschau benennt jedes vorgeschlagene Archivziel samt Revision, Fokus startet auf Abbrechen. Ergebnisliste identifiziert jedes ursprüngliche Ziel separat.
- Separate manuelle Prüfsteuerung simuliert gleichzeitige Revisionsänderung P-102, Ablehnung P-105, verlorenen Beleg für P-106 nach dessen Schreiben und unpassende Sammelantwort ohne Schreibausführung. Test-Orakel zeigt künstlichen Dienstzustand; ist keine Produkt-UI oder maßgeblicher Belegnachweis. Zurücksetzen löscht nur synthetische Sitzung.
- Semantische Überschriften, Beschriftungen, Klartextstatus, sichtbarer Fokus, Tastatursteuerung, responsive Ansicht und Fokuserhalt gewählter Zeile beim Neudarstellen. Keine nur farblichen Ergebnisse. Reale Screenreader-Sprache, Nutzerverständnis, Aufwand und Zugänglichkeit nativer Plattformen bleiben ungeprüft.

## RM-14.04 — Evidenz und Reproduktion

[Modelltests](../examples/rm-14/check-batch-model.cjs) im Repository-Wurzelverzeichnis mit Node.js ausführen:

```bash
node --test examples/rm-14/check-batch-model.cjs
```

Lokal Node.js 24.24.0: 16/16 benannte Tests ohne externe Abhängigkeit bestanden. Keine Wartezeit-Sleeps, kein Netzwerk oder Produktivdaten.

| Fall | Erwartete Beobachtung | Lokales Ergebnis |
|---|---|---|
| BA-01 | Aktivgefilterte Seitenauswahl schließt verborgene und archivierte Ziele aus | Bestanden |
| BA-02 | Gleichbleibender Umfang erhält seitenübergreifende Auswahl, Anzahl anderer Seiten und Vorschau | Bestanden |
| BA-03 | Geänderter Umfang macht Auswahl/Vorschau ungültig; gleichwertig normalisierter erhält sie | Bestanden |
| BA-04 | Auswahländerung macht Vorschau ungültig; Leeren global | Bestanden |
| BA-05 | Abbruch keine Aktion; Neuladen macht alte Auswahl/Vorschau ungültig | Bestanden |
| BA-06 | Eingefrorene Ziele; Navigation/Auswahl/neue Befehle während Ausführung gesperrt | Bestanden |
| BA-07 | Nur bestätigte IDs archiviert; Ergebnis nach Neuladen erhalten | Bestanden |
| BA-08 | Teilweiser Revisionskonflikt unterdrückt bestätigte Erfolge nicht | Bestanden |
| BA-09 | Gemischter Erfolg/Konflikt/Ablehnung/Ungewissheit korrekt unterschieden | Bestanden |
| BA-10 | Fehlender Zielbeleg bleibt ungewiss trotz aktualisierten fachlichen Zustands | Bestanden |
| BA-11 | Fehlender/falscher Sammelbeleg lässt alle Ziele ungewiss | Bestanden |
| BA-12 | Fremde/doppelte Beleg-IDs begründen keinen bestätigten Erfolg in Antwort | Bestanden |
| BA-13 | Fehlerhafter Erfolgsbeleg bestätigt Archivierung nicht | Bestanden |
| BA-14 | Später/doppelter Callback schließt neue Sammelaktion nicht ab und überschreibt Ergebnis nicht | Bestanden |
| BA-15 | Ungeklärte IDs über Neuladen/Filter gesperrt; andere geeignete Datensätze wählbar | Bestanden |
| BA-16 | Leerer Umfang ohne verborgene Auswahl; verkleinerte Ergebnismenge begrenzt Seite | Bestanden |

[Browsertest](../examples/rm-14/check-batch-browser.cjs) durchläuft drei Szenarien bei 1.100 und 320 CSS-Pixeln: exakte seitenübergreifende Auswahl, Abbruch und Filterinvalidierung; unveränderliche Sammelaktion mit gemischten Ergebnissen und Erhalt; unpassende Antwort, Sperre ungeklärter IDs, unbetroffene Auswahl. Prüft Tastaturaktivierung, Fokus, aktiven Umfang, genaue Vorschau, gesperrte unsichere Wege, Ergebnis je ID und separates Test-Orakel, ausgewählte Accessibility-Baumsemantik, keine Seiten-JS-Ausnahmen und keinen horizontalen Überlauf an benannten Prüfpunkten. Mit [RM-10-Testumgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md) und node examples/rm-14/check-batch-browser.cjs reproduzieren. Lokale Browserdatei fehlt, gehostete Tests getrennt.

**Gehosteter Lauf:** [GitHub Actions 51963327692](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/actions/runs/51963327692) erfolgreich abgeschlossen für [technischen Commit 80e2ba7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/80e2ba71bd9280c1dc35eab8c289bfa36b1c9333); 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich. Insgesamt 15/15 Skripte (12 Browser, 3 Modell). Playwright 1.62.1, Chromium 151.0.7922.34. Kein nativer Windows-/Hilfsmittelnachweis.

Vorhandenen gezielten Workflow um exakten Branch und relevante Dateien ergänzt, kein Zeitplan oder Repository-Schreibrecht. Führt auch ältere Prototypprüfungen aus. Synthetische technische Assertions; keine Nachweise realer Dienstkorrektheit, Berechtigung, Transaktionsatomarität, skalierbarer Datenverarbeitung, echter Hilfsmittelbedienung oder Usability-Vorteile.

**Strukturprüfung:** 111 Dateien, 40 DE/EN-Markdown-Paare, 782 lokale Verweise einschließlich 40 geprüfter Markdown-Anker; keine fehlenden Ziele oder abweichenden geprüften ID-Mengen. Alle 74 Original-Checkboxen je Sprache und sämtliche bisherigen Prototyp-/Testdateien gegenüber RM-13 unverändert; keine Dateien gelöscht.

## RM-14.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-14.01 | Ergebnis- und Auswahlumfang beschreiben und Alternativen ausdrücklich vergleichen. |
| RM-14.02 | Seitenübergreifende Auswahl, Filter-/Neuladeinvalidierung, exakte Bestätigung und Einzelziel-Ergebnisvertrag definieren. |
| RM-14.03 | Lauffähiges synthetisches Modell und UI mit separater Fehlerinjektion liefern. |
| RM-14.04 | Reproduzierbare Modell-/Browsertests mit beobachteten Ergebnissen und Grenzen. |
| RM-14.05 | Zweisprachige Übergabe; ursprüngliche Aufgaben/Freigabestatus erhalten, offene produktspezifische Gates deutlich machen. |

**Kandidatenstatus:** RM-14.01–RM-14.05 technisch und dokumentarisch bearbeitet; Inhaberprüfung und echte Produkt-/Dienst-/Hilfsmittelerprobung offen. Bei späterem Produkttransfer [RM-11-Reviewpraxis](REVIEW-EVIDENCE-PRACTICE.de.md) nutzen: reale Sammelaufgabe in isolierter Testdatenbank wählen, beabsichtigten Umfang mit Paginierung, Filter, geänderten Revisionen, Berechtigungsänderungen und gemischten/ungewissen Ergebnissen dokumentieren. Berechtigte Einzelziele, tatsächliche gespeicherte Ergebnisse, Klärung und nativen Fokus/tatsächliche Sprachausgabe prüfen. Stoppen, wenn Ziel oder Ausgang nicht feststellbar. Mit Inhaber klären, ob Sammelfunktion gerechtfertigt und welche Semantik sicher ist. Keine Integration, verbindlicher Standard, Teilnehmerstudie, Telemetrie, personenbezogene Daten oder unabhängige Validierung; bei separater Forschung [Ethik](../ethics/RESEARCH-ETHICS.de.md) beachten.

Nächste konkrete Praxisaufgabe: offener nativer Windows-/Hilfsmitteldurchgang mit RM-11-Verfahren und eingegrenzten RM-12–RM-14-Fällen in geeigneten isolierten Produktumgebungen. Alle ursprünglichen Aufgaben offen; RM-10-Gates bleiben. Spätere RM-Nummern erst bei konkretem Bedarf belegen.

**RM-15-Ergänzung:** [Sichere Rücknahme bestätigter Aktionen](ACTION-REVERSAL.de.md) untersucht nach bestätigter Archivierung eine neue beleggebundene Reaktivierung eines Einzelziels statt globaler Rücksetzung. 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich. Kein Rückschluss aus aktuellem Listenstand auf unbestätigten Aktionsausgang; reale Sammelrücknahme und dauerhafte Klärung nicht umgesetzt.
