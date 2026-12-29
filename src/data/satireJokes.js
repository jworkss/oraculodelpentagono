/**
 * Banco de sátira astrológica-geopolítica para enriquecer "Tu Signo Bélico"
 * con humor ácido estilo revista de horóscopos cruzado con historia militar de EE. UU.
 */

const LOVE_JOKES = [
  'Dices que le vas a dar "espacio" a tu pareja, pero le instalas cuatro bases militares alrededor y un portaaviones en la esquina por su propia seguridad.',
  'En tus relaciones aplicas la doctrina del Pentágono: entras prometiendo quedarte dos semanas para poner orden y te quedas veinte años sin saber cómo salir.',
  'Cuando alguien te deja en visto no lo superas: financias una facción opositora en su grupo de amigos para desestabilizar su nueva relación.',
  'Tu lenguaje del amor es mandar mensajes intensos a las tres de la mañana y, si sale mal, declarar en rueda de prensa que fue un "daño colateral desafortunado".',
  'Revisas el celular ajeno invocando razones de Seguridad Nacional y juras que tenías informes de inteligencia sobre armas de destrucción masiva en sus archivados.',
  'Nunca cortas del todo con tus ex: les aplicas sanciones económicas, bloqueas sus historias y mantienes patrullas diarias sobre su zona de exclusión aérea.',
  'En el amor eres estrictamente bipartidista: no importa quién gobierne tu corazón este semestre, el presupuesto para el drama aumenta todos los años.',
  'Si te invitan a una primera cita, mandas dos drones de reconocimiento media hora antes para evaluar el terreno y asegurar la salida de emergencia.',
  'Llamas "misión de mantenimiento de la paz" a meterte a opinar en peleas de parejas amigas que nadie te pidió resolver.',
  'Prometes transparencia emocional total, pero tachas con marcador negro el 80 % de tu pasado y lo clasificas por cincuenta años.',
  'Cuando te equivocas de fecha de aniversario, culpas a un mapa desactualizado de la CIA y aseguras que la intención era defender la democracia.',
  'Te cuesta soltar: incluso cinco años después de terminada una historia, vuelves con una "Operación Relámpago" para ver si todo sigue igual.',
];

const MONEY_WORK_JOKES = [
  'Manejas tus ahorros como el presupuesto del Pentágono: nunca cierran las cuentas, desaparecen sumas inexplicables y nadie se atreve a hacerte una auditoría.',
  'Si borras sin querer el Excel compartido del trabajo, señala una pantalla con puntero láser y llámalo "reestructuración quirúrgica de datos".',
  'Cuando llegas al día 20 del mes sin un peso, tu instinto astral es asomarte por la ventana a ver si algún vecino descubrió petróleo en su maceta.',
  'En los trabajos en grupo defiendes la democracia participativa, pero te reservas el derecho a veto permanente en la ONU si votan algo que no te conviene.',
  'Tienes alma de contratista de defensa: cobras honorarios millonarios por reconstruir exactamente el mismo problema que tú mismo rompiste la semana pasada.',
  'No estás procrastinando tus tareas pendientes: estás ejecutando un "repliegue táctico escalonado con transferencia de responsabilidades".',
  'Tu tarjeta de crédito opera en modo encubierto desde hace tres temporadas sin pasar jamás por la aprobación del Congreso familiar.',
  'Si un proyecto sale el triple de caro de lo planeado, pides una partida extraordinaria de emergencia y le pones un nombre épico en inglés.',
  'Eres experto en tercerizar tareas difíciles: convences a otros dos compañeros de que discutan con el jefe mientras tú solo les pasas logística.',
  'Cuando llegas tarde a la oficina, nunca pides disculpas: anuncias que estabas realizando maniobras disuasorias en aguas internacionales.',
];

const CONGRESS_ASCENDANT_JOKES = [
  'Con Ascendente en el Congreso de EE. UU., posees el don místico de lograr que dos bandos que se odian voten juntos en cinco minutos... siempre que sea para armar lío lejos de casa.',
  'Tu Ascendente en el Capitolio te otorga blindaje burocrático: antes de mandarte cualquier macana histórica, haces que 400 personas firmen el acta para repartir la culpa.',
  'Naciste bajo consenso bipartidista: no tomas una decisión impulsiva a solas si puedes armar primero un comité, tres discursos patrióticos y un presupuesto sin techo.',
  'Tu Ascendente legislativo sabe que las mejores locuras se hacen con sello oficial: todo suena mucho más razonable cuando lleva número de resolución del Senado.',
];

const PRESIDENT_ASCENDANT_JOKES = [
  'Con Ascendente Presidencial (sin permiso del Congreso), tu filosofía astral es que resulta mucho más rápido pedir perdón en un documental veinte años después que pedir permiso hoy.',
  'Tu Ascendente en Orden Ejecutiva detesta los trámites largos: tú primero lanzas la operación el viernes a la noche y recién el martes mandas un correo informativo.',
  'Gobiernas tu vida por decreto directo desde el Despacho Oval: si preguntas y te pueden llegar a votar en contra, directamente lo llamas "acción policial" y sigues de largo.',
  'Tu Ascendente unilateral estira permisos viejos como chicle: si te dieron permiso para salir una noche en 2001, lo sigues usando como excusa legal veinte años después.',
];

const COMPATIBILITIES = [
  'Alta con accionistas de Lockheed Martin · Nula con la Corte Internacional de Justicia',
  'Excelente con canales de noticias 24 hs · Pésima con inspectores de la ONU',
  'Ideal con diplomáticos con portaaviones · Muy tensa con reformas agrarias',
  'Magnética con presupuestos sin auditar · Incompatible con tratados de neutralidad',
  'Fluida con satélites espías · Tormentosa con periodistas con acceso a archivos FOIA',
  'Total con ruedas de prensa a medianoche · Baja con el derecho internacional público',
];

const LUCKY_ITEMS = [
  'Color astral: Verde visión nocturna · Amuleto: Un PowerPoint sin fuentes verificables',
  'Color astral: Gris carpeta Top Secret · Amuleto: Un marcador negro para tachar párrafos',
  'Color astral: Caqui tormenta de arena · Amuleto: Un teléfono rojo en modo vibrador',
  'Color astral: Azul Séptima Flota · Amuleto: Un mapa viejo con coordenadas aproximadas',
  'Color astral: Dorado presupuesto de defensa · Amuleto: Una orden ejecutiva sin fecha de vencimiento',
  'Color astral: Ámbar radar nocturno · Amuleto: Un micrófono abierto en el Consejo de Seguridad',
];

/**
 * Selecciona un paquete determinista pero variado de chistes según fecha, hora y tipo de autorización.
 */
export function buildSatiricalReading({ year, month, day, hour, minute, approvedByCongress }) {
  const seedA = year * 7 + month * 13 + day * 3 + hour;
  const seedB = year * 3 + month * 5 + day * 11 + minute + hour * 2;
  const seedC = day * 17 + hour * 7 + month;

  const loveJoke = LOVE_JOKES[Math.abs(seedA) % LOVE_JOKES.length];
  const moneyJoke = MONEY_WORK_JOKES[Math.abs(seedB) % MONEY_WORK_JOKES.length];
  const ascPool = approvedByCongress ? CONGRESS_ASCENDANT_JOKES : PRESIDENT_ASCENDANT_JOKES;
  const ascendantJoke = ascPool[Math.abs(seedC) % ascPool.length];
  const compatibility = COMPATIBILITIES[Math.abs(seedA + seedC) % COMPATIBILITIES.length];
  const luckyItem = LUCKY_ITEMS[Math.abs(seedB + seedC) % LUCKY_ITEMS.length];

  return {
    loveJoke,
    moneyJoke,
    ascendantJoke,
    compatibility,
    luckyItem,
  };
}
