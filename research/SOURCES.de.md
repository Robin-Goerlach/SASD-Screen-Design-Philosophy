# Quellenregister – Startpunkte der Recherche

Stand 0.1. Die folgenden Quellen wurden in der Diskussion als Rechercheansätze genannt. Sie wurden für diese Dokumentationsfassung nicht vollständig im Original ausgewertet; URLs, bibliografische Angaben und genaue Aussagen sind vor Übernahme in eine belastbare Empfehlung zu prüfen. Es werden keine Studienbefunde als unabhängig validiert dargestellt. Die früher erwähnten Studienzahlen und Titel zu Eye-Tracking werden im [Subprojekt](../subprojects/EYE-TRACKING.de.md) als unbestätigte Recherchehinweise geführt.

| ID | Quelle | Art / beabsichtigte Verwendung |
|---|---|---|
| SRC-001 | [ISO 9241-11:2018](https://www.iso.org/standard/63500.html) | Usability und Nutzungskontext; Volltextzugang prüfen |
| SRC-002 | [ISO 9241-110:2020](https://www.iso.org/standard/75258.html) | Interaktionsprinzipien; Volltextzugang prüfen |
| SRC-003 | [ISO 9241-115:2024, offizieller Katalog](https://www.iso.org/standard/80773.html) | Öffentlichen Anwendungsbereich für Interaktions-, Oberflächen- und Navigationsgestaltung am 18.12.2026 geprüft. Volltext für diese Iteration nicht geprüft. |
| SRC-004 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Zugänglichkeit von Webinhalten; Übertragbarkeit auf Desktop untersuchen |
| SRC-005 | [NN/g Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Praktische Gestaltungsheuristiken |
| SRC-006 | [NN/g Usability Heuristics for Complex Applications](https://www.nngroup.com/articles/usability-heuristics-complex-applications/) | Komplexe Anwendungen |
| SRC-007 | [Windows Navigation Basics](https://learn.microsoft.com/windows/apps/design/basics/navigation-basics) | Breadcrumbs und Navigation |
| SRC-008 | [Windows Commanding Basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics) | Befehlsoberflächen |
| SRC-009 | [Task interruption – Recherchehinweis](https://escholarship.org/uc/item/18b4r661) | Unterbrechungen und Wiederaufnahme; genaue Zuordnung prüfen |
| SRC-010 | [Gajos et al., Predictability and Accuracy](https://www.eecs.harvard.edu/~kgajos/papers/2008/gajos08predictability.shtml) | Adaptive GUI, Vorhersehbarkeit |
| SRC-011 | [Findlater/Gajos – Adaptive GUI](https://www.eecs.harvard.edu/~kgajos/papers/2009/findlater09design.shtml) | Gestaltung und Bewertung adaptiver Oberflächen |
| SRC-012 | [Microsoft Human-AI Interaction Guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) | Kontrollierbare Anpassungen |
| SRC-013 | [WPF Expander](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/controls/expander) | Technische Verfügbarkeit |
| SRC-014 | [WinUI Expander](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander) | Technische Verfügbarkeit |
| SRC-015 | [Windows Camera Privacy](https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy) | Kameraberechtigungen |
| SRC-016 | [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) / [W3C Media Capture](https://www.w3.org/TR/mediacapture-streams/) | Browser-Kamerazugriff und Grenzen |
| SRC-017 | [Microsoft Ambient Light Sensors](https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/ambient-light-sensors) | Alternative zur Kamera |
| SRC-018 | [PubMed 28166901](https://pubmed.ncbi.nlm.nih.gov/28166901/) | Recherchehinweis zu Schrift, Polarität und Beleuchtung; genaue Aussage prüfen |
| SRC-019 | [PubMed 37821751](https://pubmed.ncbi.nlm.nih.gov/37821751/) | Webcam-Eye-Tracking; Studie und Messwerte prüfen |
| SRC-020 | [Springer DOI 10.1007/s10209-023-01083-x](https://doi.org/10.1007/s10209-023-01083-x) | Recherchehinweis zu Eye-Tracking und Usability; genaue Zuordnung prüfen |
| SRC-021 | [NN/g Hostile Error Messages](https://www.nngroup.com/articles/hostile-error-messages/) | Unterstützende Fehlermeldungen |
| SRC-022 | [JMIR 2024/1/e58088](https://www.jmir.org/2024/1/e58088) | Recherchehinweis zu Informationsvisualisierung; Relevanz prüfen |

## Geprüfte Quellen für die vorgeschlagene Iteration 0.2

Die ursprünglichen Rechercheansätze stehen oben, ergänzt um den Prüfstand zu SRC-003. Die folgende Übersicht hält fest, welche Texte am 18.12.2026 geprüft wurden und was sich für die aktuelle Arbeit daraus ableiten lässt.

| ID | Quelle und Typ | Befund, Grenzen und Relevanz |
|---|---|---|
| SRC-023 | [W3C WAI, Breadcrumb-Muster](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) · Umsetzungshilfe für das Web | Beschreibt Links zu übergeordneten Ebenen, einen benannten Navigationsbereich und die zugängliche Kennzeichnung der aktuellen Seite. Hilft bei der barrierefreien Umsetzung im Web. Ob Breadcrumbs einen Desktop-Arbeitsablauf erleichtern, untersucht die Anleitung nicht. |
| SRC-024 | [W3C WAI, Akkordeon-Muster](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) · Umsetzungshilfe für das Web | Beschreibt zugängliche Bedienelemente, Aufklappzustand und Tastaturbedienung. Native Anwendungen brauchen gleichwertiges Verhalten im Toolkit und einen Test auf der jeweiligen Plattform. Die Anleitung liefert keinen Nachweis für Verbreitung oder ergonomischen Nutzen. |
| SRC-025 | [Altmann und Trafton (2004), *Task Interruption: Resumption Lag and the Role of Cues*](https://www.interruptions.net/literature/Altmann-CogSci04.pdf) · Konferenzstudie, Volltext | Vier Experimente mit 96 Studierenden in einer simulierten Ressourcenaufgabe. Nach einer Unterbrechung setzte die Arbeit langsamer ein als zwischen ununterbrochenen Aktionen. Bei acht Sekunden Vorwarnung zeigte die Verfügbarkeit von Hinweisen in diesem Aufbau einen statistisch belastbaren Unterschied, während die gemeinsame Auswertung uneindeutig blieb. Das motiviert eine eigene Messung der Wiederaufnahme. Aufgabe und Variation erlauben keine Effektschätzung für Breadcrumbs, wiederhergestellte Entwürfe oder Desktop-Expander. |
| SRC-026 | [Falcone, Feuer und Wang (2024), *Mobile Survey Design Research — Experiment 27: Breadcrumb Trail*](https://www2.census.gov/library/working-papers/2024/adrm/cbsm/rsm2024-01.pdf) · Arbeitspapier des Census Bureau, Volltext | Randomisierter Vergleich mit 37 Erwachsenen im Alter von 60 bis 81 Jahren in einer iPhone-Umfrage. Zwei von 19 Personen mit Breadcrumb nutzten ihn. Beim Aufgabenerfolg zeigte sich kein Unterschied. Der Zeitvergleich schloss die zwei Personen aus, die den Breadcrumb nutzten. Das spricht dafür, Auffindbarkeit, Erfolg und Präferenz gesondert zu betrachten. Stichprobe und mobiler Fragebogen begrenzen die Übertragung auf Desktop-Arbeit. |

## Geprüfte Quellen für RM-06 · Formularvalidierung

| ID | Quelle | Zugriff, Methode und Befund | Grenze und Bezug |
|---|---|---|---|
| SRC-027 | [Bargas-Avila, Oberholzer, Schmutz, de Vito und Opwis (2007), *Usable error message presentation in the World Wide Web*](https://doi.org/10.1016/j.intcom.2007.01.003), Interacting with Computers 19(3), 330–341 | Abstract geprüft am 19.12.2026. Die Autoren berichten zwei Untersuchungen mit 77 und 90 Teilnehmenden. In ihren untersuchten Varianten schnitt Rückmeldung am Ende der Formulareingabe besser ab als unmittelbare Meldungen. | Volltext, genaue Auslöser, Stichprobendetails und Effektgrößen offen. Der konkrete Vergleich Feldverlassen gegen Speicherversuch im Prüfauftrag folgt daraus nicht. |
| SRC-028 | [Seckler, Heinz, Bargas-Avila, Opwis und Tuch (2014), *Designing Usable Web Forms*](https://doi.org/10.1145/2556288.2557265), CHI 2014 | [Volltext im Repositorium der Universität Basel](https://edoc.unibas.ch/server/api/core/bitstreams/a4d3ea7f-518a-4ca4-b13a-f799f6781740/content) geprüft am 19.12.2026. Kontrollierter Laborvergleich mit 65 erfahrenen Internetnutzern in getrennten Gruppen (32 Original, 33 verbessert) und drei Zeitungs-Registrierungsformularen. Gemeinsam angewandte Regeln gingen mit kürzeren Zeiten, weniger Absendeversuchen und höherer Zufriedenheit einher. | Die Studie prüfte ein Paket von Gestaltungsregeln im Labor. Einzelwirkungen des Validierungszeitpunkts und die Übertragbarkeit auf Desktop-Prüfaufträge sind offen. |

## Interne Bezugspunkte (keine wissenschaftlichen Belege)

- [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard), [UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit), [PIMS](https://github.com/Robin-Goerlach/SASD-PIMS), [Workbench](https://github.com/Robin-Goerlach/SASD-Workbench), [Notes](https://github.com/Robin-Goerlach/SASD-Notes), [Personal Desktop Dashboard](https://github.com/Robin-Goerlach/SASD-PersonalDesktopDashboard), [Health Research Notebook](https://github.com/Robin-Goerlach/SASD-Health-Research-Notebook), [Finance Control](https://github.com/Robin-Goerlach/SASD-Finance-Control), [Mail Workbench](https://github.com/Robin-Goerlach/SASD-Mail-Workbench), [SASD Ethics Standard](https://github.com/Robin-Goerlach/SASD-Ethics-Standard-SES).
- Konzepte in README-Dateien sind teilweise Entwürfe, keine validierten UI-Befunde. Eine vollständige visuelle Prüfung sämtlicher Projekte und Webseiten ist offen.

Für systematische Auswertung je Quelle ein eigenes Blatt nach [Literaturvorlage](../templates/LITERATURE.de.md) anlegen; nicht allein aus einer URL oder einem Abstract universelle Gestaltungsregeln ableiten.

## Für RM-08 geprüfte Volltexte

Die [Evidenztabelle zu RM-08](../guidelines/ADAPTIVE-WORKSPACES.de.md#3-befunde-aus-getrennten-forschungssträngen) dokumentiert die am 22.12.2026 geprüften Primärquellen einschließlich der vollständigen Autorenfassung zu SRC-010 sowie Übertragungsgrenzen für AUI, VIS und URT.

### RM-10 — stabile Registrierung bereits geprüfter RM-08-Quellen

Die folgenden IDs bezeichnen vier der fünf bereits am 22.12.2026 in der verlinkten RM-08-Tabelle ausgewerteten Volltexte. Die fünfte Quelle ist SRC-010. Für diese Registrierung wurden die Originalpublikationen nicht neu gelesen; Methode, Stichprobe, Befunde und Grenzen sind die zuvor dokumentierte Bewertung, keine neu verifizierten Ergebnisse.

| ID | Quelle und vorheriger Zugriff | Geltungsbereich und Grenze |
|---|---|---|
| SRC-029 | [Findlater und McGrenere, CHI 2004](https://www.cs.ubc.ca/labs/edapt/papers/findlater2004.pdf), Volltext zuvor geprüft | Geteilte Menüs, 27 ausgewertete Teilnehmende, festes Menü im Aufbau schneller als adaptives; Mehrheit bevorzugte manuelle Konfiguration. Aktuelle assistive Arbeitsabläufe und einzelner Vorschlag nicht untersucht. |
| SRC-030 | [Findlater und McGrenere, CHI 2008](https://www.cs.ubc.ca/~joanna/papers/CHI2008_Findlater.pdf), Volltext zuvor geprüft | 36 Personen, Desktop-/PDA-Anzeigen und feste Kontrollvariante; höhere adaptive Genauigkeit half besonders bei kleiner Anzeige, Überblick über alle Einträge nahm ab. Geteilte Menüs und vorgegebene Genauigkeit begrenzen Übertragbarkeit. |
| SRC-031 | [Smartphones as a Light Measurement Tool, 2017](https://www.mdpi.com/2076-3417/7/6/616), Volltext zuvor geprüft | Drei Smartphones und Referenzmessgerät; Sensor und Kalibrierung beeinflussten Fehler. Keine Übertragung der Kalibrierung auf beliebige Webcams oder Arbeitsplätze. |
| SRC-032 | [Slim et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11627531/), Volltext zuvor geprüft | Fünf Blickaufgaben; 20 von 32 Laborpersonen für sämtliche Methoden auswertbar. Begrenzte Empfindlichkeit von WebGazer für kurze/subtile Effekte; kein Nachweis zur Suchklassifikation auf Bedienelementebene. |

RES-002 und RES-003 offen halten: Vollständige bibliographische Einträge, unabhängige Quellenprüfung, Zugriff auf normative Volltexte und Transferbewertung sind nicht allein durch Vergabe der Kennungen belegt.
