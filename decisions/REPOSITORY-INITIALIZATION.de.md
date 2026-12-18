# Repository-Initialisierung und zweisprachige Übernahme

[English](REPOSITORY-INITIALIZATION.md)

**Datum:** 2026-12-18 · **Foundation-Version:** 0.1 (Arbeitsfassung; kein neuer normativer Standard)

## Bestätigte Entscheidungen und Umfang

Der Projektinhaber beauftragte die Initialisierung des leeren eigenständigen Repositories `Robin-Goerlach/SASD-Screen-Design-Philosophy` und die Übernahme aller bisher erarbeiteten Dokumente auf Englisch und Deutsch. Die Repository-Metadaten meldeten Größe null, doch die anschließende Prüfung fand einen Initial-Commit (68f560912a11fc2ecf5170a19dee12b888e02f35) mit README und MIT-LICENSE. Öffentliche Sichtbarkeit, Standardbranch main, ursprünglicher Commit und byteidentische Lizenz bleiben erhalten. Die ursprüngliche README bleibt in der Git-Historie; ihre Beschreibung fließt in die neue Übersicht ein. Die Übernahme ändert die vorhandene Lizenz nicht und gibt nicht eigenständig Forschung oder Produktänderungen frei.

- D-16: Das eigenständige Repository ist nun der kanonische Ablageort der SDP-Arbeitsdokumentation.
- D-17: Englische `.md`- und vollständige deutsche `.de.md`-Parallelfassungen sind die Pflegekonvention. Beide müssen dieselben sachlichen Informationen und Status vermitteln.
- D-18: Den ursprünglichen 0.1-Arbeitsstand bewahren, frühere Entwürfe und den historischen Fortsetzungsprompt archivieren; historischen von aktuellem Status trennen. Keine Chatprotokolle oder personenbezogenen Forschungsdaten ins Repository aufnehmen.

Die Foundation bleibt Version 0.1 vom 16.12.2026. Repository-Einrichtung und Übersetzung am 18.12.2026 sind eine Dokumentationsmigration, kein Feature-Release 0.2 und keine wissenschaftliche Validierung.

## Herkunft und Vollständigkeit

- Quellarchiv: SASD-Screen-Design-Philosophy-0.1.zip (18 Markdown-Dateien; jüngste gespeicherte Version). SHA-256: `faf21c0b6922b88c1587ddbbe52aa3105330a6628db235058c7aebc4737637f3`.
- Zehn einzeln gespeicherte Arbeitsdokumente wurden bytegenau verglichen; jedes stimmt mit seinem Pendant im ZIP überein: Foundation, TODO, Guidelines, Komplexität und Akzeptanz, Eye-Tracking, visuelle Umgebung, adaptive Oberflächen, Präsentationsarchitektur, Forschungsagenda, Screen Design Review.
- Zwei frühere eigenständige Dokumente wurden mit dem ZIP verglichen: Die sachlichen Abweichungen der Foundation bestehen aus überarbeiteter Aufsichtsformulierung und ergänzten Verweisen; die des Backlogs umfassen die Formulierung zum eigenständigen Repository, 13 zusätzliche Aufgaben und deren Zuordnung. Beide älteren deutschen Dateien und ihre englischen Übersetzungen im [Archiv](../archive/2026-12-16/README.de.md) bewahren.
- Den vollständigen datierten [Fortsetzungsprompt](../handover/CONTINUATION-PROMPT-2026-12-16.de.md) einschließlich des historischen 404- und PR-Status samt englischer Fassung bewahren. Er ist kein aktueller Statusbericht.
- ZIP und PDF sind Auslieferungsformate; die bearbeitbaren Markdown-Texte sind der kanonische Repository-Inhalt. Die private Dateiablage bewahrt die Originaldateien. Das Archiv wird nicht durch eine verlustbehaftete Zusammenfassung ersetzt.
- Aktive README und Changelog werden für die Migration aktualisiert; den [ursprünglichen Stand mit allen 18 Dateien](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/9f4981ecdbc0c01340e22a2d07a497b3f1b434b6) in der Git-Historie bewahren. Alle anderen ursprünglichen 0.1-Arbeitsdokumente bleiben unverändert, abgesehen von ausdrücklich datierten Ergänzungen zum Repository- und Sprachstatus, sofern vorhanden.
- Keine neuen experimentellen oder literaturwissenschaftlichen Befunde behauptet. Keine Aufgabe experimentell abgeschlossen. Prüfzahlen: 13 eindeutige Grundsätze, 74 eindeutige Backlog-Aufgaben, 22 Quellen-IDs, 15 ursprüngliche Entscheidungs-IDs und neun Komplexitätshypothesen; englische und deutsche Reihenfolgen vergleichen und lokale Links prüfen.

## Verknüpfung zum Development Standard

Zum Zeitpunkt der Initialisierung ist [PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) offen. Er enthält informative Hinweise für Desktopprojekte ohne Änderung der normativen Approved-Baseline oder Release-Gates. Der kanonische Link ist nun verfügbar. Am 18.12.2026 wurde der Feature-Branch desselben PR in [Commit 51f1180](https://github.com/Robin-Goerlach/SASD-Development-Standard/commit/51f11800cc341ada9cf8b87ea0b76cc933c1a52c) aktualisiert. Das zentrale Desktop-Profil verlinkt nun das kanonische Repository und beide Sprachfassungen fest auf Dokumentationscommit [6f799a1](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/6f799a1563ebe137e016ca416c969b3e8a839fbe). Die übrigen vier PR-Dokumente verweisen bereits auf dieses Profil. Das aktualisierte Profil wurde zurückgelesen; PR #8 bleibt offen und ungemergt, und es wurden keine kombinierten Statusprüfungen zurückgegeben. Kein neuer verbindlicher Standard wurde eingeführt. Tatsächliche Prompt-Paket-/Generator-Automatisierung, Routing-Tests, Katalog/Hashes und CI-Status bleiben getrennt nachweisbare Aufgaben.

SDP-040 ist durch Repository-Erstellung und zweisprachige Übernahme teilweise bearbeitet. Offen lassen, bis die verbleibende Verknüpfung bestätigt ist. Keine andere Forschungsaufgabe wird durch diese Übernahme abgeschlossen. Vorgeschlagene nächste inhaltliche Iteration bleibt Navigation, Orientierung und Komponentenreduktion.

## Remote-Verifikation

Alle 18 ursprünglichen Quelldokumente wurden aus dem ursprünglichen Import-Commit zurückgelesen; sämtliche 46 Markdown-Dateien und die bestehende MIT-LICENSE wurden aus dem zweisprachigen Commit zurückgelesen. Jeder abgefragte Text entsprach exakt dem vorgesehenen Inhalt. Relative Markdown-Links und alle 23 Sprachpaare wurden lokal geprüft. Externe Forschungsquellen und wissenschaftliche Aussagen wurden bei dieser Migration nicht validiert.
