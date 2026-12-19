import type { FoodItem } from '../types'

const RAW_FOODS: FoodItem[] = [
  {
    id: 'koernerfutter',
    name: 'Körnerfutter',
    aliases: ['Koerner', 'Körnermischung', 'Grundfutter'],
    status: 'erlaubt',
    summary: 'Tägliches Grundfutter, jeden Tag frisch nachfüllen.',
    explanation:
      'Eine gute Körnermischung ist das tägliche Grundfutter. Wellensittiche brauchen sie jeden Tag, nicht nur als Beilage.',
    tip: 'Fülle jeden Tag frisch nach und entferne leere Spelzen. Altes, muffiges Futter bitte wegwerfen.',
    source: 'Deutscher Tierschutzbund',
  },
  {
    id: 'kolbenhirse',
    name: 'Kolbenhirse',
    aliases: ['Hirse', 'Hirsekolben', 'Leckerli'],
    status: 'masse',
    summary: 'Beliebtes Leckerli, nicht das Hauptfutter.',
    explanation:
      'Kolbenhirse schmeckt den meisten Wellensittichen sehr gut. Sie ist aber eher ein Leckerli als das Hauptfutter.',
    tip: 'Nutze kleine Stücke zum Zähmen. Als Dauerfutter macht zu viel Hirse dick und einseitig.',
    source: 'Deutscher Tierschutzbund',
  },
  {
    id: 'gurke',
    name: 'Gurke',
    aliases: ['Salatgurke', 'Schlangengurke'],
    status: 'erlaubt',
    summary: 'Mildes, wasserreiches Frischfutter für den Alltag.',
    explanation:
      'Gurke ist mild, wasserreich und wird oft gern angenommen. Sie eignet sich gut als tägliches Frischfutter.',
    tip: 'Wasche die Gurke gründlich und biete kleine Stücke an. Reste am Abend aus dem Käfig nehmen.',
  },
  {
    id: 'moehre',
    name: 'Möhre',
    aliases: ['Karotte', 'Moehre', 'Möhrengrün'],
    status: 'erlaubt',
    summary: 'Bewährtes Gemüse, auch das Grün in kleinen Mengen.',
    explanation:
      'Möhren sind ein bewährtes Gemüse für Wellensittiche. Auch das Grün darf in kleinen Mengen mit dabei sein.',
    tip: 'Raspel die Möhre fein oder stecke ein Stück an eine Futterklammer. Bio-Ware gründlich waschen.',
  },
  {
    id: 'apfel',
    name: 'Apfel ohne Kerne',
    aliases: ['Apfel', 'Apfelstück'],
    status: 'masse',
    summary: 'Kleine Obstgabe ohne Kerngehäuse, nur sparsam.',
    explanation:
      'Apfel ohne Kerngehäuse ist als kleine Obstgabe in Ordnung. Obst enthält aber viel Zucker.',
    tip: 'Nur das Fruchtfleisch geben, höchstens ein- bis zweimal pro Woche ein kleines Stück. Kerne immer entfernen.',
  },
  {
    id: 'brokkoli',
    name: 'Brokkoli',
    aliases: ['Broccoli'],
    status: 'erlaubt',
    summary: 'Geeignetes Gemüse, kleine Röschen gut zum Knabbern.',
    explanation:
      'Brokkoli wird von vielen Fachstellen als geeignetes Gemüse genannt. Kleine Röschen sind gut zu knabbern.',
    tip: 'Gründlich waschen und nur kleine Mengen anbieten. Wenn der Kot stark riecht oder weicher wird, pausieren.',
  },
  {
    id: 'basilikum',
    name: 'Basilikum',
    aliases: ['Basil'],
    status: 'masse',
    summary: 'Nur selten, wegen der ätherischen Öle.',
    explanation:
      'Basilikum ist ungiftig, enthält aber ätherische Öle. Deshalb nur selten und in kleinen Mengen.',
    tip: 'Ein paar Blättchen reichen. Nur ungespritzte Kräuter aus dem Garten oder Bio-Anbau verwenden.',
    source: 'Birds-Online',
  },
  {
    id: 'loewenzahn',
    name: 'Löwenzahn',
    aliases: ['Loewenzahn', 'Pusteblume', 'Kuhblume'],
    status: 'erlaubt',
    summary: 'Wertvolles Wildkraut von ungespritzten Wiesen.',
    explanation:
      'Löwenzahn ist ein wertvolles Wildkraut. Blätter und Blüten werden von vielen Wellensittichen gern gefressen.',
    tip: 'Nur von ungespritzten Wiesen sammeln, fern von Straßen und Hundewiesen. Vor dem Füttern gründlich waschen.',
  },
  {
    id: 'vogelmiere',
    name: 'Vogelmiere',
    aliases: ['Vogelmiere Kraut', 'Hühnerdarm'],
    status: 'erlaubt',
    summary: 'Klassisches, gut verträgliches Grünfutter.',
    explanation:
      'Vogelmiere ist ein klassisches, gut verträgliches Grünfutter. Viele Vögel knabbern sie besonders gern.',
    tip: 'Frisch sammeln oder kaufen, waschen und welkes Kraut rasch entfernen.',
  },
  {
    id: 'petersilie',
    name: 'Petersilie',
    aliases: ['Petersilienkraut'],
    status: 'masse',
    summary: 'Nur wenige Blättchen, keine großen Mengen.',
    explanation:
      'Petersilienkraut ist in kleinen Mengen üblich. Sehr große Mengen wären ungünstig, die Wurzel gehört nicht ins Futter.',
    tip: 'Ein paar Blättchen reichen. Keine Petersilienwurzel und keine großen Sträuße anbieten.',
    uncertaintyNote:
      'Petersilie enthält Apiol und Myristicin. Birds-Online hält kleine Mengen für unbedenklich, andere Ratgeber nennen sie giftig. Die Menge entscheidet.',
    source: 'Birds-Online',
  },
  {
    id: 'golliwoog',
    name: 'Golliwoog',
    aliases: ['Callisia', 'Schönpolster', 'Kriechendes Schönpolster'],
    status: 'erlaubt',
    summary: 'Beliebte Futterpflanze, nur ohne Dünger und Spritzmittel.',
    explanation:
      'Golliwoog ist eine beliebte Futterpflanze. Blätter, Stängel und Blüten dürfen geknabbert werden.',
    tip: 'Nur Pflanzen mit Kennzeichnung als Tierfutter verwenden. Erde und Wurzeln abdecken, damit kein Dünger aufgenommen wird.',
    uncertaintyNote:
      'Giftpflanzen-Listen unterscheiden sich, viele Zimmerpflanzen sind nicht untersucht. Golliwoog gilt als Futterpflanze, aber nur ohne Dünger und Pflanzenschutzmittel.',
    source: 'Birds-Online',
  },
  {
    id: 'zucchini',
    name: 'Zucchini',
    aliases: ['Zucchino'],
    status: 'erlaubt',
    summary: 'Mildes Gemüse für den täglichen Frischfutter-Teller.',
    explanation:
      'Zucchini ist mildes Gemüse und eignet sich gut für den täglichen Frischfutter-Teller.',
    tip: 'Roh und gewaschen in kleinen Stücken anbieten. Weiche Reste am Abend entfernen.',
  },
  {
    id: 'paprika',
    name: 'Paprika',
    aliases: ['Paprikaschote', 'Gemüsepaprika'],
    status: 'erlaubt',
    summary: 'Milde Gemüsepaprika ja, scharfe Chilis nein.',
    explanation:
      'Paprika ist vitaminreich und wird oft gern angenommen. Scharfe Chilis gehören nicht dazu.',
    tip: 'Nur milde Gemüsepaprika verwenden, Kerne und Stiel entfernen, gründlich waschen.',
  },
  {
    id: 'banane',
    name: 'Banane',
    aliases: ['Banane Stück'],
    status: 'masse',
    summary: 'Süß und klebrig, nur als seltene Kleinigkeit.',
    explanation:
      'Banane ist ungiftig, aber süß und klebrig. Sie eignet sich nur als seltene Kleinigkeit.',
    tip: 'Ein winziges Stück reicht. Danach Schnabel und Gefieder im Blick behalten, falls etwas kleben bleibt.',
  },
  {
    id: 'erdbeere',
    name: 'Erdbeere',
    aliases: ['Erdbeeren'],
    status: 'masse',
    summary: 'Seltene Obstgabe, nicht täglich.',
    explanation:
      'Erdbeeren sind als seltene Obstgabe möglich. Wie anderes Obst sollten sie nicht täglich auf dem Plan stehen.',
    tip: 'Gründlich waschen, das Grün entfernen und nur ein kleines Stück geben.',
  },
  {
    id: 'weintrauben',
    name: 'Weintrauben',
    aliases: ['Trauben', 'Weintraube'],
    status: 'masse',
    summary: 'Süß, nur selten und in sehr kleinen Mengen.',
    explanation:
      'Weintrauben sind süß. Sie dürfen nur selten und in sehr kleinen Mengen angeboten werden.',
    tip: 'Waschen, halbieren und Kerne entfernen, falls welche drin sind. Lieber Beeren mit weniger Zucker wählen.',
  },
  {
    id: 'eisbergsalat',
    name: 'Eisbergsalat',
    aliases: ['Eisberg', 'Salat'],
    status: 'masse',
    summary: 'Viel Wasser, wenig Nährstoffe, nur selten.',
    explanation:
      'Eisbergsalat ist nicht giftig, enthält aber viel Wasser und wenig Nährstoffe. Der Kot kann danach flüssiger wirken.',
    tip: 'Nur selten und wenig geben. Besser sind nährstoffreichere Blätter wie Endivie oder Kräuter.',
    uncertaintyNote:
      'Eisbergsalat und Kopfsalat haben wenig Nährstoffe. Der Nitratgehalt hängt vom Anbau ab. Eine feste Menge gibt es nicht.',
  },
  {
    id: 'spinat',
    name: 'Spinat',
    aliases: ['Spinatblaetter'],
    status: 'masse',
    summary: 'Wegen Oxalsäure nur selten und wenig.',
    explanation:
      'Spinat enthält Oxalsäure. Deshalb nur selten und in kleinen Mengen, nicht bei bekannten Nierenproblemen.',
    tip: 'Junge Blätter waschen und nur ein wenig anbieten. Im Zweifel lieber Gurke oder Möhre wählen.',
    uncertaintyNote:
      'Spinat und Mangold enthalten Oxalsäure. Wie viel davon Wellensittichen schadet, ist nicht genau untersucht. Die Vorsicht ist sinnvoll, feste Grenzwerte gibt es nicht.',
  },
  {
    id: 'kresse',
    name: 'Kresse',
    aliases: ['Gartenkresse'],
    status: 'erlaubt',
    summary: 'Frisches Kraut, gut auf der Fensterbank zu ziehen.',
    explanation:
      'Kresse ist ein einfaches, frisches Kraut und lässt sich gut auf der Fensterbank ziehen.',
    tip: 'Nur ungedüngte oder als Futter gezogene Kresse verwenden und vor dem Füttern abspülen.',
  },
  {
    id: 'fenchel',
    name: 'Fenchel',
    aliases: ['Fenchelknolle', 'Fenchelgrün'],
    status: 'erlaubt',
    summary: 'Wird oft gut vertragen, auch das Grün.',
    explanation:
      'Fenchel, auch das Grün, wird oft gut vertragen und bringt Abwechslung ins Frischfutter.',
    tip: 'Fein schneiden und in kleinen Mengen anbieten. Reste am Abend entfernen.',
  },
  {
    id: 'chinakohl',
    name: 'Chinakohl',
    aliases: ['Chinakohlblatt'],
    status: 'erlaubt',
    summary: 'Mildes Blattgemüse für die tägliche Frischkost.',
    explanation:
      'Chinakohl ist ein mildes Blattgemüse und eignet sich als Teil der täglichen Frischkost.',
    tip: 'Äußere Blätter entfernen, gründlich waschen und ein kleines Blatt anbieten.',
  },
  {
    id: 'birne',
    name: 'Birne ohne Kerne',
    aliases: ['Birne'],
    status: 'masse',
    summary: 'Seltene Obstgabe ohne Kerngehäuse.',
    explanation:
      'Birne ohne Kerngehäuse ist als seltene Obstgabe möglich. Auch hier gilt: Zucker nur sparsam.',
    tip: 'Nur weiches Fruchtfleisch geben, Kerne und Gehäuse entfernen.',
  },
  {
    id: 'kartoffel-gekocht',
    name: 'Gekochte Kartoffel',
    aliases: ['Kartoffel gekocht', 'Pellkartoffel'],
    status: 'ungeeignet',
    summary: 'Besser weglassen, der Nutzen ist fraglich.',
    explanation:
      'Eine gekochte Kartoffel gehört nicht zum sinnvollen Wellensittich-Futter. Der Nutzen ist fraglich, deshalb besser weglassen. Roh ist die Kartoffel giftig.',
    tip: 'Lieber Körner, Gemüse und Kräuter anbieten. Keine gesalzene oder gewürzte Kartoffel vom Teller.',
    uncertaintyNote:
      'Der Nutzen der gekochten Kartoffel ist fraglich. Besser weglassen. Roh bleibt die Kartoffel giftig.',
  },
  {
    id: 'mangold',
    name: 'Mangold',
    aliases: ['Mangoldblatt'],
    status: 'masse',
    summary: 'Nur sehr kleine Mengen, besser selten.',
    explanation:
      'Mangold kann in sehr kleinen Mengen gegeben werden. Wegen der Inhaltsstoffe besser selten, nicht bei Nierenproblemen.',
    tip: 'Nur ein kleines Blatt, gut gewaschen. Lieber öfter Möhre oder Gurke anbieten.',
    uncertaintyNote:
      'Spinat und Mangold enthalten Oxalsäure. Wie viel davon Wellensittichen schadet, ist nicht genau untersucht. Die Vorsicht ist sinnvoll, feste Grenzwerte gibt es nicht.',
  },
  {
    id: 'hirtenseppel',
    name: 'Hirtentäschel',
    aliases: ['Hirtentaeschel', 'Hirtentäschelkraut'],
    status: 'erlaubt',
    summary: 'Geeignetes Wildkraut von sauberen Stellen.',
    explanation:
      'Hirtentäschel gehört zu den geeigneten Wildkräutern für Wellensittiche.',
    tip: 'Nur von sauberen, ungespritzten Stellen sammeln und gründlich waschen.',
  },
  {
    id: 'wegerich',
    name: 'Wegerich',
    aliases: ['Spitzwegerich', 'Breitwegerich'],
    status: 'erlaubt',
    summary: 'Robustes Wildkraut, oft gern angenommen.',
    explanation:
      'Wegerich ist ein robustes Wildkraut und wird oft gern angenommen.',
    tip: 'Sauber sammeln, waschen und nur frische Blätter anbieten.',
  },
  {
    id: 'grit',
    name: 'Grit und Sand',
    aliases: ['Grit', 'Vogelsand', 'Mineralfutter', 'Sepia'],
    status: 'masse',
    summary: 'Fachstellen sind sich uneinig. Bitte den vogelkundigen Tierarzt fragen.',
    explanation:
      'Ob Grit oder Sand zum Alltag gehört, beurteilen vogelkundige Tierärzte unterschiedlich. Manche nennen Grit in Fütterungshinweisen, andere raten wegen der Gefahr einer Verstopfung davon ab. Eine Sepiaschale darf bereitstehen.',
    tip: 'Nicht einfach dauerhaft nachschütten. Frage zuerst den vogelkundigen Tierarzt, ob und wie Grit bei deinem Vogel sinnvoll ist.',
    uncertaintyNote:
      'Die Universität Leipzig nennt Grit in ihren Fütterungsempfehlungen für Wellensittiche. VCA Animal Hospitals rät bei Wellensittichen von routinemäßigem Grit ab, weil manche Vögel zu viel aufnehmen und eine Verstopfung bekommen können. Deshalb keine pauschale Empfehlung, Grit immer zu geben.',
    source: 'Universität Leipzig, VCA Animal Hospitals',
    sourceUrl: 'https://vcahospitals.com/know-your-pet/budgies-feeding',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'zitrus',
    name: 'Zitrusfrüchte',
    aliases: ['Orange', 'Mandarine', 'Zitrone', 'Grapefruit'],
    status: 'masse',
    summary: 'Nur in kleinen Mengen, Schale und Spritzmittel beachten.',
    explanation:
      'Zu Zitrusfrüchten gibt es unterschiedliche Einschätzungen. Manche Fachstellen nennen Orange unter geeignetem Obst in kleinen Mengen, andere warnen wegen der Säure. Wenn überhaupt, dann nur ein winziges Stück Fruchtfleisch.',
    tip: 'Schale und Kerne weglassen. Nur gründlich gewaschenes, möglichst ungespritztes Obst verwenden. Lieber Apfel ohne Kerne oder Beeren in kleinen Mengen.',
    uncertaintyNote:
      'Die Universität Leipzig nennt Apfelsinen unter geeignetem Obst. Andere Ratgeber mahnen wegen Säure und möglicher Spritzmittelreste zur Vorsicht. Deshalb nur in kleinen Mengen und mit Hinweis auf Schale und Pestizide.',
    source: 'Universität Leipzig',
    sourceUrl:
      'https://www.vetmed.uni-leipzig.de/fileadmin/Fakult%C3%A4t_VMF/Klinik_V%C3%B6gel_Reptilien/Flyer/F%C3%BCtterungsempfehlungen_Wellensittich_200618.pdf',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'tomate-reif',
    name: 'Reife Tomate',
    aliases: ['Tomate', 'Kirschtomate'],
    status: 'masse',
    summary: 'Nur das reife Fruchtfleisch, im Zweifel weglassen.',
    explanation:
      'Grünes Tomatenkraut und unreife Tomaten sind giftig. Ob die reife Frucht in kleinen Mengen in Ordnung ist, ist umstritten. Im Zweifel lieber weglassen.',
    tip: 'Keine Tomatenpflanze in Reichweite. Wenn überhaupt, nur ein winziges Stück reifes Fruchtfleisch ohne Grün.',
    uncertaintyNote:
      'Tomatengrün und unreife Tomaten sind giftig. Ob reife Tomate in kleinen Mengen in Ordnung ist, wird unterschiedlich eingeschätzt. Im Zweifel weglassen.',
  },
  {
    id: 'avocado',
    name: 'Avocado',
    aliases: ['Avocados'],
    status: 'giftig',
    summary: 'Giftig, schon kleine Mengen können lebensgefährlich sein.',
    explanation:
      'Avocado ist für Wellensittiche giftig. Schon kleine Mengen können lebensgefährlich sein.',
    tip: 'Niemals anbieten, auch nicht ein winziges Stück vom Teller. Bei Verdacht sofort zum vogelkundigen Tierarzt.',
    source: 'VCA Animal Hospitals, Universität Leipzig',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'schokolade',
    name: 'Schokolade',
    aliases: ['Kakao', 'Schoko'],
    status: 'giftig',
    summary: 'Giftig, Vögel können die Stoffe nicht abbauen.',
    explanation:
      'Schokolade und Kakao enthalten Stoffe, die Vögel nicht abbauen können. Das ist lebensgefährlich.',
    tip: 'Süßigkeiten gehören nie in Reichweite. Auch Krümel vom Tisch sind tabu.',
    source: 'VCA Animal Hospitals, Universität Leipzig',
    sourceUrl: 'https://vcahospitals.com/know-your-pet/budgies-feeding',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'zwiebel',
    name: 'Zwiebel',
    aliases: ['Zwiebeln', 'Lauchzwiebel roh'],
    status: 'giftig',
    summary: 'Giftig, auch Reste in Speisen sind tabu.',
    explanation:
      'Zwiebeln können die roten Blutkörperchen schädigen. Das gilt auch für Reste in Speisen.',
    tip: 'Keine Zwiebel, kein Zwiebelpulver und keine Essensreste mit Zwiebel geben.',
    source: 'VCA Animal Hospitals',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'knoblauch',
    name: 'Knoblauch',
    aliases: ['Knoblauchzehe'],
    status: 'giftig',
    summary: 'Nicht füttern. Im Zweifel immer weglassen.',
    explanation:
      'Knoblauch gehört nicht ins Futter. Die Warnung stützt sich vor allem auf Erfahrungen bei anderen Tieren. Für Wellensittiche ist die Lage weniger klar beschrieben. Deshalb nicht anbieten.',
    tip: 'Auch gewürzte Speisen mit Knoblauch weglassen. Lieber naturbelassenes Vogelfutter.',
    source: 'VCA Animal Hospitals, Birds-Online',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
    uncertaintyNote:
      'Die Warnung vor Knoblauch kommt vor allem aus Beobachtungen bei anderen Tieren wie Hund und Katze. Birds-Online führt Bärlauch als Küchenkraut. Knoblauch trotzdem nicht füttern.',
  },
  {
    id: 'kaffee',
    name: 'Kaffee',
    aliases: ['Koffein', 'Espresso'],
    status: 'giftig',
    summary: 'Koffein ist für Wellensittiche giftig.',
    explanation:
      'Kaffee und andere koffeinhaltige Getränke sind für Wellensittiche giftig.',
    tip: 'Tassen nie offen stehen lassen, wenn der Vogel Freiflug hat.',
    source: 'VCA Animal Hospitals, Universität Leipzig',
    sourceUrl: 'https://vcahospitals.com/know-your-pet/budgies-feeding',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'alkohol',
    name: 'Alkohol',
    aliases: ['Bier', 'Wein', 'Schnaps'],
    status: 'giftig',
    summary: 'Schon kleine Mengen können schweren Schaden anrichten.',
    explanation:
      'Alkohol ist für Vögel giftig. Schon kleine Mengen können schweren Schaden anrichten.',
    tip: 'Gläser und Flaschen während des Freiflugs wegräumen.',
    source: 'VCA Animal Hospitals, Universität Leipzig',
    sourceUrl: 'https://vcahospitals.com/know-your-pet/budgies-feeding',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'salz',
    name: 'Salz',
    aliases: ['Salzig', 'Salzstange'],
    status: 'ungeeignet',
    summary: 'Ungeeignet, Salz belastet die Nieren stark.',
    explanation:
      'Salz ist für Wellensittiche ungeeignet. Es belastet die Nieren stark. Schon wenig kann gefährlich sein. Das ist etwas anderes als ein klassisches Pflanzengift, gehört aber trotzdem nicht ins Futter.',
    tip: 'Keine salzigen Snacks, keine gesalzenen Kartoffeln, kein Gebäck vom Tisch.',
  },
  {
    id: 'brot',
    name: 'Brot und Gebäck',
    aliases: ['Broetchen', 'Brötchen', 'Kuchen'],
    status: 'ungeeignet',
    summary: 'Ungeeignet wegen Salz, Zucker und Hefe.',
    explanation:
      'Brot, Brötchen und Gebäck sind für Wellensittiche ungeeignet. Oft stecken Salz, Zucker oder Hefe darin. Das ist nicht dasselbe wie ein Pflanzengift, gehört aber trotzdem nicht ins Futter.',
    tip: 'Kein Brot vom Frühstückstisch anbieten. Lieber Körner und frisches Gemüse.',
  },
  {
    id: 'gewuerze',
    name: 'Gewürzte Speisen',
    aliases: ['Gewuerze', 'Essensreste', 'Fertiggerichte'],
    status: 'ungeeignet',
    summary: 'Ungeeignet, oft mit Salz, Zwiebel oder Fett.',
    explanation:
      'Gewürze, Soßen und menschliche Essensreste sind für Vögel ungeeignet. Viele enthalten Salz, Zwiebel oder Fett. Deshalb weglassen, auch wenn nicht jede Speise im strengen Sinn giftig ist.',
    tip: 'Nur naturbelassenes Vogelfutter geben. Im Zweifel weglassen.',
  },
  {
    id: 'apfelkerne',
    name: 'Apfelkerne',
    aliases: ['Apfelkern', 'Kerngehäuse'],
    status: 'giftig',
    summary: 'Giftig, das Fruchtfleisch ohne Kerne ist etwas anderes.',
    explanation:
      'Apfelkerne enthalten Stoffe, die im Körper Blausäure freisetzen können. Das Fruchtfleisch ohne Kerne ist etwas anderes.',
    tip: 'Apfel immer schälen oder zumindest das Kerngehäuse vollständig entfernen.',
  },
  {
    id: 'kirschkerne',
    name: 'Kirschkerne und Obstkerne',
    aliases: ['Kirschkern', 'Pflaumenkern', 'Aprikosenkern', 'Steinobst'],
    status: 'giftig',
    summary: 'Kerne von Steinobst sind giftig.',
    explanation:
      'Kerne von Kirschen, Pflaumen, Pfirsichen und Aprikosen sind giftig. Auch angebissene Kerne gehören nicht in den Käfig.',
    tip: 'Steinobst nur entkernt und selten als Obstgabe. Kerne sofort entsorgen.',
  },
  {
    id: 'kartoffel-roh',
    name: 'Rohe Kartoffel',
    aliases: ['Kartoffel roh', 'Kartoffelschale'],
    status: 'giftig',
    summary: 'Giftig wegen Solanin, besonders grüne Stellen und Keime.',
    explanation:
      'Rohe Kartoffeln und besonders grüne Stellen oder Keime enthalten Solanin. Das ist giftig.',
    tip: 'Keine rohen Kartoffeln, Schalen oder Keime anbieten. Auch die gekochte Kartoffel besser weglassen.',
  },
  {
    id: 'tomatengruen',
    name: 'Tomatengrün',
    aliases: ['Tomatenblaetter', 'Tomatenblätter', 'Tomatenstängel', 'unreife Tomate'],
    status: 'giftig',
    summary: 'Blätter, Stängel und unreife Tomaten sind giftig.',
    explanation:
      'Blätter, Stängel und unreife grüne Tomaten enthalten Solanin und sind giftig.',
    tip: 'Keine Tomatenpflanze in Reichweite stellen. Im Zweifel die ganze Pflanze weglassen.',
    source: 'VCA Animal Hospitals',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'efeu',
    name: 'Efeu',
    aliases: ['Hedera'],
    status: 'giftig',
    summary: 'Giftige Zimmer- und Gartenpflanze.',
    explanation:
      'Efeu ist eine giftige Zimmer- und Gartenpflanze. Blätter und Beeren dürfen nicht angeknabbert werden.',
    tip: 'Efeu aus dem Vogelzimmer entfernen, bevor Freiflug beginnt.',
    source: 'VCA Animal Hospitals, Birds-Online',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'weihnachtsstern',
    name: 'Weihnachtsstern',
    aliases: ['Poinsettie', 'Christstern'],
    status: 'giftig',
    summary: 'Giftig, steht oft in der Adventszeit in Wohnungen.',
    explanation:
      'Der Weihnachtsstern ist giftig. Gerade in der Adventszeit steht er oft in Wohnungen.',
    tip: 'Die Pflanze außer Reichweite stellen oder besser ganz aus dem Vogelzimmer nehmen.',
    source: 'VCA Animal Hospitals, Birds-Online',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
  {
    id: 'bohnen-roh',
    name: 'Rohe Bohnen',
    aliases: ['Bohnen', 'Hülsenfrüchte roh', 'Kidneybohnen'],
    status: 'giftig',
    summary: 'Roh unverträglich, können schwere Beschwerden auslösen.',
    explanation:
      'Rohe Bohnen und viele rohe Hülsenfrüchte sind für Vögel unverträglich und können schwere Beschwerden auslösen.',
    tip: 'Keine rohen Bohnen anbieten. Auch Dosenbohnen und gewürzte Gerichte weglassen.',
  },
  {
    id: 'rhabarber',
    name: 'Rhabarber',
    aliases: ['Rhabarberblatt'],
    status: 'giftig',
    summary: 'Ungeeignet und giftig, besonders die Blätter.',
    explanation:
      'Rhabarber, besonders die Blätter, ist für Wellensittiche ungeeignet und giftig.',
    tip: 'Weder Stangen noch Blätter anbieten.',
    source: 'VCA Animal Hospitals',
    sourceUrl: 'https://vcahospitals.com/central-expressway/know-your-pet/plants---toxic-for-birds',
    lastReviewed: 'Dezember 2026',
  },
]

const FEATURED_IDS = ['gurke', 'petersilie', 'brot', 'avocado', 'kolbenhirse']

export const FOODS: FoodItem[] = [
  ...FEATURED_IDS.map((id) => RAW_FOODS.find((food) => food.id === id)).filter(
    (food): food is FoodItem => Boolean(food),
  ),
  ...RAW_FOODS.filter((food) => !FEATURED_IDS.includes(food.id)),
]
