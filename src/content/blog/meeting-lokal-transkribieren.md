---
title: "Meeting lokal transkribieren: KI-Protokoll ohne Cloud in 6 Schritten"
date: 2026-11-27
description: "Meeting lokal transkribieren mit Whisper, noScribe oder aTrain: Welche Hardware du brauchst, welche Programme taugen und wie das KI-Protokoll ohne Cloud entsteht."
cover:
  src: "/uploads/blog/meeting-lokal-transkribieren/cover.webp"
  alt: "Meeting lokal transkribieren: Mini-PC mit Konferenzmikrofon im Büro, auf dem Monitor eine leuchtende Audiowelle"
categories:
  - tools
categoryNames:
  - "Tools"
draft: false
seoTitle: "Meeting lokal transkribieren: KI-Protokoll ohne Cloud"
seoDescription: "Meeting lokal transkribieren statt Cloud: Hardware, Whisper-Modelle, Programme wie noScribe und aTrain und eine Anleitung in 6 Schritten für kleine Unternehmen."
---

Ein Meeting lokal zu transkribieren heißt: Die Aufnahme verlässt nie deinen Rechner. Spracherkennung, Sprecherzuordnung und auf Wunsch auch die Zusammenfassung laufen auf eigener Hardware, ohne dass ein Cloud-Anbieter mithört. Für eine Arztpraxis, eine Kanzlei, ein Steuerbüro oder jeden Betrieb, der über vertrauliche Kundendaten spricht, ist das oft der entspannteste Weg zum KI-Protokoll. Die Werkzeuge dafür sind kostenlos oder günstig, und ein halbwegs aktueller Rechner reicht in vielen Fällen aus.

Im Beitrag [Meeting-Protokoll mit KI erstellen](/blog/ki-meeting-protokoll-erstellen/) haben wir gezeigt, welche Arten von Protokoll-Werkzeugen es gibt und was Datenschutz und Strafrecht verlangen. Die lokale Lösung kam dort nur kurz vor. Hier gehen wir in die Tiefe: Welche Hardware du brauchst, welche Programme sich für Nicht-Techniker eignen, wie der Ablauf Schritt für Schritt aussieht und wo die Grenzen liegen.

> **Kurz gesagt:** Lokale Transkription nutzt meist das frei verfügbare Spracherkennungsmodell Whisper von OpenAI, das unter MIT-Lizenz auf eigener Hardware läuft. Programme wie noScribe (Windows, macOS, Linux) oder aTrain (Windows, Linux) machen daraus eine Anwendung mit Oberfläche und Sprechererkennung. Mit Grafikkarte ist ein einstündiges Meeting in wenigen Minuten verschriftet, auf einem reinen Laptop-Prozessor kann es länger dauern als das Meeting selbst. Die Zusammenfassung erledigt ein lokales Sprachmodell. Wichtig: Lokal löst das Cloud-Problem, aber nicht die Pflicht, alle Beteiligten zu informieren und um Zustimmung zu bitten.

## Was bedeutet es, ein Meeting lokal zu transkribieren?

Lokale Transkription macht aus Sprache Text, und zwar auf einem Gerät, das du selbst kontrollierst: dein Arbeitsrechner, ein Mini-PC im Büro oder ein eigener Server. Im Gegensatz zu den eingebauten Funktionen in Teams, Google Meet oder Zoom wird die Audiodatei nicht an ein Rechenzentrum geschickt. Das Modell liegt als Datei auf deiner Festplatte und rechnet dort.

Ein vollständiges KI-Protokoll besteht aus drei Bausteinen, die du alle lokal betreiben kannst:

1. **Spracherkennung (Transkription):** Aus Ton wird Text. Der Standard dafür ist Whisper.
2. **Sprecherzuordnung (Diarisierung):** Das Programm erkennt, wann eine andere Person spricht, und markiert die Abschnitte als „Sprecher 1“, „Sprecher 2“ und so weiter. Häufig übernimmt das die Bibliothek pyannote.
3. **Zusammenfassung:** Ein Sprachmodell liest das Transkript und schreibt daraus Entscheidungen und Aufgaben. Lokal geht das zum Beispiel mit dem kostenlosen Programm Ollama und einem offenen Modell.

Die ersten beiden Schritte sind heute ausgereift und für Laien bedienbar. Der dritte Schritt ist der anspruchsvollste, weil lokale Sprachmodelle mehr Rechenleistung brauchen und bei langen Transkripten schneller an Grenzen stoßen als die großen Cloud-Modelle.

![Meeting lokal transkribieren: Ablauf von der Aufnahme über Whisper und Sprechererkennung bis zum Protokoll, alles auf dem eigenen Rechner](/uploads/blog/meeting-lokal-transkribieren/lokal-pipeline.webp)

## Lohnt sich lokale Transkription für deinen Betrieb?

Nicht für jeden. Wer ohnehin mit Microsoft 365 oder Google Workspace arbeitet, über unkritische Themen spricht und die Einstellungen sauber setzt, ist mit der eingebauten Funktion oft schneller am Ziel. Lokal lohnt sich vor allem dann, wenn mindestens einer dieser Punkte zutrifft:

- Ihr besprecht regelmäßig Gesundheits-, Mandanten- oder Personaldaten, etwa in einer Praxis, einer Kanzlei oder im Steuerbüro.
- Kunden oder Auftraggeber verlangen, dass Daten das Haus nicht verlassen.
- Du willst keine laufenden Lizenzkosten pro Person und hast einen passenden Rechner schon im Büro.
- Ihr nehmt Gespräche vor Ort auf, zum Beispiel Interviews, Baubesprechungen oder Vereinssitzungen, und braucht ohnehin eine Lösung außerhalb des Videotools.

| Kriterium | Cloud-Funktion im Videotool | Lokale Transkription |
|---|---|---|
| Wo liegen die Daten? | Beim Anbieter, je nach Vertrag in der EU oder weltweit | Ausschließlich auf deinem Gerät |
| Vertrag zur Auftragsverarbeitung | Nötig | Für die Transkription selbst nicht nötig, solange keine Daten abfließen |
| Kosten | Laufende Lizenz pro Person, teils im Tarif enthalten | Software oft kostenlos, einmalig Hardware |
| Einrichtung | Wenige Klicks | Ein bis zwei Stunden für die erste Installation |
| Tempo | Protokoll kurz nach Meetingende | Von Minuten bis über eine Stunde, je nach Hardware |
| Qualität der Zusammenfassung | Sehr gut | Gut, aber stärker abhängig von Modell und Rechner |
| Einwilligung der Teilnehmenden | Pflicht | Ebenfalls Pflicht |

Die letzte Zeile ist wichtig, und wir kommen weiter unten darauf zurück. Lokal heißt nicht rechtsfrei.

## Welche Hardware brauchst du für Whisper?

Whisper ist ein Spracherkennungsmodell, das OpenAI im September 2022 veröffentlicht hat. Die schnellere Variante turbo kam im September 2024 dazu. Code und Modellgewichte stehen laut [offiziellem GitHub-Projekt](https://github.com/openai/whisper) unter der MIT-Lizenz. Du darfst sie also auch kommerziell kostenlos nutzen. Es gibt das Modell in mehreren Größen. Je größer, desto genauer, aber auch desto langsamer und speicherhungriger.

| Modell | Parameter | Grafikspeicher (ca.) | Einsatz im Betrieb |
|---|---|---|---|
| tiny | 39 Mio. | ~1 GB | Tests, sehr schwache Geräte, für Deutsch meist zu ungenau |
| base | 74 Mio. | ~1 GB | Diktate mit klarer Aussprache |
| small | 244 Mio. | ~2 GB | Brauchbarer Einstieg auf Laptops ohne Grafikkarte |
| medium | 769 Mio. | ~5 GB | Gute Qualität, deutlich langsamer |
| large | 1.550 Mio. | ~10 GB | Höchste Genauigkeit, braucht starke Hardware |
| turbo | 809 Mio. | ~6 GB | Fast die Qualität von large bei mehrfachem Tempo |

Quelle der Zahlen ist die Modellübersicht im Whisper-Projekt. Laut OpenAI ist turbo eine optimierte Fassung von large-v3 und dort etwa achtmal so schnell wie large, gemessen allerdings mit englischer Sprache auf einer Rechenzentrums-Grafikkarte. Für deutsche Besprechungen mit mehreren Personen empfehlen wir dir in der Praxis das turbo-Modell oder large. Die kleinen Modelle verlieren bei Dialekt, Fachbegriffen und Durcheinanderreden schnell an Genauigkeit.

Was heißt das für deinen Rechner? Drei typische Szenarien:

- **PC mit NVIDIA-Grafikkarte:** Das ist die schnellste Variante. Die Entwickler von aTrain haben eine 22-minütige Aufnahme mit dem großen Modell inklusive Sprechererkennung auf einer älteren Gaming-Grafikkarte (RTX 2080 Ti) in unter zwei Minuten verarbeitet.
- **Mac mit Apple-Chip (M1 oder neuer):** Apple-Rechner nutzen ihren gemeinsamen Arbeitsspeicher auch für KI-Modelle. Wie schnell das geht, hängt stark vom Programm ab. Apps wie MacWhisper, die für Apple-Chips gebaut sind, nutzen die Grafikeinheit und sind entsprechend flott. Programme, die auf dem Mac nur den Prozessor nutzen, brauchen dagegen deutlich länger: Im aTrain-Test benötigte ein M1 für die 22-minütige Aufnahme gut 33 Minuten.
- **Laptop ohne Grafikkarte:** Funktioniert, braucht aber Geduld. Im selben Test von aTrain dauerte die 22-minütige Aufnahme auf einem Notebook-Prozessor gut 26 Minuten, also etwas länger als die Aufnahme selbst. Für ein einzelnes Protokoll pro Woche ist das okay: Du startest die Verarbeitung und machst in der Zeit etwas anderes.

Mehr zur Frage, welche Hardware für lokale KI insgesamt sinnvoll ist, findest du in unserem Beitrag [Lokale KI für Unternehmen](/blog/lokale-ki-fuer-unternehmen/).

## Welche Programme eignen sich für die lokale Transkription?

Whisper selbst ist ein Kommandozeilen-Werkzeug. Für den Büroalltag brauchst du eine Oberfläche. Diese vier Lösungen sehen wir in kleinen Betrieben am häufigsten:

| Programm | Systeme | Lizenz und Kosten | Sprechererkennung | Gut für |
|---|---|---|---|---|
| noScribe | Windows, macOS, Linux | Open Source (GPL-3.0), kostenlos | Ja, über pyannote | Interviews und Besprechungen, mit Editor zum Korrigieren |
| aTrain | Windows (Microsoft Store), Linux | Open Source (AGPL-3.0), kostenlos | Ja, über pyannote | Windows-Büros, besonders schnell mit NVIDIA-Grafikkarte |
| MacWhisper | macOS mit Apple-Chip | Kostenlose Basisversion, Pro-Funktionen gegen Einmalzahlung | In der Pro-Version | Mac-Nutzer, die eine besonders einfache Bedienung wollen |
| whisper.cpp | Alle Systeme | Open Source (MIT), kostenlos | Nur experimentell und nur mit englischen Modellen | Technisch versierte Nutzer, Automatisierung auf eigenem Server |

**noScribe** wurde ursprünglich für Interviews in der qualitativen Sozialforschung und im Journalismus entwickelt, also genau für das, was auch in Betrieben anfällt: mehrere Personen im Gespräch, deutsche Sprache, vertrauliche Inhalte. Laut [Projektseite](https://github.com/kaixxx/noScribe) läuft es vollständig lokal und bringt einen Editor mit, in dem du das Transkript gegen die Aufnahme abhören und korrigieren kannst.

**aTrain** stammt von Forschenden der Universität Graz. Die [Projektseite der Uni Graz](https://business-analytics.uni-graz.at/de/forschung/atrain/) betont, dass Aufnahmen und Transkripte vollständig offline auf dem eigenen Gerät verarbeitet und nicht ins Internet geschickt werden. Unter Windows installierst du es bequem über den Microsoft Store, unter Linux über Flathub. Für macOS gibt es laut [GitHub-Projekt](https://github.com/aTrainTranscription/aTrain) bisher keinen fertigen Installer, er steht dort erst auf der Planungsliste.

**MacWhisper** ist die bequemste Lösung für Mac-Nutzer und setzt einen Mac mit Apple-Chip voraus. Die Sprechererkennung läuft laut Herstellerangaben ebenfalls lokal auf dem Rechner, ist aber Teil der kostenpflichtigen Pro-Version.

Ein Hinweis zur Einrichtung: Die Modelle werden beim ersten Start einmalig aus dem Internet geladen. Danach arbeiten alle genannten Programme offline. Plane den ersten Download ein, die großen Modelle sind über einen Gigabyte groß.

## Anleitung: Meeting lokal transkribieren in 6 Schritten

Die folgenden Schritte beschreiben den Ablauf so, dass er mit noScribe, aTrain oder MacWhisper funktioniert. Die Menüs unterscheiden sich, das Prinzip ist gleich.

### 1. Gute Aufnahme sicherstellen

Die Qualität des Transkripts entscheidet sich am Mikrofon, nicht in der Software. Ein Laptop-Mikrofon am Kopfende des Tisches erfasst die Person gegenüber kaum. Besser ist eine Konferenz-Freisprecheinrichtung in der Tischmitte oder bei Videocalls die Aufnahmefunktion des Videotools, die jede Person über ihr eigenes Headset aufnimmt. Speichere die Aufnahme als MP3, M4A oder WAV. Ein kurzer Satz zu Beginn, wer am Tisch sitzt, hilft dir später beim Zuordnen der Sprecher.

### 2. Programm installieren und Modell wählen

Installiere das Programm und lade beim ersten Start das Modell herunter. Für deutsche Meetings wählst du die Sprache fest auf Deutsch, statt sie automatisch erkennen zu lassen. Das verhindert, dass das Modell bei einem englischen Fachbegriff plötzlich die Sprache wechselt. Als Modell nimmst du turbo oder large, auf schwacher Hardware zunächst small, um ein Gefühl für die Dauer zu bekommen.

### 3. Transkription mit Sprechererkennung starten

Lade die Aufnahme, schalte die Sprechererkennung ein und gib, wenn das Programm es anbietet, die Zahl der Personen an. Das verbessert die Zuordnung deutlich. Dann geht es los. Auf einem Laptop ohne Grafikkarte kann eine Stunde Meeting eine ganze Weile dauern. Am besten startest du die Verarbeitung direkt nach dem Termin und kümmerst dich in der Zwischenzeit um anderes.

### 4. Transkript prüfen und Sprecher benennen

Ersetze „Sprecher 1“ und „Sprecher 2“ durch Namen oder Rollen. Lies kritische Stellen gegen: Zahlen, Termine, Namen und Fachbegriffe. Gute Programme springen per Klick auf eine Textstelle an die passende Stelle in der Aufnahme. Das geht schneller als gedacht, weil du nur die heiklen Passagen abhörst.

### 5. Protokoll mit einem lokalen Sprachmodell erstellen

Jetzt wird aus dem Rohtext ein Protokoll. Lokal installierst du dafür zum Beispiel Ollama und ein offenes Sprachmodell, das zu deinem Arbeitsspeicher passt. Ein bewährter Auftrag lautet sinngemäß: „Fasse das folgende Besprechungstranskript zusammen. Gliedere nach Themen. Liste getrennt auf: Entscheidungen, Aufgaben mit verantwortlicher Person und Frist, offene Fragen. Erfinde nichts, was nicht im Transkript steht.“

Bei langen Besprechungen kann das Transkript zu groß für ein lokales Modell sein. Dann teilst du es in Abschnitte von etwa einer Viertelstunde, lässt jeden einzeln zusammenfassen und fügst die Ergebnisse am Ende zusammen. Wer es einfacher mag, nutzt für diesen Schritt das Transkript allein und schreibt die Kernpunkte selbst. Auch das spart schon viel Zeit, weil das Mitschreiben entfällt.

### 6. Prüfen, verteilen, löschen

Eine Person, die beim Termin dabei war, liest das Protokoll, bevor es rausgeht. Danach löschst du die Audiodatei und das wörtliche Transkript, sofern es keinen guten Grund gibt, sie aufzubewahren. Lokal heißt hier auch: Du bist selbst für das Löschen verantwortlich. Es gibt keine automatische Löschfrist wie in manchen Cloud-Tools. Unser Tipp: ein fester Ordner für Aufnahmen, den du jeden Freitag leerst.

![Meeting lokal transkribieren oder Cloud-Funktion nutzen: Entscheidungshilfe nach Vertraulichkeit, Hardware und Aufwand](/uploads/blog/meeting-lokal-transkribieren/lokal-oder-cloud.webp)

## Wo lokale Transkription an Grenzen stößt

Whisper ist gut, aber nicht fehlerfrei. Die [Model Card des Projekts](https://github.com/openai/whisper/blob/main/model-card.md) nennt selbst die typischen Schwächen. Drei davon begegnen uns in der Praxis immer wieder.

**Halluzinationen:** Das Modell schreibt manchmal Text, der so nie gesagt wurde. Nach unserer Erfahrung passiert das vor allem in langen Pausen, bei Hintergrundmusik oder Rauschen. Plötzlich steht da ein Satz, der wie eine Verabschiedung klingt, obwohl niemand etwas gesagt hat.

**Wiederholungen:** Bei schwierigen Passagen neigt Whisper dazu, denselben Satz mehrmals hintereinander auszugeben. Das fällt beim Lesen sofort auf und lässt sich schnell löschen, sollte aber nicht ungeprüft in ein Protokoll wandern.

**Dialekt und Sprachmix:** Die Genauigkeit schwankt laut Model Card je nach Akzent und Dialekt. Wer in einem Meeting ständig zwischen Deutsch und Englisch wechselt, bekommt nach unserer Erfahrung deutlich mehr Fehler als bei sauberem Hochdeutsch.

Dazu kommt die Zusammenfassung. Lokale Sprachmodelle, die auf einem normalen Bürorechner laufen, sind kleiner als die großen Cloud-Modelle. Sie übersehen eher eine Aufgabe oder verwechseln eine Idee mit einer Entscheidung. Deshalb liest immer ein Mensch gegen, egal wie gut das Ergebnis auf den ersten Blick aussieht.

## Was bleibt rechtlich zu beachten?

Ein Problem bist du lokal los: Es gibt keinen Dienstleister, der die Aufnahme speichert, auswertet oder damit trainiert. Damit entfällt für die Transkription selbst der Vertrag zur Auftragsverarbeitung, und die Frage nach Servern außerhalb der EU stellt sich nicht. Das war es aber auch. Alles andere aus unserem Grundlagenbeitrag zum KI-Protokoll gilt genauso:

- **Zustimmung nach § 201 StGB:** Wer das nichtöffentlich gesprochene Wort ohne Befugnis aufnimmt, macht sich strafbar. Das hängt an der Aufnahme, nicht am Speicherort. Auch für die lokale Transkription brauchst du die Zustimmung aller Beteiligten.
- **Information nach DSGVO:** Die Teilnehmenden müssen vorher wissen, dass aufgenommen und transkribiert wird, wozu und wie lange.
- **Betriebsrat:** Wenn es einen gibt, bestimmt er bei solchen Werkzeugen mit, auch wenn sie lokal laufen.
- **Gerätesicherheit:** Die Aufnahmen liegen jetzt bei dir. Festplattenverschlüsselung, ein Benutzerkonto mit Passwort und ein Ordner, auf den nicht das ganze Team zugreifen kann, sind Pflicht.
- **Netzwerkverkehr prüfen:** Achte darauf, dass das Programm nach dem Modell-Download wirklich offline arbeitet. Bei Open-Source-Programmen wie noScribe und aTrain ist das dokumentiert. Bei kommerziellen Apps lohnt ein Blick in die Datenschutzhinweise, etwa zu Absturzberichten oder Nutzungsstatistiken.

Wie du KI insgesamt sauber in deine Datenschutzorganisation einbindest, beschreibt unser [Praxis-Fahrplan für datenschutzkonforme KI](/blog/ki-datenschutzkonform-einsetzen/).

## Was kostet lokale Transkription wirklich?

Die Software ist in den meisten Fällen kostenlos. noScribe, aTrain und whisper.cpp sind Open Source. MacWhisper kostet für die Pro-Funktionen eine Einmalzahlung, kein Abo. Die eigentlichen Kosten liegen woanders.

**Hardware:** Wenn du schon einen Mac mit Apple-Chip oder einen PC mit aktueller NVIDIA-Grafikkarte im Büro hast, brauchst du nichts Neues. Wenn nicht, ist ein eigener Rechner nur für Transkription meist erst bei regelmäßigem Einsatz sinnvoll. Für ein, zwei Protokolle pro Woche reicht oft der vorhandene Laptop, wenn du mit Wartezeiten leben kannst.

**Einrichtungszeit:** Für die erste Installation, den Modell-Download und einen Probelauf solltest du ein bis zwei Stunden einplanen. Die lokale Zusammenfassung mit Ollama braucht noch einmal etwas Zeit zum Ausprobieren, bis du ein Modell und einen Auftragstext gefunden hast, die zu euren Besprechungen passen.

**Laufender Aufwand:** Pro Meeting kommen die Verarbeitungszeit des Rechners und ein paar Minuten Prüfung dazu. Updates der Programme spielst du selbst ein.

Ein Rechenbeispiel aus dem Alltag: Eine Physiotherapiepraxis hat jede Woche eine Teambesprechung von 45 Minuten. Bisher schreibt die Praxisleitung danach eine halbe Stunde lang das Protokoll. Mit lokaler Transkription startet sie die Verarbeitung auf dem Praxisrechner, prüft danach das Ergebnis in zehn Minuten und verschickt es. Das sind 20 Minuten pro Woche. Bei rund 46 Besprechungswochen im Jahr, also ohne Urlaub und Feiertage, kommen gut 15 Stunden weniger Schreibarbeit zusammen, ohne dass Patientendaten in einer Cloud landen. Die zwei Stunden für die Einrichtung sind nach etwa sechs Wochen wieder drin.

## Fazit: Lokal ist die ruhigere Lösung für vertrauliche Gespräche

Ein Meeting lokal zu transkribieren, ist heute keine Bastellösung mehr. Mit noScribe, aTrain oder MacWhisper bekommst du eine Oberfläche, Sprechererkennung und ein Modell, das deutsche Besprechungen ordentlich versteht. Wer über Patienten, Mandanten oder Personalthemen spricht, hat damit eine Lösung, bei der keine Aufnahme das Haus verlässt.

Der Preis dafür ist etwas mehr Eigenverantwortung: Du richtest ein, du prüfst, du löschst. Und die Spielregeln aus unserem Beitrag zum [KI-Meeting-Protokoll](/blog/ki-meeting-protokoll-erstellen/) gelten unverändert: vorher informieren, Zustimmung einholen, Ergebnis prüfen.

Du möchtest lokale Transkription in deinem Betrieb ausprobieren und weißt nicht, ob deine Hardware reicht oder welches Programm passt? In unserer [Digitalisierungsberatung](/leistungen/digitalisierungsberatung/) schauen wir uns das gemeinsam an und richten eine Lösung ein, die zu euren Besprechungen passt. Schreib uns gern über das [Kontaktformular](/kontakt/).

## Häufige Fragen (FAQ)

<details>
<summary>Lässt sich ein Meeting komplett ohne Internet transkribieren?</summary>
<p>Ja. Programme wie noScribe, aTrain oder MacWhisper laden das Spracherkennungsmodell beim ersten Start einmalig herunter. Danach läuft die Transkription vollständig offline auf deinem Rechner, die Aufnahme wird nicht an einen Server geschickt.</p>
</details>

<details>
<summary>Welches Whisper-Modell ist für deutsche Meetings am besten?</summary>
<p>Für Besprechungen mit mehreren Personen empfehlen wir das Modell <strong>turbo</strong> oder <strong>large</strong>. Turbo liefert fast die Qualität von large, ist aber deutlich schneller und braucht weniger Speicher. Die kleinen Modelle tiny und base sind für deutsche Meetings meist zu ungenau.</p>
</details>

<details>
<summary>Reicht ein normaler Laptop für die lokale Transkription?</summary>
<p>Ja, aber mit Wartezeit. Ohne Grafikkarte kann die Verarbeitung ungefähr so lange dauern wie die Aufnahme oder länger. Mit einem PC mit NVIDIA-Grafikkarte oder einem Mac mit Apple-Chip und einer dafür optimierten App wie MacWhisper ist ein Meeting oft in wenigen Minuten verschriftet.</p>
</details>

<details>
<summary>Braucht es bei lokaler Transkription noch die Zustimmung der Teilnehmenden?</summary>
<p>Ja. Nach § 201 StGB ist schon die Aufnahme des nichtöffentlich gesprochenen Wortes ohne Befugnis strafbar, egal wo sie gespeichert wird. Außerdem verlangt die DSGVO, dass alle vorher informiert werden. Lokal entfällt nur der Vertrag mit einem Cloud-Anbieter.</p>
</details>

<details>
<summary>Kann eine lokale KI auch die Zusammenfassung schreiben?</summary>
<p>Ja, zum Beispiel mit dem kostenlosen Programm Ollama und einem offenen Sprachmodell. Die Qualität hängt stark von Modell und Rechner ab. Bei langen Besprechungen hilft es, das Transkript in Abschnitte zu teilen. Ein Mensch sollte das Protokoll vor dem Versand immer prüfen.</p>
</details>
