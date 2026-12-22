import { make, test, type Exam } from './dsl';

/** C1 practice exam. All texts, people, firms, places and studies are invented. */
export default {
  level: 'c1',
  reading: { minutes: 70, tasks: [
    test('r1', {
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
      `,
      items: `
        ¿Cuál de estos proyectos quedaría fuera de la convocatoria? | Una traducción que salió a la venta en marzo | Una versión a medio terminar, con permiso del titular de los derechos | Una obra de dominio público para la que no se ha pedido permiso | Works published “con anterioridad a la fecha de cierre”, 30 April, are excluded; public-domain works need no permission.
        ¿Qué deben tener en cuenta dos traductoras que se presenten juntas? | Se repartirán el dinero previsto para una residencia | Cada una de ellas recibirá su propia puntuación | Tendrán que acreditar una publicación hecha en común | They receive “en conjunto, una única dotación”.
        ¿Qué ocurre si alguien olvida adjuntar la muestra de traducción? | Queda descartado sin posibilidad de corregirlo | Dispone de diez días hábiles para hacerla llegar | Se le tiene por desistido si no contesta al aviso | That omission “determinará la exclusión inmediata”; the ten days are for other documents.
        Una candidatura obtiene 28 puntos por la muestra. ¿Qué sucede con ella? | Su plan de trabajo no llega a puntuarse | Puede salvarse gracias al interés de la obra | Queda pendiente del voto de la presidencia | Below 30 points candidates “no serán valoradas en los restantes” sections.
        ¿Qué se establece sobre la ayuda económica? | Una parte está supeditada a la entrega de un informe | Se cobra íntegramente al comienzo de la estancia | Cubre el viaje de quienes residan a menos de mil kilómetros | The last 30 % is paid “una vez recibida la memoria final”.
        ¿A qué se compromete la persona seleccionada? | A dejar constancia del programa cuando publique el libro | A ceder a la Fundación los derechos de su traducción | A pedir permiso por escrito cada vez que se ausente | The resident “se obliga a mencionar la residencia”; only absences of over three days need permission.
      `,
    }),
    test('r2', {
      title: 'La biblioteca que presta taladros',
      intro: 'Del siguiente artículo se han extraído seis frases. Decida qué frase corresponde a cada hueco. Sobran dos.',
      text: `
        Cuando el Ayuntamiento de Valdelumbre cedió el local de la antigua oficina de correos, nadie imaginó que acabaría lleno de escaleras, máquinas de coser y tiendas de campaña. Todo empezó con una discusión doméstica. Amparo Lizarralde, bibliotecaria jubilada, necesitaba hacer dos agujeros en una pared y su marido pretendía comprar un taladro. [1] De aquella negativa nació, hace seis años, la Cosateca, un servicio de préstamo que hoy reúne más de novecientos objetos.

        El funcionamiento copia, casi sin cambios, el de una biblioteca corriente: carné, plazo de devolución y catálogo en línea. [2] Aquí no se cobra ninguna multa: quien se retrasa debe dedicar una tarde a limpiar o reparar material en el taller. La medida, que al principio se tomó a broma, ha tenido un efecto inesperado. [3] Hay incluso quien apura el plazo a propósito para tener una excusa y volver a pasarse por allí.

        No todo han sido facilidades. Durante el primer invierno, la mitad de los objetos volvía con alguna pieza de menos, y el grupo fundador llegó a plantearse el cierre. [4] Desde entonces, cada préstamo comienza con una breve demostración, y cada artículo lleva una libreta en la que los usuarios anotan las averías y firman. Los desperfectos disminuyeron en pocos meses, y no porque se vigilara más, sino porque la gente empezó a sentirse responsable ante el siguiente vecino de la lista.

        Más delicada resultó la relación con los comercios. El dueño de la ferretería, Eusebio Carmona, reconoce que al enterarse del proyecto puso el grito en el cielo. [5] Quien prueba una buena lijadora prestada, explica ahora, termina a menudo comprando las lijas, la pintura y, a veces, hasta la lijadora. Hoy es él quien revisa gratis las herramientas eléctricas cada trimestre.

        Varios municipios de la comarca han pedido consejo para abrir su propia Cosateca, y Lizarralde les contesta siempre lo mismo: que no empiecen por los objetos. [6] Un almacén repleto, advierte, no sirve de nada si a nadie le apetece entrar a preguntar. De ahí que en Valdelumbre haya una mesa grande, una cafetera y varias sillas desparejadas justo a la entrada, antes de la primera estantería.
      `,
      list: `
        Con ese dinero se adquieren después los artículos más solicitados.
        Varios de aquellos infractores son hoy voluntarios fijos.
        Lo primero, insiste, es crear un lugar acogedor.
        Ella se negó en redondo a gastar dinero en algo que pasaría el resto de su vida en un armario.
        En lugar de endurecer las normas, optaron por explicar mejor las cosas.
        Por eso se decidió finalmente elevar el importe de las sanciones.
        La única diferencia notable está en el trato que reciben los morosos.
        Tardó un año en admitir que sus ventas no habían bajado, sino todo lo contrario.
      `,
      items: `
        Hueco 1 | D | “De aquella negativa” needs a refusal just before it: she would not spend money on a drill.
        Hueco 2 | G | The next sentence explains the difference: “no se cobra ninguna multa” to people who are late.
        Hueco 3 | B | This is the “efecto inesperado” of making late borrowers spend an afternoon in the workshop.
        Hueco 4 | E | What follows is explanation, “una breve demostración”, and not more control.
        Hueco 5 | H | It links his first anger with “termina a menudo comprando”, his present view.
        Hueco 6 | C | It completes “que no empiecen por los objetos” and leads to the table and the coffee.
      `,
    }),
    test('r3', {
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
    test('r4', {
      title: 'Seis comunicaciones de un congreso',
      intro: 'Lea los resúmenes de seis comunicaciones presentadas en unas jornadas universitarias. Relacione cada resumen con la afirmación que le corresponde. Sobran dos afirmaciones.',
      text: `
        RESUMEN 1. Huertos en la escuela
        Se analiza la implantación de huertos en doce escuelas rurales, concebida como medida contra el ausentismo. Al cabo de dos cursos, la asistencia se mantuvo en los niveles de partida. En cambio, las familias, que hasta entonces apenas pisaban el centro, comenzaron a acudir con regularidad para enseñar a sembrar, y de ahí pasaron a intervenir en otras decisiones escolares.

        RESUMEN 2. Cartas mal traducidas
        A partir de doscientas encuestas a visitantes de un puerto turístico, se examina la reacción ante los errores de traducción en las cartas de los restaurantes. Lejos de ahuyentar a la clientela, los fallos leves se interpretaron como indicio de una cocina casera y poco pensada para forasteros. Los establecimientos con cartas impecables despertaron, en igualdad de precios, mayor recelo.

        RESUMEN 3. El saludo al subir
        El trabajo compara grabaciones realizadas en autobuses urbanos antes y después de que se sustituyera el pago en efectivo al conductor por el lector de tarjetas. El porcentaje de pasajeros que saludan al subir descendió a menos de la mitad, sin diferencias apreciables por edad. Las autoras vinculan el descenso con la desaparición del intercambio de monedas, que obligaba a mirarse.

        RESUMEN 4. Un patio sin gente
        En un edificio de oficinas se rehabilitó, con un presupuesto mínimo, un patio destinado al descanso del personal. Pese a su buena acogida en las encuestas previas, permaneció vacío durante semanas. La ocupación solo se disparó cuando dos jefas de departamento empezaron a almorzar en él, y volvió a caer durante las vacaciones de ambas.

        RESUMEN 5. Escuchar el museo
        Se presenta una audioguía narrada por antiguos empleados de una fábrica convertida en museo. Quienes la utilizaron permanecieron más tiempo en las salas y recordaron más datos a la salida. Dado que la prueba se limitó a treinta y un visitantes y a un solo fin de semana, los autores consideran prematuro recomendar su generalización.

        RESUMEN 6. Palabras de la pesca
        Un equipo de lingüistas recorrió ocho caletas para documentar voces marineras que los glosarios daban por extinguidas. Los pescadores jóvenes, en efecto, no las reconocieron en su acepción original; sin embargo, empleaban a diario buena parte de ellas para hablar de motores, de fútbol o de amores contrariados.
      `,
      list: `
        Una innovación técnica alteró un hábito de cortesía.
        La iniciativa resultó demasiado costosa para mantenerla.
        El ejemplo de quienes mandan pesa más que las opiniones declaradas.
        No se logró lo que se pretendía, pero sí un beneficio que no figuraba en el plan.
        Lo que se creía desaparecido pervive con otro sentido.
        Las personas mayores respondieron mejor que las jóvenes.
        Los responsables piden cautela pese a que los datos son favorables.
        Un aparente defecto puede inspirar confianza.
      `,
      items: `
        Resumen 1 | D | Attendance “se mantuvo en los niveles de partida”, but families began to take part.
        Resumen 2 | H | Small mistakes were read “como indicio de una cocina casera”, while perfect menus caused distrust.
        Resumen 3 | A | Greetings fell when cash was replaced by “el lector de tarjetas”.
        Resumen 4 | C | People liked the idea in surveys but only came when “dos jefas de departamento” did.
        Resumen 5 | G | Results were good, but the authors find it “prematuro recomendar su generalización”.
        Resumen 6 | E | Words considered “extinguidas” are used daily to talk about engines, football or love.
      `,
    }),
    test('r5', {
      title: 'El taller de las teclas',
      intro: 'Lea el texto y elija la opción adecuada para completar cada hueco.',
      text: `
        Cuando Rebeca Olmedo heredó el taller de máquinas de escribir de su abuelo, en una calle estrecha del centro de Puebla, la familia entera le aconsejó que vendiera el local cuanto antes, [1] acabara arruinándose. Ella, que por entonces trabajaba en una agencia de viajes, hizo caso [2] de las advertencias, pidió un permiso de tres meses y levantó la cortina una mañana de lunes. De [3] aquellos consejos, hoy habría allí, según dice, una tienda más de fundas para celulares.

        El oficio lo aprendió a fuerza de desarmar aparatos y de no saber volver a armarlos. Muchas piezas dejaron de fabricarse hace décadas, [4] que no le queda más remedio que hacerlas ella misma con una lima y mucha paciencia. Tampoco han faltado los tropiezos. Una tarde, recién terminada una restauración de varias semanas, se [5] la máquina al suelo delante de su dueño. El hombre, cuenta, se quedó mirando las teclas desperdigadas y le preguntó, muy serio, si aquello estaba incluido en el precio.

        Sus clientes no son, como podría suponerse, nostálgicos de cierta edad. Abundan los estudiantes que buscan escribir sin distracciones, y entre los más fieles figura una notaría [6] empleados se niegan a jubilar un modelo que ya estaba en la oficina cuando ellos llegaron. También acuden parejas que quieren redactar sus invitaciones de boda letra por letra, con sus manchas y sus erratas.

        [7] modestas que sean las ganancias, Olmedo asegura que no cambiaría el taller por nada. Lo que le preocupa es quién vendrá después. Consciente de que un oficio sin aprendices corre [8] de extinguirse, los sábados abre las puertas a quien desee aprender. No cobra por ello; solo pide a cambio que cada alumno se lleve una máquina averiada y la traiga, algún día, funcionando.
      `,
      items: `
        Hueco 1 | no fuera a ser que | siempre y cuando | a fin de que | “No fuera a ser que” + subjunctive names the bad result that the advice “cuanto antes” wants to prevent.
        Hueco 2 | omiso | ajeno | vacío | The fixed phrase is “hacer caso omiso de”: she ignored “las advertencias”.
        Hueco 3 | haber seguido | hubiera seguido | habiendo seguido | “De” + perfect infinitive is an unreal condition, completed by “hoy habría allí”.
        Hueco 4 | de modo | con tal | puesto | It introduces a result, “no le queda más remedio”; “con tal que” needs the subjunctive and “puesto que” gives a cause.
        Hueco 5 | le cayó | lo cayó | cayó a ella | “Se le cayó” shows an accident that affects her; the person is the indirect object “le”.
        Hueco 6 | cuyos | cuya | de la cual | “Cuyos” links the owner “una notaría” with “empleados” and agrees with “empleados”, not with the owner.
        Hueco 7 | Por muy | Por mucho | Aun cuando | “Por muy” + adjective + “que sean” means “however modest”; “por mucho” cannot go before the adjective “modestas”.
        Hueco 8 | peligro | amenaza | temor | The natural verb phrase is “correr peligro de”, here with “extinguirse”.
      `,
    }),
  ] },
  listening: { minutes: 40, tasks: [
    test('l1', {
      title: 'Lo que un archivo decide olvidar',
      intro: 'Escuche la conferencia de una archivista y complete cada nota con la idea que ella expresa. Sobran tres ideas.',
      audio: `
        Elvira > Buenas tardes y gracias por acompañarnos. Me pidieron que hablara de cómo se conserva un archivo, y voy a empezar por llevarles la contraria a los organizadores: conservar es la parte sencilla. Lo que de verdad nos quita el sueño, a quienes trabajamos entre cajas, es elegir qué se va.
        Elvira > De cada cien carpetas que llegan al archivo municipal donde trabajo, nos quedamos con unas diez. Suena a escándalo, lo sé. La gente se imagina que destruir un papel es un descuido o, peor aún, una forma de censura. Pero si nos quedáramos con todo, el archivo sería tan inútil como una biblioteca sin catálogo: nadie encontraría nada en él.
        Elvira > ¿Y con qué criterio se elige? Cuando empecé, hace treinta años, me enseñaron a guardar lo importante: decretos, actas, firmas de alcaldes. Tardé mucho en ver la trampa. Lo importante lo decide siempre quien ya tiene voz.
        Elvira > Les pongo un ejemplo. Durante años tiramos las quejas de los vecinos: por el ruido, por la basura, por un perro que ladraba. Nos parecían menudencias. Hoy vienen investigadores a preguntarnos cómo era la vida diaria en esos barrios y tenemos que decirles, con bastante vergüenza, que esa vida la echamos a la caneca nosotros mismos.
        Elvira > A raíz de aquello cambiamos el procedimiento. Ahora, antes de eliminar una serie de documentos, la revisan un historiador, una abogada y, esto es lo novedoso, dos personas del barrio sin ninguna formación en la materia. No crean que fue fácil convencer al equipo. Les confieso que la más reacia era yo. Y me equivoqué de medio a medio: son ellas las que detectan lo que a nosotros se nos pasa.
        Elvira > Me preguntan a menudo si lo digital no vino a resolver el problema. Al fin y al cabo, en un disco cabe todo. Yo diría que lo volvió menos visible. El papel olvidado en un sótano espera; puede pasar décadas esperando. Un documento digital olvidado, no. Cambia el programa, se daña el equipo y un día, sencillamente, no abre. Alguien tiene que ocuparse de él todo el tiempo, y eso cuesta dinero, aunque no se vea en el presupuesto.
        Elvira > Termino con una petición. No les pido que donen los papeles de la familia, que ya no tengo dónde ponerlos. Les pido que escriban detrás de las fotos: un nombre, un lugar, una fecha. Una fotografía sin datos es, para nosotros, una cara a la que nadie puede saludar. Háganlo esta misma noche. A ustedes les toma cinco minutos; a nosotros, dentro de cincuenta años, nos puede llevar meses averiguarlo. Muchas gracias.
      `,
      list: `
        Convendría que pasara cuanto antes a manos del archivo.
        Ha dado mejor resultado del que ella esperaba.
        Impediría localizar lo que se busca.
        Requiere una atención continua.
        Beneficiaba a quienes ya tenían influencia.
        Sale más barato que cualquier otra solución.
        Consiste en decidir de qué se prescinde.
        Responde a un deseo de ocultar información.
        Ha dejado sin respuesta a quienes hoy investigan.
      `,
      items: `
        La parte más difícil de su oficio… | G | What keeps archivists awake is “elegir qué se va”.
        Guardar absolutamente todo… | C | In such an archive “nadie encontraría nada”.
        El criterio que le enseñaron al principio… | E | What is important is decided by “quien ya tiene voz”.
        Haber tirado las quejas de los vecinos… | I | Researchers ask about daily life, but “la echamos a la caneca nosotros mismos”.
        Contar con personas del barrio… | B | She was the most reluctant and admits “me equivoqué de medio a medio”.
        Lo que se guarda en formato digital… | D | Someone has to look after it “todo el tiempo”, and that costs money.
      `,
    }),
    test('l2', {
      title: 'Cuatro negociaciones',
      intro: 'Escuche cuatro conversaciones en las que dos personas intentan llegar a un acuerdo y elija la opción correcta para cada pregunta.',
      audio: `
        Voz > Conversación uno.
        Graciela > Mire, don Octavio, llevamos ocho años con su pan y no quisiera cambiar, pero un aumento del quince por ciento, así, de un mes para otro, no se lo puedo cobrar a mis clientes.
        Octavio > La entiendo, y créame que me da pena. Pero la harina se fue por las nubes y ya no tengo de dónde recortar.
        Graciela > ¿Y si en lugar de entregarme todos los días lo hiciera cada tercer día? Se ahorraría viajes.
        Octavio > Pan de ayer no le vendo yo ni a mi peor enemigo. Lo que sí podría hacer es subirle la mitad ahora y el resto en enero, siempre que me garantice por escrito la misma cantidad.
        Graciela > Lo de escribirlo me parece bien, pero enero es mi mes más flojo. Póngame febrero y mañana mismo firmamos.
        Octavio > Sea. Febrero, entonces. Pero la tinta la pone usted.
        Voz > Conversación dos.
        Íñigo > Marta, ¿tendrías inconveniente en cambiarme la guardia del puente? A cambio te hago las dos siguientes.
        Marta > Las dos siguientes caen en agosto, y en agosto aquí no llama nadie. Menudo negocio me propones.
        Íñigo > Vale, pues dime tú cuál quieres.
        Marta > La de Nochebuena. Esa sí que me vendría de perlas.
        Íñigo > Hombre, es que en Nochebuena mi suegra… Mira, ¿sabes qué? Hecho. Pero a mi suegra la llamas tú.
        Marta > Dame el número, que le caigo fenomenal.
        Voz > Conversación tres.
        Lorenzo > Leí las pruebas, Catalina, y el libro quedó precioso. Ahora, ese título, Apuntes sobre la niebla… La gente va a pensar que es un manual del clima.
        Catalina > Es el título que tuvo desde la primera página. Cambiarlo sería como ponerle otro nombre a un hijo de quince años.
        Lorenzo > No le pido que lo cambie. Le pido que le busquemos un apellido, un subtítulo corto que aclare que es una novela.
        Catalina > Si el problema es ese, basta con poner la palabra novela en la cubierta, en letra pequeña.
        Lorenzo > En letra pequeña no la ve nadie en una vitrina.
        Catalina > Entonces en letra normal. Pero la foto de la pareja en la playa desaparece, que en mi libro no hay ni playa ni pareja.
        Lorenzo > Eso se lo tengo que consultar a la directora, porque la escogió ella. Por mi parte, cuente con mi voto.
        Voz > Conversación cuatro.
        Nélida > Vengo por el depósito, Ramiro. Hace dos meses que entregué las llaves.
        Ramiro > Lo tengo presente, Nélida. Pasa que hubo que pintar todo el comedor, y esa plata sale de algún lado.
        Nélida > Seis años viví ahí. ¿Vos pretendías que te devolviera las paredes recién pintadas? El desgaste normal corre por tu cuenta, está en el contrato.
        Ramiro > La mancha de humedad no es desgaste.
        Nélida > De esa mancha te avisé en marzo, y todavía guardo el mensaje. Si querés, se lo leemos juntos a un mediador.
        Ramiro > No hace falta llegar a eso. Pasame el número de cuenta y el viernes queda arreglado.
      `,
      items: `
        Conversación 1. ¿Por qué rechaza Octavio la propuesta de repartir con menos frecuencia? | Iría en contra de la calidad que quiere ofrecer | Lo obligaría a hacer viajes más largos | No le permitiría recuperar lo que gasta en harina | He refuses to sell “pan de ayer”, bread that is no longer fresh.
        Conversación 1. ¿En qué quedan finalmente? | La subida se aplicará en dos etapas | El precio no cambiará hasta febrero | Graciela comprará menos durante su mes más flojo | Half goes up now and the rest later: “febrero, entonces”.
        Conversación 2. ¿Qué insinúa Marta sobre la primera oferta de Íñigo? | Que el único que sale ganando es él | Que en agosto habrá demasiado trabajo | Que dos guardias seguidas son un exceso | In August “no llama nadie”, so he would be giving her nothing: “menudo negocio” is ironic.
        Conversación 3. ¿Qué le preocupa a Lorenzo del título? | Que el público se confunda de género | Que lo haya usado antes otro escritor | Que resulte demasiado largo para la cubierta | He fears that people will take the novel for “un manual del clima”.
        Conversación 3. ¿Qué va a pasar con la fotografía? | Su retirada depende de otra persona | Lorenzo la defenderá porque la eligió él | Se sustituirá por otra más fiel a la novela | He must ask the director, “porque la escogió ella”.
        Conversación 4. ¿Qué lleva a Ramiro a ceder? | Ella puede demostrar que él ya lo sabía | El contrato lo obliga a pintar cada seis años | Un mediador ya le ha dado la razón a Nélida | She still has the message from March: “todavía guardo el mensaje”.
      `,
    }),
    test('l3', {
      title: 'Los pies de la película',
      intro: 'Escuche la entrevista con una artista de efectos de sala y elija la opción que recoge lo que ella dice o da a entender.',
      audio: `
        Álvaro > Nuria Belzunce lleva veinte años poniendo pasos, portazos y besos a las películas de otros. Nuria, ¿cómo le explicas tu trabajo a alguien que no ha oído hablar de él?
        Nuria > Pues le digo que me pagan por hacer ruido, y así la conversación suele animarse. Ya en serio: en un rodaje, los micrófonos buscan la voz de los actores, y lo demás se queda pobre o no se queda. Yo vuelvo a crear después, en un estudio y mirando la pantalla, todo lo que el cuerpo hace sin hablar.
        Álvaro > Habrá quien piense que eso hoy se resuelve con una buena colección de sonidos grabados.
        Nuria > Y para muchas cosas se resuelve, no voy a negarlo. Una puerta de garaje la saco del archivo y me quedo tan ancha. Pero los pasos, no. Una mujer que vuelve a casa después de que la hayan despedido no pisa igual que la que sale a comprar el pan, y eso no viene en ningún catálogo. Cuando grabo pasos, actúo. Con los pies, pero actúo.
        Álvaro > ¿Fue la interpretación lo que te llevó a este oficio?
        Nuria > Qué va. Yo estudié para profesora de música y llegué a dar clase dos cursos. Un verano entré en un estudio a cubrir una baja de tres semanas, para coger el teléfono, no te creas. Una tarde faltó el compañero de sala, había que entregar al día siguiente y alguien se fijó en que yo llevaba zapatos de suela dura. Así de glorioso. Del instituto me despedí por carta.
        Álvaro > ¿Qué es lo más difícil de imitar?
        Nuria > La gente espera que diga una batalla o una tormenta, y eso, con tiempo, lo saca cualquiera del oficio. A mí lo que me hace sudar es la ropa. El roce de una manga cuando alguien duda en dar la mano, por ejemplo. Si lo haces un pelín fuerte, el espectador mira la manga; si te quedas corta, la escena parece de plástico y nadie sabe decir por qué.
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
        ¿Qué le resulta más complicado? | Dar con la medida justa de un sonido mínimo | Recrear escenas con mucha acción | Distinguir unos tejidos de otros por el ruido que hacen | A sleeve must not be “un pelín fuerte” nor fall short.
        ¿Qué le molesta de su profesión? | Que la discreción sirva para justificar sueldos bajos | Que el público no se fije en su trabajo | Que sus colegas pidan más presencia en los créditos | She objects to being paid “como si no existieras”; that the audience does not notice is fine.
        ¿Qué busca en sus talleres? | Que los alumnos afinen el oído | Que aprendan trucos que no están en los vídeos | Que se acostumbren a grabar en la calle | She is satisfied if they leave “oyendo de otra manera”.
        ¿Cómo sabe que una película es buena? | Deja de verla con ojos de profesional | Descubre en ella cada uno de los trucos | Reconoce enseguida quién ha hecho el sonido | After ten minutes “se me olvida a qué me dedico”.
      `,
    }),
    test('l4', {
      title: 'Lo que quieren decir',
      intro: 'Escuche seis diálogos breves y decida qué da a entender la persona por la que se pregunta.',
      audio: `
        Voz > Diálogo uno.
        Sonia > No pude ir a la presentación de Esteban. ¿Qué tal estuvo?
        Raúl > Bueno, las diapositivas tenían unos colores muy bonitos.
        Sonia > Ay, pobre. ¿Tan mal?
        Raúl > Yo solo digo que los colores eran muy bonitos.
        Voz > Diálogo dos.
        Pilar > Le he dicho al jefe que mañana a primera hora tiene el informe encima de la mesa.
        Gonzalo > ¿El informe del que llevamos escrita la portada? Pues ya puedes ir poniendo una cafetera. Y de las grandes.
        Voz > Diálogo tres.
        Ximena > Me dijo tu primo que te va a pedir dinero otra vez.
        Tadeo > Que pida, que pedir es gratis. Mira, la primera vez fue cariño. La segunda ya sería vocación, y yo esa vocación no la tengo.
        Voz > Diálogo cuatro.
        Jimena > ¿Supo la última? Hernán deja la empresa en diciembre.
        Fabio > ¿En diciembre de qué año? Porque ese señor se está despidiendo desde que yo entré, y ya me salieron canas.
        Voz > Diálogo cinco.
        Lucía > ¿Te has fijado en que Berta no ha abierto la boca en toda la cena?
        Andrés > Mujer, después de lo que soltaste sobre su piso nuevo, lo raro es que se quedara al postre.
        Voz > Diálogo seis.
        Mirta > ¿Y? ¿Llamamos al electricista o lo intentás vos de nuevo?
        Dardo > Llamalo, dale. Con mi última obra maestra cenamos dos noches a la luz de las velas, y de románticas no tuvieron nada.
      `,
      items: `
        Diálogo 1. ¿Qué da a entender Raúl? | Que el contenido dejó mucho que desear | Que Esteban cuidó hasta el último detalle | Que él tampoco asistió a la presentación | Praising only “los colores” is a polite way of saying that nothing else was good.
        Diálogo 2. ¿Qué quiere decir Gonzalo? | Que les espera una noche muy larga | Que conviene hacer una pausa antes de seguir | Que el informe está casi terminado | Only “la portada” is written, so they will need a lot of coffee to finish by morning.
        Diálogo 3. ¿Qué piensa hacer Tadeo? | Negarse a darle más dinero | Ayudar al primo por el cariño que le tiene | Exigirle que devuelva antes lo prestado | A second loan would be a “vocación”, and he says “no la tengo”.
        Diálogo 4. ¿Qué opina Fabio de la noticia? | Que no hay que tomarla en serio | Que Hernán debió irse hace años | Que a Hernán lo echan por la edad | Hernán “se está despidiendo” since Fabio joined, so he does not believe it.
        Diálogo 5. ¿Qué le reprocha Andrés a Lucía? | Haber ofendido a la invitada | No haber hablado con Berta en la mesa | Haber servido el postre demasiado tarde | He blames “lo que soltaste sobre su piso nuevo” for the silence.
        Diálogo 6. ¿Qué reconoce Dardo? | Que se le dan mal los arreglos | Que echa de menos las cenas con velas | Que el electricista les cobró demasiado la última vez | His “última obra maestra” is ironic: his repair left them two nights without light.
      `,
    }),
  ] },
  writing: { minutes: 80, tasks: [
    make('w1', {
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
        Julio > Buenas tardes. Hoy quiero contarles la historia de San Elías del Monte, un pueblo de ochocientos habitantes que hace cuatro años decidió ofrecer sus casas vacías a personas que trabajaran a distancia. La oferta era tentadora: un año sin pagar alquiler y buena conexión a internet. Llegaron cuarenta y tres personas. Hoy, terminado el plazo, quedan diecisiete.
        Julio > ¿Es un fracaso? Los diarios dijeron que sí. Yo, que acompañé el proceso desde la universidad, no estoy tan seguro. Gracias a esas diecisiete personas, la escuela, que iba a cerrar, sigue abierta. La panadería contrató a una empleada. Y hay algo que no sale en las estadísticas: volvió a haber luces encendidas en invierno.
        Julio > Dicho esto, sería deshonesto ocultarles la otra cara. El precio de los alquileres subió casi un tercio, y varios jóvenes del pueblo tuvieron que irse a vivir a la ciudad. Además, durante meses convivieron dos comunidades que apenas se saludaban. Los recién llegados compraban por internet y se reunían entre ellos; los de siempre los llamaban, con ironía, los del enchufe.
        Julio > ¿Qué falló? A mi juicio, se eligió a la gente por su sueldo y no por sus ganas de quedarse. Se buscaron consumidores cuando lo que hacía falta eran vecinos. Los que siguen allí no son los que más ganaban, sino los que entraron en el coro, en el club de fútbol o en la cooperativa de agua.
        Julio > Por eso, si otro pueblo me pidiera consejo, le diría tres cosas. Primero, que reserve una parte de las casas para los jóvenes del lugar. Segundo, que la buena conexión llegue a todos y no solo a los nuevos. Y tercero, que pida a cambio de la casa algo más valioso que el dinero: unas horas al mes de trabajo para la comunidad. Un pueblo no se llena con maletas; se llena con compromisos. Gracias.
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

        ¿Basta una casa gratuita para devolver la vida a un pueblo? La conferencia sobre San Elías del Monte invita a responder con prudencia. Hace cuatro años, esta localidad ofreció alojamiento sin coste a personas que trabajaban a distancia. De las cuarenta y tres que llegaron, menos de la mitad permanece allí.

        El conferenciante se resiste, sin embargo, a hablar de fracaso. Gracias a quienes se quedaron, la escuela no ha cerrado y el comercio ha creado algún empleo. No obstante, reconoce también los efectos adversos: los alquileres se encarecieron, varios jóvenes se vieron obligados a marcharse y ambos grupos vivieron de espaldas durante meses. La causa, a su entender, es que se seleccionó a los candidatos por sus ingresos y no por su voluntad de integrarse. De ahí que proponga reservar viviendas para que los jóvenes no tengan que irse, extender la conexión a todos los hogares y solicitar unas horas de trabajo comunitario.

        Comparto en lo esencial este diagnóstico. Por más que una iniciativa atraiga a nuevos habitantes, resulta injusta si expulsa a los de siempre. Asimismo, creo que colaborar en tareas comunes crea lazos que ninguna ayuda económica garantiza. Me parece discutible, en cambio, que esa colaboración sea obligatoria: un compromiso impuesto puede despertar rechazo, por lo que convendría que cada cual eligiera cómo participar.

        En definitiva, repoblar no consiste en ocupar casas, sino en construir una convivencia. Si otros municipios aprendieran de esta experiencia, el esfuerzo de San Elías habría valido la pena.
      `,
    }),
    make('w2', {
      title: 'Una reclamación formal',
      prompt: `
        Usted contrató a la empresa Mudanzas Albariza para trasladar sus muebles de Zaragoza a Cádiz y no está conforme con el servicio ni con la respuesta recibida. Escriba una carta formal al departamento de atención al cliente en la que exponga los hechos, rebata los argumentos de la empresa y solicite una solución concreta. Utilice la información que se le proporciona, sin copiarla literalmente.
        Extensión: entre 180 y 220 palabras.
      `,
      cues: `
        Identifíquese e indique el motivo de la carta.
        Relate lo sucedido de forma ordenada.
        Responda al argumento de la empresa apoyándose en el contrato.
        Pida una compensación y fije un plazo.
      `,
      text: `
        SUS NOTAS
        Contrato número 2047. Precio pagado: 1.150 euros.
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
      words: [180, 220],
      points: `
        Uses the layout of a formal letter: greeting, reason for writing, polite close
        Gives the facts in order, with the contract number and the dates
        Answers the company's claim about the deadline (two days after delivery, limit seven)
        Argues that a broken-down lorry is not an exceptional cause that frees the company
        Asks for a precise amount or solution and sets a deadline for the reply
        Uses formal formulas correctly (me dirijo a ustedes, adjunto, ruego que, quedo a la espera)
        Is firm without being rude and stays between 180 and 220 words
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
    }),
  ] },
  speaking: { minutes: 20, prepare: 20, tasks: [
    make('s1', {
      title: 'Presentación: una sala sin cámaras',
      prompt: `
        Lea el texto y prepare una presentación oral de entre tres y cinco minutos. Resuma las ideas principales con sus propias palabras, explique la postura del autor y coméntela. Puede consultar sus notas, pero no leerlas.
      `,
      cues: `
        Tema central y punto de vista del autor
        Argumentos a favor de la medida y objeciones que recoge
        Relación entre las distintas ideas del texto
        Su valoración personal, con algún ejemplo
      `,
      text: `
        PROHIBIDO FOTOGRAFIAR

        El Museo de la Acequia, una institución pequeña de los Andes ecuatorianos, tomó el año pasado una decisión que le ha traído más atención que cualquiera de sus exposiciones: un día a la semana, los visitantes deben dejar el teléfono en la entrada. La directora, Pilar Quishpe, lo explicó con una frase sencilla: «Queríamos saber qué hace la gente con los ojos cuando no tiene las manos ocupadas».

        Los primeros resultados son curiosos. En los días sin cámaras, las visitas duran casi el doble y los grupos conversan más. También hay más quejas. Algunos turistas sienten que se les niega un recuerdo por el que han pagado; otros señalan, con razón, que el teléfono les sirve para ampliar los textos, traducirlos o avisar a quien los espera fuera. El museo ha tenido que prestar lupas, imprimir folletos en tres idiomas y habilitar un teléfono fijo.

        Confieso que al principio la medida me pareció autoritaria. ¿Quién es un museo para decidir cómo debo mirar? Una fotografía puede ser un gesto distraído, pero también una forma de atención: hay quien descubre un cuadro precisamente al encuadrarlo. Además, las imágenes que circulan por las redes son, para un museo sin presupuesto, la única publicidad posible.

        Fui, sin embargo, un miércoles, y dejé el aparato en una caja numerada. Durante diez minutos me sentí incómodo, como si hubiera olvidado algo en casa. Después me encontré discutiendo con una desconocida sobre la expresión de un arriero en un retrato antiguo. No tengo ninguna prueba de aquella tarde. Tampoco he logrado olvidarla.

        No creo que la prohibición deba extenderse a todos los días ni a todos los museos. Pero me gusta que exista un lugar donde, de vez en cuando, alguien nos proponga hacer la prueba. No se trata de estar contra las cámaras, sino de recordar que mirar era ya, antes de ellas, una actividad completa.
      `,
      minutes: 5,
      points: `
        States the subject and the author's position in the first minute
        Explains how the author's opinion changes after the visit
        Includes arguments on both sides (longer visits, but complaints and practical needs)
        Uses own words and does not read or copy long pieces of the text
        Adds a personal evaluation with a reason or an example
        Organises the talk with signposts (en primer lugar, por otra parte, para concluir)
        Keeps a steady rhythm, corrects slips without stopping and uses precise words
      `,
      sample: `
        El texto plantea una pregunta muy actual: si las cámaras nos ayudan a mirar o nos lo impiden. Parte de un caso concreto, el de un pequeño museo ecuatoriano que un día por semana pide a los visitantes que entren sin teléfono.

        En primer lugar, el autor expone los efectos de la medida. La gente se queda más tiempo y habla más, pero también protesta, y no siempre por capricho: hay quien necesita el móvil para leer o traducir. Lo interesante es que el propio museo ha tenido que buscar alternativas.

        Por otra parte, el autor no disimula sus dudas. Al principio la norma le parecía una imposición, y solo cambia de opinión, hasta cierto punto, tras vivir la experiencia. Su conclusión es moderada: no defiende la prohibición general, sino la posibilidad de hacer la prueba.

        Personalmente, coincido con él. En mi último viaje saqué cientos de fotos que no he vuelto a abrir y, en cambio, recuerdo con todo detalle un concierto en el que me quedé sin batería. Eso sí, yo haría excepciones para quien use el teléfono por necesidad. Para concluir, diría que lo que sobra no son las cámaras, sino la prisa.
      `,
    }),
    make('s2', {
      title: 'Conversación sobre el tema',
      prompt: `
        Mantenga una conversación con el entrevistador sobre el tema del texto. Responda de forma desarrollada, matice sus opiniones y reaccione a las objeciones. El entrevistador le hará preguntas como estas:
        1. ¿Le parece que un museo tiene derecho a decidir cómo debemos visitarlo? ¿Dónde pondría usted el límite?
        2. Hay quien sostiene que fotografiar es también una manera de prestar atención. ¿Qué le respondería?
        3. ¿No es contradictorio que un museo que vive de la publicidad en las redes limite las fotos?
        4. ¿En qué otros lugares o situaciones aceptaría usted una norma parecida? ¿En cuáles la rechazaría?
        5. Si dentro de veinte años no quedara ninguna imagen de su vida actual, ¿qué cree que se habría perdido?
      `,
      cues: `
        Dé su opinión y justifíquela con ejemplos.
        Conceda parte de razón antes de discrepar.
        Pida una aclaración o reformule la pregunta si lo necesita.
      `,
      minutes: 5,
      points: `
        Answers each question directly and then develops the answer
        Concedes a point before disagreeing (admito que, hasta cierto punto, si bien)
        Uses at least one hypothetical sentence (si dependiera de mí, de haber sabido)
        Gives concrete examples from experience or imagination
        Reacts to the interviewer's objections and does not simply repeat the same idea
        Expresses degrees of certainty (sin duda, cabe la posibilidad de que, dudo que)
      `,
      sample: `
        Creo que sí tiene derecho, siempre que avise con antelación y no deje a nadie fuera. Si dependiera de mí, el límite estaría en la accesibilidad: una cosa es pedirme que no haga fotos y otra, muy distinta, impedir que alguien amplíe un texto que no alcanza a leer.

        Admito que fotografiar puede ser una forma de atención. Un amigo mío asegura que encuadrar le ha enseñado a ver. Ahora bien, dudo que sea lo habitual. La mayoría disparamos y seguimos andando, y no porque la obra no nos interese, sino porque confiamos en verla después. Y ese después casi nunca llega.

        ¿Contradictorio? Hasta cierto punto. Pero fíjese en que la propia prohibición les ha dado más publicidad que las fotos, de modo que quizá no hayan salido perdiendo.

        En cuanto a otros lugares, la aceptaría de buen grado en un teatro o en una cena familiar. En la calle, en cambio, me parecería inadmisible, por muy buenas que fueran las intenciones.

        ¿Y si no quedara ninguna imagen de mi vida? Se perderían las caras, sin duda; las historias, mientras haya quien las cuente, no.
      `,
    }),
    make('s3', {
      title: 'Ponerse de acuerdo: la vieja estación',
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
