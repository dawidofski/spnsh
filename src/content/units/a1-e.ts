import { book, ch, dl, gp, hear, mt, read, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const a1u21: UnitSrc = {
  id: 'a121', section: 'a1', title: 'Who do you know?', es: '¿A quién conoces?', scenario: 'You talk about people, places and facts in the neighbourhood.',
  goals: ['Tell apart knowing facts and knowing people', 'Say what you can do', 'Use the personal “a”'],
  concepts: `
twoknow | saber and conocer | Saber is for facts and skills: sé dónde vive. Conocer is for people and places: conozco a Ana. | goyo | sé / conozco
knowhow | saber + verb | Saber + basic form means know how to: sé nadar. It is a skill, not a permission. | twoknow, can | sé nadar / puedo nadar
personala | The personal “a” | Put “a” before a person who receives the action: conozco a tu hermana. Things take no “a”. | twoknow, fromto | veo a Luis / veo la casa`,
  words: `
saber | to know (facts) | verb | | No sé dónde está. = I don’t know where it is. | | twoknow
conocer | to know (people, places) | verb | | Conozco Lima. = I know Lima. | note: It also means to meet someone for the first time. | twoknow
vecino | neighbour | m | | Mi vecino es alto. = My neighbour is tall. | | personala | vecina
barrio | neighbourhood | m |  | Vivo en este barrio. = I live in this neighbourhood. |  | twoknow | vecindario / colonia
gente | people | f | | La gente es simpática. = The people are nice. | note: One word for many people, but the verb is singular. | personala
cantar | to sing | verb | | Canta muy bien. = She sings very well. | | knowhow
manejar | to drive | verb | | ¿Sabes manejar? = Can you drive? | note: Spain says “conducir”. | knowhow | conducir
lugar | place | m |  | Es un lugar bonito. = It is a pretty place. |  | twoknow | sitio
respuesta | answer | f | | No sé la respuesta. = I don’t know the answer. | | twoknow
esperar | to wait for | verb | | Espero a Marta. = I am waiting for Marta. | note: It also means to hope. No extra word for “for”. | personala
ver | to see | verb | | Veo a los niños. = I can see the children. | note: Only “veo” is unusual. | personala`,
  sents: `
where | No {sé} dónde vive. / Yo no sé dónde vive. / No sé dónde vive él. / No sé dónde vive ella. | I don't know where he lives. / I don't know where she lives. / I do not know where you live. | twoknow | conozco, sabo | A fact, so “saber”.
sister | ¿{Conoces} a mi hermana? / ¿Conoce a mi hermana? | Do you know my sister? | twoknow | Sabes, Conozco | A person, so “conocer”.
city | {Conozco} muy bien esta ciudad. / Conozco esta ciudad muy bien. | I know this city very well. | twoknow | Sé, Conoco | A place, so “conocer”.
time | ¿{Sabes} qué hora es? / ¿Sabe qué hora es? | Do you know what time it is? | twoknow | Conoces, Sé |
swim | Mi hijo ya {sabe} nadar. / Ya sabe nadar mi hijo. / Mi hijo sabe nadar ya. / Ya mi hijo sabe nadar. | My son already knows how to swim. / My son can already swim. / My son can swim now. / My son already can swim. / My son can swim already. / My son knows how to swim already. | knowhow | conoce, sé | A skill, so “sabe”, not “puede”.
drive | No sé {manejar}. / No sé conducir. | I don't know how to drive. / I can't drive. | knowhow | manejo, a manejar | 
wait | Espero {a} mi vecino. / Estoy esperando a mi vecino. / Espero a mi vecina. / Estoy esperando a mi vecina. | I am waiting for my neighbour. / I'm waiting for my neighbor. / I am waiting for my neighbor. / I wait for my neighbour. | personala | por, para | “Esperar” already contains “for”. The “a” marks a person.
see | {Veo} a mucha gente en la plaza. / En la plaza veo a mucha gente. / Veo mucha gente en la plaza. / En la plaza veo mucha gente. / Veo a muchas personas en la plaza. / Veo muchas personas en la plaza. | I see a lot of people in the square. / I can see a lot of people in the square. / I see many people in the square. / I see lots of people in the square. / I can see many people in the square. / I can see lots of people in the square. | personala | Vo, Ve | 
look | Buscamos {un} médico. / Buscamos a un médico. / Buscamos una médica. / Estamos buscando un médico. / Estamos buscando a un médico. | We are looking for a doctor. / We're looking for a doctor. | personala | al, por | Any doctor will do, so “a” is optional.`,
  items: {
    kT: te('Two ways of knowing', ['*Saber*: facts, answers, skills. *Conocer*: people and places you are familiar with.', 'Only the *yo* forms are irregular: *sé* and *conozco*.'], 'Sé la respuesta. = I know the answer.\nSé dónde está. = I know where it is.\nConozco a Luis. = I know Luis.\nConozco Madrid. = I know Madrid.', [['Person', 'saber', 'conocer'], ['yo', 'sé', 'conozco'], ['tú', 'sabes', 'conoces'], ['él, ella, usted', 'sabe', 'conoce'], ['nosotros', 'sabemos', 'conocemos'], ['ellos, ustedes', 'saben', 'conocen']]),
    k1: gp(60, 'twoknow', '{Conozco: Sé, Sabes} a Marta, pero no {sé: conozco, conoce} dónde trabaja.', { prompt: 'You are talking about yourself. Complete both gaps.' }),
    k2: ty(71, 'twoknow', 'grammar', 'conocer → yo', 'conozco', { strict: true, tag: 'verb-person' }),
    k3: ch(101, 'twoknow', 'reading', '“¿Dónde está el banco?” What do you say if you have no idea?', 'No sé.* / No conozco. / No es.', { lang: 'es' }),
    sT: te('Can you swim?', ['English uses “can” for skill and for possibility. Spanish keeps them apart.'], 'Sé nadar. = I can swim. (I have learned how.)\nHoy no puedo nadar. = I can’t swim today. (I am ill, or the water is cold.)'),
    s1: ch(108, 'knowhow', 'reading', 'You can play the guitar, but your hand hurts today. What do you say?', 'Sé tocar la guitarra, pero hoy no puedo.* / Puedo tocar la guitarra, pero hoy no sé. / Conozco tocar la guitarra, pero hoy no puedo.', { lang: 'es' }),
    aT: te('A little “a” for people', ['Compare the pairs. When does *a* appear?'], 'Veo la casa. = I see the house.\nVeo a Luis. = I see Luis.\nEspero el tren. = I am waiting for the train.\nEspero a mi madre. = I am waiting for my mother.'),
    a1: ch(76, 'personala', 'grammar', 'When does “a” appear after the verb?', 'When the person or thing seen or awaited is a person* / When it is a place / Always', { fixed: true }),
    a2: gp(63, 'personala', '¿Ves {a: en, de} Diego? Está allí. Espera {el: al, a el} autobús.', { mode: 'pick', prompt: 'Complete both gaps.', tag: 'preposition', why: 'Diego is a person, the bus is not.' }),
    m1: mt(22, 'twoknow', 'vecino=neighbour; barrio=neighbourhood; gente=people; lugar=place; respuesta=answer', { prompt: 'Match the pairs.' }),
    l1: ch(43, 'twoknow', 'listening', 'Listen to the question. Which is a good answer?', 'Sí, es mi vecina.* / Sí, son las tres. / Sí, sé nadar.', { lang: 'es', stim: hear('¿Conoces a Carmen?') }),
    l2: ch(39, 'knowhow', 'listening', 'What can Pablo not do?', 'drive* / swim / cook', { stim: hear('Sé nadar y sé cocinar muy bien, pero no sé manejar. Siempre voy en autobús.') }),
    r1: ch(97, 'twoknow', 'reading', 'What does Emma not know?', 'her neighbour’s name* / where the neighbour lives / where the neighbour works', { stim: read('Vivo en un barrio tranquilo. Conozco a mucha gente aquí. Veo a mi vecino todos los días a las ocho. Sé que tiene un perro negro y que trabaja en un banco. ¡Pero no sé cómo se llama! Emma') }),
    r2: ch(95, 'personala', 'reading', 'True or false: the neighbour works in a bank.', 'True* / False', { fixed: true, stim: read('Veo a mi vecino todos los días a las ocho. Sé que tiene un perro negro y que trabaja en un banco.') }),
    chat: dl(110, 'twoknow', 'You are new here. Find out about the neighbour and the area.', 'Carmen lives in your building.', {
      a: { npc: { who: 'Carmen', es: '¡Hola! ¿Ya conoces el barrio?', en: 'Hi! Do you know the neighbourhood already?' }, ask: { goal: 'Say no, or only a little. Use “conozco”.', need: [['conozco']], sample: 'No, no conozco el barrio.', next: 'b' } },
      b: { npc: { who: 'Carmen', es: 'Hay un café muy bueno en la plaza.', en: 'There is a very good café in the square.' }, ask: { goal: 'Ask if she knows what time it opens.', need: [['sabes', 'sabe'], ['hora', 'cuándo']], sample: '¿Sabes a qué hora abre?', next: 'c' } },
      c: { npc: { who: 'Carmen', es: 'A las ocho. ¿Conoces a Luis, tu vecino?', en: 'At eight. Do you know Luis, your neighbour?' }, options: [{ es: 'No, no conozco a Luis.', ok: true, next: 'd' }, { es: 'No, no sé Luis.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Carmen', es: 'Trabaja en el café. ¡Vamos!', en: 'He works at the café. Let’s go!' }, end: 'You learned about your new neighbourhood.' } }),
    wri: wr(117, 'twoknow', 'Write about your neighbourhood: who you know, what you know, and what you do not know.', 16, ['“Conozco a” + a person', '“Sé” or “no sé”', 'A place'], 'Conozco a mi vecina Ana y a su hijo. Sé dónde está el mejor café del barrio. No sé cómo se llama mi otro vecino.', { use: ['conozco a', 'sé'] }),
    q: ti(93, 'knowhow', 'Your friend is on a boat for the first time. Ask if they can swim.', '¿Sabes nadar?', 'conoces a', { hint: 'You are asking about a skill.' }),
  },
  guide: [
    { h: 'Saber or conocer', table: [['', 'saber', 'conocer'], ['facts', 'Sé la hora.', ''], ['skills', 'Sé cocinar.', ''], ['people', '', 'Conozco a Ana.'], ['places', '', 'Conozco Perú.']], p: ['Try “be familiar with” in English. If it fits, use *conocer*.'] },
    { h: 'The personal a', p: ['*Veo a Marta.* *Espero a mis amigos.* It has no English translation.', 'With *tener* it is normally left out: *Tengo dos hermanos.*'], warn: 'a + el still becomes al: “Conozco al vecino.”' },
    { h: 'Sé has an accent', p: ['*Sé* means I know. *Se* without an accent is the small word in *se llama*.'] },
    { h: 'Gente', p: ['*La gente* is singular in Spanish: *La gente es simpática*, not “son”.'] },
  ],
  refs: [book('B', '254–274', 'Direct objects and the personal a'), book('N', '464–465', 'The personal a')],
  media: [
    vid('know', 'Saber or conocer?', 'bwuHgN_OKqs', 'Saber Vs. Conocer', 'The Spanish Dude', 342, 'a1', 'en', 'One idea that makes the choice easy.', 'Say “I know Ana” and “I know where it is”.', ['Explain the difference in one sentence.']),
    vid('a', 'Say it with your hands: conocer', 'fm6kUWLsitA', 'CONOCER in the Present Tense - Mastering Spanish Verbs', 'SpanishPod101', 168, 'a1', 'en', 'Every form of conocer with a gesture and a review at the end.', 'Say “I know your brother”.', ['Did you hear the small word “a” before the person?']),
  ],
  nodes: [
    { key: 'know', type: 'lesson', title: 'Two ways of knowing', goal: 'Choose saber or conocer', min: 6, ex: 'kT +saber,conocer,lugar,respuesta where.gapPick city.gapPick k3 time.gapPick k2 where.tilesEs city.typeEs' },
    { key: 'skill', type: 'lesson', title: 'Can you swim?', goal: 'Say what you know how to do', min: 6, ex: 'sT +cantar,manejar swim.gapPick s1 drive.gapPick q swim.tilesEs drive.typeEs' },
    { key: 'a', type: 'think', title: 'A word for people', goal: 'Find the rule for the personal “a”', min: 6, ex: 'aT a1 +vecino,barrio,gente,esperar,ver wait.gapPick m1 a2 sister.gapPick see.tilesEs sister.typeEs' },
    { key: 'emma', type: 'story', title: 'What’s his name?', goal: 'Follow a small mystery', min: 6, ex: 'r1 r2 k1 look.typeEn', story: 'Emma: ¿Conoces a mi vecino? = Do you know my neighbour?\nCarmen: ¿El hombre del perro negro? = The man with the black dog?\nEmma: Sí. No sé cómo se llama. = Yes. I don’t know what he is called.\nCarmen: ¿Por qué no preguntas? = Why don’t you ask?\nEmma: Porque vivo aquí desde hace cinco años. ¡Es muy tarde! = Because I have lived here for five years. It is too late!\nCarmen: Yo sé el nombre del perro. = I know the dog’s name.\nEmma: Yo también. Se llama Sol. = Me too. It is called Sol.' },
    { key: 'hear', type: 'listen', title: 'Do you know Carmen?', goal: 'Understand who knows what', min: 6, ex: 'l1 l2 time.hearTiles wait.dict sister.hearPick' },
    { key: 'talk', type: 'talk', title: 'New in the building', goal: 'Get to know the area', min: 7, ex: 'time.sayEs look.gapPick chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: people and facts', goal: 'Say who and what you know', min: 7, ex: 'k1 l2 where.typeEs sister.typeEs a2 drive.typeEs time.typeEs see.hearTiles swim.gapType wait.typeEs' },
  ],
};

export const a1u22: UnitSrc = {
  id: 'a122', section: 'a1', title: 'Nobody and nothing', es: 'Nada y nadie', scenario: 'The fridge is empty and nobody knows why.',
  goals: ['Say that nothing or nobody is there', 'Say what never happens', 'Use two negatives correctly'],
  concepts: `
someone | Something, anything, nothing | Algo and alguien are for yes. Nada and nadie are for no. | personala | alguien / nadie
doubleneg | Two negatives | Spanish keeps “no” before the verb and adds the negative word after it: no veo nada. | someone, repair | no veo nada / veo nada
frontneg | Negative word first | If the negative word stands before the verb, “no” disappears: nadie viene. | doubleneg | nadie viene / nadie no viene`,
  words: `
nada | nothing / anything | pron | | No hay nada aquí. = There is nothing here. | | doubleneg
nadie | nobody / no one | pron | | No hay nadie en casa. = There is nobody at home. | | someone
nunca | never | adv | | Nunca llego tarde. = I never arrive late. | note: “Jamás” is a stronger word for the same idea. | frontneg | jamás
algo | something / anything | pron | | ¿Quieres algo? = Do you want something? | | someone
alguien | someone / anyone | pron | | ¿Hay alguien? = Is anyone there? | | someone
ninguno | none / not any | pron | | No tengo ninguno. = I don’t have any. | note: Before a masculine noun: ningún libro. | doubleneg | ninguna / ningún
nevera | fridge | f |  | La leche está en la nevera. = The milk is in the fridge. | note: Also “el refrigerador”, “la heladera” or “el frigorífico”. | doubleneg | refrigerador / heladera / frigorífico / refrigeradora
vacío | empty | adj | | La nevera está vacía. = The fridge is empty. | | doubleneg
todo | everything | pron | | Todo está bien. = Everything is fine. | | someone
decir | to say / to tell | verb | | No dice nada. = He doesn’t say anything. | | doubleneg`,
  sents: `
nothing | No hay {nada} en la nevera. / En la nevera no hay nada. / No hay nada en el refrigerador. | There is nothing in the fridge. / There isn't anything in the fridge. / There's nothing in the fridge. | doubleneg | nadie, algo | “No” stays, and “nada” follows.
nobody | No hay {nadie} en la oficina. / En la oficina no hay nadie. | There is nobody in the office. / There is no one in the office. / There isn't anyone in the office. / There isn't anybody in the office. / There's nobody in the office. / There is nobody at the office. / There is no one at the office. / Nobody is in the office. / No one is in the office. | someone | nada, alguien | 
never | Mi hermano {nunca} limpia la cocina. / Mi hermano no limpia nunca la cocina. / Mi hermano no limpia la cocina nunca. / Nunca limpia la cocina mi hermano. | My brother never cleans the kitchen. | frontneg | nada, siempre | “Nunca” is before the verb, so there is no “no”.
eat | No como {nunca} carne. / Nunca como carne. / No como carne nunca. | I never eat meat. | doubleneg | nadie, siempre | After the verb, it needs “no” in front.
want | ¿Quieres {algo} de beber? / ¿Quiere algo de beber? / ¿Quieres algo para beber? / ¿Quieres beber algo? / ¿Quiere beber algo? / ¿Quieres tomar algo? / ¿Quiere tomar algo? / ¿Quieres algo de tomar? / ¿Quieres algo para tomar? / ¿Quiere algo para beber? | Do you want something to drink? / Would you like something to drink? / Do you want anything to drink? / Would you like anything to drink? | someone | alguien, nadie | 
somebody | {Alguien} está en la puerta. / Hay alguien en la puerta. / Está alguien en la puerta. | Someone is at the door. / Somebody is at the door. / There is someone at the door. / There is somebody at the door. | someone | Algo, Nada | 
know | {Nadie} sabe la respuesta. / No sabe nadie la respuesta. / La respuesta no la sabe nadie. | Nobody knows the answer. / No one knows the answer. | frontneg | Nada, Alguien | “Nadie” comes first, so no “no”.
nobodysee | No conozco {a} nadie aquí. / Aquí no conozco a nadie. | I don't know anybody here. / I don't know anyone here. / I know nobody here. / I know no one here. | someone | de, en | Nadie is a person, so it takes the personal “a”.
say | Mi hija no {dice} nada. | My daughter says nothing. / My daughter doesn't say anything. / My daughter isn't saying anything. / My daughter is not saying anything. | doubleneg | dece, digo |`,
  items: {
    nT: te('Two negatives are right', ['English forbids “I don’t see nothing”. Spanish requires it.', 'Keep *no* before the verb. Put the negative word after the verb.'], 'No veo nada. = I can’t see anything.\nNo viene nadie. = Nobody is coming.\nNo como nunca carne. = I never eat meat.'),
    n1: ch(84, 'doubleneg', 'grammar', 'You open your bag. It is empty. What do you say?', 'No hay nada.* / Hay nada. / No hay algo.', { lang: 'es' }),
    n2: ti(81, 'doubleneg', 'Say: I don’t have anything.', 'No tengo nada.', 'algo nadie'),
    n3: ty(82, 'doubleneg', 'grammar', 'Say the opposite: “Tengo algo.”', 'No tengo nada.'),
    sT: te('Two pairs', ['*Algo* and *nada* are for things. *Alguien* and *nadie* are for people.'], '¿Hay algo en la mesa? = Is there something on the table?\nNo, no hay nada. = No, there is nothing.\n¿Hay alguien en casa? = Is anyone at home?\nNo, no hay nadie. = No, there is nobody.'),
    s1: gp(68, 'someone', '¿Conoces a {alguien: algo, nadie} en Lima? No, no conozco a {nadie: nada, alguien}.', { prompt: 'Complete the dialogue.' }),
    s2: mt(28, 'someone', 'algo=something; nada=nothing; alguien=someone; nadie=nobody; siempre=always; nunca=never', { prompt: 'Match the pairs.' }),
    fT: te('Where did “no” go?', ['Compare the two columns. When does *no* disappear?'], 'No viene nadie. = Nobody is coming.\nNadie viene. = Nobody is coming.\nNo cocino nunca. = I never cook.\nNunca cocino. = I never cook.'),
    f1: ch(76, 'frontneg', 'grammar', 'When does “no” disappear?', 'When the negative word stands before the verb* / When the sentence is about people / In questions', { fixed: true }),
    f2: ty(82, 'frontneg', 'grammar', 'Start this sentence with “Nadie”: “No baila nadie.”', 'Nadie baila.'),
    f3: ch(84, 'frontneg', 'grammar', 'Which sentence is right?', 'Nunca bebo café.* / Nunca no bebo café. / Bebo nunca café.', { lang: 'es' }),
    l1: ch(39, 'someone', 'listening', 'Who is at home?', 'nobody* / only the cat’s owner / the children', { stim: hear('¿Hola? ¿Hay alguien? No, no hay nadie en casa. Solo está el gato.') }),
    l2: ch(41, 'doubleneg', 'listening', 'True or false: there is milk.', 'False* / True', { fixed: true, stim: hear('Voy a la tienda. En la nevera no hay nada: no hay leche, no hay queso, no hay jugo.') }),
    l3: ch(45, 'frontneg', 'listening', 'What is the woman’s problem?', 'Nobody helps her in the house* / She never eats at home / She does not know her neighbours', { stim: hear('En mi casa somos cinco. Yo cocino, yo limpio, yo compro. Mis hijos nunca limpian nada. Mi marido dice que sí, pero no hace nada. ¡Nadie ayuda!') }),
    r1: ch(98, 'someone', 'reading', 'Who ate the cake?', 'the dog* / Diego / Grandma', { stim: read('El pastel no está en la mesa. Mamá pregunta: “¿Quién sabe algo?” Diego no sabe nada. La abuela no come azúcar. Nadie dice nada. Debajo de la mesa está el perro, muy contento.') }),
    r2: tp(100, 'someone', 'Tap the word that means “nobody”.', 'Nadie dice nada, pero todos miran al perro.', 'Nadie'),
    chat: dl(109, 'doubleneg', 'Work out with your flatmate what you need to buy.', 'It is Sunday evening and you are hungry.', {
      a: { npc: { who: 'Luis', es: 'Tengo hambre. ¿Hay algo en la nevera?', en: 'I’m hungry. Is there anything in the fridge?' }, ask: { goal: 'Say there is nothing. Use both negatives.', need: [['no hay', 'no tenemos', 'no queda'], ['nada']], sample: 'No, no hay nada.', next: 'b' } },
      b: { npc: { who: 'Luis', es: '¿Nada? ¿Quién hace las compras?', en: 'Nothing? Who does the shopping?' }, options: [{ es: 'Nadie hace las compras.', ok: true, next: 'c' }, { es: 'Nadie no hace las compras.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Luis', es: 'Tienes razón. ¿Vamos a cenar a un café?', en: 'You are right. Shall we have dinner at a café?' }, ask: { goal: 'Agree, or say you never eat out.', need: [['sí', 'claro', 'vamos', 'nunca', 'bueno', 'vale', 'acuerdo', 'idea', 'perfecto', 'genial']], sample: 'Sí, vamos.', next: 'd' } },
      d: { npc: { who: 'Luis', es: '¡Y mañana compramos algo!', en: 'And tomorrow we buy something!' }, end: 'You used two negatives the Spanish way.' } }),
    wri: wr(117, 'frontneg', 'Write about your habits: two things you never do and one thing nobody in your family does.', 14, ['“Nunca” before the verb', '“Nadie”', 'One sentence with “no … nada” or “no … nunca”'], 'Nunca bebo café por la noche. No como nunca pescado. En mi familia nadie toca la guitarra.', { use: ['nunca', 'nadie'] }),
  },
  guide: [
    { h: 'Pairs', table: [['Yes', 'No'], ['algo (something)', 'nada (nothing)'], ['alguien (someone)', 'nadie (nobody)'], ['siempre (always)', 'nunca (never)'], ['también (also)', 'tampoco (neither)'], ['alguno (some, any)', 'ninguno (none)']] },
    { h: 'Two patterns', p: ['*No* + verb + negative word: *No viene nadie.*', 'Negative word + verb: *Nadie viene.* Both mean the same.'], warn: 'With one negative word after the verb and no “no”, the sentence is wrong: “veo nada”.' },
    { h: 'Not at all', p: ['*Nada* also strengthens: *No me gusta nada* (I don’t like it at all).', 'After *gracias*, people say *de nada*.'] },
    { h: 'Ninguno', p: ['*Ninguno* drops its -o before a masculine noun: *no tengo ningún amigo aquí*. Spanish uses it in the singular.'] },
  ],
  refs: [book('N', '482–490', 'Negative words and double negation'), book('B', '186–221', 'Negative expressions')],
  media: [
    vid('pairs', 'Pairs of yes and no words', 'qzcaMdY17j8', 'Positive (affirmative) and Negative Words in Spanish', 'MaestroKaplan', 350, 'a1', 'en', 'Puts algo and nada, alguien and nadie side by side, with examples.', 'Say “I don’t see anybody”.', ['Say the opposite of también and alguien.']),
  ],
  nodes: [
    { key: 'two', type: 'lesson', title: 'The empty fridge', goal: 'Use two negatives', min: 6, ex: 'nT +nada,nevera,vacío,decir nothing.gapPick n1 n2 say.gapPick n3 nothing.tilesEs nothing.typeEs' },
    { key: 'pairs', type: 'lesson', title: 'Something or nothing', goal: 'Tell algo, alguien, nada and nadie apart', min: 6, ex: 'sT +algo,alguien,nadie,todo want.gapPick somebody.gapPick nobody.gapPick s1 nobodysee.gapPick somebody.tilesEs want.typeEs' },
    { key: 'front', type: 'think', title: 'Where did “no” go?', goal: 'Place the negative word', min: 6, ex: 'fT f1 +nunca,ninguno s2 never.gapPick eat.gapPick f3 f2 never.typeEs' },
    { key: 'cake', type: 'story', title: 'The missing cake', goal: 'Solve a kitchen crime', min: 6, ex: 'r1 r2 know.gapPick say.typeEn', story: 'Mamá: ¿Dónde está el pastel? = Where is the cake?\nDiego: No sé nada. = I don’t know anything.\nMamá: ¿Alguien quiere decir algo? = Does anyone want to say something?\nEmma: Yo no como pastel nunca. = I never eat cake.\nMamá: ¿Nunca? = Never?\nEmma: Bueno, casi nunca. = Well, almost never.\nDiego: Mamá, ¿por qué está tan contento el perro? = Mum, why is the dog so happy?' },
    { key: 'hear', type: 'listen', title: 'Is anyone there?', goal: 'Hear who and what is missing', min: 6, ex: 'l1 l2 l3 nobody.dict know.hearTiles eat.hearMc' },
    { key: 'talk', type: 'talk', title: 'Nothing for dinner', goal: 'Solve a problem at home', min: 7, ex: 'want.sayEs nobodysee.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: nothing and nobody', goal: 'Say what is missing and what never happens', min: 7, ex: 's1 l3 nothing.typeEs nobody.typeEs never.typeEs f3 know.typeEs somebody.hearTiles want.gapType eat.typeEs' },
  ],
};

export const a1u23: UnitSrc = {
  id: 'a123', section: 'a1', title: 'I do, I bring, I put', es: 'Hago, traigo, pongo', scenario: 'You help prepare a birthday party.',
  goals: ['Say what you do, bring and put', 'Divide tasks', 'Say what someone says'],
  concepts: `
irregyo | Irregular only with yo | Many common verbs have one odd form: hago, pongo, traigo, doy, veo. The rest is regular. | goyo, dosport | pongo / pono
give | dar | Dar means to give: doy, das, da. The person who receives gets “a”: doy el libro a Ana. | irregyo, personala | doy / da
saythat | decir que | Decir means to say. Join the sentence with “que”, which can never be left out: dice que viene. | eitoi, irregyo | dice que / dice`,
  words: `
poner | to put | verb | | Pongo el pan en la mesa. = I put the bread on the table. | note: “Poner la mesa” means to set the table. | irregyo
traer | to bring | verb | | Traigo el pastel. = I am bringing the cake. | | irregyo
dar | to give | verb | | Doy agua al perro. = I give water to the dog. | | give
regalo | present / gift | m | | Es un regalo para Ana. = It is a present for Ana. | | give
plato | plate / dish | m | | Hay seis platos. = There are six plates. | | irregyo
vaso | glass | m | | Un vaso de agua. = A glass of water. | | irregyo
basura | rubbish / trash | f | | Saco la basura. = I take out the rubbish. | | irregyo
verdad | truth | f | | Digo la verdad. = I tell the truth. | note: “¿Verdad?” at the end asks “right?” | saythat
mentira | lie | f | | ¡Eso es mentira! = That is a lie! | | saythat
sorpresa | surprise | f | | Es una sorpresa. = It is a surprise. | | saythat
juntos | together | adj | | Cocinamos juntos. = We cook together. | | irregyo`,
  sents: `
cake | Yo {hago} el pastel. / El pastel lo hago yo. | I make the cake. / I am making the cake. / I'll make the cake. | irregyo | haco, hace |
plates | {Pongo} los platos en la mesa. / Los platos los pongo en la mesa. / Pongo en la mesa los platos. | I put the plates on the table. / I am putting the plates on the table. | irregyo | Pono, Pone | Irregular only with yo.
bring | {Traigo} algo de beber. / Traigo algo para beber. / Yo traigo algo de beber. / Llevo algo de beber. / Llevo algo para beber. / Llevo algo de tomar. / Traigo algo de tomar. / Traigo algo para tomar. | I am bringing something to drink. / I bring something to drink. / I'll bring something to drink. | irregyo | Trago, Trae | “Trago” means a gulp or a drink of alcohol.
give | Le {doy} un regalo a mi abuela. / Doy un regalo a mi abuela. / Le doy a mi abuela un regalo. / A mi abuela le doy un regalo. / Doy a mi abuela un regalo. | I give my grandmother a present. / I give my grandmother a gift. / I give a present to my grandmother. / I am giving my grandmother a present. / I'm giving my grandma a present. / I am giving a present to my grandmother. | give | do, da | “Le” is usual even when the person is named.
says | Ana dice {que} viene a las ocho. / Dice Ana que viene a las ocho. | Ana says she is coming at eight. / Ana says that she is coming at eight. / Ana says that she's coming at eight. / Ana says she comes at eight. | saythat | qué, de | English can drop “that”. Spanish cannot drop “que”.
truth | Siempre {digo} la verdad. / Yo digo siempre la verdad. / Digo siempre la verdad. / Digo la verdad siempre. | I always tell the truth. / I always say the truth. | saythat | dico, dice | 
what | ¿Qué {haces} tú? / ¿Tú qué haces? / ¿Qué haces? / ¿Qué estás haciendo? / ¿Qué hace usted? / ¿Qué hace? | What are you doing? / What do you do? | irregyo | hagas, hago | 
rubbish | ¿Quién {saca} la basura? | Who takes out the rubbish? / Who takes out the trash? / Who takes the rubbish out? / Who takes the trash out? / Who is taking out the trash? / Who is taking out the rubbish? | irregyo | sale, saco | Sacar is to take out. Salir is to go out.
we | {Hacemos} la cena juntos. / Hacemos juntos la cena. / Juntos hacemos la cena. / Hacemos la cena juntas. / Hacemos juntas la cena. / Preparamos la cena juntos. / Preparamos la cena juntas. / Cocinamos la cena juntos. | We make dinner together. / We are making dinner together. / We cook dinner together. | irregyo | Hagamos, Hago | Only “yo” has the -g-.`,
  items: {
    gT: te('One odd form each', ['You know *tengo*, *salgo*, *vengo* and *hago*. Here are more.', 'Learn the *yo* form. The others follow the normal pattern.'], 'hago, haces, hace = I do, you do, he or she does\npongo, pones, pone = I put, you put, he or she puts\ntraigo, traes, trae = I bring, you bring, he or she brings', [['Verb', 'yo', 'tú', 'nosotros'], ['hacer', 'hago', 'haces', 'hacemos'], ['poner', 'pongo', 'pones', 'ponemos'], ['traer', 'traigo', 'traes', 'traemos'], ['salir', 'salgo', 'sales', 'salimos']]),
    g1: ty(71, 'irregyo', 'grammar', 'poner → yo', 'pongo', { strict: true, tag: 'verb-person' }),
    g2: ty(71, 'irregyo', 'grammar', 'traer → yo', 'traigo', { strict: true, tag: 'verb-person' }),
    g3: gp(60, 'irregyo', 'Yo {pongo: pone, pones} la mesa y tú {traes: traigo, trae} los vasos.', { prompt: 'Complete both gaps.', tag: 'verb-person' }),
    dT: te('Giving', ['*Dar* is an -ar verb, but *yo* is *doy*, like *soy* and *voy*.', 'Name the person with *a*. Spanish usually adds *le* as well.'], 'Doy el regalo a Luis. = I give the present to Luis.\nLe doy el regalo. = I give him the present.\n¿Me das un vaso? = Can you give me a glass?'),
    d1: ch(108, 'give', 'reading', 'You want your friend to pass you a plate. What do you say?', '¿Me das un plato?* / ¿Te doy un plato? / ¿Me doy un plato?', { lang: 'es' }),
    d2: ty(71, 'give', 'grammar', 'dar → yo', 'doy', { strict: true, tag: 'verb-person' }),
    qT: te('He says that…', ['*Decir* changes *e* to *i*, and *yo* is *digo*.', 'To report a whole sentence, add *que*. English can drop “that”, Spanish cannot.'], 'Digo que sí. = I say yes.\nLuis dice que no puede. = Luis says he can’t.\n¿Qué dices? = What are you saying?'),
    q1: ch(84, 'saythat', 'grammar', 'Which sentence is right?', 'Marta dice que está cansada.* / Marta dice está cansada. / Marta dice qué está cansada.', { lang: 'es' }),
    q2: ty(82, 'saythat', 'grammar', 'Report it: Luis: “Tengo hambre.” → Luis dice que…', 'tiene hambre / Luis dice que tiene hambre', { tag: 'verb-person' }),
    m1: mt(22, 'irregyo', 'plato=plate; vaso=glass; regalo=present; basura=rubbish; sorpresa=surprise; verdad=truth', { prompt: 'Match the pairs.' }),
    l1: ch(39, 'irregyo', 'listening', 'What does Diego bring?', 'the music* / the cake / the glasses', { stim: hear('Yo hago el pastel, Marta trae los vasos y Diego trae la música. ¿Y tú qué traes?') }),
    l2: ch(98, 'saythat', 'listening', 'What should you not do?', 'tell Carmen about the party* / buy a present / arrive at eight', { stim: hear('El sábado es el cumpleaños de Carmen. Hacemos una fiesta en mi casa a las ocho, ¡pero es una sorpresa! Ella no sabe nada.') }),
    r1: ch(97, 'saythat', 'reading', 'What does Carmen really think?', 'She knows about the party* / She is angry / She wants to stay at home', { stim: read('Carmen ve muchos platos en la cocina. “¿Para quién son?”, pregunta. “Para nadie”, dice Luis. Emma pone un regalo debajo de la cama. “¿Qué haces?” “Nada, nada.” Carmen no dice nada, pero está muy contenta.') }),
    r2: ch(97, 'irregyo', 'reading', 'Where does Emma put the present?', 'under the bed* / in the kitchen / on the table', { stim: read('Emma pone un regalo debajo de la cama. “¿Qué haces?”, pregunta Carmen. “Nada, nada.”') }),
    chat: dl(114, 'irregyo', 'Agree on who does what for the party.', 'Emma is making a list.', {
      a: { npc: { who: 'Emma', es: 'Yo hago el pastel. ¿Tú qué traes?', en: 'I’m making the cake. What are you bringing?' }, ask: { goal: 'Say what you are bringing.', need: [['traigo', 'llevo', 'compro', 'traer', 'llevar']], sample: 'Yo traigo algo de beber.', next: 'b' } },
      b: { npc: { who: 'Emma', es: '¡Genial! ¿Quién pone la mesa?', en: 'Great! Who is setting the table?' }, ask: { goal: 'Say that you, or someone else, sets the table.', need: [['yo', 'pongo', 'pone', 'puedo', 'luis', 'marta', 'diego', 'ponemos']], sample: 'Yo pongo la mesa.', next: 'c' } },
      c: { npc: { who: 'Emma', es: 'Gracias. ¿Y Carmen? ¿Sabe algo?', en: 'Thank you. And Carmen? Does she know anything?' }, options: [{ es: 'No, dice que trabaja el sábado.', ok: true, next: 'd' }, { es: 'No, dice trabaja el sábado.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Emma', es: '¡Perfecto! Es una sorpresa.', en: 'Perfect! It’s a surprise.' }, end: 'The party is planned.' } }),
    wri: wr(117, 'irregyo', 'You are planning a dinner with friends. Write who does what.', 16, ['Two different “yo” forms, such as hago, pongo or traigo', 'What another person does', 'A time or a place'], 'Yo hago la cena y pongo la mesa. Ana trae el pan y Luis trae algo de beber. Mis amigos llegan a las ocho.', { use: ['hago', 'trae'] }),
  },
  guide: [
    { h: 'Odd yo forms', table: [['Verb', 'yo', 'él, ella, usted'], ['hacer (do, make)', 'hago', 'hace'], ['poner (put)', 'pongo', 'pone'], ['traer (bring)', 'traigo', 'trae'], ['salir (leave)', 'salgo', 'sale'], ['decir (say)', 'digo', 'dice'], ['dar (give)', 'doy', 'da'], ['ver (see)', 'veo', 've'], ['saber (know)', 'sé', 'sabe'], ['conocer (know)', 'conozco', 'conoce']] },
    { h: 'Bring or take?', p: ['*Traer* means to bring something here. *Llevar* means to take something there. On the phone about a party at a friend’s house, say *llevo el pastel*.'] },
    { h: 'Decir que', p: ['*Dice que sí* (she says yes), *dice que no* (she says no).'], warn: 'Que without an accent joins sentences. Qué with an accent asks.' },
    { h: 'At home', p: ['*poner la mesa* (set the table), *hacer la cama* (make the bed), *sacar la basura* (take out the rubbish), *lavar los platos* (wash up).'] },
  ],
  refs: [book('B', '117–131', 'Irregular verbs in the present'), book('N', '29–37', 'Irregular yo forms')],
  media: [
    vid('yo', 'Verbs that say “go”', 'bM9NLgaeUvw', 'What are YO GO verbs in Spanish?', 'BaseLang', 308, 'a1', 'en', 'The verbs that end in -go for “I”, in small groups: hago, pongo, salgo.', 'Say “I put” and “I go out”.', ['Name three verbs with -go.']),
  ],
  nodes: [
    { key: 'yo', type: 'lesson', title: 'One odd form each', goal: 'Say what you do, put and bring', min: 6, ex: 'gT +poner,traer,plato,vaso plates.gapPick g1 bring.gapPick g2 cake.gapPick g3 plates.tilesEs' },
    { key: 'give', type: 'lesson', title: 'A present', goal: 'Give things to people', min: 6, ex: 'dT +dar,regalo,sorpresa give.gapPick d1 d2 give.tilesEs m1 bring.tilesEs' },
    { key: 'say', type: 'think', title: 'She says that…', goal: 'Report what people say', min: 6, ex: 'qT +verdad,mentira says.gapPick q1 truth.gapPick q2 says.tilesEs truth.typeEs' },
    { key: 'carmen', type: 'story', title: 'Nothing, nothing', goal: 'Read between the lines', min: 6, ex: '+basura,juntos r1 r2 rubbish.gapPick we.typeEn', story: 'Luis: Yo pongo la música. ¿Quién hace el café? = I’ll put on the music. Who is making the coffee?\nEmma: Yo. Y Diego trae el pastel. = Me. And Diego is bringing the cake.\nLuis: ¿Dónde está Carmen? = Where is Carmen?\nEmma: Dice que llega a las ocho. = She says she arrives at eight.\nLuis: ¡Son las ocho! = It is eight o’clock!\nCarmen: ¡Hola! ¿Qué hacen todos aquí? = Hi! What is everyone doing here?\nTodos: ¡Sorpresa! = Surprise!\nCarmen: ¡No sé qué decir! Bueno… ¿hay pastel? = I don’t know what to say! Well… is there cake?' },
    { key: 'hear', type: 'listen', title: 'Who brings what?', goal: 'Understand a plan', min: 6, ex: 'l1 l2 cake.hearTiles says.dict we.hearPick' },
    { key: 'talk', type: 'talk', title: 'The guest list', goal: 'Divide the tasks', min: 7, ex: 'what.sayEs rubbish.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: getting things done', goal: 'Say who does what', min: 7, ex: 'g3 l1 plates.typeEs bring.typeEs give.typeEs q1 says.typeEs we.hearTiles truth.gapType cake.typeEs' },
  ],
};

export const a1u24: UnitSrc = {
  id: 'a124', section: 'a1', title: 'On the phone', es: 'Al teléfono', scenario: 'You call a friend, and someone else picks up.',
  goals: ['Start and end a call', 'Ask for someone', 'Leave a short message'],
  concepts: `
hello | Answering a call | People answer in different ways: ¿Aló?, ¿Bueno? in Mexico, ¿Diga? in Spain. | greet | aló / hola
isthere | Is Ana there? | Use estar: ¿Está Ana? No, no está. No extra word for “there” is needed. | estar, hello | ¿Está Ana? / ¿Es Ana?
later | Calling back | Llamar means to call. Use the person with “a”: llamo a Luis. Más tarde means later. | personala, plans | llamo a / llamo`,
  words: `
llamar | to call | verb | | Llamo a mi madre. = I am calling my mother. | | later
contestar | to answer | verb |  | Nadie contesta. = Nobody is answering. |  | hello | responder
aló | hello (on the phone) | phrase |  | ¿Aló? ¿Quién habla? = Hello? Who is speaking? | note: Common in much of South America. Mexico says “¿Bueno?”, Spain “¿Diga?” or “¿Sí?”. | hello | bueno / diga / dígame
de parte de | on behalf of | phrase | | ¿De parte de quién? = Who is calling, please? | | hello
momento | moment | m | | Un momento, por favor. = One moment, please. | | isthere
mensaje | message | m |  | ¿Quiere dejar un mensaje? = Would you like to leave a message? |  | later | recado
dejar | to leave (something) | verb | | Dejo un mensaje. = I am leaving a message. | note: To leave a place is “salir” or “irse”. | later
celular | mobile / cell phone | m | | Mi celular está en casa. = My mobile is at home. | note: Spain says “móvil”. | later | móvil
más tarde | later | adv | | Llamo más tarde. = I’ll call later. | | later | luego / después
equivocado | wrong / mistaken | adj | | Número equivocado. = Wrong number. | | hello
oficina | office | f | | Está en la oficina. = She is at the office. | | isthere`,
  sents: `
there | Hola, ¿{está} Marta? / Hola, ¿se encuentra Marta? / Hola, ¿está Marta en casa? / Hola, ¿está Marta ahí? / Hola, ¿Marta está? | Hello, is Marta there? / Hi, is Marta there? / Hello, is Marta in? / Hi, is Marta in? / Hello, is Marta home? | isthere | es, hay | “Está” alone is enough.
notin | Lo siento, no {está} en casa. / Lo siento, no se encuentra en casa. / Lo siento, ella no está en casa. / Lo siento, él no está en casa. / Lo siento, no está. | I'm sorry, she is not at home. / Sorry, he is not at home. / I am sorry, he is not at home. / Sorry, she is not at home. / Sorry, he isn't home. / Sorry, she isn't home. / I'm sorry, she is not home. / I'm sorry, he is not home. / I'm sorry, she is not in. / I'm sorry, he is not in. | isthere | es, hay | 
who | ¿De parte {de} quién? / ¿Quién llama? / ¿Quién habla? | Who is calling? / Who is calling, please? / Who's calling? / Who shall I say is calling? / May I ask who is calling? | hello | a, con | 
its | Hola, {soy} Diego, el hermano de Ana. / Hola, habla Diego, el hermano de Ana. | Hello, it is Diego, Ana's brother. / Hi, it's Diego, Ana's brother. / Hello, this is Diego, Ana's brother. / Hello, I am Diego, Ana's brother. / Hi, this is Diego, Ana's brother. / Hi, I am Diego, Ana's brother. | hello | es, estoy | On the phone, say “soy”, not “it is”.
moment | Un {momento}, por favor. / Un momentito, por favor. | One moment, please. / Just a moment, please. / A moment, please. | isthere | tiempo, mensaje |
message | ¿Puedo {dejar} un mensaje? / ¿Puedo dejar un recado? / ¿Puedo dejarle un mensaje? / ¿Le puedo dejar un mensaje? | Can I leave a message? / May I leave a message? / Could I leave a message? | later | salir, dejo | “Salir” is to leave a place.
later | {Llamo} más tarde. / Llamo luego. / Voy a llamar más tarde. / Te llamo más tarde. / Lo llamo más tarde. / La llamo más tarde. / Llamo después. / Te llamo luego. / Te llamo después. / Más tarde llamo. / Voy a llamar luego. / Voy a llamar después. / Llamaré más tarde. / Vuelvo a llamar más tarde. | I will call later. / I'll call later. / I'll call back later. / I will call back later. / I am going to call later. | later | Llama, Llamar | The present works for a plan like this.
call | Tengo que llamar {a} mi jefa. / Tengo que llamar a mi jefe. / Debo llamar a mi jefe. / Debo llamar a mi jefa. / Necesito llamar a mi jefe. / Necesito llamar a mi jefa. | I have to call my boss. / I must call my boss. / I need to call my boss. | later | por, de | A person, so “a”.
answer | ¿Por qué no {contestas}? / ¿Por qué no contesta? / ¿Por qué no respondes? / ¿Por qué no responde? | Why don't you answer? / Why aren't you answering? / Why do you not answer? | hello | contestar, contesto | `,
  items: {
    hT: te('Picking up', ['There is no single word for answering the phone. All of these are normal.'], '¿Aló? = Hello? (much of South America)\n¿Bueno? = Hello? (Mexico)\n¿Diga? = Hello? (Spain)\n¿De parte de quién? = Who is calling?'),
    h1: ch(108, 'hello', 'reading', 'You call a friend’s family. How do you say who you are?', 'Hola, soy Emma.* / Hola, es Emma. / Hola, estoy Emma.', { lang: 'es', why: 'English says “it’s Emma”. Spanish says “soy Emma”.' }),
    h2: ch(43, 'hello', 'listening', 'Listen. What do you answer?', 'Soy Luis, un amigo de Ana.* / Está en la oficina. / Un momento, por favor.', { lang: 'es', stim: hear('¿De parte de quién?') }),
    tT: te('Is she there?', ['Ask simply *¿Está Ana?* The answer is *Sí, un momento* or *No, no está*.'], '¿Está Luis, por favor? = Is Luis there, please?\nNo está. Llega a las seis. = He’s not in. He arrives at six.\nSí, está. Un momento. = Yes, he is. One moment.'),
    t1: gp(68, 'isthere', '¿{Está: Es, Hay} Carmen? No, lo siento, {está: es, hay} en la oficina.', { prompt: 'Complete the call.', tag: 'ser-estar' }),
    t2: ch(105, 'isthere', 'reading', '“¿Está Pablo, por favor?” Pablo is in the next room. What do you say?', 'Sí, un momento.* / Sí, soy yo. / No, no está.', { lang: 'es' }),
    lT: te('Calling back', ['For a plan, Spanish often uses the plain present: *llamo más tarde*.', '*Dejar* is to leave something behind. *Salir* is to leave a place.'], 'Llamo más tarde. = I’ll call later.\nDejo un mensaje. = I’ll leave a message.\n¿Puede llamar mañana? = Can you call tomorrow?'),
    v1: gp(66, 'later', 'No contesta. {Dejo: Salgo, Dejas} un mensaje y {llamo: llama, llamar} más tarde.', { prompt: 'You are the caller. Complete both gaps.' }),
    m1: mt(28, 'hello', '¿Aló?=Hello?; un momento=one moment; más tarde=later; número equivocado=wrong number; ¿de parte de quién?=who is calling?', { prompt: 'Match the phone phrases.' }),
    l1: ch(39, 'isthere', 'listening', 'Where is Sofía?', 'at the office* / at home / at the doctor’s', { stim: hear('¿Aló? Hola, ¿está Sofía? No, no está. Está en la oficina. Llega a casa a las siete.') }),
    l2: ch(45, 'later', 'listening', 'What does Marta want Luis to do?', 'call her before eight* / come to the cinema at eight / buy the tickets', { stim: hear('Hola, Luis, soy Marta. No contestas. Tengo dos boletos para el cine esta noche. ¿Quieres venir? Llama a mi celular antes de las ocho, por favor. ¡Adiós!') }),
    l3: ch(39, 'hello', 'listening', 'What is the problem?', 'It is a wrong number* / Ana is asleep / Nobody answers', { stim: hear('¿Bueno? Hola, ¿está Ana? ¿Ana? Aquí no vive ninguna Ana. ¿No es el cinco, siete, dos? No, es el cinco, siete, tres.') }),
    r1: ch(97, 'later', 'reading', 'When does Diego call again?', 'tomorrow morning* / this evening / in an hour', { stim: read('Mensaje para Ana: Diego llama a las cuatro. Quiere hablar contigo de la fiesta. Hoy trabaja hasta tarde y no puede contestar. Llama otra vez mañana por la mañana.') }),
    r2: ch(94, 'later', 'reading', 'What does he want to talk about?', 'the party* / his work / a film', { stim: read('Mensaje para Ana: Diego llama a las cuatro. Quiere hablar contigo de la fiesta.') }),
    call: dl(111, 'isthere', 'Ask for Ana, say who you are and leave a message.', 'You call Ana. Her father picks up.', {
      a: { npc: { who: 'Señor Luna', es: '¿Aló?', en: 'Hello?' }, ask: { goal: 'Greet him and ask if Ana is there.', need: [['está', 'hablar', 'encuentra'], ['ana']], sample: 'Buenas tardes. ¿Está Ana, por favor?', next: 'b' } },
      b: { npc: { who: 'Señor Luna', es: '¿De parte de quién?', en: 'Who is calling?' }, ask: { goal: 'Say who you are, with “soy”.', need: [['soy', 'parte']], sample: 'Soy Emma, una amiga.', next: 'c' } },
      c: { npc: { who: 'Señor Luna', es: 'Lo siento, no está. Llega a las seis.', en: 'I’m sorry, she’s not in. She arrives at six.' }, ask: { goal: 'Say you will call later, or ask to leave a message.', need: [['llamo', 'llamar', 'mensaje']], sample: 'Entonces llamo más tarde. Gracias.', next: 'd' } },
      d: { npc: { who: 'Señor Luna', es: 'Muy bien. ¡Hasta luego!', en: 'Very well. Goodbye!' }, end: 'You handled a whole call.' } }, { voice: true }),
    wri: wr(116, 'later', 'You reach a friend’s voicemail. Write the message you leave.', 14, ['Say who you are with “soy”', 'Why you are calling', 'What happens next'], 'Hola, Ana, soy Pablo. No contestas. ¿Quieres cenar con nosotros mañana? Llamo más tarde. ¡Hasta luego!', { use: ['soy', 'llamo'] }),
  },
  guide: [
    { h: 'A call, step by step', table: [['Spanish', 'English'], ['¿Aló? ¿Bueno? ¿Diga?', 'Hello?'], ['¿Está Ana, por favor?', 'Is Ana there, please?'], ['¿De parte de quién?', 'Who is calling?'], ['Soy Emma.', 'It’s Emma.'], ['No está.', 'She’s not in.'], ['¿Puedo dejar un mensaje?', 'Can I leave a message?'], ['Llamo más tarde.', 'I’ll call later.']] },
    { h: 'Llamar and llamarse', p: ['*Llamo a Ana* means I call Ana. *Me llamo Ana* means my name is Ana.'] },
    { h: 'Phone numbers', p: ['Many people read phone numbers in pairs: *cincuenta y siete, veinte, treinta y uno*. If that is too fast, ask: *¿Puede repetir, por favor?*'] },
    { h: 'If you get lost', p: ['*Más despacio, por favor.* *¿Puede repetir?* Phone calls are hard. Everyone asks.'] },
  ],
  refs: [book('B', '45–78', 'Estar for location, questions')],
  media: [
    vid('hello', 'Answer the phone', '1GvJdIWDRBs', 'Phone conversations in Spanish', 'Butterfly Spanish', 391, 'a1', 'en', 'What people say in different countries, and polite phrases for formal calls.', 'Say how you would answer the phone in Spanish.', ['What do many Mexicans say when they pick up?']),
    vid('there', 'Is Lola there?', 'B9xoa_2RteI', 'Conversacion de telefono, Aprender español conversación', 'Tio Spanish: aprender español online', 222, 'a1', 'es', 'A phone call, then its phrases one by one.', 'Listen for how he asks for Lola.', ['What does the other person say to ask who is calling?']),
  ],
  nodes: [
    { key: 'hello', type: 'lesson', title: 'Hello? Who is it?', goal: 'Answer and say who you are', min: 6, ex: 'hT +aló,de_parte_de,contestar,equivocado who.gapPick h1 its.gapPick m1 answer.gapPick its.tilesEs who.typeEs' },
    { key: 'there', type: 'lesson', title: 'Is Marta there?', goal: 'Ask for someone', min: 6, ex: 'tT +momento,oficina there.gapPick t1 notin.gapPick t2 moment.tilesEs there.typeEs' },
    { key: 'later', type: 'lesson', title: 'I’ll call later', goal: 'Leave a message or call back', min: 6, ex: 'lT +llamar,dejar,mensaje,más_tarde,celular message.gapPick later.gapPick v1 call.gapPick message.tilesEs later.typeEs' },
    { key: 'note', type: 'story', title: 'A note for Ana', goal: 'Read a phone message', min: 6, ex: 'r1 r2 call.typeEn answer.typeEn', story: 'Señora: ¿Bueno? = Hello?\nDiego: Hola, ¿está Ana? = Hi, is Ana there?\nSeñora: ¿Qué Ana? = Which Ana?\nDiego: Ana, mi hermana. Soy Diego. = Ana, my sister. It’s Diego.\nSeñora: Aquí no hay ninguna Ana. = There is no Ana here.\nDiego: ¡Ay, perdón! Número equivocado. = Oh, sorry! Wrong number.\nSeñora: No hay problema. ¡Y llama más a tu hermana! = No problem. And call your sister more often!' },
    { key: 'hear', type: 'listen', title: 'Bad line', goal: 'Understand short calls', min: 6, ex: 'l1 h2 l3 l2 notin.hearTiles moment.dict' },
    { key: 'talk', type: 'talk', title: 'Ana is not in', goal: 'Make a call', min: 7, ex: 'there.sayEs message.typeEs call wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: a phone call', goal: 'Handle a short call', min: 7, ex: 't1 l1 there.typeEs its.typeEs message.typeEs v1 call.typeEs notin.hearTiles answer.gapType later.typeEs' },
  ],
};

export const a1u25: UnitSrc = {
  id: 'a125', section: 'a1', title: 'Short messages', es: 'Mensajes', scenario: 'You read and write messages in a group chat.',
  goals: ['Join short sentences', 'Give reasons and results', 'Open and close a message'],
  concepts: `
join | y, o, pero | Use these to join ideas. “Y” becomes “e” before an i- sound, and “o” becomes “u” before an o- sound. | because | y / e; o / u
reason | porque, por eso, entonces | Porque gives the reason. Por eso and entonces give the result. | because, join | porque / por eso
when | cuando | Cuando without an accent joins two actions: cuando llego a casa, ceno. | join, party | cuando / cuándo`,
  words: `
o | or | conj | | ¿Café o té? = Coffee or tea? | | join
entonces | so / then (in that case) | adv |  | Entonces, ¿vienes? = So, are you coming? |  | reason | así que
por eso | that’s why | phrase | | Llueve, por eso no salgo. = It’s raining, that’s why I’m not going out. | | reason | así que
cuando | when (joining) | conj | | Cuando llueve, leo. = When it rains, I read. | | when
mensaje de voz | voice message | m | | Escucho tu mensaje de voz. = I am listening to your voice message. | | when | nota de voz / audio
querido | dear | adj | | Querida Ana: = Dear Ana, | note: For friends and family. For a stranger, write “Estimado” or “Estimada”. | join | querida
saludos | regards | phrase | | Saludos, Luis. = Regards, Luis. | | join
un abrazo | a hug (closing a message) | phrase | | Un abrazo, Marta. = Love, Marta. | | join
mandar | to send | verb | | Te mando una foto. = I’m sending you a photo. | note: “Enviar” means the same. | when | enviar
foto | photo | f | | La foto es muy bonita. = The photo is very pretty. | note: Short for “la fotografía”, so it is feminine. | when
responder | to reply | verb | | Respondo mañana. = I’ll reply tomorrow. | | when | contestar`,
  sents: `
tea | ¿Quieres café {o} té? / ¿Quiere café o té? / ¿Quieres té o café? | Do you want coffee or tea? / Would you like coffee or tea? / Do you want tea or coffee? | join | y, u |
english | Hablo español {e} inglés. | I speak Spanish and English. | join | y, u | “Y” becomes “e” before an i- sound.
seven | ¿Siete {u} ocho? | Seven or eight? | join | o, e | “O” becomes “u” before an o- sound.
raining | Llueve, {por} eso no voy a la playa. / Está lloviendo, por eso no voy a la playa. / Llueve, así que no voy a la playa. / Está lloviendo, así que no voy a la playa. | It is raining, that's why I am not going to the beach. / It's raining, so I'm not going to the beach. / It is raining, so I am not going to the beach. / It's raining. That's why I'm not going to the beach. | reason | para, porque | 
late | Llego tarde {porque} no hay autobuses. / Llego tarde porque no hay buses. / Voy a llegar tarde porque no hay autobuses. / Voy tarde porque no hay autobuses. | I am late because there are no buses. / I am arriving late because there are no buses. / I'm late because there are no buses. / I'll be late because there are no buses. / I arrive late because there are no buses. | reason | por eso, entonces | 
when | {Cuando} llego a casa, siempre ceno. / Siempre ceno cuando llego a casa. / Cuando llego a casa siempre ceno. / Cuando llego a casa, ceno siempre. | When I get home, I always have dinner. / When I arrive home, I always have dinner. / I always have dinner when I get home. / When I come home, I always have dinner. / When I get home, I always eat dinner. | when | Cuándo, Donde | No accent: it joins, it does not ask.
send | ¿Me {mandas} la foto? / ¿Me envías la foto? / ¿Me puedes mandar la foto? / ¿Puedes mandarme la foto? / ¿Me manda la foto? / ¿Me puedes enviar la foto? / ¿Puedes enviarme la foto? / ¿Me puede mandar la foto? / ¿Puede mandarme la foto? / ¿Me puede enviar la foto? / ¿Puede enviarme la foto? | Can you send me the photo? / Will you send me the photo? / Could you send me the photo? / Can you send me the picture? | when | mandar, mando | The person you ask does the sending: mandas (tú) or manda (usted).
butbusy | Quiero ir, {pero} tengo que estudiar. / Quiero ir, pero debo estudiar. / Quiero ir, pero necesito estudiar. | I want to go, but I have to study. / I'd like to go, but I have to study. / I want to go, but I need to study. / I want to go, but I must study. | join | porque, por eso | 
reply | Cuando tengo tiempo, {respondo}. / Respondo cuando tengo tiempo. / Cuando tengo tiempo, contesto. / Contesto cuando tengo tiempo. | When I have time, I reply. / I reply when I have time. / When I have time, I answer. / I answer when I have time. | when | responde, responder |`,
  items: {
    jT: te('Small changes for the ear', ['Look at the pairs. Why does *y* change to *e*, and *o* to *u*?'], 'padres e hijos = parents and children\nespañol e inglés = Spanish and English\nsiete u ocho = seven or eight\nmujer u hombre = woman or man'),
    j1: ch(76, 'join', 'grammar', 'Why does “y” change in “español e inglés”?', 'The next word starts with the same i- sound* / The next word is a language / The sentence is formal', { fixed: true }),
    j2: gp(60, 'join', 'Marta {e: y, u} Isabel llegan en siete {u: o, e} ocho minutos.', { prompt: 'Complete both gaps.' }),
    rT: te('Reason or result?', ['*Porque* answers “why?”. *Por eso* introduces what happens because of it.'], 'No voy porque llueve. = I’m not going because it’s raining.\nLlueve, por eso no voy. = It’s raining, that’s why I’m not going.\nEntonces, ¿mañana? = Tomorrow, then?'),
    r1: ch(89, 'reason', 'reading', '“Tengo mucho sueño, por eso…”', 'me acuesto temprano.* / no duermo bien. / llueve mucho.', { lang: 'es', why: '“Por eso” brings the result.' }),
    r2: gp(63, 'reason', 'Estoy cansada {porque: por eso, o} trabajo mucho, {por eso: porque, cuando} hoy descanso.', { mode: 'pick', prompt: 'Reason, then result.' }),
    mT: te('Start and finish', ['To a friend: *Hola, Ana* … *Un abrazo*. To someone you do not know: *Estimada señora Luna* … *Saludos*.', 'In chats, people shorten words: *q* for *que*, *xq* for *porque*, *tb* for *también*. Read them, but write the full words.'], 'Hola, Luis: = Hi Luis,\nQuerida abuela: = Dear Grandma,\nUn abrazo, Emma = Love, Emma\nSaludos, Pablo Luna = Regards, Pablo Luna'),
    m1: ch(108, 'join', 'reading', 'You write to a hotel. How do you finish?', 'Saludos* / Un abrazo / Besos', { lang: 'es', why: 'Hugs and kisses are for people you know.' }),
    m2: ch(99, 'reason', 'reading', 'A friend writes: “no voy xq trabajo”. What does “xq” stand for?', 'porque* / para que / por qué no', { lang: 'es' }),
    m3: mt(22, 'reason', 'entonces=so, then; por eso=that’s why; cuando=when; pero=but; porque=because; o=or', { prompt: 'Match the linking words.' }),
    l1: ch(39, 'reason', 'listening', 'Why is Pablo late?', 'His car does not work* / He is still at work / It is raining', { stim: hear('Hola, soy Pablo. Llego tarde porque mi carro no funciona. Voy en autobús. Llego en treinta minutos.') }),
    l2: ch(45, 'when', 'listening', 'What does Ana want?', 'the photos from the party* / a new phone / to go to a party', { stim: hear('Hola, Emma. Un mensaje muy corto, porque estoy en el trabajo. ¿Tienes las fotos de la fiesta? Si puedes, manda dos o tres. ¡Un abrazo!') }),
    c1: ch(97, 'reason', 'reading', 'When do they finally meet?', 'Sunday at eleven* / Saturday at five / Saturday at six', { stim: read('Ana: ¿Vamos al museo el sábado a las cinco? — Luis: Quiero ir, pero trabajo hasta las seis. — Ana: Entonces, ¿el domingo? — Luis: ¡Sí! ¿A las diez u once? — Ana: A las once, porque me levanto tarde.') }),
    c2: ch(96, 'join', 'reading', 'What is this message about?', 'a change of time* / a birthday / a lost phone', { stim: read('Hola a todos: la cena no es a las ocho, es a las nueve, porque Marta llega tarde. El lugar es el mismo. Un abrazo, Diego') }),
    chat: dl(121, 'reason', 'Reply in a group chat. Give a reason and suggest another time.', 'Your friends are planning dinner.', {
      a: { npc: { who: 'Diego', es: 'Cena en mi casa hoy a las ocho. ¿Quién viene?', en: 'Dinner at my place today at eight. Who’s coming?' }, ask: { goal: 'Say you want to come, but you will be late or can’t. Use “pero” or “porque”.', need: [['pero', 'porque']], sample: 'Quiero ir, pero trabajo hasta las ocho.', next: 'b' } },
      b: { npc: { who: 'Marta', es: 'Yo también llego tarde. ¿Entonces a las nueve?', en: 'I’m late too. At nine, then?' }, options: [{ es: 'Sí, a las nueve. ¿Llevo pan o queso?', ok: true, next: 'c' }, { es: 'Sí, a las nueve. ¿Llevo pan u queso?', ok: false, next: 'c' }] },
      c: { npc: { who: 'Diego', es: '¡Las dos cosas!', en: 'Both!' }, ask: { goal: 'Close the chat in a friendly way.', need: [['abrazo', 'hasta', 'adiós', 'luego', 'saludos', 'besos', 'beso', 'gracias', 'vemos', 'perfecto', 'chao', 'chau', 'genial', 'bien']], sample: 'Perfecto. ¡Hasta luego!', next: 'd' } },
      d: { npc: { who: 'Diego', es: '¡Hasta luego!', en: 'See you later!' }, end: 'You took part in a group chat.' } }),
    wri: wr(122, 'reason', 'Write a message to a friend: you cannot come today. Give the reason and suggest another plan.', 20, ['An opening and a closing', '“Porque” or “por eso”', '“Entonces”, “pero” or “cuando”'], 'Hola, Luis: hoy no puedo ir al cine porque tengo que trabajar. Estoy muy cansada, por eso quiero descansar mañana. ¿Vamos el sábado o el domingo? Un abrazo, Emma', { use: ['porque', 'un abrazo'] }),
  },
  guide: [
    { h: 'Linking words', table: [['Spanish', 'English', 'Use'], ['y, e', 'and', 'adds'], ['o, u', 'or', 'choice'], ['pero', 'but', 'contrast'], ['porque', 'because', 'reason'], ['por eso, así que', 'so, that’s why', 'result'], ['entonces', 'then, so', 'next step'], ['cuando', 'when', 'time']] },
    { h: 'E and u', p: ['*E* comes before i- or hi-: *padres e hijos*. *U* comes before o- or ho-: *mujer u hombre*.', 'Before *hie-* it stays *y*: *agua y hielo* (water and ice).'] },
    { h: 'Message or letter?', p: ['Friends: *Hola*, *Un abrazo*, *Besos*. Formal: *Estimado señor Luna*, *Saludos*.', 'After the greeting, Spanish traditionally uses a colon.'] },
    { h: 'Accent or not?', p: ['*¿Cuándo vienes?* asks. *Cuando vienes, cocino* joins.'], warn: '“¿Cuándo?” and “cuando”, “qué” and “que”, “por qué” and “porque” all follow the same idea.' },
  ],
  refs: [book('N', '490–494', 'Conjunctions: y/e, o/u, pero, porque')],
  media: [
    vid('why', 'The little linking words', '4Gf4FIqaPzo', 'Learn the Spanish Conjunctions', 'Spanish With Liliana', 346, 'a1', 'en', 'Y, e, o, pero, porque and more, each with an example.', 'Say one sentence with “porque”.', ['When does y become e?']),
  ],
  nodes: [
    { key: 'join', type: 'think', title: 'Small changes for the ear', goal: 'Use y, e, o and u', min: 6, ex: 'jT j1 +o tea.gapPick english.gapPick seven.gapPick j2 english.typeEs butbusy.gapPick tea.tilesEs' },
    { key: 'why', type: 'lesson', title: 'Reason or result?', goal: 'Give reasons and results', min: 6, ex: 'rT +por_eso,entonces,cuando m3 raining.gapPick late.gapPick r1 r2 when.gapPick raining.tilesEs late.typeEs' },
    { key: 'write', type: 'lesson', title: 'Dear Ana', goal: 'Open and close a message', min: 6, ex: 'mT +querido,saludos,un_abrazo m1 m2 +mandar,foto,responder,mensaje_de_voz send.gapPick reply.gapPick send.tilesEs reply.typeEs' },
    { key: 'group', type: 'story', title: 'Ten or eleven?', goal: 'Read a chat', min: 6, ex: 'c1 c2 when.typeEn butbusy.typeEn', story: 'Marta: ¿Quién tiene la foto de ayer? = Who has yesterday’s photo?\nPablo: Yo. ¿Mando la buena o la mala? = Me. Shall I send the good one or the bad one?\nMarta: ¡La buena! = The good one!\nPablo: En la buena tú tienes los ojos cerrados. = In the good one, your eyes are closed.\nMarta: Entonces, ¿por qué es la buena? = Then why is it the good one?\nPablo: Porque yo salgo muy bien. = Because I look very good.\nMarta: ¡Por eso no te mando nada! = That’s why I never send you anything!' },
    { key: 'hear', type: 'listen', title: 'Voice messages', goal: 'Understand short voice messages', min: 6, ex: 'l1 l2 when.hearTiles late.dict seven.hearPick' },
    { key: 'talk', type: 'talk', title: 'The group chat', goal: 'Take part in a chat', min: 7, ex: 'butbusy.sayEs send.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: messages', goal: 'Join ideas in a message', min: 7, ex: 'j2 l1 english.typeEs late.typeEs when.typeEs r2 butbusy.typeEs raining.hearTiles send.gapType reply.typeEs' },
  ],
};

export const a1u26: UnitSrc = {
  id: 'a126', section: 'a1', title: 'For you, for me', es: 'Por y para', scenario: 'You choose presents and say who they are for.',
  goals: ['Say who and what something is for', 'Use por in common phrases', 'Say with me and with you'],
  concepts: `
para | para looks forward | Para points to a person, a purpose or a deadline: para ti, para comer, para el lunes. | forme, fromto | para ti / por ti
por | por looks back or through | Por gives the cause, the way through or the exchange: gracias por, por la calle, por diez pesos. | para, courtesy | gracias por / gracias para
withme | conmigo, contigo | Con + mí is one word, conmigo. Con + ti is contigo. The others stay apart: con él, con ella. | forme | conmigo / con mí`,
  words: `
para | intended for / in order to | prep |  | Es para ti. = It is for you. |  | para
por | because of / through / in exchange for | prep | | Gracias por todo. = Thank you for everything. | | por
conmigo | with me | pron | | ¿Vienes conmigo? = Are you coming with me? | | withme
contigo | with you | pron | | Voy contigo. = I am going with you. | | withme
ti | you (after for, without…) | pron | | No voy sin ti. = I’m not going without you. | note: Never has an accent. | withme
reloj | watch / clock | m | reloj | Es un reloj bonito. = It is a pretty watch. | | para
carta | letter (you send) | f |  | Es una carta para Luis. = It is a letter for Luis. |  | para
lunes | Monday | m | | Es para el lunes. = It is for Monday. | | para
parque | park | m | | Camino por el parque. = I walk through the park. | | por
ayuda | help | f | | Gracias por tu ayuda. = Thank you for your help. | | por
pagar | to pay | verb | | Pago veinte por el libro. = I am paying twenty for the book. | | por`,
  sents: `
foryou | Este regalo es {para} ti. / Este regalo es para usted. | This present is for you. / This gift is for you. | para | por, a | A person who receives: para.
purpose | Necesito un vaso {para} beber agua. / Necesito un vaso para tomar agua. | I need a glass to drink water. / I need a glass for drinking water. / I need a glass in order to drink water. | para | por, a | Purpose: para + basic verb.
deadline | Tengo que terminar esto {para} el lunes. / Tengo que terminar esto antes del lunes. / Debo terminar esto para el lunes. / Necesito terminar esto para el lunes. / Tengo que acabar esto para el lunes. / Para el lunes tengo que terminar esto. | I have to finish this by Monday. / I have to finish this for Monday. / I must finish this by Monday. / I need to finish this by Monday. | para | por, a | A deadline: para.
thanks | Gracias {por} tu ayuda. / Gracias por su ayuda. / Gracias por la ayuda. | Thank you for your help. / Thanks for your help. / Thanks for the help. | por | para, de | Thanks look back at the cause: por.
walk | Caminamos {por} el parque. / Estamos caminando por el parque. / Paseamos por el parque. | We walk through the park. / We are walking through the park. / We walk in the park. / We are walking in the park. / We walk around the park. | por | para, a |
pay | Pago diez pesos {por} las flores. / Pago 10 pesos por las flores. | I pay ten pesos for the flowers. / I am paying ten pesos for the flowers. / I pay 10 pesos for the flowers. | por | para, a | One thing in exchange for another: por.
withme | ¿Quieres venir {conmigo}? / ¿Quiere venir conmigo? | Do you want to come with me? / Would you like to come with me? | withme | con mí, contigo |
without | No quiero ir a la fiesta sin {ti}. / Sin ti no quiero ir a la fiesta. / No quiero ir sin ti a la fiesta. / No quiero ir a la fiesta sin usted. | I don't want to go to the party without you. / Without you I don't want to go to the party. | withme | tú, te | After “sin”: mí, ti.
phone | Hablo {por} teléfono con mi madre. / Estoy hablando por teléfono con mi madre. / Hablo con mi madre por teléfono. / Estoy hablando con mi madre por teléfono. | I am talking on the phone with my mother. / I'm talking to my mother on the phone. / I talk to my mother on the phone. / I am speaking on the phone with my mother. / I speak with my mother on the phone. / I talk on the phone with my mother. / I'm on the phone with my mother. / I am talking with my mother on the phone. / I am speaking to my mother on the phone. / I am talking on the phone to my mother. | por | para, con | `,
  items: {
    pT: te('Para looks forward', ['Think of an arrow. *Para* points to where something is going: a person, a goal, a date.'], 'Es para Ana. = It is for Ana. (person)\nEstudio para aprender. = I study to learn. (goal)\nEs para el lunes. = It is for Monday. (date)\nEl tren para Lima. = The train to Lima. (place)'),
    p1: ch(76, 'para', 'grammar', 'What do these uses of “para” share?', 'They all point to a goal or an end point* / They all give a cause / They are all about people', { fixed: true }),
    oT: te('Por looks back, or through', ['*Por* gives the cause behind something, the way through a place, or what you exchange.', 'Learn these as whole phrases: *por favor, por eso, por teléfono, por la mañana*.'], 'Gracias por el café. = Thank you for the coffee. (cause)\nCamino por la calle. = I walk along the street. (through)\nPago cinco por el pan. = I pay five for the bread. (exchange)'),
    o1: gp(63, 'por', 'Gracias {por: para, a} las flores. ¿Son {para: por, de} mí?', { mode: 'pick', prompt: 'Complete both gaps.', tag: 'preposition' }),
    o2: ch(78, 'por', 'grammar', '“I’m walking through the park.” Camino ___ el parque.', 'por* / para / con', { lang: 'es', tag: 'preposition' }),
    o3: ch(99, 'para', 'reading', '“Lo hago por Ana” and “Lo hago para Ana”. Which one can mean “for Ana’s sake, because of her”?', 'por Ana* / para Ana / neither', { lang: 'es', why: 'Por gives the reason. Para says who gets the result.' }),
    cT: te('With me, with you', ['After most small words, use *mí* and *ti*: *para mí*, *sin ti*.', 'With *con*, they melt together: *conmigo*, *contigo*.'], '¿Vienes conmigo? = Are you coming with me?\nVoy contigo. = I am going with you.\nVoy con ella. = I am going with her.'),
    c1: ch(77, 'withme', 'grammar', 'Your friend says: “¿Vienes conmigo?” You agree.', 'Sí, voy contigo.* / Sí, voy conmigo. / Sí, voy con tú.', { lang: 'es', tag: 'pronoun' }),
    c2: gp(60, 'withme', 'Esta carta es para {ti: tú, te} y el reloj es para {mí: yo, me}.', { prompt: 'Complete both gaps.', tag: 'pronoun' }),
    m1: mt(28, 'por', 'por favor=please; por teléfono=on the phone; por la mañana=in the morning; por eso=that’s why; para mí=for me; por aquí=around here', { prompt: 'Match the phrases.' }),
    l1: ch(39, 'para', 'listening', 'Who is the watch for?', 'his father* / his brother / himself', { stim: hear('Tengo dos regalos. El libro es para mi hermano y el reloj es para mi padre. ¡Para mí no hay nada!') }),
    l2: ch(45, 'por', 'listening', 'What does the woman thank Luis for?', 'his help with the move* / a present / a dinner', { stim: hear('Hola, Luis. Gracias por tu ayuda el sábado. ¡Mi casa nueva es muy bonita! La mesa grande está en la sala, por la ventana entra mucho sol. El viernes hago una cena para mis amigos. ¿Vienes?') }),
    r1: ch(97, 'para', 'reading', 'What is the green bag for?', 'carrying books* / a present / the beach', { stim: read('Marta compra dos bolsas. La bolsa roja es un regalo para su madre. La verde es para llevar sus libros. Paga treinta por las dos. “Gracias por su visita”, dice el vendedor.') }),
    r2: ty(102, 'por', 'reading', 'Complete with one word from the text: “Paga treinta ___ las dos.”', 'por', { stim: read('La bolsa verde es para llevar sus libros. Paga treinta por las dos.') }),
    shop: dl(107, 'para', 'Choose a present. Your answers decide what you buy.', 'You are in a small gift shop.', {
      a: { npc: { who: 'Vendedora', es: 'Buenas tardes. ¿Busca un regalo?', en: 'Good afternoon. Are you looking for a present?' }, ask: { goal: 'Say who it is for, with “para”.', need: [['para']], sample: 'Sí, es para mi hermano.', next: 'b' } },
      b: { npc: { who: 'Vendedora', es: '¿Un reloj o un libro?', en: 'A watch or a book?' }, options: [{ es: 'El reloj. ¿Cuánto cuesta?', ok: true, next: 'c' }, { es: 'El libro. Le gusta leer.', ok: true, next: 'e' }] },
      c: { npc: { who: 'Vendedora', es: 'Cuarenta. ¿Es para hoy?', en: 'Forty. Is it for today?' }, options: [{ es: 'No, es para el sábado.', ok: true, next: 'd' }, { es: 'No, es por el sábado.', ok: false, next: 'd' }] },
      e: { npc: { who: 'Vendedora', es: 'Este es muy bueno. Cuesta quince.', en: 'This one is very good. It costs fifteen.' }, options: [{ es: 'Perfecto. Gracias por la ayuda.', ok: true, next: 'd' }, { es: 'Perfecto. Gracias para la ayuda.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Vendedora', es: 'Aquí tiene. ¡Gracias por su visita!', en: 'Here you are. Thank you for your visit!' }, end: 'You bought a present and said who it is for.' } }),
    wri: wr(117, 'para', 'Write a short thank-you message for a present. Say what you will use it for.', 16, ['“Gracias por”', '“Para” + a verb', 'An opening and a closing'], 'Querida Ana: muchas gracias por el reloj. Es muy bonito y lo necesito para llegar temprano al trabajo. ¿Quieres tomar un café conmigo el sábado? Un abrazo, Luis', { use: ['gracias por', 'para'] }),
  },
  guide: [
    { h: 'Para', table: [['Use', 'Example'], ['person', 'un regalo para mi madre'], ['purpose', 'un vaso para beber'], ['deadline', 'para el lunes'], ['destination', 'el tren para Lima']], p: ['Test: can you say “intended for” or “in order to”? Use *para*.'] },
    { h: 'Por', table: [['Use', 'Example'], ['cause, thanks', 'gracias por venir'], ['through, along', 'por la calle'], ['exchange, price', 'diez pesos por el pan'], ['means', 'por teléfono, por correo'], ['parts of the day', 'por la mañana']] },
    { h: 'After small words', p: ['*para mí, sin ti, de él, a ella, por nosotros*, but *conmigo* and *contigo*.'], warn: '“Entre” is different: entre tú y yo.' },
    { h: 'More to come', p: ['These are the first uses. *Por* and *para* return at A2 and B1 with finer differences.'] },
  ],
  refs: [book('N', '376–378', 'Pronouns after prepositions'), book('N', '468–475', 'Por and para')],
  media: [
    vid('por', 'Para is an arrow', 'W0YaDMCycGc', 'POR vs PARA | Spanish Prepositions That Confuse Everyone', 'Spanish With Liliana', 441, 'a1', 'en', 'Para points forward to a goal. Por gives the reason or the price.', 'Say “this is for you” and “thanks for your help”.', ['Write one sentence with each word.']),
    vid('with', 'With me, with you', 'l29XtaZSSyY', 'PREPOSITIONAL PRONOUNS: How and when to use them in Spanish', 'MaestroKaplan', 231, 'a1', 'en', 'Mí, ti, conmigo and contigo in one short lesson.', 'Say “with me” in Spanish.', ['Which two forms are special?']),
  ],
  nodes: [
    { key: 'para', type: 'think', title: 'Para looks forward', goal: 'Say who and what it is for', min: 6, ex: 'pT p1 +para,reloj,carta,lunes foryou.gapPick purpose.gapPick w:reloj.label deadline.gapPick foryou.tilesEs purpose.typeEs' },
    { key: 'por', type: 'lesson', title: 'Por looks back', goal: 'Say thank you for, through and in exchange for', min: 6, ex: 'oT +por,parque,ayuda,pagar thanks.gapPick walk.gapPick o2 pay.gapPick m1 o1 thanks.typeEs' },
    { key: 'with', type: 'lesson', title: 'Come with me', goal: 'Use conmigo and contigo', min: 6, ex: 'cT +conmigo,contigo,ti withme.gapPick c1 without.gapPick c2 withme.tilesEs without.typeEs' },
    { key: 'bags', type: 'story', title: 'Two bags', goal: 'Follow a shopping trip', min: 6, ex: 'r1 r2 o3 deadline.typeEn phone.gapPick', story: 'Diego: Hola, abuela. Este regalo es para ti. = Hi, Grandma. This present is for you.\nAbuela: ¡Gracias! ¿Qué es? = Thank you! What is it?\nDiego: Es un reloj. Es para hablar por teléfono también. = It is a watch. It is for talking on the phone too.\nAbuela: ¿Hablar con el reloj? = Talk to the watch?\nDiego: Sí. Mira: llamas a mamá por aquí. = Yes. Look: you call Mum through here.\nAbuela: Muy bonito. ¿Y qué hora es? = Very nice. And what time is it?\nDiego: Ay… no sé. = Oh… I don’t know.' },
    { key: 'hear', type: 'listen', title: 'Who is it for?', goal: 'Understand thanks and presents', min: 6, ex: 'l1 l2 thanks.hearTiles foryou.dict walk.hearPick' },
    { key: 'talk', type: 'talk', title: 'The gift shop', goal: 'Buy a present', min: 7, ex: 'withme.sayEs phone.typeEs shop wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: for and with', goal: 'Choose por or para', min: 7, ex: 'o1 l1 foryou.typeEs purpose.typeEs thanks.typeEs c2 withme.typeEs pay.hearTiles walk.gapPick deadline.typeEs' },
  ],
};

export const a1u27: UnitSrc = {
  id: 'a127', section: 'a1', title: 'Everyday signs', es: 'Señales y avisos', scenario: 'You find your way through a building by reading the signs.',
  goals: ['Understand common signs', 'Know what is allowed', 'Say what people do in general'],
  concepts: `
sesign | se habla, se vende | Se + verb says what is done, without saying who: se habla español. | reflexive | se habla / habla
infsign | Instructions on signs | Signs often use the basic verb: no fumar, empujar. They speak to everyone. | should, sesign | no fumar / no fumo
allowed | se puede | ¿Se puede…? asks whether something is allowed: ¿Se puede entrar? | can, sesign | se puede / puedo`,
  words: `
abierto | open | adj | | El museo está abierto. = The museum is open. | | sesign
cerrado | closed | adj | | El banco está cerrado. = The bank is closed. | | sesign
entrada | entrance / ticket | f | | La entrada está allí. = The entrance is there. | | sesign
salida | exit | f | | ¿Dónde está la salida? = Where is the exit? | | sesign
empujar | to push | verb | | Empujar. = Push. | | infsign
jalar | to pull | verb | | Jalar. = Pull. | note: In Spain and some other countries: tirar. | infsign | tirar / halar
prohibido | forbidden | adj | | Está prohibido entrar. = Entry is forbidden. | | allowed
fumar | to smoke | verb | | No fumar. = No smoking. | | infsign
vender | to sell | verb | | Se vende esta casa. = This house is for sale. | | sesign
alquilar | to rent | verb |  | Se alquila un cuarto. = Room for rent. | note: Mexico says “rentar”. | sesign | rentar / arrendar
gratis | free (of charge) | adj | | La entrada es gratis. = Entry is free. | | allowed
entrar | to go in / to enter | verb | | ¿Se puede entrar? = Can we go in? | | allowed`,
  sents: `
speak | Aquí {se} habla español. / Se habla español aquí. / Se habla español. | Spanish is spoken here. / We speak Spanish here. / They speak Spanish here. / Spanish spoken here. | sesign | es, le | No one in particular: se.
rent | Se {alquila} un cuarto cerca de la estación. / Se alquila cuarto cerca de la estación. / Se renta un cuarto cerca de la estación. / Se alquila una habitación cerca de la estación. / Se alquila habitación cerca de la estación. / Se renta cuarto cerca de la estación. / Cerca de la estación se alquila un cuarto. | Room for rent near the station. / A room is for rent near the station. / There is a room for rent near the station. / A room for rent near the station. / Room to rent near the station. | sesign | alquilo, alquilar | 
photos | ¿{Se} pueden tomar fotos aquí? / ¿Se puede tomar fotos aquí? / ¿Aquí se pueden tomar fotos? / ¿Aquí se puede tomar fotos? / ¿Se pueden sacar fotos aquí? / ¿Se puede sacar fotos aquí? / ¿Se pueden hacer fotos aquí? / ¿Se puede hacer fotos aquí? / ¿Está permitido tomar fotos aquí? / ¿Puedo tomar fotos aquí? / ¿Podemos tomar fotos aquí? / ¿Puedes tomar fotos aquí? | Are you allowed to take photos here? / Can you take photos here? / Can I take photos here? / Can we take photos here? / Is it allowed to take photos here? / Is it OK to take photos here? | allowed | Es, Te | Asking what is allowed in general.
smoke | Está {prohibido} fumar en el hotel. / En el hotel está prohibido fumar. / Prohibido fumar en el hotel. / Fumar está prohibido en el hotel. / Fumar en el hotel está prohibido. / No se puede fumar en el hotel. | Smoking is forbidden in the hotel. / It is forbidden to smoke in the hotel. / Smoking is not allowed in the hotel. / Smoking is prohibited in the hotel. / You can't smoke in the hotel. / It is prohibited to smoke in the hotel. / It is not allowed to smoke in the hotel. | allowed | abierto, cerrado | 
open | El museo está {abierto} de diez a seis. / El museo está abierto de las diez a las seis. / El museo abre de diez a seis. / El museo está abierto desde las diez hasta las seis. / El museo está abierto de 10 a 6. | The museum is open from ten to six. / The museum is open from ten until six. / The museum is open from 10 to 6. | sesign | abierta, abrir | 
closed | La tienda está {cerrada} los domingos. / Los domingos la tienda está cerrada. / La tienda cierra los domingos. | The shop is closed on Sundays. / The store is closed on Sundays. / On Sundays the shop is closed. | sesign | cerrado, cerrar | La tienda, so “cerrada”.
free | La {entrada} es gratis para los niños. / Para los niños la entrada es gratis. / La entrada es gratuita para los niños. / La entrada es gratis para niños. | Entry is free for children. / Admission is free for children. / Entrance is free for children. / The entrance is free for children. / The ticket is free for children. | allowed | salida, entrar | 
exit | Perdón, ¿dónde está la {salida}? / Disculpe, ¿dónde está la salida? / Perdón, ¿dónde queda la salida? | Excuse me, where is the exit? / Sorry, where is the exit? / Excuse me, where is the way out? | sesign | salir, sale | 
eat | En esta tienda no se {puede} comer. / No se puede comer en esta tienda. / No puedes comer en esta tienda. / Está prohibido comer en esta tienda. | You can't eat in this shop. / You cannot eat in this store. / You can't eat in this store. / You are not allowed to eat in this shop. / Eating is not allowed in this shop. / Eating is not allowed in this store. / You are not allowed to eat in this store. | allowed | puedo, puedes | `,
  items: {
    sT: te('Nobody in particular', ['*Se* + verb hides the person. It does not matter who.', 'You know this pattern already: *¿Cómo se dice?* means “how does one say?”'], 'Se habla español. = Spanish is spoken.\nSe vende casa. = House for sale.\n¿Cómo se dice “exit”? = How do you say “exit”?'),
    s1: ch(99, 'sesign', 'reading', 'A sign on a window says “Se alquila”. What does it tell you?', 'The place is for rent* / The place is for sale / The place is closed', { why: 'Alquilar is to rent, vender is to sell.' }),
    s2: ty(82, 'sesign', 'grammar', 'Make a sign from “Hablamos inglés.” Start with “Se”.', 'Se habla inglés. / Se habla inglés'),
    iT: te('Signs speak in basic verbs', ['Compare the sign with the normal sentence. What form do signs use?'], 'Empujar = Push\nJalar = Pull\nNo fumar = No smoking\nNo tocar = Do not touch'),
    i1: ch(76, 'infsign', 'grammar', 'Which form do these signs use?', 'the basic form of the verb* / the “tú” form / the “yo” form', { fixed: true }),
    i2: ch(108, 'infsign', 'reading', 'The door will not open when you push. Which word should you look for?', 'JALAR* / EMPUJAR / ENTRADA', { lang: 'es' }),
    i3: ch(99, 'infsign', 'reading', 'You are in a museum. The sign says “NO TOCAR”. What must you not do?', 'touch things* / play music / take photos', { why: 'Tocar means both to touch and to play an instrument. Here only one makes sense.' }),
    aT: te('Is it allowed?', ['*¿Se puede?* is the polite way to ask before you do something.', '*¿Se puede?* on its own, at a door, means “May I come in?”'], '¿Se puede entrar? = Can one go in?\nNo se puede. = It is not allowed.\nEstá prohibido. = It is forbidden.'),
    a1: gp(68, 'allowed', '¿{Se: Me, Es} puede entrar? No, está {cerrado: abierto, gratis}.', { prompt: 'Complete the dialogue at the door.' }),
    m1: mt(22, 'sesign', 'abierto=open; cerrado=closed; entrada=entrance; salida=exit; empujar=push; jalar=pull', { prompt: 'Match the signs.' }),
    l1: ch(39, 'sesign', 'listening', 'When is the museum closed?', 'on Mondays* / on Sundays / on Saturdays', { stim: hear('El museo está abierto de martes a domingo, de diez a seis. Los lunes está cerrado. La entrada es gratis para los niños.') }),
    l2: ch(41, 'allowed', 'listening', 'True or false: you can take photos in the museum.', 'True* / False', { fixed: true, stim: hear('Buenos días. En este museo se pueden tomar fotos, pero no se puede comer ni beber. Gracias.') }),
    l3: ch(43, 'allowed', 'listening', 'Listen to the question. Which is a good answer?', 'No, aquí está prohibido.* / No, está a la derecha. / Sí, son las seis.', { lang: 'es', stim: hear('¿Se puede fumar aquí?') }),
    r1: ch(97, 'sesign', 'reading', 'You want to stay for two months and you have a cat. Which advert suits you?', 'the second* / the first / neither', { fixed: true, stim: read('1. Se alquila cuarto en casa de familia. Cerca del metro. No se puede fumar. No se admiten animales. — 2. Se alquila apartamento pequeño, de uno a seis meses. Tranquilo, con mucha luz. Animales, sí.') }),
    r2: ch(103, 'sesign', 'reading', '¿Qué está cerca del primer cuarto?', 'El metro.* / Un museo. / La playa.', { lang: 'es', stim: read('Se alquila cuarto en casa de familia. Cerca del metro. No se puede fumar.') }),
    guard: dl(110, 'allowed', 'Find out what is allowed in the museum.', 'You stand at the entrance.', {
      a: { npc: { who: 'Guardia', es: 'Buenos días. La entrada es gratis hoy.', en: 'Good morning. Entry is free today.' }, ask: { goal: 'Ask if you can take photos.', need: [['puede', 'pueden', 'puedo', 'podemos', 'permitido'], ['foto', 'fotos']], sample: 'Gracias. ¿Se pueden tomar fotos?', next: 'b' } },
      b: { npc: { who: 'Guardia', es: 'Sí, pero no se puede tocar nada.', en: 'Yes, but you can’t touch anything.' }, ask: { goal: 'Ask what time the museum closes, or how long it is open.', need: [['hora', 'cuándo', 'hasta'], ['cierra', 'cierran', 'abierto', 'cerrado', 'abre', 'abren']], sample: '¿Hasta qué hora está abierto?', next: 'c' } },
      c: { npc: { who: 'Guardia', es: 'Hasta las seis.', en: 'Until six.' }, ask: { goal: 'Thank him.', need: [['gracias']], sample: 'Muchas gracias.', next: 'd' } },
      d: { npc: { who: 'Guardia', es: 'De nada. ¡Buena visita!', en: 'You’re welcome. Enjoy your visit!' }, end: 'You know the rules of the museum.' } }),
    wri: wr(116, 'infsign', 'Write four rules for your home or workplace, as signs.', 12, ['One with “No” + a basic verb', 'One with “Se” or “No se puede”', 'One with an opening time or a day'], 'No fumar en la cocina. No se puede comer en la sala. Abierto de lunes a viernes. Se habla español.', { use: ['no', 'se'] }),
  },
  guide: [
    { h: 'Signs you will see', table: [['Sign', 'Meaning'], ['ABIERTO, CERRADO', 'open, closed'], ['ENTRADA, SALIDA', 'entrance, exit'], ['EMPUJE, EMPUJAR', 'push'], ['JALE, TIRE', 'pull'], ['PROHIBIDO EL PASO', 'no entry'], ['FUERA DE SERVICIO', 'out of order'], ['BAÑOS, ASEOS, SERVICIOS', 'toilets'], ['CAJA', 'checkout'], ['SE VENDE, SE ALQUILA', 'for sale, for rent']] },
    { h: 'Se', p: ['*Se habla inglés* says that English is spoken, not who speaks it.', 'With a plural thing, the verb is often plural: *Se venden libros.*'] },
    { h: 'Asking permission', p: ['*¿Se puede?* asks about the rule. *¿Puedo?* asks about you.'], warn: 'In Mexico “tirar” is to throw away, and the door says “jale”. In Spain the door says “tirar”.' },
    { h: 'Open and closed', p: ['They describe a state, so use *estar*, and they agree: *la tienda está abierta*.'] },
  ],
  refs: [book('N', '215–219', 'Se for general statements'), book('N', '504–510', 'Infinitives in instructions')],
  media: [
    vid('se', 'What is se doing here?', 'ndxsrGD7b-8', 'Understanding "SE" in Spanish: Reflexive, Passive, and Impersonal Constructions EXPLAINED', 'Learn Spanish with Spanish55', 237, 'a1', 'en', 'From “myself” verbs to “Spanish is spoken”. The last kind is the one you see on signs.', 'Say “Spanish is spoken here”.', ['Say “Spanish is spoken in many countries”.']),
  ],
  nodes: [
    { key: 'open', type: 'lesson', title: 'Open or closed?', goal: 'Read the signs on a door', min: 6, ex: '+abierto,cerrado,entrada,salida open.gapPick closed.gapPick exit.gapPick +empujar,jalar m1 i2 exit.tilesEs closed.typeEs' },
    { key: 'se', type: 'lesson', title: 'Spanish spoken here', goal: 'Understand se on signs', min: 6, ex: 'sT +vender,alquilar speak.gapPick s1 rent.gapPick s2 speak.tilesEs speak.typeEs' },
    { key: 'inf', type: 'think', title: 'Signs give orders', goal: 'Find the form signs use', min: 6, ex: 'iT i1 +fumar,prohibido,gratis,entrar i3 smoke.gapPick free.gapPick smoke.tilesEs' },
    { key: 'ads', type: 'story', title: 'Room for rent', goal: 'Compare two adverts', min: 6, ex: 'aT a1 r1 r2 eat.gapPick rent.typeEn', story: 'Emma: Mira, un apartamento. “Se alquila. Barato.” = Look, a flat. “For rent. Cheap.”\nLuis: ¿Se puede ver? = Can we see it?\nEmma: Sí, está abierto. Entra. = Yes, it’s open. Go in.\nLuis: No puedo abrir la puerta. = I can’t open the door.\nEmma: Dice “jalar”. = It says “pull”.\nLuis: ¡Ah! … ¿Dónde está la cocina? = Ah! … Where is the kitchen?\nEmma: Detrás de la cama. = Behind the bed.\nLuis: Ahora sé por qué es barato. = Now I know why it is cheap.' },
    { key: 'hear', type: 'listen', title: 'Museum rules', goal: 'Understand what is allowed', min: 6, ex: 'l1 l2 l3 open.hearTiles smoke.dict free.hearPick' },
    { key: 'talk', type: 'talk', title: 'At the entrance', goal: 'Ask what is allowed', min: 7, ex: 'photos.gapPick photos.sayEs eat.typeEs guard wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: signs', goal: 'Read signs and ask for permission', min: 7, ex: 'a1 l1 speak.typeEs photos.typeEs closed.typeEs i3 open.typeEs free.hearTiles smoke.gapType exit.typeEs' },
  ],
};

export const a1u28: UnitSrc = {
  id: 'a128', section: 'a1', title: 'A1 summit', es: 'La cumbre A1', scenario: 'You spend a whole day in a Spanish-speaking town.',
  goals: ['Arrive, check in and get around', 'Eat, shop and make plans', 'Put all of A1 together'],
  concepts: `
arrive | Arriving | Join what you know: Tengo una reserva, me llamo…, ¿a qué hora es el desayuno? | tener, reflexive, isthere | reserva / reservado
aday | A whole day | Tell a day in order: primero, después, por la tarde, por la noche. | reflexive, plans, reason | después / antes
solve | Solving problems | Say what is wrong and what you need: no funciona, está frío, necesito otro. | need, bringme, doubleneg | no funciona / no trabaja`,
  words: `
viaje | trip / journey | m | | Es un viaje largo. = It is a long trip. | | arrive
maleta | suitcase | f | | Mi maleta es pequeña. = My suitcase is small. | note: Also “valija” in Argentina. | arrive | valija
pasaporte | passport | m | | Aquí está mi pasaporte. = Here is my passport. | | arrive
reserva | booking / reservation | f | | Tengo una reserva. = I have a booking. | note: In much of Latin America: reservación. | arrive | reservación
habitación | (hotel) room | f | | La habitación es bonita. = The room is nice. | | arrive | cuarto
tarjeta | card | f | | ¿Puedo pagar con tarjeta? = Can I pay by card? | | solve
efectivo | cash | m | | Pago en efectivo. = I pay in cash. | | solve
funciona | it works | verb | | El teléfono no funciona. = The phone doesn’t work. | note: From “funcionar”. “Trabajar” is mostly for people. | solve
otro | another / other | adj |  | Quiero otro café. = I want another coffee. | note: Never “un otro”. | solve | otra
mapa | map | m | | El mapa está en la mesa. = The map is on the table. | note: Masculine, although it ends in -a. | aday`,
  sents: `
booking | Tengo una {reserva} para dos noches. / Tengo una reservación para dos noches. / Tengo reserva para dos noches. / Tengo una reserva por dos noches. | I have a booking for two nights. / I have a reservation for two nights. | arrive | reservo, cuenta | 
breakfast | ¿A qué hora {es} el desayuno? / ¿A qué hora se sirve el desayuno? / ¿A qué hora sirven el desayuno? / ¿Cuándo es el desayuno? | What time is breakfast? / At what time is breakfast? / When is breakfast? / What time is breakfast served? | arrive | está, hay | When an event takes place: ser.
card | ¿{Puedo} pagar con tarjeta? / ¿Se puede pagar con tarjeta? / ¿Puedo pagar con la tarjeta? | Can I pay by card? / Can I pay with a card? / Can I pay with card? / May I pay by card? / Could I pay by card? | solve | Puede, Poder |
shower | La ducha no {funciona}. / No funciona la ducha. / La regadera no funciona. | The shower doesn't work. / The shower isn't working. / The shower does not work. / The shower is not working. | solve | trabaja, funciono | Machines “funcionan”. People “trabajan”.
another | Necesito {otra} toalla, por favor. / Necesito una toalla más, por favor. / Por favor, necesito otra toalla. | I need another towel, please. / I need one more towel, please. / Please, I need another towel. | solve | una otra, otro | Never “una otra”.
plan | Primero voy al museo y después {quiero} comer algo. / Primero voy al museo y luego quiero comer algo. / Voy primero al museo y después quiero comer algo. / Primero voy a ir al museo y después quiero comer algo. | First I am going to the museum and then I want to eat something. / First I'm going to the museum and afterwards I want to eat something. / First I go to the museum and then I want to eat something. / First I am going to the museum, then I want to eat something. | aday | quiere, tengo | 
likes | Me gusta mucho esta ciudad {porque} la gente es simpática. / Esta ciudad me gusta mucho porque la gente es simpática. / Me gusta mucho esta ciudad porque la gente es amable. / Me encanta esta ciudad porque la gente es simpática. / Me encanta esta ciudad porque la gente es amable. / Me gusta esta ciudad mucho porque la gente es simpática. / Esta ciudad me gusta mucho porque la gente es amable. | I really like this city because the people are nice. / I like this city a lot because the people are nice. / I like this city very much because the people are nice. / I love this city because the people are nice. / I really like this city because the people are friendly. | aday | por eso, cuando | 
nobody | No conozco a {nadie}, pero hablo un poco de español. | I don't know anyone, but I speak a little Spanish. / I don't know anybody, but I speak a little Spanish. / I don't know anyone, but I speak a bit of Spanish. / I know nobody, but I speak a little Spanish. / I know no one, but I speak a little Spanish. | aday | nada, alguien | 
train | El tren de mañana {sale} a las siete y cuarto. / Mañana el tren sale a las siete y cuarto. / El tren sale mañana a las siete y cuarto. / El tren de mañana sale a las siete y quince. / Mañana el tren sale a las siete y quince. / El tren sale mañana a las siete y quince. / Mañana sale el tren a las siete y cuarto. / El tren de mañana sale a las 7:15. | Tomorrow's train leaves at quarter past seven. / Tomorrow the train leaves at quarter past seven. / Tomorrow the train leaves at a quarter past seven. / The train tomorrow leaves at seven fifteen. / Tomorrow the train leaves at seven fifteen. / The train leaves tomorrow at quarter past seven. / Tomorrow's train leaves at a quarter past seven. / Tomorrow's train leaves at seven fifteen. / Tomorrow's train leaves at 7:15. | aday | salgo, salida | `,
  items: {
    aT: te('You can do this', ['This unit teaches few new words. It asks you to use what you have.', 'At a hotel desk you need four things: a greeting, your name, *tengo una reserva*, and questions.'], 'Buenas tardes. Tengo una reserva. = Good afternoon. I have a booking.\nMe llamo Emma Luna. = My name is Emma Luna.\n¿Hay un mapa de la ciudad? = Is there a map of the city?'),
    a1: ch(105, 'arrive', 'reading', 'The receptionist asks: “¿Me da su pasaporte, por favor?” What do you say?', 'Sí, aquí está.* / Sí, soy yo. / No, gracias.', { lang: 'es' }),
    a2: gp(69, 'arrive', 'Me {llamo: llama, llamas} Pablo. {Soy: Estoy, Es} de Chile y {tengo: soy, estoy} una reserva para {mí: yo, mi} y mi mujer.', { prompt: 'Complete the check-in.' }),
    a3: mt(30, 'arrive', 'maleta=suitcase; pasaporte=passport; reserva=booking; habitación=room; tarjeta=card; efectivo=cash; mapa=map; viaje=trip', { continuous: true, prompt: 'Match the travel words.' }),
    pT: te('When something is wrong', ['Say what is wrong, then what you need. Keep it polite and short.'], 'La ducha no funciona. = The shower doesn’t work.\nNo hay toallas. = There are no towels.\nNecesito otra llave. = I need another key.\n¿Me puede ayudar? = Can you help me?'),
    p1: ch(84, 'solve', 'grammar', 'You want one more coffee. What do you say?', 'Otro café, por favor.* / Un otro café, por favor. / Otra café, por favor.', { lang: 'es', why: '“Otro” never takes “un”.' }),
    p2: ch(85, 'solve', 'grammar', 'El teléfono no ___.', 'funciona* / trabaja / hace', { lang: 'es' }),
    p3: ty(88, 'solve', 'grammar', 'Your key does not work. Complete: “Necesito ___ llave.” (another)', 'otra', { strict: true, tag: 'gender' }),
    d1: ch(101, 'aday', 'reading', 'What comes next? “Por la mañana vamos al museo. Comemos a las dos. Por la tarde…”', 'caminamos por el parque.* / desayunamos en el hotel. / nos despertamos.', { lang: 'es' }),
    d2: ch(75, 'aday', 'grammar', 'Which sentence has no mistake?', 'La gente es muy simpática.* / La gente son muy simpáticos. / Las gente es muy simpática.', { lang: 'es', tag: 'number' }),
    d3: gp(60, 'aday', 'Me {levanto: levanta, levantas} temprano, {salgo: salo, sale} del hotel y {voy: va, vengo} a la playa a pie.', { prompt: 'You are telling a friend about your day.', tag: 'verb-person' }),
    l1: ch(45, 'arrive', 'listening', 'Which room does the guest get?', 'number twelve, on the second floor* / number two, on the first floor / number twelve, on the first floor', { stim: hear('Buenas noches. Tengo una reserva para tres noches. Me llamo Diego Sol. Muy bien, señor Sol. Su habitación es la número doce. Está en el segundo piso, a la derecha. El desayuno es de siete a diez.') }),
    l2: ch(39, 'arrive', 'listening', 'When can he have breakfast?', 'from seven to ten* / from eight to ten / at any time', { stim: hear('Su habitación está en el segundo piso. El desayuno es de siete a diez, al lado de la entrada.') }),
    l3: ch(45, 'aday', 'listening', 'What is Emma going to do tomorrow?', 'take the train to the mountains* / go to the beach / rest at the hotel', { stim: hear('¡Hola, mamá! La ciudad es muy bonita. Hoy hace sol y estoy en la playa. Me duelen los pies, pero estoy contenta. Esta noche ceno con dos chicas de Chile. Mañana salgo temprano, porque voy a la montaña en tren.') }),
    r1: ch(97, 'aday', 'reading', 'Why does Emma not buy the red bag?', 'She can’t pay by card there* / It is too small / It is not a gift', { stim: read('Querida Ana: estoy en Lima. Todos los días me levanto a las ocho y camino por la ciudad. Hoy hay un mercado en la plaza. Me gusta una bolsa roja, pero no se puede pagar con tarjeta y no tengo efectivo. Mañana voy otra vez, porque quiero comprar algo para ti. Un abrazo, Emma') }),
    r2: ch(98, 'aday', 'reading', 'What is Emma probably going to do before she returns to the market?', 'get some cash* / buy a new card / write another letter', { stim: read('Me gusta una bolsa roja, pero no se puede pagar con tarjeta y no tengo efectivo. Mañana voy otra vez, porque quiero comprar algo para ti.') }),
    sum: wr(119, 'aday', 'In Spanish, sum up Emma’s postcard for Luis, who has not read it.', 14, ['Where Emma is', 'What she likes', 'Why she cannot buy it'], 'Emma está en Lima. Le gusta una bolsa roja, pero no tiene efectivo. Mañana va otra vez al mercado.', { stim: read('Querida Ana: estoy en Lima. Hoy hay un mercado en la plaza. Me gusta una bolsa roja, pero no se puede pagar con tarjeta y no tengo efectivo. Mañana voy otra vez. Un abrazo, Emma') }),
    desk: dl(114, 'arrive', 'Check in, ask about breakfast and report a problem.', 'You arrive at a small hotel in the evening.', {
      a: { npc: { who: 'Recepción', es: 'Buenas noches. ¿En qué puedo ayudar?', en: 'Good evening. How can I help?' }, ask: { goal: 'Say you have a booking.', need: [['reserva', 'reservación']], sample: 'Buenas noches. Tengo una reserva.', next: 'b' } },
      b: { npc: { who: 'Recepción', es: 'Muy bien. ¿Cómo se llama?', en: 'Very good. What is your name?' }, ask: { goal: 'Give your name in a full sentence.', need: [['llamo', 'soy', 'nombre']], sample: 'Me llamo Emma Luna.', next: 'c' } },
      c: { npc: { who: 'Recepción', es: 'Aquí está su llave. Habitación doce.', en: 'Here is your key. Room twelve.' }, ask: { goal: 'Ask what time breakfast is.', need: [['hora', 'cuándo'], ['desayuno', 'desayunar']], sample: '¿A qué hora es el desayuno?', next: 'd' } },
      d: { npc: { who: 'Recepción', es: 'De siete a diez. … ¿Todo bien en la habitación?', en: 'From seven to ten. … Is everything all right in the room?' }, ask: { goal: 'Say that something does not work, or that something is missing.', need: [['no funciona', 'no funcionan', 'no hay', 'necesito', 'frío', 'fría', 'falta', 'faltan', 'no tengo', 'no tenemos', 'no sirve', 'no abre', 'no cierra', 'roto', 'rota', 'sucio', 'sucia', 'problema']], sample: 'No, la ducha no funciona.', next: 'e' } },
      e: { npc: { who: 'Recepción', es: 'Lo siento mucho. Le damos otra habitación.', en: 'I’m very sorry. We’ll give you another room.' }, end: 'You checked in and solved a problem.' } }),
    dinner: dl(112, 'aday', 'Get to know someone over dinner. Answer in your own words.', 'You share a table with Pablo.', {
      a: { npc: { who: 'Pablo', es: '¡Hola! ¿De dónde eres y qué haces aquí?', en: 'Hi! Where are you from and what are you doing here?' }, ask: { goal: 'Say where you are from in a full sentence.', need: [['soy', 'vengo', 'vivo']], sample: 'Soy de Canadá. Estoy de viaje.', next: 'b' } },
      b: { npc: { who: 'Pablo', es: '¿Te gusta la ciudad? ¿Por qué?', en: 'Do you like the city? Why?' }, ask: { goal: 'Say whether you like it, and give a reason with “porque”.', need: [['gusta', 'gustan', 'sí', 'no', 'encanta'], ['porque']], sample: 'Sí, me gusta mucho porque la gente es simpática.', next: 'c' } },
      c: { npc: { who: 'Pablo', es: '¿Qué vas a hacer mañana?', en: 'What are you going to do tomorrow?' }, ask: { goal: 'Name a plan.', need: [['voy', 'quiero', 'tengo', 'puedo', 'vamos', 'salgo']], sample: 'Voy a la montaña en tren.', next: 'd' } },
      d: { npc: { who: 'Pablo', es: '¡Yo también! ¿Vamos juntos?', en: 'Me too! Shall we go together?' }, options: [{ es: 'Sí, claro. Vienes conmigo.', ok: true, next: 'e' }, { es: 'Sí, claro. Vienes con mí.', ok: false, next: 'e' }] },
      e: { npc: { who: 'Pablo', es: '¡Genial! El tren sale a las siete y cuarto.', en: 'Great! The train leaves at quarter past seven.' }, end: 'You had a real conversation and made a plan.' } }),
    wri: wr(118, 'aday', 'Write a postcard from a town you know or imagine. Say what it is like, what you do each day, and what you are going to do tomorrow.', 30, ['The weather or the place', 'Your day in order', 'A plan with “voy a”', 'An opening and a closing'], 'Querida Ana: estoy en una ciudad muy bonita cerca de la playa. Hace mucho sol. Por la mañana desayuno en el hotel y después camino por el parque. Por la tarde leo o nado. Mañana voy a comprar un regalo para ti. Un abrazo, Luis', { use: ['voy a', 'después'] }),
  },
  guide: [
    { h: 'What you can do now', p: ['Introduce yourself, ask the way, order a meal, buy clothes and tickets, make plans, describe your day, and say what is wrong.', 'If something here feels shaky, open its unit again from the trail. That is part of the climb.'] },
    { h: 'A verb check', table: [['Verb', 'yo', 'nosotros'], ['ser', 'soy', 'somos'], ['estar', 'estoy', 'estamos'], ['tener', 'tengo', 'tenemos'], ['ir', 'voy', 'vamos'], ['hacer', 'hago', 'hacemos'], ['poder', 'puedo', 'podemos'], ['querer', 'quiero', 'queremos'], ['salir', 'salgo', 'salimos'], ['decir', 'digo', 'decimos'], ['pedir', 'pido', 'pedimos']] },
    { h: 'At a hotel', table: [['Spanish', 'English'], ['Tengo una reserva.', 'I have a booking.'], ['¿Está incluido el desayuno?', 'Is breakfast included?'], ['La ducha no funciona.', 'The shower doesn’t work.'], ['¿Me da otra toalla?', 'Can you give me another towel?']], warn: '“Otro” never takes “un”: otro café, otra toalla.' },
    { h: 'What comes next', p: ['A2 brings the past: what you did yesterday, last week and as a child.'] },
  ],
  refs: [book('B', '45–78', 'Ser, estar and questions in review'), book('N', '38–54', 'Tener and stem-changing verbs in review')],
  media: [
    vid('day', 'A day at Café Luna', 'f946bUZ3Y0E', 'A1/A2 Spanish Story: la cafeteria 🇪🇸 Spanish Listening Practice for Beginners', 'The Comprehension Lab (ES)', 310, 'a1', 'es', 'Sofía tells about her working day, slowly and all in Spanish. A good test before the checkpoint.', 'Do not translate. Aim to follow the main idea.', ['When does the café open, and who comes first?']),
  ],
  nodes: [
    { key: 'arrive', type: 'lesson', title: 'Checking in', goal: 'Arrive at a hotel', min: 7, ex: 'aT +reserva,habitación,maleta,pasaporte,viaje booking.gapPick a1 breakfast.gapPick a2 booking.tilesEs breakfast.typeEs' },
    { key: 'fix', type: 'lesson', title: 'It doesn’t work', goal: 'Report a problem', min: 7, ex: 'pT +funciona,otro,tarjeta,efectivo,mapa shower.gapPick p2 another.gapPick p1 a3 card.tilesEs p3 shower.typeEs' },
    { key: 'day', type: 'review', title: 'A day out', goal: 'Tell a whole day', min: 7, ex: 'd3 d1 d2 plan.gapPick train.gapPick likes.tilesEs plan.typeEs nobody.typeEs' },
    { key: 'card', type: 'story', title: 'A card from Lima', goal: 'Read a postcard and pass it on', min: 7, ex: 'r1 r2 likes.typeEn sum', story: 'Emma: Buenos días. ¿Cuánto cuesta esta bolsa? = Good morning. How much is this bag?\nVendedor: Treinta. Es muy bonita, ¿verdad? = Thirty. It’s very pretty, isn’t it?\nEmma: Sí. Es para una amiga. ¿Puedo pagar con tarjeta? = Yes. It’s for a friend. Can I pay by card?\nVendedor: No, lo siento. Solo efectivo. = No, I’m sorry. Only cash.\nEmma: ¿Hay un banco cerca? = Is there a bank nearby?\nVendedor: Sí, siga todo recto y gire a la izquierda. = Yes, go straight on and turn left.\nEmma: ¿Está abierto? = Is it open?\nVendedor: Hoy es domingo… = Today is Sunday…\nEmma: Entonces, ¡hasta mañana! = See you tomorrow, then!' },
    { key: 'hear', type: 'listen', title: 'Room twelve', goal: 'Understand a longer conversation', min: 7, ex: 'l1 l2 l3 train.dict card.hearTiles shower.hearMc' },
    { key: 'talk', type: 'talk', title: 'Dinner with Pablo', goal: 'Talk freely about yourself', min: 8, ex: 'desk dinner card.sayEs' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: the A1 summit', goal: 'Show what you can do at A1', min: 10, ex: 'a2 l3 booking.typeEs breakfast.typeEs card.typeEs d3 another.typeEs nobody.typeEs plan.hearTiles train.typeEs likes.typeEs wri' },
  ],
};
