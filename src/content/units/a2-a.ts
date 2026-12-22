import { book, ch, dl, gp, hear, mt, read, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const a2u1: UnitSrc = {
  id: 'a201', section: 'a2', title: 'What are you doing?', es: '¿Qué estás haciendo?', scenario: 'Everyone in the building is busy when you call.',
  goals: ['Say what is happening now', 'Form -ando and -iendo', 'Choose between now and usually'],
  concepts: `
nowing | estar + -ando, -iendo | Use estar plus the -ing form for something in progress at this moment: estoy comiendo. | estar, goyo | estoy comiendo / soy comiendo
ingform | Making the -ing form | -ar becomes -ando. -er and -ir become -iendo. After a vowel, -iendo is written -yendo: leyendo. | nowing, eitoi | durmiendo / dormiendo
nowusual | Now or usually | Use the plain present for habits and plans, and estar + -ing only for what is going on now. | nowing, presentuse | como / estoy comiendo`,
  words: `
en este momento | at the moment | phrase | | En este momento estoy ocupado. = I am busy at the moment. | | nowing | ahora mismo
todavía | still / yet | adv | | Todavía está durmiendo. = She is still sleeping. | note: “Todavía no” means not yet. | nowing | aún
lavar | to wash | verb | | Estoy lavando los platos. = I am washing the dishes. | | ingform
preparar | to prepare / to make | verb | | Están preparando la cena. = They are making dinner. | | ingform
mirar | to watch / to look at | verb |  | Está mirando una película. = He is watching a film. |  | nowing | ver
ruido | noise | m | | Hay mucho ruido. = There is a lot of noise. | | nowing
llorar | to cry | verb | | La niña está llorando. = The girl is crying. | | ingform
reír | to laugh | verb | | ¿Por qué te estás riendo? = Why are you laughing? | note: Often “reírse”. | ingform | reírse
obra | building work / construction site | f | | Hay una obra en la calle. = There is building work in the street. | | nowing
normalmente | normally | adv | | Normalmente ceno a las ocho. = I normally have dinner at eight. | | nowusual`,
  sents: `
cook | {Estoy} cocinando en este momento. / En este momento estoy cocinando. / Ahora mismo estoy cocinando. / Estoy cocinando ahora mismo. / Ahora estoy cocinando. / Estoy cocinando ahora. | I am cooking at the moment. / I'm cooking right now. / At the moment I am cooking. / Right now I am cooking. / I am cooking now. | nowing | Soy, Tengo | An action in progress: estar.
sleep | Los niños todavía están {durmiendo}. / Los niños están durmiendo todavía. / Todavía están durmiendo los niños. / Los niños siguen durmiendo. / Los niños aún están durmiendo. / Los niños están todavía durmiendo. / Los niños todavía duermen. | The children are still sleeping. / The children are still asleep. / The kids are still sleeping. / The kids are still asleep. | ingform | dormiendo, duermen | The o changes to u.
read | Mi abuela está {leyendo} una carta. | My grandmother is reading a letter. / My grandma is reading a letter. | ingform | leendo, leiendo | Between two vowels, i becomes y.
what | ¿Qué {estás} haciendo? / ¿Qué está haciendo? / ¿Qué haces? / ¿Qué hace? / ¿Qué están haciendo? | What are you doing? | nowing | eres, haces | 
wash | ¿Quién está {lavando} los platos? / ¿Quién lava los platos? / ¿Quién está fregando los platos? | Who is washing the dishes? / Who is doing the dishes? / Who's washing the plates? / Who is washing up? | ingform | laviendo, lavar | 
usually | Normalmente {trabajo} en la oficina, pero hoy estoy trabajando en casa. / Normalmente trabajo en la oficina, pero hoy trabajo en casa. / Trabajo normalmente en la oficina, pero hoy estoy trabajando en casa. / Normalmente trabajo en la oficina, pero hoy estoy trabajando desde casa. | I normally work at the office, but today I am working at home. / Normally I work in the office, but today I'm working from home. / I usually work in the office, but today I am working from home. / I normally work in the office, but today I'm working from home. / I normally work in the office, but today I am working at home. / Normally I work in the office, but today I am working at home. / Normally I work at the office, but today I am working at home. / I usually work in the office, but today I am working at home. | nowusual | trabajando, trabajar | The first part is a habit, so the plain present.
tomorrow | Mañana {salimos} a las seis. / Salimos mañana a las seis. / Mañana vamos a salir a las seis. / Mañana nos vamos a las seis. / Nos vamos mañana a las seis. / Salimos a las seis mañana. / Mañana a las seis salimos. | Tomorrow we are leaving at six. / We are leaving at six tomorrow. / We're leaving tomorrow at six. / Tomorrow we leave at six. / We leave at six tomorrow. / We leave tomorrow at six. | nowusual | estamos saliendo, saliendo | English uses “are leaving” for plans. Standard Spanish normally does not use estar + -ing for them.
cry | ¿Por qué está {llorando} la niña? / ¿Por qué la niña está llorando? / ¿Por qué llora la niña? / ¿Por qué está la niña llorando? / ¿Por qué está llorando la chica? | Why is the girl crying? / Why is the little girl crying? | ingform | lloriendo, llorar | 
nothing | No estoy {haciendo} nada. | I am not doing anything. / I'm doing nothing. | nowing | hago, haciando |`,
  items: {
    nT: te('Right now', ['*Estar* + the -ing form says that something is in progress.', '*Estar* changes with the person. The -ing form never changes.'], 'Estoy hablando. = I am talking.\n¿Estás comiendo? = Are you eating?\nEstán viviendo en Lima. = They are living in Lima.', [['Verb', '-ing form'], ['hablar', 'hablando'], ['comer', 'comiendo'], ['vivir', 'viviendo']]),
    n1: ch(108, 'nowing', 'reading', 'The phone rings while you are eating. What do you say?', 'Estoy comiendo.* / Soy comiendo. / Estoy como.', { lang: 'es' }),
    n2: ty(71, 'ingform', 'grammar', 'hablar → -ing form', 'hablando', { strict: true, tag: 'tense' }),
    n3: ty(71, 'ingform', 'grammar', 'escribir → -ing form', 'escribiendo', { strict: true, tag: 'tense' }),
    fT: te('Small changes', ['Verbs in *-ir* that change their vowel change it here too: *e* to *i*, *o* to *u*.', 'Between two vowels, *i* is written *y*.'], 'dormir: durmiendo = sleeping\npedir: pidiendo = asking for\ndecir: diciendo = saying\nleer: leyendo = reading'),
    f1: ch(76, 'ingform', 'grammar', 'Leer gives “leyendo”, not “leiendo”. Why?', 'An i between two vowels is written y* / Leer is an -ar verb / Leer changes e to i', { fixed: true }),
    f2: gp(60, 'ingform', 'El mesero está {sirviendo: serviendo, servir} la sopa y Diego está {pidiendo: pediendo, pedir} pan.', { prompt: 'Complete both gaps.', tag: 'tense' }),
    f3: mt(30, 'ingform', 'durmiendo=sleeping; leyendo=reading; diciendo=saying; riendo=laughing; pidiendo=asking for; lavando=washing; llorando=crying; corriendo=running', { continuous: true, prompt: 'Match the pairs.' }),
    uT: te('Not for plans or habits', ['English says “I’m leaving tomorrow” and “I’m working a lot these days”.', 'For tomorrow, Spanish uses the plain present or *voy a*. For “these days”, both are possible.'], 'Mañana trabajo. = I’m working tomorrow.\nTodos los días leo. = I read every day.\nEstoy leyendo. = I’m reading (now).'),
    u1: ch(84, 'nowusual', 'grammar', 'You want to say “I’m working on Saturday” (a plan).', 'El sábado trabajo.* / El sábado soy trabajando. / El sábado estoy trabajo.', { lang: 'es', why: 'A plan needs the plain present or “voy a trabajar”.' }),
    u2: gp(63, 'nowusual', 'Emma siempre {lee: leyendo, leer} por la noche, pero ahora está {mirando: mira, mirar} una película.', { mode: 'pick', prompt: 'Habit first, then now.', tag: 'tense' }),
    l1: ch(39, 'nowing', 'listening', 'Why can’t Pablo hear?', 'There is building work outside* / The baby is crying / He is listening to music', { stim: hear('¿Cómo? Perdón, no te escucho. Hay mucho ruido. Están trabajando en la calle, hay una obra delante de mi casa.') }),
    l2: ch(45, 'nowusual', 'listening', 'What is different today?', 'The grandfather is cooking* / The mother is working / Nobody is having dinner', { stim: hear('Normalmente cocina mi madre, pero hoy está enferma. Está durmiendo. Mi abuelo está preparando la cena. ¡Tengo miedo!') }),
    r1: ch(97, 'nowing', 'reading', 'Who can help Marta now?', 'Diego* / Sofía / the neighbour', { stim: read('Marta: ¿Alguien puede ayudarme con la compra? Estoy en la puerta. — Sofía: Me estoy duchando. — Vecino: Lo siento, estoy en el trabajo. — Diego: Yo no estoy haciendo nada importante. Bajo ahora.') }),
    r2: tp(100, 'nowing', 'Tap the verb form that says what Sofía is doing.', 'Sofía dice: me estoy duchando.', 'duchando'),
    call: dl(111, 'nowing', 'Call a friend. Say what you are doing and find out what they are doing.', 'It is Sunday afternoon.', {
      a: { npc: { who: 'Luis', es: '¡Hola! ¿Qué estás haciendo?', en: 'Hi! What are you doing?' }, ask: { goal: 'Say what you are doing right now.', need: [['estoy', 'estamos', 'nada']], sample: 'Estoy leyendo un libro. ¿Y tú?', next: 'b' } },
      b: { npc: { who: 'Luis', es: 'Yo estoy preparando un pastel. ¡Pero hay un problema!', en: 'I’m making a cake. But there is a problem!' }, ask: { goal: 'Ask what is happening, or what the problem is.', need: [['qué', 'cuál', 'por qué'], ['pasa', 'pasando', 'problema', 'es', 'hay', 'tienes', 'necesitas', 'ocurre', 'sucede', 'tiene', 'está']], sample: '¿Qué pasa?', next: 'c' } },
      c: { npc: { who: 'Luis', es: 'El perro lo está mirando… y tiene hambre.', en: 'The dog is looking at it… and he is hungry.' }, options: [{ es: '¡Voy ahora!', ok: true, next: 'd' }, { es: '¡Estoy yendo mañana!', ok: false, next: 'd' }] },
      d: { npc: { who: 'Luis', es: '¡Rápido! ¡Está comiendo el pastel!', en: 'Quick! He is eating the cake!' }, end: 'You talked about what is happening now.' } }, { voice: true }),
    wri: wr(117, 'nowusual', 'Describe what you and two other people are doing at this moment. Then say what you normally do at this time.', 22, ['Three -ando or -iendo forms', 'One sentence with “normalmente”'], 'En este momento estoy escribiendo en español. Mi hermana está escuchando música y mi padre está preparando la cena. Normalmente, a esta hora camino por el parque.', { use: ['estoy', 'está', 'normalmente'] }),
  },
  guide: [
    { h: 'Form', table: [['Verb', '-ing form', 'Note'], ['hablar', 'hablando', '-ar'], ['comer', 'comiendo', '-er'], ['vivir', 'viviendo', '-ir'], ['dormir', 'durmiendo', 'o to u'], ['pedir', 'pidiendo', 'e to i'], ['leer', 'leyendo', 'i to y'], ['traer', 'trayendo', 'i to y']] },
    { h: 'Where do small words go?', p: ['*Me estoy duchando* and *estoy duchándome* are both right. When the word is attached, the form needs an accent.'] },
    { h: 'When not to use it', p: ['Plans: *Mañana salgo*. Habits: *Siempre leo*. Clothes and position: *Lleva un sombrero* (he is wearing a hat), *está sentada* (she is sitting).'], warn: '*Ir* and *venir* are rarely used this way. Say *voy* for “I’m coming” or “I’m on my way”.' },
  ],
  refs: [book('B', '441–463', 'The present progressive'), book('N', '164–171', 'Estar and the gerund')],
  media: [
    vid('form', 'Doing it right now', 'qko_XQLlDR8', '✅Verbo ESTAR + GERUNDIO en Español✅ Gramática. Nivel Básico. Aprender Español💯 Spanish Lessons', 'Profes por el Mundo', 198, 'a2', 'es', 'How to form -ando and -iendo, with the irregular ones too.', 'Say “I am eating”.', ['Say durmiendo and leyendo in a sentence.']),
  ],
  nodes: [
    { key: 'now', type: 'lesson', title: 'Right now', goal: 'Say what you are doing', min: 6, ex: 'nT +en_este_momento,mirar,ruido cook.gapPick n1 n2 what.gapPick n3 what.tilesEs cook.typeEs' },
    { key: 'form', type: 'think', title: 'Sleeping and reading', goal: 'Form the tricky ones', min: 6, ex: 'fT f1 +todavía,lavar,preparar,llorar,reír sleep.gapPick read.gapPick f3 f2 wash.typeEs sleep.typeEs' },
    { key: 'usual', type: 'lesson', title: 'Now or always?', goal: 'Choose the right present', min: 6, ex: 'uT +normalmente u1 usually.gapPick u2 tomorrow.gapPick tomorrow.typeEs usually.tilesEs' },
    { key: 'door', type: 'story', title: 'Help at the door', goal: 'Read a busy group chat', min: 6, ex: 'r1 r2 nothing.gapPick cry.typeEn', story: 'Marta: ¿Qué es ese ruido? = What is that noise?\nDiego: El vecino está tocando la guitarra. = The neighbour is playing the guitar.\nMarta: ¿Y quién está cantando? = And who is singing?\nDiego: Nadie. El perro está llorando. = Nobody. The dog is crying.\nMarta: Entonces no soy la única. = Then I’m not the only one.\nDiego: ¿Tú también estás llorando? = Are you crying too?\nMarta: No, me estoy riendo. ¡Toca muy mal! = No, I’m laughing. He plays very badly!' },
    { key: 'hear', type: 'listen', title: 'Too much noise', goal: 'Understand what people are doing', min: 6, ex: '+obra l1 l2 cry.hearTiles read.dict sleep.hearPick' },
    { key: 'talk', type: 'talk', title: 'A cake in danger', goal: 'Call a friend', min: 7, ex: 'what.sayEs nothing.typeEs call wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: right now', goal: 'Tell now from usually', min: 7, ex: 'u2 l2 cook.typeEs sleep.typeEs read.typeEs f2 nothing.tilesEs usually.typeEs tomorrow.gapPick what.hearTiles' },
  ],
};

export const a2u2: UnitSrc = {
  id: 'a202', section: 'a2', title: 'I see it', es: 'Lo veo', scenario: 'You pack for a trip and nothing is where it should be.',
  goals: ['Say it and them without repeating the noun', 'Put the small word in the right place', 'Talk about people you see and know'],
  concepts: `
itthem | lo, la, los, las | These replace a thing already mentioned, and agree with it: ¿la llave? La tengo. | gender, plural | lo / la
beforeverb | In front of the verb | The small word stands before the changed verb, or is attached to a basic form: lo compro, voy a comprarlo. | itthem, can | lo compro / compro lo
meyou | me, te, lo, la, nos | People work the same way: te veo, me conoce, la llamo. | itthem, personala | te veo / veo a ti`,
  words: `
perder | to lose | verb | | Siempre pierdo las llaves. = I always lose the keys. | | itthem
encontrar | to find | verb | | No encuentro mi bolsa. = I can’t find my bag. | | itthem
gafas | glasses | fpl |  | ¿Dónde están mis gafas? = Where are my glasses? | note: In Latin America often “los lentes” or “los anteojos”. | itthem | lentes / anteojos
cargador | charger | m | | Necesito el cargador. = I need the charger. | | itthem
ya | already / now | adv | | Ya lo tengo. = I already have it. | note: “Ya no” means not any more. | beforeverb
guardar | to put away / to keep | verb | | Lo guardo en la maleta. = I’m putting it in the suitcase. | | beforeverb
cepillo de dientes | toothbrush | m | | Mi cepillo de dientes es azul. = My toothbrush is blue. | | itthem
invitar | to invite | verb | | Los invito a cenar. = I’m inviting them to dinner. | | meyou
extrañar | to miss (someone) | verb | | Te extraño. = I miss you. | note: Spain says “te echo de menos”. | meyou | echar de menos
cajón | drawer | m | | Está en el cajón. = It is in the drawer. | | beforeverb`,
  sents: `
key | ¿La llave? No {la} encuentro. / ¿La llave? No la puedo encontrar. / ¿La llave? No puedo encontrarla. | The key? I can't find it. / The key? I don't find it. / The key? I cannot find it. | itthem | lo, le | La llave is feminine, so “la”.
charger | Necesito el cargador. ¿{Lo} tienes tú? / Necesito el cargador. ¿Lo tienes? / Necesito el cargador. ¿Tú lo tienes? / Necesito el cargador. ¿Lo tiene usted? / Necesito el cargador. ¿Lo tiene? / Necesito el cargador. ¿Usted lo tiene? | I need the charger. Do you have it? / I need the charger. Have you got it? | itthem | La, Le | 
glasses | {Las} gafas no están aquí. ¿Las ves? / Los lentes no están aquí. ¿Los ves? / Las gafas no están aquí. ¿Puedes verlas? / Las gafas no están aquí. ¿Las puedes ver? / Las gafas no están aquí. ¿Las ve? / Los anteojos no están aquí. ¿Los ves? / Los lentes no están aquí. ¿Puedes verlos? / Los lentes no están aquí. ¿Los puedes ver? | The glasses are not here. Can you see them? / The glasses aren't here. Do you see them? | itthem | Los, La | Gafas is feminine plural.
tickets | Ya {los} tengo. / Ya las tengo. / Los tengo ya. / Las tengo ya. | I already have them. / I have them already. / I've already got them. / I've got them already. / I've got them now. / I have them now. | beforeverb | les, lo | For example: los boletos.
buy | Voy a {comprarlo} mañana. / Lo voy a comprar mañana. / Mañana voy a comprarlo. / Mañana lo voy a comprar. / Lo compro mañana. / Mañana lo compro. / Voy a comprarla mañana. / La voy a comprar mañana. / Mañana voy a comprarla. / Mañana la voy a comprar. / La compro mañana. / Mañana la compro. | I am going to buy it tomorrow. / I'm going to buy it tomorrow. / Tomorrow I am going to buy it. / I'll buy it tomorrow. | beforeverb | comprar lo, lo comprar | Attached to the basic form, or in front of “voy”.
call | {La} llamo esta noche. / Esta noche la llamo. / La voy a llamar esta noche. / Voy a llamarla esta noche. | I will call her tonight. / I'll call her tonight. / I am calling her tonight. / Tonight I'll call her. / I'm going to call her tonight. | meyou | Lo, A ella | Before the verb: la llamo.
see | No {te} veo. ¿Dónde estás? / No lo veo. ¿Dónde está? / No puedo verte. ¿Dónde estás? / No te puedo ver. ¿Dónde estás? / No la veo. ¿Dónde está? | I can't see you. Where are you? / I don't see you. Where are you? / I cannot see you. Where are you? | meyou | tú, ti | 
wait | ¿{Nos} esperas cinco minutos? / ¿Nos espera cinco minutos? / ¿Puedes esperarnos cinco minutos? / ¿Nos puedes esperar cinco minutos? / ¿Puede esperarnos cinco minutos? / ¿Nos puede esperar cinco minutos? | Can you wait five minutes for us? / Can you wait for us for five minutes? / Will you wait for us five minutes? / Will you wait five minutes for us? / Could you wait five minutes for us? / Can you wait for us five minutes? / Will you wait for us for five minutes? / Could you wait for us for five minutes? | meyou | Nosotros, Nuestro | Esperar already contains “for”.
notknow | No {lo} conozco, pero sé quién es. / No le conozco, pero sé quién es. | I don't know him, but I know who he is. / I do not know him, but I know who he is. | meyou | le a él, él | Conocer for people, saber for facts.`,
  items: {
    lT: te('It and them', ['Once you both know what you mean, replace it with one short word.', 'The word copies the noun: masculine or feminine, one or more.'], '¿El libro? Lo leo. = The book? I’m reading it.\n¿La carta? La leo. = The letter? I’m reading it.\n¿Los platos? Los lavo. = The plates? I’m washing them.', [['', 'one', 'more'], ['masculine', 'lo', 'los'], ['feminine', 'la', 'las']]),
    l1: mt(22, 'itthem', 'el mapa=lo; la maleta=la; los zapatos=los; las camisas=las', { prompt: 'Which small word replaces each thing?' }),
    l2: gp(60, 'itthem', '¿Los zapatos? {Los: Las, Lo} tengo. ¿Y la camisa? No {la: lo, las} encuentro.', { prompt: 'Complete both gaps.', tag: 'gender' }),
    l3: ty(82, 'itthem', 'grammar', 'Replace the noun: “Leo la carta.”', 'La leo.', { tag: 'pronoun' }),
    pT: te('Two places', ['Before a changed verb: *Lo compro.*', 'With a basic form, you may choose: *Lo voy a comprar* or *Voy a comprarlo*. Never in the middle.'], 'No lo tengo. = I don’t have it.\nQuiero verla. = I want to see it.\nLa quiero ver. = I want to see it.'),
    p1: ch(84, 'beforeverb', 'grammar', 'Which sentence is wrong?', 'Voy a lo comprar.* / Lo voy a comprar. / Voy a comprarlo.', { lang: 'es', tag: 'word-order' }),
    p2: ty(82, 'beforeverb', 'grammar', 'Replace the noun: “Quiero ver la película.”', 'Quiero verla. / La quiero ver.', { tag: 'word-order' }),
    p3: ti(81, 'beforeverb', 'Say: I don’t want to lose them (los boletos).', 'No los quiero perder. / No quiero perderlos.', 'perderlos las'),
    mT: te('People too', ['*Me, te, nos* are for me, you and us. *Lo, la, los, las* are for him, her and them.', 'For *usted*, use *lo* for a man and *la* for a woman.'], 'Te espero en la plaza. = I’ll wait for you in the square.\n¿Me escuchas? = Can you hear me?\nLa conozco. = I know her.'),
    m1: ch(108, 'meyou', 'reading', 'Your friend is far away. What do you write?', 'Te extraño.* / Tú extraño. / Me extraño.', { lang: 'es' }),
    m2: ch(43, 'meyou', 'listening', 'Listen to the question. Which is a good answer?', 'Sí, la conozco. Es mi vecina.* / Sí, lo conozco. Es mi vecina. / Sí, me conoce. Es un libro.', { lang: 'es', stim: hear('¿Conoces a Carmen?') }),
    h1: ch(39, 'itthem', 'listening', 'Where is the passport?', 'in the drawer* / in the suitcase / in the bag', { stim: hear('¿Tienes el pasaporte? No, no lo encuentro. No está en la maleta. Ah, aquí está, en el cajón.') }),
    h2: ch(45, 'beforeverb', 'listening', 'What has not been packed yet?', 'the charger* / the shirts / the toothbrush', { stim: hear('A ver. ¿Las camisas? Las tengo. ¿El cepillo de dientes? Ya lo tengo. ¿El cargador? Mmm. Lo voy a guardar después. Ahora lo necesito.') }),
    r1: ch(97, 'itthem', 'reading', 'Where are Luis’s glasses?', 'on his head* / in the kitchen / in the suitcase', { stim: read('Luis busca sus gafas. No las ve en la cocina. No las tiene en la maleta. Su hija lo mira y se ríe. “Papá, las tienes en la cabeza.”') }),
    r2: ch(99, 'meyou', 'reading', '“Su hija lo mira.” Who is “lo”?', 'Luis* / the daughter / the suitcase', { stim: read('Luis busca sus gafas. Su hija lo mira y se ríe.') }),
    pack: dl(114, 'itthem', 'Check with Ana that everything is packed. Use lo, la, los or las.', 'The taxi arrives in ten minutes.', {
      a: { npc: { who: 'Ana', es: '¿Tienes los boletos?', en: 'Do you have the tickets?' }, ask: { goal: 'Answer without repeating “boletos”.', need: [['los tengo', 'los tienes', 'los tiene', 'los llevo', 'los encuentro', 'los veo', 'los busco', 'los guardo', 'los necesito']], sample: 'Sí, los tengo en la bolsa.', next: 'b' } },
      b: { npc: { who: 'Ana', es: '¿Y mi maleta? No la veo.', en: 'And my suitcase? I can’t see it.' }, options: [{ es: 'La tengo yo.', ok: true, next: 'c' }, { es: 'Lo tengo yo.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Ana', es: '¡Gracias! ¿Llamamos a mi madre?', en: 'Thanks! Shall we call my mother?' }, ask: { goal: 'Say when you can call her. Use “la”.', need: [['la llamamos', 'la llamo', 'la llamas', 'la podemos', 'la puedo', 'la puedes', 'la vamos', 'la voy', 'llamarla', 'llamémosla', 'llámala']], sample: 'La llamamos desde el tren.', next: 'd' } },
      d: { npc: { who: 'Ana', es: '¡Perfecto! El taxi ya está aquí.', en: 'Perfect! The taxi is here already.' }, end: 'You are packed and ready.' } }),
    wri: wr(117, 'beforeverb', 'You are packing for a trip. Write about four things: where they are, and whether you have them. Do not repeat the noun.', 20, ['Name the thing once', 'Then use lo, la, los or las', 'One sentence with “voy a” + verb'], 'Tengo el pasaporte. Lo guardo en la bolsa. No encuentro las gafas. Las voy a buscar en la sala. Necesito una maleta y voy a comprarla mañana.', { use: ['lo', 'la'] }),
  },
  guide: [
    { h: 'The set', table: [['Person', 'one', 'more'], ['me, us', 'me', 'nos'], ['you (tú)', 'te', 'os (Spain)'], ['him, it, you (usted)', 'lo', 'los'], ['her, it, you (usted)', 'la', 'las']] },
    { h: 'Place', p: ['*No lo veo.* “No” stays first.', '*Lo estoy leyendo* or *estoy leyéndolo*. The attached form needs an accent.'], warn: 'Never “veo lo”.' },
    { h: 'Lo or le?', p: ['In Spain you will hear *le veo* for a man. Both are accepted there. Most of Latin America says *lo veo*.'] },
    { h: 'Do not double without need', p: ['*Veo a Ana* or *la veo*. When Ana comes first, add the word: *A Ana la veo mañana.*'] },
  ],
  refs: [book('B', '254–274', 'Direct object pronouns'), book('N', '379–386', 'Direct object pronouns and their place')],
  media: [
    vid('it', 'It and them', 'E79n1uLN_IU', 'Rapidly Improve Your Spanish with Direct Object Pronouns', 'The Language Tutor - Spanish', 485, 'a2', 'en', 'What a direct object is and where the small word goes.', 'Say “I have it” about a key.', ['Answer without repeating the noun: ¿Tienes los libros?']),
  ],
  nodes: [
    { key: 'it', type: 'lesson', title: 'Where is it?', goal: 'Replace a thing with lo, la, los or las', min: 6, ex: 'lT +perder,encontrar,gafas,cargador l1 key.gapPick l2 charger.gapPick glasses.gapPick l3 key.tilesEs charger.typeEs' },
    { key: 'place', type: 'lesson', title: 'Before or attached', goal: 'Put the word in its place', min: 6, ex: 'pT +ya,guardar,cajón,cepillo_de_dientes tickets.gapPick p1 buy.gapPick p2 p3 buy.typeEs tickets.typeEs' },
    { key: 'people', type: 'lesson', title: 'I miss you', goal: 'Talk about people', min: 6, ex: 'mT +invitar,extrañar see.gapPick m1 call.gapPick wait.gapPick notknow.gapPick see.tilesEs call.typeEs' },
    { key: 'glasses', type: 'story', title: 'The lost glasses', goal: 'Follow who and what each word means', min: 6, ex: 'r1 r2 notknow.typeEn wait.typeEn', story: 'Ana: ¿Tienes las llaves? = Do you have the keys?\nLuis: Sí, las tengo. = Yes, I have them.\nAna: ¿Y el mapa? = And the map?\nLuis: No lo necesito. Conozco el camino. = I don’t need it. I know the way.\nAna: Luis, ¿dónde estamos? = Luis, where are we?\nLuis: Mmm. ¿Ves esa casa? = Hmm. Do you see that house?\nAna: Sí, la veo. ¡Es la tercera vez que la veo! = Yes, I can see it. It’s the third time I’ve seen it!' },
    { key: 'hear', type: 'listen', title: 'Is it packed?', goal: 'Understand it and them at speed', min: 6, ex: 'h1 m2 h2 key.dict see.hearTiles call.hearPick' },
    { key: 'talk', type: 'talk', title: 'Ten minutes to go', goal: 'Check your things together', min: 7, ex: 'charger.sayEs wait.typeEs pack wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: it and them', goal: 'Refer to people and things', min: 7, ex: 'l2 h2 key.typeEs glasses.typeEs p2 buy.tilesEs call.typeEs see.typeEs notknow.typeEs tickets.hearTiles' },
  ],
};

export const a2u3: UnitSrc = {
  id: 'a203', section: 'a2', title: 'Give me, tell me', es: 'Dame, dime', scenario: 'You organise a goodbye present for a colleague.',
  goals: ['Say who receives something', 'Ask someone to give, tell or lend', 'Use le and les'],
  concepts: `
towhom | me, te, le, nos, les | These say who receives something: te doy el libro, le escribo una carta. | itthem, give | le doy / lo doy
ledouble | Le … a Ana | Spanish usually keeps le or les even when the person is named: le doy un regalo a Ana. | towhom, saythat | le doy a Ana / doy a Ana
loorle | Lo or le? | Lo and la are the thing or person directly affected. Le is the person who gets something. | towhom, meyou | la llamo / le escribo`,
  words: `
contar | to tell (a story) / to count | verb | | Te cuento un secreto. = I’ll tell you a secret. | | towhom
prestar | to lend | verb | | ¿Me prestas tu carro? = Can you lend me your car? | | towhom
enseñar | to show / to teach | verb | | Les enseña inglés. = She teaches them English. | | towhom | mostrar
explicar | to explain | verb | | ¿Me explicas el problema? = Can you explain the problem to me? | | towhom
secreto | secret | m | | Es un secreto. = It is a secret. | | towhom
dinero | money | m | | No tengo dinero. = I don’t have any money. | note: In much of Latin America, also “plata”. | loorle | plata
compañero | colleague / classmate | m | | Es un compañero de trabajo. = He is a colleague. | | ledouble | compañera / colega
tarjeta de cumpleaños | birthday card | f | | Le escribo una tarjeta de cumpleaños. = I’m writing her a birthday card. | | ledouble
idea | idea | f | | ¡Buena idea! = Good idea! | | loorle
ofrecer | to offer | verb | | Le ofrezco un café. = I offer him a coffee. | | ledouble`,
  sents: `
lend | ¿{Me} prestas diez pesos? / ¿Me presta diez pesos? / ¿Me puedes prestar diez pesos? / ¿Puedes prestarme diez pesos? / ¿Me prestas 10 pesos? / ¿Me puede prestar diez pesos? / ¿Puede prestarme diez pesos? | Can you lend me ten pesos? / Could you lend me ten pesos? / Will you lend me ten pesos? / Would you lend me ten pesos? | towhom | Mi, Yo | 
secret | Te {cuento} un secreto. / Te voy a contar un secreto. / Voy a contarte un secreto. / Te digo un secreto. / Te voy a decir un secreto. / Voy a decirte un secreto. | I'll tell you a secret. / I am going to tell you a secret. / I will tell you a secret. / I'm telling you a secret. | towhom | conto, cuentas | Contar: o changes to ue.
explain | El profesor {nos} explica la gramática. / El profesor nos explica gramática. / La profesora nos explica la gramática. / El maestro nos explica la gramática. / La maestra nos explica la gramática. | The teacher explains the grammar to us. / The teacher explains grammar to us. / The teacher is explaining the grammar to us. | towhom | nosotros, nuestro | 
card | {Le} escribo una tarjeta a mi compañera. / Le escribo a mi compañera una tarjeta. / Escribo una tarjeta a mi compañera. / A mi compañera le escribo una tarjeta. / Le estoy escribiendo una tarjeta a mi compañera. / Le escribo una tarjeta a mi compañero. / Le escribo una tarjeta a mi compañera. / Le escribo una tarjeta a mi colega. / Le escribo una tarjeta a mi compañero de trabajo. / Le escribo una tarjeta a mi compañera de trabajo. / Le escribo a mi compañero una tarjeta. / A mi compañero le escribo una tarjeta. / Le estoy escribiendo una tarjeta a mi compañero. | I am writing a card to my colleague. / I'm writing my colleague a card. / I write a card to my colleague. / I'm writing a card for my colleague. / I am writing a card to my classmate. | ledouble | La, Lo | She receives the card, so “le”.
parents | Nunca {les} digo todo a mis padres. / Nunca les digo a mis padres todo. / No les digo nunca todo a mis padres. / A mis padres nunca les digo todo. / Nunca les cuento todo a mis padres. / A mis padres nunca les cuento todo. | I never tell my parents everything. / I never tell everything to my parents. | ledouble | los, le | Two people receive it, so “les”.
offer | ¿{Le} ofrezco un café, señora? / ¿Le puedo ofrecer un café, señora? / Señora, ¿le ofrezco un café? / ¿Puedo ofrecerle un café, señora? / Señora, ¿puedo ofrecerle un café? / Señora, ¿le puedo ofrecer un café? | Can I offer you a coffee, madam? / May I offer you a coffee, madam? / Shall I offer you a coffee, madam? / Can I offer you a coffee, ma'am? / May I offer you a coffee, ma'am? | ledouble | Te, La | Señora is usted, so “le”.
write | No la llamo, {le} escribo. / No la llamo. Le escribo. | I don't call her, I write to her. / I'm not calling her, I'm writing to her. / I don't call her. I write to her. / I don't call her, I write her. / I'm not calling her, I'm writing her. | loorle | la, lo | You call her (la), but you write to her (le).
show | ¿Me {enseñas} las fotos? / ¿Me muestras las fotos? / ¿Me enseña las fotos? / ¿Me puedes enseñar las fotos? / ¿Puedes enseñarme las fotos? / ¿Me muestra las fotos? / ¿Me puedes mostrar las fotos? / ¿Puedes mostrarme las fotos? / ¿Me puede mostrar las fotos? / ¿Puede mostrarme las fotos? / ¿Me puede enseñar las fotos? / ¿Puede enseñarme las fotos? | Can you show me the photos? / Will you show me the photos? / Could you show me the photos? / Can you show me the pictures? | towhom | enseño, enseñar | 
what | ¿Qué le {regalamos} a Marta? / ¿Qué le regalamos? / ¿Qué le damos a Marta? / ¿Qué regalamos a Marta? / ¿Qué le vamos a regalar a Marta? / ¿Qué le vamos a dar a Marta? / A Marta, ¿qué le regalamos? | What shall we give Marta? / What are we giving Marta? / What should we give Marta? / What do we give Marta? / What shall we give to Marta? / What present shall we give Marta? / What are we giving to Marta? / What are we going to give Marta? / What are we getting Marta? | ledouble | regalo, regalan | `,
  items: {
    tT: te('Who gets it?', ['*Me, te, nos* stay the same. For him, her, them and usted, use *le* and *les*.', 'They stand where *lo* and *la* stand: before the changed verb.'], 'Me das el pan. = You give me the bread.\nTe escribo. = I’m writing to you.\nLe digo la verdad. = I tell him, her or you the truth.', [['to…', 'one', 'more'], ['me, us', 'me', 'nos'], ['you (tú)', 'te', ''], ['him, her, you, them', 'le', 'les']]),
    t1: ch(108, 'towhom', 'reading', 'You did not understand. What do you ask a friend?', '¿Me explicas otra vez, por favor?* / ¿Te explico otra vez, por favor? / ¿Lo explicas mí, por favor?', { lang: 'es' }),
    t2: gp(60, 'towhom', '{Te: Tú, Ti} doy mi número y tú {me: mi, yo} das tu correo.', { prompt: 'You swap contact details.', tag: 'pronoun' }),
    dT: te('Said twice', ['*Le* alone can mean to him, to her or to you. So Spanish adds *a Ana*, *a él*, *a usted*.', 'It looks like repetition, but it is normal.'], 'Le doy el libro a Ana. = I give Ana the book.\nLes escribo a mis abuelos. = I write to my grandparents.\n¿A usted le digo la verdad? = Shall I tell you the truth?'),
    d1: ch(76, 'ledouble', 'grammar', 'Why does Spanish add “a Ana” in “Le doy el libro a Ana”?', 'Because “le” does not say who it is* / Because Ana is the subject / Because “el libro” is masculine', { fixed: true }),
    d2: gp(66, 'ledouble', '{Les: Le, Los} compro chocolate a los niños y {le: les, la} compro flores a mi madre.', { prompt: 'Complete both gaps.', tag: 'number' }),
    oT: te('The thing or the receiver?', ['Ask two questions. What do I give, say or write? That is *lo* or *la*. To whom? That is *le*.', 'Some verbs differ from English: you *call* someone (*la llamo*), but you *write to* or *answer* someone (*le escribo, le contesto*). You will also hear *le llamo* in some countries.'], 'La veo. = I see her.\nLe hablo. = I speak to her.\nLa ayudo. = I help her.\nLe pregunto. = I ask her.'),
    o1: tp(78, 'loorle', 'Tap the word that shows who receives something.', 'Ana está enferma. La llamo hoy y le llevo una sopa.', 'le'),
    o2: ch(84, 'loorle', 'grammar', 'You talk about your brother. Which pair is right?', 'Lo veo mucho y le cuento todo.* / Lo veo mucho y lo escribo una carta. / Lo doy un regalo y lo veo mucho.', { lang: 'es', tag: 'pronoun' }),
    m1: mt(28, 'towhom', 'contar=to tell; prestar=to lend; enseñar=to show; explicar=to explain; ofrecer=to offer; regalar=to give as a present', { prompt: 'Match the verbs.' }),
    l1: ch(39, 'ledouble', 'listening', 'What are they giving Marta?', 'a book about Peru* / flowers / a bag', { stim: hear('¿Qué le regalamos a Marta? ¿Flores? No, le regalamos flores todos los años. Le gusta viajar. ¿Y un libro sobre Perú? ¡Buena idea!') }),
    l2: ch(45, 'loorle', 'listening', 'What does Pablo ask his sister for?', 'money until Friday* / a lift to work / her new phone', { stim: hear('Hola, hermana. ¿Cómo estás? ¿Bien? Me alegro. ¿Me prestas veinte pesos? Te doy el dinero el viernes. Es un secreto. Mamá no sabe nada.') }),
    r1: ch(97, 'ledouble', 'reading', 'Why does Marta not open the present?', 'She wants to open it at home* / She does not like it / It is not for her', { stim: read('Hoy es el último día de Marta en la oficina. Los compañeros le dan un regalo y una tarjeta. El jefe le ofrece un café. Marta les dice: “Muchas gracias a todos. No lo abro ahora, porque siempre lloro. Lo abro en casa.”') }),
    r2: ch(99, 'loorle', 'reading', '“No lo abro ahora.” What is “lo”?', 'the present* / the coffee / the boss', { stim: read('Los compañeros le dan un regalo. El jefe le ofrece un café. Marta les dice: “No lo abro ahora.”') }),
    gift: dl(112, 'ledouble', 'Decide with Diego what to give Carmen.', 'Carmen is leaving the office on Friday.', {
      a: { npc: { who: 'Diego', es: 'Carmen se va el viernes. ¿Qué le regalamos?', en: 'Carmen is leaving on Friday. What shall we give her?' }, ask: { goal: 'Suggest a present. Use “le”.', need: [['le', 'regalarle', 'comprarle', 'darle']], sample: '¿Le regalamos un libro?', next: 'b' } },
      b: { npc: { who: 'Diego', es: 'Buena idea. ¿Quién le escribe la tarjeta?', en: 'Good idea. Who is writing her the card?' }, options: [{ es: 'Yo le escribo la tarjeta.', ok: true, next: 'c' }, { es: 'Yo la escribo a Carmen la tarjeta.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Diego', es: 'Perfecto. Yo compro el regalo, pero no tengo dinero.', en: 'Perfect. I’ll buy the present, but I have no money.' }, ask: { goal: 'Offer to lend him money, or say you will give him some.', need: [['te', 'prestarte', 'darte', 'prestamos', 'todos']], sample: 'Te presto diez pesos.', next: 'd' } },
      d: { npc: { who: 'Diego', es: '¡Gracias! Mañana te doy el dinero.', en: 'Thanks! I’ll give you the money tomorrow.' }, end: 'The goodbye present is arranged.' } }),
    wri: wr(117, 'ledouble', 'Write about presents in your family. What do you give to whom, and what do they give you?', 20, ['“Le” or “les” + “a” + a person', '“Me” + a verb', 'An occasion'], 'A mi madre siempre le regalo flores para su cumpleaños. A mis hermanos les doy libros. Mis padres me dan dinero o ropa y mi abuela me escribe una tarjeta muy bonita.', { use: ['le', 'me'] }),
  },
  guide: [
    { h: 'Two sets side by side', table: [['Person', 'the thing or person', 'who gets it'], ['yo', 'me', 'me'], ['tú', 'te', 'te'], ['él', 'lo', 'le'], ['ella', 'la', 'le'], ['usted', 'lo, la', 'le'], ['nosotros', 'nos', 'nos'], ['ellos, ustedes', 'los', 'les'], ['ellas, ustedes', 'las', 'les']] },
    { h: 'Verbs that take le', p: ['*dar, decir, escribir, contar, prestar, enseñar, explicar, preguntar, contestar, regalar, ofrecer, pedir*'] },
    { h: 'Dame and dime', p: ['*Dame* (give me) and *dime* (tell me) are commands. The small word is attached. You will learn to build them later in A2.'] },
    { h: 'Decir or hablar?', p: ['*Decir* and *contar* need a content: *me dice la verdad*. *Hablar* is just to talk: *hablo con Ana*.'], warn: '*Preguntar* is to ask a question. *Pedir* is to ask for something.' },
  ],
  refs: [book('B', '223–253', 'Indirect object pronouns'), book('N', '387–394', 'Indirect object pronouns')],
  media: [
    vid('who', 'To me, to you, to him', 'x8Ucv793wNU', 'Indirect Object Pronouns in Spanish | The Language Tutor *Lesson 27*', 'The Language Tutor - Spanish', 565, 'a2', 'en', 'The step from “what” to “to whom”, with many examples.', 'Say “I give you the book”.', ['Say who you write messages to, with “le”.']),
  ],
  nodes: [
    { key: 'who', type: 'lesson', title: 'Who gets it?', goal: 'Say to me, to you and to us', min: 6, ex: 'tT +contar,prestar,enseñar,explicar,secreto lend.gapPick t1 secret.gapPick t2 m1 explain.gapPick show.tilesEs lend.typeEs' },
    { key: 'twice', type: 'think', title: 'Said twice', goal: 'Use le and les with a name', min: 6, ex: 'dT d1 +compañero,tarjeta_de_cumpleaños,ofrecer card.gapPick d2 parents.gapPick offer.gapPick what.gapPick card.typeEs' },
    { key: 'which', type: 'lesson', title: 'Call her, write to her', goal: 'Choose between lo, la and le', min: 6, ex: 'oT +dinero,idea o1 write.gapPick o2 write.tilesEs parents.typeEs' },
    { key: 'bye', type: 'story', title: 'Marta’s last day', goal: 'Follow who gives what to whom', min: 6, ex: 'r1 r2 explain.typeEn what.typeEn', story: 'Diego: Te cuento un secreto. = I’ll tell you a secret.\nMarta: Me encantan los secretos. = I love secrets.\nDiego: Pero no le digo nada a nadie. ¿Y tú? = But I tell nobody anything. And you?\nMarta: Yo tampoco. = Neither do I.\nDiego: Le vamos a regalar un viaje a Carmen. = We are going to give Carmen a trip.\nMarta: ¡Qué bonito! ¿Y ella no sabe nada? = How nice! And she knows nothing?\nCarmen: Ahora sí. = Now I do.' },
    { key: 'hear', type: 'listen', title: 'A favour', goal: 'Understand requests', min: 6, ex: 'l1 l2 secret.hearTiles lend.dict show.hearMc' },
    { key: 'talk', type: 'talk', title: 'What shall we give her?', goal: 'Plan a present together', min: 7, ex: 'show.sayEs offer.typeEs gift wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: who gets what', goal: 'Give, tell, lend and show', min: 7, ex: 'd2 l1 lend.typeEs card.typeEs parents.tilesEs o2 write.typeEs what.typeEs explain.hearTiles secret.typeEs' },
  ],
};

export const a2u4: UnitSrc = {
  id: 'a204', section: 'a2', title: 'Give it to me', es: 'Me lo das', scenario: 'Things are borrowed, returned and passed around the table.',
  goals: ['Use two small words together', 'Change le to se', 'Attach both words to a verb'],
  concepts: `
twowords | Person first, then thing | With two small words, the person comes first: me lo das, te la mando. | towhom, itthem | me lo / lo me
selo | le + lo becomes se lo | Le and les become se before lo, la, los, las: se lo doy. | twowords, ledouble | se lo / le lo
attached | Attached with an accent | Both words can be attached to a basic form, which then needs an accent: dármelo. | twowords, beforeverb | dármelo / darmelo`,
  words: `
devolver | to give back / to return | verb | | Te lo devuelvo mañana. = I’ll give it back to you tomorrow. | note: Volver is to go back. Devolver is to give back. | twowords
pasar | to pass / to happen | verb | | ¿Me pasas la sal? = Can you pass me the salt? | | twowords
sal | salt | f | | Falta sal. = It needs salt. | | twowords
cuchillo | knife | m | | El cuchillo está en la mesa. = The knife is on the table. | | twowords
tenedor | fork | m | | Necesito un tenedor. = I need a fork. | | twowords
cuchara | spoon | f | | Una cuchara para la sopa. = A spoon for the soup. | | twowords
paquete | parcel / package | m | | Hay un paquete para ti. = There is a parcel for you. | | selo
cartero | postman / mail carrier | m | | El cartero llega a las diez. = The postman arrives at ten. | | selo | cartera
enviar | to send | verb | | Se lo envío por correo. = I’ll send it to you by post. | | selo | mandar
bicicleta | bicycle / bike | f | | Mi bicicleta es roja. = My bike is red. | | attached | bici`,
  sents: `
salt | ¿La sal? ¿Me {la} pasas, por favor? / ¿La sal? ¿Me la pasa, por favor? / ¿La sal? ¿Me la puedes pasar, por favor? / ¿La sal? ¿Puedes pasármela, por favor? / ¿La sal? ¿Me la puede pasar, por favor? / ¿La sal? Por favor, ¿me la pasas? | The salt? Can you pass it to me, please? / The salt? Could you pass it to me, please? / The salt? Will you pass it to me, please? / The salt? Can you pass it, please? | twowords | lo, le | Person first (me), then the thing (la).
return | El libro {te} lo devuelvo mañana. / Te devuelvo el libro mañana. / Mañana te devuelvo el libro. / El libro mañana te lo devuelvo. / Te voy a devolver el libro mañana. / Voy a devolverte el libro mañana. / Te devuelvo mañana el libro. | I'll give you the book back tomorrow. / I will give you back the book tomorrow. / I'll return the book to you tomorrow. / I'll give the book back to you tomorrow. / The book I'll give back to you tomorrow. | twowords | tú, ti | The book comes first, so “lo” repeats it.
photos | Las fotos {me} las manda mi hermana. / Mi hermana me manda las fotos. / Las fotos me las envía mi hermana. | My sister sends me the photos. / My sister is sending me the photos. / My sister sends the photos to me. / My sister sends me the pictures. | twowords | mí, yo |
him | ¿El paquete? {Se} lo doy al vecino. / ¿El paquete? Se lo doy a la vecina. / ¿El paquete? Se lo voy a dar al vecino. / ¿El paquete? Voy a dárselo al vecino. | The parcel? I'll give it to the neighbour. / The package? I am giving it to the neighbor. / The parcel? I give it to the neighbour. / The package? I'll give it to the neighbor. / The parcel? I'm giving it to the neighbour. | selo | Le, Lo | “Le lo” is impossible. It becomes “se lo”.
truth | No {se} la digo a nadie. / No se lo digo a nadie. / A nadie se lo digo. / A nadie se la digo. / No se lo cuento a nadie. | I don't tell it to anyone. / I don't tell it to anybody. / I tell it to nobody. / I won't tell it to anyone. / I'm not telling it to anyone. / I tell no one. / I don't tell anyone. / I'm not telling anyone. | selo | le, la | For example: la verdad.
yousend | ¿Se {lo} envío por correo, señor? / ¿Se lo mando por correo, señor? / Señor, ¿se lo envío por correo? / ¿Se la envío por correo, señor? / Señor, ¿se la envío por correo? | Shall I send it to you by post, sir? / Shall I send it to you by mail, sir? / Shall I send it by post, sir? / Do I send it to you by post, sir? / Shall I mail it to you, sir? / Can I send it to you by post, sir? / Should I send it to you by mail, sir? | selo | le, te | Señor is usted: le becomes se.
want | Quiero {dárselo} hoy. / Se lo quiero dar hoy. / Hoy quiero dárselo. / Hoy se lo quiero dar. / Quiero dársela hoy. / Se la quiero dar hoy. / Hoy quiero dársela. / Hoy se la quiero dar. | I want to give it to him today. / I want to give it to her today. / I want to give it to them today. / Today I want to give it to him. / I want to give it to you today. | attached | dárlelo, darle lo | 
bike | La bicicleta no puedo {prestártela}. / No puedo prestarte la bicicleta. / No te puedo prestar la bicicleta. / La bicicleta no te la puedo prestar. / No puedo prestarle la bicicleta. / No le puedo prestar la bicicleta. | I can't lend you the bike. / I can't lend you the bicycle. / I cannot lend you the bike. / I can't lend the bike to you. | attached | prestártelo, prestárlate | La bicicleta, so “-la”.
buyme | ¿Me lo {compras}, papá? / Papá, ¿me lo compras? / ¿Me la compras, papá? / Papá, ¿me la compras? / ¿Me lo puedes comprar, papá? / ¿Puedes comprármelo, papá? / ¿Me lo compra, papá? | Will you buy it for me, Dad? / Can you buy it for me, Dad? / Dad, will you buy it for me? / Will you buy me it, Dad? / Dad, can you buy it for me? / Are you buying it for me, Dad? | twowords | compro, comprar | `,
  items: {
    oT: te('Person, then thing', ['When both small words appear, the person comes first. English is the other way round: “give *it* to *me*”.'], 'Me lo das. = You give it to me.\nTe la mando. = I’ll send it to you.\nNos los trae. = He brings them to us.', [['person', 'thing'], ['me, te, nos', 'lo, la, los, las']]),
    o1: ch(84, 'twowords', 'grammar', '“Can you bring it to me?” (el café)', '¿Me lo traes?* / ¿Lo me traes? / ¿Me traes lo?', { lang: 'es', tag: 'word-order' }),
    o2: ti(81, 'twowords', 'Say: I’ll explain it to you (la gramática).', 'Te la explico.', 'lo tú'),
    o3: gp(69, 'twowords', '¿El tenedor? {Te: Tú, Ti} {lo: la, le} paso. ¿Las cucharas? Nos {las: los, la} trae Luis.', { prompt: 'Pass things around the table.', tag: 'pronoun' }),
    sT: te('The sound rule', ['*Le lo* and *les la* do not exist. *Le* and *les* become *se*.', 'This *se* has nothing to do with *se llama*. It just avoids two l- words in a row.'], 'Le doy el libro. Se lo doy. = I give him the book. I give it to him.\nLes escribo la carta. Se la escribo. = I write them the letter. I write it to them.'),
    s1: ch(76, 'selo', 'grammar', 'When does “le” become “se”?', 'Before lo, la, los or las* / Before every verb / Only with usted', { fixed: true }),
    s2: ty(82, 'selo', 'grammar', 'Replace the thing: “Le doy el cuchillo.”', 'Se lo doy.', { tag: 'pronoun' }),
    s3: ty(82, 'selo', 'grammar', 'Replace the thing: “Les mando las fotos.”', 'Se las mando.', { tag: 'pronoun' }),
    s4: ch(99, 'selo', 'reading', '“Se lo digo mañana.” To whom could this be?', 'to him, to her, to them or to you (usted)* / only to him / only to several people', { why: 'Se replaces both le and les. Add “a ella” or “a ustedes” if it is not clear.' }),
    aT: te('One long word', ['With a basic form, you can attach both. Write an accent, so the stress stays where it was: *dar*, *dármelo*.'], 'Voy a dártelo. = I’m going to give it to you.\nTe lo voy a dar. = I’m going to give it to you.\nQuiere vendérmela. = She wants to sell it to me.'),
    a1: ch(77, 'attached', 'grammar', 'Which form is written correctly?', 'dármelo* / darmelo / darmeló', { lang: 'es', tag: 'spelling' }),
    a2: ty(82, 'attached', 'grammar', 'Say it another way: “Te lo voy a explicar.”', 'Voy a explicártelo.', { tag: 'word-order' }),
    m1: mt(22, 'twowords', 'cuchillo=knife; tenedor=fork; cuchara=spoon; plato=plate; vaso=glass; sal=salt', { prompt: 'Lay the table.' }),
    l1: ch(39, 'selo', 'listening', 'Who takes the parcel from the postman?', 'the neighbour* / Ana / nobody', { stim: hear('Buenos días. Tengo un paquete para Ana Luna. Ana no está. ¿Se lo doy a usted? Sí, soy la vecina. Yo se lo doy esta noche.') }),
    l2: ch(45, 'twowords', 'listening', 'What is the problem with the bike?', 'She lent it to someone else* / It does not work / It is too small', { stim: hear('Sofía, ¿me prestas la bicicleta? Lo siento, no puedo. La tiene mi hermano. Se la presto todos los sábados. Te la presto mañana, ¿está bien?') }),
    r1: ch(97, 'selo', 'reading', 'Who ends up with the cake?', 'the dog* / Grandma / the neighbour', { stim: read('La abuela hace un pastel y se lo da a Luis. Luis no tiene hambre y se lo da a Emma. Emma se lo quiere dar al vecino, pero no está en casa. Lo deja en la puerta. El perro del vecino está muy contento.') }),
    r2: ch(99, 'selo', 'reading', '“Luis se lo da a Emma.” What does “lo” stand for?', 'the cake* / Emma / the neighbour', { stim: read('La abuela hace un pastel. Luis no tiene hambre y se lo da a Emma.') }),
    lunch: dl(110, 'twowords', 'Help at a big family lunch.', 'You sit between Ana and her uncle Pedro.', {
      a: { npc: { who: 'Ana', es: '¿Me pasas la sal, por favor?', en: 'Can you pass me the salt, please?' }, ask: { goal: 'Say yes and that you are passing it to her. Use two small words.', need: [['te la', 'tenla', 'aquí']], sample: 'Sí, te la paso.', next: 'b' } },
      b: { npc: { who: 'Ana', es: 'Gracias. Pedro no tiene cuchillo.', en: 'Thanks. Pedro has no knife.' }, options: [{ es: 'Yo se lo doy.', ok: true, next: 'c' }, { es: 'Yo le lo doy.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Pedro', es: 'Muchas gracias. ¿Quién te presta ese libro?', en: 'Thank you very much. Who is lending you that book?' }, ask: { goal: 'Say who is lending it to you.', need: [['me lo', 'es de', 'nadie', 'es mío', 'es mi']], sample: 'Me lo presta Ana.', next: 'd' } },
      d: { npc: { who: 'Pedro', es: 'Entonces, ¿me lo prestas tú a mí después?', en: 'Then will you lend it to me afterwards?' }, end: 'You used two small words together.' } }),
    wri: wr(117, 'selo', 'Write about three things you lend or do not lend. Say to whom and why.', 22, ['Name the thing first', 'Then “se lo”, “se la”, “se los” or “se las”', 'A reason with “porque”'], 'Tengo una bicicleta. A mi hermano se la presto, pero a Diego no se la presto, porque pierde todo. Mis libros se los presto a mis amigos. Mi celular no se lo presto a nadie.', { use: ['se', 'porque'] }),
  },
  guide: [
    { h: 'Order', table: [['1', '2', '3'], ['se', 'me, te, nos', 'lo, la, los, las']], p: ['*Me lo, te la, nos los, se las.* The thing is always last.'] },
    { h: 'Who is se?', p: ['*Se lo doy a él, a ella, a ellos, a usted.* Add the person if it is not clear.'], warn: 'Never “le lo” or “les la”.' },
    { h: 'Accent when attached', p: ['*dar + me + lo = dármelo; mostrar + te + las = mostrártelas; mandar + se + lo = mandárselo*'] },
    { h: 'At the table', p: ['*¿Me pasas el pan?* A friendly present question is the most natural request in many places.'] },
  ],
  refs: [book('B', '361–394', 'Two object pronouns together'), book('N', '395–397', 'Combined object pronouns')],
  media: [
    vid('se', 'Two small words together', 'B0sqZYmRsdI', 'Using DIRECT and INDIRECT object pronouns together in Spanish', 'MaestroKaplan', 482, 'a2', 'en', 'The order of the two words, and why le becomes se.', 'Say “I give it to you”.', ['Turn “le doy el libro” into a sentence with two small words.']),
  ],
  nodes: [
    { key: 'order', type: 'lesson', title: 'Pass it to me', goal: 'Put two small words in order', min: 6, ex: 'oT +pasar,sal,cuchillo,tenedor,cuchara m1 salt.gapPick o1 o2 buyme.gapPick o3 salt.tilesEs salt.typeEs' },
    { key: 'se', type: 'think', title: 'Why se?', goal: 'Change le to se', min: 6, ex: 'sT s1 +paquete,cartero,enviar him.gapPick s2 truth.gapPick s3 yousend.gapPick s4 him.typeEs' },
    { key: 'long', type: 'lesson', title: 'One long word', goal: 'Attach both words', min: 6, ex: 'aT +devolver,bicicleta a1 want.gapPick a2 bike.gapPick return.gapPick want.typeEs' },
    { key: 'cake', type: 'story', title: 'The travelling cake', goal: 'Follow an object from hand to hand', min: 6, ex: 'r1 r2 photos.typeEn buyme.typeEn', story: 'Emma: ¿Y mi libro? = And my book?\nPablo: Se lo presto a Marta. = I’m lending it to Marta.\nEmma: Marta, ¿tienes mi libro? = Marta, do you have my book?\nMarta: No, lo tiene Luis. A él se lo presto todo. = No, Luis has it. I lend him everything.\nEmma: Luis, ¿me lo devuelves? = Luis, will you give it back to me?\nLuis: Claro. Primero lo termino y después te lo doy. = Sure. First I’ll finish it, and then I’ll give it to you.\nEmma: ¡Pero es mío! ¡Y yo también lo quiero leer! = But it’s mine! And I want to read it too!' },
    { key: 'hear', type: 'listen', title: 'A parcel for Ana', goal: 'Understand who gets what', min: 6, ex: 'l1 l2 him.hearTiles truth.dict salt.hearPick' },
    { key: 'talk', type: 'talk', title: 'A big lunch', goal: 'Help at the table', min: 7, ex: 'buyme.sayEs return.typeEs lunch wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: two small words', goal: 'Give it, send it, lend it', min: 7, ex: 'o3 l2 salt.typeEs him.tilesEs s3 yousend.typeEs want.typeEs bike.typeEs return.hearTiles truth.typeEs' },
  ],
};

export const a2u5: UnitSrc = {
  id: 'a205', section: 'a2', title: 'It bothers me, it interests me', es: 'Me molesta, me interesa', scenario: 'You talk about what you like, and what drives you mad, about your city.',
  goals: ['Say what interests, bothers and surprises you', 'Ask for opinions with parecer', 'Emphasise with a mí, a ti'],
  concepts: `
likegustar | Verbs like gustar | With these verbs, the thing is the subject: me molesta el ruido, me interesan los libros. | agreeing, towhom | me interesa / me intereso
seemto | me parece | Parecer gives an opinion: me parece caro. With a full sentence: me parece que no viene. | likegustar, saythat | me parece / parezco
amitoo | A mí sí, a mí no | Add a mí, a ti, a él for contrast. React with a mí también or a mí tampoco. | likegustar, forme | a mí también / yo también`,
  words: `
interesar | to interest | verb | | Me interesa la historia. = I am interested in history. | | likegustar
molestar | to bother / to annoy | verb | | ¿Te molesta la música? = Does the music bother you? | note: It does not mean “molest”. | likegustar
encantar | to delight (to love something) | verb | | Me encanta esta ciudad. = I love this city. | note: Never with “mucho”. | likegustar
parecer | to seem | verb | | ¿Qué te parece? = What do you think of it? | | seemto
importar | to matter | verb | | No me importa. = I don’t mind. | | likegustar
faltar | to be missing / to be lacking | verb | | Me faltan diez pesos. = I am ten pesos short. | | likegustar
historia | history / story | f | | Es una historia larga. = It is a long story. | | likegustar
aburrido | boring / bored | adj | | La película es aburrida. = The film is boring. | note: Es aburrido: boring. Está aburrido: bored. | seemto
tráfico | traffic | m | | Hay mucho tráfico. = There is a lot of traffic. | | likegustar
opinión | opinion | f | | Es mi opinión. = It is my opinion. | | seemto
arte | art | m | | Me interesa el arte. = I am interested in art. | | amitoo`,
  sents: `
noise | Me {molesta} el ruido. / El ruido me molesta. / Me molestan los ruidos. | The noise bothers me. / Noise bothers me. / The noise annoys me. / Noise annoys me. | likegustar | molesto, molestan | The noise does the bothering, so the verb is singular.
history | Me {interesa} mucho la historia. / La historia me interesa mucho. / Me interesa la historia mucho. / Estoy muy interesado en la historia. / Estoy muy interesada en la historia. | I am very interested in history. / History interests me a lot. / I'm really interested in history. / History interests me very much. / I am very interested in the story. / The story interests me a lot. | likegustar | intereso, interesan | 
books | ¿Te {interesan} estos libros? / ¿Le interesan estos libros? / ¿Estos libros te interesan? / ¿Les interesan estos libros? / ¿Estás interesado en estos libros? / ¿Estás interesada en estos libros? | Are you interested in these books? / Do these books interest you? | likegustar | interesa, interesas | Several books: interesan.
love | A mi hermana {le} encantan los gatos. / Le encantan los gatos a mi hermana. / Mi hermana ama los gatos. / Los gatos le encantan a mi hermana. / A mi hermana los gatos le encantan. / Le encantan a mi hermana los gatos. | My sister loves cats. | likegustar | se, la | Added to “a mi hermana”, “le” is still needed.
think | ¿Qué te {parece} la idea? / ¿Qué le parece la idea? / ¿Qué te parece esa idea? / ¿Qué piensas de la idea? / ¿Qué opinas de la idea? / ¿Qué opina de la idea? / ¿Qué piensa de la idea? | What do you think of the idea? / What do you think about the idea? / How does the idea seem to you? | seemto | pareces, parecen | 
seems | Me parece {que} es demasiado caro. / Me parece demasiado caro. / Creo que es demasiado caro. / Me parece que es demasiado cara. / Me parece demasiado cara. / Creo que es demasiado cara. / Pienso que es demasiado caro. / Pienso que es demasiado cara. | I think it is too expensive. / It seems too expensive to me. / I think that it's too expensive. / I think it's too expensive. / It seems to me that it is too expensive. | seemto | qué, de | 
mind | No me {importa} esperar. / No me molesta esperar. / Esperar no me importa. / Esperar no me molesta. | I don't mind waiting. / I do not mind waiting. / It doesn't matter to me to wait. | likegustar | importo, importan | An action counts as singular.
short | Nos {faltan} dos sillas. / Faltan dos sillas. / Nos hacen falta dos sillas. / Necesitamos dos sillas más. | We are two chairs short. / We're missing two chairs. / We need two more chairs. / Two chairs are missing. / We are missing two chairs. / We need two chairs. / We are short two chairs. / We are short of two chairs. | likegustar | falta, faltamos | 
neither | —No me gusta el tráfico. —A {mí} tampoco. | “I don't like the traffic.” “Neither do I.” / “I don't like the traffic.” “Me neither.” / “I don't like traffic.” “Me neither.” / “I don't like traffic.” “Neither do I.” | amitoo | me, yo | Gustar needs “a mí”, not “yo”.`,
  items: {
    gT: te('You know the pattern', ['*Me gusta* has a big family. The thing you react to decides the ending: *-a* or *-e* for one, *-an* or *-en* for several (*me parece, me parecen*).'], 'Me encanta el mar. = I love the sea.\nMe molestan los perros. = Dogs bother me.\n¿Te interesa el arte? = Are you interested in art?\nNos falta tiempo. = We don’t have enough time.'),
    g1: ch(108, 'likegustar', 'reading', 'Someone wants to open the window. You are fine with it. What do you say?', 'No me molesta.* / No molesto. / Me molesta mucho.', { lang: 'es' }),
    g2: gp(60, 'likegustar', 'A mis padres les {encanta: encantan, encantamos} bailar, pero no les {gustan: gusta, gustamos} las fiestas grandes.', { prompt: 'Complete both gaps.', tag: 'number' }),
    g3: ch(84, 'likegustar', 'grammar', 'Which sentence is right?', 'Me encanta el chocolate.* / Me encanta mucho el chocolate. / Encanto el chocolate.', { lang: 'es', why: '“Encantar” already means to like very much, so “mucho” is not used.' }),
    pT: te('Asking for an opinion', ['*¿Qué te parece?* asks what you think of something. Answer with *me parece* + a describing word, or *me parece que* + a sentence.'], '¿Qué te parece el hotel? = What do you think of the hotel?\nMe parece muy caro. = I think it’s very expensive.\nMe parece que está cerrado. = I think it is closed.'),
    p1: gp(68, 'seemto', '¿Qué te {parecen: parece, pareces} las fotos? Me {parecen: parece, parezco} muy bonitas.', { prompt: 'Las fotos: several. Complete the dialogue.', tag: 'number' }),
    p2: ch(99, 'seemto', 'reading', '“Estoy aburrida” and “soy aburrida”. Which one would you rather not say about yourself?', 'soy aburrida* / estoy aburrida / both mean the same', { lang: 'es', why: '“Soy aburrida” says that you are a boring person.' }),
    aT: te('Me too, me neither', ['With *gustar* verbs, react with *a mí*. With other verbs, react with *yo*.'], '—Me gusta el arte. —A mí también. = “I like art.” “Me too.”\n—No me gusta. —A mí tampoco. = “I don’t like it.” “Me neither.”\n—No me molesta. —A mí sí. = “It doesn’t bother me.” “It bothers me.”\n—Trabajo mucho. —Yo también. = “I work a lot.” “Me too.”'),
    a1: ch(105, 'amitoo', 'reading', '“Me interesa el arte.” You feel the same.', 'A mí también.* / Yo también. / A mí tampoco.', { lang: 'es', tag: 'pronoun' }),
    a2: ch(105, 'amitoo', 'reading', '“No me gusta el café.” You love coffee.', 'A mí sí.* / A mí también. / A mí no.', { lang: 'es' }),
    a3: ch(43, 'amitoo', 'listening', 'Listen. You are the same. What do you say?', 'Yo tampoco.* / A mí tampoco. / Yo también.', { lang: 'es', stim: hear('Yo no trabajo los lunes.'), why: 'Trabajar is not like gustar, so “yo”.' }),
    m1: mt(22, 'likegustar', 'me encanta=I love it; me molesta=it bothers me; me interesa=it interests me; me falta=I don’t have enough of it; no me importa=I don’t mind; me parece bien=that seems fine to me', { prompt: 'Match the reactions.' }),
    l1: ch(39, 'likegustar', 'listening', 'What bothers Carmen most?', 'the neighbours’ music* / the traffic / the prices', { stim: hear('Me encanta mi barrio. Hay mucho tráfico, pero no me importa. Los precios me parecen normales. ¡Pero la música de los vecinos a las tres de la mañana! Eso sí me molesta.') }),
    l2: ch(41, 'seemto', 'listening', 'True or false: Luis thinks the film is boring.', 'True* / False', { fixed: true, stim: hear('¿Qué te parece la película, Luis? Mmm, es un poco larga y no pasa nada. A mí me parece aburrida. ¿Y a ti?') }),
    r1: ch(97, 'amitoo', 'reading', 'What do Emma and Pablo agree on?', 'the food* / the museum / the beach', { stim: read('Emma: Me encanta esta ciudad. El museo es muy interesante. — Pablo: A mí me parece aburrido. No me interesa el arte. — Emma: ¿Y la playa? — Pablo: Me molesta el sol. — Emma: ¿Te gusta algo? — Pablo: La comida me encanta. — Emma: ¡A mí también!') }),
    r2: ch(98, 'likegustar', 'reading', 'What kind of plan would suit both?', 'dinner at a good restaurant* / a day at the beach / a visit to the museum', { stim: read('A Pablo no le interesa el arte y le molesta el sol. La comida le encanta. A Emma le gusta todo.') }),
    talk: dl(112, 'seemto', 'Exchange opinions about the city. There is no right opinion.', 'You take a walk with Sofía, who lives here.', {
      a: { npc: { who: 'Sofía', es: '¿Qué te parece mi ciudad?', en: 'What do you think of my city?' }, ask: { goal: 'Give your opinion with “me parece”, “me encanta” or “me gusta”.', need: [['me parece', 'me parecen', 'me encanta', 'me encantan', 'me gusta', 'me gustan', 'me interesa', 'me interesan', 'creo', 'pienso']], sample: 'Me parece muy bonita.', next: 'b' } },
      b: { npc: { who: 'Sofía', es: 'A mí me gusta mucho, pero me molesta el tráfico.', en: 'I like it a lot, but the traffic bothers me.' }, options: [{ es: 'A mí también me molesta.', ok: true, next: 'c' }, { es: 'Yo también me molesta.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Sofía', es: '¿Te interesa la historia? Hay un museo muy bueno.', en: 'Are you interested in history? There is a very good museum.' }, ask: { goal: 'Say whether it interests you.', need: [['me interesa', 'me gusta', 'me encanta', 'me parece', 'sí', 'no', 'claro']], sample: 'Sí, me interesa mucho.', next: 'd' } },
      d: { npc: { who: 'Sofía', es: 'Está bien. ¿Comemos algo? ¡Me encanta comer!', en: 'All right. Shall we eat something? I love eating!' }, end: 'You shared opinions like a local.' } }),
    wri: wr(117, 'likegustar', 'Write about your city or town: what you love, what bothers you, and what is missing.', 24, ['“Me encanta” or “me encantan”', '“Me molesta” or “me molestan”', '“Falta” or “faltan”', 'One opinion with “me parece”'], 'Vivo en una ciudad pequeña. Me encantan los parques y me interesa la historia del barrio. Me molesta el tráfico por la mañana. Faltan autobuses y me parece que los apartamentos son muy caros.', { use: ['me encanta', 'me molesta', 'me parece'] }),
  },
  guide: [
    { h: 'The family of gustar', table: [['Verb', 'Example', 'English'], ['encantar', 'Me encanta leer.', 'I love reading.'], ['interesar', 'Le interesa el arte.', 'She is interested in art.'], ['molestar', 'Nos molesta el ruido.', 'The noise bothers us.'], ['importar', 'No me importa.', 'I don’t mind.'], ['parecer', 'Me parece bien.', 'That seems fine to me.'], ['faltar', 'Me falta tiempo.', 'I don’t have enough time.'], ['doler', 'Me duele el pie.', 'My foot hurts.']] },
    { h: 'A mí, a ti, a él', p: ['Use them for contrast or to make clear who: *A mí me gusta, pero a ella no.* The short word stays.'] },
    { h: 'Encantar, amar, querer', p: ['*Me encanta* is mostly for things and activities. Said of a person, it means you find them delightful or attractive. For people you love, say *te quiero* or, stronger, *te amo*.'], warn: '“Me encanta mucho” is not used.' },
    { h: 'Molestar', p: ['*Perdón, ¿te molesto?* means “Sorry, am I disturbing you?” It is an everyday word.'] },
  ],
  refs: [book('N', '398–402', 'Verbs like gustar')],
  media: [
    vid('react', 'More verbs like gustar', '2g6TmTBCgLg', 'Verbs Like Gustar (including 5 Must-Know Verbs)', 'Real Fast Spanish', 536, 'a2', 'en', 'Useful verbs that work like gustar, such as importar.', 'Say one thing that bothers you.', ['Use one new verb in a sentence about yourself.']),
  ],
  nodes: [
    { key: 'react', type: 'lesson', title: 'Love it, hate it', goal: 'React to things', min: 6, ex: 'gT +interesar,molestar,encantar,importar,tráfico noise.gapPick g1 books.gapPick g3 love.gapPick g2 m1 noise.typeEs' },
    { key: 'seem', type: 'lesson', title: 'What do you think?', goal: 'Ask for and give opinions', min: 6, ex: 'pT +parecer,aburrido,opinión think.gapPick p1 seems.gapPick p2 think.tilesEs seems.typeEs' },
    { key: 'too', type: 'think', title: 'Me too, me neither', goal: 'Agree and disagree', min: 6, ex: 'aT +historia,arte,faltar a1 neither.gapPick a2 a3 history.gapPick short.gapPick history.tilesEs' },
    { key: 'city', type: 'story', title: 'Do you like anything?', goal: 'Compare two opinions', min: 6, ex: 'r1 r2 mind.gapPick short.typeEn', story: 'Emma: ¿Te molesta si abro la ventana? = Do you mind if I open the window?\nPablo: No, no me importa. = No, I don’t mind.\nEmma: ¿Y la música? = And the music?\nPablo: Tampoco me molesta. = That doesn’t bother me either.\nEmma: ¿Qué te molesta, entonces? = What does bother you, then?\nPablo: Las preguntas. = Questions.' },
    { key: 'hear', type: 'listen', title: 'Three in the morning', goal: 'Understand opinions', min: 6, ex: 'l1 l2 love.hearTiles noise.dict seems.hearMc' },
    { key: 'talk', type: 'talk', title: 'A walk with Sofía', goal: 'Exchange opinions', min: 7, ex: 'think.sayEs mind.typeEs talk wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: opinions', goal: 'React and give opinions', min: 7, ex: 'g2 l1 history.typeEs books.typeEs think.typeEs a1 seems.tilesEs love.typeEs short.hearTiles mind.typeEs' },
  ],
};
