import { make, test, type Exam } from './dsl';

/** C1 practice exam, built like the real paper since 2024. All texts, people, firms, places and studies are invented. */
export default {
  level: 'c1',
  reading: { minutes: 90, tasks: [
    test('rr1', {
      title: 'Bases de una convocatoria',
      intro: 'Lea las bases de esta convocatoria de residencias y elija, para cada pregunta, la única opción que se ajusta al texto.',
      text: `
        RESIDENCIAS DE TRADUCCIÓN LITERARIA CASA DEL ESTERO
        Bases de la convocatoria

        Primera. Objeto. La Fundación Casa del Estero (en adelante, la Fundación) convoca cuatro residencias de traducción literaria, de ocho semanas de duración cada una, destinadas a la conclusión de proyectos ya iniciados. Quedan excluidas las traducciones cuya publicación se haya producido con anterioridad a la fecha de cierre de esta convocatoria, así como aquellas que no cuenten con la autorización de quien ostente los derechos de la obra original, salvo que esta sea de dominio público.

        Segunda. Requisitos. Podrán postular personas mayores de edad, de cualquier nacionalidad, que acrediten al menos una traducción publicada en los últimos seis años. No será exigible titulación universitaria alguna. Se admitirán proyectos presentados por dos personas, que serán evaluados como una sola candidatura y percibirán, en conjunto, una única dotación.

        Tercera. Solicitudes. Las solicitudes se presentarán exclusivamente por vía electrónica, antes de las 18:00 horas del 30 de abril. Si la documentación estuviera incompleta, se requerirá a la persona interesada para que la subsane en el plazo de diez días hábiles; de no hacerlo, se la tendrá por desistida de su solicitud. No será subsanable la falta de la muestra de traducción, cuya omisión determinará la exclusión inmediata.

        Cuarta. Evaluación. Un comité de cinco especialistas ponderará la calidad de la muestra (hasta 50 puntos), la viabilidad del plan de trabajo (hasta 30) y el interés de la obra (hasta 20). Las candidaturas que no alcancen 30 puntos en el primer apartado no serán valoradas en los restantes. En caso de empate, se dará prioridad a quien traduzca desde una lengua con escasa presencia en los catálogos del país; de persistir la igualdad, resolverá el voto de la presidencia. El fallo será inapelable.

        Quinta. Dotación. Cada residencia comprende alojamiento, espacio de trabajo y una asignación de 1.800.000 pesos. El 70 % de dicha cantidad se abonará durante la primera semana; el 30 % restante, una vez recibida la memoria final, que deberá remitirse dentro de los treinta días siguientes al término de la estancia. Los gastos de traslado correrán por cuenta de la persona beneficiaria, si bien la Fundación podrá sufragarlos, previa solicitud motivada, cuando el desplazamiento supere los mil kilómetros.

        Sexta. Obligaciones. La persona beneficiaria deberá residir de manera efectiva en la Casa y participar en una actividad pública, sin remuneración adicional. Las ausencias superiores a tres días consecutivos requerirán autorización escrita; de no mediar esta, la Fundación podrá dar por terminada la residencia y reclamar la parte proporcional de la asignación.

        Séptima. Derechos. La participación en el programa no supone cesión alguna de derechos sobre la traducción. No obstante, la persona beneficiaria autoriza a la Fundación a difundir, sin fines comerciales, un fragmento no superior a diez páginas, y se obliga a mencionar la residencia en la edición resultante.

        Octava. Renuncias y suplencias. Junto con las cuatro candidaturas seleccionadas, el comité designará dos suplentes, por orden de puntuación. Quien renuncie a la residencia antes del 1 de agosto no quedará sujeto a penalización alguna. Si la renuncia se produjera con posterioridad a esa fecha, o una vez iniciada la estancia, la persona afectada deberá reintegrar las cantidades que hubiera percibido y no podrá concurrir a las dos convocatorias siguientes, a menos que acredite enfermedad grave u otra causa de fuerza mayor. La condición de suplente no genera derecho alguno para ediciones futuras.

        Novena. Acompañantes. El alojamiento es de uso individual, salvo en el caso de las candidaturas conjuntas. Excepcionalmente, la Fundación autorizará la presencia de un menor a cargo de la persona beneficiaria, siempre que esta lo haya hecho constar en la solicitud y no en un momento posterior.

        Décima. Aceptación. La presentación de una solicitud implica la aceptación íntegra de estas bases. Las dudas que suscite su interpretación serán resueltas por la Fundación, que se reserva la facultad de declarar desierta alguna de las residencias si la calidad de las candidaturas así lo aconsejara.
      `,
      items: `
        ¿Cuál de estos proyectos quedaría fuera de la convocatoria? | Una traducción que salió a la venta semanas antes del cierre | Una versión a medio terminar, con permiso del titular de los derechos | Una obra de dominio público para la que no se ha pedido permiso | Works published “con anterioridad a la fecha de cierre”, 30 April, are excluded; public-domain works need no permission.
        ¿Qué deben tener en cuenta dos traductoras que se presenten juntas? | Se repartirán el dinero previsto para una residencia | Cada una de ellas recibirá su propia puntuación | Solo una de las dos podrá alojarse en la Casa | They receive “en conjunto, una única dotación”; joint applications are the exception to single rooms.
        ¿Qué ocurre si alguien olvida adjuntar la muestra de traducción? | Queda descartado sin posibilidad de corregirlo | Dispone de diez días hábiles para hacerla llegar | Se le tiene por desistido si no contesta al aviso | That omission “determinará la exclusión inmediata”; the ten days are for other documents.
        Una candidatura obtiene 28 puntos por la muestra. ¿Qué sucede con ella? | Su plan de trabajo no llega a puntuarse | Puede salvarse gracias al interés de la obra | Queda pendiente del voto de la presidencia | Below 30 points candidates “no serán valoradas en los restantes” sections.
        ¿Qué se establece sobre la ayuda económica? | Una parte está supeditada a la entrega de un informe | Se cobra íntegramente al comienzo de la estancia | Cubre el viaje de quienes residan a menos de mil kilómetros | The last 30 % is paid “una vez recibida la memoria final”.
        Una persona seleccionada renuncia en septiembre sin alegar motivo alguno. ¿Qué consecuencia tiene? | No podrá presentarse a las dos ediciones siguientes | Conservará lo cobrado si la sustituye un suplente | Pasará a la lista de suplentes de la próxima edición | After 1 August one “no podrá concurrir a las dos convocatorias siguientes” and must pay back the money, unless there is a serious cause.
      `,
    }),
    test('rr2', {
      title: 'La biblioteca que presta taladros',
      intro: 'Del siguiente artículo se han extraído seis frases. Decida qué frase corresponde a cada hueco. Sobra una.',
      text: `
        Cuando el Ayuntamiento de Valdelumbre cedió el local de la antigua oficina de correos, nadie imaginó que acabaría lleno de escaleras, máquinas de coser y tiendas de campaña. Todo empezó con una discusión doméstica. Amparo Lizarralde, bibliotecaria jubilada, necesitaba hacer dos agujeros en una pared y su marido pretendía comprar un taladro. [1] De aquella negativa nació, hace seis años, la Cosateca, un servicio de préstamo que hoy reúne más de novecientos objetos.

        El funcionamiento copia, casi sin cambios, el de una biblioteca corriente: carné, plazo de devolución y catálogo en línea. [2] Aquí no se cobra ninguna multa: quien se retrasa debe dedicar una tarde a limpiar o reparar material en el taller. La medida, que al principio se tomó a broma, ha tenido un efecto inesperado. [3] Hay incluso quien apura el plazo a propósito para tener una excusa y volver a pasarse por allí.

        El catálogo retrata bastante bien al pueblo. Lo más solicitado no son las herramientas, como cabría suponer, sino las sillas plegables y las ollas de gran tamaño, que circulan sin descanso de un cumpleaños a otro. Les siguen los carritos de bebé, que en muchas familias dejan de hacer falta antes de que venza la garantía. En el extremo contrario, una máquina para hacer pasta lleva cuatro años esperando a su primer usuario. Nadie se atreve a retirarla, porque se ha convertido en una especie de mascota.

        No todo han sido facilidades. Durante el primer invierno, la mitad de los objetos volvía con alguna pieza de menos, y el grupo fundador llegó a plantearse el cierre. [4] Desde entonces, cada préstamo comienza con una breve demostración, y cada artículo lleva una libreta en la que los usuarios anotan las averías y firman. Los desperfectos disminuyeron en pocos meses, y no porque se vigilara más, sino porque la gente empezó a sentirse responsable ante el siguiente vecino de la lista.

        Más delicada resultó la relación con los comercios. El dueño de la ferretería, Eusebio Carmona, reconoce que al enterarse del proyecto puso el grito en el cielo. Escribió al Ayuntamiento, habló de competencia desleal y llegó a colgar en el escaparate un cartel en el que preguntaba, con bastante mala uva, si también pensaban prestar el pan. [5] Quien prueba una buena lijadora prestada, explica ahora, termina a menudo comprando las lijas, la pintura y, a veces, hasta la lijadora. Hoy es él quien revisa gratis las herramientas eléctricas cada trimestre.

        Varios municipios de la comarca han pedido consejo para abrir su propia Cosateca, y Lizarralde les contesta siempre lo mismo: que no empiecen por los objetos. [6] Un almacén repleto, advierte, no sirve de nada si a nadie le apetece entrar a preguntar. De ahí que en Valdelumbre haya una mesa grande, una cafetera y varias sillas desparejadas justo a la entrada, antes de la primera estantería.

        ¿Ha cambiado el pueblo? La fundadora huye de las grandes palabras. Le basta con señalar un dato que no figura en ninguna memoria anual: desde que existe la Cosateca, dice, la gente ha vuelto a llamar a la puerta del vecino. Y no siempre para devolver algo.
      `,
      list: `
        Varios de aquellos infractores son hoy voluntarios fijos.
        Lo primero, insiste, es crear un lugar acogedor.
        Ella se negó en redondo a gastar dinero en algo que pasaría el resto de su vida en un armario.
        En lugar de endurecer las normas, optaron por explicar mejor las cosas.
        Por eso se decidió finalmente elevar el importe de las sanciones.
        La única diferencia notable está en el trato que reciben los morosos.
        Tardó un año en admitir que sus ventas no habían bajado, sino todo lo contrario.
      `,
      items: `
        Hueco 1 | C | “De aquella negativa” needs a refusal just before it: she would not spend money on a drill.
        Hueco 2 | F | The next sentence explains the difference: “no se cobra ninguna multa” to people who are late.
        Hueco 3 | A | This is the “efecto inesperado” of making late borrowers spend an afternoon in the workshop.
        Hueco 4 | D | What follows is explanation, “una breve demostración”, and not more control.
        Hueco 5 | G | It links his first anger with “termina a menudo comprando”, his present view.
        Hueco 6 | B | It completes “que no empiecen por los objetos” and leads to the table and the coffee.
      `,
    }),
    test('rr3', {
      title: 'Elogio del rodeo',
      intro: 'Lea este ensayo y elija la opción que mejor recoge lo que dice o da a entender el autor.',
      text: `
        Mi padre tenía una relación sentimental con los atajos. Se jactaba de conocer todos los de Arequipa y, sin embargo, jamás llegó temprano a ninguna parte. El atajo no era para él una manera de ganar tiempo, sino un pretexto para perderlo con la conciencia tranquila: había que pasar por la calle del zapatero, saludar, preguntar por los hijos y solo entonces seguir camino. He pensado mucho en él desde que me descubrí obedeciendo, sin chistar, a la voz del teléfono que me ordena girar a la derecha.

        No voy a sumarme al coro de quienes culpan a los mapas digitales de todos nuestros males. Los uso a diario y les debo más de una cita salvada. Quien haya dado vueltas de madrugada, bajo la lluvia, buscando una clínica en un barrio ajeno no tendrá paciencia para oír a un poeta cantar las bondades del extravío, y hará bien. Perderse es encantador a condición de que uno pueda permitírselo.

        Lo que me inquieta es otra cosa, más modesta y más difícil de señalar. El mapa del teléfono no solo me dice cómo llegar: decide, sin avisarme, qué significa llegar bien. Llegar bien es llegar antes. Nunca me ha propuesto una calle porque tenga árboles en flor, ni porque a esa hora salga el pan. No se lo reprocho, puesto que nadie le enseñó a hacerlo; me reprocho a mí mismo haber aceptado la definición sin discutirla, como se aceptan las condiciones de uso: deslizando el dedo hasta el final.

        Y las definiciones, una vez admitidas, se mudan de barrio. Empecé por los trayectos y acabé aplicando la misma vara a todo lo demás. Escucho las grabaciones de mis amigos a velocidad doble; leo las reseñas para ahorrarme las novelas; en las reuniones, cuando alguien cuenta una anécdota, noto que una parte de mí busca el botón de avanzar. Hace unos meses mi hija me relataba un sueño, con esa minuciosidad exasperante de los sueños ajenos, y me oí preguntarle: «¿Y al final qué pasó?». Me miró como se mira a quien ha entrado en una casa por la ventana. «No hay final, papá. Te estoy contando el sueño».

        Se me dirá que exagero, que nadie impide a nadie apagar el aparato y doblar por donde le plazca. Es cierto, y en ello reside precisamente la dificultad. Contra una prohibición uno se rebela; ante una comodidad, a lo sumo, bosteza. Al rodeo no lo ha derrotado un enemigo, sino una sucesión de pequeñas conveniencias, cada una de ellas perfectamente razonable.

        Tampoco propongo un remedio heroico. Desconfío de los que anuncian que han tirado el teléfono al río, sobre todo porque suelen anunciarlo por teléfono. Me he impuesto, en cambio, una disciplina ridícula: una vez por semana voy a algún sitio conocido por un camino que no conozco, y no le cuento a nadie cuánto he tardado. La mayoría de las veces no ocurre nada. Un taller cerrado, un perro que me sigue dos cuadras y cambia de opinión. Pero regreso con algo que no sabía que me faltaba y que no acierto a nombrar sin ponerme solemne, de modo que lo dejo aquí.

        El mes pasado, en una de esas caminatas, di con una zapatería minúscula. No tenía nada que arreglar. Entré, saludé y, sin saber muy bien por qué, pregunté por los hijos.
      `,
      items: `
        ¿Qué cuenta el autor sobre su padre? | Tomaba atajos para demorarse sin remordimientos | Llegaba antes que nadie gracias a sus atajos | Se perdía a menudo por no querer preguntar | The shortcut was “un pretexto para perderlo”, that is, for losing time with an easy conscience.
        ¿Con qué intención menciona la búsqueda de una clínica? | Para reconocer que extraviarse no siempre tiene encanto | Para recordar una noche en que el mapa le falló | Para burlarse de quienes dependen del teléfono | He says that getting lost is charming only if “uno pueda permitírselo”.
        ¿De qué se culpa el autor? | De haber dado por bueno un criterio que no era suyo | De no haber leído nunca las condiciones de uso | De no haber indicado al mapa sus calles preferidas | He blames himself for having “aceptado la definición sin discutirla”; the terms of use are only a comparison.
        ¿Qué ilustra la conversación con su hija? | Que la prisa ha invadido también su vida afectiva | Que su hija debería aprender a resumir | Que a él solo le interesan las historias con un buen desenlace | It is an example of applying “la misma vara a todo lo demás”.
        Según el autor, ¿por qué es difícil recuperar el rodeo? | Lo cómodo no despierta resistencia | Los aparatos no ofrecen alternativas | La gente teme desobedecer | We rebel against a ban, but “ante una comodidad, a lo sumo, bosteza”.
        ¿Qué sugiere el último párrafo? | Que el autor repite un gesto heredado | Que ha encontrado al zapatero de su padre | Que esas caminatas le parecen inútiles | He greets and “pregunté por los hijos”, exactly what his father used to do.
      `,
    }),
    test('rr4', {
      title: 'Seis comunicaciones de un congreso',
      intro: 'Lea los resúmenes de seis comunicaciones presentadas en unas jornadas universitarias y decida a cuál de ellos corresponde cada afirmación. Un mismo resumen puede ser la respuesta de más de una afirmación.',
      reuse: true,
      list: `
        Huertos en la escuela. Se analiza la implantación de huertos en doce escuelas rurales, concebida como medida contra el ausentismo. Durante dos cursos se registró la asistencia diaria y se entrevistó a docentes, alumnos y familias. Al término del programa, las faltas se mantenían en los niveles de partida, de modo que, si nos atuviéramos al objetivo declarado, habría que hablar de fracaso. En cambio, las familias, que hasta entonces apenas pisaban el centro, comenzaron a acudir con regularidad para enseñar a sembrar, y de ahí pasaron a intervenir en otras decisiones escolares. La ponente sostiene que un programa debe juzgarse también por lo que provoca sin proponérselo, y lamenta que los formularios oficiales carezcan de una casilla donde anotarlo.
        Cartas mal traducidas. A partir de doscientas encuestas a visitantes de un puerto turístico, se examina la reacción ante los errores de traducción en las cartas de los restaurantes. Se mostraron cuatro versiones de una misma carta, idénticas en platos y precios, con un número creciente de faltas. Lejos de ahuyentar a la clientela, los fallos leves se interpretaron como indicio de una cocina casera y poco pensada para forasteros, mientras que la versión impecable despertó mayor recelo. El efecto se invertía, eso sí, en cuanto el error afectaba a los ingredientes: nadie quiso arriesgarse a pedir un plato que no lograba identificar. El autor, traductor de oficio, confiesa que el resultado no le hizo ninguna gracia.
        El saludo al subir. El trabajo compara grabaciones realizadas en autobuses urbanos antes y después de que se sustituyera el pago en efectivo al conductor por el lector de tarjetas. El porcentaje de pasajeros que saludan al subir descendió a menos de la mitad, sin diferencias apreciables por edad, lo que desmiente la explicación más socorrida: que los jóvenes son unos maleducados. Las autoras vinculan el descenso con la desaparición del intercambio de monedas, que obligaba a mirarse. Como comprobación, analizaron una línea en la que el lector quedó instalado junto al asiento del conductor, y allí el saludo resistió mejor. Concluyen que la cortesía depende menos de la educación recibida que del lugar donde se coloca un aparato.
        Un patio sin gente. En un edificio de oficinas se rehabilitó, con un presupuesto mínimo, un patio destinado al descanso del personal. El ochenta por ciento de los empleados había declarado en una encuesta previa que lo usaría a diario. Sin embargo, permaneció vacío durante semanas: unos alegaban falta de tiempo; otros, el calor. La ocupación solo se disparó cuando dos jefas de departamento empezaron a almorzar en él, y volvió a caer durante las vacaciones de ambas, sin que hubieran variado ni el horario ni la temperatura. El arquitecto que firma la comunicación admite que habría preferido atribuir el éxito al diseño de los bancos, y propone que en adelante se observe a la gente en vez de preguntarle.
        Escuchar el museo. Se presenta una audioguía narrada por antiguos empleados de una fábrica convertida en museo. En lugar de explicar las máquinas, los trabajadores cuentan qué se oía, a qué olía y quién se dormía en el turno de noche. Quienes la utilizaron permanecieron más tiempo en las salas y recordaron más datos a la salida que quienes siguieron la guía habitual. Dado que la prueba se limitó a treinta y un visitantes y a un solo fin de semana, los autores consideran prematuro recomendar su generalización. Señalan, además, una dificultad que no habían previsto: varios narradores, al oírse, pidieron grabar de nuevo su parte para corregir detalles que sus compañeros ponían en duda.
        Palabras de la pesca. Un equipo de lingüistas recorrió ocho caletas para documentar voces marineras que los glosarios daban por extinguidas. Los pescadores jóvenes, en efecto, no las reconocieron en su acepción original; sin embargo, empleaban a diario buena parte de ellas para hablar de motores, de fútbol o de amores contrariados. El hallazgo se produjo casi por casualidad, ya que las entrevistas formales no habían dado fruto y fue en las conversaciones de sobremesa, con el cuestionario ya guardado, donde empezaron a aflorar los términos. El equipo tuvo que rehacer el trabajo de campo con otro método. Su conclusión es que un vocabulario no muere cuando desaparece el oficio, sino cuando deja de servir para hablar de otra cosa.
      `,
      items: `
        El ejemplo de quienes mandan pesa más que las intenciones declaradas. | D | Most staff said they would use it, but they came only when “dos jefas de departamento” did.
        Fue necesario replantear el modo de recoger la información. | F | Formal interviews failed, so the team “tuvo que rehacer el trabajo de campo con otro método”.
        No se logró lo que se pretendía, pero sí un beneficio que no figuraba en el plan. | A | Absences stayed “en los niveles de partida”, but families began to take part.
        Los protagonistas no siempre coinciden en su versión de los hechos. | E | Some narrators had to correct “detalles que sus compañeros ponían en duda”.
        Una mejora técnica acabó afectando al trato entre las personas, fueran jóvenes o mayores. | C | Greetings fell with the card reader “sin diferencias apreciables por edad”.
        Lo que se creía desaparecido pervive con otro sentido. | F | Words considered “extinguidas” are used daily to talk about engines, football or love.
        Un aparente defecto puede inspirar confianza, aunque solo hasta cierto punto. | B | Small mistakes suggested “una cocina casera”, but mistakes in the ingredients had the opposite effect.
        Se pide cautela pese a que los datos son favorables. | E | Results were good, but the authors find it “prematuro recomendar su generalización”.
      `,
    }),
    test('rr5', {
      title: 'El taller de las teclas',
      intro: 'Lea el texto y elija la opción adecuada para completar cada hueco.',
      text: `
        Cuando Rebeca Olmedo heredó el taller de máquinas de escribir de su abuelo, en una calle estrecha del centro de Puebla, la familia entera le aconsejó que vendiera el local cuanto antes, [1] acabara arruinándose. Ella, que por entonces trabajaba en una agencia de viajes, hizo caso [2] de las advertencias, pidió un permiso de tres meses y levantó la cortina una mañana de lunes. De [3] aquellos consejos, hoy habría allí, según dice, una tienda más de fundas para celulares.

        El oficio lo aprendió a fuerza de desarmar aparatos y de no saber volver a armarlos. Muchas piezas dejaron de fabricarse hace décadas, [4] que no le queda más remedio que hacerlas ella misma con una lima y mucha paciencia. Tampoco han faltado los tropiezos. Una tarde, recién terminada una restauración de varias semanas, se [5] la máquina al suelo delante de su dueño. El hombre se quedó mirando las teclas desperdigadas y preguntó, muy serio, si aquello estaba incluido en el precio. Contra todo [6], acabó siendo uno de sus mejores clientes.

        Los demás no son, como podría suponerse, nostálgicos de cierta edad. Abundan los estudiantes que buscan escribir sin distracciones, y entre los más fieles figura una notaría [7] empleados se niegan a jubilar un modelo que ya estaba en la oficina cuando ellos llegaron. No hay semana en que Olmedo no [8] por correo alguna invitación de boda escrita letra por letra, con sus manchas y sus erratas, en una de las máquinas que ella rescató.

        [9] modestas que sean las ganancias, ella asegura que no cambiaría el taller por nada. Reparar, explica, exige una calma que la prisa ha ido [10] poco a poco. No se considera, sin embargo, reacia [11] los avances: lleva las cuentas en una computadora y encarga el papel por internet.

        Lo que le preocupa es quién vendrá después. Consciente de que un oficio sin aprendices corre [12] de extinguirse, los sábados abre las puertas a quien desee aprender. No cobra por ello; solo pide a cambio que cada alumno se lleve una máquina averiada y la traiga, algún día, funcionando. De los veintitantos que lo han intentado, apenas tres han cumplido. Las demás máquinas siguen, supone, en algún armario, a la [13] de una tarde libre. No piensa reclamarlas. [14] oír de nuevo el timbre de una sola de ellas, asegura, aguardaría lo que hiciera falta.
      `,
      items: `
        Hueco 1 | no fuera a ser que | siempre y cuando | a fin de que | “No fuera a ser que” + subjunctive names the bad result that the advice “cuanto antes” wants to prevent.
        Hueco 2 | omiso | ajeno | vacío | The fixed phrase is “hacer caso omiso de”: she ignored “las advertencias”.
        Hueco 3 | haber seguido | hubiera seguido | habiendo seguido | “De” + perfect infinitive is an unreal condition, completed by “hoy habría allí”.
        Hueco 4 | de modo | visto | puesto | It introduces a result, “no le queda más remedio”; “visto que” and “puesto que” would give a cause.
        Hueco 5 | le cayó | lo cayó | cayó a ella | “Se le cayó” shows an accident that affects her; the person is the indirect object “le”.
        Hueco 6 | pronóstico | diagnóstico | propósito | Only “contra todo pronóstico” is a set phrase for something nobody expected.
        Hueco 7 | cuyos | cuya | de la cual | “Cuyos” links the owner “una notaría” with “empleados” and agrees with “empleados”, not with the owner.
        Hueco 8 | reciba | recibe | recibirá | After the denied “no hay semana en que” the verb goes in the subjunctive.
        Hueco 9 | Por muy | Por mucho | Aun cuando | “Por muy” + adjective + “que sean” means “however modest”; “por mucho” cannot go before the adjective “modestas”.
        Hueco 10 | arrinconando | arriesgando | arraigando | “Arrinconar” also means to push something aside until it is hardly used; the other two verbs only look similar.
        Hueco 11 | a | de | con | The adjective “reacio” takes the preposition “a”: reluctant to accept “los avances”.
        Hueco 12 | peligro | amenaza | temor | The natural verb phrase is “correr peligro de”, here with “extinguirse”.
        Hueco 13 | espera | esperanza | demora | “A la espera de” means waiting for; “esperanza” would need “con la”.
        Hueco 14 | Con tal de | A pesar de | A fuerza de | “Con tal de” + infinitive gives the aim for which she would do anything: “aguardaría lo que hiciera falta”.
      `,
    }),
  ] },
  listening: { minutes: 50, tasks: [
    test('ll1', {
      title: 'Lo que un archivo decide olvidar',
      intro: 'Escuche la conferencia de una archivista. De las doce afirmaciones, elija las seis que recogen lo que ella dice. El orden no importa.',
      anyOrder: true,
      audio: `
        Elvira > Buenas tardes y gracias por acompañarnos. Me pidieron que hablara de cómo se conserva un archivo, y voy a empezar por llevarles la contraria a los organizadores: conservar es la parte sencilla. Para eso hay cajas especiales, termómetros y un poco de disciplina. Lo que de verdad nos quita el sueño, a quienes trabajamos entre papeles, es elegir qué se va.
        Elvira > De cada cien carpetas que llegan al archivo municipal donde trabajo, nos quedamos con unas diez. Suena a escándalo, lo sé. La gente se imagina que destruir un papel es un descuido o, peor aún, una forma de censura. Pero si nos quedáramos con todo, el archivo sería tan inútil como una biblioteca sin catálogo: nadie encontraría nada en él. Un archivo no es una bodega. Es, si me permiten la comparación, una conversación con personas que todavía no nacieron, y en una conversación el que lo cuenta todo termina por no decir nada.
        Elvira > ¿Y con qué criterio se elige? Cuando empecé, hace treinta años, me enseñaron a guardar lo importante: decretos, actas, firmas de alcaldes. Tardé mucho en ver la trampa. Lo importante lo decide siempre quien ya tiene voz. El que firma un decreto deja huella aunque no quiera. La que hace fila para pagar el agua, no.
        Elvira > Les pongo un ejemplo. Durante años tiramos las quejas de los vecinos: por el ruido, por la basura, por un perro que ladraba. Nadie nos lo ordenó ni había nada que esconder. Simplemente, nos parecían menudencias. Hoy vienen investigadores a preguntarnos cómo era la vida diaria en esos barrios y tenemos que decirles, con bastante vergüenza, que esa vida la echamos a la caneca nosotros mismos.
        Elvira > A raíz de aquello cambiamos el procedimiento. Ahora, antes de eliminar una serie de documentos, la revisan un historiador, una abogada y, esto es lo novedoso, dos personas del barrio sin ninguna formación en la materia. No crean que fue fácil convencer al equipo. Les confieso que la más reacia era yo. Y me equivoqué de medio a medio: son ellas las que detectan lo que a nosotros se nos pasa. Una de las dos, doña Rosalba, que vendió fruta cuarenta años en la plaza, nos salvó unos cuadernos de cuentas que íbamos a destruir porque no llevaban sello ni firma. Eran las listas de los clientes a los que se les fiaba. Con esos cuadernos, una estudiante reconstruyó, casa por casa, cómo sobrevivió el barrio a dos años en que casi no hubo trabajo.
        Elvira > Me preguntan a menudo si lo digital no vino a resolver el problema. Al fin y al cabo, en un disco cabe todo. Yo diría que lo volvió menos visible. El papel olvidado en un sótano espera; puede pasar décadas esperando. Un documento digital olvidado, no. Cambia el programa, se daña el equipo y un día, sencillamente, no abre. Alguien tiene que ocuparse de él todo el tiempo, y eso cuesta dinero, aunque no se vea en el presupuesto. Hace poco nos entregaron un disco con veinte años de fotografías de la ciudad, muy bien empacado. No logramos abrir ni la tercera parte. En cambio, unas cartas que salieron de una casa inundada las secamos hoja por hoja, y se dejan leer.
        Elvira > También me preguntan si no sería mejor que eligiera una máquina. Ya hay programas que clasifican miles de páginas en una noche, y los usamos; no soy enemiga de ellos. Pero un programa aprende de lo que se guardó antes, así que repite nuestros gustos y también nuestros olvidos. Por eso puede proponer, pero la última palabra la tiene una persona, que además firma con su nombre y explica por escrito por qué destruyó cada cosa. De todos los cambios que hicimos, ese es el que más me enorgullece: ahora también archivamos las razones.
        Elvira > Termino con una petición. No les pido que donen los papeles de la familia, que ya no tengo dónde ponerlos. Les pido que escriban detrás de las fotos: un nombre, un lugar, una fecha. Una fotografía sin datos es, para nosotros, una cara a la que nadie puede saludar. Háganlo esta misma noche. A ustedes les toma cinco minutos; a nosotros, dentro de cincuenta años, nos puede llevar meses averiguarlo. Muchas gracias.
      `,
      list: `
        Lo que más le preocupa es el estado físico de los documentos.
        Un archivo que lo guardara todo dejaría de cumplir su función.
        Los criterios con los que se formó favorecían a quienes tenían poder.
        Las quejas de los vecinos se destruyeron para ocultar los problemas de los barrios.
        Los cuadernos de cuentas se salvaron porque llevaban un sello oficial.
        Ella misma se resistía a que participaran personas ajenas a la profesión.
        Un documento digital desatendido corre más riesgo que uno de papel.
        El paso a lo digital ha permitido al archivo reducir gastos.
        Los programas de clasificación corrigen los errores de selección del pasado.
        Hoy queda constancia de los motivos por los que se elimina un documento.
        El archivo necesita que las familias entreguen sus papeles.
        Las fotos familiares pierden buena parte de su valor si nadie anota quién aparece en ellas.
      `,
      items: `
        Afirmación 1 | B | If they kept everything, “nadie encontraría nada en él”.
        Afirmación 2 | C | She learned to keep decrees and signatures, but what is important is decided by “quien ya tiene voz”.
        Afirmación 3 | F | She admits that “la más reacia era yo” when two untrained neighbours joined.
        Afirmación 4 | G | Forgotten paper waits for decades; a digital document one day “no abre”.
        Afirmación 5 | J | Someone “explica por escrito por qué destruyó cada cosa”: they also file the reasons.
        Afirmación 6 | L | A photo without data is “una cara a la que nadie puede saludar”.
      `,
    }),
    test('ll2', {
      title: 'Cuatro negociaciones',
      intro: 'Escuche cuatro conversaciones en las que dos personas intentan llegar a un acuerdo y elija la opción correcta para cada pregunta. Hay dos preguntas por conversación.',
      audio: `
        Voz > Conversación uno.
        Graciela > Qué bueno que vino, don Octavio. Siéntese, que lo que tengo que decirle es mejor decirlo con un café enfrente.
        Octavio > Uy, cuando empiezan así, ya sé que leyó mi carta.
        Graciela > La leí dos veces, por si me había equivocado de renglón. Mire, llevamos ocho años con su pan y no quisiera cambiar, pero un aumento del quince por ciento, así, de un mes para otro, no se lo puedo cobrar a mis clientes. La mitad son maestros y estudiantes. Si les subo el desayuno, se me van al puesto de la esquina.
        Octavio > La entiendo, y créame que me da pena. Pero la harina se fue por las nubes, la luz también, y ya no tengo de dónde recortar. Aguanté todo el año sin decirle nada.
        Graciela > Eso se lo agradezco. ¿Y si en lugar de entregarme todos los días lo hiciera cada tercer día? Se ahorraría viajes y gasolina.
        Octavio > Pan de ayer no le vendo yo ni a mi peor enemigo. Mi papá cerraba la panadería antes que hacer eso. Lo que sí podría hacer es subirle la mitad ahora y el resto en enero, siempre que me garantice por escrito la misma cantidad.
        Graciela > ¿Por escrito? En ocho años nunca nos hizo falta un papel.
        Octavio > No es por usted. Es que, con un contrato en la mano, el del molino me respeta el precio de la harina hasta el verano.
        Graciela > Ah, si es por eso, no tengo inconveniente. Pero enero es mi mes más flojo, todo el mundo regresa de vacaciones sin un peso. Póngame febrero y mañana mismo firmamos.
        Octavio > Sea. Febrero, entonces. Pero la tinta la pone usted.
        Graciela > La tinta y el café. A usted le tocan los panes dulces.
        Voz > Conversación dos.
        Íñigo > Marta, ¿tienes un momento? Necesito pedirte un favor de los gordos.
        Marta > Miedo me das. La última vez que dijiste eso acabé cuidándote el loro tres semanas.
        Íñigo > Y te cogió cariño. A ver, ¿tendrías inconveniente en cambiarme la guardia del puente? Se casa un amigo de la facultad y me he comprometido a hacer las fotos. A cambio te hago las dos siguientes.
        Marta > Las dos siguientes caen en agosto, y en agosto aquí no llama nadie. Menudo negocio me propones.
        Íñigo > Mujer, visto así. Vale, pues dime tú cuál quieres.
        Marta > La de Nochebuena. Esa sí que me vendría de perlas. Este año viene mi hermano de Chile, y hace cuatro navidades que no nos juntamos todos.
        Íñigo > Hombre, es que en Nochebuena mi suegra monta una cena para veinte, y al que falta no se lo perdona. El año pasado llegué a los postres y todavía me lo recuerda. ¿No te valdría la de Nochevieja?
        Marta > Nochevieja no me soluciona nada, porque mi hermano se marcha el veintiocho. Tú piénsatelo, pero la boda es dentro de diez días y no creo que haya cola para cubrirte.
        Íñigo > Qué va a haber cola. Eres la cuarta a la que se lo pido. Mira, ¿sabes qué? Hecho. Pero a mi suegra la llamas tú.
        Marta > Dame el número, que le caigo fenomenal. Y díselo a la jefa hoy mismo, no vaya a ser que publique los turnos y nos pille a los dos en fuera de juego.
        Voz > Conversación tres.
        Lorenzo > Leí las pruebas, Catalina, y el libro quedó precioso. Me pasé de estación en el metro por terminar el último capítulo.
        Catalina > Cuando un editor empieza con un elogio, después viene un pero.
        Lorenzo > Uno chiquito. Ese título, Apuntes sobre la niebla. La gente va a pensar que es un manual del clima. Una librera ya me preguntó si tenía que ponerlo al lado de los atlas.
        Catalina > Es el título que tuvo desde la primera página. Cambiarlo sería como ponerle otro nombre a un hijo de quince años.
        Lorenzo > No le pido que lo cambie. Le pido que le busquemos un apellido, un subtítulo corto que aclare que es una novela.
        Catalina > Los subtítulos me suenan a disculpa. Si el problema es ese, basta con poner la palabra novela en la cubierta, en letra pequeña.
        Lorenzo > En letra pequeña no la ve nadie en una vitrina.
        Catalina > Entonces en letra normal. Pero la foto de la pareja en la playa desaparece, que en mi libro no hay ni playa ni pareja.
        Lorenzo > A los de ventas les encanta. Dicen que una pareja siempre invita.
        Catalina > Invita a comprar otro libro. El lector que busque un romance va a llegar a la página treinta y se va a sentir estafado, y con razón.
        Lorenzo > En eso estoy con usted, y además yo habría preferido el dibujo del faro. Pero se lo tengo que consultar a la directora, porque la foto la escogió ella. Por mi parte, cuente con mi voto.
        Catalina > ¿Y cuándo sabríamos algo? La imprenta espera los archivos el lunes.
        Lorenzo > Mañana almuerzo con ella. Eso sí, si le digo que usted aceptó lo de la palabra novela, no llego con las manos vacías.
        Catalina > Dígaselo. Y dígale también que la niebla no se toca.
        Voz > Conversación cuatro.
        Nélida > Vengo por el depósito, Ramiro. Hace dos meses que entregué las llaves.
        Ramiro > Lo tengo presente, Nélida, no creas que me olvidé. Pasá, sentate. ¿Cómo andás en la casa nueva?
        Nélida > De pie estoy bien. Y en la casa nueva ando sin heladera, porque la pensaba comprar justamente con esa plata.
        Ramiro > Pasa que hubo que pintar todo el comedor, y eso sale de algún lado.
        Nélida > Seis años viví ahí. ¿Vos pretendías que te devolviera las paredes recién pintadas? El desgaste normal corre por tu cuenta, está en el contrato.
        Ramiro > Si fueran las marcas de los cuadros, no te digo nada. Pero la mancha de humedad no es desgaste. Tuve que llamar a un albañil.
        Nélida > De esa mancha te avisé en marzo, con foto y todo, y todavía guardo el mensaje. Me contestaste que ibas a pasar el fin de semana. Lo que no me aclaraste fue de qué año.
        Ramiro > Estaba con mil cosas en esa época.
        Nélida > Y yo estaba con un balde en el comedor. Mirá, no quiero pelearme, que casi siempre fuiste un buen dueño. Si querés, le leemos juntos el mensaje a un mediador y que decida él.
        Ramiro > No, no hace falta llegar a eso. Supongamos que te devuelvo todo menos la cerradura, que la cambiaste sin preguntarme.
        Nélida > La cambié porque me robaron, y la nueva es mejor que la que había. Te la dejé con tres juegos de llaves.
        Ramiro > Está bien, está bien. Con vos no se puede. Pasame el número de cuenta y el viernes queda arreglado.
        Nélida > Ya te lo mandé. Tiene que estar justo debajo del mensaje de marzo.
      `,
      items: `
        Conversación 1. ¿Por qué rechaza Octavio la propuesta de repartir con menos frecuencia? | Iría en contra de la calidad que quiere ofrecer | Lo obligaría a hacer viajes más largos | No le permitiría recuperar lo que gasta en harina | He refuses to sell “pan de ayer”, bread that is no longer fresh.
        Conversación 1. ¿Para qué quiere Octavio un compromiso por escrito? | Para que un proveedor le mantenga el precio | Para evitar que Graciela se vaya con otro panadero | Para poder subirle el resto antes de enero | With a contract the miller “me respeta el precio de la harina”; “no es por usted” rules out distrust of her.
        Conversación 2. ¿Qué insinúa Marta sobre la primera oferta de Íñigo? | Que el único que sale ganando es él | Que en agosto habrá demasiado trabajo | Que dos guardias seguidas son un exceso | In August “no llama nadie”, so he would be giving her nothing: “menudo negocio” is ironic.
        Conversación 2. ¿Por qué acaba cediendo Íñigo? | No ha encontrado a nadie más que lo sustituya | Le conviene librarse de la cena familiar | Se siente en deuda por el cuidado del loro | He has already asked three other people: “eres la cuarta a la que se lo pido”.
        Conversación 3. ¿Qué le preocupa a Lorenzo del título? | Que el público se confunda de género | Que lo haya usado antes otro escritor | Que resulte demasiado largo para la cubierta | He fears that people will take the novel for “un manual del clima”.
        Conversación 3. ¿Qué va a pasar con la fotografía? | Su retirada depende de otra persona | Lorenzo la defenderá ante la directora | Se sustituirá por un dibujo ya aprobado | He must ask the director, “porque la foto la escogió ella”.
        Conversación 4. ¿Qué da a entender Nélida sobre la visita prometida? | Que nunca se produjo | Que llegó cuando ya no hacía falta | Que Ramiro la anunció sin mirar la fecha | Ramiro did not say “de qué año” that weekend was: an ironic way of saying that he never came.
        Conversación 4. ¿Qué lleva a Ramiro a abandonar la discusión? | Ella puede demostrar que él conocía el problema | El contrato lo obliga a pintar cada seis años | Un mediador ya le ha dado la razón a Nélida | She still has the message from March, “todavía guardo el mensaje”, and could show it to a mediator.
      `,
    }),
    test('ll3', {
      title: 'Los pies de la película',
      intro: 'Escuche la entrevista con una artista de efectos de sala y elija la opción que recoge lo que ella dice o da a entender.',
      audio: `
        Álvaro > Nuria Belzunce lleva veinte años poniendo pasos, portazos y besos a las películas de otros. Nuria, ¿cómo le explicas tu trabajo a alguien que no ha oído hablar de él?
        Nuria > Pues le digo que me pagan por hacer ruido, y así la conversación suele animarse. Ya en serio: en un rodaje, los micrófonos buscan la voz de los actores, y lo demás se queda pobre o no se queda. Yo vuelvo a crear después, en un estudio y mirando la pantalla, todo lo que el cuerpo hace sin hablar.
        Álvaro > Habrá quien piense que eso hoy se resuelve con una buena colección de sonidos grabados.
        Nuria > Y para muchas cosas se resuelve, no voy a negarlo. Una puerta de garaje la saco del archivo y me quedo tan ancha. Pero los pasos, no. Una mujer que vuelve a casa después de que la hayan despedido no pisa igual que la que sale a comprar el pan, y eso no viene en ningún catálogo. Cuando grabo pasos, actúo. Con los pies, pero actúo.
        Álvaro > ¿Y cómo te preparas para eso?
        Nuria > Primero veo la escena sin sonido, tres o cuatro veces, hasta que pillo cómo respira el personaje. Luego elijo el zapato. Tengo ciento ochenta pares, casi todos de segunda mano, porque un zapato nuevo suena a escaparate. Mi marido dice que vivimos en una zapatería en la que no se vende nada.
        Álvaro > ¿Fue la interpretación lo que te llevó a este oficio?
        Nuria > Qué va. Yo estudié para profesora de música y llegué a dar clase dos cursos. Un verano entré en un estudio a cubrir una baja de tres semanas, para coger el teléfono, no te creas. Una tarde faltó el compañero de sala, había que entregar al día siguiente y alguien se fijó en que yo llevaba zapatos de suela dura. Así de glorioso. Del instituto me despedí por carta.
        Álvaro > Se cuentan muchas leyendas sobre vuestros trucos, sobre todo con la verdura.
        Nuria > Algo hay. Para un hueso que se rompe, el apio va de maravilla, y la nieve la hago apretando una bolsa de maicena. Pero me da un poco de rabia que solo se hable de eso, porque parece que nos dedicamos a la magia de cumpleaños. El truco lo aprendes en una tarde. Saber en qué momento ese hueso no debe oírse, porque la cara del actor ya lo ha contado todo, eso me llevó diez años.
        Álvaro > ¿Y qué es lo que más trabajo te da?
        Nuria > La gente espera que diga una batalla o una tormenta, y eso, con tiempo, lo saca cualquiera del oficio. A mí lo que me hace sudar es la ropa. El roce de una manga cuando alguien duda en dar la mano, por ejemplo. Si lo haces un pelín fuerte, el espectador mira la manga; si te quedas corta, la escena parece de plástico y nadie sabe decir por qué.
        Álvaro > ¿Qué tal te entiendes con los directores?
        Nuria > Los hay que te mandan la película con una hoja de instrucciones y los hay que vienen al estudio, se sientan en el suelo y se quedan. Yo aprendo de los segundos, aunque me hagan repetir. Una directora me tuvo una mañana entera con una taza que se posa en un plato. Yo pensaba: esta mujer no está bien. Y al ver la escena montada entendí que esa taza era la única manera que tenía el personaje de decir que no.
        Álvaro > O sea, que si haces bien tu trabajo nadie lo nota.
        Nuria > Eso se repite mucho en la profesión, con cierto orgullo de mártir, y a mí me cansa. Que no se note en la butaca, de acuerdo. Pero que no se note en los créditos ni en el presupuesto es otra historia. Una cosa es ser discreta y otra, que te paguen como si no existieras.
        Álvaro > También das talleres para jóvenes. ¿Qué les dices el primer día?
        Nuria > Les pido que salgan a la calle media hora y vuelvan con diez sonidos apuntados. Vuelven con ambulancias, motos, un señor gritando. Al final del curso repetimos el ejercicio, y entonces traen el llavero del portero, una persiana vieja, la cucharilla de alguien que está esperando. No les enseño a hacer ruidos; para eso hay vídeos. Si salen de allí oyendo de otra manera, me doy por satisfecha.
        Álvaro > ¿Y tú puedes ir al cine tranquila?
        Nuria > Las malas las disfruto muchísimo, porque voy pillando cada truco. Con las buenas me pasa una cosa rara: a los diez minutos se me olvida a qué me dedico. Y esa, fíjate, es mi manera de saber que son buenas.
      `,
      items: `
        ¿Qué opina Nuria de las colecciones de sonidos grabados? | Le sirven cuando no hace falta interpretar | Empobrecen cualquier película en la que se usan | Son útiles sobre todo para los pasos | She takes a garage door “del archivo”, but for footsteps she has to act.
        ¿Cómo empezó a dedicarse a los efectos de sala? | Tuvo que sustituir a alguien de improviso | Quiso aprovechar su experiencia como actriz | La contrataron por sus conocimientos de música | One afternoon “faltó el compañero de sala”; she had been hired to answer the telephone.
        ¿Qué piensa de los trucos que tanto llaman la atención? | Que hacen olvidar lo que de verdad cuesta dominar | Que no convendría revelarlos al público | Que ella tardó diez años en aprenderlos | A trick is learned “en una tarde”; knowing when a sound should not be heard took her ten years.
        ¿Qué aprendió con la escena de la taza? | Que un sonido mínimo puede expresar una negativa | Que algunos directores mandan repetir por capricho | Que conviene recibir las instrucciones por escrito | The cup was the only way the character had “de decir que no”; her first thought about the director was wrong.
        ¿Qué le molesta de su profesión? | Que la discreción sirva para justificar sueldos bajos | Que el público no se fije en su trabajo | Que sus colegas pidan más presencia en los créditos | She objects to being paid “como si no existieras”; that the audience does not notice is fine.
        ¿Qué busca en sus talleres? | Que los alumnos afinen el oído | Que aprendan trucos que no están en los vídeos | Que se acostumbren a grabar en la calle | She is satisfied if they leave “oyendo de otra manera”.
      `,
    }),
    test('ll4', {
      title: 'Lo que quieren decir',
      intro: 'Escuche diez diálogos breves y elija la opción que recoge lo que se da a entender en cada uno.',
      audio: `
        Voz > Diálogo uno.
        Sonia > No pude ir a la presentación de Esteban. ¿Qué tal estuvo?
        Raúl > Bueno, las diapositivas tenían unos colores muy bonitos.
        Sonia > Ay, pobre. ¿Tan mal?
        Raúl > Yo solo digo que los colores eran muy bonitos.
        Voz > Diálogo dos.
        Lucía > ¿Le has preguntado al administrador por las goteras?
        Andrés > Tres veces. Me ha hablado del tiempo, de la crisis y de su hernia. De las goteras, ni pío.
        Lucía > Vamos, que ha echado balones fuera.
        Andrés > Este hombre, en un equipo de fútbol, haría carrera.
        Voz > Diálogo tres.
        Ximena > Me dijo tu primo que te va a pedir dinero otra vez.
        Tadeo > Que pida, que pedir es gratis. La primera vez le presté, y si te he visto, no me acuerdo. Yo no tropiezo dos veces con la misma piedra.
        Voz > Diálogo cuatro.
        Jimena > ¿Supo la última? Hernán deja la empresa en diciembre.
        Fabio > ¿En diciembre de qué año? Eso es el cuento de nunca acabar. Ese señor se está despidiendo desde que yo entré, y ya me salieron canas.
        Voz > Diálogo cinco.
        Mirta > ¿Y el inspector no dijo nada de la escalera rota?
        Dardo > La miró, me miró, miró el reloj y me preguntó dónde se comía bien por acá.
        Mirta > O sea que hizo la vista gorda.
        Dardo > Gordísima. Pero la escalera la arreglamos igual, que el próximo capaz que viene sin hambre.
        Voz > Diálogo seis.
        Rosario > El restaurante de Damián ya no es lo que era, ¿no?
        Emilio > Le dieron aquel premio, muy merecido, y se durmió en los laureles. La última vez me sirvieron el mismo menú de hace cinco años. Y yo diría que la misma sopa.
        Voz > Diálogo siete.
        Teresa > Mañana pintamos el local entre todos. ¿Se lo dijiste a Julián?
        Wilson > Se lo dije, y fíjate qué casualidad, justo mañana le duele la espalda. Cada vez que hay que arrimar el hombro, a Julián se le descompone el cuerpo entero.
        Voz > Diálogo ocho.
        Irene > ¿Vas a ir a la reunión del jueves?
        Hugo > ¿Para qué? Lo decidieron todo en un pasillo la semana pasada. Yo ahí no pinto nada. Me llaman para que no se vean sillas vacías.
        Voz > Diálogo nueve.
        Daniela > ¿Le explicaste a la nueva cómo funciona el programa?
        Óscar > Empecé, pero a la tercera frase ya me estaba corrigiendo ella a mí. Esa muchacha las caza al vuelo.
        Daniela > Pues ponte las pilas, no te vaya a quitar el puesto.
        Voz > Diálogo diez.
        Pilar > Le he dicho al jefe que mañana a primera hora tiene el informe encima de la mesa.
        Gonzalo > ¿El informe del que llevamos escrita la portada? Pues ve poniendo una cafetera, y de las grandes, que hoy no pegamos ojo.
      `,
      items: `
        Diálogo 1. ¿Qué da a entender Raúl? | Que el contenido dejó mucho que desear | Que Esteban cuidó hasta el último detalle | Que él tampoco asistió a la presentación | Praising only “los colores” is a polite way of saying that nothing else was good.
        Diálogo 2. ¿Qué se dice del administrador? | Que elude el asunto | Que no se ha enterado de la avería | Que promete más de lo que cumple | “Echar balones fuera” means to avoid answering; about the leaks he said nothing, “ni pío”.
        Diálogo 3. ¿Qué piensa hacer Tadeo? | No volver a prestarle nada | Ayudarlo por ser de la familia | Exigirle que le devuelva antes lo que le debe | He will not stumble “dos veces con la misma piedra”: his cousin never paid him back.
        Diálogo 4. ¿Qué opina Fabio de la noticia? | Que no hay que tomarla en serio | Que Hernán debió irse hace años | Que a Hernán lo echan por la edad | It is “el cuento de nunca acabar”: Hernán has been saying goodbye since Fabio joined.
        Diálogo 5. ¿Cómo actuó el inspector? | Pasó por alto una falta | No llegó a fijarse en la escalera | Les dio un plazo para arreglarla | “Hacer la vista gorda” is to pretend not to see; he did look at it, “la miró”.
        Diálogo 6. ¿Qué opina Emilio del restaurante? | Que su dueño se confió después del éxito | Que recibió un premio que no merecía | Que conserva la calidad de siempre | “Dormirse en los laureles” is to stop trying after a success; the prize was “muy merecido”.
        Diálogo 7. ¿Qué insinúa Wilson sobre Julián? | Que busca excusas para no colaborar | Que se lesionó trabajando en el local | Que está más enfermo de lo que admite | “Arrimar el hombro” is to help with the work; “qué casualidad” shows that he does not believe the bad back.
        Diálogo 8. ¿Por qué no quiere ir Hugo a la reunión? | Su presencia no cambiaría nada | Está en contra de lo que se decidió | Teme no encontrar sitio | “Yo ahí no pinto nada” means that he has no say there: all was decided the week before.
        Diálogo 9. ¿Qué destaca Óscar de su compañera? | Que comprende las cosas enseguida | Que interrumpe a quien le explica algo | Que ya había usado el programa antes | “Cazarlas al vuelo” is to understand very quickly; it is praise, not a complaint.
        Diálogo 10. ¿Qué quiere decir Gonzalo? | Que tendrán que pasar la noche trabajando | Que conviene descansar antes de seguir | Que el informe está casi terminado | Only “la portada” is written, so “hoy no pegamos ojo”: they will not sleep.
      `,
    }),
  ] },
  writing: { minutes: 80, tasks: [
    make('ww1', {
      title: 'Pueblos que buscan vecinos',
      prompt: `
        Escuche la conferencia y tome notas. Puede oírla dos veces. Después redacte un texto valorativo para la revista de una asociación cultural en el que presente las ideas principales del conferenciante, las relacione entre sí y exponga su propia opinión de manera razonada. No transcriba frases enteras de la conferencia.
        Extensión: entre 220 y 250 palabras.
      `,
      cues: `
        Presente el tema y la experiencia que se analiza.
        Explique los resultados positivos y los problemas.
        Recoja las condiciones que propone el conferenciante.
        Valore sus ideas y cierre con una conclusión.
      `,
      audio: `
        Julio > Buenas tardes. Hoy quiero contarles la historia de San Elías del Monte, un pueblo de ochocientos habitantes que hace cuatro años tomó una decisión valiente: ofrecer sus casas vacías a personas que trabajaran a distancia. El pueblo llevaba décadas encogiéndose. De cada diez jóvenes que terminaban la escuela, siete se iban y no volvían. La oferta era tentadora: un año sin pagar alquiler y una buena conexión a internet. Se recibieron más de seiscientas solicitudes y llegaron cuarenta y tres personas. Hoy, terminado el plazo, quedan diecisiete.
        Julio > ¿Es un fracaso? Los diarios dijeron que sí, y hasta publicaron la foto de una casa otra vez cerrada. Yo, que acompañé el proceso desde la universidad, no estoy tan seguro. Gracias a esas diecisiete personas, la escuela, que iba a cerrar, sigue abierta. La panadería contrató a una empleada. El médico, que venía una vez por semana, ahora atiende tres días. Y hay algo que no sale en las estadísticas: volvió a haber luces encendidas en invierno. Una vecina de ochenta años me dijo que llevaba mucho tiempo sin oír una puerta después de las nueve de la noche.
        Julio > Dicho esto, sería deshonesto ocultarles la otra cara. El precio de los alquileres subió casi un tercio, porque algunos propietarios descubrieron de pronto que sus casas valían dinero, y varios jóvenes del pueblo tuvieron que irse a vivir a la ciudad. Fíjense en la paradoja: un programa pensado contra el abandono terminó empujando hacia afuera a quienes querían quedarse. Además, durante meses convivieron dos comunidades que apenas se saludaban. Los recién llegados compraban por internet y se reunían entre ellos; los de siempre los llamaban, con ironía, los del enchufe. El primer año, en la fiesta del pueblo, hubo dos mesas largas. Nadie lo había decidido así, pero a nadie se le ocurrió juntarlas.
        Julio > ¿Qué falló? A mi juicio, el error se cometió antes de que llegara el primer camión de mudanza. Se eligió a la gente por su sueldo y no por sus ganas de quedarse. El formulario preguntaba cuánto ganaba uno, qué velocidad de conexión necesitaba, si tenía auto. No preguntaba qué sabía hacer ni qué esperaba encontrar. Se buscaron consumidores cuando lo que hacía falta eran vecinos. Al entrevistar a los que siguen allí, descubrimos que no son los que más ganaban, sino los que entraron en el coro, en el club de fútbol o en la cooperativa de agua. Uno de ellos, programador, repara los viernes las computadoras de la escuela y recibe a cambio verduras y conversación. Cuando le pregunté por qué no se había ido, me contestó que, si faltara, alguien lo notaría. Otro, un traductor que llegó con tres perros y ninguna intención de quedarse, hoy preside la cooperativa y discute por las tuberías como si hubiera nacido allí.
        Julio > Por eso, si otro pueblo me pidiera consejo, le diría tres cosas. Primero, que reserve una parte de las casas para los jóvenes del lugar, con las mismas ventajas que se ofrecen a los de afuera. No se puede pedir hospitalidad a quien se siente desplazado. Segundo, que la buena conexión llegue a todos y no solo a los nuevos. En San Elías, durante dos años, la única calle con internet rápido fue la de las casas del programa. Y tercero, que pida a cambio de la casa algo más valioso que el dinero: unas horas al mes de trabajo para la comunidad. No hablo de un castigo ni de un impuesto, sino de una excusa para conocerse.
        Julio > A los que evaluamos estos programas, en cambio, nos pediría que midiéramos de otra manera. Si solo contamos cuántos llegaron y cuántos se fueron, perdemos de vista lo principal. Habría que preguntar cuántos vecinos conoce cada uno por su nombre, a quién llama cuando se le inunda la cocina, si alguien lo espera a cenar. Son preguntas incómodas para un informe, pero dicen más sobre el futuro de un pueblo que cualquier porcentaje.
        Julio > Sé que algunos de ustedes pensarán que esto es poner parches, y que los pueblos se vacían porque faltan empleo, transporte y hospitales. Tienen razón, y ningún programa de casas va a resolverlo por sí solo. Pero mientras llegan las grandes soluciones, que suelen venir despacio, conviene no estropear las pequeñas. Un pueblo no se llena con maletas; se llena con compromisos. Gracias.
      `,
      words: [220, 250],
      points: `
        Presents the case of the village and the speaker's central idea in your own words
        Mentions at least two good results and two problems from the talk
        Includes the speaker's recommendations, linked to the problems they answer
        Gives a clear personal opinion supported by at least two reasons
        Links paragraphs with formal connectors (asimismo, no obstante, de ahí que, por ende)
        Uses some complex structures correctly (concessive, conditional or noun clauses with the subjunctive)
        Keeps a formal tone and stays between 220 and 250 words
      `,
      sample: `
        Vecinos, no visitantes

        ¿Basta una casa gratuita para devolver la vida a un pueblo? La conferencia sobre San Elías del Monte invita a responder con prudencia. Esta localidad ofreció alojamiento sin coste a personas que trabajaban a distancia. De las cuarenta y tres que llegaron, menos de la mitad permanece allí.

        El conferenciante se resiste, sin embargo, a hablar de fracaso. Gracias a quienes se quedaron, la escuela no ha cerrado y el médico atiende más días. No obstante, reconoce también los efectos adversos: los alquileres se encarecieron, varios jóvenes se vieron obligados a marcharse, y los recién llegados y los de siempre vivieron de espaldas durante meses. La causa, a su entender, es que se seleccionó a los candidatos por sus ingresos y no por su voluntad de integrarse. De ahí que proponga reservar viviendas para los jóvenes, extender la conexión a todos los hogares y solicitar unas horas de trabajo comunitario que acerquen a unos y otros.

        Comparto este diagnóstico, incluida la idea de medir los lazos y no solo las llegadas. Por más que una iniciativa atraiga a nuevos habitantes, resulta injusta si expulsa a los de siempre. Asimismo, creo que colaborar en tareas comunes crea lazos que ninguna ayuda económica garantiza. Me parece discutible, en cambio, que esa colaboración sea obligatoria: un compromiso impuesto puede despertar rechazo.

        En definitiva, repoblar no consiste en ocupar casas, sino en construir una convivencia. Si otros municipios aprendieran de esta experiencia, el esfuerzo de San Elías habría valido la pena.
      `,
    }),
    make('ww2', {
      title: 'Un informe o una reclamación',
      prompt: `
        Usted representa a los estudiantes en la comisión de la biblioteca de la Universidad de Montelar. Redacte un informe dirigido a la dirección en el que presente los resultados de la encuesta, compare los dos años, interprete los cambios y haga una propuesta. Seleccione los datos más significativos; no los enumere todos.
        Extensión: entre 180 y 220 palabras.
      `,
      cues: `
        Indique el objeto del informe.
        Destaque los cambios más importantes y relaciónelos.
        Explique qué revelan los datos sobre las necesidades actuales.
        Cierre con una propuesta concreta.
      `,
      text: `
        ¿PARA QUÉ USA USTED LA BIBLIOTECA?
        Encuesta a 1200 estudiantes; se podía dar más de una respuesta.
        Pedir libros en préstamo: 62 % en 2015; 31 % en 2025
        Estudiar a solas: 48 % en 2015; 57 % en 2025
        Trabajar en grupo: 19 % en 2015; 44 % en 2025
        Usar las computadoras: 35 % en 2015; 9 % en 2025
        Asistir a talleres o charlas: 4 % en 2015; 16 % en 2025

        QUEJAS MÁS FRECUENTES EN 2025
        Falta de salas para grupos: 52 %
        Ruido: 38 %
        Horario insuficiente: 21 %

        REPARTO DEL PRESUPUESTO DE 2025
        Compra de libros: 46 %
        Mantenimiento de las computadoras: 27 %
        Acondicionamiento de salas: 6 %
        Otros gastos: 21 %
      `,
      other: {
        prompt: `
          Usted contrató a la empresa Mudanzas Albariza para trasladar sus muebles de Zaragoza a Cádiz y no está conforme con el servicio ni con la respuesta recibida. Escriba una carta formal al departamento de atención al cliente en la que exponga los hechos, rebata los argumentos de la empresa y solicite una solución concreta. Utilice la información que se le proporciona, sin copiarla literalmente.
          Extensión: entre 180 y 220 palabras.
        `,
        cues: `
          Identifíquese e indique el motivo de la carta.
          Relate lo sucedido de forma ordenada.
          Responda a los argumentos de la empresa apoyándose en el contrato.
          Pida una compensación y fije un plazo.
        `,
        text: `
          SUS NOTAS
          Contrato número 2047. Precio pagado: 1150 euros.
          Entrega prevista: 3 de junio. Entrega real: 7 de junio.
          Cuatro noches de hotel: 260 euros (conserva las facturas).
          Una mesa de comedor con una pata rota: 180 euros de reparación, según presupuesto.
          Daños anotados en el albarán de entrega y comunicados por correo el 9 de junio.

          CLÁUSULAS DEL CONTRATO
          Octava: «Los daños deberán comunicarse por escrito en un plazo máximo de siete días desde la entrega».
          Novena: «La empresa asumirá los gastos de alojamiento derivados de un retraso superior a cuarenta y ocho horas, salvo que este obedezca a causas de fuerza mayor».

          RESPUESTA DE LA EMPRESA (20 de junio)
          «Lamentamos comunicarle que su reclamación se ha presentado fuera de plazo. En cuanto al retraso, se debió a una avería de nuestro camión, circunstancia ajena a nuestra voluntad».
        `,
        sample: `
          Estimados señores:

          Me dirijo a ustedes en relación con el contrato número 2047, por el que su empresa se comprometió a trasladar mis muebles de Zaragoza a Cádiz, para manifestarles mi disconformidad con su respuesta del 20 de junio.

          La entrega, prevista para el día 3 de junio, no se efectuó hasta el 7, lo que me obligó a alojarme cuatro noches en un hotel. Además, la mesa del comedor llegó con una pata rota, tal como quedó reflejado en el albarán.

          Afirman ustedes que reclamé fuera de plazo. Sin embargo, comuniqué los daños por escrito el 9 de junio, apenas dos días después de la entrega, cuando la cláusula octava concede siete. En cuanto al retraso, no puedo admitir que una avería se considere fuerza mayor, puesto que el mantenimiento de los vehículos es responsabilidad de la empresa. Procede, por tanto, aplicar la cláusula novena.

          Por todo lo expuesto, les ruego que me abonen 440 euros: 260 por el alojamiento y 180 por la reparación. Adjunto las facturas, el presupuesto y una copia del albarán. De no recibir respuesta en el plazo de quince días, me veré en la obligación de acudir a la oficina de consumo.

          Quedo a la espera de sus noticias.

          Atentamente,
          Irene Salcedo
        `,
      },
      words: [180, 220],
      points: `
        Has the right form: a report with its purpose, body and conclusion, or a letter with greeting, reason and polite close
        Chooses the facts that matter and gives them in order, with exact figures or dates
        Does more than list: explains what the changes mean, or answers both of the company's arguments
        Ends with a concrete proposal, or with a precise claim and a deadline
        Links the ideas with at least four formal connectors (en cambio, asimismo, por tanto, en cuanto a)
        Keeps a formal and polite tone from beginning to end, with precise words and only slight errors
        Uses own words and stays between 180 and 220 words
      `,
      sample: `
        Informe sobre el uso de la biblioteca universitaria

        El presente informe compara los resultados de la encuesta de 2025 con los obtenidos diez años antes, con el fin de orientar las próximas decisiones de la dirección.

        El cambio más llamativo afecta a la función misma del edificio. Mientras que en 2015 casi dos tercios de los encuestados acudían a pedir libros, hoy lo hace menos de un tercio. En cambio, el trabajo en grupo ha pasado del 19 al 44 % y la asistencia a talleres se ha cuadruplicado, si bien sigue siendo minoritaria.

        Estas cifras no indican que la biblioteca haya perdido interés, sino que se ha convertido en un lugar de encuentro. El presupuesto, sin embargo, responde todavía a las necesidades de hace una década: el 27 % se destina a unas computadoras que apenas se utilizan, frente al 6 % que reciben las salas. De ahí que más de la mitad de los estudiantes eche en falta espacios para grupos y que el ruido moleste a quienes estudian a solas.

        En consecuencia, se propone trasladar un tercio del gasto informático al acondicionamiento de salas insonorizadas, sin reducir la compra de libros. Convendría, asimismo, repetir la encuesta dentro de dos años para comprobar si la medida ha surtido efecto.
      `,
    }),
  ] },
  speaking: { minutes: 20, prepare: 20, tasks: [
    make('ss1', {
      title: 'Presentación de un texto',
      prompt: `
        Elija uno de los dos textos y prepare una presentación oral de entre tres y cinco minutos. Resuma las ideas principales con sus propias palabras, explique la postura del autor, valórela y exponga su opinión con argumentos. Puede consultar sus notas, pero no leerlas.
      `,
      cues: `
        Tema central y punto de vista del autor
        Efectos de la medida y objeciones que recoge
        Relación entre las distintas ideas del texto
        Su valoración personal, con algún ejemplo
      `,
      text: `
        PROHIBIDO FOTOGRAFIAR

        El Museo de la Acequia, una institución pequeña de los Andes ecuatorianos, tomó el año pasado una decisión que le ha traído más atención que cualquiera de sus exposiciones: un día a la semana, los visitantes deben dejar el teléfono en la entrada. La directora, Pilar Quishpe, lo explicó con una frase sencilla: «Queríamos saber qué hace la gente con los ojos cuando no tiene las manos ocupadas». La medida se anunció con un cartel escrito a mano y sin demasiadas esperanzas. Pensaban retirarla al cabo de un mes si el público dejaba de venir.

        El público no dejó de venir; vino más, y vino de otra manera. En los días sin cámaras, las visitas duran casi el doble y los grupos conversan más. Los vigilantes, acostumbrados a repetir que no se usara el flash, se encontraron de pronto respondiendo preguntas sobre los cuadros, y dos de ellos han pedido un curso de historia del arte. El libro de visitas, que languidecía en una mesa con frases de compromiso, ha necesitado un segundo tomo. Hay en él dibujos, poemas malos y hasta una receta. En la entrada se venden más postales que nunca: quien no puede llevarse una foto se lleva, al menos, una imagen elegida con calma.

        También hay más quejas. Algunos turistas sienten que se les niega un recuerdo por el que han pagado; otros señalan, con razón, que el teléfono les sirve para traducir los textos o avisar a quien los espera fuera. Una mujer con problemas de visión escribió una carta muy dura: sin la cámara, que le permite ampliar los detalles, el museo era para ella una colección de manchas. Hubo que rectificar. Hoy el museo presta lupas, imprime folletos en tres idiomas y deja conservar el aparato, sin pedir explicaciones, a quien lo necesite para ver, oír o leer.

        Confieso que al principio la medida me pareció autoritaria. ¿Quién es un museo para decidir cómo debo mirar? Una fotografía puede ser un gesto distraído, pero también una forma de atención: hay quien descubre un cuadro precisamente al encuadrarlo. Y puede ser un regalo. Mi abuela, que ya no viaja, ha recorrido medio continente gracias a las imágenes que le mando. Además, las fotos que circulan por las redes son, para una institución sin presupuesto, la única publicidad posible.

        A eso se sumaba una sospecha menos noble. Vivimos rodeados de invitaciones a desconectar que, casualmente, cuestan dinero: hoteles sin cobertura, retiros de silencio, cenas a oscuras. Me preguntaba si el museo no se habría apuntado, con la mejor intención, a esa moda de vender como lujo lo que antes era gratis. Basta con ponerle un nombre bonito a la falta de algo para cobrar por ella. La entrada de ese día, conviene aclararlo, vale lo mismo que las demás.

        Fui, por fin, un miércoles, y dejé el aparato en una caja numerada. Durante diez minutos me sentí incómodo, como si hubiera olvidado algo en casa; la mano se me iba sola al bolsillo. Después me encontré discutiendo con una desconocida sobre la expresión de un arriero en un retrato antiguo. Ella sostenía que el hombre estaba agotado; yo, que estaba a punto de reírse. Volvimos a mirarlo tres o cuatro veces, cada uno en busca de pruebas a su favor. De haber llevado la cámara, me temo que habríamos disparado y seguido adelante, cada cual por su lado. Al recoger el teléfono encontré once mensajes, y ninguno era urgente. No conservo ninguna imagen de aquella tarde. Tampoco he logrado olvidarla.

        Un amigo profesor, al que le conté la visita, me previno contra las conclusiones fáciles. Quizá, me dijo, no miraste más porque te faltara el teléfono, sino porque era una novedad que te lo quitaran. Si todos los días fueran miércoles, te aburrirías igual que antes. Puede que tenga razón. Las normas, como los perfumes, dejan de notarse cuando uno vive dentro de ellas.

        Por eso no creo que la prohibición deba extenderse a todos los días ni a todos los museos. Un lugar que obligara siempre a mirar despacio acabaría pareciéndose a esas visitas escolares de las que uno solo recuerda la fila. Pero me gusta que exista un lugar donde, de vez en cuando, alguien nos proponga hacer la prueba y nos deje sacar nuestras propias conclusiones. No se trata de estar contra las cámaras, que tanto nos han dado, sino de recordar que mirar era ya, antes de ellas, una actividad completa.
      `,
      other: {
        prompt: `
          Elija uno de los dos textos y prepare una presentación oral de entre tres y cinco minutos. Resuma las ideas principales con sus propias palabras, explique la postura del autor, valórela y exponga su opinión con argumentos. Puede consultar sus notas, pero no leerlas.
        `,
        cues: `
          Tema central y punto de vista del autor
          Efectos de la medida y objeciones que recoge
          Relación entre las distintas ideas del texto
          Su valoración personal, con algún ejemplo
        `,
        text: `
          EL VAGÓN DE LOS QUE HABLAN

          Estamos acostumbrados a que los trenes nos ofrezcan silencio. Lo que no esperaba encontrar, en la línea regional que une Villaldea con la costa, era lo contrario: un vagón, el tercero, reservado para los pasajeros que quieren charlar con desconocidos. Un adhesivo amarillo lo advierte en la puerta: «Si se sienta aquí, es posible que le hablen». Pensé que se trataba de una broma, o de la campaña de algún refresco.

          La idea no partió de ningún experto en innovación, sino de una revisora, Milagros Astorga, que llevaba veintidós años recorriendo el mismo trayecto. Había observado que algunos viajeros, sobre todo los de más edad, le enseñaban el billete dos veces. No era un despiste. «Querían que me parara», explica. Propuso el experimento a la empresa, que lo aceptó por una razón menos poética: el tercer vagón iba casi siempre vacío. Para animar a los tímidos colocaron en las mesas unas tarjetas con preguntas; hubo que retirarlas a la semana, porque nadie las necesitaba.

          Dieciocho meses después, es el que más se llena entre semana, y los viernes hay quien deja pasar un tren para encontrar sitio en el siguiente. Lo utilizan jubilados que van al médico, estudiantes extranjeros que practican el idioma y, esto no lo había previsto nadie, vendedores que se pasan el día hablando por obligación y que allí, dicen, descansan. Ha salido de él algún empleo y más de una amistad. Un electricista y una profesora, que discutieron durante semanas sobre la mejor manera de hacer un arroz, organizan ahora juntos la comida anual de su barrio.

          No todo el mundo aplaude. La asociación de viajeros recuerda que la línea acumula retrasos y que hay estaciones sin ascensor, y sospecha que el vagón amarillo sirve, sobre todo, para que se hable de otra cosa. Los propios usuarios señalan dos inconvenientes. El primero es el pelmazo, figura antigua que ninguna norma ha conseguido erradicar: quien se sienta allí acepta conversar, no escuchar durante cuarenta minutos la historia de una herencia. El segundo es más delicado. Varias mujeres jóvenes contaron que el cartel había dado alas a quien confunde charlar con insistir. La empresa añadió entonces una segunda frase, «También es posible que prefiera callar», y dio instrucciones a los revisores para que intervinieran.

          Yo llegué con prejuicios. Me irrita que se organice lo que debería ocurrir solo. Una conversación anunciada en la puerta, pensaba, tiene de conversación lo que una flor de plástico tiene de flor. Además, desconfío de las soluciones simpáticas para problemas serios. Si hay ancianos que enseñan dos veces el billete para que alguien los mire, lo que falta no es una pegatina, sino tiempo, familia y plazas donde sentarse. Y temía, lo reconozco, algo todavía peor: que me tocara el pelmazo, o serlo yo.

          Hice el viaje de ida en mi vagón de siempre, con los auriculares puestos, y el de vuelta en el tercero. Durante diez minutos no ocurrió nada. Nos mirábamos como los invitados que han llegado demasiado pronto a una fiesta. Entonces un hombre que llevaba una tomatera en brazos preguntó, sin dirigirse a nadie en concreto, si alguien entendía de pulgones. Cuarenta minutos más tarde yo conocía tres remedios caseros, había defendido con una pasión inexplicable las macetas de barro y por poco se me pasa la estación. Descubrí, además, que llevaba años viajando cerca de una vecina de mi calle sin haberle dado nunca los buenos días.

          He pensado después en por qué funcionó. No creo que un adhesivo vuelva sociable a nadie. Lo que hace es más humilde: da permiso. En los demás vagones, dirigirse a un extraño exige un motivo, ya sea la hora, una avería o un asiento ocupado. En el tercero, el motivo lo pone la puerta. Y ofrece, que no es poco, una salida: quien se cansa se levanta, cambia de vagón y no ofende a nadie. Mi hija, a quien se lo conté, no quedó convencida. «O sea, que hace falta un cartel para portarse como personas», me dijo. No supe qué contestarle, y sigo sin saberlo.

          No voy a cambiar de costumbres. La mayoría de los días quiero leer o, sencillamente, que me dejen en paz, y me parece un derecho tan respetable como el contrario. Tampoco creo que un vagón cure la soledad, ni que la empresa deba felicitarse mientras haya que subir maletas por tres tramos de escaleras. Pero ahora sé que ese lugar existe, y que el día que me canse de mi propio silencio no tendré que enseñarle a nadie el billete dos veces.
        `,
        sample: `
          He elegido el texto sobre un tren regional en el que hay un vagón pensado para hablar con desconocidos. En el fondo, plantea si la convivencia puede organizarse o si tiene que surgir sola.

          En primer lugar, el autor cuenta el origen de la idea: una revisora se dio cuenta de que había viajeros mayores que buscaban cualquier excusa para que alguien les hiciera caso. El éxito ha sido notable, y no solo entre jubilados. Ahora bien, el texto recoge también las críticas: hay quien ve en todo esto una distracción para no hablar de los retrasos, y algunas mujeres se sintieron molestas, por lo que hubo que cambiar el cartel.

          Por otra parte, el autor pasa de la desconfianza a una aceptación prudente. Después de un viaje en el que acabó hablando de plantas, comprende que el vagón no obliga: autoriza. Aun así, no cree que resuelva la soledad.

          Yo comparto esa conclusión. Me parece que nos da vergüenza empezar, no conversar. En mi edificio, por ejemplo, nadie se saludaba hasta que pusieron un banco en el portal. Eso sí, la empresa haría mal en presumir de vagón mientras fallan los ascensores. Para concluir, diría que un cartel no hace amigos, pero puede quitar un poco de miedo.
        `,
      },
      minutes: 5,
      points: `
        States the subject and the author's position in the first minute
        Explains how the author's opinion changes after trying the measure
        Includes the good effects and at least two objections or problems from the text
        Uses own words and does not read or copy long pieces of the text
        Adds a personal evaluation with a reason or an example
        Organises the talk with signposts (en primer lugar, por otra parte, para concluir)
        Keeps a steady rhythm, corrects slips without stopping and uses precise words
      `,
      sample: `
        El texto plantea una pregunta muy actual: si las cámaras nos ayudan a mirar o nos lo impiden. Parte de un caso concreto, el de un pequeño museo ecuatoriano que un día por semana pide a los visitantes que entren sin teléfono.

        En primer lugar, el autor expone los efectos de la medida. La gente se queda más tiempo y habla más, pero también protesta, y no siempre por capricho: hay quien necesita el móvil para traducir o, sencillamente, para ver. Lo interesante es que el propio museo ha tenido que corregirse y admitir excepciones.

        Por otra parte, el autor no disimula sus dudas. Al principio la norma le parecía una imposición, y solo cambia de opinión, hasta cierto punto, tras vivir la experiencia. Su conclusión es moderada, porque un amigo le hace ver que quizá lo que funcionó fue la novedad: no defiende la prohibición general, sino la posibilidad de hacer la prueba.

        Personalmente, coincido con él. En mi último viaje saqué cientos de fotos que no he vuelto a abrir y, en cambio, recuerdo con todo detalle un concierto en el que me quedé sin batería. Para concluir, diría que lo que sobra no son las cámaras, sino la prisa.
      `,
    }),
    make('ss2', {
      title: 'Conversación sobre el tema',
      prompt: `
        Mantenga una conversación con el entrevistador sobre el tema del texto que ha presentado. Empiece resumiendo en medio minuto su postura ante la medida que se describe. Después pida las preguntas del entrevistador y conteste a cada una de forma desarrollada, matizando sus opiniones y respondiendo a las posibles objeciones.
      `,
      cues: `
        Dé su opinión y justifíquela con ejemplos.
        Conceda parte de razón antes de discrepar.
        Pida una aclaración o reformule la pregunta si lo necesita.
      `,
      minutes: 5,
      follow: `
        ¿Hasta qué punto puede una institución o una empresa decidir cómo debemos comportarnos en un espacio que compartimos? ¿Dónde pondría usted el límite?
        Hay quien diría que iniciativas como esta son simpáticas, pero que no resuelven ningún problema de fondo. ¿Qué le respondería?
        ¿Cree usted que hoy prestamos menos atención a lo que nos rodea que hace cincuenta años, o es una queja que repite cada generación?
        ¿En qué otro lugar propondría una norma parecida? ¿En cuál le parecería intolerable?
        Imagine que la medida se aplicara todos los días y a todo el mundo. ¿Qué se ganaría y qué se perdería?
      `,
      points: `
        Answers each question directly and then develops the answer
        Concedes a point before disagreeing (admito que, hasta cierto punto, si bien)
        Uses at least one hypothetical sentence (si dependiera de mí, de haber sabido)
        Gives concrete examples from experience or imagination
        Reacts to objections and does not simply repeat the same idea
        Expresses degrees of certainty (sin duda, cabe la posibilidad de que, dudo que)
      `,
      sample: `
        En pocas palabras, estoy a favor de medidas así, a condición de que uno pueda decir que no.

        Una institución tiene derecho a proponer ciertas reglas, siempre que avise con antelación y no deje a nadie fuera. Si dependiera de mí, el límite estaría ahí: una cosa es invitarme a guardar el teléfono o a charlar un rato, y otra, muy distinta, castigarme si no quiero.

        Admito que no resuelven nada de fondo. Ahora bien, tampoco un banco en una plaza acaba con la soledad, y nadie propone quitarlo.

        ¿Menos atención que antes? Dudo que se pueda demostrar. Cabe la posibilidad de que mi abuelo se escondiera detrás del periódico igual que yo detrás de la pantalla. Lo que sí ha cambiado, sin duda, es la cantidad de cosas que nos reclaman a la vez.

        En cuanto a otros lugares, la aceptaría de buen grado en una cena familiar. En la calle, en cambio, me parecería intolerable, por muy buenas que fueran las intenciones.

        Y si fuera obligatoria todos los días, se ganaría algo de calma, no lo niego, pero se perdería lo mejor: que la gente la eligiera.
      `,
    }),
    make('ss3', {
      title: 'Ponerse de acuerdo',
      prompt: `
        El municipio donde usted vive va a recuperar el edificio de una antigua estación de tren y solo hay fondos para un proyecto. Usted y el entrevistador forman parte de la comisión vecinal que debe elegirlo. Comparen las cuatro propuestas según los criterios indicados, defiendan sus preferencias y lleguen a un acuerdo.
        Criterios: que beneficie a personas de distintas edades, que pueda mantenerse sin grandes gastos y que respete la historia del edificio.
      `,
      cues: `
        Propuesta 1. Vivero de empresas: oficinas baratas para jóvenes que empiezan. Se financiaría con los alquileres, pero cerraría al público por las tardes.
        Propuesta 2. Centro de música: salas de ensayo y conciertos los fines de semana. Muy pedido por los jóvenes; hay vecinos preocupados por el ruido.
        Propuesta 3. Museo del ferrocarril: conservaría el edificio tal como era. Necesitaría una subvención anual y personal especializado.
        Propuesta 4. Mercado y comedor: puestos de productores locales y mesas comunes. Se mantendría solo, aunque obligaría a derribar dos muros interiores.
      `,
      other: {
        prompt: `
          Un instituto de enseñanza secundaria ha recibido una donación para poner en marcha una actividad por las tardes, destinada a alumnos de entre quince y diecisiete años. Usted y el entrevistador forman parte del consejo que debe elegirla. Comparen las cuatro propuestas según los criterios indicados, defiendan sus preferencias y lleguen a un acuerdo.
          Criterios: que pueda participar el mayor número posible de alumnos, que aprendan algo que no se enseña en clase y que la actividad no dependa de una sola persona.
        `,
        cues: `
          Propuesta 1. Radio escolar: un programa semanal hecho por los alumnos. Aprenderían a hablar en público, pero en cada equipo caben solo veinte.
          Propuesta 2. Taller de reparaciones: bicicletas, ropa y pequeños aparatos. Útil y barato, aunque el único profesor que domina el tema se jubila dentro de dos años.
          Propuesta 3. Orquesta para principiantes: préstamo de instrumentos y clases en grupo. Abierta a todos; exige ensayar tres tardes por semana.
          Propuesta 4. Huerto con los vecinos: los alumnos trabajarían con personas mayores del barrio. No tiene límite de plazas, pero en invierno habría poco que hacer.
        `,
        sample: `
          Si le parece, vayamos criterio por criterio. En cuanto al número de alumnos, la radio sale perdiendo: es una idea estupenda, pero veinte plazas son muy pocas.

          La orquesta admite a todo el mundo, de acuerdo. Ahora bien, tres ensayos por semana me parecen demasiados para chicos que además tienen exámenes. Me temo que empezarían cien y acabarían quince. ¿No le parece?

          Entiendo que usted defienda el taller de reparaciones. Aprender a arreglar una bicicleta es utilísimo y, como usted señala, sale barato. Lo que no acabo de ver es qué haremos dentro de dos años, cuando se jubile el profesor.

          Yo me inclino por el huerto, porque hay sitio para todos y no depende de nadie en particular. Su punto débil es el invierno, lo reconozco.

          ¿Y si combináramos las dos ideas? Podríamos elegir el huerto siempre que, en los meses fríos, los vecinos que sepan coser o arreglar aparatos dirijan pequeños talleres bajo techo. Así, el saber no se iría con el profesor. ¿Le convence? Entonces quedamos en eso: el huerto, porque está abierto a todos y lo sostienen muchas manos, con reparaciones de diciembre a febrero.
        `,
      },
      minutes: 5,
      points: `
        Compares at least three proposals using the criteria given
        Defends a preference with reasons and admits its weak point
        Invites the other person to speak and takes up what they say (como usted señala, ¿no le parece que…?)
        Offers a compromise or a condition (siempre que, a cambio de, a no ser que)
        Rejects an option politely, without closing the discussion
        Ends with a clear agreement and sums up the reasons for it
      `,
      sample: `
        Si le parece, empecemos por descartar. El vivero de empresas se pagaría solo, de acuerdo, pero dejaría fuera a casi todo el barrio, y además cerraría justo cuando la gente sale de trabajar. ¿Lo ve usted igual?

        El museo es, sin duda, el más respetuoso con el edificio. Ahora bien, depende de una subvención cada año, y me temo que el día que falte tendremos otra vez la puerta cerrada.

        Entiendo que usted prefiera el centro de música, y es verdad que los jóvenes necesitan un espacio. Lo que no acabo de ver es cómo resolveríamos lo del ruido. Yo me inclino por el mercado, porque reúne a gente de todas las edades y no costaría mantenerlo. Su punto débil son esos dos muros, lo reconozco.

        ¿Y si buscáramos un término medio? Podríamos apoyar el mercado siempre que se conserve la fachada y se dedique una pared a la historia de la estación. A cambio, los sábados habría conciertos acústicos, que molestan menos. ¿Le convence? Entonces quedamos en eso: el mercado, porque sirve a todas las edades y se mantiene solo, con un rincón para la memoria y algo de música.
      `,
    }),
  ] },
} satisfies Exam;
