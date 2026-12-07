// EmbeddingGemma, el modelo de decisión que se ejecuta en esta computadora, dentro de Chrome.
// Este archivo se ejecuta en el navegador. Nada de lo que dice la persona sale de la computadora.

/**
 * Le envía una frase al modelo de decisión de Chrome y devuelve su respuesta.
 *
 * @param phrase - Lo que dijo la persona, como "Me duele una muela".
 * @param allFloors - Todos los pisos del edificio: [ { id, number, name, description, closed } ].
 * @returns La respuesta: { id, label, confidence, probabilities }.
 */
export async function decide( phrase, allFloors ) {
	// create() prepara un modelo para una pregunta. La pregunta tiene una opción por cada piso.
	const model = await DecisionModel.create( {
		// Las frases llegan en español.
		expectedInputs: [ { type: 'text', languages: [ 'es' ] } ],
		questions: [
			{
				// El nombre de la pregunta. Chrome devuelve la respuesta con este nombre.
				id: 'destination',
				// En una pregunta de tipo choice el modelo elige una opción.
				type: 'choice',
				// Lo que el modelo tiene que averiguar sobre la frase.
				prompt: 'Una persona sube al ascensor de un edificio y dice a dónde va. ¿A qué piso quiere ir?',
				// Cada piso es una opción, hecha con su id y el texto con el que el modelo compara la frase.
				options: allFloors.map( ( floor ) => ( {
					label: floor.id,
					description: `Piso ${floor.number}, ${floor.name}. ${floor.description}`,
				} ) ),
			},
		],
	} );

	// decide() hace la pregunta sobre esta frase. Chrome da una respuesta por cada pregunta, con el id de la pregunta.
	const answers = await model.decide( phrase );
	const { id, label, confidence, probabilities } = answers.destination;

	// La página y las reglas usan estos cuatro campos.
	return {
		id,
		label,
		confidence,
		probabilities,
	};
}
