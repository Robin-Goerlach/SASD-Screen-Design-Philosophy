# RM-10 — Reifeprüfung und Entscheidungsvorschlag für 1.0

[English](RM-10-READINESS.md)

**Prüfdatum:** 26.12.2026. **Bewertung:** dokumentarische Reifeprüfung abgeschlossen; Kandidat zur Prüfung durch den Projektinhaber, nicht freigegeben. **Empfehlung:** SDP als eigenständige informative Philosophie erhalten. 1.0 noch nicht freigeben. **Maßgeblich:** [Foundation](../PHILOSOPHY.de.md), [Roadmap](../ROADMAP.de.md), [Backlog](../TODO.de.md) und [Entscheidungsregister](FOUNDATION-DECISIONS.de.md) bleiben maßgebliche Arbeitsgrundlagen des Projekts. Dieser Bericht liefert Nachweise und Entscheidungsvorschläge; er ändert weder die Foundation-Version noch den Status bestehender Aufgaben.

**Teilpakete:** RM-10.01 Bestand geprüft; RM-10.02 Konsistenz bewertet; RM-10.03 Evidenz dokumentiert, neue Browser-/Praxisnachweise offen; RM-10.04 Ergonomie/Barrierefreiheit bewertet, reale Prüfung offen; RM-10.05 Geltungsbereich vorgeschlagen; RM-10.06 Transfergrenzen vorgeschlagen; RM-10.07 offene Punkte gesichert; RM-10.08 Strukturprüfung bestanden; RM-10.09 Freigabekriterien vorgeschlagen; RM-10.10 Entscheidung vorbereitet, Inhaberfreigabe offen.

## RM-10.01 — Vollständigkeit und Herkunft

Die Prüfung erfasst den tatsächlichen Stand von main und alle sechs offenen Vorgänger-PRs, statt ein unvollständiges main mit dem Gesamtprojekt gleichzusetzen. Der integrierte Prüfkandidat bewahrt die vorhandenen PR-Historien und alle Dateipfade. Das Anlegen des Kandidaten verändert weder die ursprünglichen Branches noch main.

| Stand | Genau geprüfter Commit | Inhalt und verbleibende Grenzen |
|---|---|---|
| main | [39746a8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/39746a82608a202cdcab4a91b5ad17646d59ffc6) | Foundation 0.1, RM-02-Protokoll und technischer Nachweis, RM-03-Gestaltungshilfen und zwei geprüfte Prototypen. Kein Release 1.0. |
| RM-04 · [PR #5](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/5) | [9fc1c80](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/9fc1c803d085bdf1746a48198b1da0ee42f236b8) | Validierung, optionale Hilfe und explizite Vorschläge, gemeinsamer Speicherweg. Nutzen des Validierungszeitpunkts, Plattformkonflikte und Sprachausgabe offen. |
| RM-05 · [PR #6](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/6) | [ec6b2b4](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/ec6b2b48e4a025709c9895445c6c49881414505d) | Stellt RM-02-HTML wieder her; Entwurfskontinuität, Revisionskonflikte, Neustart und Geometriesimulation. Native Fensterumgebung und Dienstverhalten ungeprüft. |
| RM-06 · [PR #7](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/7) | [f202c4a](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/f202c4a44212ec0555f88fbc5aab2ebcb7d1499c) | Evidenzregister, zusätzliche Quellennotizen, VAL-01-Probelauf. Kein Vergleich mit Teilnehmenden. |
| RM-07 · [PR #8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/8) | [d217ea8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/d217ea8c2625f4162deb3c150505967bad396adb) | Begrenzte Präferenzen, Speicherfehler, Dichte, Schnellzugriff, vergrößerte Schrift und erzwungene Farben geprüft. Kein nachgewiesener Akzeptanzgewinn. |
| RM-08 · [PR #9](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/9) | [5aae35f](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/5aae35f914a33edc5bb9414443fc13bab9dc7161) | Baut auf PR #8 auf. Statische Ausgangsansicht, fünf ausgewertete Studien, zehn Papierprüffälle. Keine Implementierung oder Nachweise mit Teilnehmenden zur Adaptivität. |
| RM-09 · [PR #10](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/10) | [722e0f2](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/722e0f2d74e7e03c9ceff48367411a9a3f56ad8f) | Baut auf PR #9 auf. Fünf Musterkandidaten, Transferprüfung und früherer Wiederholungslauf von acht Skripten. Keine Produktübernahme oder normative Entscheidung. |

Main enthielt 59 Dateien, darunter 27 englisch-deutsche Markdown-Paare. Die Vereinigung von main und den sechs PR-Heads umfasste 85 Dateien und 34 Paare (31 aktive, drei historische). Ein lokaler Integrationsprobelauf enthielt jeden Pfad der Vereinigung ohne zusätzliche Dateien; 71 Dateihashes entsprachen einem Remote-Blob, 14 gemeinsam bearbeitete Dokumente enthielten abgeglichene Änderungen. Bei diesen Dokumenten lagen die gegenüber main in PR #5, #6, #7 und dem kumulativen PR #10 hinzugefügten nicht leeren Zeilen im Probelauf vor. Dies ist eine Prüfung des Zeilenerhalts, kein Beweis semantischer Gleichwertigkeit. Die neue Prüfung ergänzt lediglich Dokumentation und Nachvollziehbarkeit. Keine Forschungsrohdaten oder privaten Chats wurden übernommen.

Der wiederhergestellte [RM-02-Mustereditor](../examples/rm-02/SASD-RM-02-Mustereditor.html) hat den SHA-256-Wert `97dafc02799ea37b5eaf8c9512fa0d4f017e17fcb55de27440c6835a31c40df7`, passend zum ursprünglichen [technischen Nachweis](../research/DESKTOP-EXPANDER-PILOT.de.md). Das zuvor fehlende Repository-Beispiel liegt damit im Kandidaten vor; die manuellen Prüfungen sind nicht erledigt.

| Bestand | Ergebnis |
|---|---|
| Grundsätze | SDP-P01–SDP-P13, alle 13 in beiden Sprachen erhalten. |
| Ursprünglicher Backlog | 74 eindeutige Checkbox-IDs in beiden Fassungen, identische Reihenfolge und Status; SDP 29, URT 16, VIS 9, AUI 10, RES 10. Alle 74 offen. Jede erscheint genau einmal in der primären Roadmap-Zuordnung. |
| Hypothesen | H-C01–H-C09, alle neun erhalten; keine Hypothese durch einen Prototyp als bestätigt ausgegeben. |
| Entscheidungen | D-01–D-31 einschließlich historischer Übernahme- und vorläufiger Gestaltungsentscheidungen erhalten; D-32 unten vorgeschlagen. |
| Quellen | SRC-001–SRC-028 erhalten; vier bereits zu RM-08 ausgewertete Quellen erhalten SRC-029–SRC-032. Keine Kennung wiederverwendet. Dies sind Ergänzungen der Herkunftsdokumentation, keine neuen unabhängigen Literaturprüfungen. |
| Muster | SDP-PAT-01–SDP-PAT-05 als Kandidaten erhalten; alle fünf nennen Nachweise und Grenzen. |
| Forschungsstränge | URT, VIS, AUI, RES bleiben getrennt mit ihren ursprünglichen Voraussetzungen, Hypothesen und Aufgaben. Keine Kamera-, Tracking- oder Lernimplementierung freigegeben. |
| Artefakte | Acht HTML-Prototypen, acht Playwright-Skripte samt dokumentierten technischen Beobachtungen; der RM-02-Prototyp besitzt kein Playwright-Skript im Repository. |

### Abdeckung der 13 Grundsätze

Die Tabelle ordnet jedem Grundsatz besonders relevante vorhandene Grundlagen sowie fehlende Prüfungen oder Grenzen zu. Abdeckung bedeutet, dass die Idee berücksichtigt ist, nicht, dass sie produktübergreifend nachgewiesen wurde.

| Grundsatz | Grundlage | Ausstehendes Kriterium |
|---|---|---|
| SDP-P01 Beherrschbarkeit | [Komplexität](../research/COMPLEXITY-AND-ACCEPTANCE.de.md), PAT-02/PAT-05 | Gesamtaufwand für Aufgabe, Suche, Einrichtung, Wiederaufnahme und Fehler vergleichen; keine Komponentenzahl vorgeben. |
| SDP-P02 Nutzerorientierung | [Aufgabenansichten](../guidelines/TASK-VIEWS.de.md), [Präferenzen](../guidelines/WORKSPACE-PREFERENCES.de.md) | Reale Anwender bei definierten Aufgaben beobachten; Fachkenntnis von Softwarekenntnis unterscheiden. |
| SDP-P03 Orientierung/Handlungsführung | [Navigation](../guidelines/SCREEN-DESIGN.de.md), [Dashboard](../guidelines/DASHBOARD-SCOPE.de.md) | Direkteinstieg, Vermeidung falscher Kontexte und Rückkehr nach Unterbrechung im tatsächlichen Arbeitsablauf. |
| SDP-P04 Kognitive Entlastung | [Evidenzregister](../research/VALIDATION-EVIDENCE.de.md) | Empfundene Belastung von Zeit und Korrektheit trennen; weniger Komponenten nicht mit Entlastung gleichsetzen. |
| SDP-P05 Bedarfsgerechte Sichtbarkeit | [Expander-Pilot](../research/DESKTOP-EXPANDER-PILOT.de.md), [Validierung](../guidelines/INPUT-VALIDATION.de.md) | Auffindbarkeit und Fehlerbehebung bei echter Nutzung; sichtbare Details bleiben Alternative. |
| SDP-P06 Skalierbarkeit | Dashboard, Aufgabenansichten | Größere reale Daten- und Funktionsmengen mit sichtbarem Geltungsbereich und Zugriff; kein universelles Dashboard. |
| SDP-P07 Architektur | [Präsentationsarchitektur](../architecture/PRESENTATION-ARCHITECTURE.de.md), [Kontinuität](../architecture/WORK-CONTINUITY.de.md) | Native Fensterumgebung und echte Persistenz/Berechtigung prüfen; Verhältnismäßigkeit. |
| SDP-P08 Kontinuität | Kontinuität, Expander-Protokoll, PAT-04 | Unterbrechung, Wiederherstellung und konkurrierende Bearbeitung im tatsächlichen Kontext prüfen. |
| SDP-P09 Anpassbarkeit | Präferenzen, [adaptive Arbeitsbereiche](../guidelines/ADAPTIVE-WORKSPACES.de.md) | Einrichtungsaufwand, stabilen Ausgangszustand und Nutzen für reale Bedürfnisse feststellen; keine Zwangskonfiguration. |
| SDP-P10 Menschliche Kontrolle | [Ethik](../ethics/RESEARCH-ETHICS.de.md), adaptive Arbeitsbereiche | Abschalten, Zurücksetzen, Widerruf und Fehler prüfen; Annahme eines Darstellungsvorschlags ändert nie Berechtigungen oder führt Befehle aus. |
| SDP-P11 Überprüfbarkeit | [Quellen](../research/SOURCES.de.md), [Versuchsvorlage](../templates/EXPERIMENT.de.md), Evidenzregister | Volltexte/Quellenqualität und empirische Grenzen; reproduzierbare Beobachtungen und negative Befunde. |
| SDP-P12 Unterstützende Interaktion | Validierung, VAL-01 | Zeitpunkt und Unsicherheit mit tatsächlichen Anwendern vergleichen; benannter Fehler und Korrekturweg. |
| SDP-P13 Stabile Anpassung | Adaptive Arbeitsbereiche, PAT-05 | Falsche Vorschläge, seltene Befehle, Fokus und veraltete Signale prüfen; keine automatische Umordnung ohne Nachweis. |

## RM-10.02 — Konsistenz und Zielkonflikte

In den geprüften Kerndokumenten wurde kein Widerspruch festgestellt, der die Löschung oder Umnummerierung eines der 13 Grundsätze erfordert. Mehrere Spannungsfelder sind ausdrücklich abzuwägen, statt sie durch eine Pauschalregel aufzulösen.

| Spannungsfeld | Vorgeschlagene Auslegung und Prüfung |
|---|---|
| Sichtbarkeit versus Leistungsfähigkeit, P01/P05/P06 | Offenlegung bei Bedarf ist optional; wesentliche Befehle, Warnungen und Korrekturwege bleiben erreichbar. Sichtbare und eingeklappte Details vergleichen; Alternative mit geringerer vermeidbarer Gesamtbelastung bevorzugen. |
| Anpassung versus Vertrautheit, P09/P10/P13 | Zugängliche statische Ansicht als Ausgangspunkt; Nutzerwahl vor Regeln, System-Barrierefreiheit begrenzt alle Modi, Vorschläge sind widerrufbar. Automation zurückstellen, wenn Fokus, Kontext oder Sicherheit beeinträchtigt werden. |
| Nutzerzentrierter Arbeitsablauf versus konsistente Architektur, P02/P07/P08 | Produktaufgabe bestimmt die Fensterumgebung; fachliche Identität, Entwurf, Berechtigungen und Revision sind unabhängig von Ansichten. Keine Tabs, Docking- oder Mehrfensterpflicht. |
| Kognitive Entlastung versus Expertentiefe, P04/P06 | Dichte, Führung, Fachtiefe und Zugriff trennen. Ein Fachexperte kann bei der Software Anfänger sein. |
| Unterstützende Rückmeldung versus überfrühe Unterbrechung, P12 | An der geeigneten Aufgabengrenze validieren. Technischer Zeitpunkt geprüft; Nutzen in VAL-01 offen. |
| Geschwindigkeit versus Akzeptanz, P01/P11 | Korrektheit, Wiederherstellung, subjektiven Aufwand, Präferenz und langfristige Nutzung getrennt betrachten; ungünstige Befunde erhalten. |
| Grundsatz versus normative Anforderung | Konsistente Formulierung drückt Gestaltungsabsicht aus, kein Approved-Produkt-Gate. Ein Muster ist kontextabhängig; verbindliche Vorgaben erfordern eine eigene ausdrückliche Entscheidung. |

Keine neue Pflichtkomponente oder verpflichtende visuelle Stilregel. Überlappende Empfehlungen und Muster werden bewusst miteinander verknüpft, statt die ursprünglichen Begründungen zu löschen.

## RM-10.03 — Evidenz und ihre Grenzen

Nicht hierarchische Evidenzkennzeichnungen: **D** dokumentierter Entwurf oder Hypothese; **T** technische Beobachtung eines synthetischen Beispiels; **L** zuvor geprüfte externe Literatur mit dokumentiertem Geltungsbereich/Zugriff; **P** Nachweis am realen Produktarbeitsablauf; **U** freiwilliger Nutzervergleich; **N** negativer oder ergebnisoffener Befund im jeweiligen Kontext. T ersetzt weder P noch U; L ist nicht automatisch übertragbar. In den geprüften Ständen wurde kein P- oder U-Nachweis zur Unterstützung der fünf Muster festgestellt.

| Hypothese | Vorhandene Grundlage | Bewertung |
|---|---|---|
| H-C01 | T: RM-02-DOM-Probelauf; SRC-024 technische Anleitung | Offen: manueller Durchgang mit Hilfsmitteln und A/B-Nutzen. |
| H-C02 | L: SRC-023 und SRC-026; mobiler Fragebogen begrenzt Übertragbarkeit | Offen: tatsächliche Desktop-Kontextwiederherstellung und Breadcrumb-Alternative. |
| H-C03 | T: fünf RM-03-Aufgabenansichtsfälle | Offen: benannte Ansicht versus Inspector; Zugriff/Sprachausgabe im Host. |
| H-C04 | T: RM-05-Revision, Neustart, Geometrie; D: Fensteralternativen | Offen: Mehrfenstervergleich und nativer Lebenszyklus. |
| H-C05 | T: sechs RM-03-Dashboard-Schritte | Offen: Auffinden älterer/ausgeschlossener Datensätze, realistischer Umfang. |
| H-C06 | T: RM-04 und VAL-01; L: SRC-027 Abstract und SRC-028 Maßnahmenbündel | Offen: Feldverlassen oder Speichern mit realen Anwendern; keine allgemeine Zeitregel. |
| H-C07 | D: zehn RM-08-Papierfälle; L: SRC-010 und SRC-029–SRC-032 (verschiedene Kontexte) | Offen: keine adaptive Implementierung oder Teilnehmernachweise; statische Ausgangsansicht erhalten. |
| H-C08 | T: Expander- und Kontinuitätsfälle; L: SRC-025 Unterbrechungsstudie | Offen: native Wiederaufnahme und Wiederaufnahmeaufwand. |
| H-C09 | T/N: RM-07 begrenzte Präferenzen und ein versus drei Tab-Schritte für Standard- versus angehefteten Befehl ab Notizfeld | Offen: keine sequentielle Tastaturersparnis an diesem Ausgangspunkt; Schnellzugriff nicht standardmäßig aktivieren; andere Wege, Einrichtung und Akzeptanz messen. |

Das Quellenregister unterscheidet öffentliche Katalog-/Fachdokumentation, reine Abstract-Prüfung (SRC-027), dokumentierte Volltextprüfungen und noch zu verifizierende Hinweise. RM-10 prüft die Nachvollziehbarkeit vorhandener Nachweise, nicht erneut die Originalpublikationen; RES-003, RES-004 und die Literaturagenda werden dadurch nicht abgeschlossen. Keine ISO-9241- oder WCAG-Konformität behauptet. Insbesondere belegt ein Web-Muster keinen Nutzen im nativen Desktop, und Licht-/Blickmessungsforschung validiert keine ergonomischen Vorteile adaptiver Oberflächen.

**Technische Reproduzierbarkeit:** Acht Playwright-Skripte und ihre HTML-Eingaben entsprechen im Integrationsstand den geprüften Remote-Blobs. Alle acht bestanden am 26.12.2026 `node --check` (Node.js 24.24.0). Frühere Browsererfolge bei 320 und 1.100 CSS-Pixeln stehen in den einzelnen Dokumenten und der RM-09-Transferprüfung. Ein neuer Browserlauf wurde an diesem Datum versucht, scheiterte jedoch vor jeder Assertion: Der installierte Chromium-Launcher verweist auf eine fehlende ausführbare Datei; Playwright 1.62.1 war vorhanden, seine gebündelte Browserdatei fehlte ebenfalls. Nach diesem Umgebungsfehler wurden die übrigen sieben Skripte nicht gestartet. Dies ist weder ein Produktprüffehlschlag noch ein neuer erfolgreicher Browserlauf. Alle acht in einer funktionierenden Chromium-Umgebung ausführen und Protokolle mit Kandidatenrevision aufbewahren. RM-02 bleibt ein früherer jsdom-Probelauf, RM-08 eine Papierprüfung.

## RM-10.04 — Ergonomie, Barrierefreiheit und Forschungsschutz

| Bereich | Dokumentarische/technische Abdeckung | Voraussetzung für behauptetes geprüftes Produktverhalten |
|---|---|---|
| Orientierung und Kontinuität | Beispiele zu Geltungsbereich, Zustand, Fokus, Wiederherstellung und Revisionskonflikten | Direkteinstieg, Unterbrechung, Vermeidung falscher Objekte, Neustart und Rückkehr in der tatsächlichen Umgebung mit fiktiven Daten prüfen. |
| Tastatur und Eingaben | Frühere Tastaturwege, gemeinsames Speichern, Fehlerbehebung, Fokus | Fokusanzeige und -reihenfolge, tatsächliche OS-Kürzel, Alternativen, keine Tastaturfallen, Korrektur ohne Datenverlust manuell prüfen. |
| Assistive Technik | Frühere ausgewählte Prüfungen des Accessibility Tree, Beschriftungs-/Status-Empfehlungen | Echte Screenreader auf relevanter Plattform nutzen, Softwareversionen und Sprachausgaben dokumentieren; Sprachausgabe nicht geprüft. |
| Visuelle und individuelle Bedürfnisse | Frühere Breiten 320/1.100; RM-07 emulierte 200% Stammschriftgröße und erzwungene Farben | Tatsächlichen Umbruch, Schriftvergrößerung, Systemfarben/Kontrast, Lesereihenfolge, Warnungssichtbarkeit, Zeiger und weitere relevante Zugangsbedürfnisse prüfen. Emulation ist keine universelle Zugänglichkeit. |
| Kognitive/körperliche/emotionale Ergonomie | Forschungsfragen, Maße und optionale Einstellungen | Belastung, Fehler, Kontrollgefühl und Präferenz getrennt erfassen; keine Diagnose, keine Schlussfolgerung über Ungemessenes. |
| Datenschutz und Sicherheit | Ethikcheckliste, lokale/minimale Daten, getrennte Berechtigungen, statischer Rückfall | Zweck, Einwilligung, Zugriff, Aufbewahrung, Widerruf, Dritte und Abbruch vor Personenbeteiligung prüfen; keine verdeckte Messung. Derzeit keine unabhängige externe Kontrolle dokumentiert. |

Schutzmaßnahmen als Grenzen für die Projektforschung erhalten, nicht als Behauptung rechtlicher Konformität oder Produktzertifizierung. Für diese Prüfung wurden keine Teilnehmenden rekrutiert, keine personenbezogenen Daten erfasst und keine Kameras betrieben.

## RM-10.05 — Geltungsbereich und Status der Empfehlungen

- **Grundsätze:** Die 13 Foundation-Aussagen sind vereinbarte Ausrichtung in einer Arbeitsfassung. IDs und Wortlaut erhalten; die gemeinsame Prüfung zu SDP-001 steht aus.
- **Empfehlungen/Muster:** gezielt im Kontext anwenden, mit Evidenz, Alternativen, Gegenbeispielen und Geltungsbereich; Dashboard, Breadcrumb, Expander, Modi oder Fenstermodell nicht zur Pflicht machen.
- **Hypothesen/offene Fragen:** H-C01–H-C09 und alle 74 TODO-Aufgaben bleiben offen; optionale Forschungsstränge dürfen zurückgestellt, nicht als abgeschlossen umetikettiert werden.
- **Forschungsschutz:** Vorhandene Ethikgrenzen gelten für Forschung und dürfen nicht durch eine Gestaltungspräferenz umgangen werden.
- **Verbindliche Anforderungen:** RM-10 schafft keine neuen. Ein künftiges Pflichtprofil muss vor Übernahme Geltungsbereich, Anforderungssprache, Prüfung, Ausnahmen, zuständige Freigabe und Übergangs-/Versionsregeln definieren. Keine Approved-Baseline eines anderen Projekts ändern.

Empfohlener Geltungsbereich für 1.0: visuelle Mensch-Maschine-Schnittstellen, Desktop und Web, mit verhältnismäßigen Empfehlungen für kleine Programme und komplexe Arbeitsbereiche; Mobilgeräte, native Plattformeigenheiten, CLI-Übertragung, automatische Darstellung, Sensorik und Selbstlernen bleiben kontextabhängig/ungeprüft oder getrennte Arbeit, keine universellen Unterstützungsbehauptungen. 1.0 würde eine gepflegte informative Fassung bedeuten, nicht Abschluss der Forschung.

## RM-10.06 — SASD-Verantwortung und Transfer

| Projekt | Vorgeschlagene Beziehung |
|---|---|
| SDP | Begründung, stabile IDs, Evidenz, Musterkandidaten und Reviewverfahren pflegen. |
| Produktprojekt | Anwendungsfälle, Berechtigung, fachliche/Persistenzkorrektheit, Plattform/Zugänglichkeit und Übernahmeentscheidungen verantworten; gute bestehende UI bewahren. |
| SASD UI Toolkit | Wiederverwendbares Verhalten nur bei konkretem glaubhaftem Anwenderbedarf und unabhängiger Prüfung umsetzen; kein Auftrag zum Aufbau eines neuen Toolkits. |
| Development Standard und RDS | Informative Hinweise verlinken, verhältnismäßige Projektprüfung. Development Standard PR #8 ist am Prüfdatum bei `51f11800cc341ada9cf8b87ea0b76cc933c1a52c` noch offen; der zuvor dokumentierte Quality-Gates-Fehlschlag und TaskHost-Erfolg sind keine SDP-Freigaben. Automatische Generator-/Prompt-Integration bleibt offen. |
| Künftige SASD Quality Gates | Kandidatenfragen vor Implementierung, Merge und Release aus SDP ableiten. Hier kein Pflicht-Gate eingeführt. Standardprojekt verantwortet Durchsetzung, Ausnahmezuständigkeit und Nachweisanforderungen. |
| SASD Ethics Standard | Getrennt integrieren, sobald Verantwortung und Verfahren geklärt sind; keine gegenwärtige unabhängige Kontrolle unterstellen. |
| Mögliches Designsystem | Wiederverwendbare visuelle Tokens und Interaktionsspezifikationen nach ausdrücklicher Freigabe verantworten; SDP-Begründung und Produktzustand nicht duplizieren. |

Prüfkandidaten bleiben PIMS Geltungsbereich/Archiv, Workbench Konflikt/Wiederherstellung und Fehler-/Speicherweg eines kleinen RDS-GUI-Tools, wie im [Produkttransfer](../guidelines/PRODUCT-TRANSFER.de.md) beschrieben. Keine Produktrepositories verändert. Vor Implementierung reale Aufgabe und begründendes Problem benennen; vor Merge Verhalten, Kontext, Zugriff, Entwurf und Wiederherstellung prüfen; vor Release Plattform/Zugänglichkeit prüfen und Grenzen dokumentieren. Diese Fragen bleiben informativ bis zur gesonderten Freigabe.

## RM-10.07 — Offene Befunde und priorisierte Folgearbeiten

| Priorität | Nächste begrenzte Maßnahme | Abnahmenachweis / Verantwortung |
|---|---|---|
| 1 | Integrationskandidaten und Vorgänger-PRs prüfen; Überschneidungen einmalig auflösen | Projektinhaber prüft Gesamtdiff, ursprüngliche Historien bleiben erhalten; keine doppelten Cherry-Picks. |
| 2 | Acht Browserskripte mit verifiziertem Chromium wiederholen und RM-02-Fall X in beiden Varianten manuell durchspielen | Revision, Browser/Version, Anzeigegröße, Tastatur, Screenreader und Stoppuhr-Probelauf dokumentieren; Erfolg oder Fehlschlag ohne erfundene Teilnehmerbeobachtungen. RM-02/RM-03 bis RM-07. |
| 3 | Einen kleinen realen Produktarbeitsablauf mit Tastatur und echter assistiver Technik prüfen | Geltungsbereich, Fehlerkorrektur/Wiederherstellung, sichtbarer Status, keine unbeabsichtigte Datenänderung; Produkt und Prüfkontext mit Inhaber wählen. SDP-002, SDP-028, SDP-043. |
| 4 | Nach Ethikprüfung begrenzten Vergleich wählen: Expander oder VAL-01 | Protokoll, ausdrückliche Freigabe, gegebenenfalls freiwillige Teilnehmende, Korrektheit, Aufwand, Akzeptanz und Grenzen. SDP-004/005; RES-007/009. Ungünstige oder uneindeutige Ergebnisse dokumentieren. |
| 5 | Quellenzugriff, Pflege und Standardabgrenzung abgleichen | Ausgewählte Aussagen bei Bedarf anhand zugänglicher Originalquellen prüfen, fehlende Volltexte dokumentieren; Zuständigkeit und Risiko-/Ausnahme-/Änderungsverfahren entscheiden. SDP-001, SDP-041, SDP-042; RES-002/003. |
| Eigenständig zurückgestellt | URT-Hardware, VIS-Kalibrierung, AUI-Automation/Lernen, Wissensplattform oder Forschungsradar | Alle zugehörigen Aufgaben und Entscheidungsetappen erhalten. Keine Umsetzung ohne konkreten Bedarf, Machbarkeit, Ethik und Freigabe. |

Empfehlungen für spätere RM-11–RM-18 sind eine mögliche zweite Phase, noch nicht in der maßgeblichen Roadmap nummeriert. Keine neuen Meilensteine beginnen, um die ausstehende 1.0-Entscheidung zu umgehen. Alle ursprünglichen Aufgaben erhalten; ein Nachweis für einen Teil schließt keine weiter gefasste Aufgabe ab.

## RM-10.08 — Zweisprachige Integrität und Prüfungen

Der Integrationsstand enthielt 34 Paare; der neue Reifebericht ergänzt ein weiteres Paar. Geprüft: passende Markdown-Pfade, Mengen der Grundsatz-/Aufgaben-/Entscheidungs-/Hypothesen-/Quellen-/Muster- und Fall-IDs, geordnete ursprüngliche Backlog-Checkboxen, eindeutige primäre Roadmap-Zuordnungen, relative Dateiziele und Überschriftenfragmente mit einer Annäherung an GitHub-Anker. Hinzugefügte Zeilen in gemeinsamen Dateien mit den fixierten Branchständen verglichen und sämtliche neu hinzugekommenen Pfade geprüft. Quellenreferenzen in beiden Sprachen registriert; README verlinkt den Reifebericht und alle lokalen Beispiele.

Prüfungen sind nachvollziehbar durch Inspektion des Git-Baums, Vergleich der Blob-Hashes, Aufzählung stabiler IDs/Checkboxen und relativer Links beider Fassungen und Berechnung des SHA-256 der RM-02-HTML-Datei; `node --check examples/<milestone>/check-*.cjs` je Skript und dokumentierte Playwright-Befehle in vorbereiteter Umgebung nutzen. Strukturelle ID-Parität und Linkprüfung sind weder professionelle Übersetzung noch externe Linkvalidierung oder vollständige semantische Gleichwertigkeit. Englischen und deutschen Wortlaut gemeinsam vor Release prüfen. Alle Änderungen bleiben bis zur ausdrücklichen Annahme im integrierten Prüfkandidaten.

**Prüfergebnis des Kandidaten:** 87 Dateien, 35 Markdown-Paare (32 aktiv, drei historisch), 618 relative Markdown-Linkvorkommen einschließlich vorhandener Fragmente, keine fehlenden Ziele oder ID-Mengenabweichungen; 13 Grundsätze, 74 eindeutige offene Aufgaben/Zuweisungen (auch alle 61 älteren archivierten Aufgaben enthalten), 32 Entscheidungen einschließlich D-32, 32 Quellen-IDs, fünf Muster und acht HTML-/acht Skriptdateien. Alle zehn Berichtsabschnitte und sieben Freigabekriterien in beiden Sprachen vorhanden.

## RM-10.09 — Vorgeschlagene Freigabekriterien für informative 1.0

| Gate | Ergebnis dieser Bewertung | Erforderlicher Nachweis für Statusänderung |
|---|---|---|
| G10-01 Vollständigkeit und Herkunft | Für Kandidaten bestanden | Beide Sprachen, alle IDs, Aufgaben, Herkunft und Archiv auf tatsächlich angenommener Revision bewahren. |
| G10-02 Kohärenz und Grenzen | Dokumentarische Prüfung bestanden | Inhaber stimmt Wortlaut zu; Alternativen, bekannte Konflikte und Umfang festhalten; keine normativen Behauptungen. |
| G10-03 Evidenznachvollziehbarkeit | Bedingt | Geprüften Quellenzugriff/Grenzen und frühere Tests dokumentieren; aktuellen technischen Regressionstest wieder ermöglichen. Keine unbelegte Verallgemeinerung. |
| G10-04 Praxistauglichkeit und inklusive Interaktion | Offen | Mindestens ein repräsentativer begrenzter Produktreview und tatsächlicher Hilfsmitteldurchgang; Fehler und Umgang damit dokumentieren. |
| G10-05 Risiko und Ethik | Bedingt | Datenschutz-/Ethikgrenzen und fehlende unabhängige Kontrolle ausdrücklich erhalten. Kein ungelöstes unvertretbares Risiko in freigegebenen Untersuchungen. |
| G10-06 Integration und Pflege | Offen | Integrierten Dokumentationsbranch prüfen und annehmen, Verantwortlichen und Aktualisierungs-/Prüfverfahren bestimmen; keine automatische Übernahme durch andere Projekte erforderlich. |
| G10-07 Ausdrückliche Entscheidung und Release | Offen | Inhaber wählt Status und gibt exakten zweisprachigen Release-Kandidaten frei; erst dann Version, Änderungsprotokolle, Tag/Release gesondert aktualisieren. |

Kein Zahlenwert mittelt fehlende Gates weg. Offene G10-04 oder G10-07 blockieren das empfohlene Release 1.0; G10-03, G10-05 und G10-06 müssen nachvollziehbar geklärt bzw. durch den Inhaber eingegrenzt werden, ohne Evidenz falsch zu kennzeichnen. Ein negatives Forschungsergebnis blockiert das Release nicht, wenn es dokumentiert wird und spekulative Empfehlungen nicht als bewiesen gelten. Abschluss aller 74 Aufgaben, jeder Forschungsidee und universelle Validierung sind keine Voraussetzungen für 1.0.

## RM-10.10 — Entscheidungsvorschlag und Abschluss

**Vorgeschlagene Arbeitsentscheidung D-32:** SDP als eigenständige informative Philosophie erhalten und einen begrenzten 1.0-Kandidaten vorbereiten, sobald die obigen Gates erfüllt sind. Vorerst weder verbindlichen eigenständigen Standard noch Development-Standard-Profil einführen; beide bleiben spätere Möglichkeiten. Die dokumentarische Bewertung ist zur Prüfung durch den Inhaber abgeschlossen. Evidenz- und Freigabe-Gates bleiben offen; 1.0 ist daher nicht freigegeben und RM-10 wird nicht als vollständig abgeschlossen erklärt.

Der Inhaber kann die informative Ausrichtung annehmen, einen engeren Geltungsbereich verlangen oder das Release zurückstellen. Annahme dieser Prüfung bzw. Merge ihrer Dokumentation ist keine Freigabe von 1.0, Forschung mit Menschen, Produktänderungen oder Pflicht-Gates. Nach den priorisierten Prüfungen datierte Inhaberentscheidung, genauen angenommenen Commit, Release-Geltungsbereich, Ausschlüsse und verbleibende Aufgaben dokumentieren. Erst dann Version ändern und Release erstellen. Pflege mit stabilen IDs, zweisprachigen Aktualisierungen, Evidenzkennzeichnung, Änderungsbegründung und dokumentierten Ausnahmen fortsetzen.

**Nächste Einzelaufgabe:** den vereinigten Kandidaten mit dem Projektinhaber prüfen, anschließend funktionierende Browser-Prüfumgebung wiederherstellen und den bereits festgelegten manuellen RM-02-Durchgang durchführen. Bis dahin die bestehende Foundation-Arbeitsfassung erhalten.
