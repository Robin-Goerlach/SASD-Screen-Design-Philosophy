# SASD Human Interface Standard (SHIS) — Standardrahmen

[English](STANDARD.md) · [Startseite](README.de.md) · [Anforderungsregister](standard/REQUIREMENTS.de.md)

**Stand:** Arbeitsentwurf, 26.12.2026; eigenständiges Standardprojekt, keine freigegebene normative Ausgabe. Foundation 0.1 bleibt informativ. [D-33](decisions/SHIS-TRANSITION-2026-12-26.de.md) dokumentiert die Namens- und Richtungswahl des Inhabers, keine pauschale Freigabe vorgeschlagener Anforderungen.

## Zweck und Geltungsbereich

Notwendige funktionale und informationelle Komplexität beherrschbar machen, ohne berechtigte Aufgabenergebnisse einzuschränken. Korrektheit, barrierefreie Aufgabenerfüllung, menschliche Kontrolle, Kontinuität, Erlernbarkeit und nachhaltige Effizienz haben Vorrang vor Komponentenanzahl, Einheitslayout oder Klickminimierung. Eine Schnittstelle ermöglicht Menschen, mit einem System zu handeln: Ausgabe, Eingabe, Rückmeldung, Zustand und Wiederherstellung sind ebenso wichtig wie die visuelle Gestaltung.

| Ebene | Verantwortung | Aktueller Stand |
|---|---|---|
| Philosophie | Warum; [13 SDP-Grundsätze](PHILOSOPHY.de.md), Evidenz und Spannungen | Foundation 0.1 informativ |
| Standard | Welche beobachtbaren Ergebnisse angestrebt werden; Geltungsbereich, Anforderungen, Anwendbarkeit, Prüfung und Ausnahmen | [Erste Kandidaten](standard/REQUIREMENTS.de.md), nicht verbindlich |
| Profile | Welche Ergebnisse und Prüfungen zu einer Interaktionsform und einem Kontext passen | Desktop/Web zuerst; weitere Profile offen |
| Engineering und Forschung | Wie ein Produkt Ergebnisse erreichen kann; Alternativen, Muster, Architektur, synthetische Tests und Studien | Bestehende [Leitlinien](guidelines/SCREEN-DESIGN.de.md), [Muster](guidelines/DESIGN-PATTERNS.de.md), [Architektur](architecture/PRESENTATION-ARCHITECTURE.de.md), [Forschung](research/RESEARCH-AGENDA.de.md) |
| Governance | Wer eine Revision freigibt, Ausnahmen entscheidet und Anforderungen in die Entwicklung integriert | Vorschlag unten, keine neue Durchsetzung |

### Vorgesehene Profile

| Profil | Umfang / Beispiele | Evidenzgrenze |
|---|---|---|
| GUI Desktop | Native Interaktion unter Windows, Linux, macOS; sprechende Beschriftung, Tastatur, Fensterlebenszyklus, Skalierung, echte Hilfsmittel | Bisherige desktopbezogene Arbeit; Browserersatz belegt keine native Barrierefreiheit |
| GUI Web | Browsersemantik, Fokus, Umbruch, Navigation, Status und Wiederherstellung | Vorhandene HTML-Prototypen und Browserregression; keine generelle Produktkonformität |
| CLI | Interaktive Befehle, vorhersagbare Optionen und Fehler, Exitstatus, Text-/strukturierte Ausgabe, ausdrückliche destruktive Absicht und Wiederherstellbarkeit | Transferkandidat; keine GUI-Widgetpflicht, Terminal- bzw. Automatisierungsinteraktionsprüfung offen |
| TUI | Terminalfokus/-navigation, Größenänderung, Status nicht nur über Farben, alternative Zugangswege | Transferkandidat; eigene Terminal-/Hilfsmittelprüfung |
| Mobil/Touch | Zielaktivierung, Gestenalternativen, Orientierung, Unterbrechung, zugängliche Eingaben | Künftiges Profil; Gerätenachweise fehlen |
| Sprache / multimodal | Verständliche Rückmeldung, Korrektur von Mehrdeutigkeit, alternative Ein-/Ausgabe, ausdrückliche Bestätigung wo sinnvoll | Künftiges Profil; keine Mikrofon- oder Sensorpflicht |
| Mensch-KI-Interaktion | Vorschläge und bestätigte Aktionen unterscheiden, Grenzen, Ziel/Umfang, Kontrolle und Wiederherstellung | Künftiges Profil; keine Agentenautonomie oder KI-Implementierung freigegeben |

Reines Machine-to-Machine-API-Design, Fachlogik, Berechtigungsarchitektur, visuelles Branding, Produktumfang und Forschungsinstrumente werden hier nicht als eigenständige Spezifikationen geregelt. SHIS betrachtet ihre beobachtbaren Auswirkungen auf menschliche Interaktion. Für Menschen bestimmte Diagnoseausgaben und API-Konsolen können zu einem festgelegten Profil gehören. Für ein kleines Werkzeug kann ein einzelner abgegrenzter Review genügen; Funktionszahl oder Implementierungstechnologie allein bestimmt nicht die Prüftiefe.

## Status und Formulierung

- **INFORMATIVE:** bestehender Grundsatz, Empfehlung, Beispiel oder Forschungsnachweis; keine verbindliche Produktpflicht.
- **CANDIDATE:** vorgeschlagene, prüfbare Anforderung mit stabiler ID, Anwendbarkeit, Begründung, Abnahmeszenario und Grenzen. „Muss“ in einem Kandidaten beschreibt dessen angestrebte Prüfbedingung, **keine aktive Pflicht**.
- **APPROVED:** erst eine protokollierte Inhaberentscheidung für konkrete Revision, Version, Profil, betroffene Produkte, Prüfkriterien und Wirksamkeits-/Übergangsregel kann eine Pflicht aktivieren. Durch diesen Übergang wird keine solche Anforderung geschaffen.
- **DEPRECATED / SUPERSEDED:** ID, früheren Wortlaut und Evidenz bewahren; Nachfolger, Grund, Datum und Migrationshinweis festhalten. Keine ID für neue Bedeutung wiederverwenden.

In einer freigegebenen Ausgabe würde MUST/MUSS ein erforderliches Ergebnis im festgelegten Geltungsbereich, SHOULD/SOLL eine Empfehlung mit ggf. dokumentierter Abwägung und MAY/KANN eine Option bezeichnen. Kein Status setzt Recht, Sicherheit, Barrierefreiheit oder bestehende freigegebene Produktpflichten außer Kraft. Konflikte gehen an zuständige Inhaber; keine Schutzmaßnahme stillschweigend schwächen. Ein Grundsatz allein schreibt weder ein Widget, Muster, Toolkit oder Framework noch eine Dienstarchitektur vor.

## Vorgeschlagenes Review- und Entscheidungsmodell

1. **Vor Implementierung:** tatsächliche Aufgabe, Zielplattform, Akteur und Berechtigungen, einschlägige freigegebene Produktgrenzen, Fehlerfolgen und Ausgangsstand/Beibehaltungsalternative erfassen. Anwendbare Kandidatenprüfungen (oder künftig freigegebene Anforderungen) auswählen. Beobachtbare Abnahmekriterien und verhältnismäßige Tiefe A/B/C nach [RM-11](guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) festlegen; bei tatsächlichem Risiko eskalieren, nicht allein wegen Softwaregröße.
2. **Vor Merge:** einschlägige Positiv- und Negativpfade auf der kleinsten realistischen Ebene prüfen; Soll/Ist, Revision, Umgebung, ggf. unabhängige Zustands-/Wirkungsprüfung und Lücken erfassen. Stabile Engineering-Invarianten (Änderung am falschen Ziel, falscher Erfolg, unzugängliche notwendige Handlung) von Usability-Hypothesen trennen. Reproduzierter Invariantenverstoß kann gezielte Fehlerbehebung rechtfertigen, ohne ergonomischen Vorteil zu behaupten.
3. **Vor Release:** einschlägige echte Host-/Eingabe-/Hilfsmittel- und Dienstgrenzen prüfen; produktspezifische Freigabeentscheidung nach bestehenden Produkt-Gates. [TR-01–TR-15](templates/PRODUCT-TRANSFER-CHECKLIST.de.md) als Kandidaten-Prüfhilfe, nicht als zweites automatisiertes Gate nutzen. Einen Evidenzdatensatz pflegen; Sammelzeilen in einzeln anwendbare Beobachtungen trennen.

Je Prüfung Anwendbarkeit (N/A mit Begründung), Status PASS / FAIL / OPEN (PARTIAL nur mit benannten Teilprüfungen), blockiert/nicht ausgeführt, Evidenzmethode und Revision, Restrisiko, Verantwortlichen und Entscheidung erfassen. Entwurf spezifiziert, technisch geprüft, am Produkt geprüft, Vergleichs-/Nutzerevidenz und Freigabe sind getrennte Felder; keine bestandenen Prüfungen zu einer Zertifizierung oder Sicherheitsquote aggregieren. Vorhandenes [Evidenzregister](research/VALIDATION-EVIDENCE.de.md) und RM-11-Konventionen nutzen; negative Befunde und verworfene Alternativen bleiben zugänglich. Forschung mit Menschen unterliegt separat der [Ethikprüfung](ethics/RESEARCH-ETHICS.de.md); gegenwärtig keine unabhängige externe Kontrolle und keine Behauptung gesetzlicher, ISO- oder WCAG-Konformität.

### Vorgeschlagenes Änderungsverfahren

SHIS-Pflegeverantwortliche bereiten zweisprachige Revisionen, Rückverweise, Begründung und Änderungsart (redaktionell vs. neues/geändertes Ergebnis) vor. Der Inhaber entscheidet den exakten Kandidatenwortlaut und das Profil. Vor normativer Aktivierung festlegen: frühere und neue Revision, Geltungsbereich/Anwendbarkeit und Ausschlüsse, Abnahmeprüfungen/Evidenz und Grenzen, Wirksamkeitszeitpunkt und Übergangsfenster für Bestand, betroffene Produktverantwortliche, Pflegezuständigkeit, Ausnahmezuständigkeit und Ablauf-/Nachprüfbedingung. Keine automatische rückwirkende Umbaupflicht. Ausnahmedatensatz nennt Anforderung/Version, Kontext, alternative Schutzmaßnahme, Restrisiko, Freigebenden, Dauer/Nachprüfung und Evidenz; ungeklärtes kritisches Risiko darf nicht durch Ausnahme verschleiert werden. Bisher einschlägige Produktschutzmaßnahme bleibt wirksam, bis sie in ihrem eigenen Freigabeverfahren geändert wird.

## Beziehungen

| SASD-Arbeitsstrang | Verantwortung | Übergabe |
|---|---|---|
| SHIS | Interaktionsergebnisse, Grundsätze, Profilumfang, Evidenz, Anforderungskandidaten und Revisionshistorie | Versionierte IDs und überprüfbare Kriterien |
| [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard) / RDS | Entwicklungsprozess, Architektur-/Testdisziplin, bestehende Approved-Anforderungen | Jetzt informative Verweise; spätere ausdrückliche Übernahmeentscheidung |
| SASD Quality Gates | Durchsetzungsverfahren, Einstiegs-/Merge-/Release-Nachweise und Ausnahmeverfahren bei Übernahme | Später freigegebene abgegrenzte SHIS-Kriterien nutzen; Doppel-Gates vermeiden |
| [SASD UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit) | Wiederverwendbare Implementierung und Plattformverträge bei tatsächlichem gemeinsamem Bedarf | Beispiele/Referenzimplementierungen; keine Toolkit-Pflichtabhängigkeit |
| [SASD PIMS](https://github.com/Robin-Goerlach/SASD-PIMS) / weitere Produkte | Fachumfang, Berechtigungen, Datenintegrität, konkreter Arbeitsablauf, Plattformprüfung und Freigabe | Herangezogene SHIS-Revision, reale Evidenz, Entscheidung und Folgeaufgabe |
| SASD Ethics Standard | Ethikgovernance bei Integration | Separate Studienfreigaben erhalten; keine automatische Sensor-/Teilnehmerfreigabe |

## Reife und nächste Schritte

Die [Roadmap](ROADMAP.de.md) erhält RM-01–RM-18 und die [74 ursprünglichen offenen Aufgaben](TODO.de.md). [RM-10-Reifeprüfung](decisions/RM-10-READINESS.de.md) G10-01–G10-07 gelten weiterhin für die vorgeschlagene informative 1.0; insbesondere tatsächlicher Produkt-/Hilfsmittelnachweis, Governance und ausdrückliche Releasefreigabe sind offen. Name und Richtung sind entschieden; Übernahme, normative Ausgaben und Profilabdeckung nicht. [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20) ist ein separater Transfer-/kritischer Zweitprüfungsvorschlag; vor Produktumbau klären. Aus diesem Rahmen folgt keine automatische Forschung, Freigabe, Gate-, Repository- oder Produktänderung.
