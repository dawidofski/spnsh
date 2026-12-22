import { make, test, type Exam } from './dsl';

/** Original A1 practice exam. All people, places of business and events are invented. */
export default {
  level: 'a1',
  reading: {
    minutes: 35,
    tasks: [
      test('r1', {
        title: 'Un correo de Camila',
        intro: 'Lea el correo de Camila a su amiga Julia. Después, elija la respuesta correcta. (Read Camila’s e-mail to her friend Julia. Then choose the right answer.)',
        text: `
          ¡Hola, Julia!
          ¿Cómo estás? Te escribo desde Mérida, en México. Ahora vivo aquí con mi prima Lorena. Ella es enfermera y trabaja por la noche. Por eso duerme hasta la una de la tarde. Yo soy profesora de música en una escuela pequeña. Tengo clases de lunes a jueves. Los viernes estoy en casa y estudio inglés.
          Nuestro apartamento está en el tercer piso. Tiene dos dormitorios, una cocina grande y un balcón. No es moderno, pero me gusta mucho porque está cerca de la escuela: camino diez minutos y ya estoy en clase. No necesito el autobús. Lorena va al trabajo en bicicleta.
          Aquí hace mucho calor. Los domingos vamos a la playa con unos amigos. Lorena nada muy bien, pero yo no. Yo prefiero leer.
          El sábado 12 de mayo es mi cumpleaños y voy a preparar una cena en casa. ¿Quieres venir? Puedes dormir en mi dormitorio: hay dos camas.
          Un abrazo,
          Camila`,
        items: `
          Camila escribe a Julia para… | invitar a su amiga | buscar un apartamento | pedir trabajo en la escuela | Camila is having a birthday dinner and asks "¿Quieres venir?"
          A las diez de la mañana, Lorena normalmente… | está en la cama | va al trabajo | da clases de música | She works at night and "duerme hasta la una".
          ¿Qué día no trabaja Camila? | El viernes | El lunes | El jueves | She teaches "de lunes a jueves" and is at home on Fridays.
          ¿Cómo va Camila a la escuela? | A pie | En autobús | En bicicleta | She says "camino diez minutos"; the bicycle is Lorena’s.
          En la playa, Camila… | está con un libro | practica natación con Lorena | prepara la comida | Lorena swims, but Camila says "Yo prefiero leer".
        `,
      }),
      test('r2', {
        title: 'Carteles y avisos',
        intro: 'Lea las frases y los carteles. ¿Qué cartel corresponde a cada frase? Hay tres carteles de más. (Read the sentences and the notices. Which notice goes with each sentence? There are three extra notices.)',
        list: `
          Hoy no funciona el metro. Por favor, tomen el autobús.
          Silencio, por favor. Hay un examen en el aula tres.
          Se alquila habitación con baño. Solo para estudiantes.
          Farmacia El Sol. Abierta las 24 horas.
          Piscina: niños menores de 12 años, siempre con un adulto.
          Prohibido comer y beber en la sala de computadoras.
          Solo hoy: dos camisas por el precio de una.
          Cerrado por vacaciones. Abrimos el 2 de septiembre.
        `,
        items: `
          Aquí puedes comprar medicinas a las tres de la mañana. | D | The pharmacy is "Abierta las 24 horas".
          Tienes que usar otro transporte. | A | The metro is not running today: "tomen el autobús".
          Es un buen día para comprar ropa. | G | You get "dos camisas" and pay for one.
          Un niño de ocho años no puede entrar solo. | E | Children under 12 must be "siempre con un adulto".
          Ahora no hay nadie, pero puedes volver otro mes. | H | It is "Cerrado por vacaciones" until 2 September.
        `,
      }),
      test('r3', {
        title: 'Anuncios para el tiempo libre',
        intro: 'Lea qué necesita cada persona y lea los anuncios. ¿Qué anuncio es bueno para cada persona? Hay tres anuncios de más. (Read what each person needs and read the adverts. Which advert is good for each person? There are three extra adverts.)',
        list: `
          Clases de guitarra. Sábados por la mañana. El profesor va a tu casa.
          Escuela de cocina Doña Rosa. Platos fáciles para todos los días. Martes y jueves, de 7 a 9 de la noche.
          Grupo Monte Alto. Caminamos por la montaña los domingos. Salimos a las 6 de la mañana. Hay que llevar agua y zapatos cómodos.
          Clases de inglés por internet. Tú decides el día y la hora. Solo necesitas una computadora.
          Club de ajedrez en la biblioteca. De lunes a viernes, de 3 a 6 de la tarde. Para niños y jóvenes. Gratis.
          Clases de natación para bebés y sus papás. Sábados a las 10 de la mañana.
          Gimnasio Fuerza. Abierto todos los días, de 5 de la mañana a 11 de la noche. Hay clases de baile.
          ¿Vas de viaje? Tu perro puede vivir en nuestra casa. Tenemos un jardín grande.
        `,
        items: `
          Lucía: “Necesito otro idioma para mi trabajo, pero viajo mucho y no puedo ir a una escuela”. | D | The classes are "por internet" and she chooses the time.
          Pedro: “Vivo solo y siempre como pan con queso. Quiero aprender, pero trabajo hasta las seis”. | B | The school teaches "Platos fáciles" from 7 in the evening.
          Señora Vega: “En julio visito a mi hija en otro país. Toby no puede ir conmigo: come mucho y sale a la calle tres veces al día”. | H | Toby is her pet, and "Tu perro puede vivir" with them.
          Andrés: “Me gustan la naturaleza y el deporte. Solo estoy libre los domingos y me levanto temprano”. | C | The group goes to the mountains "los domingos" at six in the morning.
          Tomás: “Tengo doce años. Después de la escuela quiero jugar con otros chicos, pero no tengo dinero”. | E | The chess club is for children in the afternoon and is "Gratis".
        `,
      }),
      test('r4', {
        title: 'La fiesta del barrio',
        intro: 'Lea el programa de una fiesta en España. Después, elija la respuesta correcta. (Read the programme of a local festival in Spain. Then choose the right answer.)',
        text: `
          FIESTA DEL BARRIO EL OLIVAR
          Sábado 14 de junio
          10:00 Desayuno en la plaza. Chocolate con churros: 2 euros.
          11:30 Clase de pintura para niños de 5 a 10 años. En la biblioteca.
          14:30 Comida en el parque. Paella y bebida. Adultos: 6 euros. Niños: 3 euros.
          17:00 Partido de fútbol: padres contra profesores. En el colegio.
          18:30 Película para toda la familia. En la biblioteca.
          21:00 Concierto del grupo Luna Verde. En la plaza.
          INFORMACIÓN
          Las entradas para la comida se compran en la panadería de la calle Mayor, hasta el jueves 12 de junio. El día de la fiesta no hay entradas en el parque.
          Si llueve, el concierto es en el teatro, a la misma hora.
          En el barrio no se puede aparcar ese día. Podéis venir en autobús (línea 4) o a pie.
          ¡Os esperamos!`,
        items: `
          Pablo tiene siete años. Por la mañana puede… | pintar | ver una película | jugar al fútbol | At 11:30 there is a "Clase de pintura para niños".
          Una madre come en el parque con su hijo de seis años. ¿Cuánto pagan los dos? | Nueve euros | Seis euros | Doce euros | Adults pay 6 euros and "Niños: 3 euros".
          ¿Dónde se compran las entradas para la comida? | En una tienda | En el parque | En la biblioteca | They are sold "en la panadería", a shop.
          Si hace mal tiempo, el concierto… | cambia de lugar | empieza más tarde | es otro día | With rain it "es en el teatro", at the same time.
          A las cinco de la tarde hay… | deporte | cine | música | At 17:00 there is a "Partido de fútbol".
        `,
      }),
    ],
  },
  listening: {
    minutes: 20,
    tasks: [
      test('l1', {
        title: 'Cinco conversaciones cortas',
        intro: 'Va a escuchar cinco conversaciones cortas. Elija la respuesta correcta para cada una. (You will hear five short conversations. Choose the right answer for each one.)',
        audio: `
          Voz > Conversación uno.
          Camarera > Buenas tardes, señor. ¿Qué va a tomar?
          Señor > Un té con limón, por favor.
          Camarera > ¿Y para comer? Tenemos sándwiches y pastel de chocolate.
          Señor > No, gracias. No tengo hambre.
          Voz > Conversación dos.
          Paula > Diego, la película empieza a las ocho.
          Diego > Entonces, ¿nos vemos a las siete y media en el cine?
          Paula > Mejor a las siete. Primero quiero comer algo.
          Diego > Perfecto. ¡Hasta luego!
          Voz > Conversación tres.
          Señora > Perdón, ¿hay una farmacia en esta calle, cerca del banco?
          Joven > No, en esta calle no. Hay una en la calle de la escuela, enfrente del parque.
          Señora > Enfrente del parque. Muchas gracias.
          Voz > Conversación cuatro.
          Vendedora > Hola, ¿qué buscas?
          Chico > Una camiseta azul para mi hermana.
          Vendedora > Azul no tengo. Hay una roja y una verde.
          Chico > A mi hermana no le gusta el rojo. La verde, por favor.
          Voz > Conversación cinco.
          Elena > Marcos, vamos a la piscina. ¿Vienes con nosotros?
          Marcos > Me gusta mucho la piscina, pero hoy no puedo.
          Elena > ¿Tienes que trabajar?
          Marcos > No, hoy estoy libre, pero tengo mucho sueño. Voy a dormir un poco.
        `,
        items: `
          Conversación uno. ¿Qué pide el señor? | Solo una bebida | Un té y un sándwich | Un pastel de limón | He orders "Un té con limón" and is not hungry.
          Conversación dos. ¿A qué hora se ven Paula y Diego? | A las siete | A las siete y media | A las ocho | Paula says "Mejor a las siete" and Diego agrees.
          Conversación tres. ¿Dónde hay una farmacia? | Cerca de un parque | Al lado del banco | En la misma calle | The young man says it is "enfrente del parque".
          Conversación cuatro. ¿Qué camiseta compra el chico? | La verde | La roja | La azul | There is no blue one, so he says "La verde, por favor".
          Conversación cinco. ¿Por qué no va Marcos a la piscina? | Quiere descansar | Tiene que trabajar | No le gusta nadar | He says "tengo mucho sueño" and is going to sleep.
        `,
      }),
      test('l2', {
        title: 'Cinco mensajes',
        intro: 'Va a escuchar cinco mensajes. ¿Qué frase corresponde a cada mensaje? Hay tres frases de más. (You will hear five messages. Which sentence goes with each message? There are three extra sentences.)',
        audio: `
          Voz > Mensaje uno.
          Estación > Atención, por favor. El tren de las diez no sale a las diez. Hoy sale a las once y cuarto. Gracias.
          Voz > Mensaje dos.
          Supermercado > Señores clientes, son las nueve menos diez. Cerramos a las nueve. Por favor, vayan a la caja con sus compras. Mañana abrimos a las ocho.
          Voz > Mensaje tres.
          Daniel > Hola, mamá, soy Daniel. Estoy en casa de la abuela. Hay sopa y pollo, y voy a cenar aquí con ella. Vuelvo a las diez.
          Voz > Mensaje cuatro.
          Clínica > Buenos días, señora Ríos. Llamo de la clínica. El lunes la doctora no está. ¿Puede venir usted el miércoles a la misma hora?
          Voz > Mensaje cinco.
          Radio > Buenos días a todos. Esta mañana hace sol y calor, pero después de las cuatro va a llover mucho.
        `,
        list: `
          La tienda no abre mañana.
          Una señora tiene que ir otro día.
          Un viaje empieza más tarde.
          Alguien llama desde un restaurante.
          Por la tarde es buena idea llevar paraguas.
          Alguien va a comer con una persona de su familia.
          Los clientes tienen que pagar ahora.
          Una mujer busca trabajo en una clínica.
        `,
        items: `
          Mensaje uno | C | The ten o’clock train "sale a las once y cuarto".
          Mensaje dos | G | The shop closes in ten minutes: "vayan a la caja".
          Mensaje tres | F | Daniel is at his grandmother’s and will "cenar aquí con ella".
          Mensaje cuatro | B | The clinic asks Mrs Ríos to come "el miércoles", not on Monday.
          Mensaje cinco | E | From four o’clock "va a llover mucho".
        `,
      }),
      test('l3', {
        title: 'La familia de Valeria',
        intro: 'Va a escuchar a Valeria, una chica de Ecuador. Habla de su familia. ¿Qué frase corresponde a cada persona? Hay tres frases de más. (You will hear Valeria, a girl from Ecuador. She talks about her family. Which sentence goes with each person? There are three extra sentences.)',
        audio: `
          Valeria > Hola, soy Valeria y vivo en Quito. Hoy les presento a mi familia.
          Valeria > Mi papá se llama Óscar. Es conductor de autobús y se levanta a las cuatro de la mañana.
          Valeria > Mi mamá se llama Teresa y trabaja en un banco. Es una persona muy tranquila. En las fiestas escucha a todos, pero ella casi nunca dice nada.
          Valeria > Mi hermano Mateo tiene diecinueve años. Estudia para ser médico. Por la noche toca el piano, y toca muy bien.
          Valeria > Mi hermana Sofía es pequeña: tiene seis años. Siempre está con nuestro gato.
          Valeria > Mi abuela Carmen vive con nosotros. Ella prepara el almuerzo y la cena para todos. ¡Qué rico!
          Valeria > Y mi tío Raúl vive en Canadá. Viene a Quito solo en diciembre, pero llama por teléfono todos los domingos.
        `,
        list: `
          Trabaja en un hospital.
          Sabe tocar un instrumento.
          Vive lejos de la familia.
          Empieza el día muy temprano.
          Busca trabajo en un banco.
          Cocina en casa.
          Habla muy poco.
          Juega mucho con un animal.
        `,
        items: `
          Óscar, el papá | D | He gets up "a las cuatro de la mañana".
          Teresa, la mamá | G | At parties she "casi nunca dice nada".
          Mateo, el hermano | B | In the evening he "toca el piano"; he is still a student, not a doctor.
          Carmen, la abuela | F | She "prepara el almuerzo y la cena" for everyone.
          Raúl, el tío | C | He "vive en Canadá" and only comes to Quito in December.
        `,
      }),
      test('l4', {
        title: 'Una habitación libre',
        intro: 'Va a escuchar una conversación por teléfono en España. Marta llama a Iván por una habitación. Elija la respuesta correcta. (You will hear a phone conversation in Spain. Marta calls Iván about a room. Choose the right answer.)',
        audio: `
          Iván > ¿Sí?
          Marta > Hola, me llamo Marta. Llamo por la habitación. ¿Está libre?
          Iván > Hola, Marta. Yo soy Iván. Sí, está libre desde el uno de marzo.
          Marta > ¡Qué bien! ¿Cuántas personas vivís en el piso?
          Iván > Ahora somos dos: mi amigo Hugo y yo. Contigo, tres.
          Marta > ¿Y cómo es la habitación?
          Iván > Es pequeña, pero tiene mucha luz. Hay una cama, un armario y una mesa para estudiar. El baño está al lado.
          Marta > Muy bien. ¿Cuánto cuesta?
          Iván > Trescientos euros al mes. El agua y la luz son cuarenta euros más.
          Marta > Vale. Una pregunta: tengo un perro pequeño. ¿Hay algún problema?
          Iván > Para mí, no. Me gustan los perros. Pero tengo que hablar con Hugo.
          Marta > Claro. ¿Puedo ver el piso esta semana?
          Iván > Sí. ¿Puedes venir el jueves por la tarde?
          Marta > El jueves no puedo, trabajo hasta las nueve. ¿El viernes a las seis?
          Iván > Perfecto, el viernes. Estamos en la calle del Río, número quince.
          Marta > Muchas gracias, Iván. ¡Hasta el viernes!
        `,
        items: `
          ¿Cuántas personas viven ahora en el piso? | Dos | Tres | Una | Iván says "Ahora somos dos"; Marta would be the third.
          En la habitación hay… | un lugar para estudiar | un baño pequeño | dos camas | There is "una mesa para estudiar"; the bathroom is next door.
          ¿Cuánto cuesta todo, con el agua y la luz? | 340 euros al mes | 300 euros al mes | 440 euros al mes | The room is 300 euros and water and electricity are "cuarenta euros más".
          Iván tiene que hablar con Hugo sobre… | el perro | el dinero | la habitación | Marta has a dog, and Iván says "tengo que hablar con Hugo".
          ¿Cuándo va a ver Marta el piso? | El viernes por la tarde | El jueves por la tarde | El jueves por la noche | They agree on "El viernes a las seis".
        `,
      }),
    ],
  },
  writing: {
    minutes: 25,
    tasks: [
      make('w1', {
        title: 'Un mensaje para Nico',
        prompt: `
          Usted va a visitar a su amigo Nico este sábado. Lea su mensaje y conteste a las cuatro preguntas. Escriba entre 20 y 30 palabras.
          (You are going to visit your friend Nico this Saturday. Read his message and answer the four questions. Write 20 to 30 words.)`,
        text: `
          ¡Hola! ¡Qué bien, vienes el sábado! ¿A qué hora llegas? ¿Cómo viajas: en tren, en autobús o en carro? ¿Qué quieres hacer en la ciudad? ¿Qué te gusta comer?
          Nico`,
        cues: `
          la hora
          el transporte
          los planes
          la comida
          saludo y despedida
        `,
        words: [20, 30],
        points: `
          Began with a greeting and ended with a goodbye
          Said what time you arrive
          Said how you travel, with en
          Said what you want to do, with quiero and an infinitive
          Said what you like to eat, with me gusta or me gustan
          Wrote 20 to 30 words in short, complete sentences
        `,
        sample: `
          ¡Hola, Nico! Llego el sábado a las once de la mañana. Viajo en autobús. Quiero visitar el museo y caminar por el centro. Me gusta el pescado. ¡Hasta pronto!`,
      }),
      make('w2', {
        title: 'Una postal de vacaciones',
        prompt: `
          Usted está de vacaciones. Escriba una postal a una amiga o a un amigo. Escriba entre 30 y 40 palabras.
          (You are on holiday. Write a postcard to a friend. Write 30 to 40 words.)`,
        cues: `
          dónde está y con quién
          qué tiempo hace
          qué hace por la mañana y por la noche
          qué va a hacer mañana
          saludo y despedida
        `,
        words: [30, 40],
        points: `
          Opened and closed like a postcard, for example Querida Ana and Un beso
          Said where you are and who is with you, with estoy
          Said what the weather is like, with hace or hay
          Named at least two things you do there
          Said a plan for tomorrow, with voy a or vamos a
          Joined ideas with y, pero or porque at least once
          Wrote 30 to 40 words
        `,
        sample: `
          Querida Ana:
          Estoy en Cartagena con mi hermana. Hace mucho calor y el mar es muy bonito. Por la mañana vamos a la playa y por la noche comemos pescado. Mañana vamos a visitar un museo.
          Un beso,
          Leo`,
      }),
    ],
  },
  speaking: {
    minutes: 10,
    prepare: 10,
    tasks: [
      make('s1', {
        title: 'Me presento',
        prompt: `
          Preséntese. Hable uno o dos minutos. Use las ideas de la lista.
          (Introduce yourself. Speak for one or two minutes. Use the ideas in the list.)`,
        cues: `
          su nombre y su edad
          su país y su ciudad
          su trabajo o sus estudios
          los idiomas que habla
          su familia
          sus gustos
        `,
        minutes: 2,
        points: `
          Greeted the listener and said your name
          Said your age with tengo … años
          Said where you are from and where you live
          Said what you do or study, and which languages you speak
          Said something about your family and about what you like
          Used the yo form correctly in at least five verbs
          Spoke for at least one minute without long pauses
        `,
        sample: `
          ¡Hola! Buenos días. Me llamo Emma y tengo treinta y dos años. Soy de Irlanda, pero ahora vivo en Lima, en Perú. Soy cocinera y trabajo en un restaurante pequeño en el centro. Trabajo de martes a sábado. Hablo inglés, un poco de francés y estudio español por la mañana. Mi familia vive en Irlanda: mis padres y mi hermano Jack. Él es alto, simpático y muy divertido. Me gusta mucho la música y también me gusta caminar cerca del mar. No me gusta levantarme temprano. ¡Muchas gracias!`,
      }),
      make('s2', {
        title: 'Un día normal',
        prompt: `
          Hable de un día normal en su vida. Hable dos o tres minutos. Elija tres ideas de la lista, o más.
          (Talk about a normal day in your life. Speak for two or three minutes. Choose three ideas from the list, or more.)`,
        cues: `
          la mañana: a qué hora se levanta, qué desayuna
          el trabajo o los estudios: dónde, con quién, cómo llega
          la tarde: compras, deporte, amigos
          la noche: la cena, la televisión, un libro
          el fin de semana: qué es diferente
        `,
        minutes: 3,
        points: `
          Talked about at least three ideas from the list
          Said at least two clock times correctly
          Used a reflexive verb such as me levanto or me acuesto
          Said how often you do something, with siempre, a veces or nunca
          Put the day in order with primero, después or por la noche
          Gave one reason with porque
          Spoke for at least two minutes
        `,
        sample: `
          Voy a hablar de un día normal. Me levanto a las siete y me ducho. Después desayuno café con leche y pan con queso. Siempre desayuno en casa porque es más barato.
          A las ocho y cuarto salgo de casa. Trabajo en una oficina y voy en metro. Trabajo con cinco personas y son muy amables. Comemos juntos a la una.
          Por la tarde, a veces voy al gimnasio o hago las compras. Los miércoles tengo clase de español. Por la noche preparo la cena, normalmente una sopa o una ensalada. Veo una serie y me acuesto a las once.
          Los fines de semana son diferentes. Los sábados no trabajo y me levanto tarde. Después voy al mercado con mi amiga Laura. Los domingos nunca cocino: como con mis padres.`,
      }),
      make('s3', {
        title: 'Conversación con el examinador',
        prompt: `
          Conteste a las preguntas del examinador. Después, haga usted dos preguntas al examinador sobre los mismos temas.
          (Answer the examiner’s questions. Then ask the examiner two questions about the same topics.)
          1. ¿Qué le gusta hacer en su tiempo libre?
          2. ¿Qué días y con quién?
          3. ¿Cuál es su comida favorita?
          4. ¿Prefiere comer en casa o en un restaurante? ¿Por qué?
          5. ¿Qué va a hacer este fin de semana?`,
        cues: `
          el tiempo libre
          la comida
          los planes para el fin de semana
          dos preguntas con usted
        `,
        minutes: 3,
        points: `
          Answered all five questions with more than one word
          Used me gusta or me gustan correctly
          Gave a reason with porque
          Talked about the weekend with voy a and an infinitive
          Asked two clear questions with a question word or a rising voice
          Used usted, not tú, in your questions
        `,
        sample: `
          En mi tiempo libre me gusta jugar al tenis y escuchar música. Juego al tenis los martes por la tarde con mi amigo Paul.
          Mi comida favorita es el arroz con pollo. También me gustan mucho las frutas.
          Prefiero comer en casa porque me gusta cocinar y porque los restaurantes son caros. Pero a veces como una pizza con mis amigos.
          Este fin de semana voy a visitar a mi hermana. Vamos a ir al cine y después vamos a cenar en su casa.
          Ahora tengo dos preguntas para usted. ¿Qué hace usted los domingos? ¿Y cuál es su comida favorita?`,
      }),
    ],
  },
} satisfies Exam;
