/** B2 practice exam. Original texts; the people, firms, towns and surveys are invented. */
import { make, test, type Exam } from './dsl';
export default {
  level: 'b2',
  reading: { minutes: 55, tasks: [
    test('r1', {
      title: 'La biblioteca sin libros',
      intro: 'Lea el artículo y conteste las preguntas. Elija la opción correcta según el texto.',
      text: `
En Puerto Laurel, una ciudad chilena de sesenta mil habitantes, hay una biblioteca en la que no se encuentra una sola novela. En sus estantes se alinean taladros, máquinas de coser, carpas, proyectores y hasta una fuente de chocolate. Se llama La Prestería y funciona desde hace cuatro años en la antigua bodega de la estación de trenes. Por una cuota anual que equivale al precio de dos entradas de cine, cualquier vecino puede llevarse a casa hasta tres objetos durante una semana.

La idea fue de Ignacia Rivas, una profesora de Física que buscaba, según cuenta, algo mucho más modesto. «Tenía que colgar una repisa y me di cuenta de que iba a comprar un taladro para usarlo diez minutos. Puse un cartel en mi edificio preguntando si alguien me prestaba uno. Aparecieron cinco, todos casi nuevos. Ahí entendí que no nos faltaban cosas, sino una manera de compartirlas». Durante un año, Rivas guardó en su propio garaje lo que los vecinos le iban dejando. Solo cuando su auto dejó de caber, pidió un local a la municipalidad.

Los comienzos no fueron fáciles. Rivas temía que los objetos no volvieran o que volvieran rotos, y por eso exigía una garantía en dinero. El resultado fue que casi nadie se inscribía: quienes más necesitaban el servicio eran justamente los que no podían dejar esa suma. Al cabo de seis meses, la garantía se eliminó. Contra todo pronóstico, el número de pérdidas apenas varió. «La gente cuida lo que es de todos más de lo que solemos creer», dice Tomás Arce, encargado del taller.

Precisamente el taller, que nació para arreglar lo que se estropeaba, se ha convertido en el corazón del proyecto. Los sábados por la mañana, media docena de jubilados enseña a reparar tostadoras, lámparas o bicicletas a quien quiera llevar las suyas. Arce insiste en que ellos no trabajan por encargo: el dueño del aparato tiene que sentarse a la mesa y tomar el destornillador. «Si se lo arregláramos nosotros, volvería el mes siguiente con otra cosa. Además, muchos vienen por el aparato y se quedan por la conversación».

No todos vieron la iniciativa con buenos ojos. Al principio, algunos comerciantes protestaron porque temían vender menos. Berta Solís, dueña de la ferretería del centro, prefirió esperar. Hoy dona herramientas que ya no están en catálogo y asegura que varios clientes le han comprado una máquina después de haberla probado en La Prestería. «Habría sido un error ponerse en contra», comenta.

El futuro, sin embargo, no está asegurado. El local pertenece a la empresa de ferrocarriles, que estudia volver a utilizarlo, y la municipalidad solo garantiza su ayuda hasta fin de año. A Rivas le han propuesto abrir sucursales en otras tres ciudades, pero ha dicho que no. No es que le falte ambición, aclara: prefiere que cada ciudad monte la suya, con sus propios vecinos y sus propias reglas, y se ofrece a contarles todos los errores que ella cometió para que no los repitan. «Una biblioteca como esta no se puede copiar —dice—. Lo que sí se puede copiar son las ganas».
      `,
      items: `
        ¿Qué descubrió Ignacia Rivas gracias al cartel? | Que varios vecinos tenían un taladro que apenas usaban | Que sus vecinos desconfiaban de prestar cosas a otras personas | Que comprar un taladro salía más barato que pedirlo | Five neighbours offered drills that were "todos casi nuevos", so they had hardly been used.
        ¿Por qué salió el proyecto del garaje? | Porque ya no quedaba sitio para tantos objetos | Porque la municipalidad le ofreció un local gratuito | Porque los vecinos pedían un lugar más céntrico | She asked for premises only when "su auto dejó de caber".
        ¿Qué ocurrió al eliminar la garantía en dinero? | Se siguió perdiendo más o menos lo mismo | Desaparecieron bastantes más objetos que durante los primeros meses | Los usuarios empezaron a devolverlo todo a tiempo | The number of losses "apenas varió".
        ¿Qué se exige a quien lleva algo al taller? | Que participe personalmente en la reparación del aparato | Que deje allí el aparato hasta el sábado | Que enseñe a otros lo aprendido | The owner has to sit down and "tomar el destornillador".
        ¿Qué se dice de Berta Solís? | Cree que La Prestería le ha traído ventas | Se arrepiente de haber protestado contra el proyecto al principio | Presta a sus clientes máquinas para que las prueben | She says customers "le han comprado una máquina" after trying it at La Prestería.
        ¿Por qué no quiere Rivas abrir sucursales? | Porque considera que cada lugar debe crear su propio proyecto | Porque la municipalidad dejará de ayudarla a fin de año | Porque teme repetir los errores que cometió al empezar | She prefers "que cada ciudad monte la suya".
      `,
    }),
    test('r2', {
      title: 'Cambiar de profesión a los cuarenta',
      intro: 'Tres personas cuentan cómo cambiaron de profesión. Lea los textos y decida a quién corresponde cada pregunta.',
      text: `
RODRIGO (Puebla, México)
Pasé quince años revisando las cuentas de otros. No odiaba mi trabajo, como suponen todos; simplemente dejé de aprender. Tomé un curso de panadería los fines de semana, sin más intención que hacer un buen pan en casa, y al año ya le vendía a medio vecindario. No renuncié hasta tener ahorros para vivir ocho meses sin ganar un peso. A mi esposa le pareció bien; mi papá, en cambio, tardó un año en venir a la panadería. Gano menos, sí, pero eso lo sabía desde antes de empezar. Lo que nadie me advirtió fue lo de la espalda: me levanto a las tres y cargo costales de harina. Y fíjese lo que son las cosas: lo que salvó el negocio fueron los números. Si no hubiera sido contador, habría cerrado el primer invierno.

LUCÍA (Zaragoza, España)
A mí nadie me pidió opinión: el periódico cerró y nos vimos todos en la calle. Tenía cuarenta y dos años, dos hijos y ningún plan. Estuve meses enviando currículos y, mientras tanto, acompañaba a mi madre, que estaba ingresada en el hospital. Fue allí, viendo trabajar a las enfermeras, donde se me ocurrió. Volver a la universidad con compañeros que podían ser mis hijos me daba una vergüenza tremenda, y al final fue lo mejor: ellos me pasaban los apuntes y yo les corregía la redacción de los trabajos. Eso sí, sin el sueldo de mi marido no habría podido hacerlo. Ahora tengo turnos de noche y me pierdo algún cumpleaños, pero, aunque el periódico volviera a abrir mañana, yo no regresaría.

FABIANA (Montevideo, Uruguay)
Yo era abogada, como mi padre y como mi abuelo, y en casa nunca se habló de otra posibilidad. Cuando dejé el estudio para dedicarme a diseñar jardines, en la mesa se hizo un silencio del que todavía me acuerdo. Me lancé sin un peso guardado y sin clientes, una locura que hoy no repetiría: el primer año tuve que dar clases de Derecho por las noches para pagar el alquiler. De hecho, todavía doy un curso, y no solo por la plata: comprendí que lo que me cansaba no eran las leyes, sino la oficina. Lo que más me sorprendió fue la soledad. Antes me quejaba del ruido de los compañeros; ahora, a las ocho de la mañana, en un jardín vacío, a veces extraño que alguien me pregunte cómo estuvo el fin de semana.
      `,
      items: `
        ¿Quién cambió de profesión porque se quedó sin trabajo? | Lucía | Rodrigo | Fabiana | She had no choice: "el periódico cerró".
        ¿Quién cree que su experiencia anterior fue decisiva para que el negocio nuevo sobreviviera? | Rodrigo | Lucía | Fabiana | Without his past as an accountant he "habría cerrado el primer invierno".
        ¿Quién tiene todavía un trabajo relacionado con su profesión anterior? | Fabiana | Rodrigo | Lucía | She still teaches law: "todavía doy un curso".
        ¿Quién reconoce que fue imprudente al dar el paso? | Fabiana | Lucía | Rodrigo | She calls it "una locura que hoy no repetiría".
        ¿Quién encontró su nueva vocación mientras cuidaba de un familiar? | Lucía | Fabiana | Rodrigo | The idea came "viendo trabajar a las enfermeras" while her mother was in hospital.
        ¿Quién reunió dinero antes de dejar su empleo? | Rodrigo | Fabiana | Lucía | He did not resign until he had "ahorros para vivir ocho meses".
      `,
    }),
    test('r3', {
      title: 'Una vez por semana, sin mapa',
      intro: 'Lea el texto, del que se han extraído seis frases. Decida qué frase de la lista corresponde a cada hueco. Hay dos frases que no debe utilizar.',
      text: `
Hace unos meses, el teléfono se me apagó en el centro de una ciudad que apenas conocía. Iba a cenar a casa de unos amigos y llevaba el plano guardado en aquella pantalla negra. [1] Así que hice algo que no hacía desde la adolescencia: preguntar.

La primera persona a la que paré fue un señor que paseaba a dos perros. No conocía la calle, pero sí un atajo hacia la avenida principal, y me acompañó un buen trecho mientras me explicaba en qué panadería no debía entrar jamás. [2] Ella tampoco estaba segura, de modo que llamó por teléfono a su hermana, que vivía cerca y que me describió el camino con todo detalle, incluido el color de los portales.

Llegué con cuarenta minutos de retraso y con una historia que contar. [3] Todos tenían alguna parecida, y todas, curiosamente, terminaban bien.

Desde entonces me he impuesto una norma: una vez por semana voy a algún sitio nuevo sin consultar el mapa. No es que desprecie la tecnología, que me ha sacado de mil apuros. [4] Cuando sigo la flecha azul, llego antes, pero luego sería incapaz de decir por dónde he pasado.

Los resultados del experimento son desiguales. Un jueves acabé en un polígono industrial del que me costó una hora salir. [5] Allí conocí a un hombre que arregla acordeones y que me tuvo toda la tarde hablando de música, como si nos conociéramos de siempre.

Hay quien me pregunta si todo esto no es una pérdida de tiempo. Lo es, desde luego. [6] Pero también lo son una sobremesa larga o una buena novela, y a nadie se le ocurre pedirnos que las acortemos.
      `,
      list: `
        Lo que me preocupa es todo lo que dejo de ver cuando la uso.
        Al despedirse, me dejó en manos de una vendedora de flores.
        Por eso le pedí al camarero que me dejara cargar el teléfono.
        Otro día, en cambio, di con un patio lleno de instrumentos rotos.
        Lo único que recordaba era el nombre de la calle.
        Si solo contaran los minutos, habría que dejarlo mañana mismo.
        Aquella tarde, sin embargo, no me crucé con nadie.
        En cuanto la conté en la mesa, ya no se habló de otra cosa.
      `,
      items: `
        Hueco 1 | E | With only a street name left, the writer had to ask: "Así que hice algo".
        Hueco 2 | B | "Ella tampoco estaba segura" needs a woman just mentioned, the flower seller.
        Hueco 3 | H | "la conté" refers to "una historia que contar", and "todos" are the people at the table.
        Hueco 4 | A | "la uso" refers to "la tecnología", and the next sentence says what is not seen.
        Hueco 5 | D | "Allí" needs a place, and the man there "arregla acordeones".
        Hueco 6 | F | It follows on from "una pérdida de tiempo" and speaks of minutes.
      `,
    }),
    test('r4', {
      title: 'El cine Aurora',
      intro: 'Lea el texto y complete los huecos con la opción correcta.',
      text: `
Cuando Elvira Quispe heredó el cine Aurora, en un barrio de Arequipa, toda la familia le aconsejó que lo [1] cuanto antes. El edificio, [2] techo dejaba pasar la lluvia, llevaba once años cerrado, y en las butacas dormían los gatos. Elvira era veterinaria y no sabía nada de películas. Sin embargo, la primera vez que entró en la sala sintió [3] su abuelo estuviera todavía en la cabina, y le pidió a su hermano un año de plazo.

Pronto se dio [4] de que reparar el techo costaba mucho más de lo que tenía ahorrado. Entonces propuso un trato a los vecinos: dos años de entradas gratis a cambio [5] una semana de trabajo. Se presentaron cuarenta y tres personas, entre ellas un electricista jubilado que apareció la víspera del estreno, cuando la sala seguía a oscuras. Si él no [6] a tiempo, la inauguración se habría suspendido.

El Aurora proyecta hoy tres películas por semana y ofrece un taller de cine para niños. El negocio no da para lujos, pero al menos cubre [7] y permite pagar dos sueldos. Elvira sigue atendiendo animales por las mañanas y no piensa renunciar a ninguno de sus dos trabajos, [8] sus amigos le repitan que está loca.
      `,
      items: `
        Hueco 1 | vendiera | vendió | venderá | After "le aconsejó que" in the past, the imperfect subjunctive is needed.
        Hueco 2 | cuyo | el cual | del que | "cuyo techo" means the roof of the building and agrees with "techo".
        Hueco 3 | como si | igual que | así como | "estuviera todavía en la cabina" is an unreal comparison, which takes "como si".
        Hueco 4 | cuenta | razón | noticia | The set phrase is "darse cuenta de que".
        Hueco 5 | de | con | por | The set phrase is "a cambio de".
        Hueco 6 | hubiera llegado | haya llegado | habrá llegado | "se habría suspendido" shows an unreal past condition, so "si" takes the pluperfect subjunctive.
        Hueco 7 | gastos | precios | ganancias | "cubrir gastos" means to earn just enough to pay the costs.
        Hueco 8 | por más que | con tal de que | para que | She will not give up either job however often friends "le repitan que está loca".
      `,
    }),
  ] },
  listening: { minutes: 32, tasks: [
    test('l1', {
      title: 'Seis conversaciones cortas',
      intro: 'Escuche seis conversaciones breves y conteste una pregunta sobre cada una. Elija la opción correcta.',
      audio: `
        Voz > Conversación uno.
        Marta > Oye, Julián, ¿al final compraste los boletos para el sábado?
        Julián > Cuando entré a la página ya solo quedaban lugares separados, y lo dejé.
        Marta > Pues para la función del domingo todavía hay juntos. Acabo de verlo.
        Julián > ¿De veras? No digas más, los saco ahorita.
        Voz > Conversación dos.
        Carmen > Iker, el informe está muy trabajado, pero si yo fuera tú, quitaría la mitad de los gráficos.
        Iker > ¿La mitad? Pero si me llevaron dos días.
        Carmen > Ya, y se nota. Pero el director solo va a mirar las conclusiones, y ahora mismo están en la página veinte.
        Iker > Vale, las paso al principio y lo demás lo dejo como anexo.
        Voz > Conversación tres.
        Nora > Disculpá que te moleste a esta hora, Gabriel. ¿Vos tenés agua caliente?
        Gabriel > Desde ayer que no. Pensé que era un problema de mi departamento.
        Nora > Entonces es de todo el edificio. Yo ya había llamado a un técnico para que viniera mañana a mi casa.
        Gabriel > Avisale que no venga. No vas a pagar vos algo que tiene que resolver la administración.
        Voz > Conversación cuatro.
        Paula > ¿Y qué tal la entrevista, Andrés?
        Andrés > Pues me preguntaron por todo menos por lo que había preparado. Y el sueldo es más bajo de lo que decía el anuncio.
        Paula > Uy, entonces no te interesa.
        Andrés > Al contrario. El equipo me encantó y dejan trabajar desde la casa tres días. Ojalá me llamen.
        Voz > Conversación cinco.
        Cliente > Buenas tardes. Quería devolver esta cafetera. La compré el lunes y pierde agua.
        Empleada > ¿Me enseña el tique, por favor? Ah, era la última que teníamos en oferta.
        Cliente > ¿Y eso qué significa, que no me devuelven el dinero?
        Empleada > No, no, el dinero sí. Lo que no puedo es darle una nueva, porque ya no las fabrican.
        Voz > Conversación seis.
        Rosa > Hugo, habíamos quedado en que tú traías el postre.
        Hugo > Y lo traje, pero lo dejé en el taxi.
        Rosa > ¿Otra vez? La semana pasada fue el paraguas.
        Hugo > Tranquila, ya hablé con el chofer. Viene para acá en media hora, siempre que le guardemos un pedazo.
      `,
      items: `
        Conversación 1. ¿Qué va a hacer Julián? | Comprar entradas para el domingo | Reservar dos asientos separados para el sábado | Esperar a que Marta elija el día | For Sunday "todavía hay juntos", and he says he will get them right away.
        Conversación 2. ¿Qué problema ve Carmen en el informe? | Que cuesta encontrar lo importante | Que algunos de los gráficos contienen errores | Que las conclusiones son demasiado breves | The conclusions, the only part the director reads, are "en la página veinte".
        Conversación 3. ¿Qué le aconseja Gabriel a Nora? | Que cancele la visita del técnico | Que reparta el gasto con él | Que revise la instalación de su departamento | He tells her "Avisale que no venga".
        Conversación 4. ¿Qué piensa Andrés del puesto? | Le atrae a pesar del sueldo | No lo aceptaría si se lo ofrecieran | Exige una preparación que él no tiene | The pay is lower, but he says "Ojalá me llamen".
        Conversación 5. ¿Qué le explica la empleada al cliente? | Que no puede cambiarle la cafetera por otra igual | Que los productos en oferta no se devuelven | Que le devolverán el dinero otro día | She can refund him but cannot give him a new one: "ya no las fabrican".
        Conversación 6. ¿Qué se sabe del postre? | Que llegará dentro de un rato | Que Hugo se olvidó de comprarlo | Que el taxista no quiere devolverlo | The driver is coming with it "en media hora".
      `,
    }),
    test('l2', {
      title: 'La casa de la abuela',
      intro: 'Elena y Ramiro, dos hermanos, hablan de una casa familiar. Escuche la conversación y decida quién expresa cada idea: Elena, Ramiro o ninguno de los dos.',
      audio: `
        Elena > Ramiro, ¿pudiste leer el mensaje de la inmobiliaria? Ofrecen bastante por la casa de la abuela.
        Ramiro > Lo leí tres veces, y cada vez me pareció menos dinero.
        Elena > No empieces. El año pasado gastamos más en arreglar el techo que en nuestras propias vacaciones.
        Ramiro > Eso no te lo discuto. Pero una cosa es que la casa salga cara y otra que tengamos que deshacernos de ella.
        Elena > Es que no es solo la plata. ¿Cuántos fines de semana fuiste tú este año? Yo fui once, y casi siempre a limpiar.
        Ramiro > Fui dos, lo admito. Con los niños tan pequeños se me complicó todo. Pero de ahí a venderla hay un mundo.
        Elena > ¿Y entonces qué propones? Porque decir que no es muy fácil.
        Ramiro > Alquilarla. Queda a veinte minutos del lago, y en vacaciones la gente paga lo que sea por un patio con árboles.
        Elena > ¿Y quién va a recibir a los huéspedes, cambiar las sábanas y contestar llamadas a medianoche? Ya me veo corriendo yo, como de costumbre.
        Ramiro > Podríamos pagarle a alguien del pueblo. Doña Inés, la vecina, me comentó que andaba buscando trabajo.
        Elena > Eso no me lo habías contado. Doña Inés tiene llave desde que éramos niños y conoce la casa mejor que nosotros.
        Ramiro > Te lo digo ahora. Además, si la vendemos, lo primero que van a hacer es tumbarla para construir departamentos.
        Elena > Eso no lo sabes. A lo mejor la compra una familia como la nuestra.
        Ramiro > ¿Una familia, a ese precio? Lo dudo mucho.
        Elena > Mira, a mí también me duele. Allí aprendí a nadar, a montar en bicicleta y a decir mentiras. Pero no quiero que terminemos peleados por culpa de unas paredes.
        Ramiro > Yo tampoco. Hagamos una prueba: la alquilamos estas vacaciones y en septiembre sacamos cuentas.
        Elena > Con una condición: que quede por escrito cuánto pone cada uno y quién se ocupa de qué. Y si en septiembre hemos perdido plata, llamamos a la inmobiliaria.
        Ramiro > Trato hecho. Pero la llamas tú, porque yo soy capaz de colgarles.
      `,
      items: `
        Reconoce que ha ido poco a la casa. | Ramiro | Elena | Ninguno | He went twice this year: "Fui dos, lo admito".
        Teme que las tareas del alquiler le toquen siempre a la misma persona. | Elena | Ramiro | Ninguno | Elena says "Ya me veo corriendo yo, como de costumbre".
        Le gustaría vivir algún día en la casa. | Ninguno | Elena | Ramiro | They speak only of selling or "alquilarla"; nobody plans to live there.
        Da por seguro que un comprador derribaría la casa. | Ramiro | Elena | Ninguno | Ramiro says the first thing they will do is "tumbarla para construir departamentos".
        Piensa que la vecina no sería capaz de atender a los huéspedes. | Ninguno | Ramiro | Elena | Ramiro suggests her and Elena says she "conoce la casa mejor que nosotros".
        Exige que se fijen con claridad las obligaciones de cada uno. | Elena | Ninguno | Ramiro | Her condition is "que quede por escrito" who pays and does what.
      `,
    }),
    test('l3', {
      title: 'Inventar juegos',
      intro: 'Escuche la entrevista de radio con una diseñadora de juegos de mesa y elija la opción correcta.',
      audio: `
        Presentador > Hoy nos acompaña Julia Arnal, diseñadora de juegos de mesa. Julia, ¿de verdad se puede vivir de inventar juegos?
        Julia > Solo de inventarlos, difícilmente. Yo los invento, pruebo juegos para varias editoriales y doy talleres en institutos. Si dependiera únicamente de mis derechos de autora, cenaría sopa todos los días.
        Presentador > ¿Y cómo empezaste?
        Julia > Por aburrimiento. Era arquitecta y pasaba muchas horas en el tren, así que dibujaba tableros en el margen de los planos. Un día, el hombre que iba a mi lado me preguntó a qué jugaba. Le expliqué las reglas, echamos una partida y, cuando levantó la cabeza, se había pasado de estación.
        Presentador > Buena señal.
        Julia > Buenísima. Hasta entonces yo creía que aquello era una tontería mía. Ojalá le hubiera pedido el teléfono, porque le debo la carrera.
        Presentador > La gente suele pensar que lo difícil es tener la idea.
        Julia > Qué va. Ideas tengo quince al mes. Lo duro es tirar catorce. Y con la que queda hago unas sesenta pruebas, en las que siempre descubro que lo que a mí me parecía genial a los demás les da igual.
        Presentador > ¿Eso te lo dicen los jugadores?
        Julia > No, lo que dicen me sirve de poco, porque son muy educados. Yo les miro las manos. Cuando alguien coge el móvil mientras espera su turno, ya sé que ahí hay algo que falla.
        Presentador > Tu último juego, Marea baja, no tiene ganador. ¿Querías transmitir algún valor?
        Julia > Me encantaría decirte que sí, porque queda muy bien. La verdad es que no conseguía que la puntuación fuera justa. La quité para una prueba, pensando en ponerla más adelante, y la gente pidió repetir. Así que la dejé fuera.
        Presentador > Muchos padres esperan que los juegos aparten a sus hijos de las pantallas.
        Julia > Y yo les digo que no los usen como una medicina. Si le dices a un chaval que juegue a algo porque es bueno para él, lo has perdido. Que jueguen los padres, que se rían, y ya se acercará él a ver qué pasa.
        Presentador > ¿Y en qué estás trabajando ahora?
        Julia > En un juego para personas mayores que ya no ven bien, con fichas grandes y nada de letra pequeña. Me lo encargó una residencia. Lo curioso es que, en las pruebas, los nietos no querían marcharse.
        Presentador > Gracias, Julia, y mucha suerte.
        Julia > A vosotros. Y si alguien se pasó de estación hace doce años, que me escriba, por favor.
      `,
      items: `
        ¿De qué vive Julia? | De varias actividades relacionadas con los juegos | De los derechos de autora de sus propios juegos | De la arquitectura y de sus talleres en institutos | She invents games, tests others and says "doy talleres en institutos".
        ¿Por qué fue importante el pasajero del tren? | Porque su interés le dio confianza en lo que hacía | Porque le propuso publicar su primer juego | Porque le enseñó las reglas de un juego | He missed his stop playing; until then she thought it was "una tontería mía".
        ¿Qué es lo más difícil para Julia? | Descartar la mayor parte de lo que se le ocurre | Encontrar cada mes una idea realmente nueva | Reunir a gente para hacer tantas pruebas | Out of fifteen ideas, "lo duro es tirar catorce".
        ¿Cómo se da cuenta de que un juego no funciona? | Fijándose en el comportamiento de los jugadores | Preguntando a los jugadores después de cada partida | Contando cuántas personas quieren repetir | She says "Yo les miro las manos" and notices who picks up the phone.
        ¿Por qué no tiene ganador Marea baja? | Porque no logró un sistema de puntos justo | Porque Julia quería enseñar a colaborar | Porque a los jugadores les molestaba perder | She could not get "que la puntuación fuera justa".
        ¿Qué les recomienda Julia a los padres? | Dar ejemplo en lugar de insistir | Explicar a los hijos las ventajas de jugar | Limitar el tiempo que pasan con el móvil | She says "Que jueguen los padres", and the child will come closer.
      `,
    }),
    test('l4', {
      title: 'Cómo desconectar del trabajo',
      intro: 'Seis personas cuentan qué hacen para descansar del trabajo. Escuche y relacione a cada persona con la frase que le corresponde. Hay dos frases que no debe utilizar.',
      audio: `
        Voz > Persona uno.
        Mariela > Yo llegaba a la casa y seguía contestando correos hasta la hora de dormir. Ahora, apenas salgo de la oficina, apago el teléfono del trabajo y lo guardo en una gaveta. Las primeras semanas abría la gaveta a cada rato, no crean. Ya ni me acuerdo de que existe.
        Voz > Persona dos.
        Óscar > Me apunté a un coro. Yo cantaba fatal, y sigo cantando fatal. Pero durante hora y media tienes que ir tan atento a la partitura y a las demás voces que en la cabeza no te queda sitio para los problemas. Salgo de allí como nuevo.
        Voz > Persona tres.
        Teresa > Todo el mundo me hablaba de la meditación y del yoga. Lo intenté, de verdad, y me ponía todavía más nerviosa. Lo mío es planchar. Suena ridículo, ya lo sé, pero pongo la radio, plancho cinco camisas y me quedo tranquila.
        Voz > Persona cuatro.
        Bruno > Yo soy músico y eso de desconectar nunca lo entendí del todo. Si un domingo se me ocurre una melodía, la anoto y listo; no siento que esté trabajando. Mi pareja opina otra cosa, eso sí, y me pide que no lleve la guitarra cuando viajamos.
        Voz > Persona cinco.
        Yolanda > Los jueves salgo a caminar con tres vecinas. Si fuera por mí, la mitad de las veces me quedaría en el sofá, pero ellas tocan el timbre a las siete en punto y no hay excusa que valga. Al final, siempre les agradezco que hayan venido.
        Voz > Persona seis.
        Damián > Antes viajaba lejos, gastaba un dineral y volvía más cansado que al salir. El verano pasado no me alcanzó la plata y me quedé en mi ciudad, recorriendo barrios que no había pisado jamás. Fue mi mejor descanso en años, y este verano pienso repetirlo.
      `,
      list: `
        Cambió de empleo para tener más tiempo libre.
        Por iniciativa propia, muchas veces no lo haría.
        Al principio le costó respetar su propia decisión.
        Lo que recomienda la mayoría no le funcionó.
        Echa de menos las vacaciones que tenía antes.
        Descubrió algo bueno gracias a la falta de dinero.
        No ve una frontera clara entre trabajo y descanso.
        La concentración le hace olvidar las preocupaciones.
      `,
      items: `
        Persona 1: Mariela | C | In the first weeks she "abría la gaveta a cada rato" to look at the phone.
        Persona 2: Óscar | H | He has to be so attentive that "no te queda sitio para los problemas".
        Persona 3: Teresa | D | Meditation and yoga made her "todavía más nerviosa".
        Persona 4: Bruno | G | When he writes down a tune on a Sunday, "no siento que esté trabajando".
        Persona 5: Yolanda | B | Left to herself she says "me quedaría en el sofá", but the neighbours ring the bell.
        Persona 6: Damián | F | He stayed at home because "no me alcanzó la plata", and it was his best rest in years.
      `,
    }),
  ] },
  writing: { minutes: 80, tasks: [
    make('w1', {
      title: 'El nuevo horario de la biblioteca',
      prompt: `
        Usted vive en Villa Carmela, trabaja durante el día y estudia por las noches en la Biblioteca Central. Escuche la noticia de la radio y escriba una carta formal a la directora de Cultura para expresar su opinión sobre la medida.
        Escriba entre 150 y 180 palabras. En la carta debe:
      `,
      cues: `
        presentarse y explicar por qué escribe;
        resumir la medida y los motivos que da la municipalidad;
        reconocer algún aspecto positivo;
        explicar cómo le afecta el cambio;
        proponer una alternativa y pedir una respuesta.
      `,
      audio: `
        Locutora > La Municipalidad de Villa Carmela anunció ayer un cambio en el horario de la Biblioteca Central. A partir del primero de marzo, el edificio cerrará a las seis de la tarde, y no a las diez de la noche, como hasta ahora. Según la directora de Cultura, Patricia Lemos, la medida permitirá ahorrar energía y personal, ya que después de las seis acude menos de la quinta parte de los usuarios. En compensación, la biblioteca abrirá también los sábados por la mañana. Varios grupos de estudiantes y trabajadores han expresado su desacuerdo. La municipalidad recibirá opiniones y propuestas por escrito, dirigidas a la Dirección de Cultura, hasta el quince de febrero.
      `,
      words: [150, 180],
      points: `
        Opened and closed as a formal letter and used "usted" throughout
        Said who you are and why you are writing
        Reported the new closing time, the starting date and at least one reason from the recording
        Accepted one good point before disagreeing (for example with "aunque" or "sin embargo")
        Explained how the change affects you
        Proposed a concrete alternative and asked for a reply
        Used the subjunctive correctly at least twice
      `,
      sample: `
        Villa Carmela, 4 de febrero

        Estimada señora Lemos:

        Me dirijo a usted en relación con el nuevo horario de la Biblioteca Central. Trabajo de ocho a cinco en una farmacia y, desde hace dos años, estudio allí casi todas las noches.

        Según la noticia que escuché en la radio, a partir del primero de marzo el edificio cerrará a las seis, y no a las diez, para ahorrar energía y personal. Comprendo que haya que reducir gastos y me parece acertado que se abra los sábados. Sin embargo, quienes trabajamos durante el día nos quedaríamos sin un lugar tranquilo donde estudiar. Aunque seamos pocos, somos precisamente los que no podemos ir a otra hora.

        Por ello, le propongo que se mantenga abierta una sola sala hasta las nueve, de lunes a jueves. De ese modo se ahorraría sin que nadie quedara excluido.

        Le agradecería que tuviera en cuenta esta propuesta y que me informara de la decisión final.

        Atentamente,
        Julieta Paredes
      `,
    }),
    make('w2', {
      title: 'Cómo nos movemos',
      prompt: `
        Usted colabora con la revista de su ciudad, San Jacinto. Lea los datos de una encuesta municipal sobre transporte y escriba un artículo en el que los comente.
        Escriba entre 150 y 180 palabras. En el artículo debe:
      `,
      cues: `
        poner un título y presentar el tema;
        comparar los datos más importantes de los dos años;
        señalar el cambio que más le llame la atención y sus posibles causas;
        comentar por qué muchas personas no usan la bicicleta;
        dar su opinión y terminar con una conclusión.
      `,
      text: `
        ¿Cómo se desplaza usted normalmente?
        Auto: 46 % hace diez años, 35 % ahora
        Autobús: 30 % hace diez años, 28 % ahora
        A pie: 20 % hace diez años, 20 % ahora
        Bicicleta: 4 % hace diez años, 17 % ahora

        Si no usa la bicicleta, ¿cuál es el motivo principal?
        Miedo al tráfico: 52 %
        Distancia: 27 %
        Clima: 21 %
      `,
      words: [150, 180],
      points: `
        Gave the article a title and an opening that presents the topic
        Compared at least three figures correctly instead of listing them all
        Pointed out the most striking change
        Suggested causes with caution ("es probable que", "quizás", "parece que")
        Used the second set of data about not cycling
        Gave a personal opinion and a clear conclusion
        Linked the paragraphs with varied connectors
      `,
      sample: `
        La bicicleta gana terreno

        En solo diez años, San Jacinto ha cambiado su forma de moverse. Según la última encuesta municipal, el auto sigue siendo el medio más utilizado, pero ha bajado del 46 % al 35 %. El autobús apenas ha perdido dos puntos y una de cada cinco personas continúa yendo a pie.

        El dato más llamativo es, sin duda, el de la bicicleta, que ha pasado del 4 % al 17 %. Es probable que hayan influido el precio de la gasolina y una mayor preocupación por la salud, aunque la encuesta no lo aclara.

        Ahora bien, no conviene celebrar antes de tiempo. Más de la mitad de quienes no pedalean afirma que le da miedo el tráfico, una cifra muy superior a la de los que mencionan la distancia o el clima. Si hubiera carriles seguros en todos los barrios, muchos se animarían.

        En mi opinión, lo que hace falta no es convencer a la gente, sino protegerla. El resto vendrá solo.
      `,
    }),
  ] },
  speaking: { minutes: 20, prepare: 20, tasks: [
    make('s1', {
      title: 'Un centro histórico sin vecinos',
      prompt: `
        El centro histórico de una ciudad se está quedando sin habitantes: los alquileres suben, cierran las tiendas de siempre y hay mucho ruido por la noche. Un grupo de expertos ha presentado las siguientes propuestas.
        Hable durante cuatro minutos. Evalúe al menos cuatro propuestas: explique sus ventajas y sus inconvenientes, diga si podrían causar otros problemas y, para terminar, elija la que le parezca mejor.
      `,
      cues: `
        Limitar el número de apartamentos turísticos en cada edificio.
        Ofrecer alquileres más bajos a las familias jóvenes que se muden al centro.
        Cerrar todos los bares a medianoche.
        Dar ayudas económicas a las tiendas de barrio.
        Prohibir la entrada de autos, excepto los de los residentes.
        Cobrar una pequeña tasa a los visitantes y dedicarla a mejorar el barrio.
      `,
      minutes: 4,
      points: `
        Evaluated at least four of the proposals
        Gave both an advantage and a drawback for most of them
        Used the conditional to imagine the results ("bajaría", "podría")
        Set limits on an idea ("siempre que", "a menos que", "con tal de que")
        Compared proposals with each other instead of treating them as a list
        Closed by choosing one proposal and giving the reason
      `,
      sample: `
        A mi modo de ver, el problema de fondo es la vivienda, así que empezaría por ahí. Limitar los apartamentos turísticos me parece una buena medida, porque habría más pisos para los vecinos. El inconveniente es que algunos propietarios perderían ingresos y quizás alquilarían sin declararlo, de modo que haría falta control.

        La segunda propuesta, la de los alquileres más bajos, también me convence, siempre que alguien explique de dónde saldría el dinero. Se podría combinar con la tasa a los visitantes: si pagaran una cantidad pequeña, no creo que dejaran de venir.

        En cambio, no estoy de acuerdo con cerrar todos los bares a medianoche. Es verdad que se dormiría mejor, pero mucha gente vive de ellos. Yo controlaría el ruido antes que el horario.

        En cuanto a las tiendas, las ayudas son útiles, aunque sin vecinos no hay clientes.

        En resumen, si tuviera que elegir una sola propuesta, me quedaría con la primera, porque sin viviendas las demás no servirían de mucho.
      `,
    }),
    make('s2', {
      title: 'Día de mudanza',
      prompt: `
        Lea la descripción de la escena e imagine la situación. Hable durante tres minutos: describa lo que ocurre, explique qué relación hay entre las personas y cuente qué ha pasado antes y qué pasará después.

        Delante de un edificio antiguo hay un camión de mudanzas con las puertas abiertas. Un sofá verde se ha quedado atascado en la entrada y nadie puede entrar ni salir. Un hombre joven habla por teléfono con cara de enfado. A su lado, una mujer de unos sesenta años, sentada sobre una caja, mira una fotografía y sonríe. Un vecino baja la escalera con una bandeja y cuatro tazas de café.
      `,
      cues: `
        ¿Quiénes son estas personas y qué relación tienen?
        ¿Quién se muda y por qué?
        ¿Con quién habla el hombre joven?
        ¿Qué se ve en la fotografía y por qué sonríe la mujer?
        ¿Cómo se resolverá el problema del sofá?
        ¿Ha vivido usted alguna situación parecida?
      `,
      minutes: 3,
      points: `
        Described the place, the people and the problem in order
        Said how the people are related and how they feel
        Made guesses in several ways ("debe de", "quizás", "a lo mejor", the future)
        Told what happened before with past tenses
        Said how the situation will end
        Used "como si" or an unreal condition at least once
      `,
      sample: `
        En la escena se ve una mudanza que no va nada bien. Hay un sofá enorme atascado en la puerta del edificio y nadie puede pasar. Yo diría que la mujer es la madre del chico y que es ella quien se muda. Debe de haber vivido muchos años en ese edificio, y quizás ahora se va a un piso más pequeño, cerca de su hijo.

        El hijo está enfadado. Estará hablando con la empresa de mudanzas, porque alguien tendría que haber medido el sofá. Ella, en cambio, está tranquila, como si el problema no fuera suyo. A lo mejor ha encontrado una foto del día en que llegó al edificio, cuando aquel mismo sofá tampoco cabía por la puerta. Por eso sonríe.

        El vecino les trae café porque se conocen de toda la vida y le da pena que se marche. Me imagino que al final le quitarán las patas al sofá, lo sacarán entre todos y ella acabará regalándoselo al vecino.

        A mí me pasó algo parecido con un armario: si lo hubiera medido antes, me habría ahorrado una tarde horrible.
      `,
    }),
    make('s3', {
      title: 'Aprender algo nuevo',
      prompt: `
        Lea la pregunta de la encuesta y elija su respuesta. Después compare su opinión con los resultados y coméntelos durante tres minutos.
      `,
      cues: `
        ¿Qué respuesta ha elegido usted y por qué?
        ¿En qué se parecen o se diferencian los resultados y su opinión?
        ¿Qué dato le sorprende más?
        ¿Cree que los resultados serían distintos en su país o entre personas mayores?
      `,
      text: `
        Encuesta a 1200 personas adultas: cuando quiere aprender algo nuevo, ¿qué prefiere?
        Ver vídeos en internet: 41 %
        Asistir a clases en grupo: 24 %
        Leer libros o manuales: 15 %
        Preguntar a personas conocidas: 11 %
        Tomar clases particulares: 9 %
      `,
      minutes: 3,
      points: `
        Said which answer you would choose and why
        Compared your answer with the survey results
        Commented on at least two figures, with expressions such as "casi la mitad" or "solo una minoría"
        Suggested a reason for the most popular answer
        Said how the results might differ in another group or country
        Marked opinions clearly ("me da la impresión de que", "no creo que" + subjunctive)
      `,
      sample: `
        Yo habría elegido las clases en grupo, así que estoy con una de cada cuatro personas, más o menos. A mí me hace falta un horario. Si nadie me espera, lo dejo para el día siguiente, y el día siguiente no llega nunca.

        No me extraña que la opción más elegida sean los vídeos, con un cuarenta y uno por ciento. Son gratis, puedes repetirlos y no pasas vergüenza. Para arreglar un grifo me parecen perfectos. Ahora bien, no creo que sirvan igual para aprender un idioma, porque nadie te corrige.

        Lo que más me sorprende es que solo un once por ciento pregunte a personas conocidas. Me da la impresión de que nos cuesta reconocer que no sabemos algo, y es una lástima, porque casi todo lo que sé de cocina me lo enseñó mi tía.

        En mi país los resultados serían parecidos entre los jóvenes. Entre la gente mayor, en cambio, supongo que ganarían los libros o las clases, aunque cada vez hay más abuelos que ven vídeos.
      `,
    }),
  ] },
} satisfies Exam;
