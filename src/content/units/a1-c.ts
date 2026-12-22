import { book, ch, dl, gp, hear, mt, read, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const a1u11: UnitSrc = {
  id: 'a111', section: 'a1', title: 'What’s the weather like?', es: '¿Qué tiempo hace?', scenario: 'You check the weather and decide what to do.',
  goals: ['Say what the weather is like', 'Follow a short forecast', 'Plan around the weather'],
  concepts: `
weather | Weather with hace | Spanish uses “hace”, which means makes: hace calor, hace frío, hace sol. | howmany | hace calor / es calor
sky | está and hay in the weather | Está describes the sky: está nublado. Hay names what is there: hay viento, hay nubes. | estar, hay, weather | está / hace
rain | llueve and nieva | These verbs need no subject. Spanish has no word for the “it” in “it rains”. | weather, erir | llueve / lluvia`,
  words: `
tiempo | weather / time | m |  | Hoy hace buen tiempo. = The weather is good today. | note: The same word also means time, as in “no tengo tiempo”. | weather | clima / el clima
sol | sun | m | sol | Hace mucho sol. = It is very sunny. | | weather
calor | heat | m | | Hace calor en julio. = It is hot in July. | | weather
frío | cold | m | | Hace frío en enero. = It is cold in January. | | weather
viento | wind | m | | Hoy hay viento. = It is windy today. | | sky
nube | cloud | f | | Hay una nube blanca. = There is a white cloud. | | sky
nublado | cloudy | adj | | Está nublado. = It is cloudy. | | sky
llueve | it rains / it is raining | verb | | Llueve mucho en abril. = It rains a lot in April. | note: From the verb “llover”. “Está lloviendo” means it is raining right now. | rain | está lloviendo
nieva | it snows / it is snowing | verb | | Nieva en las montañas. = It snows in the mountains. | note: From the verb “nevar”. | rain | está nevando
paraguas | umbrella | m | | Llevo un paraguas. = I am carrying an umbrella. | note: The same form for one and for several. | rain
montaña | mountain | f | | La montaña es muy alta. = The mountain is very high. | | rain
si | if | conj | | Si llueve, no voy. = If it rains, I am not going. | note: No accent. “Sí” with an accent means yes. | rain`,
  sents: `
hot | En verano {hace} mucho calor. / Hace mucho calor en verano. / En el verano hace mucho calor. / Hace mucho calor en el verano. | In summer it is very hot. / It is very hot in summer. / In the summer it is very hot. / It is very hot in the summer. / It's very hot in summer. / It's very hot in the summer. | weather | es, está | Heat and cold take “hace”.
cold | Hoy hace {mucho} frío. / Hace mucho frío hoy. | Today it is very cold. / It is very cold today. | weather | muy, más | “Frío” is a noun here, so use “mucho”, not “muy”.
what | ¿Qué tiempo {hace} hoy? / ¿Qué tiempo hace? / ¿Cómo está el tiempo hoy? / ¿Cómo está el clima hoy? / ¿Cómo está el clima? / ¿Cómo está el tiempo? / ¿Qué clima hace hoy? / ¿Hoy qué tiempo hace? | What is the weather like today? / What's the weather like today? / How is the weather today? / How's the weather today? | weather | es, hay | Literally: what weather does it make?
cloudy | {Está} nublado, pero no llueve. / Está nublado pero no está lloviendo. | It is cloudy, but it is not raining. / It's cloudy, but it isn't raining. / It is cloudy, but it isn't raining. | sky | Hace, Hay | “Nublado” is an adjective, so use “está”.
wind | Hay mucho {viento} en la playa. / En la playa hay mucho viento. / Hace mucho viento en la playa. / En la playa hace mucho viento. | It is very windy on the beach. / It is very windy at the beach. / There is a lot of wind on the beach. / There is a lot of wind at the beach. / There's a lot of wind on the beach. | sky | ventana, nublado | Both “hay viento” and “hace viento” are used.
rains | En primavera {llueve} mucho aquí. / Aquí llueve mucho en primavera. / Llueve mucho aquí en primavera. / Aquí en primavera llueve mucho. / En primavera aquí llueve mucho. / Llueve mucho en primavera aquí. / En la primavera llueve mucho aquí. | In spring it rains a lot here. / It rains a lot here in spring. / Here it rains a lot in spring. / It rains a lot here in the spring. | rain | lluvia, llueves | “Lluvia” is the noun, rain.
snows | En invierno {nieva} en las montañas. / Nieva en las montañas en invierno. / En las montañas nieva en invierno. / Nieva en invierno en las montañas. / En el invierno nieva en las montañas. | In winter it snows in the mountains. / It snows in the mountains in winter. / In the winter it snows in the mountains. / It snows in the mountains in the winter. | rain | nieve, nublado | “Nieve” is the noun, snow.
umbrella | Si llueve, {llevo} un paraguas. / Llevo un paraguas si llueve. / Si llueve, llevo paraguas. / Llevo paraguas si llueve. | If it rains, I take an umbrella. / If it rains, I carry an umbrella. / I take an umbrella if it rains. / I carry an umbrella if it rains. / If it is raining, I take an umbrella. / If it rains, I will take an umbrella. / If it rains, I bring an umbrella. | rain | llego, llevas | 
stay | Si hace {buen} tiempo, vamos a la playa. / Vamos a la playa si hace buen tiempo. | If the weather is good, we are going to the beach. / If the weather is good, we go to the beach. / If the weather is nice, we go to the beach. / If the weather is nice, we are going to the beach. / We are going to the beach if the weather is good. / We go to the beach if the weather is good. / If the weather is good, we will go to the beach. / If the weather is nice, we will go to the beach. / We will go to the beach if the weather is good. | weather | bueno, bien | “Bueno” becomes “buen” before a masculine noun.`,
  items: {
    wT: te('The weather “makes”', ['English says “it *is* hot”. Spanish says “it *makes* heat”: *hace calor*.', 'Because *calor* and *frío* are nouns here, “very” is *mucho*, not *muy*.'], 'Hace calor. = It is hot.\nHace mucho frío. = It is very cold.\nHace buen tiempo. = The weather is good.\nHace mal tiempo. = The weather is bad.'),
    w1: ch(84, 'weather', 'grammar', 'You step outside and it is very cold. What do you say?', 'Hace mucho frío.* / Es muy frío. / Estoy mucho frío.', { lang: 'es', why: 'Weather takes “hace”, and “frío” is a noun, so “mucho”.' }),
    w2: gp(60, 'weather', 'En enero {hace: es, está} frío, y en julio hace {mucho: muy, más} calor.', { prompt: 'Complete both gaps.' }),
    sT: te('What does the sky look like?', ['Look at what follows each verb. When is it *está*, and when is it *hay*?'], 'Está nublado. = It is cloudy.\nHay nubes. = There are clouds.\nHay viento. = It is windy.\nEstá despejado. = The sky is clear.'),
    s1: ch(76, 'sky', 'grammar', 'What follows “está” in these examples?', 'A word that describes the sky* / The name of a thing / A number', { fixed: true, why: 'Está nublado (describes), but hay nubes (names a thing).' }),
    s2: gp(69, 'sky', 'Hoy {hace: es, está} sol, pero {hay: está, es} viento. En la montaña {está: hay, hace} nublado.', { prompt: 'Complete the forecast.', tag: 'ser-estar' }),
    rT: te('Rain without “it”', ['Verbs like *llueve* stand alone. Do not look for a word for “it”.', 'The nouns are *la lluvia* (rain) and *la nieve* (snow).'], 'Llueve. = It is raining.\nNo llueve mucho. = It does not rain much.\nNieva en enero. = It snows in January.'),
    r0: ty(82, 'rain', 'grammar', 'Make it negative: “Llueve hoy.”', 'No llueve hoy. / Hoy no llueve.', { tag: 'word-order' }),
    m1: mt(22, 'weather', 'hace sol=it is sunny; hace frío=it is cold; está nublado=it is cloudy; hay viento=it is windy; llueve=it is raining', { prompt: 'Match the weather.' }),
    l1: ch(39, 'rain', 'listening', 'Where does it rain today?', 'in Lima* / in Madrid / in Bogotá', { stim: hear('Hoy en Madrid hace mucho sol. En Bogotá está nublado, y en Lima llueve.') }),
    l2: ch(45, 'sky', 'listening', 'Listen to the forecast. When is a good day for the beach?', 'Saturday* / Friday / Sunday', { stim: hear('Buenos días. El viernes llueve en la playa y hace frío. El sábado hace sol y no hay viento. El domingo está nublado y hay mucho viento.'), why: '“El sábado hace sol y no hay viento.”' }),
    l3: ch(41, 'weather', 'listening', 'True or false: it is hot today.', 'False* / True', { fixed: true, stim: hear('Hoy hace sol, pero también hace mucho frío. Llevo un abrigo.') }),
    d1: ch(98, 'weather', 'reading', 'Which season is it?', 'winter* / summer / spring', { stim: read('Hace mucho frío. Nieva en la ciudad y los niños llevan abrigo y sombrero. A las cinco ya es de noche.') }),
    d2: ch(97, 'rain', 'reading', 'What does Diego do if it rains?', 'He watches a film at home* / He walks on the beach / He buys an umbrella', { stim: read('El domingo es mi día favorito. Si hace sol, camino en la playa con mi perro. Si llueve, no voy a la playa: tomo un café y veo una película en casa. Diego') }),
    chat: dl(114, 'weather', 'Reach your goal: agree on a plan that fits the weather.', 'Sofía calls you on Saturday morning.', {
      a: { npc: { who: 'Sofía', es: '¡Hola! ¿Qué tiempo hace cerca de tu casa?', en: 'Hi! What is the weather like near your home?' }, ask: { goal: 'Say what the weather is like. Use hace, está, hay, llueve or nieva.', need: [['hace', 'está', 'hay', 'llueve', 'nieva', 'lloviendo']], sample: 'Hace sol, pero hay viento.', next: 'b' } },
      b: { npc: { who: 'Sofía', es: 'Aquí llueve. ¿Vamos al cine o a la playa?', en: 'Here it is raining. Shall we go to the cinema or the beach?' }, options: [{ es: 'Si llueve, vamos al cine.', ok: true, next: 'c' }, { es: 'Sí llueve, vamos el cine.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Sofía', es: 'Muy bien. ¿A qué hora?', en: 'Good. What time?' }, ask: { goal: 'Suggest a time.', need: [['a las', 'a la una', 'mediodía', 'tarde', 'noche', 'mañana']], sample: 'A las seis.', next: 'd' } },
      d: { npc: { who: 'Sofía', es: 'Perfecto. ¡Y lleva un paraguas!', en: 'Perfect. And take an umbrella!' }, end: 'You described the weather and agreed on a plan.' } }),
    wri: wr(117, 'weather', 'Describe the weather where you live, in two different seasons.', 16, ['“Hace” with heat, cold or sun', 'A sentence with “llueve” or “nieva”', 'Two seasons or months'], 'En verano hace mucho calor y hace sol. En invierno hace frío y a veces nieva. En abril llueve mucho.', { use: ['hace', 'en'] }),
    q: ti(93, 'weather', 'You are about to pack. Ask a friend in Lima about the weather there.', '¿Qué tiempo hace en Lima? / En Lima, ¿qué tiempo hace?', 'es cuál'),
  },
  guide: [
    { h: 'Three verbs for the weather', table: [['Verb', 'Use', 'Example'], ['hace', 'heat, cold, sun, wind, good or bad weather', 'Hace calor.'], ['está', 'what the sky is like', 'Está nublado.'], ['hay', 'things you can see', 'Hay nubes.']], p: ['Wind goes with both: *hace viento*, *hay viento*.'] },
    { h: 'Very hot', p: ['Say *mucho* with nouns: *hace mucho calor*, *hace mucho frío*. Say *muy* with adjectives: *está muy nublado*.'], warn: '“Estoy caliente” does not mean you feel hot. It can sound sexual. Say “tengo calor”.' },
    { h: 'Rain and snow', p: ['*Llueve* and *nieva* cover “it rains” and “it is raining”. For right now, many people say *está lloviendo*.'] },
    { h: 'If', p: ['*Si* (if) has no accent. *Sí* (yes) has one: *Sí, voy si hace sol.*'] },
  ],
  refs: [book('N', '38–44', 'Weather expressions with hacer, estar and haber'), book('B', '45–78', 'Estar and hay')],
  media: [
    vid('sky', 'Talk about the weather', 'K3XN9ohrXYU', 'Learn Spanish: Talking about the weather', 'Butterfly Spanish', 486, 'a1', 'en', 'Hace frío, hace calor, está nevando and good or bad weather.', 'Say what the weather is like now.', ['Say why it is hot or cold, with “porque”.']),
  ],
  nodes: [
    { key: 'hace', type: 'lesson', title: 'Hot or cold?', goal: 'Talk about heat, cold and sun', min: 6, ex: 'wT +tiempo,sol,calor,frío hot.gapPick w1 cold.gapPick w2 what.tilesEs q cold.typeEs' },
    { key: 'sky', type: 'think', title: 'Look at the sky', goal: 'Choose between está, hay and hace', min: 6, ex: 'sT s1 +viento,nube,nublado cloudy.gapPick wind.gapPick s2 cloudy.tilesEs wind.typeEs' },
    { key: 'rain', type: 'lesson', title: 'Rain and snow', goal: 'Say that it rains or snows', min: 6, ex: 'rT +llueve,nieva,montaña,paraguas,si rains.gapPick r0 snows.gapPick m1 umbrella.tilesEs rains.typeEs' },
    { key: 'day', type: 'story', title: 'A change of plan', goal: 'Follow a plan that depends on the weather', min: 6, ex: 'd1 d2 stay.typeEn umbrella.gapPick', story: 'Emma: ¡Hoy vamos a la playa! ¿Qué tiempo hace? = Today we are going to the beach! What is the weather like?\nLuis: Hace sol, pero hay muchas nubes en las montañas. = It is sunny, but there are many clouds over the mountains.\nEmma: Entonces llevo un paraguas. = Then I am taking an umbrella.\nLuis: ¿Un paraguas a la playa? = An umbrella to the beach?\nEmma: ¡Mira! Ahora llueve. = Look! It is raining now.\nLuis: No tengo paraguas. ¡Hace frío! = I have no umbrella. It is cold!\nEmma: Aquí, debajo del mío. Vamos al café. = Here, under mine. Let’s go to the café.' },
    { key: 'hear', type: 'listen', title: 'The forecast', goal: 'Understand a short forecast', min: 6, ex: 'l1 l3 l2 hot.hearTiles rains.dict snows.hearPick' },
    { key: 'talk', type: 'talk', title: 'Cinema or beach?', goal: 'Agree on a plan', min: 7, ex: 'what.sayEs stay.gapPick cloudy.read chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: the weather', goal: 'Talk about the weather', min: 7, ex: 's2 l2 what.typeEs hot.typeEs cloudy.typeEs snows.hearTiles umbrella.typeEs wind.typeEn stay.gapType rains.dict' },
  ],
};

export const a1u12: UnitSrc = {
  id: 'a112', section: 'a1', title: 'Can you? Do you want to?', es: '¿Puedes? ¿Quieres?', scenario: 'You invite people, accept, and say no politely.',
  goals: ['Invite someone', 'Say what you can and cannot do', 'Refuse politely with a reason'],
  concepts: `
boot | Verbs that change inside | In some verbs the vowel before the ending changes, except with nosotros: puedo, but podemos. | erir, arverbs | puedo / podo
can | poder + verb | Poder is followed directly by the basic form of the next verb: puedo venir. | boot | puedo / puede
wantto | querer + verb | Querer + basic form means want to: quiero ir. No extra word for “to”. | boot, want | quiero ir / quiero a ir`,
  words: `
poder | to be able to / can | verb | | No puedo hoy. = I can’t today. | | can
querer | to want / to love | verb | | Queremos un café. = We want a coffee. | | wantto
venir | to come | verb | | ¿Puedes venir? = Can you come? | | can
cenar | to have dinner | verb | | Cenamos a las nueve. = We have dinner at nine. | | wantto
ayudar | to help | verb | | ¿Puedo ayudar? = Can I help? | | can
abrir | to open | verb | | ¿Puedes abrir la ventana? = Can you open the window? | | can
cine | cinema / movies | m | | Vamos al cine. = We are going to the cinema. | | wantto
esta noche | tonight | adv | | Esta noche hay una fiesta. = There is a party tonight. | | wantto
claro | of course | phrase | | Claro, vamos. = Of course, let’s go. | | wantto | claro que sí / por supuesto
lo siento | I’m sorry | phrase | | Lo siento, no puedo. = I’m sorry, I can’t. | note: For bumping into someone, say “perdón”. | can
ocupado | busy | adj |  | Estoy ocupado hoy. = I am busy today. |  | can | ocupada`,
  sents: `
help | ¿{Puedes} ayudar a mi madre? / ¿Puede ayudar a mi madre? / ¿Puedes ayudar a mi mamá? / ¿Puede ayudar a mi mamá? / ¿Pueden ayudar a mi madre? | Can you help my mother? / Can you help my mum? / Can you help my mom? / Could you help my mother? | can | Puedo, Podemos | With people, add “a” after verbs like ayudar.
cannot | Lo siento, no {puedo} esta noche. / Lo siento, esta noche no puedo. | I'm sorry, I can't tonight. / Sorry, I can't tonight. / I am sorry, tonight I can't. / Sorry, I cannot tonight. | can | podo, puede | o becomes ue: puedo.
come | ¿Quieres {venir} al cine con nosotros? / ¿Quieres venir con nosotros al cine? / ¿Quiere venir al cine con nosotros? | Do you want to come to the cinema with us? / Do you want to come to the movies with us? / Would you like to come to the cinema with us? / Do you want to come with us to the cinema? / Do you want to come with us to the movies? / Would you like to come to the movies with us? / Would you like to come with us to the cinema? | wantto | vienes, a venir | After “querer”, use the basic form.
wewant | {Queremos} cenar a las nueve. / A las nueve queremos cenar. / Queremos cenar a las 9. | We want to have dinner at nine. / We want to have dinner at nine o'clock. / We want to eat dinner at nine. / We want dinner at nine. / We want to have dinner at 9. / We want to eat at nine. | wantto | Quieremos, Quieren | Nosotros keeps the plain “e”.
wecan | No {podemos} abrir la puerta. | We can't open the door. / We cannot open the door. / We are not able to open the door. | can | puedemos, pueden | Nosotros keeps the plain “o”.
they | Mis amigos no {pueden} venir hoy. / Hoy mis amigos no pueden venir. / Hoy no pueden venir mis amigos. / Mis amigos hoy no pueden venir. / No pueden venir mis amigos hoy. | My friends can't come today. / My friends cannot come today. / Today my friends can't come. | can | podemos, puede | 
window | ¿{Puedo} abrir la ventana? | Can I open the window? / May I open the window? | can | Puede, Poder |
she | Mi hermana {quiere} vivir en España. | My sister wants to live in Spain. | wantto | quiero, quere | e becomes ie: quiere.
busy | Hoy no puedo {porque} estoy ocupado. / No puedo hoy porque estoy ocupado. / Hoy no puedo porque estoy ocupada. / No puedo hoy porque estoy ocupada. | I can't today because I am busy. / Today I can't because I'm busy. / I cannot today because I am busy. | can | por qué, pero | One word, no accent: “because”.`,
  items: {
    bT: te('The vowel opens up', ['Compare the forms. Where does the vowel change, and where does it stay?'], 'puedo, puedes, puede = I can, you can, he or she can\npodemos = we can\nquiero, quieres, quiere = I want, you want, he or she wants\nqueremos = we want'),
    b1: ch(76, 'boot', 'grammar', 'Which person keeps the original vowel?', 'nosotros* / yo / ellos', { fixed: true, why: 'podemos, queremos. Yo, tú, él and ellos change. In Spain, vosotros also keeps the vowel: podéis.' }),
    b2: ty(71, 'boot', 'grammar', 'poder → yo', 'puedo', { strict: true, tag: 'verb-person' }),
    b3: ty(71, 'boot', 'grammar', 'querer → ellos', 'quieren', { strict: true, tag: 'verb-person' }),
    b4: ty(71, 'boot', 'grammar', 'poder → nosotros', 'podemos', { strict: true, tag: 'verb-person', stim: { text: 'puedo, puedes, puede, …' } }),
    vT: te('One changes, one does not', ['After *poder* and *querer*, the second verb stays in its basic form.', 'English adds “to”. Spanish adds nothing: *quiero cenar*.'], 'Puedo venir. = I can come.\nQuiero ir al cine. = I want to go to the cinema.\nNo quiere bailar. = She does not want to dance.'),
    v1: ch(84, 'wantto', 'grammar', 'Which sentence is right?', 'Quiero comer pan.* / Quiero a comer pan. / Quiero como pan.', { lang: 'es' }),
    v2: gp(60, 'can', '{Quiero: Quiere, Querer} ir a la fiesta, pero no {puedo: puede, podemos}.', { prompt: 'You are talking about yourself. Complete both gaps.', tag: 'verb-person' }),
    m1: mt(28, 'can', 'claro=of course; lo siento=I’m sorry; no puedo=I can’t; otro día=another day; vamos=let’s go', { prompt: 'Match the replies.' }),
    p1: ch(105, 'can', 'reading', 'A friend asks: “¿Quieres cenar con nosotros?” You are busy. Which reply is polite?', 'Lo siento, no puedo. ¿Otro día?* / No quiero. / Sí, claro, vamos.', { lang: 'es', why: 'A short apology, and an offer for another day.' }),
    l1: ch(43, 'wantto', 'listening', 'Listen to the question. Which is a good answer?', 'Sí, claro. ¿A qué hora?* / Sí, es mi hermana. / Son veinte.', { lang: 'es', stim: hear('¿Quieres ir al cine esta noche?') }),
    l2: ch(39, 'can', 'listening', 'Why can Marta not come?', 'She has to work* / She is ill / She has no money', { stim: hear('Hola, soy Marta. Quiero ir a la fiesta, pero no puedo. Trabajo esta noche. ¡Lo siento!') }),
    l3: ch(45, 'can', 'listening', 'What do they decide?', 'to have dinner on Saturday* / to have dinner tonight / to go to the cinema on Sunday', { stim: hear('¿Quieres cenar esta noche? Esta noche no puedo, estoy ocupado. ¿Puedes el viernes? No, el viernes trabajo. ¿Y el sábado? El sábado, perfecto.') }),
    r1: ch(97, 'can', 'reading', 'Who can go to the party?', 'only Pablo* / Pablo and Ana / everyone', { stim: read('Ana quiere ir a la fiesta, pero no puede: su hijo está mal. Diego y Carmen no pueden porque trabajan. Pablo no trabaja hoy. ¡Él sí puede!') }),
    r2: ch(108, 'can', 'reading', 'Your bag is heavy and you need a hand. What do you ask?', '¿Me puedes ayudar, por favor?* / ¿Puedo ayudar, por favor? / ¿Quiero ayudar?', { lang: 'es', why: '“¿Puedo ayudar?” offers help. “¿Me puedes ayudar?” asks for it.' }),
    chat: dl(110, 'wantto', 'Turn down the first idea politely and agree on another.', 'Diego writes to you.', {
      a: { npc: { who: 'Diego', es: '¡Hola! ¿Quieres venir al cine esta noche?', en: 'Hi! Do you want to come to the cinema tonight?' }, ask: { goal: 'Say sorry and that you can’t.', need: [['siento', 'perdón', 'disculpa', 'pena'], ['no puedo']], sample: 'Lo siento, esta noche no puedo.', next: 'b' } },
      b: { npc: { who: 'Diego', es: '¡Qué pena! ¿Por qué no puedes?', en: 'What a shame! Why can’t you?' }, ask: { goal: 'Give a reason: you work, you study or you are busy.', need: [['trabajo', 'trabajar', 'estudio', 'estudiar', 'ocupado', 'ocupada', 'cansado', 'cansada']], sample: 'Porque trabajo hoy.', next: 'c' } },
      c: { npc: { who: 'Diego', es: 'Entiendo. ¿Puedes mañana?', en: 'I understand. Can you tomorrow?' }, options: [{ es: 'Sí, mañana puedo.', ok: true, next: 'd' }, { es: 'Sí, mañana puede.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Diego', es: '¡Genial! Hasta mañana.', en: 'Great! See you tomorrow.' }, end: 'You refused politely and found another day.' } }),
    wri: wr(121, 'wantto', 'Write a message inviting a friend to something this week. Say what, when and where.', 14, ['“¿Quieres…?” or “¿Puedes…?”', 'A day or a time', 'A place'], '¡Hola, Ana! ¿Quieres cenar con nosotros el viernes? Vamos a un café cerca de mi casa a las ocho. ¿Puedes venir?', { use: ['quieres'] }),
  },
  guide: [
    { h: 'Poder and querer', table: [['Person', 'poder', 'querer'], ['yo', 'puedo', 'quiero'], ['tú', 'puedes', 'quieres'], ['él, ella, usted', 'puede', 'quiere'], ['nosotros', 'podemos', 'queremos'], ['vosotros (Spain)', 'podéis', 'queréis'], ['ellos, ustedes', 'pueden', 'quieren']], p: ['The change happens where the voice falls on that vowel. In *podemos* the voice falls later, so the vowel stays.'] },
    { h: 'Other verbs like these', p: ['*dormir* (to sleep): duermo, dormimos. *Empezar* (to begin): empiezo, empezamos. *Pensar* (to think): pienso, pensamos.'] },
    { h: 'Saying no politely', p: ['A plain *no quiero* sounds hard. Say *Lo siento, no puedo* and add a reason or another day.'] },
    { h: 'Asking and offering', p: ['*¿Puedes…?* asks for help. *¿Puedo…?* asks permission or offers help.'], warn: 'To say you know how to do something, Spanish uses “saber”: “sé cocinar”. That comes in a later unit.' },
  ],
  refs: [book('B', '117–131', 'Stem-changing verbs'), book('N', '45–50', 'Stem changes in the present tense')],
  media: [
    vid('boot', 'Say it with your hands: poder', 'ao6Z4Ju0PhI', 'PODER in the Present Tense - Mastering Spanish Verbs', 'SpanishPod101', 168, 'a1', 'en', 'Every form of poder with a gesture and a review at the end.', 'Say “I can” and “we can”.', ['Which form keeps the o?']),
    vid('invite', 'Say it with your hands: querer', '76NgzLnGaIc', 'QUERER in the Present Tense - Mastering Spanish Verbs', 'SpanishPod101', 168, 'a1', 'en', 'Every form of querer with a gesture and a review at the end.', 'Say “I want” and “we want”.', ['Which form keeps the e?']),
  ],
  nodes: [
    { key: 'boot', type: 'think', title: 'The vowel opens up', goal: 'Find the pattern in poder and querer', min: 6, ex: 'bT b1 +poder,querer b2 b4 b3 wewant.gapPick wecan.gapPick she.gapPick' },
    { key: 'can', type: 'lesson', title: 'Can you help?', goal: 'Ask for help and permission', min: 6, ex: 'vT +venir,ayudar,abrir window.gapPick help.gapPick r2 window.typeEs they.tilesEs help.typeEs' },
    { key: 'invite', type: 'lesson', title: 'Come with us', goal: 'Invite someone', min: 6, ex: '+cenar,cine,esta_noche,claro v1 come.gapPick wewant.tilesEs v2 come.tilesEs she.typeEs' },
    { key: 'no', type: 'talk', title: 'A polite no', goal: 'Refuse and give a reason', min: 7, ex: '+lo_siento,ocupado p1 cannot.gapPick m1 busy.tilesEs cannot.sayEs chat' },
    { key: 'story', type: 'story', title: 'Nobody can', goal: 'Follow a chain of invitations', min: 6, ex: 'r1 they.gapPick busy.typeEn come.typeEn', story: 'Carmen: Hola, Ana. ¿Quieres cenar con nosotros hoy? = Hi, Ana. Do you want to have dinner with us today?\nAna: Lo siento, no puedo. Trabajo esta noche. = I’m sorry, I can’t. I work tonight.\nCarmen: Y tú, Luis, ¿puedes venir? = And you, Luis, can you come?\nLuis: Quiero ir, pero estoy ocupado. = I want to go, but I am busy.\nCarmen: ¡Nadie puede! ¿Y tú, Pablo? = Nobody can! And you, Pablo?\nPablo: ¿Hay pastel? = Is there cake?\nCarmen: Sí, claro. = Yes, of course.\nPablo: Entonces sí puedo. ¡Siempre puedo! = Then I can. I always can!' },
    { key: 'hear', type: 'listen', title: 'Yes or no?', goal: 'Understand invitations and answers', min: 6, ex: 'l1 l2 l3 cannot.dict window.hearTiles she.hearPick' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: plans with friends', goal: 'Invite, accept and refuse', min: 8, ex: 'v2 l3 come.typeEs cannot.typeEs wecan.gapPick wewant.typeEs they.hearTiles busy.typeEs window.sayEs wri' },
  ],
};

export const a1u13: UnitSrc = {
  id: 'a113', section: 'a1', title: 'I have to…', es: 'Tengo que…', scenario: 'You sort out what has to be done today.',
  goals: ['Say what you have to do', 'Say what you need', 'Give simple advice'],
  concepts: `
haveto | tener que + verb | Tener que + basic form means have to: tengo que trabajar. The “que” is always there. | tener | tengo que / tengo de
need | necesitar | Necesitar takes a thing or a basic verb: necesito agua, necesito dormir. | arverbs | necesito / necesita
should | deber + verb | Deber + basic form means should or must: debes comer. | erir, haveto | debes / debe`,
  words: `
tener que | to have to | phrase | | Tengo que estudiar. = I have to study. | | haveto
necesitar | to need | verb | | Necesito una llave. = I need a key. | | need
deber | should / must | verb | | Debes beber agua. = You should drink water. | | should
comprar | to buy | verb | | Tengo que comprar pan. = I have to buy bread. | | haveto
limpiar | to clean | verb | | Limpio la cocina. = I am cleaning the kitchen. | | haveto
cocinar | to cook | verb | | Mi padre cocina hoy. = My father is cooking today. | | haveto
dormir | to sleep | verb | | Quiero dormir. = I want to sleep. | note: The vowel changes: duermo, dormimos. | need
descansar | to rest | verb | | Necesitas descansar. = You need to rest. | | need
trabajo | work / job | m | | Mi trabajo es interesante. = My job is interesting. | | haveto
antes de | before | prep |  | Leo antes de dormir. = I read before sleeping. |  | haveto | antes
después | afterwards / later | adv | | Después vamos al cine. = Afterwards we are going to the cinema. | | haveto | luego / más tarde
ahora | now | adv | | Ahora estoy en casa. = I am at home now. | | haveto`,
  sents: `
work | Hoy {tengo} que trabajar. / Tengo que trabajar hoy. | Today I have to work. / I have to work today. / I must work today. / I've got to work today. / I need to work today. | haveto | tiene, estoy | 
clean | Tenemos {que} limpiar la casa. | We have to clean the house. / We must clean the house. / We need to clean the house. | haveto | de, a | “Que” never drops out.
buy | Mi hermano tiene que {comprar} pan y leche. / Mi hermano tiene que comprar leche y pan. | My brother has to buy bread and milk. / My brother must buy bread and milk. / My brother needs to buy bread and milk. | haveto | compra, compro | The second verb stays in its basic form.
rest | Necesitas {descansar} un poco. / Necesita descansar un poco. | You need to rest a little. / You need to rest a bit. / You need to rest for a bit. | need | descansas, de descansar | No word for “to” is needed.
key | {Necesito} una llave para la puerta. | I need a key for the door. | need | Necesita, Necesitar |
sleep | Debes {dormir} más. / Debe dormir más. / Deberías dormir más. / Debería dormir más. | You should sleep more. / You must sleep more. / You ought to sleep more. / You should get more sleep. | should | duermes, a dormir | 
nothave | No {tienes} que cocinar esta noche. / Esta noche no tienes que cocinar. / No tiene que cocinar esta noche. / Esta noche no tiene que cocinar. / No necesitas cocinar esta noche. | You don't have to cook tonight. / You do not have to cook tonight. / Tonight you don't have to cook. / You don't need to cook tonight. | haveto | debes, puedes | “No tienes que” means it is not necessary. “No debes” means you should not.
before | Antes de cenar, {tengo} que estudiar. / Tengo que estudiar antes de cenar. / Antes de la cena, tengo que estudiar. / Tengo que estudiar antes de la cena. | Before dinner, I have to study. / Before having dinner, I have to study. / I have to study before dinner. / I have to study before having dinner. / Before I have dinner, I have to study. / I have to study before I have dinner. / Before dinner, I must study. | haveto | tener, tienes | 
after | Ahora trabajo y {después} descanso. / Trabajo ahora y después descanso. / Ahora trabajo y luego descanso. / Ahora trabajo y descanso después. / Trabajo ahora y descanso después. / Trabajo ahora y luego descanso. | Now I work and afterwards I rest. / Now I work and then I rest. / Now I am working and afterwards I rest. / I am working now and afterwards I will rest. / Now I work and later I rest. / I work now and then I rest. / I am working now and then I will rest. | haveto | antes, siempre | `,
  items: {
    hT: te('Tener + que', ['You know *tengo* (I have). Add *que* and a verb, and it means “have to”.', 'Only *tener* changes with the person.'], 'Tengo que comer. = I have to eat.\nTienes que venir. = You have to come.\nTenemos que hablar. = We have to talk.', [['Person', 'tener que'], ['yo', 'tengo que'], ['tú', 'tienes que'], ['él, ella, usted', 'tiene que'], ['nosotros', 'tenemos que'], ['ellos, ustedes', 'tienen que']]),
    h1: ch(84, 'haveto', 'grammar', 'Which sentence is right?', 'Tiene que llegar a las ocho.* / Tiene llegar a las ocho. / Tiene que llega a las ocho.', { lang: 'es' }),
    h2: ty(82, 'haveto', 'grammar', 'Change “Trabajo mañana.” so that it means “I have to work tomorrow.”', 'Tengo que trabajar mañana. / Mañana tengo que trabajar.'),
    h3: ty(71, 'haveto', 'grammar', 'tener que → nosotros', 'tenemos que', { strict: true, tag: 'verb-person' }),
    nT: te('Three strengths', ['*Necesito* is about a need. *Tengo que* is a duty. *Debo* is about what is right or wise.', 'Watch the negatives: *no tienes que* means “you don’t have to”. *No debes* means “you shouldn’t”.'], 'Necesito dormir. = I need to sleep.\nTengo que dormir. = I have to sleep.\nDebo dormir más. = I should sleep more.'),
    n1: ch(108, 'should', 'reading', 'Your friend is very tired. What advice do you give?', 'Debes descansar.* / Debo descansar. / No debes descansar.', { lang: 'es' }),
    n2: ch(99, 'haveto', 'reading', '“No tienes que comprar nada.” What does this tell you?', 'Buying something is not necessary* / Buying something is forbidden / There is nothing in the shop', { why: '“No tienes que” takes the duty away.' }),
    n3: gp(60, 'need', '{Necesito: Necesita, Necesitamos} ayudar a mi abuela. {Tengo: Tiene, Tener} que ir a su casa ahora.', { prompt: 'You are talking about yourself. Complete both gaps.', tag: 'verb-person' }),
    n4: ty(71, 'should', 'grammar', 'deber → tú', 'debes', { strict: true, tag: 'verb-person' }),
    m1: mt(29, 'haveto', 'comprar=to buy; limpiar=to clean; cocinar=to cook; dormir=to sleep; descansar=to rest', { seconds: 45, prompt: 'Match the pairs before time runs out.' }),
    l1: ch(39, 'haveto', 'listening', 'What does Pablo have to do first?', 'buy milk* / clean the kitchen / cook', { stim: hear('Hoy tengo mucho trabajo. Ahora tengo que comprar leche. Después tengo que limpiar la cocina y cocinar.') }),
    l2: ch(98, 'should', 'listening', 'Who is probably speaking?', 'a doctor* / a waiter / a shop assistant', { stim: hear('Usted trabaja mucho y duerme poco. Debe descansar, debe beber agua y no debe tomar café por la noche.') }),
    r1: ch(97, 'haveto', 'reading', 'Which job does nobody want to do?', 'cleaning the bathroom* / cooking / buying bread', { stim: read('Hoy hay una fiesta en casa. Papá cocina, porque le gusta. Yo compro el pan. Mi hermana limpia la sala. Pero ¿quién limpia el baño? Mi hermana dice: “Yo no quiero”. Yo tampoco quiero.') }),
    r2: tp(100, 'should', 'Tap the word that shows this is advice.', 'Si estás cansado, debes dormir más.', 'debes'),
    plan: dl(109, 'haveto', 'Share out the jobs before the party.', 'You and Carmen have two hours before the guests arrive.', {
      a: { npc: { who: 'Carmen', es: 'La fiesta es a las ocho. ¿Qué tenemos que hacer?', en: 'The party is at eight. What do we have to do?' }, ask: { goal: 'Name a job: clean, cook or buy something. Start with “Tenemos que”.', need: [['tenemos que', 'hay que'], ['limpiar', 'cocinar', 'comprar']], sample: 'Tenemos que limpiar la sala.', next: 'b' } },
      b: { npc: { who: 'Carmen', es: 'Sí. ¿Puedes cocinar tú?', en: 'Yes. Can you cook?' }, options: [{ es: 'Sí, pero necesito queso.', ok: true, next: 'c' }, { es: 'Sí, pero necesito de queso.', ok: false, next: 'c' }] },
      c: { npc: { who: 'Carmen', es: 'Yo puedo ir a la tienda. ¿Qué más necesitas?', en: 'I can go to the shop. What else do you need?' }, ask: { goal: 'Say one more thing you need.', need: [['necesito', 'necesitamos', 'pan', 'leche', 'agua', 'azúcar', 'jugo', 'café', 'nada']], sample: 'Necesito pan y agua.', next: 'd' } },
      d: { npc: { who: 'Carmen', es: 'Muy bien. ¡Y después descansamos!', en: 'Very good. And afterwards we rest!' }, end: 'You planned the work together.' } }),
    wri: wr(117, 'haveto', 'Write your list for tomorrow: what you have to do, what you need, and what you want to do afterwards.', 18, ['“Tengo que” + a basic verb', '“Necesito”', '“Después”'], 'Mañana tengo que trabajar y comprar pan y queso. Necesito leche también. Después quiero descansar y leer un libro.', { use: ['tengo que', 'necesito'] }),
    q: ti(93, 'haveto', 'Your friend is waiting for you at the station. Say you have to go now.', 'Tengo que ir ahora. / Ahora tengo que ir.', 'voy de', { hint: 'To say you are leaving a place, Spanish uses “tengo que irme”.' }),
  },
  guide: [
    { h: 'Have to, need, should', table: [['Spanish', 'English', 'Example'], ['tener que', 'have to', 'Tengo que trabajar.'], ['necesitar', 'need', 'Necesito descansar.'], ['deber', 'should, must', 'Debes comer.']], p: ['The verb after all three stays in its basic form.'] },
    { h: 'Not necessary, or not allowed?', p: ['*No tienes que venir*: you can stay at home. *No debes venir*: please stay at home.'] },
    { h: 'Before and after', p: ['*Antes de* and *después de* take the basic verb: *antes de comer*, *después de comer*. Alone, *después* means afterwards.'] },
    { h: 'Hay que', p: ['*Hay que* + verb means “one has to”, without saying who: *Hay que limpiar.*'] },
  ],
  refs: [book('B', '117–131', 'Tener que, deber and necesitar with infinitives'), book('N', '38–44', 'Idioms with tener')],
  media: [
    vid('duty', 'Tener que in three minutes', 'hWRwA6teWdk', '🇪🇸 Learn SPANISH in 3 minutes: Tener que vs Hay que', 'Real Fast Spanish', 206, 'a1', 'en', 'Tengo que for one person and hay que for everybody.', 'Say one thing you have to do today.', ['Say one rule that is true for everyone, with “hay que”.']),
    vid('need', 'You must or you should?', 'gdZNvl7TKyY', 'Should/must/have to in SPANISH: debes, debes de, deberías', 'Butterfly Spanish', 609, 'a1', 'en', 'Looks closely at debes. It goes further than you need, so stop when you have the idea.', 'Say “you should study” in Spanish.', ['Give a friend one piece of advice with “debes”.']),
  ],
  nodes: [
    { key: 'duty', type: 'lesson', title: 'Things to do', goal: 'Say what you have to do', min: 6, ex: 'hT +tener_que,comprar,limpiar,trabajo work.gapPick clean.gapPick h1 h3 buy.tilesEs h2' },
    { key: 'need', type: 'think', title: 'Need, must, should', goal: 'Tell the three apart', min: 6, ex: 'nT +necesitar,deber,dormir,descansar rest.gapPick n1 key.gapPick sleep.gapPick n4 rest.typeEs n3' },
    { key: 'list', type: 'lesson', title: 'First this, then that', goal: 'Put jobs in order', min: 6, ex: '+cocinar,antes_de,después,ahora m1 before.gapPick after.gapPick nothave.gapPick n2 after.typeEs q' },
    { key: 'house', type: 'story', title: 'The bathroom', goal: 'Follow a family dividing the work', min: 6, ex: 'r1 r2 clean.typeEn nothave.typeEn', story: 'Mamá: La abuela llega a las seis. ¡Tenemos que limpiar! = Grandma arrives at six. We have to clean!\nDiego: Yo limpio la sala. = I’ll clean the living room.\nEmma: Yo tengo que estudiar. = I have to study.\nMamá: Puedes estudiar después. Necesito ayuda en la cocina. = You can study afterwards. I need help in the kitchen.\nEmma: ¿Y el baño? = And the bathroom?\nDiego: Yo no puedo. = I can’t.\nEmma: Yo tampoco. = Me neither.\nAbuela: ¡Hola! ¿Por qué no hay luz en el baño? = Hello! Why is there no light in the bathroom?' },
    { key: 'hear', type: 'listen', title: 'Good advice', goal: 'Understand duties and advice', min: 6, ex: 'l1 l2 sleep.hearTiles work.dict buy.hearPick' },
    { key: 'talk', type: 'talk', title: 'Before the party', goal: 'Plan the work together', min: 7, ex: 'clean.sayEs key.typeEs plan wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: duties', goal: 'Talk about what has to be done', min: 7, ex: 'n3 l1 work.typeEs clean.typeEs nothave.gapPick sleep.typeEs before.typeEs buy.hearTiles rest.gapType key.dict' },
  ],
};

export const a1u14: UnitSrc = {
  id: 'a114', section: 'a1', title: 'Getting up', es: 'Mi mañana', scenario: 'You compare morning routines with a flatmate.',
  goals: ['Describe your morning', 'Say when you do things', 'Ask about someone’s day'],
  concepts: `
reflexive | Doing it to yourself | Some verbs carry a small word that matches the person: me levanto, te levantas, se levanta. | arverbs, name | me levanto / levanto
reflplace | Where the small word goes | It goes before a changed verb, or joins onto a basic one: me ducho, tengo que ducharme. | reflexive, haveto | me ducho / ducho me
parts | Parts of the day | “Por la mañana” means in the morning. With a clock time, use “de”: a las siete de la mañana. | time | por la mañana / de la mañana`,
  words: `
levantarse | to get up | verb | | Me levanto a las siete. = I get up at seven. | | reflexive
despertarse | to wake up | verb | | Me despierto temprano. = I wake up early. | note: The vowel changes: me despierto, nos despertamos. | reflexive
ducharse | to have a shower | verb | | Me ducho por la noche. = I shower at night. | note: In Mexico and Central America, “bañarse” is also common. | reflexive | bañarse
vestirse | to get dressed | verb | | Me visto después. = I get dressed afterwards. | note: The vowel changes: me visto, nos vestimos. | reflexive
acostarse | to go to bed | verb |  | Me acuesto a las once. = I go to bed at eleven. | note: The vowel changes: me acuesto, nos acostamos. | reflexive | irse a la cama / ir a la cama
desayunar | to have breakfast | verb | | Desayuno café y pan. = I have coffee and bread for breakfast. | | reflexive
desayuno | breakfast | m | | El desayuno es a las ocho. = Breakfast is at eight. | | parts
temprano | early | adv | | Llego temprano. = I arrive early. | | parts
tarde | late | adv | | Es muy tarde. = It is very late. | note: “La tarde” means the afternoon. | parts
todos los días | every day | adv | | Camino todos los días. = I walk every day. | | parts | cada día
primero | first | adv | | Primero me ducho. = First I shower. | | parts`,
  sents: `
getup | {Me} levanto a las seis y media. / A las seis y media me levanto. / Me levanto a las 6:30. | I get up at half past six. / I get up at six thirty. / I get up at 6:30. / I get up at half past 6. / I get up at half six. | reflexive | Se, Te | Me goes with yo.
you | ¿A qué hora {te} levantas? / ¿A qué hora se levanta? | What time do you get up? / At what time do you get up? / When do you get up? | reflexive | me, le | Te goes with tú.
she | Mi hermana {se} acuesta tarde. | My sister goes to bed late. | reflexive | me, su | Se goes with él, ella and usted.
shower | Primero me ducho y después {desayuno}. / Primero me ducho y luego desayuno. / Primero me baño y después desayuno. / Me ducho primero y después desayuno. / Primero me ducho y desayuno después. / Primero me baño y luego desayuno. | First I shower and then I have breakfast. / First I have a shower and then I have breakfast. / First I take a shower and then I have breakfast. / First I shower and afterwards I have breakfast. / I shower first and then I have breakfast. / First I shower and then I eat breakfast. / First I take a shower and then I eat breakfast. / I take a shower first and then I have breakfast. | reflexive | desayuna, desayunas | 
we | {Nos} levantamos tarde los domingos. / Los domingos nos levantamos tarde. | We get up late on Sundays. / On Sundays we get up late. | reflexive | Se, Nuestro | Nos goes with nosotros.
haveto | Tengo que {levantarme} temprano mañana. / Mañana tengo que levantarme temprano. / Me tengo que levantar temprano mañana. / Mañana me tengo que levantar temprano. / Tengo que levantarme mañana temprano. / Me tengo que levantar mañana temprano. | I have to get up early tomorrow. / Tomorrow I have to get up early. / I must get up early tomorrow. / I need to get up early tomorrow. / I've got to get up early tomorrow. | reflplace | levanto, me levanto | After “tener que”, the small word joins onto the basic verb.
they | Mis hijos se visten y {desayunan} en la cocina. / Mis hijos se visten y toman el desayuno en la cocina. | My children get dressed and have breakfast in the kitchen. / My kids get dressed and have breakfast in the kitchen. / My children get dressed and eat breakfast in the kitchen. / My sons get dressed and have breakfast in the kitchen. | reflexive | desayuna, desayuno |
morning | No me gusta trabajar {por} la mañana. / No me gusta trabajar en la mañana. / Por la mañana no me gusta trabajar. / No me gusta trabajar por las mañanas. / En la mañana no me gusta trabajar. | I don't like working in the morning. / I don't like to work in the morning. / I don't like working in the mornings. / I don't like to work in the mornings. | parts | de, con | Latin America also says “en la mañana”.
wake | Me {despierto} a las siete todos los días. / Todos los días me despierto a las siete. / Me despierto todos los días a las siete. / Cada día me despierto a las siete. / Me despierto a las siete cada día. / Me despierto a las 7 todos los días. | I wake up at seven every day. / Every day I wake up at seven. / I wake up at seven o'clock every day. / I wake up every day at seven. / Every day I wake up at seven o'clock. / I wake up at 7 every day. | reflexive | despierta, desperto | e becomes ie: despierto.`,
  items: {
    rT: te('You already know one', ['*Me llamo Ana* really means “I call *myself* Ana”. The verb is *llamarse*.', 'Many daily actions work the same way. The small word shows who does it to whom.'], 'Me llamo Ana. = My name is Ana.\nMe levanto. = I get up.\nTe levantas. = You get up.\nSe levanta. = He or she gets up.', [['Person', 'Small word', 'levantarse'], ['yo', 'me', 'me levanto'], ['tú', 'te', 'te levantas'], ['él, ella, usted', 'se', 'se levanta'], ['nosotros', 'nos', 'nos levantamos'], ['ellos, ustedes', 'se', 'se levantan']]),
    r1: ch(77, 'reflexive', 'grammar', 'Which small word goes with “nosotros”?', 'nos* / se / me', { lang: 'es' }),
    r2: ty(71, 'reflexive', 'grammar', 'levantarse → yo', 'me levanto', { strict: true, tag: 'pronoun' }),
    r3: gp(60, 'reflexive', 'Yo {me: se, te} levanto a las siete, pero Ana {se: me, nos} levanta a las nueve.', { prompt: 'Who is it? Complete both gaps.', tag: 'pronoun' }),
    r4: ty(71, 'reflexive', 'grammar', 'acostarse → ella', 'se acuesta', { strict: true, tag: 'verb-person', stim: { text: 'me acuesto, te acuestas, …' } }),
    pT: te('Before or behind?', ['Compare the two columns. Where does the small word stand when the verb is in its basic form?'], 'Me ducho. = I shower.\nTengo que ducharme. = I have to shower.\nSe viste. = He gets dressed.\nQuiere vestirse. = He wants to get dressed.'),
    p1: ch(76, 'reflplace', 'grammar', 'Where does the small word go with a basic verb such as “duchar”?', 'It joins onto the end* / It stands before it as a separate word / It disappears', { fixed: true, why: 'ducharme, vestirse. You can also put it before the first verb: me tengo que duchar.' }),
    p2: ch(84, 'reflplace', 'grammar', 'Which sentence is right?', 'Quiero acostarme temprano.* / Quiero me acostar temprano. / Quiero acostarse temprano.', { lang: 'es', why: 'You are speaking about yourself: -me.' }),
    p3: ty(82, 'reflplace', 'grammar', 'Change “Me ducho ahora.” so that it means “I have to shower now.”', 'Tengo que ducharme ahora. / Ahora tengo que ducharme. / Me tengo que duchar ahora. / Ahora me tengo que duchar.'),
    o1: ch(101, 'parts', 'reading', 'What probably comes next? “Me levanto, me ducho y después…”', 'me visto.* / me despierto. / me acuesto.', { lang: 'es' }),
    m1: mt(22, 'reflexive', 'me despierto=I wake up; me levanto=I get up; me ducho=I shower; me visto=I get dressed; me acuesto=I go to bed', { prompt: 'Match the routine.' }),
    l1: ch(39, 'reflexive', 'listening', 'What does Luis do first?', 'He drinks a coffee* / He showers / He gets dressed', { stim: hear('Me levanto a las siete. Primero tomo un café. Después me ducho y me visto. Llego al trabajo a las nueve.') }),
    l2: ch(95, 'parts', 'listening', 'True or false: Carmen goes to bed early on Saturdays.', 'False* / True', { fixed: true, stim: hear('De lunes a viernes me acuesto temprano, a las diez. Pero los sábados me acuesto muy tarde.') }),
    d1: ch(97, 'reflexive', 'reading', 'Why is Diego late?', 'His sister is in the bathroom* / He wakes up late / He has a long breakfast', { stim: read('Diego se despierta a las siete. Quiere ducharse, pero su hermana está en el baño. Ella se ducha, se viste y escucha música allí. A las ocho Diego se ducha. No desayuna y llega tarde al trabajo.') }),
    d2: ch(103, 'reflexive', 'reading', '¿A qué hora se ducha Diego?', 'A las ocho.* / A las siete. / Por la noche.', { lang: 'es', stim: read('Diego se despierta a las siete. Su hermana está en el baño. A las ocho Diego se ducha.') }),
    chat: dl(58, 'reflexive', 'Tell your new flatmate about your mornings.', 'You share one bathroom with Marta.', {
      a: { npc: { who: 'Marta', es: '¿A qué hora te levantas?', en: 'What time do you get up?' }, ask: { goal: 'Say when you get up. Start with “Me levanto”.', need: [['me levanto', 'me despierto'], ['las', 'la', 'temprano', 'tarde']], sample: 'Me levanto a las siete.', next: 'b' } },
      b: { npc: { who: 'Marta', es: '¿Y te duchas por la mañana o por la noche?', en: 'And do you shower in the morning or at night?' }, ask: { goal: 'Answer with “me ducho”.', need: [['me ducho', 'me baño'], ['mañana', 'noche', 'tarde']], sample: 'Me ducho por la noche.', next: 'c' } },
      c: { npc: { who: 'Marta', es: '¡Perfecto! ¿Desayunamos en casa mañana?', en: 'Perfect! Shall we have breakfast at home tomorrow?' }, options: [{ es: 'Sí, pero tengo que levantarme temprano.', ok: true, next: 'd' }, { es: 'Sí, pero tengo que me levanto temprano.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Marta', es: 'No hay problema. ¡Hasta mañana!', en: 'No problem. See you tomorrow!' }, end: 'You described your morning.' } }),
    wri: wr(117, 'reflexive', 'Describe your morning, from waking up to leaving the house.', 20, ['Three verbs with “me”', 'Two clock times', '“Primero” and “después”'], 'Me despierto a las siete y me levanto a las siete y diez. Primero tomo un café y después me ducho. Me visto y desayuno en la cocina. A las ocho y media voy al trabajo.', { use: ['me levanto', 'después'] }),
  },
  guide: [
    { h: 'The small words', table: [['Person', 'Small word', 'Example'], ['yo', 'me', 'me ducho'], ['tú', 'te', 'te duchas'], ['él, ella, usted', 'se', 'se ducha'], ['nosotros', 'nos', 'nos duchamos'], ['vosotros (Spain)', 'os', 'os ducháis'], ['ellos, ustedes', 'se', 'se duchan']], p: ['The verb changes as usual. The small word is extra.'] },
    { h: 'With or without', p: ['*Me levanto* means I get up. *Levanto la silla* means I lift the chair. Without the small word, you do it to something else.'] },
    { h: 'Two places', p: ['*Me tengo que duchar* and *tengo que ducharme* mean the same.'], warn: 'Desayunar normally takes no small word: “desayuno”, not “me desayuno”.' },
    { h: 'Times of day', p: ['*Por la mañana*, *por la tarde*, *por la noche*. After a clock time: *a las ocho de la mañana*.'] },
  ],
  refs: [book('B', '275–293', 'Reflexive verbs'), book('N', '142–149', 'Reflexive verbs and daily routine')],
  media: [
    vid('day', 'My daily routine', 'Z50X8ZS7GXE', 'Talk About Your Daily Routine in Spanish || Use Reflexive Verbs and Pronouns', 'Why Not Spanish?', 384, 'a1', 'en', 'Why some verbs end in -se and how to use them for your day.', 'Say “I get up at seven”.', ['Tell your morning in three sentences.']),
  ],
  nodes: [
    { key: 'me', type: 'lesson', title: 'Me, te, se', goal: 'Use the small words', min: 6, ex: 'rT +levantarse,ducharse,temprano getup.gapPick r1 you.gapPick we.gapPick r2 r3 getup.tilesEs' },
    { key: 'day', type: 'lesson', title: 'Step by step', goal: 'Put your morning in order', min: 6, ex: '+despertarse,vestirse,acostarse,desayunar,primero m1 wake.gapPick she.gapPick r4 shower.tilesEs o1 shower.typeEs' },
    { key: 'place', type: 'think', title: 'Before or behind?', goal: 'Place the small word', min: 6, ex: 'pT p1 haveto.gapPick p2 p3 haveto.tilesEs' },
    { key: 'bath', type: 'story', title: 'One bathroom', goal: 'Follow a busy morning', min: 6, ex: 'd1 d2 +desayuno,tarde,todos_los_días they.gapPick wake.typeEn', story: 'Diego: ¡Buenos días! ¿Quién está en el baño? = Good morning! Who is in the bathroom?\nEmma: Yo. Estoy en la ducha. = Me. I am in the shower.\nDiego: Son las siete y media. ¡Tengo que ducharme también! = It is half past seven. I have to shower too!\nEmma: Primero me ducho y después me visto. = First I shower and then I get dressed.\nDiego: ¿Te vistes en el baño? = You get dressed in the bathroom?\nEmma: Todos los días. = Every day.\nDiego: Mañana me levanto a las cinco. = Tomorrow I am getting up at five.\nEmma: Yo también. ¡A las cinco menos diez! = Me too. At ten to five!' },
    { key: 'hear', type: 'listen', title: 'Other people’s mornings', goal: 'Understand a routine', min: 6, ex: 'l1 l2 she.hearTiles getup.dict morning.hearPick you.hearMc' },
    { key: 'talk', type: 'talk', title: 'The new flatmate', goal: 'Compare mornings', min: 7, ex: 'you.sayEs morning.gapPick we.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: my morning', goal: 'Describe a daily routine', min: 7, ex: 'r3 l1 getup.typeEs you.typeEs she.typeEs p2 haveto.typeEs they.hearTiles we.gapType wake.dict' },
  ],
};

export const a1u15: UnitSrc = {
  id: 'a115', section: 'a1', title: 'In town', es: 'En la ciudad', scenario: 'You are lost in a new town and ask your way.',
  goals: ['Ask where a place is', 'Understand directions', 'Give simple directions'],
  concepts: `
town | Places in town | Ask “¿Dónde está…?” for one known place and “¿Hay… cerca?” for any one of its kind. | hay, estar, place | dónde está / hay
turn | Left, right, straight | A la derecha, a la izquierda, todo recto. Derecha and derecho differ by one letter. | place | derecha / derecho
steps | Directions with usted and tú | Signs and strangers use “siga” and “gire”. In everyday talk, the simple present works: sigues, giras. | register, arverbs, turn | gire / gira`,
  words: `
a la derecha | on the right / to the right | phrase | | El banco está a la derecha. = The bank is on the right. | | turn
a la izquierda | on the left / to the left | phrase | | La tienda está a la izquierda. = The shop is on the left. | | turn
todo recto | straight on / straight ahead | phrase |  | Siga todo recto. = Go straight on. | note: Usual in Spain and understood everywhere. Much of Latin America says “derecho” or “todo derecho”. | turn | recto / derecho / todo derecho
hasta | until / as far as | prep | | Camine hasta la plaza. = Walk as far as the square. | | steps
esquina | corner | f | | La farmacia está en la esquina. = The pharmacy is on the corner. | | turn
plaza | square | f | | La plaza es muy bonita. = The square is very pretty. | | town
banco | bank / bench | m | | Hay un banco aquí. = There is a bank here. | | town
farmacia | pharmacy | f | | Busco una farmacia. = I am looking for a pharmacy. | | town
estación | station | f | | La estación está lejos. = The station is far away. | | town
museo | museum | m | | El museo está cerca. = The museum is near. | | town
lejos | far | adv | | ¿Está lejos? = Is it far? | | town
siga | go on / continue (formal) | verb | | Siga hasta la esquina. = Go on as far as the corner. | note: From “seguir”. With a friend: “sigue”. | steps
gire | turn (formal) | verb | | Gire a la derecha. = Turn right. | note: From “girar”. “Doble” is common in Latin America. With a friend: “gira”. | steps | doble`,
  sents: `
where | Perdón, ¿dónde {está} la estación? / Disculpe, ¿dónde está la estación? / Perdone, ¿dónde está la estación? / Perdona, ¿dónde está la estación? / Disculpa, ¿dónde está la estación? / Perdón, ¿dónde queda la estación? / Disculpe, ¿dónde queda la estación? | Excuse me, where is the station? / Sorry, where is the station? | town | es, hay | Use “está” for where a place is.
near | ¿{Hay} una farmacia cerca de aquí? / ¿Hay una farmacia por aquí? / ¿Hay alguna farmacia cerca de aquí? / ¿Hay una farmacia cerca? / ¿Hay una farmacia aquí cerca? / ¿Hay alguna farmacia cerca? / ¿Hay alguna farmacia por aquí? / ¿Cerca de aquí hay una farmacia? | Is there a pharmacy near here? / Is there a pharmacy nearby? / Is there a pharmacy around here? / Is there a chemist near here? / Is there a chemist nearby? / Is there a chemist around here? / Is there a pharmacy close by? | town | Está, Es | You do not know if there is one, so “hay”.
right | El museo está a la {derecha}. | The museum is on the right. / The museum is to the right. | turn | derecho, recto | “Derecho” means straight on in Latin America.
corner | El banco está {en} la esquina, a la izquierda. / El banco está a la izquierda, en la esquina. | The bank is on the corner, on the left. / The bank is on the left, on the corner. / The bank is on the corner, to the left. / The bank is at the corner, on the left. / The bank is on the left, at the corner. | turn | de, a | 
go | Siga todo recto {hasta} la plaza. / Siga recto hasta la plaza. / Siga derecho hasta la plaza. / Siga todo derecho hasta la plaza. / Sigue todo recto hasta la plaza. / Sigue recto hasta la plaza. / Sigue derecho hasta la plaza. / Sigue todo derecho hasta la plaza. / Vaya todo recto hasta la plaza. | Go straight on as far as the square. / Go straight on until the square. / Go straight on to the square. / Go straight ahead until the square. / Go straight ahead to the square. / Go straight ahead as far as the square. / Go straight until the square. / Continue straight on to the square. / Go straight to the square. | steps | entre, desde | 
turnl | {Gire} a la izquierda en la segunda calle. / Doble a la izquierda en la segunda calle. / En la segunda calle, gire a la izquierda. / En la segunda calle, doble a la izquierda. / Gira a la izquierda en la segunda calle. / Dobla a la izquierda en la segunda calle. / En la segunda calle, gira a la izquierda. / En la segunda calle, dobla a la izquierda. | Turn left at the second street. / Turn left on the second street. / At the second street, turn left. / Turn left into the second street. / Turn left onto the second street. / Take the second street on the left. | steps | Giro, Giramos | One polite instruction to a stranger.
far | No está {lejos}. Son diez minutos a pie. / No está lejos. Está a diez minutos a pie. / No está lejos. Son diez minutos caminando. / No queda lejos. Son diez minutos a pie. | It is not far. It is ten minutes on foot. / It isn't far. It's ten minutes on foot. / It's not far. It is a ten minute walk. / It is not far. It is ten minutes walking. / It's not far. It's ten minutes by foot. / It's not far. It's a 10 minute walk. / It's not far. It's ten minutes away on foot. | town | cerca, larga | 
between | La farmacia está {entre} el banco y el museo. / La farmacia está entre el museo y el banco. | The pharmacy is between the bank and the museum. / The pharmacy is between the museum and the bank. / The chemist is between the bank and the museum. | town | cerca, delante | 
friend | {Sigues} todo recto y giras a la derecha. / Sigues recto y giras a la derecha. / Sigues derecho y doblas a la derecha. / Sigue todo recto y gira a la derecha. / Vas todo recto y giras a la derecha. / Sigues todo derecho y giras a la derecha. / Sigues derecho y giras a la derecha. / Sigues todo recto y doblas a la derecha. / Sigues todo derecho y doblas a la derecha. | You go straight on and turn right. / You go straight ahead and turn right. / You go straight on and turn to the right. / You continue straight on and turn right. / You go straight and turn right. / You continue straight and turn right. | steps | Siguen, Seguir | To a friend, the plain present is enough.`,
  items: {
    wT: te('Is there one? Where is it?', ['Looking for *any* pharmacy? Ask *¿Hay una farmacia?*', 'Looking for *the* station? Ask *¿Dónde está la estación?*'], '¿Hay un banco por aquí? = Is there a bank around here?\n¿Dónde está el museo? = Where is the museum?\nEstá cerca del hotel. = It is near the hotel.'),
    w1: gp(69, 'town', '¿{Hay: Está, Es} un café cerca? Sí, el café Sol {está: hay, es} en la plaza.', { prompt: 'Complete the question and the answer.', tag: 'ser-estar' }),
    tT: te('Three directions', ['*A la derecha* and *a la izquierda* both have “la”.', 'Careful: *derecha* (right) and *derecho* (straight on, in Latin America) differ in one letter.'], 'a la derecha = to the right\na la izquierda = to the left\ntodo recto = straight on\nen la esquina = on the corner'),
    t1: ch(38, 'turn', 'listening', 'Which one do you hear?', 'derecha* / derecho', { stim: hear('derecha'), fixed: true, lang: 'es', why: 'It ends in -a: to the right.' }),
    t2: mt(24, 'turn', 'a la derecha=to the right; a la izquierda=to the left; todo recto=straight on; en la esquina=on the corner; lejos=far', { audio: true, prompt: 'Listen and match.' }),
    sT: te('How strangers tell you the way', ['To a stranger: *siga* and *gire*. To a friend: *sigue* and *gira*, or simply *sigues* and *giras*.', 'You do not need to build these forms yet. Learn to recognise them.'], 'Siga todo recto. = Go straight on.\nGire a la derecha. = Turn right.\nCamine hasta la plaza. = Walk as far as the square.'),
    s1: ch(99, 'steps', 'reading', '“Siga hasta la esquina y gire a la izquierda.” What do you do at the corner?', 'turn left* / turn right / go straight on', { why: '“Izquierda” is left.' }),
    s2: gp(64, 'steps', 'Siga todo recto y {gire a la derecha: gire la derecha, gire en derecho} en la plaza.', { prompt: 'Choose the missing phrase.', tag: 'preposition' }),
    l1: ch(39, 'turn', 'listening', 'Where is the bank?', 'on the left, on the corner* / on the right, on the corner / straight ahead', { stim: hear('¿El banco? Sí, siga hasta la esquina. Está allí, a la izquierda.') }),
    l2: ch(45, 'steps', 'listening', 'You follow these directions. What do you reach?', 'the station* / the museum / the square', { stim: hear('Siga todo recto hasta la plaza. En la plaza, gire a la derecha. El museo está a la izquierda, pero usted sigue dos calles más. Al final de la calle está la estación.'), why: 'The museum is on the way. The station is at the end of the street.' }),
    l3: ch(43, 'town', 'listening', 'Listen to the question. Which is a good answer?', 'No, está cerca. Son cinco minutos.* / Sí, hay un museo. / Es muy bonita.', { lang: 'es', stim: hear('¿Está lejos la estación?') }),
    r1: ch(97, 'turn', 'reading', 'Where is Ana’s flat?', 'opposite the pharmacy* / next to the station / on the square', { stim: read('¡Hola, Luis! Para llegar a mi casa, sales de la estación y giras a la izquierda. Sigues todo recto hasta la plaza y giras a la derecha. Mi casa está en la calle Luna, enfrente de la farmacia. Ana') }),
    r2: ch(94, 'steps', 'reading', 'Which way does Luis turn first?', 'left* / right / he does not turn', { stim: read('Sales de la estación y giras a la izquierda. Sigues todo recto hasta la plaza y giras a la derecha.') }),
    ask: dl(111, 'town', 'Find out how to get to the museum.', 'You stop a woman in the street.', {
      a: { npc: { who: 'Señora', es: 'Hola, ¿le puedo ayudar?', en: 'Hello, can I help?' }, ask: { goal: 'Ask where the museum is.', need: [['dónde', 'busco', 'llego', 'llegar', 'ir'], ['museo']], sample: 'Sí, por favor. ¿Dónde está el museo?', next: 'b' } },
      b: { npc: { who: 'Señora', es: 'Siga todo recto y gire a la derecha en el banco.', en: 'Go straight on and turn right at the bank.' }, ask: { goal: 'Ask whether it is far.', need: [['lejos', 'cerca', 'minutos']], sample: '¿Está lejos?', next: 'c' } },
      c: { npc: { who: 'Señora', es: 'No, son diez minutos a pie.', en: 'No, it is ten minutes on foot.' }, ask: { goal: 'Repeat the key step: straight on, then right.', need: [['recto', 'derecho'], ['derecha']], sample: 'Entonces, todo recto y a la derecha. ¡Gracias!', next: 'd' } },
      d: { npc: { who: 'Señora', es: 'Exacto. ¡Adiós!', en: 'Exactly. Goodbye!' }, end: 'You got directions and checked them.' } }, { voice: true }),
    wri: wr(117, 'steps', 'Tell a friend how to get from a station or bus stop to your home.', 18, ['“Sigues” and “giras”', 'Right or left', 'A place near your home'], 'Sales de la estación y sigues todo recto. En la segunda calle giras a la derecha. Mi casa está al lado del banco.', { use: ['giras', 'a la'] }),
    q: ti(93, 'town', 'You need cash. Ask a stranger if there is a bank nearby.', '¿Hay un banco cerca de aquí? / ¿Hay un banco cerca? / ¿Hay un banco aquí cerca? / ¿Cerca de aquí hay un banco?', 'está es'),
  },
  guide: [
    { h: 'Asking the way', p: ['Start with *Perdón* or *Disculpe*. Then ask *¿Dónde está…?* or *¿Hay… cerca de aquí?*', 'Also useful: *¿Cómo llego a la estación?* (How do I get to the station?)'] },
    { h: 'Understanding the answer', table: [['Spanish', 'English'], ['a la derecha', 'to the right'], ['a la izquierda', 'to the left'], ['todo recto, derecho', 'straight on'], ['hasta la esquina', 'as far as the corner'], ['al final de la calle', 'at the end of the street']], p: ['Repeat the directions back. It is polite, and it gives you a second chance.'] },
    { h: 'Siga or sigue?', table: [['', 'usted', 'tú'], ['go on', 'siga', 'sigue'], ['turn', 'gire, doble', 'gira, dobla'], ['walk', 'camine', 'camina']], p: ['Making these forms yourself comes at A2.'] },
    { h: 'Distances', p: ['*Está lejos*, *está cerca*. *Son diez minutos a pie* means it is a ten-minute walk.'], warn: 'Derecha is right. Derecho is straight on in much of Latin America. Listen for the last letter.' },
  ],
  refs: [book('B', '186–221', 'Prepositions of place and direction')],
  media: [
    vid('ways', 'How do I get there?', 'Bk4uC7CWAOE', 'Ask and give directions in Spanish', 'Tio Spanish - learn spanish videos', 222, 'a1', 'es', 'The questions and the answers you need to find a place, one at a time.', 'Say “to the right” and “straight on”.', ['Ask the way to a square in two ways.']),
    vid('steps', 'Where is the bus stop?', 'aeTrmddtsDE', 'Spanish Listening Practice - Getting Mexican Spanish Directions', 'SpanishPod101', 115, 'a1', 'es', 'One short dialogue about finding a bus stop, played twice.', 'Listen for left, right and what is opposite.', ['What is the bus stop opposite?']),
  ],
  nodes: [
    { key: 'places', type: 'lesson', title: 'Is there a bank?', goal: 'Ask for places in town', min: 6, ex: 'wT +banco,farmacia,estación,museo,plaza where.gapPick near.gapPick w1 between.gapPick near.tilesEs q where.typeEs' },
    { key: 'ways', type: 'sounds', title: 'Right or straight on?', goal: 'Hear and use directions', min: 6, ex: 'tT +a_la_derecha,a_la_izquierda,todo_recto,esquina t1 t2 right.gapPick corner.gapPick right.repeat right.typeEs' },
    { key: 'steps', type: 'lesson', title: 'Follow the steps', goal: 'Understand instructions from a stranger', min: 6, ex: 'sT +siga,gire,hasta,lejos s1 go.gapPick turnl.gapPick s2 friend.gapPick go.tilesEs friend.tilesEs' },
    { key: 'note', type: 'story', title: 'The way to Ana’s', goal: 'Follow a route', min: 6, ex: 'r1 r2 corner.typeEn far.typeEn', story: 'Luis: Perdón, señor, ¿dónde está la calle Luna? = Excuse me, sir, where is Luna Street?\nSeñor: Siga todo recto y gire a la derecha. = Go straight on and turn right.\nLuis: ¿A la derecha o derecho? = To the right, or straight on?\nSeñor: Primero recto, después a la derecha. = First straight on, then right.\nLuis: Gracias. ¿Está lejos? = Thank you. Is it far?\nSeñor: No, está allí. ¡Esta es la calle Luna! = No, it is there. This is Luna Street!\nLuis: ¡Ah! ¿Y la farmacia? = Ah! And the pharmacy?\nSeñor: Está detrás de usted. = It is behind you.' },
    { key: 'hear', type: 'listen', title: 'Where does it lead?', goal: 'Follow spoken directions', min: 6, ex: 'l1 l3 l2 go.hearTiles right.dict turnl.hearPick' },
    { key: 'talk', type: 'talk', title: 'Lost in town', goal: 'Get directions and check them', min: 7, ex: 'where.sayEs between.typeEs ask wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: in town', goal: 'Ask for and follow directions', min: 7, ex: 'w1 l2 where.typeEs near.typeEs right.typeEs s2 friend.typeEs go.hearTiles far.gapType corner.dict' },
  ],
};
