import { make, test, type Exam } from './dsl';

/** C2 practice exam. All texts, people, books, studies and figures are invented. */
export default {
  level: 'c2',
  reading: { minutes: 75, tasks: [
    test('r1', {
      title: 'El afinador y sus silencios',
      intro: 'Lea el texto y elija la opción adecuada para cada uno de los diez huecos.',
      text: `
        Don Aurelio Bianchi lleva medio siglo afinando pianos en Rosario y sus alrededores, y a quien le pregunta por el secreto del oficio le responde sin [1] que no hay ninguno: se trata de escuchar. Dicho así, parece poca cosa; pero basta con acompañarlo una mañana para que tanta modestia quede en [2].

        [3] cruza la puerta de una casa, pide que apaguen la radio, el ventilador y, si hace falta, a los parientes. Después levanta la tapa del instrumento, pulsa una tecla y permanece inmóvil, [4] alguien, desde el fondo de la caja, le estuviera contando algo en voz baja. Solo entonces abre el maletín. Nadie recuerda haberlo visto consultar un reloj.

        Cobra poco, y a veces nada. Su hija, que le lleva las cuentas, sostiene que semejante generosidad acabará por dar al [5] con el negocio; él se limita a encogerse de hombros. No es que [6] el dinero: es que le parece una grosería hablar de él delante de un piano.

        Tampoco oculta sus antipatías. Los afinadores electrónicos, que resuelven en un santiamén lo que a él le lleva dos horas, le merecen un respeto [7], por no decir nulo. La máquina, alega, acierta con la nota pero ignora la sala: no sabe que hay cortinas, que hay humedad, que quien va a tocar tiene ochenta años y la mano izquierda cansada. «Afinar sin saber para quién —dice— es como [8] un traje a un maniquí». Cuesta no darle la razón, [9] uno sospeche que en su argumento hay tanto de nostalgia como de acústica.

        Ningún aprendiz ha durado más de un año en el taller. Don Aurelio no lo achaca a la falta de oído, sino a la falta de paciencia, y añade que, cuando él cierre, los pianos de la zona tendrán que acostumbrarse a sonar parecidos. No lo dice con amargura ni con afán de que lo contradigan, sino como quien [10] constancia de un hecho. Luego baja la tapa, guarda las herramientas en el orden de siempre y, ya en la puerta, se vuelve un momento hacia el instrumento, por si le quedara algo que añadir.
      `,
      items: `
        Hueco 1 | ambages | atisbos | embates | "Sin ambages" means plainly, without beating about the bush; the others are glimpses and onslaughts.
        Hueco 2 | entredicho | vilo | ciernes | "Quedar en entredicho" means to be called into question; the others mean in suspense and in the making.
        Hueco 3 | No bien | Más bien | A poco que | "No bien" plus the indicative "cruza" means as soon as; "a poco que" would need the subjunctive.
        Hueco 4 | cual si | tal cual | comoquiera que | With "le estuviera contando" only "cual si", a literary "como si", makes an unreal comparison.
        Hueco 5 | traste | garete | desastre | The set phrase is "dar al traste con", to ruin; "garete" goes with "irse".
        Hueco 6 | desdeñe | codicie | atesore | He charges little, so one might think he scorns money; "No es que" rejects that idea, not greed or hoarding.
        Hueco 7 | exiguo | acérrimo | prolijo | The words "por no decir nulo" ask for an adjective that means very small.
        Hueco 8 | entallar | enhebrar | engarzar | "Entallar un traje" is to fit a suit to a body; you thread a needle (enhebrar) and set a jewel (engarzar).
        Hueco 9 | aun cuando | habida cuenta de que | a sabiendas de que | "Sospeche" and the contrast call for "aun cuando", even if; the other two take the indicative and do not concede.
        Hueco 10 | deja | cobra | presta | The set phrase is "dejar constancia de", to put on record.
      `,
    }),
    test('r2', {
      title: 'Un mapa hecho de oído',
      intro: 'Del siguiente texto se han extraído seis enunciados. Decida qué enunciado (A–H) corresponde a cada hueco. Sobran dos.',
      text: `
        Cuando la maestra jubilada Pilar Cifuentes propuso en el pleno de Hontanar de Arriba, un municipio de ciento noventa habitantes, que el ayuntamiento comprara una grabadora, hubo quien pensó que quería dejar registro de lo que allí se decía. [1] Lo que pretendía era guardar los sonidos del pueblo antes de que se apagaran: el chirrido de la verja del lavadero, el silbido con que los pastores llamaban a los perros, las tres maneras distintas de pregonar el pan.

        La grabadora se compró, de segunda mano y tras dos votaciones. Durante el primer invierno, Pilar salió casi siempre sola. Volvía con horas enteras de viento y alguna que otra tos. [2] Fue entonces cuando entendió que los sonidos no se cazan: hay que ir a casa de la gente y preguntar por ellos.

        A partir de ahí el proyecto cambió de naturaleza. Los vecinos, que al principio la miraban con sorna, empezaron a discutir. ¿Cómo sonaba el molino cuando bajaba poca agua? ¿Daba la campana chica dos toques o tres para avisar de un incendio? [3] Así que Pilar optó por grabar también las discusiones, y hoy son, a decir de los visitantes, lo mejor del archivo.

        La colección se puede escuchar en una antigua panadería, donde no hay una sola pantalla. [4] Quien entra recibe un plano, unos auriculares y una advertencia: conviene recorrer las calles sin prisa, porque algunas grabaciones duran más que el paseo.

        No todo han sido parabienes. Un musicólogo reprochó al proyecto que mezclara sonidos auténticos con imitaciones: el silbido del pastor, por ejemplo, lo reproduce un nieto que nunca ha guardado ovejas. [5] A ella, con todo, le interesa menos el sonido en sí que la persona que se tomó la molestia de recordarlo.

        Queda por resolver qué pasará cuando Pilar no pueda hacerse cargo. Tres pueblos de la comarca han pedido consejo para montar archivos parecidos, y desde la capital de la provincia se han brindado a custodiar las cintas en un depósito con temperatura controlada. [6] «Un sonido fuera de su sitio —suele decir— es solo ruido con fecha». De momento, las cintas siguen en la panadería y la llave, debajo de la maceta de siempre.
      `,
      list: `
        Pilar no le quita la razón, e incluso ha hecho rotular esas piezas como recreaciones.
        En semejantes disputas nadie cedía, y rara vez quedaba alguien capaz de arbitrarlas.
        Desde entonces, las sesiones se graban y se archivan por orden de fecha.
        La sospecha, que a más de un concejal le quitó el sueño, era infundada.
        De ahí que los tres pueblos acabaran cediendo sus propias cintas a la capital.
        Del material de aquellos meses apenas se salvaron cuatro minutos.
        La ausencia es deliberada, por mucho que algunos la atribuyan a la falta de presupuesto.
        La oferta es sensata, y ella la ha rechazado dos veces.
      `,
      items: `
        Hueco 1 | D | "La sospecha" picks up what "hubo quien pensó", and "Lo que pretendía era" then corrects it.
        Hueco 2 | F | "Aquellos meses" is "el primer invierno", when she recorded only wind and coughs.
        Hueco 3 | B | "Semejantes disputas" refers to the two questions the neighbours argue about.
        Hueco 4 | G | "La ausencia" is that of screens: "no hay una sola pantalla".
        Hueco 5 | A | "No le quita la razón" answers the musicologist, and "esas piezas" are the imitations.
        Hueco 6 | H | "La oferta" is to keep the tapes in the capital; her saying explains why she refuses.
      `,
    }),
    test('r3', {
      title: 'Cinco estrellas',
      intro: 'Lea el siguiente ensayo de un escritor mexicano y elija la opción correcta.',
      text: `
        La semana pasada me sacaron una muela y, antes de que se me pasara la anestesia, el consultorio ya quería saber qué tan probable era que yo lo recomendara a un amigo. Del cero al diez. Con la mitad de la cara dormida puse un nueve, que es la nota que pongo siempre: el diez me parece servil y el ocho, según me explicó una vez una cajera al borde de las lágrimas, equivale a pedir su cabeza. Me quedé pensando en la palabra «amigo». No tengo amigos a los que les recomiende extracciones.

        No vengo a quejarme de las encuestas; sería como quejarse de la humedad. Tampoco voy a sostener que antes, cuando el cliente descontento tenía que escribir una carta, buscar un sobre y sobrevivir al mostrador del correo, se viviera mejor. Se vivía con menos recursos: el que recibía un mal trato se lo llevaba a su casa y lo rumiaba en familia. Que hoy un taxista grosero tenga algo que perder me parece un adelanto, y desconfío de quienes lo lamentan, que suelen ser personas a las que nadie ha tratado mal en su vida.

        Lo que me inquieta es otra cosa, más pequeña y, por lo mismo, más difícil de barrer. Calificar nos ha vuelto a todos un poco jefes. Uno entra a una fonda con hambre y sale con un dictamen. La sopa ya no está rica: está a la altura de lo esperado. El mesero no fue amable: el servicio fue atento, aunque mejorable. Hemos adoptado, sin que nadie nos lo pidiera y desde luego sin que nadie nos lo pagara, la prosa del supervisor, y con la prosa nos vino el gesto: esa ceja que se levanta un milímetro antes de probar el primer bocado.

        Se me dirá que la crítica es tan vieja como la cocina. Lo es. Pero la crítica exige un trabajo que la estrella ahorra. Mi abuela podía dedicar una sobremesa entera a demoler el mole de una cuñada, y al cabo de dos horas de demolición sabíamos algo del mole, bastante de la cuñada y muchísimo de mi abuela. Había argumentos, pruebas, antecedentes; había, sobre todo, una persona que se exponía al hablar. El que deja dos estrellas a las tres de la mañana no se expone a nada. Ni siquiera miente: simplemente no dice.

        Y, sin embargo, obedecemos. Yo, que escribo esto con tanta suficiencia, el mes pasado me quedé en la puerta de una librería de viejo, en Puebla, porque le habían puesto un tres punto cuatro. Un tres punto cuatro, me dije: por algo será. Pasé de largo y comí en un lugar de cuatro punto ocho, impecable, iluminado como un quirófano, del que no recuerdo absolutamente nada. Días después, por puro remordimiento, leí los comentarios de la librería. Uno se quejaba de que olía a libro. Otro, de que el dueño, al ver lo que llevaba, le había dicho que había una edición mejor y más barata en la tienda de enfrente.

        Desde entonces le doy vueltas a aquel librero. Según los criterios que hoy nos rigen, es un desastre: pierde ventas, opina sin que lo consulten, manda la clientela a la competencia. No hay casilla para lo que hizo, y sospecho que ahí está el problema. No es que el promedio se equivoque; el promedio no se equivoca nunca, como no se equivoca un termómetro cuando uno le pregunta la hora. Somos nosotros los que hemos empezado a hacerle preguntas de otra especie: adónde ir, a quién creerle, si valió la pena.

        Mi propuesta, ya que todo artículo debe terminar con una, es modesta hasta la vergüenza. No borremos nada, no firmemos ningún manifiesto. Simplemente, de vez en cuando, comamos algo y no se lo contemos a nadie. O mejor: contémoselo a una sola persona, con detalle, con injusticia, exponiéndonos a que nos lleve la contraria. Volveré a Puebla en cuanto pueda, y entraré a esa librería sin consultar nada. Si el dueño me maltrata, lo contaré en la sobremesa. Y si alguien, al terminar de leer esta página, siente el impulso de ponerle una calificación, le ruego que considere el nueve.
      `,
      items: `
        Al contar que siempre pone un nueve, el autor da a entender que… | las notas han perdido su sentido literal | suele quedar contento con el trato | teme que el personal tome represalias contra él | An eight "equivale a pedir su cabeza", so the numbers no longer mean what they say.
        ¿Qué actitud adopta ante la época en que las quejas se mandaban por carta? | No la añora, pues dejaba más indefenso al cliente | Echa de menos la discreción con que se vivían los disgustos | Cree que obligaba a argumentar mejor | He calls today's power "un adelanto" and distrusts "quienes lo lamentan".
        ¿Qué reprocha al cliente que sale de la fonda «con un dictamen»? | Que asuma un papel que no le corresponde | Que exija demasiado a un lugar modesto | Que disimule su enojo con fórmulas corteses | Rating has made us "un poco jefes", with "la prosa del supervisor" nobody asked for.
        ¿Qué valora, ante todo, en las críticas de su abuela? | Que la comprometían a ella | Que eran más justas | Que no salían del círculo familiar | What mattered "sobre todo" was "una persona que se exponía".
        El caso del librero de Puebla le sirve para sostener que… | hay méritos que ninguna puntuación recoge | los promedios altos suelen estar inflados | la honradez arruina al comerciante | "No hay casilla para lo que hizo", although what he did was honest and generous.
        ¿Qué tono domina en el cierre del ensayo? | Burlón, también consigo mismo | Solemne, como corresponde a un llamado a la acción | Resignado ante un cambio que juzga irreversible | He mocks his own "propuesta" and asks readers to "considere el nueve".
      `,
    }),
    test('r4', {
      title: 'Diez libros sobre la ciudad',
      intro: 'Lea estas diez reseñas breves (A–J) y decida a cuál corresponde cada una de las ocho afirmaciones. Sobran dos reseñas.',
      list: `
        En este ensayo sobre los mercados de barrio, la autora renuncia de antemano al lamento. Los puestos cierran, admite, pero también cerraban en la época que hoy se añora; lo que ha cambiado es que ahora alguien lleva la cuenta. El resultado es un libro incómodo por igual para nostálgicos y para promotores.
        Nadie discutirá la erudición del volumen, que reúne varios siglos de ordenanzas sobre el ruido. Cabe preguntarse, eso sí, para quién se ha escrito: las notas ocupan más espacio que el texto, y el lector que no traiga aprendido el vocabulario jurídico se quedará en la puerta.
        El autor recorrió a pie el contorno de doce ciudades medianas y comprobó que en ninguna coincidía con el del plano. Más que un defecto de los mapas, ve en ese desfase una virtud de los barrios, que crecen según las necesidades de quien los habita y no según las previsiones del urbanista.
        Se vende como una historia de los bancos públicos y es, en realidad, un alegato en favor del derecho a no hacer nada. La tesis, seductora, habría ganado con algún dato: el autor da por demostrado que los asientos desaparecen de las plazas y levanta sobre esa suposición doscientas páginas brillantes.
        Las entrevistas a conductores de autobús nocturno que componen este libro desmienten una idea muy arraigada: la de que la madrugada es el reino de la soledad. Los pasajeros de esas horas se conocen, se guardan el asiento y avisan al chofer si alguno falta. De día, en cambio, nadie levanta la vista.
        Quien busque recetas saldrá defraudado. La arquitecta describe once plazas que funcionan y once que no, y confiesa en el epílogo que, tras quince años de trabajo, sigue sin poder predecir a cuál de los dos grupos pertenecerá la siguiente. Esa franqueza vale más que muchos manuales.
        Reedición de un clásico menor sobre los patios de vecinos. Leído hoy, sorprende menos por lo que cuenta que por lo que calla: las mujeres que barrían, cosían y mediaban en las peleas aparecen apenas como ruido de fondo. El nuevo prólogo lo señala con tacto y sin ensañarse.
        La tesis de que las avenidas arboladas se diseñaron para vigilar mejor a los paseantes es tan original como endeble. La autora la defiende con gracia y, cuando le faltan pruebas, con más gracia todavía. Se lee de un tirón y se olvida con la misma facilidad.
        Tres cocineras, un cartero y un afilador cuentan el mismo barrio y no se ponen de acuerdo ni en el nombre de las calles. El compilador, con buen criterio, se abstiene de corregirlos: anota las discrepancias al margen y deja que sea el lector quien cargue con la duda.
        El catálogo de la exposición sobre rótulos comerciales se sostiene por sí solo, y hasta mejora lo expuesto. Las fotografías respetan el deterioro de los letreros, y los textos, breves, explican por qué restaurarlos habría sido una forma de falsearlos.
      `,
      items: `
        Quien firma la obra reconoce hasta dónde llega su saber, y eso se le aplaude. | F | She admits she still cannot predict the result, and "Esa franqueza vale más" than many handbooks.
        Reparar lo dañado habría equivalido a traicionarlo. | J | Restoring the signs would have been "una forma de falsearlos".
        El declive que hoy se denuncia no es nuevo; lo nuevo es que se registre. | A | Stalls "también cerraban" before; now "alguien lleva la cuenta".
        Se ofrecen versiones incompatibles sin decidir cuál es la cierta. | I | The compiler "se abstiene de corregirlos" and leaves the doubt to the reader.
        El asunto que se anuncia es más bien un pretexto para defender otra causa. | D | It is sold as a history of benches but is "en realidad, un alegato".
        Con el paso del tiempo, lo más revelador del libro ha resultado ser una omisión. | G | It surprises less for what it tells than "por lo que calla".
        La falta de correspondencia entre lo previsto y lo real se juzga saludable. | C | In the mismatch with the map he sees "una virtud de los barrios".
        Donde se esperaría aislamiento, hay trato y cuidado mutuo. | E | Night passengers know each other and "se guardan el asiento".
      `,
    }),
  ] },
  listening: { minutes: 35, tasks: [
    test('l1', {
      title: 'El pariente pobre del tiempo libre',
      intro: 'Va a escuchar una conferencia de una investigadora colombiana sobre la espera. Elija la opción correcta.',
      audio: `
        Profesora Arango > Buenas tardes. Me pidieron que hablara del tiempo libre, y voy a cometer la descortesía de hablar de su pariente pobre: el tiempo de espera. Lo hago porque llevo seis años estudiándolo y porque, si les hablara del tiempo libre, tendría que confesar que apenas lo conozco de oídas.
        Profesora Arango > Empecemos por deshacer un equívoco. Se suele decir que esperar es no hacer nada. Nuestro equipo pasó catorce meses en las salas de una terminal de buses, libreta en mano, y lo que vio fue una actividad frenética. La gente que espera calcula, negocia, vigila maletas ajenas, ensaya conversaciones difíciles. Una señora nos contó que había decidido allí, entre un bus que no llegaba y otro que ya se había ido, dejar su empleo. No quiero decir con esto que las terminales sean buenas consejeras. Quiero decir que la espera no es un hueco, sino un taller.
        Profesora Arango > Ahora bien, no todas las esperas pesan lo mismo, y aquí viene lo que más nos sorprendió. Nosotros partíamos de la hipótesis más perezosa: a más minutos, más malestar. Pues no. Quienes aguardaban cuarenta minutos sabiendo que serían cuarenta se mostraban bastante más serenos que quienes aguardaban quince sin que nadie les explicara nada. Lo que desgasta no es el reloj; es no saber a quién creerle. En cuanto un empleado salía a dar la cara, aunque fuera para anunciar una mala noticia, los hombros de toda la sala bajaban a la vez.
        Profesora Arango > De ahí pasamos a una cuestión más espinosa: quién hace esperar a quién. Hagan memoria. Rara vez el que manda hace antesala. El tiempo ajeno es una de las pocas cosas que se pueden gastar sin que aparezcan en ninguna factura, y por eso se gasta con tanta alegría. Cuando una oficina cita a veinte personas a las ocho, sabiendo que atenderá a la última a mediodía, no está siendo desorganizada, o no solamente. Les está diciendo, con exquisita educación, cuánto valen sus mañanas.
        Profesora Arango > Alguno de ustedes estará pensando que la tecnología ya resolvió todo esto: se pide turno por teléfono, y asunto terminado. Yo también lo pensé. Lo que hemos visto es que la fila no desaparece: se muda. Antes se hacía de pie y en compañía; ahora se hace en la casa, a solas, mirando una pantalla que repite que somos el número treinta y uno. Se ganó comodidad, no lo niego, y mis rodillas lo agradecen. Pero se perdió algo que la fila tenía y la pantalla no: testigos. En una fila, si alguien se cuela, protestan diez. En la pantalla, nadie se entera.
        Profesora Arango > ¿Qué hacer, entonces? No esperen de mí un elogio de la paciencia. La paciencia es una virtud admirable que casi siempre recomienda quien llega tarde. Me conformo con algo más prosaico: que quien haga esperar diga cuánto y diga por qué. Cuesta poco y, según nuestros datos, alivia más que una silla cómoda.
        Profesora Arango > Y termino, porque veo que algunos miran hacia la puerta. Cuando preparaba esta charla, le pregunté a mi hijo de nueve años qué hacía él mientras esperaba. Me miró con lástima y me contestó: «Mamá, yo no espero; a mí me hacen esperar». Seis años de investigación, dos becas y un libro en prensa para llegar, más o menos, a esa misma frase. Muchas gracias.
      `,
      items: `
        ¿Qué insinúa la conferenciante al principio? | Que ella dispone de poco ocio | Que el tema propuesto carece de interés | Que hablará de ambos temas | She knows free time only "de oídas", by hearsay.
        ¿Con qué fin menciona a la mujer que resolvió dejar su empleo? | Mostrar que esperar puede ser fecundo | Prevenir contra las decisiones tomadas en caliente | Ilustrar la angustia del viajero | The example supports her claim that waiting "no es un hueco, sino un taller".
        ¿Qué idea previa desmintieron las observaciones del equipo? | Que el malestar crece con la duración | Que una mala noticia se prefiere al silencio | Que la falta de información irrita a los viajeros | The hypothesis "a más minutos, más malestar" failed: "Pues no".
        Según ella, citar a todo el mundo a la misma hora… | es una forma cortés de marcar jerarquías | se debe sin más a la mala organización | le sale caro a la propia oficina | The office tells people "cuánto valen sus mañanas"; it is not only disorganised.
        ¿Qué echa en falta en los turnos que se piden por teléfono? | La presencia de otros que puedan protestar | La posibilidad de saber qué puesto se ocupa | La comodidad que ofrecían las salas | What was lost is "testigos": on the screen "nadie se entera".
        ¿Para qué cita las palabras de su hijo? | Para restar importancia a su propio mérito | Para lamentar el poco tiempo que le dedica | Para probar que los niños toleran mejor la espera | Six years of research led her "a esa misma frase", she jokes.
      `,
    }),
    test('l2', {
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
        Nuria > Si es que hace dos años que no vas, Gonzalo. El pueblo que tú tienes en la cabeza ya no está.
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
        Estaría a favor de desprenderse de la casa. | Ninguno de los dos | Nuria | Gonzalo | Gonzalo says "Ni loco", and Nuria mentioned it only "por tantearte".
        Ha corrido con un gasto sin decírselo al otro. | Nuria | Gonzalo | Ninguno de los dos | Nuria has paid the taxes since the grandmother died: "los llevo pagando yo".
        Estaba en un error sobre la postura de una vecina. | Gonzalo | Nuria | Ninguno de los dos | Gonzalo thought Sole would be angry, but she "me dio la idea", says Nuria.
        Considera acertada la manera en que la agencia presenta la casa. | Ninguno de los dos | Gonzalo | Nuria | Gonzalo says "no trago" that phrase, and it gave Nuria "vergüenza ajena".
        Da por hecho que la decisión se irá aplazando. | Nuria | Ninguno de los dos | Gonzalo | Nuria predicts "en septiembre dirás que en Navidad".
        Rehúye el lugar por las ausencias que le recuerda. | Gonzalo | Ninguno de los dos | Nuria | Gonzalo does not go because in that kitchen "me falta alguien".
      `,
    }),
    test('l3', {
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
        Tomás > Justo tenía esa pregunta acá, para el final.
        Irene > Ya sé. La veo desde acá. La tenés subrayada.
        Tomás > ¿Y?
        Irene > Y nada. Que hace un mes que el cajón está abierto, y no es para ventilarlo.
      `,
      items: `
        ¿Qué da a entender Irene sobre las páginas que no publicó? | Que no estaban a la altura de lo publicado | Que habrían ofendido a personas de su entorno | Que la editorial las rechazó | In the drawer they do "menos daño a la literatura", a joke about their quality.
        ¿Cómo recuerda los homenajes que le dedicaron? | Con sorna | Con gratitud | Con resentimiento | One "hasta me mejoraba la obra", and she was almost sorry "aparecer viva": pure irony.
        De sus años de profesora se desprende que… | los alumnos le enseñaron a ser concisa | la docencia la alejó de los libros | el horario le quitaba las ganas de escribir | With pupils who do not forgive "un adjetivo de más", "ahí aprendí a cortar".
        Al llamar «generoso» al crítico, sugiere que la frialdad de la novela… | quizá no fuera del todo intencionada | es un acierto que pocos han sabido apreciar | existe solo en la imaginación de él | He is generous "Por lo de «deliberadamente»": she may have cut too much.
        ¿Qué se deduce de sus palabras sobre la película? | Que la siente ajena y lo acepta | Que confía en que recoja sus sugerencias | Que lamenta haber cedido los derechos de la obra | They did "lo que ya tenían decidido", but "No me quejo": she sold the house.
        ¿Qué insinúa en su última respuesta? | Que ha vuelto sobre el material descartado | Que no piensa publicar nada más | Que la pregunta le parece una impertinencia | She says "el cajón está abierto" and "no es para ventilarlo": she is working on those pages again.
      `,
    }),
  ] },
  writing: { minutes: 120, tasks: [
    make('w1', {
      title: 'La biblioteca de medianoche',
      prompt: `
        Una revista municipal le ha encargado un artículo sobre la apertura nocturna de la Biblioteca Central. Escuche la entrevista a la directora y lea las dos fuentes escritas.
        Escriba un artículo que integre, sin copiarla, la información esencial de las tres fuentes, haga balance de la experiencia y defienda una propuesta razonada. Ponga un título. Extensión: entre 300 y 350 palabras.
      `,
      cues: `
        Quiénes acuden de noche y qué buscan
        Qué problemas han surgido
        Qué debería hacer la ciudad a partir de ahora
      `,
      audio: `
        Locutor > Nos acompaña Lucía Barrera, directora de la Biblioteca Central, que desde marzo abre hasta la medianoche. ¿Qué balance hace?
        Lucía > Prudente. Esperábamos estudiantes, y llegaron, sobre todo en época de exámenes. Lo que no esperábamos era lo demás: enfermeras que salen de turno, padres que no tienen en su casa un rincón callado, jubilados que duermen poco. Uno de cada tres visitantes nocturnos no toca un libro. Viene a estar.
        Locutor > Habrá quien diga que para eso no hace falta una biblioteca.
        Lucía > Y habrá que preguntarle por qué no. Ahora, tampoco le voy a pintar un cuadro idílico. A partir de las diez y media la sala se vacía, y no es fácil defender que se mantenga encendido un edificio de cuatro pisos para un puñado de personas. Ni es justo cargarlo todo sobre el personal. El plan piloto se hizo con voluntarios y con horas extra, y eso aguanta un semestre, no una década.
        Locutor > ¿Qué propone, entonces?
        Lucía > Abrir un solo piso, cerrar a las once y contratar gente para ese turno. Prefiero una biblioteca que cierre a las once durante veinte años a una que cierre a las doce durante seis meses.
      `,
      text: `
        FUENTE 1. Datos del plan piloto, de marzo a agosto
        Promedio de visitas por noche: 118 en marzo, 164 en junio, 97 en agosto.
        Público nocturno: estudiantes, 52 %; trabajadores, 29 %; jubilados, 12 %; otros, 7 %.
        Visitantes que nunca antes habían entrado en la biblioteca: 38 %.
        Personas presentes a las 23 h, en promedio: 11.
        Costo adicional: 9 % del presupuesto anual de la biblioteca.

        FUENTE 2. Carta de un empleado a la revista (extracto)
        Fui de los primeros en apuntarme al turno de noche, y no me arrepiento. He visto a gente quedarse dormida sobre un atlas con cara de no haber descansado en semanas. Pero el último autobús pasa a las 22:45, y desde marzo vuelvo a casa caminando o a costa de mi bolsillo, igual que muchos usuarios. Me pregunto, además, si no habría que empezar por otro lado. Las bibliotecas de los barrios cierran a las cinco de la tarde, justo cuando la gente sale de trabajar. Mientras en el centro sobra luz a medianoche, en mi calle falta desde la merienda.
      `,
      words: [300, 350],
      points: `
        Gave the article a title and an opening that is not a list of data
        Used at least one idea from the interview, one figure from the data and one point from the letter
        Put the information into your own words instead of copying sentences
        Weighed successes against problems before taking a position
        Defended a concrete proposal and answered one possible objection
        Linked the paragraphs with varied, formal connectors
        Kept a careful written style, without mistakes that catch the eye
      `,
      sample: `
        Una luz encendida hasta las once

        Cuando la Biblioteca Central decidió no cerrar hasta la medianoche, pensaba sobre todo en los estudiantes. Seis meses después, las cifras le dan la razón solo a medias: algo más de la mitad del público nocturno estudia, en efecto, pero el resto lo forman trabajadores que salen de turno, jubilados y padres en busca de un rincón callado. Más elocuente aún es que casi cuatro de cada diez visitantes no hubieran pisado antes el edificio. La noche, pues, no ha prolongado el horario de los de siempre: ha abierto la puerta a otros.

        Conviene, sin embargo, no dejarse deslumbrar. La afluencia alcanzó su punto más alto en junio, con los exámenes, y en agosto había caído por debajo de la inicial. A las once quedan once personas repartidas en cuatro pisos, y el experimento absorbe casi una décima parte del presupuesto. A ello se suma un costo que no figura en las tablas: el de unos empleados que lo han sostenido a base de horas extra y buena voluntad, y que a la salida ya no encuentran autobús.

        ¿Significa esto que haya que dar marcha atrás? No lo creo. La directora ha planteado una salida razonable: un solo piso, cierre a las once y personal contratado. Yo añadiría dos condiciones. La primera, que se acuerde un último autobús posterior al cierre, pues de poco sirve una sala de la que no se puede volver. La segunda, que lo ahorrado se destine a las bibliotecas de barrio, que hoy cierran a las cinco, como lamenta con razón uno de los empleados.

        Se objetará que un tercio de esos visitantes ni siquiera abre un libro. Es cierto, y no me parece un fracaso. Pocos lugares quedan en una ciudad donde se pueda estar sin consumir, y menos aún de noche. Una biblioteca que ofrece silencio y compañía a quien no los tiene en casa cumple su cometido, aunque el registro de préstamos no lo refleje. Más vale una luz modesta y duradera que un resplandor de un semestre.
      `,
    }),
    make('w2', {
      title: 'Del enfado a la carta formal',
      prompt: `
        El presidente de una comunidad de vecinos española ha escrito este borrador para la empresa que mantiene el ascensor. Le pide a usted que lo convierta en una carta formal, clara y eficaz.
        Conserve todos los datos importantes, elimine lo que sobre y cambie el registro. Extensión: entre 150 y 200 palabras.
      `,
      text: `
        Hola, buenas:
        Os escribo porque lo del ascensor ya es de traca. Se ha vuelto a quedar parado, y van cuatro veces desde enero, y la última, el día 3, pilló dentro a la señora del quinto, que tiene ochenta y un años, y se tiró allí cincuenta minutos, que se dice pronto. Llamamos al teléfono ese de urgencias que ponéis en la pegatina y no lo cogía nadie, o sea, ¿para qué lo ponéis? Al final la sacó el portero como pudo. Luego vino un chico muy majo, eso sí, pero dijo que faltaba una pieza y que ya nos diría algo. Pues hasta hoy. Y encima nos pasáis la factura del trimestre como si nada. No la vamos a pagar hasta que arregléis la cosa, y si no, pues nos buscamos a otros, que los hay. Decidnos algo antes del viernes 20, y por escrito, que luego las palabras se las lleva el viento.
        Venga, un saludo,
        Emilio Santos, el del segundo (soy el presidente este año)
      `,
      words: [150, 200],
      points: `
        Used the opening and close of a formal letter, with ustedes throughout
        Kept the facts: four breakdowns, day 3, fifty minutes, no answer on the emergency line
        Said clearly what is asked for, in what form and by what date
        Kept the warning about payment and another firm, but in a polite and firm tone
        Removed the colloquial phrases, asides and repetitions
        Ordered the letter: reason for writing, facts, request, consequence
        Used formal structures correctly, such as "de no obtener respuesta" or "pese a lo cual"
      `,
      sample: `
        Muy señores míos:

        En calidad de presidente de la comunidad de propietarios, me dirijo a ustedes para trasladarles nuestro malestar por el servicio de mantenimiento del ascensor.

        Desde enero, el aparato ha sufrido cuatro averías. En la más reciente, ocurrida el pasado día 3, una vecina de ochenta y un años permaneció atrapada cincuenta minutos. El teléfono de urgencias que figura en la cabina no fue atendido en ningún momento, por lo que hubo de ser el portero quien la auxiliara con los medios a su alcance.

        El técnico que acudió después, cuyo trato fue impecable, nos informó de que era preciso sustituir una pieza. Desde entonces no hemos tenido noticia alguna, pese a lo cual se nos ha remitido la factura del trimestre.

        Así las cosas, la comunidad ha resuelto aplazar el pago hasta que la avería quede subsanada. Les rogamos que nos comuniquen por escrito, antes del viernes día 20, la fecha prevista para la reparación. De no obtener respuesta, nos veríamos obligados a recurrir a otra empresa.

        Atentamente,

        Emilio Santos
        Presidente de la comunidad
      `,
    }),
  ] },
  speaking: { minutes: 20, prepare: 30, tasks: [
    make('s1', {
      title: 'Reparar o reemplazar',
      prompt: `
        Lea los tres materiales y prepare una exposición de seis o siete minutos sobre la costumbre de reparar los objetos. No los resuma uno por uno: relaciónelos, señale en qué coinciden y en qué se contradicen, y termine con su propia valoración. Puede consultar sus notas, pero no leerlas.
      `,
      cues: `
        Por qué se repara cada vez menos, o por qué lo parece
        La distancia entre lo que se dice y lo que se hace
        Qué se pierde y qué se gana al reemplazar
        Su conclusión
      `,
      text: `
        MATERIAL 1. Fragmento de una columna de opinión
        Nos hemos puesto sentimentales con la aguja y el destornillador. Mi madre zurcía calcetines porque no había para otros, y el día en que pudo dejar de hacerlo no derramó una lágrima. Convertir en virtud lo que fue necesidad es un lujo de quien nunca la padeció. Dicho esto, reconozco que tirar una tostadora porque se le aflojó un tornillo tiene algo de rendición.

        MATERIAL 2. Encuesta a 1200 hogares de una ciudad
        Creen que habría que reparar más: 81 %.
        Llevaron a reparar algún objeto en el último año: 23 %.
        Motivos para no hacerlo: es más caro que comprar otro, 44 %; no saben adónde llevarlo, 31 %; les apetecía uno nuevo, 25 %.

        MATERIAL 3. Testimonio de la dueña de un taller
        La gente cree que me trae aparatos, pero me trae historias. Un señor pagó por el arreglo de una radio más de lo que vale una nueva; era la que sonaba en la cocina de su casa de niño. En cambio, el que viene solo por ahorrar suele irse disgustado. Yo no puedo competir con una fábrica. Puedo competir con el olvido.
      `,
      minutes: 7,
      points: `
        Opened with a clear idea and announced where the talk was going
        Used all three materials and connected them instead of summarising them in turn
        Commented on the gap between the 81 % and the 23 %, and offered an explanation
        Picked up something implied in the texts, such as irony or an unstated criticism
        Ended with a personal and nuanced assessment
        Spoke fluently, with precise words and complex sentences under control
        Kept to the time without reading from the notes
      `,
      sample: `
        Quisiera partir de una contradicción. Según la encuesta, ocho de cada diez hogares creen que deberíamos reparar más, pero apenas uno de cada cuatro lo ha hecho en el último año. La explicación fácil sería la hipocresía. Yo no la comparto: casi la mitad alega que sale más caro que comprar, y casi un tercio ni siquiera sabe adónde ir. El entorno, pues, castiga justamente lo que decimos admirar. Veamos primero si esa admiración es sincera y, después, qué merece salvarse.

        El columnista nos advierte, con malicia, de que idealizamos una costumbre nacida de la escasez. Tiene razón, y sin embargo él mismo flaquea cuando admite que tirar una tostadora por un tornillo le parece una rendición. Ahí coincide, quizá a su pesar, con la dueña del taller, para quien no se arreglan aparatos, sino recuerdos.

        ¿Con qué me quedo? Con que hay dos reparaciones distintas. Una es sentimental, y sobrevivirá sola, porque nadie le pone precio a la radio de su infancia. La otra es práctica, y esa no sobrevivirá a base de buenos propósitos: necesita talleres, repuestos y precios sensatos. Si lo dejamos todo en manos de la nostalgia, repararemos una radio y tiraremos cien tostadoras.
      `,
    }),
    make('s2', {
      title: 'Conversación sobre la exposición',
      prompt: `
        Responda a las preguntas de la persona que le examina, que le llevará la contraria. Matice, ponga ejemplos y defienda su postura.
        1. ¿No es la reparación un pasatiempo para quien tiene tiempo y dinero?
        2. ¿A quién le toca dar el primer paso: a quien fabrica, a quien compra o a quien legisla?
        3. Si un objeto nuevo funciona mejor y gasta menos, ¿qué sentido tiene conservar el viejo?
        4. ¿Hay algo que usted no repararía nunca? ¿Por qué?
        5. ¿Se puede decir de las relaciones humanas lo mismo que de los objetos, o la comparación es tramposa?
      `,
      minutes: 7,
      points: `
        Answered every question directly before adding detail
        Conceded part of an opposing view and then qualified it
        Gave at least two concrete examples that were not in the materials
        Reformulated or asked for clarification naturally when needed
        Used hedging and emphasis to suit the moment, such as "hasta cierto punto" or "ni mucho menos"
        Kept the conversation moving with few pauses and corrected slips without fuss
      `,
      sample: `
        Hasta cierto punto, sí, se lo concedo: quien trabaja diez horas al día no va a pasarse el domingo desmontando una lavadora. Pero fíjese en que eso no prueba que reparar sea un capricho, sino que lo hemos puesto difícil. En el barrio de mis padres había un zapatero en la esquina, y a nadie se le ocurría llamarlo pasatiempo.

        ¿Quién debe empezar? Para mí, el fabricante. ¿De qué me sirve querer arreglar un teléfono si viene pegado y sin repuestos? Ahora bien, si el viejo gasta el doble que el nuevo, lo cambio sin remordimientos; tampoco se trata de vivir en un museo. ¿Que si hay algo que no repararía nunca? Un casco de bicicleta que ya ha recibido un golpe: ahí la nostalgia puede salir muy cara.

        Y lo de las relaciones… Es una comparación bonita, y por eso mismo sospechosa. Un jarrón no opina sobre cómo lo pegan. A una amistad, en cambio, no la arregla uno solo, y a veces lo más honrado es reconocer que no tiene arreglo.
      `,
    }),
    make('s3', {
      title: 'Titulares sobre la amistad adulta',
      prompt: `
        Lea estos titulares sobre la amistad en la edad adulta. Compare los puntos de vista, explique qué da por supuesto cada uno y diga con cuál está más de acuerdo. Después converse sobre el tema de manera espontánea.
      `,
      cues: `
        «Pasados los cuarenta no se hacen amigos: se conservan»
        «Quedar para dentro de tres semanas: la agenda mata la amistad»
        «Los compañeros de trabajo no son tus amigos, y es una buena noticia»
        «Vivir lejos, hablar a diario: la distancia ya no es excusa»
      `,
      minutes: 6,
      points: `
        Compared at least three of the headlines
        Explained what a headline assumes without saying it
        Took a clear position and gave reasons for it
        Supported it with an experience or an example
        Reacted to the tone of a headline: exaggeration, irony, provocation
        Sounded spontaneous, with natural fillers and idiomatic phrases
      `,
      sample: `
        A ver, lo primero que me llama la atención es que casi todos dan la amistad por amenazada: por la edad, por la agenda, por el trabajo. El de los cuarenta me parece rotundo a más no poder. Supone que uno, a cierta edad, ya está hecho, y yo conocí a una de mis mejores amigas a los cuarenta y seis, en una sala de espera.

        El que más me convence es el de los compañeros de trabajo, aunque suene antipático. Entiendo que no desprecia a nadie; lo que viene a decir es que se puede trabajar a gusto con alguien sin deberle confidencias, y eso, francamente, quita un peso de encima.

        Con el de la distancia tengo mis reservas. Hablar a diario está muy bien, pero hablar no es lo mismo que estar. Hay cosas que solo salen cuando llevas dos horas en la misma cocina y ya no queda nada que contarse.
      `,
    }),
  ] },
} satisfies Exam;
