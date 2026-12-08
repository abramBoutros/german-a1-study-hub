window.SPEKTRUM_A1_CHAPTERS = window.SPEKTRUM_A1_CHAPTERS || [];

window.SPEKTRUM_A1_CHAPTERS.push(
  // =========================================================================
  // KAPITEL 7: UNTERWEGS
  // =========================================================================
  {
    id: "spektrum-7",
    num: 7,
    source: "spektrum",
    code: "Kapitel 7",
    title: "Unterwegs",
    subtitle: "Transport, Traffic, Seasons, Weather, Travel & Holidays",
    color: "#0284c7",
    icon: "🚆",
    bookPages: "133–152",
    summary: "Talk about modes of transport, commuting, traffic reports, seasons, months, weather, and vacation plans; master nouns and articles in the Dativ, possessive articles, directional prepositions (nach, zu, auf, in), and the modal verb wollen.",
    nouns: [
      // Verkehrsmittel
      { art: "das", sg: "Verkehrsmittel", pl: "die Verkehrsmittel", akk: "das Verkehrsmittel", dat: "dem Verkehrsmittel", en: "means of transport", cat: "Verkehrsmittel", ex: "Das beliebteste Verkehrsmittel ist das Auto.", extra: false },
      { art: "der", sg: "Zug", pl: "die Züge", akk: "den Zug", dat: "dem Zug", en: "train", cat: "Verkehrsmittel", ex: "Ich fahre mit dem Zug zur Arbeit.", extra: false },
      { art: "die", sg: "U-Bahn", pl: "die U-Bahnen", akk: "die U-Bahn", dat: "der U-Bahn", en: "subway / underground", cat: "Verkehrsmittel", ex: "In der Großstadt nehme ich oft die U-Bahn.", extra: false },
      { art: "die", sg: "S-Bahn", pl: "die S-Bahnen", akk: "die S-Bahn", dat: "der S-Bahn", en: "suburban train", cat: "Verkehrsmittel", ex: "Die Fahrkarten für die S-Bahn sind nicht so teuer.", extra: false },
      { art: "die", sg: "Straßenbahn", pl: "die Straßenbahnen", akk: "die Straßenbahn", dat: "der Straßenbahn", en: "tram / streetcar", cat: "Verkehrsmittel", ex: "Die Straßenbahn kommt alle zehn Minuten.", extra: false },
      { art: "das", sg: "Auto", pl: "die Autos", akk: "das Auto", dat: "dem Auto", en: "car", cat: "Verkehrsmittel", ex: "Viele Menschen fahren mit dem Auto in den Urlaub.", extra: false },
      { art: "das", sg: "Taxi", pl: "die Taxis", akk: "das Taxi", dat: "dem Taxi", en: "taxi", cat: "Verkehrsmittel", ex: "Wir fahren mit dem Taxi zum Flughafen.", extra: false },
      { art: "der", sg: "Bus", pl: "die Busse", akk: "den Bus", dat: "dem Bus", en: "bus", cat: "Verkehrsmittel", ex: "Viele Menschen nehmen den Bus.", extra: false },
      { art: "das", sg: "Fahrrad", pl: "die Fahrräder", akk: "das Fahrrad", dat: "dem Fahrrad", en: "bicycle", cat: "Verkehrsmittel", ex: "Fahrt ihr mit euren Fahrrädern?", extra: false },
      { art: "das", sg: "Motorrad", pl: "die Motorräder", akk: "das Motorrad", dat: "dem Motorrad", en: "motorcycle", cat: "Verkehrsmittel", ex: "Ist das das Motorrad von Susi? — Ja, es ist ihr Motorrad.", extra: false },
      { art: "das", sg: "Schiff", pl: "die Schiffe", akk: "das Schiff", dat: "dem Schiff", en: "ship", cat: "Verkehrsmittel", ex: "Wir fahren mit dem Schiff über das Meer.", extra: false },
      { art: "das", sg: "Boot", pl: "die Boote", akk: "das Boot", dat: "dem Boot", en: "boat", cat: "Verkehrsmittel", ex: "Am Wochenende fahren wir mit dem Boot auf dem See.", extra: false },
      { art: "die", sg: "Fähre", pl: "die Fähren", akk: "die Fähre", dat: "der Fähre", en: "ferry", cat: "Verkehrsmittel", ex: "Die Fähre fährt direkt auf die Insel.", extra: false },
      { art: "das", sg: "Flugzeug", pl: "die Flugzeuge", akk: "das Flugzeug", dat: "dem Flugzeug", en: "airplane", cat: "Verkehrsmittel", ex: "Bei Urlaubsreisen liegt das Flugzeug auf Platz eins.", extra: false },

      // Verkehr & Reisen
      { art: "der", sg: "Verkehr", pl: "— (singular)", akk: "den Verkehr", dat: "dem Verkehr", en: "traffic", cat: "Verkehr", ex: "Morgens gibt es in der Stadt viel Verkehr.", extra: false },
      { art: "der", sg: "Stau", pl: "die Staus", akk: "den Stau", dat: "dem Stau", en: "traffic jam", cat: "Verkehr", ex: "Auf den Autobahnen gibt es viele Staus.", extra: false },
      { art: "die", sg: "Autobahn", pl: "die Autobahnen", akk: "die Autobahn", dat: "der Autobahn", en: "highway / motorway", cat: "Verkehr", ex: "Auf der Autobahn A 8 sind Personen auf der Fahrbahn.", extra: false },
      { art: "die", sg: "Verspätung", pl: "die Verspätungen", akk: "die Verspätung", dat: "der Verspätung", en: "delay", cat: "Verkehr", ex: "Die Züge haben manchmal Verspätung.", extra: false },
      { art: "die", sg: "Abfahrt", pl: "die Abfahrten", akk: "die Abfahrt", dat: "der Abfahrt", en: "departure", cat: "Verkehr", ex: "Ich brauche Informationen über die Abfahrt und Ankunft von Zügen.", extra: false },
      { art: "die", sg: "Ankunft", pl: "die Ankünfte", akk: "die Ankunft", dat: "der Ankunft", en: "arrival", cat: "Verkehr", ex: "Die Ankunft des Zuges ist um 14.30 Uhr.", extra: false },
      { art: "das", sg: "Gleis", pl: "die Gleise", akk: "das Gleis", dat: "dem Gleis", en: "track / platform", cat: "Verkehr", ex: "Der Zug kommt am Gleis drei an.", extra: false },
      { art: "die", sg: "Fahrkarte", pl: "die Fahrkarten", akk: "die Fahrkarte", dat: "der Fahrkarte", en: "ticket (transport)", cat: "Verkehr", ex: "Fahrkarten für den Zug sind manchmal teuer.", extra: false },
      { art: "der", sg: "Fahrgast", pl: "die Fahrgäste", akk: "den Fahrgast", dat: "dem Fahrgast", en: "passenger (transit)", cat: "Verkehr", ex: "Alle Fahrgäste müssen aussteigen.", extra: false },
      { art: "der", sg: "Flughafen", pl: "die Flughäfen", akk: "den Flughafen", dat: "dem Flughafen", en: "airport", cat: "Verkehr", ex: "Auf dem Flughafen starten und landen viele Flugzeuge.", extra: false },
      { art: "der", sg: "Flugsteig", pl: "die Flugsteige", akk: "den Flugsteig", dat: "dem Flugsteig", en: "boarding gate", cat: "Verkehr", ex: "Passagiere nach London gehen bitte zu Flugsteig B 15.", extra: false },
      { art: "der", sg: "Passagier", pl: "die Passagiere", akk: "den Passagier", dat: "dem Passagier", en: "passenger (flight/ship)", cat: "Verkehr", ex: "Alle Passagiere warten am Gate.", extra: false },
      { art: "der", sg: "Parkplatz", pl: "die Parkplätze", akk: "den Parkplatz", dat: "dem Parkplatz", en: "parking space / parking lot", cat: "Verkehr", ex: "Das ist mein Parkplatz vor dem Büro.", extra: false },
      { art: "der", sg: "Bahnhof", pl: "die Bahnhöfe", akk: "den Bahnhof", dat: "dem Bahnhof", en: "train station", cat: "Verkehr", ex: "Ich fahre mit dem Bus zum Bahnhof.", extra: false },

      // Jahreszeiten, Wetter & Urlaub
      { art: "die", sg: "Jahreszeit", pl: "die Jahreszeiten", akk: "die Jahreszeit", dat: "der Jahreszeit", en: "season", cat: "Jahreszeiten & Wetter", ex: "Meine Lieblingsjahreszeit ist der Sommer.", extra: false },
      { art: "der", sg: "Winter", pl: "die Winter", akk: "den Winter", dat: "dem Winter", en: "winter", cat: "Jahreszeiten & Wetter", ex: "Im Winter schneit es oft in den Bergen.", extra: false },
      { art: "der", sg: "Frühling", pl: "die Frühlinge", akk: "den Frühling", dat: "dem Frühling", en: "spring", cat: "Jahreszeiten & Wetter", ex: "Im Frühling wird es wieder warm.", extra: false },
      { art: "der", sg: "Sommer", pl: "die Sommer", akk: "den Sommer", dat: "dem Sommer", en: "summer", cat: "Jahreszeiten & Wetter", ex: "Susi will im Sommer nach Spanien fahren.", extra: false },
      { art: "der", sg: "Herbst", pl: "die Herbste", akk: "den Herbst", dat: "dem Herbst", en: "autumn / fall", cat: "Jahreszeiten & Wetter", ex: "Im Herbst ist es oft windig und neblig.", extra: false },
      { art: "das", sg: "Wetter", pl: "— (singular)", akk: "das Wetter", dat: "dem Wetter", en: "weather", cat: "Jahreszeiten & Wetter", ex: "Wie ist das Wetter heute? — Es ist warm.", extra: false },
      { art: "die", sg: "Sonne", pl: "die Sonnen", akk: "die Sonne", dat: "der Sonne", en: "sun", cat: "Jahreszeiten & Wetter", ex: "Die Sonne scheint den ganzen Tag.", extra: false },
      { art: "der", sg: "Regen", pl: "— (singular)", akk: "den Regen", dat: "dem Regen", en: "rain", cat: "Jahreszeiten & Wetter", ex: "Ich mag den Regen nicht.", extra: false },
      { art: "der", sg: "Schnee", pl: "— (singular)", akk: "den Schnee", dat: "dem Schnee", en: "snow", cat: "Jahreszeiten & Wetter", ex: "Im Januar liegt in Österreich viel Schnee.", extra: false },
      { art: "der", sg: "Wind", pl: "die Winde", akk: "den Wind", dat: "dem Wind", en: "wind", cat: "Jahreszeiten & Wetter", ex: "An der Küste gibt es oft starken Wind.", extra: false },
      { art: "die", sg: "Temperatur", pl: "die Temperaturen", akk: "die Temperatur", dat: "der Temperatur", en: "temperature", cat: "Jahreszeiten & Wetter", ex: "Die Temperaturen liegen bei 20 Grad.", extra: false },
      { art: "der", sg: "Urlaub", pl: "die Urlaube", akk: "den Urlaub", dat: "dem Urlaub", en: "vacation / holiday", cat: "Urlaub", ex: "Wann fährst du in den Urlaub?", extra: false },
      { art: "die", sg: "Insel", pl: "die Inseln", akk: "die Insel", dat: "der Insel", en: "island", cat: "Urlaub", ex: "Ich fahre auf die Insel Kreta.", extra: false }
    ],
    verbs: [
      { inf: "ankommen", en: "to arrive", type: "Separable", caseGov: "an / in + Dat.", ich: "komme an", du: "kommst an", er: "kommt an", wir: "kommen an", ihr: "kommt an", sie: "kommen an", imp: "Komm gut an!", prt: "kam an", ex: "Der Zug kommt am Gleis 3 an. (ist angekommen)", extra: false },
      { inf: "aussteigen", en: "to get off / exit (vehicle)", type: "Separable", caseGov: "aus + Dat.", ich: "steige aus", du: "steigst aus", er: "steigt aus", wir: "steigen aus", ihr: "steigt aus", sie: "steigen aus", imp: "Steig aus! / Steigen Sie aus!", prt: "stieg aus", ex: "Alle Fahrgäste steigen aus. (sind ausgestiegen)", extra: false },
      { inf: "bleiben", en: "to stay / remain", type: "Regular (Perfekt: sein)", caseGov: "—", ich: "bleibe", du: "bleibst", er: "bleibt", wir: "bleiben", ihr: "bleibt", sie: "bleiben", imp: "Bleib! / Bleiben Sie!", prt: "blieb", ex: "Wie lange bleibst du im Urlaub? (ist geblieben)", extra: false },
      { inf: "fahren", en: "to drive / go / travel", type: "Vowel Change (a→ä)", caseGov: "mit + Dat. / nach", ich: "fahre", du: "fährst", er: "fährt", wir: "fahren", ihr: "fahrt", sie: "fahren", imp: "Fahr! / Fahren Sie!", prt: "fuhr", ex: "Womit fahren Sie zur Arbeit? — Ich fahre mit dem Zug.", extra: false },
      { inf: "fliegen", en: "to fly", type: "Regular (Perfekt: sein)", caseGov: "nach / in + Akk.", ich: "fliege", du: "fliegst", er: "fliegt", wir: "fliegen", ihr: "fliegt", sie: "fliegen", imp: "Flieg! / Fliegen Sie!", prt: "flog", ex: "Wir fliegen im Sommer nach Spanien. (ist geflogen)", extra: false },
      { inf: "klingen", en: "to sound", type: "Regular", caseGov: "—", ich: "klinge", du: "klingst", er: "klingt", wir: "klingen", ihr: "klingt", sie: "klingen", imp: "—", prt: "klang", ex: "Ein Wellnesshotel in den Bergen — das klingt gut!", extra: false },
      { inf: "landen", en: "to land", type: "Regular (-e-, Perfekt: sein)", caseGov: "in / auf + Dat.", ich: "lande", du: "landest", er: "landet", wir: "landen", ihr: "landet", sie: "landen", imp: "—", prt: "landete", ex: "Auf dem Flughafen starten und landen viele Flugzeuge.", extra: false },
      { inf: "nutzen", en: "to use / utilize", type: "Regular (-z: du nutzt)", caseGov: "+ Akk.", ich: "nutze", du: "nutzt", er: "nutzt", wir: "nutzen", ihr: "nutzt", sie: "nutzen", imp: "Nutz! / Nutzen Sie!", prt: "nutzte", ex: "Viele Deutsche nutzen öffentliche Verkehrsmittel. (hat genutzt)", extra: false },
      { inf: "regnen", en: "to rain", type: "Regular (-e-, impersonal)", caseGov: "—", ich: "—", du: "—", er: "regnet (es)", wir: "—", ihr: "—", sie: "—", imp: "—", prt: "regnete", ex: "Es regnet heute den ganzen Tag. (hat geregnet)", extra: false },
      { inf: "scheinen", en: "to shine", type: "Regular", caseGov: "—", ich: "scheine", du: "scheinst", er: "scheint", wir: "scheinen", ihr: "scheint", sie: "scheinen", imp: "—", prt: "schien", ex: "Die Sonne scheint. (hat geschienen)", extra: false },
      { inf: "schneien", en: "to snow", type: "Regular (impersonal)", caseGov: "—", ich: "—", du: "—", er: "schneit (es)", wir: "—", ihr: "—", sie: "—", imp: "—", prt: "schneite", ex: "Im Winter schneit es oft. (hat geschneit)", extra: false },
      { inf: "starten", en: "to take off / start", type: "Regular (-e-)", caseGov: "—", ich: "starte", du: "startest", er: "startet", wir: "starten", ihr: "startet", sie: "starten", imp: "Starte! / Starten Sie!", prt: "startete", ex: "Das Flugzeug startet pünktlich um 9 Uhr.", extra: false },
      { inf: "tun", en: "to do", type: "Irregular (wir tun)", caseGov: "+ Akk.", ich: "tue", du: "tust", er: "tut", wir: "tun", ihr: "tut", sie: "tun", imp: "Tu! / Tun Sie!", prt: "tat", ex: "Ich möchte im Urlaub einfach nichts tun. (hat getan)", extra: false },
      { inf: "weiterfahren", en: "to drive on / continue", type: "Separable + Vowel (a→ä)", caseGov: "—", ich: "fahre weiter", du: "fährst weiter", er: "fährt weiter", wir: "fahren weiter", ihr: "fahrt weiter", sie: "fahren weiter", imp: "Fahr weiter! / Fahren Sie weiter!", prt: "fuhr weiter", ex: "Der Bus fährt nicht weiter. (ist weitergefahren)", extra: false },
      { inf: "wollen", en: "to want (to)", type: "Modal Verb", caseGov: "+ Infinitiv", ich: "will", du: "willst", er: "will", wir: "wollen", ihr: "wollt", sie: "wollen", imp: "—", prt: "wollte", ex: "Susi will im Sommer nach Spanien fahren.", extra: false }
    ],
    expressions: [
      { de: "Womit fährst du / fahren Sie zur Arbeit? — Ich fahre mit dem Auto / dem Zug / der Bahn.", en: "How (by what means) do you get to work? — I go by car / train / rail.", note: "Always use mit + Dativ for means of transport.", extra: false },
      { de: "16 Prozent der Deutschen nutzen öffentliche Verkehrsmittel.", en: "16 percent of Germans use public transport.", note: "Key phrase for discussing transit habits and statistics.", extra: false },
      { de: "Die Züge haben oft Verspätung / sind meistens pünktlich.", en: "The trains are often delayed / are mostly on time.", note: "Verspätung haben = to be delayed.", extra: false },
      { de: "Der Zug kommt am Gleis drei an. / Alle Fahrgäste müssen aussteigen.", en: "The train arrives at platform 3. / All passengers must get off.", note: "Common train station and bus announcements.", extra: false },
      { de: "Passagiere nach London gehen bitte zu Flugsteig / Gate B 15.", en: "Passengers to London please proceed to gate B 15.", note: "Standard airport boarding announcement.", extra: false },
      { de: "Auf der Autobahn A 8 sind Personen auf der Fahrbahn. Bitte fahren Sie langsam!", en: "On motorway A 8 there are people on the roadway. Please drive slowly!", note: "Classic German radio traffic warning (Verkehrsmeldung).", extra: false },
      { de: "Die Sonne scheint. / Es regnet. / Es schneit. / Es ist windig und neblig.", en: "The sun is shining. / It is raining. / It is snowing. / It is windy and foggy.", note: "Core weather descriptions using impersonal es.", extra: false },
      { de: "Die Temperaturen liegen bei 20 Grad.", en: "Temperatures are around 20 degrees.", note: "Standard phrasing for weather forecasts.", extra: false },
      { de: "Wohin willst du fahren? — Wir fahren nach Österreich / in die Schweiz / auf die Insel Kreta.", en: "Where do you want to go? — We are going to Austria / Switzerland / the island of Crete.", note: "Direction depends on destination type: nach (no article), in + Akk. (article countries), auf + Akk. (islands).", extra: false },
      { de: "Warst du schon mal in Bayern? — Ja, es war herrlich! / Nein, leider noch nicht.", en: "Have you ever been to Bavaria? — Yes, it was wonderful! / No, unfortunately not yet.", note: "Natural travel smalltalk using Präteritum of sein (war).", extra: false }
    ],
    grammar: [
      {
        title: "1. Nomen und Artikel im Dativ (mit + Dativ)",
        badge: "Core",
        explanation: "The <strong>Dativ</strong> case is required after prepositions like <code>mit</code> and <code>zu</code>, and for static locations (<em>Wo?</em>). Watch masculine/neuter <strong>dem / einem</strong>, feminine <strong>der / einer</strong>, and plural <strong>den + -n</strong> on the noun.",
        table: {
          headers: ["Kasus", "Maskulin (der Zug)", "Feminin (die Bahn)", "Neutral (das Auto)", "Plural (die Verkehrsmittel)"],
          rows: [
            ["<strong>Nominativ</strong>", "der Zug / ein Zug", "die Bahn / eine Bahn", "das Auto / ein Auto", "die Verkehrsmittel"],
            ["<strong>Akkusativ</strong>", "den Zug / einen Zug", "die Bahn / eine Bahn", "das Auto / ein Auto", "die Verkehrsmittel"],
            ["<strong>Dativ</strong>", "<strong>dem</strong> Zug / <strong>einem</strong> Zug", "<strong>der</strong> Bahn / <strong>einer</strong> Bahn", "<strong>dem</strong> Auto / <strong>einem</strong> Auto", "<strong>den</strong> Verkehrsmittel<strong>n</strong>"]
          ]
        },
        tip: "In Dativ Plural, add <strong>-n</strong> to the noun unless the plural already ends in <code>-n</code> or <code>-s</code> (e.g., <em>mit den Fahrräder<strong>n</strong></em>, but <em>mit den Autos</em>)."
      },
      {
        title: "2. Possessivartikel (mein, dein, sein, ihr, unser, euer, Ihr)",
        badge: "Core",
        explanation: "Possessive articles show ownership and take the exact same endings as <code>ein/eine</code>. Feminine and plural take <strong>-e</strong> in Nominativ.",
        table: {
          headers: ["Pronomen", "Maskulin (Parkplatz)", "Feminin (Fahrkarte)", "Neutral (Auto)", "Plural (Fahrräder)"],
          rows: [
            ["<strong>ich</strong>", "mein Parkplatz", "mein<strong>e</strong> Fahrkarte", "mein Auto", "mein<strong>e</strong> Fahrräder"],
            ["<strong>du</strong>", "dein Parkplatz", "dein<strong>e</strong> Fahrkarte", "dein Auto", "dein<strong>e</strong> Fahrräder"],
            ["<strong>er / es</strong>", "sein Parkplatz", "sein<strong>e</strong> Fahrkarte", "sein Auto", "sein<strong>e</strong> Fahrräder"],
            ["<strong>sie (she)</strong>", "ihr Parkplatz", "ihr<strong>e</strong> Fahrkarte", "ihr Auto", "ihr<strong>e</strong> Fahrräder"],
            ["<strong>wir</strong>", "unser Parkplatz", "unser<strong>e</strong> Fahrkarte", "unser Auto", "unser<strong>e</strong> Fahrräder"],
            ["<strong>ihr</strong>", "euer Parkplatz", "eur<strong>e</strong> Fahrkarte", "euer Auto", "eur<strong>e</strong> Fahrräder"],
            ["<strong>sie (they) / Sie</strong>", "ihr / Ihr Parkplatz", "ihr<strong>e</strong> / Ihr<strong>e</strong> Fahrkarte", "ihr / Ihr Auto", "ihr<strong>e</strong> / Ihr<strong>e</strong> Fahrräder"]
          ]
        },
        tip: "Watch <code>euer</code>: when an ending is added, the middle <em>e</em> drops → <strong>eure</strong> Fahrkarte, <em>mit <strong>euren</strong> Fahrrädern</em>."
      },
      {
        title: "3. Lokal- und Temporalpräpositionen (Wohin? / Wo? / Wann?)",
        badge: "Essential",
        explanation: "Choose the right preposition for travel destinations (<em>Wohin?</em>), locations (<em>Wo?</em>), and months/seasons (<em>Wann?</em>).",
        table: {
          headers: ["Frage", "Präposition + Kasus", "Verwendung", "Beispiel"],
          rows: [
            ["<strong>Wohin?</strong>", "<strong>nach</strong> + Dat. (ohne Artikel)", "Cities, countries without article, home", "Ich fahre <strong>nach</strong> Spanien / Berlin / Hause."],
            ["<strong>Wohin?</strong>", "<strong>zu</strong> + Dat. (zum / zur)", "Places, work, stations", "Ich fahre <strong>zur</strong> Arbeit / <strong>zum</strong> Bahnhof."],
            ["<strong>Wohin?</strong>", "<strong>auf</strong> + Akk.", "Islands", "Ich fahre <strong>auf die</strong> Insel Kreta."],
            ["<strong>Wohin?</strong>", "<strong>in</strong> + Akk.", "Countries with article, buildings", "Ich fahre <strong>in die</strong> Türkei / <strong>in die</strong> Bibliothek."],
            ["<strong>Wo?</strong>", "<strong>in</strong> + Dat. (im)", "Inside transit or places", "Ich lese <strong>in der</strong> S-Bahn / <strong>im</strong> Zug."],
            ["<strong>Wann?</strong>", "<strong>in</strong> + Dat. (im)", "Months & seasons", "<strong>Im</strong> Winter / <strong>Im</strong> Januar schneit es."]
          ]
        },
        tip: "Contractions you must know: <code>zu + dem = zum</code>, <code>zu + der = zur</code>, <code>in + dem = im</code>."
      },
      {
        title: "4. Modalverb: wollen (Satzklammer)",
        badge: "Core",
        explanation: "<code>wollen</code> expresses a firm wish or plan. Like all modal verbs, <em>ich</em> and <em>er/sie/es</em> have identical forms with no ending, and the main verb moves to the end in the infinitive.",
        table: {
          headers: ["Pronomen", "wollen", "Beispielsatz (Satzklammer)"],
          rows: [
            ["<strong>ich</strong>", "<strong>will</strong>", "Ich <strong>will</strong> im Urlaub Ski <strong>fahren</strong>."],
            ["<strong>du</strong>", "<strong>willst</strong>", "Wohin <strong>willst</strong> du <strong>fahren</strong>?"],
            ["<strong>er / sie / es</strong>", "<strong>will</strong>", "Susi <strong>will</strong> im Sommer nach Spanien <strong>fahren</strong>."],
            ["<strong>wir / sie / Sie</strong>", "<strong>wollen</strong>", "Wir <strong>wollen</strong> zwei Wochen <strong>bleiben</strong>."],
            ["<strong>ihr</strong>", "<strong>wollt</strong>", "Wie lange <strong>wollt</strong> ihr in Berlin <strong>bleiben</strong>?"]
          ]
        },
        tip: "Use <em>möchte</em> for polite requests (<em>Ich möchte einen Kaffee</em>) and <em>wollen</em> for plans or strong intentions (<em>Ich will nach Italien fahren</em>)."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 8: WAS MAN SO BRAUCHT
  // =========================================================================
  {
    id: "spektrum-8",
    num: 8,
    source: "spektrum",
    code: "Kapitel 8",
    title: "Was man so braucht",
    subtitle: "Travel Essentials, Clothing, Colors, Shopping & Online Orders",
    color: "#9333ea",
    icon: "🧥",
    bookPages: "153–172",
    summary: "Pack for a trip, describe clothing, colors, and fashion preferences, shop in stores and online, and describe charts; master adjective endings in Nominativ and Akkusativ (A1+), comparative forms, welcher/dieser, müssen, and the conjunction denn.",
    nouns: [
      // Dinge für die Reise
      { art: "der", sg: "Reisepass", pl: "die Reisepässe", akk: "den Reisepass", dat: "dem Reisepass", en: "passport", cat: "Reisegepäck", ex: "Vergiss nicht, den Reisepass einzupacken!", extra: false },
      { art: "der", sg: "Führerschein", pl: "die Führerscheine", akk: "den Führerschein", dat: "dem Führerschein", en: "driver's license", cat: "Reisegepäck", ex: "Ich nehme immer meinen Führerschein mit.", extra: false },
      { art: "der", sg: "Koffer", pl: "die Koffer", akk: "den Koffer", dat: "dem Koffer", en: "suitcase", cat: "Reisegepäck", ex: "Mein Koffer ist für den Urlaub schon gepackt.", extra: false },
      { art: "der", sg: "Rucksack", pl: "die Rucksäcke", akk: "den Rucksack", dat: "dem Rucksack", en: "backpack", cat: "Reisegepäck", ex: "Für die Wanderung nehme ich meinen Rucksack mit.", extra: false },
      { art: "das", sg: "Geld", pl: "— (singular)", akk: "das Geld", dat: "dem Geld", en: "money", cat: "Reisegepäck", ex: "Hast du genug Geld für die Reise dabei?", extra: false },
      { art: "die", sg: "Kreditkarte", pl: "die Kreditkarten", akk: "die Kreditkarte", dat: "der Kreditkarte", en: "credit card", cat: "Reisegepäck", ex: "Im Hotel bezahle ich mit der Kreditkarte.", extra: false },
      { art: "das", sg: "Kopfkissen", pl: "die Kopfkissen", akk: "das Kopfkissen", dat: "dem Kopfkissen", en: "pillow", cat: "Reisegepäck", ex: "Er fährt nicht ohne sein Kopfkissen in den Urlaub.", extra: false },
      { art: "die", sg: "Sonnencreme", pl: "die Sonnencremes", akk: "die Sonnencreme", dat: "der Sonnencreme", en: "sunscreen", cat: "Reisegepäck", ex: "Ohne Sonnencreme fahre ich nicht in den Urlaub.", extra: false },
      { art: "die", sg: "Sportkleidung", pl: "— (singular)", akk: "die Sportkleidung", dat: "der Sportkleidung", en: "sportswear", cat: "Reisegepäck", ex: "Im Urlaub packe ich immer meine Sportkleidung ein.", extra: false },
      { art: "der", sg: "Fotoapparat", pl: "die Fotoapparate", akk: "den Fotoapparat", dat: "dem Fotoapparat", en: "camera", cat: "Reisegepäck", ex: "Ich nehme meinen Fotoapparat mit ans Meer.", extra: false },
      { art: "der", sg: "Terminkalender", pl: "die Terminkalender", akk: "den Terminkalender", dat: "dem Terminkalender", en: "appointment calendar / planner", cat: "Reisegepäck", ex: "Im Urlaub brauche ich keinen Terminkalender.", extra: false },
      { art: "das", sg: "Medikament", pl: "die Medikamente", akk: "das Medikament", dat: "dem Medikament", en: "medication / medicine", cat: "Reisegepäck", ex: "Ich nehme immer Medikamente mit, denn ich habe oft Kopfschmerzen.", extra: false },

      // Kleidung & Mode
      { art: "die", sg: "Kleidung", pl: "— (singular)", akk: "die Kleidung", dat: "der Kleidung", en: "clothing / clothes", cat: "Kleidung & Mode", ex: "66 Prozent bestellen ihre Kleidung online.", extra: false },
      { art: "der", sg: "Anzug", pl: "die Anzüge", akk: "den Anzug", dat: "dem Anzug", en: "suit", cat: "Kleidung & Mode", ex: "Ich suche einen schwarzen Anzug.", extra: false },
      { art: "der", sg: "Pullover", pl: "die Pullover", akk: "den Pullover", dat: "dem Pullover", en: "sweater / pullover", cat: "Kleidung & Mode", ex: "Sie mag gelbe Pullover.", extra: false },
      { art: "der", sg: "Rock", pl: "die Röcke", akk: "den Rock", dat: "dem Rock", en: "skirt", cat: "Kleidung & Mode", ex: "Der blaue Rock sieht sehr schick aus.", extra: false },
      { art: "der", sg: "Mantel", pl: "die Mäntel", akk: "den Mantel", dat: "dem Mantel", en: "coat", cat: "Kleidung & Mode", ex: "Im Winter trage ich einen warmen Mantel.", extra: false },
      { art: "der", sg: "Schal", pl: "die Schals", akk: "den Schal", dat: "dem Schal", en: "scarf", cat: "Kleidung & Mode", ex: "Ich hätte gern diesen bunten Schal.", extra: false },
      { art: "die", sg: "Hose", pl: "die Hosen", akk: "die Hose", dat: "der Hose", en: "trousers / pants", cat: "Kleidung & Mode", ex: "Was kostet die blaue Hose?", extra: false },
      { art: "die", sg: "Jeans", pl: "die Jeans", akk: "die Jeans", dat: "der Jeans", en: "jeans", cat: "Kleidung & Mode", ex: "Paul trägt gern T-Shirts und Jeans.", extra: false },
      { art: "die", sg: "Bluse", pl: "die Blusen", akk: "die Bluse", dat: "der Bluse", en: "blouse", cat: "Kleidung & Mode", ex: "Die Bluse ist zu groß. Haben Sie sie eine Nummer kleiner?", extra: false },
      { art: "die", sg: "Jacke", pl: "die Jacken", akk: "die Jacke", dat: "der Jacke", en: "jacket", cat: "Kleidung & Mode", ex: "Es ist kalt, zieh bitte deine Jacke an.", extra: false },
      { art: "die", sg: "Mütze", pl: "die Mützen", akk: "die Mütze", dat: "der Mütze", en: "beanie / cap", cat: "Kleidung & Mode", ex: "Im Winter trage ich immer eine Mütze.", extra: false },
      { art: "das", sg: "Hemd", pl: "die Hemden", akk: "das Hemd", dat: "dem Hemd", en: "shirt (button-up)", cat: "Kleidung & Mode", ex: "Kann ich dieses Hemd einmal anprobieren?", extra: false },
      { art: "das", sg: "Kleid", pl: "die Kleider", akk: "das Kleid", dat: "dem Kleid", en: "dress", cat: "Kleidung & Mode", ex: "Caroline wählt für die Filmpremiere ein rotes Kleid.", extra: false },
      { art: "das", sg: "T-Shirt", pl: "die T-Shirts", akk: "das T-Shirt", dat: "dem T-Shirt", en: "T-shirt", cat: "Kleidung & Mode", ex: "Im Sommer trage ich am liebsten T-Shirts.", extra: false },
      { art: "der", sg: "Schuh", pl: "die Schuhe", akk: "den Schuh", dat: "dem Schuh", en: "shoe", cat: "Kleidung & Mode", ex: "Deine grünen Schuhe sehen toll aus!", extra: false },
      { art: "die", sg: "Farbe", pl: "die Farben", akk: "die Farbe", dat: "der Farbe", en: "color", cat: "Kleidung & Mode", ex: "Bruno kombiniert gern verschiedene Farben.", extra: false },
      { art: "die", sg: "Lieblingsfarbe", pl: "die Lieblingsfarben", akk: "die Lieblingsfarbe", dat: "der Lieblingsfarbe", en: "favorite color", cat: "Kleidung & Mode", ex: "Meine Lieblingsfarbe ist Blau.", extra: false },
      { art: "die", sg: "Größe", pl: "die Größen", akk: "die Größe", dat: "der Größe", en: "size", cat: "Einkaufen", ex: "Ich habe Größe 40.", extra: false },

      // Einkaufen & Produkte
      { art: "das", sg: "Geschäft", pl: "die Geschäfte", akk: "das Geschäft", dat: "dem Geschäft", en: "shop / store", cat: "Einkaufen", ex: "Lebensmittel kaufe ich lieber im Geschäft.", extra: false },
      { art: "das", sg: "Internet", pl: "— (singular)", akk: "das Internet", dat: "dem Internet", en: "internet", cat: "Einkaufen", ex: "Ich bestelle im Internet oft Bücher.", extra: false },
      { art: "das", sg: "Geschirr", pl: "— (singular)", akk: "das Geschirr", dat: "dem Geschirr", en: "dishes / tableware", cat: "Einkaufen", ex: "Wir haben neues Geschirr online bestellt.", extra: false },
      { art: "das", sg: "Spielzeug", pl: "die Spielzeuge", akk: "das Spielzeug", dat: "dem Spielzeug", en: "toy / toys", cat: "Einkaufen", ex: "Viele Eltern kaufen Spielzeug im Internet.", extra: false },
      { art: "die", sg: "Eintrittskarte", pl: "die Eintrittskarten", akk: "die Eintrittskarte", dat: "der Eintrittskarte", en: "admission ticket", cat: "Einkaufen", ex: "Wir buchen die Eintrittskarten online.", extra: false },
      { art: "das", sg: "Ergebnis", pl: "die Ergebnisse", akk: "das Ergebnis", dat: "dem Ergebnis", en: "result", cat: "Grafik & Statistik", ex: "Ich finde das Ergebnis nicht überraschend.", extra: false }
    ],
    verbs: [
      { inf: "anprobieren", en: "to try on", type: "Separable (-ieren)", caseGov: "+ Akk.", ich: "probiere an", du: "probierst an", er: "probiert an", wir: "probieren an", ihr: "probiert an", sie: "probieren an", imp: "Probier an! / Probieren Sie an!", prt: "probierte an", ex: "Ich probiere den Anzug an. (hat anprobiert)", extra: false },
      { inf: "anziehen", en: "to put on / wear", type: "Separable", caseGov: "+ Akk.", ich: "ziehe an", du: "ziehst an", er: "zieht an", wir: "ziehen an", ihr: "zieht an", sie: "ziehen an", imp: "Zieh an! / Ziehen Sie an!", prt: "zog an", ex: "Ich ziehe mein neues Kleid an. (hat angezogen)", extra: false },
      { inf: "aussehen", en: "to look / appear", type: "Separable + Vowel (e→ie)", caseGov: "—", ich: "sehe aus", du: "siehst aus", er: "sieht aus", wir: "sehen aus", ihr: "seht aus", sie: "sehen aus", imp: "—", prt: "sah aus", ex: "Du siehst toll aus! (hat ausgesehen)", extra: false },
      { inf: "belegen", en: "to occupy / rank (place)", type: "Inseparable (be-)", caseGov: "+ Akk.", ich: "belege", du: "belegst", er: "belegt", wir: "belegen", ihr: "belegt", sie: "belegen", imp: "—", prt: "belegte", ex: "Bücher belegen Platz 3. (hat belegt)", extra: false },
      { inf: "bestellen", en: "to order", type: "Inseparable (be-)", caseGov: "+ Akk.", ich: "bestelle", du: "bestellst", er: "bestellt", wir: "bestellen", ihr: "bestellt", sie: "bestellen", imp: "Bestell! / Bestellen Sie!", prt: "bestellte", ex: "Viele Deutsche bestellen ihre Kleidung im Internet. (hat bestellt)", extra: false },
      { inf: "buchen", en: "to book", type: "Regular", caseGov: "+ Akk.", ich: "buche", du: "buchst", er: "bucht", wir: "buchen", ihr: "bucht", sie: "buchen", imp: "Buch! / Buchen Sie!", prt: "buchte", ex: "Albert bucht seine Reisen online. (hat gebucht)", extra: false },
      { inf: "herunterladen", en: "to download", type: "Separable + Vowel (a→ä)", caseGov: "+ Akk.", ich: "lade herunter", du: "lädst herunter", er: "lädt herunter", wir: "laden herunter", ihr: "ladet herunter", sie: "laden herunter", imp: "Lad herunter! / Laden Sie herunter!", prt: "lud herunter", ex: "Ich lade die E-Books schnell herunter. (hat heruntergeladen)", extra: false },
      { inf: "interessieren", en: "to interest", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "interessiere", du: "interessierst", er: "interessiert", wir: "interessieren", ihr: "interessiert", sie: "interessieren", imp: "—", prt: "interessierte", ex: "Michael interessiert die Frage. (hat interessiert)", extra: false },
      { inf: "kombinieren", en: "to combine", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "kombiniere", du: "kombinierst", er: "kombiniert", wir: "kombinieren", ihr: "kombiniert", sie: "kombinieren", imp: "Kombinier! / Kombinieren Sie!", prt: "kombinierte", ex: "Bruno kombiniert gern verschiedene Farben. (hat kombiniert)", extra: false },
      { inf: "mitnehmen", en: "to take along", type: "Separable + Vowel (e→i)", caseGov: "+ Akk.", ich: "nehme mit", du: "nimmst mit", er: "nimmt mit", wir: "nehmen mit", ihr: "nehmt mit", sie: "nehmen mit", imp: "Nimm mit! / Nehmen Sie mit!", prt: "nahm mit", ex: "Ich nehme meinen Führerschein mit. (hat mitgenommen)", extra: false },
      { inf: "müssen", en: "must / to have to", type: "Modal Verb", caseGov: "+ Infinitiv", ich: "muss", du: "musst", er: "muss", wir: "müssen", ihr: "müsst", sie: "müssen", imp: "—", prt: "musste", ex: "Wir müssen morgen Vormittag in die Stadt gehen.", extra: false },
      { inf: "reisen", en: "to travel", type: "Regular (-s: du reist, Perfekt: sein)", caseGov: "nach / in + Akk.", ich: "reise", du: "reist", er: "reist", wir: "reisen", ihr: "reist", sie: "reisen", imp: "Reis! / Reisen Sie!", prt: "reiste", ex: "Johanna reist viel. (ist gereist)", extra: false },
      { inf: "sprechen", en: "to speak / talk", type: "Vowel Change (e→i)", caseGov: "mit + Dat. / über + Akk.", ich: "spreche", du: "sprichst", er: "spricht", wir: "sprechen", ihr: "sprecht", sie: "sprechen", imp: "Sprich! / Sprechen Sie!", prt: "sprach", ex: "Sprichst du morgen mit dem Chef? (hat gesprochen)", extra: false },
      { inf: "stimmen", en: "to be right / correct", type: "Regular", caseGov: "—", ich: "stimme", du: "stimmst", er: "stimmt", wir: "stimmen", ihr: "stimmt", sie: "stimmen", imp: "—", prt: "stimmte", ex: "Ja, das stimmt!", extra: false },
      { inf: "tragen", en: "to wear / carry", type: "Vowel Change (a→ä)", caseGov: "+ Akk.", ich: "trage", du: "trägst", er: "trägt", wir: "tragen", ihr: "tragt", sie: "tragen", imp: "Trag! / Tragen Sie!", prt: "trug", ex: "Paul trägt gern Jeans. (hat getragen)", extra: false },
      { inf: "wählen", en: "to choose / select", type: "Regular", caseGov: "+ Akk.", ich: "wähle", du: "wählst", er: "wählt", wir: "wählen", ihr: "wählt", sie: "wählen", imp: "Wähl! / Wählen Sie!", prt: "wählte", ex: "Caroline wählt für die Filmpremiere ein rotes Kleid. (hat gewählt)", extra: false },
      { inf: "warten", en: "to wait", type: "Regular (-e-)", caseGov: "auf + Akk.", ich: "warte", du: "wartest", er: "wartet", wir: "warten", ihr: "wartet", sie: "warten", imp: "Warte! / Warten Sie!", prt: "wartete", ex: "Die Fans warten vor dem Kino. (hat gewartet)", extra: false }
    ],
    expressions: [
      { de: "Ohne Sonnencreme fahre ich nicht in den Urlaub.", en: "I don't go on vacation without sunscreen.", note: "ohne always takes Akkusativ (usually without an article).", extra: false },
      { de: "Ich finde diesen schwarzen Anzug sehr schick. / Deine grünen Schuhe sehen toll aus!", en: "I find this black suit very chic. / Your green shoes look great!", note: "Shows adjective endings in Akkusativ masculine (-en) and Nominativ plural (-en).", extra: false },
      { de: "Ich hätte gern diesen bunten Schal.", en: "I would like this colorful scarf.", note: "Polite shopping request using Konjunktiv II hätte gern.", extra: false },
      { de: "Kann ich dieses Hemd einmal anprobieren? — Ich habe Größe 40.", en: "Can I try on this shirt? — I wear size 40.", note: "Essential fitting-room phrases.", extra: false },
      { de: "Die Bluse ist zu groß / zu klein. Haben Sie sie eine Nummer größer / kleiner?", en: "The blouse is too big / too small. Do you have it one size larger / smaller?", note: "Uses comparative adjectives größer / kleiner for shopping.", extra: false },
      { de: "Kann ich das Kleid umtauschen? — Gut, ich nehme die Hose.", en: "Can I exchange the dress? — Good, I'll take the trousers.", note: "Core checkout and return phrases.", extra: false },
      { de: "Lebensmittel kaufe ich lieber im Geschäft, aber Bücher bestelle ich online.", en: "I prefer buying groceries in the store, but I order books online.", note: "lieber is the comparative of gern.", extra: false },
      { de: "Auf Platz 1 liegt Kleidung. Danach kommen Möbel mit 51 Prozent. Bücher belegen Platz 3.", en: "Clothing is in 1st place. Next comes furniture at 51%. Books take 3rd place.", note: "Standard phrases for describing a chart or ranking (Grafik beschreiben).", extra: false },
      { de: "Auf dem letzten Platz liegen Lebensmittel. Ich finde das Ergebnis nicht überraschend.", en: "Groceries are in last place. I don't find the result surprising.", note: "Useful for summarizing survey data.", extra: false }
    ],
    grammar: [
      {
        title: "1. Frage- und Demonstrativartikel: welcher & dieser",
        badge: "Core",
        explanation: "<code>welcher</code> (which) and <code>dieser</code> (this) take the exact same endings as the definite articles (<em>der, die, das, den</em>). Only masculine changes in Akkusativ: <strong>-er → -en</strong>.",
        table: {
          headers: ["Kasus", "Maskulin (Anzug)", "Feminin (Hose)", "Neutral (Kleid)", "Plural (Schuhe)"],
          rows: [
            ["<strong>Nominativ</strong>", "welch<strong>er</strong> / dies<strong>er</strong> Anzug", "welch<strong>e</strong> / dies<strong>e</strong> Hose", "welch<strong>es</strong> / dies<strong>es</strong> Kleid", "welch<strong>e</strong> / dies<strong>e</strong> Schuhe"],
            ["<strong>Akkusativ</strong>", "welch<strong>en</strong> / dies<strong>en</strong> Anzug", "welch<strong>e</strong> / dies<strong>e</strong> Hose", "welch<strong>es</strong> / dies<strong>es</strong> Kleid", "welch<strong>e</strong> / dies<strong>e</strong> Schuhe"]
          ]
        },
        tip: "Easy shortcut: match the last letter of <em>der/die/das/den</em> → <em>dies<strong>er</strong>, dies<strong>e</strong>, dies<strong>es</strong>, dies<strong>en</strong></em>."
      },
      {
        title: "2. Adjektivdeklination im Nominativ und Akkusativ (A1+)",
        badge: "A1+ Focus",
        explanation: "When an adjective comes <em>before</em> a noun, its ending depends on the article, gender, and case. After <strong>der/die/das</strong> (definite), it's mostly <code>-e</code> (except Akk. Mask. & Plural = <code>-en</code>). After <strong>ein/mein</strong> (indefinite), the adjective carries the gender signal (<code>-er, -e, -es</code>).",
        table: {
          headers: ["Kasus & Artikel", "Maskulin (Anzug)", "Feminin (Hose)", "Neutral (Kleid)", "Plural (Schuhe)"],
          rows: [
            ["<strong>Nom. (der/die/das)</strong>", "der schwarz<strong>e</strong> Anzug", "die blau<strong>e</strong> Hose", "das weiß<strong>e</strong> Kleid", "die grün<strong>en</strong> Schuhe"],
            ["<strong>Nom. (ein/mein)</strong>", "ein schwarz<strong>er</strong> Anzug", "eine blau<strong>e</strong> Hose", "ein weiß<strong>es</strong> Kleid", "grün<strong>e</strong> / meine grün<strong>en</strong> Schuhe"],
            ["<strong>Akk. (den/die/das)</strong>", "den schwarz<strong>en</strong> Anzug", "die blau<strong>e</strong> Hose", "das weiß<strong>e</strong> Kleid", "die grün<strong>en</strong> Schuhe"],
            ["<strong>Akk. (einen/meinen)</strong>", "einen schwarz<strong>en</strong> Anzug", "eine blau<strong>e</strong> Hose", "ein weiß<strong>es</strong> Kleid", "grün<strong>e</strong> / meine grün<strong>en</strong> Schuhe"]
          ]
        },
        tip: "Notice that Feminine (<code>-e</code>) and Neuter (<code>-e / -es</code>) are identical in Nominativ and Akkusativ. Only Masculine Akkusativ switches to <strong>-en</strong>!"
      },
      {
        title: "3. Adjektive: Komparativ",
        badge: "Core",
        explanation: "Form the comparative by adding <strong>-er</strong>. Short single-syllable adjectives with <code>a, o, u</code> usually add an Umlaut (<code>ä, ö, ü</code>). Adjectives ending in <code>-er</code> drop the <em>e</em> (<em>teuer → teurer</em>).",
        table: {
          headers: ["Regel", "Positiv", "Komparativ"],
          rows: [
            ["Regular (<strong>+ -er</strong>)", "klein / schön / preiswert", "klein<strong>er</strong> / schön<strong>er</strong> / preiswert<strong>er</strong>"],
            ["Ending in <strong>-er</strong>", "teuer", "teur<strong>er</strong>"],
            ["Umlaut (<strong>a→ä, o→ö, u→ü</strong>)", "alt / groß / warm", "<strong>ä</strong>lter / gr<strong>ö</strong>ßer / w<strong>ä</strong>rmer"],
            ["Irregular (<strong>Sonderformen</strong>)", "gut / gern / viel", "<strong>besser</strong> / <strong>lieber</strong> / <strong>mehr</strong>"]
          ]
        },
        tip: "Don't say <em>guter</em> or <em>gerner</em> — always use <strong>besser</strong> and <strong>lieber</strong>."
      },
      {
        title: "4. Konjunktion denn (Position 0) & Modalverb müssen",
        badge: "Essential",
        explanation: "<code>denn</code> (because) connects two main clauses and occupies <strong>Position 0</strong>, so the conjugated verb in the second clause stays in <strong>Position 2</strong>.",
        table: {
          headers: ["Satz 1", "Pos. 0", "Pos. 1", "Pos. 2 (Verb)", "Rest"],
          rows: [
            ["Ich nehme meinen Führerschein mit,", "<strong>denn</strong>", "ich", "<strong>fahre</strong>", "mit dem Auto in den Urlaub."],
            ["Ich nehme Medikamente mit,", "<strong>denn</strong>", "ich", "<strong>habe</strong>", "oft Kopfschmerzen."],
            ["<strong>müssen</strong> (Modalverb)", "—", "Wir", "<strong>müssen</strong>", "morgen in die Stadt <strong>gehen</strong>."]
          ]
        },
        tip: "Unlike <em>weil</em> (learned later at A2), <strong>denn</strong> does NOT push the verb to the end — normal main-clause word order stays intact!"
      }
    ]
  },

  // =========================================================================
  // KAPITEL 9: ARBEIT, PROBLEME UND TERMINE
  // =========================================================================
  {
    id: "spektrum-9",
    num: 9,
    source: "spektrum",
    code: "Kapitel 9",
    title: "Arbeit, Probleme und Termine",
    subtitle: "Office Tasks, Tech Problems, Customer Service, Dates & Appointments",
    color: "#2563eb",
    icon: "💼",
    bookPages: "173–192",
    summary: "Describe office tasks, handle technical problems and customer service calls, schedule/reschedule appointments, write formal and informal emails, and express dates; master ordinal numbers, Akkusativ personal pronouns, and temporal prepositions.",
    nouns: [
      // Büro & Arbeit
      { art: "das", sg: "Büro", pl: "die Büros", akk: "das Büro", dat: "dem Büro", en: "office", cat: "Büro & Beruf", ex: "Im Büro beantworte ich viele E-Mails.", extra: false },
      { art: "das", sg: "Dokument", pl: "die Dokumente", akk: "das Dokument", dat: "dem Dokument", en: "document", cat: "Büro & Beruf", ex: "Otto übersetzt Dokumente ins Deutsche.", extra: false },
      { art: "die", sg: "E-Mail", pl: "die E-Mails", akk: "die E-Mail", dat: "der E-Mail", en: "email", cat: "Büro & Beruf", ex: "Druckst du bitte die E-Mail aus?", extra: false },
      { art: "das", sg: "Telefongespräch", pl: "die Telefongespräche", akk: "das Telefongespräch", dat: "dem Telefongespräch", en: "phone call", cat: "Büro & Beruf", ex: "Frau Müller führt viele Telefongespräche.", extra: false },
      { art: "der", sg: "Mitarbeiter", pl: "die Mitarbeiter", akk: "den Mitarbeiter", dat: "dem Mitarbeiter", en: "employee / coworker", cat: "Büro & Beruf", ex: "98 Prozent der Mitarbeiter finden eine positive Arbeitsatmosphäre wichtig.", extra: false },
      { art: "der", sg: "Chef", pl: "die Chefs", akk: "den Chef", dat: "dem Chef", en: "boss", cat: "Büro & Beruf", ex: "Petra vereinbart einen Termin mit dem Chef.", extra: false },
      { art: "die", sg: "Praktikantin", pl: "die Praktikantinnen", akk: "die Praktikantin", dat: "der Praktikantin", en: "intern (female)", cat: "Büro & Beruf", ex: "Die Praktikantin scannt die Fotos.", extra: false },
      { art: "der", sg: "Wissenschaftler", pl: "die Wissenschaftler", akk: "den Wissenschaftler", dat: "dem Wissenschaftler", en: "scientist / researcher", cat: "Büro & Beruf", ex: "Wissenschaftler führen Experimente durch.", extra: false },
      { art: "das", sg: "Experiment", pl: "die Experimente", akk: "das Experiment", dat: "dem Experiment", en: "experiment", cat: "Büro & Beruf", ex: "Wir führen im Labor ein neues Experiment durch.", extra: false },
      { art: "die", sg: "Besprechung", pl: "die Besprechungen", akk: "die Besprechung", dat: "der Besprechung", en: "meeting", cat: "Büro & Beruf", ex: "Die Besprechung dauert von 11.00 bis 12.00 Uhr.", extra: false },
      { art: "der", sg: "Besprechungsraum", pl: "die Besprechungsräume", akk: "den Besprechungsraum", dat: "dem Besprechungsraum", en: "meeting room", cat: "Büro & Beruf", ex: "Otto kontrolliert die Technik im Besprechungsraum.", extra: false },
      { art: "das", sg: "Protokoll", pl: "die Protokolle", akk: "das Protokoll", dat: "dem Protokoll", en: "minutes / protocol", cat: "Büro & Beruf", ex: "Bei der Besprechung schreibe ich Protokoll.", extra: false },
      { art: "das", sg: "Referat", pl: "die Referate", akk: "das Referat", dat: "dem Referat", en: "presentation / report", cat: "Büro & Beruf", ex: "Morgen halte ich ein kurzes Referat.", extra: false },
      { art: "der", sg: "Vortrag", pl: "die Vorträge", akk: "den Vortrag", dat: "dem Vortrag", en: "lecture / talk", cat: "Büro & Beruf", ex: "Sie hält einen Vortrag über neue Technik.", extra: false },
      { art: "der", sg: "Gast", pl: "die Gäste", akk: "den Gast", dat: "dem Gast", en: "guest", cat: "Büro & Beruf", ex: "Sabine holt die Gäste vom Flughafen ab.", extra: false },
      { art: "das", sg: "Gehalt", pl: "die Gehälter", akk: "das Gehalt", dat: "dem Gehalt", en: "salary", cat: "Büro & Beruf", ex: "Auf Platz 3 liegt ein gutes Gehalt.", extra: false },
      { art: "die", sg: "Arbeitsatmosphäre", pl: "— (singular)", akk: "die Arbeitsatmosphäre", dat: "der Arbeitsatmosphäre", en: "work atmosphere", cat: "Büro & Beruf", ex: "Eine positive Arbeitsatmosphäre ist sehr wichtig.", extra: false },

      // Technische Probleme & Kundenservice
      { art: "das", sg: "Problem", pl: "die Probleme", akk: "das Problem", dat: "dem Problem", en: "problem", cat: "Probleme & Service", ex: "Kannst du das Problem irgendwie lösen?", extra: false },
      { art: "die", sg: "Technik", pl: "— (singular)", akk: "die Technik", dat: "der Technik", en: "technology / equipment", cat: "Probleme & Service", ex: "Die Technik funktioniert heute nicht.", extra: false },
      { art: "die", sg: "Internetverbindung", pl: "die Internetverbindungen", akk: "die Internetverbindung", dat: "der Internetverbindung", en: "internet connection", cat: "Probleme & Service", ex: "Wir haben leider keine Internetverbindung.", extra: false },
      { art: "der", sg: "Kopierer", pl: "die Kopierer", akk: "den Kopierer", dat: "dem Kopierer", en: "copier / photocopier", cat: "Probleme & Service", ex: "Manchmal gibt es Probleme mit dem Kopierer.", extra: false },
      { art: "der", sg: "Drucker", pl: "die Drucker", akk: "den Drucker", dat: "dem Drucker", en: "printer", cat: "Probleme & Service", ex: "Der Drucker ist kaputt.", extra: false },
      { art: "die", sg: "Reparatur", pl: "die Reparaturen", akk: "die Reparatur", dat: "der Reparatur", en: "repair", cat: "Probleme & Service", ex: "Wir brauchen eine schnelle Reparatur.", extra: false },
      { art: "der", sg: "Monteur", pl: "die Monteure", akk: "den Monteur", dat: "dem Monteur", en: "technician / repairman", cat: "Probleme & Service", ex: "Wann kann der Monteur vorbeikommen?", extra: false },
      { art: "der", sg: "Klempner", pl: "die Klempner", akk: "den Klempner", dat: "dem Klempner", en: "plumber", cat: "Probleme & Service", ex: "Ich erwarte den Klempner am Montagvormittag.", extra: false },
      { art: "der", sg: "Kundenservice", pl: "— (singular)", akk: "den Kundenservice", dat: "dem Kundenservice", en: "customer service", cat: "Probleme & Service", ex: "Bitte verbinden Sie mich mit dem Kundenservice.", extra: false },
      { art: "der", sg: "Preis", pl: "die Preise", akk: "den Preis", dat: "dem Preis", en: "price", cat: "Probleme & Service", ex: "Bitte informieren Sie mich über die Preise.", extra: false },

      // Termine & E-Mails
      { art: "der", sg: "Termin", pl: "die Termine", akk: "den Termin", dat: "dem Termin", en: "appointment", cat: "Termine & Kommunikation", ex: "Leider müssen wir den Termin verschieben.", extra: false },
      { art: "der", sg: "Feiertag", pl: "die Feiertage", akk: "den Feiertag", dat: "dem Feiertag", en: "public holiday", cat: "Termine & Kommunikation", ex: "Am 3. Oktober ist in Deutschland ein Feiertag.", extra: false },
      { art: "das", sg: "Datum", pl: "die Daten", akk: "das Datum", dat: "dem Datum", en: "date", cat: "Termine & Kommunikation", ex: "Welches Datum haben wir heute?", extra: false },
      { art: "die", sg: "Anrede", pl: "die Anreden", akk: "die Anrede", dat: "der Anrede", en: "salutation / greeting (email)", cat: "Termine & Kommunikation", ex: "Eine formelle Anrede ist: Sehr geehrte Damen und Herren.", extra: false },
      { art: "der", sg: "Gruß", pl: "die Grüße", akk: "den Gruß", dat: "dem Gruß", en: "closing / regards", cat: "Termine & Kommunikation", ex: "Mit freundlichen Grüßen steht am Ende einer formellen E-Mail.", extra: false }
    ],
    verbs: [
      { inf: "abholen", en: "to pick up", type: "Separable", caseGov: "+ Akk.", ich: "hole ab", du: "holst ab", er: "holt ab", wir: "holen ab", ihr: "holt ab", sie: "holen ab", imp: "Hol ab! / Holen Sie ab!", prt: "holte ab", ex: "Sabine holt die Gäste vom Flughafen ab. (hat abgeholt)", extra: false },
      { inf: "absagen", en: "to cancel", type: "Separable", caseGov: "+ Akk.", ich: "sage ab", du: "sagst ab", er: "sagt ab", wir: "sagen ab", ihr: "sagt ab", sie: "sagen ab", imp: "Sag ab! / Sagen Sie ab!", prt: "sagte ab", ex: "Wir sagen den Termin ab. (hat abgesagt)", extra: false },
      { inf: "ausdrucken", en: "to print out", type: "Separable", caseGov: "+ Akk.", ich: "drucke aus", du: "druckst aus", er: "druckt aus", wir: "drucken aus", ihr: "druckt aus", sie: "drucken aus", imp: "Druck aus! / Drucken Sie aus!", prt: "druckte aus", ex: "Druckst du die E-Mail aus? (hat ausgedruckt)", extra: false },
      { inf: "beantworten", en: "to answer / reply to", type: "Inseparable (be-, -e-)", caseGov: "+ Akk.", ich: "beantworte", du: "beantwortest", er: "beantwortet", wir: "beantworten", ihr: "beantwortet", sie: "beantworten", imp: "Beantworte! / Beantworten Sie!", prt: "beantwortete", ex: "Ich beantworte die E-Mail. (hat beantwortet)", extra: false },
      { inf: "durchführen", en: "to carry out / conduct", type: "Separable", caseGov: "+ Akk.", ich: "führe durch", du: "führst durch", er: "führt durch", wir: "führen durch", ihr: "führt durch", sie: "führen durch", imp: "Führ durch! / Führen Sie durch!", prt: "führte durch", ex: "Wissenschaftler führen Experimente durch. (hat durchgeführt)", extra: false },
      { inf: "erwarten", en: "to expect / await", type: "Inseparable (er-, -e-)", caseGov: "+ Akk.", ich: "erwarte", du: "erwartest", er: "erwartet", wir: "erwarten", ihr: "erwartet", sie: "erwarten", imp: "Erwarte! / Erwarten Sie!", prt: "erwartete", ex: "Ich erwarte den Klempner am Montagvormittag. (hat erwartet)", extra: false },
      { inf: "führen", en: "to conduct / lead (a call)", type: "Regular", caseGov: "+ Akk.", ich: "führe", du: "führst", er: "führt", wir: "führen", ihr: "führt", sie: "führen", imp: "Führ! / Führen Sie!", prt: "führte", ex: "Frau Müller führt viele Telefongespräche. (hat geführt)", extra: false },
      { inf: "funktionieren", en: "to work / function", type: "Regular (-ieren)", caseGov: "—", ich: "funktioniere", du: "funktionierst", er: "funktioniert", wir: "funktionieren", ihr: "funktioniert", sie: "funktionieren", imp: "—", prt: "funktionierte", ex: "Der Kopierer funktioniert nicht. (hat funktioniert)", extra: false },
      { inf: "halten", en: "to hold / give (a talk)", type: "Vowel Change (a→ä)", caseGov: "+ Akk.", ich: "halte", du: "hältst", er: "hält", wir: "halten", ihr: "haltet", sie: "halten", imp: "Halt! / Halten Sie!", prt: "hielt", ex: "Sie hält heute einen Vortrag. (hat gehalten)", extra: false },
      { inf: "informieren", en: "to inform", type: "Regular (-ieren)", caseGov: "+ Akk. / über + Akk.", ich: "informiere", du: "informierst", er: "informiert", wir: "informieren", ihr: "informiert", sie: "informieren", imp: "Informier! / Informieren Sie!", prt: "informierte", ex: "Ich informiere Frau Krause über die Preise. (hat informiert)", extra: false },
      { inf: "kontrollieren", en: "to check / inspect", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "kontrolliere", du: "kontrollierst", er: "kontrolliert", wir: "kontrollieren", ihr: "kontrolliert", sie: "kontrollieren", imp: "Kontrollier! / Kontrollieren Sie!", prt: "kontrollierte", ex: "Otto kontrolliert die Technik im Besprechungsraum. (hat kontrolliert)", extra: false },
      { inf: "laufen", en: "to run / go (how is it going)", type: "Vowel Change (a→ä, Perfekt: sein)", caseGov: "—", ich: "laufe", du: "läufst", er: "läuft", wir: "laufen", ihr: "lauft", sie: "laufen", imp: "Lauf! / Laufen Sie!", prt: "lief", ex: "Wie läuft es im Büro? (ist gelaufen)", extra: false },
      { inf: "scannen", en: "to scan", type: "Regular", caseGov: "+ Akk.", ich: "scanne", du: "scannst", er: "scannt", wir: "scannen", ihr: "scannt", sie: "scannen", imp: "Scann! / Scannen Sie!", prt: "scannte", ex: "Die Praktikantin scannt die Fotos. (hat gescannt)", extra: false },
      { inf: "schiefgehen", en: "to go wrong", type: "Separable (Perfekt: sein)", caseGov: "—", ich: "gehe schief", du: "gehst schief", er: "geht schief", wir: "gehen schief", ihr: "geht schief", sie: "gehen schief", imp: "—", prt: "ging schief", ex: "Heute geht alles schief. (ist schiefgegangen)", extra: false },
      { inf: "übersetzen", en: "to translate", type: "Inseparable (-z: du übersetzt)", caseGov: "+ Akk.", ich: "übersetze", du: "übersetzt", er: "übersetzt", wir: "übersetzen", ihr: "übersetzt", sie: "übersetzen", imp: "Übersetz! / Übersetzen Sie!", prt: "übersetzte", ex: "Otto übersetzt Dokumente ins Deutsche. (hat übersetzt)", extra: false },
      { inf: "verbinden", en: "to connect / transfer (call)", type: "Inseparable (ver-, -e-)", caseGov: "+ Akk. / mit + Dat.", ich: "verbinde", du: "verbindest", er: "verbindet", wir: "verbinden", ihr: "verbindet", sie: "verbinden", imp: "Verbinde! / Verbinden Sie!", prt: "verband", ex: "Bitte verbinden Sie mich mit dem Kundenservice. (hat verbunden)", extra: false },
      { inf: "vereinbaren", en: "to arrange / make (appointment)", type: "Inseparable (ver-)", caseGov: "+ Akk.", ich: "vereinbare", du: "vereinbarst", er: "vereinbart", wir: "vereinbaren", ihr: "vereinbart", sie: "vereinbaren", imp: "Vereinbare! / Vereinbaren Sie!", prt: "vereinbarte", ex: "Petra vereinbart einen Termin mit dem Chef. (hat vereinbart)", extra: false },
      { inf: "verschieben", en: "to postpone / reschedule", type: "Inseparable (ver-)", caseGov: "+ Akk.", ich: "verschiebe", du: "verschiebst", er: "verschiebt", wir: "verschieben", ihr: "verschiebt", sie: "verschieben", imp: "Verschieb! / Verschieben Sie!", prt: "verschob", ex: "Klaus verschiebt den Termin mit dem Monteur. (hat verschoben)", extra: false },
      { inf: "vorbeikommen", en: "to drop by / come over", type: "Separable (Perfekt: sein)", caseGov: "—", ich: "komme vorbei", du: "kommst vorbei", er: "kommt vorbei", wir: "kommen vorbei", ihr: "kommt vorbei", sie: "kommen vorbei", imp: "Komm vorbei! / Kommen Sie vorbei!", prt: "kam vorbei", ex: "Der Monteur kommt am Mittwoch vorbei. (ist vorbeigekommen)", extra: false },
      { inf: "weiterleiten", en: "to forward", type: "Separable (-e-)", caseGov: "+ Akk.", ich: "leite weiter", du: "leitest weiter", er: "leitet weiter", wir: "leiten weiter", ihr: "leitet weiter", sie: "leiten weiter", imp: "Leite weiter! / Leiten Sie weiter!", prt: "leitete weiter", ex: "Martin leitet das Dokument weiter. (hat weitergeleitet)", extra: false }
    ],
    expressions: [
      { de: "Ich habe ein Problem mit meiner Waschmaschine. / Die Technik funktioniert nicht.", en: "I have a problem with my washing machine. / The equipment isn't working.", note: "Standard customer-service problem report.", extra: false },
      { de: "Der Drucker ist kaputt. / Alles geht schief. / Wir brauchen eine schnelle Reparatur.", en: "The printer is broken. / Everything is going wrong. / We need a quick repair.", note: "Common office frustration and repair requests.", extra: false },
      { de: "Ich möchte gerne einen Termin vereinbaren. Wann haben Sie Zeit?", en: "I would like to make an appointment. When do you have time?", note: "Polite appointment booking.", extra: false },
      { de: "In dieser Woche geht es nicht mehr. Geht es vielleicht auch am zwölften Mai?", en: "It's no longer possible this week. Would May 12th work perhaps?", note: "Negotiating dates using ordinal numbers with am (+ -ten).", extra: false },
      { de: "Leider müssen wir den Termin verschieben / absagen.", en: "Unfortunately we have to reschedule / cancel the appointment.", note: "Standard professional wording for changing appointments.", extra: false },
      { de: "Leider kann ich zu dem Termin nicht pünktlich kommen. Ich komme ca. 30 Minuten später.", en: "Unfortunately I cannot make it to the appointment on time. I'll be about 30 minutes late.", note: "Polite late-arrival message.", extra: false },
      { de: "Was kann ich für Sie tun? — Können Sie mich bitte mit Frau Müller verbinden?", en: "What can I do for you? — Could you please connect me to Ms. Müller?", note: "Core office phone phrases.", extra: false },
      { de: "Bitte rufen Sie mich morgen an. / Bitte informieren Sie mich über die Preise.", en: "Please call me tomorrow. / Please inform me about the prices.", note: "Both anrufen and informieren take Akkusativ (mich).", extra: false },
      { de: "Sehr geehrte Frau Sommer, / Sehr geehrter Herr Winter, / Sehr geehrte Damen und Herren, — Mit freundlichen Grüßen", en: "Dear Ms. Sommer, / Dear Mr. Winter, / Dear Sir or Madam, — Kind regards", note: "Formal German email salutation and closing (no comma after Mit freundlichen Grüßen!).", extra: false },
      { de: "Liebe Claudia, / Lieber Rudi, / Hallo Peter, — Herzliche Grüße / Liebe Grüße / Viele Grüße", en: "Dear Claudia, / Dear Rudi, / Hi Peter, — Warm regards / Best regards", note: "Semi-formal and informal German email openings and closings.", extra: false }
    ],
    grammar: [
      {
        title: "1. Personalpronomen im Akkusativ",
        badge: "Core",
        explanation: "Direct objects after Akkusativ verbs (<em>anrufen, verbinden, informieren, fragen, erwarten</em>) use Akkusativ pronouns. Notice that only <strong>ich, du, er</strong> change compared to Nominativ!",
        table: {
          headers: ["Nominativ", "Akkusativ", "Kapitel 9 Beispiel"],
          rows: [
            ["<strong>ich</strong>", "<strong>mich</strong>", "Bitte rufen Sie <strong>mich</strong> morgen an."],
            ["<strong>du</strong>", "<strong>dich</strong>", "Ich liebe <strong>dich</strong>."],
            ["<strong>er</strong>", "<strong>ihn</strong>", "Ich erwarte <strong>ihn</strong> am Montag."],
            ["<strong>sie / es</strong>", "<strong>sie / es</strong>", "Ich rufe <strong>sie</strong> später an."],
            ["<strong>wir</strong>", "<strong>uns</strong>", "Bitte informieren Sie <strong>uns</strong>."],
            ["<strong>ihr</strong>", "<strong>euch</strong>", "Wir holen <strong>euch</strong> vom Flughafen ab."],
            ["<strong>sie / Sie</strong>", "<strong>sie / Sie</strong>", "Ich verbinde <strong>Sie</strong> mit dem Kundenservice."]
          ]
        },
        tip: "Remember the 3 changes: <code>ich → mich</code>, <code>du → dich</code>, <code>er → ihn</code> (plus <code>wir → uns</code>, <code>ihr → euch</code>)."
      },
      {
        title: "2. Ordnungszahlen & Datumsangaben",
        badge: "Essential",
        explanation: "Ordinal numbers are used for dates. Numbers <strong>1–19</strong> add <code>-te</code> (with irregulars: <em>erste, dritte, siebte, achte</em>); numbers from <strong>20</strong> upward add <code>-ste</code>. After <code>am</code> (Dativ), always add <strong>-n</strong>!",
        table: {
          headers: ["Zahl", "Nominativ (Heute ist der ...)", "Dativ (Wann? — am ...)"],
          rows: [
            ["1.", "der <strong>erste</strong> Mai", "am <strong>ersten</strong> Mai"],
            ["3.", "der <strong>dritte</strong> Oktober", "am <strong>dritten</strong> Oktober"],
            ["7. / 8.", "der <strong>siebte</strong> / <strong>achte</strong> April", "am <strong>siebten</strong> / <strong>achten</strong> April"],
            ["11. / 12.", "der <strong>elfte</strong> / <strong>zwölfte</strong> Mai", "am <strong>elften</strong> / <strong>zwölften</strong> Mai"],
            ["20. / 31.", "der <strong>zwanzigste</strong> / <strong>einunddreißigste</strong>", "am <strong>zwanzigsten</strong> / <strong>einunddreißigsten</strong>"]
          ]
        },
        tip: "In German, a period after a number turns it into an ordinal: <code>am 11. Mai</code> is read aloud as <em>am elften Mai</em>."
      },
      {
        title: "3. Temporalpräpositionen (Wann? & Wie lange?)",
        badge: "Core",
        explanation: "German uses specific prepositions for clock times, days, months, relative times, and durations.",
        table: {
          headers: ["Frage", "Präposition + Kasus", "Verwendung", "Beispiel"],
          rows: [
            ["<strong>Wann?</strong>", "<strong>um</strong> + Akk.", "Clock times", "Ich komme <strong>um</strong> 8.00 Uhr."],
            ["<strong>Wann?</strong>", "<strong>an</strong> + Dat. (am)", "Days, parts of day, dates", "Der Kurs ist <strong>am</strong> Montag / <strong>am</strong> Abend."],
            ["<strong>Wann?</strong>", "<strong>in</strong> + Dat. (im)", "Months, seasons, moment", "<strong>Im</strong> Januar / <strong>Im</strong> Moment habe ich keine Zeit."],
            ["<strong>Wann?</strong>", "<strong>vor / nach / zwischen</strong> + Dat.", "Before / after / between", "Die Besprechung ist <strong>vor/nach dem</strong> Mittagessen."],
            ["<strong>Wie lange?</strong>", "<strong>von</strong> + Dat. ... <strong>bis</strong> + Akk.", "Start to end time", "Die Besprechung dauert <strong>von</strong> 11.00 <strong>bis</strong> 12.00 Uhr."],
            ["<strong>Wie lange?</strong>", "<strong>seit</strong> + Dat.", "Started in past, still ongoing", "Ich lerne <strong>seit</strong> fünf Jahren Deutsch."]
          ]
        },
        tip: "<code>seit</code> is ALWAYS used with <strong>Präsens</strong> (not past tense!) in German: <em>Ich lerne <strong>seit</strong> fünf Jahren Deutsch</em>."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 10: FREIZEIT UND GESUNDHEIT
  // =========================================================================
  {
    id: "spektrum-10",
    num: 10,
    source: "spektrum",
    code: "Kapitel 10",
    title: "Freizeit und Gesundheit",
    subtitle: "Leisure Trends, Party Smalltalk, Body Parts, Illnesses & Doctor Visits",
    color: "#16a34a",
    icon: "🩺",
    bookPages: "193–212",
    summary: "Discuss leisure activities and trends, make smalltalk, name body parts, describe symptoms, and navigate doctor appointments and pharmacies; master the modal verb sollen, the Imperativ (Sie/du/ihr), and the conjunctions oder and aber.",
    nouns: [
      // Freizeit & Trends
      { art: "die", sg: "Freizeit", pl: "— (singular)", akk: "die Freizeit", dat: "der Freizeit", en: "free time / leisure", cat: "Freizeit & Trends", ex: "Was machst du in deiner Freizeit?", extra: false },
      { art: "die", sg: "Couch", pl: "die Couches", akk: "die Couch", dat: "der Couch", en: "couch / sofa", cat: "Freizeit & Trends", ex: "Die Deutschen sitzen oft auf der Couch und sehen fern.", extra: false },
      { art: "das", sg: "Netzwerk", pl: "die Netzwerke", akk: "das Netzwerk", dat: "dem Netzwerk", en: "network", cat: "Freizeit & Trends", ex: "Viele Menschen kommunizieren in sozialen Netzwerken.", extra: false },
      { art: "der", sg: "Sport", pl: "— (singular)", akk: "den Sport", dat: "dem Sport", en: "sport / exercise", cat: "Freizeit & Trends", ex: "Ich treibe regelmäßig Sport.", extra: false },
      { art: "der", sg: "Spaß", pl: "die Späße", akk: "den Spaß", dat: "dem Spaß", en: "fun", cat: "Freizeit & Trends", ex: "Tanzen macht Spaß!", extra: false },
      { art: "die", sg: "Meinung", pl: "die Meinungen", akk: "die Meinung", dat: "der Meinung", en: "opinion", cat: "Freizeit & Trends", ex: "Meiner Meinung nach ist Radfahren sehr beliebt.", extra: false },
      { art: "der", sg: "Park", pl: "die Parks", akk: "den Park", dat: "dem Park", en: "park", cat: "Freizeit & Trends", ex: "Juan läuft jeden Morgen durch den Park.", extra: false },
      { art: "die", sg: "Hausaufgabe", pl: "die Hausaufgaben", akk: "die Hausaufgabe", dat: "der Hausaufgabe", en: "homework", cat: "Freizeit & Trends", ex: "Julia korrigiert am Sonntag Hausaufgaben.", extra: false },

      // Der Körper
      { art: "der", sg: "Körper", pl: "die Körper", akk: "den Körper", dat: "dem Körper", en: "body", cat: "Der Körper", ex: "Sport ist gut für den Körper.", extra: false },
      { art: "der", sg: "Kopf", pl: "die Köpfe", akk: "den Kopf", dat: "dem Kopf", en: "head", cat: "Der Körper", ex: "Mein Kopf tut weh.", extra: false },
      { art: "das", sg: "Haar", pl: "die Haare", akk: "das Haar", dat: "dem Haar", en: "hair", cat: "Der Körper", ex: "Sie hat lange braune Haare.", extra: false },
      { art: "der", sg: "Hals", pl: "die Hälse", akk: "den Hals", dat: "dem Hals", en: "neck / throat", cat: "Der Körper", ex: "Bei einer Erkältung tut oft der Hals weh.", extra: false },
      { art: "das", sg: "Ohr", pl: "die Ohren", akk: "das Ohr", dat: "dem Ohr", en: "ear", cat: "Der Körper", ex: "Ich habe Schmerzen im rechten Ohr.", extra: false },
      { art: "das", sg: "Auge", pl: "die Augen", akk: "das Auge", dat: "dem Auge", en: "eye", cat: "Der Körper", ex: "Nach langem Arbeiten am Computer tun die Augen weh.", extra: false },
      { art: "die", sg: "Nase", pl: "die Nasen", akk: "die Nase", dat: "der Nase", en: "nose", cat: "Der Körper", ex: "Bei Schnupfen läuft die Nase.", extra: false },
      { art: "der", sg: "Mund", pl: "die Münder", akk: "den Mund", dat: "dem Mund", en: "mouth", cat: "Der Körper", ex: "Bitte öffnen Sie den Mund!", extra: false },
      { art: "der", sg: "Zahn", pl: "die Zähne", akk: "den Zahn", dat: "dem Zahn", en: "tooth", cat: "Der Körper", ex: "Man soll zweimal täglich die Zähne putzen.", extra: false },
      { art: "die", sg: "Hand", pl: "die Hände", akk: "die Hand", dat: "der Hand", en: "hand", cat: "Der Körper", ex: "Wasch dir vor dem Essen die Hände!", extra: false },
      { art: "der", sg: "Arm", pl: "die Arme", akk: "den Arm", dat: "dem Arm", en: "arm", cat: "Der Körper", ex: "Mein Arm tut weh, ich kann nicht Tennis spielen.", extra: false },
      { art: "der", sg: "Finger", pl: "die Finger", akk: "den Finger", dat: "dem Finger", en: "finger", cat: "Der Körper", ex: "Er hat sich am Finger verletzt.", extra: false },
      { art: "der", sg: "Bauch", pl: "die Bäuche", akk: "den Bauch", dat: "dem Bauch", en: "stomach / belly", cat: "Der Körper", ex: "Ich habe heute starke Schmerzen im Bauch.", extra: false },
      { art: "der", sg: "Rücken", pl: "die Rücken", akk: "den Rücken", dat: "dem Rücken", en: "back", cat: "Der Körper", ex: "Viele Büroarbeiter haben Probleme mit dem Rücken.", extra: false },
      { art: "das", sg: "Bein", pl: "die Beine", akk: "das Bein", dat: "dem Bein", en: "leg", cat: "Der Körper", ex: "Beim Laufen tut mein Bein weh.", extra: false },
      { art: "das", sg: "Knie", pl: "die Knie", akk: "das Knie", dat: "dem Knie", en: "knee", cat: "Der Körper", ex: "Nach dem Joggen habe ich Schmerzen im Knie.", extra: false },
      { art: "der", sg: "Fuß", pl: "die Füße", akk: "den Fuß", dat: "dem Fuß", en: "foot", cat: "Der Körper", ex: "Nach dem Wandern tun meine Füße weh.", extra: false },
      { art: "die", sg: "Zehe", pl: "die Zehen", akk: "die Zehe", dat: "der Zehe", en: "toe", cat: "Der Körper", ex: "Der Fuß hat fünf Zehen.", extra: false },

      // Gesundheit & Arztbesuch
      { art: "die", sg: "Gesundheit", pl: "— (singular)", akk: "die Gesundheit", dat: "der Gesundheit", en: "health", cat: "Gesundheit & Arzt", ex: "Gesundheit ist das Wichtigste im Leben.", extra: false },
      { art: "die", sg: "Krankheit", pl: "die Krankheiten", akk: "die Krankheit", dat: "der Krankheit", en: "illness / disease", cat: "Gesundheit & Arzt", ex: "Bei einer Krankheit bleibt man zu Hause.", extra: false },
      { art: "der", sg: "Arzt", pl: "die Ärzte", akk: "den Arzt", dat: "dem Arzt", en: "doctor (female: die Ärztin)", cat: "Gesundheit & Arzt", ex: "Ich war gestern beim Arzt.", extra: false },
      { art: "die", sg: "Untersuchung", pl: "die Untersuchungen", akk: "die Untersuchung", dat: "der Untersuchung", en: "medical examination", cat: "Gesundheit & Arzt", ex: "Ralf zieht bei der Untersuchung sein Hemd aus.", extra: false },
      { art: "die", sg: "Krankenversicherung", pl: "die Krankenversicherungen", akk: "die Krankenversicherung", dat: "der Krankenversicherung", en: "health insurance", cat: "Gesundheit & Arzt", ex: "In Deutschland haben die meisten eine gesetzliche Krankenversicherung.", extra: false },
      { art: "die", sg: "Versichertenkarte", pl: "die Versichertenkarten", akk: "die Versichertenkarte", dat: "der Versichertenkarte", en: "health insurance card", cat: "Gesundheit & Arzt", ex: "Ich bringe meine Versichertenkarte zum Arzt mit.", extra: false },
      { art: "die", sg: "Erkältung", pl: "die Erkältungen", akk: "die Erkältung", dat: "der Erkältung", en: "cold (illness)", cat: "Gesundheit & Arzt", ex: "Er hat eine starke Erkältung.", extra: false },
      { art: "der", sg: "Husten", pl: "— (singular)", akk: "den Husten", dat: "dem Husten", en: "cough", cat: "Gesundheit & Arzt", ex: "Ich habe Husten, Schnupfen und Fieber.", extra: false },
      { art: "der", sg: "Schnupfen", pl: "— (singular)", akk: "den Schnupfen", dat: "dem Schnupfen", en: "runny nose / sniffles", cat: "Gesundheit & Arzt", ex: "Bei Schnupfen hilft warmer Tee.", extra: false },
      { art: "das", sg: "Fieber", pl: "— (singular)", akk: "das Fieber", dat: "dem Fieber", en: "fever", cat: "Gesundheit & Arzt", ex: "Mit Fieber soll man im Bett bleiben.", extra: false },
      { art: "der", sg: "Schmerz", pl: "die Schmerzen", akk: "den Schmerz", dat: "dem Schmerz", en: "pain (usually plural: Schmerzen)", cat: "Gesundheit & Arzt", ex: "Ich habe beim Laufen starke Schmerzen.", extra: false },
      { art: "der", sg: "Kopfschmerz", pl: "die Kopfschmerzen", akk: "den Kopfschmerz", dat: "dem Kopfschmerz", en: "headache (usually plural)", cat: "Gesundheit & Arzt", ex: "Hast du wieder Kopfschmerzen?", extra: false },
      { art: "das", sg: "Rezept", pl: "die Rezepte", akk: "das Rezept", dat: "dem Rezept", en: "prescription", cat: "Gesundheit & Arzt", ex: "Ich bekomme ein Rezept vom Arzt.", extra: false },
      { art: "die", sg: "Apotheke", pl: "die Apotheken", akk: "die Apotheke", dat: "der Apotheke", en: "pharmacy", cat: "Gesundheit & Arzt", ex: "Susanne holt die Medikamente aus der Apotheke.", extra: false }
    ],
    verbs: [
      { inf: "ausziehen", en: "to take off (clothes)", type: "Separable", caseGov: "+ Akk.", ich: "ziehe aus", du: "ziehst aus", er: "zieht aus", wir: "ziehen aus", ihr: "zieht aus", sie: "ziehen aus", imp: "Zieh aus! / Ziehen Sie aus!", prt: "zog aus", ex: "Ralf zieht bei der Untersuchung sein Hemd aus. (hat ausgezogen)", extra: false },
      { inf: "chatten", en: "to chat (online)", type: "Regular (-e-)", caseGov: "mit + Dat.", ich: "chatte", du: "chattest", er: "chattet", wir: "chatten", ihr: "chattet", sie: "chatten", imp: "Chatte!", prt: "chattete", ex: "Otto chattet mit seinen Freunden. (hat gechattet)", extra: false },
      { inf: "faulenzen", en: "to laze around / relax", type: "Regular (-z: du faulenzt)", caseGov: "—", ich: "faulenze", du: "faulenzt", er: "faulenzt", wir: "faulenzen", ihr: "faulenzt", sie: "faulenzen", imp: "Faulenz!", prt: "faulenzte", ex: "Ich faulenze gern am Wochenende. (hat gefaulenzt)", extra: false },
      { inf: "holen", en: "to fetch / pick up", type: "Regular", caseGov: "+ Akk.", ich: "hole", du: "holst", er: "holt", wir: "holen", ihr: "holt", sie: "holen", imp: "Hol! / Holen Sie!", prt: "holte", ex: "Susanne holt die Medikamente aus der Apotheke. (hat geholt)", extra: false },
      { inf: "joggen", en: "to jog", type: "Regular (Perfekt: sein)", caseGov: "—", ich: "jogge", du: "joggst", er: "joggt", wir: "joggen", ihr: "joggt", sie: "joggen", imp: "Jogg! / Joggen Sie!", prt: "joggte", ex: "Susanne joggt jeden Morgen. (ist gejoggt)", extra: false },
      { inf: "kommunizieren", en: "to communicate", type: "Regular (-ieren)", caseGov: "mit + Dat.", ich: "kommuniziere", du: "kommunizierst", er: "kommuniziert", wir: "kommunizieren", ihr: "kommuniziert", sie: "kommunizieren", imp: "Kommunizier!", prt: "kommunizierte", ex: "Viele Menschen kommunizieren in sozialen Netzwerken. (hat kommuniziert)", extra: false },
      { inf: "korrigieren", en: "to correct / grade", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "korrigiere", du: "korrigierst", er: "korrigiert", wir: "korrigieren", ihr: "korrigiert", sie: "korrigieren", imp: "Korrigier! / Korrigieren Sie!", prt: "korrigierte", ex: "Julia korrigiert am Sonntag Hausaufgaben. (hat korrigiert)", extra: false },
      { inf: "meinen", en: "to think / mean", type: "Regular", caseGov: "+ Akk.", ich: "meine", du: "meinst", er: "meint", wir: "meinen", ihr: "meint", sie: "meinen", imp: "—", prt: "meinte", ex: "Was meinst du?", extra: false },
      { inf: "mitbringen", en: "to bring along", type: "Separable", caseGov: "+ Akk.", ich: "bringe mit", du: "bringst mit", er: "bringt mit", wir: "bringen mit", ihr: "bringt mit", sie: "bringen mit", imp: "Bring mit! / Bringen Sie mit!", prt: "brachte mit", ex: "Ich bringe meine Versichertenkarte mit. (hat mitgebracht)", extra: false },
      { inf: "mitmachen", en: "to participate / join in", type: "Separable", caseGov: "bei + Dat.", ich: "mache mit", du: "machst mit", er: "macht mit", wir: "machen mit", ihr: "macht mit", sie: "machen mit", imp: "Mach mit! / Machen Sie mit!", prt: "machte mit", ex: "Anton macht beim Basler Rheinschwimmen mit. (hat mitgemacht)", extra: false },
      { inf: "rauchen", en: "to smoke", type: "Regular", caseGov: "+ Akk.", ich: "rauche", du: "rauchst", er: "raucht", wir: "rauchen", ihr: "raucht", sie: "rauchen", imp: "Rauch nicht!", prt: "rauchte", ex: "Peter raucht nicht. (hat geraucht)", extra: false },
      { inf: "sollen", en: "should / to be supposed to", type: "Modal Verb", caseGov: "+ Infinitiv", ich: "soll", du: "sollst", er: "soll", wir: "sollen", ihr: "sollt", sie: "sollen", imp: "—", prt: "sollte", ex: "Der Arzt sagt, ich soll viel schlafen.", extra: false },
      { inf: "surfen", en: "to surf (internet / waves)", type: "Regular", caseGov: "in + Dat.", ich: "surfe", du: "surfst", er: "surft", wir: "surfen", ihr: "surft", sie: "surfen", imp: "Surf!", prt: "surfte", ex: "Wie lange surfst du täglich im Internet? (hat gesurft)", extra: false },
      { inf: "unternehmen", en: "to do / undertake (activities)", type: "Inseparable + Vowel (e→i)", caseGov: "+ Akk.", ich: "unternehme", du: "unternimmst", er: "unternimmt", wir: "unternehmen", ihr: "unternehmt", sie: "unternehmen", imp: "Unternimm! / Unternehmen Sie!", prt: "unternahm", ex: "Martin unternimmt etwas mit der Familie. (hat unternommen)", extra: false },
      { inf: "verbringen", en: "to spend (time)", type: "Inseparable (ver-)", caseGov: "+ Akk.", ich: "verbringe", du: "verbringst", er: "verbringt", wir: "verbringen", ihr: "verbringt", sie: "verbringen", imp: "Verbring!", prt: "verbrachte", ex: "Wir verbringen zu viel Zeit im Internet. (hat verbracht)", extra: false },
      { inf: "wandern", en: "to hike", type: "Regular (-ern, Perfekt: sein)", caseGov: "—", ich: "wandere", du: "wanderst", er: "wandert", wir: "wandern", ihr: "wandert", sie: "wandern", imp: "Wander! / Wandern Sie!", prt: "wanderte", ex: "Ich wandere gern in den Bergen. (ist gewandert)", extra: false },
      { inf: "wehtun", en: "to hurt / ache", type: "Separable", caseGov: "+ Dat.", ich: "tue weh", du: "tust weh", er: "tut weh", wir: "tun weh", ihr: "tut weh", sie: "tun weh", imp: "—", prt: "tat weh", ex: "Mein Arm tut weh. (hat wehgetan)", extra: false }
    ],
    expressions: [
      { de: "Auf der Couch sitzen und fernsehen / nichts tun / faulenzen.", en: "To sit on the couch and watch TV / do nothing / laze around.", note: "Common leisure descriptions.", extra: false },
      { de: "Am beliebtesten ist das Radfahren. / Meiner Meinung nach ist es in Polen genauso wie in Deutschland.", en: "Cycling is the most popular. / In my opinion it's just the same in Poland as in Germany.", note: "Reporting leisure trends and giving opinions.", extra: false },
      { de: "Hallo Claudia, wie geht's? Was machst du jetzt beruflich? Wie läuft es beruflich?", en: "Hi Claudia, how's it going? What do you do for work now? How is work going?", note: "Natural German party smalltalk.", extra: false },
      { de: "Was hast du in der letzten Zeit so gemacht? Hast du überhaupt noch Freizeit?", en: "What have you been up to lately? Do you even have free time anymore?", note: "Catching up with friends.", extra: false },
      { de: "Tanzen ist nichts für mich. — Tanzen macht Spaß! Du musst es einfach mal machen.", en: "Dancing isn't for me. — Dancing is fun! You just have to try it sometime.", note: "Reacting to hobby suggestions.", extra: false },
      { de: "Mein Arm tut weh. / Ich habe beim Laufen starke Schmerzen.", en: "My arm hurts. / I have strong pain when running.", note: "Singular body part → tut weh; plural → tun weh (Meine Füße tun weh).", extra: false },
      { de: "Ich möchte einen Termin beim Arzt vereinbaren. Ich bin bei der AOK versichert.", en: "I would like to make an appointment with the doctor. I am insured with AOK.", note: "Essential phrases for calling a doctor's office in Germany.", extra: false },
      { de: "Bitte bringen Sie Ihre Versichertenkarte mit!", en: "Please bring your health insurance card!", note: "Always required at German doctors' offices.", extra: false },
      { de: "Ich habe eine Erkältung mit Husten, Schnupfen und Fieber.", en: "I have a cold with a cough, runny nose, and fever.", note: "Describing classic cold symptoms.", extra: false },
      { de: "Der Arzt sagt, ich soll viel schlafen, und ich bekomme ein Rezept für die Apotheke.", en: "The doctor says I should sleep a lot, and I'm getting a prescription for the pharmacy.", note: "sollen is used to relay advice or instructions from a doctor.", extra: false }
    ],
    grammar: [
      {
        title: "1. Der Imperativ (Sie / du / ihr)",
        badge: "Essential",
        explanation: "Use the Imperativ for advice, tips, and commands (especially health tips!). The verb stands in <strong>Position 1</strong>.",
        table: {
          headers: ["Form", "Bildung", "bleiben", "essen (e→i)", "schlafen (a→ä)"],
          rows: [
            ["<strong>Sie</strong> (formell)", "Infinitiv + <strong>Sie</strong>", "<strong>Bleiben Sie</strong> zu Hause!", "<strong>Essen Sie</strong> mehr Obst!", "<strong>Schlafen Sie</strong> viel!"],
            ["<strong>du</strong> (informell Sg.)", "Drop <em>du</em> & <em>-(s)t</em> (keep <em>e→i</em>, drop <em>ä</em>!)", "<strong>Bleib</strong> zu Hause!", "<strong>Iss</strong> mehr Obst!", "<strong>Schlaf</strong> viel!"],
            ["<strong>ihr</strong> (informell Pl.)", "Drop <em>ihr</em> (same as Präsens)", "<strong>Bleibt</strong> zu Hause!", "<strong>Esst</strong> mehr Obst!", "<strong>Schlaft</strong> viel!"]
          ]
        },
        tip: "Watch the <em>du</em>-Imperativ rule: vowel change <strong>e → i</strong> STAYS (<em>du isst → Iss!</em>), but Umlaut <strong>a → ä</strong> DROPS (<em>du schläfst → Schlaf!</em>)."
      },
      {
        title: "2. Modalverb: sollen (Ratschläge & Empfehlungen)",
        badge: "Core",
        explanation: "<code>sollen</code> expresses advice, recommendations, or instructions from someone else (e.g., a doctor). Like all modal verbs, <em>ich</em> and <em>er/sie/es</em> have no ending.",
        table: {
          headers: ["Pronomen", "sollen", "Beispielsatz"],
          rows: [
            ["<strong>ich</strong>", "<strong>soll</strong>", "Ich <strong>soll</strong> viel schlafen."],
            ["<strong>du</strong>", "<strong>sollst</strong>", "Du <strong>sollst</strong> mehr Wasser trinken."],
            ["<strong>er / sie / es</strong>", "<strong>soll</strong>", "Der Arzt sagt, Ralf <strong>soll</strong> im Bett bleiben."],
            ["<strong>wir / sie / Sie</strong>", "<strong>sollen</strong>", "Sie <strong>sollen</strong> die Medikamente zweimal täglich nehmen."],
            ["<strong>ihr</strong>", "<strong>sollt</strong>", "Ihr <strong>sollt</strong> weniger Zeit im Internet verbringen."]
          ]
        },
        tip: "Compare: <em>Ich <strong>muss</strong> arbeiten</em> (necessity) vs. <em>Ich <strong>soll</strong> viel schlafen</em> (doctor's advice / recommendation)."
      },
      {
        title: "3. Konjunktionen: oder & aber (Position 0) + Präpositionen",
        badge: "Core",
        explanation: "<code>oder</code> (alternative) and <code>aber</code> (contrast) connect two main clauses at <strong>Position 0</strong> — the conjugated verb stays in Position 2. Also note <code>bei + Dat.</code>, <code>mit + Dat.</code>, and <code>durch + Akk.</code>.",
        table: {
          headers: ["Typ", "Wort", "Beispiel"],
          rows: [
            ["Alternative", "<strong>oder</strong> (Pos. 0)", "Die Deutschen sitzen auf der Couch <strong>oder</strong> sie surfen im Internet."],
            ["Gegensatz", "<strong>aber</strong> (Pos. 0)", "Früher haben die Menschen im Garten gearbeitet, <strong>aber</strong> heute sitzen sie auf der Couch."],
            ["Präposition", "<strong>bei</strong> + Dat. (beim)", "Ich war <strong>beim</strong> Arzt. / Ich habe <strong>beim</strong> Laufen Schmerzen."],
            ["Präposition", "<strong>mit</strong> + Dat.", "Wir unternehmen etwas <strong>mit der</strong> Familie."],
            ["Präposition", "<strong>durch</strong> + Akk.", "Juan läuft jeden Morgen <strong>durch den</strong> Park."]
          ]
        },
        tip: "Always place a comma before <strong>aber</strong> (and <strong>denn</strong>), whereas no comma is needed before <strong>und</strong> or <strong>oder</strong>."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 11: WOHNEN
  // =========================================================================
  {
    id: "spektrum-11",
    num: 11,
    source: "spektrum",
    code: "Kapitel 11",
    title: "Wohnen",
    subtitle: "Housing, Rooms & Furniture, Directions, House Rules & Chores",
    color: "#ea580c",
    icon: "🏠",
    bookPages: "213–234",
    summary: "Describe housing in Germany, apartments, rooms, furniture, locations, directions, house rules, and household chores; master Dativ personal pronouns, Dativ verbs, superlative adjectives (A1+), Wechselpräpositionen (Wo? + Dativ), and the modal verb dürfen.",
    nouns: [
      // Wohnen & Lage
      { art: "der", sg: "Haushalt", pl: "die Haushalte", akk: "den Haushalt", dat: "dem Haushalt", en: "household", cat: "Wohnen & Lage", ex: "Die meisten Haushalte bestehen aus zwei Personen.", extra: false },
      { art: "das", sg: "Wohneigentum", pl: "— (singular)", akk: "das Wohneigentum", dat: "dem Wohneigentum", en: "home ownership / residential property", cat: "Wohnen & Lage", ex: "Rund 43 Prozent der Bürger besitzen Wohneigentum.", extra: false },
      { art: "die", sg: "Miete", pl: "die Mieten", akk: "die Miete", dat: "der Miete", en: "rent", cat: "Wohnen & Lage", ex: "Etwa 57 Prozent wohnen zur Miete.", extra: false },
      { art: "der", sg: "Mieter", pl: "die Mieter", akk: "den Mieter", dat: "dem Mieter", en: "tenant", cat: "Wohnen & Lage", ex: "Die meisten Mieter wohnen in großen Städten.", extra: false },
      { art: "der", sg: "Quadratmeter", pl: "die Quadratmeter", akk: "den Quadratmeter", dat: "dem Quadratmeter", en: "square meter", cat: "Wohnen & Lage", ex: "Hier kostet ein Quadratmeter 15,44 Euro Miete.", extra: false },
      { art: "die", sg: "Wohngemeinschaft", pl: "die Wohngemeinschaften", akk: "die Wohngemeinschaft", dat: "der Wohngemeinschaft", en: "shared apartment (WG)", cat: "Wohnen & Lage", ex: "Viele junge Leute wohnen in Wohngemeinschaften.", extra: false },
      { art: "das", sg: "Einfamilienhaus", pl: "die Einfamilienhäuser", akk: "das Einfamilienhaus", dat: "dem Einfamilienhaus", en: "single-family house", cat: "Wohnen & Lage", ex: "30 Prozent der Deutschen besitzen ein Einfamilienhaus.", extra: false },
      { art: "die", sg: "Stadtmitte", pl: "— (singular)", akk: "die Stadtmitte", dat: "der Stadtmitte", en: "city center", cat: "Wohnen & Lage", ex: "Die Wohnung liegt in der Stadtmitte.", extra: false },
      { art: "der", sg: "Stadtrand", pl: "die Stadtränder", akk: "den Stadtrand", dat: "dem Stadtrand", en: "outskirts / edge of town", cat: "Wohnen & Lage", ex: "Am Stadtrand sind die Mieten preiswerter.", extra: false },
      { art: "die", sg: "Gegend", pl: "die Gegenden", akk: "die Gegend", dat: "der Gegend", en: "area / neighborhood", cat: "Wohnen & Lage", ex: "In unserer Gegend gibt es gute Einkaufsmöglichkeiten.", extra: false },
      { art: "die", sg: "Aussicht", pl: "die Aussichten", akk: "die Aussicht", dat: "der Aussicht", en: "view", cat: "Wohnen & Lage", ex: "Vom Balkon haben wir eine gute Aussicht.", extra: false },
      { art: "der", sg: "Vorteil", pl: "die Vorteile", akk: "den Vorteil", dat: "dem Vorteil", en: "advantage", cat: "Wohnen & Lage", ex: "Ein Vorteil ist die Ruhe.", extra: false },
      { art: "der", sg: "Nachteil", pl: "die Nachteile", akk: "den Nachteil", dat: "dem Nachteil", en: "disadvantage", cat: "Wohnen & Lage", ex: "Ein Nachteil ist der Lärm.", extra: false },
      { art: "die", sg: "Ruhe", pl: "— (singular)", akk: "die Ruhe", dat: "der Ruhe", en: "quiet / peace", cat: "Wohnen & Lage", ex: "Auf dem Land genieße ich die Ruhe.", extra: false },
      { art: "der", sg: "Lärm", pl: "— (singular)", akk: "den Lärm", dat: "dem Lärm", en: "noise", cat: "Wohnen & Lage", ex: "Der Lärm von der Straße stört mich.", extra: false },

      // Zimmer & Möbel
      { art: "der", sg: "Flur", pl: "die Flure", akk: "den Flur", dat: "dem Flur", en: "hallway", cat: "Zimmer & Möbel", ex: "Im Flur stehen die Garderobe und der Schuhschrank.", extra: false },
      { art: "die", sg: "Garderobe", pl: "die Garderoben", akk: "die Garderobe", dat: "der Garderobe", en: "coat rack / cloakroom", cat: "Zimmer & Möbel", ex: "Die Jacken hängen an der Garderobe.", extra: false },
      { art: "der", sg: "Schuhschrank", pl: "die Schuhschränke", akk: "den Schuhschrank", dat: "dem Schuhschrank", en: "shoe cabinet", cat: "Zimmer & Möbel", ex: "Der Schuhschrank steht direkt neben der Tür.", extra: false },
      { art: "das", sg: "Wohnzimmer", pl: "die Wohnzimmer", akk: "das Wohnzimmer", dat: "dem Wohnzimmer", en: "living room", cat: "Zimmer & Möbel", ex: "Im Wohnzimmer stehen das Sofa und der Sessel.", extra: false },
      { art: "das", sg: "Sofa", pl: "die Sofas", akk: "das Sofa", dat: "dem Sofa", en: "sofa", cat: "Zimmer & Möbel", ex: "Unser Sofa ist sehr bequem.", extra: false },
      { art: "der", sg: "Sessel", pl: "die Sessel", akk: "den Sessel", dat: "dem Sessel", en: "armchair", cat: "Zimmer & Möbel", ex: "Der Sessel steht neben dem Bücherregal.", extra: false },
      { art: "das", sg: "Bücherregal", pl: "die Bücherregale", akk: "das Bücherregal", dat: "dem Bücherregal", en: "bookshelf", cat: "Zimmer & Möbel", ex: "Das Bücherregal ist voll mit deutschen Büchern.", extra: false },
      { art: "der", sg: "Teppich", pl: "die Teppiche", akk: "den Teppich", dat: "dem Teppich", en: "carpet / rug", cat: "Zimmer & Möbel", ex: "Der Teppich liegt unter dem Tisch.", extra: false },
      { art: "das", sg: "Schlafzimmer", pl: "die Schlafzimmer", akk: "das Schlafzimmer", dat: "dem Schlafzimmer", en: "bedroom", cat: "Zimmer & Möbel", ex: "Das Schlafzimmer ist ruhig und hell.", extra: false },
      { art: "das", sg: "Bett", pl: "die Betten", akk: "das Bett", dat: "dem Bett", en: "bed", cat: "Zimmer & Möbel", ex: "Das Bett steht neben dem Fenster.", extra: false },
      { art: "der", sg: "Kleiderschrank", pl: "die Kleiderschränke", akk: "den Kleiderschrank", dat: "dem Kleiderschrank", en: "wardrobe", cat: "Zimmer & Möbel", ex: "Der Kleiderschrank steht an der Wand.", extra: false },
      { art: "der", sg: "Kühlschrank", pl: "die Kühlschränke", akk: "den Kühlschrank", dat: "dem Kühlschrank", en: "refrigerator", cat: "Zimmer & Möbel", ex: "In der Küche steht ein großer Kühlschrank.", extra: false },
      { art: "der", sg: "Esstisch", pl: "die Esstische", akk: "den Esstisch", dat: "dem Esstisch", en: "dining table", cat: "Zimmer & Möbel", ex: "Wir essen abends zusammen am Esstisch.", extra: false },
      { art: "die", sg: "Dusche", pl: "die Duschen", akk: "die Dusche", dat: "der Dusche", en: "shower", cat: "Zimmer & Möbel", ex: "Das Bad hat eine Dusche und eine Badewanne.", extra: false },
      { art: "das", sg: "Waschbecken", pl: "die Waschbecken", akk: "das Waschbecken", dat: "dem Waschbecken", en: "sink / washbasin", cat: "Zimmer & Möbel", ex: "Der Spiegel hängt über dem Waschbecken.", extra: false },
      { art: "der", sg: "Spiegel", pl: "die Spiegel", akk: "den Spiegel", dat: "dem Spiegel", en: "mirror", cat: "Zimmer & Möbel", ex: "Im Bad hängt ein großer Spiegel.", extra: false },
      { art: "die", sg: "Waschmaschine", pl: "die Waschmaschinen", akk: "die Waschmaschine", dat: "der Waschmaschine", en: "washing machine", cat: "Zimmer & Möbel", ex: "Die Waschmaschine steht an der Wand.", extra: false },

      // Haushalt, Hausordnung & Wegbeschreibung
      { art: "die", sg: "Wäsche", pl: "— (singular)", akk: "die Wäsche", dat: "der Wäsche", en: "laundry", cat: "Haushalt & Ordnung", ex: "Die Wäsche ist im Wäschekorb.", extra: false },
      { art: "das", sg: "Haustier", pl: "die Haustiere", akk: "das Haustier", dat: "dem Haustier", en: "pet", cat: "Haushalt & Ordnung", ex: "Laut Hausordnung darf man keine Haustiere mitbringen.", extra: false },
      { art: "die", sg: "Haltestelle", pl: "die Haltestellen", akk: "die Haltestelle", dat: "der Haltestelle", en: "bus/tram stop", cat: "Wegbeschreibung", ex: "Steigen Sie an der fünften Haltestelle aus.", extra: false },
      { art: "die", sg: "Ampel", pl: "die Ampeln", akk: "die Ampel", dat: "der Ampel", en: "traffic light", cat: "Wegbeschreibung", ex: "Gehen Sie geradeaus bis zur ersten Ampel.", extra: false },
      { art: "die", sg: "Kreuzung", pl: "die Kreuzungen", akk: "die Kreuzung", dat: "der Kreuzung", en: "intersection / crossroads", cat: "Wegbeschreibung", ex: "An der Kreuzung gehen Sie nach links.", extra: false },
      { art: "der", sg: "Kreisverkehr", pl: "die Kreisverkehre", akk: "den Kreisverkehr", dat: "dem Kreisverkehr", en: "roundabout", cat: "Wegbeschreibung", ex: "Nach 200 Metern kommt ein Kreisverkehr.", extra: false }
    ],
    verbs: [
      { inf: "aufräumen", en: "to tidy up / clean up", type: "Separable", caseGov: "+ Akk.", ich: "räume auf", du: "räumst auf", er: "räumt auf", wir: "räumen auf", ihr: "räumt auf", sie: "räumen auf", imp: "Räum auf! / Räumen Sie auf!", prt: "räumte auf", ex: "Max räumt sein Zimmer auf. (hat aufgeräumt)", extra: false },
      { inf: "benutzen", en: "to use", type: "Regular (-z: du benutzt)", caseGov: "+ Akk.", ich: "benutze", du: "benutzt", er: "benutzt", wir: "benutzen", ihr: "benutzt", sie: "benutzen", imp: "Benutz! / Benutzen Sie!", prt: "benutzte", ex: "Küche und Bad benutzen wir gemeinsam. (hat benutzt)", extra: false },
      { inf: "besitzen", en: "to own / possess", type: "Inseparable (-z: du besitzt)", caseGov: "+ Akk.", ich: "besitze", du: "besitzt", er: "besitzt", wir: "besitzen", ihr: "besitzt", sie: "besitzen", imp: "—", prt: "besaß", ex: "30 Prozent der Deutschen besitzen ein Einfamilienhaus.", extra: false },
      { inf: "bestehen", en: "to consist of", type: "Inseparable (be-)", caseGov: "aus + Dat.", ich: "bestehe", du: "bestehst", er: "besteht", wir: "bestehen", ihr: "besteht", sie: "bestehen", imp: "—", prt: "bestand", ex: "Die meisten Haushalte bestehen aus zwei oder drei Personen.", extra: false },
      { inf: "bügeln", en: "to iron", type: "Regular (-eln)", caseGov: "+ Akk.", ich: "bügle", du: "bügelst", er: "bügelt", wir: "bügeln", ihr: "bügelt", sie: "bügeln", imp: "Bügle! / Bügeln Sie!", prt: "bügelte", ex: "Otto bügelt seine Hemden nie. (hat gebügelt)", extra: false },
      { inf: "danken", en: "to thank", type: "Regular (Dativ verb)", caseGov: "+ Dat.", ich: "danke", du: "dankst", er: "dankt", wir: "danken", ihr: "dankt", sie: "danken", imp: "Danke!", prt: "dankte", ex: "Ich danke dir für deine Hilfe!", extra: false },
      { inf: "dürfen", en: "may / to be allowed to", type: "Modal Verb", caseGov: "+ Infinitiv", ich: "darf", du: "darfst", er: "darf", wir: "dürfen", ihr: "dürft", sie: "dürfen", imp: "—", prt: "durfte", ex: "Erika darf in der Wohnung nicht rauchen.", extra: false },
      { inf: "einziehen", en: "to move in", type: "Separable (Perfekt: sein)", caseGov: "in + Akk.", ich: "ziehe ein", du: "ziehst ein", er: "zieht ein", wir: "ziehen ein", ihr: "zieht ein", sie: "ziehen ein", imp: "Zieh ein!", prt: "zog ein", ex: "Wann ziehst du in die neue Wohnung ein? (ist eingezogen)", extra: false },
      { inf: "folgen", en: "to follow", type: "Regular (Perfekt: sein)", caseGov: "+ Dat.", ich: "folge", du: "folgst", er: "folgt", wir: "folgen", ihr: "folgt", sie: "folgen", imp: "Folg! / Folgen Sie!", prt: "folgte", ex: "München ist die teuerste Stadt. Danach folgt Stuttgart.", extra: false },
      { inf: "gehören", en: "to belong to", type: "Inseparable (Dativ verb)", caseGov: "+ Dat.", ich: "gehöre", du: "gehörst", er: "gehört", wir: "gehören", ihr: "gehört", sie: "gehören", imp: "—", prt: "gehörte", ex: "Das Auto gehört mir.", extra: false },
      { inf: "gratulieren", en: "to congratulate", type: "Regular (-ieren, Dativ verb)", caseGov: "+ Dat. / zu + Dat.", ich: "gratuliere", du: "gratulierst", er: "gratuliert", wir: "gratulieren", ihr: "gratuliert", sie: "gratulieren", imp: "Gratulier!", prt: "gratulierte", ex: "Ich gratuliere dir zum Geburtstag!", extra: false },
      { inf: "helfen", en: "to help", type: "Vowel Change (e→i, Dativ verb)", caseGov: "+ Dat.", ich: "helfe", du: "hilfst", er: "hilft", wir: "helfen", ihr: "helft", sie: "helfen", imp: "Hilf! / Helfen Sie!", prt: "half", ex: "Kannst du mir helfen?", extra: false },
      { inf: "passen", en: "to fit / suit", type: "Regular (-ss, Dativ verb)", caseGov: "+ Dat.", ich: "passe", du: "passt", er: "passt", wir: "passen", ihr: "passt", sie: "passen", imp: "—", prt: "passte", ex: "Der Anzug passt mir sehr gut.", extra: false },
      { inf: "putzen", en: "to clean / scrub", type: "Regular (-z: du putzt)", caseGov: "+ Akk.", ich: "putze", du: "putzt", er: "putzt", wir: "putzen", ihr: "putzt", sie: "putzen", imp: "Putz! / Putzen Sie!", prt: "putzte", ex: "Ich putze einmal im Monat das Bad. (hat geputzt)", extra: false },
      { inf: "saugen", en: "to vacuum (Staub saugen)", type: "Regular", caseGov: "+ Akk.", ich: "sauge", du: "saugst", er: "saugt", wir: "saugen", ihr: "saugt", sie: "saugen", imp: "Saug!", prt: "saugte", ex: "Ich sauge jede Woche in meinem Zimmer Staub. (hat Staub gesaugt)", extra: false },
      { inf: "stören", en: "to disturb / bother", type: "Regular", caseGov: "+ Akk.", ich: "störe", du: "störst", er: "stört", wir: "stören", ihr: "stört", sie: "stören", imp: "Stör nicht!", prt: "störte", ex: "Der Lärm stört mich. (hat gestört)", extra: false },
      { inf: "umziehen", en: "to move (house)", type: "Separable (Perfekt: sein)", caseGov: "in + Akk.", ich: "ziehe um", du: "ziehst um", er: "zieht um", wir: "ziehen um", ihr: "zieht um", sie: "ziehen um", imp: "Zieh um!", prt: "zog um", ex: "Wir ziehen in eine andere Wohnung um. (ist umgezogen)", extra: false },
      { inf: "waschen", en: "to wash", type: "Vowel Change (a→ä)", caseGov: "+ Akk.", ich: "wasche", du: "wäschst", er: "wäscht", wir: "waschen", ihr: "wascht", sie: "waschen", imp: "Wasch! / Waschen Sie!", prt: "wusch", ex: "Marie wäscht ihre Wäsche mit der Waschmaschine. (hat gewaschen)", extra: false }
    ],
    expressions: [
      { de: "Etwa 57 Prozent der Deutschen wohnen zur Miete. Die teuerste Stadt ist München.", en: "About 57 percent of Germans rent. The most expensive city is Munich.", note: "zur Miete wohnen = to live in a rented place.", extra: false },
      { de: "Die Wohnung liegt in der Stadtmitte / im Süden von Berlin / am Stadtrand.", en: "The apartment is located in the city center / in the south of Berlin / on the outskirts.", note: "Standard location descriptions using Dativ.", extra: false },
      { de: "Ein Vorteil ist die Ruhe, ein Nachteil ist der Lärm. Viele Autos stören mich nicht.", en: "One advantage is the quiet, one disadvantage is the noise. Lots of cars don't bother me.", note: "Weighing pros and cons of an apartment.", extra: false },
      { de: "Kannst du mir helfen? — Ich muss noch Geschirr spülen, Wäsche waschen und das Zimmer aufräumen.", en: "Can you help me? — I still have to wash dishes, do laundry, and tidy the room.", note: "helfen + Dativ (mir) + core household chores.", extra: false },
      { de: "Man darf keine Haustiere mitbringen und keine Partys feiern.", en: "You are not allowed to bring pets or throw parties.", note: "Expressing prohibitions with nicht/kein + dürfen.", extra: false },
      { de: "Nehmen Sie am Bahnhof den Bus Richtung Grünwald und steigen Sie an der fünften Haltestelle aus.", en: "Take the bus toward Grünwald at the station and get off at the fifth stop.", note: "Giving public-transit directions.", extra: false },
      { de: "Gehen Sie geradeaus bis zur ersten Ampel. An der Kreuzung gehen Sie nach links / nach rechts.", en: "Go straight ahead to the first traffic light. At the intersection turn left / right.", note: "Essential walking/driving directions.", extra: false },
      { de: "Wie geht es dir? / Es tut mir leid. / Das Auto gehört mir. / Der Anzug passt mir.", en: "How are you? / I'm sorry. / The car belongs to me. / The suit fits me.", note: "High-frequency Dativ verbs and expressions.", extra: false }
    ],
    grammar: [
      {
        title: "1. Personalpronomen im Dativ & Dativverben",
        badge: "Core",
        explanation: "Certain verbs and expressions ALWAYS require a <strong>Dativ</strong> object (<em>danken, gehören, gratulieren, helfen, passen, Wie geht es ..., Es tut ... leid</em>).",
        table: {
          headers: ["Nominativ", "Akkusativ", "Dativ", "Beispiel mit Dativverb"],
          rows: [
            ["ich", "mich", "<strong>mir</strong>", "Kannst du <strong>mir</strong> helfen? / Es tut <strong>mir</strong> leid."],
            ["du", "dich", "<strong>dir</strong>", "Ich danke <strong>dir</strong>. / Wie geht es <strong>dir</strong>?"],
            ["er / es", "ihn / es", "<strong>ihm</strong>", "Der Anzug passt <strong>ihm</strong>."],
            ["sie (she)", "sie", "<strong>ihr</strong>", "Das Auto gehört <strong>ihr</strong>."],
            ["wir", "uns", "<strong>uns</strong>", "Die Wohnung gefällt <strong>uns</strong>."],
            ["ihr", "euch", "<strong>euch</strong>", "Ich gratuliere <strong>euch</strong>!"],
            ["sie (they) / Sie", "sie / Sie", "<strong>ihnen / Ihnen</strong>", "Wie geht es <strong>Ihnen</strong>?"]
          ]
        },
        tip: "Never say <em>Ich helfe dich</em> or <em>Ich danke dich</em> — always <strong>Ich helfe dir</strong> and <strong>Ich danke dir</strong>!"
      },
      {
        title: "2. Adjektive: Superlativ & Vergleiche (A1+)",
        badge: "A1+ Focus",
        explanation: "Use <code>am ...-sten</code> after a verb, or <code>der/die/das ...-ste</code> before a noun. Compare two things with <strong>Komparativ + als</strong>.",
        table: {
          headers: ["Positiv", "Komparativ", "Superlativ (am ...)", "Superlativ (+ Nomen)"],
          rows: [
            ["schön", "schöner", "am schön<strong>sten</strong>", "das schön<strong>ste</strong> Haus"],
            ["preiswert (-t)", "preiswerter", "am preiswert<strong>esten</strong>", "die preiswert<strong>este</strong> Stadt"],
            ["teuer (-er)", "teurer", "am teuer<strong>sten</strong>", "die teuer<strong>ste</strong> Stadt"],
            ["alt / groß / warm", "älter / größer / wärmer", "am <strong>ä</strong>ltesten / gr<strong>ö</strong>ßten / w<strong>ä</strong>rmsten", "die <strong>ä</strong>lteste Stadt / das gr<strong>ö</strong>ßte Haus"],
            ["hoch / gut / viel", "höher / besser / mehr", "am <strong>höchsten</strong> / <strong>besten</strong> / <strong>meisten</strong>", "die <strong>höchsten</strong> Preise / das <strong>beste</strong> Haus"]
          ]
        },
        tip: "Comparison example: <em>Im Osten von Deutschland sind die Wohnungen preiswerter <strong>als</strong> im Westen.</em>"
      },
      {
        title: "3. Wechselpräpositionen: Wo? (+ Dativ) vs. Wohin? (+ Akkusativ)",
        badge: "Essential",
        explanation: "The 9 two-way prepositions (<code>an, auf, hinter, in, neben, über, unter, vor, zwischen</code>) take <strong>Dativ</strong> for static position (<em>Wo?</em>) and <strong>Akkusativ</strong> for direction/movement (<em>Wohin?</em>).",
        table: {
          headers: ["Präposition", "Wo? (+ Dativ)", "Beispiel"],
          rows: [
            ["<strong>an / auf</strong>", "on (vertical) / on (horizontal)", "Die Waschmaschine steht <strong>an der</strong> Wand. Das Waschmittel steht <strong>auf der</strong> Waschmaschine."],
            ["<strong>hinter / vor</strong>", "behind / in front of", "Das Hemd liegt <strong>hinter der</strong> Waschmaschine. Otto steht <strong>vor dem</strong> Waschbecken."],
            ["<strong>in / neben</strong>", "in / next to", "Die Wäsche ist <strong>im</strong> Wäschekorb. Das Waschbecken ist <strong>neben der</strong> Waschmaschine."],
            ["<strong>über / unter</strong>", "above / under", "Der Spiegel hängt <strong>über dem</strong> Waschbecken. Der Schrank steht <strong>unter dem</strong> Waschbecken."],
            ["<strong>zwischen</strong>", "between", "Das Handtuch hängt <strong>zwischen dem</strong> Waschbecken und <strong>der</strong> Waschmaschine."]
          ]
        },
        tip: "Contrast: <em>Wo steht sie? — <strong>An der</strong> Wand</em> (Dativ) vs. <em>Wohin stellt ihr sie? — <strong>An die</strong> Wand</em> (Akkusativ)."
      },
      {
        title: "4. Modalverb: dürfen (Erlaubnis & Verbot)",
        badge: "Core",
        explanation: "<code>dürfen</code> expresses permission (may / be allowed to), and <code>nicht / kein ... dürfen</code> expresses prohibition (must not).",
        table: {
          headers: ["Pronomen", "dürfen", "Beispiel"],
          rows: [
            ["<strong>ich / er / sie / es</strong>", "<strong>darf</strong>", "Erika <strong>darf</strong> in der Wohnung nicht rauchen."],
            ["<strong>du</strong>", "<strong>darfst</strong>", "<strong>Darfst</strong> du ein Haustier haben?"],
            ["<strong>wir / sie / Sie</strong>", "<strong>dürfen</strong>", "Wir <strong>dürfen</strong> ab 22 Uhr keine laute Musik hören."],
            ["<strong>ihr</strong>", "<strong>dürft</strong>", "Ihr <strong>dürft</strong> hier parken."]
          ]
        },
        tip: "Watch the vowel change in singular: <em>dürfen → ich <strong>darf</strong>, du <strong>darfst</strong>, er <strong>darf</strong></em>."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 12: EIN WOCHENENDE IN BERLIN
  // =========================================================================
  {
    id: "spektrum-12",
    num: 12,
    source: "spektrum",
    code: "Kapitel 12",
    title: "Ein Wochenende in Berlin",
    subtitle: "Berlin Sights, Tourist Info, Birthdays, Invitations, Events & News",
    color: "#e11d48",
    icon: "🏛️",
    bookPages: "235–254",
    summary: "Explore Berlin sights and tourist information, express good wishes, write invitations and apologies, report on events, and read short news items; master the verb werden (A1+), Präteritum of modal verbs (konnte, musste, wollte, durfte, sollte), and opened/closed states.",
    nouns: [
      // Berliner Sehenswürdigkeiten
      { art: "die", sg: "Sehenswürdigkeit", pl: "die Sehenswürdigkeiten", akk: "die Sehenswürdigkeit", dat: "der Sehenswürdigkeit", en: "sight / landmark", cat: "Sehenswürdigkeiten", ex: "Berlin hat viele berühmte Sehenswürdigkeiten.", extra: false },
      { art: "der", sg: "Fernsehturm", pl: "die Fernsehtürme", akk: "den Fernsehturm", dat: "dem Fernsehturm", en: "TV tower", cat: "Sehenswürdigkeiten", ex: "Der Fernsehturm ist mit 368 Metern das höchste Bauwerk in Deutschland.", extra: false },
      { art: "das", sg: "Bauwerk", pl: "die Bauwerke", akk: "das Bauwerk", dat: "dem Bauwerk", en: "structure / building", cat: "Sehenswürdigkeiten", ex: "Der Fernsehturm ist ein bekanntes Bauwerk.", extra: false },
      { art: "das", sg: "Wahrzeichen", pl: "die Wahrzeichen", akk: "das Wahrzeichen", dat: "dem Wahrzeichen", en: "landmark / symbol", cat: "Sehenswürdigkeiten", ex: "Er ist ein Wahrzeichen von Berlin.", extra: false },
      { art: "die", sg: "Aussichtsplattform", pl: "die Aussichtsplattformen", akk: "die Aussichtsplattform", dat: "der Aussichtsplattform", en: "observation deck", cat: "Sehenswürdigkeiten", ex: "Im Fernsehturm gibt es eine Aussichtsplattform und ein Restaurant.", extra: false },
      { art: "der", sg: "Ausblick", pl: "die Ausblicke", akk: "den Ausblick", dat: "dem Ausblick", en: "view / outlook", cat: "Sehenswürdigkeiten", ex: "Die Plattform bietet einen fantastischen Ausblick.", extra: false },
      { art: "der", sg: "Besucher", pl: "die Besucher", akk: "den Besucher", dat: "dem Besucher", en: "visitor", cat: "Sehenswürdigkeiten", ex: "Jährlich kommen rund eine Million Besucher aus aller Welt.", extra: false },
      { art: "die", sg: "Mauer", pl: "die Mauern", akk: "die Mauer", dat: "der Mauer", en: "wall (exterior / Berlin Wall)", cat: "Sehenswürdigkeiten", ex: "Die East-Side-Gallery ist ein Stück Berliner Mauer.", extra: false },
      { art: "die", sg: "Galerie", pl: "die Galerien", akk: "die Galerie", dat: "der Galerie", en: "gallery", cat: "Sehenswürdigkeiten", ex: "Die Galerie zeigt über 100 originale Kunstwerke.", extra: false },
      { art: "das", sg: "Kunstwerk", pl: "die Kunstwerke", akk: "das Kunstwerk", dat: "dem Kunstwerk", en: "artwork / work of art", cat: "Sehenswürdigkeiten", ex: "Jeder kann die Kunstwerke kostenlos sehen.", extra: false },
      { art: "der", sg: "Künstler", pl: "die Künstler", akk: "den Künstler", dat: "dem Künstler", en: "artist", cat: "Sehenswürdigkeiten", ex: "Viele Künstler haben die Mauer bemalt.", extra: false },
      { art: "das", sg: "Gemälde", pl: "die Gemälde", akk: "das Gemälde", dat: "dem Gemälde", en: "painting", cat: "Sehenswürdigkeiten", ex: "Das Museum verfügt über 1 000 Gemälde.", extra: false },
      { art: "das", sg: "Museum", pl: "die Museen", akk: "das Museum", dat: "dem Museum", en: "museum", cat: "Sehenswürdigkeiten", ex: "Das Deutsche Technikmuseum präsentiert technische Entwicklungen.", extra: false },
      { art: "das", sg: "Bundeskanzleramt", pl: "— (singular)", akk: "das Bundeskanzleramt", dat: "dem Bundeskanzleramt", en: "Federal Chancellery", cat: "Sehenswürdigkeiten", ex: "Im Bundeskanzleramt arbeitet der Bundeskanzler.", extra: false },
      { art: "das", sg: "Parlament", pl: "die Parlamente", akk: "das Parlament", dat: "dem Parlament", en: "parliament", cat: "Sehenswürdigkeiten", ex: "Im Reichstagsgebäude sitzt das Parlament.", extra: false },

      // Touristeninformation & Veranstaltungen
      { art: "die", sg: "Touristeninformation", pl: "die Touristeninformationen", akk: "die Touristeninformation", dat: "der Touristeninformation", en: "tourist information", cat: "Tourismus & Events", ex: "Wir fragen in der Touristeninformation nach Karten.", extra: false },
      { art: "die", sg: "Auskunft", pl: "die Auskünfte", akk: "die Auskunft", dat: "der Auskunft", en: "information", cat: "Tourismus & Events", ex: "Vielen Dank für die Auskunft!", extra: false },
      { art: "die", sg: "Veranstaltung", pl: "die Veranstaltungen", akk: "die Veranstaltung", dat: "der Veranstaltung", en: "event", cat: "Tourismus & Events", ex: "Wann beginnt die Veranstaltung?", extra: false },
      { art: "das", sg: "Konzert", pl: "die Konzerte", akk: "das Konzert", dat: "dem Konzert", en: "concert", cat: "Tourismus & Events", ex: "Haben Sie noch Karten für das Konzert?", extra: false },
      { art: "die", sg: "Führung", pl: "die Führungen", akk: "die Führung", dat: "der Führung", en: "guided tour", cat: "Tourismus & Events", ex: "Gibt es eine Führung im Museum?", extra: false },
      { art: "der", sg: "Hersteller", pl: "die Hersteller", akk: "den Hersteller", dat: "dem Hersteller", en: "manufacturer / producer", cat: "Tourismus & Events", ex: "Die Hersteller laden zum Essen ein.", extra: false },
      { art: "das", sg: "Bioprodukt", pl: "die Bioprodukte", akk: "das Bioprodukt", dat: "dem Bioprodukt", en: "organic product", cat: "Tourismus & Events", ex: "Ein Markenzeichen der Grünen Woche sind die vielen Bioprodukte.", extra: false },

      // Feste, Einladungen & Nachrichten
      { art: "der", sg: "Geburtstag", pl: "die Geburtstage", akk: "den Geburtstag", dat: "dem Geburtstag", en: "birthday", cat: "Feste & Einladungen", ex: "Herzlichen Glückwunsch zum Geburtstag!", extra: false },
      { art: "der", sg: "Glückwunsch", pl: "die Glückwünsche", akk: "den Glückwunsch", dat: "dem Glückwunsch", en: "congratulation / best wish", cat: "Feste & Einladungen", ex: "Herzlichen Glückwunsch!", extra: false },
      { art: "die", sg: "Einladung", pl: "die Einladungen", akk: "die Einladung", dat: "der Einladung", en: "invitation", cat: "Feste & Einladungen", ex: "Vielen Dank für die Einladung!", extra: false },
      { art: "die", sg: "Feier", pl: "die Feiern", akk: "die Feier", dat: "der Feier", en: "celebration / party", cat: "Feste & Einladungen", ex: "Wir möchten dich gerne zu einer kleinen Feier einladen.", extra: false },
      { art: "der", sg: "Wunsch", pl: "die Wünsche", akk: "den Wunsch", dat: "dem Wunsch", en: "wish", cat: "Feste & Einladungen", ex: "Hast du einen besonderen Wunsch zum Geburtstag?", extra: false },
      { art: "die", sg: "Nachricht", pl: "die Nachrichten", akk: "die Nachricht", dat: "der Nachricht", en: "news / message", cat: "Nachrichten", ex: "Abends sehe ich im Fernsehen die Nachrichten.", extra: false },
      { art: "der", sg: "Pilot", pl: "die Piloten", akk: "den Piloten", dat: "dem Piloten", en: "pilot (n-declension)", cat: "Nachrichten", ex: "Heute streiken die Piloten der Lufthansa.", extra: false },
      { art: "die", sg: "Veränderung", pl: "die Veränderungen", akk: "die Veränderung", dat: "der Veränderung", en: "change", cat: "Nachrichten", ex: "Die Piloten sind gegen die Veränderungen.", extra: false },
      { art: "die", sg: "Zusammenarbeit", pl: "— (singular)", akk: "die Zusammenarbeit", dat: "der Zusammenarbeit", en: "cooperation / collaboration", cat: "Nachrichten", ex: "Ein Thema ist die wirtschaftliche Zusammenarbeit.", extra: false }
    ],
    verbs: [
      { inf: "anfassen", en: "to touch", type: "Separable (-ss)", caseGov: "+ Akk.", ich: "fasse an", du: "fasst an", er: "fasst an", wir: "fassen an", ihr: "fasst an", sie: "fassen an", imp: "Fass an! / Fassen Sie an!", prt: "fasste an", ex: "Kinder fassen die Geräte im Museum an. (hat angefasst)", extra: false },
      { inf: "bemalen", en: "to paint (a surface)", type: "Inseparable (be-)", caseGov: "+ Akk.", ich: "bemale", du: "bemalst", er: "bemalt", wir: "bemalen", ihr: "bemalt", sie: "bemalen", imp: "Bemal!", prt: "bemalte", ex: "Künstler bemalen die Berliner Mauer. (hat bemalt)", extra: false },
      { inf: "berichten", en: "to report", type: "Inseparable (be-, -e-)", caseGov: "über + Akk.", ich: "berichte", du: "berichtest", er: "berichtet", wir: "berichten", ihr: "berichtet", sie: "berichten", imp: "Berichte! / Berichten Sie!", prt: "berichtete", ex: "Das berichten die Zeitungen. (hat berichtet)", extra: false },
      { inf: "bieten", en: "to offer", type: "Regular (-e-)", caseGov: "+ Akk.", ich: "biete", du: "bietest", er: "bietet", wir: "bieten", ihr: "bietet", sie: "bieten", imp: "Biete!", prt: "bot", ex: "Die Plattform bietet eine tolle Aussicht. (hat geboten)", extra: false },
      { inf: "einladen", en: "to invite", type: "Separable + Vowel (a→ä)", caseGov: "+ Akk. / zu + Dat.", ich: "lade ein", du: "lädst ein", er: "lädt ein", wir: "laden ein", ihr: "ladet ein", sie: "laden ein", imp: "Lad ein! / Laden Sie ein!", prt: "lud ein", ex: "Ich lade dich zu meiner Party ein. (hat eingeladen)", extra: false },
      { inf: "entdecken", en: "to discover", type: "Inseparable (ent-)", caseGov: "+ Akk.", ich: "entdecke", du: "entdeckst", er: "entdeckt", wir: "entdecken", ihr: "entdeckt", sie: "entdecken", imp: "Entdecke!", prt: "entdeckte", ex: "Besucher entdecken die Technik selbst. (hat entdeckt)", extra: false },
      { inf: "experimentieren", en: "to experiment", type: "Regular (-ieren)", caseGov: "mit + Dat.", ich: "experimentiere", du: "experimentierst", er: "experimentiert", wir: "experimentieren", ihr: "experimentiert", sie: "experimentieren", imp: "Experimentier!", prt: "experimentierte", ex: "Kleine Besucher experimentieren mit Technik. (hat experimentiert)", extra: false },
      { inf: "sich freuen", en: "to be happy / look forward to", type: "Reflexive", caseGov: "auf + Akk.", ich: "freue mich", du: "freust dich", er: "freut sich", wir: "freuen uns", ihr: "freut euch", sie: "freuen sich", imp: "Freu dich!", prt: "freute sich", ex: "Ich freue mich sehr auf dich! (hat sich gefreut)", extra: false },
      { inf: "öffnen", en: "to open", type: "Regular (-e-)", caseGov: "+ Akk.", ich: "öffne", du: "öffnest", er: "öffnet", wir: "öffnen", ihr: "öffnet", sie: "öffnen", imp: "Öffne! / Öffnen Sie!", prt: "öffnete", ex: "Das Museum öffnet um 10.00 Uhr. (hat geöffnet)", extra: false },
      { inf: "schließen", en: "to close", type: "Regular (-ß: du schließt)", caseGov: "+ Akk.", ich: "schließe", du: "schließt", er: "schließt", wir: "schließen", ihr: "schließt", sie: "schließen", imp: "Schließ! / Schließen Sie!", prt: "schloss", ex: "Das Museum schließt um 18.00 Uhr. (hat geschlossen)", extra: false },
      { inf: "stattfinden", en: "to take place", type: "Separable (-e-)", caseGov: "in / an + Dat.", ich: "—", du: "—", er: "findet statt", wir: "—", ihr: "—", sie: "finden statt", imp: "—", prt: "fand statt", ex: "Die Veranstaltung findet im Sommer statt. (hat stattgefunden)", extra: false },
      { inf: "streiken", en: "to strike / go on strike", type: "Regular", caseGov: "gegen + Akk.", ich: "streike", du: "streikst", er: "streikt", wir: "streiken", ihr: "streikt", sie: "streiken", imp: "—", prt: "streikte", ex: "Die Piloten der Lufthansa streiken. (hat gestreikt)", extra: false },
      { inf: "teilnehmen", en: "to participate / take part", type: "Separable + Vowel (e→i)", caseGov: "an + Dat.", ich: "nehme teil", du: "nimmst teil", er: "nimmt teil", wir: "nehmen teil", ihr: "nehmt teil", sie: "nehmen teil", imp: "Nimm teil! / Nehmen Sie teil!", prt: "nahm teil", ex: "Am Rheinschwimmen nehmen rund 5 000 Menschen teil. (hat teilgenommen)", extra: false },
      { inf: "umbauen", en: "to rebuild / restructure", type: "Separable", caseGov: "+ Akk.", ich: "baue um", du: "baust um", er: "baut um", wir: "bauen um", ihr: "baut um", sie: "bauen um", imp: "Bau um!", prt: "baute um", ex: "Die Lufthansa baut den Konzern um. (hat umgebaut)", extra: false },
      { inf: "verfügen", en: "to have at one's disposal", type: "Inseparable (ver-)", caseGov: "über + Akk.", ich: "verfüge", du: "verfügst", er: "verfügt", wir: "verfügen", ihr: "verfügt", sie: "verfügen", imp: "—", prt: "verfügte", ex: "Das Museum verfügt über 1 000 Gemälde. (hat verfügt)", extra: false },
      { inf: "werden", en: "to become / turn (age)", type: "Irregular (Perfekt: sein)", caseGov: "+ Nom.", ich: "werde", du: "wirst", er: "wird", wir: "werden", ihr: "werdet", sie: "werden", imp: "Werde!", prt: "wurde", ex: "Klaus wird heute 35. (ist geworden)", extra: false },
      { inf: "zeigen", en: "to show / display", type: "Regular", caseGov: "+ Akk.", ich: "zeige", du: "zeigst", er: "zeigt", wir: "zeigen", ihr: "zeigt", sie: "zeigen", imp: "Zeig! / Zeigen Sie!", prt: "zeigte", ex: "Das Museum zeigt viele Kunstwerke. (hat gezeigt)", extra: false }
    ],
    expressions: [
      { de: "Wann ist das Museum geöffnet? / Wann beginnt die Veranstaltung?", en: "When is the museum open? / When does the event start?", note: "geöffnet sein / geschlossen sein describe states.", extra: false },
      { de: "Haben Sie noch Karten für das Konzert? Was kostet eine Eintrittskarte?", en: "Do you still have tickets for the concert? How much is an admission ticket?", note: "Standard tourist-info and box-office questions.", extra: false },
      { de: "Gibt es eine Führung im Museum? / Wie komme ich zum Museum? — Danke für die Auskunft.", en: "Is there a guided tour in the museum? / How do I get to the museum? — Thanks for the info.", note: "Polite tourist inquiries.", extra: false },
      { de: "Herzlichen Glückwunsch zum Geburtstag! / Ich gratuliere dir / euch! / Alles Gute!", en: "Happy birthday! / Congratulations! / All the best!", note: "Essential birthday and celebration wishes.", extra: false },
      { de: "Gut gemacht! / Gute Besserung! / Viel Glück im neuen Jahr!", en: "Well done! / Get well soon! / Good luck in the new year!", note: "Everyday good wishes for different occasions.", extra: false },
      { de: "Wir möchten dich gerne zu einer kleinen Feier einladen. Ich freue mich auf dich!", en: "We would like to invite you to a small party. I'm looking forward to seeing you!", note: "Standard invitation wording.", extra: false },
      { de: "Vielen Dank für die Einladung. Ich komme gerne! Soll ich etwas mitbringen?", en: "Many thanks for the invitation. I'd love to come! Should I bring anything?", note: "Polite acceptance of an invitation.", extra: false },
      { de: "Leider kann ich zu deiner Geburtstagsparty nicht kommen. Es tut mir leid, aber ich muss arbeiten.", en: "Unfortunately I can't come to your birthday party. I'm sorry, but I have to work.", note: "Polite apology / declining an invitation.", extra: false },
      { de: "Die Grüne Woche findet seit 1926 in Berlin statt. Es nehmen 100 000 Menschen teil.", en: "Green Week has been taking place in Berlin since 1926. 100,000 people take part.", note: "Reporting on public events with stattfinden and teilnehmen.", extra: false }
    ],
    grammar: [
      {
        title: "1. Präteritum der Modalverben (A1+)",
        badge: "A1+ Focus",
        explanation: "In spoken and written German, modal verbs are almost always used in the <strong>Präteritum</strong> (not Perfekt!) to talk about the past. Drop any Umlaut (<code>können → konnte</code>, <code>müssen → musste</code>, <code>dürfen → durfte</code>) and add <code>-te</code>.",
        table: {
          headers: ["Pronomen", "können", "müssen", "dürfen", "sollen", "wollen"],
          rows: [
            ["<strong>ich</strong>", "konn<strong>te</strong>", "muss<strong>te</strong>", "durf<strong>te</strong>", "soll<strong>te</strong>", "woll<strong>te</strong>"],
            ["<strong>du</strong>", "konn<strong>test</strong>", "muss<strong>test</strong>", "durf<strong>test</strong>", "soll<strong>test</strong>", "woll<strong>test</strong>"],
            ["<strong>er / sie / es</strong>", "konn<strong>te</strong>", "muss<strong>te</strong>", "durf<strong>te</strong>", "soll<strong>te</strong>", "woll<strong>te</strong>"],
            ["<strong>wir / sie / Sie</strong>", "konn<strong>ten</strong>", "muss<strong>ten</strong>", "durf<strong>ten</strong>", "soll<strong>ten</strong>", "woll<strong>ten</strong>"],
            ["<strong>ihr</strong>", "konn<strong>tet</strong>", "muss<strong>tet</strong>", "durf<strong>tet</strong>", "soll<strong>tet</strong>", "woll<strong>tet</strong>"]
          ]
        },
        tip: "Just like in Präsens, <strong>ich</strong> and <strong>er/sie/es</strong> are identical, and the main verb goes to the end in the infinitive: <em>Ich <strong>konnte</strong> gestern leider nicht <strong>kommen</strong>.</em>"
      },
      {
        title: "2. Verb: werden (A1+)",
        badge: "A1+ Focus",
        explanation: "<code>werden</code> (to become / turn an age) is irregular in <em>du</em> and <em>er/sie/es</em> and forms its Perfekt with <strong>sein</strong> (<em>ist geworden</em>).",
        table: {
          headers: ["Pronomen", "werden (Präsens)", "Beispiel"],
          rows: [
            ["<strong>ich</strong>", "werde", "Am 12. Januar <strong>werde</strong> ich wieder ein Jahr älter."],
            ["<strong>du</strong>", "<strong>wirst</strong>", "Wie alt <strong>wirst</strong> du?"],
            ["<strong>er / sie / es</strong>", "<strong>wird</strong>", "Klaus <strong>wird</strong> heute 35. (Perfekt: Er <strong>ist</strong> gestern 35 <strong>geworden</strong>.)"],
            ["<strong>wir / sie / Sie</strong>", "werden", "Wir <strong>werden</strong> bald fertig."],
            ["<strong>ihr</strong>", "werdet", "Ihr <strong>werdet</strong> bestimmt müde."]
          ]
        },
        tip: "Watch <em>er/sie/es</em>: it is <strong>wird</strong> (no extra <em>-t</em>!)."
      },
      {
        title: "3. Zustand mit sein (geöffnet / geschlossen) & Präpositionen (gegen / zu)",
        badge: "Core",
        explanation: "Use <code>geöffnet sein</code> and <code>geschlossen sein</code> to describe opening hours as a state. Note the key prepositions <code>gegen + Akk.</code> and <code>zu + Dat.</code>.",
        table: {
          headers: ["Struktur", "Kasus / Verwendung", "Beispiel"],
          rows: [
            ["<strong>geöffnet sein</strong>", "State (is open)", "Das Museum <strong>ist</strong> von 10.00 Uhr bis 18.00 Uhr <strong>geöffnet</strong>."],
            ["<strong>geschlossen sein</strong>", "State (is closed)", "Montags <strong>ist</strong> das Museum <strong>geschlossen</strong>."],
            ["<strong>gegen</strong>", "+ Akkusativ", "Die Piloten sind <strong>gegen die</strong> Veränderungen."],
            ["<strong>zu</strong>", "+ Dativ (zum / zur)", "Ich gratuliere dir <strong>zum</strong> Geburtstag! / Ich lade dich <strong>zur</strong> Party ein."]
          ]
        },
        tip: "Use <code>öffnen / schließen</code> for the action (<em>Das Museum öffnet um 10 Uhr</em>) and <code>ist geöffnet / geschlossen</code> for the state."
      }
    ]
  }
);
