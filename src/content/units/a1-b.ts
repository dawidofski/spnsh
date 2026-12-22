import { book, ch, dl, gp, hear, mt, read, te, ti, ty, vid, wr, type UnitSrc } from '../dsl';

export const a1u6: UnitSrc = {
  id: 'a106', section: 'a1', title: 'Around the house', es: 'En casa', scenario: 'You find your way around a home and say where things are.',
  goals: ['Name rooms and furniture', 'Say where something is', 'Describe your home'],
  concepts: `
rooms | Rooms and furniture | Room words take el or la like any noun: la cocina, el baño. | articles | cuarto / cuatro
place | Where things are | Estar + a place word + de: está debajo de la mesa. “Entre” and “en” take no “de”. | estar, hay | encima / debajo
del | de + el = del | “De” and “el” always join: al lado del baño. “De la” stays apart. | articles, place | del / de la`,
  words: `
cocina | kitchen | f | cocina | La cocina es grande. = The kitchen is big. | | rooms
sala | living room | f | sofa | Estamos en la sala. = We are in the living room. | note: In Spain, people usually say “el salón”. | rooms | salón / el salón / sala de estar / la sala de estar
cuarto | bedroom / room | m | cama | Mi cuarto es pequeño. = My bedroom is small. | note: You will also hear “habitación” and “dormitorio”. | rooms | habitación / la habitación / dormitorio / el dormitorio / recámara / la recámara
sofá | sofa / couch | m | sofa | El sofá es rojo. = The sofa is red. | | rooms
lámpara | lamp | f | lampara | Hay una lámpara en la mesa. = There is a lamp on the table. | | rooms
jardín | garden / yard | m | flor | El jardín tiene flores. = The garden has flowers. | Un lugar con flores y árboles. | rooms
debajo de | under / underneath | prep |  | El perro está debajo de la cama. = The dog is under the bed. |  | place | bajo
encima de | on top of | prep |  | El libro está encima de la silla. = The book is on top of the chair. |  | place | sobre
al lado de | next to / beside | prep |  | Vivo al lado de un café. = I live next to a café. |  | place | junto a
entre | between | prep | | Estoy entre Ana y Luis. = I am between Ana and Luis. | | place
delante de | in front of | prep |  | La mesa está delante de la ventana. = The table is in front of the window. |  | place | enfrente de / frente a
detrás de | behind | prep | | El gato está detrás de la puerta. = The cat is behind the door. | | place
cerca de | near / close to | prep | | El hotel está cerca de la playa. = The hotel is near the beach. | | place`,
  sents: `
under | El gato está {debajo} de la mesa. / El gato está bajo la mesa. | The cat is under the table. / The cat is underneath the table. | place | entre, en | “Debajo” needs “de” before the noun.
between | La lámpara está {entre} la cama y la silla. / La lámpara está entre la silla y la cama. | The lamp is between the bed and the chair. | place | debajo, cerca | “Entre” takes no “de”.
next | El baño está al {lado} de la cocina. / El baño está junto a la cocina. | The bathroom is next to the kitchen. / The bathroom is beside the kitchen. | place | cerca, entre |
front | La silla está delante {del} sofá. / La silla está enfrente del sofá. / La silla está frente al sofá. | The chair is in front of the sofa. / The chair is in front of the couch. | del | de, al | de + el = del.
two | Hay dos {cuartos} en la casa. / En la casa hay dos cuartos. / Hay dos habitaciones en la casa. / Hay dos dormitorios en la casa. / En la casa hay dos habitaciones. / En la casa hay dos dormitorios. / Hay dos recámaras en la casa. | There are two bedrooms in the house. / There are two rooms in the house. | rooms | cuarto, cuatro | 
where | ¿Dónde {está} la cocina? | Where is the kitchen? / Where's the kitchen? | place | hay, es | Use “estar” for where a known thing is.
garden | Los niños están {en} el jardín. / En el jardín están los niños. | The children are in the garden. / The kids are in the garden. / The children are in the yard. / The kids are in the yard. | rooms | a, de | 
near | Mi casa está {cerca} de la playa. | My house is near the beach. / My house is close to the beach. | place | lado, entre |
bread | El pan está {encima} de la mesa. / El pan está en la mesa. / El pan está sobre la mesa. | The bread is on top of the table. / The bread is on the table. | place | debajo, detrás | “En la mesa” is fine too. “Encima de” stresses on top.`,
  items: {
    rT: te('A look inside', ['Most homes need only a few words: *la cocina*, *la sala*, *el cuarto* and *el baño*.', 'Use *hay* to say what exists, and *está* to say where it is.'], 'Hay dos cuartos. = There are two bedrooms.\nEl baño está aquí. = The bathroom is here.'),
    pT: te('Where is it?', ['Say *está*, then the place word, then *de*: *está debajo de la mesa*.', 'Two short words need no *de*: *en* and *entre*.'], 'El gato está encima de la cama. = The cat is on top of the bed.\nEl gato está entre la cama y la mesa. = The cat is between the bed and the table.', [['Place word', 'Example'], ['under', 'debajo de la silla'], ['on top of', 'encima de la silla'], ['in front of', 'delante de la silla'], ['behind', 'detrás de la silla'], ['next to', 'al lado de la silla']]),
    dT: te('Spot the pattern', ['Look at the words before each noun. When do you see *del*?'], 'cerca de la casa = near the house\ncerca del hotel = near the hotel\nal lado de la mesa = next to the table\nal lado del sofá = next to the sofa'),
    dq: ch(76, 'del', 'grammar', 'When do “de” and another word join into “del”?', 'Before “el”* / Before “la” / Before any plural noun', { fixed: true, why: 'de + el = del. “De la”, “de los” and “de las” stay apart.' }),
    d1: gp(78, 'del', 'El hotel está cerca {del: de, de la} parque.', { prompt: 'Choose the right form.', tag: 'preposition' }),
    d2: gp(60, 'del', 'La mesa está al lado {de la: del, de} ventana y detrás {del: de, de la} sofá.', { prompt: 'Complete both gaps.', tag: 'preposition' }),
    d3: ch(75, 'del', 'grammar', 'Which sentence is right?', 'Está detrás del árbol.* / Está detrás de el árbol. / Está detrás el árbol.', { lang: 'es', tag: 'preposition' }),
    opp: mt(24, 'place', 'encima de=debajo de; delante de=detrás de; cerca de=lejos de; aquí=allí', { prompt: 'Match the opposites.' }),
    pm: mt(22, 'place', 'debajo de=under; entre=between; detrás de=behind; al lado de=next to; cerca de=near', {}),
    l1: ch(39, 'place', 'listening', 'Where is the phone?', 'under the sofa* / on top of the sofa / behind the sofa', { stim: hear('El teléfono está debajo del sofá.') }),
    l2: ch(39, 'rooms', 'listening', 'Which room is next to the kitchen?', 'the living room* / the bathroom / the bedroom', { stim: hear('La casa tiene un baño y dos cuartos. La sala está al lado de la cocina.') }),
    l3: ch(45, 'place', 'listening', 'Listen to Marta. Why does she like the flat?', 'It is near her work* / It has a garden / It is cheap', { stim: hear('Hola, Luis. Tengo una casa nueva. Es muy pequeña. Hay un cuarto, un baño y una cocina. No hay jardín. ¡Pero está muy cerca de mi trabajo! Me gusta mucho.'), why: '“¡Pero está muy cerca de mi trabajo!”' }),
    r1: ch(97, 'place', 'reading', 'Where are the keys in the end?', 'in the kitchen, under the bread* / in the bedroom, behind the lamp / in the garden', { stim: read('Pablo no tiene las llaves. No están encima de la mesa. No están detrás de la lámpara. Su hermana mira en la cocina. ¡Las llaves están allí, debajo del pan!') }),
    r2: ch(104, 'place', 'reading', 'True or false: the keys were behind the lamp.', 'false* / true', { fixed: true, stim: read('Pablo no tiene las llaves. No están encima de la mesa. No están detrás de la lámpara.') }),
    r3: ty(102, 'rooms', 'reading', 'Complete with one word from the text: “Las llaves están en la ___.”', 'cocina', { stim: read('Su hermana mira en la cocina. ¡Las llaves están allí, debajo del pan!') }),
    flat: dl(114, 'rooms', 'Reach your goal: find out if the flat suits you.', 'You are calling Carmen about a flat to rent. You need two bedrooms.', {
      a: { npc: { who: 'Carmen', es: 'Hola, soy Carmen. ¿Le interesa la casa?', en: 'Hello, I am Carmen. Are you interested in the house?' }, ask: { goal: 'Say yes and ask how many bedrooms there are.', need: [['cuántos', 'cuántas', 'cuartos', 'habitaciones', 'dormitorios']], sample: 'Sí. ¿Cuántos cuartos hay?', next: 'b' } },
      b: { npc: { who: 'Carmen', es: 'Hay dos cuartos y un baño.', en: 'There are two bedrooms and one bathroom.' }, ask: { goal: 'Ask where the house is.', need: [['dónde', 'dirección', 'calle']], sample: '¿Dónde está la casa?', next: 'c' } },
      c: { npc: { who: 'Carmen', es: 'Está cerca del parque, al lado de un café.', en: 'It is near the park, next to a café.' }, options: [{ es: 'Perfecto, me gusta mucho.', ok: true, next: 'd' }, { es: 'El café, por favor.', ok: false, next: 'e' }] },
      e: { npc: { who: 'Carmen', es: 'Perdón, no entiendo. ¿Le gusta la casa?', en: 'Sorry, I do not understand. Do you like the house?' }, options: [{ es: 'Sí, me gusta mucho.', ok: true, next: 'd' }] },
      d: { npc: { who: 'Carmen', es: '¡Qué bien! Hasta mañana.', en: 'Great! See you tomorrow.' }, end: 'You asked about the rooms and the place.' } }),
    wri: wr(117, 'place', 'Describe your home or a room you know.', 14, ['Two rooms or pieces of furniture', '“Hay” for what there is', 'Two place words with “está”'], 'En mi casa hay una cocina, una sala y dos cuartos. El baño está al lado de mi cuarto. El sofá está delante de la ventana.', { use: ['hay', 'está', 'de'] }),
    q: ti(93, 'place', 'Ask where the bathroom is.', '¿Dónde está el baño?', 'hay es', { hint: 'Start with “where”.' }),
  },
  guide: [
    { h: 'Hay or está?', p: ['*Hay* introduces something new: *Hay un sofá en la sala.* *Está* places something you both know: *El sofá está en la sala.*'] },
    { h: 'Place words', table: [['English', 'Spanish', 'Example'], ['under', 'debajo de', 'debajo de la cama'], ['on top of', 'encima de', 'encima de la mesa'], ['in front of', 'delante de', 'delante de la casa'], ['behind', 'detrás de', 'detrás de la silla'], ['next to', 'al lado de', 'al lado de la cocina'], ['near', 'cerca de', 'cerca de la playa'], ['between', 'entre', 'entre la mesa y la silla'], ['in, on, at', 'en', 'en la mesa']], warn: 'Every one of these takes “de”, except “entre” and “en”.' },
    { h: 'De + el = del', p: ['*Al lado del hotel*, but *al lado de la casa*. This joining is not optional.'] },
    { h: 'Words that change by region', p: ['A bedroom is *cuarto*, *habitación*, *dormitorio* or, in Mexico, *recámara*. A flat is *apartamento*, *departamento* or, in Spain, *piso*.'] },
  ],
  refs: [book('B', '186–221', 'Prepositions of place'), book('N', '455–463', 'Prepositions')],
  media: [
    vid('rooms', 'Look around my house', 'Qs3kUMqRvKY', 'Mi casa. Nivel A1', 'VideoEle', 172, 'a1', 'es', 'A boy shows his home, room by room, in simple Spanish with hay.', 'Name three rooms in Spanish.', ['What is in his brother’s room?']),
  ],
  nodes: [
    { key: 'rooms', type: 'lesson', title: 'Room by room', goal: 'Name rooms and furniture', min: 6, ex: 'rT +cocina,sala,cuarto,sofá,lámpara,jardín w:cocina.pic w:lámpara.picWord two.gapPick garden.tilesEs w:sofá.label where.gapPick w:jardín.def two.typeEs' },
    { key: 'where', type: 'lesson', title: 'Under, on, behind', goal: 'Say where something is', min: 7, ex: 'pT +debajo_de,encima_de,delante_de,detrás_de pm under.gapPick bread.tilesEs +al_lado_de,entre,cerca_de between.gapPick next.tilesEn near.gapType opp' },
    { key: 'think', type: 'think', title: 'The case of “del”', goal: 'Join de and el', min: 5, ex: 'dT dq d1 d3 front.gapPick d2 front.typeEs' },
    { key: 'keys', type: 'story', title: 'Where are the keys?', goal: 'Follow a search around the house', min: 6, ex: 'r1 r2 r3 under.typeEn', story: 'Pablo: No tengo las llaves. ¿Dónde están? = I do not have the keys. Where are they?\nAna: ¿Están encima de la mesa? = Are they on top of the table?\nPablo: No. Y no están detrás de la lámpara. = No. And they are not behind the lamp.\nAna: Un momento… ¡Están aquí, en la cocina! = One moment… They are here, in the kitchen!\nPablo: ¿En la cocina? ¿Dónde? = In the kitchen? Where?\nAna: Debajo del pan. = Under the bread.' },
    { key: 'hear', type: 'listen', title: 'Marta’s new place', goal: 'Understand a description of a home', min: 6, ex: 'l1 l2 l3 between.hearTiles near.dict where.hearMc' },
    { key: 'talk', type: 'talk', title: 'A flat to rent', goal: 'Ask about a flat and describe your home', min: 7, ex: 'q where.sayEs near.read flat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: the house', goal: 'Say where things are', min: 7, ex: 'd2 l1 under.typeEs next.typeEs two.typeEn front.gapType near.hearTiles bread.dict where.typeEs garden.tilesEs' },
  ],
};

export const a1u7: UnitSrc = {
  id: 'a107', section: 'a1', title: 'This one, that one', es: 'Este y ese', scenario: 'You are at a market and point out exactly what you want.',
  goals: ['Point to things near and far', 'Ask what something is', 'Choose between two things'],
  concepts: `
demon | este, ese, aquel | Este is near me, ese is near you or a little away, aquel is far from both. They agree with the noun. | articles, agree | este / esta; este / ese
neuter | esto and eso | Use esto and eso for a thing you have not named, or a whole idea. Never put them before a noun. | demon | este / esto
theone | “The red one” | Spanish drops the noun: el rojo, la grande. No word for “one” is needed. | agree, demon | el rojo / el uno rojo`,
  words: `
este | this (masculine) | adj | | Este café es bueno. = This coffee is good. | | demon
esta | this (feminine) | adj | | Esta mesa es grande. = This table is big. | | demon
ese | that (masculine) | adj | | Ese perro es de Ana. = That dog is Ana’s. | | demon
esa | that (feminine) | adj | | Esa casa es blanca. = That house is white. | | demon
aquel | that over there (masculine) | adj |  | Aquel hotel es caro. = That hotel over there is expensive. |  | demon
esto | this thing | pron | | ¿Qué es esto? = What is this? | | neuter
eso | that thing | pron | | Eso es todo. = That is all. | | neuter
cuál | which one | pron | | ¿Cuál quieres? = Which one do you want? | | theone
tienda | shop / store | f | tienda | La tienda está aquí. = The shop is here. | Un lugar donde compras cosas. | demon
bolsa | bag | f | bolsa | La bolsa es roja. = The bag is red. | note: A handbag is “un bolso” in Spain and “una bolsa” in Mexico. | demon
barato | cheap / inexpensive | adj | | El pan es barato. = The bread is cheap. | | demon
caro | expensive | adj | | El hotel es caro. = The hotel is expensive. | | demon`,
  sents: `
this | {Este} libro es muy caro. | This book is very expensive. | demon | Esta, Esto | “Libro” is masculine, so este.
bag | Quiero {esa} bolsa, por favor. / Quisiera esa bolsa, por favor. / Quiero aquella bolsa, por favor. / Por favor, quiero esa bolsa. | I want that bag, please. / I would like that bag, please. / I'd like that bag, please. | demon | ese, eso |
these | {Estas} manzanas son baratas. | These apples are cheap. / These apples are inexpensive. | demon | Estos, Esta | Feminine plural: estas.
those | ¿Cuánto cuestan {esos} libros? / ¿Cuánto cuestan aquellos libros? | How much do those books cost? / How much are those books? | demon | esas, eso |
what | ¿Qué es {esto}? | What is this? / What's this? | neuter | este, esta | You do not know the noun yet, so use the neutral form.
far | {Aquel} hotel es muy grande. / Ese hotel es muy grande. / Ese hotel de allí es muy grande. / Ese hotel de allá es muy grande. | That hotel over there is very big. / That hotel over there is very large. | demon | Aquella, Aquello | 
which | ¿{Cuál} te gusta más? / ¿Cuál le gusta más? / ¿Cuál prefieres? / ¿Cuál prefiere? | Which one do you like more? / Which one do you like best? / Which do you like more? / Which one do you prefer? / Which one do you like better? / Which one do you like the best? / Which one do you like most? / Which one do you like the most? / Which do you like best? / Which do you like better? / Which do you prefer? | theone | Cuáles, Dónde | 
red | Me gusta más {el} rojo. / Prefiero el rojo. / El rojo me gusta más. / Me gusta el rojo más. / Me gusta más la roja. / La roja me gusta más. / Prefiero la roja. | I like the red one more. / I like the red one better. / I prefer the red one. / I like the red one best. / I like red more. / I like red better. / I prefer red. | theone | un, al | “The red one” is just “el rojo”.
all | {Eso} es todo, gracias. / Esto es todo, gracias. / Es todo, gracias. | That is all, thank you. / That's all, thank you. / That's all, thanks. / That is all, thanks. / That's everything, thank you. / That's everything, thanks. | neuter | Ese, Esa | A whole idea takes the neutral form.`,
  items: {
    dT: te('Near me, near you, over there', ['*Este* points to something close to you. *Ese* is close to the other person, or a little away.', '*Aquel* is far from both of you. Many Latin Americans use *ese* here too.'], 'Este libro es rojo. = This book is red.\nEsa ventana es grande. = That window is big.\nAquellos niños son mis hijos. = Those children over there are my children.', [['', 'this', 'that', 'that over there'], ['masculine', 'este', 'ese', 'aquel'], ['feminine', 'esta', 'esa', 'aquella'], ['masc. plural', 'estos', 'esos', 'aquellos'], ['fem. plural', 'estas', 'esas', 'aquellas']]),
    nT: te('When you have no name for it', ['Compare the two columns. What is missing after *esto* and *eso*?'], 'Este café es bueno. = This coffee is good.\n¿Qué es esto? = What is this?\nEsa tienda es cara. = That shop is expensive.\nEso es todo. = That is all.'),
    n1: ch(76, 'neuter', 'grammar', 'When do you use “esto” and “eso”?', 'When no noun follows and you have not named the thing* / When the noun is masculine / When the thing is far away', { fixed: true }),
    n2: gp(60, 'neuter', '¿Qué es {eso: ese, esa}? ¿Y cuánto cuesta {esta: esto, este} lámpara?', { prompt: 'Complete both gaps.', tag: 'gender' }),
    n3: ch(75, 'neuter', 'grammar', 'Which sentence is right?', 'Esta bolsa es barata.* / Esto bolsa es barata. / Este bolsa es barata.', { lang: 'es', tag: 'gender' }),
    oT: te('The big one, the red one', ['To avoid repeating the noun, drop it and keep the article: *la bolsa roja* becomes *la roja*.', 'Ask *¿Cuál?* for one thing and *¿Cuáles?* for several.'], '¿Quieres el libro grande o el pequeño? = Do you want the big book or the small one?\nLa blanca, por favor. = The white one, please.'),
    o1: gp(61, 'theone', '¿Qué bolsa quieres? — Quiero {la roja: el rojo, roja una}.', { prompt: '“Bolsa” is feminine. Choose “the red one”.', tag: 'gender' }),
    o2: ty(77, 'theone', 'grammar', 'Say it without the noun: “las manzanas rojas”', 'las rojas', { strict: true, tag: 'gender' }),
    c1: gp(69, 'demon', '{Este: Esta, Estos} café, {esa: ese, esos} silla y {aquellos: aquellas, aquel} libros.', { prompt: 'Make each word agree.', tag: 'gender' }),
    c2: ty(68, 'demon', 'grammar', 'Make it plural: “esta casa”', 'estas casas', { strict: true, tag: 'number' }),
    c3: ty(68, 'demon', 'grammar', 'Make it plural: “ese hotel”', 'esos hoteles', { strict: true, tag: 'number' }),
    pairs: mt(22, 'demon', 'este gato=this cat; ese gato=that cat; aquel gato=that cat over there; estos gatos=these cats; esos gatos=those cats', {}),
    l1: ch(39, 'demon', 'listening', 'Which bag does the customer want?', 'the small one near the seller* / the big one near the seller / the small one next to the customer', { stim: hear('No quiero esta bolsa grande. Quiero esa pequeña, por favor.') }),
    l2: ch(38, 'demon', 'listening', 'Which one do you hear?', 'esta* / esa / está', { stim: hear('Quiero esta.'), lang: 'es', tag: 'listening' }),
    l3: ch(45, 'demon', 'listening', 'Listen at the market. What does Emma buy in the end?', 'two small apples and bread* / a bag and bread / three big apples', { stim: hear('Buenos días. ¿Cuánto cuesta esa bolsa? — Cuesta veinte pesos. — Es muy cara. ¿Y estas manzanas? — Las grandes, cinco. Las pequeñas, dos. — Dos pequeñas y este pan, por favor. Eso es todo.'), why: '“Dos pequeñas y este pan, por favor.”' }),
    r1: ch(97, 'demon', 'reading', 'What is the strange thing, in the end?', 'a clock* / a lamp / a phone', { stim: read('En la tienda hay muchas cosas. “¿Qué es esto?”, pregunta Diego. “¿Una lámpara?” “No”, dice la señora. “Es un reloj de mi abuela. No es barato.” A Diego le gusta mucho.') }),
    r2: ch(98, 'demon', 'reading', 'Whose was it?', 'the woman’s grandmother’s* / Diego’s grandmother’s / the shop’s', { stim: read('“No”, dice la señora. “Es un reloj de mi abuela. No es barato.” A Diego le gusta mucho.') }),
    shop: dl(114, 'demon', 'Reach your goal: buy one bag.', 'You are at a market stall. There is a red bag and a white bag.', {
      a: { npc: { who: 'Señora', es: 'Buenas tardes. ¿Qué quiere?', en: 'Good afternoon. What would you like?' }, ask: { goal: 'Ask how much that bag costs.', need: [['cuánto', 'cuesta', 'precio']], sample: '¿Cuánto cuesta esa bolsa?', next: 'b' } },
      b: { npc: { who: 'Señora', es: '¿Cuál? ¿La roja o la blanca?', en: 'Which one? The red one or the white one?' }, ask: { goal: 'Choose one, without repeating “bolsa”.', need: [['la roja', 'la blanca', 'esa', 'esta', 'roja', 'blanca']], sample: 'La roja, por favor.', next: 'c' } },
      c: { npc: { who: 'Señora', es: 'Esa cuesta quince pesos. ¿Algo más?', en: 'That one costs fifteen pesos. Anything else?' }, options: [{ es: 'No, eso es todo. Gracias.', ok: true, next: 'd' }, { es: 'No, ese es todos. Gracias.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Señora', es: 'Gracias a usted. ¡Hasta luego!', en: 'Thank you. See you later!' }, end: 'You chose a bag and closed the sale politely.' } }),
    wri: wr(117, 'demon', 'You are in a shop with a friend. Compare two things and say which one you want.', 12, ['One word like “este” or “ese”', 'A price word: caro or barato', 'Which one you prefer'], 'Este libro es muy caro, pero ese es barato. Me gusta más el barato. ¿Cuál te gusta más?', { use: ['este', 'ese', 'cuál'] }),
    q: ti(93, 'neuter', 'You see a strange fruit. Ask what it is.', '¿Qué es esto?', 'este cuál', { hint: 'You do not know its name.' }),
  },
  guide: [
    { h: 'Three distances', table: [['', 'near me', 'near you', 'far from us'], ['masculine', 'este', 'ese', 'aquel'], ['feminine', 'esta', 'esa', 'aquella'], ['masc. plural', 'estos', 'esos', 'aquellos'], ['fem. plural', 'estas', 'esas', 'aquellas']], warn: '“Esta” means this and “está” means is. The stress tells them apart: ESta, esTÁ.' },
    { h: 'Standing alone', p: ['Without a noun they mean “this one” and “that one”: *Quiero este.* Older books write an accent, as in *éste*. It is no longer needed.'] },
    { h: 'Esto, eso, aquello', p: ['Use the neutral forms for something unnamed or for an idea: *¿Qué es eso?* *Eso es verdad.* They have no plural.'] },
    { h: 'Leaving the noun out', p: ['*La bolsa roja o la blanca. El grande. Los baratos.* English adds “one”. Spanish does not.'] },
  ],
  refs: [book('N', '430–439', 'Demonstratives'), book('B', '156–186', 'Adjective agreement')],
  media: [
    vid('point', 'Este, ese or aquel?', 'TfTJw6pAmBY', '¿Este, ese o aquel?', 'Español con Juan', 119, 'a1', 'es', 'A cat, a park and three distances. You can see the meaning.', 'Point at something near and something far and say este and aquel.', ['What decides which word you use?']),
  ],
  nodes: [
    { key: 'point', type: 'lesson', title: 'Here and there', goal: 'Point to things with este, ese and aquel', min: 7, ex: 'dT +este,esta,ese,esa,aquel,caro pairs this.gapPick bag.gapPick far.gapPick c1 this.typeEs' },
    { key: 'market', type: 'lesson', title: 'At the market', goal: 'Talk about price and point at the same time', min: 6, ex: '+tienda,bolsa,barato w:bolsa.picWord these.gapPick c2 those.tilesEs c3 these.typeEs w:tienda.def those.typeEs' },
    { key: 'neutral', type: 'think', title: 'What is this?', goal: 'Use esto and eso', min: 5, ex: 'nT n1 +esto,eso what.gapPick n3 n2 q all.typeEs' },
    { key: 'one', type: 'lesson', title: 'The red one', goal: 'Choose without repeating the noun', min: 5, ex: 'oT +cuál o1 which.gapPick o2 red.tilesEs which.typeEn red.typeEs' },
    { key: 'clock', type: 'story', title: 'A strange thing', goal: 'Understand a short scene in a shop', min: 5, ex: 'r1 r2 what.typeEs', story: 'Diego: Perdón, señora. ¿Qué es esto? = Excuse me, madam. What is this?\nSeñora: Es un reloj. Es de mi abuela. = It is a clock. It is my grandmother’s.\nDiego: ¿Un reloj? ¡No! ¿Y cuánto cuesta? = A clock? No! And how much does it cost?\nSeñora: No es barato. Aquel reloj grande es más barato. = It is not cheap. That big clock over there is cheaper.\nDiego: No, me gusta más este. = No, I like this one more.' },
    { key: 'hear', type: 'listen', title: 'Emma goes shopping', goal: 'Follow which thing people mean', min: 6, ex: 'l2 l1 l3 bag.hearTiles these.dict which.hearMc' },
    { key: 'talk', type: 'talk', title: 'Buy the bag', goal: 'Choose something at a stall', min: 7, ex: 'bag.sayEs all.read shop wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: this and that', goal: 'Point things out and choose', min: 7, ex: 'c1 l1 this.typeEn those.typeEs o2 what.typeEs n2 far.hearTiles which.typeEs bag.dict' },
  ],
};

export const a1u8: UnitSrc = {
  id: 'a108', section: 'a1', title: 'Clothes and colours', es: 'Ropa y colores', scenario: 'You buy clothes in the right size and colour.',
  goals: ['Name clothes and colours', 'Say what someone is wearing', 'Ask for another size'],
  concepts: `
clothes | Clothes | “La ropa” is singular. Trousers can be “el pantalón” or “los pantalones”. | articles, plural | ropa / ropas
colours | Colours agree | Colours in -o change four ways. Azul and verde only add a plural ending. | agree, plural | azul / azules
wear | llevar and buscar | Llevar means to wear or to carry. Buscar already means “look for”, so add no word for “for”. | arverbs | llevo / lleva`,
  words: `
ropa | clothes / clothing | f | | La ropa es barata aquí. = Clothes are cheap here. | note: Always singular in Spanish. | clothes
camisa | shirt | f | camisa | La camisa es blanca. = The shirt is white. | | clothes
pantalón | trousers / pants | m | pantalon | El pantalón es negro. = The trousers are black. | note: “Los pantalones” means the same. | clothes | pantalones / los pantalones
zapato | shoe | m | zapato | Los zapatos son caros. = The shoes are expensive. | | clothes
vestido | dress | m | vestido | El vestido es rojo. = The dress is red. | | clothes
abrigo | coat | m | | Mi abrigo es grande. = My coat is big. | | clothes
sombrero | hat | m | sombrero | Tengo un sombrero. = I have a hat. | | clothes
azul | blue | adj | | La puerta es azul. = The door is blue. | | colours
verde | green | adj | | El árbol es verde. = The tree is green. | | colours
negro | black | adj | | El gato es negro. = The cat is black. | | colours
amarillo | yellow | adj | | El sol es amarillo. = The sun is yellow. | | colours
talla | size (clothes) | f | | ¿Qué talla tienes? = What size are you? | | clothes
llevar | to wear / to carry | verb |  | Llevo una camisa. = I am wearing a shirt. |  | wear | usar / llevar puesto
buscar | to look for | verb | | Busco la estación. = I am looking for the station. | | wear`,
  sents: `
blue | Quiero la camisa {azul}. / Quisiera la camisa azul. | I want the blue shirt. / I would like the blue shirt. / I'd like the blue shirt. | colours | azules, azula | “Azul” is the same for masculine and feminine.
black | Los zapatos {negros} son caros. | The black shoes are expensive. | colours | negro, negras | Match both gender and number.
wear | Hoy {llevo} un vestido verde. / Llevo un vestido verde hoy. / Hoy llevo puesto un vestido verde. | Today I am wearing a green dress. / I am wearing a green dress today. / Today I'm wearing a green dress. / I'm wearing a green dress today. | wear | lleva, llevas |
hat | Mi abuela siempre {lleva} sombrero. / Mi abuela siempre lleva un sombrero. / Mi abuela lleva siempre sombrero. / Mi abuela siempre usa sombrero. / Mi abuela siempre usa un sombrero. | My grandmother always wears a hat. / My grandma always wears a hat. | wear | llevo, llevan | For a habit, Spanish often drops “un”.
size | ¿Tiene esta camisa en una talla {más} grande? / ¿Tienes esta camisa en una talla más grande? / ¿Tiene esta camisa en una talla mayor? / ¿Tienen esta camisa en una talla más grande? | Do you have this shirt in a bigger size? / Do you have this shirt in a larger size? | clothes | muy, mucho | “Más grande” means bigger.
small | Estos pantalones son muy {pequeños}. / Este pantalón es muy pequeño. | These trousers are very small. / These pants are very small. | clothes | pequeño, pequeñas |
yellow | ¿Te gusta el abrigo {amarillo}? / ¿Le gusta el abrigo amarillo? | Do you like the yellow coat? | colours | amarilla, amarillos |
shoes | Busco {unos} zapatos blancos. / Estoy buscando unos zapatos blancos. / Busco zapatos blancos. | I am looking for some white shoes. / I'm looking for some white shoes. / I am looking for white shoes. / I'm looking for white shoes. | wear | unas, un | “Buscar” already contains “for”.
clothes | La ropa {es} barata en esta tienda. / En esta tienda la ropa es barata. / La ropa en esta tienda es barata. / La ropa de esta tienda es barata. | Clothes are cheap in this shop. / Clothes are cheap in this store. / The clothes are cheap in this shop. / The clothes are cheap in this store. / Clothing is cheap in this shop. / Clothing is cheap in this store. / The clothing is cheap in this shop. / The clothing is cheap in this store. | clothes | son, están | “Ropa” is singular.`,
  items: {
    cT: te('Getting dressed', ['*La ropa* means clothes, but it is always singular.', 'Say *el pantalón* or *los pantalones*. Both are one pair of trousers.'], 'La ropa está en la cama. = The clothes are on the bed.\nMi pantalón es negro. = My trousers are black.'),
    kT: te('Some colours change, some do not', ['Look at the endings. Which colours have a feminine form?'], 'un zapato negro, una camisa negra = a black shoe, a black shirt\nun zapato azul, una camisa azul = a blue shoe, a blue shirt\nzapatos verdes, camisas verdes = green shoes, green shirts'),
    k1: ch(76, 'colours', 'grammar', 'Which colours change between masculine and feminine?', 'Those that end in -o* / All of them / None of them', { fixed: true, why: 'negro, negra. But azul and verde stay the same.' }),
    k2: gp(69, 'colours', 'una camisa {roja: rojo, rojas}, un abrigo {verde: verdo, verdes} y unos zapatos {azules: azul, azulos}', { prompt: 'Make each colour agree.', tag: 'gender' }),
    k3: ty(68, 'colours', 'grammar', 'Make it plural: “la camisa azul”', 'las camisas azules', { strict: true, tag: 'number' }),
    k4: ty(67, 'colours', 'grammar', 'Change “el gato negro” to: la silla ___', 'negra / la silla negra', { strict: true, tag: 'gender' }),
    k5: ch(75, 'colours', 'grammar', 'Which one is right?', 'dos vestidos verdes* / dos vestidos verdos / dos verdes vestidos', { lang: 'es', tag: 'word-order', why: 'Colours follow the noun.' }),
    wT: te('Wearing and looking for', ['*Llevar* and *buscar* are ordinary -ar verbs.', 'English says “look *for*”. Spanish needs nothing extra: *busco un abrigo*.'], '¿Qué llevas hoy? = What are you wearing today?\nBuscamos una tienda de ropa. = We are looking for a clothes shop.', [['Person', 'llevar', 'buscar'], ['yo', 'llevo', 'busco'], ['tú', 'llevas', 'buscas'], ['él, ella, usted', 'lleva', 'busca'], ['nosotros', 'llevamos', 'buscamos'], ['ellos, ustedes', 'llevan', 'buscan']]),
    w1: ty(71, 'wear', 'grammar', 'llevar → ellos', 'llevan', { strict: true, tag: 'verb-person' }),
    w2: ch(75, 'wear', 'grammar', 'Which sentence is right?', 'Busco un sombrero.* / Busco por un sombrero. / Busco para un sombrero.', { lang: 'es', tag: 'preposition' }),
    cm: mt(23, 'clothes', 'camisa=shirt; zapato=shoe; vestido=dress; sombrero=hat; pantalon=trousers', { img: true, prompt: 'Match each picture.' }),
    kk: mt(22, 'colours', 'azul=blue; verde=green; negro=black; amarillo=yellow; rojo=red; blanco=white', { prompt: 'Match the colours.' }),
    l1: ch(39, 'clothes', 'listening', 'What is Sofía wearing?', 'a white shirt and black trousers* / a black shirt and white trousers / a white dress', { stim: hear('Sofía lleva una camisa blanca y un pantalón negro.') }),
    l2: ch(45, 'clothes', 'listening', 'Listen to the message. Who should Luis look for?', 'a tall woman in a green coat* / a tall woman in a green hat / a small woman in a yellow coat', { stim: hear('Hola, Luis. Mi hermana llega a las cinco. Es alta y lleva un abrigo verde y un sombrero amarillo. Está delante del café. ¡Gracias!'), why: '“Es alta y lleva un abrigo verde.”' }),
    r1: ch(97, 'clothes', 'reading', 'Why does Marta not buy the first dress?', 'It is too small* / It is too expensive / She does not like the colour', { stim: read('Marta busca un vestido. El azul es bonito, pero es muy pequeño y no hay otra talla. El rojo es más grande y más barato. Marta lleva el rojo a la caja.') }),
    r2: ty(102, 'colours', 'reading', 'Complete with one word from the text: “El vestido ___ es más barato.”', 'rojo', { stim: read('El azul es bonito, pero es muy pequeño y no hay otra talla. El rojo es más grande y más barato.') }),
    shop: dl(114, 'clothes', 'Reach your goal: find a shirt in your colour and size.', 'You are in a clothes shop. The assistant greets you.', {
      a: { npc: { who: 'Pablo', es: 'Buenos días. ¿Qué busca?', en: 'Good morning. What are you looking for?' }, ask: { goal: 'Say you are looking for a shirt. Add a colour.', need: [['camisa'], ['azul', 'verde', 'negra', 'blanca', 'roja', 'amarilla', 'negro', 'blanco', 'rojo', 'amarillo', 'gris', 'rosa', 'marrón', 'café', 'morada', 'naranja']], sample: 'Busco una camisa azul.', next: 'b' } },
      b: { npc: { who: 'Pablo', es: 'Tenemos esta. ¿Le gusta?', en: 'We have this one. Do you like it?' }, ask: { goal: 'Say you like it, but ask for a bigger or smaller size.', need: [['talla', 'grande', 'pequeña']], sample: 'Sí, pero ¿tiene una talla más grande?', next: 'c' } },
      c: { npc: { who: 'Pablo', es: 'Claro, aquí está. Cuesta veinte.', en: 'Of course, here it is. It costs twenty.' }, options: [{ es: 'Muy bien. Quiero esta.', ok: true, next: 'd' }, { es: 'Muy bien. Quiero estos.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Pablo', es: 'Perfecto. ¡Gracias!', en: 'Perfect. Thank you!' }, end: 'You asked for a colour and a size.' } }),
    wri: wr(117, 'wear', 'Describe what you are wearing and what a friend or relative usually wears.', 14, ['“Llevo” and “lleva”', 'Two colours that agree', 'One word like “siempre” or “hoy”'], 'Hoy llevo una camisa verde y un pantalón negro. Mis zapatos son blancos. Mi hermano siempre lleva sombrero y un abrigo azul.', { use: ['llevo', 'lleva'] }),
    q: ti(93, 'wear', 'Ask a friend what they are wearing today.', '¿Qué llevas hoy?', 'lleva cuál', { hint: 'Speak to one friend.' }),
  },
  guide: [
    { h: 'Colours', table: [['English', 'Singular', 'Plural'], ['red', 'rojo, roja', 'rojos, rojas'], ['black', 'negro, negra', 'negros, negras'], ['white', 'blanco, blanca', 'blancos, blancas'], ['yellow', 'amarillo, amarilla', 'amarillos, amarillas'], ['green', 'verde', 'verdes'], ['blue', 'azul', 'azules']], p: ['The colour follows the noun: *una camisa blanca*.'] },
    { h: 'Llevar', p: ['*Llevar* means to wear: *Llevo un abrigo.* It also means to carry or to take: *Llevo pan a casa.*'], warn: 'Do not add “para” or “por” to “buscar”. Say “busco una camisa”.' },
    { h: 'More and bigger', p: ['Put *más* before the adjective: *más grande* (bigger), *más barato* (cheaper). *Muy* means very: *muy grande*.'] },
    { h: 'Sizes', p: ['*Talla* is for clothes. For shoes, say *número*: *¿Qué número usa?*'] },
  ],
  refs: [book('B', '156–186', 'Adjectives, colours and agreement'), book('B', '99–116', 'Regular -ar verbs')],
  media: [
    vid('clothes', 'What should I wear?', 'i1vZj5zvXzM', 'Clothes in Spanish | Easy Spanish Conversations | La ropa', 'Spanish Playground', 96, 'a1', 'es', 'Two friends choose clothes for a party.', 'Say what you are wearing now.', ['Which skirt or shirt would you choose? Answer in Spanish.']),
    vid('wear', 'Describe what people wear', '63C5YqCrFKo', 'Clothing in Spanish: Words You Need to Know', 'The Language Tutor - Spanish', 546, 'a1', 'en', 'Clothing words, and llevar to say what someone is wearing.', 'Say “I am wearing a shirt”.', ['Describe one person’s clothes in two sentences.']),
  ],
  nodes: [
    { key: 'clothes', type: 'lesson', title: 'In the wardrobe', goal: 'Name clothes', min: 6, ex: 'cT +ropa,camisa,pantalón,zapato w:camisa.pic clothes.gapPick +vestido,abrigo,sombrero cm small.gapPick w:sombrero.label small.tilesEs' },
    { key: 'colour', type: 'think', title: 'Colours that change', goal: 'Make colours agree', min: 6, ex: 'kT k1 +azul,verde,negro,amarillo kk blue.gapPick k4 black.gapPick k2 k5 k3' },
    { key: 'wear', type: 'lesson', title: 'What are you wearing?', goal: 'Use llevar and buscar', min: 6, ex: 'wT +llevar,buscar wear.gapPick w1 hat.gapPick w2 shoes.tilesEs q wear.typeEs' },
    { key: 'dress', type: 'story', title: 'Two dresses', goal: 'Follow a decision in a shop', min: 6, ex: 'r1 r2 yellow.typeEn size.gapPick', story: 'Marta: Buenas tardes. Busco un vestido azul. = Good afternoon. I am looking for a blue dress.\nPablo: Tenemos este. ¿Le gusta? = We have this one. Do you like it?\nMarta: Es bonito, pero es muy pequeño. ¿Hay una talla más grande? = It is pretty, but it is very small. Is there a bigger size?\nPablo: En azul, no. En rojo, sí. = In blue, no. In red, yes.\nMarta: ¿Y es más barato? = And is it cheaper?\nPablo: Sí, un poco más barato. = Yes, a little cheaper.\nMarta: ¡Entonces quiero el rojo! = Then I want the red one!' },
    { key: 'hear', type: 'listen', title: 'Find my sister', goal: 'Recognise a person by their clothes', min: 6, ex: 'l1 l2 black.hearTiles hat.dict blue.hearPick yellow.hearMc' },
    { key: 'talk', type: 'talk', title: 'A bigger size', goal: 'Buy a shirt that fits', min: 7, ex: '+talla shoes.sayEs size.read shop wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: clothes', goal: 'Buy and describe clothes', min: 7, ex: 'k2 l1 black.typeEs wear.typeEs k3 size.typeEn shoes.typeEs hat.hearTiles clothes.gapType yellow.dict' },
  ],
};

export const a1u9: UnitSrc = {
  id: 'a109', section: 'a1', title: 'Numbers to a thousand', es: 'Números grandes', scenario: 'You understand prices, addresses and floor numbers.',
  goals: ['Count from 20 to 1,000', 'Understand prices and addresses', 'Say first, second and third'],
  concepts: `
tens | Tens and ones | From 31 on, join tens and ones with “y”: treinta y uno. The twenties are one word: veintiuno. | numbers | sesenta / setenta
hundreds | Hundreds | Cien stands alone. Ciento comes before a smaller number. 200 to 900 agree with the noun. | tens, agree | cien / ciento
ordinals | First, second, third | They agree like adjectives. Primero and tercero drop the -o before a masculine noun. | agree | primero / primer`,
  words: `
treinta | thirty | num | | Tengo treinta años. = I am thirty. | | tens
cuarenta | forty | num | | Hay cuarenta estudiantes. = There are forty students. | | tens
cincuenta | fifty | num | | Cuesta cincuenta pesos. = It costs fifty pesos. | | tens
sesenta | sixty | num | | Mi madre tiene sesenta años. = My mother is sixty. | | tens
setenta | seventy | num | | El libro tiene setenta páginas. = The book has seventy pages. | | tens
ochenta | eighty | num | | Mi abuelo tiene ochenta años. = My grandfather is eighty. | | tens
noventa | ninety | num | | Son noventa pesos. = That is ninety pesos. | | tens
cien | one hundred / a hundred | num | | Tengo cien pesos. = I have a hundred pesos. | | hundreds
quinientos | five hundred | num | | Cuesta quinientos pesos. = It costs five hundred pesos. | | hundreds
mil | one thousand / a thousand | num | | Hay mil personas. = There are a thousand people. | | hundreds
primero | first | adj | | Es mi primer día. = It is my first day. | | ordinals
segundo | second | adj | | La segunda casa es roja. = The second house is red. | | ordinals
piso | floor (of a building) / storey | m |  | Vivo en el segundo piso. = I live on the second floor. | note: In Spain “un piso” is also a flat, and a floor is often “una planta”. | ordinals | planta / la planta
calle | street | f | | Mi calle es pequeña. = My street is small. | Un lugar con casas y tiendas. | ordinals`,
  sents: `
price | Cuesta treinta {y} cinco pesos. | It costs thirty-five pesos. / It costs 35 pesos. / It costs thirty five pesos. | tens | con, de | “Y” joins only tens and ones.
chairs | Hay {cien} sillas en el hotel. / En el hotel hay cien sillas. | There are a hundred chairs in the hotel. / There are one hundred chairs in the hotel. / There are 100 chairs in the hotel. | hundreds | ciento, cientos | Before a noun, use “cien”.
night | El hotel cuesta {ciento} veinte pesos. | The hotel costs one hundred and twenty pesos. / The hotel costs one hundred twenty pesos. / The hotel costs a hundred and twenty pesos. / The hotel costs 120 pesos. | hundreds | cien, cientos | Before a smaller number, use “ciento”.
houses | Hay {doscientas} casas en mi calle. / En mi calle hay doscientas casas. | There are two hundred houses on my street. / There are two hundred houses in my street. / There are 200 houses on my street. / There are 200 houses in my street. | hundreds | doscientos, doscienta | “Casas” is feminine, so -as.
phone | El teléfono cuesta {mil} pesos. | The phone costs a thousand pesos. / The phone costs one thousand pesos. / The phone costs 1000 pesos. / The telephone costs a thousand pesos. / The phone costs 1,000 pesos. | hundreds | miles, cien | Say “mil”, never “un mil”.
floor | Vivo en el {primer} piso. / Vivo en la primera planta. | I live on the first floor. | ordinals | primero, primera | “Primero” loses its -o before a masculine noun.
second | El baño está en el {segundo} piso. / El baño está en la segunda planta. / En el segundo piso está el baño. | The bathroom is on the second floor. | ordinals | segunda, dos | 
grandma | Mi abuela tiene {ochenta} y un años. | My grandmother is eighty-one years old. / My grandmother is eighty-one. / My grandmother is 81 years old. / My grandmother is 81. / My grandma is eighty-one. / My grandma is eighty-one years old. / My grandma is 81. / My grandma is 81 years old. | tens | ocho, ochocientos | “Uno” becomes “un” before a masculine noun.`,
  items: {
    tT: te('Tens', ['Learn the tens, then add *y* and a number: *cuarenta y dos* is 42.', 'The twenties are written as one word: *veintiuno, veintidós, veintitrés*.'], 'Tengo veintiún años. = I am twenty-one.\nCuesta cincuenta y seis pesos. = It costs fifty-six pesos.', [['Number', 'Spanish'], ['20', 'veinte'], ['30', 'treinta'], ['40', 'cuarenta'], ['50', 'cincuenta'], ['60', 'sesenta'], ['70', 'setenta'], ['80', 'ochenta'], ['90', 'noventa']]),
    t1: mt(22, 'tens', 'treinta=30; cincuenta=50; sesenta=60; setenta=70; noventa=90', { prompt: 'Match the numbers.' }),
    t2: ty(77, 'tens', 'vocab', 'Write 42 in words.', 'cuarenta y dos', { strict: true, tag: 'spelling' }),
    t3: ch(75, 'tens', 'vocab', 'Which one is 26?', 'veintiséis* / veinte y seis / sesenta y dos', { lang: 'es', tag: 'spelling' }),
    t4: ch(38, 'tens', 'listening', 'Which number do you hear?', '76* / 66 / 67', { stim: hear('setenta y seis'), fixed: true, tag: 'listening', why: 'Se-sen-ta is 60. Se-ten-ta is 70.' }),
    t5: ch(38, 'tens', 'listening', 'Which number do you hear?', '60* / 70 / 16', { stim: hear('sesenta'), fixed: true, tag: 'listening' }),
    hT: te('Hundreds', ['*Cien* is exactly 100. Add anything smaller and it becomes *ciento*: *ciento uno*.', 'From 200 on, hundreds agree: *doscientos pesos*, *doscientas casas*. Watch three odd ones: *quinientos, setecientos, novecientos*.'], 'Hay trescientas personas. = There are three hundred people.\nCuesta setecientos pesos. = It costs seven hundred pesos.', [['Number', 'Spanish'], ['100', 'cien'], ['101', 'ciento uno'], ['200', 'doscientos'], ['300', 'trescientos'], ['500', 'quinientos'], ['700', 'setecientos'], ['900', 'novecientos'], ['1,000', 'mil']]),
    h1: mt(22, 'hundreds', 'cien=100; ciento cinco=105; quinientos=500; setecientos=700; mil=1,000', { prompt: 'Match the numbers.' }),
    h2: gp(60, 'hundreds', 'Tengo {cien: ciento, cientos} pesos y el libro cuesta {ciento: cien, cientos} diez.', { prompt: 'Complete both gaps.', tag: 'number' }),
    h3: gp(69, 'hundreds', 'Hay {trescientas: trescientos, trescienta} sillas y {quinientos: quinientas, quinientos y} libros.', { prompt: 'Make the hundreds agree.', tag: 'gender' }),
    h4: ty(77, 'hundreds', 'vocab', 'Write 550 in words.', 'quinientos cincuenta', { strict: true, tag: 'spelling', why: 'No “y” between hundreds and tens.' }),
    oT: te('Which floor?', ['Order words agree with the noun: *la segunda calle*.', '*Primero* and *tercero* drop the -o before a masculine noun.'], 'Vivo en el tercer piso. = I live on the third floor.\nEs la primera casa. = It is the first house.', [['Order', 'Spanish'], ['1st', 'primero, primera'], ['2nd', 'segundo, segunda'], ['3rd', 'tercero, tercera'], ['4th', 'cuarto, cuarta'], ['5th', 'quinto, quinta']]),
    o1: gp(61, 'ordinals', 'Es la {tercera: tercer, tercero} calle.', { prompt: '“Calle” is feminine.', tag: 'gender' }),
    o2: ch(75, 'ordinals', 'grammar', 'Which one is right?', 'el primer día* / el primero día / la primer día', { lang: 'es', tag: 'gender' }),
    l1: ch(39, 'hundreds', 'listening', 'How much is it?', '250 pesos* / 215 pesos / 520 pesos', { stim: hear('Son doscientos cincuenta pesos.'), fixed: true }),
    l2: ch(39, 'ordinals', 'listening', 'Where does Diego live?', '34 Luna Street, second floor* / 43 Luna Street, second floor / 34 Luna Street, tenth floor', { stim: hear('Vivo en la calle Luna, número treinta y cuatro, en el segundo piso.') }),
    l3: ch(45, 'tens', 'listening', 'Listen to the hotel message. Which room is it, and on which floor?', 'room 315, third floor* / room 350, third floor / room 315, first floor', { stim: hear('Buenas tardes, señora. Su cuarto es el trescientos quince. Está en el tercer piso. El café está en el primer piso y abre a las siete. Son ciento diez pesos por noche. Gracias.'), why: '“El trescientos quince. Está en el tercer piso.”' }),
    r1: ch(97, 'hundreds', 'reading', 'Which hotel costs less?', 'Hotel Mar* / Hotel Sol / They cost the same', { stim: read('El Hotel Sol está en el centro. Un cuarto cuesta ciento sesenta pesos. El Hotel Mar está cerca de la playa. Tiene cien cuartos, y una noche cuesta ciento quince pesos.') }),
    r2: ch(98, 'hundreds', 'reading', 'How many rooms does Hotel Mar have?', '100* / 115 / 160', { fixed: true, stim: read('El Hotel Mar está cerca de la playa. Tiene cien cuartos, y una noche cuesta ciento quince pesos.') }),
    hotel: dl(114, 'hundreds', 'Reach your goal: find out the price and your floor.', 'You arrive at a small hotel. Sofía is at the desk.', {
      a: { npc: { who: 'Sofía', es: 'Buenas noches. ¿Quiere un cuarto?', en: 'Good evening. Would you like a room?' }, ask: { goal: 'Say yes and ask the price.', need: [['cuánto', 'precio', 'cuesta']], sample: 'Sí. ¿Cuánto cuesta?', next: 'b' } },
      b: { npc: { who: 'Sofía', es: 'Son ciento veinte pesos por noche.', en: 'It is a hundred and twenty pesos a night.' }, ask: { goal: 'Accept, and ask which floor it is on.', need: [['piso', 'dónde', 'planta']], sample: 'Muy bien. ¿En qué piso está?', next: 'c' } },
      c: { npc: { who: 'Sofía', es: 'En el segundo piso, número doscientos cinco.', en: 'On the second floor, number two hundred and five.' }, ask: { goal: 'Repeat the room number to check it.', need: [['doscientos cinco', '205', 'dos cero cinco']], sample: '¿Doscientos cinco? Gracias.', next: 'd' } },
      d: { npc: { who: 'Sofía', es: 'Sí, eso es. ¡Buenas noches!', en: 'Yes, that is it. Good night!' }, end: 'You checked the price, the floor and the number.' } }),
    wri: wr(117, 'ordinals', 'Write an address and one price for a friend. Write the numbers in words.', 12, ['A street and a number', 'A floor: “el … piso”', 'A price in words'], 'Mi hotel está en la calle Sol, número cuarenta y dos, en el tercer piso. Cuesta noventa pesos.', { use: ['calle', 'número', 'piso'] }),
    fast: mt(25, 'tens', 'treinta=30; cuarenta=40; cincuenta=50; sesenta=60; setenta=70; ochenta=80; noventa=90; cien=100', { seconds: 45, continuous: true, prompt: 'Match as many as you can.' }),
  },
  guide: [
    { h: 'From 20 to 99', p: ['20 to 29 are one word: *veinte, veintiuno, veintidós*. From 31, write three words: *treinta y uno*.', 'Before a masculine noun, *uno* becomes *un*: *treinta y un años*. Before a feminine noun it is *una*: *treinta y una casas*.'] },
    { h: '100 to 1,000', table: [['Number', 'Spanish'], ['100', 'cien'], ['101 to 199', 'ciento + number'], ['200', 'doscientos, doscientas'], ['500', 'quinientos, quinientas'], ['700', 'setecientos, setecientas'], ['900', 'novecientos, novecientas'], ['1,000', 'mil']], warn: 'Do not put “y” after a hundred: ciento veinte, not ciento y veinte.' },
    { h: 'First to fifth', p: ['*Primero, segundo, tercero, cuarto, quinto.* After tenth, people normally use ordinary numbers: *el piso doce*.', '*Primer* and *tercer* are the short forms before a masculine noun.'] },
    { h: 'Commas and points', p: ['Mexico writes 1,000.50 as English does. Spain and much of South America write 1.000,50.'] },
  ],
  refs: [book('B', '79–85', 'Numbers'), book('N', '506–517', 'Cardinal and ordinal numbers')],
  media: [
    vid('hundreds', 'From zero to a thousand', '7xRmlOGzwmk', 'Spanish Numbers From 1 to 1,000 with 9 Examples of Common Uses!', 'Lirica - Language Learning with Music', 197, 'a1', 'es', 'All the number patterns to 1000, then real uses such as times and dates.', 'Say 100, 200 and 500.', ['Which hundreds do not follow the pattern?']),
    vid('fast', 'How much is it?', 'RZnVkGfyGEg', 'Shopping in Spanish (How much?) ¿Cuánto cuesta? De compras en español y preguntar precios', 'Why Not Spanish?', 267, 'a1', 'en', 'Asking prices in a shop, with short scenes.', 'Ask “How much is this?” in Spanish.', ['What can you say if you are only looking?']),
  ],
  nodes: [
    { key: 'tens', type: 'lesson', title: 'Twenty to ninety-nine', goal: 'Count to 99', min: 7, ex: 'tT +treinta,cuarenta,cincuenta,sesenta,setenta,ochenta,noventa t1 price.gapPick t5 t3 grandma.gapPick t4 t2 price.typeEs' },
    { key: 'hundreds', type: 'lesson', title: 'Hundreds', goal: 'Use cien, ciento and the hundreds', min: 7, ex: 'hT +cien,quinientos,mil h1 chairs.gapPick night.gapPick h2 houses.gapPick h3 h4 phone.typeEs' },
    { key: 'floors', type: 'think', title: 'Which floor?', goal: 'Say first, second and third', min: 5, ex: 'oT +primero,segundo,piso,calle floor.gapPick o1 o2 second.tilesEs floor.typeEs' },
    { key: 'fast', type: 'review', title: 'Number sprint', goal: 'Recognise tens quickly', min: 4, ex: 'fast l1 night.hearGap w:cincuenta.mean' },
    { key: 'hotels', type: 'story', title: 'Two hotels', goal: 'Compare prices in a text', min: 5, ex: 'r1 r2 chairs.typeEn', story: 'Ana: El Hotel Sol cuesta ciento sesenta pesos. = Hotel Sol costs a hundred and sixty pesos.\nLuis: ¡Es muy caro! ¿Y el Hotel Mar? = That is very expensive! And Hotel Mar?\nAna: Ciento quince. Y está cerca de la playa. = A hundred and fifteen. And it is near the beach.\nLuis: ¿Es grande? = Is it big?\nAna: Sí, tiene cien cuartos. = Yes, it has a hundred rooms.\nLuis: Entonces, vamos al Hotel Mar. = Then let’s go to Hotel Mar.' },
    { key: 'hear', type: 'listen', title: 'Prices and addresses', goal: 'Catch numbers in real sentences', min: 6, ex: 'l2 l3 price.dict houses.hearTiles second.hearMc' },
    { key: 'talk', type: 'talk', title: 'A room for the night', goal: 'Check in to a hotel', min: 7, ex: 'floor.sayEs night.read hotel wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: numbers', goal: 'Use numbers up to a thousand', min: 7, ex: 't4 h3 night.typeEs grandma.typeEn h4 l1 o2 floor.typeEs price.dict houses.typeEs' },
  ],
};

export const a1u10: UnitSrc = {
  id: 'a110', section: 'a1', title: 'Dates and birthdays', es: 'Fechas y cumpleaños', scenario: 'You arrange a birthday party and agree on a date.',
  goals: ['Say and ask for a date', 'Talk about birthdays', 'Name months and seasons'],
  concepts: `
months | Months and seasons | Months and seasons take a small letter. Use “en”: en mayo, en verano. | articles | julio / junio
dates | Dates | Number + de + month: el tres de mayo. Use ordinary numbers, except “el primero”. | numbers, months | el tres / en tres
party | Birthdays and events | Use “ser” for when an event takes place: la fiesta es el sábado. “De” shows whose it is. | ser, dates | es / está`,
  words: `
mes | month | m | | Mayo es un mes bonito. = May is a pretty month. | | months
enero | January | m | | En enero trabajo mucho. = In January I work a lot. | | months
mayo | May | m | | Viajo en mayo. = I travel in May. | | months
julio | July | m | | Julio tiene treinta y un días. = July has thirty-one days. | | months
octubre | October | m | | En octubre hay una fiesta. = There is a party in October. | | months
diciembre | December | m | | Diciembre es el último mes. = December is the last month. | El mes doce del año. | months
cumpleaños | birthday | m | pastel | Hoy es mi cumpleaños. = Today is my birthday. | | party
fiesta | party | f | pastel | La fiesta es en mi casa. = The party is at my house. | | party
fecha | date | f | | ¿Qué fecha es hoy? = What is the date today? | | dates
cuándo | when | adv | | ¿Cuándo llegas? = When do you arrive? | | dates
primavera | spring | f | flor | En primavera hay flores. = In spring there are flowers. | | months
verano | summer | m | sol | En verano voy a la playa. = In summer I go to the beach. | | months
otoño | autumn / fall | m | | En otoño leo mucho. = In autumn I read a lot. | | months
invierno | winter | m | | En invierno llevo abrigo. = In winter I wear a coat. | | months
favorito | favourite / favorite | adj | | Mi día favorito es el sábado. = My favourite day is Saturday. | | party`,
  sents: `
mine | Mi cumpleaños {es} el tres de mayo. / Mi cumpleaños es el 3 de mayo. | My birthday is the third of May. / My birthday is on the third of May. / My birthday is May third. / My birthday is on May third. / My birthday is on May 3. / My birthday is May 3. / My birthday is the 3rd of May. / My birthday is May 3rd. / My birthday is on May 3rd. / My birthday is on the 3rd of May. / My birthday is 3 May. / My birthday is on 3 May. | party | está, son | 
when | ¿{Cuándo} es tu cumpleaños? / ¿Cuándo es su cumpleaños? / ¿Cuándo cumples años? | When is your birthday? / When's your birthday? | party | Cuánto, Quién |
newyear | La fiesta es el {primero} de enero. / La fiesta es el uno de enero. / La fiesta es el 1 de enero. | The party is on the first of January. / The party is the first of January. / The party is on January first. / The party is January first. / The party is on January 1. / The party is on the 1st of January. / The party is January 1. / The party is on January 1st. / The party is January 1st. / The party is the 1st of January. / The party is on 1 January. | dates | primer, primera | Only the first uses an order word. In Spain, “el uno” is common.
summer | {En} verano vamos a la playa. / En el verano vamos a la playa. / Vamos a la playa en verano. / Vamos a la playa en el verano. | In summer we go to the beach. / In the summer we go to the beach. / We go to the beach in summer. / We go to the beach in the summer. | months | A, De |
today | Hoy es el {diez} de octubre. / Hoy es diez de octubre. / Hoy estamos a diez de octubre. / Hoy es el 10 de octubre. / Hoy es 10 de octubre. | Today is the tenth of October. / Today is October tenth. / Today is October 10. / Today is the 10th of October. / It is the tenth of October today. / Today is October 10th. / Today is 10 October. | dates | décimo, décima | Dates use ordinary numbers.
fav | Diciembre es mi mes {favorito}. / Mi mes favorito es diciembre. | December is my favourite month. / December is my favorite month. / My favourite month is December. / My favorite month is December. | months | favorita, favoritos | “Mes” is masculine.
from | Estudio de enero {a} mayo. / Estudio desde enero hasta mayo. / Estudio de enero hasta mayo. | I study from January to May. / I study from January until May. / I am studying from January to May. / I am studying from January until May. / I study from January through May. | months | en, y | De … a … means from … to.
ana | ¿Vamos a la fiesta {de} Ana? | Shall we go to Ana's party? / Are we going to Ana's party? / Do we go to Ana's party? | party | del, a | Spanish has no ’s. Say “the party of Ana”.
brother | Mi hermano {cumple} años en julio. / El cumpleaños de mi hermano es en julio. | My brother has his birthday in July. / My brother's birthday is in July. / My brother turns a year older in July. | party | tiene, cumplo | “Cumplir años” is to have a birthday.`,
  items: {
    mT: te('The year', ['Months look a lot like English, but take a small letter: *en mayo*.', 'Use *en* for months and seasons. Use *el* for a date.'], 'Viajo en julio. = I travel in July.\nEs el dos de julio. = It is the second of July.', [['', 'Months in the north'], ['invierno', 'diciembre, enero, febrero'], ['primavera', 'marzo, abril, mayo'], ['verano', 'junio, julio, agosto'], ['otoño', 'septiembre, octubre, noviembre']]),
    m1: mt(22, 'months', 'enero=January; abril=April; julio=July; agosto=August; octubre=October; diciembre=December', { prompt: 'Match the months.' }),
    m2: ch(75, 'months', 'grammar', 'Which one is written correctly?', 'Viajo en mayo.* / Viajo en Mayo. / Viajo a mayo.', { lang: 'es', tag: 'spelling' }),
    m3: ch(16, 'months', 'vocab', 'Which one does not belong?', 'verano* / enero / mayo / octubre', { lang: 'es', why: 'Verano is a season. The others are months.' }),
    m4: ch(38, 'months', 'listening', 'Which month do you hear?', 'junio* / julio / enero', { stim: hear('en junio'), lang: 'es', tag: 'listening' }),
    dT: te('How a date is built', ['Read these dates. What stays the same in each one? Which day is special?'], 'el dos de abril = the second of April\nel quince de agosto = the fifteenth of August\nel primero de marzo = the first of March'),
    d1: ch(76, 'dates', 'grammar', 'What is the pattern for a date?', 'el + number + de + month* / month + number / en + number + month', { fixed: true, why: 'el dos de abril. Only the first is special: el primero.' }),
    d2: gp(60, 'dates', 'La fiesta es {el: en, a} veinte {de: en, del} julio.', { prompt: 'Complete the date.', tag: 'preposition' }),
    d3: ty(77, 'dates', 'writing', 'Write this date in words: 14 February. Start with “el”.', 'el catorce de febrero', { strict: true, tag: 'preposition' }),
    d4: ti(86, 'dates', 'Put the words in order.', 'Hoy es el cinco de abril / El cinco de abril es hoy', ''),
    pT: te('Whose party, and when', ['Say *la fiesta de Ana* for “Ana’s party”.', 'For the time or place of an event, use *ser*, not *estar*: *La fiesta es en mi casa.*'], '¿Cuándo es la fiesta? = When is the party?\nEs el sábado a las ocho. = It is on Saturday at eight.\n¡Feliz cumpleaños! = Happy birthday!'),
    p1: gp(79, 'party', 'La fiesta {es: está, hay} en la casa de Marta.', { prompt: 'This is an event. Choose the verb.', tag: 'ser-estar', why: 'Events use “ser” for place and time.' }),
    p2: ty(77, 'party', 'writing', 'Say it in Spanish: “Luis’s house”', 'la casa de Luis', { tag: 'word-order' }),
    l1: ch(39, 'dates', 'listening', 'When is the party?', '15 August* / 5 August / 15 April', { stim: hear('La fiesta es el quince de agosto.'), fixed: true }),
    l2: ch(39, 'party', 'listening', 'Whose birthday is it?', 'her grandmother’s* / her mother’s / her own', { stim: hear('El sábado es el cumpleaños de mi abuela. Cumple noventa años.') }),
    l3: ch(45, 'party', 'listening', 'Listen to Diego’s message. When and where is the party?', 'Saturday the 12th at his sister’s house* / Friday the 12th at his house / Saturday the 2nd at his sister’s house', { stim: hear('¡Hola, Emma! Soy Diego. Mi cumpleaños es el viernes, pero la fiesta es el sábado, el doce de octubre. No es en mi casa. Es en la casa de mi hermana, a las ocho. Hay música y mucho pan con queso. ¡Hasta el sábado!'), why: '“La fiesta es el sábado, el doce de octubre. Es en la casa de mi hermana.”' }),
    r1: ch(97, 'party', 'reading', 'Why is the party not on the real birthday?', 'Carmen works that day* / It is winter / Her brother is travelling', { stim: read('El cumpleaños de Carmen es el dos de enero, pero ese día trabaja. La fiesta es el sábado, el seis de enero. Va a ser en casa de su hermano. Es invierno, y por eso no va a ser en el jardín.') }),
    r2: ty(102, 'months', 'reading', 'Complete with one word from the text: “La fiesta no es en el jardín porque es ___.”', 'invierno', { stim: read('Va a ser en casa de su hermano. Es invierno, y por eso no va a ser en el jardín.') }),
    invite: dl(114, 'party', 'Reach your goal: invite Emma and agree on the details.', 'You are having a birthday party. You call Emma.', {
      a: { npc: { who: 'Emma', es: '¡Hola! ¿Qué tal?', en: 'Hi! How are things?' }, ask: { goal: 'Tell Emma you are having a party.', need: [['fiesta', 'cumpleaños']], sample: 'Muy bien. Hay una fiesta en mi casa.', next: 'b' } },
      b: { npc: { who: 'Emma', es: '¡Qué bien! ¿Cuándo es?', en: 'Great! When is it?' }, ask: { goal: 'Give a date: number + de + month.', need: [['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'setiembre', 'octubre', 'noviembre', 'diciembre']], sample: 'Es el diez de mayo.', next: 'c' } },
      c: { npc: { who: 'Emma', es: '¿Y a qué hora?', en: 'And at what time?' }, ask: { goal: 'Give a time with “a las…”.', need: [['a las', 'a la', 'mediodía']], sample: 'A las ocho.', next: 'd' } },
      d: { npc: { who: 'Emma', es: '¡Perfecto! Me gustan mucho las fiestas.', en: 'Perfect! I really like parties.' }, end: 'Emma knows the date and the time.' } }),
    wri: wr(119, 'party', 'Write a short invitation to a birthday party.', 14, ['Whose birthday it is', 'A full date', 'A time and a place'], '¡Hola! La fiesta de cumpleaños de Ana es el sábado, el tres de julio, a las siete. Es en mi casa, en la calle Sol.', { use: ['fiesta', 'el', 'a las'] }),
    q: ti(93, 'party', 'Ask when the party is.', '¿Cuándo es la fiesta?', 'está cuánto', { hint: 'It is an event.' }),
  },
  guide: [
    { h: 'Months and seasons', table: [['Season', 'Months in the north'], ['invierno', 'diciembre, enero, febrero'], ['primavera', 'marzo, abril, mayo'], ['verano', 'junio, julio, agosto'], ['otoño', 'septiembre, octubre, noviembre']], p: ['In Argentina, Chile and other southern countries the seasons are the other way round: January is summer.'] },
    { h: 'Saying the date', p: ['*Hoy es el cinco de abril.* *Es el primero de mayo.* To say “on”, just use *el*: *Llego el cinco de abril.*'], warn: 'Dates in digits put the day first: 5/4 is 5 April.' },
    { h: 'Birthdays', p: ['*¿Cuándo es tu cumpleaños?* or *¿Cuándo cumples años?* To say how old someone turns: *Cumple treinta años.*', 'Wish them *¡Feliz cumpleaños!*'] },
    { h: 'Events use ser', p: ['*La fiesta es en mi casa.* A thing or person uses *estar*: *Ana está en mi casa.*'] },
  ],
  refs: [book('B', '62–90', 'Question words, dates, months and seasons'), book('B', '45–78', 'Uses of ser')],
  media: [
    vid('year', 'The months', '4FjSyvyFmvM', 'Learn the MONTHS in SPANISH', 'Butterfly Spanish', 249, 'a1', 'en', 'Hear each month and practise saying when your birthday is.', 'Say the month you were born in.', ['Say your birthday: Mi cumpleaños es el…']),
    vid('party', 'When is your birthday?', 'vPltDg3Jwc0', '¿Cuándo es tu cumpleaños? - Talking about birthdays - Coffee Break Spanish To Go Episode 1.06', 'Coffee Break Languages', 184, 'a1', 'es', 'People in the street give their birthdays, then the answers are explained.', 'Listen for the number and the month.', ['Write down two dates you heard.']),
  ],
  nodes: [
    { key: 'year', type: 'lesson', title: 'Around the year', goal: 'Name months and seasons', min: 6, ex: 'mT +mes,enero,mayo,julio,octubre,diciembre,favorito m1 fav.gapPick m2 +primavera,verano,otoño,invierno summer.gapPick m3 from.gapPick fav.typeEs' },
    { key: 'date', type: 'think', title: 'Build a date', goal: 'Say any date', min: 6, ex: 'dT d1 +fecha d2 d4 newyear.gapPick today.gapPick d3 today.typeEs' },
    { key: 'party', type: 'lesson', title: 'When is the party?', goal: 'Talk about birthdays and events', min: 6, ex: 'pT +cumpleaños,fiesta,cuándo when.gapPick p1 ana.tilesEs p2 mine.gapPick brother.gapPick q mine.typeEs' },
    { key: 'carmen', type: 'story', title: 'The wrong day', goal: 'Understand a change of plan', min: 5, ex: 'r1 r2 newyear.typeEn', story: 'Luis: Carmen, ¿cuándo es tu cumpleaños? = Carmen, when is your birthday?\nCarmen: El dos de enero. Pero ese día trabajo. = The second of January. But I work that day.\nLuis: ¿Y la fiesta? = And the party?\nCarmen: Es el sábado, el seis, en casa de mi hermano. = It is on Saturday the sixth, at my brother’s house.\nLuis: ¿En el jardín? = In the garden?\nCarmen: ¡No, Luis! ¡Es invierno! = No, Luis! It is winter!' },
    { key: 'hear', type: 'listen', title: 'Diego’s invitation', goal: 'Catch a date, a time and a place', min: 6, ex: 'm4 l1 l2 l3 brother.hearTiles today.dict' },
    { key: 'talk', type: 'talk', title: 'Invite a friend', goal: 'Arrange a party', min: 7, ex: 'when.sayEs mine.read invite wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: dates', goal: 'Arrange something on a date', min: 7, ex: 'd2 l1 when.typeEs newyear.typeEs p1 summer.typeEn ana.typeEs d3 brother.hearTiles from.gapType' },
  ],
};
