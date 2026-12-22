import { make, test, type Exam } from './dsl';

/** B1 practice exam. All texts, people, places and studies are invented. */
export default {
  level: 'b1',
  reading: { minutes: 70, tasks: [
    test('rr1', {
      title: 'Talleres para todos',
      intro: 'Seis personas buscan una actividad en el centro cultural Los Almendros. Lea lo que necesita cada una y elija el taller más adecuado (A–I). Sobran tres talleres.',
      list: `
        Fotografía con el celular. Cuatro sábados, de nueve a doce. Aprenda a contar historias con imágenes. No hace falta cámara: basta con su teléfono. Salimos a la calle desde el primer día y al final exponemos las mejores fotos en la entrada del centro. A partir de catorce años.
        Un huerto en su ventana. Un solo domingo, de diez a dos. Le enseñamos a cultivar tomates, lechugas y hierbas en muy poco espacio. La tierra y las semillas están incluidas en el precio, y usted se lleva a casa su primera maceta. No se admiten menores de doce años.
        Cocinar sin complicaciones. Martes y jueves, a las siete y media de la noche. Platos fáciles y económicos para toda la semana. Es un curso para adultos que nunca han usado un horno. No tiene que comprar nada: los ingredientes están incluidos. Cada noche se llevará la cena hecha.
        Manos a la masa. Sábados por la mañana. Pan, pizza y galletas para niños a partir de seis años, siempre acompañados por un adulto. Al final compartimos lo que hemos preparado y tomamos un chocolate caliente. Venga con ropa cómoda y muchas ganas de ensuciarse.
        Su bicicleta, como nueva. Miércoles por la mañana. Traiga su bicicleta y aprenda a cambiar una rueda, ajustar los frenos y limpiar la cadena. Las herramientas las ponemos nosotros. El último día hacemos juntos una ruta corta por la orilla del río. A partir de dieciséis años.
        Club de escritura. Miércoles a las nueve de la noche, por videollamada. Cada semana leemos los cuentos de dos participantes y los comentamos entre todos, con respeto y buen humor. Basta con tener conexión a internet. No es necesario venir al centro.
        Teatro para empezar. Lunes y miércoles, de seis a ocho de la tarde. Juegos, voz y movimiento para perder la vergüenza delante de otras personas. Los grupos son pequeños y no se pide experiencia. En diciembre presentamos una obra corta.
        Carpintería básica. De lunes a jueves, de nueve a once de la mañana, durante tres semanas. Diseñe y construya una silla, una mesa pequeña o un estante. Usted trae la madera; las herramientas son del centro. No hace falta tener experiencia.
        Radio en casa. Sábados y domingos por la tarde. Aprenda a grabar su propio programa: cómo hablar con claridad, elegir la música y hacer entrevistas. Trabajamos sin público, en un pequeño estudio, y después publicamos los programas en nuestra página web. A partir de quince años.
      `,
      items: `
        Paola tiene una hija de ocho años. Entre semana casi no se ven, así que busca algo que puedan hacer las dos juntas el fin de semana. | D | It takes children “a partir de seis años” with an adult, on Saturdays; the other weekend workshops have a higher minimum age.
        Don Ernesto está jubilado y tiene libres las mañanas. Le gusta trabajar con las manos y quiere hacerle un mueble a su nieta. | H | In the mornings you can build “una silla, una mesa pequeña”.
        Noelia vive en un departamento sin jardín. Le gustaría comer verduras plantadas por ella, pero solo puede dedicarle un día al curso. | B | It is “un solo domingo” and teaches you to grow food “en muy poco espacio”.
        Ramiro tiene que presentar proyectos ante sus clientes y se pone muy nervioso cuando todos lo miran. Los fines de semana los pasa fuera de la ciudad. | G | It helps you “perder la vergüenza” in front of others, on Mondays and Wednesdays.
        Iván acaba de irse a vivir solo. Come todos los días en restaurantes y gasta demasiado. Trabaja de lunes a sábado hasta las seis. | C | It teaches “platos fáciles y económicos” on weekday evenings, after he finishes work.
        Lucero inventa historias y quiere saber qué piensan otras personas de ellas. Vive lejos del centro y de noche no tiene transporte. | F | The stories are discussed “por videollamada”, so she does not have to travel.
      `,
    }),
    test('rr2', {
      title: 'Una biblioteca sin libros',
      intro: 'Lea el artículo y elija la respuesta correcta para cada pregunta.',
      text: `
        En el barrio Las Acacias hay una biblioteca donde nadie pregunta por novelas. En sus estantes se encuentran taladros, máquinas de coser, carpas, guitarras y hasta una máquina para hacer helados. Se llama La Prestadora y funciona desde hace cuatro años en una antigua panadería que llevaba mucho tiempo cerrada.

        La idea se le ocurrió a Julia Barrientos, profesora de Matemáticas, el día en que tuvo que colgar un cuadro en su nueva casa. «No quería comprar un taladro para usarlo cinco minutos. Toqué la puerta de seis vecinos y descubrí que cuatro tenían uno, casi siempre guardado en su caja», recuerda. Entonces pensó que el barrio no necesitaba más objetos, sino una forma sencilla de compartirlos.

        Al principio, Julia y dos amigos pidieron a la gente las cosas que ya no usaba. Esperaban recibir unas treinta, pero en un mes habían reunido más de doscientas. El problema no fue, por lo tanto, encontrar objetos, sino ponerlos a funcionar: muchos estaban rotos y ninguno de los tres sabía repararlos. Los salvó don Aurelio, un electricista jubilado que un día entró solo para mirar y se quedó. Hoy dirige un pequeño taller donde enseña a los jóvenes a arreglar lo que llega dañado.

        Para usar el servicio hay que hacerse socio. No se paga con dinero: cada persona ofrece dos horas al mes para atender a los usuarios, limpiar o explicar cómo funciona una máquina. Los préstamos duran una semana. Si alguien devuelve algo tarde, no recibe una multa, pero tiene que esperar quince días antes de llevarse otra cosa. «Casi nunca ocurre», asegura Julia. «Cuando sabes que tu vecina necesita la carpa para sus vacaciones, la traes a tiempo».

        Lo que más sorprende a los fundadores no es el ahorro. Según una encuesta que hicieron entre los socios, la mayoría llegó por primera vez para gastar menos, pero sigue yendo por otra razón: allí ha conocido a gente con la que antes solo se cruzaba en la calle. De la biblioteca han salido un coro, un equipo de fútbol y hasta una boda.

        Varios barrios quieren copiar el proyecto, y una empresa le ha propuesto a Julia abrir diez locales iguales. Ella ha dicho que no. Prefiere que cada grupo de vecinos cree su propia biblioteca, con sus propias reglas, y les ofrece sus consejos gratis. «Es posible que algunas no funcionen», reconoce, «pero es importante que la gente sienta que el lugar es suyo».
      `,
      items: `
        Julia tuvo la idea de la biblioteca cuando… | vio que varios vecinos tenían la misma herramienta sin usar | se le rompió el taladro que había comprado para su nueva casa | supo que la panadería del barrio iba a quedarse vacía | Four of six neighbours had a drill “casi siempre guardado en su caja”.
        ¿Qué dificultad tuvieron los fundadores al empezar? | Había que arreglar muchas cosas. | Recibieron menos objetos de los que esperaban. | Los vecinos no querían prestar sus cosas. | “Muchos estaban rotos” and none of the three could repair them.
        Don Aurelio… | llegó al proyecto por curiosidad | creó la biblioteca junto con Julia | aprendió electricidad en el taller | He came in “solo para mirar” and stayed.
        ¿Qué tienen que hacer los socios? | Dedicar parte de su tiempo a la biblioteca. | Pagar una pequeña cantidad de dinero cada mes. | Llevar un objeto propio cada dos semanas. | Each member “ofrece dos horas al mes”.
        Según la encuesta, ¿por qué sigue yendo la mayoría de los socios? | Por las relaciones que han hecho. | Porque así gastan menos dinero. | Porque pueden cantar o practicar deporte. | Most have met people there; saving money was only why they came “por primera vez”.
        Julia no aceptó la propuesta de la empresa porque… | prefiere que los vecinos de cada lugar se organicen a su manera | piensa que diez locales son demasiados para un solo barrio | la empresa no quería pagarle por sus consejos | She prefers each group to have a library “con sus propias reglas”.
      `,
    }),
    test('rr3', {
      title: 'De la ciudad al pueblo',
      intro: 'Tres personas cuentan cómo es su vida desde que se fueron a vivir a un pueblo de España. Lea los textos y diga a quién corresponde cada pregunta: a Marta, a Iván o a Rocío.',
      text: `
        MARTA
        Me vine al pueblo de mis abuelos hace tres años, cuando mi empresa me permitió trabajar desde casa. De niña pasaba aquí los veranos, así que pensé que sería fácil. Y lo fue, pero solo en agosto. En invierno las tardes son larguísimas y al principio me sentía muy sola. Ahora organizo el cineclub del ayuntamiento, conozco a medio pueblo y estoy mucho mejor. Lo que peor llevo es la conexión: cuando hay tormenta, me quedo sin internet y tengo que llamar a mis clientes para dejar las reuniones para otro día. Aun así, no me voy: por lo que pagaba por una habitación en la ciudad, aquí tengo una casa con patio y tres habitaciones.

        IVÁN
        Yo no tenía ninguna relación con este lugar. Mi mujer y yo buscábamos un local para abrir una quesería y lo encontramos por un anuncio. El primer año fue duro: hicimos mal los números y estuvimos a punto de cerrar. Nos salvaron los vecinos, que nos compraban aunque el queso todavía no era muy bueno. Hoy lo vendemos en varias tiendas de la zona. Mi hija, que no quería venir, es ahora la que menos ganas tiene de marcharse. ¿Lo malo? Que para cualquier cosa hay que coger el coche: el médico, el instituto, el dentista… Hay semanas en que paso más horas conduciendo que haciendo queso.

        ROCÍO
        Yo vine por salud. Mi médica me había dicho que tenía que llevar una vida más tranquila, y pedí plaza de maestra en una escuela con once alumnos de todas las edades. Dormir sin ruido me cambió en dos semanas: dejé de tomar pastillas y volví a tener ganas de leer. Eso sí, me costó aceptar que aquí no hay secretos: si una tarde no salgo a pasear, alguien llama a la puerta para preguntar si estoy enferma. Ahora hasta me hace gracia. El curso que viene volveré a la ciudad, porque mi madre es mayor y me necesita. Me da pena, pero no creo que sea para siempre.
      `,
      items: `
        ¿Quién va a dejar el pueblo dentro de poco? | Rocío | Marta | Iván | She says “volveré a la ciudad” next school year.
        ¿Quién tuvo problemas de dinero al principio? | Iván | Rocío | Marta | They got the figures wrong and were “a punto de cerrar”.
        ¿Quién conocía ya el pueblo antes de mudarse? | Marta | Iván | Rocío | As a child she “pasaba aquí los veranos”.
        ¿Quién tuvo que acostumbrarse a que los vecinos estén pendientes de su vida? | Rocío | Iván | Marta | She found it hard to accept that “aquí no hay secretos”.
        ¿Quién se queja del tiempo que pierde en la carretera? | Iván | Marta | Rocío | Some weeks he spends “más horas conduciendo” than making cheese.
        ¿Quién tiene que cambiar a veces sus citas de trabajo por el mal tiempo? | Marta | Rocío | Iván | In a storm she loses the internet and has to “dejar las reuniones para otro día”.
      `,
    }),
    test('rr4', {
      title: 'La radio del recreo',
      intro: 'Lea el texto, del que se han quitado seis frases. Decida qué frase (A–H) va en cada hueco. Sobran dos frases.',
      text: `
        Hace dos años, la hora del recreo era muy silenciosa en el colegio Los Nogales. Los alumnos salían al patio, se sentaban en el suelo y miraban el celular. [1] A Teresa Vidal, la profesora de Lengua, le preocupaba aquella situación. Algunos profesores querían prohibir los teléfonos. Ella, en cambio, pensaba que era mejor ofrecer a los chicos algo más interesante que una pantalla.

        Un día, mientras ordenaba la sala de profesores, Teresa encontró en un armario un micrófono viejo y dos parlantes. [2] Entonces preguntó en clase quién quería ayudarla a hacer un programa de radio para el recreo. Solo levantaron la mano tres alumnos. [3] Esa misma tarde, los cuatro eligieron los temas, hicieron una lista de canciones y escribieron el primer guion. El programa se llamaba «Veinte minutos», que es lo que dura el recreo, y tenía noticias del colegio, un chiste y dos canciones.

        El estreno fue un desastre. Los tres chicos estaban tan nerviosos que se les olvidó encender el micrófono y estuvieron cinco minutos hablando para nadie. [4] Pero Teresa los convenció de intentarlo otra vez, y al día siguiente todo salió bien. En el patio, por fin, se oyeron risas, y algunos alumnos se acercaron para ver de dónde salía la música.

        Poco a poco, el programa fue creciendo. Una alumna empezó a entrevistar a las personas que trabajan en el colegio y que casi nadie conoce. [5] Gracias a aquella conversación, ahora hay partidas todos los viernes en la biblioteca, y él mismo enseña a los principiantes. Otro alumno, muy tímido, prefirió escribir cuentos de miedo en varios capítulos. Los lee una compañera, y todo el mundo quiere saber cómo terminan.

        Hoy participan en la radio cuarenta estudiantes, y siempre hay alguno esperando para entrar en el equipo. Teresa ya no elige los temas ni corrige los textos: solo escucha desde la ventana. [6] Los teléfonos no han desaparecido del patio, pero ahora sirven también para otra cosa: para mandar mensajes al programa y pedir canciones.
      `,
      list: `
        Nadie sabía de quién eran, pero todavía funcionaban.
        Por eso, el director tuvo que cerrar la radio para siempre.
        Dice que ese es su mayor éxito: que los chicos ya no la necesiten.
        El conserje, por ejemplo, contó que de joven había ganado varios torneos de ajedrez.
        Casi nadie conversaba con la persona que tenía al lado.
        Eran demasiado caros, así que los devolvió a la tienda.
        A la profesora, sin embargo, ese número le pareció suficiente para empezar.
        Cuando se dieron cuenta, les dio tanta vergüenza que pensaron en dejarlo.
      `,
      items: `
        Hueco 1 | E | It explains the silence and “aquella situación”: pupils only looked at their phones.
        Hueco 2 | A | “De quién eran” refers to the microphone and speakers she found “en un armario”, not in a shop.
        Hueco 3 | G | “Ese número” refers to “tres alumnos”; with the teacher they are “los cuatro”.
        Hueco 4 | H | They realised the microphone was off, and Teresa “los convenció de intentarlo otra vez”.
        Hueco 5 | D | Chess explains “partidas todos los viernes” and “él mismo enseña”.
        Hueco 6 | C | The pupils do everything and she “solo escucha desde la ventana”.
      `,
    }),
    test('rr5', {
      title: 'Un problema en la rodilla',
      intro: 'Lea este correo y elija la palabra o expresión correcta para cada hueco.',
      text: `
        Estimada señora Paredes:

        Me llamo Julián Ferrer y soy socio del Club La Ribera [1] tres años. Siempre he estado muy contento con el gimnasio y con los entrenadores, pero ahora tengo un problema y necesito su ayuda.

        El mes pasado, mientras [2] al tenis con un compañero, me caí y me hice daño en la rodilla. Por suerte, no es nada grave. Sin embargo, la médica me ha recomendado que [3] dos meses sin hacer deporte.

        Por eso me gustaría saber [4] es posible dejar de pagar la cuota durante ese tiempo. En la página web no he encontrado ninguna información sobre casos como el mío. Tengo un certificado del centro de salud. Se [5] mandé a su secretaria el lunes pasado, pero todavía no he recibido respuesta.

        No quiero dejar el club. Cuando [6] entrenar otra vez, me gustaría cambiar el tenis por la natación, porque es mejor para la rodilla. ¿Podría enviarme los horarios de la piscina y decirme cuánto cuestan las clases para adultos?

        Muchas gracias por su atención.

        Un cordial saludo,
        Julián Ferrer
      `,
      items: `
        Hueco 1 | desde hace | desde que | desde | Present tense + “desde hace” + a length of time: he became a member three years ago and still is one.
        Hueco 2 | jugaba | jugué | he jugado | The imperfect gives the background action that was going on when “me caí” happened.
        Hueco 3 | esté | estoy | estar | “Me ha recomendado que” is followed by the subjunctive.
        Hueco 4 | si | cuál | lo que | An indirect yes-or-no question after “saber” starts with “si”.
        Hueco 5 | lo | le | la | “Lo” stands for “un certificado”, which is masculine; “se” stands for the secretary.
        Hueco 6 | pueda | puedo | podré | “Cuando” + subjunctive, because he will train again in the future.
      `,
    }),
  ] },
  listening: { minutes: 40, tasks: [
    test('ll1', {
      title: 'Seis mensajes',
      intro: 'Va a escuchar seis mensajes. Elija la respuesta correcta para cada uno.',
      audio: `
        Voz > Mensaje uno.
        Carolina > Hola, Andrés, soy Carolina. Al final no puedo ir por ti al aeropuerto, porque tengo el carro en el taller. Pero no tomes un taxi, que a esa hora son carísimos. Mi hermano sale del trabajo a las ocho y pasa por ahí. Te va a esperar en la puerta de llegadas.
        Voz > Mensaje dos.
        Ricardo > Buenas tardes. Le llamo de Muebles Olmedo. La mesa que pidió ha llegado ya, pero la fábrica se ha equivocado y es blanca, no marrón. Si la quiere así, le hacemos un descuento. Si prefiere la marrón, tardará tres semanas. Llámenos, por favor, y díganos qué le parece mejor.
        Voz > Mensaje tres.
        Patricia > Atención, señores visitantes. Por un problema con la electricidad, la sala de cerámica permanecerá cerrada todo el día. Con la entrada de hoy podrán regresar cualquier otro día de este mes. El resto del museo abre como siempre, hasta las seis de la tarde. Les pedimos disculpas.
        Voz > Mensaje cuatro.
        Gonzalo > Hola, Nuria, soy Gonzalo. Oye, me ha encantado el libro que me dejaste. Lo malo es que ayer se me cayó el café encima y la portada ha quedado fatal. Ya he pedido otro igual y me llega el jueves. Perdona, de verdad. Nos vemos el viernes en clase y te lo doy.
        Voz > Mensaje cinco.
        Miriam > Buenas noches, familias. Soy Miriam, la entrenadora. El partido del sábado se juega aunque llueva, porque nos prestan el gimnasio de la escuela. Empezamos a las diez, pero necesito que los niños lleguen media hora antes. No hace falta que traigan fruta: esta vez la pone el otro equipo.
        Voz > Mensaje seis.
        Elvira > Rodrigo, habla Elvira, de la oficina. Acabo de leer tu informe y está muy claro, así que no cambies nada. Lo que me falta es la lista de precios, que no venía en el correo. ¿Me la puedes mandar antes del mediodía? La reunión con los clientes es a la una.
      `,
      items: `
        Mensaje 1. ¿Cómo va a salir Andrés del aeropuerto? | Con un familiar de Carolina. | En un taxi, a las ocho. | Con Carolina, cuando tenga el carro. | She says “mi hermano” will wait for him at arrivals.
        Mensaje 2. ¿Qué tiene que hacer el cliente? | Elegir entre dos posibilidades. | Devolver la mesa a la fábrica. | Ir a la tienda dentro de tres semanas. | He can take the white table with a discount or wait for the brown one: “díganos qué le parece mejor”.
        Mensaje 3. ¿Qué se dice de la entrada de hoy? | Permite visitar el museo otra vez. | Cuesta menos que los demás días. | Solo sirve para la sala de cerámica. | With it visitors “podrán regresar cualquier otro día” this month.
        Mensaje 4. ¿Para qué llama Gonzalo? | Para disculparse por un accidente. | Para pedirle a Nuria otro libro. | Para decir que el viernes no va a clase. | He spilled coffee on her book and says “Perdona, de verdad”.
        Mensaje 5. ¿Qué pide la entrenadora? | Que los niños estén allí a las nueve y media. | Que las familias traigan fruta para los dos equipos. | Que miren si llueve antes de salir de casa. | The match is at ten and they must arrive “media hora antes”.
        Mensaje 6. ¿Qué necesita Elvira? | Un documento que no ha recibido. | Una versión más clara del informe. | Cambiar la hora de la reunión. | The price list “no venía en el correo”.
      `,
    }),
    test('ll2', {
      title: 'Del banco al bosque',
      intro: 'Va a escuchar a Daniela, una mujer mexicana que cuenta cómo cambió de trabajo. Elija la respuesta correcta para cada pregunta.',
      audio: `
        Daniela > Me llamo Daniela y quiero contarles cómo terminé trabajando de guía en un parque natural. Yo había estudiado Contabilidad y llevaba cinco años en un banco. No me iba mal: ganaba un buen sueldo y mis compañeros me caían muy bien. Mi oficina, eso sí, no tenía ventanas. A veces salía a la calle por la tarde y descubría que había llovido todo el día. Lo peor, sin embargo, era que todos los domingos por la noche me dolía el estómago solo de pensar en el lunes.
        Daniela > Un verano, mi prima Rosa me invitó a pasar una semana en el sur, en un pueblo junto al bosque. El tercer día fuimos a una caminata para ver aves. Yo no sabía nada del tema: para mí, todos los pájaros eran palomas. El guía era un señor que reconocía cada pájaro con los ojos cerrados, solo por el canto. Me quedé con la boca abierta. Aquella noche no pude dormir, porque ya sabía lo que quería hacer.
        Daniela > Cuando regresé, no renuncié enseguida, aunque mucha gente lo cree. Primero hice un curso por las noches, durante un año y medio. Estudiaba en el autobús, en la cocina, en todas partes. Mis amigos se reían de mí, porque en las fiestas me escapaba al jardín para escuchar a los pájaros. A mi mamá le preocupaba el dinero. Mi papá, en cambio, me regaló unos binoculares. Todavía los uso. Y el último día en el banco, mis compañeros me organizaron una fiesta con un pastel en forma de pájaro.
        Daniela > Lo más difícil no fueron las aves. Fue hablar delante de un grupo. Antes de mi primera caminata sola, estudié durante una semana y llené un cuaderno entero. Pero llegó el momento y se me olvidó todo, hasta el nombre del parque. Una señora me vio tan nerviosa que me dijo: «Tranquila, cuéntanos solo lo que te gusta a ti». Es el mejor consejo que me han dado, y es lo que hago desde entonces.
        Daniela > Hoy gano menos que antes, y en la temporada de lluvias casi no vienen turistas. Por eso, en esos meses llevo las cuentas de dos hoteles del pueblo. O sea que los números no me han abandonado. Pero ya no me duele el estómago los domingos. El mes pasado vino de turista mi antiguo jefe. Al despedirse, me dijo que me veía diez años más joven. Y si un día vienen por aquí, no me pregunten por qué dejé el banco. Pregúntenme por los colibríes.
      `,
      items: `
        ¿Qué cuenta Daniela de su trabajo en el banco? | Tenía ventajas, pero le hacía sentirse mal. | Le pagaban poco para las horas que trabajaba. | No se llevaba bien con sus compañeros. | The pay and colleagues were good, but on Sundays “me dolía el estómago”.
        ¿Qué le sorprendió del guía? | Lo bien que conocía los sonidos de las aves. | La facilidad con que veía los pájaros de lejos. | Lo mucho que hablaba con los turistas. | He recognised every bird “solo por el canto”.
        ¿Qué hizo Daniela al volver del viaje? | Siguió en el banco mientras estudiaba. | Dejó su empleo de un día para otro. | Se mudó al pueblo de su prima. | “No renuncié enseguida”: first she took an evening course.
        ¿Cómo reaccionó su familia? | Su padre la animó con un regalo. | Su madre le prestó dinero para el curso. | A sus padres les encantó la idea. | Her mother was worried, but her father “me regaló unos binoculares”.
        ¿Qué le aconsejó una señora? | Hablar de sus propios gustos. | Aprenderse de memoria los nombres más difíciles. | Preguntar primero al grupo qué quiere ver. | She told her: “cuéntanos solo lo que te gusta”.
        ¿Qué hace Daniela en la temporada de lluvias? | Trabaja con números. | Lleva a caminar a los clientes de dos hoteles. | Vuelve unos meses a su antiguo banco. | In those months “llevo las cuentas de dos hoteles”.
      `,
    }),
    test('ll3', {
      title: 'Noticias de la mañana',
      intro: 'Va a escuchar seis noticias de radio. Elija la respuesta correcta para cada una.',
      audio: `
        Voz > Noticia uno.
        Silvia > La ciudad de Puerto Lucero estrena mañana su primera línea de autobuses eléctricos. Irá del puerto al hospital y pasará por la universidad. Durante el primer mes, viajar en ellos será gratis para todos. Después, el boleto costará lo mismo que en las demás líneas. Los autobuses pasarán cada diez minutos, de seis de la mañana a doce de la noche.
        Voz > Noticia dos.
        Javier > El festival de cine de Valdehermoso cambia de fecha. Este año no se celebrará en julio, sino en la segunda semana de septiembre. Los organizadores explican que en julio hace demasiado calor para ver películas al aire libre. Las entradas que ya se han vendido siguen siendo válidas. El programa será el mismo: treinta películas de doce países.
        Voz > Noticia tres.
        Silvia > Una panadera de sesenta y ocho años ha ganado en su categoría la carrera popular de Villarreina. Pilar Montes empezó a correr hace solo tres años, porque su nieto no quería entrenar solo. «Él se cansó al mes, y yo no», ha contado Pilar entre risas. Ahora entrena todas las tardes y ya se prepara para su próxima carrera, que será en mayo.
        Voz > Noticia cuatro.
        Javier > La librería El Faro, que iba a cerrar en diciembre, seguirá abierta. El local era cada año más caro y las ventas no eran suficientes. Ahora, sus clientes han reunido el dinero necesario para pagar el alquiler de todo un año. Para darles las gracias, la dueña de la librería ha anunciado que habrá lecturas gratis todos los jueves.
        Voz > Noticia cinco.
        Silvia > La Universidad de Montealto ha preguntado a dos mil jóvenes cómo se informan. La mayoría lee las noticias en el celular, pero solo mira los titulares. Lo curioso es que, cuando un tema les interesa de verdad, casi todos prefieren hablar con sus padres antes que buscar en internet. Además, uno de cada tres reconoce que alguna vez ha compartido una noticia sin leerla.
        Voz > Noticia seis.
        Javier > Y terminamos con el tiempo. Hoy, viernes, lloverá en la costa hasta la noche. Mañana la lluvia se irá hacia la montaña, y la costa tendrá sol, aunque con mucho viento. Si piensa salir en barco, es mejor que espere al domingo, cuando el viento será más débil. En la montaña hará frío, así que no olvide llevar ropa de abrigo.
      `,
      items: `
        Noticia 1. ¿Qué pasará a partir del segundo mes? | Habrá que pagar el precio normal. | Pasarán más autobuses que ahora. | El boleto será más caro que en otras líneas. | After the free month the ticket “costará lo mismo” as on other lines.
        Noticia 2. ¿Por qué cambia de fecha el festival? | Por las altas temperaturas. | Por las pocas entradas vendidas. | Por la falta de películas en julio. | In July “hace demasiado calor” to watch films outdoors.
        Noticia 3. ¿Por qué empezó a correr Pilar? | Para acompañar a alguien de su familia. | Para ganar a su nieto en una carrera. | Porque estaba cansada de su trabajo. | Her grandson “no quería entrenar solo”.
        Noticia 4. ¿Por qué no cierra la librería? | Los clientes han dado dinero. | La dueña ha encontrado un local con un alquiler más bajo. | Las lecturas de los jueves atraen a más público. | Customers “han reunido el dinero” for a year’s rent.
        Noticia 5. ¿Qué hacen casi todos los jóvenes cuando un tema les importa mucho? | Lo comentan en familia. | Buscan más información en internet. | Leen los titulares de varios periódicos. | They prefer to “hablar con sus padres”.
        Noticia 6. ¿Qué tiempo hará mañana en la costa? | Hará sol, pero también viento. | Lloverá hasta la noche. | Hará sol y el viento será débil. | On Saturday the coast will have sun, “aunque con mucho viento”.
      `,
    }),
    test('ll4', {
      title: 'Nunca es tarde',
      intro: 'Va a escuchar a seis personas que cuentan cómo aprendieron algo cuando ya eran adultas. Elija la frase (A–I) que corresponde a cada persona. Sobran tres frases.',
      audio: `
        Voz > Persona uno.
        Beatriz > Yo aprendí a nadar a los cuarenta y seis años. De pequeña me había caído a un río, y desde entonces no metía en el agua ni los pies. Pero mi hijo empezó a ir a la piscina, y yo no quería quedarme siempre mirando. El primer mes solo lloraba. Ahora nado dos veces por semana y me encanta.
        Voz > Persona dos.
        Héctor > Cuando mi esposa empezó a trabajar de noche, alguien tenía que hacer la cena, y ese era yo. No sabía preparar ni un huevo. Mi suegra, que vive en otro país, me enseñó por videollamada. Se reía mucho de mí, pero tuvo paciencia. Hoy mis hijas me piden mi arroz hasta en sus cumpleaños.
        Voz > Persona tres.
        Amalia > Cuando me jubilé, compré un piano usado. Las clases eran carísimas, así que aprendí sola, con videos de internet. Practico una hora cada día, después del desayuno, con las ventanas cerradas. Mi hermano me pide todos los años que toque en la fiesta de Navidad, y yo todos los años le digo que no. Toco para mí, y así soy feliz.
        Voz > Persona cuatro.
        Rubén > Yo aprendí a conducir a los cincuenta. Las tres primeras veces que me presenté al examen me puse nervioso y lo hice todo mal. Mis amigos me decían que lo dejara, que para eso están los autobuses. Pero yo soy muy terco. El día que por fin aprobé, llevé a esos mismos amigos a la playa en mi carro.
        Voz > Persona cinco.
        Noemí > Yo trabajo en una farmacia. Allí atendía cada semana a una señora sorda, y casi nunca nos entendíamos bien. Por eso busqué un curso de lengua de signos y me lo pagué yo misma. Fue más difícil de lo que pensaba, porque también hay que usar la cara. El día que pude preguntarle por sus nietos, nos emocionamos las dos.
        Voz > Persona seis.
        Gustavo > Mi mamá hacía vestidos, pero de niño nunca quise que me enseñara. A los treinta y ocho años aprendí a coser con un libro, solo para arreglar mis pantalones. Luego una vecina me pidió una falda, después llegaron más pedidos, y el año pasado dejé la oficina y abrí un taller. Trabajo más horas, pero duermo mucho mejor.
      `,
      list: `
        Le enseñó un profesor particular que era muy exigente.
        Ha convertido en su profesión lo que aprendió.
        Recibió ayuda a distancia de alguien de la familia.
        Hizo un curso que le pagó su empresa.
        No lo logró hasta después de varios intentos.
        Prefiere no mostrar a los demás lo que sabe hacer.
        Quería comunicarse mejor con otra persona.
        Ahora da clases a personas que quieren aprender lo mismo.
        Tuvo que superar un miedo que tenía desde la infancia.
      `,
      items: `
        Persona 1: Beatriz | I | As a child she “me había caído a un río” and after that she would not even put her feet in the water.
        Persona 2: Héctor | C | His mother-in-law lives in another country and “me enseñó por videollamada”.
        Persona 3: Amalia | F | She will not play at Christmas and says “Toco para mí”.
        Persona 4: Rubén | E | He failed “las tres primeras veces” and passed later.
        Persona 5: Noemí | G | She learned sign language because she and a deaf customer “casi nunca nos entendíamos bien”.
        Persona 6: Gustavo | B | He left the office and “abrí un taller” for sewing.
      `,
    }),
    test('ll5', {
      title: 'Un encuentro inesperado',
      intro: 'Va a escuchar una conversación entre dos amigos, Lorena y Martín. Diga a quién corresponde cada pregunta: a Lorena, a Martín o a ninguno de los dos.',
      audio: `
        Martín > ¡Lorena! ¡Qué sorpresa! No sabía que habías vuelto.
        Lorena > Llegué el lunes. Estuve casi un año en Lisboa, con una beca.
        Martín > ¿Y el portugués? Seguro que ya lo hablas perfecto.
        Lorena > Bueno, lo entiendo todo. Pero los primeros meses casi no abría la boca, porque me daba miedo equivocarme. Eso fue lo peor.
        Martín > ¡Con lo que te gusta conversar! Yo hablo inglés todos los días con los clientes, y con errores, pero ya no me importa.
        Lorena > ¿Sigues en la agencia de viajes?
        Martín > Sí, pero me han ofrecido un puesto en otra ciudad, aquí en el país, y tengo que contestar antes del viernes. Casi no duermo pensando en eso.
        Lorena > ¿Y te gusta el trabajo que te ofrecen?
        Martín > Mucho. Tendría un equipo pequeño y ganaría un poco más. Pero hay que empezar ya en enero.
        Lorena > ¿Y qué dice tu novia?
        Martín > Que acepte. Ella puede trabajar desde cualquier parte. El que duda soy yo. Tengo aquí a mis amigos, mi equipo de básquet…
        Lorena > A los amigos no los vas a perder. Yo hablaba con los míos todos los domingos, y ahora nos llevamos mejor que antes.
        Martín > Puede ser. ¿Y tú no tienes ganas de irte otra vez?
        Lorena > Por ahora no. Quiero terminar la carrera, que me faltan dos materias. Después, ya veremos.
        Martín > ¿Por qué no cenamos el jueves y me cuentas más? Así me ayudas a decidir.
        Lorena > El jueves tengo clase hasta tarde. ¿Qué tal el miércoles, en mi casa? Cocino yo. Aprendí a preparar un bacalao buenísimo.
        Martín > Perfecto. Yo llevo el postre. Pero de la pastelería, ¿eh? La última vez que hice un pastel, se me quemó.
        Lorena > ¡Me acuerdo! Tuvimos que abrir todas las ventanas. Entonces, ¿a las nueve?
        Martín > Mejor a las ocho y media, que al día siguiente me levanto muy temprano.
      `,
      items: `
        ¿Quién hablaba muy poco al principio por miedo a cometer errores? | Lorena | Martín | Ninguno de los dos | In the first months in Lisbon she “casi no abría la boca”.
        ¿Quién tiene que tomar pronto una decisión sobre su trabajo? | Martín | Ninguno de los dos | Lorena | He has to answer the offer “antes del viernes”.
        ¿Quién tiene una pareja que no quiere mudarse? | Ninguno de los dos | Martín | Lorena | Martín’s girlfriend wants him to accept (“Que acepte”), and Lorena mentions no partner.
        ¿Quién tiene ahora una relación mejor con sus amigos? | Lorena | Ninguno de los dos | Martín | She says “ahora nos llevamos mejor”.
        ¿Quién piensa irse pronto al extranjero? | Ninguno de los dos | Lorena | Martín | Lorena says “por ahora no”, and Martín’s offer is “aquí en el país”.
        ¿A quién le salió mal un postre? | Martín | Lorena | Ninguno de los dos | He made a cake and “se me quemó”.
      `,
    }),
  ] },
  writing: { minutes: 60, tasks: [
    make('ww1', {
      title: 'Una visita en camino',
      prompt: 'Ha recibido este correo de Camila, una amiga chilena. Contéstele. Escriba entre 100 y 120 palabras.',
      text: `
        Hola:
        ¡Tengo una noticia buenísima! Por fin me dieron vacaciones y quiero pasar una semana en tu ciudad. Todavía no he comprado el pasaje porque no sé qué época del año es mejor. ¿Tú qué me aconsejas? Tampoco sé dónde alojarme: no quiero gastar mucho, pero me gustaría estar cerca del centro. ¿Y qué ropa tengo que llevar?
        Además, quiero conocer un lugar especial, de esos que no salen en las guías. ¿Has ido a alguno últimamente? Cuéntame cómo fue.
        Un abrazo,
        Camila
      `,
      cues: `
        Salude y reaccione a la noticia.
        Recomiende una época del año y diga por qué.
        Aconseje un alojamiento y la ropa necesaria.
        Cuente su visita a un lugar especial.
        Proponga un plan y despídase.
      `,
      words: [100, 120],
      points: `
        Greeted Camila and reacted to her news
        Recommended a time of year and gave a reason
        Answered both questions: where to stay and what clothes to bring
        Told Camila about a visit to a special place, with at least two verbs in the past
        Used advice forms correctly, such as “te recomiendo que” + subjunctive or “deberías”
        Suggested a plan and closed in a friendly way
        Linked ideas with words such as “porque”, “así que” or “además”
      `,
      sample: `
        Hola, Camila:
        ¡Qué alegría! Me encanta que vengas a visitarme. Te recomiendo que viajes en mayo, porque hace buen tiempo y hay menos turistas que en verano. Cerca del centro hay un hostal pequeño, limpio y bastante barato. Si quieres, puedo preguntar los precios. Trae ropa ligera y zapatos cómodos, pero no olvides una chaqueta, porque por la noche refresca.
        El mes pasado descubrí un lugar precioso: un jardín escondido detrás del mercado. Fui con mi hermano, tomamos un café entre los árboles y nos quedamos toda la tarde, porque no había nadie. Cuando llegues, iremos juntos y después cenaremos en mi casa.
        Escríbeme cuando tengas el pasaje.
        Un abrazo,
        Alex
      `,
    }),
    make('ww2', {
      title: 'Un recuerdo especial',
      prompt: 'En un blog de viajes ha leído este mensaje: «Los mejores recuerdos nacen cuando algo sale mal. ¿Le ha pasado alguna vez?». Escriba una entrada para el blog en la que cuente una experiencia propia. Escriba entre 130 y 150 palabras.',
      cues: `
        Diga cuándo fue, dónde estaba y con quién.
        Explique qué plan tenía y qué salió mal.
        Cuente cómo se sintió y cómo se solucionó.
        Diga qué aprendió y si está de acuerdo con el mensaje del blog.
      `,
      words: [130, 150],
      points: `
        Said when and where it happened and who was there
        Developed every point of the task you chose
        Used the preterite for events and the imperfect for the background
        Described how you felt and why
        Ordered the story with words such as “al principio”, “entonces” or “al final”
        Closed with a clear opinion and a reason
        Used at least one past perfect form, such as “habíamos reservado”
      `,
      sample: `
        Hace dos veranos fui con mi amiga Sara a la costa. Habíamos reservado una excursión en barco para ver una isla y estábamos muy ilusionadas. Sin embargo, cuando llegamos al puerto, nos dijeron que el barco se había averiado. Al principio me enfadé muchísimo, porque llevábamos meses esperando ese día.
        Entonces empezó a llover y entramos en un bar pequeño. La dueña nos vio tan tristes que nos invitó a la cocina y nos enseñó a preparar una sopa de pescado. Mientras cocinábamos, nos contó historias del pueblo. Al final comimos con toda su familia y nos quedamos hasta la noche.
        Nunca vimos la isla, pero todavía le escribo a aquella señora. Estoy de acuerdo con el mensaje del blog, porque aquel problema nos regaló un día muy especial. Desde aquel día, cuando algo sale mal, espero un poco antes de quejarme.
      `,
      other: {
        prompt: 'Una revista de cultura pide textos a sus lectores con el título «Una tarde que no olvido». Escriba sobre un concierto, una película, una obra de teatro o un partido que recuerda bien. Escriba entre 130 y 150 palabras.',
        cues: `
          Diga qué vio, cuándo, dónde y con quién.
          Explique por qué fue y qué esperaba antes de empezar.
          Cuente qué pasó y cómo se sintió.
          Diga por qué lo recuerda y si lo recomienda.
        `,
        sample: `
          En octubre del año pasado fui con mi hermana a un concierto en un teatro pequeño del centro. Ella había comprado las entradas para darme una sorpresa, pero yo no conocía al grupo y estaba cansada. Al principio, la verdad, solo quería volver a casa.
          Todo cambió a la mitad del concierto. De repente se fue la luz y el teatro quedó en silencio. Pensé que ya no iban a seguir. Entonces la cantante bajó del escenario, se sentó entre nosotros y cantó sin micrófono. Algunas personas encendieron sus teléfonos para darle luz. Yo estaba tan emocionada que casi lloré.
          Recuerdo aquella tarde porque fue diferente de todas las demás. En mi opinión, los conciertos pequeños son mejores que los grandes, ya que estás más cerca de los artistas. Se los recomiendo a todo el mundo, incluso sin luz.
        `,
      },
    }),
  ] },
  speaking: { minutes: 15, prepare: 15, tasks: [
    make('ss1', {
      title: 'Un lugar para vivir',
      prompt: 'Tema: «El lugar donde vivo». Hable durante dos o tres minutos. En el tiempo de preparación, ordene sus ideas con los puntos siguientes. Puede tomar notas, pero no lea un texto completo.',
      cues: `
        Cómo es su barrio y desde cuándo vive en él
        Qué le gusta más y qué le gusta menos
        Cómo ha cambiado en los últimos años
        Cómo es la relación entre los vecinos
        Qué mejoraría y por qué
      `,
      minutes: 3,
      points: `
        Described the place with several details
        Said how long you have lived there, or how you came to know the place
        Gave at least one good side and one bad side, with reasons
        Compared the past and the present, or two different places
        Talked about the people who live there
        Expressed a wish or an idea with a form such as “me gustaría” or “es importante que”
        Kept talking for at least two minutes, with a clear beginning and end and without reading
      `,
      sample: `
        Voy a hablar de mi barrio. Vivo allí desde hace seis años. Es una zona tranquila, un poco lejos del centro, con casas bajas y una plaza con árboles.
        Lo que más me gusta es que puedo hacer todo a pie: la panadería, la farmacia y la parada del autobús están a cinco minutos. En cambio, lo que menos me gusta es el ruido de los coches por la mañana, porque me despierta muy temprano.
        El barrio ha cambiado bastante. Antes había muchas tiendas pequeñas y los niños jugaban en la calle. Ahora algunas tiendas han cerrado, aunque también han abierto una biblioteca muy bonita.
        Con los vecinos me llevo bien. Por ejemplo, el año pasado se me perdieron las llaves y una vecina me invitó a cenar mientras esperaba.
        ¿Qué mejoraría? Me gustaría tener más zonas verdes. Creo que es importante que la gente mayor tenga un lugar cómodo para sentarse y conversar. En resumen, no es un barrio perfecto, pero me siento en casa.
      `,
      other: {
        prompt: 'Tema: «Un lugar donde me gustaría vivir». Hable durante dos o tres minutos. En el tiempo de preparación, ordene sus ideas con los puntos siguientes. Puede tomar notas, pero no lea un texto completo.',
        cues: `
          Qué lugar es y cómo lo conoció
          Cómo es y qué se puede hacer allí
          Qué diferencias hay con el lugar donde vive ahora
          Cómo es la gente
          Qué sería lo más difícil y qué haría usted los primeros meses
        `,
        sample: `
          Voy a hablar de un lugar donde me gustaría vivir algún día. Es un pueblo pequeño junto al mar. Lo conocí hace cuatro años, cuando pasé allí unas vacaciones con mis amigos.
          Es un pueblo muy tranquilo. Tiene un puerto, un mercado y una playa larga, así que se puede pasear, nadar y comer pescado fresco. Lo que más me gusta es que todo está cerca. En cambio, ahora vivo en una ciudad grande, con mucho tráfico, y siempre tengo prisa.
          La gente es muy amable. Por ejemplo, un día nos perdimos y un señor nos acompañó hasta la casa.
          Claro que también habría problemas. Lo más difícil sería encontrar trabajo, porque en invierno casi todo está cerrado. Además, estaría lejos de mi familia. Los primeros meses alquilaría una casa pequeña, trabajaría por internet y aprendería a pescar.
          En resumen, no es un lugar perfecto, pero creo que allí viviría más tranquilo.
        `,
      },
    }),
    make('ss2', {
      title: 'Preguntas sobre su presentación',
      prompt: 'Ahora converse durante tres o cuatro minutos sobre el tema de su presentación. Esta parte no se prepara. Pulse el botón para ver las preguntas del examinador y contéstelas una por una, en voz alta.',
      cues: `
        Conteste a cada pregunta con varias frases.
        Explique siempre por qué.
        Ponga ejemplos de su propia vida.
        Si no entiende algo, pida que se lo repitan.
      `,
      minutes: 4,
      points: `
        Answered all five questions
        Gave more than one sentence for each answer
        Supported your opinions with a reason or an example
        Used the imperfect to say what things were like when you were a child
        Gave advice or an opinion with a form such as “hay que”, “deberían” or “es importante que”
        Talked about the future with “creo que”, “quizás” or “me gustaría”
        Did not only repeat what you had said in your presentation
      `,
      follow: `
        De todo lo que ha contado, ¿qué es lo más importante para usted? ¿Por qué?
        ¿Cómo era el lugar donde vivía cuando era pequeño o pequeña?
        ¿Prefiere vivir en una ciudad grande o en un pueblo? ¿Por qué?
        ¿Qué se puede hacer para que los vecinos se lleven bien?
        ¿Dónde cree que vivirá dentro de diez años?
      `,
      sample: `
        Para mí, lo más importante es la tranquilidad. Trabajo muchas horas y, cuando llego a casa, necesito descansar. Si hay ruido, no duermo bien.
        De niño vivía en un edificio de seis pisos. No teníamos jardín, pero jugaba todas las tardes en la calle con mis primos. Conocíamos a todo el mundo.
        Depende. Una ciudad grande tiene más trabajo y más cultura. Sin embargo, yo prefiero un lugar pequeño, porque se puede ir a pie a todas partes y la vida es más barata.
        Lo primero es saludarse y hablar. También es importante que la gente respete las horas de descanso. En mi edificio hacemos una comida una vez al año, y desde entonces hay menos problemas.
        No lo sé seguro. Quizás viva en otro país, porque me gustaría trabajar un tiempo en el extranjero. Pero creo que al final volveré, porque mi familia está aquí.
      `,
    }),
    make('ss3', {
      title: 'Una foto: en la recepción del hotel',
      prompt: `
        Esta parte no se prepara. Lea lo que se ve en una foto. Descríbala con sus palabras e imagine lo que no se ve. Hable durante uno o dos minutos y conteste después a las preguntas del examinador.
        En la foto es de noche y llueve. En la recepción de un hotel hay una pareja con tres maletas. La mujer enseña su teléfono al recepcionista. Él mira la computadora con cara de preocupación. El hombre está sentado y tiene los ojos cerrados. A su lado, una niña abraza un oso de peluche mojado. Detrás de ellos, un grupo de turistas espera su turno.
      `,
      cues: `
        Quiénes son estas personas y qué relación tienen
        Dónde están y qué están haciendo
        Qué ha pasado antes de llegar al hotel
        Cómo se sienten y por qué
        Qué va a pasar después
      `,
      minutes: 3,
      points: `
        Described the place and the people in your own words
        Said what the people are doing, using “estar” + gerund
        Imagined what had happened before they arrived
        Made guesses with “será”, “quizás”, “creo que” or “seguramente”
        Explained how at least two people feel and why
        Said what will probably happen next
        Answered the examiner’s questions with a reason or an example
      `,
      follow: `
        ¿Ha tenido alguna vez un problema en un viaje? ¿Qué pasó?
        ¿En qué se fija usted cuando elige un hotel?
        ¿Prefiere viajar solo, con amigos o con la familia? ¿Por qué?
        ¿Qué aconseja a una persona que viaja con niños pequeños?
      `,
      sample: `
        En esta foto veo a una familia en la recepción de un hotel. Creo que son una pareja y su hija. Detrás hay un grupo de turistas. Es de noche y está lloviendo, por eso el oso de la niña está mojado.
        La mujer está enseñando el teléfono al recepcionista. Seguramente le está mostrando la reserva. Él está mirando la computadora y parece preocupado, así que supongo que hay un problema. Quizás no encuentra el nombre de la mujer.
        Imagino que han tenido un viaje muy largo. Tal vez el avión salió tarde y no encontraron taxi. El hombre está agotado y casi se ha dormido. La niña tendrá hambre y frío. La mujer estará nerviosa, porque detrás hay más gente esperando.
        Yo creo que al final el recepcionista encontrará una solución. Les dará otra habitación o llamará a un hotel cercano. Mañana estarán descansados y contarán la historia riéndose.
        A mí también me pasó algo parecido. Una vez perdí el último tren y tuve que dormir en la estación. Por eso, ahora elijo hoteles que están cerca de la estación y leo antes las opiniones de otros clientes. Prefiero viajar con amigos, porque los problemas son más fáciles si no estás solo. Y a una persona que viaja con niños le aconsejo que lleve siempre agua, algo de comer y un juego pequeño.
      `,
    }),
    make('ss4', {
      title: 'No aparece mi reserva',
      prompt: `
        Esta parte no se prepara. Usted llega a un hotel. Reservó y pagó una habitación doble con baño para tres noches, pero el recepcionista no encuentra la reserva. Hable con él durante dos o tres minutos.
        En la conversación tiene que explicar el problema, dar los datos de su reserva, decir qué le parece la habitación que le ofrecen, proponer una solución y despedirse.
        El examinador es el recepcionista y le dice las frases siguientes, una por una.
      `,
      cues: `
        Buenas noches. ¿En qué puedo ayudarle?
        Lo siento, pero su reserva no aparece. ¿Cuándo la hizo y qué reservó exactamente?
        Esta noche solo me queda una habitación pequeña, sin baño. ¿Qué le parece?
        Mañana sí tengo libre una habitación doble. ¿Qué solución le gustaría?
        De acuerdo. ¿Necesita algo más?
      `,
      minutes: 3,
      points: `
        Greeted the receptionist and said you had a booking
        Gave the details of the booking: when, how long and what kind of room
        Reacted politely but firmly to the small room
        Asked for something in return or suggested another solution
        Used polite forms such as “podría”, “me gustaría” or “querría”
        Repeated or confirmed what was agreed
        Thanked the receptionist and said goodbye
      `,
      sample: `
        Buenas noches. Tengo una reserva a nombre de Alex Romero, para tres noches.
        ¿No aparece? ¡Qué raro! La hice hace dos semanas por internet y ya está pagada. Era una habitación doble con baño. Mire, aquí tengo el correo de confirmación. ¿Podría buscarla otra vez, por favor?
        Entiendo que no es culpa suya, pero una habitación sin baño no es lo que reservé. Estoy muy cansado y es tarde. ¿No hay otro hotel cerca?
        Bueno, le propongo una cosa. Esta noche duermo en la habitación pequeña, pero ¿podrían devolverme el dinero de hoy? Y mañana, cuando la doble esté libre, me cambio. ¿Le parece bien?
        Perfecto. Entonces, me devuelven el dinero de esta noche y mañana me dan la habitación doble. ¿Me lo podría escribir en un papel? También necesito saber a qué hora es el desayuno. Muchas gracias por su ayuda. Buenas noches.
      `,
    }),
  ] },
} satisfies Exam;
