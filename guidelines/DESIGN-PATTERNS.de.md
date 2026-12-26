# Kandidaten für Gestaltungsmuster — RM-09

[English](DESIGN-PATTERNS.md) · [Produkttransfer und Pflege](PRODUCT-TRANSFER.de.md)

Diese Muster dienen der Entwurfsprüfung bei einer konkreten Aufgabe oder einem beobachteten Hindernis. Ein kleines Werkzeug braucht womöglich nur eine Ansicht und einen Weg zur Fehlerkorrektur. Ein komplexer Arbeitsbereich kann getrennte Ansichten und wiederherstellbare Bearbeitungssitzungen rechtfertigen. Erfüllt die vorhandene Gestaltung die Aufgabe, bleibt sie bestehen. Die Erstfassung aller Kandidaten ist vom 22.12.2026. „Browsermuster“ bezeichnet geprüftes Verhalten in einem fiktiven HTML-Ablauf. Ein „Entwurfskandidat“ braucht eine Umsetzung oder einen Vergleich. Beide Bezeichnungen geben keine Produktübernahme oder Freigabe vor.

## SDP-PAT-01 — Umfang zeigen und Rückweg erhalten

- **Kontext und Problem.** Eine Liste, Suche oder Übersicht öffnet einen Datensatz. Eine gefilterte Teilmenge kann vollständig wirken. Nach der Bearbeitung kann die Orientierung verloren gehen.
- **Abwägung und Alternativen.** Umfang und Zustand sichtbar machen, das Erweitern der Auswahl anbieten und die Rückkehr zur vorherigen Auswahl unterstützen. Bei einem kleinen Werkzeug reichen womöglich ein aussagekräftiger Titel und eine Trefferzahl. Ein komplexer Arbeitsbereich kann von benannter Ansicht, Filter und Anzahl profitieren. Prüfen, ob ein übergeordneter Pfad mehr Orientierung bietet als der Aufgabentitel allein.
- **Beispiel und Gegenbeispiel.** „Aktiv · 4 von 12“ mit Zugang zum Archiv anzeigen und erklären, wenn ein gespeicherter Datensatz den Filter verlässt. Eine Kachel, die ältere Datensätze still ausschließt, oder ein Pfad, der sich wie der Browserverlauf verhält, führt in die Irre.
- **Zugänglichkeit und Architektur.** Filter und Anzahl in Textform zeigen und einen Tastaturweg zu allen Datensätzen erhalten. Den Fokus auf ein sichtbares Rückkehrziel setzen. Filter, Sortierung und Rückkehrzustand gehören der Liste. Datensatzidentität und Zugriffsregeln bleiben in der Fachschicht.
- **Evidenz und Revision.** Die Browsermuster [Übersicht](DASHBOARD-SCOPE.de.md) und [Aufgabenansichten](TASK-VIEWS.de.md) (RM-03, H-C03, H-C05) prüfen Umfang, Archiv, Arbeitskontext und Rückkehr. Suchaufwand und Auffindbarkeit ausgefilterter Datensätze bleiben im Produkt zu prüfen. Auch in einer kompakten Übersicht Filter und Anzahl sichtbar halten.

## SDP-PAT-02 — Zweitrangige Details aufklappen und Korrektur ermöglichen

- **Kontext und Problem.** Neben den wesentlichen Funktionen enthält eine Ansicht Diagnose, optionale Felder oder selten benötigte Details. Alles gleichzeitig zu zeigen kann die Routinearbeit überfrachten. Einklappen erhöht den Aufwand für das Auffinden und Erreichen.
- **Abwägung und Alternativen.** Häufig benötigte oder zeitkritische Informationen sichtbar halten. Optionale Details können hinter einer klar beschrifteten Schaltfläche liegen. Bei direktem Vergleich mehrerer Werte oder sonst verborgenen Fehlern sind sichtbare Details vorzuziehen. Ein Tab oder Inspektor kommt infrage, wenn die Details eine eigene Aufgabe bilden.
- **Beispiel und Gegenbeispiel.** Ein Fehler bei der Dauer öffnet den eingeklappten Abschnitt und führt zum Feld. Ein eingeklapptes Pflichtfeld ohne Fehlermeldung oder Korrekturweg behindert die Korrektur.
- **Zugänglichkeit und Architektur.** Ein benanntes, per Tastatur erreichbares Bedienelement mit erkennbarem Aufklappzustand und einem vorhersehbaren Fokusweg verwenden. Den Entwurf unabhängig von der sichtbaren Gruppe erhalten. Die Validierung ermittelt das Zielfeld unabhängig vom Bedienelement zum Aufklappen.
- **Evidenz und Revision.** [RM-02-Protokoll und technischer Probelauf](../research/DESKTOP-EXPANDER-PILOT.de.md) und [RM-04-Validierungsmuster](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/9fc1c803d085bdf1746a48198b1da0ee42f236b8/guidelines/INPUT-VALIDATION.de.md) prüfen Korrekturwege im Browser (H-C01, H-C06). Sichtbare und eingeklappte Details im tatsächlichen Arbeitskontext vergleichen, bevor ein geringerer Aufwand angenommen wird.

## SDP-PAT-03 — Fehlerkorrektur ermöglichen und Speicherzustand zeigen

- **Kontext und Problem.** Eingaben können voneinander abhängen. Frühe Rückmeldung kann laufende Eingaben stören. Späte Rückmeldung kann eine sinnvolle Korrektur verzögern.
- **Abwägung und Alternativen.** Pflichtstatus und sinnvolle Beschränkungen am Feld nennen. Den Zeitpunkt der ersten Rückmeldung nach Aufgabe wählen. Bei erwarteter Teileingabe dient der Speicherversuch als Vergleich. Früheres Feedback prüfen, wenn eine abgeschlossene Eingabe eindeutig fehlerhaft und direkt korrigierbar ist. Bekannte Fehler bei der Korrektur erneut prüfen. Hilfe und Vorlagenvorschläge bleiben optional und erfordern ausdrückliche Übernahme.
- **Beispiel und Gegenbeispiel.** Nach abgelehntem Speichern bleiben alle Werte erhalten. Textliche Fehler führen zum Feld. Erfolgreiches Speichern erhält eine eigene Rückmeldung. Ein rotes Feld während der ersten Ziffer, ein still ersetzter Wert oder ein geleertes Formular nach Fehler erschweren die Korrektur.
- **Zugänglichkeit und Architektur.** Text am Feld mit einer fokussierbaren Übersicht verbinden, wenn mehrere Felder betroffen sind. Status über die Eingabemethoden hinweg bereitstellen. Einen sichtbaren Speicherbefehl erhalten. Ein Kürzel verwendet dieselbe Operation und lässt mehrzeilige Eingabe intakt. Verbindliche Validierung und Speicherung verbleiben in der Fach- oder Dienstschicht.
- **Evidenz und Revision.** [RM-04-Leitfaden und Browsermuster](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/9fc1c803d085bdf1746a48198b1da0ee42f236b8/guidelines/INPUT-VALIDATION.de.md) und [RM-06-Zeitpunktvergleich](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/f202c4a44212ec0555f88fbc5aab2ebcb7d1499c/research/VALIDATION-EVIDENCE.de.md) trennen technisches Verhalten von der offenen Frage H-C06. Eine anders getaktete Meldung allein belegt keinen Bedienvorteil.

## SDP-PAT-04 — Entwürfe ansichtsübergreifend an Datensätze binden

- **Kontext und Problem.** Ein Datensatz wird aus mehreren Ansichten geöffnet oder bei laufender Bearbeitung geändert. Ein Werkzeug für einzelne Datensätze hat weniger parallele Fälle als ein Editor mit Tabs oder Fenstern.
- **Abwägung und Alternativen.** Bei nacheinander erledigten Aufgaben mit einem Editor beginnen. Eine weitere Ansicht kommt bei regelmäßigem Vergleich oder paralleler Arbeit infrage. Bei einem flüchtigen Entwurf eine Entscheidung vor dem Verlassen anbieten. Wiederherstellung nach Neustart erwägen, wenn der Arbeitsverlust nachweislich ins Gewicht fällt und die Daten angemessen aufbewahrt werden können.
- **Beispiel und Gegenbeispiel.** Bei geänderter gespeicherter Revision bleiben Datensatz und lokaler Entwurf erhalten. Vergleich, Neuladen oder Abgleich sind möglich. Auf einem anderen Monitor bleibt der Arbeitsbereich erreichbar. Ein Titel oder Listenindex als Identität kann einen Entwurf dem falschen Datensatz zuordnen.
- **Zugänglichkeit und Architektur.** Konflikt, ungespeicherten Zustand und Wiederherstellung in Textform beschreiben. Beim Schließen und Wiederaufnehmen einen Tastaturweg und sichtbaren Fokus erhalten. Datensatz-ID, Ausgangsrevision und Entwurf gehören zur Bearbeitungssitzung. Die Ansicht verwaltet ihre Anordnung. Vor Wiederherstellung Rechte und Revision erneut prüfen. Atomar mit erwarteter Revision speichern.
- **Evidenz und Revision.** [RM-05-Architekturprüfung und Browsermuster](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/blob/ec6b2b48e4a025709c9895445c6c49881414505d/architecture/WORK-CONTINUITY.de.md) prüfen Konflikte, Neustart und simulierte Monitordaten (H-C04, H-C08). Verhalten nativer Fenster und Aufwand beim Wiederaufnehmen bleiben zu prüfen.

## SDP-PAT-05 — Nutzbaren Standard erhalten und Anpassung rückgängig machen

- **Kontext und Problem.** Ein Arbeitsbereich bietet kompakte Abstände, Schnellzugriffe oder kontextbezogene Hilfe. Konfiguration kann der Aufgabe zusätzliche Arbeit voranstellen. Automatische Änderungen können vertraute Bedienelemente verschieben.
- **Abwägung und Alternativen.** Von einer festen, nutzbaren Ansicht ausgehen. Eine ausdrücklich gewählte Arbeitsbereichspräferenz, einen Vorschlag an fester Stelle und die unveränderte Ansicht vergleichen. Eine Einstellung anbieten, wenn sie ein beobachtbares, wiederkehrendes Problem löst. Für den Vorschlag einen festen Bereich mit Begründung, Verwerfen und Rückgängig vorsehen. Systemweite Zugänglichkeit und manuelle Wahl beachten. Nur die betroffene Präferenz oder den Arbeitsbereich zurücksetzen.
- **Beispiel und Gegenbeispiel.** Eine kompakte Liste verkürzt Abstände bei gleichen Einträgen, Befehlswegen und Filtern. Anheften schafft einen zweiten Zugang, erfordert im RM-07-Muster aber zwei zusätzliche Tab-Schritte ab der Notiz. Das Verschieben der ursprünglichen Schaltfläche oder ein veralteter Vorschlag nach Datensatzwechsel unterbricht den vertrauten Weg.
- **Zugänglichkeit und Architektur.** Lesereihenfolge, Fokus, Beschriftungen und Befehle auch bei größerer Schrift und Systemfarben erhalten. Darstellungspräferenzen von Datensätzen und Zugriffsregeln trennen. Aufgeschobene Kontextsignale beim nächsten geeigneten Übergang neu bewerten und ohne gültige Regel zur statischen Ansicht zurückkehren.
- **Evidenz und Revision.** Das [RM-07-Browsermuster](WORKSPACE-PREFERENCES.de.md) prüft Speicherung, gezieltes Zurücksetzen und Tastaturbedienung (H-C09). Die [RM-08-Forschung und Papierfälle](ADAPTIVE-WORKSPACES.de.md) stufen den Vorschlag als Entwurfskandidaten ein (H-C07). Tatsächliche Hilfsmittelausgabe, Akzeptanz und messbarer Anpassungsnutzen bleiben offen.

## Ergänzender technischer Nachweis zu SDP-PAT-01 und SDP-PAT-04

[RM-12-Kontextintegrität](CONTEXT-INTEGRITY.de.md) prüft in einem synthetischen Katalog verspätete Antworten, stabile Aktionsidentität, Revisionskonflikte und aktuelle Geltungsbereichswiederherstellung. 12/12 Modelltests und 6/6 neue Browserdurchgänge bestanden. Ergänzender Kandidat, kein sechstes angenommenes Muster und kein Nachweis nativer Ergonomie oder realer Dienstsicherheit.

## Ergänzender technischer Nachweis zu SDP-PAT-03 und SDP-PAT-04

[RM-13-Aktionsausgang](UNCERTAIN-OPERATION.de.md) trennt verlorene Antwort, bestätigten Erfolg, endgültige Ablehnung und ungeklärten Zustand; prüft Belegabfrage und ausdrücklich identische Wiederzustellung unter Mustervertrag (15/15 Modelltests, 6/6 Browserdurchgänge). Kein weiteres angenommenes Muster, keine produktive Transaktionsgarantie oder nachgewiesene Vertrauens-/Aufwandsverbesserung.

## Ergänzender technischer Nachweis zu SDP-PAT-01 und SDP-PAT-03

[RM-14-Auswahlumfang](BATCH-SCOPE.de.md) unterscheidet Treffer, sichtbare Seite, Gesamtauswahl und exakte Zielbestätigung. 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 13/13 bisherige Prüfscripte erfolgreich. Kein weiteres angenommenes Muster, keine produktive Dienstgarantie oder nachgewiesene Ergonomieverbesserung.

## Ergänzender technischer Nachweis zu SDP-PAT-01 und SDP-PAT-03

[RM-15-Rücknahme](ACTION-REVERSAL.de.md) unterscheidet Abbruch, bestätigte Archivierung und eigenständige Reaktivierung mit neuer Revision. 16/16 neue Modelltests, 6/6 neue Browserdurchgänge und 15/15 bisherige Prüfscripte erfolgreich. Kein weiteres angenommenes Muster, keine produktive Dienstgarantie oder nachgewiesene Ergonomieverbesserung.

## Ergänzender technischer Nachweis zu SDP-PAT-03 und SDP-PAT-04

[RM-16-Auftragssteuerung](JOB-CONTROL.de.md) unterscheidet Fortschritt und Erfolg, ausstehende/erfüllte Stoppabsicht und bewahrt Auftrag/Ergebnisse bei Pause und Fortsetzung. 20/20 neue Modelltests, 6/6 neue Browserdurchgänge und 17/17 bisherige Prüfscripte erfolgreich. Kein weiteres angenommenes Muster, keine produktive Dienstgarantie oder nachgewiesene Ergonomieverbesserung.

## Ergänzender technischer Nachweis zu SDP-PAT-02 und SDP-PAT-03

[RM-17-Meldungsmanagement](NOTICE-MANAGEMENT.de.md) unterscheidet Informationen, Warnungen und Sperren, erhält notwendige Zustände und stellt Aufmerksamkeit nach Eskalation wieder her. 24/24 neue Modelltests, 6/6 neue Browserdurchgänge und 19/19 bisherige Prüfscripte erfolgreich. Kein weiteres angenommenes Muster, keine produktive Dienstgarantie oder nachgewiesene Ergonomieverbesserung.

## RM-18 patternübergreifende Konsolidierung

Die [Vertragsprüfung](../decisions/RM-18-READINESS.de.md) klärt Grenzen: SDP-PAT-01/04 bewahren Kontext ohne bestätigte Identität zu ändern, SDP-PAT-03 trennt Zustand vom Beleg und Abbruch von Kompensation, SDP-PAT-02/05 erhalten wichtige Status und stabile barrierefreie Vorgaben. [Transferprüfliste](../templates/PRODUCT-TRANSFER-CHECKLIST.de.md) nutzen; kein sechstes Pattern oder Produktnutzen-Nachweis ergänzt.
