# Entscheidungsübersicht – Foundation 0.1

Stand: 2026-12-16. Diese Übersicht verdichtet die Diskussion vom 14.–16. Dezember 2026; sie ist keine wortgetreue Abschrift. Die Statusangaben unterscheiden ausdrücklich bestätigte Ausrichtung, vorläufige Arbeitsgrundlagen und noch zu prüfende Ideen. Nicht jedes zustimmend aufgenommene Beispiel ist eine verpflichtende Implementierung.

## Gemeinsame Ausrichtung

**Aktueller Namens- und Richtungsnachtrag D-33 (26.12.2026):** Der Projektinhaber hat SHIS gewählt und das Repository umbenannt. [Übergangsentscheidung](SHIS-TRANSITION-2026-12-26.de.md) und [Standardrahmen](../STANDARD.de.md) dokumentieren den Weg zum eigenständigen Standardprojekt. D-01–D-32 bleiben im ursprünglichen Wortlaut; frühere Namensoptionen sind historisch, informative/normative Grenzen, Freigaben und offene Forschung bleiben bestehen. Keine Produktänderung oder 1.0.

| ID | Entscheidung | Konsequenz |
|---|---|---|
| D-01 | Screen Design Philosophy eigenständig entwickeln | Spätere Standardisierung/Anbindung an Development Standard bleibt offen. |
| D-02 | Leitmotiv: Komplexität beherrschbar machen, nicht Leistungsfähigkeit reduzieren | Nicht Minimalismus, sondern vermeidbare Gesamtbelastung optimieren. |
| D-03 | Visuelle Mensch-Maschine-Schnittstelle, Ergonomie, Usability im Zentrum | Kein Corporate-Design-Projekt; Klicks/Mauswege sind nur Teilaspekte. |
| D-04 | Dashboards sind ausdrücklich erwünscht, wenn sie Orientierung bieten | Nicht mit vollständiger Funktionalität und Datenbeständen überladen; FRITZ!Box als Inspiration, kein zu kopierendes Design. |
| D-05 | Standard-/Expertenansichten unterstützen | Benutzerkontrolle; mehrere Ebenen und aufgabenspezifische Ausprägungen untersuchen. |
| D-06 | Software soll dem Denken, Zielen und Arbeitsweisen des Benutzers folgen | Fachkompetenz und Bedienkompetenz unterscheiden; keine uniforme Benutzerannahme. |
| D-07 | Orientierung umfasst Ort, Arbeit, Zustand und nächste Schritte | Breadcrumbs auch auf dem Desktop als Kandidat, nicht Pflicht. |
| D-08 | Architektur unterstützt Arbeitsweise | Fensterarchitektur und UI-Zustände früh berücksichtigen; keine unnötigen Plattformkomponenten. |
| D-09 | Wissenschaftliche Grundlagen systematisch auswerten, aber praktisch beginnen | Forschung parallel; ISO-Normen und aktuelle/ältere Studien kritisch einordnen. |
| D-10 | Schleifen, Akzeptanz und Komplexitätsverlagerung untersuchen | Keine Lieblingsidee gegen negative Ergebnisse durchsetzen. |
| D-11 | Konkrete UI-Schwächen beheben oder passende Produktzyklen nutzen | Keine generelle Umbaupflicht, kein künstlicher Druck. PIMS hier nur Beispiel. |
| D-12 | Umweltanpassung einzeln aktivierbar, deaktivierbar und konfigurierbar | Individuelle Bedürfnisse, manuelle Übersteuerung und Barrierefreiheit berücksichtigen. |
| D-13 | Eye-Tracking, Farblehre/Umgebungsmessung und selbstverändernde UI getrennt vertiefen | Forschungsfragen in Markdown und TODO sichern; keine Umsetzung in 0.1 erzwingen. |
| D-14 | Datenschutz und Forschungsethik vorab berücksichtigen | Keine Behauptung unabhängiger externer Kontrolle. SES später einbinden. |
| D-15 | Klein beginnen, Abschnitt für Abschnitt weiterentwickeln | Die Dokumentation soll schon jetzt Nutzen stiften. |

## Vorläufige Arbeitsgrundlagen und Vorschläge

- 13 Grundsätze P01–P13 als erste Foundation, keine normativen Anforderungen an alle Produkte.
- Stable Core – Adaptive Workspace als Arbeitshypothese: feste Orientierungspunkte und kontrolliert anpassbare Bereiche.
- Komponentenreduktion durch Akkordeons, Expander, Panels, Tabs, weitere Fenster und Kontextbefehle; tatsächlicher Vorteil und Akzeptanz offen.
- Darstellungsstufen Guided, Standard, Advanced, Expert, Diagnostic als Gedankenmodell; keine verbindliche Zahl und keine Berechtigungsstufen.
- URT (SASD Usability Research Toolkit) als möglicher Werkzeugname; Research Lab/HIL/VIR/HCIL als frühere Namensideen, nicht beschlossen.
- Kleine Reviews, A/B- oder Mehrvariantenversuche, Quellenregister und Wissensverwaltung zunächst auf Markdown-Basis.
- Englische Einführung und deutsche ausführliche Arbeitsdokumente; endgültige Sprachstrategie und eventuelle vollständige Übersetzung offen.

Vorgeschlagene Arbeitsentscheidung D-20 (RM-03). Die [Gestaltungshilfe](../guidelines/DASHBOARD-SCOPE.de.md) behandelt den Übergang von der Übersicht zur gefilterten Liste als eine fachliche Einheit. Eine Zusammenfassung und ihr Ziel verwenden dieselben sichtbaren Kriterien. Das Beispiel prüft absichtlich auch archivierte und ältere Einträge. Die Wahl der Startansicht und der Nutzen von Expertenansichten bleiben abhängig von Aufgabe, Produkt und späterer Prüfung.

D-20, Arbeitsstand. Die [sechs Schritte](../guidelines/DASHBOARD-SCOPE.de.md#technischer-probelauf--2026-12-18) bestätigten im Browserprototyp, dass Zähler und gefiltertes Ziel auch nach Archivierung oder Rückholung übereinstimmen. Ob diese Darstellung den Einstieg erleichtert, bleibt im Produktkontext zu prüfen.

Vorgeschlagene Arbeitsentscheidung D-21 (RM-03). [Aufgabenbezogene Ansichten](../guidelines/TASK-VIEWS.de.md) an konkreten Arbeitsvorgängen prüfen. Im Beispiel bleibt die Auswahl je Tab und unabhängig von Dichte, Führung und Zugriffsrechten. Entwurf, sichtbare Fehler und Rückkehr zur Standardansicht sind besonders zu prüfen. Ob die benannte Aufgabenansicht gegenüber einem integrierten Detailpanel hilft, bleibt eine offene Vergleichsfrage.

D-21, Arbeitsstand. Die fünf Fälle wurden in einem lokalen Browserprototyp technisch bestätigt. Die [Ergebnisse](../guidelines/TASK-VIEWS.de.md#technischer-probelauf--2026-12-18) stützen die Nachvollziehbarkeit der Zustandswechsel in diesem Modell. Der praktische Nutzen der benannten Ansicht und die Prüfung gesprochener Screenreader-Ansagen bleiben offen.

Vorgeschlagene Arbeitsentscheidung D-22 (RM-04). [Im Musterformular](../guidelines/INPUT-VALIDATION.de.md) beginnt die Fehlerprüfung beim Speicherversuch und aktualisiert danach bereits beanstandete Felder. Ein Vergleich mit früherer Rückmeldung ist offen.

Vorgeschlagene Arbeitsentscheidung D-23 (RM-04). [Die Eingabehilfe](../guidelines/INPUT-VALIDATION.de.md) hält Pflichtangaben beim Feld sichtbar und benennt die Herkunft eines optionalen Vorschlags. Übernehmen oder Ersetzen setzt einen ausdrücklichen Befehl voraus. Der Browserdurchlauf bestätigt den Ablauf im Musterformular. Der Nutzen in echten Arbeitsvorgängen bleibt offen.

Vorgeschlagene Arbeitsentscheidung D-24 (RM-04). [Der alternative Speichern-Befehl](../guidelines/INPUT-VALIDATION.de.md) bleibt auf das Formular beschränkt und nutzt denselben Submit-Vorgang wie die sichtbare Schaltfläche. Die Wahl der Tastenkombination ist im Prototyp geprüft. Konflikte auf Zielplattformen bleiben zu prüfen.

## Offene organisatorische Entscheidungen

Eigenständiger späterer Standard oder UI-/Interaction-Design-Profil? Welche Guidelines werden verbindlich, falls überhaupt? Wie greifen Development Standard, RDS, UI Toolkit und ein mögliches UI Design System ineinander? Welche Produkte und Testpersonen eignen sich für erste Versuche? Welche Betriebssysteme, Geräte und Messverfahren sind sinnvoll? Welche Form von externer Rückmeldung ist künftig realisierbar? Wie werden Quellen und Chats dauerhaft verwaltet? Welche Forschungswerkzeuge bzw. Repositories benötigen wir wirklich?

Vorgeschlagene Arbeitsentscheidung D-27 (RM-07). [Darstellungsdichte](../guidelines/WORKSPACE-PREFERENCES.de.md) ist eine ausdrückliche Präferenz je Arbeitsbereich mit nutzbarem Standard, Vorschau und Reset. Die technische Prüfung belegt den Ablauf. Ob die Einstellung ihren Aufwand rechtfertigt, bleibt offen.

## Abgrenzung der Dokumentation

Keine Veröffentlichung von Chatprotokollen, persönlichen Forschungsdaten, Bildaufzeichnungen oder konkreten Produktänderungen. Die Dokumentation enthält die sachlichen Erkenntnisse und offenen Fragen; ein separates vollständiges Chatarchiv wäre ein anderes Artefakt. Forschungsbehauptungen sind nicht als bewiesen zu behandeln, solange ihre Quellen und Übertragbarkeit nicht geprüft sind.

## Datierte Statusaktualisierung – 2026-12-18

Repository und zweisprachige Sprachkonvention sind nun etabliert; siehe [Repository-Initialisierung](REPOSITORY-INITIALIZATION.de.md) für D-16–D-18. Frühere Aussagen zur anfänglichen Sprachsituation bleiben als historischer Kontext erhalten. Spätere Verbindlichkeit bleibt offen.

## Vorgeschlagene Iteration 0.2 — 2026-12-18

Geprüfter Ausgangspunkt ist [main bei `3ce8db7`](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/3ce8db7ee9e3708a004e35afddead0fe7522c958) mit 23 vollständigen Sprachpaaren. Foundation 0.1 enthält bereits die Grundzüge zu Orientierung und Komponentenwahl sowie Kurzreview, Forschungsfragen und Versuchsvarianten. Der historische Fortsetzungsprompt entstand vor der Einrichtung des Repositories. Der dort vermerkte 404 und die ausstehende Übersetzung sind inzwischen überholt.

- Vorgeschlagene Arbeitsentscheidung D-19. Die [Guidelines](../guidelines/SCREEN-DESIGN.de.md) und den [Review](../templates/SCREEN-DESIGN-REVIEW.de.md) anhand konkreter Arbeitsvorgänge vertiefen. Die ursprüngliche Richtung D-07 bis D-11 deckt die Empfehlungen bereits ab. Der erste [Versuchsentwurf](../research/DESKTOP-EXPANDER-PILOT.de.md) vergleicht einen immer sichtbaren Detailbereich mit einem zunächst eingeklappten Bereich, der sich bei Bedarf öffnen lässt. Das hält Funktionalität und fachlichen Vorgang vergleichbar und lässt Aufwand für Auffinden, Wiederaufnahme und Fehlerbehebung beobachten.
- Zur Prüfung offen sind der Versuchsaufbau, die Vorschlagsgrenzen für Aufwand und Zeit, ein späterer Einsatz mit Freiwilligen und eine mögliche Freigabe als 0.2. Die Übertragbarkeit von Webmustern auf native Desktop-Anwendungen wird im jeweiligen Nutzungskontext geprüft.
- [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) ist offen. Der Desktop-Hinweis verweist auf die zweisprachige Foundation 0.1. Die [Quality Gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) scheiterten an Leerzeichen am Zeilenende in `docs/20-profiles/desktop/README.md:30`. Die [TaskHost-Referenzprüfung](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) war erfolgreich. Generator- und Prompt-Paket-Integration bleiben ein eigenes Arbeitspaket.

D-19, Arbeitsstand nach Integration: Beide Dokumentations-PRs liegen gemeinsam auf main bei [0a666a7](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/0a666a73af3dd11d23fe71a95f2c7531482c1e3d). Der [technische Probelauf](../research/DESKTOP-EXPANDER-PILOT.de.md#technischer-probelauf--2026-12-18) verwendet bewusst eine lokale HTML-Datei für einen Desktopbrowser und synthetische Fälle. Das erlaubt denselben Ablauf in A und B ohne produktspezifische Architektur. Vor einer Empfehlung aus dem Vergleich folgt ein manueller Probedurchgang mit Tastatur, schmaler Ansicht und Screenreader. Aufwandsschwellen und eine Untersuchung mit Freiwilligen bleiben zur Prüfung offen.

Vorgeschlagene Arbeitsentscheidung D-25 (RM-05). [Entwürfe](../architecture/WORK-CONTINUITY.de.md) gehören zur Bearbeitungssitzung und ihrer Ausgangsrevision. Die Darstellungsform bestimmt weder ihre Identität noch die Speicherregeln. Der Browserprototyp prüft den getrennten Abgleich und eine erneute Änderung vor dem Speichern. Die Wiederaufnahme eines gesicherten Entwurfs wurde nach Browserneustart geprüft. Zugriffskontrolle und Mehrbenutzerspeicherung bleiben Produktaufgaben.

Vorgeschlagene Arbeitsentscheidung D-26 (RM-05). [Fensterwiederherstellung](../architecture/WORK-CONTINUITY.de.md) korrigiert die Geometrie getrennt vom Arbeitszustand. Die Simulation behält gespeicherte Positionen bei und berechnet bei fehlender oder veränderter Arbeitsfläche einen sichtbaren Ersatz. Das tatsächliche Platzierungsverhalten des nativen Fensterhosts bleibt offen.

Vorgeschlagene Arbeitsentscheidung D-28 (RM-07). Der [freiwillige Schnellzugriff](../guidelines/WORKSPACE-PREFERENCES.de.md) ergänzt den Standardbefehl um einen zweiten Zugang mit derselben Wirkung. Die Auswahl gilt je Arbeitsbereich. Ob der zweite Zugang den zusätzlichen Einrichtungsaufwand rechtfertigt, bleibt unter H-C09 offen. Der Tastaturvergleich ab der Entwurfsnotiz ergab an der aktuellen Position keinen kürzeren Tab-Weg durch Anheften. Das freiwillige Muster bleibt für den Vergleich verfügbar. H-C09 bleibt für andere Ausgangspunkte und Eingabemethoden offen. Die angeheftete Schaltfläche erhält einen eigenen Namen, damit sie auch in einer Schaltflächenliste ohne Umgebungskontext erkennbar ist.

Vorgeschlagene Arbeitsentscheidung D-29 (RM-07). Das [technische Ergebnis](../guidelines/WORKSPACE-PREFERENCES.de.md#ergebnis-des-arbeitspakets-rm-07) behält Standarddichte und Standardbefehl als Ausgangspunkt bei. Kompakte Dichte bleibt eine Option, Anheften eine Vergleichsvariante. Stabilen Standard und manuelles Zurücksetzen für die Entwurfsprüfung in RM-08 übernehmen. H-C09 und Produktübernahme bleiben offen.

**Vorgeschlagene Arbeitsentscheidung D-30 (RM-08).** Den statischen Ausgangspunkt mit stabilen Befehlspositionen und manueller Kontrolle erhalten. Die [RM-08-Prüfung](../guidelines/ADAPTIVE-WORKSPACES.de.md) als Kandidat für Gestaltungsempfehlungen in RM-09 übernehmen. Einen erklärbaren und widerrufbaren Vorschlag für den kontrollierten Vergleich vorsehen. Automatische Umordnung, automatische Darstellungsänderungen und verhaltensbasiertes Lernen bleiben zurückgestellt. H-C07 und Produktübernahme bleiben offen.

**Vorgeschlagene Arbeitsentscheidung D-31 (RM-09).** Fünf [Gestaltungsmuster](../guidelines/DESIGN-PATTERNS.de.md) mit eingegrenzter Evidenz und zweisprachiger Revisionshistorie pflegen. Die [Transferprüfung](../guidelines/PRODUCT-TRANSFER.de.md) priorisiert aufgabenbezogene Produktprüfungen, grenzt Toolkit und Designsystem ab und bestätigt den offenen informativen Desktop-Vorschlag. Produktübernahme, normativer Status und Generatoreinbindung brauchen eigene Entscheidungen.

## Vorgeschlagene Arbeitsentscheidung D-32 — 26.12.2026

[RM-10-Reifeprüfung](RM-10-READINESS.de.md): SDP vorerst als eigenständige informative Philosophie erhalten. Die dokumentarische Bewertung RM-10.01–RM-10.10 liegt zur Prüfung vor; Freigabekriterien für 1.0 sind vorgeschlagen, aber noch nicht erfüllt. Inhaberentscheid, praktische und assistive Überprüfung und aktueller Browserlauf stehen aus. Keine normative Änderung, keine Produktübernahme, keine Forschung mit Menschen und kein Release durch diese Dokumentation freigegeben. SDP-042 und SDP-001 bleiben offen.


**Nachtrag 26.12.2026 zu D-32:** PR #11 integriert; [Nachprüfung](../research/RM-10-FOLLOWUP-2026-12-26.de.md) dokumentiert neuen technischen Nachweis (9/9), PIMS-Quellcodereview und verbleibende Grenzen. Keine Änderung des Vorschlagsstatus.

**RM-11-Arbeitsvorschlag:** [Review- und Evidenzpraxis](../guidelines/REVIEW-EVIDENCE-PRACTICE.de.md) aus offenen RM-10-Praxis- und Pflegefragen entwickelt, als freiwilliger Kandidat, nicht als angenommener Standard. Zuordnung, Verantwortlichkeit und tatsächliche Nutzung zur Prüfung durch Inhaber offen.

**RM-12-Arbeitsvorschlag:** [Kontextintegrität](../guidelines/CONTEXT-INTEGRITY.de.md) aus Risikohypothese asynchroner Antworten abgeleitet. Bloßen Abbruch und serielle Sperre als Alternativen erwogen; ausgewählten Kandidaten aus Anfragegeneration, stabiler Identität und ausdrücklicher Aktionsbindung technisch geprüft. Ergebnis synthetisch, kein nachgewiesener PIMS-Fehler, keine Pflichtvorgabe; Inhaberprüfung offen. D-32 unverändert.

**RM-13-Arbeitsvorschlag:** [Unbestätigter Aktionsausgang](../guidelines/UNCERTAIN-OPERATION.de.md) aus ungewisser Antwort nach Schreiben in RM-12 abgeleitet. Alternativen erwogen; synthetischen Kandidaten aus unveränderlicher Aktionsabsicht, maßgeblichem Beleg und ausdrücklich begrenzter identischer Wiederzustellung technisch geprüft. Keine produktive Exactly-once-Garantie, keine Pflichtvorgabe; Inhaberprüfung offen. D-32 unverändert.

**RM-14-Arbeitsvorschlag:** [Expliziter Auswahlumfang und sichere Sammelaktionen](../guidelines/BATCH-SCOPE.de.md) aus SDP-027 und RM-12/RM-13 abgeleitet. Alternativen geprüft; synthetischer Kandidat mit expliziter seitenübergreifender Auswahl im selben Umfang, ohne filterübergreifende Sammlung oder „alle Treffer“. Unveränderliche Ziel-/Revisionsliste und getrennte Ergebnisse; keine verbindliche Anforderung, reale Transaktionsgarantie oder dauerhafte Klärung; Inhaberprüfung offen. D-32 unverändert.

**RM-15-Arbeitsvorschlag:** [Sichere Rücknahme bestätigter Aktionen](../guidelines/ACTION-REVERSAL.de.md) aus RM-13/RM-14 abgeleitet. Alternativen geprüft; synthetischer Kandidat mit beleggebundener Einzelziel-Kompensation, neuer Revision, separatem Ergebnis. Kein globaler Undo-Stapel, keine verbindliche Anforderung oder reale Dienst-/Transaktionsgarantie; Inhaberprüfung offen. D-32 unverändert.

**RM-16-Arbeitsvorschlag:** [Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](../guidelines/JOB-CONTROL.de.md) aus RM-13/RM-14/RM-15 abgeleitet. Alternativen geprüft; synthetischer Kandidat mit kooperativer Pause/Abbruch an sicheren Einheitengrenzen, bestätigtem Fortschritt, lesender Klärung und expliziter Fortsetzung. Kein verbindlicher Hintergrunddienst, keine tatsächliche Jobsicherheits-/Persistenzgarantie; Inhaberprüfung offen. D-32 unverändert.

**RM-17-Arbeitsvorschlag:** [Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](../guidelines/NOTICE-MANAGEMENT.de.md) aus RM-12/RM-13/RM-16 abgeleitet. Alternativen geprüft; synthetischer Kandidat mit stabiler Bedingungsidentität, getrenntem Zustand und Kenntnisnahme, revisionsgebundener Klärung und kontextbezogener Kanalwahl. Keine verbindliche Meldungsrichtlinie, tatsächlich nachgewiesene Entlastung oder echte Dienstgarantie; Inhaberprüfung offen. D-32 unverändert.

**RM-18-Arbeitsvorschlag (Ergänzung D-32):** [Konsolidierung und Reifeprüfung](RM-18-READINESS.de.md) mit geprüfter kumulativer Historie, Vertragsvergleich, gezielter RM-12-Korrektur und [Transferprüfliste](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md). 23/23 Prüfscripte bestanden, aber kein tatsächlicher P-/U-Nachweis, keine Verbindlichkeitsänderung oder 1.0. Foundation 0.1 bewahren; Inhaber entscheidet Merge, Status, Namen und etwaiges Release.

**RM-18-Integrationsnachtrag (26.12.2026, D-32):** [PR #19 Merge- und Bereinigungsprüfung](RM-18-MERGE-REVIEW.de.md) dokumentiert beauftragten Repository-Merge, keine verbindliche Übernahme. Version, Name, offene Produkt- und Release-Gates unverändert.
