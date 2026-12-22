import { make, test, type Exam } from './dsl';

/** C2 practice exam in the format used since May 2024. All texts, people, books, studies and figures are invented. */
export default {
  level: 'c2',
  reading: { minutes: 60, tasks: [
    test('rr1', {
      title: 'El afinador y sus silencios',
      intro: 'Lea el texto y elija la opción adecuada para cada uno de los doce huecos.',
      text: `
        Don Aurelio Bianchi lleva medio siglo afinando pianos en Rosario y sus alrededores, y a quien le pregunta por el secreto del oficio le responde sin [1] que no hay ninguno: se trata de escuchar. Dicho así, parece poca cosa; pero basta con acompañarlo una mañana para que tanta modestia quede en [2].

        Apenas cruza la puerta de una casa, pide que apaguen la radio, el ventilador y, si hace falta, a los parientes. Después levanta la tapa del instrumento, pulsa una tecla y permanece inmóvil, con el ceño [3], como si alguien, desde el fondo de la caja, le estuviera contando algo en voz baja. Solo entonces abre el maletín. Nadie recuerda haberlo visto consultar un reloj.

        Cobra poco, y a veces nada. Su hija, que le lleva las cuentas, sostiene que semejante generosidad acabará por dar al [4] con el negocio; él se limita a sonreír. No es que [5] el dinero: es que le parece una grosería hablar de él delante de un piano.

        Tampoco oculta sus antipatías. Los afinadores electrónicos, que resuelven en un [6] lo que a él le lleva dos horas, le merecen un respeto [7], por no decir nulo. La máquina, alega, acierta con la nota pero ignora la sala: no sabe que hay cortinas, que hay humedad, que quien va a tocar tiene ochenta años y la mano izquierda cansada. «Afinar sin saber para quién —dice— es como [8] un traje a un maniquí». Cuesta no darle la razón, aun cuando uno sospeche que en su argumento hay tanto de nostalgia como de acústica.

        Ningún aprendiz ha durado más de un año en el taller. Don Aurelio no lo [9] a la falta de oído, sino a la de paciencia. Hace unos meses, una tienda de la capital quiso comprarle la clientela; él dio la callada por [10], sirvió otro mate y preguntó por la familia. Cuando cierre, añade, los pianos de la zona tendrán que acostumbrarse a sonar parecidos. No lo dice con amargura ni con ganas de que lo contradigan, sino como quien [11] constancia de un hecho. Luego baja la tapa, guarda las herramientas en el orden de siempre y, ya en el [12] de la puerta, se vuelve un momento hacia el instrumento, por si le quedara algo que decir.
      `,
      items: `
        Hueco 1 | ambages | atisbos | embates | "Sin ambages" means plainly, without beating about the bush; the others are glimpses and onslaughts.
        Hueco 2 | entredicho | vilo | ciernes | "Quedar en entredicho" means to be called into question; the others mean in suspense and in the making.
        Hueco 3 | fruncido | encogido | ceñido | The fixed partner of "ceño" is "fruncido"; shoulders are "encogidos", and "ceñido" (tight) only looks related.
        Hueco 4 | traste | garete | desastre | The set phrase is "dar al traste con", to ruin; "garete" goes with "irse".
        Hueco 5 | desdeñe | codicie | atesore | He charges little, so one might think he scorns money; "No es que" rejects that idea, not greed or hoarding.
        Hueco 6 | santiamén | sinfín | desliz | "En un santiamén" is in no time, against his "dos horas"; "sinfín" is an endless number and "desliz" a slip.
        Hueco 7 | exiguo | acérrimo | prolijo | The words "por no decir nulo" ask for an adjective that means very small.
        Hueco 8 | entallar | enhebrar | engarzar | "Entallar un traje" is to fit a suit to a body; you thread a needle (enhebrar) and set a jewel (engarzar).
        Hueco 9 | achaca | reprocha | delata | Only "achacar algo a" gives the cause of something; you reproach a person, not "la falta de oído".
        Hueco 10 | respuesta | réplica | excusa | The set phrase is "dar la callada por respuesta": to answer with silence.
        Hueco 11 | deja | cobra | presta | The set phrase is "dejar constancia de", to put on record.
        Hueco 12 | umbral | alféizar | lindero | A door has an "umbral"; "alféizar" belongs to a window and "lindero" to a piece of land.
      `,
    }),
    test('rr2', {
      title: 'Un mapa hecho de oído',
      intro: 'Del siguiente texto se han extraído seis fragmentos. Decida qué fragmento (A–G) corresponde a cada hueco. Sobra uno.',
      text: `
        Cuando la maestra jubilada Pilar Cifuentes propuso en el pleno de Hontanar de Arriba, un municipio de ciento noventa habitantes, que el ayuntamiento comprara una grabadora, hubo quien pensó que quería dejar registro de lo que allí se decía. [1] Lo que pretendía era guardar los sonidos del pueblo antes de que se apagaran: el chirrido de la verja del lavadero, el silbido con que los pastores llamaban a los perros, las tres maneras distintas de pregonar el pan.

        La grabadora se compró, de segunda mano y tras dos votaciones. Durante el primer invierno, Pilar salió casi siempre sola. Volvía con horas enteras de viento y alguna que otra tos. [2] Fue entonces cuando entendió que los sonidos no se cazan: hay que ir a casa de la gente y preguntar por ellos.

        A partir de ahí el proyecto cambió de naturaleza. Los vecinos, que al principio la miraban con sorna, empezaron a discutir. ¿Cómo sonaba el molino cuando bajaba poca agua? ¿Daba la campana chica dos toques o tres para avisar de un incendio? [3] Así que Pilar optó por grabar también las discusiones, y hoy son, a decir de los visitantes, lo mejor del archivo.

        La colección se puede escuchar en una antigua panadería, donde no hay una sola pantalla. [4] Quien entra recibe un plano, unos auriculares y una advertencia: conviene recorrer las calles sin prisa, porque algunas grabaciones duran más que el paseo.

        No todo han sido parabienes. Un musicólogo reprochó al proyecto que mezclara sonidos auténticos con imitaciones: el silbido del pastor, por ejemplo, lo reproduce un nieto que nunca ha guardado ovejas. [5] A ella, con todo, le interesa menos el sonido en sí que la persona que se tomó la molestia de recordarlo.

        Queda por resolver qué pasará cuando Pilar no pueda hacerse cargo. Tres pueblos de la comarca han pedido consejo para montar archivos parecidos, y desde la capital de la provincia se han brindado a custodiar las cintas en un depósito con temperatura controlada. [6] «Un sonido fuera de su sitio —suele decir— es solo ruido con fecha». De momento, las cintas siguen en la panadería y la llave, debajo de la maceta de siempre.
      `,
      list: `
        Pilar no le quita la razón, e incluso ha hecho rotular esas piezas como recreaciones. Un archivo, admite, tiene la obligación de no engañar a nadie, y para eso basta con una etiqueta de dos líneas.
        En semejantes disputas nadie cedía, y rara vez quedaba alguien capaz de arbitrarlas. El último molinero había muerto, y del campanero solo se recordaba que era sordo.
        Desde entonces, las sesiones se graban y se archivan por orden de fecha. Cualquier vecino puede solicitar una copia en la secretaría, siempre que explique para qué la quiere y se comprometa a no difundirla.
        La sospecha, que a más de un concejal le quitó el sueño, era infundada. Las actas municipales, redactadas con suma prudencia desde hacía un siglo, a la maestra no le interesaban lo más mínimo.
        Del material de aquellos meses apenas se salvaron cuatro minutos. En el resto, según reconoce ella misma, no se oye un pueblo, sino a una señora con un aparato en medio del campo.
        La oferta es sensata, y ella la ha rechazado dos veces. No duda de la competencia de los técnicos ni de las virtudes del depósito; duda de que allí alguien sepa qué puerta chirriaba, y para quién.
        La ausencia es deliberada, por mucho que algunos la atribuyan a la falta de presupuesto. En cuanto hay una imagen, sostiene Pilar, el oído se echa a dormir y deja que los ojos hagan todo el trabajo.
      `,
      items: `
        Hueco 1 | D | "La sospecha" picks up what "hubo quien pensó", and "Lo que pretendía era" then corrects it.
        Hueco 2 | E | "Aquellos meses" is "el primer invierno", when she recorded only wind and coughs.
        Hueco 3 | B | "Semejantes disputas" refers to the two questions about the mill and the bell, hence the miller and the bell-ringer.
        Hueco 4 | G | "La ausencia" is that of screens: "no hay una sola pantalla".
        Hueco 5 | A | "No le quita la razón" answers the musicologist, and "esas piezas" are the imitations.
        Hueco 6 | F | "La oferta" is to keep the tapes in the capital; her saying explains why she refuses.
      `,
    }),
    test('rr3', {
      title: 'Seis libros sobre la ciudad',
      intro: 'Lea estas seis reseñas (A–F) y decida a cuál corresponde cada una de las ocho afirmaciones. Hay reseñas que deben elegirse más de una vez.',
      reuse: true,
      list: `
        Este ensayo sobre los mercados de barrio empieza por renunciar al lamento, que es el tono obligado del género. Los puestos cierran, admite la autora, pero también cerraban en la época que hoy se añora; lo que ha cambiado es que ahora alguien lleva la cuenta. A partir de ahí desmonta, con facturas y licencias en la mano, la leyenda del tendero que conocía a todo el mundo: lo conocía, sí, porque le fiaba, y quien fía vigila. Tampoco los promotores de los mercados renovados salen bien parados, pues se les recuerda que con ostras y vino espumoso no se da de comer a un vecindario. El resultado es un libro incómodo por igual para nostálgicos y para modernos, y esa doble antipatía constituye su mejor aval.
        El autor recorrió a pie el contorno de doce ciudades medianas y comprobó que en ninguna coincidía con el del plano. Donde el papel anunciaba un parque había un taller; donde figuraba un descampado, una calle con nombre, buzones y hasta fiesta propia. Lejos de denunciar el desfase como un defecto, ve en él la prueba de que los barrios están vivos y crecen según las necesidades de quien los habita, no según las previsiones del urbanista. La prosa, seca y precisa, se resiente solo cuando el caminante se pone filosófico, cosa que ocurre en cada final de capítulo. Sáltense esos párrafos y quedará un libro excelente. Los mapas, dibujados a mano por el propio autor, merecerían por sí solos una exposición.
        Se vende como una historia de los bancos públicos y es, en realidad, un alegato en favor del derecho a no hacer nada. La tesis resulta seductora: una ciudad que retira los asientos, viene a decir, está expulsando a quien no compra. Ahora bien, habría ganado con algún dato. El autor da por demostrado que los bancos desaparecen de las plazas y levanta sobre esa suposición doscientas páginas brillantes, en las que abundan las anécdotas y no comparece una sola cifra. Quien ya esté convencido subrayará cada línea; quien no lo esté cerrará el libro con las mismas dudas y, eso sí, con unas ganas enormes de sentarse. No es poco mérito, pero tampoco es el que promete la contraportada.
        Las entrevistas a conductores de autobús nocturno que componen este libro desmienten una idea muy arraigada: la de que la madrugada es el reino de la soledad. Los pasajeros de esas horas se conocen, se guardan el asiento y avisan al chofer si alguno falta. De día, en cambio, nadie levanta la vista. La compiladora ha tenido el acierto de no embellecer las voces: hay repeticiones, frases a medias y más de un desacuerdo entre colegas que juran haber vivido la misma noche, y ella se abstiene de decidir quién lleva razón. Se echa en falta, acaso, la palabra de los propios viajeros, de quienes solo sabemos lo que otros cuentan. Tal vez sea materia para un segundo tomo; este se lee de un tirón.
        Quien busque recetas saldrá defraudado. La arquitecta describe once plazas que funcionan y once que no, todas medidas, fotografiadas y visitadas a distintas horas, y confiesa en el epílogo que, tras quince años de trabajo, sigue sin poder predecir a cuál de los dos grupos pertenecerá la siguiente. Esa franqueza vale más que muchos manuales. Por el camino caen varios dogmas de la profesión: ni la sombra, ni las fuentes, ni la cercanía de los comercios garantizan nada, y la plaza más concurrida de todas es, según cualquier criterio académico, un disparate. El volumen pesa demasiado para leerlo en la cama y cuesta lo que una cena, reparos menores ante un trabajo que enseña a mirar antes de opinar.
        Vuelve a las librerías un clásico menor sobre los patios de vecinos. Leído hoy, sorprende menos por lo que cuenta que por lo que calla: las mujeres que barrían, cosían y mediaban en las peleas aparecen apenas como ruido de fondo, mientras que a un barbero aficionado a la guitarra se le dedican tres capítulos. El nuevo prólogo lo señala con tacto y sin ensañarse, y hace bien, porque el autor escribía con cariño y con oído: sus diálogos conservan una frescura que ya quisieran muchos novelistas. Más discutible parece la decisión de modernizar la ortografía de los letreros que reproduce el texto: al corregirlos, la editorial ha borrado justamente aquello que los hacía valiosos.
      `,
      items: `
        Quien firma la obra reconoce hasta dónde llega su saber, y eso se le aplaude. | E | She admits she still cannot predict the result, and "Esa franqueza vale más" than many handbooks.
        Con el paso del tiempo, lo más revelador ha resultado ser una omisión. | F | Read today, it surprises less for what it tells than "por lo que calla".
        El declive que hoy se denuncia no es nuevo; lo nuevo es que se registre. | A | Stalls "también cerraban" before; now "alguien lleva la cuenta".
        Se ofrecen versiones incompatibles sin dirimir cuál es la cierta. | D | Drivers disagree about the same night, and she "se abstiene de decidir" who is right.
        El asunto que se anuncia es más bien un pretexto para defender otra causa. | C | It is sold as a history of benches but is "en realidad, un alegato".
        Con el propósito de enmendar un detalle, se ha echado a perder su interés. | F | By correcting the signs, the publisher "ha borrado justamente aquello" that made them valuable.
        La falta de correspondencia entre lo previsto y lo real se juzga saludable. | B | In the mismatch with the map he sees proof that the districts "están vivos".
        Donde se esperaría aislamiento, hay trato y cuidado mutuo. | D | Night passengers know each other and "se guardan el asiento".
      `,
    }),
  ] },
  listening: { minutes: 45, tasks: [
    test('ll1', {
      title: 'El pariente pobre del tiempo libre',
      intro: 'Va a escuchar una conferencia de la investigadora colombiana Beatriz Arango sobre la espera. De las doce notas siguientes (A–L), elija las cinco que recogen ideas de la conferencia. El orden en que las escriba no importa.',
      anyOrder: true,
      audio: `
        Beatriz > Buenas tardes. Me pidieron que hablara del tiempo libre, y voy a cometer la descortesía de hablar de su pariente pobre: el tiempo de espera. Lo hago porque llevo seis años estudiándolo y porque, si les hablara del tiempo libre, tendría que confesar que apenas lo conozco de oídas.
        Beatriz > Empecemos por deshacer un equívoco. Se suele decir que esperar es no hacer nada. Nuestro equipo pasó catorce meses en las salas de una terminal de buses, libreta en mano, y lo que vio fue una actividad frenética. La gente que espera calcula, negocia, vigila maletas ajenas, ensaya conversaciones difíciles. Una señora nos contó que había decidido allí, entre un bus que no llegaba y otro que ya se había ido, dejar su empleo. No quiero decir con esto que las terminales sean buenas consejeras. Quiero decir que la espera no es un hueco, sino un taller.
        Beatriz > Hay también, y sería injusto callarlo, esperas elegidas. El que llega dos horas antes a un concierto no está perdiendo el tiempo: ya está en el concierto. A esos los dejamos fuera del estudio, no porque no nos interesaran, sino porque nadie iba a agradecernos que lo curáramos de una alegría.
        Beatriz > Ahora bien, no todas las demás esperas pesan lo mismo, y aquí viene lo que más nos sorprendió. Nosotros partíamos de la hipótesis más perezosa: a más minutos, más malestar. Pues no. Quienes aguardaban cuarenta minutos sabiendo que serían cuarenta se mostraban bastante más serenos que quienes aguardaban quince sin que nadie les explicara nada. Lo que desgasta no es el reloj; es no saber a quién creerle. En cuanto un empleado salía a dar la cara, aunque fuera para anunciar una mala noticia, los hombros de toda la sala bajaban a la vez.
        Beatriz > Hicimos entonces un experimento modesto. En una de las salas colgamos una cartulina, escrita a mano, que decía cuántos minutos faltaban y a qué se debía el retraso. No arreglamos las sillas, no pusimos música, no repartimos café. Las quejas en la ventanilla se redujeron a la mitad. El gerente, encantado, quiso saber cuánto costaría instalar tableros electrónicos en todo el país, y hubo que explicarle que lo que la gente agradecía no era el soporte, sino que alguien se hubiera tomado el trabajo de avisar. Lo repetimos en otras tres salas, y en las tres ocurrió lo mismo, así que descarten la casualidad.
        Beatriz > De ahí pasamos a una cuestión más espinosa: quién hace esperar a quién. Hagan memoria. Rara vez el que manda hace antesala. El tiempo ajeno es una de las pocas cosas que se pueden gastar sin que aparezcan en ninguna factura, y por eso se gasta con tanta alegría. Cuando una oficina cita a veinte personas a las ocho, sabiendo que atenderá a la última a mediodía, no está siendo desorganizada, o no solamente. Les está diciendo, con exquisita educación, cuánto valen sus mañanas.
        Beatriz > Alguno de ustedes estará pensando que la tecnología ya resolvió todo esto: se pide turno por teléfono, y asunto terminado. Yo también lo pensé. Lo que hemos visto es que la fila no desaparece: se muda. Antes se hacía de pie y en compañía; ahora se hace en la casa, a solas, mirando una pantalla que repite que somos el número treinta y uno. Se ganó comodidad, no lo niego, y mis rodillas lo agradecen. Pero se perdió algo que la fila tenía y la pantalla no: testigos. En una fila, si alguien se cuela, protestan diez. En la pantalla, nadie se entera.
        Beatriz > ¿Qué hacer, entonces? No esperen de mí un elogio de la paciencia. La paciencia es una virtud admirable que casi siempre recomienda quien llega tarde. Me conformo con algo más prosaico: que quien haga esperar diga cuánto y diga por qué. Cuesta poco y, según nuestros datos, alivia más que una silla cómoda.
        Beatriz > Y termino, porque veo que algunos miran hacia la puerta. Cuando preparaba esta charla, le pregunté a mi hijo de nueve años qué hacía él mientras esperaba. Me miró con lástima y me contestó: «Mamá, yo no espero; a mí me hacen esperar». Seis años de investigación, dos becas y un libro en prensa para llegar, más o menos, a esa misma frase. Muchas gracias.
      `,
      list: `
        Al observar las terminales se comprobó que la gente permanecía allí ociosa.
        Bajo el aparente desorden de ciertas oficinas se esconde un mensaje sobre el valor del tiempo ajeno.
        Cuanto más se prolonga la espera, mayor es el malestar que provoca.
        El equipo incluyó en su trabajo a quienes hacen cola por gusto.
        El turno a distancia aísla a quien aguarda, por más que le resulte cómodo.
        La actitud paciente es el mejor remedio contra el desgaste.
        La incertidumbre agota más que la demora en sí.
        Las malas noticias, aun comunicadas a tiempo, aumentan la tensión de la sala.
        Los tableros electrónicos rebajaron las protestas a la mitad.
        Mientras aguardan, las personas toman decisiones y resuelven asuntos.
        Quien ejerce la autoridad suele ser quien más antesalas soporta.
        Reconocer el retraso y explicarlo sale barato y surte efecto.
      `,
      items: `
        Nota 1 | B | The office is not only disorganised: it tells people "cuánto valen sus mañanas".
        Nota 2 | E | The phone queue is comfortable, but it is done "a solas" and without "testigos".
        Nota 3 | G | "Lo que desgasta no es el reloj; es no saber a quién creerle."
        Nota 4 | J | Waiting people calculate and negotiate, and one woman decided to leave her job: it is "un taller".
        Nota 5 | L | Saying how long and why "cuesta poco" and "alivia más que una silla cómoda".
      `,
    }),
    test('ll2', {
      title: 'La casa de los abuelos',
      intro: 'Va a escuchar una conversación entre dos hermanos españoles, Nuria y Gonzalo. Decida a quién corresponde cada afirmación: a Nuria, a Gonzalo o a ninguno de los dos.',
      audio: `
        Nuria > A ver, Gonzalo, que no te estoy pidiendo que firmes nada. Solo digo que la casa de los abuelos lleva tres años cerrada y que se nos está cayendo a cachos.
        Gonzalo > A cachos, a cachos… Tiene una gotera.
        Nuria > Tenía una gotera. Ahora tiene una piscina en el comedor.
        Gonzalo > Vale, muy graciosa. ¿Y tu solución es llenarla de gente de fin de semana, haciéndose fotos con el botijo?
        Nuria > Mi solución es que la casa se pague sola. Que, por cierto, los impuestos los llevo pagando yo desde que murió la abuela, y no te lo había dicho por no tener esta conversación.
        Gonzalo > Pues haberlo dicho, mujer. Hacemos cuentas y te doy mi mitad.
        Nuria > Que no es por el dinero. Bueno, un poco sí.
        Gonzalo > Mira, yo lo de alquilarla no lo descarto. Lo que no trago es eso de «experiencia rural auténtica». Auténtico era el abuelo echándonos del gallinero a gritos.
        Nuria > Eso lo escribió el de la agencia, no yo. A mí también me dio vergüenza ajena, para qué te voy a engañar.
        Gonzalo > Menos mal. ¿Y los vecinos? Porque la Sole nos retira el saludo como le metas ahí una despedida de soltero.
        Nuria > Pero si fue la Sole quien me dio la idea. Su sobrina alquila dos habitaciones, y ella les vende los huevos a precio de oro.
        Gonzalo > Anda, mira la Sole. Y yo aquí, defendiéndola.
        Nuria > Además, he estado mirando papeles. Hay una ayuda para arreglar tejados, siempre que la casa esté habitada unos meses al año.
        Gonzalo > ¿Una ayuda? Rellenas cuarenta impresos y te llega cuando el tejado ya está en el suelo. Acuérdate del primo Luis.
        Nuria > Al primo Luis se la negaron porque mandó la foto de otra casa.
        Gonzalo > Eso también es verdad. Aun así, yo no haría planes con ese dinero.
        Nuria > Ni yo. La pido y, si cae, cayó. El tejado lo vamos a pagar tú y yo, eso lo tengo clarísimo.
        Gonzalo > ¿Y quién va a estar pendiente de las llaves, de las sábanas, de que nadie se deje el grifo abierto? Porque tú vives a dos horas, y yo, a tres.
        Nuria > La sobrina de la Sole, que ya se ha ofrecido. Por un tanto por ciento, claro.
        Gonzalo > O sea, que lo tienes todo atado.
        Nuria > Atado, no. Hablado. Si es que hace dos años que no vas, Gonzalo. El pueblo que tú tienes en la cabeza ya no está.
        Gonzalo > Ahí me has dado. No voy porque cada vez que entro en esa cocina me falta alguien, ¿qué quieres que te diga? Casi prefiero la piscina a ver a un desconocido sentado en la silla del abuelo.
        Nuria > La silla me la llevé yo. Está en mi casa, con un cojín encima.
        Gonzalo > ¿Que te llevaste la silla? ¿Y cuándo pensabas contármelo?
        Nuria > Pues ahora, por lo visto. Oye, que si lo que quieres es vender, la casa, digo, también se puede hablar.
        Gonzalo > ¿Vender? Ni loco. ¿Tú sí?
        Nuria > Qué va, ni se me ha pasado por la cabeza. Lo decía por tantearte.
        Gonzalo > Pues menudo susto me has dado. A ver, te propongo una cosa: arreglamos el tejado a medias, este verano la usamos nosotros, con los críos, y en septiembre vemos lo del alquiler.
        Nuria > Sí, y en septiembre dirás que en Navidad, y en Navidad, que en primavera. Que te conozco.
        Gonzalo > Te lo pongo por escrito, si quieres.
        Nuria > No hace falta. Pero al albañil lo llamo yo, que el último que buscaste tú nos puso los azulejos del baño al revés.
        Gonzalo > Al revés, no. Con personalidad.
      `,
      items: `
        Ha corrido con un gasto sin decírselo al otro. | Nuria | Gonzalo | Ninguno de los dos | Nuria has paid the taxes since the grandmother died: "los llevo pagando yo".
        Considera acertada la manera en que la agencia presenta la casa. | Ninguno de los dos | Gonzalo | Nuria | Gonzalo says "no trago" that phrase, and it gave Nuria "vergüenza ajena".
        Estaba en un error sobre la postura de una vecina. | Gonzalo | Nuria | Ninguno de los dos | Gonzalo thought Sole would be angry, but she "me dio la idea", says Nuria.
        Confía en que el dinero público resuelva el problema del tejado. | Ninguno de los dos | Nuria | Gonzalo | He "no haría planes" with it, and she answers "Ni yo": they will pay for it themselves.
        Rehúye el lugar por las ausencias que le recuerda. | Gonzalo | Ninguno de los dos | Nuria | Gonzalo does not go because in that kitchen "me falta alguien".
        Estaría a favor de desprenderse de la casa. | Ninguno de los dos | Nuria | Gonzalo | Gonzalo says "Ni loco", and Nuria mentioned it only "por tantearte".
        Da por hecho que la decisión se irá aplazando. | Nuria | Ninguno de los dos | Gonzalo | Nuria predicts "en septiembre dirás que en Navidad".
      `,
    }),
    test('ll3', {
      title: 'Doce años en un cajón',
      intro: 'Va a escuchar una entrevista a una novelista argentina. Preste atención a lo que da a entender y elija la opción correcta.',
      audio: `
        Tomás > Irene Olmedo, doce años sin publicar y, de pronto, una novela de noventa páginas. ¿Qué pasó en el medio?
        Irene > Pasaron novecientas. Las otras ochocientas diez están en un cajón, y te aseguro que ahí hacen menos daño a la literatura.
        Tomás > Hubo quien te dio por retirada.
        Irene > Sí, leí un par de homenajes. Muy sentidos. Uno hasta me mejoraba la obra. Casi me dio pena aparecer viva.
        Tomás > Durante esos años diste clases en un colegio secundario. ¿Fue un paréntesis?
        Irene > Mirá, paréntesis lo llaman los que me entrevistan. Yo tenía treinta y cuatro pibes a las siete y media de la mañana, en pleno invierno. Si eso es un paréntesis, no quiero saber lo que es la frase principal. Y ahí aprendí a cortar. Un chico de quince años no te perdona un adjetivo de más: se pone a mirar por la ventana. Ojalá los críticos fueran tan claros.
        Tomás > Hablando de críticos, uno escribió que la novela es «deliberadamente fría».
        Irene > Es un hombre generoso. Por lo de «deliberadamente», digo.
        Tomás > ¿No estás de acuerdo?
        Irene > Yo lloré escribiendo el capítulo del hospital. Después lo releí, saqué todo lo que me había hecho llorar, y quedó el capítulo. Si al lector le llega frío, puede ser que se me haya ido la mano con la tijera. También puede ser que esté esperando que le avisen cuándo tiene que emocionarse.
        Tomás > Hay lectores que extrañan a la escritora de antes, la de las frases largas.
        Irene > Yo también la extraño. Tenía unas rodillas bárbaras. Pero aquella escribía para que se notara que sabía escribir, y eso, a los veintiocho, se perdona. A los cincuenta ya es mala educación.
        Tomás > La historia transcurre en un pueblo sin nombre, y muchos creyeron reconocer el tuyo.
        Irene > Me escribieron de cuatro pueblos distintos para quejarse. En uno estaban convencidos de que el comisario de la novela era el de ellos. Yo a ese señor no lo vi en mi vida. Después me puse contenta: si se reconocen en cuatro lugares a la vez, algo habré inventado bien.
        Tomás > De tu disciplina se cuentan maravillas. Dicen que te sentás a escribir todos los días a las cinco.
        Irene > A las cinco me levanto, que no es lo mismo. Pongo la pava, miro por la ventana, agrego una coma. Hay días en que la coma sobrevive y días en que la saco antes del desayuno. Si alguien ve ahí una disciplina, que me la explique, así la cobro en los talleres. Lo mío es más bien terquedad. La disciplina la tienen los que terminan los libros en dos años y encima contestan los mensajes.
        Tomás > El libro está dedicado «a mi hermano, que no lo va a leer». ¿Hay una pelea detrás?
        Irene > Todo el mundo me lo pregunta así, en voz bajita. No. Mi hermano cría abejas, vive feliz y no lee ni las instrucciones de los remedios. Se lo llevé igual. Lo tiene en la cocina, debajo de una pata de la heladera, para que no baile. Es el único ejemplar que cumple una función indiscutible.
        Tomás > Se viene la adaptación al cine. ¿Participaste en el guion?
        Irene > Me invitaron a una reunión. Había unas medialunas riquísimas. Me escucharon con una atención conmovedora y después hicieron lo que ya tenían decidido. No me quejo, ¿eh? Cobré, y el que vende la casa no puede volver a protestar por el color de las cortinas.
        Tomás > ¿Pero la vas a ver?
        Irene > Voy a ir al estreno, voy a saludar y voy a decir que es otra obra. Que es lo que se dice.
        Tomás > Este año quedaste finalista de un premio importante, y al final no fue. ¿Te dolió?
        Irene > A mi editor, muchísimo. Yo había preparado un discurso, por las dudas, y cuando no me lo dieron lo releí y estaba lleno de adjetivos. Así que el jurado me hizo un favor. Y sí, me dolió. Dos días. Al tercero tenía exámenes para corregir.
        Tomás > ¿Seguís dando clases, entonces? Con el éxito de la novela, muchos pensarían que ya no te hace falta.
        Irene > La plata de un libro corto también es corta. Pero, aunque fuera larga, el aula es el único lugar donde nadie me pregunta por mi próximo libro.
        Tomás > ¿Y qué le decís al alumno que quiere publicar mañana mismo?
        Irene > Que publicar no es una urgencia médica. Nadie se murió nunca de guardar un manuscrito. De sacarlo antes de tiempo, en cambio, conozco algunos casos. Pero no me hacen caso, y me parece perfecto: yo a esa edad tampoco escuchaba.
        Tomás > Justo tenía lo del próximo libro acá, para el final.
        Irene > Ya sé. Lo veo desde acá. Lo tenés subrayado.
        Tomás > ¿Y?
        Irene > Y nada. Que hace un mes que el cajón está abierto, y no es para ventilarlo.
      `,
      items: `
        ¿Cómo recuerda Irene los homenajes que le dedicaron? | Con sorna | Con gratitud | Con resentimiento | One "hasta me mejoraba la obra", and she was almost sorry "aparecer viva": pure irony.
        De sus años de profesora se desprende que… | los alumnos le enseñaron a ser concisa | la docencia la fue alejando de los libros | el horario le quitaba las ganas de escribir | With pupils who do not forgive "un adjetivo de más", "ahí aprendí a cortar".
        Al llamar «generoso» al crítico, sugiere que la frialdad de la novela… | quizá no fuera del todo intencionada | es un acierto que pocos han sabido apreciar | existe solo en la imaginación de él | He is generous "Por lo de «deliberadamente»": she may have cut too much.
        De la escritora que fue en su juventud, Irene critica… | su afán de lucimiento | su falta de oficio | su exceso de sentimentalismo | She wrote "para que se notara que sabía escribir": to show off, which means that she did have the skill.
        ¿Qué se deduce de sus palabras sobre la película? | Que la siente ajena y lo acepta | Que confía en que recoja sus sugerencias | Que lamenta haber cedido los derechos de la obra | They did "lo que ya tenían decidido", but "No me quejo": she sold the house.
        ¿Qué insinúa en su última respuesta? | Que ha vuelto sobre el material descartado | Que no piensa publicar nada más | Que la pregunta le parece una impertinencia | She says "el cajón está abierto" and "no es para ventilarlo": she is working on those pages again.
      `,
    }),
    test('ll4', {
      title: 'Lo que se les nota en la voz',
      intro: 'Va a escuchar a ocho personas que hablan de asuntos cotidianos. Decida qué actitud o sentimiento (A–K) transmite cada una. Sobran tres.',
      audio: `
        Voz > Persona uno.
        Marta > Que no se me malinterprete: a mi cuñada le deseo lo mejor. Entró a la empresa dos años después que yo y ya tiene oficina con ventana, y encima viaja a Lima cada mes. Se lo habrá ganado, no digo que no. Yo la felicité, claro. Con la boca chiquita, pero la felicité. Y esa noche no pegué el ojo, contando los años que llevo yo sentada frente a una pared.
        Voz > Persona dos.
        Ramiro > La humedad volverá a salir en octubre, como todos los octubres. He llamado al pintor, al fontanero y hasta a un señor que traía una varilla. Al final, uno aprende a colgar un cuadro encima. No es cosa de pelearse con una pared: las paredes siempre tienen más paciencia.
        Voz > Persona tres.
        Elena > Cuando el médico levantó la vista de los papeles, yo ya me había imaginado de todo. Me dijo: «Esto es cansancio, señora, váyase a dormir», y te juro que se me aflojó hasta la mandíbula. Tres semanas con un nudo en el estómago para nada. Salí a la calle, me compré un helado y me lo comí entero, bajo la lluvia.
        Voz > Persona cuatro.
        Julián > Muy amable el muchacho, muy de corbata, muy de «don Julián, usted no se preocupe». Justamente ahí fue cuando me empecé a preocupar. Nadie regala un viaje por contestar tres preguntas. Le dije que me lo mandara todo por escrito, con la letra grande y con la chiquita, y mire qué casualidad: no volvió a llamar. Con lo preocupado que estaba por mis vacaciones.
        Voz > Persona cinco.
        Carmen > Otra reunión. La cuarta de la semana, y para decidir, ojo, cuándo nos reunimos. Que si el acta, que si el orden del día, que si falta Paco. Hoy he cogido el bolso a las seis y cinco y me he ido. Como vuelva a oír eso de «ya que estamos todos», me subo a la mesa y grito.
        Voz > Persona seis.
        Ignacio > Mi hermano me pidió que lo acompañara a la notaría, y yo le contesté que tenía partido. Tenía partido, sí, de esos que se juegan todos los jueves. Fue solo, firmó lo que le pusieron delante y todavía lo está pagando. Nunca me lo ha echado en cara. Casi preferiría que lo hiciera. Si me dieran otra vez ese jueves, dejaba al equipo con diez.
        Voz > Persona siete.
        Teresa > La torta que salió en el periódico, por si no la ha visto, es la de mi hijo. Empezó batiendo claras en esta cocina, parado en un banquito porque no alcanzaba la mesa. Ayer vino un señor de un hotel a ofrecerle trabajo, y él le pidió una semana para pensarlo. ¡Una semana! Salió a su madre. El recorte lo llevo en el bolso, por si alguien pregunta.
        Voz > Persona ocho.
        Andrés > ¿El logotipo nuevo? Pues azul, creo. O verde. Mandaron una encuesta, y me parece que la contesté, aunque lo mismo la borré. Unos dicen que es un insulto a la historia de la casa, y otros, que ya era hora. A mí, mientras la nómina llegue el día treinta, como si ponen un pato.
      `,
      list: `
        Alivio
        Arrepentimiento
        Desconfianza
        Envidia
        Gratitud
        Hartazgo
        Indiferencia
        Nostalgia
        Orgullo
        Reproche
        Resignación
      `,
      items: `
        Persona 1 | D | She congratulated her only "con la boca chiquita" and lay awake comparing that window with her own "pared".
        Persona 2 | K | He has learned to "colgar un cuadro encima" of the damp: he has stopped fighting it.
        Persona 3 | A | After three weeks with "un nudo en el estómago", it was only tiredness.
        Persona 4 | C | "Nadie regala un viaje", and he wants it all "por escrito": he smells a trick.
        Persona 5 | F | The fourth meeting "de la semana", she walks out, and one more phrase will make her scream.
        Persona 6 | B | He would act differently "si me dieran otra vez ese jueves"; he blames himself, not his brother.
        Persona 7 | I | She carries "el recorte" to show people, and he "salió a su madre": she is bursting with pride in her son.
        Persona 8 | G | He is not sure of the colour, and they can put "un pato" for all he cares.
      `,
    }),
  ] },
  writing: { minutes: 150, tasks: [
    make('ww1', {
      title: 'La biblioteca de medianoche',
      prompt: `
        Una revista municipal le ha encargado un artículo de opinión sobre la apertura nocturna de la Biblioteca Central. Escuche la entrevista a la directora y lea las dos fuentes escritas.
        Escriba un artículo que integre, sin copiarla, la información esencial de las tres fuentes, haga balance de la experiencia y defienda una propuesta razonada. Ponga un título. Extensión: entre 400 y 450 palabras.
      `,
      cues: `
        Quiénes acuden de noche y qué buscan
        Qué problemas han surgido
        Qué debería hacer la ciudad a partir de ahora
      `,
      audio: `
        Martín > Nos acompaña Lucía Barrera, directora de la Biblioteca Central, que entre marzo y agosto, a modo de prueba, abrió hasta la medianoche. ¿Qué balance hace?
        Lucía > Prudente. Esperábamos estudiantes, y llegaron, sobre todo en época de exámenes. Lo que no esperábamos era lo demás: enfermeras que salen de turno, padres que no tienen en su casa un rincón callado, jubilados que duermen poco. Uno de cada tres visitantes nocturnos no toca un libro. Viene a estar.
        Martín > Habrá quien diga que para eso no hace falta una biblioteca.
        Lucía > Y habrá que preguntarle adónde iría él. Piense en los sitios de esta ciudad donde uno puede sentarse dos horas, a cubierto, sin que nadie le pregunte qué va a tomar. A mí me salen tres, y uno es la sala de espera del hospital. Había un señor que venía todas las noches con el mismo periódico, ya leído. Al mes le pregunté si quería que le buscara algo. Me contestó: «No, gracias, ya encontré lo que buscaba». Se refería al silencio, o a la compañía; no me atreví a preguntarle cuál de las dos cosas.
        Martín > Suena muy bien. ¿Dónde está el problema?
        Lucía > En que no le voy a pintar un cuadro idílico. A partir de las diez y media la sala se vacía, y no es fácil defender que se mantenga encendido un edificio de cuatro pisos para un puñado de personas. Tampoco es justo cargarlo todo sobre el personal. La prueba se hizo con voluntarios y con horas extra, y eso aguanta un semestre, no una década. En julio tuve a dos empleados de baja y a una tercera que se me quedó dormida en el mostrador. No la reprendí. Le puse un abrigo encima.
        Martín > Desde el ayuntamiento se ha insinuado que bastaría con poner máquinas: préstamo automático, cámaras y un vigilante en la puerta.
        Lucía > Lo he oído, sí. Y para prestar libros, bastaría. Pero acabo de decirle que un tercio de la gente no viene por los libros. Una máquina no se da cuenta de que alguien lleva tres noches llorando en la mesa del fondo. Mi gente, sí. Si la biblioteca nocturna va a ser un almacén con luz, prefiero que cerremos a las ocho y nos ahorremos el discurso.
        Martín > ¿Qué propone, entonces?
        Lucía > Tres cosas. Abrir un solo piso, el de abajo, que además tiene entrada propia. Cerrar a las once, y no a las doce. Y contratar gente para ese turno, con su horario y su sueldo, en lugar de estirar a la que ya tenemos. No es una propuesta heroica, ya lo sé. En la primera reunión alguien me dijo que le faltaba ambición.
        Martín > ¿Y qué le contestó?
        Lucía > Que prefiero una biblioteca que cierre a las once durante veinte años a una que cierre a las doce durante seis meses. Las ciudades están llenas de inauguraciones. Lo que escasea son las cosas que siguen abiertas cuando ya no hay fotógrafos.
        Martín > ¿Teme que la decisión se tome solo con las cifras delante?
        Lucía > No les tengo miedo a las cifras; las nuestras son bastante decentes. Temo que se lean deprisa. Once personas a las once de la noche parecen muy pocas, hasta que uno se pregunta quiénes son y por qué siguen ahí.
      `,
      text: `
        FUENTE 1. Informe de evaluación de la prueba (extracto)
        Entre marzo y agosto, la Biblioteca Central amplió su horario, de lunes a viernes, desde las 20 hasta las 24 h. El presente extracto resume los resultados.
        Afluencia. El promedio de visitas por noche fue de 118 en marzo, alcanzó un máximo de 164 en junio, en coincidencia con los exámenes, y descendió a 97 en agosto. La distribución a lo largo de la noche es muy desigual: siete de cada diez visitas se concentran entre las 20 y las 22 h, mientras que a las 23 h quedan, de media, once personas en todo el edificio.
        Público. Los estudiantes representan el 52 % de los visitantes nocturnos; los trabajadores, el 29 %; los jubilados, el 12 %, y otros grupos, el 7 % restante. Un 38 % declaró no haber entrado nunca antes en la biblioteca, proporción que en el horario diurno no pasa del 6 %. Preguntados por el motivo principal de su visita, el 47 % mencionó el estudio; el 33 %, el deseo de disponer de un lugar tranquilo, y el 20 %, la consulta o el préstamo de libros.
        Convivencia. No se registró ningún incidente de gravedad. Se recibieron, en cambio, catorce quejas por la temperatura de las salas y nueve por la presencia de personas dormidas, ninguna de las cuales, según el personal, molestaba a nadie.
        Costo. La ampliación supuso un gasto adicional equivalente al 9 % del presupuesto anual del centro. Casi dos tercios corresponden a horas extraordinarias; el resto, a iluminación, climatización y vigilancia. De utilizarse un solo piso, esta segunda partida se reduciría a menos de la mitad.
        Transporte. El 41 % de los encuestados afirmó que se marchaba antes de lo que deseaba por temor a perder el último autobús.
        Conclusiones. La comisión considera que existe una demanda real, si bien insuficiente para justificar que funcione el edificio completo. Advierte, asimismo, que los datos abarcan solo seis meses y que convendría disponer de un año entero antes de adoptar una decisión definitiva.

        FUENTE 2. Carta de un empleado a la revista
        Señora directora:
        Trabajo en la Biblioteca Central desde hace diecinueve años y fui de los primeros en apuntarme al turno de noche. No me arrepiento. He visto a gente quedarse dormida sobre un atlas con cara de no haber descansado en semanas, y a una muchacha preparar allí, noche tras noche, el examen que la sacó del taller donde cosía. Cuando aprobó, trajo un pastel para todos, vigilante incluido. Quien diga que aquello fue un capricho no estuvo.
        Dicho esto, quisiera contar lo que no sale en las fotografías. El último autobús pasa a las 22:45. De marzo a agosto volví a mi casa caminando o en taxi, y el taxi lo pagué yo. Lo mismo les ocurría a muchos usuarios, que a las diez y media empezaban a mirar el reloj y a recoger. Luego se dice que la sala se vacía, como si se vaciara sola. Tampoco se dice que las horas extra de mayo se cobraron en septiembre, ni que por la mañana, a las nueve, había que volver a estar en el mostrador con buena cara.
        Me pregunto, además, si no habría que haber empezado por otro lado. Las bibliotecas de los barrios cierran a las cinco de la tarde, justo cuando la gente sale de trabajar y los niños salen de la escuela. En la de mi barrio hay un cartel que dice «Horario provisional», y el cartel ya está amarillo. Mientras en el centro sobraba luz a medianoche, en mi calle faltaba desde la merienda.
        No pido que se cierre nada; bastante se ha cerrado ya. Pido que, antes de volver a encender la Central, alguien haga la cuenta completa: la de quienes la usan, la de quienes la atienden y la de quienes la tienen tan lejos que ni se han enterado de que abría de noche.
        Atentamente,
        Rubén Salas
      `,
      words: [400, 450],
      points: `
        Gave the article a title and an opening that is not a list of data
        Used at least one idea from the interview, two figures from the report and one point from the letter
        Put the information into your own words instead of copying sentences
        Weighed successes against problems before taking a position
        Defended a concrete proposal and answered one possible objection
        Linked the paragraphs with varied, formal connectors
        Kept a careful written style, without mistakes that catch the eye
      `,
      sample: `
        Una luz encendida hasta las once

        Cuando la Biblioteca Central decidió no cerrar hasta la medianoche, pensaba sobre todo en los estudiantes. Terminada la prueba, las cifras le dan la razón solo a medias: algo más de la mitad del público nocturno son, en efecto, estudiantes, pero el resto lo forman trabajadores que salen de turno, jubilados que duermen poco y padres en busca de un rincón callado. Más elocuente aún es que casi cuatro de cada diez visitantes no hubieran pisado antes el edificio. La noche, pues, no ha prolongado el horario de los de siempre: ha abierto la puerta a otros.

        Conviene, sin embargo, no dejarse deslumbrar. La afluencia alcanzó su punto más alto en junio, con los exámenes, y en agosto había caído por debajo de la inicial. A las once quedaban once personas repartidas en cuatro pisos, y el experimento absorbió casi una décima parte del presupuesto. A ello se suma un costo que no cabe en las tablas: el de unos empleados que lo sostuvieron a base de horas extra y buena voluntad, y que a la salida ya no encontraban autobús. Un servicio público que descansa sobre el entusiasmo ajeno tiene, a la postre, los días contados.

        ¿Significa esto que haya que dar marcha atrás? No lo creo. La directora ha planteado una salida razonable: un solo piso, cierre a las once y personal contratado para ese turno. Yo añadiría dos condiciones. La primera, que se retrase el último autobús, pues de poco sirve una sala de la que no se puede volver. La segunda, que parte de lo ahorrado se destine a las bibliotecas de barrio, que hoy cierran a las cinco, como lamenta con razón uno de los empleados. No se trata de elegir entre el centro y las afueras, sino de que la luz del primero no se pague con la penumbra de las segundas.

        Se objetará que un tercio de esos visitantes ni siquiera abre un libro. Es cierto, y no me parece un fracaso. Pocos lugares quedan en una ciudad donde se pueda estar sin consumir, y menos aún de noche. Una biblioteca que ofrece silencio y compañía a quien no los tiene en casa cumple su cometido, aunque el registro de préstamos no lo refleje. El propio informe recomienda reunir datos de un año entero antes de decidir; pues bien, que sea un año así, con menos horas y mejores condiciones. Más vale una luz modesta y duradera que un resplandor de un semestre.
      `,
    }),
    make('ww2', {
      title: 'De las notas a la carta formal',
      prompt: `
        El presidente de una comunidad de vecinos española ha tomado estas notas para escribir a la empresa que mantiene el ascensor. Le pide a usted que redacte la carta: formal, clara y eficaz.
        Seleccione y ordene la información, conserve los datos importantes, elimine lo que sobre y emplee el registro adecuado. Extensión: entre 200 y 250 palabras.
      `,
      text: `
        NOTAS PARA LA CARTA
        – Ascensor: ¡¡4 averías desde enero!! La última, el día 3
        – Vecina del quinto, 81 años, encerrada 50 minutos. Menudo susto se llevó la pobre
        – Teléfono de urgencias de la pegatina: 6 llamadas y ni caso (¿para qué lo ponen?)
        – La sacó el portero como pudo
        – Luego vino un técnico, majísimo. Que falta una pieza y que «ya nos dirán algo». Pues hasta hoy
        – Señor del cuarto, en silla de ruedas: lleva días sin pisar la calle. OJO, esto es lo más grave
        – El contrato pone que vienen en menos de una hora y que hacen revisión cada mes. Última revisión: ¡noviembre!
        – Y encima nos pasan la factura del trimestre como si nada. No pagar hasta que lo arreglen (votado en junta, todos a favor)
        – Pedir: fecha de la reparación, POR ESCRITO, antes del viernes 20. Y que el teléfono funcione, que para eso está
        – Si no contestan, nos buscamos a otros, que los hay a patadas
        – Firmo yo: Emilio Santos, presidente. Tono firme, pero sin faltar al respeto
      `,
      words: [200, 250],
      points: `
        Used the opening and close of a formal letter, with ustedes throughout
        Kept the facts: four breakdowns, day 3, fifty minutes, no answer on the emergency line, the neighbour in a wheelchair
        Contrasted what the contract promises with what the firm has done
        Said clearly what is asked for, in what form and by what date
        Kept the warning about payment and another firm, but in a polite and firm tone
        Turned the notes into full, connected sentences without colloquial phrases or asides
        Used formal structures correctly, such as "de no obtener respuesta" or "pese a lo cual"
      `,
      sample: `
        Muy señores míos:

        En calidad de presidente de la comunidad de propietarios, me dirijo a ustedes para trasladarles nuestro malestar por el servicio de mantenimiento del ascensor.

        Desde enero, el aparato ha sufrido cuatro averías. En la más reciente, ocurrida el pasado día 3, una vecina de ochenta y un años permaneció atrapada cincuenta minutos. Las seis llamadas que se hicieron al teléfono de urgencias quedaron sin respuesta, por lo que hubo de ser el portero quien la auxiliara con los medios a su alcance.

        El técnico que acudió después, cuyo trato fue impecable, nos informó de que era preciso sustituir una pieza. Desde entonces no hemos tenido noticia alguna. Mención aparte merece la situación de un vecino que se desplaza en silla de ruedas y que lleva días sin poder salir a la calle.

        Les recuerdo que el contrato los obliga a intervenir en menos de una hora y a efectuar una revisión mensual; la última, sin embargo, data de noviembre. Pese a ello, se nos ha remitido la factura del trimestre.

        Así las cosas, la junta ha acordado por unanimidad aplazar el pago hasta que la avería quede subsanada. Les rogamos que nos comuniquen por escrito, antes del viernes día 20, la fecha prevista para la reparación, y que garanticen la atención telefónica en caso de urgencia. De no obtener respuesta, nos veríamos obligados a recurrir a otra empresa.

        Atentamente,

        Emilio Santos
        Presidente de la comunidad
      `,
    }),
    make('ww3', {
      title: 'La cena, en cifras',
      prompt: `
        La sección de vida cotidiana de un periódico quiere publicar un artículo breve sobre los cambios en la hora de la cena. Le han enviado los resultados de una encuesta.
        Escriba el artículo: seleccione los datos más reveladores, compárelos, proponga una interpretación y cierre con una reflexión propia. No enumere todas las cifras. Ponga un título. Extensión: entre 200 y 250 palabras.
      `,
      text: `
        ENCUESTA A 1500 HOGARES DE PUERTO ALBA
        Las tres cifras de cada línea corresponden a 2005, 2015 y 2025.
        Cenan todos juntos a diario: 62 %, 44 %, 31 %
        Cenan todos juntos al menos un día a la semana: 91 %, 88 %, 86 %
        Preparan la cena en casa: 88 %, 74 %, 59 %
        Tienen la televisión encendida: 58 %, 49 %, 27 %
        Hay algún teléfono sobre la mesa: sin datos, 22 %, 63 %
        Duración media de la cena, en minutos: 41, 33, 24

        MOTIVOS PARA NO CENAR JUNTOS (2025)
        Horarios de trabajo: 54 %
        Actividades de los hijos: 27 %
        Cada uno prefiere cenar a su hora: 19 %
      `,
      words: [200, 250],
      points: `
        Gave the article a title and an opening that catches the reader
        Chose three to five telling figures instead of listing them all
        Compared different years or habits, for example daily dinners with weekly ones
        Offered a reason for the change and supported it with the survey
        Expressed numbers in varied ways, such as "seis de cada diez" or "se ha reducido a la mitad"
        Ended with a personal reflection, not with one more figure
      `,
      sample: `
        La mesa puesta, pero a turnos

        Hubo un tiempo, no tan lejano, en que en Puerto Alba bastaba con gritar «¡A cenar!» para llenar una mesa. Hoy conviene avisar con antelación. Según una encuesta realizada en 1500 hogares, las familias que cenan juntas a diario se han reducido a la mitad en veinte años: eran seis de cada diez y hoy son apenas tres.

        Sería tentador concluir que hemos dejado de querer vernos. Los datos, sin embargo, aconsejan prudencia. La cena compartida al menos una vez por semana resiste casi intacta, y, cuando se pregunta por qué no se repite más a menudo, más de la mitad señala los horarios de trabajo. Solo una minoría admite que prefiere cenar por su cuenta. No parece, pues, que falten ganas, sino horas.

        Más ambiguo resulta lo que ocurre una vez sentados. La televisión, tantas veces acusada de matar la conversación, se ha ido apagando, pero su lugar no lo ha ocupado la palabra: en casi dos de cada tres hogares hay ya un teléfono junto al pan. Quizá por eso la cena dura diecisiete minutos menos que en 2005.

        Cabe consolarse pensando que lo escaso se aprecia más. Con todo, una cena en común no se improvisa: alguien tiene que esperar a alguien. Tal vez sea eso, y no la receta, lo que estamos olvidando.
      `,
    }),
  ] },
  speaking: { minutes: 20, prepare: 30, tasks: [
    make('ss1', {
      title: 'Exposición a partir de varios materiales',
      prompt: `
        Tema 1: reparar o reemplazar. Lea los cuatro materiales y prepare una exposición de cinco o seis minutos sobre la costumbre de reparar los objetos.
        No resuma los materiales uno por uno: relaciónelos, señale en qué coinciden y en qué se contradicen, y termine con su propia valoración. Puede consultar sus notas, pero no leerlas.
      `,
      cues: `
        Por qué se repara cada vez menos, o por qué lo parece
        Qué se pierde y qué se gana al reemplazar
        Su opinión y alguna posible solución
      `,
      text: `
        MATERIAL 1. Columna de opinión
        Nos hemos puesto sentimentales con la aguja y el destornillador. Mi madre zurcía calcetines porque no había para otros, y el día en que pudo dejar de hacerlo no derramó una lágrima. Convertir en virtud lo que fue necesidad es un lujo de quien nunca la padeció. Ahora se organizan talleres de fin de semana para aprender a coser un botón, con café incluido, y la gente sube la foto del botón como si hubiera escalado algo.
        Dicho esto, reconozco que tirar una tostadora porque se le aflojó un tornillo tiene algo de rendición. La semana pasada lo hice. La dejé junto al contenedor, con el cable bien enrollado, no sé si por orden o por vergüenza. Al volver del trabajo ya no estaba. Alguien del barrio desayuna hoy tostadas a mi costa, y confieso que, desde entonces, miro a los vecinos con una mezcla de curiosidad y envidia.
        No propongo, pues, que volvamos a zurcir. Propongo que dejemos de aplaudirnos por hacerlo. El día en que arreglar una silla sea tan poco digno de una fotografía como sacar la basura, sabremos que la costumbre ha vuelto de verdad.

        MATERIAL 2. Encuesta a 1200 hogares de una ciudad
        Creen que habría que reparar más: 81 %.
        Llevaron a reparar algún objeto en el último año: 23 %.
        Motivos para no hacerlo: es más caro que comprar otro, 44 %; no saben adónde llevarlo, 31 %; les apetecía uno nuevo, 25 %.
        Objetos que más se reparan: calzado, 38 %; teléfonos, 29 %; electrodomésticos, 18 %; muebles, 9 %; otros, 6 %.

        MATERIAL 3. Testimonio de la dueña de un taller
        La gente cree que me trae aparatos, pero me trae historias. Un señor pagó por el arreglo de una radio más de lo que vale una nueva; era la que sonaba en la cocina de su casa de niño. En cambio, el que viene solo por ahorrar suele irse disgustado, porque le hago la cuenta y no le sale. Yo no puedo competir con una fábrica. Puedo competir con el olvido.
        Mi padre tenía tres empleados y yo no tengo ninguno. No es que falten clientes: faltan repuestos. Hay aparatos que llegan pegados, sin un solo tornillo, y para abrirlos tengo que romperlos. Cuando se lo explico al cliente, me mira como si la culpa fuera mía. A veces les digo que no han comprado una cosa, sino un plazo. No se ríen mucho.
        De vez en cuando se asoma algún muchacho y me pregunta si enseño el oficio. Le digo que sí, que venga el lunes. El lunes no viene nadie, y no se lo reprocho: con lo que se gana aquí, yo tampoco se lo recomendaría a un hijo.

        MATERIAL 4. Fragmento de un artículo divulgativo
        Que un objeto se pueda arreglar no depende del azar, sino de una serie de decisiones que alguien tomó antes de fabricarlo: si las piezas van atornilladas o pegadas, si se venden por separado, si las instrucciones están al alcance de cualquiera. Ninguna de esas decisiones es inocente, aunque tampoco hay por qué ver en todas ellas una conspiración. Un aparato pegado puede ser más ligero, más barato y más resistente al agua; el comprador, cuando elige, suele premiar justamente esas cualidades y rara vez pregunta por la cuarta.
        De ahí que los llamamientos a la conciencia individual tengan un efecto tan limitado. Pedirle a la gente que repare lo que no se diseñó para ser reparado es como pedirle que vuelva a pie de un sitio al que solo se llega en barco. Lo sensato sería que la posibilidad de arreglo figurara en la etiqueta, junto al precio, y que cada cual decidiera sabiendo lo que compra.
        Queda, con todo, una pregunta incómoda. Si los objetos duraran el doble, se fabricarían y se venderían muchos menos, y no todos los que hoy defienden la reparación han pensado en quienes viven de fabricarlos. Reparar también tiene un precio, y conviene ponerlo sobre la mesa antes de repartir las culpas.
      `,
      minutes: 6,
      points: `
        Opened with a clear idea and announced where the talk was going
        Used all four materials and connected them instead of summarising them in turn
        Commented on the gap in the survey between what people prefer and what they do, and offered an explanation
        Picked up something implied in the texts, such as irony or an unstated criticism
        Ended with a personal and nuanced assessment
        Spoke fluently, with precise words and complex sentences under control
        Kept to the time without reading from the notes
      `,
      sample: `
        Quisiera partir de una contradicción. Según la encuesta, ocho de cada diez hogares creen que deberíamos reparar más, pero menos de uno de cada cuatro lo ha hecho en el último año. La explicación fácil sería la hipocresía. Yo no la comparto: casi la mitad alega que sale más caro que comprar, y casi un tercio ni siquiera sabe adónde ir. Veamos primero si esa admiración es sincera y, después, qué merece salvarse.

        El columnista nos advierte, con malicia, de que idealizamos una costumbre nacida de la escasez. Tiene razón, y sin embargo él mismo flaquea: deja la tostadora con el cable enrollado, como quien pide perdón. Ahí coincide, quizá a su pesar, con la dueña del taller, para quien no se arreglan aparatos, sino recuerdos.

        Ahora bien, la nostalgia no abre una carcasa pegada. El artículo divulgativo pone el dedo en la llaga: la reparación se decide antes, en la fábrica. Eso explica que la dueña del taller tenga clientes y no tenga repuestos.

        ¿Con qué me quedo? Con que hay dos reparaciones distintas. Una es sentimental, y sobrevivirá sola, porque nadie le pone precio a la radio de su infancia. La otra es práctica, y esa no sobrevivirá a base de buenos propósitos: necesita piezas, talleres y una etiqueta honrada. Si lo dejamos todo en manos de la nostalgia, repararemos una radio y tiraremos cien tostadoras.
      `,
      other: {
        prompt: `
          Tema 2: que me atienda una persona. Lea los cuatro materiales y prepare una exposición de cinco o seis minutos sobre la atención al cliente por medio de asistentes automáticos.
          No resuma los materiales uno por uno: relaciónelos, señale en qué coinciden y en qué se contradicen, y termine con su propia valoración. Puede consultar sus notas, pero no leerlas.
        `,
        cues: `
          Por qué se han extendido los asistentes automáticos
          Qué ganan y qué pierden los usuarios y los empleados
          Su opinión y alguna posible solución
        `,
        text: `
          MATERIAL 1. Columna de opinión
          Llamé al banco para avisar de que había perdido la tarjeta y me atendió una voz encantadora que no existía. Me trató de tú, celebró mi paciencia y me ofreció, por este orden, un seguro, un préstamo y la posibilidad de valorar la llamada. De la tarjeta no supo qué decirme. Al cuarto intento descubrí el truco: quedarse callado. La máquina toleraba los gritos, los insultos y hasta los refranes, pero el silencio la desconcertaba, y entonces, como quien llama a un adulto, avisó a una persona.
          No soy enemigo del invento. A las tres de la madrugada prefiero una máquina despierta a un empleado dormido, y reconozco que jamás me ha contestado de mal humor. Lo que me subleva es que se nos presente como una mejora para nosotros lo que es, ante todo, un ahorro para ellos. Si de veras fuera un privilegio hablar con un programa, los clientes importantes lo exigirían. Y resulta que a esos les siguen dando el teléfono directo de un señor que se llama Ernesto.
          Al final, por cierto, la persona de verdad resolvió lo mío en dos minutos. Tenía la voz ronca y ni una pizca de encanto. Le puse la nota más alta que admitía el sistema, y el sistema, encantador como siempre, me dio las gracias por ayudarlo a mejorar.

          MATERIAL 2. Encuesta a 1500 usuarios
          Prefieren que los atienda una persona: 84 %.
          Utilizaron un asistente automático en el último mes: 61 %.
          Quedaron satisfechos: en trámites sencillos, 78 %; en reclamaciones, 19 %.
          Motivos para usarlo: evita la espera, 46 %; no había otra posibilidad, 37 %; da menos vergüenza preguntar, 17 %.

          MATERIAL 3. Testimonio de una teleoperadora
          Llevo dieciséis años al teléfono. Antes me pasaba la mañana dando horarios y saldos; ahora eso lo hace el asistente, y a mí me llega lo demás: el que ya ha repetido su problema cinco veces, la viuda que no sabe cómo dar de baja una línea, el que llora. Mis jefes dicen que me han quitado lo aburrido, y es verdad. Lo que no saben es que lo aburrido era también donde una descansaba. Hay días en que atiendo la mitad de llamadas que antes y llego a casa el doble de cansada.
          Eso sí: la semana pasada una señora me preguntó si yo era de verdad. Le dije que sí, que tenía hasta tos. Se echó a reír y me contó, por fin, lo que le pasaba.
          Mi hija me pregunta si no tengo miedo de que me sustituyan. Le contesto que ya me han sustituido, solo que a medias, y que la mitad que ha quedado es la que nadie sabe programar. Lo digo para tranquilizarla. Algunas noches hasta me lo creo.

          MATERIAL 4. Informe de una asociación de consumidores (extracto)
          Esta asociación no se opone a la atención automática, que ha acortado las esperas y ha ampliado los horarios. Observa, no obstante, que su calidad depende menos de la técnica que de la salida que se ofrezca cuando la técnica no basta. Entre las empresas analizadas, las que permiten pasar a una persona en cualquier momento reciben muchas menos quejas que las que ocultan esa opción, incluso cuando el programa que utilizan es idéntico.
          Se recomienda, por tanto, que el usuario sepa desde la primera frase si habla con una máquina; que pueda abandonar la conversación automática sin tener que adivinar cómo, y que no se vea obligado a contar dos veces el mismo problema. Se advierte, por último, de que las personas mayores figuran tanto entre quienes más se quejan del sistema como entre quienes más agradecen no tener que hacer cola en una ventanilla. Conviene, pues, desconfiar de quien hable en su nombre sin haberles preguntado.
          En cuanto al empleo, los datos disponibles no permiten conclusiones tajantes. En las empresas analizadas apenas ha habido despidos, pero tampoco se han cubierto las vacantes, y la formación de quienes siguen atendiendo al público no se ha adaptado a unas consultas cada vez más complejas.
        `,
        sample: `
          Empezaré por una paradoja. Más de ocho de cada diez usuarios prefieren que los atienda una persona y, sin embargo, seis de cada diez hablaron con una máquina el mes pasado. ¿Se contradicen? No del todo: un tercio largo confiesa que no tenía alternativa. Me propongo explicar por qué la máquina ha llegado para quedarse y en qué condiciones me parece aceptable.

          El primer motivo es evidente: funciona, pero solo a ratos. En los trámites sencillos convence a casi ocho de cada diez; en las reclamaciones, ni siquiera a dos. El columnista lo cuenta con mucha sorna: el programa le ofreció un préstamo cuando él había perdido la tarjeta. Y desliza una crítica más seria, la de que a los clientes importantes nadie les pone una máquina.

          Ahora bien, no solo paga el usuario. La teleoperadora admite que le han quitado lo aburrido, y a renglón seguido nos deja ver el precio: ahora todo lo que le llega es difícil.

          ¿Qué hacer, entonces? Coincido con la asociación de consumidores en que el problema no es la máquina, sino la puerta cerrada. Que conteste ella, si quiere, pero que diga lo que es y que sepa apartarse a tiempo. A mí no me molesta hablar con un programa; me molesta tener que quedarme callado para que me hagan caso.
        `,
      },
    }),
    make('ss2', {
      title: 'Conversación sobre la exposición',
      prompt: `
        Tema 1: reparar o reemplazar. Converse con la persona que le examina sobre lo que acaba de exponer. Le pedirá que aclare o amplíe sus ideas y le llevará la contraria. Matice, ponga ejemplos y defienda su postura durante cinco o seis minutos.
      `,
      follow: `
        ¿Con cuál de los cuatro materiales está usted menos de acuerdo, y por qué?
        ¿No le parece que el problema se exagera y que, en el fondo, afecta a muy poca gente?
        ¿A quién le corresponde dar el primer paso: a las empresas, a los ciudadanos o a quienes hacen las leyes?
        Cuénteme un caso que haya vivido usted o que conozca de cerca.
        ¿Cómo cree que veremos este asunto dentro de veinte años?
      `,
      minutes: 6,
      points: `
        Answered every question directly before adding detail
        Conceded part of an opposing view and then qualified it
        Gave at least two concrete examples that were not in the materials
        Reformulated or asked for clarification naturally when needed
        Used hedging and emphasis to suit the moment, such as "hasta cierto punto" or "ni mucho menos"
        Kept the conversation moving with few pauses and corrected slips without fuss
      `,
      sample: `
        Con el columnista, aunque es el que mejor me cae. Da a entender que coser un botón es una moda de gente ociosa, y mire, habrá de todo, pero en el barrio de mis padres había un zapatero en la esquina y a nadie se le ocurría llamarlo moda.

        ¿Que se exagera? Hasta cierto punto, se lo concedo: nadie se arruina por cambiar de tostadora. Ahora bien, multiplique usted esa tostadora por todos los hogares de una ciudad, y ya no me parece tan poca cosa.

        El primer paso, para mí, le toca al fabricante. ¿De qué me sirve la buena voluntad si el aparato viene pegado y sin repuestos? Le pongo un caso: el año pasado se me estropeó una batidora por una pieza de plástico del tamaño de una uña. La fábrica no la vendía suelta. Al final me la hizo un vecino con una impresora en tres dimensiones, y ahí sigue la batidora, tan campante.

        ¿Dentro de veinte años? No soy ni mucho menos adivino, pero sospecho que nos dará cierto apuro recordar la alegría con que tirábamos las cosas. O eso, o las estaremos tirando más deprisa.
      `,
      other: {
        prompt: `
          Tema 2: que me atienda una persona. Converse con la persona que le examina sobre lo que acaba de exponer. Le pedirá que aclare o amplíe sus ideas y le llevará la contraria. Matice, ponga ejemplos y defienda su postura durante cinco o seis minutos.
        `,
        sample: `
          Más que en desacuerdo, me deja con dudas el informe. Dice que basta con ofrecer una salida, y yo me pregunto: una salida ¿hacia quién? Porque, si al otro lado hay una sola persona agotada, como la teleoperadora, hemos cambiado de cola y nada más.

          ¿Exagerado? Hasta cierto punto. Para consultar un saldo, me da lo mismo una máquina que un notario. Pero todos acabamos teniendo, tarde o temprano, un problema que no cabe en un menú, y ese día no nos parece ninguna exageración.

          El primer paso deberían darlo las empresas, aunque me temo que no lo darán sin que alguien las empuje. Por ejemplo, a mi tía le cortaron la luz por un error, y el asistente le repetía que su contrato estaba al día. Tuvo que ir en persona, con el recibo en la mano. En cambio, ojo, a un amigo mío que tartamudea le parece una bendición escribirle a un programa que no lo apura.

          Dentro de veinte años… Pues no lo sé. Supongo que las máquinas serán estupendas y que hablar con una persona se anunciará como un lujo. Ojalá me equivoque, porque ni mucho menos lo deseo.
        `,
      },
    }),
    make('ss3', {
      title: 'Un titular para la portada',
      prompt: `
        Usted y la persona que le examina trabajan en una revista. El próximo número lleva en portada un reportaje sobre la amistad en la edad adulta, y tienen que ponerse de acuerdo en uno de estos dos titulares.
        TITULAR A: «Pasados los cuarenta no se hacen amigos: se conservan».
        TITULAR B: «Quedar para dentro de tres semanas: así mata la agenda la amistad».
        Dispone de un minuto para leer la tarjeta. Después negocien durante unos dos minutos, aplicando los criterios, hasta elegir un titular. Por último, conversen unos cuatro minutos sobre el tema del titular elegido.
      `,
      cues: `
        Criterio 1: que despierte la curiosidad sin engañar
        Criterio 2: que refleje una experiencia que muchos reconozcan
        Criterio 3: que no ofenda a una parte de los lectores
        Criterio 4: que dé pie a una conversación de fondo
      `,
      follow: `
        Yo prefiero el otro titular: me parece más atrevido. ¿Cómo me convencería?
        ¿Y no teme que ese titular haga sentirse mal a algunos lectores?
        De acuerdo, nos quedamos con uno. ¿Qué hay de cierto en lo que afirma?
        ¿Es distinta la amistad que nace en la edad adulta de la que viene de la infancia?
        ¿Se puede ser buen amigo de alguien a quien apenas se ve?
      `,
      minutes: 7,
      points: `
        Compared both headlines using at least three of the four criteria
        Reacted to the other person's arguments and gave way on some point
        Closed the agreement in words, saying which headline was chosen and why
        Explained what a headline assumes without saying it, or commented on its tone
        Took a clear position on the topic and supported it with an experience or an example
        Sounded spontaneous, with natural fillers and idiomatic phrases
      `,
      sample: `
        A ver, si le parece, empezamos por descartar. El A es redondo, no se lo discuto, y curiosidad despierta. Pero me chirría por el tercer criterio: a quien se acaba de mudar a los cincuenta le estamos diciendo que llega tarde. Y además no es verdad, o no siempre.

        Entiendo lo que me dice, que el B es más largo y menos atrevido. Ahí le doy la razón. Ahora bien, ¿quién no ha mandado ese mensaje de «a ver si nos vemos» sabiendo que no iba a pasar? En cuanto a reconocerse, gana de calle. ¿Y si lo acortamos? «Quedar para dentro de tres semanas», y lo de la agenda, debajo, en letra pequeña. ¿Le convence? Pues entonces, nos quedamos con el B: engancha, no ofende a nadie y da que hablar.

        Sobre el tema en sí, yo creo que echarle la culpa a la agenda es comodísimo. Supone que el tiempo nos lo quita alguien, cuando muchas veces lo repartimos nosotros. A una de mis mejores amigas la conocí a los cuarenta y seis, en una sala de espera, y nos vemos cuatro veces al año, si llega. Eso sí, cuando nos vemos, apagamos el teléfono. Al fin y al cabo, no es cuestión de cuántas horas, sino de estar de verdad en ellas.
      `,
    }),
  ] },
} satisfies Exam;
