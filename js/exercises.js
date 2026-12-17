// ==========================================
// EXERCISE DATABASE - Carga perezosa
// ==========================================

let exerciseDatabase = null;

const CONSEJOS_EQUIPO_EJERCICIO = {
  "press-pecho-maquina": "• Ajusta el asiento para que las asas queden frente al centro del pecho; apoya la cabeza, la espalda y los pies.\n• Empuja al frente sin despegar la espalda y vuelve hasta que los codos queden algo detrás del torso, sin forzar el hombro.\n• Mantén las muñecas rectas y exhala al empujar.",
  "aperturas-peck-deck": "• Ajusta el asiento para que las asas o almohadillas queden a la altura del pecho; apoya la espalda y coloca los codos ligeramente flexionados.\n• Cierra los brazos delante del pecho y vuelve despacio hasta sentir un estiramiento cómodo.\n• Mantén el torso pegado al respaldo; no rebotes ni fuerces los hombros hacia atrás.",
  "press-inclinado-maquina": "• Ajusta el asiento para que las asas comiencen a la altura de la parte alta del pecho; apoya la espalda y los pies.\n• Empuja en diagonal hacia arriba y vuelve con control hasta un estiramiento cómodo.\n• Mantén el abdomen firme y no arquees la zona lumbar para terminar la repetición.",
  "press-hombros-maquina": "• Ajusta el asiento para que las asas empiecen a la altura de los hombros; apoya toda la espalda y deja los pies firmes.\n• Empuja hacia arriba siguiendo el recorrido de la máquina y baja hasta una posición cómoda.\n• Mantén las muñecas sobre los codos y evita arquear la zona lumbar o encoger los hombros.",
  "elevacion-lateral-polea": "• Coloca la polea abajo del todo y engancha un tirador individual; ponte de lado, con el cable pasando por delante del cuerpo.\n• Separa el brazo hasta la altura del hombro con el codo ligeramente doblado; inclínate solo lo necesario para mantener tensión.\n• Mantén la espalda neutra y el torso quieto; no te balancees.",
  "aperturas-inversas-maquina": "• Siéntate mirando hacia el respaldo y ajusta el asiento para que las asas queden a la altura de los hombros; apoya el pecho.\n• Abre los brazos hacia los lados con los codos suavemente flexionados y regresa despacio.\n• Mantén la espalda apoyada y los hombros lejos de las orejas; no uses impulso.",
  "extension-triceps-polea": "• Coloca la polea arriba y engancha una barra recta; ponte cerca, con los pies estables y el torso erguido.\n• Mantén los codos pegados a los costados y empuja la barra hacia abajo; deja que los antebrazos suban al volver.\n• Conserva la espalda neutra y no balancees el cuerpo para mover el peso.",
  "extension-triceps-polea-sobre-cabeza": "• Pon la polea alta con cuerda y colócate de espaldas; da un paso al frente hasta notar tensión sin que el cable te tire.\n• Inclina el torso apenas hacia delante, mantén el abdomen firme y los codos apuntando al frente junto a la cabeza.\n• Estira los codos y vuelve despacio; no arquees la espalda ni abras los codos en exceso.",
  "extension-triceps-polea-unilateral": "• Coloca la polea arriba y usa un tirador individual; ponte de frente con los pies estables.\n• Mantén el codo del brazo que trabaja junto al costado y extiende el antebrazo hacia abajo; vuelve lentamente.\n• Mantén hombros y espalda quietos, sin girar el tronco; repite con el otro brazo.",
  "patada-triceps-polea-baja": "• Coloca la polea abajo con un tirador individual; ponte de frente y sujétate con la mano libre si lo necesitas.\n• Inclina el torso desde la cadera con la espalda recta; fija el codo junto al cuerpo y extiende el antebrazo hacia atrás.\n• Usa poco peso y mueve solo el antebrazo; no gires ni arquees la espalda.",
  "curl-biceps-maquina": "• Ajusta el asiento para que los codos queden alineados con el eje de giro; apoya la parte superior de los brazos en el cojín.\n• Sujeta las asas con las muñecas rectas y flexiona los codos; baja hasta casi estirarlos, sin golpearlos.\n• Mantén la espalda y los brazos apoyados; no levantes los hombros para ayudar.",
  "curl-biceps-polea": "• Coloca la polea abajo y engancha la barra recta; ponte frente a ella con los pies separados y el torso erguido.\n• Mantén los codos junto al cuerpo, flexiónalos para subir la barra y baja despacio sin dejar que la carga tire de ti.\n• Conserva la espalda recta y no te balancees hacia atrás.",
  "curl-biceps-polea-unilateral": "• Coloca la polea abajo y engancha un tirador; ponte de frente, estable, con el brazo extendido hacia la polea.\n• Flexiona el codo para acercar la mano al hombro y regresa con control; trabaja ambos lados.\n• Mantén el hombro bajo y el torso quieto, sin girar la espalda.",
  "remo-pecho-apoyado-maquina": "• Ajusta asiento y apoyo para alcanzar las asas con los brazos estirados; apoya el pecho en el cojín y los pies en el suelo.\n• Tira de las asas hacia los costados del torso llevando los codos atrás; vuelve hasta extender los brazos sin perder el apoyo.\n• Mantén el cuello relajado y el pecho pegado al soporte; no arquees la espalda.",
  "prensa-piernas-maquina": "• Ajusta el respaldo y el asiento para que puedas apoyar toda la espalda y la pelvis; coloca los pies a la anchura de las caderas en la plataforma.\n• Desbloquea la prensa, baja hasta donde la pelvis siga pegada al respaldo y empuja con todo el pie.\n• Mantén las rodillas en la dirección de los pies y no las bloquees al subir.",
  "prensa-horizontal": "• Ajusta el asiento y la carga; apoya la espalda y la pelvis y coloca los pies a la anchura de las caderas.\n• Desbloquea la máquina y empuja la plataforma al frente; vuelve flexionando las rodillas hasta donde la pelvis siga apoyada.\n• Mantén las rodillas alineadas con los pies y no las bloquees al extender.",
  "prensa-piernas-45": "• Ajusta el respaldo y los topes de seguridad de la prensa a 45°; apoya toda la espalda y la pelvis en el respaldo.\n• Coloca los pies a la anchura de las caderas, libera los seguros y baja la plataforma con control hasta un rango cómodo.\n• Empuja con todo el pie y mantén las rodillas alineadas, sin bloquearlas arriba.",
  "sentadilla-hack-maquina": "• Ajusta los topes de seguridad; apoya la espalda y los hombros en los cojines y coloca los pies a la anchura de los hombros.\n• Libera los seguros y baja flexionando las rodillas hasta un rango cómodo, manteniendo la espalda apoyada.\n• Empuja la plataforma con todo el pie y conserva las rodillas alineadas con los pies, sin bloquearlas arriba.",
  "gemelo-sentado-maquina": "• Siéntate y coloca el cojín sobre los muslos, justo por encima de las rodillas; apoya los antepiés en la plataforma y deja libres los talones.\n• Libera el seguro y baja los talones hasta un estiramiento cómodo; después elévalos empujando con las puntas.\n• Haz una pausa breve arriba y controla la bajada sin rebotes ni movimiento de las rodillas.",
  "patada-gluteo-polea": "• Coloca la polea abajo y sujeta una tobillera; ponte de frente y agárrate al soporte para mantener el equilibrio.\n• Inclina un poco el torso desde la cadera, con la espalda recta; lleva la pierna hacia atrás sin girar la pelvis.\n• Regresa despacio y usa un recorrido cómodo; no arquees la zona lumbar.",
  "abductores-maquina": "• Siéntate con la espalda apoyada y coloca la parte exterior de las rodillas contra las almohadillas; ajusta el inicio a un rango cómodo.\n• Separa las piernas despacio y vuelve controlando el peso, sin dejar que las placas choquen.\n• Mantén la pelvis y el tronco quietos; no rebotes ni fuerces la apertura.",
  "aductores-maquina": "• Siéntate con la espalda apoyada y coloca la parte interior de las rodillas contra las almohadillas; empieza con las piernas abiertas solo hasta donde sea cómodo.\n• Junta las piernas lentamente y vuelve controlando el peso, sin dejar que las placas choquen.\n• Mantén la pelvis apoyada y no rebotes al abrir.",
  "gemelos-prensa-piernas": "• Coloca los antepiés en la parte baja de la plataforma, con los talones libres; apoya la espalda y la pelvis en el respaldo.\n• Empuja con las puntas para subir los talones y bájalos despacio hasta un estiramiento cómodo.\n• Mantén las rodillas ligeramente flexionadas, sin bloquearlas ni rebotar.",
  "cruce-poleas": "• Coloca las dos poleas a una altura similar a los hombros y usa un tirador en cada mano; sitúate en medio y adelanta un pie.\n• Inclina el torso ligeramente hacia delante con la espalda recta y los codos un poco flexionados; junta las manos delante del pecho.\n• Abre los brazos despacio hasta un estiramiento cómodo, sin dejar que los cables te arrastren ni arquear la espalda.",
  "jalon-polea-al-pecho": "• Coloca la barra en la polea alta y ajusta el apoyo de muslos para que te sujete sin apretarte; agarra la barra algo más ancho que los hombros.\n• Siéntate erguido con el pecho elevado y una pequeña inclinación hacia atrás desde la cadera; lleva los codos hacia abajo y la barra hacia la parte alta del pecho.\n• Sube despacio hasta estirar los brazos; no tires detrás de la nuca ni te balancees.",
  "remo-sentado-polea": "• Engancha el agarre en V a la polea baja y apoya los pies en la plataforma con las rodillas algo flexionadas.\n• Siéntate alto, con la espalda neutra; tira del agarre hacia el ombligo llevando los codos junto al cuerpo.\n• Estira los brazos al volver sin encorvarte ni balancear el torso hacia delante y atrás.",
  "face-pull-polea": "• Coloca la polea a la altura de la cara y engancha una cuerda; da un paso atrás para tensar el cable y planta bien los pies.\n• Mantén el torso erguido y la espalda neutra; tira de la cuerda hacia la cara separando sus extremos y llevando los codos hacia los lados.\n• Vuelve despacio sin encoger los hombros ni arquear la espalda; empieza con poco peso.",
  "extension-cuadriceps-maquina": "• Ajusta el respaldo para que la rodilla coincida con el eje de giro de la máquina; coloca el rodillo delante de la parte baja de la espinilla, justo sobre el tobillo.\n• Extiende las rodillas sin dar una patada y baja lentamente hasta la posición inicial.\n• Mantén la espalda y la pelvis apoyadas; no bloquees las rodillas con fuerza.",
  "curl-femoral-sentado": "• Ajusta el asiento para alinear las rodillas con el eje de giro; coloca el rodillo sobre la parte baja de las pantorrillas, por encima de los talones.\n• Apoya la espalda y las caderas, baja el soporte sobre los muslos y flexiona las rodillas llevando los talones hacia abajo y atrás.\n• Vuelve despacio sin despegar la pelvis ni dar tirones.",
  "curl-inverso-polea-barra": "• Coloca la polea abajo y engancha la barra recta; ponte de frente y agárrala con las palmas hacia abajo.\n• Mantén los codos junto al torso y las muñecas rectas; flexiona los codos y baja la barra lentamente.\n• Mantén la espalda erguida y usa una carga ligera, sin balancearte.",
  "curl-v-polea-baja": "• Engancha la cuerda a la polea baja y ponte frente a ella, con un pie ligeramente adelantado.\n• Sujeta un extremo con cada mano, palmas enfrentadas; mantén los codos junto al cuerpo y flexiónalos para subir.\n• Conserva el torso erguido y la espalda quieta; controla también la bajada.",
  "curl-biceps-agarre-v": "• Engancha el agarre en V a la polea baja y ponte frente a ella con los pies estables.\n• Sujeta las asas con las palmas enfrentadas, muñecas rectas y codos junto al torso; flexiona para subir y baja despacio.\n• Mantén la espalda erguida y no uses impulso de cadera.",
  "dominadas-asistidas": "• Selecciona la asistencia antes de subir: más kilos seleccionados hacen la dominada más fácil. Sujétate a las barras y coloca las rodillas en la almohadilla.\n• Usa las palmas hacia fuera, con las manos al ancho de los hombros o algo más. Desde los brazos extendidos de forma cómoda, tira llevando los codos hacia abajo hasta subir.\n• Baja despacio sin balancearte y espera a que la almohadilla se estabilice antes de bajarte.",
};

function consejosDetalladosEjercicio(ejercicio) {
  const consejoEquipo = CONSEJOS_EQUIPO_EJERCICIO[ejercicio.id];
  if (consejoEquipo) return consejoEquipo;

  const nombre = `${ejercicio.id} ${ejercicio.nombre}`.toLocaleLowerCase("es");
  const grupo = String(ejercicio.grupo || "").toLocaleLowerCase("es");

  if (/press cubano/.test(nombre)) {
    return "• Siéntate o ponte de pie con poco peso, abdomen firme y espalda neutra; mantén los codos flexionados a la altura de los hombros.\n• Gira los antebrazos hacia arriba sin forzar los hombros y termina con un empuje corto, siguiendo el movimiento del ejercicio.\n• Hazlo despacio y con un recorrido cómodo; no arquees la espalda ni uses impulso.";
  }
  if (/rotacion-muneca/.test(nombre)) {
    return "• Siéntate y apoya el antebrazo en el muslo o en un banco, dejando la mano libre; sujeta una mancuerna ligera por un extremo.\n• Gira lentamente la palma hacia arriba y hacia abajo usando el antebrazo, sin mover el codo.\n• Mantén la espalda recta y detén el giro antes de que la muñeca o el codo molesten.";
  }
  if (/curl.*muñeca|curl.*muneca/.test(nombre)) {
    return "• Siéntate y apoya el antebrazo en el muslo o en un banco, dejando libre la mano; mantén el codo quieto.\n• Mueve solo la muñeca en un recorrido corto y cómodo, subiendo y bajando la mancuerna lentamente.\n• Usa poco peso y mantén la espalda recta, sin balancear el brazo.";
  }
  if (/pullover/.test(nombre)) {
    return "• Túmbate con la espalda apoyada en el banco y los pies firmes; sujeta una mancuerna sobre el pecho con los brazos ligeramente flexionados.\n• Lleva la mancuerna detrás de la cabeza solo hasta donde puedas mantener las costillas controladas y vuelve sobre el pecho.\n• Mantén la zona lumbar estable; no conviertas el movimiento en un arco de espalda.";
  }
  if (/shrug|encogimiento/.test(nombre)) {
    return "• Ponte de pie con una mancuerna a cada lado, brazos largos y espalda recta; deja los hombros relajados al empezar.\n• Eleva los hombros hacia las orejas sin girarlos y haz una pausa breve; bájalos lentamente.\n• Mantén el cuello largo y no dobles los codos ni balancees el torso.";
  }
  if (/elevacion-y-|elevacion-t-|elevación y|elevación t/.test(nombre)) {
    const forma = /elevacion-y-|elevación y/.test(nombre) ? "en forma de Y, por encima de la cabeza" : "en forma de T, hacia los lados";
    return `• Ajusta un banco inclinado y túmbate boca abajo con el pecho apoyado; deja los brazos colgando y usa mancuernas muy ligeras.\n• Eleva los brazos ${forma}, con los pulgares orientados según resulte cómodo, y bájalos despacio.\n• Mantén el cuello alineado y el torso pegado al banco; no arquees la espalda ni encogas los hombros.`;
  }
  if (/remo renegado/.test(nombre)) {
    return "• Coloca dos mancuernas firmes en el suelo y apoya las manos sobre ellas, con los pies algo separados en posición de plancha.\n• Aprieta abdomen y glúteos para mantener la espalda recta; lleva una mancuerna hacia las costillas sin girar la pelvis y alterna.\n• Si cuesta mantener el cuerpo estable, separa más los pies o reduce el peso.";
  }
  if (/remo.*(inclinado|apoyado|una.mano)|one-arm-dumbbell-row/.test(nombre)) {
    return "• Apoya una mano y una rodilla en el banco, o el pecho si el banco es inclinado; coloca la espalda recta y casi paralela al suelo.\n• Deja colgar la mancuerna y llévala hacia la cadera con el codo cerca del cuerpo; baja despacio sin girar el torso.\n• Mantén el cuello alineado con la espalda y cambia de lado al terminar.";
  }
  if (/remo/.test(nombre)) {
    return "• Separa los pies al ancho de las caderas y flexiona un poco las rodillas; inclina el torso desde la cadera con la espalda recta.\n• Lleva el agarre hacia el abdomen acercando los codos al cuerpo; aprieta suavemente la espalda y baja con control.\n• Mantén el abdomen firme y el cuello alineado; no redondees la espalda ni uses impulso.";
  }
  if (/curl/.test(nombre) && /scott|predicador|preacher|araña|arana|spider/.test(nombre)) {
    if (/araña|arana|spider/.test(nombre)) {
      return "• Ajusta el banco inclinado y túmbate boca abajo con el pecho apoyado; deja los brazos colgando y la espalda relajada.\n• Flexiona los codos para llevar las mancuernas hacia los hombros y estira los brazos de forma controlada.\n• Mantén el pecho en el banco y los hombros quietos; no balancees el cuerpo.";
    }
    return "• Ajusta el banco Scott para que el borde del apoyo quede bajo las axilas; siéntate y apoya por completo la parte superior de los brazos.\n• Flexiona los codos para subir las mancuernas o la barra y baja hasta casi estirar los brazos, sin bloquearlos.\n• Mantén la espalda recta y los brazos en el apoyo; usa un peso que no te obligue a levantar los hombros.";
  }
  if (/curl/.test(nombre) && /horizontal/.test(nombre)) {
    return "• Túmbate boca arriba en un banco plano, con la espalda y los pies apoyados; sujeta las mancuernas con los brazos junto al cuerpo.\n• Flexiona los codos para acercar las manos al pecho y gira las muñecas según indica el ejercicio; vuelve lentamente.\n• Mantén los codos estables y los hombros apoyados; no arquees la espalda ni uses impulso.";
  }
  if (/curl/.test(nombre) && /inclinad/.test(nombre)) {
    return "• Ajusta el banco inclinado y apoya la espalda; deja los brazos colgando a los lados, sin llevar los hombros hacia delante.\n• Mantén los codos quietos, flexiónalos para subir el peso y bájalo lentamente hasta casi estirar los brazos.\n• Mantén la espalda pegada al banco y evita balancear el cuerpo.";
  }
  if (/curl/.test(nombre) && /concentrado|aislado/.test(nombre)) {
    return "• Siéntate en el borde del banco, separa las piernas y apoya el codo del brazo que trabaja en la cara interna del muslo.\n• Flexiona el codo para subir la mancuerna y bájala lentamente; mantén el hombro quieto.\n• Inclina el torso solo un poco y conserva la espalda larga, sin encorvarte ni usar impulso.";
  }
  if (/curl/.test(nombre) && /invers|pronaci/.test(nombre)) {
    return "• Ponte de pie o siéntate estable y sujeta las mancuernas o la barra con las palmas hacia abajo; mantén las muñecas rectas.\n• Deja los codos cerca del cuerpo, flexiónalos para subir y baja lentamente.\n• Mantén la espalda erguida y usa poco peso para evitar que las muñecas o el torso se muevan.";
  }
  if (/curl/.test(nombre) && /martillo|neutro/.test(nombre)) {
    return "• Ponte de pie o siéntate con la espalda recta y una mancuerna en cada mano; deja las palmas enfrentadas.\n• Mantén los codos junto al cuerpo, sube las mancuernas hacia los hombros y bájalas lentamente.\n• No balancees el torso ni adelantes los codos; si alternas, mantén quieto el otro brazo.";
  }
  if (/curl/.test(nombre)) {
    return "• Ponte de pie con los pies firmes, abdomen suave y espalda recta; sujeta las mancuernas o la barra con las palmas hacia delante.\n• Mantén los codos cerca del torso, flexiónalos para acercar el peso a los hombros y baja despacio.\n• Mantén quietos los hombros y la espalda; no te inclines hacia atrás para ayudarte.";
  }
  if (/tr[ií]ceps/.test(`${nombre} ${grupo}`)) {
    if (/tate/.test(nombre)) {
      return "• Túmbate en un banco con los pies apoyados y la espalda estable; coloca las mancuernas sobre el pecho con los codos flexionados y algo abiertos.\n• Lleva las mancuernas hacia la parte alta del pecho acercando los antebrazos, y empuja de vuelta con control.\n• Usa poco peso al practicar; mantén las muñecas rectas y no arquees la zona lumbar.";
    }
    if (/jm-press/.test(nombre)) {
      return "• Túmbate en un banco con los pies firmes y la espalda estable; sujeta la barra con un agarre algo más estrecho que en el press banca.\n• Baja la barra con control hacia la parte alta del pecho, flexionando los codos sin abrirlos mucho, y vuelve a empujar.\n• Empieza con poco peso y no rebotes la barra ni arquees la zona lumbar.";
    }
    if (/extension-horizontal-concentrada-interna/.test(nombre)) {
      return "• Túmbate en un banco plano con los pies apoyados; sujeta una mancuerna sobre el pecho y estabiliza suavemente el codo con la mano libre.\n• Flexiona el codo para bajar la mancuerna hacia la parte interior del pecho y vuelve a extender el brazo sin bloquearlo.\n• Mantén el hombro quieto y la espalda apoyada; cambia de brazo al terminar.";
    }
    if (/press/.test(nombre) && /suelo|floor/.test(nombre)) {
      return "• Túmbate en el suelo con las rodillas flexionadas y los pies apoyados; sujeta las mancuernas sobre el pecho.\n• Baja los codos hasta tocar suavemente el suelo y vuelve a empujar sin rebotar.\n• Mantén las muñecas rectas y la espalda relajada contra el suelo, sin arquear la zona lumbar.";
    }
    if (/sobre la cabeza|cabeza|overhead/.test(nombre)) {
      return "• Siéntate o ponte de pie con la espalda recta y el abdomen firme; sujeta una mancuerna sobre la cabeza con ambas manos.\n• Mantén los codos apuntando hacia delante y cerca de la cabeza; flexiónalos para bajar la mancuerna detrás de la cabeza y vuelve a extenderlos.\n• Usa un recorrido cómodo y no arquees la zona lumbar ni abras mucho los codos.";
    }
    if (/patada/.test(nombre)) {
      return "• Apoya una mano en un banco y coloca la espalda casi paralela al suelo; sujeta la mancuerna con el codo doblado junto al torso.\n• Mantén el codo elevado y quieto mientras estiras el antebrazo hacia atrás; vuelve lentamente.\n• No gires el cuerpo ni muevas el hombro; usa un peso que puedas controlar.";
    }
    if (/inclinad/.test(nombre)) {
      return "• Ajusta el banco inclinado y túmbate boca arriba con toda la espalda apoyada y los pies firmes; sujeta las mancuernas sobre los hombros.\n• Mantén los codos apuntando hacia arriba; flexiónalos para bajar el peso junto a la cabeza y extiéndelos para volver.\n• Mantén los codos relativamente quietos y no arquees la zona lumbar.";
    }
    return "• Túmbate en un banco, o apoya el pecho en un banco inclinado si el ejercicio lo indica; mantén los pies firmes y la espalda estable.\n• Deja los codos apuntando hacia arriba y cerca de la cabeza; flexiónalos para bajar el peso y extiéndelos para volver.\n• Mueve principalmente los antebrazos, mantén las muñecas rectas y evita arquear la espalda.";
  }
  if (/remo.*ment[oó]n/.test(nombre)) {
    return "• Ponte de pie con los pies al ancho de las caderas, rodillas suaves y espalda recta; sujeta las mancuernas delante de los muslos.\n• Lleva los codos hacia arriba y hacia los lados, deslizando las mancuernas cerca del cuerpo solo hasta una altura cómoda.\n• Baja despacio y mantén los hombros relajados; no te balancees ni fuerces una elevación alta.";
  }
  if (/press/.test(nombre) && /hombro|shoulder/.test(`${nombre} ${grupo}`)) {
    return "• Siéntate con la espalda apoyada en un banco y los pies firmes; coloca las mancuernas a la altura de los hombros.\n• Empuja hacia arriba siguiendo una trayectoria cómoda y baja con control hasta la altura inicial.\n• Mantén el abdomen activo, las muñecas sobre los codos y la zona lumbar apoyada, sin arquearla.";
  }
  if (/press/.test(nombre) && /suelo|floor/.test(nombre)) {
    return "• Túmbate en el suelo con las rodillas flexionadas y los pies apoyados; sujeta las mancuernas sobre el pecho con las palmas enfrentadas si así lo indica el ejercicio.\n• Baja los codos hasta tocar suavemente el suelo y vuelve a empujar sin rebotar.\n• Mantén la espalda relajada contra el suelo y las muñecas rectas; no arquees la zona lumbar.";
  }
  if (/apertura|fly|cruce/.test(nombre)) {
    return "• Túmbate en el banco adecuado para el ejercicio, con la espalda y los pies apoyados; sujeta las mancuernas con los codos ligeramente flexionados.\n• Abre los brazos en arco hasta un estiramiento cómodo y vuelve a juntarlos sobre el pecho sin doblar más los codos.\n• Mantén la espalda apoyada y el movimiento lento; no rebotes ni bajes más de lo que permitan los hombros.";
  }
  if (/press/.test(nombre) && /inclinado/.test(nombre)) {
    return "• Ajusta el banco a una inclinación suave, aproximadamente 30–45°, y apoya la espalda y los pies.\n• Empieza con las mancuernas a los lados de la parte alta del pecho; empuja hacia arriba y bájalas despacio.\n• Mantén las muñecas rectas y no arquees la zona lumbar para completar el movimiento.";
  }
  if (/press|flexiones/.test(nombre)) {
    return "• Colócate tumbado en el banco o en posición de flexión, según el ejercicio; apoya bien los pies y mantén el abdomen firme.\n• Baja el peso o el pecho con control, con las muñecas alineadas sobre los antebrazos, y empuja para volver.\n• Mantén la espalda estable y no rebotes ni arquees la zona lumbar.";
  }
  if (/elevacion|elevación/.test(nombre) && /hombro|shoulder/.test(`${nombre} ${grupo}`)) {
    return "• Ponte de pie con los pies firmes, rodillas suaves y espalda recta; sujeta las mancuernas con los brazos relajados.\n• Eleva los brazos en la dirección indicada por el ejercicio hasta una altura cómoda, con los codos ligeramente doblados; baja despacio.\n• Mantén el torso quieto y los hombros lejos de las orejas; usa poco peso y no te balancees.";
  }
  if (/sentadilla/.test(nombre)) {
    return "• Coloca los pies aproximadamente al ancho de los hombros y las puntas ligeramente hacia fuera; sujeta la carga cerca del cuerpo.\n• Lleva la cadera hacia atrás y abajo mientras flexionas las rodillas, manteniendo el pecho abierto y la espalda recta.\n• Empuja el suelo con todo el pie para subir; mantén las rodillas en la dirección de los pies y baja solo hasta donde controles.";
  }
  if (/zancada|lunge|step-up|subida al banco/.test(nombre)) {
    return "• Ponte erguido con una mancuerna en cada mano si corresponde; deja espacio suficiente delante o detrás para mover una pierna.\n• Da el paso o sube al banco con control, mantén el torso alto y la espalda recta, y flexiona la rodilla siguiendo la dirección del pie.\n• Empuja con el pie de apoyo para volver; usa un escalón estable y empieza sin peso si necesitas practicar el equilibrio.";
  }
  if (/peso muerto|deadlift/.test(nombre)) {
    return "• Coloca los pies estables y la carga cerca de las piernas; flexiona un poco las rodillas y lleva la cadera hacia atrás.\n• Inclina el torso desde la cadera manteniendo la espalda recta y el cuello alineado; baja la carga pegada al cuerpo.\n• Empuja el suelo y lleva la cadera hacia delante para subir; no redondees ni hiperextiendas la espalda.";
  }
  if (/hip thrust|puente de gl[uú]teo|glute bridge/.test(nombre)) {
    return "• Para el hip thrust, apoya la parte alta de la espalda en un banco estable; para el puente, túmbate en el suelo. Coloca los pies firmes y la carga acolchada sobre la cadera.\n• Eleva la cadera apretando los glúteos hasta que el torso y los muslos queden alineados; baja despacio.\n• Mantén las costillas recogidas y la espalda neutra; no arquees la zona lumbar al subir.";
  }
  if (/gemelo|calf/.test(nombre)) {
    return "• Ponte de pie o siéntate estable, con la espalda recta y las puntas de los pies apoyadas; sujétate si necesitas equilibrio.\n• Sube los talones lo más alto que puedas sin rebotar, haz una pausa breve y bájalos despacio.\n• Mantén las rodillas suaves y los tobillos alineados; usa un recorrido cómodo.";
  }
  if (/plancha/.test(nombre)) {
    return "• Apoya los antebrazos y las puntas de los pies; coloca los codos debajo de los hombros.\n• Aprieta abdomen y glúteos para formar una línea recta desde la cabeza hasta los talones, sin hundir ni elevar la cadera.\n• Respira con normalidad y mantén el cuello alineado; apoya las rodillas para hacer una versión más sencilla.";
  }
  if (/dead bug/.test(nombre)) {
    return "• Túmbate boca arriba con las rodillas sobre las caderas y los brazos apuntando al techo; apoya suavemente la zona lumbar en el suelo.\n• Aleja despacio un brazo y la pierna contraria sin permitir que la espalda se arquee; vuelve y alterna.\n• Exhala al extender y reduce el recorrido si notas que la zona lumbar se despega.";
  }
  if (/paseo del granjero|farmer/.test(nombre)) {
    return "• Sujeta una mancuerna a cada lado del cuerpo, ponte erguido y coloca los hombros relajados, sin encogerlos.\n• Camina con pasos cortos y controlados, mirando al frente y manteniendo el abdomen firme.\n• Mantén la espalda recta y las mancuernas cerca de los muslos; elige una distancia despejada y suelta la carga con cuidado.";
  }
  if (/flexi[oó]n lateral|side bend/.test(nombre)) {
    return "• Ponte de pie con los pies separados al ancho de las caderas y sujeta una mancuerna en una mano; deja la otra mano libre.\n• Desliza la mancuerna por el costado inclinándote suavemente hacia ese lado y vuelve al centro sin girar el torso.\n• Mantén la espalda recta y el abdomen activo; usa poco peso y evita inclinarte hacia delante o atrás.";
  }
  if (/press/.test(nombre)) {
    return "• Colócate de forma estable con los pies firmes y la espalda apoyada si usas banco; prepara el peso a la altura indicada por el ejercicio.\n• Empuja el peso siguiendo un recorrido cómodo y vuelve lentamente, manteniendo las muñecas alineadas con los antebrazos.\n• Mantén el abdomen activo y evita arquear la espalda o bloquear las articulaciones.";
  }

  return "• Colócate con los pies firmes y la espalda en una posición natural; ajusta el banco o el apoyo para que el movimiento empiece sin forzar las articulaciones.\n• Haz el recorrido lentamente y con un peso que puedas controlar; respira al hacer el esfuerzo.\n• Mantén el torso estable y detén el recorrido si aparece dolor o no puedes conservar la postura.";
}

function getExerciseDatabase() {
  if (exerciseDatabase) return exerciseDatabase;

  exerciseDatabase = [
    // ==========================================
    // LUNES
    // ==========================================

    {
      id: "press-plano",
      nombre: "Press de pecho con mancuernas",
      grupo: "Pecho",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/03/02891301-Dumbbell-Bench-Press_Chest_720.gif",
      descripcion:
        "Tumbado sobre un banco plano, baja las mancuernas de forma controlada hasta el pecho y empuja hacia arriba manteniendo siempre el control del movimiento.",
      consejos:
        "• Baja lentamente (2-3 segundos).\n• Mantén las muñecas rectas.\n• Exhala al empujar.",
      errores:
        "• No bajes demasiado rápido.\n• No bloquees los codos.\n• No pierdas el control.",
      musculosPrincipales: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
      musculosSecundarios: ["Serrato anterior"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pecho: 90,
        Tríceps: 75,
        Hombro: 65,
      },
    },

    {
      id: "press-inclinado",
      nombre: "Press inclinado con mancuernas",
      grupo: "Pecho",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/03/03241301-Dumbbell-Incline-Palm-in-Press_Chest_720.gif",
      descripcion:
        "Con el banco inclinado entre 30° y 45°, baja las mancuernas lentamente hasta el pecho y vuelve a empujarlas hacia arriba trabajando la parte superior del pectoral.",
      consejos:
        "• El banco debe estar entre 30° y 45°.\n• Mantén las muñecas rectas.\n• Exhala al empujar.",
      errores:
        "• No uses un ángulo demasiado vertical.\n• No bajes más allá del pecho.",
      musculosPrincipales: [
        "Pectoral superior",
        "Deltoides anterior",
        "Tríceps",
      ],
      musculosSecundarios: ["Serrato anterior", "Trapecio"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Banco inclinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pecho: 85,
        Hombro: 70,
        Tríceps: 70,
      },
    },

    {
      id: "aperturas",
      nombre: "Aperturas con mancuernas",
      grupo: "Pecho",
      categoria: "Apertura",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/03/03081301-Dumbbell-Fly_Chest-FIX_720.gif",
      descripcion:
        "Tumbado en banco plano, abre los brazos manteniendo una ligera flexión de los codos hasta notar el estiramiento del pecho, y vuelve lentamente.",
      consejos:
        "• Mantén los codos ligeramente flexionados.\n• Siente el estiramiento.\n• Controla el movimiento.",
      errores: "• No bloquees los codos.\n• No uses demasiado peso.",
      musculosPrincipales: ["Pectoral mayor", "Deltoides anterior"],
      musculosSecundarios: ["Bíceps", "Serrato anterior"],
      series: 4,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pecho: 80,
        Hombro: 50,
      },
    },

    {
      id: "alternating-dumbbell-curl",
      nombre: "Curl alterno con mancuernas",
      grupo: "Antebrazo",
      categoria: "Curl",
      urlGif:
        "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Curl.gif",
      descripcion:
        "De pie, sujeta una mancuerna en cada mano con las palmas mirando hacia delante. Flexiona un codo para llevar una mancuerna hacia el hombro mientras mantienes el otro brazo quieto. Baja lentamente y repite con el brazo contrario. Mantén los codos cerca del cuerpo y evita balancear el torso para ayudarte.",
      consejos:
        "• Mantén los codos pegados al torso.\n• Controla el movimiento en todo momento.\n• Siente la contracción del bíceps al subir.\n• Baja lentamente y sin impulso.",
      errores:
        "• No balancees el cuerpo.\n• No uses demasiado peso.\n• No separes los codos del torso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Braquial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
      },
    },

    {
      id: "hammer-curl",
      nombre: "Curl martillo",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/02981301-Dumbbell-Cross-Body-Hammer-Curl_Forearms_720.gif",
      descripcion:
        "De pie, sujeta una mancuerna en cada mano con las palmas enfrentadas entre sí. Manteniendo los codos cerca del cuerpo, flexiona los brazos y lleva las mancuernas hacia los hombros sin cambiar el agarre. Baja lentamente y controla todo el recorrido. Evita balancear el cuerpo.",
      consejos:
        "• Mantén las palmas enfrentadas (agarre neutro).\n• Los codos deben permanecer cerca del torso.\n• Controla la subida y la bajada.\n• Siente el trabajo del braquial.",
      errores:
        "• No balancees el cuerpo.\n• No uses demasiado peso.\n• No separes los codos del torso.",
      musculosPrincipales: ["Bíceps", "Braquial"],
      musculosSecundarios: ["Braquiorradial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 80,
        Antebrazo: 70,
      },
    },

    // ==========================================
    // MIÉRCOLES
    // ==========================================

    {
      id: "press-militar",
      nombre: "Press de hombros con mancuernas",
      grupo: "Hombro",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/11651301-Barbell-Standing-Military-Press-without-rack_Shoulders_720.gif",
      descripcion:
        "Sentado en el banco con la espalda apoyada, empuja las mancuernas por encima de la cabeza y baja lentamente hasta la altura de los hombros.",
      consejos:
        "• Mantén la espalda apoyada.\n• No arquees la zona lumbar.\n• Controla la bajada.",
      errores: "• No bloquees los codos.\n• No inclines el cuerpo.",
      musculosPrincipales: ["Deltoides", "Tríceps", "Trapecio"],
      musculosSecundarios: ["Serrato anterior"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Hombro: 90,
        Tríceps: 70,
        Trapecio: 60,
      },
    },

    {
      id: "elevaciones-laterales",
      nombre: "Elevaciones laterales con mancuernas",
      grupo: "Hombro",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03341301-Dumbbell-Lateral-Raise_shoulder-AFIX_720.gif",
      descripcion:
        "De pie o sentado, eleva las mancuernas lateralmente hasta la altura de los hombros manteniendo una ligera flexión en los codos.",
      consejos:
        "• Mantén los codos ligeramente flexionados.\n• No uses demasiado peso.\n• Controla el movimiento.",
      errores: "• No balancees el cuerpo.\n• No uses impulso.",
      musculosPrincipales: ["Deltoides medio", "Supraespinoso"],
      musculosSecundarios: ["Trapecio"],
      series: 4,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Hombro: 85,
      },
    },

    {
      id: "elevaciones-frontales",
      nombre: "Elevaciones frontales con mancuernas",
      grupo: "Hombro",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03101301-Dumbbell-Front-Raise_Shoulders_720.gif",
      descripcion:
        "De pie, eleva las mancuernas hacia delante hasta la altura de los hombros sin balancear el cuerpo.",
      consejos:
        "• Mantén los brazos extendidos.\n• Controla la subida y la bajada.",
      errores: "• No balancees el cuerpo.\n• No uses demasiado peso.",
      musculosPrincipales: ["Deltoides anterior"],
      musculosSecundarios: ["Pectoral"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Hombro: 75,
      },
    },

    {
      id: "extension-triceps-tumbado",
      nombre: "Extensión de tríceps tumbado con mancuernas",
      grupo: "Tríceps",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03061301-Dumbbell-Decline-Triceps-Extension_Upper-Arms_720.gif",
      descripcion:
        "Tumbado en un banco, sujeta una mancuerna en cada mano con los brazos extendidos sobre el pecho. Flexiona los codos para bajar las mancuernas a los lados de la cabeza y vuelve a extenderlos sin mover los hombros.",
      consejos:
        "• Mantén los codos apuntando hacia arriba.\n• Mantén los hombros estables.\n• Baja las mancuernas de forma controlada.",
      errores:
        "• No abras los codos en exceso.\n• No muevas los hombros hacia delante.\n• No uses impulso al extender.",
      musculosPrincipales: ["Tríceps (cabeza larga)"],
      musculosSecundarios: [
        "Tríceps (cabeza lateral)",
        "Tríceps (cabeza medial)",
      ],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Tríceps: 90,
      },
    },

    {
      id: "press-cerrado",
      nombre: "Press cerrado con mancuernas",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/03/36811301-Dumbbell-Squeeze-Bench-Press_Chest_720.gif",
      descripcion:
        "Tumbado en banco plano, mantén las mancuernas juntas durante todo el recorrido, con las palmas enfrentadas.",
      consejos: "• Mantén las mancuernas juntas.\n• Controla el movimiento.",
      errores: "• No separes las mancuernas.\n• No bloquees los codos.",
      musculosPrincipales: ["Tríceps"],
      musculosSecundarios: ["Pectoral"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Tríceps: 85,
        Pecho: 50,
      },
    },

    // ==========================================
    // MARTES
    // ==========================================

    {
      id: "barbell-row",
      nombre: "Remo con barra",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/00271301-Barbell-Bent-Over-Row_Back-FIX_720.gif",
      descripcion:
        "De pie, con una barra sujeta con las manos y las rodillas ligeramente flexionadas, inclina el torso hacia delante manteniendo la espalda recta. Lleva la barra hacia la parte baja del abdomen, acercando los codos al cuerpo. Aprieta la espalda al llegar arriba y baja la barra de forma controlada. Evita redondear la espalda o utilizar impulso.",
      consejos:
        "• Mantén la espalda recta en todo momento.\n• Lleva los codos hacia atrás y cerca del cuerpo.\n• Aprieta los omóplatos al final del movimiento.\n• Baja la barra de forma controlada.",
      errores:
        "• No redondees la espalda.\n• No uses impulso para levantar el peso.\n• No tires con los brazos sin activar la espalda.",
      musculosPrincipales: ["Dorsal ancho", "Espalda media", "Romboides"],
      musculosSecundarios: ["Bíceps", "Trapecio medio"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Barra", "Discos"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Espalda: 90,
        Bíceps: 60,
      },
    },

    {
      id: "one-arm-dumbbell-row",
      nombre: "Remo con mancuerna a una mano",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif:
        "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Row.gif",
      descripcion:
        "Apoya una mano y una rodilla sobre un banco y coloca el otro pie firmemente en el suelo. Sujeta una mancuerna con la mano libre y deja el brazo extendido hacia abajo. Tira de la mancuerna hacia la cadera llevando el codo hacia atrás, manteniendo el torso estable. Baja lentamente hasta extender de nuevo el brazo. Evita girar el cuerpo para levantar más peso.",
      consejos:
        "• Mantén el torso estable y la espalda recta.\n• Lleva el codo hacia atrás y cerca del cuerpo.\n• Siente la contracción de la espalda al subir.\n• Baja la mancuerna de forma controlada.",
      errores:
        "• No gires el cuerpo para levantar más peso.\n• No redondees la espalda.\n• No uses impulso.",
      musculosPrincipales: ["Dorsal ancho", "Espalda media"],
      musculosSecundarios: ["Bíceps", "Romboides"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Espalda: 85,
        Bíceps: 55,
      },
    },

    {
      id: "remo-t-bar",
      nombre: "Remo en T con barra",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif:
        "https://fitnessprogramer.com/wp-content/uploads/2021/04/t-bar-rows.gif",
      descripcion:
        "Coloca un extremo de la barra en un soporte de landmine o una esquina segura. Inclínate con la espalda neutra, sujeta el agarre y lleva la barra hacia el torso; bájala con control.",
      consejos:
        "Mantén la espalda neutra y el abdomen activo. Lleva los codos hacia atrás y controla la subida y la bajada.",
      errores: "No redondees la espalda ni uses impulso para mover la barra.",
      musculosPrincipales: ["Dorsal ancho", "Romboides", "Trapecio medio"],
      musculosSecundarios: ["Bíceps", "Deltoides posterior", "Erectores espinales"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Barra", "Discos"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Espalda: 80,
        Bíceps: 50,
      },
    },

    {
      id: "dumbbell-pullover",
      nombre: "Pullover con mancuerna",
      grupo: "Pecho / Espalda",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/04331301-Dumbbell-Straight-Arm-Pullover_Chest-FIX_720.gif",
      descripcion:
        "Tumbado perpendicular en un banco con la cabeza al borde, sujeta una mancuerna con ambas manos sobre el pecho. Mantén los brazos ligeramente flexionados y lleva la mancuerna de forma controlada por detrás de la cabeza hasta sentir el estiramiento en el pecho y la espalda, y vuelve a la posición inicial sin extender completamente los brazos.",
      consejos:
        "• Mantén los brazos ligeramente flexionados durante todo el movimiento.\n• Controla la bajada de la mancuerna.\n• Siente el estiramiento en el pecho y el dorsal.\n• No uses demasiado peso.",
      errores:
        "• No bloquees los codos.\n• No bajes la mancuerna demasiado rápido.\n• No arquees la espalda.",
      musculosPrincipales: ["Pectoral mayor", "Dorsal ancho"],
      musculosSecundarios: ["Tríceps", "Serrato anterior"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Banco", "Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Pecho: 70,
        Espalda: 65,
        Tríceps: 40,
      },
    },

    {
      id: "dumbbell-reverse-fly",
      nombre: "Pájaros con mancuernas",
      grupo: "Espalda",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03801301-Dumbbell-Rear-Lateral-Raise_Shoulders_720.gif",
      descripcion:
        "Inclínate hacia delante manteniendo la espalda recta y sujeta una mancuerna en cada mano con los brazos ligeramente flexionados. Abre los brazos hacia los lados hasta aproximadamente la altura de los hombros, juntando los omóplatos de forma natural. Baja las mancuernas lentamente y repite. Mantén el movimiento controlado y evita balancear el cuerpo.",
      consejos:
        "• Mantén la espalda recta y el torso estable.\n• Los codos deben estar ligeramente flexionados.\n• Juega con la contracción de los omóplatos.\n• Baja lentamente y controla el movimiento.",
      errores:
        "• No balancees el cuerpo.\n• No uses demasiado peso.\n• No bloquees los codos.",
      musculosPrincipales: ["Deltoides posterior", "Parte alta de la espalda"],
      musculosSecundarios: ["Romboides", "Trapecio medio"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Espalda: 80,
        Hombro: 60,
      },
    },

    {
      id: "dumbbell-shrug",
      nombre: "Encogimientos con mancuernas",
      grupo: "Trapecio",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/04061301-Dumbbell-Shrug_Back-FIX_720.gif",
      descripcion:
        "De pie, con una mancuerna en cada mano y los brazos extendidos a los lados, mantén el cuerpo erguido y eleva los hombros directamente hacia las orejas. Haz una breve pausa en la posición superior y baja lentamente los hombros. No dobles los codos ni hagas círculos con los hombros. El movimiento debe ser vertical y controlado.",
      consejos:
        "• Eleva los hombros verticalmente hacia las orejas.\n• Haz una breve pausa en la posición superior.\n• Baja lentamente y controla el movimiento.\n• No dobles los codos.",
      errores:
        "• No hagas círculos con los hombros.\n• No uses impulso.\n• No dobles los codos.",
      musculosPrincipales: ["Trapecio superior"],
      musculosSecundarios: ["Elevador de la escápula"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Trapecio: 90,
      },
    },

    {
      id: "curl-inverso-polea-barra",
      nombre: "Curl inverso en polea baja con barra recta",
      grupo: "Antebrazo",
      categoria: "Curl",
      urlGif:
        "https://fitnessprogramer.com/wp-content/uploads/2022/02/Cable-Reverse-Grip-EZ-bar-Biceps-Curl.gif",
      descripcion:
        "De pie frente a la polea baja, sujeta la barra recta con las palmas hacia abajo. Mantén los codos junto al torso y flexiónalos para subir la barra; bájala lentamente sin balancearte.",
      consejos:
        "• Usa una barra recta con agarre prono, las palmas hacia abajo y las manos aproximadamente al ancho de los hombros.\n• Mantén las muñecas rectas y los codos cerca del cuerpo.\n• Empieza con una carga ligera y controla la bajada. El GIF muestra una barra EZ; en tu rutina usa la barra recta.",
      errores:
        "• No balancees el torso ni adelantes los codos.\n• No dobles las muñecas.\n• No uses una carga que te obligue a perder el control.",
      musculosPrincipales: ["Braquiorradial", "Braquial"],
      musculosSecundarios: ["Bíceps", "Antebrazo"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Polea baja", "Barra recta"],
      tipoCarga: null,
      intensidadMuscular: { Bíceps: 60, Antebrazo: 85 },
    },
    {
      id: "reverse-dumbbell-curl",
      nombre: "Curl inverso con mancuernas",
      grupo: "Antebrazo",
      categoria: "Curl",
      urlGif:
        "https://fitnessprogramer.com/wp-content/uploads/2021/04/dumbbell-reverse-curl.gif",
      descripcion:
        "De pie, sujeta una mancuerna en cada mano con las palmas mirando hacia abajo. Mantén los codos cerca del cuerpo y flexiona los brazos para llevar las mancuernas hacia los hombros. Baja lentamente hasta extender los brazos de nuevo. Evita balancear el cuerpo y mantén las muñecas estables.",
      consejos:
        "• Mantén las palmas hacia abajo (agarre prono).\n• Los codos deben permanecer cerca del torso.\n• Controla el movimiento y evita el balanceo.\n• Siente el trabajo del antebrazo.",
      errores:
        "• No balancees el cuerpo.\n• No uses demasiado peso.\n• No flexiones las muñecas.",
      musculosPrincipales: ["Braquial", "Braquiorradial", "Antebrazo"],
      musculosSecundarios: ["Bíceps"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 70,
        Antebrazo: 85,
      },
    },

    // ==========================================
    // JUEVES
    // ==========================================

    {
      id: "incline-dumbbell-curl",
      nombre: "Curl inclinado con mancuernas",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03221301-Dumbbell-Incline-Inner-Biceps-Curl_Upper-Arms_720.gif",
      descripcion:
        "Sentado en un banco inclinado (45°), sujeta una mancuerna en cada mano con los brazos extendidos hacia abajo. Curva las mancuernas hacia los hombros manteniendo los codos fijos y siente la contracción del bíceps. Baja controladamente hasta extender los brazos.",
      consejos:
        "• Mantén los codos fijos durante todo el movimiento.\n• Controla la bajada para mantener la tensión.\n• Siente la contracción del bíceps al subir.",
      errores:
        "• No muevas los codos.\n• No uses impulso.\n• No bajes demasiado rápido.",
      musculosPrincipales: ["Bíceps braquial"],
      musculosSecundarios: ["Braquial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Banco inclinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
      },
    },

    {
      id: "dumbbell-zottman-curl",
      nombre: "Curl Zottman con mancuernas",
      grupo: "Bíceps / Antebrazo",
      categoria: "Curl",
      urlGif:
        "https://i.pinimg.com/originals/4b/e4/68/4be46841032506b311d43b8d49c6a58a.gif",
      descripcion:
        "De pie, sujeta una mancuerna en cada mano con las palmas mirando hacia delante. Curva las mancuernas hacia los hombros y, en la posición superior, gira las muñecas para que las palmas miren hacia abajo. Baja lentamente las mancuernas con el agarre prono, sintiendo el trabajo del antebrazo.",
      consejos:
        "• Gira las muñecas en la posición superior.\n• Controla la bajada con el agarre prono.\n• Mantén los codos estables.",
      errores:
        "• No uses demasiado peso.\n• No balancees el cuerpo.\n• No hagas el giro demasiado rápido.",
      musculosPrincipales: ["Bíceps braquial", "Braquiorradial"],
      musculosSecundarios: ["Braquial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "media",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 85,
        Antebrazo: 75,
      },
    },

    {
      id: "dumbbell-preacher-curl",
      nombre: "Curl predicador con mancuerna",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03721301-Dumbbell-Preacher-Curl_Upper-Arms_720.gif",
      descripcion:
        "Coloca un brazo apoyado sobre el respaldo de un banco inclinado (o sobre el propio banco) de forma que el brazo quede extendido y el hombro estable. Sujeta una mancuerna con la mano y curva el brazo hacia el hombro manteniendo el codo fijo. Baja lentamente hasta extender el brazo. Este ejercicio aísla el bíceps y evita el impulso del cuerpo.",
      consejos:
        "• Mantén el codo firmemente apoyado.\n• Controla el movimiento sin impulso.\n• Siente la contracción máxima del bíceps.",
      errores:
        "• No muevas el codo.\n• No uses demasiado peso.\n• No balancees el cuerpo.",
      musculosPrincipales: ["Bíceps braquial"],
      musculosSecundarios: ["Braquial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Banco", "Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Bíceps: 90,
      },
    },

    {
      id: "dumbbell-spider-curl",
      nombre: "Curl araña con mancuernas",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/00721301-Barbell-Prone-Incline-Curl_Upper-Arms_720.gif",
      descripcion:
        "Tumbado boca abajo sobre un banco inclinado, deja los brazos colgando hacia el suelo con las mancuernas. Curva las mancuernas hacia los hombros manteniendo los codos fijos y siente la contracción del bíceps al final del recorrido.",
      consejos:
        "• Mantén los codos fijos.\n• Controla la subida y la bajada.\n• Aprieta el bíceps en la posición superior.",
      errores:
        "• No muevas los codos.\n• No uses demasiado peso.\n• No bajes demasiado rápido.",
      musculosPrincipales: ["Bíceps braquial"],
      musculosSecundarios: ["Braquial"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Banco inclinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
      },
    },

    {
      id: "dumbbell-tate-press",
      nombre: "Press Tate con mancuernas",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/04361301-Dumbbell-Tate-Press_Triceps_720.gif",
      descripcion:
        "Tumbado en un banco plano, sujeta una mancuerna en cada mano con las palmas mirando hacia el techo y los codos apuntando hacia afuera. Baja las mancuernas hacia el pecho manteniendo los codos fijos y extiende los brazos para completar el movimiento, sintiendo el tríceps.",
      consejos:
        "• Mantén los codos apuntando hacia afuera.\n• Controla la bajada.\n• Siente la contracción del tríceps.",
      errores:
        "• No muevas los codos.\n• No uses demasiado peso.\n• No bajes demasiado rápido.",
      musculosPrincipales: ["Tríceps (cabeza lateral)"],
      musculosSecundarios: ["Tríceps (cabeza medial)"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Tríceps: 85,
      },
    },

    {
      id: "extension-triceps-cabeza",
      nombre: "Extensión de tríceps sobre la cabeza",
      grupo: "Tríceps",
      categoria: "Aislamiento",
      urlGif:
        "https://media.tenor.com/V3J-mg9gH0kAAAAM/seated-dumbbell-triceps-extension.gif",
      descripcion:
        "Sentado, sujeta una mancuerna con ambas manos por encima de la cabeza y extiende completamente los brazos manteniendo los codos cerca de la cabeza.",
      consejos:
        "• Mantén los codos cerca de la cabeza.\n• Controla el movimiento.",
      errores: "• No separes los codos.\n• No bajes demasiado rápido.",
      musculosPrincipales: ["Tríceps (cabeza larga)"],
      musculosSecundarios: [
        "Tríceps (cabeza lateral)",
        "Tríceps (cabeza medial)",
      ],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Tríceps: 90,
      },
    },

    {
      id: "jm-press",
      nombre: "JM Press con barra",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/03/04501301-EZ-Barbell-JM-Bench-Press_Upper-Arms_720.gif",
      descripcion:
        "Tumbado en un banco, baja la barra hacia la parte alta del pecho flexionando los codos y manteniéndolos cerca del cuerpo. Extiende los codos para volver a la posición inicial, combinando el recorrido de un press cerrado y una extensión de tríceps.",
      consejos:
        "• Mantén los codos cerca del cuerpo.\n• Controla el descenso de la barra.\n• Usa un agarre algo más cerrado que el del press de banca.",
      errores:
        "• No abras los codos hacia los lados.\n• No rebotes la barra sobre el pecho.\n• No cargues más peso del que puedas controlar.",
      musculosPrincipales: [
        "Tríceps (cabeza lateral)",
        "Tríceps (cabeza medial)",
      ],
      musculosSecundarios: ["Pectoral mayor", "Deltoides anterior"],
      series: 3,
      reps: "8-12",
      dia: null,
      dificultad: "dificil",
      material: ["Banco", "Barra", "Discos"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Tríceps: 90,
        Pecho: 45,
        Hombro: 35,
      },
    },

    {
      id: "patada-triceps",
      nombre: "Patada de tríceps con mancuerna",
      grupo: "Tríceps",
      categoria: "Aislamiento",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/03331301-Dumbbell-Kickback_Upper-Arms_720.gif",
      descripcion:
        "Inclina el torso con la espalda recta, apoya una mano en el banco si lo necesitas y lleva el codo a la altura del cuerpo. Extiende el antebrazo hacia atrás hasta contraer el tríceps y vuelve lentamente sin mover el codo.",
      consejos:
        "• Mantén el codo fijo y elevado.\n• Extiende el brazo completamente sin bloquearlo.\n• Controla el regreso de la mancuerna.",
      errores:
        "• No balancees el torso.\n• No dejes caer el codo.\n• No uses impulso para extender el brazo.",
      musculosPrincipales: ["Tríceps (cabeza lateral)"],
      musculosSecundarios: [
        "Tríceps (cabeza larga)",
        "Tríceps (cabeza medial)",
      ],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Tríceps: 85,
      },
    },

        // ==========================================
    // JUEVES - ANTEBRAZO (NUEVOS)
    // ==========================================
    {
      id: "curl-inverso-muneca",
      nombre: "Curl inverso de muñeca a una mano con mancuerna",
      grupo: "Antebrazo",
      categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/03581301-Dumbbell-One-arm-Revers-Wrist-Curl_Forearms_720.gif",
      descripcion: "Siéntate y apoya el antebrazo sobre el muslo o banco, manteniendo la palma hacia abajo. Flexiona y extiende la muñeca de forma controlada para mover la mancuerna sin levantar el antebrazo.",
      consejos: "• Mantén el antebrazo completamente apoyado.\n• Utiliza poco peso.\n• Controla especialmente la bajada.",
      errores: "• Levantar el antebrazo.\n• Utilizar impulso.\n• Cargar demasiado peso.",
      musculosPrincipales: ["Antebrazo"],
      musculosSecundarios: ["Braquiorradial"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "facil",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Antebrazo: 95,
      },
    },
    {
      id: "curl-muneca-neutro",
      nombre: "Curl de muñeca neutro sentado a una mano con mancuerna",
      grupo: "Antebrazo",
      categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/14151301-Dumbbell-One-Arm-Seated-Neutral-Wrist-Curl_Forearms_720.gif",
      descripcion: "Sentado, apoya el antebrazo sobre el muslo manteniendo la mano en posición neutra. Realiza una flexión controlada de la muñeca mientras mantienes el antebrazo estable.",
      consejos: "• Mantén el codo y antebrazo apoyados.\n• Realiza un recorrido controlado.\n• Evita utilizar el brazo para generar impulso.",
      errores: "• Mover el antebrazo.\n• Hacer rebotes.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Antebrazo"],
      musculosSecundarios: ["Braquial"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "facil",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Antebrazo: 95,
      },
    },
    {
      id: "rotacion-muneca",
      nombre: "Rotación de muñeca sentado a una mano con mancuerna",
      grupo: "Antebrazo",
      categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/03991301-Dumbbell-Seated-One-Arm-Rotate_Forearms_720.gif",
      descripcion: "Sentado y con el antebrazo apoyado, sujeta la mancuerna y realiza una rotación controlada de la muñeca y antebrazo, trabajando la pronación y supinación.",
      consejos: "• Utiliza una mancuerna ligera.\n• Mantén el codo estable.\n• Realiza la rotación lentamente.",
      errores: "• Utilizar demasiado peso.\n• Mover todo el brazo.\n• Realizar la rotación bruscamente.",
      musculosPrincipales: ["Antebrazo"],
      musculosSecundarios: ["Braquiorradial"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Antebrazo: 90,
      },
    },

    // ==========================================
    // RUTINA ACTUALIZADA · MIÉRCOLES A VIERNES
    // ==========================================
    {
      id: "press-arnold-mancuernas", nombre: "Press Arnold con mancuernas", grupo: "Hombro", categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/21371301-Dumbbell-Arnold-Press_Shoulders_720.gif",
      descripcion: "Sentado en banco inclinado, parte con las palmas hacia el cuerpo y presiona las mancuernas arriba mientras giras las muñecas de forma controlada.",
      consejos: "• Mantén la espalda apoyada.\n• Gira las muñecas de forma fluida.", errores: "• No arquees la zona lumbar.\n• No uses impulso.",
      musculosPrincipales: ["Deltoides", "Trapecio"], musculosSecundarios: ["Tríceps"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco inclinado", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Hombro: 90, Trapecio: 50, Tríceps: 45 },
    },
    {
      id: "elevacion-lateral-inclinada-aislada", nombre: "Elevaciones Laterales Horizontales con Mancuernas", grupo: "Hombro", categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04081301-Dumbbell-Side-Lying-One-Hand-Raise_Shoulders_720.gif",
      descripcion: "Tumbado de lado en un banco inclinado, eleva la mancuerna lateralmente hasta la vertical y desciende bajo control.",
      consejos: "• Mantén el torso estable.\n• Controla la bajada.", errores: "• No balancees el cuerpo.\n• No encogas los hombros.",
      musculosPrincipales: ["Deltoides medio"], musculosSecundarios: ["Trapecio"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco inclinado", "Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Hombro: 85, Trapecio: 35 },
    },
    {
      id: "remo-menton-mancuernas", nombre: "Remo al mentón con mancuernas", grupo: "Hombro", categoria: "Remo",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04371301-Dumbbell-Upright-Row_shoulder_720.gif",
      descripcion: "De pie, lleva las mancuernas hacia el mentón con los codos altos y baja de forma controlada sin balancear el torso.",
      consejos: "• Mantén la espalda recta.\n• Sube los codos de forma controlada.", errores: "• No uses impulso.\n• No eleves los hombros en exceso.",
      musculosPrincipales: ["Deltoides", "Trapecio"], musculosSecundarios: ["Bíceps"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Hombro: 80, Trapecio: 70 },
    },
    {
      id: "extensiones-inclinadas-mancuernas", nombre: "Extensiones inclinadas con mancuernas", grupo: "Tríceps", categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03301301-Dumbbell-Incline-Triceps-Extension_Upper-Arms_720.gif",
      descripcion: "Tumbado en banco inclinado, flexiona los codos llevando las mancuernas detrás de la cabeza y extiende sin abrirlos.",
      consejos: "• Mantén los codos cerrados.\n• Controla el descenso.", errores: "• No muevas los hombros.\n• No dejes caer el peso.",
      musculosPrincipales: ["Tríceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco inclinado", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Tríceps: 90 },
    },
    {
      id: "press-frances-inclinado-alterno", nombre: "Press francés inclinado alterno con mancuernas", grupo: "Tríceps", categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/17291301-Dumbbell-Lying-Alternate-Extension_Upper-Arms_720.gif",
      descripcion: "En banco inclinado, alterna la extensión de cada brazo manteniendo los codos cerca del cuerpo.",
      consejos: "• Alterna sin perder el control.\n• Mantén los codos fijos.", errores: "• No abras los codos.\n• No rebotes las mancuernas.",
      musculosPrincipales: ["Tríceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco inclinado", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Tríceps: 90 },
    },
    {
      id: "curl-inclinado-neutro-alterno", nombre: "Curl inclinado neutro alterno con mancuernas", grupo: "Bíceps", categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/12331301-Dumbbell-Incline-Alternate-Hammer-Curl_Upper-Arms_720.gif",
      descripcion: "Sentado en banco inclinado, alterna los curls con agarre neutro manteniendo los codos estables.",
      consejos: "• Mantén las palmas enfrentadas.\n• Baja lentamente.", errores: "• No balancees el torso.\n• No adelantes los codos.",
      musculosPrincipales: ["Bíceps", "Braquial"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco inclinado", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Bíceps: 85, Antebrazo: 55 },
    },
    {
      id: "curl-aislado-hacia-abajo", nombre: "Curl aislado hacia abajo con mancuerna", grupo: "Bíceps", categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04181301-Dumbbell-Standing-Concentration-Curl_Upper-Arms_720.gif",
      descripcion: "Inclina el torso con la espalda recta y flexiona un brazo llevando la mancuerna hacia el pectoral opuesto.",
      consejos: "• Mantén el torso firme.\n• Cambia de brazo al terminar.", errores: "• No redondees la espalda.\n• No uses impulso.",
      musculosPrincipales: ["Bíceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Bíceps: 85, Antebrazo: 45 },
    },
    {
      id: "curl-aislado-pronacion", nombre: "Curl aislado en pronación con mancuerna", grupo: "Bíceps", categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04251301-Dumbbell-Standing-One-Arm-Reverse-Curl_Forearms_720.gif",
      descripcion: "De pie, realiza el curl con una mancuerna y la palma hacia atrás, manteniendo el codo cerca del cuerpo.",
      consejos: "• Mantén la muñeca firme.\n• Baja con control.", errores: "• No balancees el cuerpo.\n• No uses demasiado peso.",
      musculosPrincipales: ["Bíceps", "Braquiorradial"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Bíceps: 70, Antebrazo: 80 },
    },
    {
      id: "curl-horizontal-giro", nombre: "Curl horizontal con giro con mancuernas", grupo: "Bíceps", categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03501301-Dumbbell-Lying-Supine-Curl_Forearms_720.gif",
      descripcion: "Tumbado en banco plano, flexiona los codos con agarre neutro y gira las muñecas hacia dentro al acercar las mancuernas al pecho.",
      consejos: "• Mantén los brazos estables.\n• Controla el giro.", errores: "• No eleves los hombros.\n• No uses impulso.",
      musculosPrincipales: ["Bíceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "dificil", material: ["Banco", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Bíceps: 85, Antebrazo: 55 },
    },
    {
      id: "curl-concentrado-supinacion", nombre: "Curl concentrado en supinación con mancuerna", grupo: "Bíceps", categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/02971301-Dumbbell-Concentration-Curl_Upper-Arms_720.gif",
      descripcion: "Sentado, apoya el codo en el interior del muslo y realiza un curl con la palma hacia arriba.",
      consejos: "• Mantén el codo apoyado.\n• Aprieta el bíceps arriba.", errores: "• No uses impulso.\n• No separes el codo del muslo.",
      musculosPrincipales: ["Bíceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "facil", material: ["Banco", "Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Bíceps: 90, Antebrazo: 40 },
    },
    {
      id: "extension-horizontal-concentrada-interna", nombre: "Extensión horizontal concentrada interna con mancuerna", grupo: "Tríceps", categoria: "Aislamiento",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03441301-Dumbbell-Lying-One-Arm-Pronated-Triceps-Extension_Upper-Arms_720.gif",
      descripcion: "Tumbado en banco plano, baja una mancuerna hacia el interior del pecho y extiende el brazo usando la otra mano como apoyo del codo.",
      consejos: "• Mantén el codo estable.\n• Baja de forma controlada.", errores: "• No muevas el hombro.\n• No bloquees el codo.",
      musculosPrincipales: ["Tríceps"], musculosSecundarios: ["Antebrazo"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco", "Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Tríceps: 90 },
    },
    {
      id: "press-banca-supinacion-aislado", nombre: "Press banca en supinación aislado con mancuerna", grupo: "Tríceps", categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/16221301-Dumbbell-One-Arm-Reverse-Grip-Press_Chest_720.gif",
      descripcion: "Tumbado en banco plano, realiza un press con una mancuerna y la palma orientada hacia la cabeza.",
      consejos: "• Junta los omóplatos.\n• Controla la bajada.", errores: "• No arquees la espalda.\n• No dejes caer el codo.",
      musculosPrincipales: ["Tríceps"], musculosSecundarios: ["Pectoral", "Deltoides anterior"], series: 4, reps: "12", dia: null,
      dificultad: "media", material: ["Banco", "Mancuerna"], tipoCarga: "una_mancuerna", intensidadMuscular: { Tríceps: 85, Pecho: 45 },
    },
    {
      id: "press-banca-neutro", nombre: "Press banca neutro con mancuernas", grupo: "Tríceps", categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03381301-Dumbbell-Lying-Elbow-Press_Triceps_720.gif",
      descripcion: "Tumbado en banco plano, presiona dos mancuernas con las palmas enfrentadas y baja hacia los costados del pecho.",
      consejos: "• Mantén las palmas enfrentadas.\n• Junta los omóplatos.", errores: "• No abras los codos en exceso.\n• No rebotes abajo.",
      musculosPrincipales: ["Tríceps"], musculosSecundarios: ["Pectoral", "Deltoides anterior"], series: 4, reps: "12", dia: null,
      dificultad: "facil", material: ["Banco", "Mancuernas"], tipoCarga: "dos_mancuernas", intensidadMuscular: { Tríceps: 80, Pecho: 50 },
    },

    // ==========================================
    // VIERNES - NUEVOS EJERCICIOS
    // ==========================================
    
    {
      id: "press-alterno-banco",
      nombre: "Press alterno en banco con mancuernas",
      grupo: "Pecho",
      categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/36951301-Dumbbell-Alternate-Bench-Press-high-start_Chest_720.gif",
      descripcion: "Tumbado en banco plano, realiza el press alternando los brazos mientras mantienes la otra mancuerna elevada y estable.",
      consejos: "• Mantén los pies firmes.\n• Controla la mancuerna que permanece arriba.\n• Evita girar el torso.",
      errores: "• Girar el cuerpo.\n• Perder el control de la mancuerna superior.\n• Utilizar impulso.",
      musculosPrincipales: ["Pectoral mayor", "Tríceps", "Deltoides anterior"],
      musculosSecundarios: ["Serrato anterior"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pecho: 85,
        Tríceps: 70,
        Hombro: 60,
      },
    },
    {
      id: "aperturas-declinadas",
      nombre: "Aperturas declinadas con mancuernas",
      grupo: "Pecho",
      categoria: "Apertura",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/03021301-Dumbbell-Decline-Fly_Chest_720.gif",
      descripcion: "Tumbado en un banco declinado, abre los brazos de forma controlada y vuelve a juntar las mancuernas sobre el pecho.",
      consejos: "• Mantén los codos ligeramente flexionados.\n• Controla la bajada.\n• No fuerces el estiramiento.",
      errores: "• Doblar demasiado los codos.\n• Bajar excesivamente las mancuernas.\n• Utilizar impulso.",
      musculosPrincipales: ["Pectoral mayor", "Deltoides anterior"],
      musculosSecundarios: ["Serrato anterior"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco declinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pecho: 85,
        Hombro: 50,
      },
    },
    {
      id: "remo-supinacion",
      nombre: "Remo en supinación con mancuernas",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/37991301-Dumbbell-Bent-Over-Reverse-Row_Back_720.gif",
      descripcion: "Inclina el torso hacia delante manteniendo la espalda neutra y lleva las mancuernas hacia el abdomen con las palmas hacia arriba. Mantén los codos cerca del cuerpo y baja de forma controlada.",
      consejos: "• Mantén la espalda estable.\n• Lleva los codos hacia atrás.\n• Aprieta la espalda en la parte superior.",
      errores: "• Redondear la espalda.\n• Utilizar impulso.\n• Convertir el movimiento en un curl de bíceps.",
      musculosPrincipales: ["Dorsal ancho", "Trapecio", "Bíceps"],
      musculosSecundarios: ["Romboides"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Espalda: 85,
        Bíceps: 50,
      },
    },
    {
      id: "remo-deltoide-posterior",
      nombre: "Remo para deltoide posterior con mancuernas",
      grupo: "Espalda / Hombro posterior",
      categoria: "Remo",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03771301-Dumbbell-Rear-Delt-Row_shoulder_720.gif",
      descripcion: "Inclina el torso hacia delante y lleva las mancuernas hacia arriba y hacia los lados, manteniendo los codos abiertos para dirigir el esfuerzo al deltoide posterior y la espalda alta.",
      consejos: "• Mantén la espalda neutra.\n• Lleva los codos hacia afuera.\n• Controla la bajada.",
      errores: "• Mantener los codos pegados al cuerpo.\n• Encoger los hombros.\n• Utilizar impulso.",
      musculosPrincipales: ["Deltoides posterior", "Espalda alta"],
      musculosSecundarios: ["Trapecio", "Romboides"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Espalda: 75,
        Hombro: 70,
      },
    },
    {
      id: "press-banca-giro",
      nombre: "Press banca con giro con mancuernas",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/17431301-Dumbbell-Twisting-Bench-Press_Upper-Arms_720.gif",
      descripcion: "Tumbado en banco plano, baja las mancuernas hacia los costados del pecho mientras giras las muñecas y vuelve a la posición inicial realizando el giro contrario.",
      consejos: "• Controla la rotación de las muñecas.\n• Mantén los omóplatos juntos.\n• Realiza el movimiento de forma fluida.",
      errores: "• Girar bruscamente las muñecas.\n• Bajar demasiado rápido.\n• Perder la estabilidad de los hombros.",
      musculosPrincipales: ["Tríceps"],
      musculosSecundarios: ["Pectoral mayor", "Deltoides anterior"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Tríceps: 85,
        Pecho: 45,
      },
    },
    {
      id: "press-inclinado-aislado",
      nombre: "Press inclinado aislado con mancuerna",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/12811301-Dumbbell-Incline-One-Arm-Press_Chest_720.gif",
      descripcion: "Tumbado en un banco inclinado, realiza el press con una sola mancuerna manteniendo el brazo próximo al cuerpo y extendiendo el codo de forma controlada.",
      consejos: "• Mantén el brazo pegado al cuerpo.\n• Controla la bajada.\n• Utiliza la otra mano para estabilizarte.",
      errores: "• Separar demasiado el brazo.\n• Utilizar impulso.\n• Perder el control durante la bajada.",
      musculosPrincipales: ["Tríceps"],
      musculosSecundarios: ["Pectoral mayor", "Deltoides anterior"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco inclinado", "Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Tríceps: 85,
        Pecho: 40,
      },
    },
        {
      id: "curl-spider-pronacion-barra",
      nombre: "Curl Spider en Pronación con Barra",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/39881301-Barbell-Incline-Reverse-grip-Spider-Curl-with-Chest-Support_Forearms_720.gif",
      descripcion: "Con el pecho apoyado en un banco inclinado, sujeta la barra con agarre en pronación y flexiona los codos llevando la barra hacia arriba de forma controlada.",
      consejos: "• Mantén el pecho apoyado en el banco.\n• Mantén los brazos estables.\n• Controla especialmente la bajada.",
      errores: "• Levantar el pecho del banco.\n• Mover los brazos para generar impulso.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco inclinado", "Barra"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Bíceps: 90,
        Antebrazo: 60,
      },
    },

    {
      id: "curl-aislado-neutro",
      nombre: "Curl Aislado Neutro con Mancuerna",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/16711301-Dumbbell-One-Arm-Standing-Hammer-Curl_Upper-Arms_720.gif",
      descripcion: "De pie, realiza el curl con una sola mancuerna utilizando un agarre neutro, manteniendo el brazo controlado y flexionando el codo sin balancear el cuerpo.",
      consejos: "• Mantén el codo estable.\n• Evita balancear el torso.\n• Controla la bajada.",
      errores: "• Utilizar impulso.\n• Mover el codo durante el ejercicio.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Braquial", "Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "fácil",
      material: ["Mancuerna"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Bíceps: 85,
        Antebrazo: 60,
      },
    },

    {
      id: "curl-inclinado-lateral",
      nombre: "Curl Inclinado Lateral con Mancuernas",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03221301-Dumbbell-Incline-Inner-Biceps-Curl_Upper-Arms_720.gif",
      descripcion: "Sentado en un banco inclinado, realiza el curl manteniendo los brazos en una posición lateral y flexionando los codos de forma controlada.",
      consejos: "• Mantén los codos estables.\n• Controla la bajada.\n• Evita balancear el cuerpo.",
      errores: "• Utilizar impulso.\n• Mover excesivamente los codos.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco inclinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
        Antebrazo: 60,
      },
    },

    {
      id: "curl-lateral-mancuernas",
      nombre: "Curl Lateral con Mancuernas",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/16641301-Dumbbell-High-Curl_Upper-Arms_720.gif",
      descripcion: "Con los brazos separados lateralmente, realiza la flexión de los codos llevando las mancuernas hacia la parte superior del cuerpo de forma controlada.",
      consejos: "• Mantén los brazos estables.\n• Controla la subida y la bajada.\n• Utiliza un peso que puedas controlar.",
      errores: "• Balancear el cuerpo.\n• Mover los brazos desde los hombros.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "difícil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
        Antebrazo: 65,
      },
    },

    {
      id: "curl-inclinado-alterno-supinacion",
      nombre: "Curl Inclinado Alterno en Supinación con Mancuernas",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/36821301-Dumbbell-Incline-Alternate-Bicep-Curl_Upper-Arms_720.gif",
      descripcion: "Sentado en un banco inclinado, realiza el curl alternando los brazos con agarre supino, manteniendo los brazos controlados y evitando balancear el cuerpo.",
      consejos: "• Mantén los codos estables.\n• Utiliza un agarre completamente supino.\n• Controla la bajada.",
      errores: "• Balancear el torso.\n• Adelantar los codos.\n• Dejar caer rápidamente la mancuerna.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "media",
      material: ["Banco inclinado", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Bíceps: 90,
        Antebrazo: 60,
      },
    },

    {
      id: "curl-supinacion-barra",
      nombre: "Curl en Supinación con Barra",
      grupo: "Bíceps",
      categoria: "Curl",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/00311301-Barbell-Curl_Upper-Arms_720.gif",
      descripcion: "De pie, sujeta la barra con agarre supino aproximadamente a la anchura de los hombros y realiza la flexión de los codos llevando la barra hacia el pecho.",
      consejos: "• Mantén los codos cerca del cuerpo.\n• Evita balancear el torso.\n• Controla la bajada.",
      errores: "• Balancear el cuerpo.\n• Adelantar los codos.\n• Utilizar demasiado peso.",
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo"],
      series: 4,
      reps: "12",
      dia: null,
      dificultad: "fácil",
      material: ["Barra"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Bíceps: 90,
        Antebrazo: 50,
      },
    },
    {
      id: "sentadilla",
      nombre: "Sentadilla con mancuernas",
      grupo: "Pierna",
      categoria: "Sentadilla",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/15551301-Dumbbell-Squat_Thighs_720.gif",
      descripcion: "De pie con la espalda neutra, flexiona rodillas y cadera para bajar el torso con control y vuelve a levantar con fuerza empujando por los talones.",
      consejos: "• Mantén la espalda neutra.\n• Baja con control.\n• Empuja con los talones al subir.",
      errores: "• Dejes caer la espalda.\n• No bajes lo suficiente.\n• Utilices impulso.",
      musculosPrincipales: ["Cuádriceps", "Glúteos"],
      musculosSecundarios: ["Isquiosurales", "Core"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pierna: 90,
        Glúteos: 75,
      },
    },
    {
      id: "sentadilla-bulgara",
      nombre: "Sentadilla búlgara / Split Squat con mancuernas",
      grupo: "Pierna",
      categoria: "Sentadilla",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04101301-Dumbbell-Single-Leg-Split-Squat_Thighs_720.gif",
      descripcion: "Con una pierna adelantada y la otra atrás, baja el cuerpo manteniendo el torso estable y el peso distribuido de forma controlada.",
      consejos: "• Mantén la espalda recta.\n• Controla la bajada.\n• Haz el esfuerzo con la pierna delantera.",
      errores: "• Dejes caer el torso.\n• Muevas la cadera al bajar.\n• No mantengas la estabilidad.",
      musculosPrincipales: ["Cuádriceps", "Glúteos"],
      musculosSecundarios: ["Core", "Isquiosurales"],
      series: 3,
      reps: "10-12",
      dia: null,
      dificultad: "media",
      material: ["Mancuerna", "Banco"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Pierna: 85,
        Glúteos: 80,
      },
    },
    {
      id: "peso-muerto-rumano",
      nombre: "Peso muerto rumano con mancuernas",
      grupo: "Pierna",
      categoria: "Peso muerto",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/14591301-Dumbbell-Romanian-Deadlift_Hips_720.gif",
      descripcion: "Con piernas ligeramente flexionadas, lleva la cadera hacia atrás manteniendo la espalda casi recta y vuelve a subir con el glúteo y la cadena posterior actuando de forma controlada.",
      consejos: "• Mantén la espalda neutra.\n• Desplaza la cadera hacia atrás.\n• Controla la bajada.",
      errores: "• Redondees la espalda.\n• Ruedes la columna.\n• No mantengas la tensión en la cadena posterior.",
      musculosPrincipales: ["Isquiosurales", "Glúteos"],
      musculosSecundarios: ["Core", "Lumbar"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pierna: 85,
        Glúteos: 80,
      },
    },
    {
      id: "zancada",
      nombre: "Zancada delantera con mancuernas",
      grupo: "Pierna",
      categoria: "Zancada",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/03361301-Dumbbell-Lunge_Hips_720.gif",
      descripcion: "Da un paso largo hacia delante, baja el cuerpo con control y vuelve a la posición inicial empujando con la pierna delantera.",
      consejos: "• Mantén el torso erguido.\n• El pie delantero debe mostrar un ángulo cómodo.\n• Baja con control.",
      errores: "• No dejes que el rodillo delantero se desplace hacia fuera.\n• No te apoyes con el torso.\n• No bajes demasiado rápido.",
      musculosPrincipales: ["Cuádriceps", "Glúteos"],
      musculosSecundarios: ["Core", "Isquiosurales"],
      series: 3,
      reps: "10-12",
      dia: null,
      dificultad: "media",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Pierna: 80,
        Glúteos: 75,
      },
    },
    {
      id: "hip-thrust",
      nombre: "Hip Thrust / Elevación de glúteos con mancuerna",
      grupo: "Pierna",
      categoria: "Glúteos",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/33351301-Dumbbell-Glute-Bridge_Hip_720.gif",
      descripcion: "Con la espalda apoyada en un banco o suelo, empuja con la cadera elevando la zona glútea mientras mantienes el core activo y el movimiento controlado.",
      consejos: "• Mantén los hombros en el suelo o banco.\n• Empuja con la cadera.\n• Controla el descenso.",
      errores: "• Uses el lumbar para empujar.\n• No levantes la cadera lo suficiente.\n• No te quedes en la parte alta de la elevación.",
      musculosPrincipales: ["Glúteos"],
      musculosSecundarios: ["Isquiosurales", "Core"],
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "media",
      material: ["Mancuerna", "Banco"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Glúteos: 90,
        Pierna: 65,
      },
    },
    {
      id: "elevacion-gemelos",
      nombre: "Elevación de gemelos de pie con mancuernas",
      grupo: "Pierna",
      categoria: "Gemelo",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/04171301-Dumbbell-Standing-Calf-Raise_Calf_720.gif",
      descripcion: "De pie, eleva los talones con el peso en las manos y contrae los gemelos elevando todo el cuerpo con cada repetición.",
      consejos: "• Mantén la espalda recta.\n• Eleva todo el recorrido.\n• Haz una pausa breve arriba.",
      errores: "• No subas completamente.\n• Muevas el torso.\n• Utilices demasiado peso.",
      musculosPrincipales: ["Gemelos"],
      musculosSecundarios: ["Soleo"],
      series: 4,
      reps: "15-20",
      dia: null,
      dificultad: "facil",
      material: ["Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Gemelos: 90,
      },
    },
    {
      id: "remo-con-barra",
      nombre: "Remo con barra",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif:
        "https://fitcron.com/wp-content/uploads/2021/04/00271301-Barbell-Bent-Over-Row_Back-FIX_720.gif",
      descripcion: "Inclinado hacia delante con la espalda neutra, sujeta la barra y lleva el peso hacia el abdomen manteniendo los codos cerca del cuerpo.",
      consejos: "• Mantén la espalda neutra.\n• Lleva el codo hacia atrás.\n• No redondees la espalda.",
      errores: "• Redondees la espalda.\n• Utilices impulso.\n• Levantes el torso de forma excesiva.",
      musculosPrincipales: ["Dorsal ancho", "Trapecio"],
      musculosSecundarios: ["Bíceps", "Romboides"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Barra"],
      tipoCarga: "barra_larga",
      intensidadMuscular: {
        Espalda: 90,
        Bíceps: 40,
      },
    },
    {
      id: "remo-mancuerna-una-mano",
      nombre: "Remo con mancuerna a una mano",
      grupo: "Espalda",
      categoria: "Remo",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Row.gif",
      descripcion: "Con una mano apoyada en un banco o muslo, tira de la mancuerna hacia el abdomen manteniendo la columna estable y activando la espalda y el bíceps.",
      consejos: "• Mantén la espalda recta.\n• Lleva el codo hacia atrás.\n• Activa la escápula al final del movimiento.",
      errores: "• Redondees la espalda.\n• Muevas el torso.\n• Utilices impulso.",
      musculosPrincipales: ["Dorsal ancho", "Trapecio"],
      musculosSecundarios: ["Bíceps", "Romboides"],
      series: 4,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Mancuerna", "Banco"],
      tipoCarga: "una_mancuerna",
      intensidadMuscular: {
        Espalda: 85,
        Bíceps: 45,
      },
    },
    {
      id: "press-cerrado-mancuernas",
      nombre: "Press cerrado con mancuernas",
      grupo: "Tríceps",
      categoria: "Press",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/36811301-Dumbbell-Squeeze-Bench-Press_Chest_720.gif",
      descripcion: "Tumbado o sentado, presiona las mancuernas con un agarre más cerrado y mantén los codos cerca para trabajar especialmente el tríceps.",
      consejos: "• Mantén los codos cerca del cuerpo.\n• Controla la bajada.\n• No abres excesivamente los brazos.",
      errores: "• Abres demasiado los codos.\n• Usas impulso.\n• No controlas la bajada.",
      musculosPrincipales: ["Tríceps"],
      musculosSecundarios: ["Pectoral", "Deltoides anterior"],
      series: 3,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Banco", "Mancuernas"],
      tipoCarga: "dos_mancuernas",
      intensidadMuscular: {
        Tríceps: 90,
        Pecho: 35,
      },
    },
    {
      id: "flexiones-suelo", nombre: "Flexiones en el suelo", grupo: "Pecho", categoria: "Empuje",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Push-Up.gif",
      descripcion: "Desde una posicion de plancha, baja el pecho al suelo y empuja para volver arriba.",
      consejos: "Mantén el cuerpo alineado y controla la bajada.", errores: "No dejes caer la cadera ni abras demasiado los codos.",
      musculosPrincipales: ["Pectoral"], musculosSecundarios: ["Tríceps", "Deltoides anterior", "Core"],
      series: 3, reps: "8-15", dia: null, dificultad: "facil", material: ["Peso corporal"], tipoCarga: null,
      intensidadMuscular: { Pecho: 85, "Tríceps": 50 },
    },
    {
      id: "cruce-poleas", nombre: "Cruce de poleas", grupo: "Pecho", categoria: "Aislamiento",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Crossover.gif",
      descripcion: "Junta las manos delante del pecho con una ligera flexion de codos.", consejos: "Controla el estiramiento y aprieta el pecho al juntar las manos.", errores: "No uses impulso ni conviertas el movimiento en un press.",
      musculosPrincipales: ["Pectoral"], musculosSecundarios: ["Deltoides anterior"], series: 3, reps: "10-15", dia: null, dificultad: "media", material: ["Poleas"], tipoCarga: null, intensidadMuscular: { Pecho: 90 },
    },
    {
      id: "jalon-polea-al-pecho", nombre: "Jalón al pecho en polea", grupo: "Espalda", categoria: "Jalón",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif",
      descripcion: "Sentado en la máquina de jalón, coloca los muslos bajo los soportes y sujeta las empuñaduras anchas con las palmas enfrentadas. Mantén el pecho elevado y el torso estable, con una ligera inclinación hacia atrás. Lleva los codos hacia abajo y ligeramente hacia los lados, acercando las empuñaduras a la parte superior del pecho. Controla la subida hasta extender los brazos sin perder la tensión muscular. No utilices impulso ni tires detrás de la nuca.",
      consejos: "• Sujeta las empuñaduras anchas con las palmas enfrentadas y mantén las muñecas neutras.\n• Mantén el pecho elevado y lleva los codos hacia abajo y hacia los lados.\n• Controla la subida sin perder la tensión.",
      errores: "• No gires las manos para convertir el agarre en pronado.\n• No te balancees ni tires detrás de la nuca.\n• No encojas los hombros ni uses impulso.",
      musculosPrincipales: ["Dorsal ancho"], musculosSecundarios: ["Bíceps", "Trapecio"], series: 3, reps: "8-12", dia: null, dificultad: "facil", material: ["Polea alta"], tipoCarga: null, intensidadMuscular: { Espalda: 90, "Bíceps": 40 },
    },
    {
      id: "remo-sentado-polea", nombre: "Remo sentado en polea", grupo: "Espalda", categoria: "Remo",
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/26611301-Cable-Seated-Row-with-V-bar_Back_720.gif",
      descripcion: "Sentado frente a la polea, sujeta el accesorio en V con las palmas enfrentadas. Mantén el torso estable y la espalda neutra. Lleva los codos hacia atrás, cerca del cuerpo, acercando el agarre hacia la zona del abdomen. Aprieta la musculatura de la espalda y regresa lentamente a la posición inicial, controlando la extensión de los brazos.",
      consejos: "• Sujeta el accesorio en V con las palmas enfrentadas.\n• Mantén los codos cerca del cuerpo y los hombros bajos.\n• Controla la vuelta sin balancear el torso.",
      errores: "• No redondees la espalda.\n• No abras los codos ni eleves los hombros en exceso.\n• No te impulses inclinando el torso.",
      musculosPrincipales: ["Dorsal ancho", "Romboides"], musculosSecundarios: ["Bíceps", "Trapecio"], series: 3, reps: "8-12", dia: null, dificultad: "facil", material: ["Polea baja"], tipoCarga: null, intensidadMuscular: { Espalda: 90, "Bíceps": 40 },
    },
    {
      id: "face-pull-polea", nombre: "Face pull en polea", grupo: "Hombro", categoria: "Tirón",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Face-Pull.gif",
      descripcion: "Tira de la cuerda hacia la cara con los codos abiertos y junta las escapulas.", consejos: "Usa una carga ligera y mantén los codos elevados.", errores: "No arquees la espalda ni tires hacia el pecho.",
      musculosPrincipales: ["Deltoides posterior"], musculosSecundarios: ["Trapecio", "Romboides"], series: 3, reps: "12-15", dia: null, dificultad: "facil", material: ["Polea", "Cuerda"], tipoCarga: null, intensidadMuscular: { Hombro: 75, Trapecio: 60 },
    },
    {
      id: "sentadilla-barra", nombre: "Sentadilla con barra", grupo: "Pierna", categoria: "Compuesto",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/BARBELL-SQUAT.gif",
      descripcion: "Flexiona caderas y rodillas con control y vuelve a subir manteniendo el tronco firme.", consejos: "Mantén las rodillas alineadas con los pies.", errores: "No redondees la espalda ni rebotes al fondo.",
      musculosPrincipales: ["Cuádriceps", "Glúteos"], musculosSecundarios: ["Isquiotibiales", "Core"], series: 3, reps: "6-10", dia: null, dificultad: "media", material: ["Barra", "Rack"], tipoCarga: "barra_larga", intensidadMuscular: { Pierna: 90, "Glúteos": 75 },
    },
    {
      id: "extension-cuadriceps-maquina", nombre: "Extensión de cuádriceps en máquina", grupo: "Pierna", categoria: "Aislamiento",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif",
      descripcion: "Sentado, extiende las rodillas de forma controlada y baja el peso lentamente.", consejos: "Ajusta el respaldo y mantén la espalda apoyada.", errores: "No balancees el cuerpo ni bloquees bruscamente las rodillas.",
      musculosPrincipales: ["Cuádriceps"], musculosSecundarios: [], series: 3, reps: "10-15", dia: null, dificultad: "facil", material: ["Máquina"], tipoCarga: null, intensidadMuscular: { Pierna: 90 },
    },
    {
      id: "curl-femoral-sentado", nombre: "Curl femoral sentado", grupo: "Pierna", categoria: "Aislamiento",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/08/Seated-Leg-Curl.gif",
      descripcion: "Flexiona las rodillas llevando los talones hacia abajo y regresa lentamente.", consejos: "Mantén la cadera apoyada y controla ambas fases.", errores: "No levantes la cadera ni uses impulso.",
      musculosPrincipales: ["Isquiotibiales"], musculosSecundarios: ["Gemelos"], series: 3, reps: "10-15", dia: null, dificultad: "facil", material: ["Máquina"], tipoCarga: null, intensidadMuscular: { Pierna: 85 },
    },
    {
      id: "hip-thrust-barra", nombre: "Hip thrust con barra", grupo: "Glúteo", categoria: "Compuesto",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Hip-Thrust.gif",
      descripcion: "Con la espalda alta apoyada en un banco, eleva la cadera hasta extenderla y baja con control.", consejos: "Contrae los glúteos arriba y mantén las costillas recogidas.", errores: "No hiperextiendas la zona lumbar.",
      musculosPrincipales: ["Glúteos"], musculosSecundarios: ["Isquiotibiales"], series: 3, reps: "8-12", dia: null, dificultad: "media", material: ["Barra", "Banco"], tipoCarga: "barra_larga", intensidadMuscular: { "Glúteos": 90, Pierna: 45 },
    },
    {
      id: "plancha-frontal", nombre: "Plancha frontal", grupo: "Abdominales", categoria: "Core",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/plank.gif",
      descripcion: "Apoyado sobre antebrazos y pies, mantén el cuerpo alineado y el abdomen activo.", consejos: "Respira con normalidad y mantén la cadera estable.", errores: "No hundas la zona lumbar ni eleves demasiado la cadera.",
      musculosPrincipales: ["Core", "Recto abdominal"], musculosSecundarios: ["Glúteos", "Hombros"], series: 3, reps: "20-45 s", dia: null, dificultad: "facil", material: ["Peso corporal"], tipoCarga: null, intensidadMuscular: { Abdominales: 85 },
    },
    {
      id: "dead-bug", nombre: "Dead bug", grupo: "Abdominales", categoria: "Core",
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/05/Dead-Bug.gif",
      descripcion: "Boca arriba, extiende un brazo y la pierna contraria manteniendo la zona lumbar estable.", consejos: "Muévete despacio y conserva la espalda baja apoyada.", errores: "No arquees la espalda al extender las extremidades.",
      musculosPrincipales: ["Core", "Recto abdominal"], musculosSecundarios: ["Oblicuos"], series: 3, reps: "8-12 por lado", dia: null, dificultad: "facil", material: ["Peso corporal"], tipoCarga: null, intensidadMuscular: { Abdominales: 80 },
    },
  ];

  const exerciseGifUrls = {
    "Dumbbell-Floor-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/10/Close-Grip-Dumbbell-Press.gif",
    "Incline-dumbbell-Fly": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-dumbbell-Fly.gif",
    "Dumbbell-One-Arm-Shoulder-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-One-Arm-Shoulder-Press.gif",
    "Dumbbell-Scaption": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-Scaption.gif",
    "Dumbbell-Cuban-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/04/dumbbell-cuban-press-.gif",
    "Dumbbell-W-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-W-Press.gif",
    "Incline-Dumbbell-Y-Raise": "https://fitnessprogramer.com/wp-content/uploads/2021/10/Incline-Dumbbell-Y-Raise.gif",
    "Dumbbell-Incline-T-Raise": "https://fitnessprogramer.com/wp-content/uploads/2021/09/Dumbbell-Incline-T-Raise.gif",
    "Dumbbell-Renegade-Row": "https://fitnessprogramer.com/wp-content/uploads/2021/01/dumbbell-renegade-row-1.gif",
    "Incline-Dumbbell-Hammer-Row": "https://fitnessprogramer.com/wp-content/uploads/2021/02/45-Degree-Incline-Row.gif",
    "dumbbell-sumo-squat": "https://fitnessprogramer.com/wp-content/uploads/2021/02/dumbbell-sumo-squat.gif",
    "Dumbbell-Goblet-Squat": "https://fitnessprogramer.com/wp-content/uploads/2023/01/Dumbbell-Goblet-Squat.gif",
    "Dumbell-reverse-lunge": "https://fitnessprogramer.com/wp-content/uploads/2022/09/Dumbell-reverse-lunge.gif",
    "Dumbbell-Walking-Lunge": "https://fitnessprogramer.com/wp-content/uploads/2023/09/dumbbell-lunges.gif",
    "Dumbeel-Step-Up": "https://fitnessprogramer.com/wp-content/uploads/2021/12/Dumbeel-Step-Up.gif",
    "Dumbbell-Glute-Bridge": "https://fitnessprogramer.com/wp-content/uploads/2022/01/Dumbbell-Glute-Bridge.gif",
    "Dumbbell-Sumo-Deadlift": "https://fitnessprogramer.com/wp-content/uploads/2023/09/dumbbell-sumo-deadlift.gif",
    "Dumbbell-Straight-Leg-Deadlift": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Dumbbell-Straight-Leg-Deadlift.gif",
    "Dumbbell-Single-Leg-Deadlift": "https://fitnessprogramer.com/wp-content/uploads/2022/09/Dumbbell-Single-Leg-Deadlift.gif",
    "Standing-Calf-Raise-With-Dumbbell": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Calf-Raise.gif",
    "Dumbbell-Seated-One-Leg-Calf-Raise": "https://fitcron.com/wp-content/uploads/2021/04/04001301-Dumbbell-Seated-One-Leg-Calf-Raise_calves_720.gif",
    "Farmers-walk_Cardio": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Farmers-walk_Cardio.gif",
    "Dumbbell-Side-Bend": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Dumbbell-Side-Bend.gif",
    "Spider-Curl-Dumbbell": "https://cdn.jsdelivr.net/gh/JahelCuadrado/ExerciseGymGifsDB@v1.1.0/biceps/dumbbell-reverse-spider-curl.gif",
    "Incline-Dumbbell-Triceps-Extension": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Dumbbell-Incline-Two-Arm-Extension.gif",
    "Alternating-Dumbbell-Arnold-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Arnold-Press.gif",
    "One-Arm-Dumbbell-Row": "https://fitnessprogramer.com/wp-content/uploads/2021/10/Dumbbell-Bent-Over-Reverse-Row.gif",
    "Neutral-Grip-Dumbbell-Floor-Press": "https://fitnessprogramer.com/wp-content/uploads/2021/10/Single-Dumbbell-Close-grip-Press.gif",
    "Dumbbell-Deadlift": "https://fitsmove.com/videos/0300-nUwVh7b.gif",
    "One-Arm-Dumbbell-Lateral-Raise": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Leaning-Single-Arm-Dumbbell-Lateral-Raise.gif",
    "Dumbbell-Side-Lunge": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Side-Lunge-Stretch.gif",
  };

  exerciseDatabase.push(
    ...[
      ["press-suelo-mancuernas","Press de suelo con mancuernas","Pecho","Press","Dumbbell-Floor-Press","dos_mancuernas",["Pectoral","Tríceps"],["Mancuernas"]],
      ["aperturas-inclinadas-mancuernas","Aperturas inclinadas con mancuernas","Pecho","Aislamiento","Incline-dumbbell-Fly","dos_mancuernas",["Pectoral superior"],["Banco inclinado","Mancuernas"]],
      ["press-hombro-unilateral","Press de hombro a una mano","Hombro","Press","Dumbbell-One-Arm-Shoulder-Press","una_mancuerna",["Deltoides","Tríceps"],["Mancuerna"]],
      ["elevacion-scapcion-mancuernas","Elevación en plano escapular","Hombro","Estabilidad","Dumbbell-Scaption","dos_mancuernas",["Deltoides","Manguito rotador"],["Mancuernas"]],
      ["press-cubano-mancuernas","Press cubano con mancuernas","Hombro","Estabilidad","Dumbbell-Cuban-Press","dos_mancuernas",["Deltoides posterior","Manguito rotador"],["Mancuernas"]],
      ["press-w-mancuernas","Press W con mancuernas","Hombro","Estabilidad","Dumbbell-W-Press","dos_mancuernas",["Deltoides","Manguito rotador"],["Banco","Mancuernas"]],
      ["elevacion-y-inclinada","Elevación Y en banco inclinado","Espalda","Estabilidad","Incline-Dumbbell-Y-Raise","dos_mancuernas",["Trapecio inferior","Deltoides posterior"],["Banco inclinado","Mancuernas"]],
      ["elevacion-t-inclinada","Elevación T en banco inclinado","Espalda","Estabilidad","Dumbbell-Incline-T-Raise","dos_mancuernas",["Deltoides posterior","Romboides"],["Banco inclinado","Mancuernas"]],
      ["remo-renegado","Remo renegado con mancuernas","Espalda","Remo","Dumbbell-Renegade-Row","dos_mancuernas",["Dorsal","Core"],["Mancuernas"]],
      ["remo-martillo-inclinado","Remo martillo en banco inclinado","Espalda","Remo","Incline-Dumbbell-Hammer-Row","dos_mancuernas",["Dorsal","Romboides"],["Banco inclinado","Mancuernas"]],
      ["sentadilla-sumo-mancuerna","Sentadilla sumo con mancuerna","Pierna","Compuesto","dumbbell-sumo-squat","una_mancuerna",["Cuádriceps","Glúteos","Aductores"],["Mancuerna"]],
      ["sentadilla-goblet","Sentadilla goblet con mancuerna","Pierna","Compuesto","Dumbbell-Goblet-Squat","una_mancuerna",["Cuádriceps","Glúteos"],["Mancuerna"]],
      ["zancada-atras-mancuernas","Zancada hacia atrás con mancuernas","Pierna","Unilateral","Dumbell-reverse-lunge","dos_mancuernas",["Cuádriceps","Glúteos"],["Mancuernas"]],
      ["zancada-caminando-mancuernas","Zancadas caminando con mancuernas","Pierna","Unilateral","Dumbbell-Walking-Lunge","dos_mancuernas",["Cuádriceps","Glúteos"],["Mancuernas"]],
      ["step-up-mancuernas","Subida al banco con mancuernas","Pierna","Unilateral","Dumbeel-Step-Up","dos_mancuernas",["Cuádriceps","Glúteos"],["Banco","Mancuernas"]],
      ["puente-gluteo-mancuerna","Puente de glúteo con mancuerna","Glúteo","Compuesto","Dumbbell-Glute-Bridge","una_mancuerna",["Glúteos"],["Mancuerna"]],
      ["peso-muerto-sumo-mancuerna","Peso muerto sumo con mancuerna","Pierna","Bisagra de cadera","Dumbbell-Sumo-Deadlift","una_mancuerna",["Glúteos","Isquiotibiales"],["Mancuerna"]],
      ["peso-muerto-pierna-recta-mancuernas","Peso muerto con piernas semirrígidas","Pierna","Bisagra de cadera","Dumbbell-Straight-Leg-Deadlift","dos_mancuernas",["Isquiotibiales","Glúteos"],["Mancuernas"]],
      ["peso-muerto-una-pierna-mancuerna","Peso muerto a una pierna con mancuerna","Pierna","Unilateral","Dumbbell-Single-Leg-Deadlift","una_mancuerna",["Isquiotibiales","Glúteos"],["Mancuerna"]],
      ["gemelos-de-pie-unilateral","Elevación unilateral de gemelos de pie con mancuerna","Pierna","Gemelo","Standing-Calf-Raise-With-Dumbbell","una_mancuerna",["Gemelos","Sóleo"],["Mancuerna"]],
      ["gemelos-sentado-unilateral","Elevación unilateral de gemelos sentado con mancuerna","Pierna","Gemelo","Dumbbell-Seated-One-Leg-Calf-Raise","una_mancuerna",["Gemelos","Sóleo"],["Banco","Mancuerna"]],
      ["paseo-granjero-mancuernas","Paseo del granjero con mancuernas","Antebrazo","Agarre y core","Farmers-walk_Cardio","dos_mancuernas",["Agarre","Core","Trapecio"],["Mancuernas"]],
      ["flexion-lateral-mancuerna","Flexión lateral con mancuerna","Abdominales","Core","Dumbbell-Side-Bend","una_mancuerna",["Oblicuos"],["Mancuerna"]],
      ["curl-arana-banco-inclinado","Curl araña en banco inclinado","Bíceps","Aislamiento","Spider-Curl-Dumbbell","dos_mancuernas",["Bíceps"],["Banco inclinado","Mancuernas"]],
      ["extension-triceps-inclinada","Extensión de tríceps en banco inclinado","Tríceps","Aislamiento","Incline-Dumbbell-Triceps-Extension","dos_mancuernas",["Tríceps"],["Banco inclinado","Mancuernas"]],
      ["press-arnold-alternado","Press Arnold alternado","Hombro","Press","Alternating-Dumbbell-Arnold-Press","dos_mancuernas",["Deltoides","Tríceps"],["Mancuernas"]],
      ["remo-apoyado-unilateral-banco","Remo unilateral con apoyo en banco","Espalda","Remo","One-Arm-Dumbbell-Row","una_mancuerna",["Dorsal","Romboides"],["Banco","Mancuerna"]],
      ["press-neutro-suelo","Press neutro con mancuernas en el suelo","Pecho","Press","Neutral-Grip-Dumbbell-Floor-Press","dos_mancuernas",["Pectoral","Tríceps"],["Mancuernas"]],
      ["peso-muerto-mancuernas","Peso muerto con mancuernas","Pierna","Bisagra de cadera","Dumbbell-Deadlift","dos_mancuernas",["Glúteos","Isquiotibiales"],["Mancuernas"]],
      ["elevacion-lateral-unilateral","Elevación lateral a una mano con apoyo","Hombro","Aislamiento","One-Arm-Dumbbell-Lateral-Raise","una_mancuerna",["Deltoides lateral"],["Mancuerna"]],
      ["zancada-lateral-mancuerna","Zancada lateral con mancuerna","Pierna","Unilateral","Dumbbell-Side-Lunge","una_mancuerna",["Cuádriceps","Glúteos","Aductores"],["Mancuerna"]],
    ].map(([id,nombre,grupo,categoria,archivo,tipoCarga,musculos,material]) => ({
      id, nombre, grupo, categoria,
      urlGif: exerciseGifUrls[archivo],
      descripcion: `Ejecuta ${nombre.toLocaleLowerCase("es")} con movimiento controlado y una carga que puedas manejar con buena técnica.`,
      consejos: "Mantén una postura estable y controla tanto la subida como la bajada.",
      errores: "Evita el impulso y detén la serie si pierdes la técnica.",
      musculosPrincipales: musculos, musculosSecundarios: [], series: 3, reps: "8-12", dia: null,
      dificultad: "media", material, tipoCarga,
      intensidadMuscular: { [grupo]: 80 },
    })),
  );

  const detallesGemelos = {
    "gemelos-de-pie-unilateral": {
      descripcion: "De pie, sujeta una mancuerna con una mano y apóyate con la otra para mantener el equilibrio. Eleva el talón de una pierna hasta ponerte de puntillas y baja lentamente.",
      consejos: "• Apóyate ligeramente para no perder el equilibrio.\n• Completa todo el recorrido.\n• Haz una pausa breve arriba y cambia de pierna.",
      errores: "• No rebotes en la parte baja.\n• No acortes el recorrido.\n• No te impulses con el brazo de apoyo.",
      musculosPrincipales: ["Gemelos"],
      musculosSecundarios: ["Sóleo"],
      series: 3,
      reps: "12-20 por lado",
      dificultad: "facil",
      material: ["Mancuerna"],
      intensidadMuscular: { Gemelos: 90, Sóleo: 65 },
    },
    "gemelos-sentado-unilateral": {
      descripcion: "Sentado en un banco, coloca una mancuerna sobre el muslo, justo encima de la rodilla. Eleva el talón de una pierna apoyando el antepié y baja con control antes de cambiar de lado.",
      consejos: "• Mantén la mancuerna estable sobre el muslo.\n• Sube el talón todo lo posible sin despegar el antepié.\n• Pausa arriba y controla la bajada.",
      errores: "• No rebotes ni uses impulso.\n• No muevas la mancuerna hacia la rodilla.\n• No reduzcas el recorrido.",
      musculosPrincipales: ["Sóleo", "Gemelos"],
      musculosSecundarios: [],
      series: 3,
      reps: "12-20 por lado",
      dificultad: "facil",
      material: ["Banco", "Mancuerna"],
      intensidadMuscular: { Sóleo: 85, Gemelos: 75 },
    },
  };
  exerciseDatabase.forEach((ejercicio) => {
    if (detallesGemelos[ejercicio.id])
      Object.assign(ejercicio, detallesGemelos[ejercicio.id]);
  });

  const gifsEjerciciosMaquina = {
    "press-pecho-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Chest-Press-Machine.gif",
    "aperturas-peck-deck": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pec-Deck-Fly.gif",
    "press-inclinado-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Chest-Press-Machine.gif",
    "press-hombros-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Shoulder-Press.gif",
    "elevacion-lateral-polea": "https://fitnessprogramer.com/wp-content/uploads/2021/07/one-arm-Cable-Lateral-Raise.gif",
    "aperturas-inversas-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Rear-Delt-Machine-Flys.gif",
    "extension-triceps-polea": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pushdown.gif",
    "extension-triceps-polea-sobre-cabeza": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Cable-Rope-Overhead-Triceps-Extension.gif",
    "extension-triceps-polea-unilateral": "https://fitnessprogramer.com/wp-content/uploads/2022/11/One-arm-triceps-pushdown.gif",
    "patada-triceps-polea-baja": "https://fitnessprogramer.com/wp-content/uploads/2022/10/Low-Cable-Tricep-Kickback.gif",
    "curl-biceps-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Preacher-Curl.gif",
    "curl-biceps-polea": "https://fitnessprogramer.com/wp-content/uploads/2021/02/cable-curl.gif",
    "curl-biceps-polea-unilateral": "https://fitnessprogramer.com/wp-content/uploads/2021/02/One-Arm-Cable-Curl.gif",
    "remo-pecho-apoyado-maquina": "https://fitnessprogramer.com/wp-content/uploads/2022/02/Plate-Loaded-Seated-Row.gif",
    "prensa-piernas-maquina": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif",
    "prensa-horizontal": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Lever-Horizontal-Leg-Press.gif",
    "prensa-piernas-45": "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif",
    "sentadilla-hack-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/Sled-Hack-Squat.gif",
    "gemelo-sentado-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Seated-Calf-Raise.gif",
    "extension-cuadriceps-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif",
    "curl-femoral-sentado": "https://fitnessprogramer.com/wp-content/uploads/2021/08/Seated-Leg-Curl.gif",
    "patada-gluteo-polea": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Cable-Donkey-Kickback.gif",
    "abductores-maquina": "https://fitnessprogramer.com/wp-content/uploads/2021/02/HiP-ABDUCTION-MACHINE.gif",
    "gemelos-prensa-piernas": "https://fitnessprogramer.com/wp-content/uploads/2021/05/Leg-Press-Calf-Raise.gif",
    "aductores-maquina": "https://fitcron.com/wp-content/uploads/2021/04/05981301-Lever-Seated-Hip-Adduction_Thighs_720.gif",
  };

  const ejerciciosDeMaquina = [
    ["press-pecho-maquina", "Press de pecho en máquina", "Pecho", "Press", ["Máquina de press de pecho"], ["Pectoral", "Tríceps", "Deltoides anterior"], "Sentado y con la espalda apoyada, empuja las asas al frente y vuelve despacio hasta una posición cómoda.", "Ajusta el asiento para que las asas queden a la altura del pecho. Mantén los hombros apoyados.", "No bloquees los codos ni despegues la espalda del respaldo.", "8-12"],
    ["aperturas-peck-deck", "Aperturas en peck deck", "Pecho", "Apertura", ["Máquina peck deck"], ["Pectoral"], "Con los brazos apoyados en las almohadillas, acerca los codos delante del pecho y regresa controlando el estiramiento.", "Regula el asiento para que los brazos queden a la altura del pecho. Usa un recorrido cómodo.", "No rebotes ni fuerces el estiramiento de los hombros.", "10-15"],
    ["press-inclinado-maquina", "Press inclinado en máquina", "Pecho", "Press", ["Máquina de press inclinado"], ["Pectoral superior", "Tríceps", "Deltoides anterior"], "Empuja las asas en diagonal hacia arriba desde el pecho y vuelve lentamente.", "Ajusta el asiento para que las asas comiencen a la altura de la parte alta del pecho.", "No arquees la espalda ni bajes más allá de un rango cómodo.", "8-12"],
    ["press-hombros-maquina", "Press de hombros en máquina", "Hombro", "Press", ["Máquina de press de hombros"], ["Deltoides", "Tríceps"], "Sentado con la espalda apoyada, empuja las asas hacia arriba y baja con control hasta la altura de los hombros.", "Ajusta el asiento y mantén las muñecas alineadas con los antebrazos.", "No arquees la zona lumbar ni bloquees los codos.", "8-12"],
    ["elevacion-lateral-polea", "Elevación lateral en polea", "Hombro", "Aislamiento", ["Polea baja", "Tirador individual"], ["Deltoides medio"], "De lado a la polea baja, eleva el brazo lateralmente hasta la altura del hombro y desciende despacio.", "Usa poco peso, mantén el codo ligeramente flexionado y el tronco quieto.", "No te inclines ni uses impulso para iniciar la repetición.", "12-15 por lado"],
    ["aperturas-inversas-maquina", "Aperturas inversas en máquina", "Hombro", "Aislamiento", ["Máquina peck deck"], ["Deltoides posterior", "Romboides"], "Sentado mirando al respaldo, abre los brazos hacia los lados y vuelve lentamente.", "Ajusta las asas para que queden a la altura de los hombros y mantén el pecho apoyado.", "No encojas los hombros ni uses impulso.", "12-15"],
    ["extension-triceps-polea", "Extensión de tríceps en polea", "Tríceps", "Aislamiento", ["Polea alta", "Barra recta"], ["Tríceps"], "Con los codos pegados al cuerpo, empuja el agarre hacia abajo y regresa hasta flexionar los codos.", "Mantén el torso quieto y termina el movimiento extendiendo los codos.", "No balancees el cuerpo ni separes los codos del torso.", "10-15"],
    ["extension-triceps-polea-sobre-cabeza", "Extensión de tríceps sobre la cabeza en polea", "Tríceps", "Aislamiento", ["Polea", "Cuerda"], ["Tríceps (cabeza larga)"], "De espaldas a la polea, lleva la cuerda por detrás de la cabeza y extiende los codos hacia delante.", "Mantén los codos apuntando al frente y el abdomen firme.", "No arquees la espalda ni abras los codos en exceso.", "10-15"],
    ["extension-triceps-polea-unilateral", "Extensión unilateral de tríceps en polea", "Tríceps", "Aislamiento", ["Polea alta", "Tirador individual"], ["Tríceps"], "Con un brazo junto al torso, extiende el codo hacia abajo y vuelve con control.", "Trabaja ambos lados con el mismo recorrido y carga.", "No gires el torso ni muevas el hombro para ayudar.", "10-15 por lado"],
    ["patada-triceps-polea-baja", "Patada de tríceps en polea baja", "Tríceps", "Aislamiento", ["Polea baja", "Tirador individual"], ["Tríceps"], "De pie frente a la polea baja, inclina ligeramente el torso desde la cadera y fija el codo junto al cuerpo. Extiende el antebrazo hacia atrás y vuelve con control.", "Mantén la espalda neutra, el codo estable y usa una carga ligera que puedas controlar.", "No balancees el brazo ni gires el torso; mueve solo el antebrazo.", "10-15 por lado"],
    ["curl-biceps-maquina", "Curl de bíceps en máquina", "Bíceps", "Curl", ["Máquina de curl de bíceps"], ["Bíceps", "Braquial"], "Con los brazos apoyados en el soporte, flexiona los codos para acercar las manos a los hombros y baja lentamente.", "Ajusta el asiento para que los codos coincidan con el eje de giro de la máquina.", "No despegues los brazos del apoyo ni dejes caer el peso.", "10-15"],
    ["curl-biceps-polea", "Curl de bíceps en polea", "Bíceps", "Curl", ["Polea baja", "Barra recta"], ["Bíceps", "Braquial"], "De pie frente a la polea baja, flexiona los codos para llevar el agarre hacia los hombros y baja despacio.", "Mantén los codos cerca del cuerpo y el torso estable.", "No balancees la espalda ni adelantes los codos.", "10-15"],
    ["curl-biceps-polea-unilateral", "Curl unilateral de bíceps en polea", "Bíceps", "Curl", ["Polea baja", "Tirador individual"], ["Bíceps"], "Con el brazo junto al cuerpo, flexiona el codo llevando el tirador hacia el hombro y desciende con control.", "Mantén el hombro quieto y repite el mismo número de veces por lado.", "No gires el torso ni uses impulso.", "10-15 por lado"],
    ["remo-pecho-apoyado-maquina", "Remo con pecho apoyado en máquina", "Espalda", "Remo", ["Máquina de remo"], ["Dorsal ancho", "Romboides", "Bíceps"], "Con el pecho apoyado, tira de las asas hacia el torso y vuelve hasta estirar los brazos sin perder la postura.", "Mantén el pecho en el soporte y lleva los codos hacia atrás.", "No te separes del apoyo ni encojas los hombros.", "8-12"],
    ["prensa-piernas-maquina", "Prensa de piernas", "Pierna", "Compuesto", ["Máquina de prensa de piernas"], ["Cuádriceps", "Glúteos"], "Desbloquea la plataforma, baja flexionando las rodillas hasta un recorrido cómodo y empuja para volver sin bloquearlas.", "Mantén toda la espalda apoyada y las rodillas alineadas con los pies.", "No despegues la pelvis del respaldo ni bloquees las rodillas.", "8-12"],
    ["prensa-horizontal", "Prensa de piernas horizontal", "Pierna", "Compuesto", ["Máquina de prensa horizontal"], ["Cuádriceps", "Glúteos"], "Sentado y con la espalda apoyada, empuja la plataforma horizontal al frente y vuelve lentamente hasta una flexión cómoda de rodillas.", "Ajusta el asiento para iniciar con las rodillas flexionadas y coloca los pies a la anchura de las caderas.", "No despegues la pelvis del respaldo, juntes las rodillas ni las bloquees al extender.", "8-12"],
    ["prensa-piernas-45", "Prensa de piernas inclinada a 45°", "Pierna", "Compuesto", ["Prensa inclinada a 45°"], ["Cuádriceps", "Glúteos", "Isquiotibiales"], "En la prensa inclinada, baja la plataforma flexionando las rodillas hasta un recorrido cómodo y empújala con todo el pie.", "Ajusta el respaldo y los topes de seguridad; mantén la espalda y la pelvis apoyadas y las rodillas en línea con los pies.", "No permitas que la pelvis se despegue, que las rodillas colapsen hacia dentro ni las bloquees arriba.", "8-12"],
    ["sentadilla-hack-maquina", "Sentadilla hack en máquina", "Pierna", "Sentadilla", ["Máquina de sentadilla hack"], ["Cuádriceps", "Glúteos", "Aductores"], "Con la espalda y los hombros apoyados en la máquina, flexiona las rodillas para bajar el trineo y empuja la plataforma para volver arriba.", "Ajusta los topes de seguridad antes de empezar; mantén los talones apoyados, la espalda en el respaldo y las rodillas alineadas con los pies.", "No rebotes abajo, dejes que las rodillas se junten ni bloquees las piernas al subir.", "8-12"],
    ["patada-gluteo-polea", "Extensión de cadera en polea", "Glúteo", "Aislamiento", ["Polea baja", "Tobillera"], ["Glúteos", "Isquiotibiales"], "Con una tobillera, lleva una pierna hacia atrás desde la cadera y vuelve lentamente sin mover el tronco.", "Sujétate al soporte y usa un recorrido controlado.", "No arquees la zona lumbar ni gires la pelvis.", "10-15 por lado"],
    ["abductores-maquina", "Abducción de cadera en máquina", "Glúteo", "Aislamiento", ["Máquina de abductores/aductores"], ["Glúteo medio", "Glúteo menor"], "Sentado, separa las rodillas contra las almohadillas y vuelve despacio a la posición inicial.", "Ajusta el respaldo y mantén la pelvis estable.", "No rebotes ni uses un recorrido que moleste la cadera.", "12-15"],
    ["aductores-maquina", "Aducción de cadera en máquina", "Pierna", "Aislamiento", ["Máquina de abductores/aductores"], ["Aductores"], "Sentado, junta las piernas contra las almohadillas y vuelve despacio a la posición inicial.", "Ajusta las almohadillas a la parte interior de los muslos y mantén la espalda apoyada.", "No rebotes ni uses un recorrido que moleste la cadera.", "12-15"],
    ["gemelos-prensa-piernas", "Elevación de gemelos en prensa", "Pierna", "Aislamiento", ["Máquina de prensa de piernas"], ["Gemelos", "Sóleo"], "Con las piernas casi extendidas y los antepiés apoyados, baja los talones y luego empuja la plataforma con las puntas.", "Usa un recorrido cómodo y pausa un instante arriba.", "No bloquees las rodillas ni rebotes en la parte baja.", "12-20"],
    ["gemelo-sentado-maquina", "Gemelo sentado en máquina", "Pierna", "Gemelo", ["Máquina de gemelo sentado"], ["Sóleo", "Gemelos"], "Sentado con las rodillas flexionadas bajo el cojín, eleva los talones empujando con los antepiés y bájalos lentamente hasta estirar los gemelos.", "Coloca el cojín justo por encima de las rodillas, usa todo el recorrido cómodo y haz una pausa breve arriba.", "No rebotes abajo, acortes el movimiento ni levantes las rodillas para ayudarte.", "12-20"],
  ].map(([id, nombre, grupo, categoria, material, musculosPrincipales, descripcion, consejos, errores, reps]) => ({
    id, nombre, grupo, categoria, material, musculosPrincipales, musculosSecundarios: [],
    descripcion, consejos, errores, series: 3, reps, dia: null, dificultad: "facil",
    tipoCarga: null, intensidadMuscular: { [grupo]: 85 }, urlGif: gifsEjerciciosMaquina[id],
  }));
  exerciseDatabase.push(...ejerciciosDeMaquina);
  exerciseDatabase.push(
    {
      id: "bicicleta-estatica",
      nombre: "Bicicleta estática (resistencia baja)",
      grupo: "Calentamiento",
      categoria: "Cardio",
      material: ["Bicicleta estática"],
      musculosPrincipales: [],
      musculosSecundarios: [],
      descripcion: "Pedalea durante cinco minutos con una resistencia baja y un ritmo cómodo.",
      consejos: "Ajusta el sillín para que la rodilla conserve una ligera flexión al bajar el pedal.",
      errores: "No aumentes la resistencia ni fuerces un ritmo intenso durante el calentamiento.",
      series: 1,
      reps: "5 min",
      dia: null,
      dificultad: "facil",
      tipoCarga: null,
      intensidadMuscular: {},
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2022/02/Stationary-Bike-Run.gif",
    },
    {
      id: "press-banca-barra",
      nombre: "Press banca con barra",
      grupo: "Pecho",
      categoria: "Press",
      material: ["Banco plano", "Barra larga", "Rack con seguros"],
      musculosPrincipales: ["Pectoral"],
      musculosSecundarios: ["Tríceps", "Deltoides anterior"],
      descripcion: "Tumbado en un banco horizontal, agarra la barra en pronación algo más abierta que los hombros. Baja controladamente hacia el pecho sin rebotar y empuja hasta la posición inicial.",
      consejos: "• Centra el banco bajo la barra y coloca los seguros del rack a una altura que detenga la barra si no puedes completar la repetición.\n• Apoya los pies firmes, escápulas estables y muñecas alineadas sobre los antebrazos.\n• Baja la barra con control hacia el pecho y empuja sin rebotar.\n• Exhala al empujar y mantén el recorrido cómodo.",
      errores: "• No entrenes al fallo sin seguros o sin ayuda.\n• No rebotes la barra contra el pecho ni dejes que las muñecas se doblen hacia atrás.\n• No despegues los hombros del banco ni abras los codos en exceso.",
      series: 3,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      tipoCarga: null,
      intensidadMuscular: { Pecho: 90, Tríceps: 65, Hombro: 55 },
      urlGif: "https://fitcron.com/wp-content/uploads/2021/03/00251301-Barbell-Bench-Press_Chest-FIX_720.gif",
    },
    {
      id: "curl-scott-supino-barra-z",
      nombre: "Curl Scott en supinación con barra Z",
      grupo: "Bíceps",
      categoria: "Curl",
      material: ["Banco Scott", "Barra Z"],
      musculosPrincipales: ["Bíceps braquial"],
      musculosSecundarios: ["Braquial", "Antebrazo"],
      descripcion: "Sentado en el banco Scott, apoya la parte superior de los brazos en el cojín y sujeta la barra Z con las palmas hacia arriba. Flexiona los codos para subir la barra sin despegar los brazos y bájala lentamente hasta casi extenderlos.",
      consejos: "• Ajusta el banco para que el borde del apoyo quede bajo las axilas.\n• Usa un agarre supino en la zona angulada de la barra Z, con las muñecas cómodas.\n• Mantén los brazos apoyados y sube sin impulso.\n• Baja con control y evita bloquear los codos.",
      errores: "• No despegues los brazos del apoyo ni adelantes los codos.\n• No rebotes ni estires el codo de forma brusca en la parte baja.\n• No fuerces las muñecas ni acortes el recorrido por usar demasiado peso.",
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      tipoCarga: null,
      intensidadMuscular: { Bíceps: 90 },
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/00701301-Barbell-Preacher-Curl_Upper-Arms_720.gif",
    },
    {
      id: "curl-v-polea-baja",
      nombre: "Curl de bíceps en polea baja con cuerda",
      grupo: "Bíceps",
      categoria: "Curl",
      nombresHistoricos: ["Curl en V en polea baja"],
      material: ["Polea baja", "Cuerda"],
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Antebrazo", "Braquial"],
      descripcion: "De pie frente a la polea baja, sujeta los extremos de la cuerda con las palmas enfrentadas. Flexiona los codos para acercar las manos a los hombros y vuelve a bajar con control.",
      consejos: "• Engancha una cuerda a la polea baja y sujeta un extremo con cada mano.\n• Mantén las palmas enfrentadas, las muñecas rectas y los codos junto al torso.\n• Conserva el cuerpo erguido y separa ligeramente los extremos de la cuerda al subir.\n• Controla también la bajada.",
      errores: "• No balancees el torso ni uses las piernas para impulsar el peso.\n• No adelantes los codos ni dobles las muñecas.\n• No dejes que la carga tire de los brazos al bajar.",
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      tipoCarga: null,
      intensidadMuscular: { Bíceps: 85 },
      urlGif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/rope-bicep-curls.gif",
    },
    {
      id: "curl-biceps-agarre-v",
      nombre: "Curl de bíceps en polea baja con agarre en V",
      grupo: "Bíceps",
      categoria: "Curl",
      material: ["Polea baja", "Agarre en V"],
      musculosPrincipales: ["Bíceps"],
      musculosSecundarios: ["Braquial", "Antebrazo"],
      descripcion: "De pie frente a la polea baja, sujeta el agarre en V con las palmas enfrentadas. Flexiona los codos para llevarlo hacia el pecho y vuelve a bajar de forma controlada.",
      consejos: "• Engancha el agarre en V a la polea baja antes de colocarte.\n• Mantén las palmas enfrentadas, las muñecas rectas y los codos junto al torso.\n• Conserva el cuerpo erguido y controla tanto la subida como la bajada.",
      errores: "• No balancees el torso ni uses las piernas para impulsar el peso.\n• No adelantes los codos ni dobles las muñecas.\n• No dejes que la carga tire de los brazos al bajar.",
      series: 3,
      reps: "10-15",
      dia: null,
      dificultad: "facil",
      tipoCarga: null,
      intensidadMuscular: { Bíceps: 85 },
      urlGif: "https://fitcron.com/wp-content/uploads/2021/04/18611301-Cable-Curl-with-Multipurpose-V-bar_Forearms_720.gif",
    },
    {
      id: "dominadas-asistidas",
      nombre: "Dominadas asistidas",
      grupo: "Espalda",
      categoria: "Dominada",
      urlGif: "https://static.exercisedb.dev/media/kiJ4Z2K.gif",
      descripcion: "En la máquina de asistencia, sujétate a la barra con las palmas hacia fuera y apoya las rodillas en la almohadilla. Tira llevando los codos hacia abajo y sube con control; vuelve despacio.",
      consejos: "• Selecciona la asistencia antes de subir: más kilos seleccionados hacen la dominada más fácil. Sujétate a las barras y coloca las rodillas en la almohadilla.\n• Usa las palmas hacia fuera, con las manos al ancho de los hombros o algo más. Desde los brazos extendidos de forma cómoda, tira llevando los codos hacia abajo hasta subir.\n• Baja despacio sin balancearte y espera a que la almohadilla se estabilice antes de bajarte.",
      errores: "• No te impulses con las piernas ni te balancees.\n• No tires detrás de la nuca ni fuerces los hombros al colgarte.\n• No selecciones menos asistencia de la que puedes controlar; desmonta solo cuando la almohadilla esté quieta.",
      musculosPrincipales: ["Dorsal ancho", "Bíceps"],
      musculosSecundarios: ["Romboides", "Trapecio", "Antebrazo"],
      series: 3,
      reps: "8-12",
      dia: null,
      dificultad: "media",
      material: ["Máquina de dominadas asistidas"],
      tipoCarga: null,
      progresionCargaInversa: true,
      etiquetaCargaManual: "Asistencia",
      textoCargaManualCero: "0 = sin asistencia",
      intensidadMuscular: { Espalda: 90, Bíceps: 55 },
    },
  );
  exerciseDatabase.forEach((ejercicio) => {
    ejercicio.consejos = consejosDetalladosEjercicio(ejercicio);
  });
  return exerciseDatabase;
}

function coincideRegistroEjercicio(registro, ejercicio) {
  if (registro?.exerciseId && ejercicio?.id)
    return registro.exerciseId === ejercicio.id;
  const nombre = ejercicio?.nombre || ejercicio;
  return registro?.nombre === nombre ||
    (Array.isArray(ejercicio?.nombresHistoricos) &&
      ejercicio.nombresHistoricos.includes(registro?.nombre));
}
