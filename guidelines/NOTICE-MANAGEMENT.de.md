# RM-17-Kandidat — Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement

[English](NOTICE-MANAGEMENT.md) · [RM-12-Kontextintegrität](CONTEXT-INTEGRITY.de.md) · [RM-13-Ungewisser Aktionsausgang](UNCERTAIN-OPERATION.de.md) · [RM-16-Auftragssteuerung](JOB-CONTROL.de.md) · [RM-11-Evidenzpraxis](REVIEW-EVIDENCE-PRACTICE.de.md)

**Umfang (26.12.2026):** Vorgeschlagener Kandidat der zweiten Phase im Anschluss an RM-16, zuvor nicht in Roadmap festgelegt. SDP-020, SDP-021, SDP-024, SDP-025, SDP-026, SDP-027 und SDP-028 motivieren unterstützende Rückmeldung, Orientierung, kognitive Entlastung und Fehlerkorrektur. Ergänzt SDP-P01, SDP-P03, SDP-P04, SDP-P05, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-02 und SDP-PAT-03. Lokaler synthetischer Arbeitsplatz mit zwei Projekten und festem Katalog von vier Bedingungen, keine PIMS-Änderung. Keine verbindliche Meldungsrichtlinie, Produktintegration, tatsächliche Berechtigungsprüfung oder 1.0; Foundation 0.1 und D-32 unverändert. Alle 74 Originalaufgaben offen.

## RM-17.01 — Problem, Alternativen und Darstellungswahl

Eine Meldung kann ein Ergebnis bestätigen, vor einer Bedingung warnen oder eine Voraussetzung benennen, die eine bestimmte Aktion verhindert. Wichtigkeit, Dringlichkeit, Umfang, Kenntnisnahme und tatsächliche Klärung sind unterschiedliche Eigenschaften. Wiederholte Pop-ups beanspruchen Aufmerksamkeit; verschwindende oder lediglich zur Kenntnis genommene Sperren können fälschlich sichere Weiterarbeit suggerieren. Eine Warnung darf nicht nur deshalb sperren, weil sie optisch auffällig ist.

| Alternative | Nutzen | Grenze |
|---|---|---|
| Inline-Bestätigung/-Validierung beim betroffenen Objekt | Geringe Kontextwechselkosten und direkter Korrekturweg | Kontextübergreifende Probleme können übersehen werden; bei Bedarf Zusammenfassung |
| Kurzlebige Toast-Meldung | Geringer Platzbedarf bei redundanter nebensächlicher Information | Zeitablauf, Hilfsmittel- und Übersehensrisiko; niemals einziger Weg bei kritischem Zustand |
| Dauerhaft sichtbare Übersicht mit kontextbezogenem Inline-Zustand (Kandidat) | Stabiler Zugang zu aktuellen Bedingungen, spätere Prüfung ohne Schließen der Aufgabe | Zusätzliche Liste und Navigation; aktive, zurückgestellte, geklärte und ungesehene Meldungen unterscheiden |
| Modale Entscheidung | Geeignet wenn sofortige explizite Entscheidung notwendig und kein sicherer Standard vorhanden ist | Fokusunterbrechung, Aktionsverwechslung, Sperren unbeteiligter Arbeit; nicht automatischer Standard für jeden Fehler |
| Globaler Meldungsstrom/Log | Aufgabenübergreifende Nachvollziehbarkeit | Menge, Datenschutz, Fachjargon und Aufbewahrung; nicht gleichbedeutend mit aktuell handlungsrelevantem Zustand |

Möglichst wenig unterbrechende Darstellung wählen, bei der Folge und sinnvoller nächster Schritt dennoch wahrnehmbar bleiben. Bedingung, die vor Weiterarbeit Handlung erfordert, von Entscheidungsdialog für folgenreiche Wahl unterscheiden. Wegklicken, Kenntnisnahme, Zeitablauf oder Navigation nicht mit Zustimmung, Korrektur oder Berechtigung gleichsetzen. Willkürliche Schwellen, erfundene Fristen und rein farbliche Unterscheidung vermeiden. Toast, Tonsignal oder dringende Ansage reichen als einzige Rückmeldung nicht. Aufgaben- und risikobezogen entscheiden; keine universellen Schweregradschwellen oder verpflichtendes Meldungszentrum. Keine gemessene Entlastung oder nachgewiesene Akzeptanz.

## RM-17.02 — Kandidatenvertrag für Meldungen und Aufmerksamkeit

Muster mit zugelassenem Bedingungsschlüssel, exakter synthetischer Quelle und Ziel, positiver monoton wachsender Revision, Bedeutung und aktiv/geklärt. Jeder Schlüssel bezeichnet eine Bedingung über Aktualisierungen hinweg, kein uneingeschränktes Ereignisprotokoll. Quelle kann mit neuerer passender Revision maßgeblich klären oder Bedeutung ändern. Zur Kenntnis genommene Bedingung bleibt aktiv; ungeklärte Bedingung darf nur betreffende Aktion sperren. Nur akzeptierter Quellenzustand bestimmt Muster-Sperre, nicht Darstellungsmerkmale des Anwenders.

| Bedeutung | Standarddarstellung | Sperre und Interaktion |
|---|---|---|
| Information | Ruhige/polite-Ansage bei neuem wesentlichen Zustand; ungesehene aktive Information in Aufmerksamkeitsübersicht | Nicht sperrend; Kenntnisnahme entfernt aus Aufmerksamkeit, letzten Stand in Gesamtübersicht erhalten |
| Warnung | Dauerhafte Aufmerksamkeitsliste und Umfang; ruhige/polite-Ansage | Hinweis in diesem konkreten Muster, nicht sperrend; explizit zurückstellbar, keine Klärung |
| Sperre | Dauerhaft hervorgehoben, exaktes betroffenes Projekt, Grund und nächster Schritt | Betroffene Musteraktion unabhängig von Kenntnisnahme nicht verfügbar; kein Zurückstellen; neue wesentliche aktive Sperre im aktuellen Projekt nutzt dringenden/assertive-Kanal, fremdes Projekt ruhigen Kanal, bleibt global sichtbar |
| Geklärt | Letzter Stand in Gesamtübersicht, ruhige Ansage wesentlicher Änderung | Bedingung sperrt nicht länger; weitere Sperren gelten fort. Kein Beleg für Erfolg einer bestimmten Aktion |

| Übergang | Vertrag |
|---|---|
| Erster oder neuerer wesentlicher Zustand (Bedeutung/Zustand geändert) | Letzten Bedingungsstand ersetzen, Kenntnisnahme/Zurückstellung zurücksetzen; eine Ansagekandidatur. Eskalation übergeht Zurückstellung, Wiederauftreten nach Klärung stellt Aufmerksamkeit ebenfalls wieder her. |
| Duplikat, widersprüchliche gleiche Revision, ältere Revision | Ablehnen; akzeptierten Zustand und Darstellungsmerkmale erhalten. Keine neue Ansage, keine abgeleitete Klärung. |
| Neuere Revision mit gleicher Bedeutung/gleichem Zustand | Revision ruhig aktualisieren, Flags erhalten; nur in diesem Muster sicher, weil feste Schlüssel/Bedeutung/Zustand gesamte Semantik kodieren. |
| Kenntnisnahme | Expliziter exakter Schlüssel+beobachtete Revision; nur gesehen markieren. Ungesehene Anzahl ist nicht Anzahl offener Bedingungen; keine Freigabe. |
| Zurückstellen/Wiederanzeigen | Nur aktive Warnung zurückstellbar; in offener Warnungs-/Zurückstellungszahl und Gesamtübersicht erhalten. Explizit wieder anzeigen, kein Zeitablauf; wesentliche Änderung setzt Zurückstellung zurück. |
| Quellenklärung oder Herabstufung | Nur gültigen neueren passenden Schlüssel/Quelle/Ziel/Bedeutung/Zustand akzeptieren. Zuerst eingegangene Klärrevision bleibt erhalten, damit spätes aktives Ereignis sie nicht wieder aufleben lässt. Andere Bedingungen unverändert. |
| Kontextweg | Exaktes betroffenes Projekt explizit öffnen, lokalen Entwurf je Projekt erhalten; keine abgeleitete Zustimmung, Kenntnisnahme, Wiederholung oder Klärung. |
| Rendering | Aktuellen/globalen Umfang beschriften; kritische und hinweisende Status textlich; Fokus im unbeteiligten Entwurf erhalten; vorhersehbares Fokusziel wenn fokussiertes Bedienelement verschwindet oder gesperrt wird. |

**Produktgrenze:** Feste Arbeitsspeicherquelle/-katalog sind Teststeuerung, keine authentifizierte Herkunft oder Berechtigung. Mustersperre belegt nicht, dass eine Aktion berechtigt oder sicher ist; Produktdienste müssen Rechte, Voraussetzungen, Revisionen und Ergebnisse eigenständig prüfen. Ablehnung ungültiger/widersprüchlicher Ereignisse erhält im Prototyp letzten akzeptierten Zustand; echter Dienst muss veralteten/fehlenden/widersprüchlichen Status erkennen und klären oder risikogerecht in sicheren Zustand wechseln; Abwesenheit einer Meldung belegt niemals Sicherheit. Reale Ereignisidentität, Generation/Reset, Zustellreihenfolge, dauerhafter Zustand, Wiederholungs-/Deduplizierungssemantik, Rechteänderungen, Audit/Aufbewahrung, sensible Meldungsinhalte, Wiederaufnahme nach Verbindungsausfall/Neustart und Drosselung der Zustellung benötigen überprüften Vertrag. Geänderte Folge/Grund/Frist kann auch bei unverändertem Schweregrad wesentlich sein; Produktsubsysteme müssen reichhaltigere Änderungs- und Wiederauftreten-/Episodenidentität definieren. Muster setzt kein allgemeines Ereignisarchiv, zeitgesteuertes Zurückstellen, Zustellgarantie, Betriebssystemmeldungen, Verhaltenslernen, automatische Modalität, produktive Aktion oder Persistenz nach Neuladen um. Text der letzten Ansage ist nicht der maßgebliche aktuelle Zustand; aktuelle Mengen und Zeilen sind es. Fremde Hinweise können in realen sicherheitskritischen Aufgaben dringende Eskalation erfordern; kontextbezogene Kanalwahl hier eng illustrativ, kein Sicherheitsstandard.

## RM-17.03 — Lokales synthetisches Muster

[Deutsches HTML](../examples/rm-17/SASD-RM-17-Meldungsmanagement.html) und [gemeinsames Modell](../examples/rm-17/notice-model.js) in dasselbe lokale Verzeichnis herunterladen. Zwei synthetische Projekt-IDs, feste Bedingungen für Exportbestätigung, Synchronisation und Speicherkonflikt. Expliziter globaler Wechsel Aufmerksamkeit/Gesamtübersicht, getrennte Zahlen für offene Sperren, Warnungen, zurückgestellte und ungesehene Meldungen. Letzte Informations-/Klärzustände bleiben in Gesamtübersicht zugänglich; kein automatischer Ablauf. Exakter Kontextweg, lokaler Entwurf, kontextbezogene simulierte Sperre. Native Schaltflächen/Beschriftungen, textlicher Status und getrennte ruhige status- und dringende alert-Regionen; kein automatischer Dialog oder unaufgeforderte Navigation. Getrennte Teststeuerung erzeugt Quellenereignisse, ändert Bedeutung/Zustand/Revision, wiederholt oder sendet veraltete Zustellung. Keine personenbezogenen Daten, Aufzeichnung oder Messung. Hilfsmittelsemantik und Fokus werden technisch geprüft, nicht durch tatsächliche Hilfsmittelausgabe unabhängig validiert.

## RM-17.04 — Nachweis und Reproduktion

Vom Repository-Stamm mit Node.js ausführen:

```bash
node --test examples/rm-17/check-notice-model.cjs
```

Lokal Node.js 24.24.0: 24/24 benannte Tests bestanden.

| Fall | Erwartete Beobachtung | Lokal |
|---|---|---|
| NT-01 | Leerer Zustand, exakte bekannte Ziele | Bestanden |
| NT-02 | Neue Information ruhig, nicht sperrend | Bestanden |
| NT-03 | Warnung sichtbar, nicht sperrend | Bestanden |
| NT-04 | Sperre nur für betroffenes Ziel | Bestanden |
| NT-05 | Kenntnis genommene Info verlässt Aufmerksamkeit, in Übersicht erhalten | Bestanden |
| NT-06 | Kenntnis genommene Warnung bleibt offen | Bestanden |
| NT-07 | Kenntnis genommene Sperre bleibt hervorgehoben und sperrt; nicht zurückstellbar | Bestanden |
| NT-08 | Zurückgestellte Warnung in Mengen/Übersicht erhalten, keine abgeleitete Kenntnisnahme | Bestanden |
| NT-09 | Explizites Wiederanzeigen bringt Warnung zurück in Aufmerksamkeit | Bestanden |
| NT-10 | Exaktes Duplikat ignoriert, Darstellungsmerkmale erhalten | Bestanden |
| NT-11 | Neuere unveränderte Bedingung ruhig, Flags erhalten | Bestanden |
| NT-12 | Eskalation setzt Flags zurück und sperrt kontextbezogene Aktion | Bestanden |
| NT-13 | Ältere Klärung und gleiche widersprüchliche Revision geben nicht frei | Bestanden |
| NT-14 | Passende Klärung entfernt nur diese Sperre | Bestanden |
| NT-15 | Ungültige Identität/Revision/Bedeutung/Zustand abgelehnt | Bestanden |
| NT-16 | Zuerst eingegangene Klärung verhindert späte Aktivierung | Bestanden |
| NT-17 | Wiederauftreten stellt Aufmerksamkeit wieder her und setzt Flags zurück | Bestanden |
| NT-18 | Alte UI-Kenntnisnahme/Zurückstellung kann Eskalation nicht verdecken | Bestanden |
| NT-19 | Information und geklärte Bedingungen nicht zurückstellbar | Bestanden |
| NT-20 | Unterschiedliche Bedingungen/Ziele bleiben getrennt; Sperre zuerst | Bestanden |
| NT-21 | Unveränderliche Ansicht; Klärung setzt Zurückstellung zurück | Bestanden |
| NT-22 | Passende Herabstufung gibt Sperre frei; Warnung bleibt | Bestanden |
| NT-23 | Aktuelle Sperre dringender Kanal, fremde Sperre ruhiger Kanal, aber sichtbar | Bestanden |
| NT-24 | Wiederholt unveränderte Bedingung unabhängig vom Kontext still | Bestanden |

[Browserprüfungen](../examples/rm-17/check-notice-browser.cjs) decken drei Szenarien bei 1.100 und 320 CSS-Pixeln ab: Kenntnisnahme/Zurückstellen/Gesamtübersicht und fremde Sperre; Eskalation ohne Fokusverlust des unbeteiligten Entwurfs und korrekter Kontextweg; passende Klärung, veraltete Meldung und Wiederauftreten. Prüfung von Tastaturaktivierung, Fokuswiederherstellung, Entwurfserhalt, Aktionsfreigabe, Quellrevision/Zustand/Mengen, getrennten status-/alert-Rollen und Textkanalsteuerung, fehlenden JS-Ausnahmen und horizontalem Überlauf bei Start, Endpunkten und ausgewählten Zwischenzuständen. Reproduktion in [isolierter RM-10-Testumgebung](../research/RM-10-FOLLOWUP-2026-12-26.de.md). Gehosteter Nachweis: [GitHub Actions 51980234547](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51980234547) erfolgreich abgeschlossen für [technischen Commit 852e666](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/852e666a3afd1ad78f6b7d05d634664b852a2370); 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich. Insgesamt 21/21 Skripte (15 Browser-, 6 Modellprüfskripte). Playwright 1.62.1, Chromium 151.0.7922.34. Kein nativer Windows-/Hilfsmittelnachweis.

Vorhandenen gezielten Workflow für exakten Branch und Dateien erweitert; kein Zeitplan oder Repository-Schreibrecht. Synthetische technische Aussagen belegen keine tatsächliche Hilfsmittelausgabe, Meldungszustellung, echte Berechtigung, Vertrauen oder kognitive Entlastung.

**Strukturprüfung:** 129 Dateien, 43 DE/EN-Markdown-Paare, 906 lokale Verweise einschließlich 40 geprüfter Markdown-Anker; keine fehlenden Ziele oder abweichenden geprüften ID-Mengen. Im neuen HTML 21 statische IDs und neun Beschriftungs-/Referenzbezüge ohne Duplikate oder fehlende Ziele. Alle 74 Original-Checkboxen je Sprache und sämtliche bisherigen Prototyp-/Testdateien gegenüber RM-16 unverändert; keine Dateien gelöscht.

## RM-17.05 — Übergabe und Abnahme

| Teilpaket | Kandidatenabnahme |
|---|---|
| RM-17.01 | Alternativen vergleichen; Information, Warnung, Sperre und explizite Entscheidung trennen. |
| RM-17.02 | Exakte Bedingungsidentität, Umfang, Revision, Kenntnisnahme, Zurückstellung/Klärung und kontextbezogene Darstellung definieren. |
| RM-17.03 | Lauffähiges synthetisches Modell und UI mit getrennter Quellensteuerung liefern. |
| RM-17.04 | Reproduzierbare Tests ausführen, Ergebnisse und Grenzen dokumentieren. |
| RM-17.05 | Zweisprachige Übergabe, Backlog und Release-Gates erhalten. |

RM-17.01–RM-17.05 technisch und dokumentarisch bearbeitet; Inhaberprüfung und echte Produkt-/Dienst-/Hilfsmittelerprobung offen.

Für spätere isolierte Produktprüfung [RM-11-Praxis](REVIEW-EVIDENCE-PRACTICE.de.md) nutzen: legitime Routinebestätigung, Warnung und tatsächliche Sperre wählen; Bedeutung, Umfang und vertrauenswürdige Quelle, geänderte Folgen und konkurrierende Bedingungen, veraltete/fehlende Ereignisse, Wiederverbindung, tatsächliche Tastatur- und Sprachausgabe prüfen sowie ob Anwender die Bedingung ohne Arbeitsverlust finden und korrigieren können. Belastung wiederholter/dringender Meldungen und unnötiger Unterbrechungen in separat genehmigtem Vergleich prüfen, bevor Nutzen behauptet wird. Keine Teilnehmerforschung, Telemetrie oder unabhängige Validierung; für getrennte Personenforschung gilt [Ethik](../ethics/RESEARCH-ETHICS.de.md). Bestehende RM-10-Gates bleiben. Nächster praktischer Schritt: ausstehende native Windows-/Hilfsmittelerprobung und tatsächliche Produkttests in Isolation. RM-18 noch nicht festgelegt.
