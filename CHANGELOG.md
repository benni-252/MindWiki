# Änderungen

Jeder Abschnitt wird automatisch zur Beschreibung des Releases dieser Version (siehe `.github/workflows/windows-build.yml`).

## 2.3.1

**Links auch in Lösung und Begründung fürs Warten**
- Links in der Lösung beim Abhaken („Wie wurde es gelöst?“) und in der Begründung fürs Warten („Worauf wird gewartet?“) öffnen jetzt ebenfalls im Browser.
- Schon im Dialog erscheint jeder Link als Knopf darunter, im Textfeld geht auch Strg+Klick.
- Unter dem Punkt (grün bzw. orange) sind die Links danach direkt anklickbar.

**Download**
- `MindTodo-Setup-2.3.1.exe` – Installer (mit automatischen Updates)
- `MindTodo-2.3.1-portable.exe` – ohne Installation starten

Keine Änderung an der Datei.

## 2.3.0

**Neu: Links in den Notizen öffnen im Browser**
- Adressen wie `https://…` oder `www.…` einfach in die Notizen einer Aufgabe schreiben oder einfügen.
- Unter den Notizen erscheint jeder Link als Knopf – ein Klick öffnet ihn im Standardbrowser. Im Text selbst geht es mit Strg+Klick.
- Zeigt die Karte die Notizen an (*Auf Karte anzeigen*), sind die Links dort direkt anklickbar.
- Satzzeichen am Ende („…/handbuch.“) gehören nicht zum Link; `www.…` öffnet mit https.

**Download**
- `MindTodo-Setup-2.3.0.exe` – Installer (mit automatischen Updates)
- `MindTodo-2.3.0-portable.exe` – ohne Installation starten

Keine Änderung an der Datei.

## 2.2.0

**Neu: Punkte der Checkliste auf Warten setzen**
- Neben dem Abhaken gibt es für jeden Punkt eine zweite Möglichkeit: **Auf Warten setzen** – in den Details über die Sanduhr, die beim Darüberfahren erscheint.
- Dafür ist immer eine Begründung nötig: MindTodo fragt „Worauf wird gewartet?“, ohne Text geht es nicht.
- Die Begründung steht danach orange unter dem Punkt, mit „Wartet seit …“ und dem Namen. Auf der Karte zeigen eine Sanduhr am Punkt und eine Sanduhr mit Anzahl unten, dass etwas wartet; die Begründung erscheint beim Darüberfahren mit der Maus. Die Suche findet sie auch.
- Ein Klick auf „Wartet“ beendet das Warten, Abhaken ebenso (mit Lösung, wenn die Aufgabe danach fragt).
- Auf Warten setzen öffnet einen abgehakten Punkt wieder; die letzte Begründung ist beim nächsten Mal vorgeschlagen.

**Download**
- `MindTodo-Setup-2.2.0.exe` – Installer (mit automatischen Updates)
- `MindTodo-2.2.0-portable.exe` – ohne Installation starten

MindTodo ergänzt die Datei beim Öffnen um drei weitere Spalten. Ältere Versionen öffnen sie weiter, zeigen aber nicht, dass ein Punkt wartet; hakt man ihn dort ab, ist das Warten beendet.

## 2.1.0

**Neu: Beim Abhaken nach der Lösung fragen**
- In den Details einer Aufgabe gibt es über der Checkliste die Einstellung **Beim Abhaken nach Lösung fragen**.
- Ist sie an, fragt MindTodo bei jedem abgehakten Punkt „Wie wurde es gelöst?“. Ohne Antwort bleibt der Punkt offen (*Abbrechen*); Strg+Enter hakt ab.
- Die Lösung steht danach grün unter dem Punkt – mit dem Namen, wer abgehakt hat, und wann. Auf der Karte erscheint sie beim Darüberfahren mit der Maus, und die Suche findet sie auch.
- Wird ein Punkt wieder geöffnet, ist die alte Lösung beim nächsten Abhaken vorgeschlagen.
- Gilt auch für das Abhaken direkt auf der Karte. Eine kopierte Aufgabe übernimmt die Einstellung, aber keine Haken und Lösungen.

**Download**
- `MindTodo-Setup-2.1.0.exe` – Installer (mit automatischen Updates)
- `MindTodo-2.1.0-portable.exe` – ohne Installation starten

MindTodo ergänzt die Datei beim Öffnen um drei Spalten für die Lösungen. Ältere Versionen (auch MindWiki ab 1.11) öffnen sie weiter, zeigen die Lösungen aber nicht und fragen nicht danach.

## 2.0.0

**MindWiki heißt jetzt MindTodo – nur noch Aufgaben**
- Der Reiter *Mind Map* ist weg: MindTodo startet direkt in den Aufgaben. Ausgeblendet sind auch Suche, Letzte Änderungen, Papierkorb, Freigaben, Störungen, PDF-Export und „Artikel verknüpfen“ an Aufgaben.
- Überall steht jetzt MindTodo: Fenster, Startmenü, Installer und portable Version.
- Die Aufgaben bleiben vollständig erhalten – mit Buckets, Checklisten, Kommentaren und Anhängen.

**Update von MindWiki**
- Das Update ersetzt die vorhandene Installation wie gewohnt. Zuletzt geöffnete Datei, Anmeldung und gemerkte Proxy-Zugänge bleiben erhalten; der Ordner `Dokumente\MindWiki` wird weiter benutzt.
- Neue Installationen legen ihre Dateien in `Dokumente\MindTodo` an.

**Neu für Admins: Mind-Map-Daten löschen**
- Benutzer-Menü (oder *Datei*) › **Mind-Map-Daten löschen…** entfernt alle Artikel der früheren Mind Map endgültig aus der Datei – samt Abläufen, Steckbriefen, Anhängen, Bildern, Verlauf und Papierkorb.
- Aufgaben, Benutzer und Einstellungen bleiben; nur die Verknüpfungen von Aufgaben zu Artikeln fallen weg.
- Vorher legt MindTodo automatisch eine Sicherung `…_vor-Mind-Map-Loeschen_….db` im Ordner „Sicherungen“ an.
- Der Menüpunkt erscheint nur, solange es noch Mind-Map-Daten gibt.

**Download**
- `MindTodo-Setup-2.0.0.exe` – Installer (mit automatischen Updates)
- `MindTodo-2.0.0-portable.exe` – ohne Installation starten

Das Dateiformat ist gleich geblieben: MindWiki (ab 1.11) kann dieselbe Datei weiter öffnen. Nach „Mind-Map-Daten löschen“ zeigt MindWiki dort eine leere Mind Map.

## 1.15.1

**Anhänge auch in der Liste sichtbar**
- In der Listenansicht der Aufgaben steht hinter dem Titel eine Büroklammer mit der Zahl der Anhänge – wie auf den Karten im Board.

**Download**
- `MindWiki-Setup-1.15.1.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.15.1-portable.exe` – ohne Installation starten

Keine Änderung an der Wiki-Datei.

## 1.15.0

**Neu: Dateien an Aufgaben anhängen**
- Dateien aus dem Explorer einfach **auf eine Karte ziehen** – oder in den Details unter *Anhänge* bzw. im Rechtsklick-Menü *Datei anhängen…* wählen (mehrere Dateien auf einmal möglich).
- Die Karte zeigt eine Büroklammer mit der Anzahl der Anhänge.
- In den Details: öffnen (schreibgeschützte Kopie im passenden Programm), *Speichern unter…* und entfernen.
- Es gelten dieselben Regeln wie bei Anhängen an Artikeln: bis 50 MB pro Datei, Programme und Skripte sind gesperrt. Die Dateien liegen in der Wiki-Datei (und damit in jeder Sicherung).
- Eine kopierte Aufgabe behält ihre Anhänge.

**Neu: Bucket „Erledigt“ hakt Aufgaben ab**
- Wird eine Aufgabe in einen Bucket namens **Erledigt** gezogen (oder dort angelegt), ist sie automatisch erledigt. Zieht man sie wieder heraus, ist sie wieder offen.
- Gilt auch, wenn man den Bucket in den Details ändert. Der Bucket hat einen grünen Punkt, und seine Aufgaben werden nicht eingeklappt.
- Aufgaben, die schon vorher im Bucket lagen, bleiben unverändert.

**Download**
- `MindWiki-Setup-1.15.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.15.0-portable.exe` – ohne Installation starten

Ältere Versionen (1.11 bis 1.14) können die Wiki-Datei weiter gleichzeitig nutzen, sehen aber keine Anhänge an Aufgaben. Die Anhänge bleiben dabei erhalten.

## 1.14.0

**Neu: Überfällige Aufgaben sind rot**
- Auf dem Board ist die ganze Karte einer überfälligen Aufgabe rot hinterlegt, mit rotem Rand links – so fällt sie zwischen den anderen sofort auf.
- In der **Liste** ist die Zeile einer überfälligen Aufgabe ebenso rot.
- Überfällig heißt: Das Fälligkeitsdatum liegt vor heute und die Aufgabe ist nicht erledigt. Aufgaben, die heute fällig sind, und erledigte Aufgaben bleiben wie bisher.

**Download**
- `MindWiki-Setup-1.14.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.14.0-portable.exe` – ohne Installation starten

Keine Änderung an der Wiki-Datei – 1.11 bis 1.14 können sie gleichzeitig nutzen.

## 1.13.0

**Neu: Datum per Buchstabe eintragen**
- In den Datumsfeldern der Aufgaben genügt ein Buchstabe:
  - **h** – heute
  - **m** – morgen
  - **n** – Freitag nächste Woche
- Gilt für Start- und Fälligkeitsdatum in den Details, für die Fälligkeit beim Anlegen einer Aufgabe und für das eigene Datum im Rechtsklick-Menü. Ein kleiner Hinweis in den Details erinnert daran.

**Download**
- `MindWiki-Setup-1.13.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.13.0-portable.exe` – ohne Installation starten

Keine Änderung an der Wiki-Datei – 1.11, 1.12 und 1.13 können sie gleichzeitig nutzen.

## 1.12.0

**Neu: Kontextmenü für Aufgaben**
- Rechtsklick auf eine Aufgabe – auf dem Board, in der Liste oder im Artikel – öffnet ein Menü:
  - **Status:** Nicht begonnen, In Bearbeitung, Erledigt
  - **Priorität:** Dringend, Wichtig, Mittel, Niedrig
  - **Fälligkeit:** Heute, Morgen, Diese Woche, Nächste Woche, eigenes Datum oder Datum entfernen
  - **Zuweisen:** Personen hinzufügen oder entfernen (das Menü bleibt dafür offen), „Niemandem zuweisen“
  - **Aufgabe kopieren** und **Löschen** (mit Nachfrage)
- Das Menü zeigt den aktuellen Stand gleich mit an (z. B. „Fälligkeit: Fr 28.11.“, „Zuweisen: Ben“).
- Auch über „…“ auf der Karte, per Kontextmenü-Taste oder Umschalt+F10. Entf auf einer ausgewählten Karte löscht sie nach Nachfrage.

**Download**
- `MindWiki-Setup-1.12.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.12.0-portable.exe` – ohne Installation starten

Keine Änderung an der Wiki-Datei – 1.11.0 und 1.12.0 können sie gleichzeitig nutzen.

## 1.11.0

**Neu: Reiter „Aufgaben“ – eine To-do-Liste wie der Planner in Teams**
- Oben neben „Mind Map“ gibt es den Reiter **Aufgaben** (Strg+2, zurück mit Strg+1). Die Zahl am Reiter zeigt deine offenen Aufgaben – rot, wenn etwas überfällig ist.
- **Board mit Buckets:** Spalten frei anlegen, umbenennen, verschieben und löschen. Aufgaben als Karten mit der Maus in einen anderen Bucket oder an eine andere Stelle ziehen. Erledigte Aufgaben klappen unten in jeder Spalte zusammen.
- **Karten wie im Planner:** Bezeichnungen (farbige Etiketten), Fortschritt per Kreis abhaken, Priorität (Dringend, Wichtig, Mittel, Niedrig), Fälligkeit (rot, wenn überfällig), Checkliste „2/5“, Kommentare und zugewiesene Personen. Auf Wunsch zeigt die Karte die Notizen oder die Checkliste zum direkten Abhaken.
- **Details:** Titel, Zuweisen an Benutzer des Wikis, Bezeichnungen, Bucket, Fortschritt, Priorität, Start- und Fälligkeitsdatum, Notizen, Checkliste, Kommentare – alles speichert sofort. Aufgaben lassen sich kopieren und löschen.
- **Gruppieren nach** Bucket, Fortschritt, Priorität, Zugewiesen an oder Fälligkeitsdatum – auch dort per Ziehen ändern (z. B. in „Erledigt“ oder „Morgen“ ziehen).
- **Filter:** Suchtext (Strg+F), „Mir zugewiesen“, Fälligkeit, Priorität, Bezeichnungen und Personen. Dazu eine **Listenansicht** mit sortierbaren Spalten.
- **Mit dem Wiki verknüpft:** Eine Aufgabe kann auf einen Artikel zeigen (z. B. „Laufwerk vergrößern“ → SRV-SQL01). Ein Klick öffnet ihn in der Mind Map; im Artikel stehen seine Aufgaben, neue lassen sich dort direkt anlegen.
- Die Aufgaben liegen in der Wiki-Datei – alle am Netzlaufwerk sehen dieselben, Änderungen anderer erscheinen nach ein bis zwei Sekunden. Im Beispiel-Wiki gibt es ein paar Beispiel-Aufgaben.

**Download**
- `MindWiki-Setup-1.11.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.11.0-portable.exe` – ohne Installation starten

Keine Änderung an der bisherigen Datenbank-Struktur – ältere Versionen (ab 1.8) öffnen dieselbe Wiki-Datei weiter, sehen die Aufgaben aber nicht.

## 1.10.0

**Neu: Artikel in der Mind Map frei verschieben**
- Artikel lassen sich mit der Maus an jede beliebige Stelle ziehen – ihre Unterartikel wandern mit. Neue Unterartikel reihen sich ordentlich daneben ein.
- Auf einen anderen Artikel gezogen, wird ein Artikel wie bisher dort umgehängt.
- Die Anordnung wird in der Wiki-Datei gespeichert und gilt für alle, die das Wiki benutzen.
- Zurück zur automatischen Anordnung: Rechtsklick › *Ast automatisch anordnen* oder für alles *Ansicht › Mind Map automatisch anordnen*.

**Download**
- `MindWiki-Setup-1.10.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.10.0-portable.exe` – ohne Installation starten

Ältere Versionen (1.8/1.9) können dieselbe Wiki-Datei weiter öffnen – sie zeigen nur die automatische Anordnung.

## 1.9.0

**Neu: Suche in den letzten Änderungen**
- Im Dialog *Letzte Änderungen* (Uhr-Symbol oben oder Strg+Umschalt+H) gibt es ein Suchfeld.
- Gesucht wird im ganzen Verlauf des Wikis: nach Artikel, Person, Beschreibung der Änderung (z. B. eine IP-Adresse aus dem Steckbrief oder ein alter Titel) und Datum (TT.MM.JJJJ).
- Mehrere Wörter müssen alle vorkommen („Ben Firewall“), Groß-/Kleinschreibung und Umlaute spielen keine Rolle. Treffer sind gelb markiert, Esc leert die Suche.

**Download**
- `MindWiki-Setup-1.9.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.9.0-portable.exe` – ohne Installation starten

Keine Änderung an der Datenbank – 1.8.0 und 1.9.0 können dieselbe Wiki-Datei gleichzeitig nutzen.

## 1.8.0

**Neu: Dokumente an Artikel anhängen**
- Im Artikel gibt es den Bereich *Anhänge*: PDF, Word, Excel, Visio, Bilder, ZIP … über *Datei anhängen…* oder einfach aus dem Explorer auf den Bereich oder den Text ziehen.
- *Öffnen* zeigt eine schreibgeschützte Kopie im passenden Programm, *Speichern unter…* legt eine Kopie ab, *Entfernen* fragt vorher nach.
- Die Dateien liegen in der Wiki-Datei – alle am Netzlaufwerk sehen sie, und sie sind in jeder Sicherung. Bis 50 MB pro Datei.
- Programme und Skripte (.exe, .bat, .ps1 …) sind aus Sicherheitsgründen gesperrt.
- Büroklammer mit Anzahl in der Mind Map, Einträge im Verlauf, Liste der Anhänge im PDF-Export.
- Mit Freigabe-Pflicht laufen neue und entfernte Anhänge wie andere Änderungen über die Freigabe.

**Wichtig bei gemeinsamer Wiki-Datei:** Diese Version erweitert die Datenbank (vorher wird automatisch eine Sicherung „…_vor-Update-v6“ angelegt). Ältere MindWiki-Versionen öffnen die Datei danach nicht mehr – bitte alle auf 1.8.0 aktualisieren (ab 1.6.0 kommt das Update in der App).

**Download**
- `MindWiki-Setup-1.8.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.8.0-portable.exe` – ohne Installation starten

## 1.7.0

**Neu: Nichts geht verloren, wenn die Wiki-Datei nicht erreichbar ist**
- Bisher ging Text verloren, wenn das Speichern scheiterte (z. B. Netzlaufwerk getrennt) und man den Artikel oder MindWiki schloss. Jetzt bleibt der Text im Artikel stehen, wird zusätzlich auf diesem Rechner aufgehoben, und MindWiki speichert von selbst, sobald die Datei wieder erreichbar ist.
- Wer einen nicht gespeicherten Artikel schließen, einen anderen öffnen oder MindWiki beenden will, wird gefragt.
- Aufgehobene Texte zeigt MindWiki beim nächsten Öffnen an: *Wiederherstellen*, *Text kopieren* oder *Verwerfen*.
- Verständliche Meldungen statt „database is locked“ – z. B. „Die Wiki-Datei ist gerade gesperrt oder nicht erreichbar“.

**Neu: Speichern von Hand**
- Knopf oben im Artikel und Strg+S (*Datei › Speichern*). Automatisch gespeichert wird weiterhin.

**Download**
- `MindWiki-Setup-1.7.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.7.0-portable.exe` – ohne Installation starten

## 1.6.0

**Neu: Updates hinter einem Firmen-Proxy**
- Verlangt der Proxy-Server Benutzername und Passwort, fragt MindWiki jetzt danach, statt bei „Suche nach einer neuen Version …“ hängen zu bleiben.
- Auf Wunsch merkt sich MindWiki die Anmeldung – verschlüsselt für dein Windows-Konto. Löschen lässt sie sich unter *Hilfe › Nach Updates suchen…*.
- Ein falsches Passwort wird erkannt und erneut abgefragt. Wer abbricht, wird erst bei der nächsten Suche von Hand wieder gefragt.
- Verständliche Meldungen, wenn der Proxy GitHub sperrt, nicht erreichbar ist oder Verbindungen prüft – mit Knopf zur Download-Seite.

**Download**
- `MindWiki-Setup-1.6.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.6.0-portable.exe` – ohne Installation starten

Hängt die Update-Suche bei dir hinter einem Proxy, installiere diese Version einmal von Hand (Download im Browser) – ab dann klappen Updates auch dort.

## 1.5.0

**Neu: Artikel als PDF exportieren**
- Knopf oben im Artikel, Rechtsklick in der Mind Map oder *Datei › Artikel als PDF exportieren* (Strg+P).
- Im PDF: Pfad, Steckbrief, Text mit Bildern und Tabellen, Abläufe zum Abhaken (mit letztem Durchlauf), Abhängigkeiten und Seitenzahlen.
- Passwort-Felder erscheinen nur als „••••••“. Störungen und noch nicht freigegebene Entwürfe sind im PDF gekennzeichnet.

**Download**
- `MindWiki-Setup-1.5.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.5.0-portable.exe` – ohne Installation starten

Wer 1.4.0 installiert hat, bekommt dieses Update in der App angeboten.

## 1.4.0

**Neu: Anmeldung mit Benutzern und Rollen**
- Beim Start meldet man sich mit Benutzername und Passwort an. Jedes Wiki hat den Admin `admin` – anfangs mit dem Passwort `admin`, bitte gleich ändern.
- Nur der Admin legt Benutzer an, vergibt Rollen, setzt Passwörter zurück und löscht Benutzer.
- *Mitarbeiter* verfassen Artikel, *Bearbeiter* verfassen und geben frei (nie die eigenen).
- Artikel gelöschter Benutzer bleiben erhalten und sind gekennzeichnet.
- Bestehende Wikis: nach dem Update mit `admin` / `admin` anmelden und die Benutzer anlegen.

**Neu: Updates direkt aus der App**
- Die installierte Version prüft beim Start und alle paar Stunden, ob es eine neue Version gibt. Oben erscheint dann „Update … verfügbar“; ein Klick lädt sie herunter und installiert sie mit einem kurzen Neustart. Deine Daten bleiben erhalten.
- Von Hand: *Hilfe › Nach Updates suchen…*. Die portable Version zeigt einen Hinweis und öffnet die Download-Seite.
- Diese Version musst du einmal von Hand installieren – ab dann kommen Updates von selbst.

**Freigaben besser sichtbar**
- Noch nicht freigegebener Text ist markiert: bei neuen Artikeln der ganze Text, im eigenen Entwurf die geänderten Absätze.
- Oben steht „X Freigaben offen“ – orange, wenn etwas auf dich wartet, blau für deine eigenen Entwürfe.

**Download**
- `MindWiki-Setup-1.4.0.exe` – Installer (mit automatischen Updates)
- `MindWiki-1.4.0-portable.exe` – ohne Installation starten

**Hinweis:** Die .exe ist nicht signiert. Windows SmartScreen fragt beim ersten Start nach – „Weitere Informationen“ → „Trotzdem ausführen“.

## 1.3.0

**Neu: Beispiel-Wiki**
- Beim ersten Start zeigt MindWiki ein Beispiel mit erfundenen IT-Daten: Netzwerk, Server, Software, Arbeitsplätze, bekannte Störungen und Dienstleister – mit Steckbriefen, Abläufen, Abhängigkeiten, Verlauf und einer Beispiel-Störung.
- Das Beispiel ist eine eigene Datei. *Datei › Neues Wiki* legt dein eigenes, leeres Wiki an; das Beispiel bleibt unter *Hilfe › Beispiel-Wiki öffnen* erreichbar.
- Wer schon ein Wiki benutzt, bei dem ändert sich nichts.

**Download**
- `MindWiki-Setup-1.3.0.exe` – Installer
- `MindWiki-1.3.0-portable.exe` – ohne Installation starten

**Hinweis:** Die .exe ist nicht signiert. Windows SmartScreen fragt beim ersten Start nach – „Weitere Informationen“ → „Trotzdem ausführen“.

## 1.2.0

**Neu: Freigaben nach dem Vier-Augen-Prinzip**
- Einschalten unter *Datei › Freigaben…* – gilt für alle, die dieselbe Wiki-Datei benutzen.
- Neue Artikel sind Entwürfe (gestrichelt), bis jemand anderes sie freigibt oder ablehnt.
- Änderungen an freigegebenen Artikeln laufen über „Bearbeiten“: Die anderen sehen den alten Stand, bis jemand den Vorschlag freigegeben hat. Vor der Freigabe zeigt ein Vergleich, was sich geändert hat (Titel, Text, Steckbrief, Abläufe).
- Das Schild-Symbol oben zeigt, wie viele Freigaben auf dich warten.
- Störungen, Abhängigkeiten und das Abhaken von Abläufen gehen weiterhin sofort.

**Download**
- `MindWiki-Setup-1.2.0.exe` – Installer
- `MindWiki-1.2.0-portable.exe` – ohne Installation starten

Beim ersten Start wird die Datenbank aktualisiert; vorher legt MindWiki automatisch eine Sicherung an. Wenn mehrere Leute dieselbe Datei benutzen, sollten alle diese Version installieren.

**Hinweis:** Die .exe ist nicht signiert. Windows SmartScreen fragt beim ersten Start nach – „Weitere Informationen“ → „Trotzdem ausführen“.

## 1.1.0

**Neu: Abhängigkeiten und Störungen**
- Artikel können voneinander abhängen (z. B. Warenwirtschaft → App-Server → SQL-Server → Core-Switch).
- Rechtsklick › „Störung melden“: Der Artikel wird rot, alles, was direkt oder über mehrere Stufen davon abhängt, orange.
- Oben in der Kopfleiste steht, wie viele Störungen es gibt und wie viele Artikel betroffen sind; ein Klick öffnet die Übersicht.

**Neu: Verlauf und gemeinsame Nutzung**
- Die Wiki-Datei kann auf einem Netzlaufwerk liegen und von mehreren Leuten gleichzeitig benutzt werden; Änderungen der anderen erscheinen nach ein bis zwei Sekunden.
- Jeder Artikel zeigt im Verlauf, wer wann was geändert hat. Frühere Textfassungen lassen sich ansehen und wiederherstellen.
- Was andere seit deinem letzten Besuch geändert haben, ist in der Mind Map mit einem blauen Punkt markiert; das Uhr-Symbol oben zeigt die Anzahl und öffnet die Liste der letzten Änderungen.

**Download**
- `MindWiki-Setup-1.1.0.exe` – Installer
- `MindWiki-1.1.0-portable.exe` – ohne Installation starten

Beim ersten Start wird die Datenbank aktualisiert; vorher legt MindWiki automatisch eine Sicherung an. Wenn mehrere Leute dieselbe Datei benutzen, sollten alle diese Version installieren.

**Hinweis:** Die .exe ist nicht signiert. Windows SmartScreen fragt beim ersten Start nach – „Weitere Informationen“ → „Trotzdem ausführen“.

## 1.0.0

Erste Version: Mind Map, Artikel mit Editor und Querverweisen, abhakbare Abläufe, IT-Vorlagen, Steckbrief-Felder und Symbole.
