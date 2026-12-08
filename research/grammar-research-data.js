// =============================================================================
// German A1 Study Hub — Independent Grammar Research Library Dataset
// Strictly separated from DMA A1 teacher course materials.
// Sources: A-Grammatik (Schubert), Grammatik aktiv (Cornelsen),
//          Deutsche Grammatik – einfach, kompakt (Lingolia),
//          Deutsche Grammatik (Hosny, Badr Verlag).
// =============================================================================

window.GRAMMAR_RESEARCH_TOPICS = [
  // ===========================================================================
  // DMA A1 GAP TOPICS (dmaA1Gap: true) — 7 Priority A1/A1+ Additions
  // ===========================================================================
  {
    id: "gr-praeteritum-sein-haben",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: true,
    icon: "⏳",
    label: "war & hatte",
    title: "Präteritum of sein & haben (war / hatte)",
    summary: "In everyday spoken German, <strong>sein</strong> and <strong>haben</strong> are almost always used in the <strong>Präteritum</strong> (<em>war, hatte</em>) instead of Perfekt. Just like modal verbs, <strong>ich</strong> and <strong>er/sie/es</strong> have identical forms with no <code>-t</code> ending.",
    sources: [
      { book: "A Grammatik", pages: "pp. 34–35" },
      { book: "Grammatik aktiv", pages: "pp. 58–59" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 16–17" },
      { book: "Deutsch Grammatik (Hosny)", pages: "p. 37" }
    ],
    tables: [
      {
        caption: "Präteritum Conjugation: sein (was/were) & haben (had)",
        headers: ["Pronoun", "sein → <strong>war-</strong>", "haben → <strong>hatt-</strong>", "Ending"],
        rows: [
          ["<strong>ich</strong>", "<strong class='hl-change'>war</strong>", "<strong class='hl-change'>hatte</strong>", "— / -e"],
          ["<strong>du</strong>", "war<strong>st</strong>", "hatte<strong>st</strong>", "-st"],
          ["<strong>er / sie / es</strong>", "<strong class='hl-change'>war</strong>", "<strong class='hl-change'>hatte</strong>", "— / -e"],
          ["<strong>wir</strong>", "war<strong>en</strong>", "hatt<strong>en</strong>", "-en"],
          ["<strong>ihr</strong>", "war<strong>t</strong>", "hatte<strong>t</strong>", "-t"],
          ["<strong>sie / Sie</strong>", "war<strong>en</strong>", "hatt<strong>en</strong>", "-en"]
        ]
      }
    ],
    examples: [
      { de: "Gestern war ich den ganzen Tag im Büro.", en: "Yesterday I was in the office all day." },
      { de: "Franz war krank. Er hatte eine starke Erkältung.", en: "Franz was sick. He had a bad cold." },
      { de: "Wart ihr am Wochenende in Berlin?", en: "Were you (all) in Berlin on the weekend?" },
      { de: "Entschuldigung, ich hatte leider keine Zeit.", en: "Sorry, unfortunately I had no time." }
    ],
    tip: "Use <strong>Perfekt</strong> for action verbs (<em>Ich habe gearbeitet</em>), but default to <strong>Präteritum</strong> for <em>sein</em> and <em>haben</em> (<em>Ich war müde, ich hatte Hunger</em>). Never say <em>ich wart</em> or <em>er hattest</em>!"
  },

  {
    id: "gr-akkusativ-prepositions",
    source: "grammar-research",
    cefr: "A1",
    category: "Prepositions & Cases",
    dmaA1Gap: true,
    icon: "🎯",
    label: "Akk. Preps",
    title: "Akkusativ Prepositions (für, um, durch, gegen, ohne, bis)",
    summary: "Six high-frequency prepositions <strong>ALWAYS</strong> trigger the <strong>Akkusativ</strong> case—remember the acronym <strong>FUDGO + bis</strong> (<code>für, um, durch, gegen, ohne, bis</code>). Only masculine articles change: <code>der → den</code>, <code>ein → einen</code>, <code>mein → meinen</code>.",
    sources: [
      { book: "A Grammatik", pages: "p. 120" },
      { book: "Grammatik aktiv", pages: "pp. 78–79" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 80–81" },
      { book: "Deutsch Grammatik (Hosny)", pages: "p. 22" }
    ],
    tables: [
      {
        caption: "Pure Akkusativ Prepositions (FUDGO + bis)",
        headers: ["Prep.", "Core Meaning", "Contraction / Usage Note", "Example"],
        rows: [
          ["<strong>für</strong>", "for (recipient, duration, price)", "<strong>fürs</strong> (für + das)", "Die Blumen sind <strong>für meinen Vater</strong>."],
          ["<strong>um</strong>", "around (place) · at (exact clock time)", "<strong>ums</strong> (um + das)", "Wir sitzen <strong>um den Tisch</strong>. · <strong>um</strong> 8 Uhr"],
          ["<strong>durch</strong>", "through (place) · by means of", "<strong>durchs</strong> (durch + das)", "Er geht <strong>durch den Park</strong>."],
          ["<strong>gegen</strong>", "against · around (approx. time)", "—", "Das Auto fährt <strong>gegen einen Baum</strong>. · <strong>gegen</strong> 9 Uhr"],
          ["<strong>ohne</strong>", "without", "Often without article", "Kaffee <strong>ohne Zucker</strong> · <strong>ohne meinen</strong> Schlüssel"],
          ["<strong>bis</strong>", "until · as far as", "No article, or + <em>zu/an</em>", "Der Zug fährt <strong>bis München</strong>. · <strong>bis</strong> Freitag"]
        ]
      }
    ],
    examples: [
      { de: "Das Geschenk ist für meinen Bruder.", en: "The gift is for my brother." },
      { de: "Ich nehme die Tabletten gegen Kopfschmerzen.", en: "I take the tablets for (against) headaches." },
      { de: "Herr Schmidt ging ohne Gruß durch die Tür.", en: "Mr. Schmidt went through the door without a greeting." },
      { de: "Ich arbeite von Montag bis Freitag.", en: "I work from Monday until Friday." }
    ],
    tip: "Watch out for <code>bis</code> + noun with an article: pair it with <code>zu</code>, which switches the case to <strong>Dativ</strong>! Example: <em>bis <strong>zum</strong> Bahnhof</em> (bis + zu + dem)."
  },

  {
    id: "gr-genus-plural",
    source: "grammar-research",
    cefr: "A1",
    category: "Articles & Nouns",
    dmaA1Gap: true,
    icon: "🧩",
    label: "Genus & Plural",
    title: "Noun Gender Rules (Genusregeln) & 5 Plural Groups",
    summary: "Always memorize every German noun with its article and plural—but reliable <strong>suffix and category heuristics</strong> predict the gender and plural pattern for a huge share of A1–A2 vocabulary.",
    sources: [
      { book: "A Grammatik", pages: "pp. 69–76" },
      { book: "Grammatik aktiv", pages: "pp. 36–37, 116–117" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 40–45" }
    ],
    tables: [
      {
        caption: "High-Reliability Gender Patterns (Genusregeln)",
        headers: ["Gender", "Reliable Endings & Semantic Categories", "Examples"],
        rows: [
          ["<strong class='art-der'>der (Mask.)</strong>", "Days, months, seasons, weather · endings <code>-er</code> (people/tools), <code>-ig, -ling, -or, -ismus</code>", "der Montag, der Sommer, der Lehrer, der Computer, der Motor"],
          ["<strong class='art-die'>die (Fem.)</strong>", "100% endings: <code>-ung, -heit, -keit, -schaft, -tät, -ion, -ik, -in</code> · most nouns on <code>-e</code>", "die Wohnung, die Gesundheit, die Universität, die Ärztin, die Lampe"],
          ["<strong class='art-das'>das (Neut.)</strong>", "100% endings: <code>-chen, -lein, -ment, -um, -ma</code> · infinitives as nouns · <code>Ge-</code> nouns", "das Mädchen, das Zentrum, das Thema, das Essen, das Gespräch"]
        ]
      },
      {
        caption: "The 5 German Plural Endings (Pluralbildung)",
        headers: ["Ending", "Typical Pattern", "Examples (Sg. → Pl.)"],
        rows: [
          ["<strong>-(e)n</strong>", "Almost all feminine nouns (<code>-e, -in, -ung, -ion</code>); masc. <code>-e/-ent/-ist</code>", "die Lampe → die Lampen · die Ärztin → die Ärzt<strong>innen</strong>"],
          ["<strong>-e (+ ¨)</strong>", "Many monosyllabic masculine & neuter nouns", "der Tisch → die Tische · der Stuhl → die St<strong>ü</strong>hle"],
          ["<strong>∅ (+ ¨)</strong>", "Masc. & neut. ending in <code>-er, -el, -en, -chen, -lein</code>", "das Zimmer → die Zimmer · der Apfel → die <strong>Ä</strong>pfel"],
          ["<strong>-er (+ ¨)</strong>", "Many short neuter nouns (NEVER feminine!)", "das Kind → die Kinder · das Buch → die B<strong>ü</strong>cher"],
          ["<strong>-s</strong>", "Loanwords & nouns ending in <code>-a, -i, -o, -u, -y</code>", "das Auto → die Autos · das Hobby → die Hobbys"]
        ]
      }
    ],
    examples: [
      { de: "Die Gesundheit ist wichtiger als das Geld.", en: "Health (-heit → die) is more important than money." },
      { de: "Das Mädchen liest viele Bücher.", en: "The girl (-chen → das) reads many books (Buch → Bücher)." },
      { de: "Im Kurs sind acht Studentinnen und vier Studenten.", en: "In the course there are eight female students and four male students." }
    ],
    tip: "Three power rules: (1) <code>-chen/-lein</code> ALWAYS force <strong>das</strong>, overriding biological gender (<em>das Mädchen</em>). (2) Feminine nouns on <code>-in</code> double the <strong>n</strong> in plural (<em>die Lehrerinnen</em>). (3) Feminine nouns NEVER take <code>-er</code> in plural."
  },

  {
    id: "gr-nullartikel-komposita",
    source: "grammar-research",
    cefr: "A1",
    category: "Articles & Nouns",
    dmaA1Gap: true,
    icon: "🧱",
    label: "Nullartikel & Komposita",
    title: "Nullartikel (Zero Article) & Compound Nouns (Komposita)",
    summary: "German drops the article (<strong>Nullartikel</strong>) before professions, nationalities, uncountable materials, and indefinite plurals. In compound nouns (<strong>Komposita</strong>), the <strong>LAST</strong> word always determines the gender and plural.",
    sources: [
      { book: "A Grammatik", pages: "pp. 73, 82–85" },
      { book: "Grammatik aktiv", pages: "pp. 38–39, 110–111" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 42–43" },
      { book: "Deutsch Grammatik (Hosny)", pages: "pp. 4, 67–68" }
    ],
    tables: [
      {
        caption: "When to Use Nullartikel (No Article)",
        headers: ["Category", "Rule", "Example"],
        rows: [
          ["<strong>Professions & Nationalities</strong>", "After <em>sein, werden, arbeiten als</em> (unless an adjective is added)", "Ich bin <strong>Ingenieur</strong>. Er ist <strong>Ägypter</strong>. (vs. <em>ein guter Ingenieur</em>)"],
          ["<strong>Indefinite Plural</strong>", "Plural of <em>ein/eine</em> is zero article", "Ich kaufe <strong>Äpfel</strong> und <strong>Bananen</strong>."],
          ["<strong>Uncountable Food, Drink, Materials</strong>", "Substances & general quantities", "Ich trinke <strong>Kaffee</strong> ohne <strong>Milch</strong>. Der Tisch ist aus <strong>Holz</strong>."],
          ["<strong>Countries & Cities</strong>", "Neuter place names (most countries/cities)", "Wir fahren nach <strong>Deutschland</strong> / nach <strong>Kairo</strong>."],
          ["<strong>Abstract Feelings / Fixed Phrases</strong>", "With <em>haben</em> (hunger, thirst, time, luck)", "Ich habe <strong>Hunger</strong>, <strong>Durst</strong> und <strong>keine Zeit</strong>."]
        ]
      },
      {
        caption: "Compound Nouns (Komposita): Last Word Wins!",
        headers: ["Modifier (Bestimmungswort)", "Head Noun (Grundwort)", "Compound Result", "Gender Rule"],
        rows: [
          ["die Kinder (Pl.)", "<strong class='art-der'>der Arzt</strong>", "<strong class='art-der'>der</strong> Kinderarzt", "Takes <strong>der</strong> from <em>Arzt</em>"],
          ["der Kaffee (Masc.)", "<strong class='art-die'>die Tasse</strong>", "<strong class='art-die'>die</strong> Kaffeetasse", "Takes <strong>die</strong> from <em>Tasse</em>"],
          ["das Wasser (Neut.)", "<strong class='art-die'>die Flasche</strong>", "<strong class='art-die'>die</strong> Wasserflasche", "Takes <strong>die</strong> from <em>Flasche</em>"],
          ["der Bahnhof (Masc.)", "<strong class='art-das'>das Hotel</strong>", "<strong class='art-das'>das</strong> Bahnhofshotel", "Takes <strong>das</strong> + linking <code>-s-</code>"]
        ]
      }
    ],
    examples: [
      { de: "Meine Schwester arbeitet als Ärztin in München.", en: "My sister works as a doctor in Munich. (Nullartikel)" },
      { de: "Ich möchte bitte ein Glas Wasser und eine Kaffeetasse.", en: "I would like a glass of water and a coffee cup, please." },
      { de: "Der Hausschlüssel liegt auf dem Küchentisch.", en: "The house key (der Schlüssel) is lying on the kitchen table (der Tisch)." }
    ],
    tip: "Compare English vs. German: English says <em>I am <strong>a</strong> teacher</em>, but German drops the article: <em>Ich bin <strong>Lehrer</strong></em>. Only add <em>ein</em> if you insert an adjective: <em>Ich bin <strong>ein guter</strong> Lehrer</em>."
  },

  {
    id: "gr-negation-deep-dive",
    source: "grammar-research",
    cefr: "A1",
    category: "Sentence Structure",
    dmaA1Gap: true,
    icon: "🚫",
    label: "nicht vs. kein",
    title: "Negation Deep Dive (nicht Placement vs. kein vs. nie)",
    summary: "Use <strong>kein-</strong> to negate nouns with an indefinite article or zero article. Use <strong>nicht</strong> to negate verbs, adjectives, adverbs, definite nouns, or prepositional phrases. Where <code>nicht</code> stands depends on whether you negate the whole sentence or one specific element.",
    sources: [
      { book: "A Grammatik", pages: "pp. 144–148" },
      { book: "Grammatik aktiv", pages: "pp. 40–41" },
      { book: "Deutsch Grammatik (Hosny)", pages: "pp. 19–20" }
    ],
    tables: [
      {
        caption: "kein- vs. nicht Decision Matrix",
        headers: ["What You Negate", "Negator", "Example"],
        rows: [
          ["Noun with <em>ein/eine</em> or <strong>no article</strong>", "<strong class='hl-change'>kein-</strong> (declined)", "Ich habe <strong>kein</strong> Auto. · Ich trinke <strong>keinen</strong> Kaffee."],
          ["Noun with <em>der/die/das</em> or <em>mein/dein</em>", "<strong>nicht</strong> (before noun)", "Das ist <strong>nicht</strong> mein Handy. · Ich kenne <strong>nicht</strong> den Chef."],
          ["Verb / Whole sentence (no 2nd verb)", "<strong>nicht</strong> (at the end)", "Er schläft <strong>nicht</strong>. · Ich verstehe das <strong>nicht</strong>."],
          ["Adjective, Adverb, or Prepositional Phrase", "<strong>nicht</strong> (directly before)", "Das Wetter ist <strong>nicht</strong> gut. · Ich komme <strong>nicht</strong> aus Berlin."],
          ["Sentence with Modal / Perfekt / Separable Verb", "<strong>nicht</strong> (before final verb/prefix)", "Ich kann heute <strong>nicht</strong> kommen. · Er ruft mich <strong>nicht</strong> an."]
        ]
      },
      {
        caption: "Negative Questions & Positive Counter-Answers (doch!)",
        headers: ["Question Type", "Agreement (Negative)", "Contradiction (Positive)"],
        rows: [
          ["Kommst du <strong>nicht</strong> mit?", "<strong>Nein</strong>, ich habe keine Zeit.", "<strong class='hl-change'>Doch</strong>, ich komme gern mit!"],
          ["Hast du <strong>kein</strong> Auto?", "<strong>Nein</strong>, ich fahre mit der U-Bahn.", "<strong class='hl-change'>Doch</strong>, ich habe einen Golf."]
        ]
      }
    ],
    examples: [
      { de: "Ich kaufe das teure Buch nicht.", en: "I am not buying the expensive book. (end of clause after definite Akk object)" },
      { de: "Wir fahren morgen nicht nach Hamburg.", en: "We are not driving to Hamburg tomorrow. (before prepositional phrase)" },
      { de: "Er trinkt nie Alkohol, er trinkt immer Wasser.", en: "He never drinks alcohol; he always drinks water." }
    ],
    tip: "Never use <em>Ja</em> to contradict a negative question! If someone asks <em>Hast du keine Zeit?</em> and you DO have time, always answer <strong>Doch!</strong>"
  },

  {
    id: "gr-es-tekamolo",
    source: "grammar-research",
    cefr: "A1+",
    category: "Sentence Structure",
    dmaA1Gap: true,
    icon: "🧭",
    label: "es & TeKaMoLo",
    title: "Impersonal es & TeKaMoLo Word Order",
    summary: "German uses the impersonal pronoun <strong>es</strong> for weather, time, existence (<code>es gibt + Akk</code>), and health/feelings. In the middle field (<em>Mittelfeld</em>) of a sentence, adverbial details follow the neutral order <strong>Te-Ka-Mo-Lo</strong> (Time → Cause → Manner → Place).",
    sources: [
      { book: "A Grammatik", pages: "pp. 104, 140–143" },
      { book: "Grammatik aktiv", pages: "pp. 30–33" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 76–77, 83" }
    ],
    tables: [
      {
        caption: "Core A1 Uses of Impersonal es",
        headers: ["Pattern", "Case / Rule", "Examples"],
        rows: [
          ["<strong>es gibt + Akkusativ</strong>", "Always Akkusativ! (<em>there is / there are</em>)", "Hier gibt es <strong class='hl-change'>einen</strong> Supermarkt. · Gibt es <strong>ein</strong> Problem?"],
          ["<strong>Weather & Nature</strong>", "3rd person singular verb", "<strong>Es</strong> regnet. · <strong>Es</strong> schneit. · <strong>Es</strong> ist kalt / windig."],
          ["<strong>Clock Time & Seasons</strong>", "With <em>sein</em>", "Wie spät ist <strong>es</strong>? – <strong>Es</strong> ist halb acht. · <strong>Es</strong> ist Sommer."],
          ["<strong>Well-being (Dativ)</strong>", "<em>Wie geht es + Dat?</em>", "Wie geht <strong>es</strong> dir? – <strong>Es</strong> geht mir gut, danke!"]
        ]
      },
      {
        caption: "TeKaMoLo Order in the Mittelfeld (Between Verb 1 & Verb 2)",
        headers: ["Slot", "Question", "Meaning", "Example Phrase"],
        rows: [
          ["<strong>Te</strong> (Temporal)", "Wann? Wie lange?", "When?", "<strong>heute / am Montag</strong>"],
          ["<strong>Ka</strong> (Kausal)", "Warum?", "Why?", "<strong>wegen der Arbeit</strong>"],
          ["<strong>Mo</strong> (Modal)", "Wie? Womit?", "How?", "<strong>mit dem Zug / gern</strong>"],
          ["<strong>Lo</strong> (Lokal)", "Wo? Wohin?", "Where?", "<strong>nach Berlin / im Büro</strong>"]
        ]
      }
    ],
    examples: [
      { de: "Ich fahre morgen (Te) wegen der Konferenz (Ka) mit dem Zug (Mo) nach München (Lo).", en: "I am traveling tomorrow because of the conference by train to Munich." },
      { de: "In meiner Straße gibt es einen guten Bäcker.", en: "In my street there is a good bakery. (es gibt + Akk)" },
      { de: "Am Wochenende (Pos. 1) gehe (Pos. 2) ich mit Freunden ins Kino.", en: "On the weekend I am going to the cinema with friends. (Inversion keeps verb in Pos. 2)" }
    ],
    tip: "Remember two golden rules: (1) <code>es gibt</code> ALWAYS takes <strong>Akkusativ</strong>, even when it looks like a subject (<em>Es gibt <strong>einen</strong> Park</em>, never <em>ein Park</em>). (2) In TeKaMoLo, <strong>Time comes first, Place comes last</strong>."
  },

  {
    id: "gr-irregular-vowel-verbs",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: true,
    icon: "🔤",
    label: "Irregular Verbs",
    title: "Irregular & Vowel-Change Verb Reference (Präsens & Perfekt)",
    summary: "Strong (irregular) German verbs change their stem vowel ONLY in the <strong>du</strong> and <strong>er/sie/es</strong> forms of the present tense (never in <em>ich, wir, ihr, sie</em>), and form irregular <strong>Partizip II</strong> stems ending in <code>-en</code>.",
    sources: [
      { book: "A Grammatik", pages: "pp. 12–15, 176–179" },
      { book: "Grammatik aktiv", pages: "pp. 14–15, 198–202" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 102–106" }
    ],
    tables: [
      {
        caption: "Present Tense Vowel-Change Groups (du / er, sie, es ONLY)",
        headers: ["Shift", "Infinitive", "du", "er / sie / es", "Perfekt (3rd Sg.)"],
        rows: [
          ["<strong class='hl-change'>a → ä</strong>", "fahren (drive/go)", "f<strong>ä</strong>hrst", "f<strong>ä</strong>hrt", "ist gef<strong>a</strong>hren"],
          ["<strong class='hl-change'>a → ä</strong>", "schlafen (sleep)", "schl<strong>ä</strong>fst", "schl<strong>ä</strong>ft", "hat geschl<strong>a</strong>fen"],
          ["<strong class='hl-change'>a → ä</strong>", "tragen (wear/carry)", "tr<strong>ä</strong>gst", "tr<strong>ä</strong>gt", "hat getr<strong>a</strong>gen"],
          ["<strong class='hl-change'>au → äu</strong>", "laufen (run/walk)", "l<strong>äu</strong>fst", "l<strong>äu</strong>ft", "ist gel<strong>au</strong>fen"],
          ["<strong class='hl-change'>e → i</strong>", "sprechen (speak)", "spr<strong>i</strong>chst", "spr<strong>i</strong>cht", "hat gespr<strong>o</strong>chen"],
          ["<strong class='hl-change'>e → i</strong>", "essen (eat)", "<strong>i</strong>sst", "<strong>i</strong>sst", "hat geg<strong>e</strong>ssen"],
          ["<strong class='hl-change'>e → i</strong>", "nehmen (take)", "n<strong>imm</strong>st", "n<strong>imm</strong>t", "hat gen<strong>o</strong>mmen"],
          ["<strong class='hl-change'>e → i</strong>", "helfen (help)", "h<strong>i</strong>lfst", "h<strong>i</strong>lft", "hat geh<strong>o</strong>lfen"],
          ["<strong class='hl-change'>e → i</strong>", "geben (give)", "g<strong>i</strong>bst", "g<strong>i</strong>bt", "hat geg<strong>e</strong>ben"],
          ["<strong class='hl-change'>e → ie</strong>", "lesen (read)", "l<strong>ie</strong>st", "l<strong>ie</strong>st", "hat gel<strong>e</strong>sen"],
          ["<strong class='hl-change'>e → ie</strong>", "sehen (see)", "s<strong>ie</strong>hst", "s<strong>ie</strong>ht", "hat ges<strong>e</strong>hen"]
        ]
      },
      {
        caption: "High-Frequency A1 Irregular Perfekt Stems (No Present Vowel Change)",
        headers: ["Infinitive", "Meaning", "Perfekt (hat / ist)", "Watch Out"],
        rows: [
          ["<strong>gehen</strong>", "go / walk", "<strong>ist</strong> geg<strong>a</strong>ngen", "Uses <em>sein</em> (movement)"],
          ["<strong>kommen</strong>", "come", "<strong>ist</strong> gek<strong>o</strong>mmen", "Uses <em>sein</em> (movement)"],
          ["<strong>bleiben</strong>", "stay", "<strong>ist</strong> gebl<strong>ie</strong>ben", "Uses <em>sein</em> (exception!)"],
          ["<strong>schreiben</strong>", "write", "hat geschr<strong>ie</strong>ben", "<em>ei → ie</em> pattern"],
          ["<strong>trinken</strong>", "drink", "hat getr<strong>u</strong>nken", "<em>i → u</em> pattern"],
          ["<strong>finden</strong>", "find", "hat gef<strong>u</strong>nden", "<em>i → u</em> pattern"],
          ["<strong>bringen</strong>", "bring", "hat gebr<strong>acht</strong>", "Mixed verb (stem change + <code>-t</code>)"]
        ]
      }
    ],
    examples: [
      { de: "Er nimmt den Bus und liest unterwegs die Zeitung.", en: "He takes the bus and reads the newspaper on the way." },
      { de: "Wir sprechen Deutsch, aber du sprichst auch Arabisch.", en: "We speak German, and you also speak Arabic. (no change in wir!)" },
      { de: "Ich habe gestern ein Buch gelesen und drei Kaffee getrunken.", en: "Yesterday I read a book and drank three coffees." }
    ],
    tip: "Watch the <code>-t</code> trap on stems ending in <code>-t</code> with vowel change: <em>halten → er h<strong>ä</strong>lt</em>, <em>raten → er r<strong>ä</strong>t</em> (no extra <code>-et</code>!). And <em>nehmen</em> doubles the <strong>m</strong>: <em>du nimmst, er nimmt</em>."
  },

  // ===========================================================================
  // CORE A1 REINFORCEMENT TOPICS (dmaA1Gap: false) — 10 Reference Deep-Dives
  // ===========================================================================
  {
    id: "gr-articles-cases-master",
    source: "grammar-research",
    cefr: "A1",
    category: "Articles & Nouns",
    dmaA1Gap: false,
    icon: "🎨",
    label: "Articles & Cases",
    title: "Articles & Cases Master Chart (Nom · Akk · Dat)",
    summary: "German articles signal gender, number, and grammatical role (case). In <strong>Akkusativ</strong>, ONLY masculine changes (<code>der → den</code>). In <strong>Dativ</strong>, EVERY gender changes—memorize <strong>M-R-M-N</strong> (<code>dem, der, dem, den + -n</code>).",
    sources: [
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 46–53, 107" },
      { book: "A Grammatik", pages: "pp. 77–81, 89–90" },
      { book: "Grammatik aktiv", pages: "pp. 42–45, 48–49" }
    ],
    tables: [
      {
        caption: "Definite (der/die/das), Indefinite (ein-), & Negative (kein-) Articles",
        headers: ["Case", "<span class='art-der'>Mask.</span>", "<span class='art-das'>Neut.</span>", "<span class='art-die'>Fem.</span>", "<span class='g-p'>Plural</span>"],
        rows: [
          ["<strong>Nom</strong><br><small>Subject (Wer/Was?)</small>", "<strong>der</strong> · ein · kein", "<strong>das</strong> · ein · kein", "<strong>die</strong> · eine · keine", "<strong>die</strong> · — · keine"],
          ["<strong>Akk</strong><br><small>Direct Obj. (Wen/Was?)</small>", "<strong class='hl-change'>den · einen · keinen</strong>", "das · ein · kein", "die · eine · keine", "die · — · keine"],
          ["<strong>Dat</strong><br><small>Indirect Obj. (Wem?)</small>", "<strong class='hl-dat'>dem · einem · keinem</strong>", "<strong class='hl-dat'>dem · einem · keinem</strong>", "<strong class='hl-dat'>der · einer · keiner</strong>", "<strong class='hl-dat'>den · — · keinen (+ -n)</strong>"]
        ]
      },
      {
        caption: "Demonstrative (dieser) & Interrogative (welcher) Articles",
        headers: ["Case", "Mask.", "Neut.", "Fem.", "Plural"],
        rows: [
          ["<strong>Nom</strong>", "dies<strong>er</strong> / welch<strong>er</strong>", "dies<strong>es</strong> / welch<strong>es</strong>", "dies<strong>e</strong> / welch<strong>e</strong>", "dies<strong>e</strong> / welch<strong>e</strong>"],
          ["<strong>Akk</strong>", "dies<strong>en</strong> / welch<strong>en</strong>", "dies<strong>es</strong> / welch<strong>es</strong>", "dies<strong>e</strong> / welch<strong>e</strong>", "dies<strong>e</strong> / welch<strong>e</strong>"],
          ["<strong>Dat</strong>", "dies<strong>em</strong> / welch<strong>em</strong>", "dies<strong>em</strong> / welch<strong>em</strong>", "dies<strong>er</strong> / welch<strong>er</strong>", "dies<strong>en</strong> / welch<strong>en</strong>"]
        ]
      }
    ],
    examples: [
      { de: "Der Lehrer (Nom) erklärt dem Studenten (Dat) den Satz (Akk).", en: "The teacher explains the sentence to the student." },
      { de: "Welchen Pullover findest du besser? – Diesen hier!", en: "Which sweater (der Pullover, Akk) do you find better? – This one here!" },
      { de: "Ich spiele mit den Kindern im Garten.", en: "I am playing with the children (Dat Pl. + -n) in the garden." }
    ],
    tip: "Dativ Plural adds <strong>-n</strong> to the noun itself unless the plural already ends in <code>-n</code> or <code>-s</code> (<em>mit den Kindern</em>, <em>mit den Freunden</em>, but <em>mit den Autos</em>)."
  },

  {
    id: "gr-personal-possessive-pronouns",
    source: "grammar-research",
    cefr: "A1",
    category: "Articles & Nouns",
    dmaA1Gap: false,
    icon: "👤",
    label: "Pronouns",
    title: "Personal & Possessive Pronouns (Nom · Akk · Dat)",
    summary: "Personal pronouns change form based on whether they are the subject (Nom), direct object (Akk), or indirect object (Dat). Possessive articles (<code>mein-, dein-, sein-, ihr-, unser-, euer-, Ihr-</code>) take the exact same endings as <code>kein-</code>.",
    sources: [
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 54–59, 108" },
      { book: "A Grammatik", pages: "pp. 86–88, 91–93" },
      { book: "Grammatik aktiv", pages: "pp. 46–47, 50–51" }
    ],
    tables: [
      {
        caption: "Personal Pronouns Across All 3 A1 Cases",
        headers: ["Nominativ", "Akkusativ (Wen/Was?)", "Dativ (Wem?)", "Possessive Stem"],
        rows: [
          ["<strong>ich</strong>", "mich", "<strong>mir</strong>", "mein-"],
          ["<strong>du</strong>", "dich", "<strong>dir</strong>", "dein-"],
          ["<strong>er</strong> (der)", "<strong class='hl-change'>ihn</strong>", "<strong class='hl-dat'>ihm</strong>", "sein-"],
          ["<strong>sie</strong> (die)", "sie", "<strong class='hl-dat'>ihr</strong>", "ihr-"],
          ["<strong>es</strong> (das)", "es", "<strong class='hl-dat'>ihm</strong>", "sein-"],
          ["<strong>wir</strong>", "uns", "uns", "unser-"],
          ["<strong>ihr</strong>", "euch", "euch", "euer- (eur- + ending)"],
          ["<strong>sie / Sie</strong>", "sie / Sie", "<strong class='hl-dat'>ihnen / Ihnen</strong>", "ihr- / Ihr-"]
        ]
      }
    ],
    examples: [
      { de: "Kennst du den neuen Film? – Ja, ich finde ihn super!", en: "Do you know the new film? – Yes, I find it (der Film → ihn) great!" },
      { de: "Können Sie mir bitte helfen? – Ja, ich helfe Ihnen gern.", en: "Can you help me (Dat), please? – Yes, I gladly help you (Dat formal)." },
      { de: "Wo ist eure Wohnung? – Unsere Wohnung liegt im Zentrum.", en: "Where is your (plural) apartment? (euer + -e → eure)" }
    ],
    tip: "Two common traps: (1) <code>euer</code> drops its second <strong>e</strong> whenever an ending is added: <em>euer Haus</em>, but <em>eur<strong>e</strong> Mutter</em>, <em>eur<strong>en</strong> Vater</em>. (2) Choose the possessive stem by the <strong>owner</strong>, and the ending by the <strong>owned noun</strong>!"
  },

  {
    id: "gr-modal-verbs-bracket",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: false,
    icon: "⚙️",
    label: "Modal Verbs",
    title: "Modal Verbs & Sentence Bracket (Satzklammer)",
    summary: "Modal verbs express ability, necessity, permission, or desire. They sit conjugated in <strong>Position 2</strong>, pushing the main verb as an <strong>infinitive to the very end</strong> of the sentence (the <em>Satzklammer</em>). Singular <strong>ich</strong> and <strong>er/sie/es</strong> are always identical.",
    sources: [
      { book: "A Grammatik", pages: "pp. 18–20, 137–139" },
      { book: "Grammatik aktiv", pages: "pp. 16–19, 32–33" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 24–25" }
    ],
    tables: [
      {
        caption: "Present Tense Conjugation of the 6 Modal Verbs (+ möchten)",
        headers: ["Pronoun", "können<br><small>can</small>", "müssen<br><small>must</small>", "wollen<br><small>want</small>", "sollen<br><small>should</small>", "dürfen<br><small>may</small>", "möchten<br><small>would like</small>"],
        rows: [
          ["<strong>ich / er,sie,es</strong>", "<strong class='hl-change'>kann</strong>", "<strong class='hl-change'>muss</strong>", "<strong class='hl-change'>will</strong>", "<strong class='hl-change'>soll</strong>", "<strong class='hl-change'>darf</strong>", "<strong class='hl-change'>möchte</strong>"],
          ["<strong>du</strong>", "kannst", "musst", "willst", "sollst", "darfst", "möchtest"],
          ["<strong>wir / sie,Sie</strong>", "können", "müssen", "wollen", "sollen", "dürfen", "möchten"],
          ["<strong>ihr</strong>", "könnt", "müsst", "wollt", "sollt", "dürft", "möchtet"]
        ]
      }
    ],
    examples: [
      { de: "Hier darf man nicht rauchen.", en: "One is not allowed to smoke here. (Prohibition = nicht dürfen!)" },
      { de: "Ich muss morgen früh aufstehen.", en: "I have to get up early tomorrow. (Separable verb stays together at the end!)" },
      { de: "Du musst heute nicht arbeiten.", en: "You don't have to work today. (nicht müssen = not necessary)" }
    ],
    tip: "Critical English false friend: English <em>must not</em> (prohibition) is <strong>nicht dürfen</strong> in German (<em>Du darfst hier nicht parken</em>), NOT <em>nicht müssen</em> (which means <em>don't have to</em>)!"
  },

  {
    id: "gr-separable-inseparable-verbs",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: false,
    icon: "✂️",
    label: "Verb Prefixes",
    title: "Separable & Inseparable Verbs (Trennbare / Untrennbare Verben)",
    summary: "German verbs with prefixes split into two families. <strong>Separable prefixes</strong> are stressed and kick to the end of the main clause (<em>Ich kaufe im Supermarkt <strong>ein</strong></em>). <strong>Inseparable prefixes</strong> are unstressed, never detach, and take <strong>NO <code>ge-</code></strong> in Perfekt.",
    sources: [
      { book: "A Grammatik", pages: "pp. 21–23, 30–31" },
      { book: "Grammatik aktiv", pages: "pp. 20–21, 114–115" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "p. 25" }
    ],
    tables: [
      {
        caption: "Separable vs. Inseparable Prefix Reference",
        headers: ["Type", "Prefixes", "Present Tense", "With Modal", "Perfekt (Partizip II)"],
        rows: [
          ["<strong>Separable</strong><br><small>(stressed)</small>", "<code>ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, zu-, zurück-</code>", "Er <strong>kauft</strong> Brot <strong>ein</strong>.", "Er will Brot <strong>einkaufen</strong>.", "Er hat Brot <strong>ein<span class='hl-change'>ge</span>kauft</strong>."],
          ["<strong>Inseparable</strong><br><small>(unstressed)</small>", "<code>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</code>", "Er <strong>versteht</strong> alles.", "Er kann alles <strong>verstehen</strong>.", "Er hat alles <strong>verstanden</strong> (NO <em>ge-</em>!)."]
        ]
      }
    ],
    examples: [
      { de: "Der Zug kommt um 18:15 Uhr in Frankfurt an.", en: "The train arrives in Frankfurt at 18:15. (ankommen)" },
      { de: "Rufst du mich heute Abend an?", en: "Are you calling me tonight? (anrufen)" },
      { de: "Ich habe meine Eltern gestern besucht.", en: "I visited my parents yesterday. (besuchen → besucht, no ge-)" }
    ],
    tip: "Memorize the 8 inseparable prefixes as a rhythm: <code>be-, ge-, er-, ver-, zer-, ent-, emp-, miss-</code>. Everything else you meet at A1 (<em>an-, auf-, aus-, ein-, mit-, ab-, zu-, fern-</em>) is separable and inserts <strong>-ge-</strong> in the middle for Perfekt!"
  },

  {
    id: "gr-dativ-prepositions-verbs",
    source: "grammar-research",
    cefr: "A1",
    category: "Prepositions & Cases",
    dmaA1Gap: false,
    icon: "🎁",
    label: "Dativ Preps & Verbs",
    title: "Dativ Prepositions & High-Frequency Dativ Verbs",
    summary: "Eight core prepositions <strong>ALWAYS</strong> require the Dativ case (remember <strong>Aus-Bei-Mit-Nach-Seit-Von-Zu</strong> + <em>gegenüber</em>). Certain high-frequency A1 verbs also take a direct <strong>Dativ</strong> object instead of Akkusativ.",
    sources: [
      { book: "A Grammatik", pages: "pp. 59–61, 117–119" },
      { book: "Grammatik aktiv", pages: "pp. 54–55, 76–77" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 79–80" },
      { book: "Deutsch Grammatik (Hosny)", pages: "pp. 23–27" }
    ],
    tables: [
      {
        caption: "Pure Dativ Prepositions & Standard Contractions",
        headers: ["Prep.", "Core Meaning", "Contraction", "Example"],
        rows: [
          ["<strong>aus</strong>", "from (origin) · out of (enclosed space)", "—", "Ich komme <strong>aus dem</strong> Haus / <strong>aus</strong> Ägypten."],
          ["<strong>bei</strong>", "at (someone's place / company) · near", "<strong>beim</strong> (bei + dem)", "Er arbeitet <strong>beim</strong> Arzt. · Ich wohne <strong>bei meiner</strong> Tante."],
          ["<strong>mit</strong>", "with (companion, transport, tool)", "—", "Wir fahren <strong>mit dem</strong> Bus / <strong>mit der</strong> U-Bahn."],
          ["<strong>nach</strong>", "after (time) · to (cities, neuter countries, home)", "—", "<strong>Nach dem</strong> Kurs gehe ich <strong>nach</strong> Hause."],
          ["<strong>seit</strong>", "since / for (ongoing duration up to now)", "—", "Ich lerne <strong>seit einem</strong> Jahr Deutsch."],
          ["<strong>von</strong>", "from (person, place, time) · of", "<strong>vom</strong> (von + dem)", "Das ist ein Geschenk <strong>von meinem</strong> Chef. · <strong>vom</strong> Bahnhof"],
          ["<strong>zu</strong>", "to (people, shops, activities)", "<strong>zum / zur</strong>", "Ich gehe <strong>zum</strong> Arzt / <strong>zur</strong> Arbeit / <strong>zu</strong> Maria."]
        ]
      },
      {
        caption: "Essential A1 Verbs That Take Dativ",
        headers: ["Verb", "Meaning", "Example"],
        rows: [
          ["<strong>helfen</strong>", "to help", "Ich helfe <strong>dir</strong> (nicht <em>dich</em>!)."],
          ["<strong>danken</strong>", "to thank", "Ich danke <strong>Ihnen</strong> für die Einladung."],
          ["<strong>gefallen</strong>", "to please / like", "Die Jacke gefällt <strong>mir</strong> sehr gut."],
          ["<strong>schmecken</strong>", "to taste good to", "Der Kuchen schmeckt <strong>den Kindern</strong>."],
          ["<strong>gehören</strong>", "to belong to", "Das Buch gehört <strong>meinem</strong> Bruder."],
          ["<strong>passen / stehen</strong>", "to fit / suit", "Die Schuhe passen <strong>mir</strong> nicht."],
          ["<strong>antworten / gratulieren</strong>", "to answer / congratulate", "Er antwortet <strong>dem Lehrer</strong>."]
        ]
      }
    ],
    examples: [
      { de: "Ich wohne seit drei Monaten in Kairo.", en: "I have been living in Cairo for three months. (seit + Dat Pl. + -n + Präsens!)" },
      { de: "Nach der Arbeit fahre ich mit dem Zug zum Bahnhof.", en: "After work I take the train to the station." }
    ],
    tip: "With <code>seit</code>, German uses the <strong>present tense (Präsens)</strong> for actions that started in the past and are still happening now: <em>Ich lerne <strong>seit einem Jahr</strong> Deutsch</em> (NOT Perfekt!)."
  },

  {
    id: "gr-wechselpraepositionen",
    source: "grammar-research",
    cefr: "A1+",
    category: "Prepositions & Cases",
    dmaA1Gap: false,
    icon: "📍",
    label: "Wechselpräp.",
    title: "Wechselpräpositionen: Action (Wohin? Akk) vs. Position (Wo? Dat)",
    summary: "Nine two-way spatial prepositions (<code>in, an, auf, über, unter, vor, hinter, neben, zwischen</code>) take <strong>Akkusativ</strong> when describing directional movement toward a destination (<em>Wohin?</em>) and <strong>Dativ</strong> when describing a static location (<em>Wo?</em>).",
    sources: [
      { book: "A Grammatik", pages: "pp. 67–68, 121–128" },
      { book: "Grammatik aktiv", pages: "pp. 80–85" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 80–81" }
    ],
    tables: [
      {
        caption: "The 9 Two-Way Prepositions + Contractions",
        headers: ["Preposition", "Meaning", "Wohin? (Akkusativ)", "Wo? (Dativ)"],
        rows: [
          ["<strong>in</strong>", "in / into", "in den · <strong>ins</strong> (in+das) · in die", "<strong>im</strong> (in+dem) · in der · in den"],
          ["<strong>an</strong>", "at / on (vertical) / next to", "an den · <strong>ans</strong> (an+das) · an die", "<strong>am</strong> (an+dem) · an der"],
          ["<strong>auf</strong>", "on (horizontal) / onto", "auf den · <strong>aufs</strong> · auf die", "auf dem · auf der"],
          ["<strong>über / unter</strong>", "above, over / under", "über den Tisch · unter das Bett", "über dem Tisch · unter dem Bett"],
          ["<strong>vor / hinter</strong>", "in front of / behind", "vor das Haus · hinter den Stuhl", "vor dem Haus · hinter dem Stuhl"],
          ["<strong>neben / zwischen</strong>", "next to / between", "neben mich · zwischen die Stühle", "neben mir · zwischen den Stühlen"]
        ]
      },
      {
        caption: "Action vs. Position Verb Pairs",
        headers: ["Action (Wohin? → Akk, regular)", "Position (Wo? → Dat, irregular)", "Example Contrast"],
        rows: [
          ["<strong>stellen</strong> (put upright)", "<strong>stehen</strong> (stand)", "Ich <strong>stelle</strong> die Flasche <strong>auf den</strong> Tisch. → Sie <strong>steht auf dem</strong> Tisch."],
          ["<strong>legen</strong> (lay flat)", "<strong>liegen</strong> (lie)", "Ich <strong>lege</strong> das Buch <strong>ins</strong> Regal. → Es <strong>liegt im</strong> Regal."],
          ["<strong>setzen</strong> (sit down)", "<strong>sitzen</strong> (sit)", "Er <strong>setzt</strong> sich <strong>auf den</strong> Stuhl. → Er <strong>sitzt auf dem</strong> Stuhl."],
          ["<strong>hängen</strong> (hang up, reg.)", "<strong>hängen</strong> (be hanging, irreg.)", "Ich <strong>hänge</strong> das Bild <strong>an die</strong> Wand. → Es <strong>hängt an der</strong> Wand."]
        ]
      }
    ],
    examples: [
      { de: "Wir gehen heute Abend ins Kino. (Wohin? → Akk)", en: "We are going into the cinema tonight." },
      { de: "Wir sind gerade im Kino. (Wo? → Dat)", en: "We are in the cinema right now." },
      { de: "Der Schlüssel liegt neben der Lampe.", en: "The key is lying next to the lamp. (Wo? → die Lampe → der Lampe)" }
    ],
    tip: "Memory shortcut: <strong>A</strong>ction = <strong>A</strong>kkusativ (<em>Wohin?</em>). <strong>D</strong>a (there/static) = <strong>D</strong>ativ (<em>Wo?</em>). Notice the vowel shift in the verb pairs: action verbs have <code>e</code> (<em>stellen, legen, setzen</em>) while static position verbs have <code>i/e</code> (<em>stehen, liegen, sitzen</em>)."
  },

  {
    id: "gr-imperativ",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: false,
    icon: "📣",
    label: "Imperativ",
    title: "Imperativ (du, ihr, Sie + Irregular Stems)",
    summary: "The Imperativ gives commands, instructions, or polite requests. The verb stands in <strong>Position 1</strong>. Only the formal <strong>Sie</strong> form keeps the pronoun; <code>du</code> and <code>ihr</code> drop it.",
    sources: [
      { book: "A Grammatik", pages: "pp. 48–50" },
      { book: "Grammatik aktiv", pages: "pp. 22–23" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "p. 25" }
    ],
    tables: [
      {
        caption: "Imperativ Formation Across All 3 Forms",
        headers: ["Verb Type", "du (informal sg.)", "ihr (informal pl.)", "Sie (formal)"],
        rows: [
          ["<strong>Regular</strong> (machen)", "Mach(e)!", "Macht!", "Machen Sie!"],
          ["<strong>Stem -t/-d</strong> (arbeiten)", "Arbeit<strong>e</strong>! (mandatory <code>-e</code>)", "Arbeitet!", "Arbeiten Sie!"],
          ["<strong>Vowel e → i/ie</strong> (sprechen/lesen)", "<strong class='hl-change'>Sprich! / Lies!</strong> (keeps change)", "Sprecht! / Lest!", "Sprechen Sie! / Lesen Sie!"],
          ["<strong>Vowel a → ä</strong> (fahren/schlafen)", "<strong class='hl-change'>Fahr! / Schlaf!</strong> (NO Umlaut!)", "Fahrt! / Schlaft!", "Fahren Sie! / Schlafen Sie!"],
          ["<strong>Separable</strong> (aufmachen)", "Mach das Fenster <strong>auf</strong>!", "Macht ... <strong>auf</strong>!", "Machen Sie ... <strong>auf</strong>!"],
          ["<strong>Irregular: sein</strong>", "<strong class='hl-change'>Sei</strong> ruhig!", "<strong class='hl-change'>Seid</strong> ruhig!", "<strong class='hl-change'>Seien</strong> Sie ruhig!"]
        ]
      }
    ],
    examples: [
      { de: "Nimm bitte einen Regenschirm mit!", en: "Please take an umbrella with you! (nehmen → nimm)" },
      { de: "Fahren Sie an der Ampel links!", en: "Drive left at the traffic light! (formal Sie)" },
      { de: "Seid bitte pünktlich!", en: "Please be punctual! (ihr form of sein)" }
    ],
    tip: "Two golden rules for <code>du</code>-Imperativ: (1) <strong>e → i/ie</strong> verbs KEEP the vowel change (<em>Gib! Iss! Hilf! Lies!</em>). (2) <strong>a → ä</strong> verbs DROP the Umlaut (<em>Fahr! Schlaf!</em> — never <em>Fähr!</em>). Add <code>bitte</code> or <code>mal</code> to sound polite."
  },

  {
    id: "gr-perfekt-haben-sein",
    source: "grammar-research",
    cefr: "A1",
    category: "Verbs & Tenses",
    dmaA1Gap: false,
    icon: "🕰️",
    label: "Perfekt",
    title: "Perfekt: haben vs. sein & Partizip II Rules",
    summary: "The <strong>Perfekt</strong> is the standard spoken past tense for action verbs. It forms a sentence bracket: conjugated <code>haben</code> or <code>sein</code> in <strong>Position 2</strong> + <strong>Partizip II</strong> at the very end.",
    sources: [
      { book: "A Grammatik", pages: "pp. 24–33" },
      { book: "Grammatik aktiv", pages: "pp. 60–65" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 12–15" }
    ],
    tables: [
      {
        caption: "Auxiliary Choice: haben (~85%) vs. sein (~15%)",
        headers: ["Auxiliary", "When to Use", "Examples"],
        rows: [
          ["<strong>haben</strong>", "All verbs with an Akkusativ object, reflexive verbs, and static/non-movement verbs", "Ich <strong>habe</strong> ein Buch <strong>gelesen</strong>. · Er <strong>hat</strong> lange <strong>geschlafen</strong>."],
          ["<strong>sein</strong>", "1. Movement from A to B (no Akk obj.)<br>2. Change of state<br>3. <em>sein, bleiben, passieren</em>", "Wir <strong>sind</strong> nach Rom <strong>geflogen</strong>. · Sie <strong>ist</strong> früh <strong>aufgestanden</strong>. · Ich <strong>bin</strong> zu Hause <strong>geblieben</strong>."]
        ]
      },
      {
        caption: "How to Build Partizip II",
        headers: ["Verb Category", "Formula", "Examples"],
        rows: [
          ["<strong>Regular (weak)</strong>", "<code>ge-</code> + stem + <code>-t</code> (or <code>-et</code>)", "machen → <strong>gemacht</strong> · arbeiten → <strong>gearbeitet</strong>"],
          ["<strong>Irregular (strong)</strong>", "<code>ge-</code> + changed stem + <code>-en</code>", "trinken → <strong>getrunken</strong> · fahren → <strong>gefahren</strong>"],
          ["<strong>Separable prefix</strong>", "prefix + <code>-ge-</code> + stem + <code>-t/-en</code>", "einkaufen → <strong>eingekauft</strong> · aufstehen → <strong>aufgestanden</strong>"],
          ["<strong>Inseparable prefix</strong>", "NO <code>ge-</code>!", "besuchen → <strong>besucht</strong> · verstehen → <strong>verstanden</strong>"],
          ["<strong>Ending in -ieren</strong>", "NO <code>ge-</code>! Always ends in <code>-t</code>", "studieren → <strong>studiert</strong> · telefonieren → <strong>telefoniert</strong>"]
        ]
      }
    ],
    examples: [
      { de: "Am Samstag bin ich um 7 Uhr aufgewacht und in den Park gelaufen.", en: "On Saturday I woke up at 7 o'clock and ran into the park." },
      { de: "Hast du schon das Hotel reserviert?", en: "Have you already reserved the hotel? (-ieren → no ge-)" },
      { de: "Wir haben gestern Abend im Restaurant gegessen.", en: "We ate at the restaurant last night." }
    ],
    tip: "Never add <code>ge-</code> to two verb groups: (1) verbs with inseparable prefixes (<em>be-, ver-, er-...</em>) and (2) verbs ending in <code>-ieren</code> (<em>fotografiert, repariert, studiert</em>)."
  },

  {
    id: "gr-conjunctions-weil",
    source: "grammar-research",
    cefr: "A1+",
    category: "Sentence Structure",
    dmaA1Gap: false,
    icon: "🔗",
    label: "Conjunctions",
    title: "Conjunctions: Position 0 (ADUSO) + weil (A2 Preview)",
    summary: "Coordinating conjunctions (<strong>ADUSO</strong>: <code>aber, denn, und, sondern, oder</code>) sit in <strong>Position 0</strong> and do NOT change the word order of the second clause. Subordinating conjunctions like <strong>weil</strong> (<em>because</em>) kick the conjugated verb to the <strong>very end</strong>.",
    sources: [
      { book: "A Grammatik", pages: "pp. 149–150, 153–154" },
      { book: "Grammatik aktiv", pages: "pp. 98–101" },
      { book: "Deutsche Grammatik Einfach Kompakt", pages: "pp. 86–89" }
    ],
    tables: [
      {
        caption: "Position-0 Conjunctions (ADUSO — Normal Word Order: Verb in Pos. 2)",
        headers: ["Conjunction", "Meaning", "Comma?", "Example"],
        rows: [
          ["<strong>und</strong>", "and", "Optional", "Ich lerne Deutsch <strong>und</strong> meine Frau lernt Spanisch."],
          ["<strong>oder</strong>", "or", "Optional", "Trinkst du Tee <strong>oder</strong> möchtest du Kaffee?"],
          ["<strong>aber</strong>", "but / however", "Yes", "Das Zimmer ist klein<strong>, aber</strong> es ist sehr hell."],
          ["<strong>denn</strong>", "because (main clause)", "Yes", "Ich bleibe zu Hause<strong>, denn</strong> ich bin krank."],
          ["<strong>sondern</strong>", "but rather (after negation!)", "Yes", "Ich komme nicht aus Berlin<strong>, sondern</strong> aus Kairo."]
        ]
      },
      {
        caption: "Contrast: denn (Pos. 0) vs. weil (Nebensatz — Verb at End!)",
        headers: ["Connector", "Clause Type", "Verb Position", "Example"],
        rows: [
          ["<strong>denn</strong> (A1)", "Main clause (Hauptsatz)", "Position 2", "Ich lerne Deutsch, <strong>denn</strong> ich <strong class='hl-change'>möchte</strong> in Berlin arbeiten."],
          ["<strong>weil</strong> (A1+ / A2)", "Subordinate clause (Nebensatz)", "<strong>Very end!</strong>", "Ich lerne Deutsch, <strong>weil</strong> ich in Berlin arbeiten <strong class='hl-change'>möchte</strong>."]
        ]
      }
    ],
    examples: [
      { de: "Er kauft kein Auto, sondern ein Fahrrad.", en: "He is not buying a car, but rather a bicycle. (sondern after negation)" },
      { de: "Wir gehen nicht spazieren, weil es stark regnet.", en: "We are not going for a walk because it is raining heavily." },
      { de: "Ich bin müde, denn ich habe schlecht geschlafen.", en: "I am tired because I slept badly." }
    ],
    tip: "Use <code>sondern</code> ONLY when correcting a direct negation (<em>nicht A, sondern B</em>). For a contrast without direct correction, use <code>aber</code> (<em>Er ist nicht reich, aber er ist glücklich</em>)."
  },

  {
    id: "gr-time-date-expressions",
    source: "grammar-research",
    cefr: "A1",
    category: "Prepositions & Cases",
    dmaA1Gap: false,
    icon: "📅",
    label: "Time & Dates",
    title: "Time, Clock & Date Expressions (um · am · im · Ordinal Numbers)",
    summary: "Temporal prepositions follow a clean zoom-level rule: <strong>um</strong> for exact clock times, <strong>am</strong> for days & times of day, and <strong>im</strong> for months & seasons. Ordinal numbers for dates add <code>-te</code> (1–19) or <code>-ste</code> (20+) plus <code>-n</code> after <em>am</em>.",
    sources: [
      { book: "A Grammatik", pages: "pp. 114–116, 128" },
      { book: "Grammatik aktiv", pages: "pp. 74–75" },
      { book: "Deutsch Grammatik (Hosny)", pages: "pp. 63–66" }
    ],
    tables: [
      {
        caption: "Temporal Prepositions by Time Scale",
        headers: ["Prep.", "Used With", "Examples"],
        rows: [
          ["<strong>um</strong>", "Exact clock times", "<strong>um</strong> 8 Uhr · <strong>um</strong> halb zehn · <strong>um</strong> Mitternacht"],
          ["<strong>am</strong> (an+dem)", "Days of week, dates, weekend, parts of day*", "<strong>am</strong> Montag · <strong>am</strong> 3. Mai · <strong>am</strong> Wochenende · <strong>am</strong> Morgen"],
          ["<strong>in der</strong>", "*Exception for night!", "<strong>in der</strong> Nacht"],
          ["<strong>im</strong> (in+dem)", "Months, seasons", "<strong>im</strong> Januar · <strong>im</strong> Sommer · <strong>im</strong> Herbst"],
          ["<strong>∅ (no prep.)</strong>", "Standalone years (or <em>im Jahr ...</em>)", "Ich bin <strong>1997</strong> geboren. (NOT <em>in 1997</em>!)"],
          ["<strong>von ... bis</strong>", "Time ranges", "<strong>von</strong> 9 <strong>bis</strong> 17 Uhr · <strong>von</strong> Montag <strong>bis</strong> Freitag"],
          ["<strong>vor / nach / ab</strong>", "Before / after (Dat) · starting from", "<strong>vor dem</strong> Essen · <strong>nach der</strong> Arbeit · <strong>ab</strong> morgen"]
        ]
      },
      {
        caption: "Ordinal Numbers & Dates (Heute ist der ... vs. Am ...)",
        headers: ["Number", "Heute ist der ... (Nom: -e)", "Am ... (Dat: -en)", "Irregular Watch-Out"],
        rows: [
          ["1.", "der <strong>erste</strong>", "am <strong>ersten</strong>", "<em>erst-</em> (not <em>einst-</em>)"],
          ["3.", "der <strong>dritte</strong>", "am <strong>dritten</strong>", "<em>dritt-</em> (not <em>dreit-</em>)"],
          ["7.", "der <strong>siebte</strong>", "am <strong>siebten</strong>", "<em>siebt-</em> (shortened)"],
          ["8.", "der <strong>achte</strong>", "am <strong>achten</strong>", "Single <em>t</em> (not <em>achtte</em>)"],
          ["20.–31.", "der zwanzig<strong>ste</strong>", "am zwanzig<strong>sten</strong>", "Add <code>-st-</code> from 20 upward"]
        ]
      }
    ],
    examples: [
      { de: "Der Kurs beginnt am Montag um 18:30 Uhr (halb sieben).", en: "The course starts on Monday at 6:30 PM." },
      { de: "Wann hast du Geburtstag? – Am achten Oktober.", en: "When is your birthday? – On the eighth of October." },
      { de: "Im Winter fliege ich gern nach Ägypten.", en: "In winter I like flying to Egypt." }
    ],
    tip: "Watch German half-hours: <strong>halb acht</strong> means <strong>7:30</strong> (halfway <em>toward</em> eight), NOT 8:30! And never say <em>in 2026</em>—in German just say <strong>2026</strong> or <strong>im Jahr 2026</strong>."
  }
];

// =============================================================================
// Curated Grammar Research Practice Bank — 58 Verified Questions (3–4 per topic)
// =============================================================================
window.GRAMMAR_RESEARCH_EXAM_BANK = [
  // --- 1. gr-praeteritum-sein-haben (4 questions, Gap) ---
  {
    id: "gr-q1",
    topicId: "gr-praeteritum-sein-haben",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "Gestern ___ ich keine Zeit für das Meeting.",
    en: "Yesterday I had no time for the meeting.",
    options: ["bin", "hatte", "war", "habe"],
    answer: 1,
    explain: "Past tense of 'haben' for 'ich' is 'hatte' (Präteritum)."
  },
  {
    id: "gr-q2",
    topicId: "gr-praeteritum-sein-haben",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "___ ihr am Wochenende in Alexandria?",
    en: "Were you (all) in Alexandria on the weekend?",
    options: ["Wart", "Waren", "Seid", "Hattet"],
    answer: 0,
    explain: "Präteritum of 'sein' for 'ihr' is 'wart'."
  },
  {
    id: "gr-q3",
    topicId: "gr-praeteritum-sein-haben",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "Franz ___ letzte Woche krank und blieb im Bett.",
    en: "Franz was sick last week and stayed in bed.",
    options: ["wart", "hatte", "ist", "war"],
    answer: 3,
    explain: "Präteritum of 'sein' for 'er/sie/es' is 'war' (same as 'ich', no -t ending)."
  },
  {
    id: "gr-q4",
    topicId: "gr-praeteritum-sein-haben",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "___ du früher einen Hund?",
    en: "Did you used to have a dog?",
    options: ["Hatte", "Hast", "Hattest", "Hatten"],
    answer: 2,
    explain: "Präteritum of 'haben' for 'du' takes -st: 'hattest'."
  },

  // --- 2. gr-akkusativ-prepositions (4 questions, Gap) ---
  {
    id: "gr-q5",
    topicId: "gr-akkusativ-prepositions",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Prepositions & Cases",
    q: "Das Geschenk ist für ___ Bruder.",
    en: "The gift is for my brother. (der Bruder)",
    options: ["meinem", "meinen", "mein", "meiner"],
    answer: 1,
    explain: "'für' always takes Akkusativ; masculine 'mein' becomes 'meinen'."
  },
  {
    id: "gr-q6",
    topicId: "gr-akkusativ-prepositions",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Prepositions & Cases",
    q: "Wir gehen jeden Abend durch ___ Park.",
    en: "We walk through the park every evening. (der Park)",
    options: ["den", "dem", "der", "das"],
    answer: 0,
    explain: "'durch' is a pure Akkusativ preposition (FUDGO): 'der Park' → 'den Park'."
  },
  {
    id: "gr-q7",
    topicId: "gr-akkusativ-prepositions",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Prepositions & Cases",
    q: "Er geht nie ohne ___ Schlüssel aus dem Haus.",
    en: "He never leaves the house without his key. (der Schlüssel)",
    options: ["seinem", "sein", "seiner", "seinen"],
    answer: 3,
    explain: "'ohne' always takes Akkusativ; masculine 'sein' becomes 'seinen'."
  },
  {
    id: "gr-q8",
    topicId: "gr-akkusativ-prepositions",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Prepositions & Cases",
    q: "Der Bus fährt nur bis ___ Bahnhof.",
    en: "The bus only goes as far as the train station. (der Bahnhof)",
    options: ["den", "zu den", "zum", "für den"],
    answer: 2,
    explain: "When 'bis' is followed by a noun with an article, it pairs with 'zu' (Dativ): 'bis zum Bahnhof'."
  },

  // --- 3. gr-genus-plural (4 questions, Gap) ---
  {
    id: "gr-q9",
    topicId: "gr-genus-plural",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Welcher Artikel passt? ___ Gesundheit ist sehr wichtig.",
    en: "Which article fits? Health is very important.",
    options: ["Der", "Die", "Das", "Den"],
    answer: 1,
    explain: "Nouns ending in '-heit' (and -keit, -ung, -schaft, -tät, -ion) are always feminine: 'die Gesundheit'."
  },
  {
    id: "gr-q10",
    topicId: "gr-genus-plural",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "___ Mädchen spielt gern Klavier.",
    en: "The girl likes playing the piano.",
    options: ["Das", "Die", "Der", "Den"],
    answer: 0,
    explain: "All diminutive nouns ending in '-chen' or '-lein' are always neuter ('das'), overriding biological gender."
  },
  {
    id: "gr-q11",
    topicId: "gr-genus-plural",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Im Deutschkurs sind sechs ___ aus verschiedenen Ländern.",
    en: "In the German course there are six female students from different countries. (die Studentin)",
    options: ["Studentinen", "Studentins", "Studentinne", "Studentinnen"],
    answer: 3,
    explain: "Feminine nouns ending in '-in' always form the plural by doubling the 'n': '-innen'."
  },
  {
    id: "gr-q12",
    topicId: "gr-genus-plural",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Wie heißt der Plural von 'das Buch'?",
    en: "What is the plural of 'das Buch' (the book)?",
    options: ["die Buche", "die Buchs", "die Bücher", "die Buchen"],
    answer: 2,
    explain: "Many short neuter nouns take '-er' + Umlaut in plural: 'das Buch' → 'die Bücher'."
  },

  // --- 4. gr-nullartikel-komposita (4 questions, Gap) ---
  {
    id: "gr-q13",
    topicId: "gr-nullartikel-komposita",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Mein Bruder ist ___ Ingenieur bei einer Softwarefirma.",
    en: "My brother is an engineer at a software company.",
    options: ["ein", "— (kein Artikel)", "der", "einen"],
    answer: 1,
    explain: "Professions after 'sein' or 'arbeiten als' take Nullartikel (no article) unless an adjective is added."
  },
  {
    id: "gr-q14",
    topicId: "gr-nullartikel-komposita",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Welchen Artikel hat das Kompositum '___ Kinderarzt'? (die Kinder + der Arzt)",
    en: "Which article does the compound noun 'Kinderarzt' (pediatrician) take?",
    options: ["der", "die", "das", "den"],
    answer: 0,
    explain: "In German compound nouns (Komposita), the LAST noun ('der Arzt') always determines the gender."
  },
  {
    id: "gr-q15",
    topicId: "gr-nullartikel-komposita",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Ich trinke meinen Kaffee immer ohne ___ Milch.",
    en: "I always drink my coffee without milk.",
    options: ["eine", "der", "— (kein Artikel)", "einen"],
    answer: 2,
    explain: "Uncountable drinks and substances in general statements use the Nullartikel (no article)."
  },
  {
    id: "gr-q16",
    topicId: "gr-nullartikel-komposita",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Articles & Nouns",
    q: "Welchen Artikel hat '___ Kaffeetasse'? (der Kaffee + die Tasse)",
    en: "Which article does 'Kaffeetasse' (coffee cup) take?",
    options: ["der", "das", "den", "die"],
    answer: 3,
    explain: "The final word is 'die Tasse' (feminine), so the compound is 'die Kaffeetasse'."
  },

  // --- 5. gr-negation-deep-dive (4 questions, Gap) ---
  {
    id: "gr-q17",
    topicId: "gr-negation-deep-dive",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Ich habe heute ___ Zeit für Sport.",
    en: "I have no time for sports today. (die Zeit)",
    options: ["nicht", "keine", "kein", "nie"],
    answer: 1,
    explain: "Nouns without an article ('Zeit haben') are negated with 'kein-'; 'die Zeit' is feminine → 'keine Zeit'."
  },
  {
    id: "gr-q18",
    topicId: "gr-negation-deep-dive",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Wo steht 'nicht' richtig? (I cannot come today.)",
    en: "Where does 'nicht' go correctly?",
    options: [
      "Ich kann heute nicht kommen.",
      "Ich kann nicht heute kommen.",
      "Ich nicht kann heute kommen.",
      "Ich kann heute kommen nicht."
    ],
    answer: 0,
    explain: "In a sentence bracket with a modal verb, sentence-negating 'nicht' stands directly before the final infinitive."
  },
  {
    id: "gr-q19",
    topicId: "gr-negation-deep-dive",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Kommst du heute nicht zur Party? – ___, ich komme um 20 Uhr!",
    en: "Aren't you coming to the party today? – Yes I am, I'm coming at 8 PM!",
    options: ["Ja", "Nein", "Doch", "Nicht"],
    answer: 2,
    explain: "To contradict a negative question positively, always use 'Doch!' instead of 'Ja'."
  },
  {
    id: "gr-q20",
    topicId: "gr-negation-deep-dive",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Das ist ___ mein Handy, das ist Saras Handy.",
    en: "That is not my phone, that is Sara's phone.",
    options: ["kein", "keine", "nie", "nicht"],
    answer: 3,
    explain: "Nouns with a possessive ('mein Handy') or definite article are negated with 'nicht', never 'kein'."
  },

  // --- 6. gr-es-tekamolo (4 questions, Gap) ---
  {
    id: "gr-q21",
    topicId: "gr-es-tekamolo",
    cefr: "A1+",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "In meiner Straße gibt es ___ großen Supermarkt.",
    en: "In my street there is a big supermarket. (der Supermarkt)",
    options: ["ein", "einen", "einem", "einer"],
    answer: 1,
    explain: "'es gibt' ALWAYS requires the Akkusativ case: masculine 'ein' → 'einen'."
  },
  {
    id: "gr-q22",
    topicId: "gr-es-tekamolo",
    cefr: "A1+",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Welcher Satz folgt der neutralen TeKaMoLo-Reihenfolge?",
    en: "Which sentence follows neutral TeKaMoLo word order? (Time → Manner → Place)",
    options: [
      "Ich fahre morgen mit dem Zug nach München.",
      "Ich fahre nach München morgen mit dem Zug.",
      "Ich fahre mit dem Zug nach München morgen.",
      "Ich morgen fahre mit dem Zug nach München."
    ],
    answer: 0,
    explain: "TeKaMoLo puts Temporal ('morgen') before Modal ('mit dem Zug') before Lokal ('nach München')."
  },
  {
    id: "gr-q23",
    topicId: "gr-es-tekamolo",
    cefr: "A1+",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Wie geht ___ dir heute?",
    en: "How are you doing today?",
    options: ["er", "sie", "es", "man"],
    answer: 2,
    explain: "The fixed expression for well-being uses impersonal 'es' + Dativ: 'Wie geht es dir?'."
  },
  {
    id: "gr-q24",
    topicId: "gr-es-tekamolo",
    cefr: "A1+",
    dmaA1Gap: true,
    category: "Sentence Structure",
    q: "Am Montag ___ wir einen wichtigen Termin.",
    en: "On Monday we have an important appointment.",
    options: ["wir haben", "hat", "habt", "haben"],
    answer: 3,
    explain: "When a time phrase ('Am Montag') takes Position 1, the conjugated verb MUST stay in Position 2 (inversion)."
  },

  // --- 7. gr-irregular-vowel-verbs (4 questions, Gap) ---
  {
    id: "gr-q25",
    topicId: "gr-irregular-vowel-verbs",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "Er ___ jeden Morgen die U-Bahn zur Arbeit.",
    en: "He takes the subway to work every morning. (nehmen)",
    options: ["nehmt", "nimmt", "nimmst", "nehme"],
    answer: 1,
    explain: "'nehmen' changes e → i and doubles the 'm' in du/er/sie/es: 'er nimmt'."
  },
  {
    id: "gr-q26",
    topicId: "gr-irregular-vowel-verbs",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "___ du gern deutsche Bücher?",
    en: "Do you like reading German books? (lesen)",
    options: ["Liest", "Lest", "Lesst", "Liesst"],
    answer: 0,
    explain: "'lesen' has an e → ie vowel change and drops the extra -s- in 'du': 'du liest'."
  },
  {
    id: "gr-q27",
    topicId: "gr-irregular-vowel-verbs",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "Wir ___ sehr gut Englisch, aber er ___ auch Französisch.",
    en: "We speak English very well, and he also speaks French. (sprechen)",
    options: ["spricht / sprechen", "sprecht / spricht", "sprechen / spricht", "sprechen / sprecht"],
    answer: 2,
    explain: "Vowel change NEVER happens in 'wir' ('wir sprechen'), only in du/er/sie/es ('er spricht')."
  },
  {
    id: "gr-q28",
    topicId: "gr-irregular-vowel-verbs",
    cefr: "A1",
    dmaA1Gap: true,
    category: "Verbs & Tenses",
    q: "Am Wochenende bin ich zu Hause ___.",
    en: "On the weekend I stayed at home. (bleiben)",
    options: ["gebleibt", "gebliebt", "bleiben", "geblieben"],
    answer: 3,
    explain: "'bleiben' is a strong verb with ei → ie change in Partizip II and uses 'sein': 'ist geblieben'."
  },

  // --- 8. gr-articles-cases-master (3 questions, Core) ---
  {
    id: "gr-q29",
    topicId: "gr-articles-cases-master",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "Ich kaufe heute ___ neuen Laptop.",
    en: "Today I am buying a new laptop. (der Laptop)",
    options: ["ein", "einen", "einem", "einer"],
    answer: 1,
    explain: "'kaufen' takes a direct object (Akkusativ); masculine 'ein' → 'einen'."
  },
  {
    id: "gr-q30",
    topicId: "gr-articles-cases-master",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "___ Mantel gefällt dir besser – der schwarze oder der graue?",
    en: "Which coat do you like better? (der Mantel, Nominativ)",
    options: ["Welcher", "Welchen", "Welchem", "Welches"],
    answer: 0,
    explain: "With 'gefallen', the thing liked is the Nominativ subject: masculine 'welcher Mantel'."
  },
  {
    id: "gr-q31",
    topicId: "gr-articles-cases-master",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "Die Lehrerin erklärt den ___ die Grammatik.",
    en: "The teacher explains the grammar to the children. (die Kinder, Dativ Plural)",
    options: ["Kinder", "Kinders", "Kindern", "Kinde"],
    answer: 2,
    explain: "Dativ Plural adds '-n' to the noun ('die Kinder' → 'den Kindern')."
  },

  // --- 9. gr-personal-possessive-pronouns (3 questions, Core) ---
  {
    id: "gr-q32",
    topicId: "gr-personal-possessive-pronouns",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "Kennst du den Film? – Ja, ich finde ___ sehr spannend.",
    en: "Do you know the film? – Yes, I find it very exciting. (der Film)",
    options: ["er", "ihm", "es", "ihn"],
    answer: 3,
    explain: "'der Film' is masculine, and 'finden' takes Akkusativ → 'ihn'."
  },
  {
    id: "gr-q33",
    topicId: "gr-personal-possessive-pronouns",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "Kinder, wo ist ___ Mutter?",
    en: "Children, where is your mother? (ihr → euer- + die Mutter)",
    options: ["eure", "euer", "euere", "euren"],
    answer: 0,
    explain: "'euer' drops its second 'e' before an ending: feminine Nominativ → 'eure Mutter'."
  },
  {
    id: "gr-q34",
    topicId: "gr-personal-possessive-pronouns",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Articles & Nouns",
    q: "Frau Weber, ich danke ___ für Ihre schnelle Antwort!",
    en: "Ms. Weber, I thank you (formal) for your quick reply!",
    options: ["Sie", "Ihnen", "ihr", "dir"],
    answer: 1,
    explain: "'danken' requires Dativ; the formal Dativ pronoun is capitalized 'Ihnen'."
  },

  // --- 10. gr-modal-verbs-bracket (3 questions, Core) ---
  {
    id: "gr-q35",
    topicId: "gr-modal-verbs-bracket",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Hier ist ein Krankenhaus. Man ___ hier nicht parken!",
    en: "Here is a hospital. You must not park here!",
    options: ["muss", "will", "darf", "kann"],
    answer: 2,
    explain: "Prohibition ('must not / is not allowed to') is expressed with 'nicht dürfen': 'man darf nicht parken'."
  },
  {
    id: "gr-q36",
    topicId: "gr-modal-verbs-bracket",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Ich ___ am Samstag meine Freunde besuchen.",
    en: "I want to visit my friends on Saturday. (wollen)",
    options: ["will", "wille", "wollt", "willst"],
    answer: 0,
    explain: "Modal verbs have no '-e' ending for 'ich': 'ich will' (same as 'er/sie/es will')."
  },
  {
    id: "gr-q37",
    topicId: "gr-modal-verbs-bracket",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Wähle den richtigen Satz (Satzklammer):",
    en: "Choose the correct sentence (I have to get up early tomorrow).",
    options: [
      "Ich muss aufstehen morgen früh.",
      "Ich morgen früh muss aufstehen.",
      "Ich muss morgen früh aufstehen.",
      "Ich aufstehen muss morgen früh."
    ],
    answer: 2,
    explain: "The conjugated modal stays in Position 2 and the infinitive ('aufstehen') goes to the very end."
  },

  // --- 11. gr-separable-inseparable-verbs (3 questions, Core) ---
  {
    id: "gr-q38",
    topicId: "gr-separable-inseparable-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Der Zug ___ um 14:20 Uhr in Berlin ___.",
    en: "The train arrives in Berlin at 14:20. (ankommen)",
    options: ["an / kommt", "kommt / an", "ankommt / —", "kommt / ein"],
    answer: 1,
    explain: "'ankommen' is separable: 'kommt' sits in Position 2 and 'an' goes to the end."
  },
  {
    id: "gr-q39",
    topicId: "gr-separable-inseparable-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Ich habe den Text leider nicht ___.",
    en: "Unfortunately I did not understand the text. (verstehen)",
    options: ["geverstanden", "vergestanden", "versteht", "verstanden"],
    answer: 3,
    explain: "'ver-' is an inseparable prefix, so Partizip II takes NO 'ge-': 'verstanden'."
  },
  {
    id: "gr-q40",
    topicId: "gr-separable-inseparable-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Wir haben gestern im Supermarkt ___.",
    en: "Yesterday we shopped at the supermarket. (einkaufen)",
    options: ["eingekauft", "geeinkauft", "einkauft", "gekauft ein"],
    answer: 0,
    explain: "Separable verbs insert '-ge-' between the prefix and stem in Partizip II: 'ein + ge + kauft'."
  },

  // --- 12. gr-dativ-prepositions-verbs (3 questions, Core) ---
  {
    id: "gr-q41",
    topicId: "gr-dativ-prepositions-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Ich fahre jeden Tag mit ___ U-Bahn zur Arbeit.",
    en: "I take the subway to work every day. (die U-Bahn)",
    options: ["die", "dem", "der", "den"],
    answer: 2,
    explain: "'mit' always takes Dativ; feminine 'die' changes to 'der' ('mit der U-Bahn')."
  },
  {
    id: "gr-q42",
    topicId: "gr-dativ-prepositions-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Ich lerne ___ einem Jahr Deutsch.",
    en: "I have been learning German for one year.",
    options: ["vor", "seit", "nach", "ab"],
    answer: 1,
    explain: "'seit' (+ Dativ) is used with Präsens for an ongoing duration that started in the past."
  },
  {
    id: "gr-q43",
    topicId: "gr-dativ-prepositions-verbs",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Schmeckt ___ der ägyptische Kaffee?",
    en: "Do you (informal sg.) like the taste of the Egyptian coffee?",
    options: ["dich", "du", "dein", "dir"],
    answer: 3,
    explain: "'schmecken' is a Dativ verb; 'du' in Dativ is 'dir'."
  },

  // --- 13. gr-wechselpraepositionen (3 questions, Core) ---
  {
    id: "gr-q44",
    topicId: "gr-wechselpraepositionen",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Ich stelle die Wasserflasche auf ___ Tisch.",
    en: "I put the water bottle onto the table. (Wohin? der Tisch)",
    options: ["den", "dem", "der", "das"],
    answer: 0,
    explain: "'stellen' expresses directional movement (Wohin?) → Akkusativ: 'auf den Tisch'."
  },
  {
    id: "gr-q45",
    topicId: "gr-wechselpraepositionen",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Die Wasserflasche steht jetzt auf ___ Tisch.",
    en: "The water bottle is now standing on the table. (Wo? der Tisch)",
    options: ["den", "dem", "der", "das"],
    answer: 1,
    explain: "'stehen' expresses a static position (Wo?) → Dativ: 'auf dem Tisch'."
  },
  {
    id: "gr-q46",
    topicId: "gr-wechselpraepositionen",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Das Bild hängt an ___ Wand.",
    en: "The picture is hanging on the wall. (Wo? die Wand)",
    options: ["die", "dem", "den", "der"],
    answer: 3,
    explain: "Static position (Wo?) takes Dativ; feminine 'die Wand' becomes 'der Wand'."
  },

  // --- 14. gr-imperativ (3 questions, Core) ---
  {
    id: "gr-q47",
    topicId: "gr-imperativ",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "___ bitte etwas langsamer, ich verstehe dich nicht! (du, sprechen)",
    en: "Please speak a bit more slowly, I don't understand you!",
    options: ["Sprech", "Sprich", "Sprichst", "Spreche"],
    answer: 1,
    explain: "Verbs with e → i keep the vowel change in the du-Imperativ: 'Sprich!'."
  },
  {
    id: "gr-q48",
    topicId: "gr-imperativ",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "___ vorsichtig! Die Straße ist nass. (du, fahren)",
    en: "Drive carefully! The road is wet.",
    options: ["Fahr", "Fähr", "Fährst", "Fahrt"],
    answer: 0,
    explain: "Verbs with a → ä DROP the Umlaut in the du-Imperativ: 'Fahr!' (never 'Fähr!')."
  },
  {
    id: "gr-q49",
    topicId: "gr-imperativ",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Kinder, ___ bitte leise! (ihr, sein)",
    en: "Children, please be quiet!",
    options: ["sei", "seien", "seid", "sind"],
    answer: 2,
    explain: "The irregular ihr-Imperativ of 'sein' is 'seid'."
  },

  // --- 15. gr-perfekt-haben-sein (3 questions, Core) ---
  {
    id: "gr-q50",
    topicId: "gr-perfekt-haben-sein",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Letzten Sommer ___ wir nach Deutschland geflogen.",
    en: "Last summer we flew to Germany.",
    options: ["haben", "hatten", "waren", "sind"],
    answer: 3,
    explain: "'fliegen' expresses movement from A to B, so it uses 'sein' in Perfekt: 'wir sind geflogen'."
  },
  {
    id: "gr-q51",
    topicId: "gr-perfekt-haben-sein",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Er hat fünf Jahre in Assiut ___.",
    en: "He studied in Assiut for five years. (studieren)",
    options: ["studiert", "gestudiert", "studieren", "studierte"],
    answer: 0,
    explain: "Verbs ending in '-ieren' NEVER take 'ge-' in Partizip II: 'studiert'."
  },
  {
    id: "gr-q52",
    topicId: "gr-perfekt-haben-sein",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Verbs & Tenses",
    q: "Wann ___ du heute Morgen aufgestanden?",
    en: "When did you get up this morning? (aufstehen)",
    options: ["hast", "bist", "warst", "hattest"],
    answer: 1,
    explain: "'aufstehen' is a change of state/position and always uses 'sein' in Perfekt: 'bist aufgestanden'."
  },

  // --- 16. gr-conjunctions-weil (3 questions, Core) ---
  {
    id: "gr-q53",
    topicId: "gr-conjunctions-weil",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Sentence Structure",
    q: "Ich wohne nicht in Berlin, ___ in Kairo.",
    en: "I don't live in Berlin, but rather in Cairo.",
    options: ["aber", "denn", "sondern", "oder"],
    answer: 2,
    explain: "Use 'sondern' after a direct negation to introduce the contrasting correction."
  },
  {
    id: "gr-q54",
    topicId: "gr-conjunctions-weil",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Sentence Structure",
    q: "Ich bleibe heute zu Hause, denn ich ___ müde.",
    en: "I am staying home today because I am tired.",
    options: ["bin", "sei", "warst", "bist"],
    answer: 0,
    explain: "'denn' is a Position-0 conjunction, so the verb stays in Position 2: 'denn ich bin müde'."
  },
  {
    id: "gr-q55",
    topicId: "gr-conjunctions-weil",
    cefr: "A1+",
    dmaA1Gap: false,
    category: "Sentence Structure",
    q: "Welcher Satz mit 'weil' hat die richtige Wortstellung?",
    en: "Which sentence with 'weil' has the correct word order?",
    options: [
      "Ich lerne Deutsch, weil ich will in Berlin arbeiten.",
      "Ich lerne Deutsch, weil will ich in Berlin arbeiten.",
      "Ich lerne Deutsch, weil ich arbeite in Berlin will.",
      "Ich lerne Deutsch, weil ich in Berlin arbeiten will."
    ],
    answer: 3,
    explain: "'weil' starts a subordinate clause (Nebensatz), kicking the conjugated verb ('will') to the very end."
  },

  // --- 17. gr-time-date-expressions (3 questions, Core) ---
  {
    id: "gr-q56",
    topicId: "gr-time-date-expressions",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Mein Termin ist ___ Dienstag ___ 10 Uhr.",
    en: "My appointment is on Tuesday at 10 o'clock.",
    options: ["im / am", "am / um", "um / am", "am / im"],
    answer: 1,
    explain: "Days of the week use 'am' ('am Dienstag') and exact clock times use 'um' ('um 10 Uhr')."
  },
  {
    id: "gr-q57",
    topicId: "gr-time-date-expressions",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Wann hast du Geburtstag? – Am ___ Mai. (3.)",
    en: "When is your birthday? – On the third of May.",
    options: ["dritten", "dreiten", "dritte", "drittsten"],
    answer: 0,
    explain: "The ordinal for 3 is irregular ('dritt-'), and after 'am' (Dativ) it takes '-en': 'am dritten Mai'."
  },
  {
    id: "gr-q58",
    topicId: "gr-time-date-expressions",
    cefr: "A1",
    dmaA1Gap: false,
    category: "Prepositions & Cases",
    q: "Wie spät ist es bei 'halb neun'?",
    en: "What time is 'halb neun'?",
    options: ["9:30", "8:15", "8:30", "9:15"],
    answer: 2,
    explain: "In German, 'halb neun' means halfway to nine = 8:30."
  }
];
