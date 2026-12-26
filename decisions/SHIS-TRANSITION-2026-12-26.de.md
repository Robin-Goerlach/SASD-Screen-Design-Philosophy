# D-33 — Übergang zum SASD Human Interface Standard (SHIS)

[English](SHIS-TRANSITION-2026-12-26.md) · [Rahmen](../STANDARD.de.md) · [Roadmap](../ROADMAP.de.md)

**Inhaberentscheidung, 26.12.2026:** Name und Entwicklungsrichtung: SASD Human Interface Standard (SHIS), bisher SASD Screen Design Philosophy (SDP). Der Inhaber hat das bestehende GitHub-Repository umbenannt und die verlustfreie zweisprachige inhaltliche Umstellung beauftragt. Rahmen, erste Anforderungskandidaten, Profile und Governance bleiben **Vorschläge**, keine Freigabe normativer Anforderungen, Produktänderungen oder eines Release.

## 1. Identität und Erhalt

| Gegenstand | Erfasster Stand |
|---|---|
| Kanonisches Repository | [Robin-Goerlach/SASD-Human-Interface-Standard](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard) |
| Früheres Repository | `Robin-Goerlach/SASD-Screen-Design-Philosophy` (alter Pfad leitet weiter; nicht als neues Repository wiederverwenden) |
| Repository-ID | 1501938580, gleicher Inhaber, öffentlich, Standardbranch main |
| Bewahrte main-Basis | [2852f1b720b31a29c7690a3f5cb6e00cc0a386a7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/2852f1b720b31a29c7690a3f5cb6e00cc0a386a7), Baum `ac6b900b2378edcc2f96ed35c00494f964070c9a` |
| Prüfung unmittelbar nach Repository-Umbenennung | Alle 21 Branchspitzen und 20 PR-Nummern/Zustände/Head-SHAs identisch mit Stand vor Umbenennung; main-SHA unverändert. Keine Tags/Releases, keine GitHub Pages; alter Repository-Pfad löst zu gleicher ID auf. |
| Separate Arbeit | [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20), Head `4860ec4e49ef12655cf781b4c1e2c4020fdc43a6` bei Übergangsvorbereitung; offen und separat lassen; hier kein Merge und keine Löschung freigegeben. |

D-33 entscheidet Name und Absicht, einen eigenständigen Standard zu entwickeln. D-01–D-32 bleiben Originalaufzeichnungen einschließlich des informativen Status, ungeklärter Freigaben/Evidenz und vorgeschlagener Release-Gates aus D-32. Frühere Aussagen, wonach *Name oder zukünftige Richtung* noch zu wählen waren, sind nur insoweit überholte Momentaufnahmen. Ein Name mit „Standard“ macht alte Grundsätze nicht zu verbindlichen Anforderungen; keine Approved-Baseline, Produktabnahme oder Releasezustand eines bestehenden Produkts ändert sich. Keine Änderung von Foundation-Version, MIT-Lizenz, Grundsatzbedeutung, originalem Aufgabenwortlaut, Offenständen, RM-Nummerierung, Forschungshypothesen oder historischen Befunden.

## 2. Migrationsregeln und Dokumentlandkarte

| Bestehender Bestand | Umgang |
|---|---|
| README, AGENTS, ROADMAP, TODO, CHANGELOG (EN/DE) | Aktuelle SHIS-Identität, Verweise auf neuen Rahmen und Kandidatenregister, additive Übergangsplanung; bisherige Meilensteinmomentaufnahmen und Originalaufgaben erhalten. |
| [PHILOSOPHY](../PHILOSOPHY.de.md), SDP-P01–SDP-P13 | Originaltitel, Text, visueller Umfang und 0.1-Status bewahrt; nur datierte Einordnung. SDP ist die benannte philosophische Basis innerhalb SHIS. |
| D-01–D-32, RM-01–RM-18, SDP-/URT-/VIS-/AUI-/RES-Aufgaben-IDs, H-C, SRC, SDP-PAT, TR, G10 | Keine pauschale Umbenennung, Umdeutung oder Schließung. Neue SHIS-T01–SHIS-T04 für den Übergang und SHIS-R-001–SHIS-R-014 für Kandidaten sind getrennte Namensräume. |
| Forschungsagenda, Leitlinien, Review- und Transfer-Vorlagen | Nur Einordnung/aktuelle Projektrolle und kanonische URL aktualisieren, ursprüngliche sachliche Befunde erhalten; Screenshot-/Browserergebnisse nicht als native oder empirische Evidenz umetikettieren. |
| Architektur, Ethik, Archivdokumente in archive/2026-12-16, historische Fortsetzungsprompts, datierte Evidenz-/Entscheidungsnachweise, alte Prototypen und ihre Prüfscripte | Originalbytes außer ausdrücklichem Entscheidungsregisternachtrag erhalten; historischer Name, Altdatenamen und historische absolute URLs sind aussagekräftige Herkunft. Neue Links nutzen kanonische URL. Bestehende `SDP_CHROMIUM_PATH` und Workflowbezeichnung aus Kompatibilitätsgründen erhalten. |
| [STANDARD](../STANDARD.de.md), [REQUIREMENTS](../standard/REQUIREMENTS.de.md), diese Entscheidung | Neuer zweisprachiger Entwurfseinstieg für Umfang, Status, Profile, Zuständigkeiten, Abnahme, Ausnahmen und Übergang mit aus ursprünglicher Evidenz abgeleiteten Kriterien; keine neuen Abhängigkeiten. |
| [check-standard.cjs](../examples/shis-transition/check-standard.cjs) | Neue Strukturprüfung (nur Node-Bordmittel); bisherige Prüfungen unangetastet. Name, Branchtrigger, Rechte und Abhängigkeit des gezielten Workflows unverändert; manuelle Auslösung kann neues Script neben den Originalen ausführen. |

Links in datierten Berichten und Archiven zur Herkunft erhalten; in aktiver Roadmap/Leitlinien nur Repositorysegment fixierter Links umstellen, Commit, PR, Lauf, Dateipfad und Anker erhalten. Alte Repositoryschreibweise bewusst in dieser Entscheidung, Archivdateinamen, historischen Texten und IDs beibehalten. Nicht sämtliche Texte in Parallelbaum kopieren oder zweites Repository anlegen.

## 3. Projektübergreifende Verweise und harte Grenzen

Erste Prüfung fand alte URLs im Development Standard [Desktop-Profil PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8/files) (einschließlich fixierter Foundation-Revision 6f799a1) und in PIMS [zweisprachigem Transfernachweis PR #9](https://github.com/Robin-Goerlach/SASD-PIMS/pull/9/files) (fixierte Basis 2852f1b und SHIS PR #20). Das sind separate unveränderte Aufzeichnungen; bestehende historische Verweise nutzen die geprüfte Weiterleitung des alten Repository-Pfads (nicht jeder Einzellink extern geprüft). Codesuche in den drei genannten Projekten lieferte auf Standardbranches keine Treffer, kein Nachweis vollständiger Abwesenheit sämtlicher Querverweise; die offenen PR-Verweise wurden direkt gelesen. UI-Toolkit-Baum auf wahrscheinliche Dokumentationseinstiege geprüft; keine vollständige portfolioweite Linkprüfung behauptet. Aktive Links bei nächster separat autorisierter Änderung dieser Repositories aktualisieren; fixierte historische Verweise und Versionssemantik erhalten. Keine Änderung anderer Repositories, Development-Standard-Baseline, Toolkit, Quality-Gate-Durchsetzung oder PIMS-Arbeitsablauf.

Verwendet ein lokaler Klon bisherige URL, kann der Inhaber ausführen:

```sh
git remote set-url origin https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard.git
git remote -v
git fetch origin
```

Das ändert Remote-Konfiguration, keine Commits. GitHub-Projektbeschreibung steht bei Vorbereitung noch auf ursprünglichem Philosophiewortlaut; GitHub-About/Beschreibung benötigt separate Einstellungsaktion (vom aktuellen GitHub-Zugang nicht unterstützt). Beschreibungsvorschlag: „Research-driven standard project for usable, accessible and reliable human-computer interaction. Preserves the Screen Design Philosophy, develops verifiable requirements and modality-specific profiles; informative guidance until explicitly approved.“ Keine Releases, Tags, Branchlöschungen, Force-Pushes, Weiterleitungen auf neue Projekte oder Einstellungsänderungen in der Inhaltsmigration.

## 4. Prüfung und Grenzen

Prüfung gilt für fixierten Quellbaum und Kandidaten, nicht Produktzertifizierung oder unabhängige Freigabe. Der Review-PR nennt tatsächlichen resultierenden Remote-Commit und Prüfbericht; ein Kandidat kann seine eigene endgültige Commit-ID nicht enthalten.

- Quellstand an fixierter main-Revision geladen: **137/137 Blobs** gegen individuelle Git-SHA-1-Hashes und rekonstruierten Baum-SHA `ac6b900b2378edcc2f96ed35c00494f964070c9a` geprüft. 46 ursprüngliche englisch-deutsche Paare. Keine Originaldatei entfernt.
- Kandidat erhält alle 74 ursprünglichen offenen Aufgabenzeilen und genau einmalige Primärzuordnungen; 13 Grundsatzzeilen, 32 ursprüngliche Quellen-IDs, 32 ursprüngliche Entscheidungen, 9 H-C-Hypothesen, 5 Musterkandidaten, 15 TR-IDs und sieben G10-Gates. Originalwortlaut der Foundation nach Entfernen der datierten Einordnung byteidentisch. Archiv/Fortsetzungsprompts/Ethik/Architektur, ursprüngliche Beispiele, Prüfscripte, Lizenz und Workflow byteidentisch.
- Technische Ausgangsbasis: 119/119 benannte Nicht-Browser-Prüfungen lokal vor Migration bestanden; früherer gehosteter 23/23-Scriptlauf bleibt historisch. Diese Migration fügt eine Strukturprüfung für SHIS-Kandidatenkennungen, zweisprachige Rückverweise und Status hinzu. Browser-Neulauf lokal nicht verfügbar (Playwright vorhanden, Chromium-Programm fehlt); keine Browser-, nativen PIMS-, tatsächlichen Hilfsmittel- oder Teilnehmerergebnisse behauptet. Bisheriges Prototypverhalten unverändert.
- Kandidat: **144 Dateien** (137 ursprüngliche, 101 davon byteidentisch, 36 aktualisiert, 7 neu: drei vollständige Sprachpaare und ein Prüfscript); **0 Löschungen**. 49 Markdown-Sprachpaare, relative Pfade und approximierte GitHub-Überschriftenanker ohne fehlendes Ziel; Original-IDs, Aufgaben-/Grundsatzwortlaut, Primärzuordnungen und alte GitHub-Link-Suffixe erhalten. Alle 24 Prüfscripte syntaktisch gültig; 9 Nicht-Browser-Scripte mit **124/124** benannten Prüfungen bestanden (119 bisherige + 5 neue).
- Separaten PR #20 lokal aus identischer Basis rekonstruiert: Remote- und lokaler Baum `c12d8fcff1466c1622fae89031ae891a7a9055a6` stimmen überein. Erster Drei-Wege-Probelauf zeigte Konflikte in beiden Transferprüflisten (Nachtrag an gleicher Stelle). Historische Schlusszeilen bewusst erhalten und SHIS-Einordnung weiter oben eingefügt. Erneuter Merge-Probelauf konfliktfrei, 18/18 PR-Dateiänderungen erhalten (alle nichtleeren Ergänzungszeilen und vier neue Dateien bytegenau), 124/124 Prüfungen auch im kombinierten lokalen Stand bestanden. Kein Remote-Branch verändert und PR #20 nicht gemergt.
- Kandidat und Prüfer dürfen aus bestandener Strukturprüfung keinen Nachweis hochwertiger Oberfläche oder Produktsicherheit ableiten. Sammelzeilen der Vorlage bleiben Kandidaten-Prüfhilfen; neuer Rahmen schlägt explizite Teilprüfungen und Evidenztrennung vor, gestützt auf noch offene kritische PIMS-Prüfung.

## 5. Nächste Entscheidungen

1. Zweisprachigen Inhaltsübergang und genaue Reichweite von D-33 prüfen; Inhalts-PR erst nach Review mergen.
2. PR #20 separat prüfen und minimale autorisierte PIMS-Korrekturen und tatsächliche Plattform-/Hilfsmittelprüfgrenzen entscheiden. Kein neuer RM, um fehlende Evidenz zu umgehen.
3. Jeden SHIS-R-Kandidaten auf Umfang, Strenge, Prüflast, Widersprüche, realistische Tests und Rückverfolgung prüfen; Desktop-/Web-Kandidatenprofil wählen und abgegrenzten Review ohne neue Pflicht durchführen.
4. Erst nach ausdrücklicher Inhaberabnahme des exakten normativen Inhalts, der Übergangsregeln und Zuständigkeiten Integration mit Development Standard, RDS und Quality Gates erwägen. G10-01–G10-07 und produktspezifische Release-Gates bleiben getrennt; 1.0, Übernahme und externe Konformität werden nicht behauptet.
