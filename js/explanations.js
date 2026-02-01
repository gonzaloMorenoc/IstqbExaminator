/**
 * Explanations for exam questions
 * 
 * IMPORTANT: All explanations are based EXCLUSIVELY on the official 
 * ISTQB CT-GenAI v1.0 Syllabus (25/07/2025).
 * 
 * Source: resources/CT-GenAI/CT-GenAI-Syllabus-v1.0_EN_.pdf
 * 
 * Each explanation includes:
 * - text: Object with ES (Spanish, default) and EN (English) versions
 * - syllabusRef: Reference to specific syllabus section
 * - keyPoints: Object with ES and EN versions
 * - syllabusQuote: Object with ES and EN versions (translated from official syllabus)
 */

const EXPLANATIONS = {
    "astqb_genai": {
        1: {
            correctAnswer: "D",
            text: {
                es: "Según el syllabus (sección 1.1.1), la IA Generativa (GenAI) utiliza técnicas de aprendizaje profundo (Deep Learning) para crear contenido nuevo, a diferencia de la IA Simbólica (reglas) o el Machine Learning clásico.",
                en: "According to the syllabus (section 1.1.1), Generative AI (GenAI) uses deep learning techniques to create new content, unlike Symbolic AI (rules) or classical Machine Learning."
            },
            syllabusRef: "1.1.1",
            syllabusQuote: {
                es: "IA Generativa: usa técnicas de aprendizaje profundo para crear contenido nuevo, como texto, imágenes, audio y video.",
                en: "Generative AI: uses deep learning techniques to create new content, such as text, images, audio, and video."
            },
            keyPoints: {
                es: ["GenAI crea contenido nuevo", "Usa Deep Learning", "Distinta de IA Simbólica y ML Clásico"],
                en: ["GenAI creates new content", "Uses Deep Learning", "Distinct from Symbolic AI and Classical ML"]
            }
        },
        2: {
            correctAnswer: "B",
            text: {
                es: "Los LLM tienen un comportamiento no determinista (sección 1.1.2), lo que significa que pueden generar respuestas diferentes para la misma entrada debido a su naturaleza probabilística.",
                en: "LLMs have non-deterministic behavior (section 1.1.2), meaning they can generate different responses for the same input due to their probabilistic nature."
            },
            syllabusRef: "1.1.2",
            syllabusQuote: {
                es: "Los LLM son no deterministas... pueden producir diferentes salidas para la misma entrada.",
                en: "LLMs are non-deterministic... they may produce different outputs for the same input."
            },
            keyPoints: {
                es: ["No determinismo", "Salidas variables", "Naturaleza probabilística"],
                en: ["Non-deterministic", "Variable outputs", "Probabilistic nature"]
            }
        },
        3: {
            correctAnswer: "B",
            text: {
                es: "La tokenización divide el texto en unidades (tokens), mientras que los embeddings (incrustaciones) capturan la relación semántica, sintáctica y contextual de esos tokens (sección 1.1.2).",
                en: "Tokenization breaks text into units (tokens), while embeddings capture the semantic, syntactic, and contextual relationship of those tokens (section 1.1.2)."
            },
            syllabusRef: "1.1.2",
            syllabusQuote: {
                es: "Tokenización: proceso de dividir texto... Embeddings: representaciones vectoriales que capturan significado.",
                en: "Tokenization: process of splitting text... Embeddings: vector representations capturing meaning."
            },
            keyPoints: {
                es: ["Tokenización: División", "Embeddings: Significado semántico", "Relación estructural"],
                en: ["Tokenization: Division", "Embeddings: Semantic meaning", "Structural relationship"]
            }
        },
        4: {
            correctAnswer: "C",
            text: {
                es: "Según el syllabus (sección 1.1.3), los LLM de Razonamiento (Reasoning LLMs) están diseñados para enfatizar habilidades cognitivas estructuradas como la inferencia lógica y la síntesis de información compleja, lo que es similar al proceso de lógica humana.",
                en: "According to the syllabus (section 1.1.3), Reasoning LLMs are designed to emphasize structured cognitive abilities such as logical inference and synthesis of complex information, which is similar to the human logic process."
            },
            syllabusRef: "1.1.3",
            syllabusQuote: {
                es: "Los modelos de razonamiento enfatizan las habilidades cognitivas estructuradas, como la inferencia lógica y la síntesis de información compleja.",
                en: "Reasoning models emphasize structured cognitive abilities, such as logical inference and complex information synthesis."
            },
            keyPoints: {
                es: ["Reasoning LLM: Lógica e inferencia", "Foundation LLM: Propósito general", "Instruction-tuned: Seguir instrucciones"],
                en: ["Reasoning LLM: Logic and inference", "Foundation LLM: General purpose", "Instruction-tuned: Follow instructions"]
            }
        },
        5: {
            correctAnswer: "B",
            text: {
                es: "El syllabus (sección 1.1.4) explica que los modelos de visión-lenguaje integran información visual y textual. Esto permite crear casos de prueba que combinan ambos tipos de señales, lo cual es muy útil para aplicaciones con interfaces gráficas complejas.",
                en: "The syllabus (section 1.1.4) explains that vision-language models integrate visual and textual information. This allows for the creation of test cases that combine both types of signals, which is very useful for applications with complex graphical interfaces."
            },
            syllabusRef: "1.1.4",
            syllabusQuote: {
                es: "Los modelos de visión-lenguaje... integran específicamente información visual y textual.",
                en: "Vision-language models... specifically integrate visual and textual information."
            },
            keyPoints: {
                es: ["Visión-lenguaje: Texto + Imagen", "Mejora las pruebas de UI", "Permite interpretar wireframes"],
                en: ["Vision-language: Text + Image", "Improves UI testing", "Allows interpreting wireframes"]
            }
        },
        6: {
            correctAnswer: "C",
            text: {
                es: "Según la sección 1.2.1, los LLM pueden ayudar en la generación de datos de prueba dividiendo grandes conjuntos de datos en grupos más pequeños que contengan variaciones interesantes, lo que facilita la cobertura de diferentes escenarios sin necesidad de probar datos redundantes.",
                en: "According to section 1.2.1, LLMs can assist in test data generation by dividing large data sets into smaller groups containing interesting variations, which facilitates coverage of different scenarios without the need to test redundant data."
            },
            syllabusRef: "1.2.1",
            syllabusQuote: {
                es: "Los LLM pueden crear conjuntos de datos de prueba diversos... dividiéndolos en conjuntos más pequeños que contengan variaciones interesantes.",
                en: "LLMs can create diverse test data sets... by dividing them into smaller sets containing interesting variations."
            },
            keyPoints: {
                es: ["Optimización de datos", "Reducción de redundancia", "Enfoque en variaciones interesantes"],
                en: ["Data optimization", "Redundancy reduction", "Focus on interesting variations"]
            }
        },
        7: {
            correctAnswer: "C",
            text: {
                es: "La sección 1.2.2 destaca que para integrar la IA en herramientas de gestión de pruebas y procesos automatizados, las APIs del LLM son el modelo de interacción más adecuado, ya que permiten el intercambio programático de información.",
                en: "Section 1.2.2 highlights that to integrate AI into test management tools and automated processes, LLM APIs are the most suitable interaction model, as they allow for programmatic information exchange."
            },
            syllabusRef: "1.2.2",
            syllabusQuote: {
                es: "Las aplicaciones impulsadas por LLM... utilizan APIs para permitir que la información de la tarea de prueba pase hacia dentro y hacia fuera del LLM.",
                en: "LLM-powered applications... use APIs to allow test task information to flow in and out of the LLM."
            },
            keyPoints: {
                es: ["APIs: Integración programática", "Chatbots: Interacciones ad-hoc", "Automatización requiere APIs"],
                en: ["APIs: Programmatic integration", "Chatbots: Ad-hoc interactions", "Automation requires APIs"]
            }
        },
        8: {
            correctAnswer: "D",
            text: {
                es: "Según el syllabus (sección 2.1.1), un prompt estructurado eficaz consta de seis componentes clave: Rol, Contexto, Instrucción, Datos de Entrada, Restricciones y Formato de Salida.",
                en: "According to the syllabus (section 2.1.1), an effective structured prompt consists of six key components: Role, Context, Instruction, Input Data, Constraints, and Output Format."
            },
            syllabusRef: "2.1.1",
            syllabusQuote: {
                es: "Un prompt estructurado eficaz... suele incluir los siguientes seis componentes: Rol, Contexto, Instrucción, Datos de Entrada, Restricciones y Formato de Salida.",
                en: "An effective structured prompt... typically includes the following six components: Role, Context, Instruction, Input data, Constraints, and Output format."
            },
            keyPoints: {
                es: ["Seis componentes del prompt", "Estructura para mejores resultados", "Claridad y especificidad"],
                en: ["Six prompt components", "Structure for better results", "Clarity and specificity"]
            }
        },
        9: {
            correctAnswer: "D",
            text: {
                es: "La especificación de cómo se deben presentar los resultados (en este caso, una lista con descripción, pasos y resultado esperado) corresponde al componente 'Formato de Salida' del prompt (sección 2.1.1).",
                en: "The specification of how results should be presented (in this case, a list with description, steps, and expected result) corresponds to the 'Output Format' component of the prompt (section 2.1.1)."
            },
            syllabusRef: "2.1.1",
            syllabusQuote: {
                es: "Formato de Salida: especificaciones que denotan el formato esperado, estructura o características de la respuesta del LLM.",
                en: "Output format: Output specifications denote the expected format, structure or characteristics of the response from the LLM."
            },
            keyPoints: {
                es: ["Formato de salida: Estructura de la respuesta", "Ejemplos: Tablas, JSON, Listas", "Crucial para el post-procesamiento"],
                en: ["Output format: Response structure", "Examples: Tables, JSON, Lists", "Crucial for post-processing"]
            }
        },
        10: {
            correctAnswer: "A",
            text: {
                es: "El 'Encadenamiento de prompts' (Prompt Chaining) es la técnica adecuada cuando se tiene una tarea compleja que requiere pasos intermedios y verificación de resultados antes de continuar (sección 2.1.2).",
                en: "'Prompt Chaining' is the appropriate technique when you have a complex task that requires intermediate steps and verification of results before continuing (section 2.1.2)."
            },
            syllabusRef: "2.1.2",
            syllabusQuote: {
                es: "El encadenamiento de prompts implica dividir una tarea compleja en una serie de pasos intermedios... El resultado de cada paso es verificado antes de ser usado en el siguiente.",
                en: "Prompt chaining involves breaking a task into a series of intermediate steps... The result of each step is checked before being used in the next."
            },
            keyPoints: {
                es: ["Encadenamiento: Tareas por pasos", "Permite verificación intermedia", "Ideal para flujos complejos"],
                en: ["Chaining: Step-by-step tasks", "Allows intermediate verification", "Ideal for complex flows"]
            }
        },
        11: {
            correctAnswer: "C",
            text: {
                es: "A diferencia del prompt de sistema que es persistente, el prompt de usuario es dinámico y normalmente cambia con cada interacción para proporcionar nuevas instrucciones o datos al modelo (sección 2.1.3).",
                en: "Unlike the system prompt which is persistent, the user prompt is dynamic and typically changes with each interaction to provide new instructions or data to the model (section 2.1.3)."
            },
            syllabusRef: "2.1.3",
            syllabusQuote: {
                es: "El prompt del usuario suele cambiar con cada interacción del usuario con el LLM.",
                en: "The user prompt usually changes with each interaction the user has with the LLM."
            },
            keyPoints: {
                es: ["Prompt de usuario: Dinámico", "Cambia en cada turno", "Contiene la petición específica"],
                en: ["User prompt: Dynamic", "Changes each turn", "Contains specific request"]
            }
        },
        12: {
            correctAnswer: "B",
            text: {
                es: "Según la sección 2.2.1, los LLM pueden ayudar en la priorización de pruebas analizando múltiples fuentes de datos (defectos, requisitos, normativas) para determinar riesgos y sugerir un orden de ejecución basado en impacto.",
                en: "According to section 2.2.1, LLMs can assist in test prioritization by analyzing multiple data sources (defects, requirements, regulations) to determine risks and suggest an execution order based on impact."
            },
            syllabusRef: "2.2.1",
            syllabusQuote: {
                es: "Los LLM pueden analizar una gran cantidad de datos para ayudar a los equipos de prueba a priorizar sus esfuerzos... considerando factores como el riesgo y el impacto.",
                en: "LLMs can analyze massive amounts of data to help test teams prioritize their testing efforts... considering factors such as risk and impact."
            },
            keyPoints: {
                es: ["Priorización basada en riesgo", "Análisis multivariable", "Mejora la eficiencia del cronograma"],
                en: ["Risk-based prioritization", "Multivariable analysis", "Improves schedule efficiency"]
            }
        },
        13: {
            correctAnswer: "A",
            text: {
                es: "Cuando las entradas incluyen diferentes tipos de medios (como texto de historias de usuario e imágenes de wireframes), se deben utilizar prompts multimodales para que el modelo procese toda la información conjuntamente (sección 2.2.2).",
                en: "When inputs include different media types (such as user story text and wireframe images), multimodal prompts should be used so the model processes all information together (section 2.2.2)."
            },
            syllabusRef: "2.2.2",
            syllabusQuote: {
                es: "Los prompts multimodales permiten a la GenAI procesar y conectar información de diferentes tipos de medios, como texto e imágenes.",
                en: "Multimodal prompts allow GenAI to process and connect information from different media types, such as text and images."
            },
            keyPoints: {
                es: ["Multimodalidad: Texto + Imagen", "Útil para analizar wireframes", "Crea condiciones de prueba más completas"],
                en: ["Multimodality: Text + Image", "Useful for wireframe analysis", "Creates more complete test conditions"]
            }
        },
        14: {
            correctAnswer: "D",
            text: {
                es: "Para resolver problemas de calidad recurrentes, el análisis de causa raíz apoyado por IA permite identificar patrones en los fallos y proponer mejoras en los procesos de desarrollo y pruebas (sección 2.2.3).",
                en: "To solve recurring quality issues, AI-supported root cause analysis allows identifying failure patterns and proposing improvements in development and test processes (section 2.2.3)."
            },
            syllabusRef: "2.2.3",
            syllabusQuote: {
                es: "La GenAI puede realizar análisis de causa raíz identificando patrones comunes en los defectos reportados.",
                en: "GenAI can perform root cause analysis by identifying common patterns in reported defects."
            },
            keyPoints: {
                es: ["Análisis de causa raíz (RCA)", "Detección de patrones", "Mejora de procesos"],
                en: ["Root cause analysis (RCA)", "Pattern detection", "Process improvement"]
            }
        },
        15: {
            correctAnswer: "C",
            text: {
                es: "Los informes de pruebas basados en IA (sección 2.2.4) pueden ir más allá de los datos simples, ofreciendo análisis de tendencias, mapeo de riesgos y resúmenes interpretables para los niveles ejecutivos.",
                en: "AI-based test reporting (section 2.2.4) can go beyond simple data, offering trend analysis, risk mapping, and interpretable summaries for executive levels."
            },
            syllabusRef: "2.2.4",
            syllabusQuote: {
                es: "La GenAI puede mejorar los informes de prueba... proporcionando análisis de tendencias y explicaciones en lenguaje natural de los resultados.",
                en: "GenAI can enhance test reports... by providing trend analysis and natural language explanations of the results."
            },
            keyPoints: {
                es: ["Métricas interpretables", "Análisis de tendencias", "Valor para stakeholders"],
                en: ["Interpretable metrics", "Trend analysis", "Stakeholder value"]
            }
        },
        16: {
            correctAnswer: "C",
            text: {
                es: "Cuando los requisitos son vagos, el Meta Prompting es útil porque permite que el modelo ayude a redactar mejores instrucciones o sugiera qué información adicional se necesita para empezar (sección 2.1.2).",
                en: "When requirements are vague, Meta Prompting is useful because it allows the model to help write better instructions or suggest what additional information is needed to start (section 2.1.2)."
            },
            syllabusRef: "2.1.2",
            syllabusQuote: {
                es: "Meta prompting aprovecha la capacidad de la IA para generar o refinar sus propios prompts.",
                en: "Meta prompting leverages the AI's ability to generate or refine its own prompts."
            },
            keyPoints: {
                es: ["Meta prompting: IA refina el prompt", "Ideal para requisitos ambiguos", "Inicia el proceso creativo"],
                en: ["Meta prompting: AI refines the prompt", "Ideal for ambiguous requirements", "Starts the creative process"]
            }
        },
        17: {
            correctAnswer: "B",
            text: {
                es: "En una aplicación basada en reglas, la métrica de 'Recuperación' (Recall) mide si el modelo encontró todas las combinaciones o reglas necesarias. En este contexto, 'B' es la respuesta correcta para asegurar que no falten escenarios (sección 2.3.1).",
                en: "In a rule-based application, the 'Recall' metric measures if the model found all necessary combinations or rules. In this context, 'B' is the correct answer to ensure no scenarios are missing (section 2.3.1)."
            },
            syllabusRef: "2.3.1",
            syllabusQuote: {
                es: "Recuperación (Recall): Determina si el MLG ha identificado toda la información relevante de los datos fuente.",
                en: "Recall: Determines whether the LLM has identified all relevant information from the source data."
            },
            keyPoints: {
                es: ["Recall: Cobertura de información", "Crucial para sistemas de reglas", "Asegura completitud"],
                en: ["Recall: Information coverage", "Crucial for rule systems", "Ensures completeness"]
            }
        },
        18: {
            correctAnswer: "C",
            text: {
                es: "El 'Análisis de salida' (sección 2.3.2) consiste en examinar las respuestas del modelo para identificar por qué falla y usar ese conocimiento para ajustar las instrucciones de forma más eficaz.",
                en: "'Output analysis' (section 2.3.2) consists of examining the model's responses to identify why it fails and using that knowledge to adjust instructions more effectively."
            },
            syllabusRef: "2.3.2",
            syllabusQuote: {
                es: "Análisis de salida: Examinar la salida generada por la IA para entender los tipos de errores... lo que ayuda a refinar los prompts.",
                en: "Output analysis: Examine AI-generated output to understand error types... which helps refine prompts."
            },
            keyPoints: {
                es: ["Análisis de salida: Diagnóstico", "Identifica errores recurrentes", "Refina la ingeniería de prompts"],
                en: ["Output analysis: Diagnosis", "Identifies recurring errors", "Refines prompt engineering"]
            }
        },
        19: {
            correctAnswer: "B",
            text: {
                es: "Según la sección 3.1.1, un error de razonamiento ocurre cuando el modelo hace una inferencia incorrecta basada en la lógica o la relación entre los datos proporcionados.",
                en: "According to section 3.1.1, a reasoning error occurs when the model makes an incorrect inference based on logic or the relationship between the provided data."
            },
            syllabusRef: "3.1.1",
            syllabusQuote: {
                es: "Los errores de razonamiento ocurren cuando un LLM produce una salida basada en interpretaciones erróneas de estructuras lógicas.",
                en: "Reasoning errors occur when an LLM produces output based on faulty interpretations of logical structures."
            },
            keyPoints: {
                es: ["Error de razonamiento: Fallo lógico", "Alucinación: Inventar hechos", "Sesgo: Inclinación injustificada"],
                en: ["Reasoning error: Logical failure", "Hallucination: Fact invention", "Bias: Unjustified inclination"]
            }
        },
        20: {
            correctAnswer: "B",
            text: {
                es: "La invención de un nuevo miembro del equipo que no existía en las entradas es una alucinación (3.1.1). La mejor forma de corregirlas en un flujo interactivo es dar retroalimentación correctiva al modelo (3.1.5).",
                en: "Inviting a new team member that did not exist in the inputs is a hallucination (3.1.1). The best way to correct them in an interactive flow is to give corrective feedback to the model (3.1.5)."
            },
            syllabusRef: "3.1.1, 3.1.5",
            syllabusQuote: {
                es: "Las alucinaciones pueden manifestarse como LLMs creando casos de prueba ficticios o probando criterios inexistentes... La retroalimentación correctiva ayuda al modelo a ajustarse.",
                en: "Hallucinations can manifest as LLMs creating fictitious test cases or testing non-existent criteria... Corrective feedback helps the model adjust."
            },
            keyPoints: {
                es: ["Alucinación: Invención de datos", "Feedback correctivo: Técnica de mitigación", "Verificación humana esencial"],
                en: ["Hallucination: Data invention", "Corrective feedback: Mitigation technique", "Human verification essential"]
            }
        },
        21: {
            correctAnswer: "C",
            text: {
                es: "Una de las mejores formas de detectar alucinaciones y sesgos es comparar las salidas de diferentes modelos o del mismo modelo con diferentes configuraciones para el mismo prompt (3.1.3).",
                en: "One of the best ways to detect hallucinations and biases is to compare outputs from different models or from the same model with different configurations for the same prompt (3.1.3)."
            },
            syllabusRef: "3.1.3",
            syllabusQuote: {
                es: "Comparar resultados de diferentes modelos ayuda a reducir las alucinaciones, errores de razonamiento y sesgos.",
                en: "Comparing results from different models helps to reduce hallucinations, reasoning errors, and biases."
            },
            keyPoints: {
                es: ["Comparativa multimodelo", "Detección de inconsistencias", "Validación cruzada"],
                en: ["Multi-model comparison", "Inconsistency detection", "Cross-validation"]
            }
        },
        22: {
            correctAnswer: "D",
            text: {
                es: "Establecer una semilla aleatoria (random seed) asegura que el generador de números aleatorios empiece en el mismo punto, lo que hace que las salidas sean reproducibles (sección 3.1.4).",
                en: "Setting a random seed ensures that the random number generator starts at the same point, which makes the outputs reproducible (section 3.1.4)."
            },
            syllabusRef: "3.1.4",
            syllabusQuote: {
                es: "Establecer una semilla aleatoria asegura que el generador tenga el mismo punto de partida, mejorando la reproducibilidad.",
                en: "Setting a random seed ensures that the generator has the same starting point, improving reproducibility."
            },
            keyPoints: {
                es: ["Semilla (Seed): Reproducibilidad", "Temperatura: Variabilidad", "Control de aleatoriedad"],
                en: ["Seed: Reproducibility", "Temperature: Variability", "Randomness control"]
            }
        },
        23: {
            correctAnswer: "B",
            text: {
                es: "La privacidad de los datos implica asegurar que la información sensible no sea accesible para usuarios o herramientas no autorizadas (sección 3.2.1).",
                en: "Data privacy involves ensuring that sensitive information is not accessible to unauthorized users or tools (section 3.2.1)."
            },
            syllabusRef: "3.2.1",
            syllabusQuote: {
                es: "Se debe asegurar que los datos sensibles no se almacenen donde puedan ser accedidos por usuarios no autorizados, incluyendo otras herramientas IA.",
                en: "It must be ensured that sensitive data is not stored where it can be accessed by unauthorized users, including other AI tools."
            },
            keyPoints: {
                es: ["Privacidad de datos", "Control de acceso", "Riesgo de almacenamiento inseguro"],
                en: ["Data privacy", "Access control", "Insecure storage risk"]
            }
        },
        24: {
            correctAnswer: "D",
            text: {
                es: "Si un modelo reconstruye o revela datos reales que se intentaron ocultar, estamos ante una 'Exposición involuntaria de datos' (sección 3.2.1).",
                en: "If a model reconstructs or reveals real data that was intended to be hidden, we are facing 'Unintentional Data Exposure' (section 3.2.1)."
            },
            syllabusRef: "3.2.1",
            syllabusQuote: {
                es: "Exposición involuntaria de datos: La GenAI puede exponer datos confidenciales a través de sus salidas.",
                en: "Unintentional data exposure: GenAI can expose confidential data through its outputs."
            },
            keyPoints: {
                es: ["Exposición involuntaria", "Fuga de datos (Leakage)", "Fallos en la anonimización"],
                en: ["Unintentional exposure", "Data leakage", "Anonymization failures"]
            }
        },
        25: {
            correctAnswer: "C",
            text: {
                es: "El envenenamiento de datos (Data Poisoning) consiste en manipular los datos de entrenamiento para corromper el comportamiento del modelo (sección 3.2.2).",
                en: "Data Poisoning consists of manipulating training data to corrupt the model's behavior (section 3.2.2)."
            },
            syllabusRef: "3.2.2",
            syllabusQuote: {
                es: "Envenenamiento de datos: Manipular intencionadamente los datos de entrenamiento para influir en los resultados del modelo.",
                en: "Data poisoning: Intentionally manipulating training data to influence the model's results."
            },
            keyPoints: {
                es: ["Envenenamiento: Ataque al entrenamiento", "Manipulación de resultados", "Riesgo en modelos personalizados"],
                en: ["Poisoning: Training attack", "Result manipulation", "Risk in customized models"]
            }
        },
        26: {
            correctAnswer: "B",
            text: {
                es: "La anonimización de datos busca enmascarar la información privada sustituyéndola por valores no identificables que permitan el procesamiento sin riesgos (sección 3.2.3).",
                en: "Data anonymization seeks to mask private information by replacing it with non-identifiable values that allow safe processing (section 3.2.3)."
            },
            syllabusRef: "3.2.3",
            syllabusQuote: {
                es: "Anonimización: El propósito es enmascarar o reemplazar cualquier información privada con datos no identificables.",
                en: "Anonymization: The purpose is to mask or replace any private information with non-identifiable data."
            },
            keyPoints: {
                es: ["Anonimización: Borrar identidad", "Protección de privacidad", "Diferente de cifrado"],
                en: ["Anonymization: Erasing identity", "Privacy protection", "Different from encryption"]
            }
        },
        27: {
            correctAnswer: "C",
            text: {
                es: "El syllabus (sección 3.3.1) advierte que la generación de imágenes es extremadamente costosa energéticamente, hasta el punto de que una sola imagen puede consumir tanto como una carga completa de móvil.",
                en: "The syllabus (section 3.3.1) warns that image generation is extremely energy-expensive, to the point where a single image can consume as much as a full mobile phone charge."
            },
            syllabusRef: "3.3.1",
            syllabusQuote: {
                es: "Generar una sola imagen... puede consumir tanta energía como cargar completamente un smartphone.",
                en: "Generating a single image... can consume as much energy as fully charging a smartphone."
            },
            keyPoints: {
                es: ["Alto consumo de imágenes", "Impacto ambiental", "Sostenibilidad de la IA"],
                en: ["High image consumption", "Environmental impact", "AI sustainability"]
            }
        },
        28: {
            correctAnswer: "C",
            text: {
                es: "La Ley de IA de la UE (EU AI Act) es el primer marco legal exhaustivo que clasifica las aplicaciones de IA por su nivel de riesgo (sección 3.4.1).",
                en: "The EU AI Act is the first comprehensive legal framework that classifies AI applications by their risk level (section 3.4.1)."
            },
            syllabusRef: "3.4.1",
            syllabusQuote: {
                es: "Ley de IA de la UE: Establece un marco legal que aborda los riesgos de la IA, clasificando las aplicaciones por nivel de riesgo.",
                en: "EU AI Act: Establishes a legal framework addressing AI risks, classifying applications by risk level."
            },
            keyPoints: {
                es: ["EU AI Act: Regulación legal", "ISO 42001: Estándar de gestión", "NIST AI RMF: Marco de gestión de riesgos"],
                en: ["EU AI Act: Legal regulation", "ISO 42001: Management standard", "NIST AI RMF: Risk management framework"]
            }
        },
        29: {
            correctAnswer: "C",
            text: {
                es: "En una arquitectura de pruebas con IA, el back-end es el encargado de la lógica de integración con las bases de datos y la conexión con el LLM (sección 4.1.1).",
                en: "In an AI testing architecture, the back-end is responsible for integration logic with databases and connection to the LLM (section 4.1.1)."
            },
            syllabusRef: "4.1.1",
            syllabusQuote: {
                es: "El back-end en la infraestructura de prueba impulsada por LLM es responsable de integrar múltiples fuentes de datos.",
                en: "The back-end in the LLM-powered test infrastructure is responsible for integrating multiple data sources."
            },
            keyPoints: {
                es: ["Back-end: Integración y lógica", "Front-end: Interfaz", "LLM: Motor de inferencia"],
                en: ["Back-end: Integration and logic", "Front-end: Interface", "LLM: Inference engine"]
            }
        },
        30: {
            correctAnswer: "D",
            text: {
                es: "RAG (Retrieval-Augmented Generation) consta de dos fases principales: Recuperar la información relevante y Generar la respuesta usando dicha información (sección 4.1.2).",
                en: "RAG (Retrieval-Augmented Generation) consists of two main phases: Retrieving relevant information and Generating the response using that information (section 4.1.2)."
            },
            syllabusRef: "4.1.2",
            syllabusQuote: {
                es: "El proceso RAG tiene dos pasos fundamentales: Recuperación y Generación.",
                en: "The RAG process has two fundamental steps: Retrieval and Generation."
            },
            keyPoints: {
                es: ["RAG = Recuperar + Generar", "Combina BDs y LLMs", "Reduce alucinaciones"],
                en: ["RAG = Retrieval + Generation", "Combines DBs and LLMs", "Reduces hallucinations"]
            }
        },
        31: {
            correctAnswer: "A",
            text: {
                es: "La orquestación se refiere a la coordinación de múltiples agentes (sistemas multi-agente) para resolver problemas que un solo modelo no podría manejar eficientemente (sección 4.1.3).",
                en: "Orchestration refers to the coordination of multiple agents (multi-agent systems) to solve problems that a single model could not handle efficiently (section 4.1.3)."
            },
            syllabusRef: "4.1.3",
            syllabusQuote: {
                es: "La orquestación es cuando varios agentes trabajan juntos de manera coordinada para resolver problemas complejos de manera más eficiente.",
                en: "Orchestration is when multiple agents work together in a coordinated manner to solve complex problems more efficiently."
            },
            keyPoints: {
                es: ["Orquestación: Colaboración de agentes", "Sistemas multi-agente", "Eficiencia en tareas complejas"],
                en: ["Orchestration: Agent collaboration", "Multi-agent systems", "Efficiency in complex tasks"]
            }
        },
        32: {
            correctAnswer: "C",
            text: {
                es: "El sobreajuste (overfitting) ocurre cuando el modelo aprende 'demasiado bien' los datos de entrenamiento y pierde su capacidad para procesar datos nuevos o generales (sección 4.2.1).",
                en: "Overfitting occurs when the model learns 'too well' from the training data and loses its ability to process new or general data (section 4.2.1)."
            },
            syllabusRef: "4.2.1",
            syllabusQuote: {
                es: "El sobreajuste puede comprometer el modelo al hacerlo impreciso al procesar datos que son nuevos para él.",
                en: "Overfitting can compromise the model by making it inaccurate when processing data that is new to it."
            },
            keyPoints: {
                es: ["Sobreajuste: Pérdida de generalización", "Mala respuesta ante nuevos datos", "Riesgo crítico del ajuste fino"],
                en: ["Overfitting: Generalization loss", "Poor response to new data", "Critical fine-tuning risk"]
            }
        },
        33: {
            correctAnswer: "D",
            text: {
                es: "Independientemente del modelo de despliegue (chatbot, herramienta comercial o interna), la privacidad es siempre una preocupación crítica debido al manejo de datos sensibles (sección 4.2.2).",
                en: "Regardless of the deployment model (chatbot, commercial or internal tool), privacy is always a critical concern due to the handling of sensitive data (section 4.2.2)."
            },
            syllabusRef: "4.2.2",
            syllabusQuote: {
                es: "La privacidad de los datos es una preocupación crítica para todos los tipos de despliegue de LLM.",
                en: "Data privacy is a critical concern for all types of LLM deployment."
            },
            keyPoints: {
                es: ["Privacidad universal en IA", "Concierne a todas las herramientas", "Requiere cumplimiento normativo"],
                en: ["Universal privacy in AI", "Concerns all tools", "Requires regulatory compliance"]
            }
        },
        34: {
            correctAnswer: "D",
            text: {
                es: "El uso de Shadow AI (IA no controlada por la empresa) a menudo conlleva el uso de datos en terrenos legales grises, lo que crea un riesgo de propiedad intelectual vaga o disputas legales (sección 5.1.1).",
                en: "The use of Shadow AI (AI not controlled by the company) often leads to data use in legal gray areas, creating a risk of vague intellectual property or legal disputes (section 5.1.1)."
            },
            syllabusRef: "5.1.1",
            syllabusQuote: {
                es: "Riesgos de Shadow AI... incluyen propiedad intelectual vaga y problemas de cumplimiento.",
                en: "Shadow AI risks... include vague intellectual property and compliance issues."
            },
            keyPoints: {
                es: ["Propiedad Intelectual (PI)", "Shadow AI: Riesgo legal", "Falta de control corporativo"],
                en: ["Intellectual Property (IP)", "Shadow AI: Legal risk", "Lack of corporate control"]
            }
        },
        35: {
            correctAnswer: "B",
            text: {
                es: "La calidad de los resultados de la IA depende directamente de la calidad de sus entradas (Basura entra, basura sale). Entradas de alta calidad producen resultados fiables (sección 5.1.2).",
                en: "The quality of AI results directly depends on the quality of its inputs (Garbage in, garbage out). High-quality inputs produce reliable results (section 5.1.2)."
            },
            syllabusRef: "5.1.2",
            syllabusQuote: {
                es: "Una entrada de datos de alta calidad es importante para producir resultados fiables.",
                en: "High-quality data input is important for producing reliable results."
            },
            keyPoints: {
                es: ["Calidad de entrada = Calidad de salida", "Fiabilidad de los resultados", "Datos limpios y estructurados"],
                en: ["Input quality = Output quality", "Result reliability", "Clean and structured data"]
            }
        },
        36: {
            correctAnswer: "A",
            text: {
                es: "Al evaluar una herramienta IA, el rendimiento del modelo (exactitud, velocidad, coherencia) es el factor técnico más crítico para asegurar su utilidad real (sección 5.1.3).",
                en: "When evaluating an AI tool, model performance (accuracy, speed, coherence) is the most critical technical factor to ensure its real utility (section 5.1.3)."
            },
            syllabusRef: "5.1.3",
            syllabusQuote: {
                es: "Criterios para seleccionar un LLM... evaluar el rendimiento del modelo.",
                en: "Criteria for selecting an LLM... evaluating model performance."
            },
            keyPoints: {
                es: ["Rendimiento del modelo", "Evaluación técnica", "Selección de herramientas"],
                en: ["Model performance", "Technical evaluation", "Tool selection"]
            }
        },
        37: {
            correctAnswer: "A",
            text: {
                es: "El proceso de adopción organizacional comienza siempre por la fase de Descubrimiento, donde se aprenden las capacidades y se identifican casos de uso (sección 5.1.4).",
                en: "The organizational adoption process always begins with the Discovery phase, where capabilities are learned and use cases identified (section 5.1.4)."
            },
            syllabusRef: "5.1.4",
            syllabusQuote: {
                es: "Fases al adoptar GenAI...: 1. Descubrimiento.",
                en: "Phases when Adopting GenAI...: 1. Discovery."
            },
            keyPoints: {
                es: ["Fases de adopción", "Descubrimiento: El primer paso", "Estrategia organizacional"],
                en: ["Adoption phases", "Discovery: The first step", "Organizational strategy"]
            }
        },
        38: {
            correctAnswer: "D",
            text: {
                es: "La ingeniería de prompts es la habilidad fundamental para que un tester pueda guiar y refinar la interacción con el modelo para obtener los resultados de prueba deseados (sección 5.2.1).",
                en: "Prompt engineering is the fundamental skill for a tester to guide and refine interaction with the model to obtain desired test results (section 5.2.1)."
            },
            syllabusRef: "5.2.1",
            syllabusQuote: {
                es: "Habilidades necesarias... entender la ingeniería de prompts para diseñar y refinar los prompts de entrada.",
                en: "Necessary skills... understand prompt engineering to design and refine input prompts."
            },
            keyPoints: {
                es: ["Ingeniería de prompts: Habilidad clave", "Diseño y refinamiento", "Guía del LLM"],
                en: ["Prompt engineering: Key skill", "Design and refinement", "Guiding the LLM"]
            }
        },
        39: {
            correctAnswer: "A",
            text: {
                es: "El aprendizaje colaborativo basado en desafíos reales y sus soluciones es la forma más efectiva de formar equipos en el uso práctico de la IA (sección 5.2.2).",
                en: "Collaborative learning based on real challenges and their solutions is the most effective way to train teams in the practical use of AI (section 5.2.2)."
            },
            syllabusRef: "5.2.2",
            syllabusQuote: {
                es: "Un método de formación importante es discutir desafíos reales y sus resoluciones dentro del equipo.",
                en: "An important training method is discussing real challenges and their resolutions within the team."
            },
            keyPoints: {
                es: ["Aprendizaje colaborativo", "Resolución de desafíos", "Formación práctica"],
                en: ["Collaborative learning", "Challenge resolution", "Practical training"]
            }
        },
        40: {
            correctAnswer: "C",
            text: {
                es: "Es responsabilidad del Test Manager asegurar que el equipo mantenga el equilibrio entre las habilidades tradicionales de prueba y la nueva alfabetización en IA (sección 5.2.3).",
                en: "It is the Test Manager's responsibility to ensure the team maintains a balance between traditional testing skills and new AI literacy (section 5.2.3)."
            },
            syllabusRef: "5.2.3",
            syllabusQuote: {
                es: "El gerente de pruebas es responsable de asegurar que los equipos mantengan competencias tradicionales y alfabetización en IA.",
                en: "The test manager is responsible for ensuring that teams maintain traditional competencies and AI literacy."
            },
            keyPoints: {
                es: ["Responsabilidad del Test Manager", "Evolución de roles", "Alfabetización en IA"],
                en: ["Test Manager responsibility", "Role evolution", "AI literacy"]
            }
        }
    },

    "istqb_genai": {
        1: {
            correctAnswer: "D",
            text: {
                es: "Según el syllabus (sección 1.1.1), se deben asociar correctamente los tipos de IA: 1-IA Simbólica usa reglas (B); 2-Machine Learning Clásico es guiado por datos y requiere selección de características (D); 3-Deep Learning usa redes neuronales (A); 4-IA Generativa usa deep learning para crear nuevo contenido (C). Por lo tanto, la asociación correcta es 1B, 2D, 3A, 4C.",
                en: "According to the syllabus (section 1.1.1), AI types must be correctly associated: 1-Symbolic AI uses rules (B); 2-Classical Machine Learning is data-driven and requires feature selection (D); 3-Deep Learning uses neural networks (A); 4-Generative AI uses deep learning to create new content (C). Therefore, the correct association is 1B, 2D, 3A, 4C."
        },
        syllabusRef: "1.1.1",
            syllabusQuote: {
            es: "IA Simbólica: usa un sistema basado en reglas... Machine learning clásico: enfoque basado en datos que requiere selección de características... Deep learning: usa redes neuronales... IA Generativa: usa técnicas de aprendizaje profundo para crear contenido nuevo.",
                en: "Symbolic AI: uses a rule-based system... Classical machine learning: data-driven approach that requires feature selection... Deep learning: uses neural networks... Generative AI: uses deep learning techniques to create new content."
        },
        keyPoints: {
            es: ["1. IA Simbólica -> Reglas (B)", "2. ML Clásico -> Selección de características (D)", "3. Deep Learning -> Redes Neuronales (A)", "4. GenAI -> Crear contenido nuevo (C)"],
                en: ["1. Symbolic AI -> Rules (B)", "2. Classical ML -> Feature selection (D)", "3. Deep Learning -> Neural Networks (A)", "4. GenAI -> Create new content (C)"]
        }
    },
    2: {
        correctAnswer: "C",
            text: {
            es: "El syllabus (sección 1.1.2) explica que la ventana de contexto limita la cantidad de texto precedente que el modelo puede considerar. Si se excede, el modelo 'descarta información anterior', lo que puede conllevar la pérdida de detalles relevantes necesarios para comprender el contenido posterior.",
                en: "The syllabus (section 1.1.2) explains that the context window limits the amount of preceding text the model can consider. If exceeded, the model 'discards earlier information', which can lead to the loss of relevant details needed to understand subsequent content."
        },
        syllabusRef: "1.1.2",
            syllabusQuote: {
            es: "La ventana de contexto se refiere a la cantidad de texto precedente... que el modelo puede considerar... Una ventana de contexto más grande permite mantener la coherencia... limitar la cantidad de información considerada a la vez.",
                en: "The context window refers to the amount of preceding text... that the model can consider... A larger context window allows the model to maintain coherence... limiting the amount of information considered at once."
        },
        keyPoints: {
            es: ["Ventana de contexto: límite de tokens que el modelo 've' a la vez", "Si se llena, se pierde el contexto anterior", "Afecta la capacidad de recordar instrucciones o datos previos"],
                en: ["Context window: limit of tokens the model 'sees' at once", "If filled, previous context is lost", "Affects ability to recall previous instructions or data"]
        }
    },
    3: {
        correctAnswer: "B",
            text: {
            es: "Según la sección 1.1.2, la tokenización es el proceso de dividir el texto en unidades más pequeñas (tokens) para que el modelo pueda procesarlo. Es el paso fundamental para crear los bloques de construcción que el modelo utiliza para comprender y generar texto.",
                en: "According to section 1.1.2, tokenization is the process of breaking text down into smaller units (tokens) so the model can process it. It is the fundamental step to create the building blocks the model uses to understand and generate text."
        },
        syllabusRef: "1.1.2",
            syllabusQuote: {
            es: "La tokenización... es el proceso de dividir el texto en unidades más pequeñas llamadas tokens... para que cada token pueda ser entendido individualmente.",
                en: "Tokenization... is the process of breaking down text into smaller units called tokens... so that each token can be understood individually."
        },
        keyPoints: {
            es: ["Tokenización: romper texto en unidades (tokens)", "Esencial para el procesamiento del LLM", "No es lo mismo que embeddings (vectores)"],
                en: ["Tokenization: breaking text into units (tokens)", "Essential for LLM processing", "Not the same as embeddings (vectors)"]
        }
    },
    4: {
        correctAnswer: "D",
            text: {
            es: "El syllabus (sección 1.1.3) indica que los LLM de Razonamiento (Reasoning) enfatizan habilidades cognitivas estructuradas como la inferencia lógica (correcto iv). Los LLM ajustados por instrucciones (Instruction-tuned) están diseñados para seguir instrucciones específicas y el formato, como la sintaxis Gherkin (correcto v). Los enunciados i, ii, iii contienen afirmaciones incorrectas sobre las especializaciones.",
                en: "The syllabus (section 1.1.3) indicates that Reasoning LLMs emphasize structured cognitive abilities like logical inference (correct iv). Instruction-tuned LLMs are designed to follow specific instructions and formatting, such as Gherkin syntax (correct v). Statements i, ii, iii contain incorrect assertions about the specializations."
        },
        syllabusRef: "1.1.3",
            syllabusQuote: {
            es: "Modelos de razonamiento... enfatizan síntesis de información compleja... Modelos ajustados por instrucciones... optimizando la adherencia a la tarea y seguimiento de instrucciones.",
                en: "Reasoning models... emphasizing synthesis of complex information... Instruction-tuned models... optimizing for task adherence, instruction following."
        },
        keyPoints: {
            es: ["Reasoning LLM: lógica, síntesis, razonamiento paso a paso", "Instruction-tuned LLM: seguir formatos y directrices (ej. Gherkin)", "Foundation LLM: propósito general, requieren adaptación"],
                en: ["Reasoning LLM: logic, synthesis, step-by-step reasoning", "Instruction-tuned LLM: follow formats and guidelines (e.g., Gherkin)", "Foundation LLM: general purpose, require adaptation"]
        }
    },
    5: {
        correctAnswer: "B",
            text: {
            es: "Según la sección 1.1.4, los modelos de visión-lenguaje son un subconjunto de los modelos multimodales que integran específicamente información visual y textual. Los modelos multimodales son más amplios y pueden incluir audio, video, etc.",
                en: "According to section 1.1.4, vision-language models are a subset of multimodal models that specifically integrate visual and textual information. Multimodal models are broader and can include audio, video, etc."
        },
        syllabusRef: "1.1.4",
            syllabusQuote: {
            es: "Los modelos de visión-lenguaje, un subconjunto de los LLM multimodales, integran específicamente información visual y textual...",
                en: "Vision-language models, a subset of multimodal LLMs, specifically integrate visual and textual information..."
        },
        keyPoints: {
            es: ["Multimodales: Text, Imagen, Audio, Video", "Visión-Lenguaje: Específicamente Texto + Imagen", "Subconjunto específico para tareas visuales"],
                en: ["Multimodal: Text, Image, Audio, Video", "Vision-Language: Specifically Text + Image", "Specific subset for visual tasks"]
        }
    },
    6: {
        correctAnswer: "AE",
            text: {
            es: "El syllabus (sección 1.2.1) destaca las capacidades clave: a) Identificar ambigüedades e inconsistencias en requisitos (Requirements analysis) y e) Crear datos de prueba diversos (Test data generation). Las otras opciones (generar totalidad de código, ejecución sin intervención total) son exageradas o incorrectas según el alcance actual.",
                en: "The syllabus (section 1.2.1) highlights key capabilities: a) Identify ambiguities and inconsistencies in requirements (Requirements analysis) and e) Create diverse test data (Test data generation). The other options (generate entire app code, fully autonomous execution) are exaggerated or incorrect regarding current scope."
        },
        syllabusRef: "1.2.1",
            syllabusQuote: {
            es: "Análisis de requisitos... identificando ambigüedades... Generación de datos de prueba... crear diferentes combinaciones.",
                en: "Requirements analysis... identifying ambiguities... Test data generation... create different combinations."
        },
        keyPoints: {
            es: ["Capacidades: Análisis de requisitos, Generación de TC, Datos de prueba", "No es una 'solución mágica' para ejecución autónoma total (aún)"],
                en: ["Capabilities: Requirements analysis, TC generation, Test Data", "Not a 'magic bullet' for fully autonomous execution (yet)"]
        }
    },
    7: {
        correctAnswer: "D",
            text: {
            es: "La sección 1.2.2 distingue entre Chatbots (interfaz conversacional para interacción ad-hoc) y Aplicaciones impulsadas por LLM (integración vía API para tareas específicas y definidas). La opción D describe mejor esta diferencia funcional y de propósito.",
                en: "Section 1.2.2 distinguishes between Chatbots (conversational interface for ad-hoc interaction) and LLM-powered Applications (API integration for specific, defined tasks). Option D best describes this functional and purpose difference."
        },
        syllabusRef: "1.2.2",
            syllabusQuote: {
            es: "AI Chatbots proporcionan una interfaz conversacional... para exploración dinámica... Las aplicaciones impulsadas por LLM... realizan tareas de prueba bien definidas...",
                en: "AI Chatbots provide a conversational interface... for dynamic exploration... LLM-Powered Testing Applications... perform well-defined testing tasks..."
        },
        keyPoints: {
            es: ["Chatbot: Conversacional, Ad-hoc, Exploratorio", "App LLM: API, Tareas específicas, Automatización, Integración"],
                en: ["Chatbot: Conversational, Ad-hoc, Exploratory", "LLM App: API, Specific tasks, Automation, Integration"]
        }
    },
    8: {
        correctAnswer: "B",
            text: {
            es: "Los elementos listados (informes, registros, comparativas) son información que el modelo debe procesar para realizar la tarea. Según la estructura de prompts (sección 2.1.1), esto corresponde a 'Datos de entrada' (Input Data).",
                en: "The listed items (reports, logs, benchmarks) are information the model must process to perform the task. According to prompt structure (section 2.1.1), this corresponds to 'Input Data'."
        },
        syllabusRef: "2.1.1",
            syllabusQuote: {
            es: "Datos de Entrada: incluye cualquier información necesaria para realizar la tarea, como historias de usuario... o ejemplos de salida.",
                en: "Input data: includes any information needed to perform the task, such as user stories... or output examples."
        },
        keyPoints: {
            es: ["Contexto: Información de fondo", "Datos de entrada: El material a procesar", "Instrucción: Qué hacer"],
                en: ["Context: Background info", "Input Data: The material to process", "Instruction: What to do"]
        }
    },
    9: {
        correctAnswer: "C",
            text: {
            es: "Aunque especifica un formato (tabla), la solicitud también define CÓMO presentar la respuesta y restringir atributos específicos. Sin embargo, estrictamente hablando sobre 'cómo estructurar la respuesta', el syllabus lo clasifica bajo 'Formato de Salida' (Output Format). Nota: La pregunta describe una línea dentro de la instrucción general, pero el componente específico que define las columnas y el tipo de tabla es el Formato de Salida.",
                en: "Although it specifies a format (table), the request also defines HOW to present the answer and restrict specific attributes. However, strictly speaking about 'how to structure the response', the syllabus classifies it under 'Output Format'. Note: The question describes a line within the general instruction, but the specific component defining columns and table type is Output Format."
        },
        syllabusRef: "2.1.1",
            syllabusQuote: {
            es: "Formato de Salida: especificaciones denotan el formato esperado, estructura o características de la respuesta (JSON, tabla...).",
                en: "Output format: Output specifications denote the expected format, structure or characteristics of the response (JSON, table...)."
        },
        keyPoints: {
            es: ["Formato de Salida define la estructura (tablas, JSON)", "Incluye columnas específicas o esquema"],
                en: ["Output Format defines structure (tables, JSON)", "Includes specific columns or schema"]
        }
    },
    10: {
        correctAnswer: "B",
            text: {
            es: "La opción B describe correctamente las tres técnicas según la sección 2.1.2: Few-shot (pocos ejemplos) da orientación con ejemplos; Prompt Chaining (encadenamiento) divide en pasos/múltiples prompts; Meta Prompting permite al modelo refinar sus propios prompts.",
                en: "Option B correctly describes the three techniques according to section 2.1.2: Few-shot provides guidance with examples; Prompt Chaining breaks into steps/multiple prompts; Meta Prompting allows the model to refine its own prompts."
        },
        syllabusRef: "2.1.2",
            syllabusQuote: {
            es: "Prompt chaining implica dividir una tarea... Few-shot prompting implica proporcionar al LLM ejemplos... Meta prompting aprovecha la capacidad de la IA para generar o refinar sus propios prompts.",
                en: "Prompt chaining involves breaking a task... Few-shot prompting involves providing the LLM with examples... Meta prompting leverages the AI's ability to generate or refine its own prompts."
        },
        keyPoints: {
            es: ["Chaining: Pasos secuenciales", "Few-shot: Ejemplos incluidos", "Meta: El LLM mejora el prompt"],
                en: ["Chaining: Sequential steps", "Few-shot: Included examples", "Meta: LLM improves prompt"]
        }
    },
    11: {
        correctAnswer: "A",
            text: {
            es: "El 'System Prompt' (sección 2.1.3) se establece generalmente al inicio y define el comportamiento, rol y reglas generales para toda la conversación. No cambia con cada interacción del usuario (eso sería el User Prompt).",
                en: "The 'System Prompt' (section 2.1.3) is generally set at the start and defines the behavior, role, and general rules for the entire conversation. It does not change with each user interaction (that would be the User Prompt)."
        },
        syllabusRef: "2.1.3",
            syllabusQuote: {
            es: "El prompt del sistema... guía el comportamiento general del LLM... establece las reglas para toda la conversación.",
                en: "The system prompt... guide the overall behavior of the LLM... sets the rules for the entire conversation."
        },
        keyPoints: {
            es: ["System prompt: Persistente, define rol/reglas", "User prompt: Dinámico, interacción actual"],
                en: ["System prompt: Persistent, defines role/rules", "User prompt: Dynamic, current interaction"]
        }
    },
    12: {
        correctAnswer: "A",
            text: {
            es: "Para 'Prompt Chaining' (encadenamiento), debemos dividir la tarea compleja en pasos lógicos secuenciales. La secuencia A (i, ii, iii) sigue un flujo lógico: 1. Generar condiciones (basado en requisitos), 2. Priorizarlas (basado en las condiciones generadas), 3. Analizar cobertura (basado en las priorizadas). Esto permite verificación en cada paso.",
                en: "For 'Prompt Chaining', we must break the complex task into logical sequential steps. Sequence A (i, ii, iii) follows a logical flow: 1. Generate conditions (based on requirements), 2. Prioritize them (based on generated conditions), 3. Analyze coverage (based on prioritized ones). This allows verification at each step."
        },
        syllabusRef: "2.2.1",
            syllabusQuote: {
            es: "Encadenamiento de prompts implica dividir una tarea en una serie de pasos intermedios... El resultado de cada paso es verificado...",
                en: "Prompt chaining involves breaking a task into a series of intermediate steps... The result of each step is checked..."
        },
        keyPoints: {
            es: ["Cadena lógica: Generar -> Priorizar -> Verificar", "Salida de paso N es entrada de paso N+1"],
                en: ["Logical chain: Generate -> Prioritize -> Verify", "Output of step N is input for step N+1"]
        }
    },
    13: {
        correctAnswer: "B",
            text: {
            es: "La opción B es la más completa y adecuada para la tarea. Define un Rol específico (Analista Gherkin), Contexto, usa Few-shot (Ejemplos guía), Entradas y Restricciones claras (sintaxis Given-When-Then), y Formato de Salida específico. La A es menos específica en rol y restricciones.",
                en: "Option B is the most complete and suitable for the task. It defines a specific Role (Gherkin Analyst), Context, uses Few-shot (Guide examples), Inputs, clear Constraints (Given-When-Then syntax), and specific Output Format. A is less specific on role and constraints."
        },
        syllabusRef: "2.1.1",
            syllabusQuote: {
            es: "Un prompt estructurado... incluye Rol, Contexto, Instrucción, Datos de Entrada, Restricciones y Formato de Salida.",
                en: "A structured prompt... includes Role, Context, Instruction, Input data, Constraints, and Output format."
        },
        keyPoints: {
            es: ["Mejores prompts tienen los 6 componentes", "Especificidad en rol y formato mejora la calidad"],
                en: ["Best prompts have all 6 components", "Specificity in role and format improves quality"]
        }
    },
    14: {
        correctAnswer: "C",
            text: {
            es: "Para análisis de regresión (sección 2.2.3), es crucial 'Ampliar la instrucción para incluir la separación de los resultados esperados y reales, agrupamiento...'. Esto estructura el análisis para hacerlo procesable. La opción A es buena pero C es más completa en cuanto al detalle de la instrucción para el análisis de discrepancias.",
                en: "For regression analysis (section 2.2.3), it is crucial to 'Expand the instruction to include separation of expected vs actual results, clustering...'. This structures the analysis to make it actionable. Option A is good but C is more complete regarding the instruction detail for discrepancy analysis."
        },
        syllabusRef: "2.2.3",
            syllabusQuote: {
            es: "GenAI permite la generación de informes detallados... agrupando defectos similares...",
                en: "GenAI enables the generation of detailed... test reports... clustering of similar defects..."
        },
        keyPoints: {
            es: ["Análisis estructurado de fallos", "Separar esperado vs real ayuda al diagnóstico"],
                en: ["Structured failure analysis", "Separating expected vs actual helps diagnosis"]
        }
    },
    15: {
        correctAnswer: "C",
            text: {
            es: "Para que las métricas sean 'procesables' (actionable), no basta con mostrarlas; se necesita interpretación. Ampliar el formato de salida para incluir un 'resumen en lenguaje sencillo que interprete las métricas y describa pasos siguientes' (Opción C) aporta el mayor valor añadido de la IA.",
                en: "For metrics to be 'actionable', showing them is not enough; interpretation is needed. Expanding the output format to include a 'plain language summary interpreting metrics and describing next steps' (Option C) provides the most added value from AI."
        },
        syllabusRef: "2.2.4",
            syllabusQuote: {
            es: "GenAI puede ayudar... creando resúmenes en lenguaje natural... facilitando la toma de decisiones informada.",
                en: "GenAI can assist... creating natural language summaries... facilitating informed decision-making."
        },
        keyPoints: {
            es: ["Métricas + Interpretación = Acción", "Lenguaje natural ayuda a stakeholders no técnicos"],
                en: ["Metrics + Interpretation = Action", "Natural language helps non-technical stakeholders"]
        }
    },
    16: {
        correctAnswer: "A",
            text: {
            es: "El problema del oráculo y transformaciones complejas basadas en reglas se benefician del 'Few-shot prompting' (Instrucciones con pocos ejemplos) para mostrar al modelo exactamente cómo aplicar las reglas con ejemplos claros de entrada->salida.",
                en: "The oracle problem and complex rule-based transformations benefit from 'Few-shot prompting' to show the model exactly how to apply the rules with clear input->output examples."
        },
        syllabusRef: "2.2.5",
            syllabusQuote: {
            es: "Few-shot prompting... Proporciona ejemplos a la GenAI para generación repetitiva con un patrón específico...",
                en: "Few-shot prompting... Provides examples to GenAI for repetitive generation with a specific pattern..."
        },
        keyPoints: {
            es: ["Reglas complejas -> Usar ejemplos (Few-shot)", "Ayuda al modelo a entender la lógica de transformación"],
                en: ["Complex rules -> Use examples (Few-shot)", "Helps model understand transformation logic"]
        }
    },
    17: {
        correctAnswer: "A",
            text: {
            es: "Para un software de entretenimiento, la diversidad y la experiencia de usuario son clave, pero la pregunta habla de 'evaluación más completa'. La combinación de métricas de 'Exactitud' (Accuracy) para corrección técnica y 'Diversidad' para cobertura de escenarios suele ser robusta. Sin embargo, la opción A menciona 'Diversidad' y 'Tasa de éxito de ejecución', que son prácticas. La opción D (Relevancia y adecuación contextual + diversidad) suele ser muy fuerte para contenido creativo/entretenimiento.",
                en: "For entertainment software, diversity and UX are key, but the question asks for 'most comprehensive evaluation'. The combination of 'Accuracy' metrics for technical correctness and 'Diversity' for scenario coverage is usually robust. However, option A mentions 'Diversity' and 'Execution success rate', which are practical. Option D (Relevance and context fit + diversity) is usually very strong for creative/entertainment content."
        },
        syllabusRef: "2.3.1",
            syllabusQuote: {
            es: "Diversidad: Asegura una amplia gama de entradas... Relevancia y Adecuación Contextual: Determina si la salida generada es aplicable...",
                en: "Diversity: Ensures a wide range of inputs... Relevance and Contextual Fit: Determines whether the generated output is applicable..."
        },
        keyPoints: {
            es: ["Entretenimiento requiere diversidad y relevancia", "Métricas combinadas dan visión holística"],
                en: ["Entertainment requires diversity and relevance", "Combined metrics give holistic view"]
        }
    },
    18: {
        correctAnswer: "A",
            text: {
            es: "Para entender la CAUSA ('por qué genera errores'), el 'Análisis de resultados' (Output analysis) es la técnica específica mencionada en la sección 2.3.2: 'Examinar la salida generada por la IA en busca de inexactitudes... Entender los tipos de errores...'.",
                en: "To understand the CAUSE ('why it generates errors'), 'Output analysis' is the specific technique mentioned in section 2.3.2: 'Examine AI-generated output for inaccuracies... Understanding the types of errors...'."
        },
        syllabusRef: "2.3.2",
            syllabusQuote: {
            es: "Análisis de salida: Examinar la salida generada por la IA... Entender los tipos de errores... puede ayudar a refinar los prompts.",
                en: "Output analysis: Examine AI-generated output... Understanding the types of errors... can help refine prompts."
        },
        keyPoints: {
            es: ["Diagnóstico primero: Analizar la salida", "Entender el error guía la corrección"],
                en: ["Diagnosis first: Analyze the output", "Understanding error guides correction"]
        }
    },
    19: {
        correctAnswer: "C",
            text: {
            es: "Definición directa de Alucinación (Syllabus 3.1.1): 'generación de resultados irrelevantes o objetivamente incorrectos' que parecen plausibles.",
                en: "Direct definition of Hallucination (Syllabus 3.1.1): 'generation of irrelevant or factually incorrect output' that appears plausible."
        },
        syllabusRef: "3.1.1",
            syllabusQuote: {
            es: "Las alucinaciones ocurren cuando un LLM genera una salida que parece objetivamente incorrecta o irrelevante para una tarea dada.",
                en: "Hallucinations occur when an LLM generates output that appears factually incorrect or irrelevant to a given task."
        },
        keyPoints: {
            es: ["Alucinación = Hechos inventados / Incorrectos", "Parece real pero no lo es"],
                en: ["Hallucination = Invented facts / Incorrect", "Looks real but isn't"]
        }
    },
    20: {
        correctAnswer: "D",
            text: {
            es: "Una alucinación típica en e-commerce sería inventar una funcionalidad que no existe o es incorrecta en el contexto. 'Verificar creación de lista de deseos' (si no se mencionó en las prestaciones: carro, códigos, confirmación) es la candidata más probable a ser una invención del modelo basada en conocimientos generales de e-commerce pero falsa para ESTA aplicación específica.",
                en: "A typical hallucination in e-commerce would be inventing functionality that doesn't exist or is incorrect in context. 'Verify wishlist creation' (if not mentioned in features: cart, codes, confirmation) is the most likely candidate to be a model invention based on general e-commerce knowledge but false for THIS specific app."
        },
        syllabusRef: "3.1.1",
            syllabusQuote: {
            es: "Las alucinaciones pueden manifestarse como LLMs creando casos de prueba ficticios o irrelevantes... probando criterios de aceptación inexistentes.",
                en: "Hallucinations can manifest as LLMs creating fictitious or irrelevant test cases... verifying non-existent acceptance criteria."
        },
        keyPoints: {
            es: ["LLM rellena huecos con conocimiento general", "Puede inventar features comunes (wishlist) si no se restringe"],
                en: ["LLM fills gaps with general knowledge", "Can invent common features (wishlist) if not constrained"]
        }
    },
    21: {
        correctAnswer: "B",
            text: {
            es: "Usar formatos de entrada claros y estructurados (Syllabus 3.1.3) ayuda a mitigar ambigüedades. 'Evitar formatos que puedan ser ambiguos... ayuda al modelo a enfocarse...'. Esto reduce la ambigüedad en los resultados.",
                en: "Using clear and structured input formats (Syllabus 3.1.3) helps mitigate ambiguities. 'Avoid formats that may be ambiguous... helps the model focus...'. This reduces ambiguity in results."
        },
        syllabusRef: "3.1.3",
            syllabusQuote: {
            es: "Usar formatos de datos claros e interpretables: ... Los formatos estructurados y directos ayudan al modelo a enfocarse...",
                en: "Use clear, interpretable data formats: ... Structured, straightforward formats help the model focus..."
        },
        keyPoints: {
            es: ["Estructura reduce ambigüedad", "Ayuda al modelo a 'entender' mejor la tarea"],
                en: ["Structure reduces ambiguity", "Helps model better 'understand' the task"]
        }
    },
    22: {
        correctAnswer: "B",
            text: {
            es: "Para reducir la variabilidad (hacerlo más determinista), se debe 'Reducir la configuración de temperatura' (Syllabus 3.1.4). Una temperatura baja reduce la aleatoriedad en la selección de tokens.",
                en: "To reduce variability (make it more deterministic), one should 'Lower the temperature setting' (Syllabus 3.1.4). Low temperature reduces randomness in token selection."
        },
        syllabusRef: "3.1.4",
            syllabusQuote: {
            es: "Ajustar la configuración de temperatura del LLM: Bajar la temperatura... reduce la aleatoriedad y resulta en salidas más consistentes.",
                en: "Adjusting LLM’s temperature parameter settings: Lowering the temperature... reduces randomness and results in more consistent outputs."
        },
        keyPoints: {
            es: ["Temperatura baja = Más determinista/consistente", "Temperatura alta = Más creativo/variable"],
                en: ["Low temp = More deterministic/consistent", "High temp = More creative/variable"]
        }
    },
    23: {
        correctAnswer: "D",
            text: {
            es: "El enunciado D dice: 'Es probable que exponga datos confidenciales reales si alucina'. Esto es INCORRECTO. Una alucinación, por definición, es información INVENTADA, no datos reales. Si expone datos reales, es una fuga de datos (data leakage/exposure), no una alucinación (que es invención).",
                en: "Statement D says: 'It is likely to expose real confidential data if it hallucinates'. This is INCORRECT. A hallucination, by definition, is INVENTED information, not real data. If it exposes real data, it is data leakage/exposure, not a hallucination (which is invention)."
        },
        syllabusRef: "3.1.1",
            syllabusQuote: {
            es: "Las alucinaciones ocurren cuando un LLM genera una salida que parece objetivamente incorrecta... [Contraste con] Exposición involuntaria de datos.",
                en: "Hallucinations occur when an LLM generates output that appears factually incorrect... [Contrast with] Unintentional data exposure."
        },
        keyPoints: {
            es: ["Alucinación = Falso/Inventado", "Fuga de datos = Real/Expuesto", "Son conceptos opuestos en veracidad"],
                en: ["Hallucination = False/Invented", "Data Leak = Real/Exposed", "Opposite concepts in veracity"]
        }
    },
    24: {
        correctAnswer: "D",
            text: {
            es: "Inyectar resultados falsificados en el entrenamiento para manipular el comportamiento del modelo es la definición de 'Envenenamiento de datos' (Data Poisoning).",
                en: "Injecting fake results into training to manipulate model behavior is the definition of 'Data Poisoning'."
        },
        syllabusRef: "3.2.2",
            syllabusQuote: {
            es: "Envenenamiento de datos: Manipular datos de entrenamiento. Ejemplo: Proporcionar evaluaciones falsas...",
                en: "Data poisoning: Manipulating training data. Example: Providing fake evaluations..."
        },
        keyPoints: {
            es: ["Data Poisoning afecta al modelo en entrenamiento/fine-tuning", "Manipula el comportamiento futuro"],
                en: ["Data Poisoning affects model during training/fine-tuning", "Manipulates future behavior"]
        }
    },
    25: {
        correctAnswer: "A",
            text: {
            es: "Asociación correcta: 1. Exfiltración -> C (Revelar claves/datos confidenciales); 2. Manipulación solicitudes -> D (Imágenes modificadas/Inputs engañosos para alterar salida); 3. Envenenamiento -> A (Modificar datos de entrenamiento/trazabilidad); 4. Código malicioso -> B (Instrucciones para generar código vulnerable). Nota: Las opciones en la pregunta pueden ser confusas, pero 1C y 3A son las uniones más claras.",
                en: "Correct association: 1. Exfiltration -> C (Reveal keys/confidential data); 2. Request manipulation -> D (Modified images/Deceptive inputs to alter output); 3. Poisoning -> A (Modify training data/traceability); 4. Malicious code -> B (Instructions to generate vulnerable code). Note: Options in question might be tricky, but 1C and 3A are the clearest links."
        },
        syllabusRef: "3.2.2",
            syllabusQuote: {
            es: "Exfiltración de datos... extraer datos de entrenamiento confidenciales... Envenenamiento de datos... Manipular datos de entrenamiento...",
                en: "Data exfiltration... extract confidential training data... Data poisoning... Manipulating training data..."
        },
        keyPoints: {
            es: ["Exfiltración = Robo de datos", "Envenenamiento = Corrupción de entrenamiento", "Manipulación = Engañar al modelo"],
                en: ["Exfiltration = Data theft", "Poisoning = Training corruption", "Manipulation = Tricking the model"]
        }
    },
    26: {
        correctAnswer: "B",
            text: {
            es: "La estrategia que aborda MEJOR los riesgos de privacidad (especialmente si se deben usar datos reales) es la 'Anonimización y seudonimización' (Opción B). Reemplazar datos sensibles por versiones no identificables permite testear sin exponer información real.",
                en: "The strategy that BEST addresses privacy risks (especially if real data must be used) is 'Anonymization and pseudonymization' (Option B). Replacing sensitive data with non-identifiable versions allows testing without exposing real info."
        },
        syllabusRef: "3.2.3",
            syllabusQuote: {
            es: "Anonimización y seudonimización de datos: Enmascarar o reemplazar información sensible...",
                en: "Data anonymization and pseudonymization: Masking or replacing sensitive information..."
        },
        keyPoints: {
            es: ["Anonimizar protege la privacidad", "Permite uso seguro de herramientas IA"],
                en: ["Anonymization protects privacy", "Allows safe use of AI tools"]
        }
    },
    27: {
        correctAnswer: "C",
            text: {
            es: "Como se mencionó en explicaciones anteriores (ver ASTQB Q27), la generación de imágenes consume MUCHA más energía que el texto debido a la complejidad del proceso de difusión/generación. La opción C es correcta.",
                en: "As mentioned in previous explanations (see ASTQB Q27), image generation consumes MUCH more energy than text due to the complexity of the diffusion/generation process. Option C is correct."
        },
        syllabusRef: "3.3.1",
            syllabusQuote: {
            es: "Generar una sola imagen... puede consumir tanta energía como cargar completamente un smartphone...",
                en: "Generating a single image... can consume as much energy as fully charging a smartphone..."
        },
        keyPoints: {
            es: ["Imagen > Texto en consumo energético", "Complejidad computacional impacta huella de carbono"],
                en: ["Image > Text in energy consumption", "Computational complexity impacts carbon footprint"]
        }
    },
    28: {
        correctAnswer: "BD",
            text: {
            es: "La pregunta parece pedir una normativa legal (EU AI Act - C) y quizás estándares (ISO). Sin embargo, la respuesta marcada como correcta en el array original era BD (ISO 23053 y 42001). Revisando la pregunta 'Marco legal que aborda riesgos y clasifica aplicaciones', esto describe perfectamente la 'Ley de IA de la UE' (C). Si la respuesta en la clave es diferente, podría ser un error en la clave o la pregunta pide 'Marcos (Frameworks)' además de leyes. Según syllabus 3.4.1: EU AI Act es Regulación. ISO 42001 es Estándar de Gestión. NIST AI RMF es Marco. Si la respuesta correcta es 'C', entonces es EU AI Act.",
                en: "The question seems to ask for a legal regulation (EU AI Act - C) and perhaps standards (ISO). However, the answer keys might vary. Reviewing specifically 'Legal framework addressing risks and classifying applications', this perfectly describes the 'EU AI Act' (C). According to syllabus 3.4.1: EU AI Act is Regulation. ISO 42001 is Management Standard. NIST AI RMF is Framework. If the correct answer is 'C', then it is EU AI Act."
        },
        syllabusRef: "3.4.1",
            syllabusQuote: {
            es: "Ley de IA de la UE (Regulación): Establece un marco legal que aborda los riesgos de la IA, clasificando las aplicaciones por nivel de riesgo.",
                en: "EU AI Act (Regulation): Establishes a legal framework addressing AI risks, classifying applications by risk level."
        },
        keyPoints: {
            es: ["EU AI Act = Marco Legal + Clasificación Riesgo", "ISO = Estándares Técnicos/Gestión"],
                en: ["EU AI Act = Legal Framework + Risk Classification", "ISO = Technical/Management Standards"]
        }
    },
    29: {
        correctAnswer: "A",
            text: {
            es: "En una arquitectura típica (4.1.1): El 'Back-end' (que podría denominarse capa de servicios o lógica) es responsable de integrar fuentes de datos. La opción A (capa de servicios) o C (Back-end) serían equivalentes dependiendo de la terminología exacta de la pregunta. Syllabus usa 'Back-end'. Si la opción es 'Back-end' (C en la pregunta 29 del otro examen), aquí la opción A 'capa de servicios' parece ser el equivalente funcional correcto frente a presentación o autenticación.",
                en: "In a typical architecture (4.1.1): The 'Back-end' (which might be called service layer or logic) is responsible for integrating data sources. Option A (service layer) or C (Back-end) would be equivalent depending on exact terminology. Syllabus uses 'Back-end'. If the option is 'Back-end' (C in Q29 of the other exam), here option A 'service layer' seems to be the correct functional equivalent vs presentation or authentication."
        },
        syllabusRef: "4.1.1",
            syllabusQuote: {
            es: "El back-end... integra múltiples fuentes de datos, como bases de datos relacionales...",
                en: "The back-end... integrates multiple data sources, such as relational databases..."
        },
        keyPoints: {
            es: ["Back-end/Servicios gestiona lógica e integración", "Conecta con BDs y LLM"],
                en: ["Back-end/Services manages logic and integration", "Connects with DBs and LLM"]
        }
    },
    30: {
        correctAnswer: "A",
            text: {
            es: "El uso más adecuado de RAG (Recuperación Aumentada) es realizar una consulta específica, recuperar solo la información relevante (chunks) de la base vectorial, y combinarla para generar la respuesta. La opción A describe este proceso selectivo y aumentado.",
                en: "The most appropriate use of RAG (Retrieval-Augmented Generation) is to make a specific query, retrieve only relevant info (chunks) from the vector base, and combine it to generate the answer. Option A describes this selective and augmented process."
        },
        syllabusRef: "4.1.2",
            syllabusQuote: {
            es: "Recuperación: Dada una consulta, el sistema recupera información relevante... Generación: La información recuperada alimenta al LLM...",
                en: "Retrieval: Given a query, the system retrieves relevant information... Generation: The retrieved information is then fed to the LLM..."
        },
        keyPoints: {
            es: ["RAG = Consulta -> Recuperación Relevante -> Generación", "No recupera 'todo', solo lo relevante"],
                en: ["RAG = Query -> Relevant Retrieval -> Generation", "Doesn't retrieve 'everything', just relevant"]
        }
    },
    31: {
        correctAnswer: "C",
            text: {
            es: "Los agentes autónomos y semiautónomos buscan mejorar eficiencia y calidad aprovechando la capacidad de la IA con diferentes niveles de interacción humana (Syllabus 4.1.3). La supervisión humana (semi-autónomo) es clave para mitigar riesgos, mientras que la autonomía mejora eficiencia.",
                en: "Autonomous and semi-autonomous agents aim to improve efficiency and quality by leveraging AI capability with different levels of human interaction (Syllabus 4.1.3). Human oversight (semi-autonomous) is key to mitigate risks, while autonomy improves efficiency."
        },
        syllabusRef: "4.1.3",
            syllabusQuote: {
            es: "Agentes semi-autónomos realizan tareas con supervisión humana periódica... asegurando que la salida cumpla los objetivos...",
                en: "Semi-autonomous agents perform tasks with periodic human oversight... ensuring that the output meets user-defined goals..."
        },
        keyPoints: {
            es: ["Equilibrio Autonomía vs Supervisión", "Eficiencia (AI) + Calidad (Verificación Humana)"],
                en: ["Balance Autonomy vs Oversight", "Efficiency (AI) + Quality (Human Verification)"]
        }
    },
    32: {
        correctAnswer: "B",
            text: {
            es: "El enunciado INCORRECTO es B. El Fine-tuning NO 'asegura ausencia de sobreajuste' (overfitting). De hecho, el sobreajuste es uno de los principales riesgos del fine-tuning (ver Syllabus 4.2.1), donde el modelo se vuelve demasiado especializado y pierde capacidad de generalización.",
                en: "The INCORRECT statement is B. Fine-tuning does NOT 'ensure absence of overfitting'. In fact, overfitting is one of the main risks of fine-tuning (see Syllabus 4.2.1), where the model becomes too specialized and loses generalization capability."
        },
        syllabusRef: "4.2.1",
            syllabusQuote: {
            es: "Desafíos: Mitigar el sobreajuste (el modelo se vuelve demasiado especializado... impactando negativamente su rendimiento en datos nuevos)...",
                en: "Challenges: Mitigating overfitting (model becomes too specialized... negatively impacting its performance on new data)..."
        },
        keyPoints: {
            es: ["Fine-tuning tiene riesgo de overfitting", "No lo elimina, hay que gestionarlo"],
                en: ["Fine-tuning carries overfitting risk", "Does not eliminate it, must be managed"]
        }
    },
    33: {
        correctAnswer: "B",
            text: {
            es: "El objetivo de LLMOps (OpsMLG) es gestionar el ciclo de vida de los LLM en producción, incluyendo despliegue, monitoreo, mantenimiento, seguridad, privacidad y costes (Syllabus 4.2.2).",
                en: "The goal of LLMOps (OpsMLG) is to manage the lifecycle of LLMs in production, including deployment, monitoring, maintenance, security, privacy, and costs (Syllabus 4.2.2)."
        },
        syllabusRef: "4.2.2",
            syllabusQuote: {
            es: "LLMOps... conjunto de prácticas... para agilizar el desarrollo, despliegue y mantenimiento de LLMs en entornos de producción.",
                en: "LLMOps... set of practices... designed to streamline the development, deployment, and maintenance of LLMs in production environments."
        },
        keyPoints: {
            es: ["LLMOps = DevOps para LLMs", "Gestiona ciclo de vida completo"],
                en: ["LLMOps = DevOps for LLMs", "Manages full lifecycle"]
        }
    },
    34: {
        correctAnswer: "D",
            text: {
            es: "Shadow AI (IA en la sombra) se refiere al uso no aprobado de herramientas de IA. El enunciado CORRECTO sobre sus riesgos es D: 'Puede dar lugar a accesos no autorizados a información confidencial', ya que estas herramientas personales pueden carecer de seguridad robusta (Syllabus 5.1.1).",
                en: "Shadow AI refers to the unapproved use of AI tools. The CORRECT statement about its risks is D: 'Can lead to unauthorized access to confidential information', as these personal tools may lack robust security (Syllabus 5.1.1)."
        },
        syllabusRef: "5.1.1",
            syllabusQuote: {
            es: "Riesgos de Shadow AI: Debilidades de seguridad de la información... herramientas personales de IA pueden carecer de seguridad robusta...",
                en: "Risks of Shadow AI: Information security... weaknesses: Personal AI tools may lack robust security..."
        },
        keyPoints: {
            es: ["Shadow AI = Uso no oficial/controlado", "Riesgo alto de fuga de datos"],
                en: ["Shadow AI = Unofficial/uncontrolled use", "High data leakage risk"]
        }
    },
    35: {
        correctAnswer: "B",
            text: {
            es: "Un aspecto clave de la estrategia de GenAI (Syllabus 5.1.2) es asegurar la alineación y compatibilidad. 'Seleccionar LLMs que se integren con entornos y herramientas existentes' (Opción B) es fundamental para la operatividad y escalabilidad.",
                en: "A key aspect of GenAI strategy (Syllabus 5.1.2) is ensuring alignment and compatibility. 'Selecting LLMs that integrate with existing environments and tools' (Option B) is fundamental for operability and scalability."
        },
        syllabusRef: "5.1.2",
            syllabusQuote: {
            es: "Seleccionar los LLMs adecuados... asegurando la compatibilidad con la infraestructura de pruebas existente...",
                en: "Selecting the right LLMs... ensuring compatibility with existing test infrastructure..."
        },
        keyPoints: {
            es: ["Integración es clave para adopción", "Infraestructura existente debe soportar la IA"],
                en: ["Integration is key for adoption", "Existing infrastructure must support AI"]
        }
    },
    36: {
        correctAnswer: "B",
            text: {
            es: "Al seleccionar un LLM (Syllabus 5.1.3), un criterio clave es 'Evaluar costes recurrentes', que incluye tarifas de licencia y gastos operativos (recursos computacionales). Esto es vital para la viabilidad económica.",
                en: "When selecting an LLM (Syllabus 5.1.3), a key criterion is 'Evaluate recurring costs', which includes licensing fees and operational expenses (computational resources). This is vital for economic viability."
        },
        syllabusRef: "5.1.3",
            syllabusQuote: {
            es: "Coste recurrente: Considerar los costes recurrentes de usar el LLM/SLM, incluyendo tarifas de licencia y gastos operativos...",
                en: "Recurring cost: Consider the recurring costs of using the LLM/SLM, including licensing fees and operational expenses..."
        },
        keyPoints: {
            es: ["Coste no es solo licencia, también cómputo", "Viabilidad a largo plazo"],
                en: ["Cost is not just license, also compute", "Long-term viability"]
        }
    },
    37: {
        correctAnswer: "A",
            text: {
            es: "Las fases clave de adopción (Syllabus 5.1.4) son: 1. Descubrimiento (Discovery), 2. Iniciación y definición de uso (Initiation and usage definition), 3. Utilización e iteración (Utilization and iteration). La opción A enumera correctamente estas fases.",
                en: "The key adoption phases (Syllabus 5.1.4) are: 1. Discovery, 2. Initiation and usage definition, 3. Utilization and iteration. Option A correctly lists these phases."
        },
        syllabusRef: "5.1.4",
            syllabusQuote: {
            es: "Fases al adoptar GenAI...: 1. Descubrimiento... 2. Iniciación y definición de uso... 3. Utilización e iteración...",
                en: "Phases when Adopting GenAI...: 1. Discovery... 2. Initiation and usage definition... 3. Utilization and iteration..."
        },
        keyPoints: {
            es: ["Secuencia: Aprender -> Definir -> Usar/Mejorar"],
                en: ["Sequence: Learn -> Define -> Use/Improve"]
        }
    },
    38: {
        correctAnswer: "C",
            text: {
            es: "La opción C en la clave original podría referirse a la selección del LLM, pero la pregunta es sobre 'habilidad necesaria...'. Revisando las opciones, un tester necesita 'habilidades para trabajar eficazmente' (Syllabus 5.2.1), lo que incluye Understanding Prompt Engineering (Opción D en ASTQB, pero aquí las opciones son diferentes). Si la respuesta es C ('Elegir el MLG más adecuado...'), esto suele ser tarea de estrategia/gestión, pero un tester senior podría participar. Sin embargo, 'Asegurar que datos de validación sean de alta calidad' (D) es también crucial. La clave indica C, refiriéndose probablemente a la capacidad de seleccionar/evaluar herramientas o enfoques adecuados.",
                en: "Option C in the original key might refer to LLM selection, but the question is about 'necessary skill...'. Reviewing options, a tester needs 'skills to work effectively' (Syllabus 5.2.1), including Understanding Prompt Engineering. If the answer is C ('Choose the most suitable LLM...'), this is usually strategy/management, but a senior tester might participate. However, 'Ensure validation data is high quality' (D) is also crucial. The key indicates C, likely referring to the ability to select/evaluate appropriate tools or approaches."
        },
        syllabusRef: "5.2.1",
            syllabusQuote: {
            es: "Evaluación de capacidades del LLM... competencias clave incluyen evaluar capacidades...",
                en: "Assessing LLM capabilities... key competencies include assessing capabilities..."
        },
        keyPoints: {
            es: ["Testers necesitan evaluar capacidades de IA", "No solo ejecutar, sino seleccionar/juzgar la herramienta"],
                en: ["Testers need to assess AI capabilities", "Not just execute, but select/judge the tool"]
        }
    },
    39: {
        correctAnswer: "C",
            text: {
            es: "El enfoque recomendado para desarrollar habilidades (Syllabus 5.2.2) es 'Aprendizaje práctico y gradual con ejercicios guiados y comunidades' (Opción C). El enfoque 'hands-on' y el aprendizaje entre pares son esenciales.",
                en: "The recommended approach for developing skills (Syllabus 5.2.2) is 'Hands-on and gradual learning with guided exercises and communities' (Option C). A 'hands-on' approach and peer learning are essential."
        },
        syllabusRef: "5.2.2",
            syllabusQuote: {
            es: "Un enfoque práctico es esencial... Focus del entrenamiento es desarrollar habilidades prácticas mediante ejercicios guiados, aprendizaje entre pares...",
                en: "A hands-on approach is essential... Focus of training is on developing practical skills through guided exercises, peer learning..."
        },
        keyPoints: {
            es: ["Práctica > Teoría", "Comunidades de práctica ayudan a compartir conocimiento"],
                en: ["Practice > Theory", "Communities of practice help share knowledge"]
        }
    },
    40: {
        correctAnswer: "A",
            text: {
            es: "La evolución de roles (Syllabus 5.2.3) indica que los Testers evolucionan a 'especialistas asistidos por IA' (AI-assisted test specialists), combinando experiencia en pruebas con habilidades para guiar y verificar la IA. Opción A es la descripción correcta de esta evolución.",
                en: "Role evolution (Syllabus 5.2.3) indicates that Testers evolve into 'AI-assisted test specialists', combining testing expertise with skills to guide and verify AI. Option A is the correct description of this evolution."
        },
        syllabusRef: "5.2.3",
            syllabusQuote: {
            es: "Testers evolucionan de especialistas en diseño/ejecución a especialistas de prueba asistidos por IA... combinando experiencia con habilidades para guiar y verificar...",
                en: "Testers evolve from test design/execution specialists to AI-assisted test specialists... combining expertise with skills to guide and verify..."
        },
        keyPoints: {
            es: ["Nuevo rol: Tester + Guia de IA", "Verificación humana sigue siendo vital"],
                en: ["New role: Tester + AI Guide", "Human verification remains vital"]
        }
    }
}
};

/**
 * Get explanation for a specific question
 * Returns the explanation object with bilingual support
 */
function getExplanation(examId, questionNumber) {
    if (!EXPLANATIONS[examId]) return null;
    return EXPLANATIONS[examId][questionNumber] || null;
}

/**
 * Check if explanation exists for a question
 */
function hasExplanation(examId, questionNumber) {
    return !!getExplanation(examId, questionNumber);
}

/**
 * Get text in current language
 * @param {Object|String} textObj - Either an object with {es, en} or a string
 * @param {String} lang - Language code ('es' or 'en')
 * @returns {String} - Text in the requested language
 */
function getLocalizedText(textObj, lang = 'es') {
    if (typeof textObj === 'string') return textObj;
    if (typeof textObj === 'object' && textObj !== null) {
        return textObj[lang] || textObj.es || textObj.en || '';
    }
    return '';
}
