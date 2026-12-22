import { book, ch, dl, es, en, gp, hear, LT, mt, pic, read, sp, talk, te, ti, tp, ty, vid, wr, type UnitSrc } from '../dsl';

export const f1: UnitSrc = {
  id: 'f1', section: 'foundation', title: 'Say hello', es: 'Saludos', scenario: 'You meet someone new and exchange names.',
  goals: ['Greet people at any time of day', 'Say your name and ask someone else’s', 'Thank someone and say goodbye'],
  concepts: `
greet | Greetings and goodbyes | Words that open and close a conversation. They change with the time of day. | | buenas noches greets and says goodbye
name | Saying your name | “Me llamo Ana” is literally “I call myself Ana”. | greet | me llamo / te llamas
courtesy | Please and thank you | Small phrases that make any request polite. | greet`,
  words: `
hola | hello / hi | intj | | Hola, Ana. = Hi, Ana. | | greet
buenos días | good morning | phrase | sol | Buenos días, Luis. = Good morning, Luis. | note: Used until about midday. | greet
buenas tardes | good afternoon | phrase | | Buenas tardes, señora. = Good afternoon, ma’am. | note: Used from midday until dark. | greet
buenas noches | good evening / good night | phrase | luna | Buenas noches, Marta. = Good evening, Marta. | note: Works as a greeting and as a goodbye. | greet
adiós | goodbye | intj | | Adiós, Diego. = Goodbye, Diego. | | greet
hasta luego | see you later | phrase | | Hasta luego, Carmen. = See you later, Carmen. | | greet
gracias | thank you / thanks | intj | | Muchas gracias. = Thank you very much. | | courtesy
por favor | please | phrase | | Un café, por favor. = A coffee, please. | | courtesy
mucho gusto | nice to meet you | phrase | | Mucho gusto, Ana. = Nice to meet you, Ana. | | name`,
  sents: `
ana | Hola, me {llamo} Ana. / Hola, soy Ana. / Hola, mi nombre es Ana. | Hi, my name is Ana. / Hello, my name is Ana. / Hi, I am Ana. / Hello, I am Ana. | name | llamas, gusto | With “I”, the verb ends in -o: me llamo.
ask | ¿Cómo te {llamas}? / ¿Cómo se llama? / ¿Cómo se llama usted? / ¿Cuál es tu nombre? / ¿Cuál es su nombre? | What is your name? / What are you called? | name | llamo, gracias | Speaking to one person informally: te llamas.
luis | Me llamo Luis. {Mucho} gusto. / Soy Luis. Mucho gusto. / Mi nombre es Luis. Mucho gusto. | My name is Luis. Nice to meet you. / I am Luis. Nice to meet you. | name | Muchas, Buenos | “Gusto” is masculine, so it takes “mucho”.
dias | {Buenos} días, señora. | Good morning, ma'am. / Good morning, madam. | greet | Buenas, Mucho | “Día” is masculine even though it ends in -a, so: buenos días.
tardes | {Buenas} tardes, Marta. | Good afternoon, Marta. | greet | Buenos, Hasta | “Tarde” is feminine: buenas tardes.
bye | Adiós, Ana. {Hasta} luego. | Goodbye, Ana. See you later. / Bye, Ana. See you later. | greet | Buenas, Mucho |
thanks | Muchas {gracias}, Diego. | Thank you very much, Diego. / Many thanks, Diego. / Thanks a lot, Diego. / Thank you so much, Diego. | courtesy | luego, tardes | 
diego | Buenas noches, me llamo {Diego}. / Buenas noches, soy Diego. / Buenas noches, mi nombre es Diego. | Good evening, my name is Diego. / Good evening, I am Diego. | name | luego, gracias | `,
  items: {
    intro: te('Three little words do a lot', ['Spanish greetings follow the clock. *Hola* works all day.', 'To say your name, use *me llamo*. Word for word it means “I call myself”. To ask, switch the ending: *te llamas*.'], 'Ana: Hola, me llamo Ana. = Hi, my name is Ana.\nLuis: Mucho gusto, Ana. = Nice to meet you, Ana.'),
    endings: te('Look at the endings', ['The last letter tells you who the sentence is about. **-o** points to *I*. **-as** points to *you*.', 'That is why Spanish rarely needs a separate word for “I” or “you”.'], 'Me llamo Ana. = My name is Ana.\n¿Cómo te llamas? = What is your name?', [['Who', 'Ending', 'Example'], ['I', '-o', 'me llamo'], ['you', '-as', 'te llamas']]),
    pairs: mt(22, 'greet', 'hola=hello; gracias=thank you; adiós=goodbye; por favor=please; buenos días=good morning'),
    heard: mt(23, 'greet', 'buenas tardes=buenas tardes; buenas noches=buenas noches; hasta luego=hasta luego; mucho gusto=mucho gusto', { audio: true, prompt: 'Match each recording with the words.' }),
    time: ch(108, 'greet', 'reading', 'It is 9 a.m. You walk into a small shop. What do you say?', 'Buenos días.* / Buenas noches. # That is for the evening. / Hasta luego. # That says goodbye.', { lang: 'es' }),
    reply: ch(105, 'name', 'reading', 'Choose the best reply.', 'Me llamo Pablo.* / Por favor. / Buenas noches.', { stim: es('¿Cómo te llamas?'), lang: 'es' }),
    replyHear: ch(43, 'name', 'listening', 'Listen and choose a natural reply.', 'Mucho gusto.* / Por favor. / ¿Cómo te llamas, Sofía? # She has just told you her name.', { stim: hear('Hola, me llamo Sofía.'), lang: 'es' }),
    think: ty(83, 'name', 'grammar', '“Me llamo” means “my name is”. Build “your name is”, speaking to a friend.', 'Te llamas / Tú te llamas', { hint: 'Both words change: me → te, and -o → -as.', strict: true, tag: 'verb-person' }),
    dlg: gp(68, 'name', 'Ana: Hola. ¿Cómo te {llamas: llamo, gracias}? — Luis: Me {llamo: llamas, luego} Luis. — Ana: Mucho {gusto: favor, días}.', { prompt: 'Complete the conversation.' }),
    meet: dl(109, 'name', 'Meet Carmen.', 'You are at a friend’s party. Carmen comes over.', {
      a: { npc: { who: 'Carmen', es: 'Hola, buenas noches.', en: 'Hi, good evening.' }, options: [{ es: 'Buenas noches.', next: 'b', ok: true }, { es: 'Adiós.', next: 'a2', fb: '“Adiós” ends a conversation. Greet her first.' }] },
      a2: { npc: { who: 'Carmen', es: '¿Adiós? ¡No, no! Hola.', en: 'Goodbye? No, no! Hi.' }, options: [{ es: 'Hola, buenas noches.', next: 'b', ok: true }, { es: 'Hasta luego.', next: 'a2', fb: 'That also says goodbye.' }] },
      b: { npc: { who: 'Carmen', es: 'Me llamo Carmen. ¿Cómo te llamas?', en: 'My name is Carmen. What’s your name?' }, ask: { goal: 'Tell her your name.', need: [['me llamo', 'soy', 'mi nombre es']], sample: 'Me llamo Alex.', next: 'c' } },
      c: { npc: { who: 'Carmen', es: 'Mucho gusto.', en: 'Nice to meet you.' }, options: [{ es: 'Mucho gusto, Carmen.', next: 'd', ok: true }, { es: 'Por favor, Carmen.', next: 'c', fb: '“Por favor” means “please”.' }] },
      d: { npc: { who: 'Carmen', es: '¡Hasta luego!', en: 'See you later!' }, end: 'You greeted someone, gave your name and said it was nice to meet them.' } }),
    selfIntro: wr(117, 'name', 'Introduce yourself in two short sentences.', 4, ['I greeted the person', 'I said my name with “me llamo” or “soy”', 'I said it was nice to meet them'], 'Hola, me llamo Alex. Mucho gusto.', { use: ['hola', 'me llamo', 'mucho gusto'] }),
    sayName: sp(54, 'name', 'Say hello and give your name.', 'Hola, me llamo Alex.', { open: true, cues: ['Hola…', 'me llamo…'] }),
    ck1: ch(40, 'greet', 'listening', 'Listen to the conversation. What time of day is it?', 'Morning / Midday / Evening or night*', { stim: talk('Pablo: Buenas noches, me llamo Pablo.\nMarta: Hola, Pablo. Me llamo Marta.', true), fixed: true }),
    ck2: ch(104, 'name', 'reading', 'What does Marta want to know?', 'His name* / The time / Where he is', { stim: talk('Marta: Buenas tardes. ¿Cómo te llamas?\nPablo: Pablo. Mucho gusto.') }),
  },
  guide: [
    { h: 'What you can do with this', p: ['You can open a conversation, swap names and leave politely. These phrases work in every Spanish-speaking country.'] },
    { h: 'Greetings follow the clock', p: ['*Buenos días* covers the morning, *buenas tardes* the afternoon, and *buenas noches* the evening and night. Unlike English “good night”, *buenas noches* can also start a conversation.'], examples: [{ es: 'Buenas noches, señora.', en: 'Good evening, ma’am.' }, { es: 'Adiós, buenas noches.', en: 'Goodbye, good night.' }] },
    { h: 'Why buenos but buenas?', p: ['*Día* is masculine, so it takes *buenos*. *Tarde* and *noche* are feminine, so they take *buenas*. You will meet this pattern properly in unit 4.'] },
    { h: 'Saying your name', p: ['*Me llamo Ana* literally says “I call myself Ana”. *Soy Ana* (“I am Ana”) is just as natural.'], table: [['Who', 'Spanish', 'English'], ['I', 'me llamo', 'my name is'], ['you (friendly)', 'te llamas', 'your name is'], ['he / she / you (polite)', 'se llama', 'his / her / your name is']], warn: 'Avoid “me llamo es Ana”. The verb is already in “llamo”.' },
  ],
  refs: [book('B', '27–28', 'Greetings and salutations')],
  media: [
    vid('learn', 'Hello, what’s your name?', 'ZI5fW7kj5es', 'Basic Spanish Conversation: Greetings and Introductions', 'FluencyProf', 218, 'foundation', 'en', 'A short dialogue with ¿Cómo te llamas? and Me llamo, first with English and then without.', 'Say hello and give your name aloud.', ['Answer the video’s question: ¿Cómo te llamas?']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'First words', goal: 'Greet someone and say your name', min: 5, ex: 'intro +hola,buenos_días,gracias,adiós pairs w:hola.mean ana.mcEn ana.build w:gracias.sel dias.tilesEn ana.gapPick' },
    { key: 'think', type: 'think', title: 'One letter, two people', goal: 'See how the verb ending shows who you mean', min: 5, ex: 'endings ask.mcEn think ask.gapPick luis.partial reply ask.build ana.assist' },
    { key: 'day', type: 'lesson', title: 'Morning to night', goal: 'Pick the greeting that fits the time', min: 6, ex: '+buenas_tardes,buenas_noches,hasta_luego,mucho_gusto,por_favor heard time tardes.gapPick w:buenas_noches.card dias.gapBank bye.tilesEs thanks.typeEs luis.chunks' },
    { key: 'ears', type: 'listen', title: 'Catch the name', goal: 'Understand a short introduction by ear', min: 5, ex: 'ana.hearMc diego.hearTiles replyHear luis.heard ask.hearGap tardes.repeat bye.dict' },
    { key: 'talk', type: 'talk', title: 'At a party', goal: 'Hold your first conversation', min: 6, ex: 'dlg ask.sayPhrase meet sayName selfIntro' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: hello', goal: 'Introduce yourself without help', min: 6, ex: 'ck1 diego.typeEn ck2 ask.typeEs dias.gapType luis.hearTiles thanks.distract w:por_favor.one' },
  ],
};

export const f2: UnitSrc = {
  id: 'f2', section: 'foundation', title: 'Sounds you can trust', es: 'Los sonidos', scenario: 'You read a Spanish word you have never seen and say it right the first time.',
  goals: ['Say the five vowels cleanly', 'Read h, ñ, j, ll, rr and c/z correctly', 'Use accent marks to find the stressed syllable'],
  concepts: `
vowels | Five steady vowels | Each vowel has one short sound that never slides into another. | |
letters | Letters that surprise you | h is silent, j is a breathy h, ñ is “ny”, ll sounds like y, and b and v are the same. | vowels | n / ñ; r / rr
stress | Where the beat falls | Words ending in a vowel, n or s stress the second-to-last syllable. Others stress the last. An accent mark overrides both. | vowels | papa / papá`,
  words: `
casa | house | f | casa | La casa es grande. = The house is big. | | vowels
mesa | table | f | mesa | La mesa es blanca. = The table is white. | | vowels
perro | dog | m | perro | El perro es grande. = The dog is big. | note: rr is a trill. Practise it, but a light r is still understood. | letters
gato | cat | m | gato | El gato es negro. = The cat is black. | | vowels
niño | boy / child | m | nino | El niño se llama Luis. = The boy is called Luis. | | letters
queso | cheese | m | queso | El queso es de Perú. = The cheese is from Peru. | note: qu sounds like k. The u is silent. | letters
y | and | conj | | El niño y el perro. = The boy and the dog. | | letters
de | of / from | prep | | La casa de Ana. = Ana’s house. | | vowels
jugo | juice | m | jugo | Un jugo, por favor. = A juice, please. | note: In Spain people say “zumo”. | letters | zumo
llave | key | f | llave | La llave, por favor. = The key, please. | | letters
hotel | hotel | m | hotel | El hotel es grande. = The hotel is big. | note: The h is silent: “otel”. | letters
teléfono | telephone / phone | m | telefono | El teléfono, por favor. = The telephone, please. | | stress`,
  sents: `
house | La {casa} de Ana. | Ana's house. / The house of Ana. | vowels | cama, cosa | Spanish has no ’s. It says “the house of Ana”.
dog | El {perro} de Luis. | Luis's dog. / Luis' dog. / The dog of Luis. | letters | pero, gato | Between vowels, rr is a long trill. “Pero” with one r means “but”.
boy | El {niño} y el perro. | The boy and the dog. / The child and the dog. | letters | nido, jugo |
juice | Un {jugo}, por favor. / Un zumo, por favor. | A juice, please. / One juice, please. | letters | hugo, llave | 
key | La {llave} del hotel. | The hotel key. / The key to the hotel. / The key of the hotel. / The hotel's key. | letters | mesa, lave | de + el always joins into “del”.
cheese | El {queso} y la mesa. | The cheese and the table. | letters | beso, casa |`,
  items: {
    vow: te('Five vowels, five sounds', ['Say them short and clean: **a** as in *father*, **e** as in *met*, **i** as in *see*, **o** as in *more* without the glide, **u** as in *moon*.', 'English vowels slide (“no-oo”). Spanish ones stop.'], 'mesa = table\ncasa = house\ngato = cat', [['Letter', 'Sounds like', 'Word'], ['a', 'ah', 'casa'], ['e', 'eh', 'mesa'], ['i', 'ee', 'niño'], ['o', 'oh', 'gato'], ['u', 'oo', 'jugo']]),
    odd: te('Letters that do something new', ['**h** is silent. **j** is a strong h from the back of the mouth. **ñ** is the “ny” in *canyon*.', '**ll** usually sounds like the y in *yes*. **qu** is a k. **b** and **v** share one sound.', 'In most of Spain, **z** and soft **c** sound like “th”. In Latin America they sound like s. Both are correct.'], 'hotel = hotel\nniño = boy\nllave = key\nqueso = cheese'),
    beat: te('Find the beat', ['Ends in a **vowel, n or s**? Stress the second-to-last part: *CA-sa*, *ME-sa*.', 'Ends in **any other consonant**? Stress the last part: *ho-TEL*.', 'See an **accent mark**? Ignore both rules and stress that vowel: *te-LÉ-fo-no*.'], 'casa = house\nhotel = hotel\nteléfono = telephone'),
    snd: mt(26, 'letters', 'h=silent; j=strong h; ñ=“ny” as in canyon; ll=y as in yes; qu=k', { prompt: 'Match each letter with its sound.' }),
    chr: mt(27, 'letters', 'ñ=the “ny” sound in the middle of niño; ¿=opens a question; ¡=opens an exclamation; á=marks the stressed vowel', { prompt: 'Match each character with what it tells you.' }),
    mp1: ch(38, 'letters', 'listening', 'Which word do you hear?', 'perro* / pero', { stim: hear('perro'), why: '“Perro” (dog) has the long trill. “Pero” means “but”.', tag: 'listening', lang: 'es' }),
    mp2: ch(38, 'letters', 'listening', 'Which word do you hear?', 'caro* / carro', { stim: hear('caro'), why: '“Caro” (expensive) has one light tap. “Carro” (car) is trilled.', tag: 'listening', lang: 'es' }),
    disc: ch(37, 'vowels', 'listening', 'Which vowel ends this word?', 'a* / e / o', { stim: hear('mesa'), tag: 'listening', fixed: true }),
    syl: ch(44, 'stress', 'listening', 'Which part of the word is strongest?', 'te / LÉ* / fo / no', { stim: hear('teléfono'), tag: 'listening', fixed: true, why: 'The accent mark shows you: te-LÉ-fo-no.' }),
    syl2: ch(44, 'stress', 'reading', 'Where is the stress in “hotel”?', 'ho-TEL* / HO-tel', { stim: es('hotel'), why: 'It ends in l, which is not a vowel, n or s, so the last syllable is strong.' }),
    nn: ch(37, 'letters', 'listening', 'Which sound do you hear in the middle of the word?', 'n / ñ*', { stim: hear('niño'), tag: 'listening', fixed: true }),
    alpha: sp(57, 'vowels', 'Say the five vowels, short and clean.', 'a e i o u', { stim: es('a, e, i, o, u'), diff: 1 }),
    rr: sp(56, 'letters', 'Say both words. Make the second one roll.', 'pero perro', { stim: es('pero… perro'), hint: 'For rr, let the tip of your tongue flutter behind your teeth.' }),
    acc: ty(115, 'stress', 'writing', 'Listen and spell the word. It needs an accent mark.', 'teléfono', { stim: hear('teléfono'), strict: true, tag: 'accent' }),
    hw: ch(84, 'letters', 'reading', 'Which spelling is right?', 'niño* / ninio / nino', { stim: hear('niño'), lang: 'es' }),
    cnew: ch(37, 'letters', 'reading', 'You have never seen the word “jirafa”. How does it start?', 'With a strong h: “hee-RA-fa”* / Like English j: “jee-RA-fa” / Like y: “yee-RA-fa”', { why: 'j is always the strong h sound.' }),
    cstress: ch(44, 'stress', 'reading', 'Read this new word: “ventana” (window). Which part is strong?', 'ven / ta* / na', { fixed: true, why: 'It ends in a vowel, so stress the second-to-last syllable: ven-TA-na.' }),
  },
  guide: [
    { h: 'Spanish spelling keeps its promises', p: ['Once you know the sounds, you can read any word aloud correctly. English cannot promise that.'] },
    { h: 'The vowels', table: [['Letter', 'Sound', 'Word'], ['a', 'ah', 'casa'], ['e', 'eh', 'mesa'], ['i', 'ee', 'niño'], ['o', 'oh', 'gato'], ['u', 'oo', 'jugo']] },
    { h: 'Consonants to watch', table: [['Spelling', 'Sound', 'Word'], ['h', 'silent', 'hotel'], ['j, ge, gi', 'strong h', 'jugo'], ['ñ', 'ny', 'niño'], ['ll, y', 'y (or “sh/zh” in much of Argentina)', 'llave'], ['qu', 'k', 'queso'], ['b, v', 'the same soft b', 'vino'], ['z, ce, ci', 's in Latin America, th in most of Spain', 'cerveza'], ['rr, r at the start', 'trill', 'perro']] },
    { h: 'Stress and accent marks', p: ['Words ending in a vowel, n or s stress the second-to-last syllable. Other words stress the last. A written accent shows an exception.', 'Sometimes the accent only separates two words that sound alike: *si* (if) and *sí* (yes), *tu* (your) and *tú* (you).'], examples: [{ es: 'casa, joven, lunes', en: 'house, young, Monday' }, { es: 'hotel, ciudad', en: 'hotel, city' }, { es: 'café, teléfono', en: 'coffee, telephone' }] },
  ],
  refs: [book('B', '18–28', 'Pronunciation, stress, accents and the alphabet')],
  media: [
    vid('learn', 'The five vowels, seen and heard', 'orOW9eRQfpE', 'Learn how to say the vowels in Spanish - A E I O U', 'Butterfly Spanish', 375, 'foundation', 'en', 'A playful way to remember that Spanish has five vowels and only five sounds.', 'Say a, e, i, o, u aloud and notice where your voice slides.', ['Which vowel was hardest to keep short?', 'Say casa, mesa, niño, gato and jugo again.']),
    vid('odd', 'Every letter and its sound', 'hsLYD1Jyf3A', 'Learn how to say the letters and sounds in Spanish', 'Butterfly Spanish', 715, 'foundation', 'en', 'A teacher goes through the alphabet with a word for each letter, including h, ñ and q.', 'Read these aloud: hola, niño, queso.', ['Which letter makes no sound at all?']),
  ],
  nodes: [
    { key: 'learn', type: 'sounds', title: 'The five vowels', goal: 'Say each vowel short and steady', min: 5, ex: 'vow +casa,mesa,gato,de alpha w:casa.pic disc w:mesa.say w:gato.picWord house.mcEn house.build' },
    { key: 'odd', type: 'sounds', title: 'Tricky letters', goal: 'Read h, j, ñ, ll and qu', min: 7, ex: 'odd +niño,queso,jugo,llave,hotel snd w:queso.pic nn w:llave.picWord hw juice.tilesEs key.gapPick w:jugo.sayPic' },
    { key: 'roll', type: 'sounds', title: 'One r or two?', goal: 'Hear the difference between pero and perro', min: 5, ex: '+perro,y mp1 mp2 rr dog.gapPick dog.hearTiles w:perro.label boy.read chr' },
    { key: 'beat', type: 'think', title: 'Find the beat', goal: 'Work out where to put the stress', min: 5, ex: 'beat +teléfono syl syl2 acc w:teléfono.card cheese.mcEn cstress' },
    { key: 'ears', type: 'listen', title: 'Listen and spell', goal: 'Write what you hear', min: 5, ex: 'w:casa.spell boy.hearMc key.hearGap cheese.hearTiles w:niño.spell juice.dict house.rebuild' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: sounds', goal: 'Read and spell new words', min: 6, ex: 'cnew mp1 w:queso.label key.typeEs w:perro.spell boy.typeEn dog.typeEs cheese.hearTiles w:llave.one' },
  ],
};

export const f3: UnitSrc = {
  id: 'f3', section: 'foundation', title: 'Words you already know', es: 'Palabras conocidas', scenario: 'You build real opinions out of words you can already guess.',
  goals: ['Turn English words into Spanish ones', 'Say what something is and is not', 'Say what you want'],
  concepts: `
cognates | Shared words | English and Spanish share thousands of Latin words. Patterns turn one into the other. | vowels | embarazada; actual; éxito
is | es and no es | “Es” covers “is”, “it is”, “he is” and “she is”. Put “no” before it to make it negative. | cognates |
want | quiero | “Quiero” means “I want”. Put a thing after it, or a verb ending in -r. | is | te quiero`,
  words: `
importante | important | adj | | Es muy importante. = It is very important. | | cognates
normal | normal | adj | | No es normal. = It is not normal. | | cognates
posible | possible | adj | | Es posible. = It is possible. | | cognates
diferente | different | adj | | Es diferente. = It is different. | | cognates
la situación | the situation | f | | La situación es difícil. = The situation is difficult. | | cognates
información | information | f | | Quiero información, por favor. = I want information, please. | | cognates
pero | but | conj | | Es posible, pero no es normal. = It is possible, but it is not normal. | | is
muy | very | adv | | Es muy diferente. = It is very different. | | is
visitar | to visit | verb | | Quiero visitar Perú. = I want to visit Peru. | | want
comer | to eat | verb | | Quiero comer. = I want to eat. | | want`.replace('la situación | the situation', 'situación | situation'),
  sents: `
imp | Es muy {importante}. | It is very important. / It's very important. / He is very important. / She is very important. | is | importancia, normal | 
notn | No {es} normal. | It is not normal. / It isn't normal. / It's not normal. / He is not normal. / She is not normal. | is | soy, muy | “No” goes straight before the verb. Nothing else is needed.
poss | Es posible, {pero} no es normal. | It is possible, but it is not normal. / It's possible, but it's not normal. / It is possible but it isn't normal. | is | perro, por | “Pero” (but) has one r. “Perro” is a dog.
sit | La situación {es} diferente. | The situation is different. | is | soy, no |
wantinfo | {Quiero} información, por favor. | I want information, please. / I want some information, please. | want | Quiere, Muy | 
visit | Quiero {visitar} Perú. | I want to visit Peru. | want | visito, visita | After “quiero”, the second verb keeps its -r form.
eat | No quiero {comer}. | I do not want to eat. / I don't want to eat. | want | como, comes | The -r form already means “to eat”, so no extra word is needed.
legal | ¿Es legal? | Is it legal? | is | | A question keeps the same words. Your voice goes up at the end.`,
  items: {
    lat: te('You already own thousands of words', ['Spanish grew out of Latin, and English borrowed heavily from it. So many words match once you change the ending.', 'Read each one with Spanish vowels and the Spanish beat.'], 'importante = important\nposible = possible\nsituación = situation', [['English', 'Spanish', 'Example'], ['-al', '-al', 'normal'], ['-ant / -ent', '-ante / -ente', 'importante'], ['-ible / -able', '-ible / -able', 'posible'], ['-tion', '-ción', 'situación']]),
    esno: te('One tiny word: es', ['*Es* means “is”. It also means “it is”, “he is” and “she is”, because Spanish leaves out “it”.', 'To say “is not”, put *no* in front. There is no “do” or “does”.'], 'Es normal. = It is normal.\nNo es normal. = It is not normal.\n¿Es normal? = Is it normal?'),
    wantT: te('Quiero opens the door', ['*Quiero* means “I want”. After it, add a thing or an action.', 'Actions keep their dictionary form, which ends in -r. That one word already includes “to”: *comer* is “to eat”.'], 'Quiero información. = I want information.\nQuiero comer. = I want to eat.'),
    ff: te('False friends', ['A few words look familiar and mean something else. Learn these as pairs.', '*Embarazada* means pregnant, not embarrassed. *Éxito* means success, not exit. *Actual* means current, not actual.'], 'La información actual. = The current information.'),
    t1: ty(83, 'cognates', 'writing', 'Pattern: “nation” → “nación”. Now you: “conversation”.', 'conversación / la conversación', { hint: '-tion becomes -ción.', why: '-tion becomes -ción, and the accent marks the last syllable.', strict: true, tag: 'accent' }),
    t2: ty(83, 'cognates', 'writing', 'Pattern: “important” → “importante”. Now you: “elegant”.', 'elegante', { hint: 'Add one vowel to the end.' }),
    t3: ty(83, 'cognates', 'writing', 'Pattern: “possible” → “posible”. Now you: “terrible”.', 'terrible', { hint: 'This one looks the same. Only the sound changes.', why: 'Same letters, new vowels: teh-RREE-bleh.' }),
    ff1: ch(15, 'cognates', 'vocab', 'Careful, a false friend! What does “éxito” mean?', 'success* / exit # “Exit” is “salida”. / excitement', { stim: es('éxito'), tag: 'vocabulary' }),
    ff2: ch(16, 'cognates', 'vocab', 'Marta is going to have a baby. Which word fits?', 'embarazada* / elegante / actual', { lang: 'es', why: '“Embarazada” means pregnant.' }),
    syn: ch(17, 'cognates', 'vocab', 'Which one means almost the same as “No es posible”?', 'Es imposible.* / Es posible. / Es importante.', { stim: es('No es posible.'), lang: 'es' }),
    neg: ty(82, 'is', 'grammar', 'Make this sentence negative.', 'No es posible.', { stim: es('Es posible.') }),
    quest: ch(82, 'is', 'grammar', 'Turn “Es importante” into a question.', '¿Es importante?* / ¿Hace es importante? # Spanish has no word for “do” here. / ¿Importante no es?', { lang: 'es' }),
    grp: mt(28, 'want', 'Quiero comer=I want to eat; No quiero=I don’t want to; Es posible=It’s possible; No es normal=It’s not normal', { prompt: 'Match the phrases.' }),
    end: ch(89, 'want', 'reading', 'Choose the ending that makes sense.', 'pero no es posible.* / pero quiero visitar Perú. / y no quiero visitar Perú.', { stim: es('Quiero visitar Perú…'), lang: 'es', why: '“Pero” introduces a problem or a contrast.' }),
    long: ti(93, 'is', 'Your friend thinks the plan is impossible. Tell them it is possible.', 'Es posible', 'no muy quiero', { hint: 'You only need two words.' }),
    spk: sp(8, 'want', 'Translate aloud.', 'Quiero información, pero no es importante.', { stim: en('I want information, but it is not important.'), hint: 'Take it in pieces: I want information… but… it is not important.' }),
    form: ch(85, 'want', 'grammar', 'Quiero ___ Colombia.', 'visitar* / visito # “Visito” already means “I visit”. / visita', { why: 'After “quiero”, use the -r form.', lang: 'es', tag: 'verb-person' }),
    use: gp(66, 'is', 'El hotel no es normal. Es muy {diferente: perro, gracias}.', { prompt: 'Which word fits the situation?' }),
    ck: ty(83, 'cognates', 'writing', 'Use the pattern: how would you write “information” and “celebration”? Type the second one.', 'celebración / la celebración', { strict: true, tag: 'accent' }),
  },
  guide: [
    { h: 'Turning English into Spanish', p: ['Look at the ending of a Latin-looking English word, swap it, and pronounce every vowel the Spanish way.'], table: [['English', 'Spanish', 'Examples'], ['-al', '-al', 'legal, normal'], ['-ant, -ent', '-ante, -ente', 'importante, diferente'], ['-ible, -able', '-ible, -able', 'posible, probable'], ['-tion', '-ción', 'información, situación']], warn: 'The pattern predicts, it does not guarantee. Check a new word before relying on it.' },
    { h: 'False friends worth knowing', table: [['Spanish', 'Looks like', 'Really means'], ['embarazada', 'embarrassed', 'pregnant'], ['éxito', 'exit', 'success'], ['actual', 'actual', 'current'], ['asistir', 'assist', 'to attend']] },
    { h: 'Es and no es', p: ['Spanish has no word for “it” as a subject. *Es normal* is already a full sentence.'], examples: [{ es: '¿Es importante?', en: 'Is it important?' }, { es: 'No, no es importante.', en: 'No, it is not important.' }] },
    { h: 'Quiero', p: ['*Quiero* + thing, or *quiero* + verb in -r. It is direct. In a shop, add *por favor*.'], warn: '“Te quiero” said to a person means “I love you” or “I care about you”.' },
  ],
  refs: [LT(2, 'qP8YV5Dh250', 'Words ending in -al, vowels, “es”'), LT(3, 'WBGAC6wTcRc', 'Words ending in -ant and -ent, negation with “no”'), LT(4, 'z-PlstP09ek', '“Quiero” and words ending in -tion'), LT(6, 'BoIOy-k82cM', 'Longer sentences built piece by piece'), book('B', '45–61', 'Ser and the missing “it”')],
  media: [
    vid('learn', 'Think in Spanish: words you share', 'qP8YV5Dh250', 'Complete Spanish, Track 2 - Language Transfer, The Thinking Method', 'Language Transfer', 480, 'foundation', 'en', 'The teacher builds the first shared words with a real student.', 'Pause each time a question is asked and answer aloud before the student does.', ['Turn “legal” and “normal” into Spanish.']),
    vid('is', 'Think in Spanish: it is, it isn’t', 'WBGAC6wTcRc', 'Complete Spanish, Track 3 - Language Transfer, The Thinking Method', 'Language Transfer', 377, 'foundation', 'en', 'The same method, now with words like importante and with “no”.', 'Pause and answer aloud before the student does.', ['Say “it is not important”.']),
    vid('want', 'Think in Spanish: I want', 'z-PlstP09ek', 'Complete Spanish, Track 4 - Language Transfer, The Thinking Method', 'Language Transfer', 510, 'foundation', 'en', '“Quiero” and words ending in -ción, built step by step.', 'Pause and answer aloud before the student does.', ['Say one thing you want.']),
  ],
  nodes: [
    { key: 'learn', type: 'think', title: 'Free vocabulary', goal: 'Convert English words into Spanish', min: 6, ex: 'lat +importante,normal,posible t2 t3 w:importante.mean t1 imp.tilesEn w:posible.sel' },
    { key: 'is', type: 'lesson', title: 'It is, it is not', goal: 'Describe things with es and no es', min: 6, ex: 'esno +situación,diferente,muy,pero notn.build sit.gapPick legal.mcEn neg poss.tilesEn quest imp.typeEs' },
    { key: 'want', type: 'lesson', title: 'I want…', goal: 'Say what you want and want to do', min: 6, ex: 'wantT +información,visitar,comer wantinfo.tilesEs form eat.wordOrder visit.gapPick grp eat.typeEs visit.sayEs' },
    { key: 'false', type: 'think', title: 'False friends', goal: 'Spot the words that trick you', min: 4, ex: 'ff ff1 ff2 syn poss.gapPick use notn.order end' },
    { key: 'ears', type: 'listen', title: 'Opinions by ear', goal: 'Follow short opinions', min: 5, ex: 'imp.hearMc sit.hearTiles notn.hearEn eat.hearGap poss.heard visit.dict legal.repeat' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: build it', goal: 'Build new sentences from known parts', min: 6, ex: 'ck long sit.typeEs spk wantinfo.typeEn poss.typeEs visit.hearTiles w:diferente.one notn.write' },
  ],
};

export const f4: UnitSrc = {
  id: 'f4', section: 'foundation', title: 'The and a', es: 'El, la, un, una', scenario: 'You name the things around you and ask for more than one.',
  goals: ['Choose el or la for a new noun', 'Say “a” and “some”', 'Make words plural and match adjectives'],
  concepts: `
gender | Masculine and feminine nouns | Every noun belongs to one of two groups. The word for “the” shows which. | is | el problema; la mano; el agua
articles | un, una, unos, unas | “Un” and “una” mean “a”. “Unos” and “unas” mean “some”. | gender |
plural | More than one | Add -s after a vowel and -es after a consonant. Articles and adjectives change too. | gender, articles |
agree | Adjectives match | An adjective usually follows its noun and copies its gender and number. | plural | la casa blanco`,
  words: `
libro | book | m | libro | Quiero el libro. = I want the book. | Un objeto con muchas páginas. | gender
silla | chair | f | silla | La silla es blanca. = The chair is white. | | gender
ventana | window | f | ventana | La ventana es grande. = The window is big. | | gender
flor | flower | f | flor | La flor es roja. = The flower is red. | | gender
árbol | tree | m | arbol | El árbol es muy grande. = The tree is very big. | | gender
manzana | apple | f | manzana | Quiero una manzana. = I want an apple. | Una fruta roja o verde. | articles
ciudad | city | f | ciudad | La ciudad es importante. = The city is important. | note: Nouns ending in -dad are feminine. | gender
problema | problem | m | | Es un problema importante. = It is an important problem. | note: Masculine, even though it ends in -a. | gender
rojo | red | adj | | La manzana es roja. = The apple is red. | | agree
blanco | white | adj | | El gato es blanco. = The cat is white. | | agree
grande | big | adj | | Los árboles son grandes. = The trees are big. | | agree
pequeño | small | adj | | La silla es pequeña. = The chair is small. | | agree`,
  sents: `
book | Quiero {el} libro. | I want the book. | gender | la, los | “Libro” ends in -o and is masculine: el libro.
win | La ventana es {grande}. | The window is big. / The window is large. | agree | grandes, pequeño | Adjectives ending in -e do not change for gender.
apple | Quiero {una} manzana roja. | I want a red apple. | articles | un, unas | Manzana is feminine: una manzana roja.
chairs | {Las} sillas son blancas. | The chairs are white. | plural | Los, La | Feminine plural: las sillas, and the adjective follows: blancas.
flowers | Quiero {unas} flores, por favor. | I want some flowers, please. | plural | una, unos | “Flor” ends in a consonant, so the plural adds -es.
prob | Es {un} problema pequeño. / Es un pequeño problema. | It is a small problem. / It's a small problem. / It is a little problem. | gender | una, unos | “Problema” is one of a group of -ma words that are masculine.
cat | El gato {blanco} es pequeño. | The white cat is small. | agree | blanca, blancos | The colour comes after the noun: el gato blanco.
city | {La} ciudad es muy grande. | The city is very big. / The city is very large. | gender | El, Los | Nouns in -dad are feminine.
trees | {Los} árboles son grandes. | The trees are big. / The trees are large. | plural | Las, El |`,
  items: {
    two: te('Two groups of nouns', ['Every Spanish noun is masculine or feminine. For objects, this is only grammar. A table is not “female”.', 'Most nouns in **-o** take *el*. Most nouns in **-a**, **-ción** and **-dad** take *la*. Learn each new noun together with its article.'], 'el libro = the book\nla silla = the chair\nla ciudad = the city'),
    a: te('A and some', ['*Un* and *una* mean “a”. *Unos* and *unas* mean “some”.', 'For one thing, “is” is *es*. For several, “are” is *son*: *las casas son grandes*.'], 'un libro = a book\nuna manzana = an apple\nunas flores = some flowers', [['', 'masculine', 'feminine'], ['the', 'el libro', 'la silla'], ['the (plural)', 'los libros', 'las sillas'], ['a', 'un libro', 'una silla'], ['some', 'unos libros', 'unas sillas']]),
    col: te('Adjectives copy the noun', ['English puts the colour first. Spanish usually puts it after: *el gato blanco*.', 'The adjective copies gender and number. *Grande* only changes for number.'], 'el gato blanco = the white cat\nla casa blanca = the white house\nlas casas blancas = the white houses'),
    g1: ch(73, 'gender', 'grammar', 'Is “canción” (song) masculine or feminine?', 'masculine: el canción / feminine: la canción*', { why: 'Nouns ending in -ción are feminine.', tag: 'gender', fixed: true }),
    g2: ch(73, 'gender', 'grammar', 'Is “problema” masculine or feminine?', 'masculine: el problema* / feminine: la problema # The -a is a trap. Many -ma words are masculine.', { tag: 'gender' }),
    g3: gp(74, 'gender', '{El: La} árbol y {la: el} flor.', { prompt: 'Choose the right articles.', tag: 'gender', why: 'el árbol, la flor. The endings do not help here, so learn these with their articles.' }),
    g4: gp(60, 'articles', 'Quiero {un: una} libro y {una: un} silla.', { prompt: 'Fill both gaps.', tag: 'gender' }),
    p1: ty(75, 'plural', 'grammar', 'Write the plural of “la flor”.', 'las flores', { strict: true, tag: 'number', why: 'The noun ends in a consonant, so it takes -es.' }),
    p2: ty(75, 'plural', 'grammar', 'Write the plural of “el libro”.', 'los libros', { strict: true, tag: 'number' }),
    p3: gp(65, 'plural', 'Los árbol{es: s, os} son grande{s: es, as}.', { prompt: 'Complete the endings.', tag: 'number' }),
    ad1: gp(76, 'agree', 'La casa {blanca: blanco, blancos} y el gato {negro: negra, negros}.', { prompt: 'Match each adjective to its noun.', tag: 'gender' }),
    ad2: ch(76, 'agree', 'grammar', 'Las manzanas son ___.', 'rojas* / rojos / roja', { tag: 'gender', lang: 'es', why: 'Feminine and plural, like “las manzanas”.' }),
    best: ch(84, 'agree', 'grammar', 'Which sentence is correct?', 'La silla blanca es pequeña.* / La blanca silla es pequeño. / El silla blanco es pequeña.', { lang: 'es', tag: 'gender' }),
    im: gp(67, 'gender', 'Quiero una {flor}, por favor.', { stim: pic('flor'), prompt: 'Use the picture to complete the sentence.' }),
    imm: mt(25, 'gender', 'libro=el libro; silla=la silla; ventana=la ventana; flor=la flor; arbol=el árbol', { img: true, prompt: 'Match each picture with its name.' }),
    lh: ch(41, 'agree', 'listening', 'Listen. True or false: the cat is black.', 'True / False*', { stim: hear('El gato es blanco y muy pequeño.'), fixed: true, why: 'You heard “blanco”, which is white.' }),
    room: ch(94, 'agree', 'reading', 'What is small?', 'the table* / the house / the window', { stim: read('La casa es blanca y grande. La ventana es grande, pero la mesa es pequeña.'), why: '“La mesa es pequeña.”' }),
    tapR: tp(100, 'agree', 'Tap the word that means “small”.', 'La casa es grande, pero la mesa es pequeña.', 'pequeña'),
    tapB: tp(21, 'gender', 'Tap the noun that is masculine.', 'La silla, la mesa y el libro son blancos.', 'libro', { why: '“El” shows that “libro” is masculine.' }),
    desc: wr(118, 'agree', 'Describe two things you can see right now. Use a colour or a size.', 6, ['Each noun has el, la, un or una', 'Each adjective matches its noun', 'I used “es” or “son”'], 'La mesa es blanca. El libro es pequeño.'),
    new1: gp(74, 'gender', 'These nouns are new. Use their endings: {la: el} televisión, {la: el} universidad, {el: la} vaso.', { prompt: 'Choose the articles.', tag: 'gender' }),
    ord: ti(81, 'agree', 'Arrange the words the way Spanish does.', 'Quiero la manzana roja', '', { stim: en('I want the red apple.') }),
  },
  guide: [
    { h: 'Why every noun needs an article', p: ['Learn *la mesa*, not *mesa*. The article tells you how every other word in the sentence will behave.'] },
    { h: 'Clues in the ending', table: [['Ending', 'Usually', 'Examples', 'Exceptions'], ['-o', 'masculine', 'el libro, el gato', 'la mano (hand)'], ['-a', 'feminine', 'la mesa, la casa', 'el día, el mapa, el problema'], ['-ción, -sión', 'feminine', 'la canción', ''], ['-dad, -tad', 'feminine', 'la ciudad', '']] },
    { h: 'The articles', table: [['', 'masculine', 'feminine'], ['the', 'el / los', 'la / las'], ['a / some', 'un / unos', 'una / unas']], warn: '“El agua” is feminine. It takes “el” only because it starts with a stressed a: el agua fría, las aguas.' },
    { h: 'Plurals', p: ['Vowel + s: *libros*. Consonant + es: *flores*. A final z becomes c: *luz → luces*.'] },
    { h: 'Adjectives', p: ['They usually follow the noun. Those in -o have four forms: *blanco, blanca, blancos, blancas*. Those in -e have two: *grande, grandes*.'], examples: [{ es: 'las casas blancas', en: 'the white houses' }, { es: 'los árboles grandes', en: 'the big trees' }] },
  ],
  refs: [book('B', '30–44', 'Nouns, articles, plurals, adjectives'), book('N', '315–353', 'Gender, plural and adjective agreement')],
  media: [
    vid('some', 'The, a and some', 'YeTIwDcKwZ4', 'Definite and Indefinite Articles in Spanish | The Language Tutor *Lesson 11*', 'The Language Tutor - Spanish', 337, 'foundation', 'en', 'A calm explanation of el, la, los, las and un, una.', 'Say “the table” and “a table” in Spanish.', ['Put the right word for “the” in front of three things you can see.']),
  ],
  nodes: [
    { key: 'learn', type: 'lesson', title: 'Name the things', goal: 'Learn nouns with el and la', min: 6, ex: 'two +libro,silla,ventana,flor imm w:libro.pic book.gapPick g1 w:silla.picWord +ciudad,problema g2 city.tilesEn' },
    { key: 'some', type: 'lesson', title: 'A, an, some', goal: 'Ask for one thing or several', min: 6, ex: 'a +manzana,árbol g4 apple.tilesEs im p1 p2 flowers.gapPick w:manzana.def p3 trees.typeEs' },
    { key: 'match', type: 'think', title: 'Colours that copy', goal: 'Make adjectives match nouns', min: 6, ex: 'col +rojo,blanco,grande,pequeño ad1 ord ad2 cat.wordOrder best chairs.gapPick win.typeEs' },
    { key: 'read', type: 'story', title: 'A white house', goal: 'Read a first description', min: 5, ex: 'room tapR lh tapB cat.typeEn', story: 'Ana: Mi casa es blanca y pequeña. = My house is white and small.\nLuis: ¿Es una casa en la ciudad? = Is it a house in the city?\nAna: No. Pero los árboles son muy grandes. = No. But the trees are very big.\nLuis: ¿Y las flores? = And the flowers?\nAna: Las flores son rojas y blancas. = The flowers are red and white.' },
    { key: 'talk', type: 'talk', title: 'Look around you', goal: 'Describe what you see', min: 5, ex: 'w:flor.imgCard apple.sayEs w:ventana.sayPic city.read desc' },
    { key: 'check', type: 'checkpoint', title: 'Checkpoint: el or la', goal: 'Handle nouns you have never seen', min: 6, ex: 'new1 prob.typeEs g3 chairs.typeEs win.hearTiles flowers.typeEn best apple.dict w:libro.label' },
  ],
};
