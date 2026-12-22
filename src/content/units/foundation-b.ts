import { book, ch, dl, en, es, gp, hear, LT, mt, read, sp, talk, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

/** Any natural way to say where you are from. */
const ORIGIN = [['de', 'del', 'canadiense', 'estadounidense', 'americano', 'americana', 'inglés', 'inglesa', 'británico', 'británica', 'irlandés', 'irlandesa', 'australiano', 'australiana']];

export const f5: UnitSrc = {
  id: 'f5', section: 'foundation', title: 'Who are you?', es: 'Soy, eres, es', scenario: 'You tell people who you are and where you come from.',
  goals: ['Say who you are and where you are from', 'Talk about jobs and nationality', 'Choose between tú and usted'],
  concepts: `
ser | ser: soy, eres, es, somos, son | “Ser” identifies: who or what something is, where it is from, what it is like. | is | ser / estar
subject | yo, tú, él, ella… | The verb already shows the person, so these words are mostly for contrast or emphasis. | ser | tú / tu; él / el
origin | De dónde eres | “De” marks where someone is from. In Spanish it goes before the question word. | ser |
register | tú and usted | “Tú” is friendly. “Usted” is polite and takes the same verb form as he or she. | subject |`,
  words: `
soy | I am | verb | | Soy de Canadá. = I am from Canada. | | ser
eres | you are (friendly) | verb | | ¿Eres Marta? = Are you Marta? | | ser
somos | we are | verb | | Somos amigos. = We are friends. | | ser
son | they are / you all are | verb | | Son de Lima. = They are from Lima. | | ser
amigo | friend | m |  | Luis es mi amigo. = Luis is my friend. | note: A female friend is “una amiga”. | ser | amiga
médica | doctor (woman) | f | medica | Ana es médica. = Ana is a doctor. | note: A male doctor is “médico”. | ser | doctora
estudiante | student | m | | Soy estudiante. = I am a student. | note: The same word for men and women: el / la estudiante. | ser
de | from / of | prep | | Soy de México. = I am from Mexico. | | origin
dónde | where | adv | | ¿De dónde eres? = Where are you from? | | origin
usted | you (polite) | pron | | ¿Usted es la señora Díaz? = Are you Mrs Díaz? | | register`,
  sents: `
from | {Soy} de Canadá. | I am from Canada. / I'm from Canada. | ser | Eres, Es |
where | ¿De {dónde} eres? / ¿De dónde eres tú? / ¿De dónde es? / ¿De dónde es usted? | Where are you from? | origin | qué, cómo | Spanish keeps “de” at the front: “From where are you?”
doc | Ana {es} médica. / Ana es doctora. | Ana is a doctor. | ser | está, soy | Jobs after “ser” take no article: es médica.
we | {Somos} estudiantes. | We are students. | ser | Son, Soy |
they | Luis y Marta {son} de Perú. | Luis and Marta are from Peru. | ser | es, somos |
polite | ¿{Usted} es de España, señora? / ¿Es usted de España, señora? / ¿Es de España, señora? / Señora, ¿usted es de España? / Señora, ¿es usted de España? | Are you from Spain, ma'am? / Are you from Spain, madam? | register | Tú, Yo | “Usted” takes “es”, not “eres”.
friend | Diego no es médico, es mi {amigo}. / Diego no es médico, él es mi amigo. / Diego no es doctor, es mi amigo. / Diego no es doctor, él es mi amigo. | Diego is not a doctor, he is my friend. / Diego isn't a doctor, he's my friend. | ser | amiga, amigos | 
contrast | {Yo} soy de Londres y él es de Chile. | I am from London and he is from Chile. / I'm from London and he's from Chile. | subject | Tú, Usted | The pronouns are useful here because you are comparing two people.`,
  items: {
    serT: te('Ser says who and what', ['Use *ser* for identity, origin, jobs and what something is like.', 'Each person has its own form, so you can usually leave out “I” or “you”.'], 'Soy Ana. = I am Ana.\nEres mi amigo. = You are my friend.\nSon de Lima. = They are from Lima.', [['Person', 'ser'], ['yo (I)', 'soy'], ['tú (you)', 'eres'], ['él, ella, usted', 'es'], ['nosotros (we)', 'somos'], ['ellos, ustedes', 'son']]),
    regT: te('Friendly or polite?', ['Use *tú* with friends, family and people your age. Use *usted* with strangers who are older, officials and customers.', 'For a group, Latin America always uses *ustedes*. In most of Spain, friends in a group are *vosotros* (sois).', 'After a small word like *para* (for), “me” is *mí*: *para mí*.'], '¿Eres de aquí? = Are you from here? (friendly)\n¿Usted es de aquí? = Are you from here? (polite)'),
    conj: mt(22, 'ser', 'soy=I am; eres=you are; es=he or she is; somos=we are; son=they are'),
    c1: ty(71, 'ser', 'grammar', 'Give the form of “ser” for nosotros.', 'somos', { strict: true, tag: 'verb-person' }),
    c2: ty(71, 'ser', 'grammar', 'Give the form of “ser” for Ana y Luis.', 'son', { strict: true, tag: 'verb-person' }),
    pr: ch(77, 'subject', 'grammar', '___ somos de Bogotá.', 'Nosotros* / Ellos / Yo', { tag: 'pronoun', lang: 'es', why: '“Somos” belongs to “we”.' }),
    acc: ch(77, 'subject', 'grammar', '¿___ eres Pablo?', 'Tú* / Tu # Without the accent it means “your”.', { tag: 'accent', lang: 'es' }),
    reg1: ch(108, 'register', 'reading', 'You ask an older woman at a hotel desk where she is from. What fits best?', '¿De dónde es usted?* / ¿De dónde eres? # Correct Spanish, but friendly rather than polite. / ¿De dónde soy?', { tag: 'register', lang: 'es' }),
    prep: gp(78, 'origin', 'Marta es {de: en, a} Colombia.', { prompt: 'Choose the preposition.', tag: 'preposition' }),
    cas: ch(79, 'subject', 'grammar', 'Spanish pronouns change with their job. Which one works after “para” (for)?', 'mí* / yo # “Yo” only works as the subject. / me', { tag: 'pronoun', lang: 'es', stim: es('El libro es para…'), why: 'El libro es para mí. Pronouns are the one place where Spanish keeps something like English “I / me”.' }),
    blog: ch(97, 'origin', 'reading', 'Where is Sofía from?', 'Lima* / Madrid / Bogotá', { stim: read('Hola, me llamo Sofía. Soy de Lima, pero mi amigo Pablo es de Madrid. Pablo es médico y yo soy estudiante.') }),
    blog2: ch(95, 'ser', 'reading', 'True or false: Sofía is a doctor.', 'True / False*', { stim: read('Hola, me llamo Sofía. Soy de Lima, pero mi amigo Pablo es de Madrid. Pablo es médico y yo soy estudiante.'), fixed: true, why: 'Pablo is the doctor. Sofía is a student.' }),
    fix: ch(84, 'ser', 'grammar', 'Which sentence is correct?', 'Luis es médico.* / Luis está médico. / Luis soy médico.', { lang: 'es', why: 'Jobs take “ser”, with no article before the job.' }),
    chat: dl(121, 'origin', 'Reply to the messages.', 'A new classmate, Marta, writes to you.', {
      a: { npc: { who: 'Marta', es: '¡Hola! Soy Marta, de Colombia. ¿Y tú? ¿De dónde eres?', en: 'Hi! I’m Marta, from Colombia. And you? Where are you from?' }, ask: { goal: 'Say where you are from.', need: ORIGIN, sample: 'Hola, soy de Canadá.', next: 'b' } },
      b: { npc: { who: 'Marta', es: '¡Qué bien! ¿Eres estudiante?', en: 'Great! Are you a student?' }, ask: { goal: 'Say whether you are a student.', need: [['soy', 'sí', 'no']], sample: 'Sí, soy estudiante.', next: 'c' } },
      c: { npc: { who: 'Marta', es: 'Mucho gusto. ¡Hasta luego!', en: 'Nice to meet you. See you later!' }, end: 'You told a classmate where you are from and what you do.' } }),
    prof: wr(116, 'ser', 'Write three sentences about yourself: name, origin and one more thing.', 8, ['I used “soy” correctly', 'I said where I am from with “de”', 'I left out “un/una” before my job'], 'Me llamo Alex. Soy de Canadá. Soy estudiante.', { use: ['me llamo', 'soy de', 'soy'] }),
    who: ch(98, 'register', 'reading', 'Who is Luis probably talking to?', 'An older person he does not know* / His best friend / A child', { stim: talk('Luis: Buenas tardes, señor. ¿Usted es de Chile?'), why: '“Señor” and “usted” both show polite distance.' }),
  },
  guide: [
    { h: 'What ser does', p: ['*Ser* answers “who or what is it?” Use it for identity, origin, jobs, material, time and character.'], examples: [{ es: 'Ana es médica.', en: 'Ana is a doctor.' }, { es: 'La mesa es de Perú.', en: 'The table is from Peru.' }] },
    { h: 'The forms', table: [['Person', 'ser'], ['yo', 'soy'], ['tú', 'eres'], ['él, ella, usted', 'es'], ['nosotros, nosotras', 'somos'], ['vosotros (Spain)', 'sois'], ['ellos, ellas, ustedes', 'son']] },
    { h: 'When to say yo, tú, él', p: ['Leave them out unless you are comparing people or the verb is ambiguous. *Es de Lima* could be he, she or a polite you.'], warn: 'Mind the accents: tú (you) / tu (your), él (he) / el (the).' },
    { h: 'Tú, usted, vos, vosotros', p: ['*Usted* takes the he/she form. *Vosotros* is used in most of Spain. In Argentina, Uruguay and much of Central America, friends use *vos*: ¿De dónde sos?'] },
  ],
  refs: [book('B', '45–61', 'Subject pronouns and uses of ser'), book('N', '60–63', 'When ser is used'), book('N', '371–377', 'Subject pronouns and pronouns after prepositions'), { src: 'Butterfly Spanish', loc: '01:07–02:22', url: 'https://www.youtube.com/watch?v=mLpAUqMfFCw&t=67', topic: 'Origin, profession and qualities with “soy” (auto-generated captions)' }],
  media: [
    vid('from', 'What ser is for', 'XxUzg_olyGA', 'How to Use the Verb Ser in Spanish', 'FluencyProf', 250, 'foundation', 'en', 'The word DOCTOR as a memory trick for ser: description, occupation, origin and more.', 'Say where you are from with “soy”.', ['In the word DOCTOR, what does the second O stand for?']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'I am, you are', goal: 'Use soy, eres and es', min: 6, ex: 'serT +soy,eres,amigo,médica conj doc.mcEn from.gapPick friend.tilesEn fix doc.tilesEs from.typeEs' },
    { key: 'from', type: 'lesson', title: 'Where are you from?', goal: 'Ask and answer about origin', min: 6, ex: '+somos,son,de,dónde,estudiante where.tilesEs prep c1 they.gapPick c2 blog where.sayPhrase we.typeEs' },
    { key: 'tu', type: 'think', title: 'Tú or usted?', goal: 'Match your tone to the person', min: 5, ex: 'regT +usted reg1 acc polite.gapPick who polite.order pr contrast.mcEn cas' },
    { key: 'ears', type: 'listen', title: 'People at a party', goal: 'Catch who is who', min: 5, ex: 'they.hearMc friend.hearTiles where.dict contrast.heard we.hearEn polite.audioGap blog2' },
    { key: 'talk', type: 'talk', title: 'A new classmate', goal: 'Introduce yourself in writing', min: 7, ex: 'where.repeat from.sayEs chat prof' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: identity', goal: 'Talk about people without help', min: 6, ex: 'c1 they.typeEs where.typeEs friend.typeEn polite.hearTiles doc.write who we.dict contrast.gapType' },
  ],
};

export const f6: UnitSrc = {
  id: 'f6', section: 'foundation', title: 'How and where', es: 'Estar y hay', scenario: 'You ask how someone is and find your way to the bathroom.',
  goals: ['Say how you feel', 'Ask where something is', 'Choose between ser, estar and hay'],
  concepts: `
estar | estar: states and places | “Estar” tells how someone is or where something is located. | ser | ser / estar
hay | hay | “Hay” means “there is” and “there are”. It introduces something new. | articles | hay / está
serestar | ser or estar? | Ser says what something is. Estar says how it is, or where a person or thing is, even a city that never moves. The place of an event takes ser. | estar, ser | events use ser: La fiesta es en mi casa`,
  words: `
estoy | I am (state or place) | verb |  | Estoy bien, gracias. = I am well, thank you. |  | estar
estás | you are (state or place) | verb |  | ¿Cómo estás? = How are you? |  | estar
está | is (state or place) | verb |  | ¿Dónde está el hotel? = Where is the hotel? |  | estar
bien | well / fine | adv | | Estoy muy bien. = I am very well. | | estar
cansado | tired | adj |  | Luis está cansado. = Luis is tired. |  | estar | cansada
contento | happy | adj |  | Ana está contenta. = Ana is happy. |  | estar | contenta / feliz
baño | bathroom | m | bano | ¿Dónde está el baño? = Where is the bathroom? |  | estar | servicio / aseo
aquí | here | adv | | El baño está aquí. = The bathroom is here. | | estar
en | in / on / at | prep | | El libro está en la mesa. = The book is on the table. | | estar
hay | there is / there are | verb | | Hay un gato en la casa. = There is a cat in the house. | | hay`,
  sents: `
how | ¿Cómo {estás}? / ¿Cómo está? / ¿Cómo está usted? / ¿Qué tal? | How are you? | estar | eres, llamas | How someone feels: estar.
fine | {Estoy} bien, gracias. | I am fine, thank you. / I'm fine, thanks. / I am well, thank you. / I'm well, thanks. / I am fine, thanks. / I'm fine, thank you. | estar | Soy, Está |
bath | ¿Dónde {está} el baño? | Where is the bathroom? / Where is the toilet? / Where is the restroom? | estar | es, hay | Asking for the location of a specific thing: ¿Dónde está…?
tired | Marta {está} cansada. | Marta is tired. | estar | es, estoy | A state right now, so estar.
table | El teléfono está {en} la mesa. | The phone is on the table. / The telephone is on the table. | estar | de, a |
madrid | Madrid {está} en España. | Madrid is in Spain. | serestar | es, hay | Location takes estar, even when it is permanent.
cats | {Hay} dos gatos en la ventana. / En la ventana hay dos gatos. | There are two cats in the window. / There are two cats at the window. / There are two cats on the window. | hay | Están, Son | Hay is the same for one or many.
hotel | ¿{Hay} un hotel aquí? / ¿Aquí hay un hotel? / ¿Hay algún hotel aquí? | Is there a hotel here? | hay | Está, Es | You do not know if one exists, so: hay.
happy | Ana es médica y {está} contenta. / Ana es doctora y está contenta. / Ana es médica y está feliz. / Ana es doctora y está feliz. | Ana is a doctor and she is happy. / Ana is a doctor and is happy. | serestar | es, hay | What she is: ser. How she feels: estar.`,
  items: {
    estT: te('Estar: how and where', ['Spanish splits “to be” in two. *Estar* covers how someone is at the moment and where something is.', 'Feelings are adjectives, so they still match: *cansado, cansada*.'], '¿Cómo estás? = How are you?\nEstoy cansado. = I am tired. (man)\nEl baño está aquí. = The bathroom is here.', [['Person', 'estar'], ['yo', 'estoy'], ['tú', 'estás'], ['él, ella, usted', 'está'], ['nosotros', 'estamos'], ['ellos, ustedes', 'están']]),
    hayT: te('Hay introduces something new', ['*Hay* asks or says that something exists. It never changes.', 'Use it with *un, una*, a number or a bare plural. Use *está* once you both know which thing you mean.'], '¿Hay un baño aquí? = Is there a bathroom here?\nSí, está allí. = Yes, it is there.'),
    vsT: te('What it is, or how it is', ['You may have heard “ser is permanent, estar is temporary”. That rule breaks quickly: Madrid never moves, but *Madrid está en España*.', 'Ask a better question. **What is it?** Use *ser*. **How is it, or where is it?** Use *estar*.', 'One exception: for the place of an **event**, use *ser*: *El concierto es en la plaza*.'], 'Ana es médica. = Ana is a doctor. (what she is)\nAna está cansada. = Ana is tired. (how she is)\nMadrid está en España. = Madrid is in Spain. (where it is)'),
    v1: ch(85, 'serestar', 'grammar', 'La manzana ___ verde. (That is its kind: a green apple.)', 'es* / está # This would suggest it is not ripe yet.', { lang: 'es', tag: 'ser-estar', why: 'The type or defining colour uses ser. “Está verde” means it is unripe.' }),
    v2: gp(60, 'serestar', 'Luis {es: está} estudiante. Hoy {está: es} cansado.', { prompt: 'Use one form for what he is, and one for how he is today.', tag: 'ser-estar' }),
    v3: ch(84, 'serestar', 'grammar', 'Which question asks where the hotel is?', '¿Dónde está el hotel?* / ¿Dónde es el hotel? # You may hear this, but “está” is the standard choice. / ¿Cómo está el hotel?', { lang: 'es', tag: 'ser-estar' }),
    party: ch(85, 'serestar', 'grammar', 'La fiesta ___ en mi casa.', 'es* / está', { lang: 'es', tag: 'ser-estar', diff: 4, why: 'Events take place, so they use ser: “La fiesta es en mi casa”. Things and people use estar.' }),
    q1: ch(105, 'estar', 'reading', 'Choose the best reply.', 'Bien, gracias. ¿Y tú?* / Soy de Perú. / Me llamo Ana.', { stim: es('Hola, ¿cómo estás?'), lang: 'es' }),
    part: ch(80, 'hay', 'grammar', 'Which little word belongs here? “¿___ un baño aquí?”', 'Hay* / Está / Es', { lang: 'es', why: 'You are asking whether one exists.' }),
    tf: ch(41, 'estar', 'listening', 'Listen. True or false: the book is on the chair.', 'True / False*', { stim: hear('El libro está en la mesa y el gato está en la silla.'), fixed: true, why: 'The cat is on the chair. The book is on the table.' }),
    mapq: ch(94, 'hay', 'reading', 'What is in the city?', 'two hotels* / one hotel / no hotels', { stim: read('La ciudad es pequeña. Hay dos hoteles y un teatro. El hotel grande está aquí. El hotel pequeño está en la plaza.') }),
    mapi: ch(98, 'serestar', 'reading', 'You want a big hotel. Where do you go?', 'Here* / To the square / To the theatre', { stim: read('La ciudad es pequeña. Hay dos hoteles y un teatro. El hotel grande está aquí. El hotel pequeño está en la plaza.'), lang: 'en' }),
    comp: gp(102, 'hay', 'En la ciudad {hay: está} dos hoteles.', { stim: read('La ciudad es pequeña. Hay dos hoteles y un teatro.'), prompt: 'Use the text to complete the sentence.' }),
    vr: dl(111, 'estar', 'Speak or type your side.', 'You are in a café and need the bathroom.', {
      a: { npc: { who: 'Camarero', es: 'Buenas tardes. ¿Cómo está?', en: 'Good afternoon. How are you?' }, ask: { goal: 'Say you are fine.', need: [['bien', 'muy bien']], sample: 'Bien, gracias.', next: 'b' } },
      b: { npc: { who: 'Camarero', es: '¿Sí? Dígame.', en: 'Yes? Tell me.' }, ask: { goal: 'Ask where the bathroom is.', need: [['baño', 'baños', 'servicio', 'servicios', 'aseo', 'aseos', 'sanitario', 'sanitarios'], ['dónde', 'hay', 'por favor', 'disculpe', 'perdón']], sample: '¿Dónde está el baño, por favor?', next: 'c' } },
      c: { npc: { who: 'Camarero', es: 'Está aquí, a la derecha.', en: 'It’s here, on the right.' }, ask: { goal: 'Thank him.', need: [['gracias']], sample: 'Muchas gracias.', next: 'd' } },
      d: { npc: { who: 'Camarero', es: 'De nada.', en: 'You’re welcome.' }, end: 'You asked for a place politely and understood the answer.' } }, { voice: true }),
    order: ti(81, 'estar', 'Arrange the words the way Spanish does.', 'El gato no está en la silla', '', { stim: en('The cat is not on the chair.') }),
    acc: ty(71, 'estar', 'grammar', 'Give the form of “estar” for él. Mind the accent.', 'está', { strict: true, tag: 'accent', why: '“Está” means “is”. “Esta” means “this”.' }),
  },
  guide: [
    { h: 'Two verbs for “to be”', p: ['*Ser* tells you **what** something is. *Estar* tells you **how** it is or **where** it is.'], examples: [{ es: 'Ana es médica.', en: 'Ana is a doctor.' }, { es: 'Ana está cansada.', en: 'Ana is tired.' }, { es: 'Madrid está en España.', en: 'Madrid is in Spain.' }] },
    { h: 'Forms of estar', table: [['Person', 'estar'], ['yo', 'estoy'], ['tú', 'estás'], ['él, ella, usted', 'está'], ['nosotros', 'estamos'], ['vosotros (Spain)', 'estáis'], ['ellos, ustedes', 'están']], warn: 'The accent matters: “está” is “is”, “esta” is “this”.' },
    { h: 'Why not “permanent or temporary”?', p: ['Cities do not move, yet they take *estar*. A party lasts one night, yet its place takes *ser*. The questions what, how and where work better.'] },
    { h: 'Events are the exception', p: ['For the place of an event, use *ser*: *La fiesta es en mi casa*. The party “takes place” there.'] },
    { h: 'Hay or está?', p: ['*Hay* + something new: *Hay un hotel*. *Está* + something known: *El hotel está en la plaza*. *Hay* is not normally followed by *el* or *la*.'] },
  ],
  refs: [book('B', '45–61', 'Estar: location, health, mood; ser compared'), book('B', '62–64', 'Hay'), book('N', '59–70', 'Limits of the permanent/temporary rule'), { src: 'Español con Juan', loc: '00:00–02:02', url: 'https://www.youtube.com/watch?v=dQMAogyCytE', topic: 'Events take ser: “¿Dónde es la fiesta?” (auto-generated captions)' }],
  media: [
    vid('hay', 'Is there one, or where is it?', 'Un1KzFd3jCM', 'Está vs "Hay": Which should you use? Spanish Grammar', 'SpanishPod101', 613, 'foundation', 'en', 'When to say hay and when to say está, with a table and places in town.', 'Say “Is there a bathroom?” and “Where is the bathroom?”', ['Which of the two goes with un or una?']),
    vid('think', 'Ser or estar?', 'BFmmvdANZl0', 'Ser or estar? [Speaking Spanish]', 'Butterfly Spanish', 605, 'foundation', 'en', 'Both verbs side by side, with many examples.', 'Say how you are, and who you are.', ['Write one sentence with each verb.']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'How are you?', goal: 'Say how you feel', min: 6, ex: 'estT +estoy,estás,bien,cansado,contento how.tilesEs fine.gapPick q1 tired.tilesEn w:cansado.sel fine.typeEs' },
    { key: 'where', type: 'lesson', title: 'Where is it?', goal: 'Find people and things', min: 6, ex: '+está,baño,aquí,en bath.tilesEs table.gapPick acc v3 order bath.sayPhrase table.typeEs' },
    { key: 'hay', type: 'lesson', title: 'Is there…?', goal: 'Say what exists', min: 5, ex: 'hayT +hay part hotel.gapPick cats.tilesEs mapq comp hotel.typeEs mapi' },
    { key: 'think', type: 'think', title: 'Ser or estar?', goal: 'Choose by meaning, not by rule of thumb', min: 6, ex: 'vsT madrid.gapPick v2 v1 happy.gapPick party madrid.typeEs' },
    { key: 'ears', type: 'listen', title: 'Around the house', goal: 'Follow where things are', min: 5, ex: 'tf how.hearMc cats.hearTiles bath.dict tired.hearPick table.hearEn' },
    { key: 'talk', type: 'talk', title: 'Find the bathroom', goal: 'Get directions politely', min: 5, ex: 'fine.repeat bath.sayEs vr' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: ser, estar, hay', goal: 'Choose the right “to be”', min: 7, ex: 'v2 hotel.tilesEs madrid.typeEn cats.typeEs party tired.dict happy.typeEs mapi w:baño.label' },
  ],
};

export const f7: UnitSrc = {
  id: 'f7', section: 'foundation', title: 'Numbers and age', es: 'Números y tener', scenario: 'You swap phone numbers and talk about age and pets.',
  goals: ['Count from 0 to 20', 'Say your age', 'Ask how many'],
  concepts: `
numbers | 0 to 20 | Number words used for age, phone numbers and prices. | | seis / siete; dos / doce
tener | tener: tengo, tienes, tiene | “Tener” means “to have”. | articles | tengo / tiene
age | Tengo … años | Spanish “has” years: tengo veinte años. | tener, numbers | años / anos; soy veinte
howmany | ¿Cuántos? ¿Cuántas? | “How many” matches the noun that follows. | plural, numbers |`,
  words: `
uno | one | num | n1 | Uno, dos, tres. = One, two, three. | note: Before a masculine noun it shortens to “un”. | numbers | un / una
dos | two | num | n2 | Hay dos gatos. = There are two cats. | | numbers
tres | three | num | n3 | Tres cafés, por favor. = Three coffees, please. | | numbers
cinco | five | num | n5 | Hay cinco sillas. = There are five chairs. | | numbers
siete | seven | num | | Hay siete libros. = There are seven books. | | numbers
diez | ten | num | n10 | Hay diez flores. = There are ten flowers. | | numbers
quince | fifteen | num | | Tengo quince libros. = I have fifteen books. | | numbers
veinte | twenty | num | | Hay veinte estudiantes. = There are twenty students. | | numbers
tengo | I have | verb | | Tengo un perro. = I have a dog. | | tener
tienes | you have | verb | | ¿Tienes un gato? = Do you have a cat? | | tener
año | year | m | | Tengo veinte años. = I am twenty years old. | | age
cuántos | how many | adj |  | ¿Cuántos perros tienes? = How many dogs do you have? |  | howmany | cuántas`,
  sents: `
dog | {Tengo} un perro y dos gatos. | I have a dog and two cats. / I have one dog and two cats. | tener | Tienes, Soy |
age | Tengo veinte {años}. / Tengo 20 años. | I am twenty years old. / I am twenty. / I'm twenty years old. / I'm twenty. / I am 20 years old. / I'm 20. / I am 20. | age | anos, días | Spanish “has” years. The ñ is essential.
askage | ¿{Cuántos} años tienes? / ¿Cuántos años tiene? / ¿Cuántos años tiene usted? | How old are you? | age | Cuántas, Cómo | “How many years do you have?”
have | ¿{Tienes} un libro? / ¿Tiene un libro? / ¿Tiene usted un libro? / ¿Tienes tú un libro? | Do you have a book? | tener | Tengo, Tenemos | No word for “do”. The verb alone asks.
chairs | ¿{Cuántas} sillas hay? | How many chairs are there? | howmany | Cuántos, Cuánto | Sillas is feminine plural: cuántas.
son | El niño {tiene} siete años. | The boy is seven years old. / The boy is seven. / The child is seven years old. / The boy is 7 years old. / The child is seven. | age | es, tengo |
fifteen | Hay {quince} estudiantes aquí. / Aquí hay quince estudiantes. | There are fifteen students here. / There are 15 students here. | numbers | cinco, once | 
none | No {tengo} teléfono. / No tengo un teléfono. / No tengo celular. / No tengo móvil. | I do not have a phone. / I don't have a phone. / I don't have a telephone. / I do not have a telephone. | tener | tienes, hay | `,
  items: {
    n10: te('Count to ten', ['Say them aloud in a rhythm. Most use sounds you already know.'], 'cero = zero\nuno, dos, tres = one, two, three\ncuatro, cinco, seis = four, five, six\nsiete, ocho, nueve, diez = seven, eight, nine, ten'),
    n20: te('Eleven to twenty', ['Eleven to fifteen have their own names. From sixteen, Spanish says “ten and six” as one word.'], 'once, doce, trece = eleven, twelve, thirteen\ncatorce, quince = fourteen, fifteen\ndieciséis, diecisiete = sixteen, seventeen\ndieciocho, diecinueve, veinte = eighteen, nineteen, twenty'),
    tenT: te('Tener: to have', ['*Tengo* is “I have”, *tienes* “you have”, *tiene* “he, she has”.', 'Spanish also uses it for age. You do not *be* twenty, you *have* twenty years.'], 'Tengo un gato. = I have a cat.\nTengo veinte años. = I am twenty.', [['Person', 'tener'], ['yo', 'tengo'], ['tú', 'tienes'], ['él, ella, usted', 'tiene'], ['nosotros', 'tenemos'], ['ellos, ustedes', 'tienen']]),
    m1: mt(29, 'numbers', 'uno=1; dos=2; tres=3; cuatro=4; cinco=5; seis=6', { seconds: 45, prompt: 'Match the numbers before time runs out.' }),
    m2: mt(30, 'numbers', 'siete=7; ocho=8; nueve=9; diez=10; once=11; doce=12; trece=13; catorce=14; quince=15; veinte=20', { continuous: true, prompt: 'Keep matching. New pairs appear as you go.' }),
    m3: mt(24, 'numbers', 'seis=6; siete=7; dos=2; doce=12; diez=10', { audio: true, prompt: 'Match each recording with its number.' }),
    sixty: ch(38, 'numbers', 'listening', 'Which number do you hear?', '2 / 10 / 12*', { stim: hear('doce'), tag: 'listening', fixed: true }),
    phone: ch(39, 'numbers', 'listening', 'Listen to the phone number. How does it end?', 'seven, two* / six, two / seven, ten', { stim: hear('Mi número es cinco, cinco, tres, ocho, siete, dos.'), tag: 'listening' }),
    sum: ty(83, 'numbers', 'writing', 'Uno, tres, cinco, siete… what comes next? Write the word.', 'nueve', { hint: 'Add two each time.' }),
    ageE: ch(84, 'age', 'grammar', 'Which one says “I am fifteen”?', 'Tengo quince años.* / Soy quince. # Spanish “has” years. / Estoy quince años.', { lang: 'es', tag: 'verb-person' }),
    nn: ch(38, 'age', 'reading', 'You want to say “years”. Which word?', 'años* / anos # Without ñ this is a very different body part!', { lang: 'es', tag: 'spelling' }),
    cu: gp(60, 'howmany', '¿{Cuántos: Cuántas} libros y {cuántas: cuántos} flores hay?', { prompt: 'Match each question word to its noun.', tag: 'gender' }),
    ten2: ty(71, 'tener', 'grammar', 'Give the form of “tener” for ella.', 'tiene', { strict: true, tag: 'verb-person' }),
    pets: ch(40, 'tener', 'listening', 'How many cats does Marta have?', 'None / One / Two*', { stim: talk('Pablo: Marta, ¿tienes un perro?\nMarta: No, no tengo perro. Tengo dos gatos.\nPablo: ¿Dos? ¡Muy bien!', true), fixed: true }),
    form: dl(114, 'age', 'Reach your goal: sign up for the class.', 'A receptionist signs you up for a Spanish class. She needs your name and age.', {
      a: { npc: { who: 'Recepción', es: 'Buenos días. ¿Cómo se llama?', en: 'Good morning. What is your name?' }, ask: { goal: 'Give your name.', need: [['me llamo', 'soy', 'mi nombre es']], sample: 'Me llamo Alex.', next: 'b' } },
      b: { npc: { who: 'Recepción', es: 'Muy bien. ¿Cuántos años tiene?', en: 'Very good. How old are you?' }, ask: { goal: 'Give your age.', need: [['tengo', 'años']], sample: 'Tengo veinte años.', next: 'c' } },
      c: { npc: { who: 'Recepción', es: '¿Tiene teléfono?', en: 'Do you have a phone?' }, ask: { goal: 'Say yes or no.', need: [['sí', 'no', 'tengo']], sample: 'Sí, tengo teléfono.', next: 'd' } },
      d: { npc: { who: 'Recepción', es: 'Perfecto. ¡Hasta luego!', en: 'Perfect. See you later!' }, end: 'You gave your name and age and signed up.' } }),
    sayAge: sp(55, 'age', 'Talk about yourself: your age and one thing you have.', 'Tengo veinte años y tengo un perro.', { open: true, cues: ['Tengo … años', 'Tengo un / una …'] }),
    ck: ch(39, 'numbers', 'listening', 'Which phone number do you hear?', '4-1-9-6* / 4-1-9-7 / 5-1-9-6', { stim: hear('cuatro, uno, nueve, seis'), tag: 'listening' }),
  },
  guide: [
    { h: 'Numbers 0–20', table: [['0–5', '6–10', '11–15', '16–20'], ['cero', 'seis', 'once', 'dieciséis'], ['uno', 'siete', 'doce', 'diecisiete'], ['dos', 'ocho', 'trece', 'dieciocho'], ['tres', 'nueve', 'catorce', 'diecinueve'], ['cuatro, cinco', 'diez', 'quince', 'veinte']] },
    { h: 'Uno changes shape', p: ['Before a masculine noun it is *un*: *un perro*. Before a feminine noun it is *una*: *una silla*.'] },
    { h: 'Tener', table: [['Person', 'tener'], ['yo', 'tengo'], ['tú', 'tienes'], ['él, ella, usted', 'tiene'], ['nosotros', 'tenemos'], ['vosotros (Spain)', 'tenéis'], ['ellos, ustedes', 'tienen']] },
    { h: 'Age', p: ['*Tengo veinte años* is literally “I have twenty years”. The same verb covers hunger and thirst: *tengo hambre*, *tengo sed*.'], warn: 'Always write the ñ in “años”.' },
  ],
  refs: [book('B', '79–82', 'Cardinal numbers'), book('B', '117–131', 'Tener among irregular verbs'), book('N', '38–44', 'Expressions with tener')],
  media: [
    vid('more', 'Count along', 'iVyUMBmfDiY', 'Learn how to say numbers in Spanish', 'Butterfly Spanish', 477, 'foundation', 'en', 'Hear and repeat the numbers. The second half goes further than this unit.', 'Count to twenty once without help.', ['Say your phone number in Spanish.']),
    vid('age', 'How old are you?', 'yJsmUxzUjz4', 'How to say your AGE in Spanish ✅ Tener + Edad ✅ Learn Basic Spanish', 'Woodward Spanish', 500, 'foundation', 'en', 'Shows clearly why Spanish “has” years.', 'Say your age in Spanish.', ['Why is the ñ in “años” so important?']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'One to ten', goal: 'Count to ten and understand numbers', min: 6, ex: 'n10 +uno,dos,tres,cinco,siete,diez m1 w:tres.picWord m3 sum phone w:cinco.spell' },
    { key: 'more', type: 'lesson', title: 'Up to twenty', goal: 'Recognise 11 to 20', min: 6, ex: 'n20 +quince,veinte m2 sixty fifteen.gapPick fifteen.tilesEs w:quince.sel fifteen.hearEn' },
    { key: 'have', type: 'lesson', title: 'What do you have?', goal: 'Use tener for things', min: 6, ex: 'tenT +tengo,tienes dog.tilesEn ten2 have.gapPick none.tilesEs dog.typeEs have.sayEs' },
    { key: 'age', type: 'think', title: 'You “have” years', goal: 'Ask and give your age', min: 5, ex: '+año,cuántos ageE nn age.tilesEs askage.gapPick cu son.gapPick age.typeEs chairs.wordOrder' },
    { key: 'ears', type: 'listen', title: 'Pets and people', goal: 'Hear numbers in real sentences', min: 5, ex: 'pets dog.hearTiles son.hearGap askage.hearMc none.rebuild chairs.dict' },
    { key: 'talk', type: 'talk', title: 'Sign up', goal: 'Give your details', min: 6, ex: 'askage.repeat form sayAge' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: numbers', goal: 'Use numbers and tener freely', min: 6, ex: 'ck son.typeEs cu askage.typeEs dog.dict none.typeEn ageE have.typeEs fifteen.typeEs' },
  ],
};

export const f8: UnitSrc = {
  id: 'f8', section: 'foundation', title: 'When you get stuck', es: 'No entiendo', scenario: 'A conversation goes too fast, and you keep it alive in Spanish.',
  goals: ['Say you do not understand and ask for a repeat', 'Ask how to say something', 'Hold a short first conversation from start to finish'],
  concepts: `
repair | Repair phrases | Phrases that slow a conversation down so you can stay in it. | courtesy |
speak | hablo, entiendo, sé | Three “I” verbs for talking about your Spanish. | want | sé / se
because | y, pero, porque | Small joining words that turn two short sentences into one. | is | porque / por qué`,
  words: `
no entiendo | I don’t understand | phrase | | Perdón, no entiendo. = Sorry, I don’t understand. | | repair
más despacio | more slowly | phrase | | Más despacio, por favor. = More slowly, please. | | repair
otra vez | again / one more time | phrase |  | ¿Otra vez, por favor? = Again, please? |  | repair | de nuevo / una vez más
perdón | sorry / excuse me | intj |  | Perdón, ¿dónde está el baño? = Excuse me, where is the bathroom? |  | repair | lo siento / disculpa / disculpe
cómo se dice | how do you say | phrase | | ¿Cómo se dice “apple” en español? = How do you say “apple” in Spanish? | | repair
qué significa | what does … mean | phrase | | ¿Qué significa “llave”? = What does “llave” mean? | | repair
hablo | I speak | verb | | Hablo un poco de español. = I speak a little Spanish. | | speak
un poco | a little | phrase | | Un poco, gracias. = A little, thanks. | | speak
español | Spanish | m | | El español es muy importante. = Spanish is very important. | | speak
porque | because | conj | | No hablo porque estoy cansado. = I’m not talking because I’m tired. | | because`,
  sents: `
under | Perdón, no {entiendo}. / Lo siento, no entiendo. / Disculpa, no entiendo. / Disculpe, no entiendo. / Perdón, no comprendo. / Lo siento, no comprendo. | Sorry, I don't understand. / Sorry, I do not understand. / Excuse me, I don't understand. / I'm sorry, I don't understand. | repair | hablo, tengo | 
slow | Más {despacio}, por favor. / Por favor, más despacio. / Más lento, por favor. | More slowly, please. / Slower, please. | repair | diferente, luego | 
say | ¿Cómo se {dice} “apple” en español? | How do you say "apple" in Spanish? / How do you say apple in Spanish? | repair | llama, significa |
mean | ¿Qué {significa} “ventana”? / ¿Qué quiere decir “ventana”? | What does "ventana" mean? / What does ventana mean? | repair | dice, llama | 
little | {Hablo} un poco de español. | I speak a little Spanish. / I speak a bit of Spanish. / I speak a little bit of Spanish. / I speak some Spanish. | speak | Estoy, Soy | 
why | Estoy contento {porque} hablo español. / Estoy contenta porque hablo español. / Estoy feliz porque hablo español. | I am happy because I speak Spanish. / I'm happy because I speak Spanish. | because | pero, perro | 
butl | Hablo un poco, {pero} no entiendo. | I speak a little, but I don't understand. / I speak a little, but I do not understand. / I speak a bit, but I don't understand. | because | porque, perro |`,
  items: {
    repT: te('Keep the conversation alive', ['Everyone gets stuck. The skill is saying so in Spanish, so the other person stays in Spanish too.', 'These phrases are worth knowing by heart.'], 'Perdón, no entiendo. = Sorry, I don’t understand.\n¿Otra vez, por favor? = Again, please?\nMás despacio, por favor. = More slowly, please.'),
    askT: te('Ask for the word you need', ['*¿Cómo se dice…?* gets you a Spanish word. *¿Qué significa…?* gets you its meaning.'], '¿Cómo se dice “cheese” en español? = How do you say “cheese” in Spanish?\nSe dice “queso”. = You say “queso”.'),
    s1: ch(108, 'repair', 'reading', 'Someone speaks much too fast. What helps most?', 'Más despacio, por favor.* / Buenas noches. / Mucho gusto.', { lang: 'es' }),
    s2: ch(43, 'repair', 'listening', 'Listen and choose the best reply.', 'Se dice “mesa”.* / Más despacio. / Tengo una mesa.', { stim: hear('¿Cómo se dice “table” en español?'), lang: 'es' }),
    s3: ch(106, 'repair', 'reading', 'Which line completes the conversation?', '¿Qué significa “ayuntamiento”?* / ¿Cuántos años tienes? / Hasta luego.', { stim: talk('Señora: El baño está en el ayuntamiento.\nTú: Perdón. ___\nSeñora: Es la casa de la ciudad: “city hall”.'), lang: 'es' }),
    pq: ch(85, 'because', 'grammar', '¿___ estás aquí?', 'Por qué* / Porque', { lang: 'es', tag: 'accent', why: 'Two words with an accent ask “why?”. One word means “because”.' }),
    long: ch(45, 'speak', 'listening', 'Listen to the whole conversation. Why is Diego happy?', 'Emma speaks some Spanish* / He is from London / He has a new dog', { stim: talk('Diego: Hola. ¿Hablas español?\nEmma: Un poco. Soy de Londres.\nDiego: ¿Cómo te llamas?\nEmma: Perdón, no entiendo. Más despacio, por favor.\nDiego: ¿Cómo te llamas?\nEmma: ¡Ah! Me llamo Emma. ¿Y tú?\nDiego: Soy Diego. Hablas muy bien. ¡Estoy muy contento!', true) }),
    long2: ch(40, 'speak', 'listening', 'What did Emma ask Diego to do?', 'Speak more slowly* / Speak English / Write his name', { stim: talk('Diego: ¿Cómo te llamas?\nEmma: Perdón, no entiendo. Más despacio, por favor.', true) }),
    brk: dl(107, 'repair', 'Your choices change what happens.', 'You are lost. A man on the street starts talking.', {
      a: { npc: { who: 'Señor', es: 'Buenos días. ¿Necesita ayuda?', en: 'Good morning. Do you need help?' }, options: [{ es: 'Sí, por favor. ¿Dónde está el hotel?', next: 'b', ok: true }, { es: 'Perdón, no entiendo.', next: 'a2', ok: true }] },
      a2: { npc: { who: 'Señor', es: 'Ah. ¿A-yu-da? ¿Hotel? ¿Baño?', en: 'Ah. H-e-l-p? Hotel? Bathroom?' }, options: [{ es: 'Sí, el hotel, por favor.', next: 'b', ok: true }, { es: 'Adiós.', next: 'x', fb: 'You ended the conversation before getting help.' }] },
      b: { npc: { who: 'Señor', es: 'El hotel está en la plaza, cerca del árbol grande.', en: 'The hotel is in the square, near the big tree.' }, options: [{ es: 'Más despacio, por favor.', next: 'b2', ok: true }, { es: 'Muchas gracias. ¡Adiós!', next: 'z', ok: true }] },
      b2: { npc: { who: 'Señor', es: 'Está… en la plaza… El árbol grande. ¿Sí?', en: 'It is… in the square… The big tree. Yes?' }, options: [{ es: 'Sí, entiendo. Muchas gracias.', next: 'z', ok: true }] },
      x: { npc: { who: 'Señor', es: '¿Adiós? Bueno… hasta luego.', en: 'Goodbye? Well… see you.' }, end: 'You left without directions. Try again and ask for the hotel.' },
      z: { npc: { who: 'Señor', es: 'De nada. ¡Suerte!', en: 'You’re welcome. Good luck!' }, end: 'You found out where the hotel is and stayed in Spanish.' } }),
    cap: dl(58, 'speak', 'Speak or type. This is your first full conversation.', 'You sit next to Sofía on a bus.', {
      a: { npc: { who: 'Sofía', es: 'Hola. ¿Cómo estás?', en: 'Hi. How are you?' }, ask: { goal: 'Say how you are.', need: [['bien', 'cansado', 'cansada', 'contento', 'contenta', 'estoy', 'mal', 'regular', 'más o menos', 'así así', 'genial', 'feliz']], sample: 'Hola, estoy bien, gracias.', next: 'b' } },
      b: { npc: { who: 'Sofía', es: 'Me llamo Sofía. ¿Y tú?', en: 'My name is Sofía. And you?' }, ask: { goal: 'Say your name.', need: [['me llamo', 'soy', 'mi nombre es']], sample: 'Me llamo Alex. Mucho gusto.', next: 'c' } },
      c: { npc: { who: 'Sofía', es: 'Mucho gusto. ¿De dónde eres?', en: 'Nice to meet you. Where are you from?' }, ask: { goal: 'Say where you are from.', need: ORIGIN, sample: 'Soy de Canadá.', next: 'd' } },
      d: { npc: { who: 'Sofía', es: '¡Hablas muy bien! ¿Tienes amigos aquí?', en: 'You speak very well! Do you have friends here?' }, ask: { goal: 'Say whether you have friends here.', need: [['tengo', 'sí', 'no']], sample: 'Sí, tengo dos amigos aquí.', next: 'e' } },
      e: { npc: { who: 'Sofía', es: 'Entiendo. Bueno, hasta luego.', en: 'I see. Well, see you later.' }, ask: { goal: 'Say goodbye.', need: [['adiós', 'hasta luego', 'chao', 'hasta']], sample: '¡Hasta luego, Sofía!', next: 'z' } },
      z: { npc: { who: 'Sofía', es: '¡Adiós!', en: 'Bye!' }, end: 'You held a complete conversation in Spanish.' } }, { voice: true }),
    capW: wr(118, 'speak', 'Write a short message to a new Spanish-speaking friend. Say who you are, where you are from, your age and how much Spanish you speak.', 15, ['Name with “me llamo” or “soy”', 'Origin with “soy de”', 'Age with “tengo … años”', 'I joined two ideas with “y”, “pero” or “porque”'], 'Hola, me llamo Alex y soy de Canadá. Tengo veinte años. Hablo un poco de español, pero no entiendo mucho.'),
    main: ch(96, 'speak', 'reading', 'What is this message mainly about?', 'Someone introducing herself* / Someone asking for directions / Someone ordering food', { stim: read('Hola, soy Marta. Tengo quince años y soy de Lima. Hablo español y un poco de inglés. Tengo un gato pequeño. Se llama Sol.') }),
    esOnly: ch(103, 'speak', 'reading', '¿Cómo se llama el gato?', 'Sol* / Marta / Lima', { stim: read('Hola, soy Marta. Tengo quince años y soy de Lima. Hablo español y un poco de inglés. Tengo un gato pequeño. Se llama Sol.'), lang: 'es' }),
    ctx: ch(99, 'speak', 'reading', 'In this text, what does “se llama Sol” tell you?', 'the cat’s name* / the weather / the city', { stim: read('Tengo un gato pequeño. Se llama Sol.') }),
    tapp: tp(100, 'because', 'Tap the word that means “because”.', 'Estoy contento porque tengo un perro, pero estoy cansado.', 'porque'),
    guess: gp(64, 'repair', 'Perdón, {no entiendo|no comprendo|no entendí}. ¿Otra vez, por favor?', { prompt: 'Type the missing phrase (two words).', hint: 'You want them to repeat it because you did not get it.' }),
    mc: sp(52, 'repair', 'Pick a phrase and say it aloud to ask for help.', 'Más despacio, por favor. / ¿Otra vez, por favor? / Perdón, no entiendo.', { cues: ['Más despacio, por favor.', '¿Otra vez, por favor?', 'Perdón, no entiendo.'] }),
    bus: ti(93, 'speak', 'Someone asks if you speak Spanish. Say you speak a little.', 'Hablo un poco', 'soy no tengo', { stim: hear('¿Hablas español?') }),
  },
  guide: [
    { h: 'Phrases that save conversations', table: [['You need', 'Say'], ['a repeat', '¿Otra vez, por favor?'], ['slower speech', 'Más despacio, por favor.'], ['a word', '¿Cómo se dice … en español?'], ['a meaning', '¿Qué significa …?'], ['to be honest', 'No entiendo. / No sé.']] },
    { h: 'Three useful “I” verbs', p: ['*Hablo* (I speak), *entiendo* (I understand) and *sé* (I know). Put *no* in front to make them negative.'], examples: [{ es: 'No sé.', en: 'I don’t know.' }, { es: 'Hablo un poco.', en: 'I speak a little.' }] },
    { h: 'Porque and por qué', p: ['*Porque* (one word) gives a reason. *¿Por qué?* (two words, with an accent) asks for one.'], examples: [{ es: '¿Por qué estás aquí?', en: 'Why are you here?' }, { es: 'Porque tengo un amigo aquí.', en: 'Because I have a friend here.' }] },
  ],
  refs: [book('B', '62–78', 'Question words and their accents'), LT(6, 'BoIOy-k82cM', 'Building long sentences in pieces with “pero”')],
  media: [
    vid('learn', 'Phrases that rescue you', 'FDZeib2wuRw', '✅ Use Spanish to learn Spanish! | 6 Survival Phrases for Total Beginners #spanishforbeginners', 'Spanish with Victoria', 224, 'foundation', 'en', '¿Cómo se dice…?, despacio and ¿puedes repetir? in use. You also hear “podés”, the form used in Argentina.', 'Say “slower, please”.', ['Which phrase will you use first?']),
    vid('join', 'Think in Spanish: longer sentences', 'BoIOy-k82cM', 'Complete Spanish, Track 6 - Language Transfer, The Thinking Method', 'Language Transfer', 426, 'foundation', 'en', 'The teacher builds longer sentences piece by piece from what you know.', 'Pause each time a question is asked and answer aloud before the student does.', ['Say one long sentence that starts with “quiero”.']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'Rescue phrases', goal: 'Ask people to repeat and slow down', min: 5, ex: 'repT +no_entiendo,más_despacio,otra_vez,perdón under.tilesEs s1 slow.phraseMc slow.gapPick guess mc under.typeEs' },
    { key: 'ask', type: 'lesson', title: 'How do you say…?', goal: 'Collect new words in Spanish', min: 5, ex: 'askT +cómo_se_dice,qué_significa say.gapPick mean.tilesEs s2 s3 mean.typeEs' },
    { key: 'join', type: 'think', title: 'Longer sentences', goal: 'Join ideas with y, pero and porque', min: 6, ex: '+hablo,un_poco,español,porque little.tilesEs why.gapPick pq butl.typeEn tapp why.typeEs bus' },
    { key: 'story', type: 'story', title: 'Emma meets Diego', goal: 'Follow a whole conversation', min: 6, ex: 'long long2 little.gapOne main esOnly under.tilesEn ctx', story: 'Diego: Hola. ¿Hablas español? = Hi. Do you speak Spanish?\nEmma: Un poco. Soy de Londres. = A little. I’m from London.\nDiego: ¿Cómo te llamas? = What’s your name?\nEmma: Perdón, no entiendo. Más despacio, por favor. = Sorry, I don’t understand. More slowly, please.\nDiego: ¿Cómo… te… llamas? = What… is… your name?\nEmma: ¡Ah! Me llamo Emma. ¿Y tú? = Ah! My name is Emma. And you?\nDiego: Soy Diego. Hablas muy bien. ¡Estoy muy contento! = I’m Diego. You speak very well. I’m very happy!' },
    { key: 'lost', type: 'talk', title: 'Lost in town', goal: 'Get help when you do not understand', min: 5, ex: 'slow.repeat brk say.sayEs' },
    { key: 'cap', type: 'talk', title: 'On the bus', goal: 'Hold your first full conversation', min: 8, ex: 'cap capW' },
    { key: 'check', type: 'checkpoint', title: 'Section checkpoint', goal: 'Show what you can do after eight units', min: 8, ex: 'long main esOnly little.typeEs under.dict why.typeEs mean.sayEs butl.hearTiles say.typeEs capW' },
  ],
};
