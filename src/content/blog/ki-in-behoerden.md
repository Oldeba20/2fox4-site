---
title: "KI in Behörden und Ämtern: lokal betrieben, datenschutzkonform eingeführt"
date: 2026-12-17
description: "KI in Behörden: Wo Ämter heute stehen, wofür KI sich eignet, warum lokale KI-Systeme so gefragt sind und was DSGVO und KI-Verordnung verlangen. Mit Fahrplan und FAQ."
cover:
  src: "/uploads/blog/ki-in-behoerden/cover.webp"
  alt: "KI in Behörden: Verwaltungsmitarbeiterin arbeitet am Abend im Amt mit einem KI-Assistenten, im Hintergrund ein kleiner Serverschrank"
categories:
  - ki
categoryNames:
  - "KI / AI"
draft: false
seoTitle: "KI in Behörden: lokal, sicher und DSGVO-konform"
seoDescription: "KI in Behörden und Ämtern: Einsatzfelder, lokale KI-Systeme im eigenen Rechenzentrum, Datenschutz nach DSGVO und Pflichten der KI-Verordnung. Mit Fahrplan, Tabellen und FAQ."
---

Montagmorgen im Bürgerbüro: dreißig Mails zum Personalausweis, ein Stapel Bauanträge, zwei Stellen unbesetzt. Genau hier kann KI in Behörden entlasten, und vielerorts ist sie längst kein Pilotprojekt mehr. Landesverwaltungen fassen Vermerke mit KI-Assistenten zusammen, Städte beantworten Bürgerfragen mit Chatbots, und erste Kommunen testen KI-Agenten, die Anträge auf Vollständigkeit prüfen. Gleichzeitig ist die Unsicherheit in vielen Ämtern groß: Welche Daten dürfen in ein KI-System? Muss die KI im eigenen Haus laufen? Und was verlangt die europäische KI-Verordnung von einer Stadtverwaltung oder einem Landratsamt?

In diesem Beitrag zeigen wir euch, wo die Verwaltung heute steht, welche Aufgaben sich für KI eignen, warum lokale KI-Systeme für Behörden besonders interessant sind und worauf es beim Datenschutz ankommt. Am Ende steht ein Fahrplan, mit dem ein Amt KI Schritt für Schritt einführen kann.

> **Kurz gesagt:** KI in Behörden entlastet vor allem bei Texten, Recherche, Bürgerauskünften und der Vorprüfung von Anträgen. Die Entscheidung bleibt beim Menschen: Vollautomatische Bescheide sind nur erlaubt, wo ein Gesetz das ausdrücklich zulässt. Lokale KI-Systeme, die im eigenen Rechenzentrum oder beim kommunalen IT-Dienstleister laufen, sind für personenbezogene und vertrauliche Daten oft der sicherste Weg. Datenschutzrechtlich braucht jeder Einsatz eine Rechtsgrundlage, einen klaren Zweck und dokumentierte Schutzmaßnahmen. Die KI-Verordnung verlangt schon heute, die KI-Kompetenz der Beschäftigten zu fördern, und Transparenz bei Chatbots. Strengere Pflichten für Hochrisiko-KI, etwa bei der Prüfung von Sozialleistungen, gelten ab dem 2. Dezember 2027.

## Wo steht KI in Behörden und Ämtern heute?

Viele Ämter nutzen KI längst. Laut einer Forsa-Umfrage unter Bürgermeisterinnen und Bürgermeistern aus dem Sommer 2026 setzt gut die Hälfte der Gemeinden KI bereits ein oder erprobt sie. Vorreiter sind vor allem die Länder und große Städte, die eigene KI-Assistenten für ihre Beschäftigten aufgebaut haben.

Einige Beispiele:

- **F13 in Baden-Württemberg:** Die KI-Assistenz der Landesverwaltung hilft beim Zusammenfassen, beim Schreiben von Vermerken und bei der Recherche. Sie läuft im Rechenzentrum der landeseigenen IT-Dienstleisterin und ist seit 2025 als [Open-Source-Software](https://www.baden-wuerttemberg.de/de/service/presse/pressemitteilung/pid/ki-assistenz-f13-wird-zur-open-source-software) für Bund, Länder und Kommunen verfügbar.
- **LLMoin in Hamburg:** ein Textassistent der Hamburger Verwaltung, den inzwischen auch Bremen, Niedersachsen, Sachsen-Anhalt und Rheinland-Pfalz nachnutzen.
- **MUCGPT in München:** der KI-Assistent der Landeshauptstadt, dessen Quellcode offenliegt.
- **KIPITZ beim Bund:** die zentrale KI-Plattform der Bundesverwaltung, betrieben vom ITZBund. Seit Dezember 2026 sollen Bundesbehörden sie vorrangig nutzen.

Für den Überblick gibt es den „Marktplatz der KI-Möglichkeiten“ (MaKI). Dort stellen zunächst vor allem Bundesbehörden ihre KI-Anwendungen vor, damit andere sie finden und nachnutzen können. Länder und Kommunen sollen folgen. Für ein kleines Amt ist das ein wichtiger Punkt: Niemand muss bei null anfangen.

Bemerkenswert ist das gemeinsame Muster. Fast alle großen Verwaltungs-KIs laufen auf Infrastruktur, die die Verwaltung selbst kontrolliert, häufig mit offenen Modellen. Der Grund ist eine Abwägung zwischen Datenschutz, Geheimhaltung und digitaler Souveränität.

## Wofür eignet sich KI in der Verwaltung?

KI ist in der Verwaltung dort stark, wo viel Text anfällt, Regeln klar sind und am Ende trotzdem ein Mensch entscheidet. Schwierig wird es überall dort, wo Ermessen ausgeübt oder über Rechte von Menschen entschieden wird.

| Einsatzfeld | Beispiel aus dem Amt | Typische Daten | Einschätzung |
|---|---|---|---|
| Texte entwerfen und vereinfachen | Anschreiben, Vermerke, Bescheidtexte in einfacher Sprache | oft personenbezogen | gut geeignet, mit Prüfung durch Sachbearbeitung |
| Zusammenfassen und Recherche | lange Stellungnahmen, Gesetzesänderungen, Ratsvorlagen | meist öffentlich oder intern | sehr gut geeignet |
| Bürgerauskunft per Chatbot | Öffnungszeiten, Unterlagen für den Personalausweis | öffentlich | gut geeignet, KI-Hinweis Pflicht |
| Wissenssuche intern | Dienstanweisungen, Satzungen, Verwaltungsvorschriften | intern | gut geeignet, oft als lokales System |
| Antragsvorprüfung | Vollständigkeit von Unterlagen prüfen | personenbezogen | möglich, Entscheidung bleibt beim Menschen |
| Leistungsentscheidungen | Anspruch auf Sozialleistungen bewerten | sensibel | Hochrisiko nach KI-Verordnung, nur mit strengen Auflagen |

Ein Bauamt, das eingehende Bauanträge von einer KI auf fehlende Unterlagen prüfen lässt, spart Zeit und Rückfragen. Ein Bürgerbüro, das Standardfragen über einen Chatbot beantwortet, entlastet das Telefon. Ein Ordnungsamt, das seine internen Dienstanweisungen über eine KI-Suche durchsuchbar macht, hilft vor allem neuen Kolleginnen und Kollegen. Das ersetzt die Sachbearbeitung nicht, es nimmt ihr Routine ab.

Was ein Bürger-Chatbot konkret kostet, welche kostenlosen Verbundlösungen es gibt und wie die Einführung in 90 Tagen gelingt, zeigen wir im Beitrag [KI-Chatbot für Kommunen](/blog/ki-chatbot-kommune/).

## Warum sind lokale KI-Systeme für Behörden so interessant?

Ein lokales KI-System ist eine KI-Anwendung, deren Sprachmodell auf Hardware läuft, die die Behörde selbst kontrolliert. Das kann ein Server im eigenen Rechenzentrum sein, ein System beim kommunalen IT-Dienstleister oder eine Landescloud. Die Eingaben verlassen dabei nicht die Infrastruktur der Verwaltung. Das ist der entscheidende Unterschied zu bekannten Cloud-Diensten, bei denen jede Anfrage an ein Rechenzentrum des Anbieters geht, häufig außerhalb der EU.

Vier Gründe sprechen dafür:

**Vertraulichkeit.** Dienstgeheimnisse und Verschlusssachen gehören nur in Systeme auf eigener oder eigens dafür freigegebener Infrastruktur. Bei externen Diensten sind nach den Leitlinien des Bundes im strengsten Fall nur öffentliche Daten erlaubt. Mit einem lokalen System können Beschäftigte auch mit internen Vorgängen arbeiten.

**Kein Drittlandtransfer.** Wenn die Daten das Haus nicht verlassen, entfallen viele Fragen rund um Datenübermittlungen in die USA oder andere Drittländer.

**Souveränität.** Ein Cloud-Anbieter kann Preise erhöhen, Modelle abschalten oder Nutzungsbedingungen ändern. Ein offenes Modell im eigenen Betrieb bleibt verfügbar, solange die Behörde es will.

**Nachnutzung.** Offene Lösungen wie F13 lassen sich übernehmen und anpassen. Das spart Entwicklungskosten, die eine einzelne Kommune nie stemmen könnte.

Technisch ist der Einstieg heute deutlich leichter als noch vor zwei Jahren. Offene Sprachmodelle laufen auf einem einzelnen gut ausgestatteten Server mit Grafikkarte, für kleinere Aufgaben reicht teils schon ein leistungsstarker Arbeitsplatzrechner. Auch die Bundesdruckerei bietet mit Assistent.iQ eine Behörden-KI an, die ohne Internetzugriff im eigenen Rechenzentrum betrieben werden kann. Wie lokale KI grundsätzlich funktioniert und welche Hardware ihr braucht, erklären wir ausführlich im Beitrag [Lokale KI für Unternehmen](/blog/lokale-ki-fuer-unternehmen/).

| Betriebsmodell | Wo laufen die Daten? | Geeignet für | Aufwand |
|---|---|---|---|
| Öffentlicher Cloud-Dienst | Rechenzentrum des Anbieters, oft außerhalb der EU | nur öffentliche Informationen | gering, aber wenig Kontrolle |
| EU-Cloud mit Auftragsverarbeitung | Rechenzentrum in der EU, vertraglich gebunden | interne und teils personenbezogene Daten, nach Prüfung | mittel |
| Landes- oder kommunale Rechenzentren | beim IT-Dienstleister der Verwaltung | personenbezogene und interne Daten | mittel, oft als gemeinsames Angebot |
| Lokales System im eigenen Haus | eigener Server der Behörde | auch vertrauliche Vorgänge | höher, volle Kontrolle |

### Lokal heißt nicht automatisch datenschutzkonform

So überzeugend lokale KI ist, sie löst nicht alle Fragen. Auch ein Modell im eigenen Keller verarbeitet personenbezogene Daten, und dafür gelten alle Regeln der DSGVO. Wer Akten unkontrolliert in eine KI-Wissensdatenbank kippt, schafft neue Risiken: Daten landen in Antworten für Kolleginnen und Kollegen, die sie nicht sehen dürften. Ein lokales System braucht deshalb dieselbe Sorgfalt wie jedes andere Fachverfahren, mit Rollen, Berechtigungen, Protokollierung und Löschkonzept.

![KI in Behörden: Welche Daten gehören in welches KI-System? Öffentliche, personenbezogene und vertrauliche Daten im Überblick](/uploads/blog/ki-in-behoerden/datenstufen.webp)

## Datenschutz: Was müssen Behörden beim KI-Einsatz beachten?

Die Datenschutzkonferenz von Bund und Ländern hat mit ihrer [Orientierungshilfe „Künstliche Intelligenz und Datenschutz“](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf) vom Mai 2024 eine Checkliste vorgelegt, die sich ausdrücklich auch an Behörden richtet. Im Oktober 2025 folgte eine weitere Orientierungshilfe zu KI-Systemen, die auf eigene Dokumente zugreifen (sogenannte RAG-Systeme). Daraus und aus der Praxis ergeben sich für den Alltag im Amt sechs Punkte.

**1. Gesetzliche Aufgabe und Rechtsgrundlage.** Eine Behörde darf personenbezogene Daten nur im Rahmen ihrer gesetzlich zugewiesenen Aufgaben verarbeiten. Bevor eine KI Bürgerdaten sieht, muss klar sein, für welche Aufgabe das geschieht und auf welcher Rechtsgrundlage.

**2. Fester Zweck und so wenig Daten wie möglich.** Für jede KI-Anwendung wird vorab festgelegt, wofür sie genutzt wird. Daten, die für diesen Zweck nicht nötig sind, bleiben draußen. Oft reicht es, Namen und Aktenzeichen vor der Eingabe zu entfernen.

**3. Verträge mit Dienstleistern.** Läuft das System nicht im eigenen Haus, braucht es einen Vertrag zur Auftragsverarbeitung. Bei Anbietern außerhalb der EU kommt die Prüfung der Datenübermittlung hinzu. Freie Verbraucherkonten von KI-Diensten sind für dienstliche Daten tabu.

**4. Der Mensch entscheidet.** Nach Artikel 22 DSGVO dürfen Entscheidungen mit Rechtswirkung nicht ausschließlich automatisiert fallen. Vollautomatische Verwaltungsakte erlaubt § 35a Verwaltungsverfahrensgesetz nur, wenn eine Rechtsvorschrift das zulässt und weder Ermessen noch Beurteilungsspielraum besteht. Eine KI darf also vorbereiten und vorschlagen, unterschreiben muss ein Mensch.

**5. Datenschutz-Folgenabschätzung.** Verarbeitet eine KI viele oder besonders sensible Daten, etwa im Sozial- oder Gesundheitsbereich, ist in der Regel eine Datenschutz-Folgenabschätzung nach Artikel 35 DSGVO nötig. Der behördliche Datenschutzbeauftragte gehört von Anfang an an den Tisch.

**6. Versteckte Daten in Dokumenten.** Word-Dateien enthalten oft Autorennamen, Kommentare und Änderungsverläufe. Vor dem Hochladen in ein KI-System sollten diese Metadaten entfernt werden.

Was diese Grundsätze für den Arbeitsalltag bedeuten, zeigen wir mit einer Datenschutz-Ampel im Beitrag [KI datenschutzkonform einsetzen](/blog/ki-datenschutzkonform-einsetzen/).

## Was verlangt die KI-Verordnung von Behörden?

Die europäische KI-Verordnung gilt für Behörden genauso wie für Unternehmen. Wer ein KI-System dienstlich einsetzt, ist in der Sprache des Gesetzes „Betreiber“. Mit dem sogenannten Digital Omnibus, der [Verordnung (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=de), hat die EU im Sommer 2026 mehrere Fristen verschoben. Der aktuelle Stand:

| Pflicht | Gilt seit oder ab | Was das für ein Amt bedeutet |
|---|---|---|
| KI-Kompetenz (Art. 4) | 2. Februar 2025, neu gefasst seit 27. Juli 2026 | Maßnahmen zur Förderung der KI-Kompetenz treffen, etwa Schulungen; ein Nachweis ist empfehlenswert |
| Transparenz (Art. 50) | 2. August 2026 | Bürgerinnen und Bürger müssen erkennen, dass sie mit einer KI sprechen. Betreibt oder entwickelt das Amt den Chatbot selbst, trifft es diese Pflicht direkt |
| KI-erstellte Texte zu öffentlichen Themen (Art. 50 Abs. 4) | 2. August 2026 | Kennzeichnung nötig, außer ein Mensch hat den Text geprüft und trägt die redaktionelle Verantwortung |
| Hochrisiko-KI (Anhang III) | 2. Dezember 2027 | z. B. KI, die Ansprüche auf öffentliche Unterstützungsleistungen prüft: strenge Auflagen |
| Grundrechte-Folgenabschätzung und Registrierung (Art. 27, Art. 26) | mit den Hochrisiko-Pflichten | Behörden prüfen vor dem Einsatz die Folgen für Grundrechte und melden die Nutzung in der EU-Datenbank |

Für die meisten Ämter sind heute zwei Dinge dringend: Schulungen und ein klarer Hinweis auf KI im Bürgerkontakt. Wie eine Schulung nach Artikel 4 aussehen kann und wie ihr sie belegt, steht in unserem Beitrag zur [KI-Schulung für Mitarbeiter](/blog/ki-schulung-mitarbeiter/). Die Hochrisiko-Regeln betreffen vor allem Fachverfahren, in denen KI an Entscheidungen über Leistungen mitwirkt. Wer dort plant, sollte die Zeit bis Ende 2027 nutzen.

## Wie führt eine Behörde KI Schritt für Schritt ein?

Erfolgreiche Projekte in der Verwaltung starten klein, beziehen früh alle Beteiligten ein und bauen dann aus. Ein bewährter Ablauf sieht so aus.

![Fahrplan für KI in Behörden: fünf Schritte von der Bestandsaufnahme bis zum Regelbetrieb](/uploads/blog/ki-in-behoerden/fahrplan.webp)

**1. Bestandsaufnahme.** Wo wird heute schon KI genutzt, offiziell oder still? Welche Aufgaben kosten am meisten Zeit? Oft zeigt sich, dass Beschäftigte privat genutzte Chatbots längst für dienstliche Texte einsetzen. Das ist das größte Datenschutzrisiko. Verbieten hilft dabei wenig. Was hilft, ist ein offizielles Angebot, das besser ist als der private Chatbot.

**2. Anwendungsfälle auswählen.** Zwei bis drei konkrete Fälle mit klarem Nutzen und geringem Risiko reichen für den Anfang. Gute Kandidaten sind interne Wissenssuche, Zusammenfassungen und Textentwürfe.

**3. Rahmen klären.** Datenschutzbeauftragte, IT-Sicherheit und Personalrat gehören früh dazu. Technische Systeme, die Verhalten oder Leistung von Beschäftigten erfassen können, sind in der Regel mitbestimmungspflichtig. Eine Dienstvereinbarung und eine schriftliche KI-Richtlinie schaffen Sicherheit für alle. Anregungen für den Aufbau liefert unser Beitrag zur [KI-Richtlinie](/blog/ki-richtlinie-unternehmen/), die Grundidee lässt sich gut auf Behörden übertragen.

**4. Pilot mit Schulung.** Ein begrenzter Pilot in einem Fachbereich, idealerweise mit einem lokalen System oder einer nachgenutzten Verwaltungslösung. Parallel werden die Beteiligten geschult, nicht nur im Bedienen, sondern auch im kritischen Prüfen der Ergebnisse.

**5. Auswerten und ausrollen.** Was hat Zeit gespart, wo gab es Fehler, was sagen die Beschäftigten? Erst danach folgt der Ausbau auf weitere Bereiche.

## Wie wir Behörden und Ämter bei KI begleiten

Viele Ämter wissen, dass sie mit KI anfangen sollten, aber nicht, wo. Dafür ist unsere [KI-Beratung](/leistungen/digitalisierungsberatung/) da, für Unternehmen genauso wie für Kommunen und öffentliche Einrichtungen. Nicht jede Aufgabe braucht KI, und nicht jedes Amt braucht ein eigenes Rechenzentrum. Manchmal lautet unser Rat deshalb: Nehmt die Lösung eures IT-Dienstleisters, statt etwas Eigenes aufzubauen.

Konkret begleiten wir Behörden bei diesen Schritten:

- **Use-Case-Workshop:** Gemeinsam mit den Fachbereichen finden wir die Aufgaben, bei denen KI wirklich entlastet, und trennen sie von solchen, bei denen sie mehr Risiko als Nutzen bringt. Am Ende habt ihr eine priorisierte Liste mit zwei bis drei Pilotfällen.
- **Datenschutz- und Betriebskonzept:** Wir klären mit eurem Datenschutzbeauftragten, welche Daten in welches System dürfen, und entwickeln daraus ein Konzept für Cloud, Rechenzentrum oder lokalen Betrieb, das euer Datenschutzbeauftragter mittragen kann.
- **Lokale KI-Systeme:** Wir prüfen, ob eine nachnutzbare Verwaltungslösung oder ein eigenes lokales System mit offenen Modellen passt, und begleiten den Pilotbetrieb.
- **KI-Schulungen für die Verwaltung:** Praxisnahe Schulungen an euren echten Vorgängen, mit Blick auf Bürgerdaten, DSGVO im Amt und die Pflichten aus der KI-Verordnung.

Ein Hinweis, weil die Frage oft kommt: Die BAFA-Förderung, mit der viele Unternehmen unsere Beratung bezuschussen lassen, gilt nicht für Behörden. Für Kommunen gibt es eigene Wege, etwa über Landesprogramme oder interkommunale Kooperationen. Auch hier helfen wir bei der Orientierung. Wir arbeiten deutschlandweit, vor Ort oder per Videokonferenz.

## Fazit: KI im Amt beginnt mit Vertrauen

KI in Behörden kann Beschäftigte spürbar entlasten, gerade dort, wo Personal fehlt und Akten sich stapeln. Damit Bürgerinnen und Bürger dem vertrauen, braucht es klare Regeln: Daten nur mit Rechtsgrundlage, Entscheidungen beim Menschen und Systeme, die die Verwaltung selbst kontrolliert. Lokale KI-Systeme und offene Verwaltungslösungen sind dafür eine solide Grundlage. Und der erste Schritt ist kleiner, als viele denken: ein Anwendungsfall, ein Pilot, eine Schulung.

Wer jetzt klein anfängt, Beschäftigte schult und Erfahrungen sammelt, ist gut vorbereitet, wenn Ende 2027 die strengeren Regeln für Hochrisiko-KI greifen. Wenn ihr dabei Begleitung möchtet, von der ersten Bestandsaufnahme bis zur Schulung, schreibt uns über die [Kontaktseite](/kontakt/).

## Häufige Fragen (FAQ)

<details>
<summary>Dürfen Behörden KI-Tools wie ChatGPT nutzen?</summary>
<p>Für öffentliche Informationen grundsätzlich ja, sofern die Behörde den Dienst freigegeben hat. Personenbezogene Daten, interne Vorgänge oder Dienstgeheimnisse gehören dagegen nicht in frei verfügbare Verbraucherdienste. Dafür braucht es freigegebene Systeme mit Vertrag zur Auftragsverarbeitung oder lokale KI-Systeme auf eigener Infrastruktur.</p>
</details>

<details>
<summary>Was ist ein lokales KI-System in der Verwaltung?</summary>
<p>Ein lokales KI-System ist eine KI-Anwendung, deren Sprachmodell auf Servern läuft, die die Behörde selbst kontrolliert, etwa im eigenen Rechenzentrum oder beim kommunalen IT-Dienstleister. Die Eingaben verlassen die Verwaltung nicht. Beispiele sind die KI-Assistenz F13 aus Baden-Württemberg oder Lösungen, die ohne Internetzugriff betrieben werden.</p>
</details>

<details>
<summary>Darf eine KI in einer Behörde Bescheide erlassen?</summary>
<p>Nur in engen Grenzen. Artikel 22 DSGVO verbietet Entscheidungen mit Rechtswirkung, die ausschließlich automatisiert fallen. Vollautomatische Verwaltungsakte sind nach § 35a Verwaltungsverfahrensgesetz nur erlaubt, wenn ein Gesetz das zulässt und weder Ermessen noch Beurteilungsspielraum besteht. In der Praxis bereitet die KI vor, die Entscheidung trifft ein Mensch.</p>
</details>

<details>
<summary>Welche Pflichten aus der KI-Verordnung gelten für Ämter schon heute?</summary>
<p>Seit 2025 müssen Behörden die KI-Kompetenz ihrer Beschäftigten fördern, etwa durch Schulungen. Seit dem 2. August 2026 müssen Menschen erkennen können, dass sie mit einer KI kommunizieren, zum Beispiel bei einem Chatbot. Die strengeren Pflichten für Hochrisiko-KI, etwa bei der Prüfung von Sozialleistungen, gelten ab dem 2. Dezember 2027.</p>
</details>

<details>
<summary>Braucht jede Kommune ein eigenes KI-System?</summary>
<p>Nein. Viele Kommunen nutzen Angebote ihres IT-Dienstleisters oder übernehmen offene Lösungen anderer Verwaltungen. Der Marktplatz der KI-Möglichkeiten zeigt, welche Anwendungen bereits im Einsatz sind. Ein eigenes lokales System lohnt sich vor allem, wenn viele vertrauliche Vorgänge verarbeitet werden sollen.</p>
</details>

<details>
<summary>Ist die KI-Beratung von 2fox4 für Behörden BAFA-förderfähig?</summary>
<p>Nein. Die BAFA-Förderung für Unternehmensberatungen richtet sich an Unternehmen, nicht an Behörden. Für Kommunen kommen andere Wege in Frage, etwa Landesprogramme oder Kooperationen mehrerer Kommunen. Wir beraten <a href="/leistungen/digitalisierungsberatung/">Behörden und Kommunen</a> gern dazu, welcher Weg für euch passt.</p>
</details>
