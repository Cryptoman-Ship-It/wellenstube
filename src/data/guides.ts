import type { GuideArticle } from '../types'

export const TAMING_GUIDES: GuideArticle[] = [
  {
    slug: 'eingewoehnung',
    title: 'Eingewöhnung & erste Tage',
    summary: 'Ruhe, ein fester Platz und wenig Trubel helfen beim Ankommen.',
    more: [
      'Ein neuer Vogel bleibt zuerst in einem eigenen Käfig neben den anderen. So kann er ankommen, und die bisherigen Vögel bleiben geschützt.',
      'Paare bitte nicht trennen. Wellensittiche gehören mindestens zu zweit.',
    ],
    source: 'Deutscher Tierschutzbund, Birds-Online',
    sections: [
      {
        heading: 'Erst einmal ankommen lassen',
        image: 'eingewoehnung-ankommen',
        paragraphs: [
          'Die ersten Tage sind für einen Wellensittich anstrengend. Neue Geräusche, neues Licht und neue Menschen brauchen Zeit.',
          'Stelle den Käfig an einen hellen, ruhigen Ort ohne Zugluft. Nicht direkt neben die Heizung, nicht in die pralle Sonne und nicht in einen Durchgangsflur.',
        ],
        more: [
          'Neue Vögel mindestens 2 Wochen, besser bis zu 6 Wochen, getrennt halten. Vor dem Zusammenführen gehört eine Eingangsuntersuchung beim vogelkundigen Tierarzt dazu.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Was in den ersten Tagen hilft',
        image: 'eingewoehnung-erste-tage',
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
        image: 'eingewoehnung-geduld',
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
    more: [
      'Wellensittiche gehören mindestens zu zweit. Ein Partner ersetzt die menschliche Ansprache nicht, gibt dem Vogel aber Nähe und Sicherheit im Alltag.',
    ],
    source: 'Deutscher Tierschutzbund',
    sections: [
      {
        heading: 'Berechenbar bleiben',
        image: 'vertrauen-berechenbar',
        paragraphs: [
          'Wellensittiche lernen schnell, ob ein Mensch ruhig und vorhersehbar ist. Setz dich täglich ein paar Minuten in die Nähe des Käfigs.',
          'Sprich mit weicher Stimme. Du musst nichts Besonderes sagen. Wichtig ist der freundliche, gleichmäßige Ton.',
        ],
      },
      {
        heading: 'Langsame Bewegungen',
        image: 'vertrauen-langsam',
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
        image: 'vertrauen-erfolge',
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
    more: [
      'Kolbenhirse bleibt ein Leckerli. Das tägliche Grundfutter ist eine gute Körnermischung.',
    ],
    source: 'Deutscher Tierschutzbund',
    sections: [
      {
        heading: 'Hirse als freundliches Angebot',
        image: 'hirse-angebot',
        paragraphs: [
          'Viele Wellensittiche sind neugierig auf Kolbenhirse. Halte ein kleines Stück ruhig durch die Gitterstäbe oder später in den Käfig.',
          'Zwinge den Vogel nicht. Wenn er wegfliegt, nimm die Hand zurück und versuche es später noch einmal.',
        ],
      },
      {
        heading: 'Schritt für Schritt näher',
        image: 'hirse-naeher',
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
        image: 'hirse-ohne-druck',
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
    more: [
      'Wenn Partner einander füttern, ist das normales Schwarmverhalten. Würgen ohne Partner, dazu unverdaute Körner im Kot oder Abmagerung trotz Fressen, gehört zum vogelkundigen Tierarzt.',
    ],
    source: 'Birds-Online',
    sections: [
      {
        heading: 'So wirkt ein entspannter Vogel',
        image: 'koerpersprache-entspannt',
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
        image: 'koerpersprache-stress',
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
        heading: 'Füttern unter Partnern',
        image: 'koerpersprache-fuettern',
        paragraphs: [
          'Wenn zwei Wellensittiche einander füttern, ist das oft Zuneigung und Alltag im Schwarm. Das ist etwas anderes als krankhaftes Würgen.',
        ],
        more: [
          'Würgt ein Vogel Körner hoch, ohne dass ein Partner oder ein Spiegel im Spiel ist, nimm das ernst. Spiegel und Plastikvögel gehören nicht in den Käfig, weil sie den Fütterungstrieb auslösen können.',
        ],
        uncertaintyNote:
          'Spiegel und Plastikvögel gehören nicht in den Käfig. Manche ältere Bücher und Händler empfehlen sie noch, fachlich sind sie kein Ersatz für einen Partner.',
        source: 'Birds-Online',
      },
      {
        heading: 'Was du dann tun kannst',
        image: 'koerpersprache-handeln',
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
    more: [
      'Übe nur, wenn der Vogel satt und ruhig ist. Ein hungriger Vogel lernt schlechter, und Druck zerstört Vertrauen.',
    ],
    sections: [
      {
        heading: 'Erst Vertrauen, dann der Finger',
        image: 'finger-vertrauen',
        paragraphs: [
          'Auf den Finger steigen klappt am besten, wenn dein Vogel dich schon kennt. Übe an einem ruhigen Ort, ohne Publikum und ohne Eile.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        image: 'finger-schritte',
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
        image: 'finger-noch-nicht',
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
    more: [
      'Halte die Belohnung winzig, zum Beispiel ein Krümelchen Hirse. Sonst ist der Vogel schnell satt und die Übung endet zu früh.',
    ],
    sections: [
      {
        heading: 'Was der Clicker bedeutet',
        image: 'clicker-bedeutung',
        paragraphs: [
          'Ein Clicker macht ein kurzes, immer gleiches Geräusch. Direkt danach gibt es eine kleine Belohnung, zum Beispiel ein Krümelchen Hirse.',
          'So lernt der Vogel: Nach dem Klick kommt etwas Gutes. Das Geräusch markiert den richtigen Moment.',
        ],
      },
      {
        heading: 'Target: einem Stab folgen',
        image: 'clicker-target',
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
        image: 'clicker-ohne',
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
    more: [
      'Manche Vögel lernen Wörter, andere pfeifen oder zwitschern nur. Gemeinsame Zeit zählt mehr als Kunststücke.',
    ],
    uncertaintyNote:
      'Ob und wie gut ein Vogel spricht, ist sehr unterschiedlich. Feste Zeitangaben, wann ein Wellensittich sprechen lernen soll, gehören deshalb nicht in die Anleitung.',
    sections: [
      {
        heading: 'Zuhören und nachahmen',
        image: 'sprechen-zuhoeren',
        paragraphs: [
          'Wellensittiche sind Schwarmvögel und ahmen gern Geräusche nach. Manche lernen Wörter, andere pfeifen Melodien. Beides ist schön.',
          'Sprich ein kurzes Wort oft und freundlich vor, am besten immer in derselben Situation, zum Beispiel zur Begrüßung.',
        ],
      },
      {
        heading: 'Spielerisch bleiben',
        image: 'sprechen-spielerisch',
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
        image: 'sprechen-talent',
        paragraphs: [
          'Nicht jeder Wellensittich spricht. Manche pfeifen, manche zwitschern nur. Auch das ist völlig in Ordnung. Gemeinsame Zeit zählt mehr als Kunststücke.',
        ],
        uncertaintyNote:
          'Ob und wie gut ein Vogel spricht, ist sehr unterschiedlich. Es gibt keine feste Frist, nach der ein Vogel sprechen soll.',
      },
    ],
  },
  {
    slug: 'beschaeftigung',
    title: 'Beschäftigung & Kopfarbeit',
    summary: 'Naturäste, Futtersuche und Schredderspielzeug halten wach.',
    more: [
      'In der Natur suchen Wellensittiche einen großen Teil des Tages nach Futter. Der Tierschutzbund nennt etwa 80 Prozent. Deshalb lohnt sich Futtersuche als tägliche Beschäftigung.',
    ],
    source: 'Deutscher Tierschutzbund',
    sections: [
      {
        heading: 'Kauen und klettern',
        image: 'beschaeftigung-kauen-klettern',
        paragraphs: [
          'Wellensittiche brauchen Beschäftigung. Unbehandelte Naturäste, zum Beispiel von Weide oder Obstbäumen, laden zum Knabbern und Klettern ein.',
        ],
        bullets: [
          'Nur saubere, ungespritzte Äste verwenden.',
          'Verschiedene Dicken anbieten, damit die Füße Abwechslung haben.',
          'Äste festigen, damit nichts herunterfällt.',
        ],
        more: [
          'Plastikstangen mit immer gleicher Dicke und Sandpapierstangen gehören nicht in den Käfig. Gleich dicke Sitzplätze können Sohlengeschwüre fördern.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Futter suchen lassen',
        image: 'beschaeftigung-futter-suchen',
        paragraphs: [
          'Verstecke ein paar Körner in einer Papierrolle, unter einem Blatt oder in einem Futtersuchspiel. So arbeitet der Kopf mit, und Langeweile wird seltener.',
        ],
        more: [
          'Futtersuche darf ruhig einen Teil des Tages füllen. In der Natur verbringen Wellensittiche etwa 80 Prozent der Wachzeit mit der Nahrungssuche.',
        ],
        source: 'Deutscher Tierschutzbund',
      },
      {
        heading: 'Schreddern erlaubt',
        image: 'beschaeftigung-schreddern',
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
    summary: 'Wellensittiche kommen aus Australien und gehören mindestens zu zweit.',
    more: [
      'Belegte Höchstalter liegen bei etwa 10 bis 15 Jahren. Schätzungen zufolge stirbt knapp die Hälfte leider schon vor dem 5. Lebensjahr, oft wegen Haltungs- und Ernährungsfehlern.',
    ],
    uncertaintyNote:
      'Das Höchstalter von etwa 10 bis 15 Jahren ist belegt. Das Durchschnittsalter ist nur geschätzt: knapp die Hälfte stirbt vor dem 5. Lebensjahr.',
    source: 'Birds-Online, Deutscher Tierschutzbund',
    sections: [
      {
        heading: 'Schwarmvögel aus Australien',
        image: 'herkunft-australien',
        paragraphs: [
          'Wellensittiche stammen aus Australien. In der Natur leben sie in großen Schwärmen, fliegen viel und halten engen Kontakt zueinander.',
          'Wellensittiche gehören mindestens zu zweit. Einzelhaltung ist nicht artgerecht. Ein Partner gibt Nähe, Ansprache und Sicherheit.',
        ],
        more: [
          'Ein neuer Vogel zieht zuerst in einen eigenen Käfig neben den anderen ein. Paare bitte nicht trennen.',
        ],
        source: 'Deutscher Tierschutzbund, Birds-Online',
      },
      {
        heading: 'Wie alt werden Wellensittiche?',
        image: 'herkunft-alter',
        paragraphs: [
          'Belegt ist ein Höchstalter von etwa 10 bis 15 Jahren bei guter Haltung. Schätzungen zufolge stirbt knapp die Hälfte leider schon vor dem 5. Lebensjahr.',
          'Haltung, Ernährung, Freiflug und aufmerksames Beobachten spielen zusammen. Ein ruhiger Alltag unterstützt ein langes Leben.',
        ],
        uncertaintyNote:
          'Das Höchstalter von etwa 10 bis 15 Jahren ist belegt. Das Durchschnittsalter ist nur geschätzt: knapp die Hälfte stirbt vor dem 5. Lebensjahr.',
        source: 'Birds-Online, Deutscher Tierschutzbund',
      },
    ],
  },
  {
    slug: 'haltung',
    title: 'Haltung, Käfig & Freiflug',
    summary: 'Platz, natürliche Sitzäste, Baden und jeden Tag Freiflug.',
    more: [
      'Standardkäfige aus dem Zoofachhandel sind zu klein. Ohne täglichen Freiflug braucht es mindestens 4 m² Grundfläche und 2 m Höhe. Auch mit regelmäßigem Freiflug gilt: so geräumig wie möglich, eher breit als hoch, mit waagerechten Gitterstäben.',
    ],
    source: 'Deutscher Tierschutzbund',
    sections: [
      {
        heading: 'Der Käfig als sicherer Ort',
        image: 'haltung-kaefig',
        paragraphs: [
          'Standardkäfige aus dem Zoofachhandel sind zu klein. Ohne täglichen Freiflug braucht es mindestens 4 m² Grundfläche und 2 m Höhe.',
          'Auch mit regelmäßigem Freiflug gilt: so geräumig wie möglich, eher breit als hoch, mit waagerechten Gitterstäben zum Klettern.',
        ],
        more: [
          'Mehrere natürliche Holzäste unterschiedlicher Dicke gehören dazu. Plastikstangen und Sandpapierstangen meiden, weil gleich dicke Sitzplätze Sohlengeschwüre fördern können.',
          'Jeder Vogel braucht eine eigene Futter- und Wasserstelle. Eine Bademöglichkeit gehört zum Alltag.',
        ],
        source: 'Deutscher Tierschutzbund, Birds-Online',
      },
      {
        heading: 'Sitzäste, Baden und Näpfe',
        image: 'haltung-sitzaeste-baden',
        paragraphs: [
          'Natürliche Holzäste unterschiedlicher Dicke sind besser als glatte Plastikstangen. Der Boden bleibt sauber, Näpfe werden täglich gereinigt.',
          'Biete eine flache Schale oder eine geeignete Vogelbadewanne an. Manche Vögel baden im Grün oder unter einem feinen Sprühnebel.',
        ],
        more: [
          'Sandpapierstangen reiben die Fußsohlen auf und gehören nicht in den Käfig.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Raumklima und Licht',
        image: 'haltung-raumklima',
        paragraphs: [
          'Als Raumtemperatur gelten etwa 18 bis 20 °C als angenehm. Tageslicht ist wichtig. Keine Zugluft, keine pralle Sonne hinter Glas.',
        ],
        more: [
          'Bei reiner Innenhaltung empfehlen Fachstellen eine UVB-Vogellampe. Art der Lampe, Abstand, Flackerfreiheit und Brenndauer entscheiden. Falsch eingesetzt kann sie schaden. Bitte mit dem vogelkundigen Tierarzt absprechen.',
        ],
        uncertaintyNote:
          'Der Tierschutzbund empfiehlt eine UVB-Lampe bei reiner Innenhaltung, Birds-Online wegen Vitamin D. Art der Lampe, Abstand, Flackerfreiheit und Brenndauer entscheiden; falsch eingesetzt kann sie schaden. Mit dem Tierarzt absprechen.',
        source: 'Deutscher Tierschutzbund, Birds-Online',
      },
      {
        heading: 'Täglicher Freiflug',
        image: 'haltung-freiflug',
        paragraphs: [
          'Wellensittiche brauchen jeden Tag Freiflug in einem sicheren Zimmer. Plane dafür feste Zeiten ein, in denen Fenster und Türen geschlossen sind.',
        ],
        bullets: [
          'Fenster kippen nur mit Schutz, besser ganz schließen.',
          'Giftige Pflanzen, offene Töpfe und heiße Herdplatten sichern.',
          'Spiegel und Plastikvögel gehören nicht in den Käfig und nicht als Ersatzpartner in den Freiflug.',
          'Ventilatoren und Kabel außer Reichweite halten.',
          'Andere Haustiere während des Freiflugs fernhalten.',
        ],
      },
      {
        heading: 'Spiegel und Plastikvögel',
        image: 'haltung-spiegel',
        paragraphs: [
          'Spiegel und Plastikvögel gehören nicht in den Käfig. Sie sind kein Ersatz für einen echten Partner und können den Fütterungstrieb auslösen.',
        ],
        uncertaintyNote:
          'Spiegel und Plastikvögel gehören nicht in den Käfig. Manche ältere Bücher und Händler empfehlen sie noch, fachlich sind sie kein Ersatz für einen Partner.',
        source: 'Birds-Online',
      },
      {
        heading: 'Ein sicheres Zimmer',
        image: 'haltung-sicheres-zimmer',
        paragraphs: [
          'Schau dich vor dem Freiflug einmal in Ruhe um. Was für Menschen harmlos ist, kann für einen neugierigen Vogel gefährlich werden. Lieber einmal mehr prüfen.',
        ],
      },
    ],
  },
  {
    slug: 'sicherheit',
    title: 'Sicherheit & Gefahren',
    summary: 'Teflon-Dämpfe, Schwermetalle, Giftpflanzen, Spiegel.',
    healthCallout: true,
    more: [
      'Überhitzte Antihaft-Pfannen, Raclette, Waffeleisen und Sandwichmaker können tödliche Dämpfe freisetzen. Erste Zeichen: Taumeln und Atemnot. Sofort an die frische Luft, dann zum vogelkundigen Tierarzt.',
    ],
    source: 'Birds-Online',
    sections: [
      {
        heading: 'Teflon und andere Antihaft-Dämpfe',
        image: 'sicherheit-teflon',
        paragraphs: [
          'Überhitzte Antihaft-Pfannen, Raclette-Geräte, Waffeleisen und Sandwichmaker können Dämpfe freisetzen, die für Vögel tödlich sind. Der Fachname dafür ist PTFE oder Teflon.',
          'Erste Zeichen können Taumeln und Atemnot sein. Bring den Vogel sofort an die frische Luft und dann zum vogelkundigen Tierarzt.',
        ],
        more: [
          'Koche im Vogelzimmer möglichst ohne solche Geräte. Schon ein überhitzter Topf in der Nähe kann gefährlich werden.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Zink und Blei',
        image: 'sicherheit-zink-blei',
        paragraphs: [
          'Verzinkte Gitter und Volierendraht, Bleibänder in Gardinen und alte Farben können Schwermetalle abgeben. Vögel knabbern gern daran.',
        ],
        more: [
          'Achte auf unbeschichteten oder vogelgeeignet beschichteten Draht. Gardinen mit Bleiband und abblätternde alte Farbe gehören außer Reichweite.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Giftige Zimmerpflanzen',
        image: 'sicherheit-giftpflanzen',
        paragraphs: [
          'Im Freiflugzimmer haben giftige Pflanzen nichts verloren. Häufig genannt werden unter anderem Efeu, Weihnachtsstern, Dieffenbachie, Alpenveilchen, Amaryllis und Oleander.',
        ],
        more: [
          'Die Giftstärken unterscheiden sich je nach Liste. Viele Pflanzen sind nicht untersucht. Im Zweifel die Pflanze aus dem Vogelzimmer nehmen. Eine ausführliche Tabelle führt Birds-Online.',
        ],
        uncertaintyNote:
          'Giftpflanzen-Listen unterscheiden sich. Birds-Online gibt Giftstärken an, viele Pflanzen sind nicht untersucht. Golliwoog gilt als Futterpflanze, aber nur ohne Dünger und Pflanzenschutz.',
        source: 'Birds-Online',
      },
      {
        heading: 'Spiegel und Plastikvögel',
        image: 'haltung-spiegel',
        paragraphs: [
          'Spiegel und Plastikvögel gehören nicht in den Käfig. Sie ersetzen keinen Partner und können Würgen und Kropfprobleme auslösen.',
        ],
        uncertaintyNote:
          'Spiegel und Plastikvögel gehören nicht in den Käfig. Manche ältere Bücher und Händler empfehlen sie noch, fachlich sind sie kein Ersatz für einen Partner.',
        source: 'Birds-Online',
      },
    ],
  },
  {
    slug: 'gesundheit',
    title: 'Gesundheit & Warnzeichen',
    summary: 'Aufmerksam beobachten und bei Auffälligkeiten Hilfe holen.',
    healthCallout: true,
    more: [
      'Megabakterien können sich durch Würgen, unverdaute Körner im Kot und Abmagerung trotz Fressen zeigen. Das ist ein Warnzeichen, keine Diagnose.',
    ],
    source: 'Birds-Online',
    sections: [
      {
        heading: 'Täglich kurz hinschauen',
        image: 'gesundheit-hinschauen',
        paragraphs: [
          'Ein kurzer Blick am Morgen und am Abend hilft, Veränderungen früh zu bemerken. Achte auf Haltung, Atmung, Kot, Appetit und Gewicht.',
          'Diese Liste ersetzt keine Untersuchung. Sie soll dir nur helfen, aufmerksam zu bleiben.',
        ],
      },
      {
        heading: 'Warnzeichen ernst nehmen',
        image: 'gesundheit-warnzeichen',
        paragraphs: [
          'Bitte hol dir rasch fachlichen Rat, wenn dir eines dieser Zeichen auffällt:',
        ],
        bullets: [
          'Der Vogel sitzt aufgeplustert am Boden.',
          'Du hörst Atemgeräusche oder siehst schwere Atmung.',
          'Der Kot ist ungewöhnlich verfärbt oder wirkt wie Durchfall: der feste Anteil ist flüssig, nicht nur der klare Urinanteil.',
          'Der wässrige Anteil im Kot ist deutlich vermehrt (Polyurie). Das ist etwas anderes als Durchfall, sollte aber ebenfalls beobachtet werden.',
          'Im Kot liegen unverdaute Körner.',
          'Der Vogel würgt Körner hoch.',
          'Der Vogel nimmt sichtbar ab oder wirkt mager, obwohl er frisst.',
          'Erbrechen oder verklebtes Gefieder am Kopf.',
          'Der Vogel frisst kaum noch oder wirkt teilnahmslos.',
          'Taumeln oder plötzliche Atemnot, zum Beispiel nach Küchendämpfen.',
        ],
        more: [
          'Würgen, unverdaute Körner im Kot und Abmagerung trotz Fressen können zu Megabakterien passen. Das ersetzt keine Untersuchung.',
          'Echter Durchfall und vermehrter Urinanteil im Kot sind zwei verschiedene Beobachtungen. Beide bitte im Blick behalten. Wenn es anhält, zum vogelkundigen Tierarzt.',
        ],
        source: 'Birds-Online',
      },
      {
        heading: 'Ruhig bleiben und handeln',
        image: 'gesundheit-ruhig-handeln',
        paragraphs: [
          'Halte den Vogel warm und zugfrei, wenn er schwach wirkt, und vermeide unnötigen Stress. Notiere, was dir aufgefallen ist, und nimm den Steckbrief mit.',
        ],
      },
    ],
  },
  {
    slug: 'tierarzt',
    title: 'Tierarzt & Quarantäne',
    summary: 'Vogelkundige Praxis, Eingangsuntersuchung und getrennte Eingewöhnung.',
    healthCallout: true,
    more: [
      'Nicht jede Kleintierpraxis kennt sich mit Vögeln aus. Suche einen vogelkundigen Fachtierarzt. Neue Vögel mindestens 2, besser bis 6 Wochen getrennt halten und vorher untersuchen lassen.',
    ],
    source: 'Birds-Online',
    sections: [
      {
        heading: 'Vogelkundiger Fachtierarzt',
        image: 'tierarzt-fachtierarzt',
        paragraphs: [
          'Nicht jede Kleintierpraxis kennt sich mit Vögeln aus. Für Wellensittiche ist ein vogelkundiger Fachtierarzt die richtige Anlaufstelle.',
          'Trag Name und Telefonnummer im Vogelprofil ein, damit du im Ernstfall nicht suchen musst.',
        ],
      },
      {
        heading: 'Neuer Vogel: Quarantäne',
        image: 'tierarzt-quarantaene',
        paragraphs: [
          'Ein neuer Vogel bleibt zuerst in einem eigenen Käfig, mindestens 2 Wochen, besser bis zu 6 Wochen. So schützt du ihn und die Vögel, die schon bei dir leben.',
        ],
        bullets: [
          'Eigener Käfig, eigene Näpfe, eigenes Spielzeug.',
          'Hände waschen, bevor du von einem Käfig zum anderen gehst.',
          'Vor dem Zusammenführen eine Eingangsuntersuchung einplanen.',
          'Paare, die schon zusammenleben, bitte nicht trennen.',
        ],
        source: 'Birds-Online, Deutscher Tierschutzbund',
      },
      {
        heading: 'Was du mitnehmen kannst',
        image: 'tierarzt-mitnehmen',
        paragraphs: [
          'Der Steckbrief im Vogelprofil hilft in der Praxis. Notiere Gewicht, Kot, Appetit und seit wann dir etwas auffällt.',
        ],
      },
    ],
  },
]
