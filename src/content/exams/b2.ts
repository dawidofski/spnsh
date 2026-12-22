/** B2 practice exam. Original texts; the people, firms, towns and surveys are invented. */
import { make, test, type Exam } from './dsl';
export default {
  level: 'b2',
  reading: { minutes: 70, tasks: [
    test('rr1', {
      title: 'El arroyo que volvió',
      intro: 'Lea el artículo y conteste las preguntas. Elija la opción correcta según el texto.',
      text: `
Durante casi sesenta años, los habitantes de Santa Brígida, una ciudad mexicana de tamaño mediano, estacionaron sus coches encima de un arroyo sin saberlo. El agua seguía allí, dentro de un tubo de cemento, pero solo la recordaban los más viejos. Hoy corre otra vez al aire libre entre árboles jóvenes, y hay quien cambia de ruta para pasar por su orilla camino del trabajo.

Nadie lo había planeado así. Hace diez años, una tormenta inundó el centro, y el municipio encargó un estudio para construir un tubo más ancho. La ingeniera responsable, Leonor Bastida, hizo las cuentas y llegó a una conclusión incómoda: por grande que fuera el tubo, tarde o temprano volvería a quedarse pequeño. En cambio, si se quitaba el asfalto, el propio terreno absorbería buena parte de la lluvia. «Me habían pedido una solución y les llevé otro problema: había que eliminar doscientos lugares de estacionamiento», recuerda.

La noticia cayó como una bomba. Los dueños de los restaurantes recogieron firmas en contra, convencidos de que sin coches no habría clientes. Bastida no intentó convencerlos con cifras. Invitó a los vecinos de más edad a contar en público cómo era el arroyo de su infancia, y fueron aquellas historias, más que los planos, las que cambiaron el ambiente. Aun así, el proyecto se aprobó por un solo voto.

Las obras duraron el doble de lo previsto, pues aparecieron cables y tuberías que no figuraban en ningún mapa. Tampoco el resultado gustó enseguida: el primer año, el arroyo era una línea de barro con cuatro plantas secas, y los periódicos locales se burlaron de él. «Habíamos prometido un parque y parecía un terreno abandonado», admite Bastida. Su error, dice, fue no explicar que un río necesita tiempo.

Cinco años después, las calles del centro no han vuelto a inundarse, aunque la ingeniera advierte que todavía no ha caído una tormenta como la de entonces. En los días de más calor, junto al agua se está mucho mejor que en las avenidas cercanas. ¿Y los restaurantes? Dos cerraron, si bien uno de ellos ya tenía deudas antes de las obras. Los demás han sacado mesas a la orilla, y el hombre que encabezó la recogida de firmas preside ahora la asociación que cuida los árboles.

No todo son buenas noticias. Los alquileres de la zona han subido tanto que varios de los ancianos que contaron sus recuerdos ya no pueden vivir allí. El municipio estudia ahora qué hacer con otro arroyo cubierto, en un barrio más modesto. Bastida ha puesto una condición para participar: que, antes de levantar un solo metro de asfalto, se apruebe una medida que proteja a los inquilinos. «La primera vez solo pensé en el agua —reconoce—. Esta vez quiero pensar también en quienes la van a ver desde su ventana».
      `,
      items: `
        Al hacer el estudio, Leonor Bastida concluyó que… | un tubo más ancho no sería una solución definitiva | la ciudad necesitaba más lugares de estacionamiento | la tormenta había dañado el tubo de cemento | However wide it was, the pipe "volvería a quedarse pequeño".
        Según el texto, la opinión de la gente empezó a cambiar gracias a… | los recuerdos de las personas mayores | las cifras y los planos de la ingeniera | las firmas que recogieron los restaurantes | It was "aquellas historias, más que los planos" that changed the mood.
        Bastida cree que se equivocó al… | no avisar de que el arroyo tardaría en mejorar | asegurar que las obras terminarían muy pronto | no consultar los mapas antes de empezar | Her mistake was "no explicar que un río necesita tiempo".
        En cuanto a las inundaciones, el texto señala que… | falta por ver qué pasaría con una tormenta igual | el arroyo ha resistido ya varias tormentas parecidas | se han repetido en las avenidas cercanas | There has been no flood, but "todavía no ha caído una tormenta como la de entonces".
        De los restaurantes se dice que… | la mayoría ha sacado provecho del cambio | dos tuvieron que cerrar por culpa de las obras | sus dueños siguen protestando contra el arroyo | All but two "han sacado mesas a la orilla", and one of those two was already in debt.
        Para colaborar en el nuevo proyecto, Bastida exige que… | se ayude a los vecinos a quedarse en el barrio | se escuche primero a los ancianos de la zona | se quite menos asfalto que la primera vez | She wants a measure "que proteja a los inquilinos" before the work starts.
      `,
    }),
    test('rr2', {
      title: 'Cambiar de profesión a los cuarenta',
      intro: 'Cuatro personas cuentan cómo cambiaron de profesión. Lea los textos y decida a quién corresponde cada pregunta.',
      text: `
RODRIGO (Puebla, México)
Pasé quince años revisando las cuentas de otros. No odiaba mi trabajo, como suponen todos; simplemente dejé de aprender. Tomé un curso de panadería los fines de semana, sin más intención que hacer un buen pan en casa, y al año ya le vendía a medio vecindario. No renuncié hasta tener ahorros para vivir ocho meses sin ganar un peso. A mi esposa le pareció bien; mi papá, en cambio, tardó un año en venir a la panadería. Gano menos, sí, pero eso lo sabía desde antes de empezar. Lo que nadie me advirtió fue lo de la espalda: me levanto a las tres y cargo costales de harina, y hay días en que apenas puedo moverme. Y fíjese lo que son las cosas: lo que salvó el negocio fueron los números. Si no hubiera sido contador, habría cerrado el primer invierno.

LUCÍA (Zaragoza, España)
A mí nadie me pidió opinión: el periódico cerró y nos vimos todos en la calle. Tenía cuarenta y dos años, dos hijos y ningún plan. Estuve meses enviando currículos y, mientras tanto, acompañaba a mi madre, que estaba ingresada en el hospital. Fue allí, viendo trabajar a las enfermeras, donde se me ocurrió. Volver a la universidad con compañeros que podían ser mis hijos me daba una vergüenza tremenda, y al final fue lo mejor: ellos me pasaban los apuntes y yo les corregía la redacción de los trabajos. Eso sí, sin el sueldo de mi marido no habría podido hacerlo. Ahora tengo turnos de noche y me pierdo algún cumpleaños, pero, aunque el periódico volviera a abrir mañana, yo no regresaría.

FABIANA (Montevideo, Uruguay)
Yo era abogada, como mi padre y como mi abuelo, y en casa nunca se habló de otra posibilidad. Cuando dejé el estudio para dedicarme a diseñar jardines, en la mesa se hizo un silencio del que todavía me acuerdo. Me lancé sin un peso guardado y sin clientes, una locura que hoy no repetiría: el primer año tuve que dar clases de Derecho por las noches para pagar el alquiler. De hecho, todavía doy un curso, y no solo por la plata: comprendí que lo que me cansaba no eran las leyes, sino la oficina. Lo que más me sorprendió fue la soledad. Antes me quejaba del ruido de los compañeros; ahora, a las ocho de la mañana, en un jardín vacío, a veces extraño que alguien me pregunte cómo estuvo el fin de semana.

GERMÁN (Cali, Colombia)
Manejé un taxi durante veintidós años y todavía podría cruzar la ciudad con los ojos cerrados. Lo dejé por consejo del médico: tantas horas sentado me estaban destrozando las rodillas. Una pasajera a la que llevaba todos los martes me comentó que en el colegio de su barrio buscaban a alguien para la biblioteca, y esa misma tarde dejé allí mi hoja de vida. No me pidieron estudios, sino paciencia, y de eso en un taxi se aprende mucho. Mi esposa temía que me aburriera con tanto silencio. ¡Silencio! Se nota que nunca ha visto a treinta niños peleándose por el mismo libro. Gano casi lo mismo que antes y ceno en casa todas las noches. Si de algo me arrepiento, es de no haberme atrevido diez años atrás, cuando mis hijas todavía eran pequeñas.
      `,
      items: `
        ¿Quién tuvo que buscar otra salida porque su empresa desapareció? | Lucía | Fabiana | Germán | Rodrigo | She had no choice: "el periódico cerró".
        ¿Quién se enteró de que había un puesto libre gracias a una clienta? | Germán | Rodrigo | Lucía | Fabiana | The tip came from "una pasajera a la que llevaba todos los martes".
        ¿Quién cree que lo aprendido en su profesión anterior salvó su negocio? | Rodrigo | Lucía | Fabiana | Germán | Without his past as an accountant he "habría cerrado el primer invierno".
        ¿Quién sigue cobrando por un trabajo relacionado con su antigua profesión? | Fabiana | Germán | Rodrigo | Lucía | The former lawyer still teaches law, and "no solo por la plata", so she is paid for it.
        ¿Quién descubrió su nueva vocación mientras cuidaba de un familiar? | Lucía | Fabiana | Germán | Rodrigo | The idea came "viendo trabajar a las enfermeras" while her mother was in hospital.
        ¿Quién se aseguró de tener dinero antes de dejar su empleo? | Rodrigo | Lucía | Fabiana | Germán | He did not resign until he had "ahorros para vivir ocho meses".
        ¿Quién lamenta no haber dado el paso mucho antes? | Germán | Rodrigo | Lucía | Fabiana | His only regret is "no haberme atrevido diez años atrás".
        ¿Quién echa de menos la compañía que tenía en el trabajo? | Fabiana | Germán | Rodrigo | Lucía | Alone in a garden, she misses "que alguien me pregunte" about the weekend.
        ¿A quién le causa molestias físicas su trabajo actual? | Rodrigo | Lucía | Fabiana | Germán | The new job hurts his back: "apenas puedo moverme". Germán's knees suffered in the old one.
        ¿Quién admite que necesitó los ingresos de su pareja para poder cambiar? | Lucía | Fabiana | Germán | Rodrigo | She says that "sin el sueldo de mi marido" it would have been impossible.
      `,
    }),
    test('rr3', {
      title: 'Una vez por semana, sin mapa',
      intro: 'Lea el texto, del que se han extraído seis frases. Decida qué frase de la lista corresponde a cada hueco. Hay dos frases que no debe utilizar.',
      text: `
Hace unos meses, el teléfono se me apagó en el centro de una ciudad que apenas conocía. Iba a cenar a casa de unos amigos y llevaba el plano, el número del portal y hasta sus teléfonos guardados en aquella pantalla negra. [1] Así que, después de dar dos vueltas a la misma plaza, hice algo que no hacía desde la adolescencia: preguntar.

La primera persona a la que paré fue un señor que paseaba a dos perros. No conocía la calle, pero sí un atajo hacia la avenida principal, y me acompañó un buen trecho mientras me explicaba en qué panadería no debía entrar jamás. [2] Ella tampoco estaba segura, de modo que llamó por teléfono a su hermana, que vivía cerca y que me describió el camino con todo detalle, incluido el color de los portales.

Llegué con cuarenta minutos de retraso, con un ramo que no pensaba comprar y con una historia que contar. [3] Todos tenían alguna parecida, y todas, curiosamente, terminaban bien. Uno había acabado en la boda de unos desconocidos; otra, en el coche de quien hoy es su mejor amiga.

Desde entonces me he impuesto una norma: una vez por semana voy a algún sitio nuevo sin consultar el mapa. Miro el recorrido antes de salir, guardo el móvil en el fondo de la mochila y, si me pierdo, pregunto. No es que desprecie la tecnología, que me ha sacado de mil apuros. [4] Cuando sigo la flecha azul, llego antes, pero luego sería incapaz de decir por dónde he pasado. Es como si otra persona hubiera hecho el camino por mí.

Los resultados del experimento son desiguales. Un jueves acabé en un polígono industrial del que me costó una hora salir. [5] Allí conocí a un hombre que arregla acordeones y que me tuvo toda la tarde hablando de música, como si nos conociéramos de siempre. He vuelto varias veces, y ahora soy yo quien explica a otros cómo se llega.

También he aprendido a elegir a quién pregunto. A los que llevan prisa es mejor no molestarlos; los que pasean perros, en cambio, conocen cada esquina. Y he descubierto que casi nadie contesta «no lo sé»: antes que reconocerlo, muchos prefieren enviarte, con toda amabilidad, en la dirección equivocada.

Hay quien me dice que todo esto es una pérdida de tiempo. Lo es, desde luego. [6] Ahora bien, lo mismo podría decirse de una sobremesa larga o de una buena novela, y a nadie se le ocurre pedirnos que las acortemos.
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
        Hueco 1 | E | With only a street name left, the writer has no choice but to do something new: "preguntar".
        Hueco 2 | B | "Ella tampoco estaba segura" needs a woman just mentioned, the flower seller.
        Hueco 3 | H | "la conté" refers to "una historia que contar", and "todos" are the people at the table.
        Hueco 4 | A | "la uso" refers to "la tecnología", and the next sentence says what is not seen.
        Hueco 5 | D | "Allí" needs a place, and the man there "arregla acordeones".
        Hueco 6 | F | It follows on from "una pérdida de tiempo" and speaks of minutes.
      `,
    }),
    test('rr4', {
      title: 'El cine Aurora',
      intro: 'Lea el texto y complete los huecos con la opción correcta.',
      text: `
Cuando Elvira Quispe heredó el cine Aurora, en un barrio de Arequipa, toda la familia le aconsejó que lo [1] cuanto antes. El edificio, [2] techo dejaba pasar la lluvia, llevaba once años cerrado, y en las butacas dormían los gatos. Elvira era veterinaria y no sabía nada de películas. Sin embargo, la primera vez que entró en la sala sintió [3] su abuelo estuviera todavía en la cabina, y le pidió a su hermano un año de plazo.

Pronto se dio cuenta de que reparar el techo costaba mucho más de [4] tenía ahorrado. Ningún banco quiso prestarle dinero, [5] les propuso un trato a los vecinos: dos años de entradas gratis a cambio de una semana de trabajo. Se presentaron cuarenta y tres personas. Unas sabían pintar o arreglar puertas; otras solo podían llevar la comida, pero Elvira no rechazó a [6].

El último en llegar [7] un electricista jubilado que apareció la víspera del estreno, cuando la sala seguía a oscuras. Trabajó toda la noche sin que nadie se lo [8]. Si no [9] a tiempo, la inauguración se habría suspendido. Antes de la primera función, los que habían colaborado escribieron su nombre en la pared del pasillo, y ahí siguen los cuarenta y tres.

El Aurora proyecta hoy tres películas por semana y ofrece un taller en el que los niños ruedan sus propias historias. Al principio, Elvira elegía los títulos que a ella le gustaban, y la sala se quedaba medio vacía. Ahora son los espectadores [10] votan el programa, en una hoja que cuelga junto a la puerta. El negocio no da para lujos, pero al menos cubre gastos y permite pagar dos sueldos.

Elvira sigue atendiendo animales por las mañanas y no piensa renunciar [11] ninguno de sus dos trabajos, [12] sus amigos le repitan que está loca. El año pasado, una cadena de cines quiso comprarle el local. Ella contestó que aceptaría [13] mantuvieran el taller y los precios, que era lo que más le importaba. No volvieron a llamar.

Cuando alguien le pregunta por qué se complicó la vida de esa manera, Elvira suele señalar la última fila. Allí se sienta cada viernes una señora de noventa años que conoció en esa misma sala a quien luego sería su marido. Nunca pregunta qué película ponen. Según ella, eso es lo de menos: le basta con que cada semana [14] a apagarse la luz.
      `,
      items: `
        Hueco 1 | vendiera | vendió | vendería | After "le aconsejó que" in the past, the imperfect subjunctive is needed.
        Hueco 2 | cuyo | el cual | del que | "cuyo techo" means the roof of the building and agrees with "techo".
        Hueco 3 | como si | igual que | así como | "estuviera todavía en la cabina" is an unreal comparison, which takes "como si".
        Hueco 4 | lo que | el que | que | Comparing with a whole clause takes "más de lo que": "tenía ahorrado" is a verb, not a number.
        Hueco 5 | de modo que | puesto que | mientras que | The deal is the result of having no loan, so a connector of result is needed.
        Hueco 6 | nadie | alguien | nada | After "no rechazó a", the negative word is needed: she took everybody.
        Hueco 7 | fue | estuvo | hubo | "un electricista jubilado" says who the last one was, so the verb is "ser".
        Hueco 8 | pidiera | pidió | había pedido | "sin que" always takes the subjunctive, here in the past.
        Hueco 9 | hubiera llegado | haya llegado | habría llegado | "se habría suspendido" shows an unreal past condition, so "si" takes the pluperfect subjunctive.
        Hueco 10 | quienes | cuales | cuyos | "son los espectadores quienes votan" puts the focus on who votes.
        Hueco 11 | a | de | con | The verb is "renunciar a", here before "ninguno de sus dos trabajos".
        Hueco 12 | por más que | con tal de que | para que | She will not give up either job however often friends "le repitan que está loca".
        Hueco 13 | siempre que | a no ser que | ya que | It is her condition for selling: "siempre que" with the subjunctive "mantuvieran".
        Hueco 14 | vuelva | vuelve | volverá | "bastar con que" is always followed by the subjunctive.
      `,
    }),
  ] },
  listening: { minutes: 40, tasks: [
    test('ll1', {
      title: 'Seis conversaciones cortas',
      intro: 'Escuche seis conversaciones breves y conteste una pregunta sobre cada una. Elija la opción correcta.',
      audio: `
        Voz > Conversación uno.
        Marta > Oye, Julián, ¿al final compraste los boletos para el sábado?
        Julián > Cuando entré a la página ya solo quedaban lugares separados, y lo dejé.
        Marta > Pues para la función del domingo todavía hay juntos. Acabo de verlo.
        Julián > ¿De veras? No digas más, los saco ahorita.
        Voz > Conversación dos.
        Carmen > Javier, el informe está muy trabajado, pero si yo fuera tú, quitaría la mitad de los gráficos.
        Javier > ¿La mitad? Pero si me llevaron dos días.
        Carmen > Ya, y se nota. Pero el director solo va a mirar las conclusiones, y ahora mismo están en la página veinte.
        Javier > Vale, las paso al principio y lo demás lo dejo como anexo.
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
        Ernesto > Buenas tardes. Quería devolver esta cafetera. La compré el lunes y pierde agua.
        Silvia > ¿Me enseña el tique, por favor? Ah, era la última que teníamos en oferta.
        Ernesto > ¿Y eso qué significa, que no me devuelven el dinero?
        Silvia > No, no, el dinero sí. Lo que no puedo es darle una nueva, porque ya no las fabrican.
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
    test('ll2', {
      title: 'La casa de la abuela',
      intro: 'Elena y Ramiro, dos hermanos, hablan de una casa familiar. Escuche la conversación y decida quién expresa cada idea: Elena, Ramiro o ninguno de los dos. Ejemplo: la idea 0, «Se ha ocupado este año de limpiar la casa», corresponde a Elena.',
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
    test('ll3', {
      title: 'Inventar juegos',
      intro: 'Escuche la entrevista de radio con una diseñadora de juegos de mesa y elija la opción correcta.',
      audio: `
        Manuel > Hoy nos acompaña Julia Arnal, diseñadora de juegos de mesa. Julia, ¿de verdad se puede vivir de inventar juegos?
        Julia > Solo de inventarlos, difícilmente. Yo los invento, pruebo juegos para varias editoriales y doy talleres en institutos. Si dependiera únicamente de mis derechos de autora, cenaría sopa todos los días.
        Manuel > ¿Y cómo empezaste?
        Julia > Por aburrimiento. Era arquitecta y pasaba muchas horas en el tren, así que dibujaba tableros en el margen de los planos. Un día, el hombre que iba a mi lado me preguntó a qué jugaba. Le expliqué las reglas, echamos una partida y, cuando levantó la cabeza, se había pasado de estación.
        Manuel > Buena señal.
        Julia > Buenísima. Hasta entonces yo creía que aquello era una tontería mía. Ojalá le hubiera pedido el teléfono, porque le debo la carrera.
        Manuel > La gente suele pensar que lo difícil es tener la idea.
        Julia > Qué va. Ideas tengo quince al mes. Lo duro es tirar catorce. Y con la que queda hago unas sesenta pruebas, en las que siempre descubro que lo que a mí me parecía genial a los demás les da igual.
        Manuel > ¿Eso te lo dicen los jugadores?
        Julia > No, lo que dicen me sirve de poco, porque son muy educados. Yo les miro las manos. Cuando alguien coge el móvil mientras espera su turno, ya sé que ahí hay algo que falla.
        Manuel > Tu último juego, Marea baja, no tiene ganador. ¿Querías transmitir algún valor?
        Julia > Me encantaría decirte que sí, porque queda muy bien. La verdad es que no conseguía que la puntuación fuera justa. La quité para una prueba, pensando en ponerla más adelante, y la gente pidió repetir. Así que la dejé fuera.
        Manuel > Muchos padres esperan que los juegos aparten a sus hijos de las pantallas.
        Julia > Y yo les digo que no los usen como una medicina. Si le dices a un chaval que juegue a algo porque es bueno para él, lo has perdido. Que jueguen los padres, que se rían, y ya se acercará él a ver qué pasa.
        Manuel > ¿Y en qué estás trabajando ahora?
        Julia > En un juego para personas mayores que ya no ven bien, con fichas grandes y nada de letra pequeña. Me lo encargó una residencia. Lo curioso es que, en las pruebas, los nietos no querían marcharse, y más de una enfermera se quedó a jugar después de su turno.
        Manuel > Gracias, Julia, y mucha suerte.
        Julia > A vosotros. Y si alguien se pasó de estación hace doce años por mi culpa, que me escriba, por favor.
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
    test('ll4', {
      title: 'Cómo desconectar del trabajo',
      intro: 'Seis personas cuentan qué hacen para descansar del trabajo. Escuche y relacione a cada persona con la frase que le corresponde. Hay tres frases que no debe utilizar. Primero oirá un ejemplo: a la persona 0, Ignacio, le corresponde la frase «Empezó sin confiar en el resultado», que no está en la lista.',
      audio: `
        Voz > Ejemplo. Persona cero.
        Ignacio > Me regalaron un curso de cerámica y fui casi por obligación, seguro de que no iba a servirme de nada. La primera taza me salió torcida, y la segunda, también. Pero, mientras tengo las manos llenas de barro, no pienso en la oficina, y solo por eso ya vale la pena. Ahora media familia desayuna en tazas torcidas.
        Voz > Persona uno.
        Mariela > Yo llegaba a la casa y seguía contestando correos hasta la hora de dormir. Ahora, apenas salgo de la oficina, apago el teléfono del trabajo y lo guardo en una gaveta. Las primeras semanas abría la gaveta a cada rato, no crean. Una noche hasta me levanté de la cama para mirarlo. Hoy ya ni me acuerdo de que existe.
        Voz > Persona dos.
        Óscar > Me apunté a un coro. Yo cantaba fatal, y sigo cantando fatal. Pero durante hora y media tienes que ir tan atento a la partitura, a las demás voces y a las manos del director que en la cabeza no te queda sitio para los problemas. Salgo de allí como nuevo, aunque sean las diez de la noche.
        Voz > Persona tres.
        Teresa > Todo el mundo me hablaba de la meditación y del yoga: mi médico, mi hermana, las revistas. Lo intenté tres meses, de verdad, y me ponía todavía más nerviosa. Lo mío es planchar. Suena ridículo, ya lo sé, pero pongo la radio, plancho cinco camisas y me quedo tranquila. Y encima voy bien vestida.
        Voz > Persona cuatro.
        Bruno > Yo soy músico y eso de desconectar nunca lo entendí del todo. Si un domingo se me ocurre una melodía, la anoto y listo; no siento que esté trabajando. Y hay martes en los que me paso la tarde en el parque. Mi pareja opina otra cosa, eso sí, y me pide que no lleve la guitarra cuando viajamos.
        Voz > Persona cinco.
        Yolanda > Los jueves salgo a caminar con tres vecinas. Si fuera por mí, la mitad de las veces me quedaría en el sofá, pero ellas tocan el timbre a las siete en punto, llueva o haga frío, y no hay excusa que valga. Una vez les abrí en pijama y me esperaron en la puerta. Al final, siempre les agradezco que hayan venido.
        Voz > Persona seis.
        Damián > Antes viajaba lejos, gastaba un dineral y volvía más cansado que al salir. El verano pasado no me alcanzó la plata y me quedé en mi ciudad, recorriendo barrios que no había pisado jamás. Desayunaba en un sitio distinto cada mañana y dormía en mi cama. Fue mi mejor descanso en años, y este verano pienso repetirlo.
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
        Convenció a otras personas para que hicieran lo mismo.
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
    test('ll5', {
      title: 'El arte de quejarse',
      intro: 'Escuche la charla de una mujer que trabajó muchos años atendiendo reclamos y elija la opción correcta.',
      audio: `
        Gloria > Buenas tardes y gracias por venir. Me llamo Gloria Méndez y durante doce años atendí reclamos por teléfono en una compañía de autobuses. Podría hablarles de gritos y de insultos, que los hubo, pero prefiero contarles por qué algunas personas conseguían lo que pedían y otras, con la misma razón, no conseguían nada.
        Gloria > Lo primero que descubrí es que casi nadie sabe lo que quiere. La gente llamaba, me contaba con todo detalle lo que había pasado y, cuando yo preguntaba qué le gustaría que hiciéramos, se hacía un silencio. No lo habían pensado. Querían que alguien les diera la razón, y eso es muy humano, pero no es una petición. Antes de marcar el número, escriban en un papel una sola frase que empiece por «quiero que».
        Gloria > Lo segundo tiene que ver con el tono. Yo podía ofrecer un boleto gratis sin consultar a mis jefes, y les confieso que no siempre lo ofrecía. Al que me trataba mal le aplicaba el reglamento, ni más ni menos. Al que me decía: «Ya sé que usted no tiene la culpa», le buscaba una solución hasta debajo de las piedras. ¿Es injusto? Seguramente. Pero al otro lado del teléfono siempre hay una persona, y a veces esa persona puede hacer más de lo que dice.
        Gloria > Ahora bien, no confundan la amabilidad con la resignación. Recuerdo a don Aurelio, un señor que había perdido una maleta. Llamó todos los lunes a las nueve, durante dos meses. Nunca levantó la voz. Me preguntaba por mis hijos y después decía: «Señorita, ¿qué sabemos de mi maleta?». Y la maleta apareció, porque acabamos buscándola entre todos con tal de no tener que decirle otra vez que no.
        Gloria > También cometí errores, claro. El peor fue prometer cosas que no dependían de mí. Lo hacía para que la gente colgara contenta, y al mes siguiente llamaban otra vez, el doble de enojados y con toda la razón. Un no claro molesta un día; una promesa falsa molesta un año.
        Gloria > Hace poco me jubilé, y miren qué casualidad: la primera semana, mi compañía de teléfono me cobró dos veces la misma factura. Llamé muy segura de mí misma, con mi frase preparada. ¿Y saben qué? A los cinco minutos estaba gritando como cualquiera. Respiré, colgué y volví a llamar al día siguiente. Así que no les traigo una receta mágica. Solo les digo que, si algún día se les escapa un grito, siempre se puede empezar de nuevo. Muchas gracias.
      `,
      items: `
        Según Gloria, muchas de las personas que llamaban… | no tenían claro qué solución esperaban | no explicaban bien lo que había ocurrido | no tenían motivos para protestar | When she asked what they wanted, there was silence: "No lo habían pensado".
        Cuando alguien le hablaba de mala manera, Gloria… | se limitaba a cumplir las normas | consultaba el caso con sus jefes | terminaba la llamada cuanto antes | She "le aplicaba el reglamento, ni más ni menos".
        Con la historia de don Aurelio, Gloria quiere mostrar que… | conviene insistir sin perder la educación | hay que reclamar en cuanto surge el problema | es mejor hablar con todos los empleados | He called every Monday for two months and "nunca levantó la voz".
        ¿De qué se arrepiente Gloria? | De haber dado falsas esperanzas | De haber dicho que no demasiadas veces | De haber regalado boletos sin permiso | Her worst mistake was "prometer cosas que no dependían de mí".
        ¿Qué le ocurrió a Gloria cuando tuvo que reclamar ella? | Perdió la paciencia a pesar de su experiencia | No le devolvieron el dinero de la factura | Se le olvidó la frase que había preparado | She had her sentence ready, but soon she "estaba gritando como cualquiera".
        El objetivo principal de la charla es… | explicar cómo reclamar con más éxito | criticar el trato que dan las empresas | animar a la gente a quejarse más a menudo | From the start she wants to tell "por qué algunas personas conseguían lo que pedían".
      `,
    }),
  ] },
  writing: { minutes: 80, tasks: [
    make('ww1', {
      title: 'El mercado se muda',
      prompt: `
        Usted vive en el centro de Villa Carmela y compra todos los jueves en el mercado de la plaza Mayor. Escuche la noticia de la radio, tome notas y escriba una carta formal a la directora de Comercio para expresar su opinión sobre la medida.
        Escriba entre 150 y 180 palabras. En la carta debe:
      `,
      cues: `
        presentarse y decir desde cuándo compra en el mercado;
        explicar el motivo de su carta;
        resumir la medida y las razones que da la municipalidad;
        reconocer algún aspecto positivo;
        explicar a quién perjudica el cambio;
        proponer una alternativa y pedir una respuesta.
      `,
      audio: `
        Beatriz > Buenos días. El mercado de los jueves, que se celebra en la plaza Mayor de Villa Carmela desde hace más de setenta años, cambiará de lugar. Según anunció ayer la municipalidad, a partir del primero de abril los puestos se instalarán en un recinto cubierto situado junto a la terminal de autobuses, a tres kilómetros del centro.
        Beatriz > La directora de Comercio, Patricia Lemos, explicó que la decisión responde a tres motivos: la suciedad que queda en la plaza, los problemas de tráfico y las quejas de algunos vecinos por el ruido de la madrugada. Además, aseguró que en el nuevo recinto los vendedores podrán trabajar aunque llueva y que los compradores dispondrán de estacionamiento gratuito.
        Beatriz > La noticia ha provocado reacciones muy distintas. De los ciento veinte vendedores, cerca de la mitad ve con buenos ojos el traslado, mientras que el resto teme perder a su clientela más fiel: las personas mayores que viven en el centro y van al mercado a pie. También protestan los cafés de la plaza, que los jueves ingresan el doble que cualquier otro día. Por el momento, no está previsto ningún autobús directo entre el centro y el nuevo recinto.
        Beatriz > La municipalidad ha abierto un plazo para recibir opiniones y propuestas. Quienes deseen participar pueden escribir a la Dirección de Comercio hasta el quince de marzo.
      `,
      words: [150, 180],
      points: `
        Opened and closed as a formal letter and used "usted" throughout
        Said who you are, since when you have used the market and why you are writing
        Reported the new place and at least two reasons from the recording, in your own words
        Accepted one good point before disagreeing (for example with "aunque" or "sin embargo")
        Explained who loses with the change and why
        Proposed a concrete alternative and asked for a reply
        Used the subjunctive correctly at least twice
      `,
      sample: `
        Villa Carmela, 3 de marzo

        Estimada señora Lemos:

        Me llamo Julieta Paredes, vivo en el centro y desde hace veinte años compro todos los jueves en el mercado de la plaza Mayor. Me dirijo a usted para expresarle mi preocupación por el traslado.

        Según escuché en la radio, los puestos se instalarán junto a la terminal a causa de la suciedad, el tráfico y el ruido. Comprendo que algunos vecinos estén cansados y reconozco que un recinto cubierto sería más cómodo. Sin embargo, muchas personas mayores van al mercado a pie, y no todas podrían recorrer tres kilómetros sin un autobús directo. También saldrían perdiendo los cafés de la plaza.

        Por ello, le propongo que el mercado siga en el centro, siempre que los vendedores dejen limpia la plaza y empiecen a montar los puestos más tarde. Si finalmente se trasladara, haría falta un autobús gratuito los jueves.

        Le agradecería que tuviera en cuenta esta propuesta y me informara de la decisión definitiva.

        A la espera de su respuesta, la saluda atentamente,
        Julieta Paredes
      `,
    }),
    make('ww2', {
      title: 'Un texto para publicar',
      prompt: `
        Usted colabora con la revista de su ciudad, San Jacinto. Lea los datos de una encuesta municipal sobre transporte y escriba un artículo en el que los comente.
        Escriba entre 150 y 180 palabras. En el artículo debe:
      `,
      cues: `
        poner un título y presentar el tema;
        comparar de forma general los datos de los dos años;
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
        Gave the text an inviting title and an opening that presents the topic
        Used at least three facts from the data or the news item, in your own words
        Pointed out what is most striking or most worrying
        Suggested causes or solutions with caution ("es probable que", "quizás", "parece que")
        Covered every point on the list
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
      other: {
        prompt: `
          Usted tiene un blog sobre la vida en la ciudad. Lea la noticia y escriba una entrada para su blog en la que comente el tema.
          Escriba entre 150 y 180 palabras. En el texto debe:
        `,
        cues: `
          poner un título y explicar por qué le parece importante el tema;
          comentar los problemas que causa no conocer a los vecinos;
          contar una experiencia propia o cercana;
          dar algunos consejos o alternativas;
          dar su opinión y terminar con una conclusión.
        `,
        text: `
          Vecinos desconocidos

          ¿Sabría usted decir cómo se llama la persona que vive al otro lado de la pared? En Monteclaro, seis de cada diez habitantes de edificios de más de cinco pisos reconocen que no. Así lo indica un estudio de la asociación Puerta Abierta, que ha entrevistado a novecientas personas.

          Las razones son variadas: horarios que no coinciden, mudanzas cada vez más frecuentes y, sobre todo, miedo a molestar. «Muchos creen que a los demás no les interesa conocerlos, y los demás piensan exactamente lo mismo», explica Norma Ferreyra, coordinadora del estudio.

          Las consecuencias no son solo sentimentales. Según la encuesta, quienes no tienen trato con sus vecinos se sienten más solos, piden menos ayuda cuando se enferman y tardan más en resolver los problemas del edificio, desde una fuga de agua hasta el ruido de una fiesta.

          Para cambiar las cosas, la asociación propone gestos pequeños: presentarse al llegar a un edificio nuevo, colgar en la entrada una lista con los teléfonos de quienes quieran compartirlos u organizar una merienda al año. En los doce edificios que ya lo han probado, las quejas han bajado casi a la mitad. «Nadie está obligado a hacerse amigo de sus vecinos —aclara Ferreyra—. Basta con que dejen de ser desconocidos».
        `,
        sample: `
          El desconocido del tercero

          ¿Cuánto hace que no hablan con sus vecinos de algo que no sea el tiempo? Según un estudio reciente, seis de cada diez personas que viven en edificios altos de Monteclaro ni siquiera saben cómo se llama quien duerme al otro lado de la pared.

          A mí me parece preocupante. Quien no conoce a nadie se siente más solo y, además, no sabe a quién acudir cuando surge un problema. Lo comprobé el invierno pasado, cuando me dejé las llaves dentro y pasé tres horas sentada en la escalera. Si hubiera conocido a mi vecina, me habría invitado a esperar en su casa.

          ¿Qué se puede hacer? Probablemente no haga falta organizar grandes fiestas. Yo empezaría por presentarme y por ofrecer ayuda a quien acaba de mudarse. También es útil una lista de teléfonos en la entrada: donde lo han probado, las quejas han bajado casi a la mitad.

          En resumen, no se trata de que todos seamos amigos, sino de que nadie sea un extraño.
        `,
      },
    }),
  ] },
  speaking: { minutes: 20, prepare: 20, tasks: [
    make('ss1', {
      title: 'Un centro histórico sin vecinos',
      prompt: `
        El centro histórico de una ciudad se está quedando sin habitantes: los alquileres suben, cierran las tiendas de siempre y hay mucho ruido por la noche. Un grupo de expertos se ha reunido para buscar soluciones y ha presentado las siguientes propuestas.
        Hable durante tres o cuatro minutos. Evalúe al menos cuatro propuestas: explique sus ventajas y sus inconvenientes, diga si son suficientes o si podrían causar otros problemas y, para terminar, elija la que le parezca mejor. Después, el examinador le hará algunas preguntas.
      `,
      cues: `
        Yo limitaría el número de apartamentos turísticos: solo permitiría uno en cada edificio.
        Habría que ofrecer alquileres más bajos a las familias jóvenes que se comprometieran a vivir en el centro al menos cinco años.
        Para que los vecinos pudieran dormir, bastaría con cerrar todos los bares a medianoche.
        Lo más urgente es dar ayudas económicas a las tiendas de barrio que lleven más de veinte años abiertas.
        Prohibiría la entrada de autos, excepto los de los residentes, y convertiría los estacionamientos en plazas con árboles.
        Cobraría una pequeña tasa a los visitantes y dedicaría ese dinero a arreglar los edificios antiguos.
      `,
      minutes: 4,
      points: `
        Evaluated at least four of the proposals
        Gave both an advantage and a drawback for most of them
        Used the conditional to imagine the results ("bajaría", "podría")
        Set limits on an idea ("siempre que", "a menos que", "con tal de que")
        Compared proposals with each other instead of treating them as a list
        Closed by choosing one proposal and giving the reason
        Answered the examiner's questions with a reason or an example each time
      `,
      sample: `
        A mi modo de ver, el problema de fondo es la vivienda, así que empezaría por ahí. Limitar los apartamentos turísticos me parece una buena medida, porque habría más viviendas para los vecinos. El inconveniente es que algunos propietarios perderían ingresos y quizás alquilarían sin declararlo, de modo que haría falta control.

        La segunda propuesta, la de los alquileres más bajos, también me convence, siempre que alguien explique de dónde saldría el dinero. Se podría combinar con la tasa a los visitantes: si pagaran una cantidad pequeña, no creo que dejaran de venir.

        En cambio, no estoy de acuerdo con cerrar todos los bares a medianoche. Es verdad que se dormiría mejor, pero mucha gente vive de ellos. Yo controlaría el ruido antes que el horario.

        En cuanto a las tiendas, las ayudas son útiles, aunque sin vecinos no hay clientes.

        En resumen, si tuviera que elegir una sola propuesta, me quedaría con la primera, porque sin viviendas las demás no servirían de mucho.

        ¿Si yo me mudaría a un centro así? Sí, siempre que la casa tuviera buenas ventanas. De joven viví encima de un bar y los fines de semana no pegaba ojo.
      `,
      follow: `
        De todas las propuestas, ¿cuál le parece la menos útil? ¿Por qué?
        ¿Qué otra medida añadiría usted a la lista?
        ¿Quién debería pagar todo esto: los vecinos, los visitantes o la ciudad?
        ¿Ocurre algo parecido en su ciudad o en su país? Cuénteme un ejemplo.
        Si le ofrecieran una casa en un centro como ese, ¿se mudaría? ¿Por qué?
      `,
    }),
    make('ss2', {
      title: 'Día de mudanza',
      prompt: `
        Lea la descripción de esta fotografía e imagine la situación. Hable durante dos o tres minutos: describa lo que ocurre, explique qué relación hay entre las personas y cuente qué ha pasado antes y qué pasará después. No hay una respuesta correcta. Después, el examinador le preguntará por su propia experiencia.

        En la fotografía se ve la entrada de un edificio antiguo y, delante, un camión de mudanzas con las puertas abiertas. Un sofá verde se ha quedado atascado en la puerta y nadie puede entrar ni salir. A la izquierda, un hombre joven habla por teléfono con cara de enfado. A su lado, una mujer de unos sesenta años, sentada sobre una caja, mira una foto antigua y sonríe. Al fondo, un vecino baja la escalera con una bandeja y cuatro tazas de café.
      `,
      cues: `
        ¿Quiénes son estas personas y qué relación tienen?
        ¿Quién se muda y por qué?
        ¿Con quién habla el hombre joven?
        ¿Cómo se siente cada uno?
        ¿Qué se ve en la foto que mira la mujer y por qué sonríe?
        ¿Para quién es la cuarta taza de café?
        ¿Cómo se resolverá el problema del sofá?
      `,
      minutes: 3,
      points: `
        Described the place, the people and the problem in order
        Said how the people are related and how they feel
        Made guesses in several ways ("debe de", "quizás", "a lo mejor", the future)
        Told what happened before with past tenses
        Said how the situation will end
        Used "como si" or an unreal condition at least once
        Told the examiner something from your own experience, with details
      `,
      sample: `
        En la foto se ve una mudanza que no va nada bien. Hay un sofá enorme atascado en la puerta del edificio y nadie puede pasar. Yo diría que la mujer es la madre del chico y que es ella quien se muda. Debe de haber vivido muchos años en ese edificio, y quizás ahora se va a un piso más pequeño, cerca de su hijo.

        El hijo está enfadado. Estará hablando con la empresa de mudanzas, porque alguien tendría que haber medido el sofá. Ella, en cambio, está tranquila, como si el problema no fuera suyo. A lo mejor ha encontrado una foto del día en que llegó al edificio, cuando aquel mismo sofá tampoco cabía por la puerta. Por eso sonríe.

        El vecino les trae café porque se conocen de toda la vida. La cuarta taza será para el conductor del camión. Me imagino que al final le quitarán las patas al sofá, lo sacarán entre todos y ella acabará regalándoselo al vecino.

        Yo también me he mudado, dos veces. La última vez llovía muchísimo, se mojaron las cajas de los libros y pasé una semana secando novelas en el balcón.
      `,
      follow: `
        ¿Se ha mudado usted alguna vez? ¿Cómo fue ese día?
        Si tuviera que dejar su casa mañana, ¿qué sería lo que más le costaría abandonar?
        ¿Le resulta fácil deshacerse de las cosas que ya no usa? ¿Por qué?
        ¿Cree que es mejor contratar una empresa de mudanzas o pedir ayuda a los amigos?
        ¿Qué relación tiene con sus vecinos? ¿Le gustaría que fuera distinta?
      `,
    }),
    make('ss3', {
      title: 'Aprender algo nuevo',
      prompt: `
        Esta tarea se hace sin preparación. Primero lea las dos preguntas de la encuesta, elija una respuesta para cada una y explique por qué la ha elegido. Después mire los resultados y compárelos con sus respuestas. Hable durante tres o cuatro minutos en total.
      `,
      cues: `
        ¿Qué respuestas ha elegido usted y por qué?
        ¿En qué coinciden los resultados con su opinión y en qué no?
        ¿Qué dato le sorprende más? ¿Cómo lo explicaría?
        ¿Cree que los resultados serían distintos en su país o entre personas mayores?
      `,
      text: `
        Pregunta 1. Cuando quiere aprender algo nuevo, ¿qué prefiere?
        Asistir a clases en grupo
        Leer libros o manuales
        Preguntar a personas conocidas
        Tomar clases particulares
        Ver vídeos en internet

        Pregunta 2. ¿Cuál es el motivo principal por el que abandona lo que ha empezado a aprender?
        El precio
        La falta de tiempo
        La pérdida de interés
        No notar que mejora
        No tener con quién practicar
      `,
      reveal: `
        Resultados de la encuesta a 1200 personas adultas

        Pregunta 1. Cuando quiere aprender algo nuevo, ¿qué prefiere?
        Ver vídeos en internet: 41 %
        Asistir a clases en grupo: 24 %
        Leer libros o manuales: 15 %
        Preguntar a personas conocidas: 11 %
        Tomar clases particulares: 9 %

        Pregunta 2. ¿Cuál es el motivo principal por el que abandona lo que ha empezado a aprender?
        La falta de tiempo: 38 %
        No notar que mejora: 27 %
        La pérdida de interés: 18 %
        El precio: 12 %
        No tener con quién practicar: 5 %
      `,
      minutes: 4,
      points: `
        Answered both questions and gave a reason before looking at the results
        Compared your two answers with the results of the survey
        Commented on at least two figures, with expressions such as "casi la mitad" or "solo una minoría"
        Suggested a reason for the figure that surprised you
        Said how the results might differ in another group or country
        Marked opinions clearly ("me da la impresión de que", "no creo que" + subjunctive)
      `,
      sample: `
        En la primera pregunta he elegido las clases en grupo, porque a mí me hace falta un horario. Si nadie me espera, lo dejo para el día siguiente. Y en la segunda, no notar que mejoro: así abandoné la guitarra.

        Veo que en la primera estoy con una minoría: solo una de cada cuatro personas prefiere las clases. No me extraña que ganen los vídeos, con un cuarenta y uno por ciento. Son gratis y puedes repetirlos. Ahora bien, no creo que sirvan igual para aprender un idioma, porque nadie te corrige.

        En la segunda, la respuesta más elegida es la falta de tiempo, con más de un tercio. Me da la impresión de que a veces es una excusa, porque para lo que nos gusta siempre encontramos un rato. Lo que más me sorprende es que solo un cinco por ciento hable de la falta de compañía. Yo habría dicho que era mucho más.

        En mi país los resultados serían parecidos entre los jóvenes. Entre la gente mayor, en cambio, supongo que ganarían los libros o las clases.
      `,
    }),
  ] },
} satisfies Exam;
