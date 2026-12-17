# Avisos de registro en el entrenamiento

La app avisa cuando el peso máximo de un ejercicio supera en más de un 30 % su máximo anterior válido. Si el ejercicio no tiene una sesión histórica válida, no muestra ese aviso. La persona puede revisar los datos o guardarlos igualmente. El aviso queda asociado al registro del ejercicio y no se repite al editar el historial.

En ejercicios unilaterales se pregunta si se han trabajado ambos lados. El formato actual guarda series y repeticiones, pero no identifica lado izquierdo y derecho; por eso la app no puede detectar automáticamente si falta un lado.

No se sugiere un ejercicio alternativo cuando la carga parece encajar mejor con otro movimiento. El historial no tiene relaciones fiables entre ejercicios ni una base suficiente para distinguir una confusión real de un cambio de máquina, técnica o unidad. Una sugerencia automática podría señalar el ejercicio equivocado.

En el flujo de entrenamiento, cada serie exige un valor de repeticiones y un peso antes de guardarse. Por tanto, las series vacías se rechazan durante la validación y no llegan a la finalización; al omitir un ejercicio con series parciales, la app ya pide confirmación. El editor manual del historial también valida que haya peso y repeticiones.
