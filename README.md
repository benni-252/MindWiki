# MindTodo

Aufgaben fürs Team, aufgebaut wie der Planner in Microsoft Teams: Buckets, Karten, Checklisten, Kommentare und Anhänge – alles in **einer** Datei, die ihr gemeinsam (z. B. auf einem Netzlaufwerk) benutzt.

MindTodo hieß früher **MindWiki** und war ein Wiki als Mind Map. Seit Version 2.0 zeigt es nur noch die Aufgaben – siehe [Umstieg von MindWiki](#umstieg-von-mindwiki).

**⬇ [Neueste Version für Windows herunterladen](https://github.com/benni-252/MindWiki/releases/latest)**

![MindTodo mit dem Beispiel](docs/screenshots/aufgaben.png)

## Programm benutzen

### Aufgaben (wie der Planner in Teams)

- Oben steht der Reiter **Aufgaben**. Die Zahl daran zeigt deine offenen Aufgaben, rot, wenn etwas überfällig ist.
- **Buckets** sind die Spalten des Boards (z. B. *Zu erledigen*, *Diese Woche*, *Warten auf andere* – oder nach Themen). *Neuen Bucket hinzufügen* steht rechts; umbenennen per Doppelklick oder über „…“, dort auch verschieben und löschen (mit allen Aufgaben darin, nach Nachfrage).
- **Aufgabe hinzufügen** oben in jeder Spalte (Name, optional Fälligkeit; das Feld bleibt für die nächste offen) oder *Neue Aufgabe* in der Kopfzeile. Neue Aufgaben stehen oben.
- **Karten** zeigen Bezeichnungen, Priorität, Fälligkeit (überfällige Karten sind ganz rot), Checkliste („2/5“), Notizen, Kommentare, Anhänge (Büroklammer mit Anzahl) und die zugewiesenen Personen. Der Kreis vor dem Titel hakt die Aufgabe ab; erledigte klappen unten in der Spalte zusammen. Karten mit der Maus in einen anderen Bucket oder an eine andere Stelle ziehen.
- **Bucket „Erledigt“:** Heißt ein Bucket *Erledigt*, wird jede Aufgabe, die man hineinzieht oder dort anlegt, automatisch abgehakt – zieht man sie wieder heraus, ist sie wieder offen. In diesem Bucket klappt nichts zusammen. Was schon vorher darin lag, bleibt, wie es ist.
- **Lösung beim Abhaken:** In den Details über der Checkliste *Beim Abhaken nach Lösung fragen* einschalten (gilt je Aufgabe). Dann fragt MindTodo bei jedem abgehakten Punkt „Wie wurde es gelöst?“ – ohne Antwort bleibt der Punkt offen. Die Lösung steht danach grün unter dem Punkt, mit Name und Zeit; auf der Karte erscheint sie, wenn man mit der Maus über den Punkt fährt, und die Suche findet sie auch. Wird ein Punkt wieder geöffnet, ist die alte Lösung beim nächsten Abhaken vorgeschlagen. Eine kopierte Aufgabe übernimmt die Einstellung, aber keine Haken und Lösungen.
- **Auf Warten setzen:** Jeder Punkt der Checkliste lässt sich in den Details mit der Sanduhr (erscheint beim Darüberfahren) auf Warten setzen. Dafür fragt MindTodo immer „Worauf wird gewartet?“ – ohne Begründung geht es nicht. Die Begründung steht danach orange unter dem Punkt („Wartet seit …“, mit Name); auf der Karte zeigen eine Sanduhr am Punkt und eine Sanduhr mit Anzahl unten, dass etwas wartet, die Begründung erscheint beim Darüberfahren. Ein Klick auf „Wartet“ beendet das Warten, Abhaken ebenso. Auf Warten setzen öffnet einen abgehakten Punkt wieder; die letzte Begründung ist beim nächsten Mal vorgeschlagen.
- **Links in den Notizen:** Adressen wie `https://…` oder `www.…` einfach in die Notizen schreiben oder einfügen. Unter den Notizen erscheint jeder Link als Knopf, ein Klick öffnet ihn im Standardbrowser; im Text geht es auch mit Strg+Klick. Zeigt die Karte die Notizen an, sind die Links dort direkt anklickbar. Genauso funktionieren Links in der Lösung beim Abhaken und in der Begründung fürs Warten – schon im Dialog als Knopf und danach unter dem Punkt.
- **Anhänge:** Dateien aus dem Explorer auf eine Karte oder in die Details ziehen, *Datei anhängen…* in den Details oder im Kontextmenü. Bis 50 MB pro Datei; Programme und Skripte (.exe, .bat, .ps1 …) sind aus Sicherheitsgründen gesperrt. Die Dateien liegen in der MindTodo-Datei (und damit in jeder Sicherung). *Öffnen* zeigt eine schreibgeschützte Kopie im passenden Programm, *Speichern unter…* legt eine Kopie ab. Eine kopierte Aufgabe behält ihre Anhänge.
- **Rechtsklick auf eine Aufgabe** (Board oder Liste; auch „…“ auf der Karte) öffnet ein Kontextmenü: Status (Nicht begonnen, In Bearbeitung, Erledigt), Priorität, Fälligkeit (Heute, Morgen, Diese Woche, Nächste Woche, eigenes Datum, Datum entfernen), Zuweisen (Personen hinzufügen oder entfernen), Datei anhängen, kopieren und löschen. Entf löscht eine ausgewählte Karte nach Nachfrage.
- **Details** (Klick auf die Karte): Titel, *Zuweisen* (alle Benutzer der Datei), *Bezeichnungen* (farbig, gelten für alle Aufgaben; dort auch anlegen, umbenennen, löschen), Bucket, Fortschritt (Nicht begonnen, In Bearbeitung, Erledigt), Priorität (Dringend, Wichtig, Mittel, Niedrig), Start- und Fälligkeitsdatum, Notizen, Checkliste, Anhänge und Kommentare. Alles speichert sofort. In jedem Datumsfeld genügt ein Buchstabe: **h** = heute, **m** = morgen, **n** = Freitag nächste Woche. *Auf Karte anzeigen* blendet Notizen oder die Checkliste (zum direkten Abhaken) auf der Karte ein.
- **Gruppieren nach** Bucket, Fortschritt, Priorität, Zugewiesen an oder Fälligkeitsdatum. Auch dort lässt sich ziehen: in *Erledigt*, in *Dringend*, von einer Person zur anderen oder nach *Morgen*.
- **Filter:** Suchfeld (Strg+F; sucht in Titel, Notizen, Checkliste samt Lösungen und Begründungen fürs Warten, Bezeichnungen und Personen), *Mir zugewiesen* und *Filter* (Fälligkeit, Priorität, Bezeichnungen, Personen). **Liste** zeigt alle Aufgaben als Tabelle (überfällige Zeilen rot, Büroklammer mit Anzahl bei Anhängen); ein Klick auf eine Spaltenüberschrift sortiert.
- Jeder angemeldete Benutzer darf Aufgaben anlegen und ändern – ohne Freigabe und ohne Verlauf, wie im Planner. Kommentare kann nur löschen, wer sie geschrieben hat.

### Installieren, Updates und Daten

- **Beispiel:** Beim ersten Start öffnet MindTodo ein Beispiel mit erfundenen Aufgaben, damit man sofort sieht, wie alles aussieht. Es liegt als eigene Datei `Dokumente\MindTodo\Beispiel.db`. *Datei › Neue Datei* legt eine eigene, leere Datei an; das Beispiel bleibt unter *Hilfe › Beispiel öffnen* erreichbar.
- **Herunterladen:** Die fertigen .exe-Dateien liegen auf GitHub unter **Releases** (rechts auf der Repo-Seite). Im Repository selbst sind sie absichtlich nicht enthalten (`dist/` steht in `.gitignore`), sie werden vom Workflow `Windows-Build` erzeugt – siehe [Windows-Programme auf GitHub bauen](#windows-programme-auf-github-bauen).
- **Installieren:** `MindTodo-Setup-<Version>.exe` ausführen – oder ohne Installation `MindTodo-<Version>-portable.exe` starten.
  Die .exe ist nicht signiert; Windows SmartScreen fragt beim ersten Start nach („Weitere Informationen“ → „Trotzdem ausführen“).
- **Updates:** Die installierte Version prüft beim Start und alle paar Stunden, ob es auf GitHub eine neue Version gibt. Dann erscheint oben „Update … verfügbar“; ein Klick lädt sie herunter und installiert sie mit einem kurzen Neustart (deine Daten bleiben erhalten). Von Hand: *Hilfe › Nach Updates suchen…*. Die portable Version zeigt nur den Hinweis und öffnet die Download-Seite. Dafür muss das GitHub-Repository öffentlich sein. MindTodo nutzt die Proxy-Einstellungen von Windows; verlangt ein Firmen-Proxy Benutzername und Passwort, fragt MindTodo danach und merkt sich die Anmeldung auf Wunsch verschlüsselt für das Windows-Konto (löschen unter *Hilfe › Nach Updates suchen…*).
- **Daten:** standardmäßig `Dokumente\MindTodo\Aufgaben.db` (wer schon MindWiki benutzt hat: weiter `Dokumente\MindWiki\Wiki.db`). Über *Datei › Neue Datei / Datei öffnen* kannst du weitere Dateien anlegen bzw. wechseln.
- **Speichern:** Alles speichert sofort; Strg+S (*Datei › Speichern*) speichert noch offene Eingaben auf der Stelle.
- **Sicherungen:** beim Start höchstens einmal pro Tag automatisch in `Sicherungen\` neben der Datei (die letzten 5 bleiben), außerdem vor jedem Update der Dateistruktur eine Kopie „…_vor-Update-vN“. Manuell: *Datei › Sicherung erstellen* (Strg+Umschalt+S) – am besten auf ein anderes Laufwerk, denn liegt die Datei auf einem Netzlaufwerk, liegen die automatischen Sicherungen mit dort. Zurückholen: *Datei › Datei öffnen* und die Sicherung wählen (oder die Sicherungsdatei an die Stelle der eigentlichen Datei kopieren, wenn niemand MindTodo offen hat).

### Anmeldung und Benutzer

- Beim Start meldet man sich mit **Benutzername und Passwort** an. Die Benutzer stehen in der MindTodo-Datei und gelten damit für alle, die sie benutzen.
- Jede Datei hat den **Admin** `admin`, anfangs mit dem Passwort `admin`. Solange es nicht geändert ist, erinnert ein Hinweis daran (oder: Benutzer-Menü oben rechts › *Passwort ändern*).
- Nur der Admin legt Benutzer an, setzt Passwörter zurück und löscht Benutzer (Benutzer-Menü › *Benutzer verwalten*). Die Rollen *Mitarbeiter* und *Bearbeiter* stammen aus MindWiki; für die Aufgaben unterscheiden sie sich nicht.
- **Gelöschte Benutzer** können sich nicht mehr anmelden; ihre Aufgaben und Kommentare bleiben erhalten. Der Name kann nicht neu vergeben werden.
- Die Rechte prüft der Hauptprozess, Passwörter werden nur als Hash gespeichert. Aber: Die Anmeldung schützt vor Versehen im Team, nicht die Datei selbst – wer die Datei direkt öffnen kann, kommt an den Inhalt. Das Admin-Passwort gut aufbewahren, es lässt sich nicht wiederherstellen.
- Im Beispiel gibt es die Zugänge `admin`/`admin`, `Anna`/`demo` und `Ben`/`demo`.

### Gemeinsam mit anderen nutzen

- **Eine Datei für alle:** Die MindTodo-Datei auf ein Netzlaufwerk bzw. eine Server-Freigabe legen (z. B. `\\server\IT\Aufgaben.db`). Jeder öffnet sie über *Datei › Datei öffnen*. Änderungen der anderen erscheinen nach ein bis zwei Sekunden von selbst. Alle sollten dieselbe MindTodo-Version verwenden.
- **Name:** Neue Aufgaben, Kommentare und Anhänge tragen den Benutzernamen, mit dem man angemeldet ist.

### Umstieg von MindWiki

- **Update:** Installierte MindWiki-Versionen bekommen MindTodo als normales Update angeboten. Es ersetzt die vorhandene Installation; zuletzt geöffnete Datei, Anmeldung und gemerkte Proxy-Zugänge bleiben erhalten (Einstellungen weiter in `%APPDATA%\MindWiki`).
- **Die Mind Map ist ausgeblendet:** Reiter *Mind Map*, Artikel, Suche, Letzte Änderungen, Papierkorb, Freigaben, Störungen und PDF-Export gibt es in MindTodo nicht mehr; Aufgaben zeigen keine Verknüpfung zu Artikeln mehr. Die Aufgaben selbst bleiben vollständig erhalten.
- **Mind-Map-Daten löschen:** Die Artikel der Mind Map bleiben zunächst unsichtbar in der Datei. Der Admin entfernt sie über das Benutzer-Menü (oder *Datei*) › **Mind-Map-Daten löschen…** – nach Nachfrage endgültig samt Abläufen, Steckbriefen, Anhängen, Bildern, Verlauf und Papierkorb. Vorher legt MindTodo eine Sicherung `…_vor-Mind-Map-Loeschen_….db` im Ordner `Sicherungen` an. Aufgaben, Benutzer und Einstellungen bleiben. Der Menüpunkt erscheint nur, solange es noch Mind-Map-Daten gibt.
- **Gemischter Betrieb:** Das Dateiformat ist gleich geblieben – MindWiki (ab 1.11) kann dieselbe Datei weiter öffnen. Nach *Mind-Map-Daten löschen* zeigt MindWiki dort eine leere Mind Map.

### Wichtigste Kürzel (F1 zeigt alle)

| Kürzel | Wirkung |
|---|---|
| Strg+F | Aufgaben filtern |
| Enter / Leertaste | Ausgewählte Karte öffnen |
| Rechtsklick, Umschalt+F10 | Kontextmenü der Aufgabe |
| Entf | Ausgewählte Karte löschen |
| h / m / n im Datumsfeld | Heute / morgen / Freitag nächste Woche |
| Strg+Enter | Kommentar senden, Lösung oder Begründung bestätigen |
| Strg+Klick in Notizen, Lösung oder Begründung | Link im Browser öffnen |
| Strg+N / Strg+O | Neue Datei / Datei öffnen |
| Strg+Umschalt+S | Sicherung erstellen |

## Entwicklung

Voraussetzung: Node.js 24.

```bash
npm install
npm run dev          # App mit Live-Neuladen starten
npm test             # Unit-Tests (Datenbank, Aufgaben, Layout)
npm run e2e          # baut und testet die echte App mit Playwright
npm run typecheck
npm run build:win    # Installer + portable .exe nach dist\
node scripts/make-icon.mjs   # App-Symbol neu erzeugen
```

Falls Electron beim ersten Start fehlt: `node node_modules/electron/install.js`.

**Mind Map wieder einblenden:** Der Code des früheren Wikis ist noch im Projekt. Mit der Umgebungsvariable `MINDTODO_WIKI=1` startet die App mit Mind Map, Artikeln, Suche, Freigaben usw. (siehe `src/main/features.ts`). Die meisten E2E-Tests laufen so; die Tests von MindTodo selbst starten mit `MINDTODO` aus `e2e/app.ts` ohne Mind Map.

### Windows-Programme auf GitHub bauen

Der Workflow `.github/workflows/windows-build.yml` baut Installer und portable .exe auf einem Windows-Rechner von GitHub:

- **Automatisch bei jeder Änderung auf `master`** (z. B. nach dem Mergen eines Pull Requests): Nach etwa 5 Minuten liegt der neue Stand im Release `v<Version>`. Gibt es das Release für die Version aus `package.json` noch nicht, wird es angelegt – die Beschreibung kommt aus dem passenden Abschnitt in `CHANGELOG.md`. Gibt es das Release schon, werden seine .exe-Dateien ersetzt. Der Download-Link [releases/latest](https://github.com/benni-252/MindWiki/releases/latest) zeigt damit immer den aktuellen Stand.
- **Pull Requests** werden zur Kontrolle gebaut; die .exe liegt im Lauf unter *Artifacts* als ZIP.
- **Von Hand:** *Actions › Windows-Build › Run workflow*.

Für eine neue Version `version` in `package.json` erhöhen und in `CHANGELOG.md` einen Abschnitt `## <Version>` ergänzen.

Das Repository heißt weiterhin `MindWiki`. Wird es auf GitHub umbenannt, leitet GitHub die alten Adressen weiter; `publish.repo` in `electron-builder.yml` und die Adressen in `src/main/updater.ts` sollten dann trotzdem angepasst werden. Die `appId` in `electron-builder.yml` bleibt `de.mindwiki.app`, damit Updates die vorhandene Installation ersetzen.

### Aufbau

- `src/main` – Electron-Hauptprozess: Datenbank (`db.ts`, `store.ts`, eingebautes `node:sqlite`), IPC (`ipc.ts`), Fenster/Menü (`index.ts`), Schalter für die Mind Map (`features.ts`)
- `src/preload` – stellt der Oberfläche die typisierte `window.wiki`-API bereit
- `src/shared/types.ts` – gemeinsame Typen und Liste der IPC-Methoden
- `src/main/tasks.ts`, `src/shared/tasks.ts` – Aufgaben (Buckets, Checklisten, Bezeichnungen, Kommentare, Anhänge); die Tabellen stehen in `OPTIONAL_TABLES` in `db.ts`, damit ältere Versionen die Datei weiter öffnen
- `src/renderer/src` – React-Oberfläche: `tasks/` (Board, Liste, Details), `dialogs/`; ausgeblendet: `mindmap/` (React Flow + Layout), `article/` (TipTap-Editor), `checklist/` (Abläufe)
