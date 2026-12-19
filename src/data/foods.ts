import type { FoodItem } from '../types'

export const FOODS: FoodItem[] = [
  {
    id: 'koernerfutter',
    name: 'Körnerfutter',
    aliases: ['Koerner', 'Körnermischung', 'Grundfutter'],
    status: 'erlaubt',
    explanation:
      'Eine gute Körnermischung ist das tägliche Grundfutter. Wellensittiche brauchen sie jeden Tag, nicht nur als Beilage.',
    tip: 'Fülle jeden Tag frisch nach und entferne leere Spelzen. Altes, muffiges Futter bitte wegwerfen.',
  },
  {
    id: 'kolbenhirse',
    name: 'Kolbenhirse',
    aliases: ['Hirse', 'Hirsekolben', 'Leckerli'],
    status: 'masse',
    explanation:
      'Kolbenhirse schmeckt den meisten Wellensittichen sehr gut. Sie ist aber eher ein Leckerli als das Hauptfutter.',
    tip: 'Nutze kleine Stücke zum Zähmen. Als Dauerfutter macht zu viel Hirse dick und einseitig.',
  },
  {
    id: 'gurke',
    name: 'Gurke',
    aliases: ['Salatgurke', 'Schlangengurke'],
    status: 'erlaubt',
    explanation:
      'Gurke ist mild, wasserreich und wird oft gern angenommen. Sie eignet sich gut als tägliches Frischfutter.',
    tip: 'Wasche die Gurke gründlich und biete kleine Stücke an. Reste am Abend aus dem Käfig nehmen.',
  },
  {
    id: 'moehre',
    name: 'Möhre',
    aliases: ['Karotte', 'Moehre', 'Möhrengrün'],
    status: 'erlaubt',
    explanation:
      'Möhren sind ein bewährtes Gemüse für Wellensittiche. Auch das Grün darf in kleinen Mengen mit dabei sein.',
    tip: 'Raspel die Möhre fein oder stecke ein Stück an eine Futterklammer. Bio-Ware gründlich waschen.',
  },
  {
    id: 'apfel',
    name: 'Apfel ohne Kerne',
    aliases: ['Apfel', 'Apfelstück'],
    status: 'masse',
    explanation:
      'Apfel ohne Kerngehäuse ist als kleine Obstgabe in Ordnung. Obst enthält aber viel Zucker.',
    tip: 'Nur das Fruchtfleisch geben, höchstens ein- bis zweimal pro Woche ein kleines Stück. Kerne immer entfernen.',
  },
  {
    id: 'brokkoli',
    name: 'Brokkoli',
    aliases: ['Broccoli'],
    status: 'erlaubt',
    explanation:
      'Brokkoli wird von vielen Fachstellen als geeignetes Gemüse genannt. Kleine Röschen sind gut zu knabbern.',
    tip: 'Gründlich waschen und nur kleine Mengen anbieten. Wenn der Kot stark riecht oder weicher wird, pausieren.',
  },
  {
    id: 'basilikum',
    name: 'Basilikum',
    aliases: ['Basil'],
    status: 'masse',
    explanation:
      'Basilikum ist ungiftig, enthält aber ätherische Öle. Deshalb nur selten und in kleinen Mengen.',
    tip: 'Ein paar Blättchen reichen. Nur ungespritzte Kräuter aus dem Garten oder Bio-Anbau verwenden.',
  },
  {
    id: 'loewenzahn',
    name: 'Löwenzahn',
    aliases: ['Loewenzahn', 'Pusteblume', 'Kuhblume'],
    status: 'erlaubt',
    explanation:
      'Löwenzahn ist ein wertvolles Wildkraut. Blätter und Blüten werden von vielen Wellensittichen gern gefressen.',
    tip: 'Nur von ungespritzten Wiesen sammeln, fern von Straßen und Hundewiesen. Vor dem Füttern gründlich waschen.',
  },
  {
    id: 'vogelmiere',
    name: 'Vogelmiere',
    aliases: ['Vogelmiere Kraut', 'Hühnerdarm'],
    status: 'erlaubt',
    explanation:
      'Vogelmiere ist ein klassisches, gut verträgliches Grünfutter. Viele Vögel knabbern sie besonders gern.',
    tip: 'Frisch sammeln oder kaufen, waschen und welkes Kraut rasch entfernen.',
  },
  {
    id: 'petersilie',
    name: 'Petersilie',
    aliases: ['Petersilienkraut'],
    status: 'masse',
    explanation:
      'Petersilienkraut ist in kleinen Mengen üblich. Sehr große Mengen wären ungünstig, die Wurzel gehört nicht ins Futter.',
    tip: 'Ein paar Blättchen reichen. Keine Petersilienwurzel und keine großen Sträuße anbieten.',
  },
  {
    id: 'golliwoog',
    name: 'Golliwoog',
    aliases: ['Callisia', 'Schönpolster', 'Kriechendes Schönpolster'],
    status: 'erlaubt',
    explanation:
      'Golliwoog ist eine beliebte Futterpflanze. Blätter, Stängel und Blüten dürfen geknabbert werden.',
    tip: 'Nur Pflanzen mit Kennzeichnung als Tierfutter verwenden. Erde und Wurzeln abdecken, damit kein Dünger aufgenommen wird.',
  },
  {
    id: 'zucchini',
    name: 'Zucchini',
    aliases: ['Zucchino'],
    status: 'erlaubt',
    explanation:
      'Zucchini ist mildes Gemüse und eignet sich gut für den täglichen Frischfutter-Teller.',
    tip: 'Roh und gewaschen in kleinen Stücken anbieten. Weiche Reste am Abend entfernen.',
  },
  {
    id: 'paprika',
    name: 'Paprika',
    aliases: ['Paprikaschote', 'Gemüsepaprika'],
    status: 'erlaubt',
    explanation:
      'Paprika ist vitaminreich und wird oft gern angenommen. Scharfe Chilis gehören nicht dazu.',
    tip: 'Nur milde Gemüsepaprika verwenden, Kerne und Stiel entfernen, gründlich waschen.',
  },
  {
    id: 'banane',
    name: 'Banane',
    aliases: ['Banane Stück'],
    status: 'masse',
    explanation:
      'Banane ist ungiftig, aber süß und klebrig. Sie eignet sich nur als seltene Kleinigkeit.',
    tip: 'Ein winziges Stück reicht. Danach Schnabel und Gefieder im Blick behalten, falls etwas kleben bleibt.',
  },
  {
    id: 'erdbeere',
    name: 'Erdbeere',
    aliases: ['Erdbeeren'],
    status: 'masse',
    explanation:
      'Erdbeeren sind als seltene Obstgabe möglich. Wie anderes Obst sollten sie nicht täglich auf dem Plan stehen.',
    tip: 'Gründlich waschen, das Grün entfernen und nur ein kleines Stück geben.',
  },
  {
    id: 'weintrauben',
    name: 'Weintrauben',
    aliases: ['Trauben', 'Weintraube'],
    status: 'masse',
    explanation:
      'Weintrauben sind süß. Sie dürfen nur selten und in sehr kleinen Mengen angeboten werden.',
    tip: 'Waschen, halbieren und Kerne entfernen, falls welche drin sind. Lieber Beeren mit weniger Zucker wählen.',
  },
  {
    id: 'eisbergsalat',
    name: 'Eisbergsalat',
    aliases: ['Eisberg', 'Salat'],
    status: 'masse',
    explanation:
      'Eisbergsalat ist nicht giftig, enthält aber viel Wasser und wenig Nährstoffe. Der Kot kann danach flüssiger wirken.',
    tip: 'Nur selten und wenig geben. Besser sind nährstoffreichere Blätter wie Endivie oder Kräuter.',
  },
  {
    id: 'spinat',
    name: 'Spinat',
    aliases: ['Spinatblaetter'],
    status: 'masse',
    explanation:
      'Spinat enthält Oxalsäure. Deshalb nur selten und in kleinen Mengen, nicht bei bekannten Nierenproblemen.',
    tip: 'Junge Blätter waschen und nur ein wenig anbieten. Im Zweifel lieber Gurke oder Möhre wählen.',
  },
  {
    id: 'kresse',
    name: 'Kresse',
    aliases: ['Gartenkresse'],
    status: 'erlaubt',
    explanation:
      'Kresse ist ein einfaches, frisches Kraut und lässt sich gut auf der Fensterbank ziehen.',
    tip: 'Nur ungedüngte oder als Futter gezogene Kresse verwenden und vor dem Füttern abspülen.',
  },
  {
    id: 'fenchel',
    name: 'Fenchel',
    aliases: ['Fenchelknolle', 'Fenchelgrün'],
    status: 'erlaubt',
    explanation:
      'Fenchel, auch das Grün, wird oft gut vertragen und bringt Abwechslung ins Frischfutter.',
    tip: 'Fein schneiden und in kleinen Mengen anbieten. Reste am Abend entfernen.',
  },
  {
    id: 'chinakohl',
    name: 'Chinakohl',
    aliases: ['Chinakohlblatt'],
    status: 'erlaubt',
    explanation:
      'Chinakohl ist ein mildes Blattgemüse und eignet sich als Teil der täglichen Frischkost.',
    tip: 'Äußere Blätter entfernen, gründlich waschen und ein kleines Blatt anbieten.',
  },
  {
    id: 'birne',
    name: 'Birne ohne Kerne',
    aliases: ['Birne'],
    status: 'masse',
    explanation:
      'Birne ohne Kerngehäuse ist als seltene Obstgabe möglich. Auch hier gilt: Zucker nur sparsam.',
    tip: 'Nur weiches Fruchtfleisch geben, Kerne und Gehäuse entfernen.',
  },
  {
    id: 'kartoffel-gekocht',
    name: 'Gekochte Kartoffel',
    aliases: ['Kartoffel gekocht', 'Pellkartoffel'],
    status: 'masse',
    explanation:
      'Eine ungesalzene, gekochte Kartoffel ist in kleinen Mengen möglich. Roh ist die Kartoffel ungeeignet.',
    tip: 'Ohne Salz und Gewürze kochen, abkühlen lassen und nur ein kleines Stück geben.',
  },
  {
    id: 'mangold',
    name: 'Mangold',
    aliases: ['Mangoldblatt'],
    status: 'masse',
    explanation:
      'Mangold kann in sehr kleinen Mengen gegeben werden. Wegen der Inhaltsstoffe besser selten, nicht bei Nierenproblemen.',
    tip: 'Nur ein kleines Blatt, gut gewaschen. Lieber öfter Möhre oder Gurke anbieten.',
  },
  {
    id: 'hirtenseppel',
    name: 'Hirtentäschel',
    aliases: ['Hirtentaeschel', 'Hirtentäschelkraut'],
    status: 'erlaubt',
    explanation:
      'Hirtentäschel gehört zu den geeigneten Wildkräutern für Wellensittiche.',
    tip: 'Nur von sauberen, ungespritzten Stellen sammeln und gründlich waschen.',
  },
  {
    id: 'wegerich',
    name: 'Wegerich',
    aliases: ['Spitzwegerich', 'Breitwegerich'],
    status: 'erlaubt',
    explanation:
      'Wegerich ist ein robustes Wildkraut und wird oft gern angenommen.',
    tip: 'Sauber sammeln, waschen und nur frische Blätter anbieten.',
  },
  {
    id: 'avocado',
    name: 'Avocado',
    aliases: ['Avocados'],
    status: 'giftig',
    explanation:
      'Avocado ist für Wellensittiche giftig. Schon kleine Mengen können lebensgefährlich sein.',
    tip: 'Niemals anbieten, auch nicht ein winziges Stück vom Teller. Bei Verdacht sofort zum vogelkundigen Tierarzt.',
  },
  {
    id: 'schokolade',
    name: 'Schokolade',
    aliases: ['Kakao', 'Schoko'],
    status: 'giftig',
    explanation:
      'Schokolade und Kakao enthalten Stoffe, die Vögel nicht abbauen können. Das ist lebensgefährlich.',
    tip: 'Süßigkeiten gehören nie in Reichweite. Auch Krümel vom Tisch sind tabu.',
  },
  {
    id: 'zwiebel',
    name: 'Zwiebel',
    aliases: ['Zwiebeln', 'Lauchzwiebel roh'],
    status: 'giftig',
    explanation:
      'Zwiebeln können die roten Blutkörperchen schädigen. Das gilt auch für Reste in Speisen.',
    tip: 'Keine Zwiebel, kein Zwiebelpulver und keine Essensreste mit Zwiebel geben.',
  },
  {
    id: 'knoblauch',
    name: 'Knoblauch',
    aliases: ['Knoblauchzehe'],
    status: 'giftig',
    explanation:
      'Knoblauch ist wie die Zwiebel für Vögel giftig und gehört nicht ins Futter.',
    tip: 'Auch gewürzte Speisen mit Knoblauch sind ungeeignet. Im Zweifel weglassen.',
  },
  {
    id: 'kaffee',
    name: 'Kaffee',
    aliases: ['Koffein', 'Espresso'],
    status: 'giftig',
    explanation:
      'Kaffee und andere koffeinhaltige Getränke sind für Wellensittiche giftig.',
    tip: 'Tassen nie offen stehen lassen, wenn der Vogel Freiflug hat.',
  },
  {
    id: 'alkohol',
    name: 'Alkohol',
    aliases: ['Bier', 'Wein', 'Schnaps'],
    status: 'giftig',
    explanation:
      'Alkohol ist für Vögel giftig. Schon kleine Mengen können schweren Schaden anrichten.',
    tip: 'Gläser und Flaschen während des Freiflugs wegräumen.',
  },
  {
    id: 'salz',
    name: 'Salz',
    aliases: ['Salzig', 'Salzstange'],
    status: 'giftig',
    explanation:
      'Salz belastet die Nieren von Vögeln stark. Schon wenig kann gefährlich sein.',
    tip: 'Keine salzigen Snacks, keine gesalzenen Kartoffeln, kein Gebäck vom Tisch.',
  },
  {
    id: 'brot',
    name: 'Brot und Gebäck',
    aliases: ['Broetchen', 'Brötchen', 'Kuchen'],
    status: 'giftig',
    explanation:
      'Brot, Brötchen und Gebäck sind oft gesalzen oder gewürzt. Für Wellensittiche ist das ungeeignet und riskant.',
    tip: 'Kein Brot vom Frühstückstisch anbieten. Lieber Körner und frisches Gemüse.',
  },
  {
    id: 'gewuerze',
    name: 'Gewürzte Speisen',
    aliases: ['Gewuerze', 'Essensreste', 'Fertiggerichte'],
    status: 'giftig',
    explanation:
      'Gewürze, Soßen und menschliche Essensreste sind für Vögel ungeeignet. Viele enthalten Salz, Zwiebel oder Fett.',
    tip: 'Nur naturbelassenes Vogelfutter geben. Im Zweifel weglassen.',
  },
  {
    id: 'apfelkerne',
    name: 'Apfelkerne',
    aliases: ['Apfelkern', 'Kerngehäuse'],
    status: 'giftig',
    explanation:
      'Apfelkerne enthalten Stoffe, die im Körper Blausäure freisetzen können. Das Fruchtfleisch ohne Kerne ist etwas anderes.',
    tip: 'Apfel immer schälen oder zumindest das Kerngehäuse vollständig entfernen.',
  },
  {
    id: 'kirschkerne',
    name: 'Kirschkerne und Obstkerne',
    aliases: ['Kirschkern', 'Pflaumenkern', 'Aprikosenkern', 'Steinobst'],
    status: 'giftig',
    explanation:
      'Kerne von Kirschen, Pflaumen, Pfirsichen und Aprikosen sind giftig. Auch angebissene Kerne gehören nicht in den Käfig.',
    tip: 'Steinobst nur entkernt und selten als Obstgabe. Kerne sofort entsorgen.',
  },
  {
    id: 'kartoffel-roh',
    name: 'Rohe Kartoffel',
    aliases: ['Kartoffel roh', 'Kartoffelschale'],
    status: 'giftig',
    explanation:
      'Rohe Kartoffeln und besonders grüne Stellen oder Keime enthalten Solanin. Das ist giftig.',
    tip: 'Keine rohen Kartoffeln, Schalen oder Keime anbieten. Nur eine ungesalzene gekochte Kartoffel wäre denkbar.',
  },
  {
    id: 'tomatengruen',
    name: 'Tomatengrün',
    aliases: ['Tomatenblaetter', 'Tomatenblätter', 'Tomatenstängel', 'unreife Tomate'],
    status: 'giftig',
    explanation:
      'Blätter, Stängel und unreife grüne Tomaten enthalten Solanin und sind giftig.',
    tip: 'Keine Tomatenpflanze in Reichweite stellen. Im Zweifel die ganze Pflanze weglassen.',
  },
  {
    id: 'efeu',
    name: 'Efeu',
    aliases: ['Hedera'],
    status: 'giftig',
    explanation:
      'Efeu ist eine giftige Zimmer- und Gartenpflanze. Blätter und Beeren dürfen nicht angeknabbert werden.',
    tip: 'Efeu aus dem Vogelzimmer entfernen, bevor Freiflug beginnt.',
  },
  {
    id: 'weihnachtsstern',
    name: 'Weihnachtsstern',
    aliases: ['Poinsettie', 'Christstern'],
    status: 'giftig',
    explanation:
      'Der Weihnachtsstern ist giftig. Gerade in der Adventszeit steht er oft in Wohnungen.',
    tip: 'Die Pflanze außer Reichweite stellen oder besser ganz aus dem Vogelzimmer nehmen.',
  },
  {
    id: 'bohnen-roh',
    name: 'Rohe Bohnen',
    aliases: ['Bohnen', 'Hülsenfrüchte roh', 'Kidneybohnen'],
    status: 'giftig',
    explanation:
      'Rohe Bohnen und viele rohe Hülsenfrüchte sind für Vögel unverträglich und können schwere Beschwerden auslösen.',
    tip: 'Keine rohen Bohnen anbieten. Auch Dosenbohnen und gewürzte Gerichte weglassen.',
  },
  {
    id: 'rhabarber',
    name: 'Rhabarber',
    aliases: ['Rhabarberblatt'],
    status: 'giftig',
    explanation:
      'Rhabarber, besonders die Blätter, ist für Wellensittiche ungeeignet und giftig.',
    tip: 'Weder Stangen noch Blätter anbieten.',
  },
]
