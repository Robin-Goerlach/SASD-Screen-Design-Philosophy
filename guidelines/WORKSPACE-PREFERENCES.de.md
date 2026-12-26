# Optionale Darstellungsdichte und Schnellzugriff im Arbeitsbereich

[English](WORKSPACE-PREFERENCES.md)

Technisches Arbeitspaket für [RM-07](../ROADMAP.de.md), AUI-001, AUI-004 und AUI-010. Das Muster bietet zwei unabhängige, benutzergesteuerte Einstellungen zur Untersuchung von H-C09. Die Standardansicht ist beim ersten Aufruf direkt nutzbar.

| Aktion | Verhalten |
|---|---|
| Kompaktansicht ausprobieren | Listenabstände im ausgewählten Arbeitsbereich verkleinern. Datensatz, Filter, Befehle, Beschriftungen, Tastaturreihenfolge und verfügbare Aktionen bleiben gleich. Aktuelle Eingabe und sichtbaren Fokus erhalten. |
| Dichte merken | Die gewählte Dichte nur für den aktuellen Arbeitsbereich speichern. Erfolg oder einen konkreten Speicherfehler anzeigen. Die Vorschau bleibt bis zur ausdrücklichen Übernahme vorläufig. |
| Standard wiederherstellen | Standardabstände wiederherstellen und nur die gemerkte Dichte des aktuellen Arbeitsbereichs entfernen. Datensatz, Filter, Entwurf und Einstellungen anderer Arbeitsbereiche erhalten. |
| Gespeicherte Ansicht nach einem Formatwechsel öffnen | Eine unterstützte Kompakt-Einstellung der Version 1 in die entsprechende aktuelle Wahl übersetzen. Version 2 erst beim ausdrücklichen Merken schreiben. Bei unbekannter oder unlesbarer Einstellung Standard verwenden. Unbekannte Daten bleiben bis zum ausdrücklichen Speichern oder Zurücksetzen erhalten. |

Die Dichte so wählen, dass Bedienelemente lesbar und erreichbar bleiben. Das Beispiel ändert nur Listenabstände. Schriftgröße, Schaltflächengröße und Tastaturzugang bleiben davon unabhängig. Die Präferenz betrifft die Darstellung im Arbeitsbereich. Berechtigungen und Fachdaten bleiben getrennt. Vor einer Übernahme ins Produkt den Aufwand fürs Auffinden, Ändern und Zurücksetzen gegen den Nutzen in einer wiederkehrenden Aufgabe prüfen.

## Freiwilliger Schnellzugriff

Beim ersten Aufruf ist keine Aktion angeheftet. Im Bereich „Schnellzugriff“ lässt sich die Prüfaktion für den gewählten Arbeitsbereich anheften und wieder lösen. Der Standardbefehl steht weiterhin an seiner gewohnten Stelle und löst dieselbe Aktion aus. Anheften und Lösen ändern nur die Einstellung. Der Tastaturfokus bleibt auf der Schaltfläche für die Einstellung. Auftrag, Filter, Notiz, Bearbeitungsstatus und Dichte bleiben erhalten.

Die Auswahl wird pro Arbeitsbereich im Browser gespeichert. Beim Zurücksetzen der Dichte bleibt die angeheftete Aktion erhalten. Eine unbekannte gespeicherte Aktion wird übergangen, bis die Person eine neue Auswahl trifft. Falls das Speichern fehlschlägt, meldet die Oberfläche, dass die Änderung nur bis zum nächsten Laden gilt.

## Tastaturvergleich für H-C09

Jeder Durchlauf beginnt mit dem Fokus in der Entwurfsnotiz desselben unmarkierten fiktiven Auftrags. Die [Playwright-Prüfung](../examples/rm-07/check-workspace-density.cjs) verwendet die Tabulatortaste in Vorwärtsrichtung und prüft auf allen drei Wegen dieselbe Rückmeldung zur Markierung.

| Weg ab fokussierter Notiz | Tab | Eingabetaste |
| --- | ---: | ---: |
| Standardbefehl | 1 | 1 |
| Erster Schnellzugriff einschließlich Anheften | 3 | 2 |
| Gemerkter Schnellzugriff nach dem Neuladen | 3 | 1 |

Der angeheftete Befehl erfordert von der Notiz aus auch nach der Einrichtung zwei zusätzliche Tab-Schritte. Das Ergebnis gilt für diese Anordnung und diesen Ausgangspunkt. Die Browserprüfung bestätigt außerdem, dass der benannte Bereich „Schnellzugriff“ den Befehl nur im angehefteten Zustand bereitstellt.

Chromium stellt „Schnellzugriff“ als benannten Bereich mit einer Überschrift zweiter Ebene bereit. Nach dem Anheften erscheint dort „Auftrag zur Prüfung markieren (Schnellzugriff)“. Der Standardbefehl heißt weiterhin „Auftrag zur Prüfung markieren“. Der Zusatz macht den Weg auch in einer Schaltflächenliste ohne Umgebungskontext erkennbar. Beide Schaltflächen lösen dieselbe Aktion aus.

Die automatisierte Prüfung liest bei 320 und 1.100 CSS-Pixeln den Barrierefreiheitsbaum von Chromium aus. Sie bestätigt die beiden Namen, den Fokus auf der Einstellschaltfläche nach dem Anheften und das Ausblenden des Schnellzugriffs nach dem Lösen. Beide Statusbereiche sind so ausgezeichnet, dass Änderungen ohne Unterbrechung und als vollständige Meldung bereitgestellt werden. Die Navigation und die tatsächliche Sprachausgabe mit einem Screenreader stehen zur Prüfung aus.

### Manueller Ablauf für einen späteren Pilotversuch

1. Eine frische Browsersitzung mit verfügbarem Browserspeicher und Standarddichte öffnen. Für jeden Durchlauf im Arbeitsbereich „Prüfung“ dieselbe fiktive Notiz eingeben. Die Person soll den Auftrag einmal über den Standardbefehl und einmal über den Schnellzugriff markieren und beide Bedienelemente zunächst selbst finden. Die Reihenfolge zwischen den Teilnehmenden variieren und je Variante eine frische Sitzung verwenden. Festhalten, welche Variante zuerst kam.
2. In der Variante mit Schnellzugriff nach der ersten Markierung neu laden, dieselbe Notiz eingeben und die gemerkte Aktion erneut verwenden. Danach die Aktion lösen und prüfen, ob sie über den Standardbefehl erreichbar bleibt. Getrennt festhalten, ob die Person den Schnellzugriff finden, einrichten, erneut verwenden und lösen konnte, ob sie Hilfe brauchte und ob der Ablauf die Aufgabe unterbrach.
3. Wo zutreffend, mit dem gewohnten Hilfsmittel der Person „Schnellzugriff“ über Bereiche oder Überschriften aufsuchen. Nach dem Anheften prüfen, ob der Screenreader beide Namen in seiner Schaltflächenliste bereitstellt und ob der Schnellzugriff von der Überschrift aus erreichbar ist. Auf einem unmarkierten Auftrag den Schnellzugriff ausführen und auf die Bestätigung aus dem Auftragsbereich achten. Aktion lösen und prüfen, ob der Fokus auf der Einstellschaltfläche bleibt, die Rückmeldung angesagt wird und der Schnellzugriff aus der Schaltflächenliste verschwindet. Browser, Hilfsmittel und Eingabemethode zur Beobachtung festhalten.

Der Pilotversuch steht aus. Vor der Beteiligung von Personen die [vorläufige Ethikprüfung](../ethics/RESEARCH-ETHICS.de.md) anwenden und personenbezogene Beobachtungen außerhalb des öffentlichen Repositorys halten. Akzeptanz, Auffindbarkeit und Zugänglichkeit getrennt von den Tab-Schritten beurteilen.

## Ergebnis des Arbeitspakets RM-07

Der stabile Kern des Musters umfasst die Erkennung von Arbeitsbereich und Auftrag, den Standardbefehl und seine Wirkung sowie Entwurf und Filter des aktuellen Auftrags. Listenabstände und der optionale zweite Zugang gehören zur konfigurierbaren Darstellung. Die Präferenzen werden getrennt je Arbeitsbereich im lokalen Browser gespeichert. „Standard wiederherstellen“ löscht nur die Dichteinstellung, „Prüfaktion lösen“ nur den Schnellzugriff. Beide Vorgänge erhalten die laufende Arbeit auf der Seite. In Produkten müssen Berechtigungen, sicherheitskritische Befehle und Fachdaten von Darstellungspräferenzen unabhängig bleiben.

| Verglichene Variante | Beobachtung im Muster | Schlussfolgerung |
| --- | --- | --- |
| Standarddichte, Standardbefehl | Beim ersten Aufruf direkt nutzbar. Ein Tab-Schritt von der Notiz zum Befehl. | Als Ausgangspunkt des Musters verwenden. |
| Kompakte Dichte, Standardbefehl | Kürzere Listenzeilen bei gleichen Einträgen, Schriftgrößen, Befehlen und gleicher Tab-Reihenfolge. Vorschau und Rückkehr zum Standard sind möglich. | Als optionale Ansicht beibehalten. Eine dichtere Liste kann den Überblick unterstützen. Der individuelle Nutzen bleibt offen. |
| Angehefteter Befehl, beide Dichten | Dieselbe Prüfaktion. Auch nach der Einrichtung drei Tab-Schritte ab der Notiz. Die Auffindbarkeit von anderen Ausgangspunkten bleibt offen. | Als Vergleichsvariante beibehalten. Diese Position spart beim Tabben keine Schritte und liefert keinen Grund für ein Anheften ab Werk. |

Weitere Favoriten, gespeicherte Filteransichten, frei anordenbare Arbeitsbereiche und aufgabenbezogene Expertentiefe bleiben produktabhängige Kandidaten. Eine Variante lohnt sich zur Prüfung, wenn bei einer wiederkehrenden Aufgabe ein beobachtbares Problem vorliegt und ein fester Standard als Vergleich verfügbar ist. Das Muster nutzt keine Kontextsignale und kein Lernen.

| Wiederherstellungs- und Kompatibilitätsfall | Erwartetes und in Chromium reproduziertes Verhalten |
| --- | --- |
| Vorschau, Merken, Neuladen | Beim Neuladen wird die ausdrücklich gemerkte Dichte wiederhergestellt. Eine Vorschau gilt für die laufende Seite. |
| Arbeitsbereich wechseln, Dichte zurücksetzen oder Aktion lösen | Jeder Arbeitsbereich hat eigene Präferenzen. Die jeweils andere Einstellung, die Einstellungen des anderen Arbeitsbereichs und der Entwurf bleiben erhalten. |
| Bekanntes älteres Format für die Dichte | Version 1 lesen und beim ausdrücklichen Merken Version 2 schreiben. |
| Unbekannte oder beschädigte gespeicherte Daten | Standard laden oder unbekannten Schnellzugriff ausblenden. Den gespeicherten Wert bis zum ausdrücklichen Merken oder Zurücksetzen der betroffenen Einstellung erhalten. |
| Speicher fehlt, Schreiben oder Löschen scheitert | Rückmeldung geben. Änderungen für die laufende Seite bleiben nutzbar. Nach erfolglosem Löschen kann eine gemerkte Einstellung beim Neuladen erneut erscheinen. |
| 200 % Grundschriftgröße mit erzwungenen Systemfarben | Beide Dichten passen bei 320 und 1.100 CSS-Pixeln horizontal ins Fenster. Standardbefehl und Schnellzugriff lassen sich per Tastatur bedienen. Der Standardbefehl behält einen sichtbaren Fokusrahmen. |

Die Browserprüfung zeigte zunächst horizontalen Überlauf bei 320 CSS-Pixeln und 200 % Grundschriftgröße. Nach dem Umbruch langer Texte und der Begrenzung von Innenabständen und Schaltflächenbreiten trat er im erneuten Test nicht mehr auf. Grundschriftgröße und Systemfarben wurden im Browser emuliert. Die Prüfung liefert technische Evidenz für AUI-004 und AUI-010. Produkttransfer, tatsächliche Hilfsmittelnutzung und Akzeptanz gemäß H-C09 brauchen eigene Nachweise.

Für RM-08 dienen der stabile Standard, der manuelle Vorrang und das gezielte Zurücksetzen als Ausgangspunkte. Ein erster Designvergleich kann einer festen Ansicht einen vorhersehbaren, widerrufbaren Vorschlag bei stabilen Befehlspositionen gegenüberstellen. Die RM-07-Prüfungen zu Fokus, Rückfall und Arbeitskontinuität lassen sich wiederverwenden. Für einen verhaltens- oder umgebungsbezogenen Prototyp gelten die Freigabe- und Prüfschritte der [Roadmap](../ROADMAP.de.md#rm-08--adaptive-oberflächen-und-integration-optionaler-forschung-08).

## Technischer Probelauf — 2026-12-19

Die [lokale HTML-Musteroberfläche](../examples/rm-07/SASD-RM-07-Darstellungsdichte.html) verwendet zwei fiktive Arbeitsbereiche und speichert Darstellungsdichte und Schnellzugriff getrennt im Browserspeicher. Die Notiz bleibt in der laufenden Seite. Die [Playwright-Prüfung](../examples/rm-07/check-workspace-density.cjs) bestand in Chromium bei 1.100 und 320 CSS-Pixeln. Sie prüfte Standard, Tastaturvorschau, Neuladen vor und nach der Übernahme, getrennte Arbeitsbereiche, Zurücksetzen mit ungespeicherter Notiz und Filter, Version 1 und unbekannte Versionen, nicht verfügbaren Speicher sowie stabile Schaltflächengröße und Fokus.

Mit installiertem Playwright und Chromium lässt sich der Ablauf über `node examples/rm-07/check-workspace-density.cjs` wiederholen. Optional zeigt `SDP_CHROMIUM_PATH` auf die Chromium-Datei. Geprüft ist der konkrete Ablauf mit Testdaten. Die Wirkung auf Akzeptanz, individuelle Zugänglichkeit und Einrichtungsaufwand bleibt offen. Diese Fragen im Nutzungskontext prüfen, bevor weitere Einstellungen hinzukommen.
