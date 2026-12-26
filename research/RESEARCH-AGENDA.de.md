# Forschungsagenda und Wissensverwaltung


**SHIS-Übergang 26.12.2026:** Die nachfolgenden Forschungsstränge bleiben vollständig bestehen. Die geplante Erweiterung auf andere Interaktionsformen wird im [Standardrahmen](../STANDARD.de.md) als Profil- und Evidenzaufgabe abgegrenzt; keine bestehende visuelle Evidenz gilt dadurch als Nachweis für CLI, TUI, Sprache, Touch oder KI-Interaktion.

Stand 0.1 · Begleitforschung, nicht Voraussetzung für den produktiven Einsatz der Foundation.

## Wissenschaftliche Arbeitsweise

Normen geben eine stabile Grundlage, können aber neuere Entwicklungen verzögert abbilden. Wissenschaftliche Primärstudien, systematische Reviews, ältere robuste Befunde, praktische Erfahrung und eigene Untersuchungen ergänzen einander. Nicht alle publizierten Ergebnisse sind auf professionelle Desktop- oder Webanwendungen übertragbar. Methodik, Stichprobe, Aufgaben, Vergleichsgruppen, Messverfahren, Fehlergrenzen, Reproduzierbarkeit und Interessenkonflikte kritisch prüfen. Preprints, technische Dokumentation, Expertenempfehlungen, Normanforderungen und empirische Befunde nicht vermischen.

Belege und eigene Interpretationen getrennt dokumentieren. Behauptungen als Hypothese kennzeichnen, bis ausreichend Evidenz vorliegt. Zugriff auf Normvolltexte, Lizenzbedingungen und etwaige fehlende Quellen transparent angeben. Nicht auf eine perfekte Literaturauswertung in mehreren Jahren warten.

## Forschungsbereiche

| Bereich | Leitfrage | Arbeitsdokument |
|---|---|---|
| Softwareergonomie/HCI/Usability | Welche vermeidbare Belastung entsteht bei realen Aufgaben? | [Komplexität und Akzeptanz](COMPLEXITY-AND-ACCEPTANCE.de.md) |
| Orientierung, Navigation, Unterbrechungen | Wie wird der Arbeitskontext mit wenig Aufwand erkennbar und wiederaufnehmbar? | [Guidelines](../guidelines/SCREEN-DESIGN.de.md) |
| Informationelle und funktionale Skalierung | Wie bleiben Funktionen und Daten bei Wachstum zugänglich? | Guidelines, Backlog |
| Komponentenreduktion und Akzeptanz | Wann lohnt sich die Verlagerung sichtbarer Komponenten? | Komplexität und Akzeptanz |
| Eingabeergonomie und alternative Bedienwege | Wann helfen Validation, Tooltips, Vorschläge und Tastatur? | Guidelines, SDP-020–023 |
| Präsentationsarchitektur | Wie unterstützen technische Strukturen die Arbeitsweise? | [Architektur](../architecture/PRESENTATION-ARCHITECTURE.de.md) |
| Eye-Tracking | Wie gut lassen sich visuelle Interaktionen messen und interpretieren? | [Eye-Tracking](../subprojects/EYE-TRACKING.de.md) |
| Farblehre und visuelle Umgebung | Was lässt sich über Beleuchtung, Leuchtdichte und Kontrast messen? | [Visuelle Umgebung](../subprojects/VISUAL-ENVIRONMENT.de.md) |
| Adaptive/Self-learning UI | Wie kann Anpassung bei stabilen Orientierungspunkten gelingen? | [Adaptive Interfaces](../subprojects/ADAPTIVE-INTERFACES.de.md) |
| Datenschutz, Ethik, Accessibility | Welche Grenzen und Bedürfnisse müssen alle Untersuchungen berücksichtigen? | [Ethik](../ethics/RESEARCH-ETHICS.de.md), alle Bereiche |

Adaptive und selbstlernende Schnittstellen sind für das Science in SASD und möglicherweise die spätere Produktdifferenzierung interessant. Marketingaussagen müssen tatsächlichen, nachgewiesenen Nutzen widerspiegeln; keine Forschungsabsicht als Erfolg vermarkten.

## Iterationen

Jetzt: Foundation, unmittelbar verwendbarer Review, erste Guidelines. Nächste überschaubare Vertiefung: Orientierung, Navigation und Komponentenreduktion; einen geeigneten Produktzyklus für praktische Beobachtungen wählen. Danach weitere Guidelines und einfache Vergleiche; Architektur und Forschungsergebnisse parallel rückführen. Frühere Vorschläge für 0.2 (Guidelines), 0.3 (Review), 0.4 (Vergleichsuntersuchungen) und spätere Vertiefungen sind keine fixierten Versionsgrenzen. Die früher diskutierte Abfolge bis 1.0 (Architektur, Research Foundation, Validierung, konfigurierbare Workspaces, adaptive UI, Konsolidierung) bleibt eine Themenfolge, nicht ein verbindlicher Plan. Wiederholte Iteration und Korrektur ausdrücklich erlaubt. Kein Pflichtumfang, keine künstlichen Zeitvorgaben.

Das [Evidenzregister zu RM-06](VALIDATION-EVIDENCE.de.md) trennt technische Nachweise und Fragen zur Gebrauchstauglichkeit. VAL-01 beschreibt einen Vergleich zum Zeitpunkt der ersten Fehlermeldung im RM-04-Formular.

## Wissensverwaltung

Zunächst Markdown mit stabilen IDs, Git-Historie, Quellenregister, Hypothesen, Versuchsprotokollen, Ergebnissen und Entscheidungen. Später bei Bedarf SASD Workbench/Research Notebook oder andere Wissensverwaltung untersuchen. Nicht vorab ein großes System entwickeln. Chatdiskussionen in getrennten Projektchats führen; sachliche Ergebnisse und offene Punkte mit IDs zurückführen. Private Chatarchive und personenbezogene Forschungsdaten nicht in öffentliche Repositories aufnehmen.

Vorgeschlagene Suchkanäle: ACM SIGCHI, CHI, IUI, UIST, TOCHI, Human Factors, Applied Ergonomics, International Journal of Human–Computer Studies, IEEE Transactions on Human-Machine Systems, Google Scholar, arXiv. Regelmäßigen HCI/Usability Research Radar erwägen; Frequenz, Umfang und Automatisierung nicht festgelegt. [Quellenregister](SOURCES.de.md) und [Literaturvorlage](../templates/LITERATURE.de.md).
