# Entwurfserhalt beim Ansichtswechsel

[English](WORK-CONTINUITY.md)

Arbeitsfassung für [RM-05](../ROADMAP.de.md) und SDP-026. Sie behandelt die erste Architekturentscheidung dieses Meilensteins: Wo bleiben Entwurf und Rückkehrkontext, wenn der Anwender von einer Liste in einen Editor und zurück wechselt?

## Darstellungsform nach Aufgabe wählen

Ein einzelner Editor eignet sich als Ausgangspunkt, wenn Datensätze nacheinander bearbeitet werden. Tabs oder eine geteilte Ansicht lohnen eine Prüfung, wenn Anwender regelmäßig zwischen mehreren offenen Entwürfen wechseln oder sie direkt vergleichen. Ein eigenes Fenster ist sinnvoll, wenn unabhängiges Positionieren oder mehrere Monitore dem Arbeitsablauf helfen. Datensatzidentität und Speicherregeln gelten in allen Darstellungsformen. Die einfachste Variante wählen, die den tatsächlichen Arbeitsablauf unterstützt.

| Zustand | Zuständigkeit und Lebensdauer |
|---|---|
| Gespeicherter Datensatz und Revision | Fachlogik oder Persistenz. Beim Speichern Berechtigungen, Fachregeln und erwartete Revision prüfen. |
| Entwurf und seine Ausgangsrevision | Eine Bearbeitungssitzung mit Arbeitsbereich und stabiler Datensatzkennung. Ein anderer Filter oder ein ähnlicher Titel ändert die Zuordnung nicht. Sind zwei editierbare Sitzungen für denselben Datensatz erlaubt, getrennte Sitzungskennungen verwenden und konkurrierende Speicherungen abgleichen. |
| Rückkehrkontext | Die ursprüngliche Liste. Suche, Sortierung und Auswahl bei Bedarf erhalten. Fällt ein Eintrag nach einer Änderung aus der Liste, den Geltungsbereich beibehalten, den Grund nennen und die sichtbare Listenüberschrift oder den nächsten Eintrag fokussieren. |
| Layout und Ansichtspräferenzen | Arbeitsbereich, Tab oder Fenster. Eine wiederhergestellte Ansicht erhält den getrennten Entwurf und die gespeicherte Revision. Vor Anzeige eines wiederhergestellten Datensatzes den Zugriff erneut prüfen. |

## Speichern und Wiederherstellen absichern

- Ungespeicherte Eingaben auf die Revision beziehen, von der sie ausgehen. Eine Hintergrundaktualisierung kann die umliegende Liste aktualisieren. Beim bearbeiteten Datensatz bleiben Entwurf und Ausgangsrevision erhalten, bis der Konflikt geklärt ist.
- Mit der erwarteten Revision speichern. War eine andere Speicherung schneller, Entwurf erhalten und auf die zwischenzeitliche Änderung hinweisen. Vergleich oder Kopieren anbieten, soweit der Zugriff es erlaubt. Ob neu geladen oder abgeglichen wird, entscheidet der Anwender. Bei einem fehlgeschlagenen Speicherversuch bleibt der ungespeicherte oder konfliktbehaftete Zustand sichtbar.
- Gesondert entscheiden, ob die Anwendung Entwürfe über einen Neustart hinweg erhält. Vor dem Wiederherstellen Identität, aktuellen Zugriff und Revision prüfen. Gibt es keine Wiederherstellung, vor dem Verlust zwischen Weiterarbeiten und Verwerfen wählen lassen. Für lokal gespeicherte Entwürfe gelten die Aufbewahrungs- und Zugriffsregeln des Produkts.

## Prüffälle für den Architekturreview

Zwei ähnlich benannte Einträge verwenden. A beginnt auf Revision 7. Eine gefilterte Liste öffnet den Editor von A, anschließend bearbeitet der Anwender den Entwurf. Die Prüffälle helfen, eine geplante Umsetzung vor der Wahl der Fensterarchitektur zu beurteilen.

| Fall | Erwartetes Ergebnis |
|---|---|
| B öffnen und zu A zurückkehren | B hat eine eigene Identität und einen eigenen Entwurf. Bei A erscheint der ungespeicherte Text wieder. |
| A ändert sich an anderer Stelle auf Revision 8 | Der Speicherversuch auf Basis von Revision 7 meldet einen Konflikt. Revision 8 und der Entwurf von A bleiben erhalten. |
| A fällt nach erfolgreichem Speichern aus dem aktiven Filter | Die Liste behält den ursprünglichen Filter und erklärt das Verschwinden. Der Fokus wandert zu einem erreichbaren Ziel. |
| Schließen oder Neustart mit offenem Entwurf von A | Bei vorhandener Wiederherstellung werden Zugriff und Revision erneut geprüft. Andernfalls warnt die Anwendung vor dem Verlust. |

Der [RM-02-Mustereditor](../examples/rm-02/SASD-RM-02-Mustereditor.html) und sein [technischer Prüfbericht](../research/DESKTOP-EXPANDER-PILOT.de.md) zeigen getrennte Entwürfe und die Rückkehr zur Suche innerhalb eines Tabs. Der Revisionskonflikt wurde gesondert durchgespielt. H-C08 und das Verhalten im Produkt bleiben offen.

## Technischer Probelauf zum Revisionskonflikt

In der [HTML-Musteroberfläche](../examples/rm-05/SASD-RM-05-Revisionskonflikt.html) simuliert eine zweite Sitzung die Speicherung in denselben flüchtigen Datensatz. Der Entwurf auf Revision 7 blieb erhalten, als Revision 8 gespeichert wurde. Die Konfliktansicht zeigte Ausgangs- und aktuelle Fassung. Eine erneute Änderung auf Revision 9 machte den offenen Vergleich ungültig. Nach Bestätigung des Abgleichs blockierte eine weitere Änderung vor dem Speichern erneut. Erst nach erneutem Vergleich und ausdrücklich bestätigtem Abgleich ließ sich der zusammengeführte Text speichern. Die Bestätigung allein speicherte keinen Text.

Die [Playwright-Prüfung](../examples/rm-05/check-revision-conflict.cjs) bestand in Chromium bei 1.100 und 320 CSS-Pixeln. Sie prüft auch den Fokus auf der Konfliktüberschrift sowie die Rückkehr zum Entwurfsfeld. Mit installiertem Playwright und Chromium lässt sich der Ablauf über `node examples/rm-05/check-revision-conflict.cjs` wiederholen. Optional zeigt `SDP_CHROMIUM_PATH` auf die Chromium-Datei.

Die Revisionen simulieren einen bedingten Schreibvorgang. Gleichzeitige Zugriffe auf einen echten Dienst und gesprochene Screenreader-Meldungen sind offen.

## Technischer Probelauf zur Entwurfswiederherstellung

„Entwurf für Neustart sichern“ legt den Text zusammen mit seiner Datensatzkennung und Ausgangsrevision im Browserspeicher ab. Die Sicherung erfasst den Stand beim Klick. Nach dem Start zeigt der Editor zuerst die gespeicherte Fassung und bietet den Entwurf zur Wiederaufnahme oder zum Verwerfen an. Ein Entwurf auf einer älteren Revision führt nach ausdrücklicher Wiederaufnahme in den Konfliktvergleich. Die Sicherung bleibt bis zu einer erfolgreichen Speicherung oder zum ausdrücklichen Verwerfen erhalten. Ein verweigerter Speicherzugriff meldet den fehlgeschlagenen Sicherungsversuch.

Die [Playwright-Prüfung](../examples/rm-05/check-draft-recovery.cjs) schloss Chromium und startete es mit demselben temporären Profil neu. Bei 1.100 und 320 CSS-Pixeln bestanden Wiederaufnahme, veraltete Ausgangsrevision, Verwerfen, erneuter Start nach dem Speichern, fremde Datensatzkennung und nicht verfügbarer Browserspeicher. Zur Wiederholung mit installiertem Playwright und Chromium `node examples/rm-05/check-draft-recovery.cjs` im Repository aufrufen. Der Test verwendet eine feste Testadresse ohne Netzwerkzugriff.

Der Prototyp hat fiktive Daten und prüft die Datensatzkennung. Anmeldung, produktseitige Berechtigungen und Auswirkungen unterschiedlicher Browserregeln beim Öffnen lokaler Dateien stehen aus.

## Fenster nach einem Monitor- oder Layoutwechsel wiederherstellen

Der Präsentationshost stellt Fenstergeometrie und aktiven Arbeitskontext getrennt wieder her. Eine korrigierte Position lässt den Entwurf und seine Revision unverändert. Der Prototyp verwendet nur logische Koordinaten und die nutzbare Arbeitsfläche. Der native Adapter muss Koordinaten, Skalierung und Platzierungsmöglichkeiten der Zielplattform prüfen.

1. Solange keine gültige Arbeitsfläche vorliegt, die Platzierung aufschieben und gespeicherte Werte erhalten.
2. Ist der gespeicherte Monitor verfügbar, dessen aktuelle Arbeitsfläche wählen. Andernfalls die Fläche mit der größten Überlappung zur alten Position wählen. Ohne Überlappung dient der Hauptmonitor als Ausgangspunkt.
3. Das Fenster vollständig auf die Arbeitsfläche begrenzen. Ist es größer als die Fläche, zunächst verkleinern. Negative Koordinaten bleiben erhalten, wenn der linke Monitor weiterhin gültig ist.
4. Bei altem Layoutformat oder ungültiger Geometrie eine zentrierte Standardposition berechnen. Eine vorläufige Verschiebung soll die Benutzervorgabe nicht automatisch überschreiben.

In der [HTML-Simulation](../examples/rm-05/SASD-RM-05-Fensterwiederherstellung.html) kann der Ablauf für sieben vorbereitete Konfigurationen per Tastatur ausgelöst werden. Die [Playwright-Prüfung](../examples/rm-05/check-window-recovery.cjs) bestand bei 1.100 und 320 CSS-Pixeln. Sie vergleicht Zielmonitor und Position nach Trennung, Verkleinerung, gültiger negativer Position, Ersatzmonitor, altem Layout, ungültiger Größe und ausstehender Konfiguration. Die gespeicherten Werte und der Fokus auf der Aktion blieben erhalten. Wiederholbar mit `node examples/rm-05/check-window-recovery.cjs` bei installiertem Playwright und Chromium.

Die Simulation positioniert keine nativen Fenster. Monitorereignisse, Skalierung und Lebenszyklus mehrerer Fenster bleiben Prüfaufgaben des Produkts.

## Ergänzender asynchroner Kontextvertrag (RM-12)

[Kontextintegrität](../guidelines/CONTEXT-INTEGRITY.de.md) ergänzt die Entwurfs-/Revisionskontinuität um Anfragegenerationen, stabile Aktionszielbindung und Neuladen des aktuellen Umfangs nach einer bestätigten Aktion. Dies ist ein technisch geprüfter synthetischer Kandidat; atomare Persistenz, Rechte und Konfliktbehandlung bleiben Verantwortung des Produktdienstes.

## Ergänzender Vertrag bei unbestätigtem Aktionsausgang (RM-13)

[Unbestätigter Aktionsausgang](../guidelines/UNCERTAIN-OPERATION.de.md) ergänzt Entwurfs- und Kontextkontinuität um unveränderliche Aktions-ID, getrennte Belegabfrage und nur ausdrücklich erlaubte identische Wiederzustellung. Synthetischer Kandidat; atomare/dauerhafte Wirkung und Beleg, Berechtigung und Neustartwiederaufnahme bleiben Produktdienstverantwortung.

## Ergänzender Auswahl- und Sammelaktionsvertrag (RM-14)

[Expliziter Auswahlumfang und sichere Sammelaktionen](../guidelines/BATCH-SCOPE.de.md) überträgt stabile Identität auf mehrere Datensätze im bestätigten Suchumfang. Die Auswahl ist seitenübergreifend, bei Filterwechsel/Refresh verworfen; Bestätigung bindet exakte IDs und Revisionen. Je Ziel getrennte Ergebnisse, ungeklärte IDs im Muster gesperrt. Berechtigungen, reale Verarbeitung und dauerhafte Klärung bleiben Produktdienstverantwortung.

## Ergänzender Rücknahmevertrag (RM-15)

[Sichere Rücknahme bestätigter Aktionen](../guidelines/ACTION-REVERSAL.de.md) ergänzt den Aktionsvertrag um eine beleggebundene eigenständige Fachaktion mit erwarteter Revision und neuem Ergebnis. Keine globale Rücksetzung oder Wiederholung bei Ungewissheit. Rechteprüfung, Folgeeffekte, atomare Verarbeitung und dauerhafte Klärung bleiben Produktdienstverantwortung.

## Ergänzender Auftrags- und Fortschrittsvertrag (RM-16)

[Kontrollierte Unterbrechung und Wiederaufnahme länger laufender Aufträge](../guidelines/JOB-CONTROL.de.md) überträgt Kontinuität auf länger laufende Aufträge mit stabiler Identität und sicheren Schrittgrenzen. Pause/Abbruch angefordert ist von bestätigt getrennt, Ergebnis und Fortschritt bleiben am Auftrag. Keine Zusicherung von Rollback oder automatischer Fortsetzung. Echter Worker, dauerhafte Checkpoints, Berechtigungen und Lebenszyklus bleiben Produktdienstverantwortung.

## Ergänzender Meldungs- und Kontextvertrag (RM-17)

[Situationsgerechtes Benachrichtigungs-, Warnungs- und Fehlermanagement](../guidelines/NOTICE-MANAGEMENT.de.md) ergänzt Kontinuität um stabile Bedingungsidentität, Revisionsabgleich, zielbezogene Sperre und explizite Kontextnavigation. Kenntnisnahme und Zurückstellen sind keine fachliche Klärung; neue Eskalation stellt Aufmerksamkeit her. Weg zu betroffenem Projekt erhält lokale Entwürfe. Tatsächliche Zustellung, Herkunft, Berechtigung und dauerhafte Klärung bleiben Produktdienstverantwortung.
