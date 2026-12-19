import type { GuideArticle } from '../types'

export const TAMING_GUIDES: GuideArticle[] = [
  {
    slug: 'eingewoehnung',
    title: 'Eingewöhnung & erste Tage',
    summary: 'Ruhe, ein fester Platz und wenig Trubel helfen beim Ankommen.',
    sections: [
      {
        heading: 'Erst einmal ankommen lassen',
        paragraphs: [
          'Die ersten Tage sind für einen Wellensittich anstrengend. Neue Geräusche, neues Licht und neue Menschen brauchen Zeit.',
          'Stelle den Käfig an einen hellen, ruhigen Ort ohne Zugluft. Nicht direkt neben die Heizung, nicht in die pralle Sonne und nicht in einen Durchgangsflur.',
        ],
      },
      {
        heading: 'Was in den ersten Tagen hilft',
        paragraphs: [
          'Sprich leise, bewege dich langsam und beobachte mehr, als du handelst. Futter und Wasser müssen immer erreichbar sein.',
        ],
        bullets: [
          'Den Käfig in den ersten Tagen nicht ständig umstellen.',
          'Nicht gleich herausnehmen oder festhalten.',
          'Abends für eine ruhige, dunkle Schlafphase sorgen.',
          'Frischfutter erst anbieten, wenn der Vogel sicher frisst.',
        ],
      },
      {
        heading: 'Geduld ist Teil der Pflege',
        paragraphs: [
          'Manche Vögel werden schnell neugierig, andere brauchen Wochen. Beides ist in Ordnung. Ein ruhiger Alltag ist das beste Willkommensgeschenk.',
        ],
      },
    ],
  },
  {
    slug: 'vertrauen',
    title: 'Vertrauen aufbauen',
    summary: 'Ruhige Stimme und langsame Bewegungen schaffen Sicherheit.',
    sections: [
      {
        heading: 'Berechenbar bleiben',
        paragraphs: [
          'Wellensittiche lernen schnell, ob ein Mensch ruhig und vorhersehbar ist. Setz dich täglich ein paar Minuten in die Nähe des Käfigs.',
          'Sprich mit weicher Stimme. Du musst nichts Besonderes sagen. Wichtig ist der freundliche, gleichmäßige Ton.',
        ],
      },
      {
        heading: 'Langsame Bewegungen',
        paragraphs: [
          'Schnelle Hände wirken bedrohlich. Nähere dich von vorne, damit der Vogel dich sieht. Greife nie von oben zu.',
        ],
        bullets: [
          'Erst neben dem Käfig sitzen, später die Hand ruhig außen anlegen.',
          'Nicht hinter dem Vogel herjagen.',
          'Pausen machen, sobald der Vogel unruhig wird.',
        ],
      },
      {
        heading: 'Kleine Erfolge zählen',
        paragraphs: [
          'Wenn dein Vogel in deiner Nähe frisst oder entspannt sitzen bleibt, ist das schon Vertrauen. Lobe mit ruhiger Stimme und beende die Übung, solange sie noch angenehm ist.',
        ],
      },
    ],
  },
  {
    slug: 'hirse',
    title: 'Hirse aus der Hand',
    summary: 'Ein kleines Stück Kolbenhirse kann die erste Brücke sein.',
    sections: [
      {
        heading: 'Hirse als freundliches Angebot',
        paragraphs: [
          'Viele Wellensittiche sind neugierig auf Kolbenhirse. Halte ein kleines Stück ruhig durch die Gitterstäbe oder später in den Käfig.',
          'Zwinge den Vogel nicht. Wenn er wegfliegt, nimm die Hand zurück und versuche es später noch einmal.',
        ],
      },
      {
        heading: 'Schritt für Schritt näher',
        paragraphs: [
          'Zuerst darf die Hirse am Gitter hängen. Wenn das gut klappt, hältst du sie mit den Fingern. Später kann der Vogel auf einem Sitzast in deiner Nähe knabbern.',
        ],
        bullets: [
          'Nur kleine Mengen Hirse, damit sie etwas Besonderes bleibt.',
          'Die Hand ruhig halten, auch wenn der Vogel knabbert.',
          'Nach ein paar Minuten aufhören, bevor es zu viel wird.',
        ],
      },
      {
        heading: 'Nähe ohne Druck',
        paragraphs: [
          'Das Ziel ist nicht, den Vogel festzuhalten. Das Ziel ist, dass er dich als sicher erlebt. Jeder freiwillige Schritt zählt.',
        ],
      },
    ],
  },
  {
    slug: 'koerpersprache',
    title: 'Körpersprache verstehen',
    summary: 'Entspannt, neugierig oder ängstlich – der Körper erzählt viel.',
    sections: [
      {
        heading: 'So wirkt ein entspannter Vogel',
        paragraphs: [
          'Ein entspannter Wellensittich sitzt locker, putzt sich, wetzt den Schnabel oder döst mit einem Bein angezogen. Leises Zwitschern und ruhiges Fressen sind gute Zeichen.',
        ],
        bullets: [
          'Gefieder liegt glatt an, nicht dauerhaft aufgeplustert.',
          'Augen wirken klar, der Vogel beobachtet freundlich.',
          'Er wechselt den Platz, ohne panisch zu flattern.',
        ],
      },
      {
        heading: 'Zeichen von Angst oder Stress',
        paragraphs: [
          'Angst zeigt sich oft durch geducktes Sitzen, starkes Flattern, Beißen aus Panik oder Flucht in die hinterste Ecke. Manche Vögel werden ganz still und pressen das Gefieder an.',
        ],
        bullets: [
          'Schnelles Atmen oder hektisches Hin- und Herlaufen.',
          'Drohendes Schnabelöffnen, wenn du zu nah kommst.',
          'Futterverweigerung in einer neuen Situation.',
        ],
      },
      {
        heading: 'Was du dann tun kannst',
        paragraphs: [
          'Geh einen Schritt zurück, sprich leise und gib Zeit. Übe erst weiter, wenn der Vogel wieder lockerer wirkt. So bleibt Zähmen eine gute Erfahrung für euch beide.',
        ],
      },
    ],
  },
]

export const TRAINING_GUIDES: GuideArticle[] = [
  {
    slug: 'finger',
    title: 'Auf den Finger steigen',
    summary: 'Ein ruhiger Finger wird zur Sitzstange – ohne Festhalten.',
    sections: [
      {
        heading: 'Erst Vertrauen, dann der Finger',
        paragraphs: [
          'Auf den Finger steigen klappt am besten, wenn dein Vogel dich schon kennt. Übe an einem ruhigen Ort, ohne Publikum und ohne Eile.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        paragraphs: [
          'Halte den Finger waagerecht vor die Brust des Vogels, leicht gegen den Bauch. Viele Vögel steigen dann auf, weil der Finger wie eine Sitzstange wirkt.',
        ],
        bullets: [
          'Mit ruhiger Stimme ankündigen, zum Beispiel „Komm“. ',
          'Den Finger sanft anbieten, nicht hinterherjagen.',
          'Sobald der Vogel aufsteigt, kurz loben und wieder absetzen.',
          'Die Übung beenden, solange sie noch leicht fällt.',
        ],
      },
      {
        heading: 'Wenn es noch nicht klappt',
        paragraphs: [
          'Manche Vögel brauchen viele kleine Versuche. Du kannst zuerst einen Sitzast anbieten und den Finger daneben halten. Druck und Greifen zerstören Vertrauen.',
        ],
      },
    ],
  },
  {
    slug: 'clicker',
    title: 'Clicker & Target einfach erklärt',
    summary: 'Ein kurzes Klick-Geräusch sagt: Genau das war richtig.',
    sections: [
      {
        heading: 'Was der Clicker bedeutet',
        paragraphs: [
          'Ein Clicker macht ein kurzes, immer gleiches Geräusch. Direkt danach gibt es eine kleine Belohnung, zum Beispiel ein Krümelchen Hirse.',
          'So lernt der Vogel: Nach dem Klick kommt etwas Gutes. Das Geräusch markiert den richtigen Moment.',
        ],
      },
      {
        heading: 'Target: einem Stab folgen',
        paragraphs: [
          'Ein Target ist ein kleiner Stab oder Essstäbchen. Du hältst es hin, der Vogel berührt es mit dem Schnabel, du klickst und belohnst.',
        ],
        bullets: [
          'Zuerst den Clicker mit Futter verbinden, ohne weitere Aufgabe.',
          'Dann das Stäbchen nah anbieten, damit der Vogel es leicht berührt.',
          'Später dem Stäbchen ein kleines Stück folgen.',
          'Immer positiv bleiben und kurze Übungen machen.',
        ],
      },
      {
        heading: 'Ohne Clicker geht es auch',
        paragraphs: [
          'Wenn du keinen Clicker hast, kannst du ein kurzes, immer gleiches Wort nutzen, zum Beispiel „Fein“. Wichtig ist die gleiche Reihenfolge: Signal, dann Belohnung.',
        ],
      },
    ],
  },
  {
    slug: 'sprechen',
    title: 'Sprechen & Pfeifen üben',
    summary: 'Spielerisch vorsprechen, ohne den Vogel zu bedrängen.',
    sections: [
      {
        heading: 'Zuhören und nachahmen',
        paragraphs: [
          'Wellensittiche sind Schwarmvögel und ahmen gern Geräusche nach. Manche lernen Wörter, andere pfeifen Melodien. Beides ist schön.',
          'Sprich ein kurzes Wort oft und freundlich vor, am besten immer in derselben Situation, zum Beispiel zur Begrüßung.',
        ],
      },
      {
        heading: 'Spielerisch bleiben',
        paragraphs: [
          'Übe nur wenige Minuten. Wenn dein Vogel mitfiept oder nachpfeift, freu dich und wiederhole das Wort ruhig.',
        ],
        bullets: [
          'Kurze Wörter sind leichter als lange Sätze.',
          'Eine ruhige Tageszeit hilft beim Zuhören.',
          'Nicht schimpfen, wenn nichts nachgesprochen wird.',
        ],
      },
      {
        heading: 'Jedes Talent ist anders',
        paragraphs: [
          'Nicht jeder Wellensittich spricht. Manche pfeifen, manche zwitschern nur. Auch das ist völlig in Ordnung. Gemeinsame Zeit zählt mehr als Kunststücke.',
        ],
      },
    ],
  },
  {
    slug: 'beschaeftigung',
    title: 'Beschäftigung & Kopfarbeit',
    summary: 'Naturäste, Futtersuche und Schredderspielzeug halten wach.',
    sections: [
      {
        heading: 'Kauen und klettern',
        paragraphs: [
          'Wellensittiche brauchen Beschäftigung. Unbehandelte Naturäste, zum Beispiel von Weide oder Obstbäumen, laden zum Knabbern und Klettern ein.',
        ],
        bullets: [
          'Nur saubere, ungespritzte Äste verwenden.',
          'Verschiedene Dicken anbieten, damit die Füße Abwechslung haben.',
          'Äste festigen, damit nichts herunterfällt.',
        ],
      },
      {
        heading: 'Futter suchen lassen',
        paragraphs: [
          'Verstecke ein paar Körner in einer Papierrolle, unter einem Blatt oder in einem Futtersuchspiel. So arbeitet der Kopf mit, und Langeweile wird seltener.',
        ],
      },
      {
        heading: 'Schreddern erlaubt',
        paragraphs: [
          'Unbedrucktes Papier, Kork oder spezielles Schredderspielzeug darf zerpflückt werden. Das ist kein Unfug, sondern natürliches Verhalten.',
          'Kontrolliere Spielzeug regelmäßig und entferne ausgefranste Fäden, in denen sich Füße verfangen können.',
        ],
      },
    ],
  },
]

export const KNOWLEDGE_GUIDES: GuideArticle[] = [
  {
    slug: 'herkunft',
    title: 'Herkunft & Lebenserwartung',
    summary: 'Wellensittiche kommen aus Australien und leben im Schwarm.',
    sections: [
      {
        heading: 'Schwarmvögel aus Australien',
        paragraphs: [
          'Wellensittiche stammen aus Australien. In der Natur leben sie in großen Schwärmen, fliegen viel und halten engen Kontakt zueinander.',
          'Deshalb fühlen sie sich zu Hause am wohlsten, wenn sie nicht allein sind. Ein einzelner Vogel braucht besonders viel Ansprache, besser ist die Haltung mindestens zu zweit.',
        ],
      },
      {
        heading: 'Wie alt werden Wellensittiche?',
        paragraphs: [
          'Typisch sind etwa 7 bis 10 Jahre. Bei guter Pflege erreichen manche Vögel 12 bis 15 Jahre.',
          'Alter, Haltung, Ernährung und regelmäßige Beobachtung spielen zusammen. Ein ruhiger Alltag und täglicher Freiflug unterstützen ein langes Leben.',
        ],
      },
    ],
  },
  {
    slug: 'haltung',
    title: 'Haltung, Käfig & Freiflug',
    summary: 'Platz, Sicherheit und jeden Tag Zeit außerhalb des Käfigs.',
    sections: [
      {
        heading: 'Der Käfig als sicherer Ort',
        paragraphs: [
          'Der Käfig sollte so groß sein, dass die Vögel die Flügel öffnen und kurze Strecken flattern können. Waagerechte Gitter helfen beim Klettern.',
          'Mehrere Sitzstangen unterschiedlicher Dicke, Futter- und Wasserstellen sowie etwas Beschäftigung gehören dazu. Der Boden bleibt sauber, Näpfe werden täglich gereinigt.',
        ],
      },
      {
        heading: 'Täglicher Freiflug',
        paragraphs: [
          'Wellensittiche brauchen jeden Tag Freiflug in einem sicheren Zimmer. Plane dafür feste Zeiten ein, in denen Fenster und Türen geschlossen sind.',
        ],
        bullets: [
          'Fenster kippen nur mit Schutz, besser ganz schließen.',
          'Giftige Pflanzen, offene Töpfe und heiße Herdplatten sichern.',
          'Spiegel, Ventilatoren und Kabel außer Reichweite halten.',
          'Andere Haustiere während des Freiflugs fernhalten.',
        ],
      },
      {
        heading: 'Ein sicheres Zimmer',
        paragraphs: [
          'Schau dich vor dem Freiflug einmal in Ruhe um. Was für Menschen harmlos ist, kann für einen neugierigen Vogel gefährlich werden. Lieber einmal mehr prüfen.',
        ],
      },
    ],
  },
  {
    slug: 'gesundheit',
    title: 'Gesundheit & Warnzeichen',
    summary: 'Aufmerksam beobachten und bei Auffälligkeiten Hilfe holen.',
    healthCallout: true,
    sections: [
      {
        heading: 'Täglich kurz hinschauen',
        paragraphs: [
          'Ein kurzer Blick am Morgen und am Abend hilft, Veränderungen früh zu bemerken. Achte auf Haltung, Atmung, Kot, Appetit und Gewicht.',
          'Diese Liste ersetzt keine Untersuchung. Sie soll dir nur helfen, aufmerksam zu bleiben.',
        ],
      },
      {
        heading: 'Warnzeichen ernst nehmen',
        paragraphs: [
          'Bitte hol dir rasch fachlichen Rat, wenn dir eines dieser Zeichen auffällt:',
        ],
        bullets: [
          'Der Vogel sitzt aufgeplustert am Boden.',
          'Du hörst Atemgeräusche oder siehst schwere Atmung.',
          'Der Kot ist wässrig oder ungewöhnlich verfärbt (Durchfall).',
          'Der Vogel nimmt sichtbar ab oder wirkt mager.',
          'Erbrechen oder verklebtes Gefieder am Kopf.',
          'Der Vogel frisst kaum noch oder wirkt teilnahmslos.',
        ],
      },
      {
        heading: 'Ruhig bleiben und handeln',
        paragraphs: [
          'Halte den Vogel warm und zugfrei, wenn er schwach wirkt, und vermeide unnötigen Stress. Notiere, was dir aufgefallen ist, und nimm den Steckbrief mit.',
        ],
      },
    ],
  },
]
