import { book, ch, dl, es, gp, hear, LT, mt, read, sp, talk, te, ti, ty, vid, wr, type UnitSrc } from '../dsl';

export const a1u1: UnitSrc = {
  id: 'a101', section: 'a1', title: 'Order at a café', es: 'En el café', scenario: 'You order a drink the way you like it and ask the price.',
  goals: ['Order food and drink politely', 'Say how you want it: with or without', 'Ask for the price and understand it'],
  concepts: `
order | Ordering politely | “Quiero” is direct. “Quisiera” and “me gustaría” are softer. All three work with “por favor”. | want, courtesy | quiero / quisiera
withwithout | con and sin | “Con” means with and “sin” means without. No article is needed: con leche. | order |
price | ¿Cuánto cuesta? | “Cuesta” for one thing, “cuestan” for several. | numbers, order | cuesta / cuestan`,
  words: `
café | coffee / café | m | cafe | Un café con leche, por favor. = A coffee with milk, please. | Una bebida caliente y negra. | order
té | tea | m | te | Quisiera un té. = I would like a tea. | note: The accent separates it from “te” (you). | order
agua | water | f | agua | Un agua sin gas, por favor. = A still water, please. | note: Feminine, but it takes “el” in the singular: el agua fría. | order
leche | milk | f | leche | Quiero leche fría. = I want cold milk. | Una bebida blanca. | withwithout
azúcar | sugar | m | | Sin azúcar, por favor. = Without sugar, please. | | withwithout
pan | bread | m | pan | Quiero pan con queso. = I want bread with cheese. | | order
cuenta | bill / check | f | cuenta | La cuenta, por favor. = The bill, please. | | price
con | with | prep | | Té con leche. = Tea with milk. | | withwithout
sin | without | prep | | Café sin azúcar. = Coffee without sugar. | | withwithout
quisiera | I would like | verb |  | Quisiera un café. = I would like a coffee. |  | order | me gustaría / querría
algo más | anything else / something else | phrase | | ¿Algo más? = Anything else? | | order
cuesta | it costs | verb | | ¿Cuánto cuesta? = How much does it cost? | | price`,
  sents: `
milk | Un café {con} leche, por favor. | A coffee with milk, please. | withwithout | sin, y |
sugar | Quisiera un té {sin} azúcar. / Me gustaría un té sin azúcar. | I would like a tea without sugar. / I'd like a tea without sugar. / I would like tea without sugar. / I'd like tea without sugar. | withwithout | con, no | “Sin” means without. No article follows it.
soft | {Quisiera} pan con queso. / Me gustaría pan con queso. | I would like bread with cheese. / I'd like bread with cheese. / I would like bread and cheese. / I'd like some bread with cheese. | order | Quiere, Cuesta | “Quisiera” is a softer “quiero”. Learn it as a ready-made phrase for now.
much | ¿Cuánto {cuesta} el jugo? / ¿Cuánto cuesta el zumo? | How much does the juice cost? / How much is the juice? | price | cuestan, cuánto | One thing: cuesta.
muchpl | ¿Cuánto {cuestan} las manzanas? | How much do the apples cost? / How much are the apples? | price | cuesta, cuentas | Several things: cuestan.
bill | La {cuenta}, por favor. | The bill, please. / The check, please. | price | cuánto, leche |
cold | Quiero un {agua} fría, por favor. / Quiero agua fría, por favor. | I want a cold water, please. / I want cold water, please. / I want some cold water, please. | order | leche, té | Agua is feminine, so the adjective is “fría”.
nomore | No, {gracias}. ¿Cuánto cuesta? / No, gracias. ¿Cuánto es? | No, thank you. How much does it cost? / No, thanks. How much is it? / No, thank you. How much is it? / No, thanks. How much does it cost? | price | favor, cuenta | `,
  items: {
    ordT: te('Three ways to order', ['You already know *quiero*. In a café it is fine with *por favor*, and *quisiera* or *me gustaría* sound softer.', 'Often you need no verb at all: *Un café, por favor*.'], 'Un café, por favor. = A coffee, please.\nQuisiera un té. = I would like a tea.\nMe gustaría un agua. = I would like a water.'),
    cuT: te('Asking the price', ['*Cuesta* goes with one thing and *cuestan* with several. The verb follows the thing that costs.', 'You will also hear *¿Cuánto es?* for the total.'], '¿Cuánto cuesta el café? = How much is the coffee?\n¿Cuánto cuestan los libros? = How much are the books?'),
    imgs: mt(25, 'order', 'cafe=el café; te=el té; agua=el agua; leche=la leche; pan=el pan', { img: true, prompt: 'Match each picture with its name.' }),
    mw: ch(105, 'order', 'reading', 'The waiter asks “¿Algo más?” You are finished. What do you say?', 'No, gracias. La cuenta, por favor.* / Sí, no quiero. / Buenos días.', { lang: 'es' }),
    order1: ch(39, 'withwithout', 'listening', 'What does the customer want?', 'coffee with milk, no sugar* / coffee with sugar, no milk / tea with milk', { stim: hear('Buenos días. Un café con leche y sin azúcar, por favor.') }),
    changed: ch(40, 'order', 'listening', 'The customer changes the order. What does she get?', 'A tea with milk* / A coffee with milk / A tea without milk', { stim: talk('Camarero: Buenos días. ¿Qué desea?\nClienta: Un café con leche. Ah, no, perdón. Quisiera un té.\nCamarero: ¿Con leche?\nClienta: Sí, con leche, por favor.', true) }),
    art: gp(74, 'order', 'Quisiera {un: una} café y {una: un} manzana.', { prompt: 'Choose un or una.', tag: 'gender' }),
    dlg: gp(106, 'order', 'Camarero: Buenos días. ¿Qué desea? — Tú: Un café {con: en, de} leche, por favor. — Camarero: ¿Algo {más: menos, muy}? — Tú: No, gracias. ¿Cuánto {cuesta: cuestan, cuenta}?', { prompt: 'Complete the conversation.' }),
    spd: sp(53, 'order', 'Answer the waiter aloud. Order a coffee with milk.', 'Un café con leche, por favor. / Quisiera un café con leche, por favor. / Quiero un café con leche, por favor. / Quisiera un café con leche. / Me gustaría un café con leche, por favor.', { stim: talk('Camarero: Buenos días. ¿Qué desea?') }),
    menu: ch(97, 'price', 'reading', 'You have six euros. What can you buy?', 'a tea and bread with cheese* / two coffees and a juice / bread with cheese and a juice', { stim: read('CAFÉ SOL — Café: 3 €. Té: 2 €. Agua: 1 €. Jugo: 4 €. Pan con queso: 4 €.'), why: 'Té (2) + pan con queso (4) = 6.' }),
    cost: ch(94, 'price', 'reading', '¿Cuánto cuesta el jugo?', 'cuatro euros* / tres euros / dos euros', { stim: read('CAFÉ SOL — Café: 3 €. Té: 2 €. Agua: 1 €. Jugo: 4 €. Pan con queso: 4 €.'), lang: 'es' }),
    role: dl(110, 'order', 'Order in Spanish.', 'You are at Café Sol. Get a drink the way you like it and pay.', {
      a: { npc: { who: 'Camarero', es: 'Buenos días. ¿Qué desea?', en: 'Good morning. What would you like?' }, ask: { goal: 'Order a drink.', need: [['café', 'té', 'agua', 'jugo', 'zumo', 'leche', 'cerveza', 'vino', 'chocolate']], sample: 'Quisiera un café, por favor.', next: 'b' } },
      b: { npc: { who: 'Camarero', es: 'Muy bien. ¿Con leche o con azúcar?', en: 'Very good. With milk or with sugar?' }, ask: { goal: 'Say how you want it, with or without.', need: [['con', 'sin', 'no', 'nada']], sample: 'Con leche y sin azúcar.', next: 'c' } },
      c: { npc: { who: 'Camarero', es: '¿Algo más?', en: 'Anything else?' }, ask: { goal: 'Order something to eat, or say no thanks.', need: [['no', 'pan', 'queso', 'manzana', 'sí', 'quiero', 'quisiera', 'gracias']], sample: 'No, gracias.', next: 'd' } },
      d: { npc: { who: 'Camarero', es: 'Aquí tiene.', en: 'Here you are.' }, ask: { goal: 'Ask how much it is.', need: [['cuánto', 'la cuenta']], sample: '¿Cuánto cuesta?', next: 'e' } },
      e: { npc: { who: 'Camarero', es: 'Son cinco euros. ¡Gracias!', en: 'That’s five euros. Thank you!' }, end: 'You ordered a drink your way and asked the price.' } }),
    sync: ch(17, 'order', 'vocab', 'Which phrase means the same as “Quisiera un té”, just as politely?', 'Me gustaría un té.* / No quiero té. / Tengo un té.', { lang: 'es', stim: es('Quisiera un té.') }),
    agr: gp(76, 'order', 'Quiero el agua {fría: frío} y el té {caliente: calientes}.', { prompt: 'Match the adjectives.', tag: 'gender', why: 'Agua is feminine even with “el”: el agua fría.' }),
  },
  guide: [
    { h: 'Ordering', p: ['Name the thing and add *por favor*. To sound softer, start with *quisiera* or *me gustaría*.'], examples: [{ es: 'Un café con leche, por favor.', en: 'A coffee with milk, please.' }, { es: 'Quisiera un té sin azúcar.', en: 'I would like a tea without sugar.' }] },
    { h: 'What the waiter says', table: [['Spanish', 'Meaning'], ['¿Qué desea?', 'What would you like?'], ['¿Algo más?', 'Anything else?'], ['Aquí tiene.', 'Here you are.'], ['Son cinco euros.', 'That’s five euros.']] },
    { h: 'Con and sin', p: ['Both go straight before the noun: *con leche*, *sin gas*.'] },
    { h: 'Regional notes', p: ['Juice is *jugo* in Latin America and *zumo* in Spain. A waiter is *mesero* in Mexico, *camarero* in Spain and *mozo* in parts of South America. The app accepts jugo and zumo.'] },
  ],
  refs: [LT(4, 'z-PlstP09ek', '“Quiero” as a base for requests'), { src: 'Dreaming Spanish', loc: '00:03–02:10', url: 'https://www.youtube.com/watch?v=jDPGnj1DAg4', topic: 'Changing a coffee order with con / sin (auto-generated captions)' }, { src: 'SpanishPod101', loc: '00:18', url: 'https://www.youtube.com/watch?v=DEaoua7jTA4', topic: 'Café order at the end of a meal (auto-generated captions)' }, book('B', '79–82', 'Numbers used in prices')],
  media: [
    vid('learn', 'Order your coffee', 'of9bnpY81Og', 'How to Order Coffee in Spanish☕', '7 Minute Language School', 404, 'a1', 'en', 'Many ways to order a drink, each one repeated. You will hear quisiera un café con leche.', 'Order your favourite drink aloud.', ['Say your order again, now in a small size.']),
    vid('story', 'Coffee or dessert?', 'DEaoua7jTA4', 'Spanish Listening Practice - Ordering Lunch at a Restaurant in Mexico', 'SpanishPod101', 93, 'a1', 'es', 'One short dialogue in a restaurant, played twice.', 'Listen for one thing: what does the woman order at the end?', ['What did she want in it?']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'What would you like?', goal: 'Order a drink politely', min: 6, ex: 'ordT +café,té,agua,pan,quisiera imgs w:café.pic soft.tilesEn sync art cold.tilesEs soft.typeEs' },
    { key: 'with', type: 'lesson', title: 'With or without', goal: 'Say how you want it', min: 6, ex: '+leche,azúcar,con,sin milk.build sugar.gapPick order1 agr w:leche.def milk.typeEs sugar.sayEs' },
    { key: 'price', type: 'lesson', title: 'How much is it?', goal: 'Ask for and understand prices', min: 6, ex: 'cuT +cuesta,cuenta,algo_más much.tilesEs muchpl.gapPick cost menu mw much.hearTiles bill.typeEs' },
    { key: 'story', type: 'story', title: 'The picky customer', goal: 'Follow a changing order', min: 5, ex: 'changed dlg milk.dict nomore.typeEn', story: 'Camarero: Buenos días. ¿Qué desea? = Good morning. What would you like?\nMarta: Un café con leche. Ah, no, perdón. Quisiera un té. = A coffee with milk. Oh, no, sorry. I’d like a tea.\nCamarero: ¿Con leche? = With milk?\nMarta: Sí, con leche. ¿Hay pan? = Yes, with milk. Is there bread?\nCamarero: Hay pan con queso. = There is bread with cheese.\nMarta: Muy bien. Pero… sin queso, por favor. = Great. But… without cheese, please.\nCamarero: ¿Pan con queso, sin queso? = Bread with cheese, without cheese?\nMarta: ¡Sí! ¿Cuánto cuesta? = Yes! How much is it?' },
    { key: 'talk', type: 'talk', title: 'At Café Sol', goal: 'Order, change your mind and pay', min: 7, ex: 'bill.repeat spd role' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: café', goal: 'Handle a new order alone', min: 7, ex: 'changed soft.typeEs muchpl.typeEs menu sugar.dict art nomore.hearEn cold.typeEs w:pan.label' },
  ],
};

export const a1u2: UnitSrc = {
  id: 'a102', section: 'a1', title: 'What do you do?', es: 'Verbos en -ar', scenario: 'You tell a new friend about your work, your studies and your week.',
  goals: ['Talk about what you do regularly', 'Ask others what they do', 'Say when you do things'],
  concepts: `
arverbs | Regular -ar verbs | Drop -ar and add the ending that shows the person: -o, -as, -a, -amos, -an. | name, speak | hablo / habla
presentuse | What the present covers | “Trabajo” means both “I work” and “I am working”. Questions need no “do”. | arverbs |
days | Days and parts of the day | “El lunes” is on Monday and “los lunes” is every Monday. Days have small letters. | plural | el lunes / los lunes`,
  words: `
trabajar | to work | verb | | Trabajo en un hotel. = I work in a hotel. | | arverbs
estudiar | to study | verb | | Estudio español. = I study Spanish. | | arverbs
hablar | to speak / to talk | verb | | Hablamos mucho. = We talk a lot. | | arverbs
escuchar | to listen to | verb | | Escucho música. = I listen to music. | note: “To” is already included: escuchar música. | arverbs
caminar | to walk | verb | | Camino al trabajo. = I walk to work. | | arverbs
llegar | to arrive | verb | | Llegamos a las ocho. = We arrive at eight. | | arverbs
música | music | f | musica | La música es muy buena. = The music is very good. | | arverbs
lunes | Monday | m | | Trabajo los lunes. = I work on Mondays. | | days
sábado | Saturday | m | | El sábado no trabajo. = I’m not working on Saturday. | | days
mañana | morning / tomorrow | f | sol | Estudio por la mañana. = I study in the morning. | note: “La mañana” is the morning. “Mañana” alone is tomorrow. | days
siempre | always | adv | | Siempre camino al trabajo. = I always walk to work. | | presentuse`,
  sents: `
work | {Trabajo} en un hotel. | I work in a hotel. / I work at a hotel. / I am working in a hotel. | arverbs | Trabaja, Trabajas | -o means I.
study | ¿{Estudias} español? / ¿Estudia español? / ¿Estudia usted español? | Do you study Spanish? / Are you studying Spanish? | arverbs | Estudio, Estudiamos | -as means you. There is no word for “do”.
music | Ana {escucha} música por la mañana. / Ana escucha música en la mañana. / Por la mañana Ana escucha música. / En la mañana Ana escucha música. | Ana listens to music in the morning. | arverbs | escucho, escuchan | No extra word for “to”: escuchar already includes it.
wewalk | {Caminamos} al trabajo. | We walk to work. / We are walking to work. | arverbs | Camino, Caminan | a + el always becomes “al”.
theytalk | Luis y Marta {hablan} mucho. | Luis and Marta talk a lot. / Luis and Marta speak a lot. | arverbs | habla, hablamos |
monday | No trabajo {los} lunes. / Los lunes no trabajo. | I do not work on Mondays. / I don't work on Mondays. / I don't work Mondays. | days | el, en | “Los lunes” is every Monday. Spanish uses no “on”.
saturday | {El} sábado llega mi amigo. / Mi amigo llega el sábado. / El sábado mi amigo llega. / El sábado llega mi amiga. / Mi amiga llega el sábado. / El sábado mi amiga llega. | My friend arrives on Saturday. / On Saturday my friend arrives. / My friend is arriving on Saturday. | days | Los, En | One particular Saturday: el sábado.
always | Siempre {llego} a las ocho. / Llego siempre a las ocho. | I always arrive at eight. / I always arrive at 8. / I always arrive at eight o'clock. | presentuse | llega, llegas |`,
  items: {
    arT: te('One pattern, hundreds of verbs', ['Take the -ar off *trabajar* and add an ending. That ending replaces the word for I, you or we.', 'Most Spanish verbs follow this pattern.'], 'Trabajo en casa. = I work at home.\n¿Trabajas aquí? = Do you work here?\nAna trabaja mucho. = Ana works a lot.', [['Person', 'Ending', 'trabajar'], ['yo', '-o', 'trabajo'], ['tú', '-as', 'trabajas'], ['él, ella, usted', '-a', 'trabaja'], ['nosotros', '-amos', 'trabajamos'], ['ellos, ustedes', '-an', 'trabajan']]),
    dayT: te('On Monday, on Mondays', ['Days take an article and no word for “on”. *El lunes* is this Monday. *Los lunes* is every Monday.', 'Days ending in -s do not change. Only the article does.'], 'El lunes trabajo. = On Monday I’m working.\nLos lunes trabajo. = On Mondays I work.', [['', '', ''], ['lunes', 'martes', 'miércoles'], ['jueves', 'viernes', 'sábado'], ['domingo', '', '']]),
    useT: te('One present, two meanings', ['*Estudio* can mean “I study” or “I am studying”. The situation decides.', 'With a time word, it can even point to the near future: *Mañana trabajo*.'], 'Hoy trabajo en casa. = Today I’m working at home.\nMañana trabajo. = I’m working tomorrow.'),
    j1: ty(71, 'arverbs', 'grammar', 'hablar → nosotros', 'hablamos', { strict: true, tag: 'verb-person' }),
    j2: ty(71, 'arverbs', 'grammar', 'llegar → tú', 'llegas', { strict: true, tag: 'verb-person' }),
    j3: ty(83, 'arverbs', 'grammar', 'You have never seen “cocinar” (to cook). How do you say “she cooks”?', 'cocina / ella cocina', { hint: 'Take off -ar and add the ending for ella.', tag: 'verb-person' }),
    acc: ch(38, 'arverbs', 'listening', 'Who is it about? Listen to the end of the verb.', 'he or she: habló / I: hablo*', { stim: hear('hablo'), tag: 'accent', fixed: true, diff: 4, why: 'In “hablo” the beat is on HA. “Habló”, with the beat at the end, means he or she spoke. You will learn that past form later.' }),
    who: ch(98, 'arverbs', 'reading', '“Trabajan en Lima.” Who could this be about?', 'Luis y Marta* / Luis / nosotros', { why: '-an is for “they” or “you all”.' }),
    q: ch(82, 'presentuse', 'grammar', 'Which one asks a friend “Do you work here?”', '¿Trabajas aquí?* / ¿Haces trabajar aquí? # Spanish has no word for “do” here. / ¿Trabajo aquí? # That asks about “I”.', { lang: 'es' }),
    ten: ch(72, 'presentuse', 'grammar', 'It is Friday. You say: “Mañana trabajo.” When do you work?', 'on Saturday* / right now / every morning', { tag: 'tense', why: 'The present with a future time word can describe a plan.' }),
    para: gp(69, 'arverbs', 'Me llamo Pablo y {trabajo: trabaja, trabajan} en una casa grande. Por la mañana {escucho: escuchas, escucha} música. Los sábados mi amigo Luis y yo {caminamos: caminan, camino} por la ciudad.', { prompt: 'Complete the paragraph.', tag: 'verb-person' }),
    next: ch(101, 'days', 'reading', 'What probably comes next?', 'El sábado no trabaja: escucha música en casa.* / El café cuesta tres euros. / Me llamo Marta.', { stim: read('Marta trabaja mucho los lunes, los martes y los miércoles. Está cansada.'), lang: 'es' }),
    fin: ty(88, 'arverbs', 'writing', 'Finish the sentence with a verb: “Los lunes Ana ___ en un hotel.” She works there. Type the full sentence.', 'Los lunes Ana trabaja en un hotel. / Ana trabaja en un hotel los lunes.'),
    sum: ch(96, 'days', 'reading', 'What is the main idea?', 'Diego’s weekdays and weekends are different* / Diego hates music / Diego has a new job', { stim: read('De lunes a viernes Diego trabaja en un hotel. Llega a las ocho y habla con muchas personas. Los sábados no trabaja. Camina, escucha música y habla con amigos.') }),
    resp: wr(120, 'days', 'Answer in Spanish: ¿Qué hace Diego los sábados?', 4, ['I used “los sábados”', 'My verbs end in -a, because it is about Diego', 'My answer matches the text'], 'Los sábados Diego camina, escucha música y habla con amigos.', { stim: read('De lunes a viernes Diego trabaja en un hotel. Llega a las ocho y habla con muchas personas. Los sábados no trabaja. Camina, escucha música y habla con amigos.') }),
    chat: dl(112, 'arverbs', 'Chat with Pablo. Hints are there if you need them.', 'Pablo wants to know about your week.', {
      a: { npc: { who: 'Pablo', es: '¡Hola! ¿Trabajas o estudias?', en: 'Hi! Do you work or study?' }, ask: { goal: 'Say whether you work or study.', need: [['trabajo', 'estudio', 'estudiante']], sample: 'Trabajo en un hotel.', next: 'b' } },
      b: { npc: { who: 'Pablo', es: 'Ah, muy bien. ¿Y los sábados?', en: 'Ah, great. And on Saturdays?' }, ask: { goal: 'Say something you do or do not do on Saturdays.', need: [['camino', 'escucho', 'hablo', 'trabajo', 'estudio', 'descanso', 'cocino', 'compro', 'visito', 'bailo', 'leo', 'como', 'voy', 'juego', 'veo', 'salgo', 'duermo', 'estoy', 'me gusta']], sample: 'Los sábados escucho música y no trabajo.', next: 'c' } },
      c: { npc: { who: 'Pablo', es: '¿Hablas español en casa?', en: 'Do you speak Spanish at home?' }, ask: { goal: 'Answer with “hablo”.', need: [['hablo']], sample: 'No, en casa hablo inglés.', next: 'd' } },
      d: { npc: { who: 'Pablo', es: '¡Pues hablas muy bien! Hasta luego.', en: 'Well, you speak very well! See you.' }, end: 'You talked about your week using “I” forms.' } }),
  },
  guide: [
    { h: 'The -ar pattern', table: [['Person', 'Ending', 'hablar'], ['yo', '-o', 'hablo'], ['tú', '-as', 'hablas'], ['él, ella, usted', '-a', 'habla'], ['nosotros', '-amos', 'hablamos'], ['vosotros (Spain)', '-áis', 'habláis'], ['ellos, ustedes', '-an', 'hablan']], p: ['Remove -ar, add the ending. The beat stays on the stem except in *hablamos* and *habláis*.'] },
    { h: 'What the present tense covers', p: ['Habits (*trabajo los lunes*), what is happening now (*hoy trabajo en casa*) and near plans (*mañana trabajo*). Questions keep the same words.'] },
    { h: 'Days', p: ['*El lunes* means on Monday. *Los lunes* means on Mondays. Days and months are written with small letters.'], warn: 'Do not say “en lunes”. The article does the job of “on”.' },
    { h: 'Al and del', p: ['*A + el* becomes *al*. *De + el* becomes *del*. These are the only two contractions in Spanish.'] },
  ],
  refs: [book('B', '99–116', 'Regular -ar verbs and uses of the present'), book('N', '19–28', 'Regular present tense and when it is used'), book('B', '62–78', 'Days and months')],
  media: [
    vid('all', 'What do you do for work?', 'DXIdTJ4tzzA', 'Learn how to talk about your job in Spanish', 'Butterfly Spanish', 571, 'a1', 'en', 'The verb trabajar and the questions people ask about jobs.', 'Say “I work” and “you work”.', ['Say where you work with “trabajo en”.']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'I work, you work', goal: 'Use -o and -as', min: 6, ex: 'arT +trabajar,estudiar,hablar work.gapPick study.tilesEs w:trabajar.mean j2 q work.typeEs study.typeEn' },
    { key: 'all', type: 'think', title: 'Everyone else', goal: 'Extend the pattern to he, we and they', min: 6, ex: '+escuchar,caminar,llegar,música who music.gapPick j1 wewalk.tilesEs j3 theytalk.typeEs acc' },
    { key: 'days', type: 'lesson', title: 'My week', goal: 'Say when you do things', min: 6, ex: 'dayT +lunes,sábado,mañana,siempre monday.gapPick saturday.gapPick useT ten monday.typeEs always.wordOrder para' },
    { key: 'read', type: 'story', title: 'Diego’s week', goal: 'Read about someone’s routine', min: 6, ex: 'sum resp next fin', story: 'Diego: De lunes a viernes trabajo en un hotel. = From Monday to Friday I work in a hotel.\nCarmen: ¿Y llegas a las ocho? = And do you arrive at eight?\nDiego: Sí, siempre. Hablo con muchas personas. = Yes, always. I talk to lots of people.\nCarmen: ¿Trabajas los sábados? = Do you work on Saturdays?\nDiego: ¡No! Los sábados camino y escucho música. = No! On Saturdays I walk and listen to music.' },
    { key: 'ears', type: 'listen', title: 'Whose routine?', goal: 'Hear the verb ending', min: 5, ex: 'theytalk.hearMc music.hearGap wewalk.hearTiles always.dict saturday.heard study.repeat' },
    { key: 'talk', type: 'talk', title: 'Chat with Pablo', goal: 'Talk about your own week', min: 6, ex: 'work.sayEs always.read chat' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: -ar verbs', goal: 'Use the pattern with new verbs', min: 7, ex: 'j3 music.typeEs theytalk.dict monday.typeEs who para saturday.typeEn wewalk.typeEs always.hearTiles' },
  ],
};

export const a1u3: UnitSrc = {
  id: 'a103', section: 'a1', title: 'Family and home', es: 'Mi familia', scenario: 'You show someone a family photo and describe the people in it.',
  goals: ['Introduce your family', 'Say whose something is', 'Describe people'],
  concepts: `
family | Family words | Most come in pairs: hermano / hermana. The masculine plural covers a mixed group. | gender, tener | padres = parents
possess | mi, tu, su, nuestro | They match the thing owned, not the owner. Only nuestro changes for gender. | plural, subject | su: his / her / your / their; tu / tú
describe | Describing people | Ser + adjective for what someone is like. The adjective still matches. | agree, ser | ser guapo / estar guapo`,
  words: `
familia | family | f | familia | Mi familia es grande. = My family is big. | | family
madre | mother | f | mujer | Mi madre es médica. = My mother is a doctor. | note: “Mamá” is mum. | family
padre | father | m | hombre | Mi padre trabaja en casa. = My father works at home. | note: “Los padres” are parents. | family
hermana | sister | f | nina | Mi hermana estudia en Lima. = My sister studies in Lima. | | family
hermano | brother | m | nino | Tengo un hermano. = I have a brother. | note: “Hermanos” can mean brothers or brothers and sisters. | family
abuela | grandmother | f | abuela | Mi abuela tiene un gato. = My grandmother has a cat. | La madre de mi madre. | family
hijo | son | m | nino | Su hijo tiene dos años. = Their son is two. | note: “Los hijos” are the children in a family. | family
mi | my | adj | | Mis amigos son de Chile. = My friends are from Chile. | note: No accent. “Mí” with an accent means “me”. | possess
su | his / her / your (polite) / their | adj | | Su casa es pequeña. = His house is small. | | possess
nuestro | our | adj |  | Nuestra casa es blanca. = Our house is white. |  | possess | nuestra
simpático | nice / friendly | adj | | Tu hermano es muy simpático. = Your brother is very nice. | | describe
alto | tall | adj | | Mi padre es alto. = My father is tall. | | describe
cama | bed | f | cama | El gato está en mi cama. = The cat is on my bed. | | family`,
  sents: `
sis | Mi {hermana} es muy alta. | My sister is very tall. | family | hermano, hermanas | “Alta” shows that it is about a woman or girl.
bros | {Tengo} dos hermanos y una hermana. | I have two brothers and one sister. / I have two brothers and a sister. | family | Tiene, Soy |
par | {Mis} padres trabajan mucho. / Mis papás trabajan mucho. | My parents work a lot. / My parents work hard. | possess | Mi, Nuestro | One owner, but the thing is plural: mis padres.
our | {Nuestra} casa es pequeña. | Our house is small. | possess | Nuestro, Nuestras | It matches “casa”, not the owners.
his | {Su} abuela tiene un perro. | His grandmother has a dog. / Her grandmother has a dog. / Their grandmother has a dog. / Your grandmother has a dog. | possess | Sus, Suya |
nice | Tus hermanas son muy {simpáticas}. / Sus hermanas son muy simpáticas. | Your sisters are very nice. / Your sisters are very friendly. | describe | simpáticos, simpática | Hermanas is feminine plural.
of | Es la casa {de} mi hermano. | It is my brother's house. / It's my brother's house. | possess | a, su | Spanish has no ’s.
bed | El gato está en {tu} cama. / El gato está en su cama. | The cat is on your bed. / The cat is in your bed. | possess | tú, tus | “Tu” (your) has no accent.`,
  items: {
    famT: te('Family words come in pairs', ['Change -o to -a and you often have the other half: *hermano, hermana*; *hijo, hija*; *abuelo, abuela*.', 'A mixed group uses the masculine plural. *Mis hermanos* can be brothers and sisters. *Mis padres* are my parents.'], 'mi hermana = my sister\nmis hermanos = my brothers (and sisters)\nmis abuelos = my grandparents'),
    posT: te('Whose is it?', ['*Mi, tu, su* add -s when the thing is plural. *Nuestro* has four forms.', 'They match **the thing**, never the owner. A man and a woman both say *mi hermana*.'], 'mis padres = my parents\nsu casa = his, her, their house\nnuestra casa = our house', [['Owner', 'one thing', 'several'], ['yo', 'mi', 'mis'], ['tú', 'tu', 'tus'], ['él, ella, usted, ellos', 'su', 'sus'], ['nosotros', 'nuestro / nuestra', 'nuestros / nuestras']]),
    suT: te('Su has many owners', ['*Su casa* could be his, her, their or your (polite) house. Usually the situation makes it clear.', 'If not, use *de*: *la casa de ella*, *la casa de Luis*.'], 'Es su casa. = It’s his / her / their house.\nEs la casa de ella. = It’s her house.'),
    pairs: mt(22, 'family', 'madre=mother; padre=father; hermano=brother; hija=daughter; abuela=grandmother'),
    p1: gp(60, 'possess', '{Mis: Mi} hermanos y {mi: mis} madre están en casa.', { prompt: 'Use “my” in the right form.', tag: 'number' }),
    p2: ch(77, 'possess', 'grammar', 'Ana and Luis have a dog. ___ perro se llama Sol.', 'Su* / Sus # One dog, so singular. / Nuestro', { lang: 'es', tag: 'number' }),
    p3: ch(85, 'possess', 'grammar', 'Marta y yo tenemos dos gatas. ___ gatas son blancas.', 'Nuestras* / Nuestra / Nuestros', { lang: 'es', tag: 'gender', why: 'Gatas is feminine plural.' }),
    desc: ch(12, 'family', 'vocab', 'Who is this in a family?', 'abuela* / hermano / hijo', { stim: { image: 'abuela' }, lang: 'es' }),
    aa: ch(76, 'describe', 'grammar', 'Mi madre es ___ y mi padre también.', 'alta* / alto / altas', { lang: 'es', tag: 'gender' }),
    ph: ch(97, 'family', 'reading', 'Who has a dog?', 'the grandmother* / the brother / Sofía', { stim: read('Somos cinco en mi familia. Mis padres se llaman Carlos y Elena. Mi hermano Luis es alto y muy simpático. Mi abuela es de Colombia. Su perro se llama Coco y siempre está en mi cama.') }),
    ph2: ch(98, 'family', 'reading', 'Who are the five people?', 'two parents, two children and a grandmother* / two parents and three children / four adults and a dog', { stim: read('Somos cinco en mi familia. Mis padres se llaman Carlos y Elena. Mi hermano Luis es alto y muy simpático. Mi abuela es de Colombia. Su perro se llama Coco y siempre está en mi cama.') }),
    ph3: ch(99, 'possess', 'reading', 'In “Su perro se llama Coco”, whose dog is it?', 'the grandmother’s* / Luis’s / the parents’', { stim: read('Mi abuela es de Colombia. Su perro se llama Coco.') }),
    sum: wr(119, 'family', 'Summarise Sofía’s family in your own words, in two or three Spanish sentences.', 8, ['I used su or sus, because it is her family', 'I described at least one person', 'My adjectives match'], 'Su familia es grande. Su hermano es alto y simpático. Su abuela tiene un perro.', { stim: read('Somos cinco en mi familia. Mis padres se llaman Carlos y Elena. Mi hermano Luis es alto y muy simpático. Mi abuela es de Colombia. Su perro se llama Coco y siempre está en mi cama.') }),
    lis: ch(39, 'family', 'listening', 'How many sisters does he have?', 'one* / two / none', { stim: hear('Tengo dos hermanos y una hermana. Mi hermana se llama Marta y es muy simpática.') }),
    own: wr(122, 'describe', 'Describe your family, or a family you know. Then compare with the model and improve your text.', 12, ['mi / mis match the noun', 'Adjectives match each person', 'I used tener or ser correctly', 'I revised at least one thing'], 'Mi familia es pequeña. Tengo una hermana. Se llama Eva y es muy simpática. Mis padres trabajan mucho.'),
    say: sp(54, 'family', 'Describe one person in your family.', 'Mi hermana se llama Eva. Es alta y muy simpática.', { open: true, cues: ['Mi … se llama …', 'Es …', 'Tiene … años'] }),
  },
  guide: [
    { h: 'Possessives', table: [['Owner', 'one thing', 'several things'], ['yo', 'mi', 'mis'], ['tú', 'tu', 'tus'], ['él, ella, usted, ellos', 'su', 'sus'], ['nosotros', 'nuestro, nuestra', 'nuestros, nuestras'], ['vosotros (Spain)', 'vuestro, vuestra', 'vuestros, vuestras']], warn: 'tu = your, tú = you. mi = my, mí = me.' },
    { h: 'They match the thing, not the owner', p: ['*Nuestra casa* is feminine because *casa* is. It says nothing about who the owners are.'] },
    { h: 'No ’s in Spanish', p: ['*La casa de mi hermano* is my brother’s house. Say the thing, then *de*, then the owner.'] },
    { h: 'Describing people', p: ['*Ser* + adjective tells what someone is like. *Tener* also describes: *tiene veinte años*.'], examples: [{ es: 'Mi abuela es muy simpática.', en: 'My grandmother is very nice.' }] },
  ],
  refs: [book('B', '132–186', 'Possessive adjectives and descriptions'), book('N', '418–425', 'Short possessive forms'), book('B', '45–61', 'Possession with de')],
  media: [
    vid('whose', 'My, your, his and her', '133d_vPRdPE', 'Possessive adjectives in SPANISH', 'Como digo', 117, 'a1', 'en', 'Mi, tu, su and nuestro in two minutes.', 'Say “my mother” and “your brother”.', ['Name two things su can mean.']),
    vid('story', 'Who lives with him?', 'p3P_y3lDL_g', 'Spanish Listening Practice - Talking About Your Family in Mexican Spanish', 'SpanishPod101', 123, 'a1', 'es', 'A man describes his family before a visit. Some lines are above your level, so listen for the family words.', 'Read the question on the screen first: who lives with the man?', ['Which family members did you hear?']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'Who’s in the photo?', goal: 'Name family members', min: 6, ex: 'famT +madre,padre,hermana,hermano,abuela,hijo pairs desc bros.tilesEs w:abuela.def sis.gapPick w:hermana.one bros.typeEs' },
    { key: 'whose', type: 'lesson', title: 'My, your, our', goal: 'Say whose something is', min: 6, ex: 'posT +mi,su,nuestro,cama par.gapPick p1 our.tilesEs p3 bed.gapPick of.wordOrder par.typeEs' },
    { key: 'su', type: 'think', title: 'Whose is “su”?', goal: 'Read su from the situation', min: 5, ex: 'suT p2 his.gapPick ph3 of.typeEs our.typeEs' },
    { key: 'story', type: 'story', title: 'Sofía’s photo', goal: 'Understand a family description', min: 6, ex: '+familia ph ph2 lis sum', story: 'Pablo: ¿Es tu familia? = Is this your family?\nSofía: Sí. Somos cinco. Mis padres, mi hermano, mi abuela y yo. = Yes. There are five of us. My parents, my brother, my grandmother and me.\nPablo: Tu hermano es muy alto. = Your brother is very tall.\nSofía: Sí, y muy simpático. Mi abuela es de Colombia. = Yes, and very nice. My grandmother is from Colombia.\nPablo: ¿Y el perro? = And the dog?\nSofía: Es su perro. Se llama Coco. ¡Siempre está en mi cama! = It’s her dog. His name is Coco. He’s always on my bed!' },
    { key: 'talk', type: 'talk', title: 'Tell me about them', goal: 'Describe someone you know', min: 7, ex: '+simpático,alto aa nice.gapPick sis.read say own' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: family', goal: 'Describe a family alone', min: 7, ex: 'p3 bros.dict nice.typeEs his.typeEn our.typeEs lis p1 sis.typeEs bed.hearTiles of.typeEs' },
  ],
};

export const a1u4: UnitSrc = {
  id: 'a104', section: 'a1', title: 'Likes and dislikes', es: 'Me gusta', scenario: 'You find out what you and a friend both enjoy.',
  goals: ['Say what you like and do not like', 'Ask about other people’s tastes', 'Agree and disagree'],
  concepts: `
gustar | Me gusta, me gustan | Spanish says “it pleases me”. The thing liked is the subject, so it decides gusta or gustan. | plural, want | yo gusto
who | me, te, le, nos, les | The little word before gusta shows who feels it. “A Ana le gusta” names the person. | gustar | le / la
agreeing | también, tampoco | “A mí también” agrees with a like. “A mí tampoco” agrees with a dislike. | who | también / tampoco`,
  words: `
me gusta | I like (one thing) | phrase | | Me gusta el café. = I like coffee. | | gustar
me gustan | I like (several things) | phrase | | Me gustan los perros. = I like dogs. | | gustar
bailar | to dance | verb | bailar | Me gusta bailar. = I like dancing. | | gustar
leer | to read | verb | libro | A Luis le gusta leer. = Luis likes to read. | | gustar
viajar | to travel | verb | avion | Nos gusta viajar. = We like to travel. | | gustar
playa | beach | f | playa | ¿Te gusta la playa? = Do you like the beach? | | gustar
película | film / movie | f | pelicula | Me gustan las películas viejas. = I like old films. | | gustar
fútbol | football / soccer | m | futbol | No me gusta el fútbol. = I don’t like football. | | gustar
también | also / too | adv | | A mí también. = Me too. | | agreeing
tampoco | neither / not either | adv | | A mí tampoco. = Me neither. | | agreeing
mucho | a lot | adv | | Me gusta mucho. = I like it a lot. | | gustar`,
  sents: `
coffee | Me {gusta} el café. | I like coffee. | gustar | gustan, gusto | Coffee is one thing: gusta. Keep the article: el café.
dogs | Me {gustan} los perros. | I like dogs. | gustar | gusta, gustas | Dogs are several: gustan.
dance | ¿Te gusta {bailar}? / ¿Le gusta bailar? | Do you like to dance? / Do you like dancing? | gustar | bailas, bailo | Actions always take gusta and the -r form.
foot | No me gusta {el} fútbol. | I do not like football. / I don't like football. / I don't like soccer. / I do not like soccer. | gustar | un, los | “No” goes before the whole block: no me gusta.
anab | A Ana {le} gustan las películas. | Ana likes films. / Ana likes movies. | who | la, les | “A Ana” names her, and “le” is still needed.
we | {Nos} gusta mucho viajar. / Nos gusta viajar mucho. | We like to travel a lot. / We like travelling a lot. / We really like to travel. / We really like travelling. / We really like traveling. / We like traveling a lot. | who | Les, Me |
they | A mis padres les gusta {la} playa. / La playa les gusta a mis padres. | My parents like the beach. | who | el, una | 
metoo | A mí {también}. / Yo también. | Me too. / So do I. | agreeing | tampoco, siempre | After “me gusta”, say “a mí también”, not “yo también”.`,
  items: {
    gusT: te('It pleases me', ['English says “I like coffee”. Spanish turns it round: *Me gusta el café*, “coffee pleases me”.', 'So the verb follows the thing. One thing or an action: *gusta*. Several things: *gustan*.'], 'Me gusta el café. = I like coffee.\nMe gustan los perros. = I like dogs.\nMe gusta bailar. = I like dancing.'),
    whoT: te('Who likes it?', ['Swap *me* for another short word to change the person.', 'To name someone, add *a* + the person at the front, and keep the short word.'], '¿Te gusta? = Do you like it?\nA Luis le gusta leer. = Luis likes to read.', [['Who', 'Word', 'Example'], ['I', 'me', 'me gusta'], ['you', 'te', 'te gusta'], ['he, she, you (polite)', 'le', 'le gusta'], ['we', 'nos', 'nos gusta'], ['they, you all', 'les', 'les gusta']]),
    agrT: te('Me too, me neither', ['Answer a like with *A mí también*. Answer a dislike with *A mí tampoco*.', 'To disagree, use *A mí sí* or *A mí no*.'], 'Me gusta la playa. — A mí también. = I like the beach. Me too.\nNo me gusta el té. — A mí tampoco. = I don’t like tea. Me neither.'),
    sing: gp(60, 'gustar', 'Me {gusta: gustan} leer y me {gustan: gusta} las flores.', { prompt: 'gusta or gustan?', tag: 'number' }),
    trap: ch(84, 'gustar', 'grammar', 'How do you say “I like music”?', 'Me gusta la música.* / Yo gusto música. # “Gustar” does not work like “to like”. The music is the subject. / Me gusta música. # Keep the article.', { lang: 'es' }),
    list: ch(85, 'gustar', 'grammar', 'Me ___ bailar y viajar.', 'gusta* / gustan # Even with two actions, use gusta.', { lang: 'es', tag: 'number' }),
    le: ch(77, 'who', 'grammar', 'A mi hermana ___ gusta el fútbol.', 'le* / la / les', { lang: 'es', tag: 'pronoun' }),
    prep: gp(80, 'who', '{A: De, En} Marta le gusta leer.', { prompt: 'Which small word introduces the person?', tag: 'preposition' }),
    agr: ch(43, 'agreeing', 'listening', 'You also dislike it. Choose your reply.', 'A mí tampoco.* / A mí también. / A mí sí.', { stim: hear('No me gusta el fútbol.'), lang: 'es' }),
    agr2: ch(105, 'agreeing', 'reading', 'You like it as well. Choose your reply.', 'A mí también.* / A mí tampoco. / No, gracias.', { stim: es('Me gusta mucho viajar.'), lang: 'es' }),
    both: ch(40, 'agreeing', 'listening', 'What do they both like?', 'the beach* / football / old films', { stim: talk('Pablo: ¿Te gusta el fútbol, Carmen?\nCarmen: No, no me gusta. ¿Y a ti?\nPablo: Sí, mucho. ¿Y la playa?\nCarmen: ¡Sí! Me gusta mucho la playa.\nPablo: A mí también.', true) }),
    plan: ch(101, 'agreeing', 'reading', 'What would they probably do on Saturday?', 'go to the beach* / watch football / stay home and read', { stim: talk('Pablo: No me gusta leer. Me gusta caminar.\nCarmen: A mí también. ¡Y me gusta mucho la playa!\nPablo: ¡A mí también!') }),
    prof: ch(97, 'who', 'reading', 'Who likes dogs?', 'Elena* / Luis / both', { stim: read('Luis y Elena son hermanos, pero son muy diferentes. A Luis le gustan los gatos y le gusta leer. A Elena le gustan los perros y le gusta bailar. A los dos les gusta viajar.') }),
    prof2: ch(95, 'who', 'reading', 'True or false: they both like travelling.', 'True* / False', { stim: read('A Luis le gustan los gatos y le gusta leer. A Elena le gustan los perros y le gusta bailar. A los dos les gusta viajar.'), fixed: true, why: '“A los dos les gusta viajar.”' }),
    free: dl(113, 'gustar', 'Open chat: say whatever is true for you.', 'Carmen wants to find something you both like.', {
      a: { npc: { who: 'Carmen', es: 'Bueno, ¿qué te gusta?', en: 'So, what do you like?' }, ask: { goal: 'Name anything you like.', need: [['me gusta', 'me gustan', 'me encanta', 'me encantan']], sample: 'Me gusta la música y me gustan los perros.', next: 'b' } },
      b: { npc: { who: 'Carmen', es: '¡Qué interesante! ¿Y qué no te gusta?', en: 'How interesting! And what don’t you like?' }, ask: { goal: 'Name something you do not like.', need: [['no me gusta', 'no me gustan', 'odio']], sample: 'No me gusta el té.', next: 'c' } },
      c: { npc: { who: 'Carmen', es: 'A mí tampoco. ¿Te gusta viajar?', en: 'Me neither. Do you like travelling?' }, ask: { goal: 'Answer and add a detail or a question.', need: [['sí', 'no', 'mucho', 'me gusta']], sample: 'Sí, mucho. Quiero visitar Perú. ¿Y a ti?', next: 'd' } },
      d: { npc: { who: 'Carmen', es: '¡A mí me gusta mucho! Quiero visitar Chile.', en: 'I like it a lot! I want to visit Chile.' }, end: 'You compared tastes and kept the conversation going.' } }),
    say: sp(55, 'gustar', 'Say two things you like and one you do not.', 'Me gusta la playa y me gustan las películas, pero no me gusta el fútbol.', { open: true, cues: ['Me gusta…', 'Me gustan…', 'pero no me gusta…'] }),
    wri: wr(118, 'who', 'Write about your tastes and those of a friend or relative.', 14, ['gusta for one thing or an action, gustan for several', 'Article kept: el café, los perros', 'A + person + le for the other person'], 'Me gusta mucho la música, pero no me gusta bailar. A mi hermano le gustan las películas y a mí también.'),
    new1: gp(60, 'gustar', 'New words, same rule: Me {gusta: gustan} el chocolate, pero no me {gustan: gusta} los tomates.', { prompt: 'gusta or gustan?', tag: 'number' }),
  },
  guide: [
    { h: 'Turn the sentence round', p: ['In *Me gusta el café*, the coffee is doing the pleasing. That is why the verb looks at the thing and not at you.'], examples: [{ es: 'Me gusta el café.', en: 'I like coffee.' }, { es: 'Me gustan los cafés pequeños.', en: 'I like small cafés.' }] },
    { h: 'Who feels it', table: [['Who', 'Short word', 'With emphasis'], ['I', 'me', 'a mí me gusta'], ['you', 'te', 'a ti te gusta'], ['he, she, usted', 'le', 'a él / a ella le gusta'], ['we', 'nos', 'a nosotros nos gusta'], ['they, ustedes', 'les', 'a ellos les gusta']] },
    { h: 'Two habits to build', p: ['Keep the article: *Me gusta la música*. Keep the short word even when you name the person: *A Ana le gusta*.'], warn: '“Me gustas” said to a person usually means you are attracted to them.' },
    { h: 'Agreeing', table: [['They say', 'You agree', 'You disagree'], ['Me gusta.', 'A mí también.', 'A mí no.'], ['No me gusta.', 'A mí tampoco.', 'A mí sí.']] },
  ],
  refs: [book('B', '223–235', 'Gustar and indirect object pronouns'), book('N', '398–402', 'Gustar and similar verbs')],
  media: [
    vid('learn', 'Me gusta or me gustan?', 'InCegc1kal4', 'When to Use Me gusta vs Me gustan: \'I like\' in Spanish', 'Tell Me In Spanish', 549, 'a1', 'en', 'Explains when to use each one and why.', 'Say one thing and several things you like.', ['Write one sentence with gusta and one with gustan.']),
  ],
  nodes: [
    { key: 'learn', type: 'think', title: 'It pleases me', goal: 'Understand why Spanish says it backwards', min: 6, ex: 'gusT +me_gusta,me_gustan coffee.gapPick dogs.gapPick trap coffee.tilesEs sing dogs.typeEs' },
    { key: 'do', type: 'lesson', title: 'Things to do', goal: 'Say what you enjoy doing', min: 6, ex: '+bailar,leer,viajar,playa,película,fútbol,mucho w:bailar.pic dance.tilesEs list w:playa.picWord foot.tilesEn w:película.label foot.typeEs' },
    { key: 'who', type: 'lesson', title: 'Everyone’s tastes', goal: 'Talk about what others like', min: 6, ex: 'whoT le prep anab.gapPick we.tilesEs they.wordOrder prof prof2 anab.typeEs' },
    { key: 'agree', type: 'listen', title: 'Me too!', goal: 'Agree and disagree', min: 5, ex: 'agrT +también,tampoco agr agr2 both metoo.hearMc plan they.hearTiles we.dict' },
    { key: 'talk', type: 'talk', title: 'What do you like?', goal: 'Compare tastes with Carmen', min: 7, ex: 'dance.repeat dogs.sayEs free say wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: likes', goal: 'Talk about tastes freely', min: 7, ex: 'new1 they.typeEs agr anab.typeEn we.typeEs foot.dict list dance.typeEs both' },
  ],
};

export const a1u5: UnitSrc = {
  id: 'a105', section: 'a1', title: 'Your day', es: 'Tu día', scenario: 'You arrange to meet someone by comparing your days.',
  goals: ['Tell the time', 'Use -er and -ir verbs', 'Make a simple plan'],
  concepts: `
erir | -er and -ir verbs | Almost the same endings: -o, -es, -e, -en. Only “we” differs: -emos or -imos. | arverbs | comemos / vivimos
time | Telling the time | “Es la una”, but “son las dos”. “A las dos” means at two o’clock. | numbers, articles | es la / son las; son las / a las
plans | Voy a… | Voy, vas, va + a + -r verb says what you are going to do. | erir, want | voy a comer / voy comer`,
  words: `
comer | to eat | verb | pan | Como en casa. = I eat at home. | | erir
beber | to drink | verb | agua | Bebo mucha agua. = I drink a lot of water. | note: Many Latin Americans say “tomar”. | erir | tomar
vivir | to live | verb | casa | Vivo en Lima. = I live in Lima. | | erir
escribir | to write | verb | | Escribo a mi amiga. = I write to my friend. | | erir
hora | hour / time | f | reloj | ¿Qué hora es? = What time is it? | | time
reloj | clock / watch | m | reloj | El reloj está en la mesa. = The clock is on the table. | Un objeto que dice la hora. | time
media | half | adj | | Son las dos y media. = It’s half past two. | | time
noche | night / evening | f | luna | Por la noche leo. = In the evening I read. | | time
voy | I go / I am going | verb | | Voy al café. = I’m going to the café. | | plans
vamos | we go / let’s go | verb | | ¡Vamos a la playa! = Let’s go to the beach! | | plans
hoy | today | adv | | Hoy como con Ana. = Today I’m eating with Ana. | | time`,
  sents: `
live | {Vivo} en una ciudad pequeña. | I live in a small city. / I live in a small town. | erir | Vive, Vives |
eat | ¿A qué hora {comes}? / ¿A qué hora come? / ¿A qué hora come usted? | What time do you eat? / At what time do you eat? / When do you eat? | erir | como, comemos | “A qué hora” asks at what time.
drink | Luis {bebe} café por la mañana. / Luis toma café por la mañana. / Luis bebe café en la mañana. / Luis toma café en la mañana. / Por la mañana Luis bebe café. / Por la mañana Luis toma café. / En la mañana Luis toma café. | Luis drinks coffee in the morning. | erir | bebo, beben | 
write | Mis hermanas {escriben} mucho. | My sisters write a lot. | erir | escribe, escribimos | Both -er and -ir verbs use -en for “they”.
two | Son {las} dos y media. / Son las dos y treinta. | It is half past two. / It's half past two. / It is two thirty. / It's two thirty. / It is 2:30. / It's 2:30. | time | los, la | “Las” stands for “las horas”.
one | {Es} la una. | It is one o'clock. / It's one o'clock. / It is one. / It's one. | time | Son, Está | One hour, so singular.
at | Llego {a} las ocho. | I arrive at eight. / I arrive at 8. / I arrive at eight o'clock. / I get there at eight. | time | en, son | “A las ocho” is at eight. “Son las ocho” is it’s eight.
going | Hoy {voy} a comer con Ana. / Voy a comer con Ana hoy. | Today I am going to eat with Ana. / I am going to eat with Ana today. / Today I'm going to eat with Ana. / I'm going to eat with Ana today. | plans | va, vas | voy + a + -r verb.
lets | ¿{Vamos} a la playa el sábado? / ¿El sábado vamos a la playa? | Shall we go to the beach on Saturday? / Are we going to the beach on Saturday? / Do we go to the beach on Saturday? | plans | Voy, Van |`,
  items: {
    erT: te('Two more verb families', ['*Comer* and *vivir* share their endings, except in the “we” form.', 'The “I” form is always -o, just like *hablo*.'], 'Como a las dos. = I eat at two.\nVives en Lima. = You live in Lima.\nComemos y vivimos aquí. = We eat and live here.', [['Person', 'comer', 'vivir'], ['yo', 'como', 'vivo'], ['tú', 'comes', 'vives'], ['él, ella, usted', 'come', 'vive'], ['nosotros', 'comemos', 'vivimos'], ['ellos, ustedes', 'comen', 'viven']]),
    tmT: te('What time is it?', ['One o’clock is singular: *Es la una*. Every other hour is plural: *Son las dos*.', 'Add *y media* for half past and *y cuarto* for quarter past. For “at”, use *a las*.'], 'Son las tres y cuarto. = It’s quarter past three.\nComo a la una. = I eat at one.'),
    plT: te('Going to do something', ['*Voy a* + a verb in -r says what you are going to do. It works like English “going to”.', '*Vamos a…* can also mean “let’s”.'], 'Voy a leer. = I’m going to read.\n¿Vas a comer? = Are you going to eat?', [['Person', 'ir'], ['yo', 'voy'], ['tú', 'vas'], ['él, ella, usted', 'va'], ['nosotros', 'vamos'], ['ellos, ustedes', 'van']]),
    c1: ty(71, 'erir', 'grammar', 'vivir → nosotros', 'vivimos', { strict: true, tag: 'verb-person' }),
    c2: ty(71, 'erir', 'grammar', 'beber → nosotros', 'bebemos', { strict: true, tag: 'verb-person' }),
    c3: gp(65, 'erir', 'Ana com{e: a, es} pan y sus hermanos beb{en: an, e} leche.', { prompt: 'Complete the endings.', tag: 'verb-person' }),
    tmatch: mt(22, 'time', 'Es la una=1:00; Son las dos y media=2:30; Son las tres y cuarto=3:15; Son las diez=10:00; Son las doce y media=12:30', { prompt: 'Match each time.' }),
    tl: ch(39, 'time', 'listening', 'What time is it?', '7:30* / 6:30 / 7:15', { stim: hear('Son las siete y media.'), tag: 'listening' }),
    es1: gp(60, 'time', '{Es: Son} la una, y como {a: en, son} las dos.', { prompt: 'Complete the times.', tag: 'number' }),
    ten: ch(72, 'plans', 'grammar', 'Tomorrow’s plan: “Mañana ___ en casa.”', 'voy a comer* / voy comer # The “a” is missing. / voy a como # Keep the -r form.', { lang: 'es', tag: 'tense' }),
    ten2: ch(72, 'plans', 'grammar', 'Which sentence is a plan, not a habit?', 'Vamos a viajar el sábado.* / Viajamos los sábados. / Me gusta viajar.', { lang: 'es', tag: 'tense' }),
    al: gp(78, 'plans', 'Hoy voy {al: a la, en el} café con Marta.', { prompt: 'a + el = ?', tag: 'preposition' }),
    day: ch(97, 'time', 'reading', 'When does Carmen eat?', 'at two* / at eight / at half past nine', { stim: read('Carmen vive en Madrid. Llega al trabajo a las ocho y come a las dos con sus amigas. Por la tarde estudia inglés. Por la noche lee o escribe. Hoy va a comer en un café nuevo.') }),
    day2: ch(98, 'plans', 'reading', 'What is different about today?', 'She is eating somewhere new* / She is not working / She is studying Spanish', { stim: read('Carmen llega al trabajo a las ocho y come a las dos con sus amigas. Por la noche lee o escribe. Hoy va a comer en un café nuevo.') }),
    dayS: ty(102, 'time', 'reading', 'Complete with one word from the text: “Carmen come con sus ___.”', 'amigas', { stim: read('Carmen llega al trabajo a las ocho y come a las dos con sus amigas.') }),
    radio: ch(45, 'plans', 'listening', 'Listen to the radio host. When is the music?', 'On Saturday at nine* / On Friday at nine / On Saturday at ten', { stim: hear('Buenos días, son las ocho y media y esto es Radio Sol. Hoy es viernes. ¿Qué van a hacer el sábado? En la plaza hay música a las nueve. Mi hermana va a bailar y yo voy a escuchar. ¡Vamos todos! Y ahora, una canción.'), why: '“¿Qué van a hacer el sábado? Hay música a las nueve.”' }),
    radio2: ch(39, 'plans', 'listening', 'What is the host going to do there?', 'listen* / dance / work', { stim: hear('Mi hermana va a bailar y yo voy a escuchar.') }),
    meet: dl(114, 'plans', 'Reach your goal: agree on a day and a time.', 'Pablo wants to meet for food this weekend.', {
      a: { npc: { who: 'Pablo', es: '¿Vamos a comer el sábado?', en: 'Shall we go and eat on Saturday?' }, ask: { goal: 'Accept, or suggest another day.', need: [['sí', 'vamos', 'domingo', 'viernes', 'bien', 'sábado', 'claro']], sample: 'Sí, vamos.', next: 'b' } },
      b: { npc: { who: 'Pablo', es: '¡Qué bien! ¿A qué hora?', en: 'Great! What time?' }, ask: { goal: 'Suggest a time with “a las…”.', need: [['a las', 'a la', 'mediodía']], sample: 'A las dos y media.', next: 'c' } },
      c: { npc: { who: 'Pablo', es: 'Perfecto. ¿Dónde?', en: 'Perfect. Where?' }, ask: { goal: 'Name a place.', need: [['café', 'casa', 'hotel', 'plaza', 'playa', 'restaurante', 'ciudad', 'aquí', 'parque', 'centro', 'bar', 'cafetería', 'cine', 'mercado', 'museo', 'teatro', 'universidad']], sample: 'En el café de la plaza.', next: 'd' } },
      d: { npc: { who: 'Pablo', es: 'Muy bien. ¡Hasta pronto!', en: 'Great. See you soon!' }, end: 'You made a plan with a day, a time and a place.' } }),
    wri: wr(117, 'plans', 'Describe your normal day, then one plan for tomorrow.', 14, ['Times with “a las”', 'At least one -er or -ir verb', 'A plan with “voy a” + -r verb'], 'Llego al trabajo a las nueve y como a las dos. Por la noche leo. Mañana voy a comer con mi hermana.', { use: ['a las', 'como', 'voy a'] }),
    nv: ty(83, 'erir', 'grammar', 'New verb: “aprender” (to learn). How do you say “we learn”?', 'aprendemos / nosotros aprendemos', { tag: 'verb-person', hint: 'It is an -er verb.' }),
    q: ti(93, 'plans', 'Invite a friend to the beach.', '¿Vamos a la playa?', 'son hora', { hint: 'Start with “let’s go”.' }),
  },
  guide: [
    { h: '-er and -ir verbs', table: [['Person', 'comer', 'vivir'], ['yo', 'como', 'vivo'], ['tú', 'comes', 'vives'], ['él, ella, usted', 'come', 'vive'], ['nosotros', 'comemos', 'vivimos'], ['vosotros (Spain)', 'coméis', 'vivís'], ['ellos, ustedes', 'comen', 'viven']] },
    { h: 'Telling the time', p: ['*¿Qué hora es?* *Es la una.* *Son las cuatro y cuarto.* For minutes before the hour, many speakers say *son las cinco menos diez*. In much of Latin America you hear *faltan diez para las cinco*.'], warn: '“Son las ocho” is what time it is. “A las ocho” is when something happens.' },
    { h: 'Ir a: plans', table: [['Person', 'ir'], ['yo', 'voy'], ['tú', 'vas'], ['él, ella, usted', 'va'], ['nosotros', 'vamos'], ['vosotros (Spain)', 'vais'], ['ellos, ustedes', 'van']], p: ['*Ir* is irregular, but you need it every day. Add *a* and a verb in -r.'] },
    { h: 'Morning, afternoon, night', p: ['*Por la mañana, por la tarde, por la noche* say when in general. With a clock time, use *de*: *a las ocho de la mañana*. In much of Latin America you will also hear *en la mañana*.'] },
  ],
  refs: [book('B', '99–116', 'Regular -er and -ir verbs'), book('B', '79–98', 'Dates and telling time'), book('B', '132–155', 'Ir and the near future'), book('N', '19–35', 'Regular and irregular present'), book('N', '128–130', 'Other ways to express the future')],
  media: [
    vid('time', 'A busy day by the clock', 'v5FRs5qELKo', 'Telling Time in Spanish | Easy Spanish Conversations | Daily Routine', 'Spanish Playground', 80, 'a1', 'es', 'Two friends compare their day, hour by hour.', 'Listen for the times only.', ['What happens at nine o’clock?']),
    vid('plan', 'I’m going to…', 'OcHG41hKTvo', 'Talking About Your Holiday in Spanish', 'SpanishPod101', 538, 'a1', 'en', 'Takes “voy a” plus a verb apart, word by word.', 'Say one thing you are going to do tonight.', ['Say two more plans that start with “voy a”.']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'Eat, drink, live', goal: 'Use -er and -ir verbs', min: 6, ex: 'erT +comer,beber,vivir,escribir live.gapPick c3 drink.tilesEs c1 c2 write.gapPick live.typeEs' },
    { key: 'time', type: 'lesson', title: 'What time is it?', goal: 'Tell and ask the time', min: 6, ex: 'tmT +hora,media,reloj,noche tmatch one.gapPick two.tilesEs es1 at.gapPick eat.typeEs w:reloj.def' },
    { key: 'plan', type: 'think', title: 'Going to…', goal: 'Say what you are going to do', min: 6, ex: 'plT +voy,vamos,hoy going.gapPick ten al lets.tilesEs ten2 q going.typeEs' },
    { key: 'read', type: 'story', title: 'Carmen’s day', goal: 'Follow a daily routine', min: 6, ex: 'day dayS day2 drink.typeEn', story: 'Carmen: Vivo en Madrid y trabajo a las ocho. = I live in Madrid and work at eight.\nPablo: ¿A qué hora comes? = What time do you eat?\nCarmen: A las dos, con mis amigas. = At two, with my friends.\nPablo: ¿Y por la noche? = And in the evening?\nCarmen: Leo o escribo. ¡Pero hoy no! Hoy voy a comer en un café nuevo. = I read or write. But not today! Today I’m going to eat at a new café.' },
    { key: 'radio', type: 'listen', title: 'Radio Sol', goal: 'Catch the key facts in a longer recording', min: 6, ex: 'tl radio radio2 eat.hearTiles two.dict write.hearMc' },
    { key: 'talk', type: 'talk', title: 'Let’s meet', goal: 'Arrange a day, a time and a place', min: 7, ex: 'lets.sayEs eat.read meet wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: your day', goal: 'Talk about routines and plans', min: 7, ex: 'nv tl going.typeEs write.typeEs es1 lets.typeEn at.typeEs drink.dict ten live.hearTiles' },
  ],
};
