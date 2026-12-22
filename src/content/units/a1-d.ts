import { book, ch, dl, gp, hear, mt, read, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const a1u16: UnitSrc = {
  id: 'a116', section: 'a1', title: 'Getting around', es: 'De viaje', scenario: 'You buy a ticket and catch the right train.',
  goals: ['Say how you travel', 'Buy a ticket', 'Ask when something leaves'],
  concepts: `
transport | ir en + vehicle | Spanish travels “in” things: voy en tren, voy en autobús. On foot is “a pie”. | time | en tren / por tren
goyo | salgo and vengo | Salir and venir take a -g- with yo: salgo, vengo. The other forms do not. | erir, boot | salgo / salo
fromto | de … a … | From one place to another: de Lima a Madrid. “A” and “el” join: al hotel. | del, transport | al / a el`,
  words: `
tren | train | m | | El tren sale a las nueve. = The train leaves at nine. | | transport
autobús | bus | m | | Voy en autobús. = I go by bus. | note: The plural is “autobuses”. Local words: camión in Mexico, colectivo in Argentina, bus in many countries. | transport | bus
metro | underground / subway | m | | El metro es barato. = The underground is cheap. | | transport
avión | plane | m | avion | El avión llega a las dos. = The plane arrives at two. | | transport
carro | car | m | | Tengo un carro rojo. = I have a red car. | note: Spain says “coche”. Argentina and Chile say “auto”. | transport | coche / auto
boleto | ticket | m | | Necesito un boleto. = I need a ticket. | note: Spain says “billete”. | fromto | billete / pasaje
ida y vuelta | return (ticket) / round trip (ticket) | phrase |  | Un boleto de ida y vuelta, por favor. = A return ticket, please. |  | fromto
parada | stop (for buses) | f |  | La parada está cerca. = The stop is near. |  | transport
salir | to leave / to go out | verb | | Salgo a las ocho. = I leave at eight. | | goyo
próximo | next | adj |  | El próximo tren sale a la una. = The next train leaves at one. |  | goyo | próxima / siguiente
a pie | on foot | phrase | | Voy a pie. = I go on foot. | | transport | caminando / andando
tarda | it takes (time) | verb | | El tren tarda dos horas. = The train takes two hours. | note: From “tardar”. | fromto | demora / toma`,
  sents: `
bus | Voy al trabajo {en} autobús. / Voy en autobús al trabajo. / Voy al trabajo en bus. / Voy en bus al trabajo. | I go to work by bus. / I take the bus to work. / I go by bus to work. / I travel to work by bus. | transport | por, con | Spanish says “in” the bus.
leave | {Salgo} de casa a las ocho. / A las ocho salgo de casa. / Salgo de mi casa a las ocho. | I leave home at eight. / I leave the house at eight. / I leave home at eight o'clock. / I leave my house at eight. / I leave the house at eight o'clock. | goyo | Salo, Sale | Salir takes “de” before a place.
next | ¿A qué hora {sale} el próximo tren? / ¿Cuándo sale el próximo tren? / ¿A qué hora sale el siguiente tren? | What time does the next train leave? / At what time does the next train leave? / When does the next train leave? / What time is the next train leaving? / When is the next train leaving? | goyo | salgo, salir | 
ticket | Un boleto {de} ida y vuelta a Lima, por favor. / Un billete de ida y vuelta a Lima, por favor. / Un boleto a Lima de ida y vuelta, por favor. / Un pasaje de ida y vuelta a Lima, por favor. / Por favor, un boleto de ida y vuelta a Lima. / Un boleto de ida y vuelta para Lima, por favor. | A return ticket to Lima, please. / A round trip ticket to Lima, please. / A round-trip ticket to Lima, please. / One return ticket to Lima, please. | fromto | en, por | 
foot | Mis hijos van a la escuela {a} pie. / Mis hijos van a pie a la escuela. / Mis hijos van caminando a la escuela. / Mis hijos van a la escuela caminando. | My children go to school on foot. / My children walk to school. / My kids walk to school. / My kids go to school on foot. / My sons walk to school. / My sons go to school on foot. | transport | en, de | The exception: a pie.
come | {Vengo} de la estación. | I am coming from the station. / I come from the station. | goyo | Veno, Viene |
takes | El avión {tarda} tres horas de Madrid a Londres. / El avión de Madrid a Londres tarda tres horas. / De Madrid a Londres el avión tarda tres horas. / El avión demora tres horas de Madrid a Londres. / El avión toma tres horas de Madrid a Londres. / De Madrid a Londres tarda tres horas el avión. | The plane takes three hours from Madrid to London. / The plane from Madrid to London takes three hours. / From Madrid to London the plane takes three hours. | fromto | tarde, tiene | 
hotel | ¿Cómo voy de la estación {al} hotel? / ¿Cómo llego de la estación al hotel? / ¿Cómo puedo ir de la estación al hotel? / ¿Cómo se va de la estación al hotel? / ¿Cómo llego al hotel desde la estación? / ¿Cómo voy al hotel desde la estación? / ¿Cómo voy desde la estación al hotel? | How do I get from the station to the hotel? / How do I go from the station to the hotel? / How can I get from the station to the hotel? / How can I go from the station to the hotel? / How do I get to the hotel from the station? / How can I get to the hotel from the station? | fromto | a el, del | a + el = al.
stop | La parada del autobús está {delante} del museo. / La parada de autobús está delante del museo. / La parada de autobuses está delante del museo. / La parada del bus está delante del museo. / La parada del autobús está enfrente del museo. / La parada del autobús está frente al museo. / Delante del museo está la parada del autobús. | The bus stop is in front of the museum. / The bus stop is outside the museum. | transport | antes, entre | `,
  items: {
    tT: te('In a train, on foot', ['For every vehicle, use *en*: *en tren*, *en avión*, *en carro*.', 'Your own two feet are the exception: *a pie*.'], 'Voy en metro. = I go by underground.\nVamos en avión. = We are going by plane.\nVan a pie. = They go on foot.'),
    t1: ch(78, 'transport', 'grammar', 'Which one breaks the pattern: tren, avión, pie, metro?', 'pie* / tren / avión', { why: 'It is “a pie”, not “en pie”.', lang: 'es' }),
    t2: gp(63, 'transport', 'Voy {en: por, a} metro, pero mi abuelo va {a: con, por} pie.', { mode: 'pick', prompt: 'Complete both gaps.', tag: 'preposition' }),
    gT: te('The hidden g', ['You know *tengo*. Two more verbs do the same with *yo*.', '*Salir de* names the place you leave. *Venir de* names where you are coming from.'], 'Salgo de casa. = I leave home.\nVengo del cine. = I am coming from the cinema.', [['Person', 'salir', 'venir'], ['yo', 'salgo', 'vengo'], ['tú', 'sales', 'vienes'], ['él, ella, usted', 'sale', 'viene'], ['nosotros', 'salimos', 'venimos'], ['ellos, ustedes', 'salen', 'vienen']]),
    g1: ty(71, 'goyo', 'grammar', 'salir → yo', 'salgo', { strict: true, tag: 'verb-person' }),
    g2: ty(71, 'goyo', 'grammar', 'venir → ellos', 'vienen', { strict: true, tag: 'verb-person' }),
    g3: ch(76, 'goyo', 'grammar', 'tengo, salgo, vengo: which person has the -g-?', 'only yo* / yo and tú / everyone', { fixed: true }),
    g4: ch(85, 'goyo', 'grammar', 'El tren ___ a las diez y nosotros ___ de casa a las nueve.', 'sale, salimos* / salgo, salimos / sale, salen', { lang: 'es', tag: 'verb-person' }),
    aT: te('To the hotel', ['*De* + *el* gives *del*. In the same way, *a* + *el* gives *al*.', '*A la*, *a los* and *a las* stay apart.'], 'Voy al museo. = I am going to the museum.\nVoy a la playa. = I am going to the beach.\nDe Lima a Bogotá. = From Lima to Bogotá.'),
    a1: gp(65, 'fromto', 'Vamos {al: a el, a la} museo y después {a la: al, a} plaza.', { prompt: 'Complete both gaps.', tag: 'preposition' }),
    m1: mt(22, 'transport', 'tren=train; avión=plane; metro=underground; carro=car; boleto=ticket; parada=stop', { prompt: 'Match the pairs.' }),
    l1: ch(39, 'goyo', 'listening', 'What time does the bus to Madrid leave?', '10:15* / 9:15 / 10:50', { stim: hear('El autobús a Madrid sale a las diez y cuarto de la parada número tres.') }),
    l2: ch(45, 'fromto', 'listening', 'Which ticket does Emma buy?', 'a return ticket for the train at one* / a single ticket for the train at one / a return ticket for the bus at twelve', { stim: hear('Hola, quiero ir a la playa hoy. ¿Hay autobús? No, hoy no hay autobús, pero hay un tren a la una. Muy bien, un boleto para el tren de la una. ¿Solo ida? No, ida y vuelta, por favor.') }),
    r1: ch(97, 'transport', 'reading', 'Why does Pablo not take the car?', 'It is slower than the underground* / It is broken / He has no car', { stim: read('Pablo vive lejos de su trabajo. Tiene carro, pero siempre va en metro. En carro tarda una hora, porque hay muchos carros en la calle. En metro tarda veinte minutos. ¡Y puede leer!') }),
    r2: ty(102, 'transport', 'reading', 'Complete with one word from the text: “En metro ___ veinte minutos.”', 'tarda', { stim: read('En carro tarda una hora, porque hay muchos carros en la calle. En metro tarda veinte minutos.') }),
    buy: dl(114, 'fromto', 'Buy the right ticket and find out when the train leaves.', 'You are at the ticket office in the station.', {
      a: { npc: { who: 'Vendedor', es: 'Buenos días. ¿Qué desea?', en: 'Good morning. What would you like?' }, ask: { goal: 'Ask for a ticket to a city.', need: [['boleto', 'boletos', 'billete', 'billetes', 'pasaje', 'pasajes', 'voy', 'ir'], ['a', 'al', 'para']], sample: 'Un boleto a Lima, por favor.', next: 'b' } },
      b: { npc: { who: 'Vendedor', es: '¿Solo ida, o ida y vuelta?', en: 'Single or return?' }, ask: { goal: 'Say which one you want.', need: [['ida']], sample: 'Ida y vuelta, por favor.', next: 'c' } },
      c: { npc: { who: 'Vendedor', es: 'Son treinta. ¿Algo más?', en: 'That is thirty. Anything else?' }, ask: { goal: 'Ask what time the train leaves.', need: [['hora', 'cuándo'], ['sale', 'tren']], sample: '¿A qué hora sale el tren?', next: 'd' } },
      d: { npc: { who: 'Vendedor', es: 'A las once y media. ¡Buen viaje!', en: 'At half past eleven. Have a good trip!' }, end: 'You bought a ticket and know when to leave.' } }),
    wri: wr(117, 'transport', 'Describe a journey you often make: how you travel, when you leave and how long it takes.', 18, ['“Voy en” or “voy a pie”', '“Salgo”', 'A time and a length of time'], 'Voy al trabajo en tren. Salgo de casa a las siete y media. El tren tarda cuarenta minutos y llego a las ocho y cuarto.', { use: ['voy', 'salgo'] }),
    q: ti(93, 'transport', 'A friend is coming to your party. Ask if they are coming by car.', '¿Vienes en carro?', 'por salgo', { hint: 'Speak to one friend.' }),
  },
  guide: [
    { h: 'How you travel', p: ['*en tren, en avión, en metro, en carro*, but *a pie*.', 'To take a bus or a taxi: *tomar un autobús*. In Spain people also say *coger*. In much of Latin America that word is vulgar, so avoid it there.'] },
    { h: 'Salir and venir', table: [['Person', 'salir', 'venir'], ['yo', 'salgo', 'vengo'], ['tú', 'sales', 'vienes'], ['él, ella, usted', 'sale', 'viene'], ['nosotros', 'salimos', 'venimos'], ['ellos, ustedes', 'salen', 'vienen']], p: ['*Salir con amigos* means to go out with friends.'] },
    { h: 'Al and del', p: ['*a + el = al*, *de + el = del*. Only “el” joins.'] },
    { h: 'One thing, many names', table: [['English', 'Mexico', 'Spain', 'Argentina'], ['bus', 'camión', 'autobús', 'colectivo'], ['car', 'carro, coche', 'coche', 'auto'], ['ticket', 'boleto', 'billete', 'boleto, pasaje']], p: ['Autobús is understood everywhere.'] },
  ],
  refs: [book('B', '117–155', 'Salir, venir, ir and irregular first persons')],
  media: [
    vid('how', 'Going by bus, car and train', 'MDBRiIOwLUw', 'Medios de transporte. Nivel A1', 'VideoEle', 347, 'a1', 'es', 'People travel through a city, with short sentences such as “van en metro”.', 'Say how you travel to work or school.', ['Which transport was fast and cheap?']),
  ],
  nodes: [
    { key: 'how', type: 'lesson', title: 'By train or on foot?', goal: 'Say how you travel', min: 6, ex: 'tT +tren,autobús,metro,avión,a_pie,carro bus.gapPick t1 foot.gapPick t2 bus.tilesEs w:avión.label bus.typeEs' },
    { key: 'go', type: 'think', title: 'The hidden g', goal: 'Use salir and venir', min: 6, ex: 'gT +salir g3 g1 leave.gapPick come.gapPick g2 g4 leave.tilesEs' },
    { key: 'ticket', type: 'lesson', title: 'At the ticket office', goal: 'Buy a ticket', min: 6, ex: 'aT +boleto,ida_y_vuelta,próximo,parada a1 ticket.gapPick hotel.gapPick m1 next.tilesEs stop.gapPick ticket.typeEs' },
    { key: 'story', type: 'story', title: 'The wrong train', goal: 'Follow a journey', min: 6, ex: '+tarda r1 r2 takes.gapPick next.typeEn', story: 'Sofía: Perdón, ¿este tren va a la playa? = Excuse me, does this train go to the beach?\nSeñor: No, este tren va a la montaña. = No, this train goes to the mountains.\nSofía: ¿A la montaña? ¡Llevo un sombrero y un libro! = To the mountains? I have a hat and a book!\nSeñor: ¿Y un abrigo? = And a coat?\nSofía: No. ¿Cuándo llega a la próxima parada? = No. When does it arrive at the next stop?\nSeñor: Tarda dos horas. = It takes two hours.\nSofía: Bueno, tengo tiempo para leer. = Well, I have time to read.' },
    { key: 'hear', type: 'listen', title: 'Platform three', goal: 'Catch times and places', min: 6, ex: 'l1 l2 next.hearTiles leave.dict foot.hearPick' },
    { key: 'talk', type: 'talk', title: 'A return to Lima', goal: 'Buy a ticket yourself', min: 7, ex: 'next.sayEs q hotel.typeEs buy wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: on the move', goal: 'Travel and buy tickets', min: 7, ex: 't2 l1 bus.typeEs leave.typeEs a1 next.typeEs ticket.typeEs stop.hearTiles foot.gapType come.dict' },
  ],
};

export const a1u17: UnitSrc = {
  id: 'a117', section: 'a1', title: 'Hungry and thirsty', es: 'Tengo hambre', scenario: 'You say how you feel and what you need.',
  goals: ['Say you are hungry, thirsty or tired', 'Say what hurts', 'React to how others feel'],
  concepts: `
feel | tener for feelings | Spanish “has” hunger, thirst and heat: tengo hambre, tengo sed, tengo calor. | tener, weather | tengo hambre / estoy hambre
much | mucho or mucha | These feelings are nouns, so “very” is mucho or mucha: mucha hambre, mucho sueño. | feel, gender | mucha hambre / muy hambre
hurts | me duele | It works like me gusta: me duele la cabeza, me duelen los pies. | gustar | me duele / me duelen`,
  words: `
hambre | hunger | f | | Tengo mucha hambre. = I am very hungry. | note: A feminine word that takes “el”: el hambre, but mucha hambre. | feel
sed | thirst | f | | Tenemos sed. = We are thirsty. | | feel
sueño | sleepiness / dream | m | | Tengo sueño. = I am sleepy. | | feel
prisa | hurry | f |  | Tengo prisa. = I am in a hurry. |  | feel | apuro
miedo | fear | m | | Mi hijo tiene miedo. = My son is afraid. | | feel
razón | reason | f | | Tienes razón. = You are right. | | feel
ganas de | feeling like | phrase | | Tengo ganas de bailar. = I feel like dancing. | | feel
cabeza | head | f | | Me duele la cabeza. = My head hurts. | | hurts
pie | foot | m | | El pie es pequeño. = The foot is small. | | hurts
espalda | back | f | | Me duele la espalda. = My back hurts. | | hurts
me duele | (it) hurts me | phrase | | Me duele el pie. = My foot hurts. | | hurts
enfermo | ill / sick | adj |  | Estoy enfermo. = I am ill. |  | hurts | enferma`,
  sents: `
hungry | {Tengo} hambre. ¿Comemos algo? / Tengo hambre. ¿Vamos a comer algo? | I am hungry. Shall we eat something? / I'm hungry. Shall we eat something? / I am hungry. Should we eat something? | feel | Estoy, Soy | Literally: I have hunger.
thirsty | Los niños {tienen} mucha sed. | The children are very thirsty. / The kids are very thirsty. / The boys are very thirsty. | much | están, tiene | Several children, so “tienen”. “Sed” is a noun, so “mucha”.
sleepy | Tengo {mucho} sueño. | I am very sleepy. | much | muy, mucha |
hurry | Lo siento, tengo {prisa}. / Perdón, tengo prisa. / Disculpa, tengo prisa. / Disculpe, tengo prisa. / Lo siento, tengo apuro. | Sorry, I am in a hurry. / I'm sorry, I'm in a hurry. | feel | rápido, tarde | 
right | Mi madre siempre {tiene} razón. / Mi mamá siempre tiene razón. / Mi madre tiene siempre razón. | My mother is always right. / My mum is always right. / My mom is always right. | feel | está, es | 
head | Me {duele} la cabeza. / La cabeza me duele. | My head hurts. / I have a headache. / My head aches. | hurts | duelo, duelen | Say “the head”, not “my head”.
feet | Me {duelen} los pies. / Los pies me duelen. | My feet hurt. / My feet ache. | hurts | duele, duelo | Two feet, so “duelen”.
feellike | Tengo ganas {de} dormir. / Tengo ganas de dormirme. | I feel like sleeping. / I feel like going to sleep. | feel | a, por | 
afraid | ¿{Tienes} miedo del perro? / ¿Tiene miedo del perro? / ¿Le tienes miedo al perro? / ¿Tienes miedo al perro? / ¿Te da miedo el perro? / ¿Le da miedo el perro? / ¿Tiene miedo al perro? | Are you afraid of the dog? / Are you scared of the dog? | feel | Estás, Eres | 
ill | No voy a trabajar porque estoy {enfermo}. / No voy a trabajar porque estoy enferma. / No voy al trabajo porque estoy enfermo. / No voy al trabajo porque estoy enferma. | I am not going to work because I am ill. / I'm not going to work because I'm sick. / I am not going to work because I'm sick. | hurts | hambre, sueño | Being ill is a state, so “estoy”.`,
  items: {
    fT: te('I have hunger', ['English *is* hungry. Spanish *has* hunger.', 'You know *tengo … años*. This is the same idea.'], 'Tengo hambre. = I am hungry.\nTenemos sed. = We are thirsty.\n¿Tienes frío? = Are you cold?\nTiene miedo. = He or she is afraid.'),
    f1: ch(84, 'feel', 'grammar', 'You want a glass of water. What do you say?', 'Tengo sed.* / Estoy sed. / Soy sed.', { lang: 'es' }),
    f2: gp(69, 'feel', '{Tengo: Estoy, Soy} hambre y {estoy: tengo, soy} cansado.', { prompt: 'One of each. Complete both gaps.', tag: 'ser-estar', why: '“Hambre” is a noun (tener). “Cansado” is an adjective (estar).' }),
    mT: te('Very hungry', ['Look at the word for “very”. What does it agree with?'], 'mucha hambre = very hungry\nmucha sed = very thirsty\nmucho sueño = very sleepy\nmucho frío = very cold\nmuy cansado = very tired'),
    m1: ch(76, 'much', 'grammar', 'Why “mucha sed” but “muy cansado”?', 'Sed is a noun, cansado is an adjective* / Sed is feminine, cansado is masculine / There is no difference', { fixed: true }),
    m2: gp(60, 'much', 'Tengo {mucha: muy, mucho} hambre y {mucho: muy, mucha} sueño.', { prompt: 'Complete both gaps.', tag: 'gender' }),
    hT: te('Something hurts', ['*Me duele* works like *me gusta*: one thing, *duele*; more than one, *duelen*.', 'Use *el*, *la*, *los* with the body, not “my”.'], 'Me duele la espalda. = My back hurts.\nMe duelen los pies. = My feet hurt.\n¿Te duele la cabeza? = Does your head hurt?'),
    h1: ch(85, 'hurts', 'grammar', 'A Ana ___ duelen los pies.', 'le* / la / se', { lang: 'es', why: 'As with gustar: a Ana le gustan, a Ana le duelen.', tag: 'pronoun' }),
    h2: ty(82, 'hurts', 'grammar', 'Change “Me duele el pie” to two feet.', 'Me duelen los pies. / Me duelen los dos pies.', { tag: 'number' }),
    mm: mt(28, 'feel', 'tengo sed=I’m thirsty; tengo sueño=I’m sleepy; tengo prisa=I’m in a hurry; tienes razón=you’re right; tengo miedo=I’m afraid', { prompt: 'Match the phrases.' }),
    p1: ch(108, 'feel', 'reading', 'A friend says: “¡Tengo mucho frío!” What do you offer?', '¿Quieres mi abrigo?* / ¿Quieres un jugo de naranja frío? / ¿Tienes razón?', { lang: 'es' }),
    l1: ch(98, 'feel', 'listening', 'What should Diego do?', 'go to bed* / eat something / hurry up', { stim: hear('Hola, soy Diego. Son las once de la noche. Tengo mucho sueño y estoy cansado.') }),
    l2: ch(39, 'hurts', 'listening', 'What is wrong with Carmen?', 'Her head hurts* / Her back hurts / She is hungry', { stim: hear('Hoy no puedo salir. Me duele mucho la cabeza y estoy en la cama. No tengo hambre.') }),
    l3: ch(43, 'hurts', 'listening', 'Listen. Which is a good answer?', 'Sí, me duele la cabeza.* / Sí, me gusta la cabeza. / Sí, tengo prisa.', { lang: 'es', stim: hear('¿Estás enfermo?') }),
    r1: ch(97, 'feel', 'reading', 'What does Emma really want?', 'to go home* / to eat / to see the museum', { stim: read('Estamos en el museo. Luis tiene hambre y quiere comer algo. Marta tiene ganas de ver más. A mí me duelen los pies y tengo sueño. Tengo ganas de ir a casa. Emma') }),
    r2: tp(100, 'feel', 'Tap the word that means “thirst”.', 'Tengo mucha sed y no hay agua.', 'sed'),
    doc: dl(109, 'hurts', 'Explain what is wrong and answer the doctor.', 'You are at the doctor’s.', {
      a: { npc: { who: 'Doctora', es: 'Buenos días. ¿Qué le pasa?', en: 'Good morning. What is the matter?' }, ask: { goal: 'Say what hurts.', need: [['duele', 'duelen', 'dolor']], sample: 'Me duele la espalda.', next: 'b' } },
      b: { npc: { who: 'Doctora', es: 'Entiendo. ¿Trabaja mucho?', en: 'I see. Do you work a lot?' }, ask: { goal: 'Say yes or no, and say you are tired or sleepy.', need: [['cansado', 'cansada', 'sueño', 'duermo', 'dormir']], sample: 'Sí, y siempre estoy cansado.', next: 'c' } },
      c: { npc: { who: 'Doctora', es: 'Tiene que descansar. ¿Tiene hambre?', en: 'You have to rest. Are you hungry?' }, options: [{ es: 'No, no tengo hambre, pero tengo sed.', ok: true, next: 'd' }, { es: 'No, no soy hambre, pero soy sed.', ok: false, next: 'd' }] },
      d: { npc: { who: 'Doctora', es: 'Muy bien. Tiene que beber mucha agua y dormir más.', en: 'Very well. You have to drink a lot of water and sleep more.' }, end: 'You explained how you feel.' } }),
    wri: wr(117, 'feel', 'It is the end of a long day. Say how you feel and what you feel like doing.', 14, ['Two phrases with “tengo”', '“Tengo ganas de” + a verb', '“Mucho” or “mucha”'], 'Estoy cansado y tengo mucha hambre. Me duelen los pies. Tengo ganas de cenar y dormir.', { use: ['tengo', 'ganas de'] }),
    q: ti(93, 'feel', 'Your friend looks at the menu again and again. Ask if they are hungry.', '¿Tienes hambre?', 'estás eres', { hint: 'Speak to one friend.' }),
  },
  guide: [
    { h: 'Phrases with tener', table: [['Spanish', 'English'], ['tener hambre, sed', 'be hungry, thirsty'], ['tener frío, calor', 'feel cold, hot'], ['tener sueño', 'be sleepy'], ['tener prisa', 'be in a hurry'], ['tener miedo', 'be afraid'], ['tener razón', 'be right'], ['tener ganas de', 'feel like']], p: ['The weather *hace* frío. A person *tiene* frío.'] },
    { h: 'Mucho or mucha?', p: ['Mucha: *hambre, sed, prisa*. Mucho: *frío, calor, sueño, miedo*.'] },
    { h: 'What hurts', p: ['*Me duele* + one thing. *Me duelen* + several things. To ask a friend: *¿Te duele algo?*'], warn: '“Embarazada” means pregnant, not embarrassed.' },
    { h: 'Ill or tired', p: ['*Enfermo* and *cansado* describe a state, so they take *estar* and agree: *Ana está enferma*.'] },
  ],
  refs: [book('N', '38–44', 'Idiomatic expressions with tener'), book('B', '222–253', 'Verbs like gustar, including doler')],
  media: [
    vid('feel', 'Hungry and thirsty', 'WFeSKGkqQ9s', 'Spanish Lesson 50 - I\'m hungry Tengo hambre I\'m thirsty Tengo sed Expressions about Food and Drinks', 'YouStudySpanish', 109, 'a1', 'es', 'Pictures with tengo hambre and tengo sed.', 'Say “I am hungry”.', ['What do you say when you are extremely hungry?']),
    vid('much', 'Everything you “have”', 'N6kYknViQ8w', 'Spanish expressions with "tener"', 'Patry Ruiz', 740, 'a1', 'en', 'More feelings that use tener where English uses “to be”.', 'Say you are cold, hot and sleepy.', ['Write down one new expression with tener.']),
  ],
  nodes: [
    { key: 'feel', type: 'lesson', title: 'I have hunger', goal: 'Say how you feel', min: 6, ex: 'fT +hambre,sed,sueño,prisa hungry.gapPick f1 hurry.gapPick mm q hungry.tilesEs' },
    { key: 'much', type: 'think', title: 'How hungry?', goal: 'Choose mucho, mucha or muy', min: 6, ex: 'mT m1 thirsty.gapPick sleepy.gapPick m2 f2 sleepy.typeEs thirsty.tilesEs' },
    { key: 'hurt', type: 'lesson', title: 'Where does it hurt?', goal: 'Say what hurts', min: 6, ex: 'hT +cabeza,pie,espalda,me_duele,enfermo head.gapPick feet.gapPick h1 h2 ill.gapPick ill.tilesEs head.typeEs' },
    { key: 'museum', type: 'story', title: 'At the museum', goal: 'Follow what each person wants', min: 6, ex: '+ganas_de,miedo,razón r1 r2 right.gapPick feellike.gapPick afraid.typeEn', story: 'Luis: ¡Tengo hambre! = I’m hungry!\nMarta: ¿Ahora? Son las once. = Now? It’s eleven o’clock.\nLuis: Sí, ahora. Y tengo sed. = Yes, now. And I’m thirsty.\nEmma: A mí me duelen los pies. = My feet hurt.\nMarta: Pero hay diez salas más. = But there are ten more rooms.\nLuis: En el café hay sillas, agua y pastel. = In the café there are chairs, water and cake.\nEmma: Luis tiene razón. = Luis is right.\nMarta: Bueno… un pastel pequeño. = Well… a small cake.' },
    { key: 'hear', type: 'listen', title: 'What’s wrong?', goal: 'Understand how people feel', min: 6, ex: 'l1 l2 l3 head.dict right.hearTiles afraid.hearPick' },
    { key: 'talk', type: 'talk', title: 'At the doctor’s', goal: 'Explain what is wrong', min: 7, ex: 'p1 feet.sayEs feellike.typeEs doc wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: how I feel', goal: 'Talk about needs and feelings', min: 7, ex: 'f2 l2 hungry.typeEs sleepy.typeEs feet.typeEs m2 right.typeEs hurry.hearTiles thirsty.gapType head.typeEs' },
  ],
};

export const a1u18: UnitSrc = {
  id: 'a118', section: 'a1', title: 'At the restaurant', es: 'En el restaurante', scenario: 'You order a full meal, deal with a mistake and pay.',
  goals: ['Order several courses', 'Ask what a dish contains', 'Ask for the bill'],
  concepts: `
eitoi | Verbs that change e to i | Pedir and servir change e to i, except with nosotros: pido, but pedimos. | boot | pido / piedo
forme | para mí, para ti | After “para” use mí and ti: para mí, la sopa. Mí has an accent, ti does not. | order, register | para mí / para yo
bringme | ¿Me trae…? | “¿Me trae la cuenta?” is the everyday way to ask a waiter for something. | order, courtesy | me trae / me gusta`,
  words: `
pedir | to order / to ask for | verb |  | Pido una sopa. = I order a soup. | note: To ask a question is “preguntar”. | eitoi | ordenar
servir | to serve | verb | | ¿Sirven desayuno? = Do you serve breakfast? | | eitoi
menú | menu | m | | El menú, por favor. = The menu, please. | note: “La carta” is also used. In Spain, “el menú” is often a set meal. | bringme | carta
sopa | soup | f | | La sopa está muy buena. = The soup is very good. | | forme
ensalada | salad | f | | Una ensalada sin queso. = A salad without cheese. | | forme
pollo | chicken | m | | El pollo está frío. = The chicken is cold. | | forme
pescado | fish (food) | m | | No como pescado. = I don’t eat fish. | note: A live fish is “un pez”. | forme
arroz | rice | m | | El pollo viene con arroz. = The chicken comes with rice. | | forme
carne | meat | f | | No como carne. = I don’t eat meat. | | forme
postre | dessert | m | | De postre, un pastel. = For dessert, a cake. | | forme
mesero | waiter | m | | El mesero es simpático. = The waiter is nice. | note: Spain says “camarero”. A waitress is “mesera”. | bringme | camarero / mozo
trae | (he, she) brings | verb | | ¿Me trae agua? = Can you bring me water? | note: From “traer”. | bringme`,
  sents: `
order | Siempre {pido} pollo con arroz. / Pido siempre pollo con arroz. | I always order chicken with rice. / I always order chicken and rice. / I always ask for chicken with rice. | eitoi | piedo, pide | e becomes i: pido.
weorder | ¿{Pedimos} una ensalada para dos? | Shall we order a salad for two? / Should we order a salad for two? / Do we order a salad for two? | eitoi | Pidimos, Pide | Nosotros keeps the “e”.
forme | Para {mí}, la sopa, por favor. / La sopa para mí, por favor. / Por favor, para mí, la sopa. | For me, the soup, please. / The soup for me, please. | forme | yo, mi | Mí with an accent is “me”. Mi without one is “my”.
daughter | Para mi {hija}, pescado con ensalada. / Pescado con ensalada para mi hija. | For my daughter, fish with salad. / Fish with salad for my daughter. / For my daughter, fish and salad. | forme | mí, ella |
bill | ¿{Me} trae la cuenta, por favor? / ¿Nos trae la cuenta, por favor? / ¿Me puede traer la cuenta, por favor? / ¿Puede traerme la cuenta, por favor? / La cuenta, por favor. / ¿Me traes la cuenta, por favor? / Por favor, ¿me trae la cuenta? / ¿Me podría traer la cuenta, por favor? / ¿Me puedes traer la cuenta, por favor? | Can you bring me the bill, please? / Can you bring me the check, please? / Could you bring me the bill, please? / Could I have the bill, please? / Can I have the bill, please? / Will you bring me the bill, please? / The bill, please. / Could you bring me the check, please? / Could I have the check, please? / Can I have the check, please? / Can I get the check, please? / Will you bring me the check, please? / The check, please. | bringme | Mi, Yo | 
contain | ¿La sopa {lleva} carne? / ¿La sopa tiene carne? / ¿Lleva carne la sopa? / ¿Tiene carne la sopa? / ¿La sopa contiene carne? / ¿Contiene carne la sopa? / ¿Hay carne en la sopa? / ¿Lleva la sopa carne? | Does the soup have meat? / Does the soup contain meat? / Is there meat in the soup? / Does the soup have meat in it? / Does the soup have any meat in it? / Does the soup contain any meat? / Is there any meat in the soup? / Has the soup got meat in it? | order | lleno, pide | A dish “wears” its ingredients.
dessert | De postre {quiero} un pastel de manzana. / Quiero un pastel de manzana de postre. / De postre quisiera un pastel de manzana. / Quiero de postre un pastel de manzana. | For dessert I want an apple cake. / For dessert I would like an apple cake. / I want an apple cake for dessert. / For dessert I want an apple pie. / For dessert I would like an apple pie. / I would like an apple cake for dessert. / I want an apple pie for dessert. / I would like an apple pie for dessert. | order | pide, quieres | 
serve | Aquí {sirven} el desayuno hasta las once. / Aquí sirven desayuno hasta las once. / Sirven el desayuno aquí hasta las once. / Sirven desayuno aquí hasta las once. | They serve breakfast here until eleven. / Here they serve breakfast until eleven. / Breakfast is served here until eleven. | eitoi | serven, sirve | 
mistake | Perdón, la carne {está} fría. / Disculpe, la carne está fría. / Perdone, la carne está fría. / Lo siento, la carne está fría. | Excuse me, the meat is cold. / Sorry, the meat is cold. | bringme | es, hace | A state right now, so “está”.`,
  items: {
    pT: te('From e to i', ['You know *quiero, queremos*. Here is a second kind of change. Which form keeps the *e*?'], 'pido, pides, pide = I order, you order, he or she orders\npedimos = we order\npiden = they order\nsirvo, servimos = I serve, we serve'),
    p1: ch(76, 'eitoi', 'grammar', 'Which form keeps the “e” of “pedir”?', 'nosotros* / yo / ellos', { fixed: true, why: 'pedimos, servimos.' }),
    p2: ty(71, 'eitoi', 'grammar', 'pedir → tú', 'pides', { strict: true, tag: 'verb-person' }),
    p3: ty(71, 'eitoi', 'grammar', 'servir → ellos', 'sirven', { strict: true, tag: 'verb-person' }),
    p4: ty(71, 'eitoi', 'grammar', 'pedir → nosotros', 'pedimos', { strict: true, tag: 'verb-person', stim: { text: 'pido, pides, pide, …' } }),
    fT: te('Who gets what', ['When the food arrives, say *para mí* and point.', 'After *para*: *mí, ti, usted, él, ella, nosotros*. With *con* there are two special forms: *conmigo* and *contigo*.'], 'Para mí, el pollo. = The chicken for me.\n¿Y para ti? = And for you?\nPara ella, la sopa. = The soup for her.'),
    f1: gp(68, 'forme', '¿Para {ti: tú, te}? Para {mí: yo, mi}, el pescado.', { prompt: 'Complete the dialogue.', tag: 'pronoun' }),
    f2: ch(37, 'forme', 'listening', 'Which one do you hear?', 'para mí, un café* / para mi café', { stim: hear('Para mí, un café.'), fixed: true, lang: 'es', why: '“Un café” has its own article, so this “mí” means “me”.' }),
    m1: mt(22, 'forme', 'pollo=chicken; pescado=fish; arroz=rice; carne=meat; sopa=soup; postre=dessert', { prompt: 'Match the food.' }),
    b1: ch(108, 'bringme', 'reading', 'You have finished your meal and want to pay. What do you say?', '¿Me trae la cuenta, por favor?* / ¿Me trae el menú, por favor? / ¿Me gusta la cuenta?', { lang: 'es' }),
    b2: ch(105, 'bringme', 'reading', 'The waiter asks: “¿Y para beber?” What do you say?', 'Agua, por favor.* / Pollo, por favor. / Sí, muy bien.', { lang: 'es' }),
    l1: ch(39, 'forme', 'listening', 'What does the woman order for herself?', 'fish and salad* / chicken and rice / soup and salad', { stim: hear('Buenas tardes. Para mí, pescado con ensalada. Para mi hijo, pollo con arroz.') }),
    l2: ch(45, 'bringme', 'listening', 'What is the problem?', 'He got the wrong dish* / The food is cold / The bill is wrong', { stim: hear('Perdón, señor. ¿Sí? Yo no como carne. Mi plato es la ensalada, y esto es pollo. ¡Ay, lo siento! Ahora le traigo la ensalada.') }),
    r1: ch(97, 'eitoi', 'reading', 'Who does not order dessert?', 'Diego* / Ana / Luis', { stim: read('Ana, Luis y Diego cenan en un restaurante. Ana pide sopa y pescado. Luis pide pollo. Diego tiene mucha hambre: pide sopa, carne y ensalada. De postre, Ana y Luis piden pastel. Diego no puede comer más.') }),
    r2: ch(94, 'eitoi', 'reading', 'What do Ana and Diego both order?', 'soup* / fish / salad', { stim: read('Ana pide sopa y pescado. Luis pide pollo. Diego tiene mucha hambre: pide sopa, carne y ensalada.') }),
    r3: ch(97, 'forme', 'reading', 'Marta does not eat meat or fish. What can she order?', 'the salad with cheese* / the chicken soup / the rice with fish', { stim: read('Menú del día. Primero: sopa de pollo o ensalada con queso. Segundo: carne con papas o arroz con pescado. Postre: pastel o fruta.') }),
    meal: dl(114, 'bringme', 'Order a main course, a drink and the bill.', 'You sit down in a small restaurant.', {
      a: { npc: { who: 'Mesero', es: 'Buenas noches. ¿Qué va a pedir?', en: 'Good evening. What are you going to order?' }, ask: { goal: 'Order something to eat.', need: [['sopa', 'pollo', 'pescado', 'carne', 'ensalada', 'arroz', 'queso', 'pan', 'pastel', 'hamburguesa', 'tacos', 'pasta', 'pizza', 'papas', 'fruta', 'huevos', 'verduras', 'menú']], sample: 'Para mí, el pollo con arroz.', next: 'b' } },
      b: { npc: { who: 'Mesero', es: 'Muy bien. ¿Y para beber?', en: 'Very good. And to drink?' }, ask: { goal: 'Order a drink.', need: [['agua', 'jugo', 'café', 'té', 'leche', 'vino', 'cerveza', 'refresco', 'nada']], sample: 'Un jugo, por favor.', next: 'c' } },
      c: { npc: { who: 'Mesero', es: 'Aquí tiene. … ¿Quiere postre?', en: 'Here you are. … Would you like dessert?' }, ask: { goal: 'Say no, thank you, and ask for the bill.', need: [['cuenta']], sample: 'No, gracias. ¿Me trae la cuenta, por favor?', next: 'd' } },
      d: { npc: { who: 'Mesero', es: 'Claro, ahora mismo.', en: 'Of course, right away.' }, end: 'You ordered a whole meal in Spanish.' } }),
    wri: wr(117, 'eitoi', 'Describe what you and a friend usually order in a restaurant.', 16, ['“Pido” and “pide”', 'A main dish and a drink', 'Something about dessert'], 'Siempre pido pescado con ensalada y agua. Mi amigo pide carne con arroz. De postre pedimos un pastel para dos.', { use: ['pido', 'pide'] }),
  },
  guide: [
    { h: 'Pedir and servir', table: [['Person', 'pedir', 'servir'], ['yo', 'pido', 'sirvo'], ['tú', 'pides', 'sirves'], ['él, ella, usted', 'pide', 'sirve'], ['nosotros', 'pedimos', 'servimos'], ['ellos, ustedes', 'piden', 'sirven']], p: ['*Pedir* means to order, or to ask *for* something. No extra word for “for”: *pido agua*.'] },
    { h: 'For me, for you', p: ['*para mí, para ti, para usted, para él, para ella, para nosotros*.', 'With *con*: *conmigo* (with me), *contigo* (with you).'], warn: 'Mí takes an accent. Ti never does.' },
    { h: 'Useful in a restaurant', table: [['Spanish', 'English'], ['Una mesa para dos.', 'A table for two.'], ['¿Qué lleva este plato?', 'What is in this dish?'], ['Soy vegetariana.', 'I am vegetarian.'], ['Soy alérgico al pescado.', 'I am allergic to fish.'], ['¿Me trae la cuenta?', 'Can you bring me the bill?']] },
    { h: 'Good food', p: ['Say *está bueno* or *está rico* when you taste something: *La sopa está muy rica.*'] },
  ],
  refs: [book('N', '50–54', 'Stem change e to i')],
  media: [
    vid('menu', 'Order food', 'b33kXdfvf84', 'How to order food in Spanish', 'Butterfly Spanish', 558, 'a1', 'en', 'A teacher shows how to order from start to finish.', 'Say what you want to eat.', ['Order a main course and a drink aloud.']),
    vid('dinner', 'A whole meal out', 'uHOEHOoQCWA', 'Useful Spanish Phrases for Restaurants | Super Easy Spanish 60', 'Easy Spanish', 436, 'a1', 'es', 'Real phrases in a restaurant, from the door to the bill. It is quick, so watch the pictures.', 'Say how many people you are.', ['Which phrase would you use to ask for another drink?']),
  ],
  nodes: [
    { key: 'menu', type: 'lesson', title: 'What’s on the menu?', goal: 'Name dishes and ask what is in them', min: 6, ex: '+menú,sopa,ensalada,pollo m1 contain.gapPick r3 +pescado,arroz,carne,postre dessert.gapPick contain.tilesEs dessert.typeEs' },
    { key: 'pedir', type: 'think', title: 'From e to i', goal: 'Use pedir and servir', min: 6, ex: 'pT +pedir,servir p1 p2 order.gapPick p4 weorder.gapPick p3 serve.gapPick order.typeEs' },
    { key: 'forme', type: 'lesson', title: 'For me, the soup', goal: 'Say who gets what', min: 6, ex: 'fT forme.gapPick f1 f2 daughter.gapPick forme.tilesEs daughter.typeEs' },
    { key: 'dinner', type: 'story', title: 'Dinner for three', goal: 'Follow an order', min: 6, ex: '+mesero,trae r1 r2 weorder.typeEn mistake.gapPick', story: 'Mesero: Buenas noches. ¿Qué van a pedir? = Good evening. What are you going to order?\nAna: Para mí, sopa y pescado. = For me, soup and fish.\nLuis: Yo quiero el pollo. = I want the chicken.\nDiego: Yo pido la sopa, la carne, la ensalada y el arroz. = I’ll order the soup, the meat, the salad and the rice.\nMesero: ¿Todo para usted? = All for you?\nDiego: Tengo hambre. = I’m hungry.\nMesero: ¿Y de postre? = And for dessert?\nAna: Dos pasteles, por favor. Y para él… un café. = Two cakes, please. And for him… a coffee.' },
    { key: 'hear', type: 'listen', title: 'Wrong plate', goal: 'Understand orders and problems', min: 6, ex: 'l1 l2 bill.hearTiles order.dict serve.hearPick' },
    { key: 'talk', type: 'talk', title: 'A table for one', goal: 'Order a meal', min: 7, ex: 'b2 b1 bill.sayEs mistake.typeEs meal wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: at the table', goal: 'Order, ask and pay', min: 7, ex: 'f1 l1 order.typeEs forme.typeEs bill.typeEs weorder.gapPick contain.typeEs serve.hearTiles mistake.gapType dessert.dict' },
  ],
};

export const a1u19: UnitSrc = {
  id: 'a119', section: 'a1', title: 'Asking good questions', es: 'Buenas preguntas', scenario: 'You get to know someone by asking the right things.',
  goals: ['Choose between qué and cuál', 'Ask with whom, from where and what for', 'Keep a conversation going'],
  concepts: `
quecual | qué or cuál | ¿Qué es…? asks for a definition. ¿Cuál es…? picks one from many: ¿Cuál es tu número? | theone, origin | qué es / cuál es
prepq | Little words come first | With, from, to and for stand before the question word, never at the end: ¿Con quién vives? | origin, quecual | con quién / quién con
quien | quién and quiénes | Quién asks about one person, quiénes about several. ¿De quién…? means whose. | plural, prepq | quién / quiénes`,
  words: `
quién | who | pron | | ¿Quién es? = Who is it? | note: Plural: quiénes. | quien
con quién | with whom / who with | phrase | | ¿Con quién vives? = Who do you live with? | | prepq
de quién | whose | phrase | | ¿De quién es la bolsa? = Whose bag is it? | | quien
adónde | where to | adv | | ¿Adónde vas? = Where are you going? | | prepq | a dónde
para qué | what for | phrase | | ¿Para qué es esto? = What is this for? | | prepq
por qué | why | phrase | | ¿Por qué estudias español? = Why are you studying Spanish? | note: Two words with an accent to ask. One word, porque, to answer. | prepq
nombre | name | m | | ¿Cuál es tu nombre? = What is your name? | | quecual
número | number | m | | Mi número es el cinco. = My number is five. | | quecual
dirección | address | f | | ¿Cuál es su dirección? = What is your address? | | quecual
pregunta | question | f | | Tengo una pregunta. = I have a question. | | quecual
correo | email / post | m |  | ¿Cuál es tu correo? = What is your email? |  | quecual | correo electrónico / email
idioma | language | m |  | ¿Qué idiomas hablas? = What languages do you speak? | note: Masculine, although it ends in -a. | quecual | lengua`,
  sents: `
number | ¿{Cuál} es tu número de teléfono? / ¿Cuál es su número de teléfono? / ¿Cuál es tu teléfono? | What is your phone number? / What's your phone number? / What is your telephone number? / What's your telephone number? | quecual | Qué, Quién | There are many numbers, so “cuál”.
whatis | ¿{Qué} es una esquina? | What is a corner? / What is an “esquina”? | quecual | Cuál, Quién | You ask what a word means, so “qué”.
languages | ¿{Qué} idiomas hablas? / ¿Qué idiomas habla? / ¿Cuáles idiomas hablas? / ¿Qué lenguas hablas? | What languages do you speak? / Which languages do you speak? | quecual | Quién, Cómo | Before a noun, “qué” is right everywhere.
with | ¿{Con} quién vives? / ¿Con quién vive? / ¿Con quiénes vives? | Who do you live with? / With whom do you live? / Who are you living with? | prepq | De, Quién | The little word moves to the front.
from | ¿De {dónde} son tus padres? / ¿De dónde son sus padres? | Where are your parents from? / Where do your parents come from? | prepq | adónde, cuándo | 
whose | ¿De {quién} es este paraguas? / ¿De quién es este paraguas de aquí? / ¿Este paraguas de quién es? | Whose umbrella is this? / Whose is this umbrella? / Who does this umbrella belong to? | quien | qué, cuál | Literally: of whom is it?
whereto | ¿{Adónde} vas con esa bolsa? / ¿A dónde vas con esa bolsa? / ¿Adónde va con esa bolsa? / ¿A dónde va con esa bolsa? / ¿Dónde vas con esa bolsa? | Where are you going with that bag? | prepq | De dónde, Cuándo | 
why | ¿Por {qué} estudias español? / ¿Por qué estudia español? | Why do you study Spanish? / Why are you studying Spanish? / Why do you learn Spanish? / Why are you learning Spanish? | prepq | que, cuál |
who | ¿{Quiénes} son esas mujeres? | Who are those women? | quien | Quién, Cuál | More than one person: quiénes.`,
  items: {
    qT: te('One word in English, two in Spanish', ['Compare these questions. When does Spanish use *cuál*, although English says “what”?'], '¿Qué es un museo? = What is a museum?\n¿Cuál es tu nombre? = What is your name?\n¿Cuál es tu dirección? = What is your address?\n¿Qué libro lees? = What book are you reading?'),
    q1: ch(76, 'quecual', 'grammar', 'When does “¿Cuál es…?” fit?', 'When you pick one answer from many possible ones* / When you ask what a word means / Only when you ask about people', { fixed: true }),
    q2: gp(60, 'quecual', '¿{Cuál: Qué, Quién} es tu número? ¿{Qué: Cuál, Quién} es una farmacia?', { prompt: 'Complete both questions.' }),
    q3: ch(84, 'quecual', 'grammar', 'You want someone’s address. Which question is right?', '¿Cuál es su dirección?* / ¿Qué es su dirección? / ¿Quién es su dirección?', { lang: 'es' }),
    pT: te('No question ends in “with”', ['English: “Who do you live *with*?” Spanish: *¿Con quién vives?*', 'The same goes for *de*, *a*, *para* and *por*.'], '¿Con quién hablas? = Who are you talking to?\n¿De dónde eres? = Where are you from?\n¿Para qué es esto? = What is this for?\n¿Adónde vas? = Where are you going?'),
    p1: ch(84, 'prepq', 'grammar', '“Who are you studying with?”', '¿Con quién estudias?* / ¿Quién estudias con? / ¿Quién con estudias?', { lang: 'es', tag: 'word-order' }),
    p2: ti(81, 'prepq', 'Ask: Who is this for?', '¿Para quién es esto? / ¿Esto para quién es?', 'con qué'),
    p3: gp(66, 'prepq', '¿{De: Con, A} dónde eres? ¿{Con: De, En} quién trabajas?', { prompt: 'Which little word fits?', tag: 'preposition' }),
    p4: ch(106, 'prepq', 'reading', '“___” “Con mi hermana y su hijo.”', '¿Con quién vives?* / ¿De quién es? / ¿Adónde vas?', { lang: 'es' }),
    m1: mt(28, 'prepq', '¿quién?=who?; ¿adónde?=where to?; ¿por qué?=why?; ¿con quién?=with whom?; ¿de quién?=whose?; ¿para qué?=what for?', { prompt: 'Match the questions.' }),
    l1: ch(43, 'quien', 'listening', 'Listen to the question. Which is a good answer?', 'Es de mi padre.* / Es mi padre. / Con mi padre.', { lang: 'es', stim: hear('¿De quién es este carro?') }),
    l2: ch(43, 'prepq', 'listening', 'Listen again. Which answer fits this one?', 'Porque mi abuela es de Perú.* / Con mi abuela. / En Perú.', { lang: 'es', stim: hear('¿Por qué estudias español?') }),
    l3: ch(45, 'quecual', 'listening', 'What does the woman still need?', 'his email* / his name / his address', { stim: hear('¿Su nombre, por favor? Pablo Sol. ¿Y su dirección? Calle Luna, número diez. Muy bien. ¿Y cuál es su correo?') }),
    r1: ch(94, 'prepq', 'reading', 'Who does Sofía live with?', 'two friends* / her parents / nobody', { stim: read('Hola, soy Sofía. Soy de Bogotá, pero vivo en Madrid con dos amigas. Trabajo en un museo. Hablo español, inglés y un poco de francés. ¿Y tú? ¿De dónde eres y con quién vives?') }),
    r2: ch(96, 'prepq', 'reading', 'What is this text for?', 'to get to know someone* / to buy something / to give directions', { stim: read('Hola, soy Sofía. Vivo en Madrid con dos amigas. Hablo español, inglés y un poco de francés. ¿Y tú? ¿De dónde eres y con quién vives?') }),
    chat: dl(121, 'prepq', 'Get to know Sofía. This time you ask the questions.', 'You meet at a language exchange.', {
      a: { npc: { who: 'Sofía', es: 'Hola, soy Sofía. ¡Tú preguntas primero!', en: 'Hi, I’m Sofía. You ask first!' }, ask: { goal: 'Ask where she is from.', need: [['dónde'], ['eres', 'es', 'vienes', 'viene']], sample: '¿De dónde eres?', next: 'b' } },
      b: { npc: { who: 'Sofía', es: 'De Bogotá, pero vivo en Madrid.', en: 'From Bogotá, but I live in Madrid.' }, ask: { goal: 'Ask who she lives with.', need: [['quién', 'quiénes'], ['vives', 'vive']], sample: '¿Con quién vives?', next: 'c' } },
      c: { npc: { who: 'Sofía', es: 'Con dos amigas. ¿Otra pregunta?', en: 'With two friends. Another question?' }, ask: { goal: 'Ask what languages she speaks.', need: [['idiomas', 'idioma', 'lenguas', 'lengua', 'hablas', 'habla']], sample: '¿Qué idiomas hablas?', next: 'd' } },
      d: { npc: { who: 'Sofía', es: 'Hablo español e inglés. ¡Ahora yo! ¿Tienes tiempo?', en: 'I speak Spanish and English. Now me! Do you have time?' }, end: 'You kept a conversation going with questions.' } }),
    wri: wr(121, 'prepq', 'Write four questions for a new flatmate.', 14, ['One with “cuál”', 'One with “con quién” or “de dónde”', 'Question marks at both ends'], '¿Cuál es tu nombre? ¿De dónde eres? ¿Con quién vives ahora? ¿A qué hora te levantas?', { use: ['cuál', 'dónde'] }),
  },
  guide: [
    { h: 'Qué or cuál', table: [['Question', 'Use', 'Example'], ['¿Qué es…?', 'a definition', '¿Qué es una plaza?'], ['¿Cuál es…?', 'one out of many', '¿Cuál es tu correo?'], ['¿Qué + noun…?', 'which kind', '¿Qué música escuchas?']], p: ['In parts of Latin America you will also hear *¿Cuál libro?*'] },
    { h: 'Little words first', p: ['*¿Con quién…? ¿De dónde…? ¿Para qué…? ¿Adónde…?*'] },
    { h: 'Every question word has an accent', p: ['*qué, quién, cuál, cómo, cuándo, cuánto, dónde, por qué*.'], warn: 'Por qué asks. Porque answers.' },
    { h: 'Whose', p: ['Spanish has no single word for “whose”. Ask *¿De quién es?* and answer *Es de Ana.*'] },
  ],
  refs: [book('B', '62–78', 'Question words'), book('N', '495–503', 'Interrogatives and prepositions')],
  media: [
    vid('what', 'Qué or cuál, explained', 'PDTsLIt9_HM', 'Qué vs Cuál in Spanish: When to Use Each and Why', 'BaseLang', 237, 'a1', 'en', 'A clear rule for each word, with examples.', 'Ask someone for their phone number in Spanish.', ['Why is it “cuál es tu nombre”?']),
    vid('whose', 'All the question words', 'TXktm5hsX0Q', 'Spanish Question Words: qué, quién, cuál, dónde, cuándo, cómo (+ Quiz)', 'Spanish Grammar', 476, 'a1', 'en', 'Follow Ana through a first day in Madrid, with a quiz at the end.', 'Say five question words.', ['How many quiz questions did you get right?']),
  ],
  nodes: [
    { key: 'what', type: 'think', title: 'Qué or cuál?', goal: 'Find the difference', min: 6, ex: 'qT q1 +nombre,número,dirección,idioma number.gapPick whatis.gapPick languages.gapPick q3 q2 number.tilesEs' },
    { key: 'with', type: 'lesson', title: 'Who with?', goal: 'Put the little word first', min: 6, ex: 'pT +quién,con_quién,adónde,para_qué,por_qué with.gapPick p1 whereto.gapPick p2 from.gapPick p3 with.typeEs' },
    { key: 'whose', type: 'lesson', title: 'Whose umbrella?', goal: 'Ask who and whose', min: 6, ex: '+de_quién,pregunta,correo m1 whose.gapPick who.gapPick p4 whose.tilesEs whose.typeEs' },
    { key: 'profile', type: 'story', title: 'A message from Sofía', goal: 'Read a short profile', min: 6, ex: 'r1 r2 from.typeEn why.gapPick', story: 'Ana: ¿De quién es este paraguas? = Whose umbrella is this?\nPablo: No sé. ¿Es de Marta? = I don’t know. Is it Marta’s?\nMarta: No, el mío es rojo. = No, mine is red.\nAna: ¿Con quién hablas por teléfono, Luis? = Who are you talking to on the phone, Luis?\nLuis: Con Diego. Tiene una pregunta. = With Diego. He has a question.\nAna: ¿Cuál es la pregunta? = What is the question?\nLuis: “¿Dónde está mi paraguas?” = “Where is my umbrella?”' },
    { key: 'hear', type: 'listen', title: 'What was the question?', goal: 'Match questions and answers', min: 6, ex: 'l1 l2 l3 languages.hearTiles from.dict whereto.hearMc' },
    { key: 'talk', type: 'talk', title: 'You ask', goal: 'Lead a conversation', min: 7, ex: 'why.sayEs languages.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: questions', goal: 'Ask for all kinds of facts', min: 7, ex: 'q2 l1 number.typeEs with.typeEs from.typeEs p3 languages.gapPick whereto.typeEs who.hearTiles why.gapType whose.dict' },
  ],
};

export const a1u20: UnitSrc = {
  id: 'a120', section: 'a1', title: 'Hobbies', es: 'Tiempo libre', scenario: 'You compare free time with new friends.',
  goals: ['Say what you do in your free time', 'Say how often', 'Suggest doing something together'],
  concepts: `
playtwo | jugar and tocar | Jugar is for games and sports, with “a”: juego al fútbol. Tocar is for instruments: toco la guitarra. | boot, fromto | jugar / tocar
often | How often | Siempre, a menudo, a veces, casi nunca. “Una vez a la semana” means once a week. | days | a veces / otra vez
dosport | hacer for activities | Hago deporte, hago yoga. Hacer is regular except for yo: hago. | goyo | hago / hace`,
  words: `
jugar | to play (games, sports) | verb | | Juego al fútbol. = I play football. | | playtwo
tocar | to play (music) / to touch | verb | | Toco la guitarra. = I play the guitar. | | playtwo
hacer | to do / to make | verb | | ¿Qué haces hoy? = What are you doing today? | | dosport
deporte | sport | m | | Hago deporte los lunes. = I do sport on Mondays. | | dosport
guitarra | guitar | f | | La guitarra es vieja. = The guitar is old. | | playtwo
partido | match / game | m | | Hoy hay un partido. = There is a match today. | | playtwo
nadar | to swim | verb | | Nado en el mar. = I swim in the sea. | | dosport
correr | to run | verb | | Corro por la mañana. = I run in the morning. | | dosport
a veces | sometimes | adv | | A veces cocino. = Sometimes I cook. | | often
a menudo | often | adv | | Leo a menudo. = I often read. | | often | muchas veces / con frecuencia / frecuentemente
casi nunca | almost never | adv | | Casi nunca bailo. = I almost never dance. | | often
semana | week | f | | Una vez a la semana. = Once a week. | | often
tiempo libre | free time | m | | En mi tiempo libre leo. = I read in my free time. | | often`,
  sents: `
football | {Juego} al fútbol los sábados. / Los sábados juego al fútbol. / Juego fútbol los sábados. / Los sábados juego fútbol. | I play football on Saturdays. / I play soccer on Saturdays. / On Saturdays I play football. / On Saturdays I play soccer. | playtwo | Jugo, Toco | u becomes ue: juego.
guitar | Mi hermana {toca} la guitarra muy bien. / Mi hermana toca muy bien la guitarra. | My sister plays the guitar very well. / My sister plays guitar very well. | playtwo | juega, toco | Instruments take “tocar”.
sport | {Hago} deporte tres veces a la semana. / Hago deporte tres veces por semana. / Tres veces a la semana hago deporte. / Tres veces por semana hago deporte. | I do sport three times a week. / I do sports three times a week. / I play sports three times a week. / I exercise three times a week. / Three times a week I do sport. / I play sport three times a week. | dosport | Hace, Haco | 
sometimes | A {veces} nado en la playa. / Nado en la playa a veces. / A veces nado en el mar. / Nado a veces en la playa. | Sometimes I swim at the beach. / I sometimes swim at the beach. / I swim at the beach sometimes. / Sometimes I swim on the beach. | often | vez, semana | 
freetime | ¿Qué haces en tu tiempo {libre}? / ¿Qué hace en su tiempo libre? / ¿Qué te gusta hacer en tu tiempo libre? | What do you do in your free time? / What do you do in your spare time? | dosport | libro, gratis | “Gratis” means free of charge.
never | Casi {nunca} veo películas en casa. / En casa casi nunca veo películas. / Casi nunca veo películas en mi casa. / Casi nunca miro películas en casa. | I almost never watch films at home. / I almost never watch movies at home. / I hardly ever watch films at home. / I hardly ever watch movies at home. / I almost never see films at home. / I rarely watch films at home. / I rarely watch movies at home. / I almost never see movies at home. | often | siempre, veces | 
together | ¿{Jugamos} al tenis el domingo? / ¿Jugamos tenis el domingo? / ¿El domingo jugamos al tenis? / ¿Quieres jugar al tenis el domingo? / ¿Jugamos el domingo al tenis? / ¿Quieres jugar tenis el domingo? / ¿Vamos a jugar al tenis el domingo? | Shall we play tennis on Sunday? / Should we play tennis on Sunday? / Do you want to play tennis on Sunday? / Are we playing tennis on Sunday? / Let's play tennis on Sunday. | playtwo | Juegamos, Tocamos | Nosotros keeps the “u”.
match | Mi padre {ve} el partido con sus amigos. / Mi padre mira el partido con sus amigos. / Mi papá ve el partido con sus amigos. | My father watches the match with his friends. / My father watches the game with his friends. / My dad watches the match with his friends. / My father is watching the match with his friends. / My father is watching the game with his friends. / My dad watches the game with his friends. / My dad is watching the match with his friends. / My dad is watching the game with his friends. | dosport | va, veo | 
run | Me gusta {correr} cerca del río. | I like running near the river. / I like to run near the river. / I like to run by the river. / I like running by the river. | dosport | corro, corre | After “me gusta”, the basic form.`,
  items: {
    pT: te('Two verbs for “play”', ['Play a game or a sport: *jugar a*. Play an instrument: *tocar*.', '*Jugar* is the only verb that changes *u* to *ue*.'], 'Juego al tenis. = I play tennis.\nToco la guitarra. = I play the guitar.\nJugamos en el jardín. = We play in the garden.', [['Person', 'jugar', 'tocar'], ['yo', 'juego', 'toco'], ['tú', 'juegas', 'tocas'], ['él, ella, usted', 'juega', 'toca'], ['nosotros', 'jugamos', 'tocamos'], ['ellos, ustedes', 'juegan', 'tocan']]),
    p1: gp(60, 'playtwo', 'Diego {juega: toca, juego} al tenis y {toca: juega, toco} la guitarra.', { prompt: 'Which “play” is it? Complete both gaps.' }),
    p2: ty(71, 'playtwo', 'grammar', 'jugar → ellos', 'juegan', { strict: true, tag: 'verb-person' }),
    p3: ch(84, 'playtwo', 'grammar', 'Which sentence is right?', 'Los niños juegan en la calle.* / Los niños tocan en la calle al fútbol. / Los niños jugan en la calle.', { lang: 'es' }),
    oT: te('From always to almost never', ['Put these words before the verb. *A veces* and *a menudo* can also close the sentence.'], 'Siempre cocino. = I always cook.\nCocino a menudo. = I often cook.\nA veces cocino. = Sometimes I cook.\nCasi nunca cocino. = I almost never cook.'),
    o1: ch(83, 'often', 'vocab', 'Which list goes from most often to least often?', 'siempre, a menudo, a veces, casi nunca* / a veces, siempre, casi nunca, a menudo / casi nunca, a veces, siempre, a menudo', { lang: 'es' }),
    o2: ch(99, 'often', 'reading', '“Corro dos veces a la semana.” How often?', 'twice a week* / every two weeks / on the second day of the week', { why: 'Vez, veces: time, times.' }),
    o3: ty(88, 'often', 'grammar', 'Complete with a number and one word: once a week = ___ a la semana', 'una vez', { strict: true }),
    m1: mt(22, 'dosport', 'nadar=to swim; correr=to run; jugar=to play a game; tocar=to play music; partido=match; semana=week', { prompt: 'Match the pairs.' }),
    l1: ch(39, 'often', 'listening', 'How often does Marta run?', 'three times a week* / every day / once a week', { stim: hear('Me gusta mucho el deporte. Corro los lunes, los miércoles y los viernes. Los domingos descanso.') }),
    l2: ch(45, 'playtwo', 'listening', 'What do they decide to do?', 'watch the match* / play football / go swimming', { stim: hear('¿Jugamos al fútbol esta tarde? No puedo, me duele el pie. ¿Vamos a nadar? No, hace frío. Entonces, ¿vemos el partido en mi casa? ¡Sí, buena idea!') }),
    r1: ch(97, 'often', 'reading', 'What does Luis do least often?', 'dancing* / playing the guitar / reading', { stim: read('En mi tiempo libre hago muchas cosas. Toco la guitarra todos los días. Leo a menudo, antes de dormir. A veces nado con mi hijo. ¿Y bailar? Casi nunca. ¡Bailo muy mal! Luis') }),
    r2: ch(98, 'dosport', 'reading', 'Who would you invite to a concert?', 'Emma* / Pablo / Carmen', { stim: read('Pablo hace deporte y ve todos los partidos. Emma toca la guitarra y escucha música todo el día. Carmen lee y nada en el mar.') }),
    chat: dl(112, 'often', 'Talk about free time and make a plan. Answer in your own words.', 'Pablo sits next to you at a café.', {
      a: { npc: { who: 'Pablo', es: '¿Qué haces en tu tiempo libre?', en: 'What do you do in your free time?' }, ask: { goal: 'Name something you do.', need: [['juego', 'toco', 'hago', 'leo', 'nado', 'corro', 'bailo', 'cocino', 'camino', 'viajo', 'escucho', 'veo', 'miro', 'escribo', 'salgo', 'gusta', 'gustan', 'estudio', 'duermo', 'descanso', 'voy', 'practico', 'monto', 'canto', 'pinto', 'dibujo', 'paseo', 'tengo', 'aprendo', 'como']], sample: 'Toco la guitarra y leo.', next: 'b' } },
      b: { npc: { who: 'Pablo', es: '¡Qué bien! ¿Con qué frecuencia?', en: 'Great! How often?' }, ask: { goal: 'Say how often.', need: [['siempre', 'menudo', 'veces', 'vez', 'días', 'semana', 'mes', 'nunca', 'sábados', 'domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'frecuencia', 'mucho', 'poco', 'día', 'diario', 'mañana', 'mañanas', 'tarde', 'tardes', 'noche', 'noches', 'sábado', 'domingo']], sample: 'Dos veces a la semana.', next: 'c' } },
      c: { npc: { who: 'Pablo', es: 'Yo juego al tenis. ¿Jugamos el sábado?', en: 'I play tennis. Shall we play on Saturday?' }, ask: { goal: 'Accept, or say no and give a reason.', need: [['sí', 'claro', 'puedo', 'vale', 'bueno', 'siento', 'idea', 'no', 'bien', 'perfecto', 'acuerdo', 'genial', 'vamos', 'gustaría', 'quiero']], sample: 'Sí, claro. ¿A qué hora?', next: 'd' } },
      d: { npc: { who: 'Pablo', es: '¡Muy bien! Hasta pronto.', en: 'Very good! See you soon.' }, end: 'You talked about hobbies in your own words.' } }),
    wri: wr(118, 'often', 'Write about your free time: what you do, how often, and with whom.', 20, ['Two hobbies', 'Two words for how often', '“Con” + a person'], 'En mi tiempo libre juego al tenis con mi hermano dos veces a la semana. A menudo cocino y a veces toco la guitarra. Casi nunca veo películas.', { use: ['tiempo libre', 'veces'] }),
  },
  guide: [
    { h: 'Jugar or tocar', p: ['*Jugar al fútbol, al tenis, a las cartas.* In much of Latin America people drop “al”: *jugar fútbol*.', '*Tocar la guitarra, el piano.*'] },
    { h: 'Hacer', table: [['Person', 'hacer'], ['yo', 'hago'], ['tú', 'haces'], ['él, ella, usted', 'hace'], ['nosotros', 'hacemos'], ['ellos, ustedes', 'hacen']], p: ['*Hacer deporte* (do sport), *hacer yoga*, *hacer la cama* (make the bed).'] },
    { h: 'How often', table: [['Spanish', 'English'], ['siempre', 'always'], ['a menudo', 'often'], ['a veces', 'sometimes'], ['casi nunca', 'almost never'], ['una vez a la semana', 'once a week'], ['dos veces al mes', 'twice a month']], p: ['To ask: *¿Con qué frecuencia…?*'] },
    { h: 'Suggesting', p: ['A question with *nosotros* is an invitation: *¿Jugamos?* (Shall we play?)'], warn: 'Libre means free as in available. Gratis means it costs nothing.' },
  ],
  refs: [book('B', '117–131', 'Jugar and other stem-changing verbs'), book('N', '440–450', 'Adverbs of frequency')],
  media: [
    vid('do', 'What do you do in your free time?', 'qXjMDCKS8d0', '¿Qué haces en tu tiempo libre? - Talking about free time - Coffee Break Spanish To Go Episode 1.09', 'Coffee Break Languages', 313, 'a1', 'es', 'People in the street answer, then each answer is explained.', 'Answer the question yourself: ¿Qué haces en tu tiempo libre?', ['Name two activities you heard.']),
  ],
  nodes: [
    { key: 'play', type: 'lesson', title: 'Two kinds of play', goal: 'Choose jugar or tocar', min: 6, ex: 'pT +jugar,tocar,guitarra,partido football.gapPick guitar.gapPick p1 p3 p2 football.tilesEs guitar.typeEs' },
    { key: 'often', type: 'lesson', title: 'How often?', goal: 'Say how often you do things', min: 6, ex: 'oT +a_veces,a_menudo,casi_nunca,semana,nadar o1 o2 sometimes.gapPick never.gapPick o3 sometimes.typeEs' },
    { key: 'do', type: 'lesson', title: 'What do you do?', goal: 'Talk about activities', min: 6, ex: '+hacer,deporte,correr,tiempo_libre m1 sport.gapPick freetime.gapPick run.gapPick match.gapPick freetime.tilesEs sport.typeEs' },
    { key: 'luis', type: 'story', title: 'Luis dances', goal: 'Read about someone’s free time', min: 6, ex: 'r1 r2 match.typeEn never.typeEn', story: 'Emma: Luis, ¿qué haces en tu tiempo libre? = Luis, what do you do in your free time?\nLuis: Toco la guitarra y leo. = I play the guitar and I read.\nEmma: ¿Y bailas? = And do you dance?\nLuis: Casi nunca. Bailo muy mal. = Almost never. I dance very badly.\nEmma: Yo bailo los viernes. Necesitamos un hombre. = I dance on Fridays. We need a man.\nLuis: ¿Para bailar? = To dance?\nEmma: No. ¡Para tocar la guitarra! = No. To play the guitar!' },
    { key: 'hear', type: 'listen', title: 'Any plans?', goal: 'Understand habits and suggestions', min: 6, ex: 'l1 l2 football.hearTiles sometimes.dict guitar.hearPick' },
    { key: 'talk', type: 'talk', title: 'Fun on Saturday', goal: 'Compare hobbies and make a plan', min: 7, ex: 'freetime.sayEs together.gapPick together.typeEs chat wri' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: free time', goal: 'Talk about hobbies and how often', min: 7, ex: 'p1 l1 football.typeEs guitar.gapPick sport.typeEs freetime.typeEs run.typeEs together.hearTiles sometimes.gapType never.typeEs' },
  ],
};
