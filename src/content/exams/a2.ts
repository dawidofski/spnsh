import { make, test, type Exam } from './dsl';

/** A2 practice exam. All texts, people and firms are invented. */
export default {
  level: 'a2',
  reading: { minutes: 45, tasks: [
    test('r1', {
      title: 'Un correo de Valeria',
      intro: 'Lee el correo de Valeria a su amigo Julián y elige la respuesta correcta. (Read Valeria’s e-mail to her friend Julián and choose the right answer.)',
      text: `
        Para: Julián
        Asunto: ¡Por fin tengo casa!

        Hola, Julián:

        Perdón por no escribirte antes. Hace un mes que llegué a Mérida y todavía tengo cajas en el pasillo. Las primeras dos semanas viví en casa de una compañera de trabajo, porque el departamento no estaba listo: el dueño estaba pintando las paredes. Ahora ya estoy aquí y me encanta. Es más pequeño que el de Campeche, pero tiene un patio con un árbol de mango y los vecinos son muy amables.

        El trabajo va bien. En la clínica somos solo seis personas y todos nos ayudamos. Lo único malo es el horario: empiezo a las siete de la mañana, ¡y tú sabes que a mí me cuesta levantarme temprano! Lo bueno es que salgo a las tres y tengo la tarde libre. Los martes y los jueves voy a clases de natación, porque con este calor no puedo correr.

        Te escribo también para pedirte un favor. Mi bicicleta todavía está en tu casa. Vas a venir en mayo, ¿verdad? ¿Me la puedes traer en tu camioneta? Si no hay espacio, no hay problema: aquí puedo comprar una usada.

        Escríbeme pronto y dime qué días vas a estar aquí, porque quiero pedir permiso en el trabajo.

        Un abrazo,
        Valeria
      `,
      items: `
        ¿Dónde vivió Valeria al llegar a Mérida? | Con una persona de la clínica | Con unos vecinos muy amables | En un departamento sin pintar | She stayed with "una compañera de trabajo", and she works at the clinic.
        ¿Cómo es su departamento nuevo? | Menos grande que el anterior | Más tranquilo que el de Campeche | Bonito, pero sin espacio al aire libre | It is "más pequeño que el de Campeche", where she lived before.
        ¿Qué no le gusta de su trabajo? | La hora de entrada | Trabajar con tan poca gente | Salir tarde de la clínica | The only bad thing is that "empiezo a las siete", and she finds it hard to get up early.
        ¿Por qué va a clases de natación? | El clima no le permite correr | Quiere hacer algo con sus compañeros | Es la única actividad por la tarde | She swims because "con este calor no puedo correr".
        ¿Qué favor le pide a Julián? | Llevarle una cosa de ella | Comprarle una bicicleta usada | Pedir permiso en el trabajo | Her bicycle is at his house and she asks "¿Me la puedes traer…?".
      `,
    }),
    test('r2', {
      title: 'Cinco anuncios',
      intro: 'Lee los cinco anuncios y contesta una pregunta sobre cada uno. (Read the five notices and answer one question about each.)',
      text: `
        1. BIBLIOTECA EL ROBLE
        Del 1 al 31 de julio abrimos solo por la mañana, de 9 a 14 h. Para devolver libros por la tarde, usa el buzón que está junto a la puerta.

        2. SE ALQUILA HABITACIÓN EN VALENCIA
        En piso compartido. Tiene mucha luz, escritorio y armario. Cocina y baño para compartir con dos estudiantes. 320 euros al mes; agua y electricidad aparte. No se puede fumar.

        3. PANADERÍA LA ESPIGA (BOGOTÁ)
        Buscamos vendedor o vendedora para los fines de semana. No es necesario tener experiencia: nosotros le enseñamos. Traiga su hoja de vida a la tienda de lunes a viernes, antes de las 10 de la mañana.

        4. MUSEO DEL JUGUETE
        Entrada general: 80 pesos. Los miércoles, la entrada general cuesta 40 pesos menos. Niños menores de 6 años y maestros con credencial: gratis todos los días. Cerrado los lunes.

        5. AVISO A LOS VECINOS
        El jueves 12 no va a haber agua en el edificio entre las 8 y las 13 h, por un trabajo en la calle. Les recomendamos llenar algunas botellas la noche anterior. El ascensor va a funcionar normalmente.
      `,
      items: `
        Anuncio 1. ¿Qué se puede hacer en julio por la tarde? | Dejar un libro ya leído | Estudiar dentro de la biblioteca | Pedir libros nuevos en la puerta | In the afternoon you can "devolver libros" in the box by the door.
        Anuncio 2. Si alquilas esta habitación, … | pagas la luz además del alquiler | tienes un baño solo para ti | puedes fumar solo en la cocina | The price does not include it: "agua y electricidad aparte".
        Anuncio 3. Para pedir este trabajo hay que… | ir a la tienda por la mañana | ir a la tienda un sábado | tener experiencia como vendedor | You take your CV to the shop "antes de las 10".
        Anuncio 4. ¿Quién paga 40 pesos? | Un estudiante que va un miércoles | Una maestra que lleva su credencial | Una niña de cinco años | The general ticket is 80 pesos, but on Wednesdays it "cuesta 40 pesos menos".
        Anuncio 5. ¿Qué consejo da el aviso? | Guardar agua el miércoles | Usar la escalera el jueves | Comprar botellas de agua el jueves | The advice is to fill bottles "la noche anterior", and the work is on Thursday.
      `,
    }),
    test('r3', {
      title: 'Así aprendí a cocinar',
      intro: 'Tres personas cuentan cómo aprendieron a cocinar. Lee los textos y elige a la persona correcta. (Three people tell how they learned to cook. Read the texts and choose the right person.)',
      text: `
        ROCÍO
        De niña no me interesaba la cocina. Mi mamá cocinaba todos los días y yo solo ponía la mesa. A los veintidós años me fui a estudiar a otra ciudad y tuve que aprender sola, con videos de internet. Al principio todo me salía mal: una vez quemé una olla nueva. Ahora me encanta preparar pescado y los domingos invito a mis amigos a almorzar.

        MATEO
        Yo aprendí con mi abuelo, que tenía un restaurante pequeño cerca del puerto. Después de la escuela iba a ayudarlo: lavaba verduras y cortaba cebollas. A los quince años ya sabía hacer todos los platos. Hoy soy enfermero y no tengo mucho tiempo. Por eso, cocino el domingo para toda la semana y guardo la comida en el congelador. Solo como en restaurantes cuando estoy de vacaciones.

        IRENE
        En mi casa siempre cocinaba mi padre. Yo empecé hace solo dos años, cuando mi médica me dijo que tenía que comer mejor. Me apunté a un curso los sábados y allí conocí a Pablo, que hoy es mi pareja. Cocinamos juntos casi todas las noches. A él le salen muy bien los postres, pero yo casi nunca los pruebo: prefiero la fruta.
      `,
      items: `
        ¿Quién empezó a cocinar por su salud? | Irene | Mateo | Rocío | Her doctor told her "que tenía que comer mejor".
        ¿Quién come con sus amigos el fin de semana? | Rocío | Irene | Mateo | She says "los domingos invito a mis amigos".
        ¿Quién prepara de una vez la comida de muchos días? | Mateo | Rocío | Irene | He cooks on Sunday "para toda la semana".
        ¿Quién aprendió sin profesores y sin su familia? | Rocío | Mateo | Irene | She had to "aprender sola", with videos.
        ¿Quién cocina normalmente con otra persona? | Irene | Rocío | Mateo | She and Pablo cook: "Cocinamos juntos casi todas las noches".
      `,
    }),
    test('r4', {
      title: 'La cartera de Los Sauces',
      intro: 'Lee la historia de Amalia Quiroga y elige la respuesta correcta. (Read the story of Amalia Quiroga, who delivered the post, and choose the right answer.)',
      text: `
        Amalia Quiroga nació en 1958 en Los Sauces, un pueblo pequeño del norte de Argentina. Era la menor de cinco hermanos y su padre trabajaba en la estación de tren. De niña, Amalia pasaba las tardes allí: miraba a los viajeros e imaginaba sus historias. Quería ser maestra, pero en el pueblo no había escuela secundaria y su familia no tenía dinero para mandarla a la ciudad.

        A los diecinueve años encontró trabajo en el correo. Fue la primera mujer cartera de la zona y, al principio, algunos vecinos decían que no iba a poder hacerlo. El camino era largo: todos los días hacía veinte kilómetros en bicicleta, con lluvia o con sol. En muchas casas vivían personas mayores que no sabían leer. Amalia les leía las cartas y, a veces, también les escribía la respuesta.

        En 1994 la estación cerró. El edificio estuvo vacío muchos años y a Amalia le daba tristeza verlo así. Cuando dejó de trabajar, en 2018, tuvo una idea: abrir allí un pequeño museo con cartas antiguas. Habló con la municipalidad, que le dio permiso, pero no dinero. Entonces los vecinos la ayudaron: unos pintaron las paredes, otros limpiaron las salas y casi todos buscaron cartas viejas en sus casas.

        El museo abrió un año después. Hoy tiene más de seiscientas cartas y recibe visitas de todo el país. Lo que más le gusta al público es una mesa con papel y lápices: allí cada visitante puede escribir una carta a mano y Amalia la lleva al correo. “Hoy todos escribimos mensajes en el teléfono”, dice ella, “pero nadie los guarda en una caja. Una carta, en cambio, se guarda toda la vida”.
      `,
      items: `
        ¿Por qué Amalia no fue maestra? | No pudo seguir estudiando | Prefería trabajar en la estación | No le gustaba ir a la escuela | There was no secondary school and her family "no tenía dinero para mandarla" to the city.
        ¿Qué pensaban algunos vecinos cuando Amalia empezó a trabajar? | Que el trabajo era demasiado difícil para ella | Que era mejor hacer el camino en bicicleta | Que una cartera tenía que saber escribir bien | They said that "no iba a poder hacerlo".
        ¿Qué hacía Amalia por las personas mayores? | Les contaba qué decían sus cartas | Les enseñaba a leer y a escribir | Les compraba papel para sus cartas | They could not read, so "Amalia les leía las cartas".
        ¿Qué hizo la municipalidad por el museo? | Dijo que sí a la idea | Pagó la pintura de las paredes | Buscó cartas antiguas en el pueblo | It gave her "permiso, pero no dinero".
        Según Amalia, ¿qué tiene de especial una carta? | La gente la tiene durante muchos años | Se escribe más despacio que un mensaje | Cuenta cosas más personales que un mensaje | She says that a letter "se guarda toda la vida".
      `,
    }),
  ] },
  listening: { minutes: 30, tasks: [
    test('l1', {
      title: 'Cinco conversaciones cortas',
      intro: 'Escucha cinco conversaciones y contesta una pregunta sobre cada una. (Listen to five conversations and answer one question about each.)',
      audio: `
        Voz > Conversación uno.
        Clara > Buenas tardes. Compré esta camisa azul ayer y me queda pequeña.
        Vendedor > ¿Quiere una talla más grande?
        Clara > Sí, por favor, pero del mismo color.
        Vendedor > Lo siento, en azul no me queda ninguna. En la talla grande la tengo en verde y en blanco.
        Clara > Entonces prefiero la blanca.
        Voz > Conversación dos.
        Hugo > ¿Vienes al cine esta noche?
        Elena > No puedo, mañana tengo un examen.
        Hugo > ¿Y el viernes?
        Elena > El viernes ceno con mis padres. ¿Qué tal el sábado?
        Hugo > El sábado es perfecto. Compro las entradas ahora.
        Voz > Conversación tres.
        Doctora > Buenos días, Ramiro. ¿Qué le pasa?
        Ramiro > Me duele mucho la espalda desde hace tres días.
        Doctora > ¿Se cayó?
        Ramiro > No. Ayudé a mi hermana a cambiarse de casa y llevé cajas muy grandes todo el día.
        Voz > Conversación cuatro.
        Turista > Disculpe, ¿la terminal de autobuses está lejos?
        Señora > Caminando, unos cuarenta minutos. Mejor tome el metro, son solo tres estaciones.
        Turista > ¿Y en taxi?
        Señora > No, a esta hora hay mucho tráfico.
        Voz > Conversación cinco.
        Nuria > ¿Qué hacemos para el cumpleaños de papá? ¿Le compramos un reloj?
        Óscar > Ya tiene dos. ¿Y si vamos con él al teatro?
        Nuria > En el teatro siempre se duerme.
        Óscar > Es verdad. ¿Y una cena en casa? Tú haces la carne y yo, el postre.
        Nuria > ¡Eso sí le va a gustar!
      `,
      items: `
        Conversación 1. ¿Qué camisa se lleva Clara al final? | Una blanca más grande | Una azul más grande | Una verde más grande | There is no blue one in her size, so "prefiero la blanca".
        Conversación 2. ¿Cuándo van a ir al cine Hugo y Elena? | El sábado | El viernes | Esta noche | Hugo says "El sábado es perfecto".
        Conversación 3. ¿Por qué le duele la espalda a Ramiro? | Llevó muchas cosas grandes | Se cayó en su casa | Durmió mal tres noches | He helped his sister move and "llevé cajas muy grandes".
        Conversación 4. Según la señora, ¿cómo es mejor ir a la terminal? | En metro | En taxi | A pie | She says "Mejor tome el metro".
        Conversación 5. ¿Qué van a hacer los hermanos para su padre? | Cocinar para él | Comprarle un reloj | Llevarlo al teatro | They choose "una cena en casa": Nuria makes the meat and Óscar the dessert.
      `,
    }),
    test('l2', {
      title: 'Anuncios de radio y avisos',
      intro: 'Escucha cinco anuncios y avisos y contesta una pregunta sobre cada uno. (Listen to five adverts and announcements and answer one question about each.)',
      audio: `
        Voz > Anuncio uno.
        Locutora > ¿Su perro necesita un baño? En Patitas Limpias lo bañamos y le cortamos el pelo mientras usted hace las compras. Estamos dentro del mercado central. Este mes, el primer baño cuesta doscientos pesos y el segundo, solo cien.
        Voz > Anuncio dos.
        Empleado > Atención, pasajeros del autobús a Puebla. El autobús de las cuatro y media tiene un problema mecánico y va a salir a las cinco y cuarto, de la misma puerta. Si no quieren esperar, pueden cambiar su boleto en la taquilla tres.
        Voz > Anuncio tres.
        Profesora > ¿Quieres aprender a bailar? La escuela Compás empieza sus cursos el lunes. Hay clases para principiantes por la tarde y para gente con experiencia por la noche. La primera clase es gratis, pero tienes que reservar tu plaza en nuestra página web.
        Voz > Anuncio cuatro.
        Encargado > Estimados clientes, nuestro supermercado cierra en quince minutos. Por favor, lleven sus compras a la caja. Mañana es feriado y solo vamos a abrir de nueve a una. El lunes volvemos al horario normal.
        Voz > Anuncio cinco.
        Presentador > Esta noche, a las nueve, en Radio Cumbre, escuchen Voces del barrio. Nuestra invitada es Marta Ledesma, que dejó su trabajo de abogada para hacer helados. Ella nos va a contar cómo empezó y va a contestar sus preguntas por teléfono.
      `,
      items: `
        Anuncio 1. ¿Qué oferta hay este mes? | El segundo baño es más barato | El corte de pelo es gratis | La comida para perros cuesta menos | The first bath costs two hundred pesos "y el segundo, solo cien".
        Anuncio 2. ¿Qué pasa con el autobús a Puebla? | Sale más tarde | Sale de otra puerta | No sale hoy | Its time changes from half past four: "a las cinco y cuarto".
        Anuncio 3. ¿Qué hay que hacer para ir a la primera clase? | Reservar por internet | Pagar en la escuela | Tener un poco de experiencia | You have to book "en nuestra página web".
        Anuncio 4. ¿Qué pasa mañana en el supermercado? | Abre menos horas | Está cerrado todo el día | Cierra quince minutos antes | It is a holiday: "de nueve a una" only.
        Anuncio 5. ¿Quién es Marta Ledesma? | Una mujer que cambió de profesión | Una abogada que contesta preguntas sobre leyes | La persona que presenta el programa | She "dejó su trabajo de abogada" to make ice cream.
      `,
    }),
    test('l3', {
      title: 'Después de las vacaciones',
      intro: 'Daniela y Andrés hablan de sus vacaciones. Escucha y elige: ¿Daniela, Andrés o ninguno de los dos? (Daniela and Andrés talk about their holidays. Listen and choose: Daniela, Andrés or neither of them?)',
      audio: `
        Daniela > ¡Hola, Andrés! ¿Cómo te fue en las vacaciones?
        Andrés > Bien, gracias. Fui a la costa con mi hermano. ¿Y tú? ¿Saliste de la ciudad?
        Daniela > Sí, pasé una semana en la montaña, en casa de mis tíos. Caminé todos los días.
        Andrés > ¡Qué bien! Nosotros no caminamos nada. Queríamos descansar, pero al lado del hotel había una discoteca y casi no dormí.
        Daniela > ¡Qué lástima! ¿Y qué hiciste?
        Andrés > Hablé con la recepcionista y nos cambió de habitación, pero el ruido era igual.
        Daniela > Pues en casa de mis tíos no se oía nada. Eso sí, por la noche hacía mucho frío y yo solo llevaba una chaqueta delgada. Mi tía me prestó un abrigo.
        Andrés > En la costa hizo un calor terrible. ¿Y comiste bien?
        Daniela > ¡Riquísimo! Mi tío me dio la receta de su sopa de papa. ¿Quieres venir el sábado a probarla?
        Andrés > Me encanta la idea, pero el sábado trabajo. ¿Puede ser el domingo?
        Daniela > Claro, el domingo al mediodía.
        Andrés > Perfecto. Yo llevo un helado y te enseño mis fotos.
        Daniela > ¡Qué bueno! Yo no tomé ninguna. Olvidé el teléfono en mi casa y, la verdad, fue lo mejor del viaje.
      `,
      items: `
        ¿Quién durmió mal en las vacaciones? | Andrés | Daniela | Ninguno de los dos | He says that next to the hotel there was a club and "casi no dormí".
        ¿Quién usó ropa de otra persona? | Daniela | Andrés | Ninguno de los dos | Her aunt lent her a coat: "me prestó un abrigo".
        ¿Quién estuvo en un hotel tranquilo? | Ninguno de los dos | Daniela | Andrés | Andrés’s hotel was noisy, and Daniela stayed "en casa de mis tíos".
        ¿Quién tiene que trabajar el fin de semana? | Andrés | Daniela | Ninguno de los dos | He cannot come on Saturday: "el sábado trabajo".
        ¿Quién pasó las vacaciones sin teléfono? | Daniela | Andrés | Ninguno de los dos | She says "Olvidé el teléfono en mi casa".
      `,
    }),
    test('l4', {
      title: 'Mensajes de voz',
      intro: 'Escucha cinco mensajes de voz. ¿Qué frase corresponde a la persona que habla? Hay tres frases que no necesitas. (Listen to five voice messages. Which sentence fits the person who is speaking? There are three sentences that you do not need.)',
      audio: `
        Voz > Mensaje uno.
        Beatriz > Hola, Tomás, soy Beatriz. Estoy abajo, en la puerta, pero el timbre no funciona. ¿Me abres, por favor? Hace frío y llevo la torta en las manos.
        Voz > Mensaje dos.
        Fabián > Buenas tardes, señora Rivera. Le hablo del taller. Su carro ya funciona perfectamente. El arreglo costó menos de lo que pensábamos. Puede recogerlo hoy hasta las siete.
        Voz > Mensaje tres.
        Inés > Hola, Paula. Creo que ayer me dejé las gafas en tu coche, en el asiento de atrás. ¿Puedes mirar si están allí? Las necesito para trabajar.
        Voz > Mensaje cuatro.
        Gustavo > Hola, Lucía. La reunión terminó muy tarde y ahora estoy esperando el tren. Cenen ustedes sin mí y guárdenme un plato, por favor.
        Voz > Mensaje cinco.
        Consuelo > Buenos días, señor Peña. Llamo de la clínica dental. La doctora está de viaje el martes y no puede verlo ese día. ¿Puede venir el jueves a la misma hora?
      `,
      list: `
        Quiere cambiar el día de una cita.
        Va a comer después que los demás.
        Invita a alguien a cenar en su casa.
        No puede entrar en un edificio.
        Está buscando algo que perdió.
        Tuvo un accidente en la calle.
        Dice que una cosa ya está lista.
        Quiere comprar unas gafas nuevas.
      `,
      items: `
        Mensaje 1 | D | Beatriz is outside and "el timbre no funciona".
        Mensaje 2 | G | Fabián calls from the garage: "Su carro ya funciona perfectamente".
        Mensaje 3 | E | Inés thinks she left something: "me dejé las gafas".
        Mensaje 4 | B | Gustavo is late and says "guárdenme un plato".
        Mensaje 5 | A | Consuelo offers another day: "¿Puede venir el jueves…?".
      `,
    }),
  ] },
  writing: { minutes: 45, tasks: [
    make('w1', {
      title: 'Una fiesta en casa de Camila',
      prompt: 'Lee el mensaje de tu amiga Camila y contéstale. Escribe entre 50 y 60 palabras. (Read the message from your friend Camila and answer it. Write 50 to 60 words.)',
      text: `
        ¡Hola!
        ¿Cómo estás? ¡Ya tengo casa nueva! El sábado a las siete de la tarde hago una fiesta para celebrarlo y quiero invitarte. ¿Puedes venir? ¿A qué hora vas a llegar? Cada persona va a traer algo de comer: ¿qué quieres traer tú? Si tienes alguna pregunta, escríbeme.
        Un beso,
        Camila
      `,
      cues: `
        Saluda y da las gracias por la invitación.
        Di si puedes ir y a qué hora llegas.
        Explica qué vas a llevar.
        Haz una pregunta sobre la fiesta o la casa.
        Despídete.
      `,
      words: [50, 60],
      points: `
        Greeted Camila and thanked her for the invitation
        Said whether you can come and at what time
        Said what food you will bring
        Asked at least one question about the party or the house
        Joined ideas with words like “porque”, “pero” or “también”
        Used the right forms for plans (“voy a llevar”, “puedo ir”)
        Finished with a friendly goodbye and your name
      `,
      sample: `
        Hola, Camila:
        ¡Muchas gracias por la invitación! Claro que puedo ir, pero voy a llegar a las ocho, porque el sábado trabajo hasta las siete. Voy a llevar una ensalada y también un pastel de chocolate. ¿Puedo ir con mi hermana? Está pasando unos días conmigo y quiere conocerte.
        ¡Hasta el sábado! Un abrazo,
        Alex
      `,
    }),
    make('w2', {
      title: 'Un viaje con problemas',
      prompt: 'Escribe un texto para la página de viajes de tu escuela: cuenta un viaje en el que tuviste un problema. Escribe entre 70 y 80 palabras. (Write a text for your school’s travel page: tell the story of a trip on which you had a problem. Write 70 to 80 words.)',
      cues: `
        Cuándo y adónde fuiste, y con quién
        Cómo era el lugar o qué tiempo hacía
        Qué problema tuviste
        Qué hiciste para solucionarlo
        Cómo terminó el viaje y qué piensas ahora
      `,
      words: [70, 80],
      points: `
        Said when, where and with whom you travelled
        Described the place, the weather or how you felt with the imperfect (“hacía”, “era”, “estaba”)
        Explained one clear problem and what you did about it
        Used at least four verbs in the preterite (“fui”, “llegamos”)
        Put the events in order with words like “primero”, “después” or “al final”
        Ended with how the trip finished or what you think now
      `,
      sample: `
        El verano pasado fui a la playa con dos amigas. Hacía sol y estábamos muy contentas, pero después de una hora el autobús se paró. Primero esperamos mucho tiempo, pero no vino otro autobús. Entonces caminamos hasta un pueblo y allí llamamos a un taxi. El conductor era muy simpático. Al final llegamos al hotel de noche, cansadas pero felices. No vimos el mar ese día, pero fue una aventura. ¡Ahora siempre llevo agua y comida!
      `,
    }),
  ] },
  speaking: { minutes: 12, prepare: 12, tasks: [
    make('s1', {
      title: 'Mi barrio',
      prompt: 'Habla de tu barrio durante tres minutos. Usa las ideas de la lista. (Talk about your neighbourhood for three minutes. Use the ideas in the list.)',
      cues: `
        Dónde está y cómo es
        Qué tiendas, parques o servicios hay
        Cómo son los vecinos
        Qué haces allí normalmente
        Cómo era antes y qué cambió
        Qué te gusta más y qué te gusta menos
      `,
      minutes: 3,
      points: `
        Said where the neighbourhood is and described it
        Named at least three places or services in it
        Said what you usually do there
        Compared the past and the present (“antes había”, “ahora hay”)
        Gave an opinion with a reason (“me gusta porque…”)
        Used “ser”, “estar” and “hay” correctly
        Kept talking and joined your sentences without reading
      `,
      sample: `
        Voy a hablar de mi barrio. Se llama El Molino y está en el sur de la ciudad, a veinte minutos del centro en autobús. No es muy grande, pero tiene de todo: un mercado, una farmacia, dos cafés y un parque con muchos árboles.
        Vivo allí desde hace seis años. Mis vecinos son muy amables y nos ayudamos siempre. Por ejemplo, la señora del primer piso cuida a mi gato cuando viajo. Los sábados suelo ir al mercado y después tomo un café con mi hermano.
        Antes el barrio era más tranquilo. Había menos carros y los niños jugaban en la calle. Hace dos años abrieron un centro comercial y ahora hay mucho tráfico.
        Lo que más me gusta es el parque, porque puedo correr por la mañana. Lo que menos me gusta es el ruido por la noche. Pero estoy contento y no quiero vivir en otro lugar.
      `,
    }),
    make('s2', {
      title: 'En la parada, bajo la lluvia',
      prompt: 'Lee la descripción de la escena. Di qué está pasando e imagina la historia: quiénes son, qué pasó antes y qué va a pasar después. Habla dos o tres minutos. (Read the description of the scene. Say what is happening and imagine the story: who the people are, what happened before and what will happen next. Talk for two or three minutes.)',
      text: `
        Es de noche y está lloviendo. En una parada de autobús hay una mujer joven con una maleta roja muy grande. No tiene paraguas y lleva ropa de verano. Está mirando su teléfono con cara de preocupación. A su lado, un señor mayor con un paraguas negro le está diciendo algo y señala un café que está enfrente. En la calle no hay ningún autobús.
      `,
      cues: `
        Qué lugar es y qué tiempo hace
        Cómo son las personas, qué ropa llevan y qué están haciendo
        Quiénes son y de dónde viene la mujer
        Qué problema tiene y cómo se siente
        Qué le está diciendo el señor
        Qué va a pasar después
      `,
      minutes: 3,
      points: `
        Said where the people are and what the weather is like
        Described both people: age, clothes or things they have
        Said what they are doing now (“está mirando”)
        Imagined what happened before, with the past
        Said what will happen next (“va a…” or the future)
        Used words for guessing, such as “creo que” or “quizás”
      `,
      sample: `
        En esta escena es de noche y está lloviendo mucho. Hay dos personas en una parada de autobús. La mujer es joven y lleva una maleta roja muy grande. El señor es mayor y tiene un paraguas negro.
        La mujer está mirando su teléfono y parece preocupada. Creo que viene de un país donde hace calor, porque lleva ropa de verano. Llegó esta tarde en avión y tomó un autobús, pero se equivocó de parada. Ahora está cansada y tiene frío, y su teléfono casi no tiene batería.
        El señor vive cerca y quiere ayudarla. Le está diciendo: “El último autobús ya pasó. ¿Por qué no espera en ese café? Allí puede llamar a alguien”.
        Creo que la mujer va a ir al café con él. Va a tomar un té y va a llamar a su prima. Después su prima llegará en coche y las dos le darán las gracias al señor.
      `,
    }),
    make('s3', {
      title: 'Perdí mi mochila',
      prompt: `
        Ayer viajaste en autobús y dejaste allí tu mochila. Hoy vas a la oficina de la empresa. Habla con el empleado, contesta sus preguntas y pregunta lo que necesitas saber. (Yesterday you travelled by bus and left your backpack behind. Today you go to the company’s office. Talk to the clerk, answer the questions and ask what you need to know.)
        El empleado te dice:
        1. Buenos días, ¿en qué puedo ayudarle?
        2. ¿En qué autobús viajó y a qué hora?
        3. ¿Cómo es la mochila? ¿Qué había dentro?
        4. ¿Dónde la dejó exactamente?
        5. Ahora mismo no la tenemos aquí. ¿Me deja su nombre y su teléfono?
        6. ¿Tiene alguna pregunta?
      `,
      cues: `
        Saluda y explica el problema.
        Di qué autobús tomaste y cuándo.
        Describe la mochila y las cosas que había dentro.
        Pregunta cuándo te van a llamar y el horario de la oficina.
        Da las gracias y despídete.
      `,
      minutes: 4,
      points: `
        Greeted the clerk and explained the problem
        Said which bus you took and when
        Described the backpack: colour, size and what was in it
        Asked at least two questions of your own
        Used “usted” with the clerk
        Used the past correctly (“viajé”, “dejé”, “había”)
        Thanked the clerk and said goodbye
      `,
      sample: `
        Empleado: Buenos días, ¿en qué puedo ayudarle?
        Tú: Buenos días. Ayer dejé mi mochila en un autobús de su empresa y quisiera saber si la tienen.
        Empleado: ¿En qué autobús viajó y a qué hora?
        Tú: En el autobús a Toluca. Salió a las cinco de la tarde y llegó a las seis y media.
        Empleado: ¿Cómo es la mochila? ¿Qué había dentro?
        Tú: Es azul, no muy grande, con un bolsillo negro. Había un libro, unas llaves y un suéter gris.
        Empleado: ¿Dónde la dejó exactamente?
        Tú: Debajo de mi asiento, el número doce. Estaba hablando por teléfono y la olvidé.
        Empleado: Ahora mismo no la tenemos aquí. ¿Me deja su nombre y su teléfono?
        Tú: Claro, aquí los tiene. ¿Cuándo me van a llamar?
        Empleado: Mañana por la mañana. ¿Tiene alguna pregunta?
        Tú: Sí. ¿A qué hora cierra la oficina?
        Empleado: A las ocho.
        Tú: Perfecto. Muchas gracias por su ayuda. ¡Hasta mañana!
      `,
    }),
  ] },
} satisfies Exam;
