/** Present-tense reference for verbs met in Foundation and A1. Order: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ustedes. */
export const PERSONS = ['yo', 'tú', 'él, ella, usted', 'nosotros', 'vosotros (Spain)', 'ellos, ustedes'];
export interface Verb { inf: string; en: string; forms: string[]; note: string; ex: { es: string; en: string } }
const reg = (inf: string) => { const s = inf.slice(0, -2), e = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] }[inf.slice(-2) as 'ar' | 'er' | 'ir']; return e.map((x) => s + x); };
const v = (inf: string, en: string, es: string, tr: string, forms?: string, note = ''): Verb => ({ inf, en, forms: forms ? forms.split(' ') : reg(inf), note: note || (forms ? 'Irregular' : `Regular -${inf.slice(-2)}`), ex: { es, en: tr } });
export const VERBS: Verb[] = [
  v('ser', 'to be (what something is)', 'Soy estudiante.', 'I am a student.', 'soy eres es somos sois son'), v('estar', 'to be (how or where)', 'Estamos en casa.', 'We are at home.', 'estoy estás está estamos estáis están'),
  v('tener', 'to have', 'Tengo dos perros.', 'I have two dogs.', 'tengo tienes tiene tenemos tenéis tienen', 'Irregular “yo”, then e → ie'), v('ir', 'to go', 'Voy a la playa.', 'I am going to the beach.', 'voy vas va vamos vais van'),
  v('querer', 'to want', 'Quiero un café.', 'I want a coffee.', 'quiero quieres quiere queremos queréis quieren', 'e → ie, except nosotros and vosotros'), v('llamarse', 'to be called', 'Me llamo Ana.', 'My name is Ana.', 'me_llamo te_llamas se_llama nos_llamamos os_llamáis se_llaman', 'Regular -ar with me, te, se…'),
  v('hablar', 'to speak', 'Hablo español.', 'I speak Spanish.'), v('trabajar', 'to work', 'Trabajamos en un hotel.', 'We work in a hotel.'), v('estudiar', 'to study', 'Estudia por la tarde.', 'She studies in the afternoon.'), v('escuchar', 'to listen to', 'Escuchan música.', 'They listen to music.'),
  v('caminar', 'to walk', 'Caminas mucho.', 'You walk a lot.'), v('comer', 'to eat', 'Comemos a las dos.', 'We eat at two.'), v('beber', 'to drink', 'Bebe agua.', 'He drinks water.'), v('leer', 'to read', 'Leo por la noche.', 'I read at night.'),
  v('vivir', 'to live', 'Viven en Lima.', 'They live in Lima.'), v('escribir', 'to write', 'Escribo a mi amiga.', 'I am writing to my friend.'), v('hacer', 'to do, to make', 'Hago la cena.', 'I make dinner.', 'hago haces hace hacemos hacéis hacen', 'Irregular “yo” only'),
].map((x) => ({ ...x, forms: x.forms.map((f) => f.replace('_', ' ')) }));
