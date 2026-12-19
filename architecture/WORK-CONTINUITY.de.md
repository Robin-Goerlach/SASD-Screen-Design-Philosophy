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

Der [RM-02-Mustereditor](../examples/rm-02/SASD-RM-02-Mustereditor.html) und sein [technischer Prüfbericht](../research/DESKTOP-EXPANDER-PILOT.de.md) zeigen getrennte Entwürfe und die Rückkehr zur Suche innerhalb eines Tabs. Revisionskonflikte und Neustart sind Prüfvorgaben für eine spätere Umsetzung. H-C08 und das Verhalten im Produkt bleiben offen.
