window.SPEKTRUM_A1_CHAPTERS = window.SPEKTRUM_A1_CHAPTERS || [];

window.SPEKTRUM_A1_CHAPTERS.push(
  // =========================================================================
  // KAPITEL 1: HALLO UND GUTEN TAG!
  // =========================================================================
  {
    id: "spektrum-1",
    num: 1,
    source: "spektrum",
    code: "Kapitel 1",
    title: "Hallo und guten Tag!",
    subtitle: "Greetings (D-A-CH), Introductions, Countries, Languages & Hobbies",
    color: "#0284c7",
    icon: "👋",
    bookPages: "9–26",
    summary: "Greet and say goodbye across Germany, Austria, and Switzerland, introduce yourself, and talk about countries, languages, and hobbies. Covers present-tense verb conjugation (regular + heißen, tanzen, sprechen, sein), Nominativ pronouns, and basic V2/V1 word order.",
    nouns: [
      { art: "der", sg: "Name", pl: "die Namen", akk: "den Namen", dat: "dem Namen", en: "name", cat: "Person & Vorstellung", ex: "Mein Name ist Maria Martinez.", extra: false },
      { art: "die", sg: "Person", pl: "die Personen", akk: "die Person", dat: "der Person", en: "person", cat: "Person & Vorstellung", ex: "Schreiben Sie einen Text über eine Person im Kurs.", extra: false },
      { art: "der", sg: "Herr", pl: "die Herren", akk: "den Herrn", dat: "dem Herrn", en: "Mr. / gentleman", cat: "Person & Vorstellung", ex: "Woher kommen Sie, Herr Martinez?", extra: false },
      { art: "die", sg: "Frau", pl: "die Frauen", akk: "die Frau", dat: "der Frau", en: "Ms. / Mrs. / woman", cat: "Person & Vorstellung", ex: "Viele Frauen in Österreich sagen Tschüss.", extra: false },
      { art: "der", sg: "Mann", pl: "die Männer", akk: "den Mann", dat: "dem Mann", en: "man", cat: "Person & Vorstellung", ex: "Viele Männer sagen Servus.", extra: false },
      { art: "die", sg: "Begrüßung", pl: "die Begrüßungen", akk: "die Begrüßung", dat: "der Begrüßung", en: "greeting", cat: "Begrüßung & Alltag", ex: "74 Prozent der Österreicher sagen Hallo zur Begrüßung.", extra: false },
      { art: "die", sg: "Verabschiedung", pl: "die Verabschiedungen", akk: "die Verabschiedung", dat: "der Verabschiedung", en: "farewell / goodbye", cat: "Begrüßung & Alltag", ex: "Zur Verabschiedung sagt man Servus oder Tschüss.", extra: false },
      { art: "der", sg: "Gruß", pl: "die Grüße", akk: "den Gruß", dat: "dem Gruß", en: "greeting / regards", cat: "Begrüßung & Alltag", ex: "Der beliebteste Gruß in Österreich ist Hallo.", extra: false },
      { art: "der", sg: "Morgen", pl: "die Morgen", akk: "den Morgen", dat: "dem Morgen", en: "morning", cat: "Begrüßung & Alltag", ex: "Guten Morgen! Wie geht es Ihnen?", extra: false },
      { art: "der", sg: "Tag", pl: "die Tage", akk: "den Tag", dat: "dem Tag", en: "day", cat: "Begrüßung & Alltag", ex: "Guten Tag! Mein Name ist Lydia Richter.", extra: false },
      { art: "der", sg: "Abend", pl: "die Abende", akk: "den Abend", dat: "dem Abend", en: "evening", cat: "Begrüßung & Alltag", ex: "Guten Abend!", extra: false },
      { art: "die", sg: "Nacht", pl: "die Nächte", akk: "die Nacht", dat: "der Nacht", en: "night", cat: "Begrüßung & Alltag", ex: "Gute Nacht!", extra: false },
      { art: "das", sg: "Land", pl: "die Länder", akk: "das Land", dat: "dem Land", en: "country", cat: "Länder & Sprachen", ex: "Welches Land liegt in Europa?", extra: false },
      { art: "der", sg: "Ort", pl: "die Orte", akk: "den Ort", dat: "dem Ort", en: "place / town / city", cat: "Länder & Sprachen", ex: "Ort: Bern, Land: die Schweiz.", extra: false },
      { art: "die", sg: "Sprache", pl: "die Sprachen", akk: "die Sprache", dat: "der Sprache", en: "language", cat: "Länder & Sprachen", ex: "Welche Sprachen sprechen Sie?", extra: false },
      { art: "die", sg: "Schweiz", pl: "— (singular)", akk: "die Schweiz", dat: "der Schweiz", en: "Switzerland (always with article!)", cat: "Länder & Sprachen", ex: "Sie kommt aus der Schweiz.", extra: false },
      { art: "die", sg: "Türkei", pl: "— (singular)", akk: "die Türkei", dat: "der Türkei", en: "Turkey (always with article!)", cat: "Länder & Sprachen", ex: "Er kommt aus der Türkei.", extra: false },
      { art: "die", sg: "Niederlande", pl: "die Niederlande (Pl.)", akk: "die Niederlande", dat: "den Niederlanden", en: "the Netherlands (always plural!)", cat: "Länder & Sprachen", ex: "Wir kommen aus den Niederlanden.", extra: false },
      { art: "das", sg: "Hobby", pl: "die Hobbys", akk: "das Hobby", dat: "dem Hobby", en: "hobby", cat: "Hobbys", ex: "Mein Hobby ist Sprachen lernen.", extra: false },
      { art: "der", sg: "Fußball", pl: "die Fußbälle", akk: "den Fußball", dat: "dem Fußball", en: "football / soccer", cat: "Hobbys", ex: "Spielst du gern Fußball?", extra: false },
      { art: "das", sg: "Tennis", pl: "— (singular)", akk: "das Tennis", dat: "dem Tennis", en: "tennis", cat: "Hobbys", ex: "Spielen Sie gern Tennis?", extra: false },
      { art: "die", sg: "Musik", pl: "— (singular)", akk: "die Musik", dat: "der Musik", en: "music", cat: "Hobbys", ex: "Ich höre gern Musik.", extra: false },
      { art: "das", sg: "Computerspiel", pl: "die Computerspiele", akk: "das Computerspiel", dat: "dem Computerspiel", en: "computer game", cat: "Hobbys", ex: "Ich spiele gern Computerspiele.", extra: false },
      { art: "die", sg: "Gymnastik", pl: "— (singular)", akk: "die Gymnastik", dat: "der Gymnastik", en: "gymnastics / exercise", cat: "Hobbys", ex: "Sie macht gern Gymnastik.", extra: false },
      { art: "der", sg: "Unterricht", pl: "— (singular)", akk: "den Unterricht", dat: "dem Unterricht", en: "class / lesson / instruction", cat: "Im Unterricht", ex: "Einige Redemittel für den Unterricht.", extra: false },
      { art: "der", sg: "Kursteilnehmer", pl: "die Kursteilnehmer", fem: "die Kursteilnehmerin (Pl. -innen)", akk: "den Kursteilnehmer", dat: "dem Kursteilnehmer", en: "course participant", cat: "Im Unterricht", ex: "Fragen Sie drei Kursteilnehmer.", extra: false },
      { art: "der", sg: "Dialog", pl: "die Dialoge", akk: "den Dialog", dat: "dem Dialog", en: "dialogue", cat: "Im Unterricht", ex: "Spielen Sie den Dialog. Tauschen Sie die Rollen.", extra: false },
      { art: "das", sg: "Wort", pl: "die Wörter", akk: "das Wort", dat: "dem Wort", en: "word", cat: "Im Unterricht", ex: "Wie heißt das Wort auf Deutsch?", extra: false },
      { art: "die", sg: "Frage", pl: "die Fragen", akk: "die Frage", dat: "der Frage", en: "question", cat: "Im Unterricht", ex: "Formulieren Sie Fragen und Antworten.", extra: false },
      { art: "die", sg: "Antwort", pl: "die Antworten", akk: "die Antwort", dat: "der Antwort", en: "answer", cat: "Im Unterricht", ex: "Formulieren Sie Antworten. Arbeiten Sie zu zweit.", extra: false },
      { art: "die", sg: "Studie", pl: "die Studien", akk: "die Studie", dat: "der Studie", en: "study / survey", cat: "Begrüßung & Alltag", ex: "Eine neue Studie vom Institut Spectra zeigt: ...", extra: false }
    ],
    verbs: [
      { inf: "fotografieren", en: "to take photos / photograph", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "fotografiere", du: "fotografierst", er: "fotografiert", wir: "fotografieren", ihr: "fotografiert", sie: "fotografieren", imp: "Fotografier! / Fotografieren Sie!", prt: "fotografierte", ex: "Viktor fotografiert gern.", extra: false },
      { inf: "glauben", en: "to believe / think", type: "Regular", caseGov: "+ Akk. / Satz", ich: "glaube", du: "glaubst", er: "glaubt", wir: "glauben", ihr: "glaubt", sie: "glauben", imp: "Glaub! / Glauben Sie!", prt: "glaubte", ex: "Ich glaube, Rom ist in Italien.", extra: false },
      { inf: "heißen", en: "to be called / named", type: "Regular (-ß: du heißt)", caseGov: "+ Nom.", ich: "heiße", du: "heißt", er: "heißt", wir: "heißen", ihr: "heißt", sie: "heißen", imp: "—", prt: "hieß", ex: "Wie heißt du? — Ich heiße Maria Martinez.", extra: false },
      { inf: "hören", en: "to hear / listen to", type: "Regular", caseGov: "+ Akk.", ich: "höre", du: "hörst", er: "hört", wir: "hören", ihr: "hört", sie: "hören", imp: "Hör! / Hören Sie!", prt: "hörte", ex: "Ich höre gern Musik.", extra: false },
      { inf: "kochen", en: "to cook", type: "Regular", caseGov: "+ Akk.", ich: "koche", du: "kochst", er: "kocht", wir: "kochen", ihr: "kocht", sie: "kochen", imp: "Koch! / Kochen Sie!", prt: "kochte", ex: "Tiago kocht gern.", extra: false },
      { inf: "kommen", en: "to come (from)", type: "Regular", caseGov: "aus + Dat.", ich: "komme", du: "kommst", er: "kommt", wir: "kommen", ihr: "kommt", sie: "kommen", imp: "Komm! / Kommen Sie!", prt: "kam", ex: "Wir kommen aus Schweden.", extra: false },
      { inf: "lernen", en: "to learn / study", type: "Regular", caseGov: "+ Akk.", ich: "lerne", du: "lernst", er: "lernt", wir: "lernen", ihr: "lernt", sie: "lernen", imp: "Lern! / Lernen Sie!", prt: "lernte", ex: "Martina lernt gern Sprachen.", extra: false },
      { inf: "machen", en: "to do / make", type: "Regular", caseGov: "+ Akk.", ich: "mache", du: "machst", er: "macht", wir: "machen", ihr: "macht", sie: "machen", imp: "Mach! / Machen Sie!", prt: "machte", ex: "Was machst du gern?", extra: false },
      { inf: "sagen", en: "to say / tell", type: "Regular", caseGov: "+ Akk.", ich: "sage", du: "sagst", er: "sagt", wir: "sagen", ihr: "sagt", sie: "sagen", imp: "Sag! / Sagen Sie!", prt: "sagte", ex: "Die Österreicher sagen Servus.", extra: false },
      { inf: "schwimmen", en: "to swim", type: "Regular", caseGov: "—", ich: "schwimme", du: "schwimmst", er: "schwimmt", wir: "schwimmen", ihr: "schwimmt", sie: "schwimmen", imp: "Schwimm! / Schwimmen Sie!", prt: "schwamm", ex: "Lara und Anna schwimmen gern.", extra: false },
      { inf: "sein", en: "to be", type: "Irregular", caseGov: "+ Nom.", ich: "bin", du: "bist", er: "ist", wir: "sind", ihr: "seid", sie: "sind", imp: "Sei! / Seien Sie!", prt: "war", ex: "Ich bin Peter.", extra: false },
      { inf: "spielen", en: "to play", type: "Regular", caseGov: "+ Akk.", ich: "spiele", du: "spielst", er: "spielt", wir: "spielen", ihr: "spielt", sie: "spielen", imp: "Spiel! / Spielen Sie!", prt: "spielte", ex: "Spielst du gern Fußball?", extra: false },
      { inf: "sprechen", en: "to speak", type: "Vowel Change (e→i)", caseGov: "+ Akk.", ich: "spreche", du: "sprichst", er: "spricht", wir: "sprechen", ihr: "sprecht", sie: "sprechen", imp: "Sprich! / Sprechen Sie!", prt: "sprach", ex: "Ich spreche Spanisch.", extra: false },
      { inf: "tanzen", en: "to dance", type: "Regular (-z: du tanzt)", caseGov: "—", ich: "tanze", du: "tanzt", er: "tanzt", wir: "tanzen", ihr: "tanzt", sie: "tanzen", imp: "Tanz! / Tanzen Sie!", prt: "tanzte", ex: "Dora und Lili tanzen gern.", extra: false },
      { inf: "wohnen", en: "to live / reside", type: "Regular", caseGov: "in + Dat.", ich: "wohne", du: "wohnst", er: "wohnt", wir: "wohnen", ihr: "wohnt", sie: "wohnen", imp: "Wohn! / Wohnen Sie!", prt: "wohnte", ex: "Max wohnt in Graz.", extra: false },
      { inf: "zeigen", en: "to show", type: "Regular", caseGov: "+ Akk.", ich: "zeige", du: "zeigst", er: "zeigt", wir: "zeigen", ihr: "zeigt", sie: "zeigen", imp: "Zeig! / Zeigen Sie!", prt: "zeigte", ex: "Eine neue Studie zeigt: Der beliebteste Gruß in Österreich ist Hallo.", extra: false }
    ],
    expressions: [
      { de: "Guten Morgen! / Guten Tag! / Guten Abend! / Gute Nacht!", en: "Good morning! / Good day! / Good evening! / Good night!", note: "Standard German greetings across the day.", extra: false },
      { de: "D: Hallo! / Tschüss! — A: Grüß Gott! / Servus! — CH: Grüezi! / Salü! / Hoi! / Adieu!", en: "Regional greetings & goodbyes in Germany (D), Austria (A), and Switzerland (CH)", note: "Spektrum K1 highlights D-A-CH regional variants right from Chapter 1.", extra: false },
      { de: "Auf Wiedersehen! / Bitte. — Danke. / Guten Appetit!", en: "Goodbye (formal)! / Please / You're welcome — Thank you. / Enjoy your meal!", note: "Core everyday politeness expressions.", extra: false },
      { de: "Wer sind Sie? / Wer bist du? — Wie heißen Sie? / Wie heißt du?", en: "Who are you? — What is your name? (formal / informal)", note: "Sie (formal) vs. du (informal) introductions.", extra: false },
      { de: "Woher kommen Sie? — Ich komme aus (Spanien). / Wo wohnen Sie? — Ich wohne in (Madrid).", en: "Where are you from? — I come from Spain. / Where do you live? — I live in Madrid.", note: "Origin uses aus; current residence uses in.", extra: false },
      { de: "Welche Sprachen sprechen Sie? — Ich spreche (Spanisch) und ein bisschen (Französisch).", en: "Which languages do you speak? — I speak Spanish and a little French.", note: "Languages are capitalized in German (Deutsch, Arabisch, Englisch).", extra: false },
      { de: "Was machen Sie gern? — Ich spiele gern Fußball. / Ich koche nicht so gern.", en: "What do you like doing? — I like playing soccer. / I don't like cooking so much.", note: "Use gern(e) after the verb to express liking an activity.", extra: false },
      { de: "Ich auch! / Interessant! / Toll! / Super! / Wirklich?", en: "Me too! / Interesting! / Great! / Awesome! / Really?", note: "Reaktionen im Gespräch — natural conversational follow-ups.", extra: false },
      { de: "Wie heißt das Wort auf Deutsch? / Wie spricht man das aus? / Wie schreibt man das? / Das verstehe ich leider nicht.", en: "What is this word in German? / How do you pronounce that? / How do you spell that? / Unfortunately I don't understand that.", note: "Essential classroom questions (Fragen im Unterricht, Book p. 22).", extra: false }
    ],
    grammar: [
      {
        title: "1. Verben: Konjugation im Präsens (Regular + Besonderheiten)",
        badge: "Core",
        explanation: "Regular German verbs take the stem + personal endings (<strong>-e, -st, -t, -en, -t, -en</strong>). Watch three key exceptions in Kapitel 1: stems ending in <code>-ß/-z</code> drop the <code>s</code> in <em>du</em> (<em>heißt, tanzt</em>), <code>sprechen</code> has an <code>e → i</code> vowel change in <em>du/er/sie</em>, and <code>sein</code> is irregular.",
        table: {
          headers: ["Pronomen", "wohnen (Regular)", "heißen (-ß)", "tanzen (-z)", "sprechen (e→i)", "sein (Irregular)"],
          rows: [
            ["<strong>ich</strong>", "wohn<strong>e</strong>", "heiß<strong>e</strong>", "tanz<strong>e</strong>", "sprech<strong>e</strong>", "<strong>bin</strong>"],
            ["<strong>du</strong>", "wohn<strong>st</strong>", "heiß<strong>t</strong>", "tanz<strong>t</strong>", "spr<strong>i</strong>ch<strong>st</strong>", "<strong>bist</strong>"],
            ["<strong>er / sie</strong>", "wohn<strong>t</strong>", "heiß<strong>t</strong>", "tanz<strong>t</strong>", "spr<strong>i</strong>ch<strong>t</strong>", "<strong>ist</strong>"],
            ["<strong>wir</strong>", "wohn<strong>en</strong>", "heiß<strong>en</strong>", "tanz<strong>en</strong>", "sprech<strong>en</strong>", "<strong>sind</strong>"],
            ["<strong>ihr</strong>", "wohn<strong>t</strong>", "heiß<strong>t</strong>", "tanz<strong>t</strong>", "sprech<strong>t</strong>", "<strong>seid</strong>"],
            ["<strong>sie / Sie</strong>", "wohn<strong>en</strong>", "heiß<strong>en</strong>", "tanz<strong>en</strong>", "sprech<strong>en</strong>", "<strong>sind</strong>"]
          ]
        },
        tip: "Notice that <strong>wir</strong>, <strong>sie (they)</strong>, and <strong>Sie (formal you)</strong> almost always match the infinitive (except <em>sein → sind</em>)."
      },
      {
        title: "2. Personalpronomen im Nominativ",
        badge: "Core",
        explanation: "Personal pronouns replace nouns as the subject of the sentence. Formal <strong>Sie</strong> is always capitalized, regardless of position.",
        table: {
          headers: ["Person", "Pronomen", "Kapitel 1 Example"],
          rows: [
            ["1. Sg.", "<strong>ich</strong>", "<strong>Ich</strong> heiße Michael."],
            ["2. Sg. (informal)", "<strong>du</strong>", "Wie heißt <strong>du</strong>?"],
            ["3. Sg. (m / f)", "<strong>er / sie</strong>", "Das ist Erik. <strong>Er</strong> kommt aus Dänemark. / Das ist Paola. <strong>Sie</strong> kommt aus Italien."],
            ["1. Pl.", "<strong>wir</strong>", "<strong>Wir</strong> lernen Deutsch."],
            ["2. Pl. (informal)", "<strong>ihr</strong>", "Welche Sprachen sprecht <strong>ihr</strong>?"],
            ["3. Pl.", "<strong>sie</strong>", "Das sind Erik und Paola. <strong>Sie</strong> kommen aus Dänemark und Italien."],
            ["Formal (Sg. & Pl.)", "<strong>Sie</strong>", "Wie heißen <strong>Sie</strong>?"]
          ]
        },
        tip: "Don't confuse the three uses of <em>sie/Sie</em>: look at the verb ending! <code>sie kommt</code> = she, <code>sie kommen</code> = they, <code>Sie kommen</code> = formal you."
      },
      {
        title: "3. Satzbau: Aussagesatz, W-Frage & Ja-Nein-Frage",
        badge: "Essential",
        explanation: "The conjugated verb is the anchor of German word order: <strong>Position 2</strong> in statements and W-questions, and <strong>Position 1</strong> in Yes/No questions.",
        table: {
          headers: ["Sentence Type", "Position 1", "Position 2 (Verb)", "Position 3+"],
          rows: [
            ["<strong>Aussagesatz</strong> (Statement)", "Ich", "<strong>wohne</strong>", "in Madrid."],
            ["<strong>Aussagesatz</strong> (Inversion)", "Jetzt", "<strong>lerne</strong>", "ich Deutsch."],
            ["<strong>W-Frage</strong> (Question word)", "Woher", "<strong>kommen</strong>", "Sie?"],
            ["<strong>Ja-Nein-Frage</strong> (Yes/No)", "<strong>Wohnen</strong>", "Sie", "in Berlin?"]
          ]
        },
        tip: "If you start a statement with a time word like <em>Jetzt</em>, the verb STILL stays in Position 2 and the subject moves right after it: <em>Jetzt <strong>lerne</strong> ich Deutsch</em> (never <em>Jetzt ich lerne</em>!)."
      },
      {
        title: "4. Präpositionen (aus / in), gern(e), nicht & Konjunktionen (und / oder)",
        badge: "Expression",
        explanation: "Key mini-words introduced in Kapitel 1 Übersichten (Book p. 25):",
        table: {
          headers: ["Category", "Word", "Example"],
          rows: [
            ["Präposition (Origin)", "<strong>aus</strong>", "Ich komme <strong>aus</strong> Schweden."],
            ["Präposition (Location)", "<strong>in</strong>", "Ich wohne <strong>in</strong> Köln."],
            ["Adverb (Preference)", "<strong>gern(e)</strong>", "Ich spiele <strong>gern</strong> Fußball."],
            ["Negation", "<strong>nicht</strong>", "Ich koche <strong>nicht</strong> (so) gern."],
            ["Konjunktion", "<strong>und / oder</strong>", "Ich spreche Englisch <strong>und</strong> Französisch. / Man sagt Servus <strong>oder</strong> Tschüss."]
          ]
        },
        tip: "Countries with an article take Dativ after <em>aus</em>: <em>aus <strong>der</strong> Schweiz, aus <strong>der</strong> Türkei, aus <strong>den</strong> Niederlanden</em>."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 2: BERUF UND FAMILIE
  // =========================================================================
  {
    id: "spektrum-2",
    num: 2,
    source: "spektrum",
    code: "Kapitel 2",
    title: "Beruf und Familie",
    subtitle: "Professions, Everyday & Office Objects, Numbers & Family",
    color: "#7c3aed",
    icon: "💼",
    bookPages: "27–48",
    summary: "Talk about professions, workplace activities, everyday/office objects, numbers, country facts, and family members. Introduces definite, indefinite, negative, and possessive articles (Nominativ), noun plural patterns, and irregular verbs like lesen and haben.",
    nouns: [
      // Berufe & Arbeit
      { art: "der", sg: "Beruf", pl: "die Berufe", akk: "den Beruf", dat: "dem Beruf", en: "profession / occupation", cat: "Berufe & Arbeit", ex: "Was sind Sie von Beruf?", extra: false },
      { art: "der", sg: "Lehrer", pl: "die Lehrer", fem: "die Lehrerin (Pl. -innen)", akk: "den Lehrer", dat: "dem Lehrer", en: "teacher", cat: "Berufe & Arbeit", ex: "Ich bin Lehrerin und unterrichte Kinder.", extra: false },
      { art: "der", sg: "Arzt", pl: "die Ärzte", fem: "die Ärztin (Pl. -innen)", akk: "den Arzt", dat: "dem Arzt", en: "doctor / physician", cat: "Berufe & Arbeit", ex: "Der Arzt untersucht Patienten.", extra: false },
      { art: "der", sg: "Patient", pl: "die Patienten", fem: "die Patientin (Pl. -innen)", akk: "den Patienten", dat: "dem Patienten", en: "patient", cat: "Berufe & Arbeit", ex: "Dr. Klein untersucht Patienten.", extra: false },
      { art: "der", sg: "Kellner", pl: "die Kellner", fem: "die Kellnerin (Pl. -innen)", akk: "den Kellner", dat: "dem Kellner", en: "waiter / server", cat: "Berufe & Arbeit", ex: "Die Kellnerin bedient Gäste.", extra: false },
      { art: "der", sg: "Künstler", pl: "die Künstler", fem: "die Künstlerin (Pl. -innen)", akk: "den Künstler", dat: "dem Künstler", en: "artist", cat: "Berufe & Arbeit", ex: "Der Künstler malt Bilder.", extra: false },
      { art: "der", sg: "Manager", pl: "die Manager", fem: "die Managerin (Pl. -innen)", akk: "den Manager", dat: "dem Manager", en: "manager", cat: "Berufe & Arbeit", ex: "Ich arbeite als Manager und präsentiere viele Projekte.", extra: false },
      { art: "der", sg: "Assistent", pl: "die Assistenten", fem: "die Assistentin (Pl. -innen)", akk: "den Assistenten", dat: "dem Assistenten", en: "assistant", cat: "Berufe & Arbeit", ex: "Die Assistentin schreibt viele E-Mails.", extra: false },
      { art: "der", sg: "Informatiker", pl: "die Informatiker", fem: "die Informatikerin (Pl. -innen)", akk: "den Informatiker", dat: "dem Informatiker", en: "computer scientist / IT specialist", cat: "Berufe & Arbeit", ex: "Der Informatiker entwickelt Computerspiele.", extra: false },
      { art: "der", sg: "Ingenieur", pl: "die Ingenieure", fem: "die Ingenieurin (Pl. -innen)", akk: "den Ingenieur", dat: "dem Ingenieur", en: "engineer", cat: "Berufe & Arbeit", ex: "Die Ingenieurin konstruiert Solarautos.", extra: false },
      { art: "der", sg: "Student", pl: "die Studenten", fem: "die Studentin (Pl. -innen)", akk: "den Studenten", dat: "dem Studenten", en: "university student", cat: "Berufe & Arbeit", ex: "Knut ist Student und liest viele Bücher auf Englisch.", extra: false },
      { art: "das", sg: "Projekt", pl: "die Projekte", akk: "das Projekt", dat: "dem Projekt", en: "project", cat: "Berufe & Arbeit", ex: "Herr Faber präsentiert oft Projekte.", extra: false },
      { art: "die", sg: "Besprechung", pl: "die Besprechungen", akk: "die Besprechung", dat: "der Besprechung", en: "meeting / discussion", cat: "Berufe & Arbeit", ex: "Manager haben viele Besprechungen.", extra: false },
      // Gegenstände in Alltag & Büro
      { art: "der", sg: "Drucker", pl: "die Drucker", akk: "den Drucker", dat: "dem Drucker", en: "printer", cat: "Alltag & Büro", ex: "Ist das ein Drucker?", extra: false },
      { art: "der", sg: "Stuhl", pl: "die Stühle", akk: "den Stuhl", dat: "dem Stuhl", en: "chair", cat: "Alltag & Büro", ex: "Im Büro stehen ein Tisch und vier Stühle.", extra: false },
      { art: "der", sg: "Tisch", pl: "die Tische", akk: "den Tisch", dat: "dem Tisch", en: "table", cat: "Alltag & Büro", ex: "Auf dem Tisch liegt ein Kalender.", extra: false },
      { art: "der", sg: "Kalender", pl: "die Kalender", akk: "den Kalender", dat: "dem Kalender", en: "calendar / planner", cat: "Alltag & Büro", ex: "Das ist mein Kalender.", extra: false },
      { art: "der", sg: "Stift", pl: "die Stifte", akk: "den Stift", dat: "dem Stift", en: "pen / pencil", cat: "Alltag & Büro", ex: "Das ist der Stift von Paul.", extra: false },
      { art: "der", sg: "Regenschirm", pl: "die Regenschirme", akk: "den Regenschirm", dat: "dem Regenschirm", en: "umbrella", cat: "Alltag & Büro", ex: "Ist das dein Regenschirm?", extra: false },
      { art: "der", sg: "Schlüssel", pl: "die Schlüssel", akk: "den Schlüssel", dat: "dem Schlüssel", en: "key", cat: "Alltag & Büro", ex: "Ist das ein Autoschlüssel?", extra: false },
      { art: "die", sg: "Tasche", pl: "die Taschen", akk: "die Tasche", dat: "der Tasche", en: "bag", cat: "Alltag & Büro", ex: "Das ist die Tasche von Gabi.", extra: false },
      { art: "die", sg: "Tasse", pl: "die Tassen", akk: "die Tasse", dat: "der Tasse", en: "cup / mug", cat: "Alltag & Büro", ex: "Die Tasse steht neben dem Laptop.", extra: false },
      { art: "die", sg: "Brille", pl: "die Brillen", akk: "die Brille", dat: "der Brille", en: "glasses / spectacles", cat: "Alltag & Büro", ex: "Nein, das ist die Brille von Otto.", extra: false },
      { art: "die", sg: "Uhr", pl: "die Uhren", akk: "die Uhr", dat: "der Uhr", en: "watch / clock", cat: "Alltag & Büro", ex: "Meine Uhr ist neu.", extra: false },
      { art: "die", sg: "Zeitung", pl: "die Zeitungen", akk: "die Zeitung", dat: "der Zeitung", en: "newspaper", cat: "Alltag & Büro", ex: "Das ist meine Zeitung.", extra: false },
      { art: "die", sg: "Kaffeemaschine", pl: "die Kaffeemaschinen", akk: "die Kaffeemaschine", dat: "der Kaffeemaschine", en: "coffee machine", cat: "Alltag & Büro", ex: "Im Büro haben wir eine Kaffeemaschine.", extra: false },
      { art: "das", sg: "Auto", pl: "die Autos", akk: "das Auto", dat: "dem Auto", en: "car", cat: "Alltag & Büro", ex: "Mein Auto hat das Kennzeichen L-ZB 6168.", extra: false },
      { art: "das", sg: "Handy", pl: "die Handys", akk: "das Handy", dat: "dem Handy", en: "mobile phone / cell phone", cat: "Alltag & Büro", ex: "Wo ist mein Handy?", extra: false },
      { art: "das", sg: "Lehrbuch", pl: "die Lehrbücher", akk: "das Lehrbuch", dat: "dem Lehrbuch", en: "textbook", cat: "Alltag & Büro", ex: "Das Lehrbuch ist auf Deutsch.", extra: false },
      { art: "das", sg: "Bild", pl: "die Bilder", akk: "das Bild", dat: "dem Bild", en: "picture / painting", cat: "Alltag & Büro", ex: "Ein Künstler malt Bilder.", extra: false },
      { art: "das", sg: "Medikament", pl: "die Medikamente", akk: "das Medikament", dat: "dem Medikament", en: "medicine / medication", cat: "Alltag & Büro", ex: "Der Arzt verschreibt das Medikament.", extra: false },
      // Zahlen, Länder & Familie
      { art: "die", sg: "Telefonnummer", pl: "die Telefonnummern", akk: "die Telefonnummer", dat: "der Telefonnummer", en: "phone number", cat: "Zahlen & Länder", ex: "Die Telefonnummer von Martina ist 1234567.", extra: false },
      { art: "die", sg: "Hauptstadt", pl: "die Hauptstädte", akk: "die Hauptstadt", dat: "der Hauptstadt", en: "capital city", cat: "Zahlen & Länder", ex: "In der Hauptstadt Wien wohnen 1,8 Millionen Menschen.", extra: false },
      { art: "der", sg: "Einwohner", pl: "die Einwohner", fem: "die Einwohnerin (Pl. -innen)", akk: "den Einwohner", dat: "dem Einwohner", en: "inhabitant / resident", cat: "Zahlen & Länder", ex: "Österreich hat 8,7 Millionen Einwohner.", extra: false },
      { art: "die", sg: "Muttersprache", pl: "die Muttersprachen", akk: "die Muttersprache", dat: "der Muttersprache", en: "native language / mother tongue", cat: "Zahlen & Länder", ex: "375 Millionen Menschen sprechen Englisch als Muttersprache.", extra: false },
      { art: "die", sg: "Familie", pl: "die Familien", akk: "die Familie", dat: "der Familie", en: "family", cat: "Familie", ex: "Das ist meine Familie.", extra: false },
      { art: "die", sg: "Eltern", pl: "die Eltern (Pl.)", akk: "die Eltern", dat: "den Eltern", en: "parents", cat: "Familie", ex: "Peter und Lucie sind die Eltern von Sarah und Felix.", extra: false },
      { art: "das", sg: "Kind", pl: "die Kinder", akk: "das Kind", dat: "dem Kind", en: "child", cat: "Familie", ex: "Peter hat zwei Kinder.", extra: false },
      { art: "der", sg: "Bruder", pl: "die Brüder", akk: "den Bruder", dat: "dem Bruder", en: "brother", cat: "Familie", ex: "Das ist Ben, der Bruder von Peter.", extra: false },
      { art: "die", sg: "Schwester", pl: "die Schwestern", akk: "die Schwester", dat: "der Schwester", en: "sister", cat: "Familie", ex: "Susanne ist die Schwester von Peter.", extra: false },
      { art: "der", sg: "Sohn", pl: "die Söhne", akk: "den Sohn", dat: "dem Sohn", en: "son", cat: "Familie", ex: "Felix ist der Sohn von Peter und Lucie.", extra: false },
      { art: "die", sg: "Tochter", pl: "die Töchter", akk: "die Tochter", dat: "der Tochter", en: "daughter", cat: "Familie", ex: "Sarah ist die Tochter von Peter und Lucie.", extra: false }
    ],
    verbs: [
      { inf: "arbeiten", en: "to work", type: "Regular (-e-)", caseGov: "als + Nom. / bei + Dat.", ich: "arbeite", du: "arbeitest", er: "arbeitet", wir: "arbeiten", ihr: "arbeitet", sie: "arbeiten", imp: "Arbeite! / Arbeiten Sie!", prt: "arbeitete", ex: "Ben arbeitet als Kommissar bei der Polizei.", extra: false },
      { inf: "bedienen", en: "to serve (guests/customers)", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "bediene", du: "bedienst", er: "bedient", wir: "bedienen", ihr: "bedient", sie: "bedienen", imp: "Bedien! / Bedienen Sie!", prt: "bediente", ex: "Sabine bedient Gäste.", extra: false },
      { inf: "entwickeln", en: "to develop", type: "Regular (-eln: ich entwickle)", caseGov: "+ Akk.", ich: "entwickle", du: "entwickelst", er: "entwickelt", wir: "entwickeln", ihr: "entwickelt", sie: "entwickeln", imp: "Entwickle! / Entwickeln Sie!", prt: "entwickelte", ex: "Paul entwickelt Computerspiele.", extra: false },
      { inf: "haben", en: "to have", type: "Irregular", caseGov: "+ Akk.", ich: "habe", du: "hast", er: "hat", wir: "haben", ihr: "habt", sie: "haben", imp: "Hab! / Haben Sie!", prt: "hatte", ex: "Die Schweiz hat 8,4 Millionen Einwohner.", extra: false },
      { inf: "konstruieren", en: "to design / engineer / construct", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "konstruiere", du: "konstruierst", er: "konstruiert", wir: "konstruieren", ihr: "konstruiert", sie: "konstruieren", imp: "Konstruier! / Konstruieren Sie!", prt: "konstruierte", ex: "Eva konstruiert Autos.", extra: false },
      { inf: "leben", en: "to live", type: "Regular", caseGov: "in + Dat.", ich: "lebe", du: "lebst", er: "lebt", wir: "leben", ihr: "lebt", sie: "leben", imp: "Leb! / Leben Sie!", prt: "lebte", ex: "Ben lebt jetzt allein in Köln.", extra: false },
      { inf: "lesen", en: "to read", type: "Vowel Change (e→ie)", caseGov: "+ Akk.", ich: "lese", du: "liest", er: "liest", wir: "lesen", ihr: "lest", sie: "lesen", imp: "Lies! / Lesen Sie!", prt: "las", ex: "Knut liest viele Bücher.", extra: false },
      { inf: "lieben", en: "to love", type: "Regular", caseGov: "+ Akk.", ich: "liebe", du: "liebst", er: "liebt", wir: "lieben", ihr: "liebt", sie: "lieben", imp: "Lieb! / Lieben Sie!", prt: "liebte", ex: "Peter liebt seine Frau Lucie sehr.", extra: false },
      { inf: "liegen", en: "to lie / be located / rank", type: "Regular", caseGov: "auf/in + Dat.", ich: "liege", du: "liegst", er: "liegt", wir: "liegen", ihr: "liegt", sie: "liegen", imp: "Lieg! / Liegen Sie!", prt: "lag", ex: "Englisch liegt auf Platz 1.", extra: false },
      { inf: "malen", en: "to paint", type: "Regular", caseGov: "+ Akk.", ich: "male", du: "malst", er: "malt", wir: "malen", ihr: "malt", sie: "malen", imp: "Mal! / Malen Sie!", prt: "malte", ex: "Ein Künstler malt Bilder.", extra: false },
      { inf: "präsentieren", en: "to present", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "präsentiere", du: "präsentierst", er: "präsentiert", wir: "präsentieren", ihr: "präsentiert", sie: "präsentieren", imp: "Präsentier! / Präsentieren Sie!", prt: "präsentierte", ex: "Herr Faber präsentiert oft Projekte.", extra: false },
      { inf: "schreiben", en: "to write", type: "Regular", caseGov: "+ Akk.", ich: "schreibe", du: "schreibst", er: "schreibt", wir: "schreiben", ihr: "schreibt", sie: "schreiben", imp: "Schreib! / Schreiben Sie!", prt: "schrieb", ex: "Die Assistentin schreibt viele E-Mails.", extra: false },
      { inf: "singen", en: "to sing", type: "Regular", caseGov: "+ Akk.", ich: "singe", du: "singst", er: "singt", wir: "singen", ihr: "singt", sie: "singen", imp: "Sing! / Singen Sie!", prt: "sang", ex: "Annett Louisan singt deutsche Lieder.", extra: false },
      { inf: "studieren", en: "to study (at university)", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "studiere", du: "studierst", er: "studiert", wir: "studieren", ihr: "studiert", sie: "studieren", imp: "Studier! / Studieren Sie!", prt: "studierte", ex: "Georg studiert Journalistik.", extra: false },
      { inf: "suchen", en: "to search / look for", type: "Regular", caseGov: "+ Akk. / nach + Dat.", ich: "suche", du: "suchst", er: "sucht", wir: "suchen", ihr: "sucht", sie: "suchen", imp: "Such! / Suchen Sie!", prt: "suchte", ex: "Suchen Sie nach Informationen im Internet.", extra: false },
      { inf: "unterrichten", en: "to teach", type: "Regular (-e-, Inseparable)", caseGov: "+ Akk.", ich: "unterrichte", du: "unterrichtest", er: "unterrichtet", wir: "unterrichten", ihr: "unterrichtet", sie: "unterrichten", imp: "Unterrichte! / Unterrichten Sie!", prt: "unterrichtete", ex: "Frau Keller unterrichtet Kinder.", extra: false },
      { inf: "untersuchen", en: "to examine / inspect", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "untersuche", du: "untersuchst", er: "untersucht", wir: "untersuchen", ihr: "untersucht", sie: "untersuchen", imp: "Untersuch! / Untersuchen Sie!", prt: "untersuchte", ex: "Dr. Klein untersucht Patienten.", extra: false }
    ],
    expressions: [
      { de: "Was sind Sie von Beruf? / Was machen Sie beruflich?", en: "What is your profession? / What do you do for a living?", note: "Two standard ways to ask about someone's job.", extra: false },
      { de: "Ich bin Lehrer/Lehrerin. / Ich arbeite als Manager.", en: "I am a teacher. / I work as a manager.", note: "No indefinite article (ein/eine) before professions after sein or als!", extra: false },
      { de: "Ich bin beruflich oft in (Polen).", en: "I am often in (Poland) for work.", note: "beruflich = professionally / for work.", extra: false },
      { de: "Die Telefonnummer von Martina ist (1234567).", en: "Martina's phone number is (1234567).", note: "Use von + Name to show possession in spoken German.", extra: false },
      { de: "Deutschland ist 357 375 km² groß. / Österreich hat 8,7 Millionen Einwohner.", en: "Germany is 357,375 km² in area. / Austria has 8.7 million inhabitants.", note: "German uses a comma for decimals (8,7) and spaces/dots for thousands.", extra: false },
      { de: "Ich spreche ein bisschen / gut / sehr gut / perfekt Deutsch.", en: "I speak a little / good / very good / perfect German.", note: "Standard language proficiency scale (Book p. 47).", extra: false },
      { de: "Ich bin ledig / verheiratet / geschieden.", en: "I am single / married / divorced.", note: "Key marital status (Familienstand) adjectives.", extra: false },
      { de: "Ich wohne/lebe allein. / Susanne wohnt mit Edwin zusammen.", en: "I live alone. / Susanne lives together with Edwin.", note: "Describing your living situation.", extra: false },
      { de: "Das ist mein Mann / meine Frau, mein Bruder / meine Schwester.", en: "This is my husband / my wife, my brother / my sister.", note: "Introducing family members with possessive articles.", extra: false },
      { de: "Die Schweiz ist so groß wie die Niederlande.", en: "Switzerland is as big as the Netherlands.", note: "Equal comparison pattern: so + Adjektiv + wie.", extra: false }
    ],
    grammar: [
      {
        title: "1. Verben mit Besonderheiten (lesen, arbeiten, entwickeln, haben)",
        badge: "Core",
        explanation: "Four important conjugation patterns in Kapitel 2: <code>lesen</code> has an <code>e → ie</code> vowel change (and drops the extra <code>s</code> in <em>du</em>), stems ending in <code>-t/-d</code> (<em>arbeiten, unterrichten</em>) add an <code>-e-</code>, <code>-eln</code> verbs (<em>entwickeln</em>) drop the <code>e</code> in <em>ich</em>, and <code>haben</code> drops the <code>b</code> in <em>du/er</em>.",
        table: {
          headers: ["Pronomen", "lesen (e→ie)", "arbeiten (-t)", "entwickeln (-eln)", "haben (Irregular)"],
          rows: [
            ["<strong>ich</strong>", "lese", "arbeite", "entwick<strong>le</strong>", "habe"],
            ["<strong>du</strong>", "l<strong>ie</strong>st", "arbeit<strong>e</strong>st", "entwickelst", "ha<strong>st</strong>"],
            ["<strong>er / sie / es</strong>", "l<strong>ie</strong>st", "arbeit<strong>e</strong>t", "entwickelt", "ha<strong>t</strong>"],
            ["<strong>wir</strong>", "lesen", "arbeiten", "entwickeln", "haben"],
            ["<strong>ihr</strong>", "lest", "arbeit<strong>e</strong>t", "entwickelt", "habt"],
            ["<strong>sie / Sie</strong>", "lesen", "arbeiten", "entwickeln", "haben"]
          ]
        },
        tip: "With <em>lesen</em>, both <strong>du</strong> and <strong>er/sie/es</strong> are identical: <code>liest</code> (never <em>liesst</em>)."
      },
      {
        title: "2. Nomen und Artikel im Nominativ (bestimmt, unbestimmt, negativ)",
        badge: "Core",
        explanation: "Every German noun has a grammatical gender (<strong>der</strong> = masculine, <strong>die</strong> = feminine, <strong>das</strong> = neuter). Plural has no indefinite article, but uses <strong>keine</strong> for negation.",
        table: {
          headers: ["Artikeltyp", "Maskulin (der)", "Feminin (die)", "Neutral (das)", "Plural (die)"],
          rows: [
            ["<strong>Bestimmt</strong> (the)", "<strong>der</strong> Drucker", "<strong>die</strong> Tasche", "<strong>das</strong> Auto", "<strong>die</strong> Bücher"],
            ["<strong>Unbestimmt</strong> (a/an)", "<strong>ein</strong> Drucker", "<strong>eine</strong> Tasche", "<strong>ein</strong> Auto", "— Bücher"],
            ["<strong>Negativ</strong> (no/not a)", "<strong>kein</strong> Drucker", "<strong>keine</strong> Tasche", "<strong>kein</strong> Auto", "<strong>keine</strong> Bücher"]
          ]
        },
        tip: "Always learn every new noun together with its definite article and plural form (e.g., <em>der Tisch, die Tische</em>)."
      },
      {
        title: "3. Possessivartikel im Nominativ (mein, dein, sein, ihr, Ihr)",
        badge: "Essential",
        explanation: "Possessive articles follow the exact same endings as <code>ein/eine</code>: no ending for masculine/neuter singular, and <strong>-e</strong> for feminine singular and all plurals.",
        table: {
          headers: ["Pronomen", "Maskulin (Stift)", "Feminin (Tasche)", "Neutral (Auto)", "Plural (Bücher)"],
          rows: [
            ["<strong>ich</strong>", "<strong>mein</strong> Stift", "<strong>meine</strong> Tasche", "<strong>mein</strong> Auto", "<strong>meine</strong> Bücher"],
            ["<strong>du</strong>", "<strong>dein</strong> Stift", "<strong>deine</strong> Tasche", "<strong>dein</strong> Auto", "<strong>deine</strong> Bücher"],
            ["<strong>er</strong>", "<strong>sein</strong> Stift", "<strong>seine</strong> Tasche", "<strong>sein</strong> Auto", "<strong>seine</strong> Bücher"],
            ["<strong>sie (she) / sie (they)</strong>", "<strong>ihr</strong> Stift", "<strong>ihre</strong> Tasche", "<strong>ihr</strong> Auto", "<strong>ihre</strong> Bücher"],
            ["<strong>Sie (formal)</strong>", "<strong>Ihr</strong> Stift", "<strong>Ihre</strong> Tasche", "<strong>Ihr</strong> Auto", "<strong>Ihre</strong> Bücher"]
          ]
        },
        tip: "Choose the stem by the <strong>owner</strong> (<em>er → sein-, sie → ihr-</em>), and choose the ending by the <strong>owned noun</strong> (<em>seine Tasche</em> = his bag, <em>ihr Auto</em> = her car)."
      },
      {
        title: "4. Nomen: Die 5 Pluralendungen",
        badge: "Core",
        explanation: "German has five main plural endings, sometimes combined with an Umlaut (ä, ö, ü):",
        table: {
          headers: ["Pluralendung", "Singular", "Plural", "Common Pattern"],
          rows: [
            ["<strong>-(e)n</strong>", "die Lampe / die Zeitung", "die Lamp<strong>en</strong> / die Zeitung<strong>en</strong>", "Most feminine nouns"],
            ["<strong>-e / ¨-e</strong>", "der Tisch / der Stuhl", "die Tisch<strong>e</strong> / die St<strong>ü</strong>hl<strong>e</strong>", "Many masculine & neuter nouns"],
            ["<strong>- / ¨-</strong> (no ending)", "der Drucker / der Apfel", "die Drucker / die <strong>Ä</strong>pfel", "Nouns ending in -er, -el, -en"],
            ["<strong>-s</strong>", "das Handy / der Laptop", "die Handy<strong>s</strong> / die Laptop<strong>s</strong>", "Loanwords & vowel endings"],
            ["<strong>-er / ¨-er</strong>", "das Bild / das Buch", "die Bild<strong>er</strong> / die B<strong>ü</strong>ch<strong>er</strong>", "Short neuter nouns"]
          ]
        },
        tip: "In the plural, the definite article is ALWAYS <strong>die</strong> regardless of the noun's singular gender!"
      }
    ]
  },

  // =========================================================================
  // KAPITEL 3: IN DER STADT
  // =========================================================================
  {
    id: "spektrum-3",
    num: 3,
    source: "spektrum",
    code: "Kapitel 3",
    title: "In der Stadt",
    subtitle: "Ordering at a Café, City Places, Hotels, Forms & Short Emails",
    color: "#059669",
    icon: "🏙️",
    bookPages: "49–70",
    summary: "Order drinks and food in a café, navigate places in a German city, book a hotel room, fill out registration forms, and write short emails. Introduces the Akkusativ case, möchte + Satzklammer, and the past tense of sein (war).",
    nouns: [
      // Im Café: Getränke & Speisen
      { art: "das", sg: "Café", pl: "die Cafés", akk: "das Café", dat: "dem Café", en: "café / coffee shop", cat: "Im Café", ex: "Wir treffen uns im Café.", extra: false },
      { art: "der", sg: "Kaffee", pl: "die Kaffees", akk: "den Kaffee", dat: "dem Kaffee", en: "coffee", cat: "Im Café", ex: "Ich brauche jetzt einen Kaffee.", extra: false },
      { art: "der", sg: "Tee", pl: "die Tees", akk: "den Tee", dat: "dem Tee", en: "tea", cat: "Im Café", ex: "Ich trinke einen Tee.", extra: false },
      { art: "das", sg: "Wasser", pl: "— (singular)", akk: "das Wasser", dat: "dem Wasser", en: "water", cat: "Im Café", ex: "Ich nehme ein Wasser.", extra: false },
      { art: "der", sg: "Orangensaft", pl: "die Orangensäfte", akk: "den Orangensaft", dat: "dem Orangensaft", en: "orange juice", cat: "Im Café", ex: "Ich möchte bitte einen Orangensaft.", extra: false },
      { art: "die", sg: "Limonade", pl: "die Limonaden", akk: "die Limonade", dat: "der Limonade", en: "lemonade / soda", cat: "Im Café", ex: "Möchtest du eine Limonade?", extra: false },
      { art: "das", sg: "Bier", pl: "die Biere", akk: "das Bier", dat: "dem Bier", en: "beer", cat: "Im Café", ex: "Möchtest du heute ein Bier trinken?", extra: false },
      { art: "die", sg: "Milch", pl: "— (singular)", akk: "die Milch", dat: "der Milch", en: "milk", cat: "Im Café", ex: "Ich möchte einen Kaffee mit Milch.", extra: false },
      { art: "der", sg: "Zucker", pl: "— (singular)", akk: "den Zucker", dat: "dem Zucker", en: "sugar", cat: "Im Café", ex: "Ich trinke Kaffee ohne Zucker.", extra: false },
      { art: "das", sg: "Brötchen", pl: "die Brötchen", akk: "das Brötchen", dat: "dem Brötchen", en: "bread roll", cat: "Im Café", ex: "Ich esse ein Brötchen mit Käse.", extra: false },
      { art: "die", sg: "Suppe", pl: "die Suppen", akk: "die Suppe", dat: "der Suppe", en: "soup", cat: "Im Café", ex: "Die Suppe ist sehr lecker.", extra: false },
      { art: "das", sg: "Schnitzel", pl: "die Schnitzel", akk: "das Schnitzel", dat: "dem Schnitzel", en: "schnitzel (breaded cutlet)", cat: "Im Café", ex: "Dann essen wir jetzt ein Schnitzel.", extra: false },
      { art: "die", sg: "Currywurst", pl: "die Currywürste", akk: "die Currywurst", dat: "der Currywurst", en: "currywurst (sausage with curry sauce)", cat: "Im Café", ex: "Er nimmt eine Currywurst.", extra: false },
      { art: "der", sg: "Salat", pl: "die Salate", akk: "den Salat", dat: "dem Salat", en: "salad", cat: "Im Café", ex: "Ich möchte einen Salat.", extra: false },
      { art: "der", sg: "Schokoladenkuchen", pl: "die Schokoladenkuchen", akk: "den Schokoladenkuchen", dat: "dem Schokoladenkuchen", en: "chocolate cake", cat: "Im Café", ex: "Möchtest du wirklich keinen Schokoladenkuchen?", extra: false },
      { art: "das", sg: "Stück", pl: "die Stücke", akk: "das Stück", dat: "dem Stück", en: "piece / slice", cat: "Im Café", ex: "Wie viel kostet ein Stück Käsekuchen?", extra: false },
      // In der Stadt: Orte & Gebäude
      { art: "die", sg: "Stadt", pl: "die Städte", akk: "die Stadt", dat: "der Stadt", en: "city / town", cat: "In der Stadt", ex: "Die Stadt liegt in der Mitte von Deutschland.", extra: false },
      { art: "das", sg: "Zentrum", pl: "die Zentren", akk: "das Zentrum", dat: "dem Zentrum", en: "city center / downtown", cat: "In der Stadt", ex: "Welche Hotels gibt es im Zentrum?", extra: false },
      { art: "der", sg: "Bahnhof", pl: "die Bahnhöfe", akk: "den Bahnhof", dat: "dem Bahnhof", en: "train station", cat: "In der Stadt", ex: "Paul kauft Fahrkarten am Bahnhof.", extra: false },
      { art: "der", sg: "Flughafen", pl: "die Flughäfen", akk: "den Flughafen", dat: "dem Flughafen", en: "airport", cat: "In der Stadt", ex: "Frankfurt hat einen großen Flughafen.", extra: false },
      { art: "die", sg: "Bank", pl: "die Banken", akk: "die Bank", dat: "der Bank", en: "bank", cat: "In der Stadt", ex: "Paul sucht eine Bank. Er möchte Geld abheben.", extra: false },
      { art: "die", sg: "Apotheke", pl: "die Apotheken", akk: "die Apotheke", dat: "der Apotheke", en: "pharmacy", cat: "In der Stadt", ex: "In der Apotheke kauft er Medikamente.", extra: false },
      { art: "der", sg: "Supermarkt", pl: "die Supermärkte", akk: "den Supermarkt", dat: "dem Supermarkt", en: "supermarket", cat: "In der Stadt", ex: "Der Supermarkt ist direkt neben dem Hotel.", extra: false },
      { art: "das", sg: "Museum", pl: "die Museen", akk: "das Museum", dat: "dem Museum", en: "museum", cat: "In der Stadt", ex: "Petra und Andreas gehen ins Museum.", extra: false },
      { art: "das", sg: "Theater", pl: "die Theater", akk: "das Theater", dat: "dem Theater", en: "theater", cat: "In der Stadt", ex: "Möchtest du heute Abend ins Theater gehen?", extra: false },
      { art: "das", sg: "Kino", pl: "die Kinos", akk: "das Kino", dat: "dem Kino", en: "cinema / movie theater", cat: "In der Stadt", ex: "Danach gehen wir ins Kino.", extra: false },
      { art: "das", sg: "Restaurant", pl: "die Restaurants", akk: "das Restaurant", dat: "dem Restaurant", en: "restaurant", cat: "In der Stadt", ex: "Wir essen abends im Restaurant.", extra: false },
      { art: "der", sg: "Parkplatz", pl: "die Parkplätze", akk: "den Parkplatz", dat: "dem Parkplatz", en: "parking space / parking lot", cat: "In der Stadt", ex: "Otto sucht einen Parkplatz.", extra: false },
      { art: "die", sg: "Touristeninformation", pl: "die Touristeninformationen", akk: "die Touristeninformation", dat: "der Touristeninformation", en: "tourist information office", cat: "In der Stadt", ex: "Schreiben Sie eine E-Mail an die Touristeninformation.", extra: false },
      { art: "die", sg: "Konferenz", pl: "die Konferenzen", akk: "die Konferenz", dat: "der Konferenz", en: "conference", cat: "In der Stadt", ex: "Andreas besucht eine Konferenz in Frankfurt.", extra: false },
      { art: "die", sg: "Fahrkarte", pl: "die Fahrkarten", akk: "die Fahrkarte", dat: "der Fahrkarte", en: "ticket (transit/train)", cat: "In der Stadt", ex: "Ich möchte zwei Fahrkarten kaufen.", extra: false },
      // Im Hotel & Formular
      { art: "das", sg: "Hotel", pl: "die Hotels", akk: "das Hotel", dat: "dem Hotel", en: "hotel", cat: "Im Hotel", ex: "Andreas übernachtet im Hotel Europa.", extra: false },
      { art: "das", sg: "Einzelzimmer", pl: "die Einzelzimmer", akk: "das Einzelzimmer", dat: "dem Einzelzimmer", en: "single room", cat: "Im Hotel", ex: "Ich möchte bitte ein Einzelzimmer für zwei Nächte.", extra: false },
      { art: "das", sg: "Doppelzimmer", pl: "die Doppelzimmer", akk: "das Doppelzimmer", dat: "dem Doppelzimmer", en: "double room", cat: "Im Hotel", ex: "Haben Sie noch ein Doppelzimmer frei?", extra: false },
      { art: "die", sg: "Reservierung", pl: "die Reservierungen", akk: "die Reservierung", dat: "der Reservierung", en: "reservation / booking", cat: "Im Hotel", ex: "Ich habe keine Reservierung.", extra: false },
      { art: "das", sg: "Frühstück", pl: "— (singular)", akk: "das Frühstück", dat: "dem Frühstück", en: "breakfast", cat: "Im Hotel", ex: "Ist der Preis mit Frühstück?", extra: false },
      { art: "die", sg: "Kreditkarte", pl: "die Kreditkarten", akk: "die Kreditkarte", dat: "der Kreditkarte", en: "credit card", cat: "Im Hotel", ex: "Ich zahle mit Kreditkarte.", extra: false },
      { art: "die", sg: "Zimmerkarte", pl: "die Zimmerkarten", akk: "die Zimmerkarte", dat: "der Zimmerkarte", en: "room keycard", cat: "Im Hotel", ex: "Der WLAN-Code steht auf der Zimmerkarte.", extra: false }
    ],
    verbs: [
      { inf: "abheben", en: "to withdraw (money)", type: "Separable", caseGov: "+ Akk.", ich: "hebe ab", du: "hebst ab", er: "hebt ab", wir: "heben ab", ihr: "hebt ab", sie: "heben ab", imp: "Heb ab! / Heben Sie ab!", prt: "hob ab", ex: "Paul möchte Geld abheben.", extra: false },
      { inf: "besuchen", en: "to visit / attend", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "besuche", du: "besuchst", er: "besucht", wir: "besuchen", ihr: "besucht", sie: "besuchen", imp: "Besuch! / Besuchen Sie!", prt: "besuchte", ex: "Andreas besucht eine Konferenz.", extra: false },
      { inf: "bleiben", en: "to stay / remain", type: "Regular", caseGov: "—", ich: "bleibe", du: "bleibst", er: "bleibt", wir: "bleiben", ihr: "bleibt", sie: "bleiben", imp: "Bleib! / Bleiben Sie!", prt: "blieb", ex: "Wie lange möchten Sie bleiben?", extra: false },
      { inf: "brauchen", en: "to need", type: "Regular", caseGov: "+ Akk.", ich: "brauche", du: "brauchst", er: "braucht", wir: "brauchen", ihr: "braucht", sie: "brauchen", imp: "—", prt: "brauchte", ex: "Ich brauche jetzt einen Kaffee.", extra: false },
      { inf: "essen", en: "to eat", type: "Vowel Change (e→i)", caseGov: "+ Akk.", ich: "esse", du: "isst", er: "isst", wir: "essen", ihr: "esst", sie: "essen", imp: "Iss! / Essen Sie!", prt: "aß", ex: "Isst du auch ein Stück Käsekuchen?", extra: false },
      { inf: "fahren", en: "to drive / travel / go (by vehicle)", type: "Vowel Change (a→ä)", caseGov: "nach/in + Dat./Akk.", ich: "fahre", du: "fährst", er: "fährt", wir: "fahren", ihr: "fahrt", sie: "fahren", imp: "Fahr! / Fahren Sie!", prt: "fuhr", ex: "Andreas fährt morgen nach Basel.", extra: false },
      { inf: "finden", en: "to find / think (opinion)", type: "Regular (-e-)", caseGov: "+ Akk.", ich: "finde", du: "findest", er: "findet", wir: "finden", ihr: "findet", sie: "finden", imp: "Find(e)! / Finden Sie!", prt: "fand", ex: "Wie findest du die Tasche? — Schön.", extra: false },
      { inf: "geben", en: "to give (es gibt = there is/are)", type: "Vowel Change (e→i)", caseGov: "+ Akk.", ich: "gebe", du: "gibst", er: "gibt", wir: "geben", ihr: "gebt", sie: "geben", imp: "Gib! / Geben Sie!", prt: "gab", ex: "Gibt es WLAN?", extra: false },
      { inf: "gehen", en: "to go / walk", type: "Regular", caseGov: "in + Akk.", ich: "gehe", du: "gehst", er: "geht", wir: "gehen", ihr: "geht", sie: "gehen", imp: "Geh! / Gehen Sie!", prt: "ging", ex: "Petra und Andreas gehen ins Museum.", extra: false },
      { inf: "kaufen", en: "to buy", type: "Regular", caseGov: "+ Akk.", ich: "kaufe", du: "kaufst", er: "kauft", wir: "kaufen", ihr: "kauft", sie: "kaufen", imp: "Kauf! / Kaufen Sie!", prt: "kaufte", ex: "Paul kauft Medikamente.", extra: false },
      { inf: "kosten", en: "to cost", type: "Regular (-e-)", caseGov: "+ Akk.", ich: "koste", du: "kostest", er: "kostet", wir: "kosten", ihr: "kostet", sie: "kosten", imp: "—", prt: "kostete", ex: "Was kostet ein Stück Käsekuchen?", extra: false },
      { inf: "landen", en: "to land", type: "Regular (-e-)", caseGov: "in + Dat.", ich: "lande", du: "landest", er: "landet", wir: "landen", ihr: "landet", sie: "landen", imp: "Lande! / Landen Sie!", prt: "landete", ex: "In Frankfurt landen viele Flugzeuge.", extra: false },
      { inf: "möchte", en: "would like (polite wish)", type: "Modal (Konjunktiv II of mögen)", caseGov: "+ Akk. / Infinitiv", ich: "möchte", du: "möchtest", er: "möchte", wir: "möchten", ihr: "möchtet", sie: "möchten", imp: "—", prt: "wollte", ex: "Was möchten Sie trinken?", extra: false },
      { inf: "nehmen", en: "to take / order", type: "Vowel Change (e→i, mm)", caseGov: "+ Akk.", ich: "nehme", du: "nimmst", er: "nimmt", wir: "nehmen", ihr: "nehmt", sie: "nehmen", imp: "Nimm! / Nehmen Sie!", prt: "nahm", ex: "Ich nehme einen Tee.", extra: false },
      { inf: "reden", en: "to talk / chat", type: "Regular (-e-)", caseGov: "über + Akk.", ich: "rede", du: "redest", er: "redet", wir: "reden", ihr: "redet", sie: "reden", imp: "Rede! / Reden Sie!", prt: "redete", ex: "Petra und Andreas reden über ihre Arbeit.", extra: false },
      { inf: "sehen", en: "to see", type: "Vowel Change (e→ie)", caseGov: "+ Akk.", ich: "sehe", du: "siehst", er: "sieht", wir: "sehen", ihr: "seht", sie: "sehen", imp: "Sieh! / Sehen Sie!", prt: "sah", ex: "Im Städel Museum sehen die Besucher über 1 000 Gemälde.", extra: false },
      { inf: "trinken", en: "to drink", type: "Regular", caseGov: "+ Akk.", ich: "trinke", du: "trinkst", er: "trinkt", wir: "trinken", ihr: "trinkt", sie: "trinken", imp: "Trink! / Trinken Sie!", prt: "trank", ex: "Emma und Hilde trinken Kaffee.", extra: false },
      { inf: "übernachten", en: "to stay overnight", type: "Regular (-e-, Inseparable)", caseGov: "in + Dat.", ich: "übernachte", du: "übernachtest", er: "übernachtet", wir: "übernachten", ihr: "übernachtet", sie: "übernachten", imp: "Übernachte! / Übernachten Sie!", prt: "übernachtete", ex: "Andreas übernachtet im Hotel Europa.", extra: false },
      { inf: "zahlen / bezahlen", en: "to pay", type: "Regular", caseGov: "+ Akk. / mit + Dat.", ich: "zahle", du: "zahlst", er: "zahlt", wir: "zahlen", ihr: "zahlt", sie: "zahlen", imp: "Zahl! / Zahlen Sie!", prt: "zahlte", ex: "Ich zahle bar oder mit Kreditkarte.", extra: false }
    ],
    expressions: [
      { de: "Was möchten Sie trinken? — Ich möchte bitte einen Orangensaft. / Ich nehme ein Wasser.", en: "What would you like to drink? — I'd like an orange juice, please. / I'll have a water.", note: "Standard polite ordering in a café.", extra: false },
      { de: "Möchtest du wirklich keinen Schokoladenkuchen? — Doch, ich nehme ein Stück.", en: "Do you really not want any chocolate cake? — Yes I do, I'll take a slice.", note: "Use Doch (not Ja) to contradict a negative question!", extra: false },
      { de: "Wir möchten gern zahlen. — Zusammen oder getrennt? — Das macht zusammen 8,60 Euro.", en: "We would like to pay. — Together or separately? — That comes to 8.60 euros altogether.", note: "Essential restaurant/café payment exchange.", extra: false },
      { de: "Ich möchte bitte ein Einzel-/Doppelzimmer für zwei Nächte. Ich habe keine Reservierung.", en: "I would like a single/double room for two nights, please. I don't have a reservation.", note: "Checking into a hotel.", extra: false },
      { de: "Was kostet das Zimmer pro Nacht? Ist der Preis mit Frühstück? Gibt es WLAN?", en: "How much is the room per night? Is breakfast included? Is there Wi-Fi?", note: "Key hotel reception questions.", extra: false },
      { de: "Ich zahle bar / mit Kreditkarte.", en: "I'll pay in cash / by credit card.", note: "Payment methods.", extra: false },
      { de: "So eine Überraschung! / Ja, das stimmt! / Prima Idee! Das machen wir!", en: "What a surprise! / Yes, that's right! / Great idea! Let's do that!", note: "Natural conversational reactions (Book p. 67).", extra: false },
      { de: "Warst du schon mal in München? — Ja, da war ich schon. / Nein, da war ich noch nicht. / Keine Ahnung.", en: "Have you ever been to Munich? — Yes, I've been there. / No, I haven't been there yet. / No idea.", note: "Using Präteritum of sein (war) in everyday speech.", extra: false },
      { de: "Sehr geehrte Damen und Herren, ... Mit freundlichen Grüßen", en: "Dear Sir or Madam, ... Kind regards / Sincerely", note: "Formal email salutation and sign-off (e.g., to Tourist Info or a hotel).", extra: false },
      { de: "Lieber (Klaus), / Liebe (Clara), ... Schöne/Liebe Grüße / Bis bald", en: "Dear Klaus / Dear Clara, ... Best/Warm regards / See you soon", note: "Informal email salutation and sign-off to friends.", extra: false }
    ],
    grammar: [
      {
        title: "1. Nomen und Artikel: Nominativ vs. Akkusativ",
        badge: "Core",
        explanation: "Direct objects of verbs like <em>trinken, essen, nehmen, brauchen, kaufen, suchen, haben</em> stand in the <strong>Akkusativ</strong>. Good news: ONLY <strong>masculine singular</strong> changes (<code>der → den</code>, <code>ein → einen</code>, <code>kein → keinen</code>)!",
        table: {
          headers: ["Kasus", "Maskulin (Kaffee)", "Feminin (Limonade)", "Neutral (Wasser)", "Plural (Limonaden)"],
          rows: [
            ["<strong>Nominativ</strong> (Subject)", "<strong>der / ein / kein</strong> Kaffee", "die / eine / keine Limonade", "das / ein / kein Wasser", "die / — / keine Limonaden"],
            ["<strong>Akkusativ</strong> (Object)", "<strong>den / einen / keinen</strong> Kaffee", "die / eine / keine Limonade", "das / ein / kein Wasser", "die / — / keine Limonaden"]
          ]
        },
        tip: "Memorize the golden A1 rule: <strong>Akkusativ = Masculine gets -en</strong> (<em>den, einen, keinen, meinen</em>). Feminine, neuter, and plural stay unchanged!"
      },
      {
        title: "2. Verb 'möchte' & Satzklammer (Sentence Bracket)",
        badge: "Essential",
        explanation: "<code>möchte</code> acts like a modal verb: <em>ich</em> and <em>er/sie/es</em> are identical (<strong>möchte</strong>, no <code>-t</code>!). When paired with a second verb, <code>möchte</code> stays in Position 2 and the second verb goes to the <strong>very end</strong> as an infinitive.",
        table: {
          headers: ["Sentence Type", "Position 1", "Position 2 (möchte)", "Mittelfeld", "Satzende (Infinitiv)"],
          rows: [
            ["<strong>Aussagesatz</strong> (no 2nd verb)", "Ich", "<strong>möchte</strong>", "gern einen Kaffee.", "—"],
            ["<strong>Aussagesatz</strong> (with 2nd verb)", "Ich", "<strong>möchte</strong>", "gern einen Kaffee", "<strong>trinken</strong>."],
            ["<strong>W-Frage</strong>", "Was", "<strong>möchten</strong>", "Sie", "<strong>trinken</strong>?"],
            ["<strong>Ja-Nein-Frage</strong>", "<strong>Möchten</strong>", "Sie", "einen Kaffee", "<strong>trinken</strong>?"]
          ]
        },
        tip: "Conjugation of <em>möchte</em>: ich <strong>möchte</strong>, du <strong>möchtest</strong>, er/sie/es <strong>möchte</strong>, wir <strong>möchten</strong>, ihr <strong>möchtet</strong>, sie/Sie <strong>möchten</strong>."
      },
      {
        title: "3. Vergangenheit von 'sein' (Präteritum: war)",
        badge: "Core",
        explanation: "To talk about the past with <code>sein</code>, German normally uses the simple past (<strong>Präteritum</strong>) even in spoken conversation.",
        table: {
          headers: ["Pronomen", "Präsens (Present)", "Präteritum (Past)", "Example"],
          rows: [
            ["<strong>ich</strong>", "bin", "<strong>war</strong>", "Ich <strong>war</strong> gestern im Museum."],
            ["<strong>du</strong>", "bist", "<strong>warst</strong>", "<strong>Warst</strong> du schon mal in München?"],
            ["<strong>er / sie / es</strong>", "ist", "<strong>war</strong>", "Das Bild <strong>war</strong> wunderbar."],
            ["<strong>wir</strong>", "sind", "<strong>waren</strong>", "Wir <strong>waren</strong> im Hotel Europa."],
            ["<strong>ihr</strong>", "seid", "<strong>wart</strong>", "<strong>Wart</strong> ihr in Frankfurt?"],
            ["<strong>sie / Sie</strong>", "sind", "<strong>waren</strong>", "Die Bilder <strong>waren</strong> fantastisch."]
          ]
        },
        tip: "Just like <em>möchte</em>, <strong>ich</strong> and <strong>er/sie/es</strong> share the exact same form: <code>war</code>."
      },
      {
        title: "4. Wichtige Präpositionen & Zeitadverbien (Kapitel 3)",
        badge: "Expression",
        explanation: "Key prepositions and contractions from Kapitel 3 Übersichten (Book p. 69):",
        table: {
          headers: ["Präposition", "Contraction / Usage", "Example"],
          rows: [
            ["<strong>in</strong>", "<code>in + das = ins</code> (direction) / <code>in + dem = im</code> (location)", "Sie gehen <strong>ins</strong> Museum. / Ich wohne <strong>im</strong> Zentrum."],
            ["<strong>mit</strong>", "with / by (payment, ingredients)", "Ich zahle <strong>mit</strong> Kreditkarte. / Kaffee <strong>mit</strong> Milch."],
            ["<strong>ohne</strong>", "without (+ Akk.)", "Ich möchte einen Kaffee <strong>ohne</strong> Milch und Zucker."],
            ["<strong>nach</strong>", "to (cities & countries without article)", "Morgen fahre ich <strong>nach</strong> Berlin."],
            ["<strong>über</strong>", "about (topic with reden/lesen)", "Petra und Andreas reden <strong>über</strong> ihre Arbeit."]
          ]
        },
        tip: "Watch the sequence adverbs: <strong>jetzt</strong> (now) → <strong>gleich</strong> (right away) → <strong>danach</strong> (afterwards); and <strong>hier</strong> (here) vs. <strong>dort</strong> (there)."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 4: VON MORGENS BIS ABENDS
  // =========================================================================
  {
    id: "spektrum-4",
    num: 4,
    source: "spektrum",
    code: "Kapitel 4",
    title: "Von morgens bis abends",
    subtitle: "Telling Time, Daily Routine, Separable Verbs, können & Phone Calls",
    color: "#d97706",
    icon: "⏰",
    bookPages: "71–92",
    summary: "Tell time, ask about schedules and durations, describe your daily routine from morning to night, and handle business phone calls. Introduces the modal verb können, separable vs. inseparable prefix verbs, sentence brackets, and time prepositions (am, um, von ... bis).",
    nouns: [
      // Zeit, Tage & Tageszeiten
      { art: "die", sg: "Uhrzeit", pl: "die Uhrzeiten", akk: "die Uhrzeit", dat: "der Uhrzeit", en: "time of day / clock time", cat: "Zeit & Kalender", ex: "Hören Sie und ergänzen Sie die Uhrzeit.", extra: false },
      { art: "die", sg: "Stunde", pl: "die Stunden", akk: "die Stunde", dat: "der Stunde", en: "hour", cat: "Zeit & Kalender", ex: "Das Konzert dauert drei Stunden.", extra: false },
      { art: "die", sg: "Minute", pl: "die Minuten", akk: "die Minute", dat: "der Minute", en: "minute", cat: "Zeit & Kalender", ex: "Es ist 5 Minuten nach 12.", extra: false },
      { art: "die", sg: "Sekunde", pl: "die Sekunden", akk: "die Sekunde", dat: "der Sekunde", en: "second", cat: "Zeit & Kalender", ex: "Eine Minute hat 60 Sekunden.", extra: false },
      { art: "die", sg: "Woche", pl: "die Wochen", akk: "die Woche", dat: "der Woche", en: "week", cat: "Zeit & Kalender", ex: "Ein Jahr hat 52 Wochen.", extra: false },
      { art: "der", sg: "Monat", pl: "die Monate", akk: "den Monat", dat: "dem Monat", en: "month", cat: "Zeit & Kalender", ex: "Ein Jahr hat 12 Monate.", extra: false },
      { art: "das", sg: "Jahr", pl: "die Jahre", akk: "das Jahr", dat: "dem Jahr", en: "year", cat: "Zeit & Kalender", ex: "Ein Jahr hat 365 Tage.", extra: false },
      { art: "die", sg: "Zeit", pl: "die Zeiten", akk: "die Zeit", dat: "der Zeit", en: "time", cat: "Zeit & Kalender", ex: "Wann hast du am Freitag Zeit?", extra: false },
      { art: "der", sg: "Arbeitstag", pl: "die Arbeitstage", akk: "den Arbeitstag", dat: "dem Arbeitstag", en: "workday / weekday", cat: "Tage & Tageszeiten", ex: "Die Arbeitstage sind Montag bis Freitag.", extra: false },
      { art: "das", sg: "Wochenende", pl: "die Wochenenden", akk: "das Wochenende", dat: "dem Wochenende", en: "weekend", cat: "Tage & Tageszeiten", ex: "Am Wochenende feiern wir gern Partys.", extra: false },
      { art: "der", sg: "Montag", pl: "die Montage", akk: "den Montag", dat: "dem Montag", en: "Monday", cat: "Tage & Tageszeiten", ex: "Was machst du am Montag um 11.00 Uhr?", extra: false },
      { art: "der", sg: "Dienstag", pl: "die Dienstage", akk: "den Dienstag", dat: "dem Dienstag", en: "Tuesday", cat: "Tage & Tageszeiten", ex: "Am Dienstag habe ich Deutschkurs.", extra: false },
      { art: "der", sg: "Mittwoch", pl: "die Mittwoche", akk: "den Mittwoch", dat: "dem Mittwoch", en: "Wednesday", cat: "Tage & Tageszeiten", ex: "Vielleicht können wir am Mittwoch ins Museum gehen.", extra: false },
      { art: "der", sg: "Donnerstag", pl: "die Donnerstage", akk: "den Donnerstag", dat: "dem Donnerstag", en: "Thursday", cat: "Tage & Tageszeiten", ex: "Am Donnerstag fahre ich nach Köln.", extra: false },
      { art: "der", sg: "Freitag", pl: "die Freitage", akk: "den Freitag", dat: "dem Freitag", en: "Friday", cat: "Tage & Tageszeiten", ex: "Am Freitag kann ich leider nicht.", extra: false },
      { art: "der", sg: "Samstag", pl: "die Samstage", akk: "den Samstag", dat: "dem Samstag", en: "Saturday (North/East: der Sonnabend)", cat: "Tage & Tageszeiten", ex: "Am Samstag kochen wir zusammen.", extra: false },
      { art: "der", sg: "Sonntag", pl: "die Sonntage", akk: "den Sonntag", dat: "dem Sonntag", en: "Sunday", cat: "Tage & Tageszeiten", ex: "Am Sonntag schlafe ich lange.", extra: false },
      { art: "der", sg: "Vormittag", pl: "die Vormittage", akk: "den Vormittag", dat: "dem Vormittag", en: "late morning (9–12)", cat: "Tage & Tageszeiten", ex: "Am Mittwochvormittag bin ich im Büro.", extra: false },
      { art: "der", sg: "Mittag", pl: "die Mittage", akk: "den Mittag", dat: "dem Mittag", en: "noon / midday", cat: "Tage & Tageszeiten", ex: "Mittags mache ich Pause.", extra: false },
      { art: "der", sg: "Nachmittag", pl: "die Nachmittage", akk: "den Nachmittag", dat: "dem Nachmittag", en: "afternoon", cat: "Tage & Tageszeiten", ex: "Am Montagnachmittag habe ich eine Besprechung.", extra: false },
      // Tagesablauf, Arbeit & Uni
      { art: "der", sg: "Tagesablauf", pl: "die Tagesabläufe", akk: "den Tagesablauf", dat: "dem Tagesablauf", en: "daily routine / schedule", cat: "Alltag & Arbeit", ex: "Beschreiben Sie Ihren Tagesablauf.", extra: false },
      { art: "das", sg: "Büro", pl: "die Büros", akk: "das Büro", dat: "dem Büro", en: "office", cat: "Alltag & Arbeit", ex: "Um 8.00 Uhr fährt Martina ins Büro.", extra: false },
      { art: "der", sg: "Bericht", pl: "die Berichte", akk: "den Bericht", dat: "dem Bericht", en: "report", cat: "Alltag & Arbeit", ex: "Sie schreibt viele E-Mails und Berichte.", extra: false },
      { art: "der", sg: "Kollege", pl: "die Kollegen", fem: "die Kollegin (Pl. -innen)", akk: "den Kollegen", dat: "dem Kollegen", en: "colleague / coworker", cat: "Alltag & Arbeit", ex: "Sie ruft manchmal Kollegen an.", extra: false },
      { art: "die", sg: "Mittagspause", pl: "die Mittagspausen", akk: "die Mittagspause", dat: "der Mittagspause", en: "lunch break", cat: "Alltag & Arbeit", ex: "Um 12.00 Uhr macht sie Mittagspause.", extra: false },
      { art: "die", sg: "Universität", pl: "die Universitäten", akk: "die Universität", dat: "der Universität", en: "university", cat: "Alltag & Arbeit", ex: "Um 9.00 Uhr geht Jonas in die Universität.", extra: false },
      { art: "die", sg: "Vorlesung", pl: "die Vorlesungen", akk: "die Vorlesung", dat: "der Vorlesung", en: "lecture", cat: "Alltag & Arbeit", ex: "Er besucht Vorlesungen und Seminare.", extra: false },
      { art: "das", sg: "Praktikum", pl: "die Praktika", akk: "das Praktikum", dat: "dem Praktikum", en: "internship", cat: "Alltag & Arbeit", ex: "Er macht auch ein Praktikum.", extra: false },
      { art: "die", sg: "Bibliothek", pl: "die Bibliotheken", akk: "die Bibliothek", dat: "der Bibliothek", en: "library", cat: "Alltag & Arbeit", ex: "Abends sitzt er in der Bibliothek.", extra: false },
      { art: "die", sg: "Prüfung", pl: "die Prüfungen", akk: "die Prüfung", dat: "der Prüfung", en: "exam / test", cat: "Alltag & Arbeit", ex: "Peter lernt für die Prüfung.", extra: false },
      { art: "das", sg: "Konzert", pl: "die Konzerte", akk: "das Konzert", dat: "dem Konzert", en: "concert", cat: "Freizeit & Telefon", ex: "Das Konzert dauert zwei Stunden.", extra: false },
      { art: "der", sg: "Sport", pl: "— (singular)", akk: "den Sport", dat: "dem Sport", en: "sport / exercise", cat: "Freizeit & Telefon", ex: "Die Österreicher treiben viel Sport.", extra: false },
      { art: "das", sg: "Telefongespräch", pl: "die Telefongespräche", akk: "das Telefongespräch", dat: "dem Telefongespräch", en: "phone call", cat: "Freizeit & Telefon", ex: "Spielen Sie das Telefongespräch.", extra: false },
      { art: "die", sg: "Projektidee", pl: "die Projektideen", akk: "die Projektidee", dat: "der Projektidee", en: "project idea", cat: "Freizeit & Telefon", ex: "Otto stellt seine Projektidee vor.", extra: false }
    ],
    verbs: [
      { inf: "analysieren", en: "to analyze", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "analysiere", du: "analysierst", er: "analysiert", wir: "analysieren", ihr: "analysiert", sie: "analysieren", imp: "Analysier! / Analysieren Sie!", prt: "analysierte", ex: "Martina analysiert Daten.", extra: false },
      { inf: "anfangen", en: "to begin / start", type: "Separable + Vowel (a→ä)", caseGov: "mit + Dat. / + Akk.", ich: "fange an", du: "fängst an", er: "fängt an", wir: "fangen an", ihr: "fangt an", sie: "fangen an", imp: "Fang an! / Fangen Sie an!", prt: "fing an", ex: "Wann fängt die Telekonferenz an?", extra: false },
      { inf: "anrufen", en: "to call (on the phone)", type: "Separable", caseGov: "+ Akk.", ich: "rufe an", du: "rufst an", er: "ruft an", wir: "rufen an", ihr: "ruft an", sie: "rufen an", imp: "Ruf an! / Rufen Sie an!", prt: "rief an", ex: "Martina ruft manchmal Kollegen an.", extra: false },
      { inf: "aufstehen", en: "to get up / wake up", type: "Separable", caseGov: "—", ich: "stehe auf", du: "stehst auf", er: "steht auf", wir: "stehen auf", ihr: "steht auf", sie: "stehen auf", imp: "Steh auf! / Stehen Sie auf!", prt: "stand auf", ex: "Er steht um 9.00 Uhr auf.", extra: false },
      { inf: "ausgehen", en: "to go out (for fun)", type: "Separable", caseGov: "—", ich: "gehe aus", du: "gehst aus", er: "geht aus", wir: "gehen aus", ihr: "geht aus", sie: "gehen aus", imp: "Geh aus! / Gehen Sie aus!", prt: "ging aus", ex: "Abends geht Jonas aus.", extra: false },
      { inf: "beginnen", en: "to begin / start", type: "Regular (Inseparable)", caseGov: "mit + Dat. / + Akk.", ich: "beginne", du: "beginnst", er: "beginnt", wir: "beginnen", ihr: "beginnt", sie: "beginnen", imp: "Beginn! / Beginnen Sie!", prt: "begann", ex: "Der Unterricht beginnt um 18.30 Uhr.", extra: false },
      { inf: "dauern", en: "to last / take (time)", type: "Regular", caseGov: "+ Akk. (duration)", ich: "dauere", du: "dauerst", er: "dauert", wir: "dauern", ihr: "dauert", sie: "dauern", imp: "—", prt: "dauerte", ex: "Das Konzert dauert zwei Stunden.", extra: false },
      { inf: "einkaufen", en: "to shop / go shopping", type: "Separable", caseGov: "+ Akk.", ich: "kaufe ein", du: "kaufst ein", er: "kauft ein", wir: "kaufen ein", ihr: "kauft ein", sie: "kaufen ein", imp: "Kauf ein! / Kaufen Sie ein!", prt: "kaufte ein", ex: "Martina kauft in der Stadt ein.", extra: false },
      { inf: "feiern", en: "to celebrate", type: "Regular (-ern)", caseGov: "+ Akk.", ich: "feiere", du: "feierst", er: "feiert", wir: "feiern", ihr: "feiert", sie: "feiern", imp: "Feier! / Feiern Sie!", prt: "feierte", ex: "Am Wochenende feiern wir gern Partys.", extra: false },
      { inf: "fernsehen", en: "to watch TV", type: "Separable + Vowel (e→ie)", caseGov: "—", ich: "sehe fern", du: "siehst fern", er: "sieht fern", wir: "sehen fern", ihr: "seht fern", sie: "sehen fern", imp: "Sieh fern! / Sehen Sie fern!", prt: "sah fern", ex: "Menschen in Österreich sehen durchschnittlich zwei Stunden fern.", extra: false },
      { inf: "frühstücken", en: "to have breakfast", type: "Regular", caseGov: "+ Akk.", ich: "frühstücke", du: "frühstückst", er: "frühstückt", wir: "frühstücken", ihr: "frühstückt", sie: "frühstücken", imp: "Frühstück! / Frühstücken Sie!", prt: "frühstückte", ex: "Jonas frühstückt in der Universität.", extra: false },
      { inf: "können", en: "can / to be able to", type: "Modal", caseGov: "+ Infinitiv", ich: "kann", du: "kannst", er: "kann", wir: "können", ihr: "könnt", sie: "können", imp: "—", prt: "konnte", ex: "Ich kann gut Tennis spielen.", extra: false },
      { inf: "recherchieren", en: "to research / look up", type: "Regular (-ieren)", caseGov: "in + Dat.", ich: "recherchiere", du: "recherchierst", er: "recherchiert", wir: "recherchieren", ihr: "recherchiert", sie: "recherchieren", imp: "Recherchier! / Recherchieren Sie!", prt: "recherchierte", ex: "Frau Eschenbach recherchiert im Internet.", extra: false },
      { inf: "schlafen", en: "to sleep", type: "Vowel Change (a→ä)", caseGov: "—", ich: "schlafe", du: "schläfst", er: "schläft", wir: "schlafen", ihr: "schlaft", sie: "schlafen", imp: "Schlaf! / Schlafen Sie!", prt: "schlief", ex: "Ein Mensch schläft etwa 24 Jahre und 4 Monate.", extra: false },
      { inf: "sitzen", en: "to sit", type: "Regular (-z)", caseGov: "in/auf + Dat.", ich: "sitze", du: "sitzt", er: "sitzt", wir: "sitzen", ihr: "sitzt", sie: "sitzen", imp: "Sitz! / Sitzen Sie!", prt: "saß", ex: "Von 18.00 bis 20.00 Uhr sitzt Jonas in der Bibliothek.", extra: false },
      { inf: "telefonieren", en: "to talk on the phone", type: "Regular (-ieren)", caseGov: "mit + Dat.", ich: "telefoniere", du: "telefonierst", er: "telefoniert", wir: "telefonieren", ihr: "telefoniert", sie: "telefonieren", imp: "Telefonier! / Telefonieren Sie!", prt: "telefonierte", ex: "Wann telefonierst du mit Klaus?", extra: false },
      { inf: "treiben", en: "to do (sport: Sport treiben)", type: "Regular", caseGov: "+ Akk.", ich: "treibe", du: "treibst", er: "treibt", wir: "treiben", ihr: "treibt", sie: "treiben", imp: "Treib! / Treiben Sie!", prt: "trieb", ex: "Viele Österreicher treiben Sport.", extra: false },
      { inf: "vorstellen", en: "to introduce / present", type: "Separable", caseGov: "+ Akk.", ich: "stelle vor", du: "stellst vor", er: "stellt vor", wir: "stellen vor", ihr: "stellt vor", sie: "stellen vor", imp: "Stell vor! / Stellen Sie vor!", prt: "stellte vor", ex: "Otto stellt seine Projektidee vor.", extra: false },
      { inf: "wiederholen", en: "to repeat / review", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "wiederhole", du: "wiederholst", er: "wiederholt", wir: "wiederholen", ihr: "wiederholt", sie: "wiederholen", imp: "Wiederhol! / Wiederholen Sie!", prt: "wiederholte", ex: "Ich wiederhole die Telefonnummer: 9 87 53 62.", extra: false }
    ],
    expressions: [
      { de: "Wie spät ist es? — Es ist 15.00 Uhr / Viertel vor zehn / Viertel nach zwölf / halb acht.", en: "What time is it? — It's 3:00 PM / quarter to ten / quarter past twelve / half past seven.", note: "Watch out: halb acht = 7:30 (halfway to eight!), NOT 8:30.", extra: false },
      { de: "Wann beginnt der Unterricht? — Um 18.30 Uhr. / Wie lange dauert das Konzert? — 3 Stunden.", en: "When does class start? — At 6:30 PM. / How long does the concert last? — 3 hours.", note: "Wann? → um + clock time; Wie lange? → duration without preposition.", extra: false },
      { de: "Wann ist die Besprechung zu Ende? — Sie ist um 16.30 Uhr zu Ende.", en: "When does the meeting end? — It ends at 4:30 PM.", note: "zu Ende sein = to be over / finished.", extra: false },
      { de: "Am Montag präsentiere ich von 11.00 Uhr bis 12.00 Uhr mein Projekt.", en: "On Monday I'm presenting my project from 11:00 to 12:00.", note: "am + day of week; von ... bis ... = from ... until ...", extra: false },
      { de: "Wann hast du am Freitag Zeit? — Am Freitag kann ich leider nicht.", en: "When do you have time on Friday? — Unfortunately I can't on Friday.", note: "Polite way to decline a meeting/plan (kann ich leider nicht).", extra: false },
      { de: "Vielleicht können wir am Mittwoch ins Museum gehen.", en: "Maybe we can go to the museum on Wednesday.", note: "Making a counter-suggestion with vielleicht + können.", extra: false },
      { de: "Guten Tag. Hier ist (Otto Gruber). Ich möchte bitte mit (Frau Lustig) sprechen.", en: "Hello. This is Otto Gruber. I would like to speak with Ms. Lustig, please.", note: "Standard German business phone opening (Hier ist..., not Ich bin...).", extra: false },
      { de: "Ist es dringend? — Ich möchte eine Projektidee vorstellen. Hat Frau Lustig morgen Zeit?", en: "Is it urgent? — I'd like to present a project idea. Does Ms. Lustig have time tomorrow?", note: "Stating the reason for a call.", extra: false },
      { de: "Sie können gerne am Montag wieder anrufen. — Auf Wiederhören!", en: "You're welcome to call back on Monday. — Goodbye! (on the phone)", note: "Always use Auf Wiederhören (not Auf Wiedersehen) on the phone!", extra: false },
      { de: "montags / dienstags / morgens / abends / nachts — manchmal / oft / meistens", en: "on Mondays / Tuesdays / in the mornings / evenings / at night — sometimes / often / mostly", note: "Adding -s to days/times of day makes them habitual adverbs (lowercase!).", extra: false }
    ],
    grammar: [
      {
        title: "1. Modalverb 'können' & Satzklammer",
        badge: "Core",
        explanation: "<code>können</code> expresses ability or possibility. Like all modal verbs, <em>ich</em> and <em>er/sie/es</em> have <strong>no personal ending</strong> (both are <code>kann</code>), and the main verb moves to the <strong>end of the sentence</strong> in the infinitive.",
        table: {
          headers: ["Pronomen", "können", "Sentence Example (Satzklammer)"],
          rows: [
            ["<strong>ich</strong>", "<strong>kann</strong>", "Ich <strong>kann</strong> gut Tennis <strong>spielen</strong>."],
            ["<strong>du</strong>", "<strong>kannst</strong>", "<strong>Kannst</strong> du heute ins Museum <strong>gehen</strong>?"],
            ["<strong>er / sie / es</strong>", "<strong>kann</strong>", "Andreas <strong>kann</strong> heute nicht <strong>kommen</strong>."],
            ["<strong>wir</strong>", "<strong>können</strong>", "Wann <strong>können</strong> wir ins Museum <strong>gehen</strong>?"],
            ["<strong>ihr</strong>", "<strong>könnt</strong>", "<strong>Könnt</strong> ihr am Freitag <strong>arbeiten</strong>?"],
            ["<strong>sie / Sie</strong>", "<strong>können</strong>", "Sie <strong>können</strong> gerne am Montag wieder <strong>anrufen</strong>."]
          ]
        },
        tip: "When the activity is obvious from context, German often drops the infinitive: <em>Am Freitag <strong>kann</strong> ich leider nicht (kommen).</em>"
      },
      {
        title: "2. Trennbare vs. nicht trennbare Verben (Prefix Verbs)",
        badge: "Essential",
        explanation: "<strong>Separable verbs</strong> (stressed prefixes like <code>an-, auf-, aus-, ein-, fern-, vor-</code>) split in the present tense: the conjugated stem stays in Position 2, and the prefix goes to the <strong>very end</strong>. <strong>Inseparable verbs</strong> (<code>be-, ent-, ver-</code> and many <code>unter-/über-</code>) NEVER split.",
        table: {
          headers: ["Type", "Infinitiv", "Position 1", "Position 2 (Verb)", "Mittelfeld", "Satzende (Präfix)"],
          rows: [
            ["<strong>Trennbar</strong>", "aufstehen", "Martina", "<strong>steht</strong>", "um 7.00 Uhr", "<strong>auf</strong>."],
            ["<strong>Trennbar</strong>", "einkaufen", "Sie", "<strong>kauft</strong>", "in der Stadt", "<strong>ein</strong>."],
            ["<strong>Trennbar</strong>", "anfangen", "Wann", "<strong>fängt</strong>", "die Konferenz", "<strong>an</strong>?"],
            ["<strong>Trennbar</strong>", "fernsehen", "Er", "<strong>sieht</strong>", "zwei Stunden", "<strong>fern</strong>."],
            ["<strong>Nicht trennbar</strong>", "beginnen", "Der Kurs", "<strong>beginnt</strong>", "um 18.30 Uhr.", "—"],
            ["<strong>Nicht trennbar</strong>", "unterrichten", "Sie", "<strong>unterrichtet</strong>", "Kinder.", "—"]
          ]
        },
        tip: "If a modal verb is in Position 2, the separable verb stays <strong>together</strong> as an infinitive at the end: <em>Ich kann morgen früh <strong>aufstehen</strong></em>."
      },
      {
        title: "3. Temporalangaben: am, um, von ... bis, vor, nach",
        badge: "Core",
        explanation: "Choose the right time preposition depending on whether you mean a day, a clock time, or a time span:",
        table: {
          headers: ["Präposition", "Use with ...", "Example"],
          rows: [
            ["<strong>am</strong> (an + dem)", "Days of the week, parts of the day, weekend", "Hast du <strong>am</strong> Montag / <strong>am</strong> Nachmittag / <strong>am</strong> Wochenende Zeit?"],
            ["<strong>in der</strong>", "Night (exception!)", "<strong>In der</strong> Nacht schlafe ich."],
            ["<strong>um</strong>", "Exact clock times", "Der Unterricht beginnt <strong>um</strong> 18.30 Uhr."],
            ["<strong>von ... bis</strong>", "Time ranges (from ... to)", "Ich arbeite <strong>von</strong> 9.00 <strong>bis</strong> 17.30 Uhr."],
            ["<strong>vor / nach</strong>", "Telling time (to / past)", "Es ist Viertel <strong>vor</strong> zehn. / Es ist 5 Minuten <strong>nach</strong> 12."]
          ]
        },
        tip: "Also note two common contractions from Kapitel 4: <code>an + dem = am</code> and <code>zu + dem = zum</code> (<em>Max geht <strong>zum</strong> Arzt</em>)."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 5: ESSEN UND TRINKEN
  // =========================================================================
  {
    id: "spektrum-5",
    num: 5,
    source: "spektrum",
    code: "Kapitel 5",
    title: "Essen und Trinken",
    subtitle: "Food & Drinks, Eating Habits, Kitchen, Restaurants & Specialties",
    color: "#e11d48",
    icon: "🍽️",
    bookPages: "93–112",
    summary: "Discuss eating habits in D-A-CH, groceries, kitchen items, restaurant ordering, table reservations, and regional specialties. Covers the verb mögen, polite hätte gern, compound nouns (Komposita), adjectives without articles (A1+), and nicht vs. kein- negation.",
    nouns: [
      // Lebensmittel: Obst, Gemüse & Getreide
      { art: "das", sg: "Lebensmittel", pl: "die Lebensmittel", akk: "das Lebensmittel", dat: "dem Lebensmittel", en: "foodstuff / grocery item", cat: "Lebensmittel", ex: "Welche Lebensmittel isst man oft in Ihrem Heimatland?", extra: false },
      { art: "das", sg: "Obst", pl: "— (singular)", akk: "das Obst", dat: "dem Obst", en: "fruit (collective)", cat: "Lebensmittel", ex: "Isst du gern Obst?", extra: false },
      { art: "der", sg: "Apfel", pl: "die Äpfel", akk: "den Apfel", dat: "dem Apfel", en: "apple", cat: "Lebensmittel", ex: "Gummibärchen haben Geschmack von Äpfeln.", extra: false },
      { art: "die", sg: "Banane", pl: "die Bananen", akk: "die Banane", dat: "der Banane", en: "banana", cat: "Lebensmittel", ex: "Ich esse morgens eine Banane.", extra: false },
      { art: "die", sg: "Birne", pl: "die Birnen", akk: "die Birne", dat: "der Birne", en: "pear", cat: "Lebensmittel", ex: "Obst: die Ananas, die Birne, die Banane.", extra: false },
      { art: "das", sg: "Gemüse", pl: "— (singular)", akk: "das Gemüse", dat: "dem Gemüse", en: "vegetables (collective)", cat: "Lebensmittel", ex: "Gemüse ist sehr gesund.", extra: false },
      { art: "die", sg: "Gurke", pl: "die Gurken", akk: "die Gurke", dat: "der Gurke", en: "cucumber", cat: "Lebensmittel", ex: "Für den Salat brauche ich eine Gurke.", extra: false },
      { art: "die", sg: "Zwiebel", pl: "die Zwiebeln", akk: "die Zwiebel", dat: "der Zwiebel", en: "onion", cat: "Lebensmittel", ex: "Gemüse: die Gurke, die Zwiebel, das Kraut.", extra: false },
      { art: "die", sg: "Kartoffel", pl: "die Kartoffeln", akk: "die Kartoffel", dat: "der Kartoffel", en: "potato", cat: "Lebensmittel", ex: "Ich esse als Hauptgericht Steak mit Kartoffeln.", extra: false },
      { art: "die", sg: "Tomate", pl: "die Tomaten", akk: "die Tomate", dat: "der Tomate", en: "tomato", cat: "Lebensmittel", ex: "Die Tomate + der Saft = der Tomatensaft.", extra: false },
      { art: "der", sg: "Reis", pl: "— (singular)", akk: "den Reis", dat: "dem Reis", en: "rice", cat: "Lebensmittel", ex: "Zum Fisch essen wir Reis.", extra: false },
      { art: "die", sg: "Nudeln", pl: "die Nudeln (Pl.)", akk: "die Nudeln", dat: "den Nudeln", en: "pasta / noodles", cat: "Lebensmittel", ex: "Lisa schmecken die Nudeln gut.", extra: false },
      { art: "das", sg: "Brot", pl: "die Brote", akk: "das Brot", dat: "dem Brot", en: "bread", cat: "Lebensmittel", ex: "Abends isst man in Deutschland traditionell Brot mit Käse.", extra: false },
      // Milch, Fleisch, Fisch & Süßwaren
      { art: "der", sg: "Käse", pl: "— (singular)", akk: "den Käse", dat: "dem Käse", en: "cheese", cat: "Milch, Fleisch & Fisch", ex: "Die Schweiz ist für Käse und Schokolade bekannt.", extra: false },
      { art: "der", sg: "Joghurt", pl: "die Joghurts", akk: "den Joghurt", dat: "dem Joghurt", en: "yogurt", cat: "Milch, Fleisch & Fisch", ex: "Mögen Sie Joghurt?", extra: false },
      { art: "die", sg: "Butter", pl: "— (singular)", akk: "die Butter", dat: "der Butter", en: "butter", cat: "Milch, Fleisch & Fisch", ex: "Fette: die Butter, die Sahne, das Öl.", extra: false },
      { art: "das", sg: "Öl", pl: "die Öle", akk: "das Öl", dat: "dem Öl", en: "oil", cat: "Milch, Fleisch & Fisch", ex: "Für den Salat nehme ich Olivenöl.", extra: false },
      { art: "das", sg: "Fleisch", pl: "— (singular)", akk: "das Fleisch", dat: "dem Fleisch", en: "meat", cat: "Milch, Fleisch & Fisch", ex: "Ich esse kein Fleisch.", extra: false },
      { art: "das", sg: "Rindfleisch", pl: "— (singular)", akk: "das Rindfleisch", dat: "dem Rindfleisch", en: "beef", cat: "Milch, Fleisch & Fisch", ex: "Fleisch: das Rindfleisch, das Hühnerfleisch.", extra: false },
      { art: "der", sg: "Fisch", pl: "die Fische", akk: "den Fisch", dat: "dem Fisch", en: "fish", cat: "Milch, Fleisch & Fisch", ex: "Ich mag keinen Fisch.", extra: false },
      { art: "der", sg: "Schinken", pl: "die Schinken", akk: "den Schinken", dat: "dem Schinken", en: "ham", cat: "Milch, Fleisch & Fisch", ex: "Wurst: die Leberwurst, der Schinken.", extra: false },
      { art: "der", sg: "Kuchen", pl: "die Kuchen", akk: "den Kuchen", dat: "dem Kuchen", en: "cake", cat: "Back- & Süßwaren", ex: "Backwaren: der Kuchen, die Torte.", extra: false },
      { art: "die", sg: "Schokolade", pl: "die Schokoladen", akk: "die Schokolade", dat: "der Schokolade", en: "chocolate", cat: "Back- & Süßwaren", ex: "Ich esse am liebsten Schokolade.", extra: false },
      { art: "die", sg: "Süßwaren", pl: "die Süßwaren (Pl.)", akk: "die Süßwaren", dat: "den Süßwaren", en: "sweets / confectionery", cat: "Back- & Süßwaren", ex: "Süßwaren sind nicht gesund.", extra: false },
      // In der Küche
      { art: "die", sg: "Küche", pl: "die Küchen", akk: "die Küche", dat: "der Küche", en: "kitchen / cuisine", cat: "In der Küche", ex: "Zehn wichtige Dinge in der Küche.", extra: false },
      { art: "das", sg: "Messer", pl: "die Messer", akk: "das Messer", dat: "dem Messer", en: "knife", cat: "In der Küche", ex: "Ich brauche ein Messer. — Tut mir leid, ich habe kein Messer.", extra: false },
      { art: "die", sg: "Gabel", pl: "die Gabeln", akk: "die Gabel", dat: "der Gabel", en: "fork", cat: "In der Küche", ex: "Man isst Nudeln mit der Gabel.", extra: false },
      { art: "der", sg: "Löffel", pl: "die Löffel", akk: "den Löffel", dat: "dem Löffel", en: "spoon", cat: "In der Küche", ex: "Für die Suppe brauche ich einen Löffel.", extra: false },
      { art: "der", sg: "Teller", pl: "die Teller", akk: "den Teller", dat: "dem Teller", en: "plate", cat: "In der Küche", ex: "Das Essen liegt auf dem Teller.", extra: false },
      { art: "das", sg: "Glas", pl: "die Gläser", akk: "das Glas", dat: "dem Glas", en: "glass", cat: "In der Küche", ex: "Ich trinke ein Glas Weißwein.", extra: false },
      { art: "der", sg: "Topf", pl: "die Töpfe", akk: "den Topf", dat: "dem Topf", en: "pot", cat: "In der Küche", ex: "Man kocht die Suppe im Topf.", extra: false },
      { art: "die", sg: "Pfanne", pl: "die Pfannen", akk: "die Pfanne", dat: "der Pfanne", en: "frying pan", cat: "In der Küche", ex: "Das Schnitzel ist in der Pfanne.", extra: false },
      { art: "das", sg: "Salz", pl: "— (singular)", akk: "das Salz", dat: "dem Salz", en: "salt", cat: "In der Küche", ex: "Kann ich bitte das Salz und den Pfeffer haben?", extra: false },
      // Im Restaurant & Spezialitäten
      { art: "die", sg: "Speisekarte", pl: "die Speisekarten", akk: "die Speisekarte", dat: "der Speisekarte", en: "menu", cat: "Im Restaurant", ex: "Auf der Speisekarte stehen Gerichte mit Schnitzel.", extra: false },
      { art: "die", sg: "Vorspeise", pl: "die Vorspeisen", akk: "die Vorspeise", dat: "der Vorspeise", en: "starter / appetizer", cat: "Im Restaurant", ex: "Ich nehme als Vorspeise den Salat.", extra: false },
      { art: "das", sg: "Hauptgericht", pl: "die Hauptgerichte", akk: "das Hauptgericht", dat: "dem Hauptgericht", en: "main course", cat: "Im Restaurant", ex: "Als Hauptgericht nehme ich das Schnitzel.", extra: false },
      { art: "das", sg: "Gericht", pl: "die Gerichte", akk: "das Gericht", dat: "dem Gericht", en: "dish / meal", cat: "Im Restaurant", ex: "Einige Restaurants bieten deutsche Gerichte an.", extra: false },
      { art: "die", sg: "Rechnung", pl: "die Rechnungen", akk: "die Rechnung", dat: "der Rechnung", en: "bill / check", cat: "Im Restaurant", ex: "Die Rechnung bitte.", extra: false },
      { art: "die", sg: "Spezialität", pl: "die Spezialitäten", akk: "die Spezialität", dat: "der Spezialität", en: "specialty", cat: "Im Restaurant", ex: "Mozartkugeln sind eine Spezialität aus Österreich.", extra: false },
      { art: "die", sg: "Kantine", pl: "die Kantinen", akk: "die Kantine", dat: "der Kantine", en: "cafeteria / canteen", cat: "Im Restaurant", ex: "Viele Deutsche essen mittags in der Kantine.", extra: false }
    ],
    verbs: [
      { inf: "anbieten", en: "to offer", type: "Separable (-e-)", caseGov: "+ Akk.", ich: "biete an", du: "bietest an", er: "bietet an", wir: "bieten an", ihr: "bietet an", sie: "bieten an", imp: "Biete an! / Bieten Sie an!", prt: "bot an", ex: "Einige Restaurants bieten deutsche Gerichte an.", extra: false },
      { inf: "bestellen", en: "to order", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "bestelle", du: "bestellst", er: "bestellt", wir: "bestellen", ihr: "bestellt", sie: "bestellen", imp: "Bestell! / Bestellen Sie!", prt: "bestellte", ex: "Lesen Sie die Speisekarte und bestellen Sie ein Hauptgericht.", extra: false },
      { inf: "bezahlen", en: "to pay", type: "Regular (Inseparable)", caseGov: "+ Akk.", ich: "bezahle", du: "bezahlst", er: "bezahlt", wir: "bezahlen", ihr: "bezahlt", sie: "bezahlen", imp: "Bezahl! / Bezahlen Sie!", prt: "bezahlte", ex: "Ich möchte bitte bezahlen.", extra: false },
      { inf: "essen", en: "to eat", type: "Vowel Change (e→i)", caseGov: "+ Akk.", ich: "esse", du: "isst", er: "isst", wir: "essen", ihr: "esst", sie: "essen", imp: "Iss! / Essen Sie!", prt: "aß", ex: "In Österreich isst man gern Wiener Schnitzel.", extra: false },
      { inf: "kochen", en: "to cook", type: "Regular", caseGov: "+ Akk.", ich: "koche", du: "kochst", er: "kocht", wir: "kochen", ihr: "kocht", sie: "kochen", imp: "Koch! / Kochen Sie!", prt: "kochte", ex: "Ich kann heute nicht kochen.", extra: false },
      { inf: "mitkommen", en: "to come along", type: "Separable", caseGov: "—", ich: "komme mit", du: "kommst mit", er: "kommt mit", wir: "kommen mit", ihr: "kommt mit", sie: "kommen mit", imp: "Komm mit! / Kommen Sie mit!", prt: "kam mit", ex: "Kommst du mit ins Restaurant?", extra: false },
      { inf: "mögen", en: "to like (nouns/people)", type: "Modal / Irregular", caseGov: "+ Akk.", ich: "mag", du: "magst", er: "mag", wir: "mögen", ihr: "mögt", sie: "mögen", imp: "—", prt: "mochte", ex: "Österreicher mögen Kaffee und Tee. Ich mag keinen Fisch.", extra: false },
      { inf: "nehmen", en: "to take / choose (menu)", type: "Vowel Change (e→i, mm)", caseGov: "+ Akk.", ich: "nehme", du: "nimmst", er: "nimmt", wir: "nehmen", ihr: "nehmt", sie: "nehmen", imp: "Nimm! / Nehmen Sie!", prt: "nahm", ex: "Ich nehme als Vorspeise den Salat.", extra: false },
      { inf: "produzieren", en: "to produce / manufacture", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "produziere", du: "produzierst", er: "produziert", wir: "produzieren", ihr: "produziert", sie: "produzieren", imp: "Produzier! / Produzieren Sie!", prt: "produzierte", ex: "Seit 1890 produziert die Konditorei Mozartkugeln.", extra: false },
      { inf: "reservieren", en: "to reserve / book", type: "Regular (-ieren)", caseGov: "+ Akk.", ich: "reserviere", du: "reservierst", er: "reserviert", wir: "reservieren", ihr: "reserviert", sie: "reservieren", imp: "Reservier! / Reservieren Sie!", prt: "reservierte", ex: "Ich möchte gern einen Tisch für vier Personen reservieren.", extra: false },
      { inf: "schmecken", en: "to taste (good)", type: "Regular", caseGov: "+ Dat. (optional)", ich: "schmecke", du: "schmeckst", er: "schmeckt", wir: "schmecken", ihr: "schmeckt", sie: "schmecken", imp: "—", prt: "schmeckte", ex: "Das Essen schmeckt sehr gut / ausgezeichnet!", extra: false },
      { inf: "stehen", en: "to stand / be listed (on a menu)", type: "Regular", caseGov: "in/auf + Dat.", ich: "stehe", du: "stehst", er: "steht", wir: "stehen", ihr: "steht", sie: "stehen", imp: "Steh! / Stehen Sie!", prt: "stand", ex: "282 deutsche Sterne-Restaurants stehen im Guide Michelin.", extra: false },
      { inf: "trinken", en: "to drink", type: "Regular", caseGov: "+ Akk.", ich: "trinke", du: "trinkst", er: "trinkt", wir: "trinken", ihr: "trinkt", sie: "trinken", imp: "Trink! / Trinken Sie!", prt: "trank", ex: "Ich trinke ein Glas Weißwein.", extra: false }
    ],
    expressions: [
      { de: "Ich mag (Kaffee), trinke gern (Saft), esse am liebsten (Schokolade).", en: "I like coffee, like drinking juice, and most of all like eating chocolate.", note: "mögen + noun; verb + gern / am liebsten.", extra: false },
      { de: "Ich hätte gern ein Wiener Schnitzel. / Ich möchte bitte die Hühnersuppe.", en: "I would like a Wiener Schnitzel. / I would like the chicken soup, please.", note: "Ich hätte gern... (Konjunktiv II of haben) is the most natural polite restaurant phrase.", extra: false },
      { de: "Ich nehme als Vorspeise den Salat und als Hauptgericht Steak mit Kartoffeln.", en: "For a starter I'll have the salad, and for the main course steak with potatoes.", note: "Ordering multi-course meals.", extra: false },
      { de: "Guten Appetit! — Danke, gleichfalls. / Prost! / Zum Wohl!", en: "Enjoy your meal! — Thanks, same to you. / Cheers! (beer / wine)", note: "Prost! is used for beer; Zum Wohl! is used for wine.", extra: false },
      { de: "Wie schmeckt das Schnitzel? — Es schmeckt sehr gut / ausgezeichnet! / Es schmeckt nicht.", en: "How does the schnitzel taste? — It tastes very good / excellent! / It doesn't taste good.", note: "Asking and answering about food quality.", extra: false },
      { de: "Ich möchte bitte zahlen. / Die Rechnung bitte.", en: "I would like to pay, please. / The bill, please.", note: "Asking for the check.", extra: false },
      { de: "Ich möchte gern einen Tisch für vier Personen reservieren.", en: "I would like to reserve a table for four people.", note: "Making a restaurant reservation.", extra: false },
      { de: "Das Restaurant ist dienstags bis sonntags von 12.00 bis 23.00 Uhr geöffnet.", en: "The restaurant is open Tuesdays to Sundays from 12:00 to 23:00.", note: "geöffnet sein = to be open.", extra: false },
      { de: "Die Schweiz ist für Käse und Schokolade bekannt. / Gummibärchen sind sehr beliebt.", en: "Switzerland is famous for cheese and chocolate. / Gummy bears are very popular.", note: "Key sein-collocations: bekannt sein für, beliebt sein, gesund sein.", extra: false },
      { de: "Toblerone gibt es seit 1908. / Man kann originale Mozartkugeln nur in Salzburg kaufen.", en: "Toblerone has existed since 1908. / You can buy original Mozartkugeln only in Salzburg.", note: "seit + year/time = since (always present tense in German!).", extra: false }
    ],
    grammar: [
      {
        title: "1. Verb 'mögen' & höfliche Bitte ('Ich hätte gern ...')",
        badge: "Core",
        explanation: "Use <code>mögen</code> to say you like a <strong>noun</strong> (food, drink, people). For polite requests in a restaurant or shop, use <code>Ich hätte gern ...</code> (I'd like ...).",
        table: {
          headers: ["Pronomen", "mögen", "Example"],
          rows: [
            ["<strong>ich</strong>", "<strong>mag</strong>", "Ich <strong>mag</strong> keinen Fisch."],
            ["<strong>du</strong>", "<strong>magst</strong>", "<strong>Magst</strong> du Bier?"],
            ["<strong>er / sie / es</strong>", "<strong>mag</strong>", "Sie <strong>mag</strong> Schokolade."],
            ["<strong>wir</strong>", "<strong>mögen</strong>", "Wir <strong>mögen</strong> italienische Gerichte."],
            ["<strong>ihr</strong>", "<strong>mögt</strong>", "<strong>Mögt</strong> ihr Käse?"],
            ["<strong>sie / Sie</strong>", "<strong>mögen</strong>", "Österreicher <strong>mögen</strong> Kaffee und Tee."]
          ]
        },
        tip: "Never use <em>mögen</em> + verb for liking an activity at A1 — use <code>gern</code> instead: <em>Ich koche <strong>gern</strong></em> (not <em>Ich mag kochen</em>)."
      },
      {
        title: "2. Nomen: Komposita (Compound Nouns)",
        badge: "Core",
        explanation: "German builds compound nouns by joining two or more nouns together. The <strong>LAST noun</strong> always determines the grammatical gender (article) and plural form!",
        table: {
          headers: ["Nomen 1", "+", "Nomen 2 (Determines Article!)", "=", "Kompositum"],
          rows: [
            ["die Tomate", "+", "<strong>der</strong> Saft", "=", "<strong>der</strong> Tomatensaft"],
            ["die Kartoffel", "+", "<strong>der</strong> Salat", "=", "<strong>der</strong> Kartoffelsalat"],
            ["das Obst", "+", "<strong>der</strong> Salat", "=", "<strong>der</strong> Obstsalat"],
            ["die Schokolade", "+", "<strong>der</strong> Kuchen", "=", "<strong>der</strong> Schokoladenkuchen"],
            ["die Speise", "+", "<strong>die</strong> Karte", "=", "<strong>die</strong> Speisekarte"]
          ]
        },
        tip: "Sometimes a linking letter (<em>Fugen-n</em> or <em>Fugen-s</em>) connects the words: <em>Tomate<strong>n</strong>saft, Schokolade<strong>n</strong>kuchen, Rind<strong>s</strong>fleisch</em>."
      },
      {
        title: "3. Adjektive ohne Artikel: Nominativ & Akkusativ (A1+)",
        badge: "A1+",
        explanation: "When there is <strong>no article</strong> before a noun (e.g., food & drinks: <em>französischer Käse, deutsches Brot</em>), the adjective itself carries the gender/case signal of <code>der/die/das/den</code>!",
        table: {
          headers: ["Kasus", "Maskulin (der/den)", "Feminin (die)", "Neutral (das)", "Plural (die)"],
          rows: [
            ["<strong>Nominativ</strong>", "französisch<strong>er</strong> Käse", "ungarisch<strong>e</strong> Salami", "deutsch<strong>es</strong> Brot", "italienisch<strong>e</strong> Gerichte"],
            ["<strong>Akkusativ</strong>", "französisch<strong>en</strong> Käse", "ungarisch<strong>e</strong> Salami", "deutsch<strong>es</strong> Brot", "italienisch<strong>e</strong> Gerichte"]
          ]
        },
        tip: "Look at the last letter of <em>der/die/das/den</em>: d<strong>er</strong> → <strong>-er</strong>, di<strong>e</strong> → <strong>-e</strong>, da<strong>s</strong> → <strong>-es</strong>, d<strong>en</strong> → <strong>-en</strong>!"
      },
      {
        title: "4. Negation: 'kein-' vs. 'nicht' & Position von 'nicht'",
        badge: "Essential",
        explanation: "Use <strong>kein-</strong> ONLY to negate nouns without a definite article (or with <em>ein/eine</em>). Use <strong>nicht</strong> to negate verbs, definite nouns, adjectives, adverbs, and prepositional phrases.",
        table: {
          headers: ["Position von 'nicht'", "Rule", "Example"],
          rows: [
            ["<strong>kein-</strong> (before noun)", "Negates indefinite / bare nouns", "Ich trinke <strong>keinen</strong> Alkohol. / Ich esse <strong>kein</strong> Fleisch."],
            ["<strong>nicht</strong> am Satzende", "Negates the verb or definite object", "Ich esse den Salat <strong>nicht</strong>. / Der Salat schmeckt <strong>nicht</strong>."],
            ["<strong>nicht</strong> vor dem Infinitiv", "Before infinitive at sentence end", "Ich kann heute <strong>nicht</strong> kochen."],
            ["<strong>nicht</strong> vor Adjektiv/Adverb", "Directly before what it negates", "Der Salat ist <strong>nicht</strong> lecker. / Ich koche <strong>nicht</strong> gern."],
            ["<strong>nicht</strong> vor lokalen Angaben", "Before place/direction phrases", "Wir fahren heute <strong>nicht</strong> nach Köln."]
          ]
        },
        tip: "Quick test: <em>Ich trinke <strong>keinen</strong> Kaffee</em> (no coffee in general) vs. <em>Ich trinke <strong>den</strong> Kaffee <strong>nicht</strong></em> (not THIS specific coffee)."
      }
    ]
  },

  // =========================================================================
  // KAPITEL 6: GESTERN UND HEUTE
  // =========================================================================
  {
    id: "spektrum-6",
    num: 6,
    source: "spektrum",
    code: "Kapitel 6",
    title: "Gestern und heute",
    subtitle: "Past Activities (Perfekt), Office Smalltalk, University & Education",
    color: "#4f46e5",
    icon: "🎓",
    bookPages: "113–132",
    summary: "Report past daily activities, handle office smalltalk, and talk about universities, degrees, and your own education. Introduces the Perfekt tense (haben/sein + Partizip II), Präteritum of haben (hatte), and sentence coordination with und.",
    nouns: [
      // Universität & Hochschule
      { art: "die", sg: "Hochschule", pl: "die Hochschulen", akk: "die Hochschule", dat: "der Hochschule", en: "college / university (higher education)", cat: "Universität & Studium", ex: "In Deutschland gibt es staatliche und private Hochschulen.", extra: false },
      { art: "das", sg: "Studium", pl: "die Studien", akk: "das Studium", dat: "dem Studium", en: "university studies / degree program", cat: "Universität & Studium", ex: "Ich schließe mein Studium bald ab.", extra: false },
      { art: "das", sg: "Studienfach", pl: "die Studienfächer", akk: "das Studienfach", dat: "dem Studienfach", en: "field of study / major", cat: "Universität & Studium", ex: "Ich suche ein neues Studienfach.", extra: false },
      { art: "der", sg: "Studiengang", pl: "die Studiengänge", akk: "den Studiengang", dat: "dem Studiengang", en: "degree program / course of study", cat: "Universität & Studium", ex: "Insgesamt gibt es 18 000 Studiengänge.", extra: false },
      { art: "der", sg: "Abschluss", pl: "die Abschlüsse", akk: "den Abschluss", dat: "dem Abschluss", en: "degree / graduation / qualification", cat: "Universität & Studium", ex: "Die Universitäten bieten internationale Abschlüsse an.", extra: false },
      { art: "die", sg: "Ausbildung", pl: "die Ausbildungen", akk: "die Ausbildung", dat: "der Ausbildung", en: "vocational training / apprenticeship", cat: "Universität & Studium", ex: "Ich bin Koch und habe meine Ausbildung in Berlin gemacht.", extra: false },
      { art: "die", sg: "Schule", pl: "die Schulen", akk: "die Schule", dat: "der Schule", en: "school", cat: "Universität & Studium", ex: "Elvira hat die Schule beendet.", extra: false },
      { art: "das", sg: "Seminar", pl: "die Seminare", akk: "das Seminar", dat: "dem Seminar", en: "seminar", cat: "Universität & Studium", ex: "Wir hatten viele Vorlesungen und Seminare.", extra: false },
      { art: "der", sg: "Hörsaal", pl: "die Hörsäle", akk: "den Hörsaal", dat: "dem Hörsaal", en: "lecture hall", cat: "Universität & Studium", ex: "Die Vorlesung ist im großen Hörsaal.", extra: false },
      { art: "der", sg: "Lesesaal", pl: "die Lesesäle", akk: "den Lesesaal", dat: "dem Lesesaal", en: "reading room", cat: "Universität & Studium", ex: "Im Lesesaal ist es ganz ruhig.", extra: false },
      { art: "die", sg: "Mensa", pl: "die Mensen", akk: "die Mensa", dat: "der Mensa", en: "university cafeteria / dining hall", cat: "Universität & Studium", ex: "Auch das Essen in der Mensa schmeckt gut.", extra: false },
      { art: "das", sg: "Studentenwohnheim", pl: "die Studentenwohnheime", akk: "das Studentenwohnheim", dat: "dem Studentenwohnheim", en: "student dormitory / hall of residence", cat: "Universität & Studium", ex: "Viele Studenten wohnen im Studentenwohnheim.", extra: false },
      { art: "die", sg: "Verwaltung", pl: "die Verwaltungen", akk: "die Verwaltung", dat: "der Verwaltung", en: "administration / admin office", cat: "Universität & Studium", ex: "In der Verwaltung kann man etwas bezahlen.", extra: false },
      { art: "das", sg: "Sekretariat", pl: "die Sekretariate", akk: "das Sekretariat", dat: "dem Sekretariat", en: "secretariat / administrative office", cat: "Universität & Studium", ex: "Im Sekretariat bekommt man Informationen.", extra: false },
      { art: "das", sg: "Sprachenzentrum", pl: "die Sprachenzentren", akk: "das Sprachenzentrum", dat: "dem Sprachenzentrum", en: "language center", cat: "Universität & Studium", ex: "Im Sprachenzentrum kann man Deutsch lernen.", extra: false },
      { art: "der", sg: "Dozent", pl: "die Dozenten", fem: "die Dozentin (Pl. -innen)", akk: "den Dozenten", dat: "dem Dozenten", en: "lecturer / instructor", cat: "Universität & Studium", ex: "Wir haben oft mit Dozenten diskutiert.", extra: false },
      { art: "der", sg: "Professor", pl: "die Professoren", fem: "die Professorin (Pl. -innen)", akk: "den Professor", dat: "dem Professor", en: "professor", cat: "Universität & Studium", ex: "Die Professorin hält eine Vorlesung.", extra: false },
      { art: "der", sg: "Lehrling", pl: "die Lehrlinge", akk: "den Lehrling", dat: "dem Lehrling", en: "apprentice / trainee", cat: "Universität & Studium", ex: "Wir waren 15 Lehrlinge im Lehrjahr.", extra: false },
      { art: "die", sg: "Note", pl: "die Noten", akk: "die Note", dat: "der Note", en: "grade / mark", cat: "Universität & Studium", ex: "Thomas hat eine gute Note bekommen.", extra: false },
      { art: "die", sg: "Studiengebühren", pl: "die Studiengebühren (Pl.)", akk: "die Studiengebühren", dat: "den Studiengebühren", en: "tuition fees", cat: "Universität & Studium", ex: "Ich habe keine Studiengebühren bezahlt.", extra: false },
      { art: "der", sg: "Vortrag", pl: "die Vorträge", akk: "den Vortrag", dat: "dem Vortrag", en: "presentation / talk / lecture", cat: "Universität & Studium", ex: "Martin hat an der Universität einen Vortrag gehalten.", extra: false },
      { art: "die", sg: "Diskussion", pl: "die Diskussionen", akk: "die Diskussion", dat: "der Diskussion", en: "discussion", cat: "Universität & Studium", ex: "Manchmal sind die Diskussionen im Seminar interessant.", extra: false },
      { art: "der", sg: "Anfang", pl: "die Anfänge", akk: "den Anfang", dat: "dem Anfang", en: "beginning / start", cat: "Universität & Studium", ex: "Der Anfang war nicht so schwer.", extra: false },
      { art: "die", sg: "Tradition", pl: "die Traditionen", akk: "die Tradition", dat: "der Tradition", en: "tradition", cat: "Universität & Studium", ex: "Einige Universitäten haben eine lange Tradition.", extra: false },
      // Vergangenheit, Büro & Alltag
      { art: "die", sg: "Vergangenheit", pl: "— (singular)", akk: "die Vergangenheit", dat: "der Vergangenheit", en: "the past", cat: "Alltag & Büro", ex: "Wir berichten über Aktivitäten in der Vergangenheit.", extra: false },
      { art: "das", sg: "Dokument", pl: "die Dokumente", akk: "das Dokument", dat: "dem Dokument", en: "document", cat: "Alltag & Büro", ex: "Max hat ein Dokument kopiert.", extra: false },
      { art: "der", sg: "Krimi", pl: "die Krimis", akk: "den Krimi", dat: "dem Krimi", en: "crime novel / thriller", cat: "Alltag & Büro", ex: "Paul hat gestern einen Krimi gelesen.", extra: false },
      { art: "der", sg: "Film", pl: "die Filme", akk: "den Film", dat: "dem Film", en: "movie / film", cat: "Alltag & Büro", ex: "Ich habe abends einen Film gesehen.", extra: false },
      { art: "die", sg: "Vokabel", pl: "die Vokabeln", akk: "die Vokabel", dat: "der Vokabel", en: "vocabulary word", cat: "Alltag & Büro", ex: "Ich habe zwei Stunden Vokabeln gelernt.", extra: false },
      { art: "der", sg: "Hunger", pl: "— (singular)", akk: "den Hunger", dat: "dem Hunger", en: "hunger", cat: "Alltag & Büro", ex: "Ich hatte keinen Hunger.", extra: false },
      { art: "die", sg: "Lust", pl: "— (singular)", akk: "die Lust", dat: "der Lust", en: "desire / mood (to do something)", cat: "Alltag & Büro", ex: "Ich hatte leider keine Lust.", extra: false },
      { art: "das", sg: "Zimmer", pl: "die Zimmer", akk: "das Zimmer", dat: "dem Zimmer", en: "room", cat: "Alltag & Büro", ex: "Viele Studenten suchen Zimmer.", extra: false }
    ],
    verbs: [
      { inf: "abschließen", en: "to complete / graduate / finish", type: "Separable (Part. II: abgeschlossen)", caseGov: "+ Akk.", ich: "schließe ab", du: "schließt ab", er: "schließt ab", wir: "schließen ab", ihr: "schließt ab", sie: "schließen ab", imp: "Schließ ab! / Schließen Sie ab!", prt: "schloss ab", ex: "Ich habe mein Studium abgeschlossen.", extra: false },
      { inf: "aufhören", en: "to stop / quit", type: "Separable (Part. II: aufgehört)", caseGov: "mit + Dat.", ich: "höre auf", du: "hörst auf", er: "hört auf", wir: "hören auf", ihr: "hört auf", sie: "hören auf", imp: "Hör auf! / Hören Sie auf!", prt: "hörte auf", ex: "Bettina hat mit dem Studium aufgehört.", extra: false },
      { inf: "ausleihen", en: "to borrow / check out (books)", type: "Separable (Part. II: ausgeliehen)", caseGov: "+ Akk.", ich: "leihe aus", du: "leihst aus", er: "leiht aus", wir: "leihen aus", ihr: "leiht aus", sie: "leihen aus", imp: "Leih aus! / Leihen Sie aus!", prt: "lieh aus", ex: "In der Bibliothek haben die Studenten Bücher ausgeliehen.", extra: false },
      { inf: "beenden", en: "to finish / end", type: "Regular (-e-, Inseparable, Part. II: beendet)", caseGov: "+ Akk.", ich: "beende", du: "beendest", er: "beendet", wir: "beenden", ihr: "beendet", sie: "beenden", imp: "Beende! / Beenden Sie!", prt: "beendete", ex: "Elvira hat die Schule beendet.", extra: false },
      { inf: "bekommen", en: "to receive / get", type: "Irregular (Inseparable, Part. II: bekommen)", caseGov: "+ Akk.", ich: "bekomme", du: "bekommst", er: "bekommt", wir: "bekommen", ihr: "bekommt", sie: "bekommen", imp: "—", prt: "bekam", ex: "Thomas hat eine gute Note bekommen.", extra: false },
      { inf: "diskutieren", en: "to discuss", type: "Regular (-ieren, Part. II: diskutiert)", caseGov: "mit + Dat. / über + Akk.", ich: "diskutiere", du: "diskutierst", er: "diskutiert", wir: "diskutieren", ihr: "diskutiert", sie: "diskutieren", imp: "Diskutier! / Diskutieren Sie!", prt: "diskutierte", ex: "Wir haben oft mit Lehrern diskutiert.", extra: false },
      { inf: "fahren", en: "to drive / go (Perfekt with sein!)", type: "Vowel Change (a→ä, Part. II: ist gefahren)", caseGov: "in/nach + Akk./Dat.", ich: "fahre", du: "fährst", er: "fährt", wir: "fahren", ihr: "fahrt", sie: "fahren", imp: "Fahr! / Fahren Sie!", prt: "fuhr", ex: "Um 8.00 Uhr ist Martina ins Büro gefahren.", extra: false },
      { inf: "fliegen", en: "to fly (Perfekt with sein!)", type: "Irregular (Part. II: ist geflogen)", caseGov: "nach/zu + Dat.", ich: "fliege", du: "fliegst", er: "fliegt", wir: "fliegen", ihr: "fliegt", sie: "fliegen", imp: "Flieg! / Fliegen Sie!", prt: "flog", ex: "Der Astronaut ist zum Mond geflogen.", extra: false },
      { inf: "gehen", en: "to go / walk (Perfekt with sein!)", type: "Irregular (Part. II: ist gegangen)", caseGov: "in/zu + Akk./Dat.", ich: "gehe", du: "gehst", er: "geht", wir: "gehen", ihr: "geht", sie: "gehen", imp: "Geh! / Gehen Sie!", prt: "ging", ex: "Jonas ist in die Universität gegangen.", extra: false },
      { inf: "haben", en: "to have (Past: Präteritum hatte)", type: "Irregular (Prät: hatte)", caseGov: "+ Akk.", ich: "habe", du: "hast", er: "hat", wir: "haben", ihr: "habt", sie: "haben", imp: "Hab! / Haben Sie!", prt: "hatte", ex: "Ich hatte gute Noten und keinen Hunger.", extra: false },
      { inf: "halten", en: "to hold / give (a talk)", type: "Vowel Change (a→ä, Part. II: gehalten)", caseGov: "+ Akk.", ich: "halte", du: "hältst", er: "hält", wir: "halten", ihr: "haltet", sie: "halten", imp: "Halt! / Halten Sie!", prt: "hielt", ex: "Martin hat an der Universität einen Vortrag gehalten.", extra: false },
      { inf: "kopieren", en: "to copy / photocopy", type: "Regular (-ieren, Part. II: kopiert)", caseGov: "+ Akk.", ich: "kopiere", du: "kopierst", er: "kopiert", wir: "kopieren", ihr: "kopiert", sie: "kopieren", imp: "Kopier! / Kopieren Sie!", prt: "kopierte", ex: "Max hat ein Dokument kopiert.", extra: false },
      { inf: "lesen", en: "to read", type: "Vowel Change (e→ie, Part. II: gelesen)", caseGov: "+ Akk.", ich: "lese", du: "liest", er: "liest", wir: "lesen", ihr: "lest", sie: "lesen", imp: "Lies! / Lesen Sie!", prt: "las", ex: "Otto hat einen Bericht gelesen.", extra: false },
      { inf: "schreiben", en: "to write", type: "Irregular (Part. II: geschrieben)", caseGov: "+ Akk.", ich: "schreibe", du: "schreibst", er: "schreibt", wir: "schreiben", ihr: "schreibt", sie: "schreiben", imp: "Schreib! / Schreiben Sie!", prt: "schrieb", ex: "Sie hat viele E-Mails und Berichte geschrieben.", extra: false },
      { inf: "suchen", en: "to search / look for", type: "Regular (Part. II: gesucht)", caseGov: "+ Akk.", ich: "suche", du: "suchst", er: "sucht", wir: "suchen", ihr: "sucht", sie: "suchen", imp: "Such! / Suchen Sie!", prt: "suchte", ex: "Viele Studenten haben Zimmer gesucht.", extra: false },
      { inf: "weitermachen", en: "to continue / carry on", type: "Separable (Part. II: weitergemacht)", caseGov: "mit + Dat.", ich: "mache weiter", du: "machst weiter", er: "macht weiter", wir: "machen weiter", ihr: "macht weiter", sie: "machen weiter", imp: "Mach weiter! / Machen Sie weiter!", prt: "machte weiter", ex: "Ich mache weiter, ich möchte das Studium abschließen.", extra: false }
    ],
    expressions: [
      { de: "Martina ist um 7.00 Uhr aufgestanden. Um 7.30 Uhr hat sie gefrühstückt.", en: "Martina got up at 7:00. At 7:30 she had breakfast.", note: "Narrating a past day using Perfekt (sein for aufstehen, haben for frühstücken).", extra: false },
      { de: "Die Besprechung hat um 11.00 Uhr angefangen und eine Stunde gedauert.", en: "The meeting started at 11:00 and lasted one hour.", note: "Sharing one auxiliary verb (hat) across two Partizip II verbs.", extra: false },
      { de: "Ich hatte keine Zeit. / Ich hatte keine Lust. / Ich hatte keinen Hunger.", en: "I had no time. / I didn't feel like it. / I wasn't hungry.", note: "High-frequency excuses using Präteritum of haben (hatte).", extra: false },
      { de: "Du warst gestern nicht im Büro.", en: "You weren't in the office yesterday.", note: "Präteritum of sein (war) for office smalltalk.", extra: false },
      { de: "Ich habe in (Jena) (Medienwissenschaften) studiert. / Ich habe meine Ausbildung in (Berlin) gemacht.", en: "I studied media studies in Jena. / I did my vocational training in Berlin.", note: "Talking about your university degree vs. vocational training.", extra: false },
      { de: "Mein Studium / Meine Ausbildung war schwierig / interessant / sehr praktisch / sehr theoretisch.", en: "My studies / training were difficult / interesting / very practical / very theoretical.", note: "Evaluating your educational experience.", extra: false },
      { de: "Ich habe ein Praktikum bei (BMW) gemacht. / Ich hatte gute Noten.", en: "I did an internship at BMW. / I had good grades.", note: "Describing internships and academic performance.", extra: false },
      { de: "Ich habe keine / 2 000 Euro Studiengebühren bezahlt.", en: "I paid no / 2,000 euros in tuition fees.", note: "Public universities in Germany generally charge no tuition fees.", extra: false },
      { de: "in der Bibliothek Bücher ausleihen / in der Mensa essen / im Studentenwohnheim wohnen", en: "to borrow books in the library / to eat in the canteen / to live in a student dorm", note: "Core campus life collocations (Book p. 129).", extra: false },
      { de: "Ich habe zweimal Gymnastik gemacht.", en: "I did gymnastics twice.", note: "Frequency words with -mal: einmal (once), zweimal (twice), dreimal (three times).", extra: false }
    ],
    grammar: [
      {
        title: "1. Das Perfekt: Bildung (haben / sein + Partizip II)",
        badge: "Core",
        explanation: "The <strong>Perfekt</strong> is the standard past tense in spoken German and informal writing. Use <strong>haben</strong> for most verbs, and <strong>sein</strong> for verbs of <em>movement from A to B</em> or <em>change of state</em> (e.g., <em>gehen, fahren, fliegen, ausgehen, aufstehen</em>).",
        table: {
          headers: ["Verb Group", "Infinitiv", "Partizip II Pattern", "Perfekt Example"],
          rows: [
            ["<strong>Regular</strong>", "hören / landen", "<code>ge-</code> + stem + <code>-(e)t</code>", "er hat <strong>gehört</strong> / er ist <strong>gelandet</strong>"],
            ["<strong>-ieren</strong> (NO ge-!)", "studieren / kopieren", "stem + <code>-t</code>", "er hat <strong>studiert</strong> / er hat <strong>kopiert</strong>"],
            ["<strong>Separable</strong>", "einkaufen / ausgehen", "prefix + <code>ge</code> + stem + <code>-t/-en</code>", "er hat <strong>eingekauft</strong> / er ist <strong>ausgegangen</strong>"],
            ["<strong>Inseparable</strong> (NO ge-!)", "besuchen / bekommen", "prefix + stem + <code>-t/-en</code>", "er hat <strong>besucht</strong> / er hat <strong>bekommen</strong>"],
            ["<strong>Irregular</strong>", "trinken / fahren", "<code>ge-</code> + (changed stem) + <code>-en</code>", "er hat <strong>getrunken</strong> / er ist <strong>gefahren</strong>"]
          ]
        },
        tip: "Satzbau (Word Order): Conjugated <strong>haben/sein</strong> goes in <strong>Position 2</strong>, and the <strong>Partizip II</strong> goes to the <strong>very end</strong>: <em>Ich <strong>habe</strong> für die Prüfung <strong>gelernt</strong>.</em>"
      },
      {
        title: "2. Wichtige unregelmäßige Partizipien (Kapitel 6)",
        badge: "Essential",
        explanation: "Irregular verbs end in <strong>-en</strong> and often change their stem vowel. Memorize these high-frequency Kapitel 6 forms (Book p. 131):",
        table: {
          headers: ["Infinitiv", "Perfekt (er/sie)", "Infinitiv", "Perfekt (er/sie)"],
          rows: [
            ["abschließen", "hat <strong>abgeschlossen</strong>", "fliegen", "<strong>ist</strong> <strong>geflogen</strong>"],
            ["anfangen", "hat <strong>angefangen</strong>", "gehen", "<strong>ist</strong> <strong>gegangen</strong>"],
            ["anrufen", "hat <strong>angerufen</strong>", "halten", "hat <strong>gehalten</strong>"],
            ["ausgehen", "<strong>ist</strong> <strong>ausgegangen</strong>", "lesen", "hat <strong>gelesen</strong>"],
            ["ausleihen", "hat <strong>ausgeliehen</strong>", "schlafen", "hat <strong>geschlafen</strong>"],
            ["bekommen", "hat <strong>bekommen</strong>", "schreiben", "hat <strong>geschrieben</strong>"],
            ["essen", "hat <strong>gegessen</strong>", "sehen / fernsehen", "hat <strong>gesehen</strong> / <strong>ferngesehen</strong>"],
            ["fahren", "<strong>ist</strong> <strong>gefahren</strong>", "sprechen / trinken", "hat <strong>gesprochen</strong> / <strong>getrunken</strong>"]
          ]
        },
        tip: "Notice <em>essen → ge<strong>g</strong>essen</em> (extra <code>g</code>) and <em>bekommen → bekommen</em> (no <code>ge-</code> because <code>be-</code> is inseparable)."
      },
      {
        title: "3. Präteritum von 'haben' (hatte) und 'sein' (war)",
        badge: "Core",
        explanation: "For <code>haben</code> and <code>sein</code>, Germans almost always prefer the short <strong>Präteritum</strong> form over Perfekt in everyday speech.",
        table: {
          headers: ["Pronomen", "haben (Präteritum)", "sein (Präteritum)", "Example"],
          rows: [
            ["<strong>ich</strong>", "<strong>hatte</strong>", "<strong>war</strong>", "Ich <strong>hatte</strong> keinen Hunger."],
            ["<strong>du</strong>", "<strong>hattest</strong>", "<strong>warst</strong>", "Du <strong>warst</strong> gestern nicht im Büro."],
            ["<strong>er / sie / es</strong>", "<strong>hatte</strong>", "<strong>war</strong>", "Sie <strong>hatte</strong> eine Besprechung."],
            ["<strong>wir</strong>", "<strong>hatten</strong>", "<strong>waren</strong>", "Wir <strong>waren</strong> 60 Studenten."],
            ["<strong>ihr</strong>", "<strong>hattet</strong>", "<strong>wart</strong>", "<strong>Hattet</strong> ihr viele Seminare?"],
            ["<strong>sie / Sie</strong>", "<strong>hatten</strong>", "<strong>waren</strong>", "Die Prüfungen <strong>waren</strong> schwer."]
          ]
        },
        tip: "Both <em>hatte</em> and <em>war</em> have identical <strong>ich</strong> and <strong>er/sie/es</strong> forms — super easy to conjugate!"
      },
      {
        title: "4. Satzverbindungen mit 'und' (Position 0)",
        badge: "Expression",
        explanation: "The conjunction <code>und</code> stands in <strong>Position 0</strong> (it does not push the verb out of Position 2). When both clauses share the <strong>same subject</strong>, you can omit the repeated subject after <code>und</code>.",
        table: {
          headers: ["Case", "Example", "Note"],
          rows: [
            ["Different subjects", "Ich suche ein neues Studienfach <strong>und</strong> <u>du</u> studierst weiter.", "Keep both subjects (<em>ich + du</em>)."],
            ["Same subject (full)", "Ich höre vielleicht wieder auf <strong>und</strong> <u>ich</u> suche ein neues Studienfach.", "Grammatically valid, slightly repetitive."],
            ["Same subject (short)", "Ich höre vielleicht wieder auf <strong>und</strong> suche ein neues Studienfach.", "Natural short form — subject omitted!"]
          ]
        },
        tip: "Because <code>und</code> is Position 0, the verb stays right after the subject (or immediately after <code>und</code> when the subject is omitted)."
      }
    ]
  }
);
