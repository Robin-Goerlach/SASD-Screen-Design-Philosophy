# Produkttransfer und Pflege — RM-09

[English](PRODUCT-TRANSFER.md) · [Kandidaten für Gestaltungsmuster](DESIGN-PATTERNS.de.md)

**Prüfstand vom 22.12.2026.** Die Produktprüfung verwendet öffentliche Repository-Dokumentation. Sie benennt mögliche Prüfaufgaben. Ob ein Produktfehler vorliegt oder eine Änderung freigegeben wird, bleibt separat zu klären.

## Übertragung zwischen Aufgaben und Plattformen

| Kontext | Ausgangspunkt | Vor weiterer Übernahme prüfen |
| --- | --- | --- |
| Kleines Desktopwerkzeug oder kleines Webformular | Eine klare Arbeitsansicht, beschriftete Eingaben, sichtbare Bestätigung und ein Korrekturweg. Bei möglichem Speicherfehler SDP-PAT-03 heranziehen. | Eine tatsächlich fehlerhafte Eingabe prüfen und danach nur per Tastatur korrigieren und speichern. Fokus, Status und Hilfsmittel im vorgesehenen Host prüfen. |
| Suchen und Bearbeiten im größeren Arbeitsbereich | SDP-PAT-01 und SDP-PAT-04 mit realistischen Filtern und ungespeicherter Arbeit prüfen. | Zwei ähnlich benannte Datensätze öffnen, einen ändern und zum gefilterten Ergebnis zurückkehren. Vor Tabs oder weiteren Fenstern einen einzelnen Editor zum Vergleich nutzen. |
| Optionale Details und Konfiguration | SDP-PAT-02 und SDP-PAT-05 bei konkretem Aufwand oder Zugangsproblemen heranziehen. | Sichtbare mit eingeklappten Details sowie festen Standard mit manueller Einstellung vergleichen. Eingeklappten Fehler, schmales Fenster, größere Schrift, Screenreader und einen seltenen Befehl prüfen. |

Für das Web Fokus, Umbruch, Browsersemantik und gesprochene Meldungen prüfen. Für nativen Desktop die Accessibility-API der Plattform nutzen und tatsächliche Tastaturbefehle, Fensterzuordnung, Dialoge sowie gegebenenfalls Monitor- und Skalierungswechsel prüfen. Das sind eigenständige Kompatibilitätsprüfungen. Ein Browsermuster ersetzt sie nicht. Für Terminalwerkzeuge sind textliche Fehler und Korrekturschritte übertragbar, sofern sie der Aufgabe dienen. GUI-spezifische Fokus- und Fenstermuster lassen sich dort nicht unmittelbar anwenden.

## Priorisierte Vorschläge für Produktprüfungen

| Priorität und Kandidat | Konkrete Prüfung | Entscheidungspunkt |
| --- | --- | --- |
| 1 · PIMS | Lokale Suche, Bearbeitung und widerrufbares Archivieren sind dokumentiert. Mit fiktiven Projekten im gefilterten Katalog Öffnen, Bearbeiten, Archivieren, Rückgängig und Rückkehr nach SDP-PAT-01 prüfen. | Die Oberfläche erst ändern, wenn in einer freigegebenen Prüfung Umfang, Verschwinden des archivierten Eintrags oder Rückkehrfokus unklar sind. [PIMS-Dokumentation](https://github.com/Robin-Goerlach/SASD-PIMS/blob/9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad/README.md) |
| 2 · Workbench | Die dokumentierte Desktopanwendung sieht optimistische Nebenläufigkeit und Hinweise bei veralteten Editoren vor. Einen konkurrierenden Speichervorgang in einem isolierten Datenverzeichnis nach SDP-PAT-04 durchspielen. | Bestehende Schutzmaßnahmen erhalten. Nur eine beobachtete Lücke in Konflikttext, Tastaturkorrektur oder Rückkehr zum Eintrag verbessern. [Workbench-Dokumentation](https://github.com/Robin-Goerlach/SASD-Workbench/blob/88523aed60d7ba2a5d6067ba96f5f9a02340fd6b/README.md) |
| 3 · nächstes abgegrenztes RDS-Werkzeug mit GUI | Einen sichtbaren Fehler- und Erfolgsweg in einem kleinen Formular nach SDP-PAT-03 vergleichen. | Eine kurze Prüfnotiz genügt. Weitergehende Prüfung, falls die Aufgabe Zugänglichkeits-, Datenintegritäts- oder Wiederherstellungsbedarf über den Werkzeugumfang hinaus zeigt. [RDS-Arbeitsentwurf](https://github.com/Robin-Goerlach/SASD-Rapid-Development-Standard-RDS-/blob/4f535a2c093c10760d54a7a4f15e2e66a47bb555/README.md) |

## Zuständigkeit und Einbindung

| Bereich | Verantwortung |
| --- | --- |
| SDP | Stabile Muster-IDs, Absicht, Evidenz, Grenzen und Änderungen pflegen. Widersprüche prüfen und Aussagen erst mit revisionsgebundener Evidenz abschließen. |
| Produktprojekt | Entscheidung, Fachregeln, Speicherung, Berechtigungsprüfung, Arbeitsablauf und Plattformprüfung verantworten. Herangezogene SDP-Revision und Ergebnis in einer vorhandenen Prüfung festhalten. |
| SASD UI Toolkit | Wiederverwendbares Komponentenverhalten und Zugänglichkeit der Backends verantworten, sobald unabhängig belegte Wiederverwendung eine Umsetzung rechtfertigt. Zuerst vorhandene Bedienelemente einsetzen und einen bewährten Vertrag erst bei mehreren nachvollziehbaren Anwendungsfällen übertragen. [UI-Toolkit-Dokumentation](https://github.com/Robin-Goerlach/SASD-UI-Toolkit/blob/4ffc6b02fff11f15fe65b8646bef470471fba58e/README.md) |
| Designsystem | Falls später ein gemeinsames Designsystem übernommen wird, die Gestaltungstokens und evidenzgebundene visuelle oder interaktive Vorgaben pflegen. Arbeitsabläufe und Speicherung gehören den Produkten. Diese Prüfung benennt eine mögliche Zuständigkeit. |
| Development Standard und RDS | Der Development Standard kann einen informativen Desktop-Prüfhinweis anbieten. RDS kann für ein passendes Werkzeug eine kurze Prüfung nutzen. Verbindliche Profile, Qualifikation und Release-Freigaben richten sich nach dem jeweiligen Standard. |

**Prüfung des Development Standard.** Alle fünf Dateien des [informativen Desktop-Vorschlags](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) wurden auf Stand `51f11800cc341ada9cf8b87ea0b76cc933c1a52c` gelesen: README, Quick Start, Desktop-Profilindex, Projektbrief und Checkliste. Das Profil verlinkt beide Sprachfassungen der Foundation 0.1 anhand einer festen Revision. Der Vorschlag ist offen. Das [Desktop-Profil auf dem aktuellen main-Ausgangspunkt](https://github.com/Robin-Goerlach/SASD-Development-Standard/blob/f12e2c038205892107440b4a58bfd41f21214036/docs/20-profiles/desktop/README.md) enthält keinen SDP-Abschnitt. [Quality Gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) schlug fehl, der [TaskHost-Referenzlauf](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) war erfolgreich. Die Übernahme auf main steht aus.

**Auswahl im Prompt-Generator.** Der geprüfte PR ändert Dokumentation. Bei späterer Freigabe der Automatisierung die überarbeiteten Prompt-Referenzen veröffentlichen, versionierten Katalog und Prüfsummen neu erzeugen und prüfen, dass ein Desktop-GUI-Projekt den informativen Hinweis erhält und ein reines CLI-Projekt ohne ihn auskommt. Bei unbekannter Einordnung nachfragen. Bei gemischten Projekten den Hinweis auf den Desktop-Teil begrenzen. Generierte Ausgabe, vorhandene Nicht-Desktop-Pfade und normative Prüfungen gegen die beabsichtigte Änderung abgleichen. Die Automatisierung bleibt offen.

## Evidenzprüfung und nächste Überprüfung

Acht vorhandene Playwright-Prüfskripte bestanden erneut bei 320 und 1.100 CSS-Pixeln (Chromium 158.0.8127.0, Playwright 1.62.1). Geprüft wurden RM-03 Dashboard und Aufgabenansichten, [RM-04 Formular](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/5), [RM-05 Konflikte sowie Entwurfs- und Fensterwiederherstellung](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/6), [RM-06 Validierungszeitpunkt](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/7) und [RM-07 Arbeitsbereichspräferenzen](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/8). Prüfskripte und zugehörige HTML-Dateien stimmten mit den GitHub-Revisionen überein. Für RM-02 gilt der vorhandene technische Bericht, für RM-08 die dokumentierte Entwurfsprüfung auf Papier. Native Bedienbarkeit, Rückmeldung von Teilnehmenden und unabhängige Prüfung bleiben offen.

Bei einer neuen Beobachtung Muster-ID, Datum, Produktrevision, Aufgabe, Plattform und Eingabemethode, Evidenzart und Grenzen festhalten. Quelle, Schlussfolgerung und Revision in beiden Sprachfassungen nachtragen. Bei widersprüchlicher Evidenz beide Kontexte erhalten und dokumentieren, welche Entscheidung sich geändert hat. Für RM-10 Umfang und offene Nachweise des Kandidaten sowie Zuständigkeiten vor einer Statusänderung mit dem Projektverantwortlichen prüfen.

**RM-18-Aktualisierung (26.12.2026):** [Produkttransfer-Prüfliste](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md) und [Phasenprüfung](../decisions/RM-18-READINESS.de.md) konsolidieren bisherige Vorschläge. PIMS- und Toolkit-main-Referenzen sowie offener Development-Standard-PR #8 geprüft; keine neuen nativen Nachweise. 23/23 Prüfscripte im kumulativen Kandidaten bestanden; keine Übernahme oder generische Toolkit-Implementierung. Produktspezifische Verantwortung und Priorität eines begrenzten realen PIMS-/NVDA- oder geeigneten nativen Hilfsmitteldurchgangs bewahren.


**Tatsächliche PIMS-Transferprüfung (26.12.2026, Kandidat):** [PIMS-Produkttransfernachweis](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.de.md) ersetzt für den begrenzten Such-/Bearbeitungs-/Archivierungsablauf den früheren Mangel an tatsächlicher Produktevidenz. Native automatisierte Windows-Steuerelemente und echtes SQLite ausgeführt; 129/131 Tests, zwei konkrete fehlgeschlagene Kontextintegritätsassertionen; ungewisser Schreibausgang charakterisiert. Keine manuelle NVDA- oder Nutzerevidenz. Transferempfehlung zurückgestellt; Produktverantwortlicher entscheidet über gezielte Korrekturen.
