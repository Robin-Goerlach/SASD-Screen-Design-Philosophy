# SASD Screen Design Philosophy

> **Einordnung seit 26.12.2026:** Diese Foundation 0.1 ist der philosophische Kern des [SASD Human Interface Standard (SHIS)](STANDARD.de.md). Der historische Name, die visuelle Abgrenzung und alle 13 Grundsätze bleiben erhalten; die neue Projektidentität oder vorgesehene größere Reichweite ändert keine Aussage dieser Fassung und aktiviert keine Pflicht. Siehe [Übergangsentscheidung](decisions/SHIS-TRANSITION-2026-12-26.de.md).

## Version 0.1 – Philosophical Foundation

| Merkmal | Stand |
| --- | --- |
| Version | 0.1 – Arbeitsfassung |
| Datum | 2026-12-16 |
| Status | Eigenständige, praktisch nutzbare Diskussionsgrundlage; kein verbindlicher Standard |
| Geltungsbereich | Visuelle Mensch-Maschine-Schnittstellen, insbesondere Desktop- und Webanwendungen |
| Begleitdokument | [Forschungs- und Entwicklungsbacklog](TODO.de.md) |

## 1. Leitmotiv und Zielsetzung

> **Wir wollen die Komplexität beherrschbar machen, nicht die Leistungsfähigkeit reduzieren.**
>
> *We aim to make complexity manageable, not to reduce capability.*

Die SASD Screen Design Philosophy beschäftigt sich mit der Frage, wie leistungsfähige Software für Menschen schnell erlernbar, sicher beherrschbar und langfristig effizient nutzbar wird. Im Mittelpunkt stehen Softwareergonomie und Usability, insbesondere die visuelle, kognitive, körperliche und emotionale Belastung bei der Interaktion mit Software.

Die Oberfläche soll die Aufmerksamkeit des Anwenders auf seine fachliche Aufgabe lenken, anstatt sie durch vermeidbare Bedienprobleme zu beanspruchen. Das gilt auch bei Zeitdruck, Unterbrechungen, wachsendem Informationsbestand, unterschiedlichen Fähigkeiten und wechselnden Arbeitsumgebungen.

Nicht jede fachliche Komplexität ist vermeidbar. Die Philosophie richtet sich gegen unnötige Interaktionskomplexität und gegen die unkontrollierte Weitergabe technischer oder fachlicher Komplexität an den Anwender.

## 2. Abgrenzung und Stellung innerhalb der SASD

Die Screen Design Philosophy wird eigenständig entwickelt. Sie ist weder Corporate Identity noch Corporate Design, keine reine Stilrichtlinie und keine bloße Optimierung von Mausklicks oder Mauswegen. Visuelle Gestaltung ist ein Mittel zum Zweck, kein Selbstzweck.

Sie verbindet Ergonomie, Usability, Mensch-Computer-Interaktion, Informations- und Interaktionsarchitektur sowie die technische Architektur der Präsentationsschicht. Erkenntnisse können in den SASD Development Standard, das SASD UI Toolkit und konkrete Anwendungen einfließen. Ob daraus ein verbindlicher eigener Standard oder ein Profil des Development Standard entsteht, bleibt offen.

Version 0.1 begründet keine pauschale Umbaupflicht. Erkannte Schwächen dürfen gezielt behoben werden; passende Entwicklungszyklen sollen Gelegenheit zur Verbesserung bieten. Konkrete Produktentscheidungen bleiben in den jeweiligen Produktprojekten.

## 3. Philosophische Grundsätze

Die folgenden Leitsätze bündeln den bisherigen Diskussionsstand. Sie dienen als Orientierung und werden anhand praktischer Erfahrungen und Forschung weiterentwickelt. Ihre technische Operationalisierung ist noch nicht abgeschlossen.

| ID | Grundsatz | Aussage |
| --- | --- | --- |
| SDP-P01 | Beherrschbarkeit | Wir wollen die Komplexität beherrschbar machen, nicht die Leistungsfähigkeit reduzieren. |
| SDP-P02 | Benutzerzentrierung | Software sollte dem Denken, den Zielen und der Arbeitsweise des jeweiligen Benutzers folgen. |
| SDP-P03 | Orientierung und Handlungsführung | Der Anwender soll jederzeit mit möglichst geringem geistigem Aufwand erkennen können, wo er sich befindet, woran er arbeitet, in welchem Zustand sich seine Arbeit befindet und wie es weitergeht – welche sinnvollen nächsten Schritte verfügbar sind und wie er sie erreicht. |
| SDP-P04 | Geistige Entlastung | Die Benutzeroberfläche soll möglichst wenig von der geistigen Leistungsfähigkeit beanspruchen, die der Anwender für seine eigentliche Aufgabe benötigt. |
| SDP-P05 | Bedarfsgerechte Sichtbarkeit | Vollständige Verfügbarkeit bedeutet nicht vollständige Sichtbarkeit. |
| SDP-P06 | Skalierbarkeit | Leistungsfähigkeit und Informationsbestand dürfen wachsen, ohne dass die wahrgenommene Komplexität im gleichen Maße wächst. |
| SDP-P07 | Arbeitsweise und Architektur | Die Architektur soll die Arbeitsweise des Anwenders unterstützen. Die Arbeitsweise des Anwenders soll nicht durch die Architektur der Anwendung vorgegeben werden. |
| SDP-P08 | Kontinuität | Eine gute Benutzeroberfläche unterstützt das Arbeiten und das Wiederaufnehmen der Arbeit. |
| SDP-P09 | Anpassbarkeit | Die Anwendung soll sich unterschiedlichen Bedürfnissen anpassen können, ohne ihre Vorhersehbarkeit und Verlässlichkeit zu verlieren. |
| SDP-P10 | Menschliche Kontrolle | Die Software darf den Anwender bei der Gestaltung seiner Arbeitsumgebung unterstützen, ihm aber nicht die Kontrolle darüber entziehen. |
| SDP-P11 | Wissenschaftliche Überprüfbarkeit | Gestaltungsentscheidungen sollen, soweit sinnvoll und möglich, anhand nachvollziehbarer Beobachtungen und wissenschaftlicher Untersuchungen überprüft werden können. |
| SDP-P12 | Unterstützende Interaktion | Die Oberfläche soll Fehler vermeiden helfen und Sicherheit vermitteln, ohne unnötigen Druck aufzubauen. |
| SDP-P13 | Anpassung bei Beständigkeit | Adaptive Oberflächen sollen sich an Anwender und Arbeitsumgebung anpassen, ohne vertraute Orientierungspunkte und Bedienmuster unnötig zu verändern. |

### Querschnittshypothese: Komplexitätsverlagerung

Eine visuell ruhigere Oberfläche ist nicht notwendigerweise leichter zu bedienen. Weniger sichtbare Komponenten können mehr Suchaufwand, Navigation, Fensterwechsel oder Konfiguration verursachen. Entscheidend ist die gesamte vermeidbare Belastung bei der fachlichen Aufgabe. Diese Hypothese soll praktisch überprüft werden.

### Querschnittsziel: Nutzerakzeptanz

Eine technisch interessante Gestaltung ist nur dann wertvoll, wenn sie den Anwendern tatsächlich hilft und von ihnen angenommen wird. Akzeptanz ist neben Effektivität, Effizienz, Fehlervermeidung und Zugänglichkeit ein eigener Untersuchungsgegenstand. Sie ist weder mit Gewöhnung noch mit messbarer Geschwindigkeit gleichzusetzen. Auch eine beliebte Lösung kann Nachteile haben.

## 4. Erste praktische Orientierungshilfen

Die folgenden Muster sind Empfehlungen für die gegenwärtige Entwicklung, keine verbindlichen Komponentenanforderungen.

| Thema | Ausgangspunkt | Kritische Gegenfrage |
| --- | --- | --- |
| Dashboard | Einstieg, Überblick, Handlungsbedarf und Weiterleitung | Zeigt es mehr als für die Orientierung nötig? |
| Navigation | Klarer fachlicher Kontext, gegebenenfalls Breadcrumbs auch auf dem Desktop, sichtbare nächste Schritte | Sind Struktur, Verlauf und Prozessfortschritt unterscheidbar? |
| Komponentenreduktion | Details bei Bedarf durch Expander, Akkordeon, Panel, Registerkarte oder separates Fenster | Entsteht zusätzlicher Suchaufwand? Bleiben Fehler und wichtige Zustände erkennbar? |
| Informationsmenge | Suche, Filter, Favoriten, zuletzt genutzte Inhalte, Archivierung, wenn fachlich sinnvoll | Ist sichtbar, dass nur ein Ausschnitt angezeigt wird? |
| Expertenansichten | Bei Bedarf mehrere, auch aufgabenspezifische Darstellungstiefen | Bleiben Navigation, Sicherheit und Zugang zu Funktionen erhalten? |
| Fensterarchitektur | Single Window, Tabs, Dialoge oder mehrere Fenster nach fachlichem Bedarf | Unterstützt die Struktur parallele Arbeit oder erzeugt sie Fensterchaos? |
| Eingaben | Verständliche Pflichtfeldkennzeichnung, prägnante Hinweise, angemessen getimte Validierung und nachvollziehbare Vorschlagswerte | Werden Nutzer vorzeitig mit Fehlern konfrontiert oder Vorschläge mit bestätigten Daten verwechselt? |
| Bedienwege | Sichtbare Befehle, passende Tooltips und konsistente Tastaturkürzel | Sind wichtige Informationen auch ohne Maus erreichbar? |
| Kontinuität | Sichtbare Speicherzustände und bei Bedarf Wiederherstellung des Arbeitskontextes | Kann der Anwender nach einer Unterbrechung sicher weiterarbeiten? |

Fachkompetenz und Bedienkompetenz sind unterschiedliche Eigenschaften. Es gibt nicht den einen Anwender. Bedürfnisse ändern sich auch bei derselben Person je nach Aufgabe, Erfahrung, Belastung, Einschränkungen und Umgebung. Die Standardoberfläche soll ohne eigene Konfigurationsarbeit bereits gut benutzbar sein.

## 5. Anpassbarkeit und visuelle Umgebung

Anpassungen an Tageszeit, Wetter, tatsächliche Beleuchtung, Kontrast, Farben und individuelle visuelle Bedürfnisse sind ein Forschungs- und Gestaltungsthema. Das Ziel ist bessere Nutzbarkeit, nicht die technische Demonstration von Adaptivität.

Wenn solche Funktionen angeboten werden, sollen Anwender sie insgesamt und einzeln aktivieren, deaktivieren und konfigurieren können. Manuelle Präferenzen haben Vorrang. Ein statisches, zugängliches Farbschema und eine Rücksetzmöglichkeit bleiben verfügbar. Betriebssystemseitige Barrierefreiheitseinstellungen sind zu berücksichtigen. Informationen dürfen nicht ausschließlich durch Farbe vermittelt werden. Individuelle Anforderungen können weit über Rot-Grün-Sehschwächen hinausgehen.

Tatsächliche Raumbeleuchtung und lokale Wetterdaten sind unterschiedliche Informationsquellen. Automatische Änderungen sollen nachvollziehbar sein, nicht flackern oder überraschen und die Orientierung nicht beeinträchtigen. Eine Webcam-basierte Lichtmessung ist lediglich eine zu untersuchende Option. Sie ist kein Bestandteil der für Version 0.1 notwendigen Implementierung.

Selbstlernende Oberflächen, adaptive Hervorhebung und automatisierte Optimierung von Arbeitsbereichen werden als eigene Forschungsgebiete behandelt. Eine Änderung von Zugriffsrechten durch Darstellungsmodi ist ausgeschlossen. Seltene Nutzung allein rechtfertigt nicht das Verbergen einer wichtigen Funktion.

## 6. Architekturfolgen

Die Art der visuellen Interaktion kann Anforderungen an die Präsentationsarchitektur erzeugen: unabhängige Arbeitskontexte, Navigation, Fensterlebenszyklen, Bearbeitungszustände, Synchronisation, Konfliktbehandlung, Sitzungswiederherstellung und Darstellungspräferenzen.

Fachliche Anwendungsfälle sollen möglichst nicht von einer konkreten Fensteranordnung abhängig sein. Die fachliche Datenintegrität und Berechtigungen bleiben unabhängig von der Darstellung. Umfang und Aufbau der Präsentationsarchitektur sollen aber zum jeweiligen Produkt passen; kleine Werkzeuge benötigen keine allgemeine Workspace-Plattform auf Vorrat.

## 7. Iterative Weiterentwicklung und wissenschaftliche Fundierung

Wir beginnen mit nutzbaren Grundsätzen, wenden sie an, beobachten ihre Wirkung, hinterfragen sie anhand externer und eigener Erkenntnisse und verbessern sie. Die Entwicklung erfolgt abschnittsweise, nicht erst nach vollständiger Grundlagenforschung.

ISO-Normen, wissenschaftliche Primärstudien, systematische Übersichten, praktische Erfahrungen und eigene Experimente ergänzen einander. Das Alter einer Quelle ist kein ausreichendes Qualitätskriterium. Studien werden hinsichtlich Methode, Stichprobe, Messunsicherheit und Übertragbarkeit beurteilt. Normative Anforderungen, empirische Ergebnisse, SASD-Ableitungen und ungetestete Hypothesen bleiben unterscheidbar.

Erste eigene Forschungsinstrumente (Eye-Tracking, visuelle Umgebungsmessung) sowie adaptive Oberflächen erhalten gesonderte Arbeitsstränge. Eine Wissensverwaltung für Quellen, Erkenntnisse, Entscheidungen und Experimente wird zu gegebener Zeit geprüft. Bis dahin reichen nachvollziehbare Markdown-Dokumente.

## 8. Forschungsethik und Datenschutz

> Wir untersuchen die Qualität der Benutzeroberfläche, nicht die Qualität des Benutzers.

Für Messungen an Personen gelten bereits vor Fertigstellung des SASD Ethics Standard vorläufige Leitplanken: freiwillige, informierte, widerrufbare Teilnahme; erkennbare Messaktivität; zweckgebundene und möglichst lokale Verarbeitung; Datenminimierung; Löschbarkeit; keine verdeckte Überwachung oder personenbezogene Leistungsbewertung. Lichtmessung und Eye-Tracking sind getrennte Zwecke und bedürfen getrennter Freigaben. Der Status des künftigen Ethics Standard ersetzt keine eigene Prüfung.

Derzeit besteht keine unabhängige externe Kontrolle der Forschung. Dokumentierte Selbstprüfungen, nachvollziehbare Entscheidungen und gegebenenfalls externe fachliche Rückmeldungen können Risiken reduzieren. Sie ersetzen keine unabhängige Prüfung und belegen keine rechtliche Konformität. Bei nicht vertretbaren oder ungeklärten Risiken wird ein Versuch nicht begonnen bzw. abgebrochen. Siehe [vorläufige Forschungsleitlinien](ethics/RESEARCH-ETHICS.de.md).

## 9. Kleiner Screen Design Review für den Alltag

Bei einer neuen oder wesentlich geänderten Oberfläche sollen als freiwillige Arbeitsroutine zunächst sieben Fragen betrachtet werden:

1. Welche Aufgabe möchte der Anwender hier tatsächlich erledigen?
2. Sind Ort, Objekt, Zustand und nächste sinnvolle Schritte erkennbar?
3. Welche Informationen und Bedienelemente sind dafür unmittelbar notwendig?
4. Sind weitere Funktionen auffindbar, ohne die sichtbare Oberfläche zu überfrachten?
5. Wird Belastung tatsächlich reduziert oder nur in Navigation, Konfiguration und Fensterwechsel verlagert?
6. Bleiben Zugänglichkeit, Fehlervermeidung und menschliche Kontrolle erhalten?
7. Welche Beobachtung oder welcher kleine Test könnte zeigen, dass die Gestaltung besser funktioniert und angenommen wird?

## 10. Status und nächste Schritte

Version 0.1 ist als Arbeitsgrundlage für unmittelbare Nutzung gedacht. Die vorläufigen Muster sind noch nicht als universell wirksam validiert. Eine vollständige Normenauswertung, Literaturreview, experimentelle Validierung und unabhängige Ethikprüfung liegen nicht vor. Die offenen Fragen werden im [Backlog](TODO.de.md) geführt. Aus diesem Dokument folgt kein Zwang zur Implementierung eines bestimmten Bedienelements, einer Webcam-Funktion oder eines selbstlernenden Systems.


## 11. Weiterführende Arbeitsdokumente

Die [Guidelines](guidelines/SCREEN-DESIGN.de.md) konkretisieren die Philosophie als vorläufige Empfehlungen. Die [Entscheidungsübersicht](decisions/FOUNDATION-DECISIONS.de.md) trennt gemeinsame Ausrichtung, Vorschläge und offene Entscheidungen. Die [Forschungsübersicht](research/RESEARCH-AGENDA.de.md) und der [Review](templates/SCREEN-DESIGN-REVIEW.de.md) dienen der praktischen und wissenschaftlichen Weiterentwicklung.
