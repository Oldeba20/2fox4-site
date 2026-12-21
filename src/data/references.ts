/**
 * Referenz-Projekte für /referenzen/.
 * Kategorien: "websites", "onlineshops" und "apps" — der Filter auf der
 * Übersichtsseite basiert auf `category` plus optional `alsoIn`
 * (ein Projekt kann so unter mehreren Filtern erscheinen, z. B. eine App
 * mit Web-App auch unter „Webseiten").
 *
 * Apps (category "apps") werden ohne Browser-Rahmen gezeigt: Die Karte
 * stellt drei Handys nebeneinander (mobileImage + die ersten zwei
 * mobileShots), statt „Live ansehen" gibt es Store-Links aus `app`.
 *
 * Reihenfolge: neueste zuerst.
 *
 * Klickbarkeit / Detail-Seiten:
 *   - Solange `featured: true` NICHT gesetzt ist, wird die Karte als
 *     reines Schaufenster-Tile gerendert (nicht klickbar, keine Detail-Seite).
 *   - Sobald eine Referenz auf `featured: true` gesetzt wird, MUSS sie auch
 *     `story` befüllen — dann generiert Astro automatisch eine Detail-Seite
 *     unter /referenzen/{slug}/ und die Karte wird klickbar.
 */

export type RefCategory = "websites" | "onlineshops" | "apps";

/** Store-Daten einer App-Referenz. */
export interface ReferenceApp {
  /** App-Store-Link (https://apps.apple.com/de/app/...) */
  ios?: string;
  /** Google-Play-Link (https://play.google.com/store/apps/details?id=...) */
  android?: string;
  /** App-Symbol (PNG, ca. 192 px), z. B. "/images/referenzen/<slug>-app-icon.png" */
  icon?: string;
  /** Optional: QR-Code für die Detailseite (nur Desktop sichtbar). `url` ist das
   *  Ziel, das im Code steckt (am besten eine Weiche, die je nach Handy in den
   *  passenden Store leitet). */
  qr?: { image: string; url: string };
  /** Schema.org applicationCategory, z. B. "LifestyleApplication" */
  schemaCategory?: string;
}

/** Eine ausführliche Case-Study, optional je Referenz. */
export interface ReferenceStory {
  /** Kurzbeschreibung der Ausgangssituation, 1-3 Sätze */
  challenge: string;
  /** Was wurde gemacht, 1-3 Sätze */
  solution: string;
  /** Optional: ein-Satz-Ergebnis */
  outcome?: string;
  /** Leistungs-Bullets: z. B. ["Webdesign", "WordPress-Plugin", "Flyer", "Messestand"] */
  scope: string[];
  /** Optional: zusätzliche Bilder (volle URLs) — z. B. Flyer-Foto, Messestand */
  extraImages?: Array<{ src: string; alt: string; caption?: string }>;
  /** Optional: externe Live-URL der Kundenseite */
  liveUrl?: string;
}

export interface Reference {
  /** URL-Slug (für /referenzen/[slug]/) */
  slug: string;
  /** Hauptkategorie (Label auf der Karte, Kartenart) */
  category: RefCategory;
  /** Optional: weitere Filter, unter denen die Referenz auch erscheint */
  alsoIn?: RefCategory[];
  /** Optional: Store-Links etc. — Pflicht bei category "apps" */
  app?: ReferenceApp;
  /** Optional: Slugs verwandter Case Studies (Hinweis „Dazu passt" auf der Detailseite) */
  related?: string[];
  /** Anzeige in der URL-Bar des Monitor-Mockups */
  domain: string;
  /** Hintergrund-Screenshot */
  image: string;
  /** Optional: Mobil-Screenshot als Basis-Pfad OHNE Endung, z. B.
   *  "/images/referenzen/<slug>-mobile". Erwartet werden drei WebP-Größen
   *  daneben: -240.webp, -360.webp, -540.webp (aus 1170px-Screenshot,
   *  Lanczos + leichtes Nachschärfen). Wenn gesetzt, zeigt das
   *  Monitor-Mockup unten rechts ein kleines Smartphone. */
  mobileImage?: string;
  /** Optional: weitere Handy-Screenshots von Unterseiten für den Abschnitt
   *  „So sieht es auf dem Handy aus" auf der Detailseite. `image` ist wieder
   *  ein Basis-Pfad ohne Endung (siehe lib/phone.ts). Die Startseite
   *  (mobileImage) wird dort automatisch als erstes Handy gezeigt. */
  mobileShots?: Array<{ image: string; label: string }>;
  /** Veröffentlichungsjahr als String, z. B. "2026". Bewusst nur Jahr,
   *  damit die Veröffentlichungs-Frequenz nicht abzählbar ist. */
  date: string;
  /** Anzeige-Titel */
  title: string;
  /** Untertext: Branche/Thema, z. B. "Beratung & Coaching".
   *  Bei Websites bewusst OHNE Technik-Nennung (kein Astro/WordPress/Custom Build).
   *  Bei Onlineshops bleibt das Shopsystem drin, z. B. "Shopware 6 · Onlineshop". */
  meta: string;
  /** Wenn true: Detail-Seite wird generiert, Karte ist klickbar. Sonst Schaufenster-Tile. */
  featured?: boolean;
  /** Case-Study-Inhalt, falls featured */
  story?: ReferenceStory;
  /** Optional: externe Live-URL der Kundenseite. Wenn gesetzt, zeigt die Karte
   *  ein „Live ansehen"-Badge rechts in der Beschreibung (öffnet in neuem Tab,
   *  Follow-Link). Nur für geprüft aktive, unproblematische Seiten setzen. */
  liveUrl?: string;
}

export const references: Reference[] = [
  {
    slug: "kg-tech",
    category: "onlineshops",
    domain: "kg-tech.de",
    image: "/images/referenzen/kg-tech.jpg",
    mobileImage: "/images/referenzen/kg-tech-mobile",
    mobileShots: [
      { image: "/images/referenzen/kg-tech-mobile-produkt", label: "Produktseite mit Ausführungen" },
      { image: "/images/referenzen/kg-tech-mobile-granit", label: "Granit-Partnershop" },
    ],
    date: "2026",
    title: "KG-Tech Landtechnik",
    meta: "WooCommerce · Onlineshop",
    liveUrl: "https://www.kg-tech.de",
    featured: true,
    story: {
      challenge:
        "KG-Tech Landtechnik aus Hessisch Oldendorf verkauft Frontlader-Anbaugeräte, Hydraulik, Grünland- und Weidetechnik an Landwirte in Deutschland und Österreich. Der alte Shop lief auf einem Baukastensystem und kam an seine Grenzen: Versandkosten waren pro Artikel fest eingetragen, egal ob eine Schaufel mit 300 kg per Spedition kam, der eigene Fahrer sie in der Region auslieferte oder der Kunde sie abholte. Die Kunden wollen schnell und ohne Umwege das passende Gerät finden, auch am Handy.",
      solution:
        "Wir haben den Shop komplett neu aufgebaut: rund 240 Produkte mit über 500 Ausführungen, 139 Kategorien und mehr als 600 Bildern aus dem alten System übernommen. Die Gestaltung ist bewusst schlicht und gut lesbar, mit großem Mega-Menü, Angebots-Slider auf der Startseite und klaren Ausführungstabellen auf den Produktseiten.\n\nHerzstück ist ein eigenes Versandmodul mit sieben Versandarten: Paket, Spedition, Großgeräte, Herstellerversand, Staffelpreise für Weidepanels, Granit-Teile und die Tour des eigenen Fahrers im Umkreis von 150 km. Der Warenkorb berechnet die Versandkosten automatisch und wählt die Fahrertour nur, wenn sie günstiger ist. Abholung vor Ort ist kostenlos. Der Granit-Partnershop mit 10 % Kundenvorteil ist jetzt prominent eingebunden. Aufgebaut wurde alles parallel auf einer Testumgebung, umgeschaltet erst nach der Freigabe durch KG-Tech. Alle alten Adressen leiten auf die passenden neuen Seiten weiter.",
      outcome:
        "Der neue Shop ist seit Dezember 2026 online. KG-Tech legt neue Artikel und Preise selbst an.",
      scope: [
        "Shop-Relaunch & Design",
        "Datenübernahme aus dem alten Shop",
        "Eigenes Versandmodul",
        "Mega-Menü & Angebots-Slider",
        "Granit-Partnershop eingebunden",
        "Umzug & Weiterleitungen für Google",
      ],
      liveUrl: "https://www.kg-tech.de",
    },
  },
  {
    slug: "pflegeheime-waldfrieden",
    category: "websites",
    domain: "pflegeheime-waldfrieden.de",
    image: "/images/referenzen/pflegeheime-waldfrieden.jpg",
    mobileImage: "/images/referenzen/pflegeheime-waldfrieden-mobile",
    mobileShots: [
      { image: "/images/referenzen/pflegeheime-waldfrieden-mobile-winzlar", label: "Haus Winzlar" },
      { image: "/images/referenzen/pflegeheime-waldfrieden-mobile-kosten", label: "Kosten nach Pflegegrad" },
    ],
    date: "2026",
    title: "Pflegeheime Waldfrieden",
    meta: "Pflegeheim",
    liveUrl: "https://pflegeheime-waldfrieden.de",
    featured: true,
    story: {
      challenge:
        "Die Pflegeheime Waldfrieden sind ein Familienbetrieb, gegründet 1978, mit zwei Häusern in Rehburg-Loccum: eines mitten im Ortskern von Loccum, eines in Winzlar im Grünen, dort mit einem geschützten Bereich für Menschen mit Demenz. Die alte Website war in die Jahre gekommen und musste im Herbst 2026 vom Netz, weil die Software darunter nicht mehr sicher war. Wer einen Pflegeplatz sucht, ist oft unter Druck und braucht schnell drei Dinge: eine Telefonnummer, die Kosten und einen ehrlichen Eindruck vom Haus.",
      solution:
        "Weil die alte Seite nicht mehr erreichbar war, haben wir ihre Inhalte aus dem Internet-Archiv geborgen und mit der Geschäftsführung Seite für Seite neu geschrieben. Die Gestaltung ist barrierearm: große Grundschrift, ein Umschalter für die Schriftgröße, kräftige Kontraste und die Telefonnummern beider Häuser ganz oben auf jeder Seite. Loccum und Winzlar haben je eine eigene Seite. Pflegesätze und Eigenanteile stehen offen auf der Kostenseite, auf Handy und Tablet als Karten je Pflegegrad statt als breite Tabelle.\n\nDie Stellenangebote haben einen eigenen Menüpunkt, Anfragen kommen über ein schlankes Formular direkt beim Heim an. Das Logo haben wir aus dem Original als scharfe Vektorgrafik nachgezeichnet. Die Seite kommt ohne Cookies und ohne externe Dienste aus, auch die Schriften liegen auf dem eigenen Server.",
      outcome:
        "Die neue Website ist seit Dezember 2026 online.",
      scope: [
        "Relaunch & Webdesign",
        "Barrierearme Gestaltung",
        "Texte mit der Geschäftsführung",
        "Eigene Seiten je Haus",
        "Kostentabellen für Handy & Tablet",
        "Anfrageformular & Stellenangebote",
      ],
      liveUrl: "https://pflegeheime-waldfrieden.de",
    },
  },
  {
    slug: "healthy-horizons",
    category: "websites",
    domain: "healthy-horizons.de",
    image: "/images/referenzen/healthy-horizons.jpg",
    mobileImage: "/images/referenzen/healthy-horizons-mobile",
    mobileShots: [
      { image: "/images/referenzen/healthy-horizons-mobile-kurse", label: "Kurse & Termine" },
      { image: "/images/referenzen/healthy-horizons-mobile-freebie", label: "Landingpage Gratis-Audio" },
    ],
    date: "2026",
    title: "Healthy Horizons",
    meta: "Yoga & Entspannung",
    liveUrl: "https://healthy-horizons.de",
    featured: true,
    story: {
      challenge:
        "Helena Stolle gibt in Apelern und Bad Nenndorf Yin Yoga, Entspannungstraining und Burnout-Beratung. Ihre Website hatten wir schon 2025 gebaut. Seitdem hatte sich ihr Angebot verändert: Die Kinderkurse sind weggefallen, Yin Yoga steht im Mittelpunkt. Die alte Seite zeigte noch das frühere Programm, ließ sich nur noch mühsam pflegen und bot keinen Weg, aus Besuchern Newsletter-Leser zu machen.",
      solution:
        "Beim Relaunch haben wir die Seite komplett neu gestaltet: Pflaume, Gold und Creme, weiche Formen und viel Ruhe. Helena kann Texte, Kurstermine und Blogbeiträge jetzt im normalen WordPress-Editor selbst ändern, Kopf- und Fußbereich pflegt sie an einer einzigen Stelle. Die Angebote sind übersichtlicher gebündelt: PMR und Autogenes Training auf einer Seite, Workshops, Retreats und Klangmassage auf einer anderen. Das Kontaktformular haben wir selbst gebaut, mit Spamschutz ohne Drittanbieter.\n\nNeu ist „Den Tag hinter dir lassen“: eine Landingpage, über die man sich per Double-Opt-in für ein kostenloses 22-Minuten-Audio mit Kurzanleitung anmeldet. Die Willkommensmail verschickt CleverReach automatisch. Alle alten Adressen leiten auf die passenden neuen Seiten weiter, damit bestehende Google-Platzierungen nicht verloren gehen.",
      outcome:
        "Die neue Website ist seit Dezember 2026 online.",
      scope: [
        "Relaunch & Webdesign",
        "Selbst pflegbar im WordPress-Editor",
        "Landingpage mit Gratis-Audio",
        "Newsletter-Automation",
        "Eigenes Kontaktformular",
        "Weiterleitungen für Google",
      ],
      liveUrl: "https://healthy-horizons.de",
    },
  },
  {
    slug: "lumioart",
    category: "onlineshops",
    domain: "lumioart.de",
    image: "/images/referenzen/lumioart.jpg",
    mobileImage: "/images/referenzen/lumioart-mobile",
    mobileShots: [
      { image: "/images/referenzen/lumioart-mobile-gedenktafel", label: "Produktseite Gedenktafel" },
      { image: "/images/referenzen/lumioart-mobile-gestalter", label: "Gestalter mit Live-Vorschau" },
    ],
    date: "2026",
    title: "Lumioart",
    meta: "Astro · Onlineshop",
    liveUrl: "https://lumioart.de",
    featured: true,
    story: {
      challenge:
        "Lumioart ist unser eigener Shop für personalisierte Unikate aus Sachsenhagen. Im Mittelpunkt stehen Gedenktafeln und Grabmarkierungen aus Naturschiefer, in die wir das Foto eines verstorbenen Tieres lasern. Wer so ein Stück bestellt, möchte vorher genau wissen, wie es aussehen wird. Und die meisten Besucher kommen über Facebook und Instagram, also vom Handy.",
      solution:
        "Im Gestalter lädt man ein Foto hoch und gibt Name, Daten und Text ein. Die Live-Vorschau zeigt die Tafel maßstabsgetreu, den Hintergrund des Fotos entfernt der Gestalter direkt im Browser. Am Handy geht das Schritt für Schritt. Wer eine Gedenktafel in den Warenkorb legt, kann mit einem Klick die passende Grabmarkierung mit demselben Motiv dazulegen.\n\nSelbst gebaut haben wir auch die Kasse (PayPal und Vorkasse), Gutscheine, Bewertungen mit Kundenfotos und eine Besucherstatistik ohne Cookies. Bestellungen landen automatisch in der Warenwirtschaft, für Google Shopping gibt es einen täglich aktualisierten Produktfeed. Dazu kommen Themenseiten für Hunde, Katzen und Kleintiere, Ratgeberartikel und eine Landingpage für Werbeanzeigen.",
      outcome:
        "Lumioart ist im November 2026 gestartet. Jede Bestellung wird einzeln bei uns graviert. Für die sozialen Netzwerke haben wir Reels produziert.",
      scope: [
        "Shop-Konzept & Design",
        "Gestalter mit Live-Vorschau",
        "Freistellen im Browser",
        "Kasse mit PayPal & Vorkasse",
        "Google-Shopping-Feed",
        "Reels & Anzeigen",
      ],
      liveUrl: "https://lumioart.de",
    },
  },
  {
    slug: "eulenwart",
    category: "websites",
    domain: "eulenwart.de",
    image: "/images/referenzen/eulenwart.jpg",
    mobileImage: "/images/referenzen/eulenwart-web-mobile",
    mobileShots: [
      { image: "/images/referenzen/eulenwart-web-mobile-ki", label: "KI-Assistent zum Ausprobieren" },
      { image: "/images/referenzen/eulenwart-web-mobile-anleitungen", label: "Erklärvideos" },
    ],
    date: "2026",
    title: "Eulenwart",
    meta: "Produkt-Website & Web-App · Vereinsverwaltung",
    liveUrl: "https://eulenwart.de",
    related: ["eulenwart-app"],
    featured: true,
    story: {
      challenge:
        "In vielen Vereinen verteilen sich die Unterlagen auf private Postfächer und lose Listen. Mit jedem Vorstandswechsel geht Wissen verloren: Wo liegt der Mietvertrag fürs Vereinsheim, wer hat die Rechnung der Druckerei freigegeben? Deshalb haben wir Eulenwart entwickelt, eine Vereinsverwaltung mit KI. Die Website sollte Vorständen zeigen, wie die Arbeit damit im Alltag aussieht, ohne dass sie sich erst anmelden müssen.",
      solution:
        "Auf eulenwart.de lässt sich alles direkt ausprobieren: Dokumente in den Eingangskorb ziehen, dem KI-Assistenten Eule Beispielfragen stellen und die Antworten samt Quelle lesen. Ein Erklärvideo zeigt die Software in 100 Sekunden. Anleitungen und Ratgeberartikel für Vorstände ergänzen wir laufend. Die Preise stehen offen auf der Seite, gestaffelt nach Mitgliederzahl. Ein Kasten „Auf einen Blick“ fasst das Wichtigste so zusammen, dass auch KI-Suchmaschinen es sauber wiedergeben können.\n\nDahinter steht die Web-App für den Vorstand: Mitglieder, Beiträge und Lastschriften, ein Eingangskorb für Belege, Rechnungsfreigaben nach dem Vier-Augen-Prinzip, Budget, Termine und Online-Abstimmungen.",
      outcome:
        "Website und Web-App laufen seit Oktober 2026. Vereine können Eulenwart 14 Tage kostenlos testen, ohne Zahlungsdaten anzugeben.",
      scope: ["Produktkonzept", "Marke & Logo", "Website mit Mitmach-Demo", "Erklärvideos & Ratgeber", "Web-App für den Vorstand", "KI-Assistent mit Quellen"],
      extraImages: [
        { src: "/images/referenzen/eulenwart-webapp.jpg", alt: "Übersicht der Eulenwart-Web-App im Demoverein", caption: "Die Web-App für den Vorstand, hier im Demoverein mit erfundenen Daten" },
      ],
      liveUrl: "https://eulenwart.de",
    },
  },
  {
    slug: "eulenwart-app",
    category: "apps",
    domain: "eulenwart.de",
    image: "/images/referenzen/eulenwart.jpg",
    mobileImage: "/images/referenzen/eulenwart-mobile",
    mobileShots: [
      { image: "/images/referenzen/eulenwart-mobile-abstimmung", label: "Abstimmung" },
      { image: "/images/referenzen/eulenwart-mobile-eule", label: "Frag die Eule" },
      { image: "/images/referenzen/eulenwart-mobile-rechnung", label: "Rechnung freigeben" },
    ],
    date: "2026",
    title: "Eulenwart App",
    meta: "iOS & Android · Vereinsverwaltung",
    app: {
      ios: "https://apps.apple.com/de/app/eulenwart-vereinssoftware/id6828592697",
      android: "https://play.google.com/store/apps/details?id=de.eulenwart.app",
      icon: "/images/referenzen/eulenwart-app-icon.png",
      schemaCategory: "BusinessApplication",
    },
    related: ["eulenwart"],
    featured: true,
    story: {
      challenge:
        "Mit der Web-App von Eulenwart arbeitet der Vorstand am Rechner. Vieles im Verein passiert aber unterwegs: Eine Rechnung kommt rein, ein Termin fällt aus, eine Abstimmung läuft ab. Also haben wir Eulenwart auch als App für iPhone und Android gebaut, für den Vorstand und für die Mitglieder.",
      solution:
        "Die App bringt das Wichtigste aufs Handy: Termine mit Zu- und Absage, Abstimmungen, Rundmails, freigegebene Dokumente, den Mitgliedsausweis mit QR-Code und „Frag die Eule“. Vorstände fotografieren Belege gleich vor Ort oder geben Rechnungen frei. Die App arbeitet mit denselben Daten wie die Web-App.\n\nSie lässt sich mit Face ID oder Fingerabdruck absichern. Push-Nachrichten enthalten keine persönlichen Daten. Store-Einträge, Datenschutzangaben und die Einreichung bei Apple und Google haben wir ebenfalls übernommen.",
      outcome:
        "Seit Anfang November 2026 steht die App im App Store und bei Google Play.",
      scope: ["App-Konzept", "iOS- & Android-App", "Store-Einreichung bei Apple & Google", "Beleg per Kamera", "Schutz per Face ID & Fingerabdruck", "Push ohne persönliche Daten"],
    },
  },
  {
    slug: "renaissance-stadthagen",
    category: "websites",
    domain: "stadthagen-renaissance.de",
    image: "/images/referenzen/renaissance-stadthagen-2026.jpg",
    mobileImage: "/images/referenzen/renaissance-stadthagen-2026-mobile",
    mobileShots: [
      { image: "/images/referenzen/renaissance-stadthagen-2026-mobile-konzertreihe", label: "Konzertreihe" },
      { image: "/images/referenzen/renaissance-stadthagen-2026-mobile-das-mausoleum", label: "Das Mausoleum" },
    ],
    date: "2026",
    title: "Renaissanceverein Stadthagen",
    meta: "Vereins-Website · Mausoleum",
    liveUrl: "https://www.stadthagen-renaissance.de",
    featured: true,
    story: {
      challenge:
        "Der Renaissance Stadthagen e.V. betreut das Mausoleum an der St.-Martini-Kirche mit dem Bronzeensemble von Adriaen de Vries. Dazu organisiert er Führungen, eine Konzertreihe und einen offenen Stammtisch. Die bisherige Website war über die Jahre gewachsen, aufwendig zu pflegen und abzusichern. Auch ihr Erscheinungsbild passte nicht mehr zu einem Kunstwerk von europäischem Rang.",
      solution:
        "Für den Neustart haben wir ein ruhiges, museales Design entwickelt: heller Papierton, das Rot aus dem Vereinslogo und eine klassische Schrift, die zur Renaissance passt. Ganz oben auf der Startseite steht, was Besucher zuerst wissen wollen: Öffnungszeiten, Sonderöffnungstage, Eintritt und Treffpunkt. Abgelaufene Termine verschwinden von selbst. Die Seiten zum Mausoleum und zu Adriaen de Vries führen Kapitel für Kapitel durch Geschichte und Kunstwerk. Auf der Seite zur Konzertreihe stehen Programm und Kartenverkauf; der Ticketshop lädt erst, wenn man ihn öffnet. Der Mitgliedsantrag läuft direkt online, mit Prüfung der Bankverbindung und automatischer Eingangsbestätigung. Von der Startseite geht es außerdem zur Renaissance-Rallye, die wir ebenfalls gebaut haben. Die Seite kommt ohne Cookies aus und lässt sich per Klick auf Englisch, Niederländisch, Dänisch und Schwedisch lesen. Alle alten Adressen und Dokumente bleiben erreichbar.",
      outcome:
        "Seit Oktober 2026 ist der neue Auftritt online. Links aus alten Newslettern und Depeschen funktionieren weiterhin.",
      scope: [
        "Relaunch & Webdesign",
        "Besucherinfos mit Sonderöffnungszeiten",
        "Konzertreihe & Tickets",
        "Online-Mitgliedsantrag",
        "Mehrsprachig lesbar",
        "Umzug mit Weiterleitungen",
      ],
      liveUrl: "https://www.stadthagen-renaissance.de",
    },
  },
  {
    slug: "alena-schoessler",
    category: "websites",
    domain: "alena-schoessler.de",
    image: "/images/referenzen/alena-schoessler.jpg",
    mobileImage: "/images/referenzen/alena-schoessler-mobile",
    mobileShots: [
      { image: "/images/referenzen/alena-schoessler-mobile-termine", label: "Termine mit Jahresübersicht" },
      { image: "/images/referenzen/alena-schoessler-mobile-muck-und-pipp", label: "Kinderbuch Muck & Pipp" },
    ],
    date: "2026",
    title: "Alena Schößler — Lerntherapie",
    meta: "Lerntherapie & Selbstbehauptung",
    liveUrl: "https://alena-schoessler.de",
    featured: true,
    story: {
      challenge:
        "Alena Schößler arbeitet in Hilden als Lerntherapeutin, gibt Selbstbehauptungskurse für Kinder und berät Familien systemisch. Ihre erste Website hatten wir 2024 gebaut. Inzwischen war die Technik dahinter aufwendig abzusichern, die Kurstermine ließen sich nur umständlich pflegen, und mit ihrem Kinderbuch „Muck & Pipp und das Mutfunkeln“ war ein neues Thema dazugekommen.",
      solution:
        "Wir haben die Seite von Grund auf neu gebaut, schlank und ohne Baukasten. Das neue Design in Aubergine und Petrol nimmt die Farbe aus Alenas Logo auf. Alle Texte, Blogartikel und Adressen sind erhalten geblieben, damit Eltern und Google sie weiter finden. Auf der Startseite laufen ihre Google-Bewertungen als ruhiges Band durch, das Kinderbuch hat eine eigene Seite mit Kurzvideo und Link zur Buchseite.\n\nHerzstück ist der neue Terminbereich: eine Jahresübersicht, in der die Kurse neben den Schulferien in NRW stehen, dazu ein Kalender-Abo fürs Handy und ein Rückblick auf vergangene Kurse. Neue Termine trägt Alena selbst in einem eigenen Verwaltungsbereich ein, gesichert mit Zwei-Faktor-Anmeldung. Wer dort ein KI-Bild hochlädt, muss es kennzeichnen, auf der Seite erscheint es dann mit Hinweis. Die Website kommt ohne Tracking aus.",
      outcome:
        "Die neue Website ist seit Ende November 2026 online.",
      scope: [
        "Relaunch & Webdesign",
        "Terminbereich mit Jahresübersicht",
        "Verwaltung mit Zwei-Faktor-Anmeldung",
        "Google-Bewertungen auf der Startseite",
        "Seite zum Kinderbuch",
        "Blog & Adressen übernommen",
      ],
      liveUrl: "https://alena-schoessler.de",
    },
  },
  {
    slug: "kultur-stadthagen",
    category: "websites",
    domain: "kultur-stadthagen.de",
    image: "/images/referenzen/kultur-stadthagen.jpg",
    mobileImage: "/images/referenzen/kultur-stadthagen-mobile",
    mobileShots: [
      { image: "/images/referenzen/kultur-stadthagen-mobile-programm", label: "Saisonprogramm" },
      { image: "/images/referenzen/kultur-stadthagen-mobile-kuenstler", label: "Archiv „Zu Gast bei uns“" },
    ],
    date: "2026",
    title: "Kultur Stadthagen e.V.",
    meta: "Vereins-Website · Konzertreihe",
    liveUrl: "https://www.kultur-stadthagen.de",
    featured: true,
    story: {
      challenge:
        "Seit 1978 holt der Kultur Stadthagen e.V. Kammermusik und Klavierabende in den Kaminsaal des Stadthagener Schlosses. Die bisherige Website stammte von 2014, war auf dem Handy kaum zu bedienen und zeigte im Herbst 2026 noch die vergangene Saison. Karten ließen sich online nicht reservieren, und neue Konzerte einzustellen war mühsam.",
      solution:
        "Das neue Design orientiert sich am gedruckten Programmheft: Papierton, tiefes Schwarz und das Rot aus dem Vereinslogo. Die Startseite zeigt das nächste Konzert mit Countdown, darunter folgen alle Termine der Saison, filterbar nach Sparten. Jedes Konzert öffnet sich in einem eigenen Fenster mit Besetzung und Preisen. Von dort lässt es sich in den eigenen Kalender übernehmen oder teilen. Karten reservieren Besucher über ein Formular, bei den Kinderkonzerten auch als Familienkarte. Die Anfrage geht per E-Mail an die Geschäftsführung, bezahlt wird an der Abendkasse. Eine Übersichtskarte zeigt Spielorte und Vorverkaufsstellen. Neu ist außerdem das Archiv „Zu Gast bei uns“: 132 Konzertabende seit 2009, durchsuchbar und mit den alten Programmheften zum Nachlesen. Vor dem Umzug haben wir die alte Seite vollständig gesichert und alle alten Adressen auf die passenden neuen Seiten umgeleitet.",
      outcome:
        "Seit Oktober 2026 ist die neue Seite online, rechtzeitig vor dem ersten Konzert der Saison 2026/27. Alle Termine erscheinen zusätzlich automatisch in unserem Veranstaltungskalender events-stadthagen.de.",
      scope: [
        "Webdesign",
        "Saisonprogramm mit Konzertdetails",
        "Kartenreservierung",
        "Konzertarchiv seit 2009",
        "Kalender-Export",
        "Umzug mit Weiterleitungen",
      ],
      liveUrl: "https://www.kultur-stadthagen.de",
    },
  },
  {
    slug: "natur-buddy",
    category: "onlineshops",
    domain: "natur-buddy.de",
    image: "/images/referenzen/natur-buddy-2026.jpg",
    mobileImage: "/images/referenzen/natur-buddy-2026-mobile",
    mobileShots: [
      { image: "/images/referenzen/natur-buddy-2026-mobile-produktseite", label: "Produktseite" },
      { image: "/images/referenzen/natur-buddy-2026-mobile-themenwelt", label: "Themenwelt" },
    ],
    date: "2026",
    title: "Natur Buddy",
    meta: "Astro · Onlineshop",
    liveUrl: "https://natur-buddy.de",
    featured: true,
    story: {
      challenge:
        "Natur Buddy verbindet Ratgeber und Shop für Nahrungsergänzung, Naturheilmittel und natürliche Pflege. Die meisten Besucher möchten erst verstehen, was ein Mittel ist und wofür es traditionell verwendet wird, bevor sie kaufen. Beides musste zusammenfinden, ohne Heilversprechen zu machen.",
      solution:
        "Nahrungsergänzung, Naturheilmittel und Naturkosmetik & Pflege bilden die drei Themenwelten, erreichbar über ein großes Menü und die Suche. Zu jeder gehören Ratgeberartikel mit Lesezeit, etwa die Pflanzen-Steckbriefe rund um Schwedenbitter. Balsame, Naturkosmetik, Seifen und basische Pflege kauft man direkt im Shop – mit Grundpreis, Live-Bestand, Mini-Warenkorb und Versandfrei-Anzeige. Das Design im Stil einer Kräuterkammer (Waldgrün, Stein, Ringelblumen-Orange) zeigt Produkte wie beschriftete Apotheken-Etiketten. Bei anderen Produkten führt ein klar gekennzeichneter Affiliate-Link weiter, und ein Hinweis auf jeder Seite ordnet die Inhalte ein.",
      scope: [
        "Onlineshop",
        "Ratgeber & Magazin",
        "Themenwelten",
        "Affiliate-Kennzeichnung",
      ],
      liveUrl: "https://natur-buddy.de",
    },
  },
  {
    slug: "naturstein-schuessler",
    category: "websites",
    domain: "naturstein-schuessler.de",
    image: "/images/referenzen/naturstein-schuessler.jpg",
    mobileImage: "/images/referenzen/naturstein-schuessler-mobile",
    mobileShots: [
      { image: "/images/referenzen/naturstein-schuessler-mobile-referenzen", label: "Referenzgalerie mit Filter" },
      { image: "/images/referenzen/naturstein-schuessler-mobile-grabmale", label: "Leistungsseite Grabmale" },
    ],
    date: "2026",
    title: "Schüßler & Sohn",
    meta: "Steinmetz-Meisterbetrieb · Naturstein",
    liveUrl: "https://naturstein-schuessler.de",
    featured: true,
    story: {
      challenge:
        "Schüßler & Sohn ist ein Steinmetz-Meisterbetrieb in Lauenhagen, seit 1946 in Familienhand. Die bisherige Website stammte aus dem Jahr 2006. Auf dem Handy war sie kaum zu bedienen, das Menü bestand aus Bildern, und die Seitenadressen sagten Suchmaschinen nichts über den Inhalt. Wie breit der Betrieb aufgestellt ist, von der Treppenstufe bis zum Grabmal, ging dabei unter.",
      solution:
        "Die neue Website gliedert das Angebot in drei Bereiche: Bau, Innenausbau und Grabmale. Jeder Bereich hat eine eigene Seite mit Antworten auf häufige Fragen. Die Referenzgalerie zeigt 86 Fotos ausgeführter Arbeiten, nach Bereich filterbar und in Großansicht. Die Grabmale sind durchnummeriert, damit Kunden am Telefon einfach die Nummer nennen können. Das Logo von 2006 haben wir originalgetreu als Vektorgrafik nachgebaut, für das Steinmetzzeichen diente die schärfste erhaltene Vorlage. Dazu kamen eine Karriereseite für die Mitarbeitersuche und der Umzug von Domain und Postfächern zu einem neuen Hoster, samt bebilderter Anleitung für das E-Mail-Programm. Die alten Seitenadressen leiten auf die neuen weiter.",
      outcome:
        "Seit Oktober 2026 ist die neue Website online. Alle Leistungen sind auf einen Blick zu sehen, die Galerie zeigt die Bandbreite des Betriebs, und die offene Stelle steht gleich auf der Startseite.",
      scope: [
        "Website-Relaunch",
        "Referenzgalerie mit Filter",
        "Logo-Rekonstruktion",
        "Karriereseite",
        "Domain- & E-Mail-Umzug",
        "Lokale SEO & strukturierte Daten",
      ],
      liveUrl: "https://naturstein-schuessler.de",
    },
  },
  {
    slug: "events-schaumburg",
    category: "websites",
    domain: "events-schaumburg.de",
    image: "/images/referenzen/events-schaumburg.jpg",
    mobileImage: "/images/referenzen/events-schaumburg-mobile",
    mobileShots: [
      { image: "/images/referenzen/events-schaumburg-mobile-orte", label: "Orte im Landkreis" },
      { image: "/images/referenzen/events-schaumburg-mobile-bueckeburg", label: "Ortsseite Bückeburg" },
    ],
    date: "2026",
    title: "Events Schaumburg",
    meta: "Veranstaltungs-Portal · Landkreis Schaumburg",
    liveUrl: "https://events-schaumburg.de",
    related: ["events-schaumburg-app"],
    featured: true,
    story: {
      challenge:
        "Für Stadthagen gab es mit unserem Kalender events-stadthagen.de schon eine Seite, die alle Termine bündelt. Für den Rest des Landkreises fehlte so ein Überblick. Wer wissen wollte, was in Bückeburg, Rinteln oder Bad Nenndorf los ist, musste sich weiterhin durch die Seiten von Städten, Vereinen und Veranstaltern klicken. Deshalb haben wir events-schaumburg.de gebaut, als Eigenprojekt für den ganzen Landkreis.",
      solution:
        "Die Startseite zeigt alle kommenden Termine nach Monaten, mit Suche und einem Ortsfilter, in dem sich einzelne Städte und Gemeinden an- und abwählen lassen. Jeder Ort hat eine eigene Seite mit seinen Veranstaltungen. Dazu kommen Kategorien wie Konzerte, Feste, Märkte oder Führungen und Schnellzugriffe auf „Heute“, „Am Wochenende“ und „Diese Woche“. Den Kalender kannst du in deiner Kalender-App abonnieren (ICS), und Veranstalter können ihre Termine selbst melden. Für Stadthagen verweist die Seite auf das Schwesterportal. So ergänzen sich beide Kalender, statt dieselben Termine doppelt zu zeigen.",
      outcome:
        "Anfang Oktober 2026 standen 169 Termine aus Bückeburg, Rinteln, Bad Nenndorf und den übrigen Orten im Kalender.",
      scope: [
        "Konzept & Entwicklung",
        "Ortsseiten & Ortsfilter",
        "Suche & Kategorien",
        "Kalender-Abo (ICS)",
      ],
      liveUrl: "https://events-schaumburg.de",
    },
  },
  {
    slug: "events-schaumburg-app",
    category: "apps",
    domain: "events-schaumburg.de/app",
    image: "/images/referenzen/events-schaumburg-app.jpg",
    mobileImage: "/images/referenzen/events-schaumburg-app-mobile",
    mobileShots: [
      { image: "/images/referenzen/events-schaumburg-app-mobile-termin", label: "Termin mit Kalender und Route" },
      { image: "/images/referenzen/events-schaumburg-app-mobile-naehe", label: "In der Nähe" },
      { image: "/images/referenzen/events-schaumburg-app-mobile-merkliste", label: "Merkliste mit Erinnerung" },
    ],
    date: "2026",
    title: "Events Schaumburg App",
    meta: "iOS & Android · Veranstaltungs-App",
    app: {
      ios: "https://apps.apple.com/de/app/events-schaumburg/id6825075687",
      android: "https://play.google.com/store/apps/details?id=de.eventsschaumburg.app",
      icon: "/images/referenzen/events-schaumburg-app-icon.png",
      qr: { image: "/images/badges/qr-events-schaumburg-app.svg", url: "https://events-schaumburg.de/app/?s=2fox4" },
      schemaCategory: "LifestyleApplication",
    },
    related: ["events-schaumburg"],
    featured: true,
    story: {
      challenge:
        "Mit events-schaumburg.de gab es schon einen Kalender für den ganzen Landkreis. Am Handy wollten viele aber mehr als eine Website: Termine merken, rechtzeitig daran erinnert werden und schnell sehen, was in der Nähe los ist. Deshalb haben wir als Eigenprojekt eine App für iPhone und Android gebaut.",
      solution:
        "Die App kommt ohne Anmeldung aus und fragt beim ersten Start nur, welche Orte und Themen dich interessieren. Danach zeigt sie die Termine für heute, das Wochenende oder die nächsten sieben Tage, mit Suche und Schnellfiltern wie „Heute Abend“ oder „Eintritt frei“. Oben steht ein besonders gefragter Termin im Fokus; welcher das ist, ergibt sich automatisch aus den Suchanfragen der letzten zwei Wochen. „In der Nähe“ sortiert nach Entfernung, die Merkliste erinnert am Vortag und meldet Absagen. Mit einem Tipp landet ein Termin im Kalender, für die Route öffnet sich je nach Handy Apple Karten oder Google Maps.\n\nDie Termine kommen jeden Morgen frisch vom Server, neue Veranstaltungen erscheinen also ohne App-Update. Die App sammelt keine persönlichen Daten, der Standort bleibt auf dem Handy. Beide Versionen entstehen aus einer Codebasis. Store-Einträge, Datenschutzangaben und die Einreichung bei Apple und Google haben wir ebenfalls übernommen.",
      outcome:
        "Seit Ende Oktober 2026 ist die App kostenlos im App Store und bei Google Play. Auf events-schaumburg.de und events-stadthagen.de machen ein Menüpunkt, ein Hinweis am Handy und ein QR-Code am Desktop auf die App aufmerksam.",
      scope: ["App-Konzept", "iOS & Android aus einer Codebasis", "Store-Einreichung bei Apple & Google", "Daten-Schnittstelle", "Erinnerungen & Kalender", "App-Hinweise auf den Websites"],
    },
  },
  {
    slug: "humanoid-portal",
    category: "websites",
    domain: "humanoid-portal.de",
    image: "/images/referenzen/humanoid-portal.jpg",
    mobileImage: "/images/referenzen/humanoid-portal-mobile",
    mobileShots: [
      { image: "/images/referenzen/humanoid-portal-mobile-vergleich", label: "Roboter-Vergleich" },
      { image: "/images/referenzen/humanoid-portal-mobile-figure-03", label: "Modellseite Figure 03" },
    ],
    date: "2026",
    title: "Humanoid-Portal",
    meta: "Themenportal & Modellvergleich",
    liveUrl: "https://humanoid-portal.de",
    featured: true,
    story: {
      challenge:
        "Humanoide Roboter gehören zu den schnellsten Technikthemen dieser Jahre, doch auf Deutsch fehlte ein Ort, an dem man die Modelle nüchtern nebeneinanderlegen kann. Herstellerangaben, Preise und Lieferstatus ändern sich laufend, und wer wissen will, ob man einen dieser Roboter heute kaufen kann, landet meist bei englischen Pressemitteilungen. humanoid-portal.de ist ein Eigenprojekt von 2FOX4, das genau diese Lücke schließen soll.",
      solution:
        "Herzstück ist ein Register mit derzeit 19 Modellen aus sieben Ländern, jedes mit eigener Seite zu Maßen, Freiheitsgraden, Status, Preis und Quellen. Eine Vergleichstabelle stellt alle Daten nebeneinander, Ratgeber zu Herstellern, Kauf und Technik sowie ein News-Bereich ergänzen das Angebot. Weil große Humanoide in Deutschland noch nicht zu haben sind, zeigen Kauf-Boxen auf den Modellseiten passende Alternativen, die schon erhältlich sind, dazu kommt eine eigene Rubrik für KI-Heimroboter. Im Oktober 2026 bekam das Portal ein neues Erscheinungsbild im Stil eines technischen Datenblatts: helle Fläche, schmale Versalien, Signal-Orange.",
      outcome:
        "Gegenüber dem Vorquartal haben sich die Klicks aus der Google-Suche fast vervierfacht. Ein fester Prüfrhythmus hält Preise und Modellstand aktuell.",
      scope: [
        "Konzept & Content-Strategie",
        "Webdesign",
        "Modellseiten & Vergleichsdaten",
        "SEO & strukturierte Daten",
        "Affiliate-Integration",
      ],
      liveUrl: "https://humanoid-portal.de",
    },
  },
  {
    slug: "isolierklinker-zentral",
    category: "websites",
    domain: "isolierklinker-zentral.de",
    image: "/images/referenzen/isolierklinker-zentral.jpg",
    mobileImage: "/images/referenzen/isolierklinker-zentral-mobile",
    mobileShots: [
      { image: "/images/referenzen/isolierklinker-zentral-mobile-klinkerauswahl", label: "Klinkerauswahl" },
      { image: "/images/referenzen/isolierklinker-zentral-mobile-visualisierung", label: "Fassaden-Visualisierung" },
    ],
    date: "2026",
    title: "Isolierklinker Zentralvertrieb Nord",
    meta: "Fassadensanierung & Klinker",
    liveUrl: "https://isolierklinker-zentral.de",
    featured: true,
    story: {
      challenge:
        "Der Zentralvertrieb Nord verkauft seit 1998 fundamentfreie Isolierklinker-Systeme — im Netz war davon wenig zu sehen. Die alte Baukasten-Seite tauchte bei keinem der zehn geprüften Suchbegriffe auf Seite 1 auf. Sogar beim eigenen Kernthema, dem Dämmen und Klinkern ohne neues Fundament, standen Wettbewerber vorn. Im Heimatmarkt Schaumburg rankte ausgerechnet die Impressumsseite, und für die Marke „Kess“ lag die Schwesterdomain kess-klinker.de vor der eigenen Seite.",
      solution:
        "Vor dem ersten Entwurf stand eine Marktanalyse: zehn Suchbegriffe, fünf Wettbewerber im 100-km-Umkreis, dazu die Rollenverteilung innerhalb der eigenen Marke. Daraus entstand die Struktur der Seite, bevor über Gestaltung gesprochen wurde: isolierklinker-zentral.de übernimmt klar die Rolle Vertrieb Nord, damit sich die beiden Domains nicht weiter gegenseitig Konkurrenz machen. Das Thema fundamentfrei bekam eine eigene Systemseite, dazu kamen lokale Landingpages mit echtem Ortsbezug und LocalBusiness-Markup. Ausgeliefert wird die Seite statisch — sie lädt schnell und ist vollständig indexierbar.",
      outcome:
        "Der Baukasten ist abgelöst, und das Kernthema fundamentfrei hat endlich eine Seite für sich. Dazu gehört eine Fassadenvisualisierung: Interessenten sehen ihr eigenes Haus im Wunschklinker, bevor sie anfragen.",
      scope: [
        "Marktanalyse & SEO-Konzept",
        "Website-Relaunch",
        "Lokale Landingpages",
        "Strukturierte Daten",
        "Fassadenvisualisierung",
      ],
      liveUrl: "https://isolierklinker-zentral.de",
    },
  },
  {
    slug: "muckundpipp",
    category: "websites",
    domain: "muckundpipp.de",
    image: "/images/referenzen/muckundpipp.jpg",
    mobileImage: "/images/referenzen/muckundpipp-mobile",
    mobileShots: [
      { image: "/images/referenzen/muckundpipp-mobile-freunde", label: "Die beiden Freunde" },
      { image: "/images/referenzen/muckundpipp-mobile-mitmachen", label: "Zum Mitmachen" },
    ],
    date: "2026",
    title: "Muck & Pipp und das Mutfunkeln",
    meta: "Buch-Website & Kinderbuch",
    liveUrl: "https://muckundpipp.de",
    featured: true,
    story: {
      challenge:
        "Ein Bilderbuch, das erst am 1. November 2026 erscheint, und eine Autorin, die bis dahin sichtbar sein muss: Die Seite sollte tragen, obwohl es noch nichts zu kaufen gibt. Der Großteil der Besucher kommt über Social-Media-Reels — also von Menschen, die in wenigen Sekunden erkennen wollen, worum es geht.",
      solution:
        "Die Startseite erzählt das Buch, statt es zu bewerben: zwei Wesen, ein Junge, der sich vor dem Abschied fürchtet. Einen Shop-Link gibt es noch nicht, also stehen dort Erscheinungsdatum und ISBN. Wer erinnert werden möchte, öffnet mit einem Klick eine E-Mail — das erspart einen Newsletter-Dienst samt Einwilligungen und Vertrag. Das Begleitmaterial zum Vorlesen haben wir selbst entwickelt, Impressum und Datenschutz laufen auf die Autorin als Betreiberin. Die Reels, über die die Besucher kommen, entstehen ebenfalls bei uns.",
      outcome:
        "Die Seite ist seit Monaten online, lange vor dem Erscheinungstermin. Jedes Reel hat damit ein Ziel, auf das es verweisen kann.",
      scope: [
        "Webdesign",
        "Buch-Landingpage",
        "Social-Media-Reels",
        "Rechtstexte & Datenschutz",
      ],
      liveUrl: "https://muckundpipp.de",
    },
  },
  {
    slug: "entdecke-stadthagen",
    category: "websites",
    domain: "entdecke-stadthagen.de",
    image: "/images/referenzen/entdecke-stadthagen.jpg",
    mobileImage: "/images/referenzen/entdecke-stadthagen-mobile",
    mobileShots: [
      { image: "/images/referenzen/entdecke-stadthagen-mobile-renaissance", label: "Renaissance-Rallye" },
      { image: "/images/referenzen/entdecke-stadthagen-mobile-kinder", label: "Kinder-Rallye" },
    ],
    date: "2026",
    title: "Entdecke Stadthagen",
    meta: "Digitale Stadtrallye · Stadthagen",
    liveUrl: "https://entdecke-stadthagen.de",
    featured: true,
    story: {
      challenge:
        "Eine Stadtführung braucht einen Termin, einen Guide und eine Gruppe, die zur selben Zeit am selben Ort steht. Für Familien und Schulklassen, die spontan losziehen wollen, passt das selten. Die Idee: eine Rallye, die jederzeit startbar ist, ohne dass jemand vorher etwas installieren muss.",
      solution:
        "Für diese Rallye ist eine eigene Plattform entstanden: Stadtdetektiv. Sie läuft komplett im Browser — ohne App und ohne Konto. Die Spieler folgen einer Geschichte rund um Fürst Ernst durch die Stadthagener Innenstadt. An echten Orten lösen sie Rätsel und tragen die Lösungen am Handy ein. Gehostet wird in Deutschland, ohne Tracking der Teilnehmer.",
      outcome:
        "Die Plattform dahinter ist inzwischen ein eigenes Angebot. Kommunen können ihre eigene Rallye buchen, ohne selbst Technik aufzubauen.",
      scope: [
        "Konzept & Story",
        "Plattform-Entwicklung",
        "Mobile Web-App",
        "Hosting in Deutschland",
      ],
      liveUrl: "https://entdecke-stadthagen.de",
    },
  },
  {
    slug: "liveperfekt",
    category: "websites",
    domain: "liveperfekt.de",
    image: "/images/referenzen/liveperfekt-new.jpg",
    mobileImage: "/images/referenzen/liveperfekt-mobile",
    mobileShots: [
      { image: "/images/referenzen/liveperfekt-mobile-renovierungen", label: "Renovierungen" },
      { image: "/images/referenzen/liveperfekt-mobile-galerie", label: "Galerie" },
    ],
    date: "2026",
    title: "LivePerfekt",
    meta: "Renovierung · Dresden",
    liveUrl: "https://liveperfekt.de",
    featured: true,
    story: {
      challenge:
        "Liveperfekt renoviert in Dresden für zwei Gruppen, die wenig gemeinsam haben. Vermieter und Hausverwaltungen brauchen eine Wohnung pünktlich zum nächsten Mieter, Eigentümer wollen ihr Bad oder ihr Zuhause neu planen. Beide sollen sofort ihren Weg finden, und weil Handwerk Vertrauen braucht, sollte die Arbeit sichtbar sein, bevor jemand anfragt.",
      solution:
        "Gleich zu Beginn teilt sich die Startseite in zwei Wege, „Für Vermieter“ und „Für Eigentümer“, die auf der Leistungsseite jeweils weitergeführt werden. Renovierungen, Küchen und Maßmöbel sowie der Außenbereich haben eigene Seiten. In der Galerie stehen Projekte aus Dresdner Stadtteilen, sortiert nach Bädern, Küchen und Komplettrenovierungen und ergänzt durch Bewertungen von Google und MyHammer. Fotos lassen sich direkt über das Kontaktformular mitschicken, und die ganze Seite gibt es auch auf Englisch.",
      scope: [
        "Webdesign",
        "Projektgalerie",
        "Zweisprachig DE/EN",
        "Foto-Upload",
      ],
      liveUrl: "https://liveperfekt.de",
    },
  },
  {
    slug: "stadtdetektiv",
    category: "websites",
    domain: "stadtdetektiv.de",
    image: "/images/referenzen/stadtdetektiv.jpg",
    mobileImage: "/images/referenzen/stadtdetektiv-mobile",
    mobileShots: [
      { image: "/images/referenzen/stadtdetektiv-mobile-so-funktioniert-s", label: "So funktioniert's" },
      { image: "/images/referenzen/stadtdetektiv-mobile-pakete-und-preise", label: "Pakete & Preise" },
    ],
    date: "2026",
    title: "Stadtdetektiv",
    meta: "Digitale Stadtrallyes",
    liveUrl: "https://stadtdetektiv.de",
    featured: true,
    story: {
      challenge:
        "Hinter der Stadthagener Rallye steckt eine Plattform, die auch andere Städte nutzen können. Für Tourismus, Stadtmarketing und Kommunen brauchte sie deshalb eine eigene Seite. Wer dort landet, soll in kurzer Zeit verstehen, wie eine Rallye abläuft, was die Stadt selbst beitragen muss und was das Ganze kostet.",
      solution:
        "In vier Schritten, vom QR-Code bis zum Ziel, erklärt die Seite den Ablauf. Danach folgt der Paketinhalt, von Story, GPS-Karte und eigenem Avatar über Nutzungsreport und Hosting bis zum Vermarktungspaket mit Plakat und Flyer. Die beiden Stadthagener Rallyes sind verlinkt und lassen sich direkt im Browser ausprobieren. Die Preise stehen offen da, mit einem Rechenbeispiel je Machart, damit niemand erst ein Angebot anfordern muss, um die Größenordnung zu kennen.",
      outcome:
        "Seit dem Entdeckertag am 6. September 2026 laufen in Stadthagen zwei Rallyes auf der Plattform. Am ersten Tag wurden 144 Spielsitzungen gezählt.",
      scope: [
        "Konzept & Vermarktung",
        "Landingpage",
        "Offene Preise",
      ],
      liveUrl: "https://stadtdetektiv.de",
    },
  },
  {
    slug: "yogaeule",
    category: "websites",
    domain: "yogaeule.de",
    image: "/images/referenzen/yogaeule.jpg",
    mobileImage: "/images/referenzen/yogaeule-mobile",
    mobileShots: [
      { image: "/images/referenzen/yogaeule-mobile-kursplan", label: "Kursplan" },
      { image: "/images/referenzen/yogaeule-mobile-aerial-yoga", label: "Aerial Yoga" },
    ],
    date: "2026",
    title: "Yogaeule",
    meta: "Yoga & Coaching",
    liveUrl: "https://yogaeule.de",
    featured: true,
    story: {
      challenge:
        "Yogaeule in Düsseldorf spricht sehr unterschiedliche Menschen an, von Babys mit ihren Eltern über Kita- und Schulkinder bis zu Teenagern und Erwachsenen. Dazu kommen Aerial Yoga im Tuch und Angebote für Kitas und Schulen. Eltern möchten schnell sehen, was zu ihrem Kind passt und wann es stattfindet, Einrichtungen suchen etwas ganz anderes.",
      solution:
        "Das Angebot ist nach Zielgruppen geordnet, mit eigenen Seiten für Kinder, Familien, Aerial Yoga, Erwachsene, Geburtstage sowie Kitas und Schulen. Im Kursplan steht die ganze Woche, von dort geht es direkt zur Online-Buchung. Svenja stellt sich mit ihrem pädagogischen Hintergrund selbst vor, Google-Bewertungen von Eltern ergänzen das. Wer auf dem Laufenden bleiben will, trägt sich in den Newsletter ein.",
      scope: [
        "Webdesign",
        "Kursplan & Online-Buchung",
        "Zielgruppenseiten",
        "Newsletter",
      ],
      liveUrl: "https://yogaeule.de",
    },
  },
  {
    slug: "events-stadthagen",
    category: "websites",
    domain: "events-stadthagen.de",
    image: "/images/referenzen/events-stadthagen.jpg",
    mobileImage: "/images/referenzen/events-stadthagen-mobile",
    mobileShots: [
      { image: "/images/referenzen/events-stadthagen-mobile-veranstaltungsorte", label: "Veranstaltungsorte" },
      { image: "/images/referenzen/events-stadthagen-mobile-konzerte", label: "Konzerte" },
    ],
    date: "2026",
    title: "Events Stadthagen",
    meta: "Veranstaltungs-Portal Schaumburg",
    liveUrl: "https://events-stadthagen.de",
    featured: true,
    story: {
      challenge:
        "Was am Wochenende in Stadthagen los ist, musste man an vielen Stellen zusammensuchen, bei Vereinen, im Kulturzentrum, beim Stadtmarketing und in sozialen Netzwerken. Wir wollten einen Ort schaffen, an dem alle Veranstaltungen der Stadt und der Umgebung gebündelt sind. Aktuell bleiben sollte er, ohne dass jemand jeden Termin von Hand pflegt.",
      solution:
        "Alle kommenden Termine stehen in einer Liste mit Suche und Schnellfiltern wie „Heute“, „Wochenende“ oder „Diesen Monat“, ergänzt um einen Monatskalender. Jede Veranstaltung bekommt eine eigene Seite mit Ort, Zeit und Beschreibung. Zum Stöbern gibt es Kategorien wie Konzerte, Märkte oder Partys und eine Übersicht der Veranstaltungsorte. Der Kalender lässt sich als ICS abonnieren, und Veranstalter können ihr Event über den Event-Boost zusätzlich in der Region bewerben.",
      outcome:
        "Das Verzeichnis aktualisiert sich täglich automatisch. Mitte September 2026 standen 68 Termine bis Dezember im Kalender.",
      scope: [
        "Konzept & Entwicklung",
        "Automatische Aktualisierung",
        "Suche & Filter",
        "Kalender-Abo (ICS)",
      ],
      liveUrl: "https://events-stadthagen.de",
    },
  },
  {
    slug: "systemische-beratung",
    category: "websites",
    domain: "systemische-beratung-hilden.de",
    image: "/images/referenzen/systemische-beratung.jpg",
    mobileImage: "/images/referenzen/systemische-beratung-mobile",
    mobileShots: [
      { image: "/images/referenzen/systemische-beratung-mobile-fuer-wen", label: "Für wen" },
      { image: "/images/referenzen/systemische-beratung-mobile-ablauf", label: "Ablauf" },
    ],
    date: "2026",
    title: "Systemische Beratung",
    meta: "Beratung & Coaching",
    liveUrl: "https://systemische-beratung-hilden.de",
    featured: true,
    story: {
      challenge:
        "Zusätzlich zu Lerntherapie und Kursen bietet Alena Schößler in Hilden systemische Beratung für Familien, Paare und Eltern an, derzeit im Rahmen ihrer Ausbildung am ifs. Menschen in einer belastenden Lage sind vor dem ersten Kontakt oft unsicher, ob ihr Anliegen überhaupt in eine Beratung gehört. Für dieses Angebot brauchte es deshalb eine eigene Adresse, die den Ansatz in Ruhe erklärt und die Ausbildungssituation offen anspricht.",
      solution:
        "Die Seite ist ein One-Pager mit klarer Reihenfolge: sechs typische Anlässe von Erziehungsfragen bis Trennung, die drei Grundprinzipien des Ansatzes und ein Ablauf in drei Schritten, vom Erstgespräch bis zum eigenen Tempo. Ein eigener Abschnitt erklärt, was „in Ausbildung“ heißt, wie Supervision die Gespräche begleitet und warum das Honorar deshalb niedriger ausfällt. Ein FAQ beantwortet Fragen zu Dauer, Kosten und Schweigepflicht und nennt das Einzugsgebiet von Düsseldorf bis Mettmann. Für das Erstgespräch führen die Buttons auf das Kontaktformular der Hauptseite alena-schoessler.de.",
      scope: [
        "Webdesign",
        "One-Pager",
        "FAQ-Bereich",
        "Strukturierte Daten",
      ],
      liveUrl: "https://systemische-beratung-hilden.de",
    },
  },
  {
    slug: "friseursalon-leverkusen",
    category: "websites",
    domain: "friseursalon-leverkusen.de",
    image: "/images/referenzen/friseursalon-leverkusen.jpg",
    mobileImage: "/images/referenzen/friseursalon-leverkusen-mobile",
    mobileShots: [
      { image: "/images/referenzen/friseursalon-leverkusen-mobile-extensions", label: "Extensions" },
      { image: "/images/referenzen/friseursalon-leverkusen-mobile-preisliste", label: "Preisliste" },
    ],
    date: "2026",
    title: "Friseursalon Leverkusen",
    meta: "Lokale Auffindbarkeit",
    liveUrl: "https://friseursalon-leverkusen.de/",
    featured: true,
    story: {
      challenge:
        "Bei der Friseursuche in Leverkusen zählen meist drei Fragen: Wann ist geöffnet, was kostet es, und kann der Salon das, was man braucht? Hair Collection ist außerdem auf Extensions spezialisiert, ein Thema, das eine eigene Erklärung verdient. Beides, den Salonalltag und das Fachthema, sollte die Website abdecken.",
      solution:
        "Öffnungszeiten und Preise stehen direkt auf der Startseite und sind über das Menü per Sprungmarke erreichbar. Reiter für Damen, Herren, Mädchen und Jungen halten die Preisliste auch auf dem Handy übersichtlich. Extensions haben eine eigene Seite mit Vorher-nachher-Bildern und Erklärungen zu Echthaar, Methode und der langjährigen Erfahrung der Salonleitung. Adresse und Telefonnummer stehen auf allen Seiten, die Nummer sogar schon im Kopfbereich.",
      scope: [
        "Webdesign",
        "Lokale Landingpage",
        "Preisliste",
        "Extensions-Seite",
      ],
      liveUrl: "https://friseursalon-leverkusen.de/",
    },
  },
  {
    slug: "fake-tattoo-studio",
    category: "onlineshops",
    domain: "fake-tattoo-studio.de",
    image: "/images/referenzen/fake-tattoo-studio.jpg",
    mobileImage: "/images/referenzen/fake-tattoo-studio-mobile",
    mobileShots: [
      { image: "/images/referenzen/fake-tattoo-studio-mobile-eigenes-design", label: "Eigenes Design" },
      { image: "/images/referenzen/fake-tattoo-studio-mobile-jga-motive", label: "JGA-Motive" },
    ],
    date: "2026",
    title: "Fake Tattoo Studio",
    meta: "WooCommerce · Shop",
    liveUrl: "https://fake-tattoo-studio.de",
    featured: true,
    story: {
      challenge:
        "Fake Tattoos kauft man selten ohne Grund. Meist steht ein Anlass dahinter, ob Kindergeburtstag, Junggesellenabschied oder Firmenfeier. Der Shop sollte die Motive deshalb nach Anlässen sortieren, eigene Designs ermöglichen und die Fragen klären, die vor jeder Bestellung auftauchen, etwa wie lange ein Tattoo hält und wie es wieder abgeht.",
      solution:
        "Die Kategorien des WooCommerce-Shops folgen den Anlässen, von Kinder über Romantik und Horror bis Junggesellenabschied, jede mit einem kurzen Einleitungstext. Für ein persönliches Fake Tattoo laden Kunden ihre Grafik direkt auf der Produktseite hoch und legen fest, wie oft das Motiv auf den DIN-A4-Bogen soll. Ein FAQ auf der Startseite beantwortet die häufigsten Fragen zu Haltbarkeit, Anbringen, Entfernen und Versand. Merkliste, Schnellansicht und Produktsuche machen das Stöbern auf dem Handy leichter.",
      scope: [
        "Onlineshop",
        "WooCommerce",
        "Motiv-Upload",
        "FAQ",
      ],
      liveUrl: "https://fake-tattoo-studio.de",
    },
  },
  {
    slug: "tattoo-studio-magdeburg",
    category: "websites",
    domain: "blackskulltattoo.de",
    image: "/images/referenzen/blackskull-tattoo.jpg",
    mobileImage: "/images/referenzen/tattoo-studio-magdeburg-mobile",
    mobileShots: [
      { image: "/images/referenzen/tattoo-studio-magdeburg-mobile-portfolio", label: "Portfolio" },
      { image: "/images/referenzen/tattoo-studio-magdeburg-mobile-ablauf", label: "Ablauf" },
    ],
    date: "2026",
    title: "Tattoo- & Piercing Studio Magdeburg",
    meta: "Studio-Website",
    liveUrl: "https://blackskulltattoo.de",
    featured: true,
    story: {
      challenge:
        "Marco betreibt Black Skull Tattoo in Magdeburg-Stadtfeld und ist seit 2001 in der Tattooszene unterwegs. Seine Preise von Tattoomessen in ganz Deutschland sagen viel über seine Arbeit, genauso wie die Motive selbst. Beides brauchte einen Ort, an dem Interessierte es sehen können, bevor sie einen Termin anfragen.",
      solution:
        "Die Startseite stellt Marco persönlich vor, zusammen mit seinen Stilen Realistic, Black & Grey, Color und Fineline. Darunter folgen das Studio, eine Galerie mit Auszeichnungen von Messen in Köln, Erfurt, Chemnitz und weiteren Städten sowie das Portfolio. In vier Schritten wird erklärt, wie ein Tattoo von der Beratung bis zur Sitzung entsteht. Öffnungszeiten, der Hinweis auf Walk-ins, das Terminformular und ein FAQ zu Preisen, Heilung und Nachbesserungen stehen auf derselben Seite.",
      scope: [
        "Webdesign",
        "One-Pager",
        "Bildergalerien",
        "Terminanfrage",
      ],
      liveUrl: "https://blackskulltattoo.de",
    },
  },
  {
    slug: "pc-service-schaumburg",
    category: "websites",
    domain: "pc-service-aus-schaumburg.de",
    image: "/images/referenzen/pc-service-schaumburg.jpg",
    mobileImage: "/images/referenzen/pc-service-schaumburg-mobile",
    mobileShots: [
      { image: "/images/referenzen/pc-service-schaumburg-mobile-smart-home", label: "Smart Home" },
      { image: "/images/referenzen/pc-service-schaumburg-mobile-festpreise", label: "Festpreise" },
    ],
    date: "2026",
    title: "PC-Service Schaumburg",
    meta: "IT-Dienstleister",
    liveUrl: "https://pc-service-aus-schaumburg.de",
    featured: true,
    story: {
      challenge:
        "Seit 2014 hilft Tobias Möller Privatleuten, Familien und kleinen Betrieben im Landkreis Schaumburg bei Computer, Internet und Smart Home. Viele seiner Kunden sind keine Technikprofis und wollen vor allem wissen, wer kommt, was es kostet und wie schnell es geht. Sechs Leistungsbereiche galt es verständlich zu erklären, ohne den Weg zur Hilfe lang zu machen.",
      solution:
        "Jeder Bereich, von der Computerreparatur bis zum Hardwareverkauf, hat eine eigene Seite mit typischen Situationen und Einstiegspreisen. Die Festpreise sind auf einer Preisseite gesammelt, getrennt für Privat- und Firmenkunden. Termine bucht man online in einem Kalender mit tatsächlich freien Zeiten, über die Sofort-Hilfe startet eine Fernwartung in wenigen Schritten. Eine Übersicht zeigt die Orte im Service-Gebiet, für einige gibt es zusätzlich Ortsseiten.",
      scope: [
        "Webdesign",
        "Leistungsseiten",
        "Online-Terminbuchung",
        "Lokale Ortsseiten",
      ],
      liveUrl: "https://pc-service-aus-schaumburg.de",
    },
  },
  {
    slug: "basianer",
    category: "websites",
    domain: "basianer.de",
    image: "/images/referenzen/basianer.jpg",
    mobileImage: "/images/referenzen/basianer-mobile",
    mobileShots: [
      { image: "/images/referenzen/basianer-mobile-zehn-schritte", label: "Zehn Schritte" },
      { image: "/images/referenzen/basianer-mobile-mineralstofftabellen", label: "Mineralstofftabellen" },
    ],
    date: "2026",
    title: "Deutsche Gesellschaft für basisches Leben",
    meta: "Vereins-Website",
    liveUrl: "https://basianer.de",
    featured: true,
    story: {
      challenge:
        "Die Deutsche Gesellschaft für basisches Leben ist ein gemeinnütziger Verein mit Sitz in Goldenbek und versteht sich als Informationsstelle. Ihre Besucher suchen Erklärungen, praktische Empfehlungen und Zahlen zur basischen Lebensweise. Das sollte geordnet zugänglich sein, zusammen mit einem klaren Bild davon, wer dahintersteht.",
      solution:
        "Nach einer kurzen Einführung verzweigt die Startseite in vier Rubriken. Es gibt Themen mit Berichten aus der Praxis, die zehn Empfehlungen der Gesellschaft, Mineralstofftabellen mit dem Vergleich zwischen biologischem und konventionellem Anbau und eine Giftliste. Die Tabellen sind echte Tabellen, keine Bilder. Satzung, Finanzordnung, Impressum und Datenschutz liegen gebündelt in einem Fenster mit Reitern, das sich von jeder Seite aus öffnen lässt.",
      scope: [
        "Webdesign",
        "Vereins-Website",
        "Informationsarchitektur",
        "Mineralstofftabellen",
      ],
      liveUrl: "https://basianer.de",
    },
  },
  {
    slug: "blitzzscale-ki-vertrieb",
    category: "websites",
    domain: "blitzzscale.com",
    image: "/images/referenzen/blitzzscale.jpg",
    mobileImage: "/images/referenzen/blitzzscale-ki-vertrieb-mobile",
    mobileImage: "/images/referenzen/blitzzscale-ki-vertrieb-mobile",
    date: "2025",
    title: "Blitzzscale — KI-Vertrieb",
    meta: "KI-Automation",
    liveUrl: "https://blitzzscale.com",
  },
  {
    slug: "tattoo-studio-stadthagen",
    category: "websites",
    domain: "tattoo-studio-stadthagen.de",
    image: "/images/referenzen/tattoo-stadthagen.jpg",
    mobileImage: "/images/referenzen/tattoo-studio-stadthagen-mobile",
    mobileShots: [
      { image: "/images/referenzen/tattoo-studio-stadthagen-mobile-leistungen", label: "Leistungen" },
      { image: "/images/referenzen/tattoo-studio-stadthagen-mobile-kuenstler", label: "Künstler" },
    ],
    date: "2025",
    title: "Tattoo Studio Stadthagen",
    meta: "Studio-Website",
    liveUrl: "https://tattoo-studio-stadthagen.de",
    featured: true,
    story: {
      challenge:
        "Ein Tattoo bleibt ein Leben lang, entsprechend viele Fragen gibt es vor dem ersten Termin. Wie sauber wird gearbeitet, was kostet ein kleines Motiv, ab welchem Alter ist es erlaubt? Für das Studio in der Stadthagener Fußgängerzone ging es darum, diese Fragen online zu beantworten und den Weg zum Termin kurz zu halten.",
      solution:
        "Die Website ist ein One-Pager, der vom Studio über Service, Hygiene und Materialien bis zu den Künstlern und ihren Arbeiten führt. Im Hygiene-Teil steht, was nach jeder Sitzung desinfiziert wird und welche Materialien nur einmal zum Einsatz kommen. Die Marken hinter Nadeln, Farben und Maschinen sind verlinkt. Ein ausführliches FAQ klärt Preise, Heilung, Altersgrenze und Vorbereitung, und das Anfrageformular unterscheidet zwischen Tattoo und Piercing und erklärt, wie es nach dem Absenden weitergeht.",
      scope: [
        "Webdesign",
        "One-Pager",
        "FAQ-Bereich",
        "Anfrageformular",
      ],
      liveUrl: "https://tattoo-studio-stadthagen.de",
    },
  },
  {
    slug: "schule-fuer-sicherheitsmitarbeiter",
    category: "websites",
    domain: "sad-sicherheit.de",
    image: "/images/referenzen/sad-sicherheit.jpg",
    mobileImage: "/images/referenzen/schule-fuer-sicherheitsmitarbeiter-mobile",
    mobileShots: [
      { image: "/images/referenzen/schule-fuer-sicherheitsmitarbeiter-mobile-ausbildung-basic", label: "Ausbildung Basic" },
      { image: "/images/referenzen/schule-fuer-sicherheitsmitarbeiter-mobile-bildungsgutschein", label: "Bildungsgutschein" },
    ],
    date: "2025",
    title: "Schule für Sicherheitsmitarbeiter",
    meta: "Bildung",
    liveUrl: "https://sad-sicherheit.de",
    featured: true,
    story: {
      challenge:
        "Die Schutz- und Sicherheitsakademie aus Stadthagen bildet bundesweit online Sicherheitsmitarbeiter aus, meist finanziert über einen Bildungsgutschein. Interessenten fragen sich vorab, wie lange eine Ausbildung dauert, welche Voraussetzungen gelten und wie die Förderung abläuft. Diese Antworten braucht es für jede Ausbildung einzeln, und das Beratungsgespräch sollte nur einen Schritt entfernt sein.",
      solution:
        "Die Startseite zeigt alle Ausbildungen als Karten, jeweils mit Dauer und Hinweis zur Finanzierung. Zu jeder Ausbildung gibt es eine Seite mit Teilnahmevoraussetzungen und Lerninhalten, von der Sachkundeprüfung nach § 34a GewO bis zum Ersthelfer. Wie man zum Bildungsgutschein kommt, erklärt eine eigene Seite Schritt für Schritt. Telefonnummer, Sprechzeiten und Kontakt-Button sind auf jeder Seite sichtbar, außerdem gibt es einen Bereich zur Arbeitsvermittlung.",
      scope: [
        "Webdesign",
        "Kursseiten",
        "Förderinfo Bildungsgutschein",
        "Kontaktformular",
      ],
      liveUrl: "https://sad-sicherheit.de",
    },
  },
  {
    slug: "bauunternehmen-gebah",
    category: "websites",
    domain: "gebah-bau.de",
    image: "/images/referenzen/gebah.jpg",
    date: "2025",
    title: "Bauunternehmen",
    meta: "Handwerk",
  },
  {
    slug: "verfahrensbeistand",
    category: "websites",
    domain: "verfahrensbeistand.de",
    image: "/images/referenzen/verfahrensbeistand.jpg",
    date: "2025",
    title: "Verfahrensbeistand",
    meta: "Recht",
  },
  {
    slug: "unternehmensberatung-suk",
    category: "websites",
    domain: "suk-beratung.de",
    image: "/images/referenzen/suk-beratung.jpg",
    date: "2025",
    title: "Unternehmensberatung",
    meta: "Beratung",
  },
  {
    slug: "freie-rednerin",
    category: "websites",
    domain: "freie-rednerin.de",
    image: "/images/referenzen/freie-rednerin.jpg",
    date: "2025",
    title: "Freie Rednerin",
    meta: "Persönliche Marke",
  },
  {
    slug: "malerbetrieb-hannover",
    category: "websites",
    domain: "raumgestaltung-hannover.de",
    image: "/images/referenzen/haumgestaltung-hannover.jpg",
    date: "2025",
    title: "Malerbetrieb Hannover",
    meta: "Handwerk",
  },
  {
    slug: "tiergesundheit",
    category: "websites",
    domain: "tiergesundheit-info.de",
    image: "/images/referenzen/tiergesundheit.jpg",
    date: "2025",
    title: "Tiergesundheit",
    meta: "Gesundheit",
  },
  {
    slug: "thc-abbau-rechner",
    category: "websites",
    domain: "hanf-planet.de",
    image: "/images/referenzen/thc-abbau-rechner.jpg",
    date: "2025",
    title: "THC-Abbau-Rechner",
    meta: "Web-App",
  },
  {
    slug: "primus-natura",
    category: "onlineshops",
    domain: "primus-natura.de",
    image: "/images/referenzen/primus1.jpg",
    date: "2025",
    title: "Primus Natura — Möbelhaus",
    meta: "WooCommerce · mit Reservierungs-System",
  },
  {
    slug: "gaming-clan-website",
    category: "websites",
    domain: "gilden-page.de",
    image: "/images/referenzen/gildenpage.jpg",
    date: "2025",
    title: "Gaming Clan Website",
    meta: "Community",
  },
  {
    slug: "ki-partei",
    category: "websites",
    domain: "ki-partei.de",
    image: "/images/referenzen/ki-partei.jpg",
    date: "2025",
    title: "KI-Partei",
    meta: "Politik & KI",
  },
  {
    slug: "psychologischer-coach",
    category: "websites",
    domain: "for-your-life.de",
    image: "/images/referenzen/for-your-life.jpg",
    date: "2024",
    title: "Psychologischer Coach",
    meta: "Coaching",
  },
  {
    slug: "watercoach",
    category: "websites",
    domain: "watercoach.de",
    image: "/images/referenzen/watercoach-1.jpg",
    date: "2024",
    title: "Watercoach — Wasserfilter",
    meta: "Produkt-Website",
  },
  {
    slug: "tarifakademie",
    category: "websites",
    domain: "tarifakademie.de",
    image: "/images/referenzen/tarifakademie-2.jpg",
    date: "2024",
    title: "Tarifakademie",
    meta: "Bildung",
  },
  {
    slug: "moringa-deutschland",
    category: "onlineshops",
    domain: "moringa-deutschland.de",
    image: "/images/referenzen/moringa-deutschland.jpg",
    date: "2024",
    title: "Moringa Deutschland",
    meta: "Oxid 6 · Onlineshop",
  },
  {
    slug: "soaply-seifen",
    category: "onlineshops",
    domain: "soaply.de",
    image: "/images/referenzen/soaply.jpg",
    mobileImage: "/images/referenzen/soaply-seifen-mobile",
    mobileShots: [
      { image: "/images/referenzen/soaply-seifen-mobile-seifensortiment", label: "Seifensortiment" },
      { image: "/images/referenzen/soaply-seifen-mobile-produktseite", label: "Produktseite" },
    ],
    date: "2024",
    title: "Soaply — Seifen",
    meta: "WooCommerce · Onlineshop",
    liveUrl: "https://soaply.de",
    featured: true,
    story: {
      challenge:
        "Soaply siedet in Nienburg Seifen von Hand, stellt Pflegeprodukte her und führt Zubehör wie Seifenschalen und Handtücher. Rund 190 Artikel in vielen Kategorien müssen sich im Shop leicht durchsuchen lassen, auch auf dem Handy. Da die Manufaktur zusätzlich vor Ort und auf Märkten verkauft, gehört auch das auf die Seite.",
      solution:
        "Der WooCommerce-Shop teilt das Sortiment in Seifen, Körperpflege, Badekosmetik, Haarpflege und Accessoires, jeweils mit eigenen Unterkategorien. Die Kategorieseiten sind sortierbar, und jedes Produkt zeigt Preis, Grundpreis, Lagerbestand und eine Beschreibung mit Anwendungshinweisen. Angebote und ausgewählte Kategorien finden sich gleich auf der Startseite. Für die Ausstellungstermine gibt es eine eigene Seite, ebenso für die Seifenkiste am Ladengeschäft, aus der man rund um die Uhr abholen kann.",
      scope: [
        "Onlineshop",
        "WooCommerce",
        "Produktkategorien",
        "Abholung & Märkte",
      ],
      liveUrl: "https://soaply.de",
    },
  },
  {
    slug: "msc-garbsen",
    category: "websites",
    domain: "msc-garbsen.de",
    image: "/images/referenzen/msc-garbsen.jpg",
    date: "2024",
    title: "Modelflugverein MSC-Garbsen",
    meta: "Vereins-Website",
  },
  {
    slug: "vital-engel",
    category: "websites",
    domain: "vital-engel.de",
    image: "/images/referenzen/vital-engel.jpg",
    date: "2024",
    title: "Vital Engel — Nahrungsergänzung",
    meta: "Produkt-Website",
  },
  {
    slug: "tiergesundheit-ratgeber",
    category: "websites",
    domain: "tiergesundheit-ratgeber.de",
    image: "/images/referenzen/tiergesundheit-ratgeber.jpg",
    date: "2024",
    title: "Tiergesundheit Ratgeber",
    meta: "Content-Hub",
  },
  {
    slug: "cafe-xs",
    category: "websites",
    domain: "cafe-xs.de",
    image: "/images/referenzen/cafe-xs.jpg",
    date: "2022",
    title: "Cafe XS",
    meta: "Gastronomie",
  },
  {
    slug: "saba-getoepfert",
    category: "onlineshops",
    domain: "saba-getoepfert.de",
    image: "/images/referenzen/saba-getoepfert.jpg",
    date: "2022",
    title: "Saba-Getöpfert — Kunst",
    meta: "WooCommerce · Onlineshop",
  },
  {
    slug: "q-bautrocknung",
    category: "websites",
    domain: "q-bautrocknung.de",
    image: "/images/referenzen/q-bautrocknung.jpg",
    date: "2022",
    title: "Bautrocknung-Unternehmen",
    meta: "Handwerk",
  },
  {
    slug: "keim-ade",
    category: "websites",
    domain: "keim-ade.de",
    image: "/images/referenzen/keim-ade-referenz.jpg",
    date: "2022",
    title: "Keim Ade — Oberflächendesinfektion",
    meta: "Produkt-Website",
  },
];

/** Alle Filter-Kategorien einer Referenz (Hauptkategorie zuerst). */
export function refCategories(ref: Reference): RefCategory[] {
  return [ref.category, ...(ref.alsoIn ?? [])];
}

/** Anzeige-Label der Hauptkategorie. */
export function refCategoryLabel(cat: RefCategory): string {
  return cat === "onlineshops" ? "Onlineshop" : cat === "apps" ? "App" : "Webseite";
}

/** Wie viele Projekte pro Kategorie? — für Filter-Pill-Badges (inkl. alsoIn) */
export function referenceCounts() {
  const count = (c: RefCategory) => references.filter((r) => refCategories(r).includes(c)).length;
  return {
    alle: references.length,
    websites: count("websites"),
    onlineshops: count("onlineshops"),
    apps: count("apps"),
  };
}

/** Nur Referenzen mit ausführlicher Case-Study (klickbar). */
export function featuredReferences(): Reference[] {
  return references.filter((r) => r.featured === true && r.story);
}

/** Liefert eine Referenz per Slug (oder undefined). */
export function referenceBySlug(slug: string): Reference | undefined {
  return references.find((r) => r.slug === slug);
}
