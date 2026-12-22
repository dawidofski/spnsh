/**
 * Course plan from Foundation to C2. Published units are written in units/*.ts.
 * Everything here with no matching pack is a PLAN: it is shown as "being written" and can never be played.
 * Row: id | title | can-do outcome | main language | source pages (B = Bregstein PDF, N = Nissenberg PDF, DELE = topics found in the DELE preparation books)
 * C1 and C2 follow the sections of the Plan curricular del Instituto Cervantes, C1–C2 inventories: G grammar, F functions, T pragmatics, GD genres, N specific notions, O objectives
 */
import type { SectionId } from '../types';
export interface Planned { id: string; section: SectionId; title: string; cando: string; language: string; refs: string }
const rows = (section: SectionId, s: string): Planned[] => s.trim().split('\n').map((l) => { const [id, title, cando, language, refs] = l.split('|').map((x) => x.trim()); return { id, section, title, cando, language, refs }; });
export const PLAN: Planned[] = [
  ...rows('foundation', `
f1 | Say hello | greet people and exchange names | greetings, me llamo / te llamas | B 27–28
f2 | Sounds you can trust | read new words aloud | vowels, consonants, stress, accents | B 18–28
f3 | Words you already know | build sentences from shared words | cognates, es / no es, quiero + verb | B 45–61
f4 | The and a | name things and describe them | gender, articles, plurals, agreement | B 30–44; N 315–353
f5 | Who are you? | say who people are and where they are from | ser, subject pronouns, tú / usted | B 45–61; N 60–63
f6 | How and where | say how someone is and find places | estar, hay, ser / estar | B 45–64; N 59–70
f7 | Numbers and age | give numbers and ages | 0–20, tener | B 79–82
f8 | When you get stuck | keep a conversation going | repair phrases, porque / pero | B 62–78`),
  ...rows('a1', `
a101 | Order at a café | order politely and pay | quisiera, con / sin, cuesta(n) | B 79–82
a102 | What do you do? | talk about work and your week | -ar verbs, days | B 99–116; N 19–28
a103 | Family and home | describe a family | possessives, descriptions | B 132–186; N 418–425
a104 | Likes and dislikes | compare tastes | gustar, también / tampoco | B 223–235; N 398–402
a105 | Your day | tell the time and make a plan | -er / -ir verbs, time, ir a | B 79–155; N 19–35
a106 | Around the house | say where things are at home | rooms, prepositions of place | B 186–221; N 455–463
a107 | This one, that one | point things out in a shop | este, ese, aquel | N 430–439
a108 | Clothes and colours | buy clothes | colours, sizes, llevar | B 156–186
a109 | Numbers to a thousand | understand prices and addresses | 21–1000, ordinals | B 79–85; N 506–517
a110 | Dates and birthdays | arrange dates | months, dates, seasons | B 62–90
a111 | What’s the weather like? | talk about the weather | hace, está, hay | N 38–44
a112 | Can you? Do you want to? | invite and refuse | poder, querer (e→ie, o→ue) | B 117–131; N 45–50
a113 | I have to… | talk about duties | tener que, necesitar, deber | B 117–131; N 38–44
a114 | Getting up | describe a morning routine | reflexive verbs | B 275–293; N 142–149
a115 | In town | ask for and follow directions | a la derecha, cerca de, hasta | B 186–221
a116 | Getting around | buy tickets and use transport | salir, ir en, venir | B 117–155
a117 | Hungry and thirsty | explain needs and feelings | tener hambre / frío / prisa | N 38–44
a118 | At the restaurant | order a full meal | pedir, servir (e→i) | N 50–54
a119 | Asking good questions | ask for all kinds of facts | qué / cuál, prepositions + question words | B 62–78; N 495–503
a120 | Hobbies | say how often you do things | jugar, tocar, frequency | B 117–131; N 440–450
a121 | Who do you know? | talk about people and facts | saber / conocer, personal a | B 254–274; N 464–465
a122 | Nobody and nothing | say what never happens | nada, nadie, nunca, double negation | B 186–221; N 482–490
a123 | I do, I bring, I put | describe tasks | irregular yo forms | B 117–131; N 29–37
a124 | On the phone | handle a short call | phone phrases, estar + place | B 45–78
a125 | Short messages | read and write chat messages | connectors y, pero, porque, entonces | N 490–494
a126 | For you, for me | say who things are for | para, por, pronouns after prepositions | N 376–378; N 468–475
a127 | Everyday signs | understand signs and notices | se habla, infinitive instructions | N 215–219
a128 | A1 summit | get through a day in a Spanish-speaking town | review and integrated tasks | review`),
  ...rows('a2', `
a201 | What are you doing? | say what is happening now | estar + -ando / -iendo | B 441–463; N 164–171
a202 | I see it | avoid repeating names of things | direct object pronouns | B 254–274; N 379–386
a203 | Give me, tell me | say who receives something | indirect object pronouns | B 223–253; N 387–394
a204 | Give it to me | combine two pronouns | me lo, se lo | B 361–394; N 395–397
a205 | It bothers me, it interests me | express reactions | gustar-type verbs | N 398–402
a206 | Yesterday | say what you did | preterite of regular verbs | B 333–345; N 71–76
a207 | Where did you go? | talk about a trip | fui, hice, estuve | B 333–360; N 84–88
a208 | What happened? | tell events in order | irregular preterite, luego, después | B 333–360; N 84–91
a209 | Spelling the past | write past forms correctly | busqué, llegué, leyó | N 77–83
a210 | When I was small | describe childhood habits | imperfect | B 361–380; N 92–102
a211 | Setting the scene | describe a past situation | imperfect for description, time, age | B 361–380; N 95–102
a212 | It was raining when… | combine background and event | preterite / imperfect 1 | B 361–394; N 103–106
a213 | Two ways to tell it | choose the past by meaning | preterite / imperfect 2 | N 107–115
a214 | Have you ever…? | talk about experiences | present perfect, regional use | B 581–597; N 178–186
a215 | Bigger, better | compare things | más / menos que, tan como, mejor | N 362–370
a216 | The best of all | say what stands out | superlatives, -ísimo | N 362–370
a217 | Someone, something | talk about unknown people and things | alguien, algún, ningún | N 482–490
a218 | By or for? | explain purpose and cause | por / para 2 | N 468–475
a219 | Turn left | give simple instructions | tú and usted commands | B 513–545; N 292–305
a220 | Hotels and bookings | book and complain about a room | quisiera, hay que, problems | B 612–653
a221 | At the doctor’s | describe symptoms | me duele, desde hace | B 223–253
a222 | Travel trouble | solve a transport problem | perdí, se canceló | N 215–219
a223 | Parties and invitations | invite, accept and decline | te invito, quedar, future plans | N 128–130
a224 | School and work | describe responsibilities | soler, empezar a, dejar de | N 476–481
a225 | Each other | talk about relationships | reciprocal se | N 157–159
a226 | How it’s done | explain a recipe | impersonal se | N 215–220
a227 | Will you…? | make predictions | simple future 1 | B 613–634; N 119–127
a228 | A2 summit | plan a trip, solve a problem and tell the story | review and integrated tasks | review`),
  ...rows('b1', `
b101 | What had happened | order past events | past perfect | B 598–611; N 187–190
b102 | What was going on | tell a vivid story | past progressive | B 464–478; N 172–174
b103 | Verbs that change in the past | choose tuve que or tenía que, hubo or había | meaning shifts in the preterite | N 88–91
b104 | It must be | guess and suppose | future of probability | N 124–130
b105 | I would | be polite and imagine | conditional | B 635–653; N 131–141
b106 | If I can, I’ll go | talk about real conditions | si + present | N 285–291
b107 | I want you to… | say what you want others to do | present subjunctive: forms, wishes | B 294–331; N 221–239
b108 | I’m glad that… | react to news | subjunctive with emotion | B 479–512; N 234–239
b109 | I don’t think so | express doubt | subjunctive with doubt and denial | B 479–512; N 234–242
b110 | It’s important that… | give opinions about actions | impersonal + subjunctive | N 234–242
b111 | Good advice | recommend and suggest | recomendar que, conditional advice | B 479–512
b112 | When you arrive | talk about future moments | cuando + subjunctive | N 248–258
b113 | Looking for someone who… | describe what you need | relative clauses with subjunctive | N 259–264
b114 | Don’t do it! | tell people what not to do | negative commands, pronouns | B 513–545; N 303–311
b115 | The person who… | add information | que, quien, lo que | N 403–411
b116 | Do you know if…? | ask indirectly | indirect questions | N 501–502
b117 | It was built in… | describe processes and places | passive, se construyó | N 210–220
b118 | Becoming | describe change | ponerse, volverse, hacerse | N 116–118; N 159–161
b119 | However | link ideas | sin embargo, por eso, aunque | N 253–258
b120 | In other words | get round missing words | paraphrase, sirve para | N 412–413
b121 | Health and habits | discuss lifestyle | llevar + gerund, dejar de | N 172–177
b122 | The news | report and react to news | media vocabulary, según | N 210–220
b123 | Studying and working abroad | explain experience and goals | past tenses, para que | N 248–252
b124 | Friends and family life | discuss relationships | llevarse bien, reflexives | N 150–163
b125 | Our planet | discuss causes and solutions | cause and effect | N 468–475
b126 | Food and culture | compare customs | comparisons, soler | N 362–370
b127 | A formal email | write a clear request | register, conditional | B 635–653
b128 | An interview | understand a long conversation | listening strategies | review
b129 | Retelling a story | summarise what you heard | tense control, connectors | N 107–115
b130 | Something went wrong | negotiate a solution | se me perdió, conditional | N 215–219
b131 | Idioms at work | use common idioms | idioms with dar, tener, echar | B 710–726
b133 | What are they like? | describe character, family and how people get on | character traits and opposites, family ties, llevarse, parecerse | DELE B1
b134 | At the health centre | explain a problem and understand advice | symptoms, injuries, treatment, polite requests | DELE B1
b135 | Finding a flat | ask about a flat and sort out the bank | housing, renting, opening an account | DELE B1
b136 | Jobs and courses | understand an advert and ask about it | working conditions, enrolling, se busca, se ofrece | DELE B1
b137 | Look at this photo | describe a picture and a survey | al fondo, parece que, debe de, la mayoría, uno de cada | DELE B1
b132 | B1 summit | advise, compare, solve and justify | review and integrated tasks | review`),
  ...rows('b2', `
b201 | It will have been | look back from the future | future perfect | N 195–200
b202 | I would have | imagine other outcomes | conditional perfect | N 201–209
b203 | I hope it has gone well | react to recent events | present perfect subjunctive | B 654–661; N 243–247
b204 | I wanted you to… | express past wishes | imperfect subjunctive | B 662–690; N 271–279
b205 | If I were you | discuss unreal situations | si + imperfect subjunctive | B 662–690; N 285–291
b206 | If I had known | express regret | si + pluperfect subjunctive | B 691–709; N 280–291
b207 | As if | make comparisons with como si | como si, ojalá | N 278–284
b208 | She said that… | report what people said | reported speech, sequence of tenses | N 275–279
b209 | Although | concede a point | aunque + indicative / subjunctive | N 253–258
b210 | So that, unless | set conditions | para que, a menos que, con tal de que | N 248–258
b211 | The one whose… | build complex references | cuyo, el cual, prepositions | N 410–417
b212 | What matters is… | shift the focus | lo + adjective, es… que | N 339–341
b213 | Passive or se? | choose an impersonal style | passive compared | N 210–220
b214 | Verbs and their prepositions | use verbs precisely | depender de, insistir en | N 476–481
b215 | Adjectives that move | change meaning with position | gran / grande, viejo amigo | N 353–361
b216 | Small words, big nuance | soften and emphasise | ya, aún, hasta, incluso | N 440–454
b217 | Formal and informal | adapt to the listener | register shifts | N 371–377
b218 | Accents of the Spanish-speaking world | follow regional speech | listening, vos, vosotros | B 18–28
b219 | A lecture | take notes on a talk | nominal style, structure markers | review
b220 | Weighing evidence | evaluate claims | hedging, según, se supone | N 124–141
b221 | A debate | argue and respond | concession, refutation | N 253–258
b222 | Negotiating | reach an agreement | conditional, siempre que | N 248–258
b223 | An opinion piece | write a structured argument | paragraphing, connectors | review
b224 | A short story | write a narrative | full range of past tenses | N 107–115
b225 | Work and economy | discuss working life | collocations | review
b226 | Technology and society | discuss change | present perfect, subjunctive | review
b227 | Art and film | review a work | evaluation, relative clauses | N 403–417
b228 | History and memory | explain past events | past perfect, passive | N 187–192
b229 | Humour and idioms | understand jokes and idioms | idioms, double meanings | B 710–726
b231 | What the figures say | describe a chart and compare a survey with your own view | percentages, comparison, según, seguido de | DELE B2
b232 | A planet with a fever | explain an environmental problem and its causes | environment, puesto que, dado que, cuanto más | DELE B2
b233 | Body and mind | discuss health, stress and habits | wellbeing, por muy que, hacer que + subjunctive | DELE B2
b234 | Weighing proposals | judge several proposals, tell the story of a photo and complain formally | advantages and drawbacks, speculation, formal letter | DELE B2
b230 | B2 summit | use an authentic segment in talk and writing | review and integrated tasks | review`),
  ...rows('c1', `
c101 | Finding your feet again | explain precisely what you can and cannot do in Spanish | review of all past tenses, matices | G 9.1
c102 | Had I known | use every kind of unreal condition | de haber…, si llego a…, por si, a no ser que | G 9.2
c103 | Whoever, whatever, wherever | talk about anyone and anything | quienquiera, sea quien sea, pase lo que pase | G 9.2
c104 | As much as I try | concede a point with style | por más que, aun cuando, si bien, así + subjunctive | G 9.2; T 1.2
c105 | Not because… but because | correct and refine a reason | no porque + subjunctive, sino que, no es que | F 1.3; T 1.7
c106 | On arriving, having said that | shorten sentences | al + infinitive, participle clauses, gerund clauses | G 9.4
c107 | The gerund trap | avoid the mistakes English causes | gerund limits, relative instead of gerund | G 9.4
c108 | It got broken on me | show who is affected | se me, se le, dative of interest | G 7.1
c109 | Take it all | feel the difference a small se makes | comer / comerse, ir / irse, dormir / dormirse | G 7.1
c110 | To end up, to keep on | describe how an action unfolds | llegar a, acabar por, venir + gerund, ir + gerund | G 9.4
c111 | Order for effect | move words to stress them | fronting, lo que es…, eso sí | T 1.4
c112 | Holding a text together | write paragraphs that flow | asimismo, por ende, en cambio, dicho lo cual | T 1.2
c113 | Shades of certainty | show how sure you are | al parecer, sin duda, cabe la posibilidad | F 2.13–2.16
c114 | Said politely | soften a request or a criticism | quería, si no es molestia, no acabo de | T 2.2; T 3.1
c115 | Disagreeing well | object without closing the door | hasta cierto punto, no lo veo así, admito que | F 2.10–2.12
c116 | What the press says | read news with a critical eye | conditional of rumour, se dice que, quotation | T 1.5
c117 | The official letter | write to an institution | formal openings, ruego, adjunto, formulas | GD 2.3
c118 | A formal presentation | present to an audience | signposting, handling questions | GD 2.2
c119 | An academic essay | argue on paper with sources | thesis, evidence, hedging, nominal style | GD 2.4; GD 3.6
c120 | Words that build words | guess and form new words | prefixes, suffixes, word families | N 1–4
c121 | Little and large | read feeling in word endings | -ito, -ón, -azo, -ucho | N 2.1
c122 | Words that go together | choose the natural verb | collocations: tomar, dar, poner, correr | N 7; N 9
c123 | Almost the same word | choose between near synonyms | quedar / quedarse, pedir / preguntar, matices | N 2
c124 | Money and rights | handle a contract, bank or complaint | legal and financial vocabulary | N 11.3; N 7.5
c125 | Science for everyone | explain research clearly | cause, result, comparison of data | GD 3.5
c126 | From Tijuana to Ushuaia | understand differences between countries | voseo, vocabulary, forms of address | T 1.3
c127 | Reading between the lines | understand what is not said | irony, hints, implied meaning | T 1.8
c129 | Said between the lines | catch idioms in fast conversation | C1 idioms by situation, interrupting and checking | DELE C1
c130 | Work and its conditions | negotiate conditions and read an employment contract | employment law, warnings, conditions | DELE C1
c131 | Clinics and campuses | follow specialised talk on health and university life | health, higher education | DELE C1
c132 | From a chart to a page | turn data and a talk into a formal text, and apply for a post | describing data, application and recommendation letters | DELE C1
c128 | C1 summit | argue, present and write on an unfamiliar subject | review and integrated tasks | O 1.1–1.3`),
  ...rows('c2', `
c201 | The exact word | replace vague words with precise ones | cosa, hacer, decir and their precise alternatives | N 1–9
c202 | Rare but alive | recognise literary and legal verb forms | hubo dicho, future subjunctive, dijérase | G 9.1; G 9.2
c203 | Bending time | use a tense for something other than its time | historic present, imperfect of courtesy, future of surprise | T 2.5
c204 | Se, all of it | explain any se you meet | every value of se compared | G 7.1
c205 | Agreement in doubt | settle difficult agreement | la mayoría, collective nouns, uno de los que | G 10.4
c206 | Where the adjective stands | write with a careful adjective | position, relational adjectives, metabasis | G 2.4; G 2.6
c207 | Sentences with many rooms | read and build long sentences | nested clauses, punctuation | G 9.2; G 9.4
c208 | Sayings and their use | use proverbs without sounding odd | refranes, half-said proverbs | T 1.8
c209 | Images in speech | understand and create metaphor | dead and living metaphor | T 1.8
c210 | Irony and understatement | say one thing and mean another | irony, litotes, exaggeration | T 1.8; T 2.1
c211 | Up and down the register | say the same thing at four levels | colloquial to solemn | T 3.1
c212 | Everyday speech at full speed | follow friends talking fast | fillers, ellipsis, colloquial syntax | T 1.2; T 1.4
c213 | Persuading | build a speech that moves people | rhetorical questions, rhythm, repetition | GD 2.2; GD 3.6
c214 | Diplomacy | say no, warn and criticise delicately | strategic politeness | O 1.1; T 3.1
c215 | Chairing a discussion | open, steer and close a debate | turn-taking, summarising, mediating | O 1.2
c216 | Condense and explain | turn a hard text into a simple one | synthesis, paraphrase, mediation | GD 3.5
c217 | Reading a poem | talk about sound, rhythm and image | poetic language | GD 3.1–3.4
c218 | A narrator’s voice | write in a voice that is not yours | free indirect style, point of view | GD 3.4; T 1.5
c219 | The law and its language | read a legal or official text | legal formulas, enclitics, future subjunctive | N 11.7
c220 | Between two languages | translate what does not translate | false equivalents, idiom for idiom | T 1.8
c221 | Your own Spanish | choose and keep a consistent variety and style | variation, editing your own text | O 1.3
c223 | Tone of voice | name what a speaker feels or wants, whatever they say | attitude, intention, intonation in words | DELE C2
c224 | Connect and conclude | link and close an argument with elegance | al fin y al cabo, de por sí, no es sino, a la postre | DELE C2
c225 | Society under the lens | write and debate at length about social problems | issue verbs, migration, mental health, media ethics | DELE C2
c222 | C2 summit | interpret, mediate and write with full control | review and integrated tasks | O 1.1–1.3`),
];
