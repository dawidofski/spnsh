import { book, ch, dl, gp, hear, mt, read, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const a2u6: UnitSrc = {
  id: 'a206', section: 'a2', title: 'Yesterday', es: 'Ayer', scenario: 'It is Monday morning and everyone talks about the weekend.',
  goals: ['Say what you did yesterday', 'Ask others what they did', 'Hear the difference between hablo and habló'],
  concepts: `
pastar | The past of -ar verbs | For finished actions, -ar verbs take -é, -aste, -ó, -amos, -aron: trabajé, trabajaste, trabajó. | arverbs | hablo / hablé
pasteir | The past of -er and -ir verbs | These share one set: -í, -iste, -ió, -imos, -ieron: comí, viviste, salió. | pastar, erir | comió / comó
pasttime | Words for past time | Ayer, anoche, la semana pasada and hace dos días all point to a finished time. | pastar | hace dos días / dos días hace`,
  words: `
ayer | yesterday | adv | | Ayer trabajé mucho. = Yesterday I worked a lot. | | pasttime
anoche | last night | adv | | Anoche cené en casa. = Last night I had dinner at home. | | pasttime
pasado | last (week, year) | adj | | El año pasado viví en Lima. = Last year I lived in Lima. | note: La semana pasada, el mes pasado. | pasttime | pasada
hace | ago | prep | | Llegué hace dos días. = I arrived two days ago. | note: “Hace” comes before the time, not after it. | pasttime
fin de semana | weekend | m | | El fin de semana descansé. = At the weekend I rested. | | pasttime
terminar | to finish | verb | | ¿A qué hora terminaste? = What time did you finish? | | pastar | acabar
olvidar | to forget | verb | | Olvidé las llaves. = I forgot the keys. | note: Also “me olvidé de las llaves”. | pastar | olvidarse
romper | to break | verb | | Rompí un vaso. = I broke a glass. | | pasteir
aprender | to learn | verb | | Aprendí a nadar en el río. = I learned to swim in the river. | | pasteir
subir | to go up / to get on | verb | | Subimos a la montaña. = We went up the mountain. | | pasteir
concierto | concert | m | | El concierto terminó tarde. = The concert finished late. | | pasttime`,
  sents: `
work | Ayer {trabajé} en casa. / Trabajé en casa ayer. / Ayer trabajé desde casa. / Trabajé ayer en casa. / Trabajé desde casa ayer. | Yesterday I worked at home. / I worked at home yesterday. / Yesterday I worked from home. / I worked from home yesterday. | pastar | trabajo, trabajó | Yo: -é, with an accent.
dinner | Anoche {cenamos} con unos amigos. / Cenamos con unos amigos anoche. / Anoche cenamos con amigos. / Cenamos anoche con unos amigos. / Cenamos con amigos anoche. | Last night we had dinner with some friends. / We had dinner with some friends last night. / Last night we ate dinner with some friends. / Last night we had dinner with friends. / We had dinner with friends last night. / We ate dinner with some friends last night. | pastar | cenaron, cenar | For nosotros, -ar verbs look the same in present and past. “Anoche” tells you which it is.
call | ¿Quién {llamó} anoche? / Anoche, ¿quién llamó? | Who called last night? / Who phoned last night? / Who rang last night? | pastar | llamo, llamé | Llamo: I call. Llamó: he or she called.
eat | ¿Qué {comiste} ayer? / Ayer, ¿qué comiste? / ¿Qué comió ayer? / ¿Qué comieron ayer? | What did you eat yesterday? / What did you have to eat yesterday? | pasteir | comes, comaste | 
glass | Mi hijo {rompió} dos vasos. / Mi hijo ha roto dos vasos. | My son broke two glasses. / My son has broken two glasses. | pasteir | rompe, romper |
live | Vivimos en Chile el año {pasado}. / El año pasado vivimos en Chile. / Vivíamos en Chile el año pasado. / El año pasado vivíamos en Chile. | We lived in Chile last year. / Last year we lived in Chile. | pasttime | pasada, pasados | 
ago | Llegaron {hace} tres días. / Hace tres días que llegaron. / Hace tres días llegaron. / Ellos llegaron hace tres días. / Hace tres días ellos llegaron. | They arrived three days ago. / They came three days ago. / They got here three days ago. / You arrived three days ago. | pasttime | antes, después | Hace comes before the time.
forgot | {Olvidé} el pasaporte en el hotel. / Me olvidé el pasaporte en el hotel. / Dejé el pasaporte en el hotel. / Se me olvidó el pasaporte en el hotel. / Olvidé mi pasaporte en el hotel. / Me olvidé mi pasaporte en el hotel. / Dejé mi pasaporte en el hotel. / Se me olvidó mi pasaporte en el hotel. / Olvidé en el hotel el pasaporte. | I forgot my passport at the hotel. / I left my passport at the hotel. / I forgot the passport at the hotel. / I left the passport at the hotel. / I left my passport in the hotel. / I forgot my passport in the hotel. | pastar | Olvido, Olvidó | 
finish | ¿A qué hora {terminó} el concierto? / ¿A qué hora acabó el concierto? / ¿Cuándo terminó el concierto? / ¿El concierto a qué hora terminó? / ¿Cuándo acabó el concierto? | What time did the concert finish? / What time did the concert end? / When did the concert finish? / When did the concert end? / At what time did the concert end? / At what time did the concert finish? | pastar | termina, terminé | `,
  items: {
    aT: te('Finished', ['For something that is over, change the ending. *-ar* verbs take these.', 'The accent matters: *hablo* is I speak, *habló* is he or she spoke.'], 'Ayer hablé con Ana. = Yesterday I spoke to Ana.\n¿Compraste pan? = Did you buy bread?\nLlegó tarde. = She arrived late.', [['Person', 'trabajar', 'comer', 'vivir'], ['yo', 'trabajé', 'comí', 'viví'], ['tú', 'trabajaste', 'comiste', 'viviste'], ['él, ella, usted', 'trabajó', 'comió', 'vivió'], ['nosotros', 'trabajamos', 'comimos', 'vivimos'], ['ellos, ustedes', 'trabajaron', 'comieron', 'vivieron']]),
    a1: ch(33, 'pastar', 'listening', 'Which sentence do you hear?', 'Trabajó en un banco.* / Trabajo en un banco. / Trabajé en un banco.', { lang: 'es', stim: hear('Trabajó en un banco.'), why: 'The voice rises on the last syllable: trabajó.' }),
    a2: ty(71, 'pastar', 'grammar', 'comprar → yo, ayer', 'compré', { strict: true, tag: 'tense' }),
    a3: ty(71, 'pastar', 'grammar', 'hablar → ellos, ayer', 'hablaron / ellos hablaron', { strict: true, tag: 'tense' }),
    eT: te('One set for two', ['*-er* and *-ir* verbs share their endings. You learn one set and get two.', 'Verbs such as *cerrar*, *volver* and *perder* do not change their vowel in the past: *pierdo*, but *perdí*.'], 'Comí en el centro. = I ate in the centre.\n¿Saliste anoche? = Did you go out last night?\nPerdieron el tren. = They missed the train.'),
    e1: ty(71, 'pasteir', 'grammar', 'escribir → tú, ayer', 'escribiste', { strict: true, tag: 'tense' }),
    e2: gp(60, 'pasteir', 'Anoche Luis {salió: sale, salí} con Marta y {volvieron: vuelven, volver} muy tarde.', { prompt: 'Complete the story about last night.', tag: 'tense' }),
    e3: ch(76, 'pasteir', 'grammar', 'What do -er and -ir verbs share?', 'All their past endings* / Only the yo form / Nothing', { fixed: true }),
    tT: te('When was it?', ['These words put you in a finished time. *Hace* + time means “ago”.'], 'ayer por la mañana = yesterday morning\nel lunes pasado = last Monday\nla semana pasada = last week\nhace un mes = a month ago'),
    t1: mt(30, 'pasttime', 'ayer=yesterday; anoche=last night; la semana pasada=last week; el mes pasado=last month; hace dos años=two years ago; hoy=today; mañana=tomorrow; esta noche=tonight', { continuous: true, prompt: 'Match the time words.' }),
    t2: ch(84, 'pasttime', 'grammar', '“I called an hour ago.”', 'Llamé hace una hora.* / Llamé una hora hace. / Llamo hace una hora.', { lang: 'es', tag: 'word-order' }),
    l1: ch(39, 'pasteir', 'listening', 'What did Carmen do on Saturday?', 'She went up a mountain* / She worked / She stayed at home', { stim: hear('¿Mi fin de semana? El sábado subí a la montaña con mi hermano. El domingo descansé y le escribí a mi madre. ¿Y tú?') }),
    l2: ch(45, 'pastar', 'listening', 'Why is Diego tired?', 'He got home very late* / He worked all night / He ran in the park', { stim: hear('Buenos días, Diego. Buenos días. Tienes mucho sueño, ¿no? Sí, anoche cené con unos amigos. Hablamos, bailamos… Llegué a casa a las cuatro.') }),
    r1: ch(97, 'pastar', 'reading', 'Why did nobody open the door?', 'The party was the day before* / The music was too loud / Pablo had the wrong house', { stim: read('El domingo, Pablo compró flores y un pastel. Caminó hasta la casa de Ana y llamó a la puerta. Nadie contestó. Llamó a Ana por teléfono. “¡Pablo! La fiesta fue ayer”, contestó ella.') }),
    r2: ch(101, 'pastar', 'reading', 'What did Pablo do first?', 'He bought flowers and a cake.* / He called Ana. / He knocked on the door.', { stim: read('El domingo, Pablo compró flores y un pastel. Caminó hasta la casa de Ana y llamó a la puerta. Nadie contestó. Llamó a Ana por teléfono.') }),
    chat: dl(112, 'pastar', 'Talk about your weekend with a colleague.', 'It is Monday morning at the coffee machine.', {
      a: { npc: { who: 'Marta', es: '¡Buenos días! ¿Descansaste el fin de semana?', en: 'Good morning! Did you rest at the weekend?' }, ask: { goal: 'Say one thing you did, in the past.', need: [['descansé', 'trabajé', 'comí', 'salí', 'cené', 'compré', 'caminé', 'leí', 'cociné', 'limpié', 'visité', 'estudié', 'nadé', 'jugué', 'bailé', 'hablé', 'dormí', 'corrí', 'escribí', 'miré', 'vi', 'fui', 'hice', 'estuve', 'escuché', 'viajé', 'toqué', 'subí', 'descansamos', 'cenamos', 'comimos', 'salimos', 'aprendí', 'llamé', 'preparé', 'lavé', 'quedé', 'pasé', 'tomé', 'terminé', 'desayuné', 'fuimos', 'hicimos', 'vimos', 'compramos', 'trabajamos', 'caminamos', 'jugamos', 'bailamos']], sample: 'Sí, descansé y leí un libro.', next: 'b' } },
      b: { npc: { who: 'Marta', es: '¡Qué bien! Yo cené con mi familia.', en: 'How nice! I had dinner with my family.' }, ask: { goal: 'Ask her what they ate, or where.', need: [['qué', 'dónde'], ['comieron', 'comiste', 'cenaron', 'cenaste', 'prepararon', 'cocinaste', 'cocinaron', 'preparaste', 'comió', 'cenó', 'preparó', 'cocinó', 'hicieron', 'pidieron']], sample: '¿Qué comieron?', next: 'c' } },
      c: { npc: { who: 'Marta', es: 'En casa. Mi padre preparó pescado… y el gato se lo comió.', en: 'At home. My father made fish… and the cat ate it.' }, options: [{ es: '¿Y ustedes qué comieron?', ok: true, next: 'd' }, { es: '¿Y ustedes qué comen ayer?', ok: false, next: 'd' }] },
      d: { npc: { who: 'Marta', es: 'Pan con queso. ¡Pero hablamos mucho!', en: 'Bread and cheese. But we talked a lot!' }, end: 'You talked about the weekend in the past.' } }),
    wri: wr(117, 'pasttime', 'Write about what you did yesterday, from morning to night.', 24, ['Four different past forms', 'A time word such as “ayer” or “anoche”', 'One thing another person did'], 'Ayer me levanté a las siete y desayuné con mi hija. Trabajé hasta las cinco y después compré pan. Por la noche mi marido cocinó y cenamos juntos. Me acosté temprano.', { use: ['ayer'] }),
  },
  guide: [
    { h: 'Endings', table: [['Person', '-ar', '-er, -ir'], ['yo', '-é', '-í'], ['tú', '-aste', '-iste'], ['él, ella, usted', '-ó', '-ió'], ['nosotros', '-amos', '-imos'], ['ellos, ustedes', '-aron', '-ieron']] },
    { h: 'Same in present and past', p: ['*Trabajamos* and *vivimos* can be now or then. The time word decides: *ayer trabajamos*.', 'But *comemos* (now) and *comimos* (then) differ.'] },
    { h: 'Accents carry meaning', p: ['*Hablo, habló. Llego, llegó. Compro, compró.*'], warn: 'Say the last syllable loudly for yo and él.' },
    { h: 'Which past?', p: ['In Latin America this past also covers this morning: *hoy desayuné tarde*. In most of Spain people say *hoy he desayunado tarde*. You will meet that form later in A2.'] },
  ],
  refs: [book('B', '333–345', 'The preterite of regular verbs'), book('N', '71–76', 'Regular preterite')],
  media: [
    vid('er', 'The simple past', 'mbofi13BLUY', 'Spanish Preterite: Master The Simple Past Tense', 'BaseLang', 671, 'a2', 'en', 'When to use it and the regular endings. Irregular verbs at the end come in the next units.', 'Say “I worked” and “I ate”.', ['Which time words tell you to use this past?']),
  ],
  nodes: [
    { key: 'ar', type: 'lesson', title: 'Finished', goal: 'Say what you did, with -ar verbs', min: 6, ex: 'aT +ayer,anoche,terminar,olvidar work.gapPick a1 a2 dinner.gapPick a3 call.gapPick work.typeEs forgot.tilesEs' },
    { key: 'er', type: 'lesson', title: 'One set for two', goal: 'Use -er and -ir verbs', min: 6, ex: 'eT +romper,aprender,subir e3 eat.gapPick e1 glass.gapPick e2 eat.typeEs glass.tilesEs' },
    { key: 'when', type: 'lesson', title: 'When was it?', goal: 'Place it in time', min: 6, ex: 'tT +pasado,hace,fin_de_semana,concierto t1 ago.gapPick live.gapPick t2 finish.gapPick ago.typeEs' },
    { key: 'pablo', type: 'story', title: 'Flowers on Sunday', goal: 'Follow events in the past', min: 6, ex: 'r1 r2 dinner.typeEn call.typeEn', story: 'Ana: ¿Quién comió mi pastel? = Who ate my cake?\nLuis: Yo no. Yo llegué hace cinco minutos. = Not me. I arrived five minutes ago.\nAna: ¿Hablaste con Diego? = Did you talk to Diego?\nLuis: Sí. Dice que ayer cenó temprano y se acostó. = Yes. He says he had dinner early yesterday and went to bed.\nAna: Entonces… ¿y tú, abuela? = So… and you, Grandma?\nAbuela: Yo solo lo probé. = I only tasted it.\nAna: ¿Todo? = All of it?\nAbuela: Tres veces. = Three times.' },
    { key: 'hear', type: 'listen', title: 'Four in the morning', goal: 'Hear the past endings', min: 6, ex: 'l1 l2 call.hearTiles work.dict eat.hearPick finish.hearMc' },
    { key: 'talk', type: 'talk', title: 'By the coffee machine', goal: 'Talk about the weekend', min: 7, ex: 'eat.sayEs live.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: yesterday', goal: 'Say and ask what happened', min: 7, ex: 'e2 l2 work.typeEs dinner.typeEs eat.tilesEs a1 forgot.typeEs ago.typeEs finish.typeEs glass.hearTiles' },
  ],
};

export const a2u7: UnitSrc = {
  id: 'a207', section: 'a2', title: 'Where did you go?', es: '¿Adónde fuiste?', scenario: 'You show your holiday photos and answer questions.',
  goals: ['Say where you went and what you did', 'Use fui, hice and estuve', 'Describe how a trip was'],
  concepts: `
wentwas | fui, fuiste, fue | Ir and ser share one past: fui means I went or I was. The sentence shows which. | pasttime, plans | fui a / fui en
didmade | hice, hiciste, hizo | Hacer becomes hic-: hice, hiciste, hizo. The z keeps the sound in hizo. | wentwas, dosport | hizo / hació
stayed | estuve, estuviste, estuvo | Estar becomes estuv-: estuve en Lima. Use it for where you were for a finished time. | wentwas, estar | estuve / fui`,
  words: `
vacaciones | holiday / vacation | fpl |  | Fueron unas vacaciones cortas. = It was a short holiday. | note: Always plural in Spanish. | wentwas
campo | countryside / field | m | | Fuimos al campo. = We went to the countryside. | | wentwas
isla | island | f | | Estuvimos en una isla. = We were on an island. | | stayed
barco | boat / ship | m |  | Fuimos en barco. = We went by boat. |  | wentwas | bote
excursión | day trip | f | | Hicimos una excursión. = We went on a day trip. | | didmade
increíble | incredible | adj | | Fue increíble. = It was incredible. | | wentwas
nadie más | nobody else | phrase | | No fue nadie más. = Nobody else went. | | wentwas
quedarse | to stay | verb | | Me quedé en casa. = I stayed at home. | | stayed
divertido | fun | adj | | El viaje fue muy divertido. = The trip was a lot of fun. | | wentwas | divertida
sacar fotos | to take photos | phrase | | Saqué fotos del mar. = I took photos of the sea. | note: Also “tomar fotos” and, in Spain, “hacer fotos”. | didmade | tomar fotos / hacer fotos`,
  sents: `
where | ¿Adónde {fuiste} el fin de semana? / ¿Dónde fuiste el fin de semana? / ¿A dónde fuiste el fin de semana? / ¿Adónde fue el fin de semana? / ¿Adónde fuiste el fin de semana pasado? / ¿Adónde fueron el fin de semana? / El fin de semana, ¿adónde fuiste? / ¿Dónde fuiste el fin de semana pasado? | Where did you go at the weekend? / Where did you go on the weekend? / Where did you go last weekend? / Where did you go this weekend? / Where did you go over the weekend? | wentwas | vas, fui | 
went | {Fuimos} a la isla en barco. / Fuimos en barco a la isla. | We went to the island by boat. / We took a boat to the island. / We went by boat to the island. / We went to the island by ship. / We went to the island on a boat. | wentwas | Vamos, Fueron | Fuimos + a: we went.
was | El viaje {fue} muy largo. / El viaje estuvo muy largo. / Fue un viaje muy largo. | The trip was very long. / The journey was very long. / It was a very long trip. | wentwas | fui, hizo | A judgement on the whole trip: fue. In much of Latin America you also hear estuvo.
did | ¿Qué {hiciste} ayer? / Ayer, ¿qué hiciste? / ¿Qué hizo ayer? / ¿Qué hicieron ayer? | What did you do yesterday? | didmade | haciste, haces | 
nothing | No {hice} nada especial. / No hice nada en especial. / No he hecho nada especial. | I didn't do anything special. / I did nothing special. | didmade | hago, hací | 
weather | {Hizo} mucho calor. / Hacía mucho calor. | The weather was very hot. / It was very hot. | didmade | Fue, Estuvo | Weather with hacer: hace calor, hizo calor.
days | {Estuvimos} tres días en Lima. / Estuvimos en Lima tres días. / Pasamos tres días en Lima. / Nos quedamos tres días en Lima. / Estuvimos en Lima por tres días. / Estuvimos en Lima durante tres días. / Estuvimos por tres días en Lima. | We were in Lima for three days. / We were three days in Lima. / We spent three days in Lima. / We stayed in Lima for three days. / We stayed three days in Lima. / We were in Lima three days. | stayed | Fuimos, Estuvieron | Where you were: estar.
home | Me {quedé} en casa porque llovió. / Porque llovió me quedé en casa. / Me quedé en casa porque llovía. / Me quedé en casa porque estaba lloviendo. | I stayed at home because it rained. / I stayed home because it rained. / I stayed at home because it was raining. / I stayed home because it was raining. | stayed | quedo, quedó | 
fun | La fiesta {fue} muy divertida. / La fiesta estuvo muy divertida. | The party was a lot of fun. / The party was great fun. / The party was very fun. / The party was really fun. / The party was lots of fun. | wentwas | fui, hizo |`,
  items: {
    fT: te('Two verbs, one past', ['*Ir* and *ser* have the same past. After *fui* + *a* + place, it is “went”. With a description, it is “was”.', 'No accents here.'], 'Fui a la playa. = I went to the beach.\nFue un día increíble. = It was an incredible day.\n¿Fuiste con Ana? = Did you go with Ana?', [['Person', 'ir, ser', 'hacer', 'estar'], ['yo', 'fui', 'hice', 'estuve'], ['tú', 'fuiste', 'hiciste', 'estuviste'], ['él, ella, usted', 'fue', 'hizo', 'estuvo'], ['nosotros', 'fuimos', 'hicimos', 'estuvimos'], ['ellos, ustedes', 'fueron', 'hicieron', 'estuvieron']]),
    f1: ch(99, 'wentwas', 'reading', '“Mis abuelos fueron médicos.” What does it say?', 'They were doctors.* / They went to the doctor. / They are going to be doctors.', { why: 'No “a” and a job after it: this is ser.' }),
    f2: gp(60, 'wentwas', 'El sábado yo {fui: fue, fuimos} al cine. La película {fue: fui, estaba siendo} muy larga.', { prompt: 'Complete both gaps.', tag: 'verb-person' }),
    hT: te('Did and made', ['*Hacer* changes its middle: *hic-*. Write *hizo* with *z*, because *hico* would sound different.', 'The endings are *-e, -iste, -o* and carry no accents.'], 'Hice la maleta. = I packed my suitcase.\n¿Qué hicieron? = What did they do?\nHizo mucho viento. = It was very windy.'),
    h1: ch(77, 'didmade', 'grammar', 'Which form is right for “she did”?', 'hizo* / hico / hició', { lang: 'es', tag: 'spelling' }),
    h2: ty(71, 'didmade', 'grammar', 'hacer → ellos, ayer', 'hicieron / ellos hicieron', { strict: true, tag: 'tense' }),
    eT: te('Went or was in?', ['*Fui a Lima* tells about going. *Estuve en Lima* tells about being there.', 'English mixes them: “I was in Lima” and “I’ve been to Lima” are both *estuve en Lima*. In Spain, “I’ve been to Lima” is usually *he estado en Lima*.'], 'Fui a Perú en mayo. = I went to Peru in May.\nEstuve dos semanas en Perú. = I was in Peru for two weeks.\nMe quedé en un hotel. = I stayed in a hotel.'),
    e1: ch(84, 'stayed', 'grammar', 'Which sentence is right?', 'Ayer estuve en casa.* / Ayer fui en casa. / Ayer estuve a casa.', { lang: 'es', tag: 'preposition' }),
    e2: gp(63, 'stayed', 'En agosto {fuimos: estuvimos, hicimos} a la playa y {estuvimos: fuimos, hicimos} una semana en un hotel pequeño.', { mode: 'pick', prompt: 'Going, then being there.', tag: 'ser-estar' }),
    m1: mt(22, 'wentwas', 'campo=countryside; isla=island; barco=boat; montaña=mountain; playa=beach; excursión=day trip', { prompt: 'Match the holiday words.' }),
    l1: ch(39, 'wentwas', 'listening', 'How did they travel?', 'by train and boat* / by plane / by car', { stim: hear('¿Adónde fueron de vacaciones? Fuimos a una isla muy pequeña. Primero fuimos en tren y después en barco. ¡Fue un viaje muy largo!') }),
    l2: ch(45, 'didmade', 'listening', 'How was the holiday?', 'The weather was bad, but she had fun* / Everything was perfect / It was boring', { stim: hear('Bueno, hizo frío y llovió casi todos los días. No fuimos a la playa ni una vez. Pero estuve con mis hermanas, jugamos y cocinamos. ¡Fue muy divertido!') }),
    r1: ch(97, 'stayed', 'reading', 'Where did Luis really spend his holiday?', 'at home* / on an island / in the mountains', { stim: read('—¿Adónde fuiste, Luis? —A una isla increíble. —¿Y las fotos? —No saqué fotos. —¿Hizo sol? —Sí, mucho. —Luis, ayer te vio Ana. —¿Dónde? —En tu jardín, con un sombrero. —Bueno… mi jardín es mi isla.') }),
    r2: ch(98, 'wentwas', 'reading', 'Why does his colleague ask about photos?', 'They do not quite believe him* / They want to buy a camera / They were there too', { stim: read('—¿Adónde fuiste, Luis? —A una isla increíble. —¿Y las fotos? —No saqué fotos. —Luis, ayer te vio Ana. —¿Dónde? —En tu jardín.') }),
    chat: dl(114, 'wentwas', 'Tell Sofía about a trip. It can be real or invented.', 'You are back at work after a holiday.', {
      a: { npc: { who: 'Sofía', es: '¡Hola! ¿Adónde fuiste de vacaciones?', en: 'Hi! Where did you go on holiday?' }, ask: { goal: 'Say where you went, or that you stayed at home.', need: [['fui', 'fuimos', 'estuve', 'estuvimos', 'me quedé', 'viajé', 'nos quedamos', 'viajamos', 'visité', 'visitamos', 'pasé', 'pasamos', 'quedamos']], sample: 'Fui al campo con mi familia.', next: 'b' } },
      b: { npc: { who: 'Sofía', es: '¡Qué bien! ¿Y qué hiciste?', en: 'How nice! And what did you do?' }, ask: { goal: 'Say one thing you did.', need: [['hice', 'hicimos', 'nadé', 'nadamos', 'caminé', 'caminamos', 'leí', 'comí', 'comimos', 'descansé', 'descansamos', 'visité', 'visitamos', 'fui', 'fuimos', 'saqué', 'dormí', 'salí', 'salimos', 'cociné', 'corrí', 'jugué', 'jugamos', 'subí', 'subimos', 'vi', 'vimos', 'bailé', 'bailamos', 'compré', 'nada', 'sacamos', 'tomé', 'tomamos', 'estuve', 'estuvimos', 'conocí', 'conocimos', 'dormimos', 'leímos', 'cené', 'cenamos', 'cocinamos', 'pasé', 'aprendí']], sample: 'Hicimos una excursión y sacamos fotos.', next: 'c' } },
      c: { npc: { who: 'Sofía', es: '¿Y cómo estuvieron tus vacaciones?', en: 'And how was your holiday?' }, ask: { goal: 'Say how it was.', need: [['fue', 'muy', 'bien', 'mal', 'largo', 'corto', 'divertido', 'increíble', 'horrible', 'estuvo', 'fueron', 'estuvieron', 'largas', 'cortas', 'divertidas', 'increíbles', 'horribles', 'tranquilas', 'buenas', 'malas', 'aburridas', 'gustaron', 'genial']], sample: 'Fueron cortas, pero muy divertidas.', next: 'd' } },
      d: { npc: { who: 'Sofía', es: 'Yo me quedé aquí. ¡Llovió toda la semana!', en: 'I stayed here. It rained all week!' }, end: 'You told someone about a trip.' } }),
    wri: wr(117, 'stayed', 'Write about a trip, real or invented: where you went, how long you stayed, what you did and what it was like.', 26, ['“Fui” or “fuimos”', '“Estuve” or “estuvimos”', '“Hice” or “hicimos”', '“Fue” + a description'], 'En julio fuimos a Colombia. Estuvimos dos semanas en Bogotá con unos amigos. Hicimos excursiones, comimos muy bien y sacamos muchas fotos. Llovió un poco, pero el viaje fue increíble.', { use: ['fue'] }),
  },
  guide: [
    { h: 'Three verbs you need every day', table: [['Person', 'ir, ser', 'hacer', 'estar'], ['yo', 'fui', 'hice', 'estuve'], ['tú', 'fuiste', 'hiciste', 'estuviste'], ['él, ella, usted', 'fue', 'hizo', 'estuvo'], ['nosotros', 'fuimos', 'hicimos', 'estuvimos'], ['ellos, ustedes', 'fueron', 'hicieron', 'estuvieron']] },
    { h: 'Fui: went or was?', p: ['*Fui al médico* (I went to the doctor). *Fui médico* (I was a doctor).'], warn: 'None of these forms has an accent.' },
    { h: 'Weather then', p: ['*Hizo sol, hizo frío, llovió, nevó.*'] },
    { h: 'How was it?', p: ['*¿Cómo fue el viaje?* or, in much of Latin America, *¿Cómo estuvo el viaje?* Also useful: *Me gustó mucho* (I liked it a lot).'] },
  ],
  refs: [book('B', '333–360', 'Irregular preterite: ser, ir, hacer, estar'), book('N', '84–88', 'Irregular preterite stems')],
  media: [
    vid('go', 'Went or was?', 'f29kQThccEw', '\'Fui\' or \'Fui a\' | SER vs IR in the Preterite Tense Explained', 'Tell Me In Spanish', 444, 'a2', 'en', 'Fui means “I went” and “I was”. A tip to tell them apart.', 'Say “I went to the cinema”.', ['What small word usually follows when fui means “I went”?']),
    vid('do', 'What did you do on Saturday?', 'nDxh6_5cfH4', 'Talking About Your Weekend in Spanish', 'SpanishPod101', 512, 'a2', 'en', 'A short conversation with hacer, ver and ir in the past, then each sentence taken apart.', 'Say where you went last weekend.', ['Say what you did last Saturday in two sentences.']),
    vid('luis', 'Back from holiday', '3Nqc8RH-zWk', 'Regreso de las vacaciones - Level 4 - Spanish Conversation', 'Spanish Circles', 211, 'a2', 'es', 'Two friends tell each other about their holidays, played more than once.', 'Listen for where each person went.', ['What did they both do?']),
  ],
  nodes: [
    { key: 'go', type: 'lesson', title: 'Went and was', goal: 'Use fui, fuiste and fue', min: 6, ex: 'fT +vacaciones,campo,isla,barco where.gapPick f1 went.gapPick m1 was.gapPick f2 where.typeEs went.tilesEs' },
    { key: 'do', type: 'lesson', title: 'What did you do?', goal: 'Use hice and hizo', min: 6, ex: 'hT +excursión,sacar_fotos,increíble,divertido did.gapPick h1 weather.gapPick h2 nothing.gapPick did.tilesEs nothing.typeEs' },
    { key: 'be', type: 'think', title: 'Went or was there?', goal: 'Choose fui or estuve', min: 6, ex: 'eT +quedarse,nadie_más e1 days.gapPick e2 home.gapPick days.typeEs' },
    { key: 'luis', type: 'story', title: 'Luis’s island', goal: 'Read between the lines', min: 6, ex: 'r1 r2 was.typeEn home.typeEn', story: 'Emma: Mira, aquí estuvimos en la playa. = Look, here we were at the beach.\nDiego: ¡Qué bonito! ¿Y esta foto? = How nice! And this photo?\nEmma: Es el hotel. Fue muy barato. = It’s the hotel. It was very cheap.\nDiego: No veo el hotel. = I can’t see the hotel.\nEmma: Está detrás del camión de basura. = It is behind the rubbish truck.\nDiego: Ah. ¿Y qué hicieron por la noche? = Ah. And what did you do at night?\nEmma: Nada. Hubo mucho ruido. Pero aprendimos una palabra: “basura”. = Nothing. There was a lot of noise. But we learned a word: “rubbish”.' },
    { key: 'hear', type: 'listen', title: 'Rain on the beach', goal: 'Understand holiday stories', min: 6, ex: 'l1 l2 went.hearTiles weather.dict where.hearPick' },
    { key: 'talk', type: 'talk', title: 'Back at work', goal: 'Tell someone about a trip', min: 7, ex: 'did.sayEs fun.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: a trip', goal: 'Tell where you went and how it was', min: 7, ex: 'e2 l1 where.tilesEs went.typeEs did.typeEs h1 days.typeEs home.typeEs was.typeEs fun.hearTiles' },
  ],
};

export const a2u8: UnitSrc = {
  id: 'a208', section: 'a2', title: 'What happened?', es: '¿Qué pasó?', scenario: 'Your neighbour’s door is open and you try to find out what happened.',
  goals: ['Tell events in order', 'Use tuve, pude, dije, vino and more', 'React to a story'],
  concepts: `
oddstems | New stems, same endings | Many verbs change their stem and share the endings -e, -iste, -o, -imos, -ieron: tuve, pude, puse, supe, vine, quise. | didmade, stayed | tuve / tení
jstems | Stems with j | Decir, traer and verbs in -ducir have j and lose the i in -eron: dije, dijeron; traje, trajeron. | oddstems, saythat | dijeron / dijieron
inorder | Telling it in order | Primero, luego, después, entonces and al final carry the listener through a story. | reason, aday | después / después de`,
  words: `
pasar | to happen | verb |  | ¿Qué pasó aquí? = What happened here? |  | oddstems | ocurrir / suceder
luego | then / next | adv |  | Comí y luego dormí. = I ate and then I slept. |  | inorder | después / entonces
al final | in the end | phrase | | Al final no vino nadie. = In the end nobody came. | | inorder
de repente | suddenly | phrase |  | De repente se abrió la puerta. = Suddenly the door opened. |  | inorder | de pronto
policía | police / police officer | f | | Llamé a la policía. = I called the police. | note: La policía is the force. El policía is a male officer. | jstems
ladrón | thief / burglar | m | | El ladrón salió por la ventana. = The thief left through the window. | | jstems | ladrona
accidente | accident | m | | Hubo un accidente en la calle. = There was an accident in the street. | | oddstems
hubo | there was / there were | verb |  | Hubo una fiesta. = There was a party. | note: For events. Always singular. | oddstems | había
caerse | to fall | verb |  | El niño se cayó. = The boy fell. |  | inorder | caer
ayudar | to help | verb | | Un vecino me ayudó. = A neighbour helped me. | | inorder`,
  sents: `
happened | ¿Qué {pasó} anoche? / Anoche, ¿qué pasó? / ¿Qué ocurrió anoche? / ¿Qué sucedió anoche? | What happened last night? | oddstems | pasa, paso | Paso means “I pass”.
couldnt | No {pude} dormir. / No he podido dormir. / No podía dormir. / No logré dormir. | I couldn't sleep. / I could not sleep. / I wasn't able to sleep. | oddstems | podí, puedo | 
hadto | {Tuvimos} que esperar dos horas. / Tuvimos que esperar por dos horas. / Tuvimos que esperar durante dos horas. | We had to wait two hours. / We had to wait for two hours. | oddstems | Tenimos, Tuvieron | 
said | Ella {dijo} la verdad. / Ella ha dicho la verdad. / Dijo la verdad. | She told the truth. / She said the truth. / She has told the truth. | jstems | dició, digo | 
they | Los vecinos no {dijeron} nada. | The neighbours didn't say anything. / The neighbours said nothing. | jstems | dijieron, dicen | After j, the i disappears.
came | Primero {vino} la policía y luego llegó mi hermano. / Primero llegó la policía y luego vino mi hermano. / Primero vino la policía y después llegó mi hermano. / Primero llegó la policía y después llegó mi hermano. / Primero vino la policía y luego vino mi hermano. / Primero la policía vino y luego mi hermano llegó. / Primero vino la policía y luego mi hermano llegó. / La policía vino primero y luego llegó mi hermano. / Primero la policía llegó y luego mi hermano llegó. / Primero llegó la policía y luego llegó mi hermano. | First the police came and then my brother arrived. / First the police came, then my brother arrived. / First the police arrived and then my brother came. / First the police came and then my brother came. / The police came first and then my brother arrived. / First the police arrived and then my brother arrived. | inorder | venió, vine | 
keys | ¿Dónde {pusiste} las llaves? / ¿Dónde puso las llaves? / ¿Dónde dejaste las llaves? / ¿Dónde pusieron las llaves? / ¿Dónde has puesto las llaves? | Where did you put the keys? | oddstems | poniste, pones | 
cake | Emma {trajo} un pastel. / Emma trajo una torta. / Emma trajo una tarta. | Emma brought a cake. | jstems | traió, traje | 
end | Al {final} todo salió bien. / Al final todo fue bien. / Todo salió bien al final. / Al final, todo terminó bien. / Al final salió todo bien. / Al final todo estuvo bien. / Todo fue bien al final. / Todo terminó bien al final. | In the end everything went well. / Everything went well in the end. / In the end everything turned out well. / In the end everything was fine. / In the end, everything ended well. / In the end everything turned out fine. | inorder | finalmente, último | 
accident | {Hubo} un accidente cerca de mi casa. / Cerca de mi casa hubo un accidente. | There was an accident near my house. / There was an accident near my home. / There has been an accident near my house. | oddstems | Fue, Estuvo | Hay (there is) becomes hubo for an event.`,
  items: {
    oT: te('New stems', ['You know *hice* and *estuve*. This whole family uses the same endings and no accents.', 'Learn the *yo* form. The others follow.'], 'tener: tuve = I had\npoder: pude = I could, I managed to\nponer: puse = I put\nvenir: vine = I came\nquerer: quise = I wanted to, I tried to\nsaber: supe = I found out', [['Person', 'tener', 'venir'], ['yo', 'tuve', 'vine'], ['tú', 'tuviste', 'viniste'], ['él, ella, usted', 'tuvo', 'vino'], ['nosotros', 'tuvimos', 'vinimos'], ['ellos, ustedes', 'tuvieron', 'vinieron']]),
    o1: mt(28, 'oddstems', 'tuve=I had; pude=I managed to; puse=I put; vine=I came; quise=I tried to; supe=I found out', { prompt: 'Match the past forms.' }),
    o2: ty(71, 'oddstems', 'grammar', 'poder → yo, ayer', 'pude', { strict: true, tag: 'tense' }),
    o3: gp(60, 'oddstems', 'Marta {quiso: quise, quería ser} abrir la puerta, pero no {pudo: pude, podió}.', { prompt: 'Marta is outside her flat. Complete both gaps.', tag: 'verb-person' }),
    jT: te('The j group', ['*Decir* and *traer* take a *j*. In the *ellos* form, *-ieron* becomes *-eron*.'], 'Dije que no. = I said no.\n¿Qué te dijeron? = What did they tell you?\nTrajeron vino y queso. = They brought wine and cheese.', [['Person', 'decir', 'traer'], ['yo', 'dije', 'traje'], ['tú', 'dijiste', 'trajiste'], ['él, ella, usted', 'dijo', 'trajo'], ['nosotros', 'dijimos', 'trajimos'], ['ellos, ustedes', 'dijeron', 'trajeron']]),
    j1: ch(76, 'jstems', 'grammar', 'What is missing in “dijeron” and “trajeron”?', 'the i of -ieron* / an accent / the j', { fixed: true }),
    j2: ty(71, 'jstems', 'grammar', 'traer → ellos, ayer', 'trajeron / ellos trajeron', { strict: true, tag: 'tense' }),
    iT: te('First, then, in the end', ['These words hold a story together. Use one for each new step.'], 'Primero llamé. = First I called.\nLuego esperé. = Then I waited.\nDe repente se abrió la puerta. = Suddenly the door opened.\nAl final entré. = In the end I went in.'),
    i1: ch(101, 'inorder', 'reading', 'Which order makes a story?', 'Perdí la llave. Luego llamé a mi hermana. Al final ella me abrió.* / Al final ella me abrió. Luego perdí la llave. Primero llamé a mi hermana. / Primero ella me abrió. Al final perdí la llave. Luego llamé.', { lang: 'es' }),
    i2: gp(63, 'inorder', 'Vi una luz. {Entonces: Después de, Antes de} llamé a la policía. {Al final: Primero, De} no pasó nada: ¡fue el gato!', { mode: 'pick', prompt: 'Complete the story.' }),
    l1: ch(39, 'oddstems', 'listening', 'What did the thief take?', 'nothing* / the television / some money', { stim: hear('Vino un ladrón a casa de mi abuela. Entró por la ventana de la cocina, pero ella tiene un perro muy grande. El ladrón no pudo llevarse nada. Salió muy rápido.') }),
    l2: ch(45, 'inorder', 'listening', 'Why did Ana miss the film?', 'She had to wait for the bus* / She forgot the tickets / She fell in the street', { stim: hear('Ana, ¿por qué no viniste al cine? Lo siento. Salí de casa a las siete, pero no vino el autobús. Tuve que esperar una hora. Al final volví a casa.') }),
    r1: ch(97, 'inorder', 'reading', 'Who opened the neighbour’s door?', 'his daughter* / a thief / the police', { stim: read('Anoche vi la puerta del vecino abierta. Primero llamé: “¿Hola?” Nadie contestó. Luego tuve miedo y llamé a la policía. Vinieron dos policías y entraron. De repente salió una niña con un helado. “Papá está en el baño”, dijo. “Yo abrí la puerta. Hace calor.”') }),
    r2: tp(100, 'inorder', 'Tap the main word of the phrase that means “suddenly”.', 'De repente salió una niña con un helado.', 'repente'),
    chat: dl(114, 'inorder', 'Tell Carmen what happened to your front door.', 'You lost your key yesterday.', {
      a: { npc: { who: 'Carmen', es: '¿Qué te pasó ayer?', en: 'What happened to you yesterday?' }, ask: { goal: 'Say that you lost or forgot your key.', need: [['perdí', 'olvidé', 'olvidó', 'dejé', 'no encontré', 'no pude', 'perdió', 'perdieron', 'olvidaron', 'quedó', 'quedaron'], ['llave', 'llaves', 'entrar', 'abrir', 'puerta']], sample: 'Perdí la llave de mi casa.', next: 'b' } },
      b: { npc: { who: 'Carmen', es: '¡Ay, no! ¿Y qué hiciste?', en: 'Oh no! And what did you do?' }, ask: { goal: 'Say what you did next.', need: [['llamé', 'esperé', 'fui', 'busqué', 'entré', 'tuve', 'dormí', 'hice', 'pude', 'hablé', 'pedí', 'rompí', 'abrí', 'vine', 'volví', 'encontré', 'pregunté', 'quedé', 'toqué', 'llamamos', 'esperamos']], sample: 'Llamé a mi hermano y esperé en la calle.', next: 'c' } },
      c: { npc: { who: 'Carmen', es: '¿Y al final pudiste entrar?', en: 'And did you manage to get in in the end?' }, options: [{ es: 'Sí, mi hermano trajo otra llave.', ok: true, next: 'd' }, { es: 'Sí, mi hermano traió otra llave.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Carmen', es: '¡Menos mal!', en: 'Thank goodness!' }, end: 'You told a story from beginning to end.' } }, { voice: true }),
    wri: wr(118, 'inorder', 'Tell a short story about a day when something went wrong. What happened first, next and in the end?', 30, ['“Primero”, “luego” and “al final”', 'Two forms such as tuve, pude, vino or dije', 'How it ended'], 'El lunes salí tarde de casa. Primero perdí el autobús y tuve que ir a pie. Luego empezó a llover y no encontré el paraguas. Llegué a la oficina a las diez. Mi jefa no dijo nada, pero al final me trajo un café caliente.', { use: ['primero', 'al final'] }),
  },
  guide: [
    { h: 'Changed stems', table: [['Verb', 'yo', 'él, ella, usted', 'ellos, ustedes'], ['tener', 'tuve', 'tuvo', 'tuvieron'], ['estar', 'estuve', 'estuvo', 'estuvieron'], ['poder', 'pude', 'pudo', 'pudieron'], ['poner', 'puse', 'puso', 'pusieron'], ['saber', 'supe', 'supo', 'supieron'], ['venir', 'vine', 'vino', 'vinieron'], ['querer', 'quise', 'quiso', 'quisieron'], ['hacer', 'hice', 'hizo', 'hicieron'], ['decir', 'dije', 'dijo', 'dijeron'], ['traer', 'traje', 'trajo', 'trajeron']] },
    { h: 'Changed meanings', p: ['*Supe* is often “I found out”. *Conocí a Ana* is “I met Ana”. *No quise* can mean “I refused”. *No pude* is “I tried but failed”.'] },
    { h: 'Two short ones', p: ['*dar: di, diste, dio, dimos, dieron*. *ver: vi, viste, vio, vimos, vieron*.'], warn: 'Dio and vio have no accent.' },
    { h: 'Reacting', p: ['*¿En serio?* (Really?) *¡Qué horror!* (How awful!) *¡Menos mal!* (Thank goodness!) *¿Y qué pasó después?* (And what happened next?)'] },
  ],
  refs: [book('B', '333–360', 'Irregular preterite'), book('N', '84–91', 'Irregular stems in the preterite')],
  media: [
    vid('stem', 'New stems in the past', 'USKAjaG1XBc', '🔸Irregulares del pretérito indefinido🔸', 'Spanish with Sonia', 491, 'a2', 'es', 'Estar, tener, poder, poner, hacer and decir in the past, form by form.', 'Say “I had”, “I could” and “I said”.', ['Which of these verbs has a j?']),
    vid('order', 'The lost phone', 'WUgr-PycI48', 'Spanish Story Past Tense | El celular', 'Spanish Playground', 200, 'a2', 'es', 'A friend arrives late and explains why. Follow the story with luego and entonces.', 'Listen for the places in the story.', ['What happened to the phone in the end?']),
  ],
  nodes: [
    { key: 'stem', type: 'lesson', title: 'New stems', goal: 'Use tuve, pude, puse and vine', min: 6, ex: 'oT +pasar,accidente,hubo o1 happened.gapPick o2 couldnt.gapPick hadto.gapPick keys.gapPick o3 accident.gapPick couldnt.typeEs' },
    { key: 'j', type: 'think', title: 'They said nothing', goal: 'Use dije and traje', min: 6, ex: 'jT j1 +policía,ladrón said.gapPick they.gapPick j2 cake.gapPick they.tilesEs cake.typeEs' },
    { key: 'order', type: 'lesson', title: 'First, then, in the end', goal: 'Put a story in order', min: 6, ex: 'iT +luego,al_final,de_repente,caerse,ayudar i1 came.gapPick i2 end.gapPick came.tilesEs end.typeEs' },
    { key: 'door', type: 'story', title: 'The open door', goal: 'Solve a small mystery', min: 6, ex: 'r1 r2 hadto.typeEn accident.typeEn', story: 'Carmen: ¿Qué te pasó en el pie? = What happened to your foot?\nPablo: Me caí ayer. = I fell yesterday.\nCarmen: ¡Qué horror! ¿Dónde? = How awful! Where?\nPablo: En el gimnasio. = At the gym.\nCarmen: ¿Corriste mucho? = Did you run a lot?\nPablo: No, no pude entrar. Me caí en la puerta. = No, I couldn’t get in. I fell at the door.\nCarmen: Entonces no hiciste deporte. = So you didn’t do any sport.\nPablo: No, pero fui. ¡Eso es importante! = No, but I went. That’s what matters!' },
    { key: 'hear', type: 'listen', title: 'The thief and the dog', goal: 'Understand a story', min: 6, ex: 'l1 l2 said.hearTiles happened.dict cake.hearPick' },
    { key: 'talk', type: 'talk', title: 'Locked out', goal: 'Tell what happened', min: 8, ex: 'keys.sayEs accident.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: what happened', goal: 'Tell events in order', min: 7, ex: 'o3 l2 happened.typeEs couldnt.tilesEs hadto.typeEs j2 they.typeEs came.typeEs end.hearTiles keys.typeEs' },
  ],
};

export const a2u9: UnitSrc = {
  id: 'a209', section: 'a2', title: 'Spelling the past', es: 'Busqué, leyó, pidió', scenario: 'You write a diary page about a busy day.',
  goals: ['Write busqué, llegué and empecé', 'Use leyó and oyeron', 'Use pidió and durmió'],
  concepts: `
keepsound | Keep the sound before -é | Before e, c becomes qu, g becomes gu and z becomes c: busqué, llegué, empecé. Only in the yo form. | pastar | busqué / buscé
yforms | i becomes y | After a vowel, -ió and -ieron become -yó and -yeron: leyó, oyeron, cayó. Not after the silent u of -guir: siguió. | pasteir, ingform | leyó / leió
vowelpast | pidió, durmió | -ir verbs that change in the present have a small change in the él and ellos past: pidió, durmieron. | pasteir, eitoi | pidió / pedió`,
  words: `
empezar | to start / to begin | verb | | Empecé a las nueve. = I started at nine. | | keepsound | comenzar
llegar | to arrive | verb | | Llegué tarde. = I arrived late. | | keepsound
buscar | to look for | verb | | Busqué la llave. = I looked for the key. | | keepsound
oír | to hear | verb | | ¿Oyeron el ruido? = Did they hear the noise? | | yforms
creer | to believe / to think | verb | | No me creyó. = He didn’t believe me. | | yforms
construir | to build | verb | | Construyeron un puente. = They built a bridge. | | yforms
puente | bridge | m | | El puente es muy viejo. = The bridge is very old. | | yforms
preferir | to prefer | verb | | Prefirió el pescado. = She preferred the fish. | | vowelpast
morir | to die | verb | | Mi abuelo murió en mayo. = My grandfather died in May. | | vowelpast
repetir | to repeat | verb | | Repitió la pregunta. = He repeated the question. | | vowelpast
diario | diary | m | | Escribo en mi diario. = I write in my diary. | note: In some countries it also means newspaper. | keepsound`,
  sents: `
looked | {Busqué} mi celular por toda la casa. / Busqué el celular por toda la casa. / Busqué mi teléfono por toda la casa. / Busqué mi celular en toda la casa. / Busqué por toda la casa mi celular. / Por toda la casa busqué mi celular. / Busqué el teléfono por toda la casa. | I looked for my phone all over the house. / I looked all over the house for my phone. / I searched the whole house for my phone. / I looked for my phone everywhere in the house. / I searched for my phone all over the house. | keepsound | Buscé, Busco | “Buscé” would be read with an s- sound.
started | {Empecé} a estudiar español en enero. / En enero empecé a estudiar español. / Comencé a estudiar español en enero. / Empecé a aprender español en enero. / En enero comencé a estudiar español. / Empecé en enero a estudiar español. / Comencé a aprender español en enero. | I started studying Spanish in January. / I began studying Spanish in January. / I started to study Spanish in January. / I began to study Spanish in January. / In January I started studying Spanish. / I started learning Spanish in January. / In January I began studying Spanish. / In January I started to study Spanish. | keepsound | Empezé, Empezó | 
arrived | Yo {llegué} primero y ella llegó después. / Llegué primero y ella llegó después. / Yo llegué primero y ella después. / Yo llegué primero y ella llegó más tarde. / Yo llegué primero y ella llegó luego. / Yo llegué primero y ella más tarde. | I arrived first and she arrived later. / I arrived first and she arrived afterwards. / I got here first and she arrived later. / I arrived first and she came later. / I arrived first and she arrived after. | keepsound | llegé, llegó | Only the yo form needs gu.
read | Mi hija {leyó} el libro en un día. / Mi hija leyó el libro en un solo día. / En un día mi hija leyó el libro. | My daughter read the book in one day. / My daughter read the book in a day. | yforms | leió, leí |
heard | ¿{Oyeron} ese ruido? / ¿Ustedes oyeron ese ruido? / ¿Oyeron ustedes ese ruido? / ¿Escucharon ese ruido? / ¿Ustedes escucharon ese ruido? / ¿Han oído ese ruido? | Did you all hear that noise? / Did you hear that noise? / Did they hear that noise? | yforms | Oieron, Oigan | 
believe | Nadie me {creyó}. / No me creyó nadie. / Nadie me creía. / No me creía nadie. | Nobody believed me. | yforms | creió, creí | 
asked | Luis {pidió} sopa y yo pedí ensalada. / Luis pidió la sopa y yo pedí la ensalada. / Luis pidió una sopa y yo pedí una ensalada. / Luis pidió sopa y yo, ensalada. / Luis ordenó sopa y yo ordené ensalada. / Luis pidió sopa y yo pedí una ensalada. | Luis ordered soup and I ordered salad. / Luis ordered soup and I ordered a salad. / Luis asked for soup and I asked for salad. / Luis ordered the soup and I ordered the salad. / Luis asked for soup and I asked for a salad. / Luis ordered a soup and I ordered a salad. | vowelpast | pedió, pide | 
slept | Los niños {durmieron} en el tren. / En el tren durmieron los niños. / En el tren los niños durmieron. | The children slept on the train. | vowelpast | dormieron, duermen | 
bridge | {Construyeron} el puente en un año. / En un año construyeron el puente. / Ellos construyeron el puente en un año. | They built the bridge in a year. / They built the bridge in one year. / You built the bridge in a year. | yforms | Construieron, Construyen | `,
  items: {
    kT: te('The sound stays', ['The ending *-é* would change the sound of *c*, *g* and *z*. So the spelling changes and the sound does not.', 'This happens only with *yo*: *busqué*, but *buscaste, buscó*.'], 'buscar: busqué = I looked for\nllegar: llegué = I arrived\nempezar: empecé = I started\npagar: pagué = I paid\ntocar: toqué = I played, I touched'),
    k1: ch(76, 'keepsound', 'grammar', 'Why is it “busqué” and not “buscé”?', 'c before e would sound different* / buscar is irregular / to show that it is a question', { fixed: true }),
    k2: ty(71, 'keepsound', 'grammar', 'pagar → yo, ayer', 'pagué', { strict: true, tag: 'spelling' }),
    k3: ty(71, 'keepsound', 'grammar', 'jugar → yo, ayer', 'jugué', { strict: true, tag: 'spelling' }),
    yT: te('Between vowels', ['You know *leyendo*. The same thing happens in the *él* and *ellos* past.', 'With *leer, oír, creer* and *caer*, the other forms take an accent: *leí, leíste, leímos*. *Construir* has one only in *construí*: *construiste, construimos*.'], 'Leyó la carta. = She read the letter.\nSe cayeron. = They fell.\n¿Oíste eso? = Did you hear that?'),
    y1: ty(71, 'yforms', 'grammar', 'leer → ellos, ayer', 'leyeron / ellos leyeron', { strict: true, tag: 'spelling' }),
    y2: gp(60, 'yforms', 'Anoche yo {oí: oyó, oigo} un ruido, pero mi hermano no {oyó: oí, oió} nada.', { prompt: 'Oír, twice. Complete both gaps.', tag: 'verb-person' }),
    vT: te('A small change', ['*-ir* verbs such as *pedir, servir, repetir, preferir, dormir, morir* change only with *él* and *ellos*: *e* to *i*, *o* to *u*.', 'Regular *-ar* and *-er* verbs do not do this in the past: *cerró, volvió*. (*Pudo* and *quiso* belong to the group with new stems.)'], 'Yo pedí. Ella pidió. = I ordered. She ordered.\nDormí mal. Durmió mal. = I slept badly. He slept badly.', [['Person', 'pedir', 'dormir'], ['yo', 'pedí', 'dormí'], ['tú', 'pediste', 'dormiste'], ['él, ella, usted', 'pidió', 'durmió'], ['nosotros', 'pedimos', 'dormimos'], ['ellos, ustedes', 'pidieron', 'durmieron']]),
    v1: gp(60, 'vowelpast', 'El mesero nos {sirvió: servió, sirve} la cena y {repitió: repetió, repite} el nombre del plato.', { prompt: 'It happened last night. Complete both gaps.', tag: 'spelling' }),
    v2: ch(84, 'vowelpast', 'grammar', 'Which pair is right?', 'yo dormí, él durmió* / yo durmí, él durmió / yo dormí, él dormió', { lang: 'es', tag: 'spelling' }),
    m1: mt(24, 'keepsound', 'audio:busqué=I looked for; audio:llegué=I arrived; audio:empecé=I started; audio:pagué=I paid', { prompt: 'Match what you hear with its meaning.', mod: 'listening' }),
    l1: ch(39, 'vowelpast', 'listening', 'Who slept well?', 'nobody* / the father / the children', { stim: hear('¿Durmieron bien? No. Los niños oyeron un ruido y no durmieron. Mi marido durmió en el sofá, y mal. Y yo no dormí nada.') }),
    l2: ch(45, 'yforms', 'listening', 'What was wrong with the letter?', 'It was for someone else* / It arrived late / Nobody could read it', { stim: hear('Ayer llegó una carta. Mi padre la leyó y no entendió nada. La leyó otra vez. Al final leyó el nombre: ¡la carta es para el vecino!') }),
    r1: ch(97, 'keepsound', 'reading', 'What did the writer find in the end?', 'the phone* / the diary / the key', { stim: read('Lunes. Empecé el día muy mal. Busqué mi celular en la cocina, en el baño y debajo de la cama. Llegué tarde al trabajo y no pude llamar a nadie. Volví a casa y oí una música muy baja. Abrí la nevera. ¡Allí lo encontré, al lado de la leche!') }),
    r2: ch(101, 'keepsound', 'reading', 'What happened just before the fridge was opened?', 'There was a quiet sound of music.* / The writer called a friend. / The writer looked under the bed.', { stim: read('Volví a casa y oí una música muy baja. Abrí la nevera. ¡Allí encontré el celular!') }),
    chat: dl(109, 'vowelpast', 'You and Diego compare a bad evening.', 'You had dinner at the same restaurant on different days.', {
      a: { npc: { who: 'Diego', es: 'Anoche cené en El Puente. Pedí pollo y me sirvieron pescado.', en: 'Last night I had dinner at El Puente. I ordered chicken and they served me fish.' }, ask: { goal: 'Say what you ordered when you went.', need: [['pedí', 'comí', 'ordené', 'cené', 'pedimos', 'comimos']], sample: 'Yo pedí sopa y llegó fría.', next: 'b' } },
      b: { npc: { who: 'Diego', es: '¿Y cuánto pagaste?', en: 'And how much did you pay?' }, ask: { goal: 'Say how much you paid. Begin with the verb.', need: [['pagué', 'pagamos', 'costó', 'no pagué', 'nada']], sample: 'Pagué veinte pesos.', next: 'c' } },
      c: { npc: { who: 'Diego', es: '¿Le dijiste algo al mesero?', en: 'Did you say anything to the waiter?' }, options: [{ es: 'Sí, pero no me creyó.', ok: true, next: 'd' }, { es: 'Sí, pero no me creió.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Diego', es: '¡La próxima vez cocinamos en casa!', en: 'Next time we cook at home!' }, end: 'You used the tricky past forms in a real chat.' } }),
    wri: wr(117, 'keepsound', 'Write a diary page about a busy day. Take care with the spelling.', 26, ['Two of: busqué, llegué, empecé, pagué, jugué', 'One of: leyó, oyó, pidió, durmió', 'An ending'], 'Martes. Llegué a la oficina a las ocho y empecé a trabajar. Después busqué un regalo para Ana y pagué quince pesos. Por la noche ella leyó la tarjeta y me dio un abrazo. Dormí muy bien.', { use: ['llegué'] }),
  },
  guide: [
    { h: 'Yo keeps the sound', table: [['Verb', 'yo', 'él, ella, usted'], ['buscar', 'busqué', 'buscó'], ['tocar', 'toqué', 'tocó'], ['llegar', 'llegué', 'llegó'], ['pagar', 'pagué', 'pagó'], ['jugar', 'jugué', 'jugó'], ['empezar', 'empecé', 'empezó']] },
    { h: 'Y between vowels', table: [['Verb', 'yo', 'él, ella, usted', 'ellos, ustedes'], ['leer', 'leí', 'leyó', 'leyeron'], ['oír', 'oí', 'oyó', 'oyeron'], ['creer', 'creí', 'creyó', 'creyeron'], ['caerse', 'me caí', 'se cayó', 'se cayeron'], ['construir', 'construí', 'construyó', 'construyeron']] },
    { h: 'E to i, o to u', p: ['*pidió, sirvió, repitió, prefirió, se vistió, durmió, murió*. Only with él, ella, usted, ellos and ustedes.'] },
    { h: 'Do you hear it?', p: ['The first group sounds regular. It is only a matter of writing.'], warn: 'Oír in the present: oigo, oyes, oye, oímos, oyen.' },
  ],
  refs: [book('N', '77–83', 'Spelling changes in the preterite')],
  media: [
    vid('sound', 'Why it is busqué', 'NiWE9zDZWpU', 'Preterite Spelling Changes', 'Señora Thompson', 366, 'a2', 'en', 'The spelling change in verbs with -car, -gar and -zar.', 'Write “I looked for” and “I arrived”.', ['In which person does the spelling change?']),
    vid('vowel', 'He ordered, he slept', '2F6DBRr_oKA', 'Preterite of Stem changing verbs, With Teacher Catalina', 'Teacher Catalina', 420, 'a2', 'en', 'Verbs like pedir and dormir, where a vowel changes in the past.', 'Say “I slept” and “she slept”.', ['Which persons change?']),
  ],
  nodes: [
    { key: 'sound', type: 'think', title: 'The sound stays', goal: 'Write busqué and llegué', min: 6, ex: 'kT k1 +empezar,llegar,buscar,diario looked.gapPick k2 started.gapPick m1 k3 arrived.gapPick started.typeEs' },
    { key: 'y', type: 'lesson', title: 'Between vowels', goal: 'Write leyó and oyeron', min: 6, ex: 'yT +oír,creer,construir,puente read.gapPick y1 believe.gapPick heard.gapPick y2 bridge.tilesEs read.typeEs' },
    { key: 'vowel', type: 'lesson', title: 'He ordered, I ordered', goal: 'Write pidió and durmió', min: 6, ex: 'vT +preferir,morir,repetir asked.gapPick v2 slept.gapPick v1 asked.typeEs slept.tilesEs' },
    { key: 'fridge', type: 'story', title: 'Music in the kitchen', goal: 'Read a diary page', min: 6, ex: 'r1 r2 arrived.typeEn believe.typeEn', story: 'Emma: ¿Terminaste el libro? = Did you finish the book?\nLuis: Sí, lo leí anoche. = Yes, I read it last night.\nEmma: ¿Todo? ¡Son quinientas páginas! = All of it? It’s five hundred pages!\nLuis: Bueno, leí la primera página. Luego me dormí. = Well, I read the first page. Then I fell asleep.\nEmma: ¿Y el final? = And the ending?\nLuis: Lo leyó mi hermana y me lo contó. = My sister read it and told me.' },
    { key: 'hear', type: 'listen', title: 'A bad night', goal: 'Write what you hear correctly', min: 6, ex: 'l1 l2 arrived.dict read.dict heard.hearTiles slept.hearPick' },
    { key: 'talk', type: 'talk', title: 'Chicken or fish', goal: 'Compare an evening', min: 7, ex: 'heard.sayEs bridge.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: spelling the past', goal: 'Write the past without slips', min: 7, ex: 'y2 l2 looked.typeEs arrived.typeEs believe.typeEs v1 asked.tilesEs slept.typeEs started.gapType bridge.hearTiles' },
  ],
};

export const a2u10: UnitSrc = {
  id: 'a210', section: 'a2', title: 'When I was small', es: 'Cuando era niño', scenario: 'Your grandmother opens a box of old photos.',
  goals: ['Say what you used to do', 'Use era, iba and veía', 'Compare then and now'],
  concepts: `
usedto | The past for habits | For things you used to do, -ar verbs take -aba and -er, -ir verbs take -ía: jugaba, comía, vivía. | pastar, pasteir | jugaba / jugué
threeodd | Only three are irregular | Ser: era. Ir: iba. Ver: veía. Every other verb is regular in this past. | usedto | era / fue
thennow | Then and now | Antes with -aba or -ía, and ahora with the present, compare two times. Ya no means not any more. | usedto, frontneg | ya no / no ya`,
  words: `
de niño | as a child | phrase | | De niño vivía en el campo. = As a child I lived in the countryside. | note: A woman says “de niña”. | usedto | de niña / de pequeño / de pequeña
antes | before / in the past | adv | | Antes fumaba. = I used to smoke. | | thennow
ya no | not any more | phrase | | Ya no fumo. = I don’t smoke any more. | | thennow
abuelo | grandfather | m | | Mi abuelo era alto. = My grandfather was tall. | | threeodd
cuento | (short) story / tale | m | | Me leía cuentos. = He used to read me stories. | | usedto
juguete | toy | m | | No teníamos muchos juguetes. = We didn’t have many toys. | | usedto
escuela | school | f | | Íbamos a la escuela a pie. = We used to walk to school. | | threeodd | colegio
pueblo | village / small town | m | | El pueblo era tranquilo. = The village was quiet. | | threeodd
río | river | m | | Nadábamos en el río. = We used to swim in the river. | | usedto
cambiar | to change | verb | | Todo cambia. = Everything changes. | | thennow
odiar | to hate | verb | | Odiaba la leche. = I used to hate milk. | | usedto`,
  sents: `
river | De niña, mi madre {nadaba} en el río. / Mi madre nadaba en el río de niña. / Mi madre, de niña, nadaba en el río. / De pequeña, mi madre nadaba en el río. / Cuando era niña, mi madre nadaba en el río. / Mi madre nadaba en el río cuando era niña. / De niña, mi madre solía nadar en el río. / Mi madre solía nadar en el río de niña. | As a child, my mother used to swim in the river. / As a child, my mother swam in the river. / My mother used to swim in the river as a child. / My mother swam in the river as a child. / When she was a child, my mother used to swim in the river. / My mother used to swim in the river when she was a child. / When she was a child, my mother swam in the river. | usedto | nadó, nada | A habit then, so -aba.
stories | Mi abuelo nos {leía} cuentos todas las noches. / Todas las noches mi abuelo nos leía cuentos. / Mi abuelo nos leía cuentos cada noche. / Cada noche mi abuelo nos leía cuentos. / Mi abuelo todas las noches nos leía cuentos. / Mi abuelo solía leernos cuentos todas las noches. | My grandfather used to read us stories every night. / My grandfather read us stories every night. / Every night my grandfather read us stories. / Every night my grandfather used to read us stories. / My grandfather used to read stories to us every night. / My grandfather read stories to us every night. / My grandfather would read us stories every night. | usedto | leyó, lee | “Todas las noches” shows that it is a habit.
village | {Vivíamos} en un pueblo pequeño. / Nosotros vivíamos en un pueblo pequeño. / Vivíamos en un pequeño pueblo. | We used to live in a small village. / We lived in a small village. / We used to live in a small town. / We lived in a small town. / We were living in a small village. | usedto | Vivimos, Vivía |
small | Cuando {era} niño, odiaba el pescado. / Cuando era niña, odiaba el pescado. / De niño odiaba el pescado. / Odiaba el pescado cuando era niño. / Cuando era pequeño, odiaba el pescado. / Odiaba el pescado cuando era niña. / De niña odiaba el pescado. / Cuando era pequeña, odiaba el pescado. | When I was a child, I hated fish. / When I was a child, I used to hate fish. / I hated fish when I was a child. / As a child, I hated fish. / I used to hate fish when I was a child. / When I was a boy, I hated fish. / When he was a child, he hated fish. / When he was a child, he used to hate fish. / When I was little, I hated fish. / When I was a boy, I used to hate fish. | threeodd | fui, soy | A period of life, so “era”.
walk | {Íbamos} a la escuela a pie. / Íbamos a pie a la escuela. / Caminábamos a la escuela. / Íbamos caminando a la escuela. / Íbamos a la escuela caminando. / Íbamos andando a la escuela. / Íbamos al colegio a pie. / Solíamos ir a la escuela a pie. | We used to walk to school. / We walked to school. / We used to go to school on foot. / We went to school on foot. | threeodd | Fuimos, Vamos | 
saw | Los domingos {veía} a mis primos. / Veía a mis primos los domingos. / Solía ver a mis primos los domingos. / Los domingos solía ver a mis primos. | On Sundays I used to see my cousins. / I used to see my cousins on Sundays. / I saw my cousins on Sundays. / On Sundays I saw my cousins. | threeodd | vi, vía | 
nomore | {Antes} fumaba, pero ya no. / Antes fumaba, pero ahora no. / Antes fumaba, pero ya no fumo. / Fumaba antes, pero ya no. / Solía fumar, pero ya no. / Antes fumaba, pero ahora ya no. | I used to smoke, but not any more. / I used to smoke, but not anymore. / I used to smoke but I don't any more. / I used to smoke, but I don't anymore. / I used to smoke, but not now. / He used to smoke, but not any more. / She used to smoke, but not any more. / I used to smoke, but I no longer do. | thennow | Ahora, Después | 
toys | No {teníamos} muchos juguetes. / Nosotros no teníamos muchos juguetes. | We didn't use to have many toys. / We didn't have many toys. / We did not have many toys. / We didn't have a lot of toys. | usedto | tuvimos, tenemos | 
nowtown | El pueblo ya no {es} tranquilo. / El pueblo no es tranquilo ya. / Ya no es tranquilo el pueblo. | The village isn't quiet any more. / The village is not quiet any more. / The village isn't quiet anymore. / The village is no longer quiet. / The town is not quiet anymore. / The town is no longer quiet. / The village is no longer peaceful. / The village isn't peaceful any more. | thennow | era, está siendo | `,
  items: {
    hT: te('Habits back then', ['The past you know, *jugué*, tells of one finished event. For what you *used to do*, there is another past.', 'It is the easiest set in Spanish: *-aba* for *-ar*, *-ía* for the rest.'], 'Jugaba en la calle. = I used to play in the street.\nComíamos juntos. = We used to eat together.\n¿Dónde vivías? = Where did you use to live?', [['Person', 'jugar', 'comer', 'vivir'], ['yo', 'jugaba', 'comía', 'vivía'], ['tú', 'jugabas', 'comías', 'vivías'], ['él, ella, usted', 'jugaba', 'comía', 'vivía'], ['nosotros', 'jugábamos', 'comíamos', 'vivíamos'], ['ellos, ustedes', 'jugaban', 'comían', 'vivían']]),
    h1: ch(99, 'usedto', 'reading', '“De niña bailaba.” What does she tell us?', 'She used to dance.* / She danced once. / She is dancing now.', { why: '-aba describes a habit or a longer situation in the past.' }),
    h2: ty(71, 'usedto', 'grammar', 'trabajar → yo, habit in the past', 'trabajaba', { strict: true, tag: 'tense' }),
    h3: ty(71, 'usedto', 'grammar', 'escribir → ellos, habit in the past', 'escribían / ellos escribían', { strict: true, tag: 'tense' }),
    oT: te('Three exceptions, and that’s all', ['*Ser, ir* and *ver*. Every other verb is regular here, even the wild ones: *tenía, hacía, decía*.'], 'Era un niño tranquilo. = He was a quiet boy.\nIba al río. = I used to go to the river.\nVeíamos la televisión. = We used to watch television.', [['Person', 'ser', 'ir', 'ver'], ['yo', 'era', 'iba', 'veía'], ['tú', 'eras', 'ibas', 'veías'], ['él, ella, usted', 'era', 'iba', 'veía'], ['nosotros', 'éramos', 'íbamos', 'veíamos'], ['ellos, ustedes', 'eran', 'iban', 'veían']]),
    o1: gp(69, 'threeodd', 'Cuando {éramos: fuimos, somos} niños, {íbamos: fuimos, vamos} todos los veranos a la playa y {veíamos: vimos, vemos} a los abuelos.', { prompt: 'Every summer, back then.', tag: 'tense' }),
    o2: ch(84, 'threeodd', 'grammar', 'Which verb is irregular in this past?', 'ir* / tener / hacer', { lang: 'es' }),
    nT: te('Then and now', ['*Antes* opens the door to the past, *ahora* brings you back. *Ya no* means “not any more”.'], 'Antes trabajaba en un banco. Ahora soy médica. = I used to work in a bank. Now I’m a doctor.\nYa no vivo allí. = I don’t live there any more.\nTodavía toco la guitarra. = I still play the guitar.'),
    n1: ch(108, 'thennow', 'reading', 'You moved away from Lima last year. What do you say?', 'Ya no vivo en Lima.* / Todavía vivo en Lima. / Ya vivo en Lima.', { lang: 'es' }),
    n2: gp(66, 'thennow', '{Antes: Ahora, Mañana} íbamos a pie. {Ahora: Antes, Ayer} vamos en autobús.', { prompt: 'Then and now.' }),
    n3: ti(81, 'thennow', 'Say: I don’t play any more.', 'Ya no juego. / No juego ya.', 'todavía jugaba'),
    m1: mt(22, 'usedto', 'pueblo=village; río=river; juguete=toy; cuento=story; escuela=school; abuelo=grandfather', { prompt: 'Match the childhood words.' }),
    l1: ch(39, 'usedto', 'listening', 'What did the grandmother do on Sundays?', 'She danced in the square* / She worked / She went to the river', { stim: hear('Cuando era joven, trabajaba toda la semana en una tienda. Los sábados nadaba en el río con mis hermanas. ¿Y los domingos? ¡Los domingos bailaba en la plaza!') }),
    l2: ch(45, 'thennow', 'listening', 'What has changed for Pablo?', 'He likes vegetables now* / He cooks now / He eats more meat now', { stim: hear('De niño odiaba las verduras. Mi madre las ponía en la sopa y yo no la comía. Ahora tengo un jardín con tomates y como ensalada todos los días.') }),
    r1: ch(97, 'threeodd', 'reading', 'What did the boy in the photo dream of being?', 'a pilot* / a doctor / a footballer', { stim: read('En la foto hay un niño con un avión de juguete. “¿Quién es, abuela?” “Es tu abuelo. Tenía seis años y vivía en un pueblo sin escuela. Siempre miraba los aviones. Quería ser piloto.” “¿Y fue piloto?” “No. Tenía miedo de volar.”') }),
    r2: ch(98, 'threeodd', 'reading', 'Why did he not become one?', 'He was afraid of flying* / He was too small / He did not like planes', { stim: read('“Siempre miraba los aviones. Quería ser piloto.” “¿Y fue piloto?” “No. Tenía miedo de volar.”') }),
    chat: dl(112, 'usedto', 'Talk with Señora Luna about childhood. She asks, you tell.', 'Your neighbour, aged eighty, shows you a photo.', {
      a: { npc: { who: 'Señora Luna', es: 'Yo vivía en un pueblo. ¿Y usted? ¿Dónde vivía de niño?', en: 'I used to live in a village. And you? Where did you live as a child?' }, ask: { goal: 'Say where you used to live.', need: [['vivía', 'vivíamos', 'era', 'estaba']], sample: 'Vivía en una ciudad grande.', next: 'b' } },
      b: { npc: { who: 'Señora Luna', es: '¿Y a qué jugaba?', en: 'And what did you use to play?' }, ask: { goal: 'Say what you used to play or do.', need: [['jugaba', 'jugábamos', 'corría', 'leía', 'nadaba', 'tocaba', 'bailaba', 'cantaba', 'hacía', 'iba', 'veía', 'me gustaba', 'tenía', 'montaba', 'dibujaba', 'miraba', 'pintaba', 'íbamos', 'corríamos', 'nadábamos', 'veíamos', 'hacíamos', 'montábamos', 'escuchaba', 'escribía', 'cocinaba', 'ayudaba', 'coleccionaba']], sample: 'Jugaba al fútbol con mis hermanos.', next: 'c' } },
      c: { npc: { who: 'Señora Luna', es: '¿Y todavía lo hace?', en: 'And do you still do it?' }, ask: { goal: 'Say whether you still do it. Use “todavía” or “ya no”.', need: [['todavía', 'ya no', 'aún', 'a veces']], sample: 'No, ya no juego.', next: 'd' } },
      d: { npc: { who: 'Señora Luna', es: 'Yo todavía bailo. ¡Todos los domingos!', en: 'I still dance. Every Sunday!' }, end: 'You talked about then and now.' } }),
    wri: wr(118, 'usedto', 'Write about your childhood: where you lived, what you did every week, what you hated, and what is different now.', 30, ['Four forms in -aba or -ía', '“Era” or “iba”', 'A contrast with “antes … ahora” or “ya no”'], 'De niña vivía en un pueblo cerca de un río. Mis hermanos y yo íbamos a la escuela a pie y por la tarde jugábamos en la calle. Yo odiaba la sopa de pescado. Ahora vivo en la ciudad y ya no nado en el río, pero me gusta la sopa.', { use: ['vivía', 'ahora'] }),
  },
  guide: [
    { h: 'Endings', table: [['Person', '-ar', '-er, -ir'], ['yo', '-aba', '-ía'], ['tú', '-abas', '-ías'], ['él, ella, usted', '-aba', '-ía'], ['nosotros', '-ábamos', '-íamos'], ['ellos, ustedes', '-aban', '-ían']], p: ['*Yo* and *él* look the same. Add the pronoun if it is not clear: *yo cantaba y ella bailaba*.'] },
    { h: 'What it is for', p: ['Habits: *todos los días jugaba*. Age and time: *tenía seis años, eran las dos*. Description: *era alto*.', 'English often says “used to” or “would”, but also a plain past: “We lived in a village.”'], warn: 'One finished event still takes the other past: “Ayer jugué”.' },
    { h: 'Signal words', p: ['*siempre, todos los días, los domingos, a menudo, de niño, antes, cuando era…* They are hints, not rules.'] },
    { h: 'Ya and todavía', table: [['Spanish', 'English'], ['ya', 'already, now'], ['ya no', 'not any more'], ['todavía', 'still'], ['todavía no', 'not yet']] },
  ],
  refs: [book('B', '361–380', 'The imperfect'), book('N', '92–102', 'Forms and uses of the imperfect')],
  media: [
    vid('habit', 'When I was a child', 'yZhe_Yf3_bs', 'Learn Spanish 2.9 - Childhood and the Imperfect Tense (part 1)', 'SpanishDict', 596, 'a2', 'en', 'What this past is for, and its endings, with childhood examples.', 'Say one thing you used to do as a child.', ['Write two sentences that start with “De niño” or “De niña”.']),
    vid('now', 'Summers in the village', '3pmwWsqYiIA', 'Cuando era pequeña... Nivel A2', 'VideoEle', 229, 'a2', 'es', 'Teresa remembers her summers with her grandparents, with pictures.', 'Listen for verbs that end in -aba and -ía.', ['What did she do in the mornings?']),
  ],
  nodes: [
    { key: 'habit', type: 'lesson', title: 'Every day, back then', goal: 'Say what you used to do', min: 6, ex: 'hT +de_niño,río,cuento,juguete,odiar river.gapPick h1 h2 stories.gapPick h3 toys.gapPick m1 village.gapPick toys.typeEs' },
    { key: 'three', type: 'lesson', title: 'Only three exceptions', goal: 'Use era, iba and veía', min: 6, ex: 'oT +abuelo,escuela,pueblo o2 small.gapPick walk.gapPick o1 saw.gapPick walk.tilesEs small.typeEs' },
    { key: 'now', type: 'think', title: 'Then and now', goal: 'Compare two times', min: 6, ex: 'nT +antes,ya_no,cambiar n1 nomore.gapPick n2 n3 nowtown.gapPick nomore.typeEs' },
    { key: 'photo', type: 'story', title: 'The boy with the plane', goal: 'Read about an old photo', min: 6, ex: 'r1 r2 stories.typeEn saw.typeEn', story: 'Abuela: Antes no teníamos teléfono. = In the past we had no telephone.\nEmma: ¿Y cómo hablabas con tus amigas? = And how did you talk to your friends?\nAbuela: Iba a su casa. = I used to go to their house.\nEmma: ¿Y si no estaban? = And if they weren’t there?\nAbuela: Esperaba. = I waited.\nEmma: ¿Cuánto tiempo? = How long?\nAbuela: Una vez esperé tres horas. Así conocí a tu abuelo. = Once I waited three hours. That is how I met your grandfather.' },
    { key: 'hear', type: 'listen', title: 'Sundays in the square', goal: 'Understand memories', min: 6, ex: 'l1 l2 village.hearTiles walk.dict toys.hearPick' },
    { key: 'talk', type: 'talk', title: 'A box of photos', goal: 'Talk about childhood', min: 8, ex: 'nomore.sayEs saw.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: back then', goal: 'Describe the past and compare it with now', min: 7, ex: 'o1 l1 village.typeEs stories.typeEs walk.typeEs n2 small.tilesEs nowtown.typeEs river.typeEs toys.hearTiles' },
  ],
};
