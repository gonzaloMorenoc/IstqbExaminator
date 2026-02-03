/**
 * Hardcoded exam data
 */

const CERTIFICATIONS = {
	"ct_genai": {
		name: "ISTQB CT-GenAI",
		icon: "🤖",
		desc: "Certified Tester in Generative AI testing. Foundation level topics.",
		exams: ["astqb_genai", "istqb_genai"]
	},
	"ctfl": {
		name: "ISTQB CTFL v4.0",
		icon: "🌱",
		desc: "Certified Tester Foundation Level. The essential core of testing.",
		exams: ["ctfl_sample_set_a_2025"]
	},
	"ct_tas": {
		name: "ISTQB CT-TAS",
		icon: "⚙️",
		desc: "Certified Tester Test Automation Strategy.",
		exams: ["ct_tas_official"]
	}
};

const EXAMS = {
	"astqb_genai": {
		certId: "ct_genai",
		name: "ASTQB CT-GenAI (Sample)",
		text: `
1. (1 pto) ¿Cuál de las siguientes opciones utiliza técnicas de aprendizaje profundo para crear contenido nuevo?
a. IA Simbólica
b. Aprendizaje automático clásico
c. Aprendizaje profundo
d. IA Generativa

2. (1 pto) Ha utilizado el mismo prompt varias veces, pero ha recibido respuestas diferentes del LLM. ¿Por qué ocurre esto?
a. Porque el prompt es incorrecto
b. Porque los LLM tienen un comportamiento no determinista
c. Porque los datos de entrenamiento eran defectuosos
d. Porque los LLM están entrenados para variar siempre la respuesta

3. (1 pto) ¿Cómo se relaciona la tokenización con los embeddings (incrustaciones)?
a. Los tokens son una representación numérica de cómo una palabra dada se incrusta en el modelo
b. Los tokens representan caracteres, subpalabras o palabras, y los embeddings capturan la relación semántica, sintáctica y contextual de los tokens
c. Los embeddings describen el componente de texto de tal manera que puede ser tokenizado para su uso dentro del modelo
d. Los embeddings identifican el comportamiento no determinista de un componente de palabra, que luego se utiliza para determinar el posicionamiento de su token utilizando un vector para representar su posición

4. (1 pto) Necesita un LLM que ayude con la toma de decisiones basada en un proceso similar a la lógica humana. ¿Qué tipo de LLM debería usar?
a. LLM Fundamental (Foundation LLM)
b. LLM ajustado por instrucciones (Instruction-tuned LLM)
c. LLM de Razonamiento (Reasoning LLM)
d. LLM Ad-hoc

5. (1 pto) ¿Cuál de las siguientes es una ventaja de utilizar un LLM aumentado con modelos de visión-lenguaje para desarrollar casos de prueba?
a. No hay ninguna ventaja porque este tipo de modelo se utiliza principalmente para aplicaciones militares
b. Puede crear casos de prueba que incluyan texto y señales visuales
c. Puede editar imágenes mucho más rápido y con mayor precisión que un humano
d. Puede generar código ejecutable a partir de wireframes (esquemas de página) y capturas de pantalla

6. (1 pto) Ha creado una automatización de pruebas que se utilizará para probar solicitudes de permisos de conducir. Hay una gran cantidad de datos disponibles para estas pruebas, pero llevaría demasiado tiempo probar con todos esos datos. ¿Cómo puede ayudar un LLM con este problema?
a. Puede crear nuevos datos sintéticos que protejan la información privada
b. Puede tomar los datos existentes y aumentarlos con datos que falten según las reglas de datos
c. Puede tomar los datos existentes y dividirlos en conjuntos más pequeños que contengan variaciones interesantes
d. Puede eliminar datos duplicados y reemplazarlos con datos nuevos

7. (1 pto) Su organización está desarrollando una herramienta de gestión de pruebas que utilizará IA para generar, clasificar y almacenar casos de prueba basados en requisitos, conocimientos generales de pruebas y problemas encontrados anteriormente. ¿Cuál de los siguientes modelos de interacción sería el mejor para utilizar?
a. Chatbots hablando con el LLM
b. Chatbots hablando con otros chatbots que han sido entrenados en su sistema
c. APIs del LLM para permitir que la información de la tarea de prueba pase hacia dentro y hacia fuera del LLM
d. APIs del LLM para pasar la información del caso de prueba al LLM para que se almacene allí

8. (1 pto) ¿Cuáles de los siguientes son los seis componentes de un prompt eficaz?
a. Cadena de Prompts, Persona, Instrucción, Suposiciones, Restricciones, Formato de Salida
b. Rol, Sesgo, Contexto, Instrucción, Datos de Entrada, Restricciones, Datos de Salida
c. Persona, Antecedentes, Instrucción, Datos de Entrada, Datos de Salida, Suposiciones
d. Rol, Contexto, Instrucción, Datos de Entrada, Restricciones, Formato de Salida

9. (1 pto) Ha proporcionado un prompt estructurado a un modelo de GenAI con respecto a la creación de casos de prueba. Ha especificado que desea recibir los casos de prueba en el siguiente formato:
- Descripción de la prueba
- Referencia a la fuente
- Pasos para completar
- Resultado esperado
Este es un ejemplo de ¿qué componente de un prompt estructurado?
a. Rol
b. Contexto
c. Instrucción
d. Formato de salida

10. (1 pto) Si tiene un proceso de prueba con tareas complejas y necesita verificar resultados intermedios antes de continuar, ¿qué técnica de prompting es la más apropiada?
a. Encadenamiento de prompts (Prompt chaining)
b. Prompting de pocos ejemplos (Few-shot prompting)
c. Prompting de cero ejemplos (Zero-shot prompting)
d. Meta prompting

11. (1 pto) ¿Cuál de las siguientes afirmaciones es verdadera con respecto a un prompt de usuario para un LLM?
a. Se establece una vez al inicio de la conversación
b. Normalmente lo establece el desarrollador
c. Normalmente cambia con cada interacción
d. Es independiente del usuario, por lo que la respuesta será consistente independientemente de cómo el usuario redacte el prompt

12. (2 ptos) Está trabajando en la sustitución de un sistema de comercio electrónico. Se le ha entregado un gran conjunto de condiciones de prueba para probar. No hay tiempo adecuado para probar todas las condiciones. Tiene un LLM entrenado en pruebas que puede utilizar. ¿Cómo puede utilizarlo mejor en esta situación?
a. El LLM puede crear una estimación de cuánto tiempo llevarán las pruebas basándose en condiciones de prueba similares. Este cronograma puede incorporarse luego al cronograma general del proyecto para permitir un tiempo adecuado para las pruebas.
b. Se puede alimentar al LLM con información sobre defectos previos, requisitos del usuario final y normativas de pago para permitirle determinar el riesgo relativo de todas las condiciones de prueba. Esto se puede utilizar después para priorizar las pruebas.
c. El LLM puede generar y ejecutar todos los casos de prueba basados en las condiciones de prueba, lo que ahorrará un tiempo significativo.
d. El LLM puede generar datos de prueba para cubrir cada escenario de compra posible. Esto asegurará que las pruebas no pasen por alto ningún caso límite, y eso ayudará al cronograma eliminando cualquier fuga de pruebas.

13. (2 ptos) Se le han entregado requisitos en forma de wireframes de la interfaz gráfica (GUI) e historias de usuario. Desea utilizarlos para crear las condiciones de prueba para un conjunto de pruebas. ¿Cómo debería usar los prompts para evaluar las entradas y crear las condiciones de prueba?
a. Aplicar prompts multimodales
b. Establecer parámetros del sistema bien definidos para definir los gráficos a utilizar
c. Aplicar encadenamiento de prompts
d. Usar meta prompting para que los prompts puedan refinarse continuamente

14. (2 ptos) Ha estado probando versiones del mismo software durante varios años. En lugar de mejorar la calidad, parece permanecer igual, con el mismo número elevado de defectos detectados durante las pruebas de cada lanzamiento. ¿Cómo podría ayudar la IA con este problema?
a. Podría analizar los fallos de prueba y priorizar las pruebas que fallaron la última vez para que se ejecuten primero en cada nuevo lanzamiento.
b. Podría usar meta prompting para revisar cada caso de prueba y determinar si es una prueba eficaz. Las pruebas ineficaces podrían eliminarse del conjunto general de pruebas.
c. Podría crear grandes conjuntos de datos de prueba que se usen en los lanzamientos del producto para asegurar que la variación de datos no esté causando los fallos repetidos.
d. Podría realizar un análisis de causa raíz sobre todos los defectos encontrados en los lanzamientos para determinar las causas comunes. Esta información podría utilizarse después para mejorar los procesos de desarrollo y análisis.

15. (2 ptos) Está trabajando en un proyecto crítico que está bajo el escrutinio de la alta dirección. Como resultado, es primordial informar del progreso de las pruebas de forma sencilla y clara. Está utilizando las capacidades de informes de pruebas de su sistema de gestión de pruebas, pero cualquier análisis de los problemas y tendencias debe hacerlo usted manualmente. ¿Cómo podría ayudar la IA con esta situación?
a. La IA podría analizar todos los defectos abiertos y verificar que la priorización sea correcta basándose en palabras clave en el informe de defectos.
b. La IA podría rastrear qué casos de prueba están encontrando la mayoría de los defectos, para que pueda destacarlos en sus informes.
c. La IA podría analizar la información de ejecución de casos de prueba y defectos y proporcionar información de tendencias y análisis de causa raíz mapeados a los casos de uso del software.
d. La IA enviaría automáticamente por correo electrónico los paneles existentes a los ejecutivos pertinentes para asegurar que siempre tengan la información más reciente disponible.

16. (2 ptos) Está trabajando en las pruebas de un nuevo sistema. Los requisitos son de alto nivel y carecen de detalle. ¿Qué técnica de prompting debería utilizar para empezar y obtener algunas ideas sobre cómo progresar con la generación de casos de prueba?
a. Encadenamiento de prompts (Prompt chaining)
b. Prompting de pocos ejemplos (Few-shot prompting)
c. Meta prompting
d. Prompting de cero ejemplos (Zero-shot prompting)

17. (1 pto) Está utilizando GenAI para crear casos de prueba para una aplicación fuertemente basada en reglas. Ha solicitado que utilice tablas de decisión para construir los casos de prueba. ¿Qué métrica sería la mejor para determinar qué tan bien lo ha hecho con esta solicitud?
a. Exactitud (Accuracy)
b. Recuperación (Recall)
c. Diversidad
d. Eficiencia temporal

18. (1 pto) Ha estado modificando iterativamente su prompt para la creación de casos de prueba con GenAI. Sigue obteniendo los mismos tipos de problemas con la salida, a pesar de que sigue refinando los prompts y añadiendo más información. ¿Qué técnica puede emplear para usar esos problemas y evaluar y refinar mejor los prompts?
a. Modificación iterativa del prompt
b. Pruebas A/B de prompts
c. Análisis de salida
d. Ajuste de la especificidad del prompt

19. (1 pto) ¿Cuál es el resultado de un error de razonamiento?
a. Una salida que favorece ciertos tipos de información, enfoques o suposiciones
b. Una salida basada en interpretaciones erróneas de estructuras lógicas
c. Una salida que parece plausible pero es factualmente incorrecta o irrelevante
d. Una salida que está solo parcialmente completa

20. (2 ptos) Está utilizando GenAI para desarrollar un plan de pruebas. Le ha suministrado los requisitos, el plan de proyecto de alto nivel, los cronogramas y los perfiles de los testers. A pesar de sus instrucciones, cuando le pide que genere el cronograma de pruebas, crea un nuevo miembro del equipo y lo pone en el cronograma para hacer que el esfuerzo de pruebas encaje en la línea de tiempo del proyecto. ¿Cuál es el problema y qué debería hacer al respecto?
a. Probablemente sea un problema de sesgo. Debería darle una mayor variedad de requisitos para sistemas similares para que genere un alcance mayor de pruebas.
b. Probablemente sea una alucinación. Debería instruir al modelo de IA de que esto es incorrecto para que aprenda.
c. Probablemente sea un error de razonamiento. Debería ejecutar los casos de prueba contra los objetos de prueba para verificar si los resultados esperados son válidos.
d. Probablemente sea un problema de temperatura. Debería reducir la temperatura para permitir un enfoque más específico.

21. (1 pto) ¿De qué manera ayuda comparar resultados a través de varios modelos diferentes a reducir las alucinaciones, errores de razonamiento y sesgos?
a. Puede combinar los resultados en un superconjunto de datos, lo que reducirá los errores en los datos
b. Puede seleccionar los datos que ocurren con la mayor frecuencia y saber que son los más precisos
c. Puede comparar diferentes salidas de los mismos prompts para detectar errores de salida y fiabilidad
d. Puede obtener los resultados más rápido utilizando múltiples modelos simultáneamente

22. (1 pto) ¿Cómo ayuda establecer un valor de semilla aleatoria (random seed) a mejorar la reproducibilidad en las salidas de LLM?
a. Al establecer un valor de semilla más bajo, el ajuste de temperatura aumenta automáticamente, lo que estrecha la distribución de probabilidad
b. Al establecer un valor de semilla más alto, se permite el uso de más semillas, lo que promoverá conjuntos de salida más grandes del LLM
c. Al establecer un valor de semilla variable, los valores de la secuencia aleatoria aumentan, lo que resulta en un conjunto de datos más grande
d. Al establecer un valor de semilla, el generador de números aleatorios tiene el mismo punto de partida, lo que asegurará que se use la misma secuencia pseudoaleatoria, lo que mejora la reproducibilidad

23. (1 pto) Si tiene un herramienta de GenAI que está procesando datos confidenciales de clientes, ¿qué debe asegurar?
a. No puede almacenar los datos en una forma no cifrada porque serán legibles por cualquiera
b. No puede almacenar los datos donde puedan ser accedidos por un usuario no autorizado, incluida otra herramienta de GenAI
c. No puede modificar y luego restaurar los datos porque serán incorrectos y podrían ser engañosos para otros usuarios
d. No puede acceder a ningún dato confidencial para ningún uso

24. (1 pto) Ha estado trabajando en una aplicación que procesa solicitudes de baja de empleados. Los datos que está utilizando contienen la fecha de nacimiento del empleado, pero ha reemplazado todas las fechas de nacimiento con una fecha predeterminada de 1/1/89. Está utilizando GenAI dentro de las bases de datos de su empresa para construir nuevos datos de prueba. Ahora ha descubierto que los datos de prueba contienen fechas de nacimiento de nuevo, y son las fechas reales. ¿De qué tipo de problema de privacidad de datos es este un ejemplo?
a. Falta de control sobre el uso de datos
b. Vulnerabilidad a ataques de seguridad
c. Evidencia de una introducción maliciosa de datos falsos
d. Exposición involuntaria de datos

25. (1 pto) ¿Qué tipo de vector de ataque se está utilizando cuando los resultados de los datos generados por IA se clasifican incorrectamente de forma intencionada?
a. Exfiltración de datos
b. Manipulación de solicitudes
c. Envenenamiento de datos (Data poisoning)
d. Generación de código malicioso

26. (1 pto) ¿Cuál es el propósito de la anonimización de datos?
a. Usar y procesar solo los datos legalmente permitidos y usar solo la menor cantidad necesaria
b. Enmascarar o reemplazar cualquier información privada con datos no identificables
c. Implementar un cifrado fuerte y controlar estrictamente el acceso a los datos
d. Asegurar que todos estén capacitados en el manejo adecuado de datos

27. (1 pto) ¿Cuál de las siguientes actividades de GenAI consume aproximadamente tanta energía como cargar un smartphone?
a. Generar una carta a su banco
b. Crear imágenes de pingüinos "de negocios" para una presentación
c. Crear solo una imagen de un pingüino
d. Generar un informe resumen del año financiero

28. (1 pto) ¿Cuál de los siguientes establece un marco legal que aborda los riesgos de la IA y clasifica las aplicaciones por nivel de riesgo?
a. ISO/IEC 42001:2023
b. ISO/IEC 23053:2022
c. Ley de IA de la UE (EU AI Act)
d. Marco de Gestión de Riesgos de IA del NIST

29. (1 pto) ¿Qué parte de la arquitectura en una infraestructura de pruebas impulsada por LLM es responsable de integrar múltiples fuentes de datos?
a. El front-end
b. El propio LLM
c. El back-end
d. El controlador de datos

30. (1 pto) ¿Cuáles son los dos pasos en el procesamiento RAG?
a. Entrada / Recuperación
b. Procesamiento / Salida
c. Acceso / Procesamiento
d. Recuperación / Generación

31. (1 pto) ¿Qué significa "orquestación" con respecto a los agentes impulsados por LLM?
a. Es cuando varios agentes trabajan juntos de manera coordinada para resolver problemas complejos de manera más eficiente
b. Es cuando más de tres agentes impulsados por LLM trabajan independientemente
c. Es cuando RAG es una parte integral de una infraestructura de pruebas impulsada por LLM
d. Es un término para el procesamiento en segundo plano

32. (1 pto) ¿Cómo puede el sobreajuste (overfitting) comprometer su modelo durante el ajuste fino (fine-tuning)?
a. Puede hacer que el LLM sea demasiado generalizado para ser aplicable y eficiente
b. Puede introducir alucinaciones y sesgos
c. Puede hacer que el modelo sea incapaz o impreciso al procesar datos que son nuevos para él
d. Puede crear una falta de transparencia

33. (1 pto) ¿Cuál de los siguientes tipos de despliegue de LLM está más preocupado por la privacidad de los datos?
a. Chatbots
b. Herramientas de prueba comerciales con componentes de IA
c. Herramientas de prueba comerciales desarrolladas internamente con componentes de IA
d. La privacidad de los datos es una preocupación crítica para todos estos tipos de despliegue

34. (1 pto) ¿Cómo se categoriza el riesgo de usar datos con derechos de autor sin la autorización adecuada cuando se utiliza Shadow AI (IA en la sombra)?
a. Debilidad de seguridad de la información
b. Debilidad de privacidad de datos
c. Problemas de cumplimiento (Compliance)
d. Propiedad intelectual vaga

35. (1 pto) ¿Por qué es importante una entrada de datos de alta calidad al implementar un enfoque de pruebas impulsado por LLM?
a. Será más rápido con buenos datos que produzcan menos errores
b. Producirá resultados fiables
c. Permitirá construir el mayor conjunto de datos posible
d. Asegurará que el acceso esté protegido y limitado

36. (1 pto) Está trabajando para convencer a su gerente de que una herramienta de GenAI sería útil para generar informes de prueba. ¿Qué capacidad importante del LLM debería evaluar para estar seguro de que le dará la razón?
a. Rendimiento del modelo
b. Potencial de ajuste fino (fine-tuning)
c. Coste directo
d. Comunidad y soporte

37. (1 pto) ¿Cuál es la primera fase clave al adoptar GenAI en la organización de pruebas?
a. Descubrimiento
b. Iniciación y Formación
c. Definición de uso
d. Explotación e Iteración

38. (1 pto) ¿Por qué necesita un tester entender la "ingeniería de prompts" para trabajar eficazmente con GenAI?
a. Porque tendrá una mejor comprensión de las capas internas de la red neuronal
b. Porque necesita entender qué prompts de usuario necesitarán ser probados
c. Porque se le pedirá que genere nuevos prompts de usuario basados en la interfaz de usuario diseñada por la IA
d. Porque necesitará diseñar y refinar los prompts de entrada para guiar al LLM

39. (1 pto) Al realizar reuniones de formación sobre GenAI con el equipo de pruebas, ¿cuál es un método de aprendizaje importante?
a. Discutir desafíos y sus resoluciones
b. Resaltar los prompts erróneos utilizados dentro del equipo
c. Procesar las salidas de IA para analizar mejor las brechas de las pruebas manuales
d. Promover el uso de métodos de IA

40. (1 pto) ¿Quién es habitualmente responsable de asegurar que los equipos de prueba mantengan tanto las competencias de pruebas tradicionales como la alfabetización en IA?
a. Cada tester
b. Los testers senior
c. El gerente de pruebas (Test Manager)
d. El maestro de IA (AI master)
        `.trim(),
		answers: `
1: D
2: B
3: B
4: C
5: B
6: C
7: C
8: D
9: D
10: A
11: C
12: B
13: A
14: D
15: C
16: C
17: B
18: C
19: B
20: B
21: C
22: D
23: B
24: D
25: C
26: B
27: C
28: C
29: C
30: D
31: A
32: C
33: D
34: D
35: B
36: A
37: A
38: D
39: A
40: C
        `.trim()
	},
	"istqb_genai": {
		certId: "ct_genai",
		name: "ISTQB CT-GenAI (Official)",
		text: `
Pregunta: 01
Puntos: 01
Identificar la asociación entre cada tipo de tecnología de IA (1-4) con su descripción CORRECTA (A-D):
1. IA simbólica.
2. Aprendizaje automático clásico.
3. Aprendizaje profundo.
4. IA generativa.

A. Utiliza redes neuronales para aprender automáticamente características a partir de datos.
B. Utiliza sistemas basados en reglas para imitar la toma de decisiones humana.
C. Utiliza el aprendizaje profundo para crear nuevos datos aprendiendo de sus datos de entrenamiento.
D. Utiliza un enfoque basado en datos que requiere la selección de características.

a) 1D, 2B, 3A, 4C 
b) 1D, 2C, 3B, 4A 
c) 1C, 2B, 3D, 4A 
d) 1B, 2D, 3A, 4C

Pregunta: 02
Puntos: 01
Tener en cuenta el ámbito de los modelos de lenguaje grande (MLG). ¿Cuál de las siguientes opciones explica MEJOR las causas por las que las limitaciones de la ventana de contexto afectan a las capacidades de procesamiento de texto de los MLG?
a) Debido a que las ventanas de contexto restringen las secuencias de procesamiento temporal, impiden que los MLG mantengan la consistencia cronológica en el análisis de textos extensos.
b) Debido a que las ventanas de contexto impiden las capacidades de referencia cruzada, limitan la capacidad de los MLG para conectar información de diferentes fuentes de documentos de forma simultánea.
c) Debido a que las ventanas de contexto obligan a los MLG a descartar información anterior, que puede contener detalles relevantes necesarios para comprender el contenido posterior.
d) Debido a que las ventanas de contexto limitan los niveles de granularidad del análisis sintáctico, lo que impide a los MLG ajustar los enfoques de análisis a nivel de caracteres y a nivel de documentos.

Pregunta: 03
Puntos: 01
¿Cuál de los siguientes enunciados describe MEJOR la toquenización en el procesamiento de texto para los MLG?
a) La toquenización convierte los tóquenes en vectores de alta dimensión para capturar su significado.
b) La toquenización crea los bloques de construcción utilizados para comprender y generar texto.
c) La toquenización genera respuestas contextualmente apropiadas utilizando red neuronal.
d) La toquenización predice el siguiente toquen de una secuencia basándose en las relaciones aprendidas.

Pregunta: 04
Puntos: 01
En el contexto de la prueba de software, ¿cuáles de los siguientes enunciados (i-v) sobre los MLG fundacionales, ajustados por instrucciones y de razonamiento son CORRECTOS?
i. Los MLG fundacionales destacan en la generación de casos de prueba a partir de requisitos de alto nivel sin entradas estructuradas.
ii. Los MLG de razonamiento destacan en la creación de guiones de prueba que siguen estrictamente plantillas organizativas predefinidas.
iii. Los MLG ajustados por instrucciones destacan en la priorización autónoma de la ejecución de pruebas basándose en la retroalimentación del usuario en tiempo real.
iv. Los MLG de razonamiento destacan en la síntesis de datos a partir de informes de defecto para detectar tendencias y priorizar los esfuerzos de prueba.
v. Los MLG ajustados por instrucciones destacan en la generación de casos de prueba que se ajustan a la sintaxis del lenguaje Gherkin.
a) i, ii y iii
b) ii, iii y iv
c) i, ii y v
d) iv y v

Pregunta: 05
Puntos: 01
¿Cuál de los siguientes enunciados describe MEJOR la relación entre los MLG multimodales y los modelos de visión y lenguaje?
a) Los MLG multimodales son un subconjunto de los modelos de visión y lenguaje diseñados para gestionar entradas diversas.
b) Los modelos de visión y lenguaje son un subconjunto de los MLG multimodales que se concentran en datos visuales y textuales.
c) Los modelos de visión y lenguaje no están relacionados con los MLG multimodales y se concentran únicamente en la interfaz de usuario.
d) Los MLG multimodales y los modelos de visión y lenguaje son términos intercambiables.

Pregunta: 06
Puntos: 01
¿Cuáles DOS de las siguientes opciones representan las capacidades clave de los MLG en las tareas de prueba? (marca todas las correctas)
a) Identificar ambigüedades e inconsistencias en requisitos.
b) Generar la totalidad del código de una aplicación para su despliegue.
c) Automatizar la ejecución de todos los guiones de prueba sin intervención humana.
d) Realizar pruebas exploratorias en aplicaciones software.
e) Crear datos de prueba diversos con diversas combinaciones y valores frontera.

Pregunta: 07
Puntos: 01
¿Cuál de los siguientes enunciados explica MEJOR la diferencia entre los chatbot con IA y las aplicaciones de prueba impulsadas por MLG en el contexto de la prueba de software?
a) Los chatbot con IA son más adecuados para tareas de prueba específicas, mientras que las aplicaciones de prueba impulsadas por MLG se centran en interacciones ad hoc.
b) Tanto los chatbot con IA como las aplicaciones de prueba impulsadas por MLG están diseñados para realizar tareas idénticas sin diferencias de configuración.
c) Las aplicaciones de pruebas impulsadas por MLG se basan en instrucciones en forma de conversación, mientras que los chatbot con IA requieren la integración en herramientas y procesos de prueba.
d) Los chatbot con IA ofrecen interfaces de conversación para tareas de prueba ad hoc, mientras que las aplicaciones de pruebas impulsadas por MLG proporcionan soluciones personalizadas para tareas de prueba específicas.

Pregunta: 08
Puntos: 01
Un tester está examinando un prompt estructurado utilizado para obtener asistencia de un LLM en el análisis de pruebas de rendimiento.
Uno de los componentes de este prompt dice:
“Informes de pruebas procedentes de herramientas de pruebas de rendimiento, registros de monitorización del sistema durante períodos de uso pico y benchmarks de rendimiento de la aplicación de versiones anteriores”.
¿En qué componente de la estructura de prompt de seis partes es MÁS PROBABLE que aparezca esta descripción?

a) Contexto
b) Datos de entrada
c) Restricciones
d) Formato de salida

Pregunta: 09
Puntos: 01
Un probador quiere que un MLG analice una especificación de requisitos en busca de posibles defectos. En la instrucción estructurada que utiliza el probador, en una de las líneas se lee: “Los posibles defectos deben indicarse en una tabla de marcado (“markdown table”) con las siguientes columnas: ID, referencia del requisito, defecto tipo, descripción y severidad”. ¿En qué componente de la estructura de seis partes de una instrucción es MÁS PROBABLE que aparezca esta línea?
a) Instrucciones.
b) Restricciones.
c) Formato de salida.
d) Contexto.

Pregunta: 10
Puntos: 01
¿Cuál de las siguientes opciones diferencia MEJOR las técnicas de encadenamiento de instrucciones, formulación de instrucciones con pocos ejemplos y metainstrucción?
a) El encadenamiento de instrucciones se concentra en proporcionar ejemplos, la formulación de instrucciones con pocos ejemplos divide las tareas en subtareas y la metainstrucción refina las indicaciones manualmente.
b) La formulación de instrucciones con pocos ejemplos proporciona orientación con ejemplos, el encadenamiento de instrucciones divide las tareas en múltiples instrucciones y la metainstrucción permite al modelo refinar iterativamente sus propias instrucciones.
c) La metainstrucción hace hincapié en la división de las tareas en pasos, el encadenamiento de instrucciones utiliza ejemplos y la formulación de instrucciones con pocos ejemplos se concentra en la optimización manual de las instrucciones.
d) El encadenamiento de instrucciones proporciona orientación sin ejemplos, las instrucciones con pocos ejemplos proporcionan orientación con ejemplos y la metainstrucción se basa en instrucciones definidas por el probador.

Pregunta: 11
Puntos: 01
¿Cuál es la función principal de una instrucción de sistema en las interacciones con un MLG?
a) Proporcionar un marco de trabajo para el comportamiento del MLG durante toda la conversación.
b) Proporcionar preguntas o instrucciones específicas del usuario al MLG.
c) Ajustarse dinámicamente con cada interacción del usuario y establecer el contexto de la conversación.
d) Incluir entradas visibles del usuario y establecer reglas para la conversación.

Pregunta: 12
Puntos: 01
Se le ha encomendado aplicar el siguiente enfoque de prueba a un conjunto de requisitos estables para un nuevo proyecto: generar condiciones de prueba, priorizarlas en función del nivel de riesgo e identificar posibles divergencias de cobertura. Los requisitos ya han sido objeto de una revisión minuciosa en busca de defectos. ¿Cuál de las siguientes secuencias de pasos (i-v) debe seguir para aplicar eficazmente la IA generativa e implementar este enfoque de prueba utilizando una técnica de encadenamiento de instrucciones para este enfoque de prueba?
i. Entregar los requisitos al MLG y dar la instrucción para que genere condiciones de prueba basadas en dichos requisitos.
ii. Proporcionar las condiciones de prueba al MLG, asegurándose de que comprenda el contexto para la priorización, y dar la instrucción de priorizar dichas condiciones de prueba en consecuencia.
iii. Proporcionar las condiciones de prueba priorizadas al MLG y dar la instrucción de que las analice para determinar si todos los aspectos de los requisitos se abordan en las condiciones de prueba.
iv. Entregar los requisitos al MLG y dar la instrucción de generar condiciones de prueba priorizadas que aborden todos los aspectos de los requisitos.
v. Entregar los requisitos al MLG y dar la instrucción para que detecte inconsistencias y ambigüedades en dichos requisitos.
a) i, ii y iii
b) iv y ii
c) i, iii y v
d) v y iv

Pregunta: 13
Puntos: 01
Considere la posibilidad de aplicar la técnica de formulación de instrucciones estructuradas con pocos ejemplos para generar casos de prueba al estilo Gherkin (es decir, basados en escenarios) para la siguiente historia de usuario y criterio de aceptación:
	•	Historia de usuario:
“Como usuario, quiero restablecer mi contraseña para poder volver a acceder a mi cuenta si la olvido”.
	•	Criterio de aceptación:
“Cuando un usuario envía una dirección de correo electrónico registrada, recibe un correo electrónico para restablecer la contraseña”.

Puede apoyarse en ejemplos predefinidos que incluyen historias de usuario, criterios de aceptación y casos de prueba al estilo Gherkin.
Su tarea consiste en crear una instrucción que guíe al MLG en la generación de casos de prueba precisos que se ajusten al criterio de aceptación de la historia de usuario anterior.

¿Cuál de las siguientes instrucciones es la MÁS adecuada para esta tarea?

⸻

a) • Instrucción: A • Rol: Actuar como analista de prueba. • Contexto: Usted está probando una funcionalidad de restablecimiento de contraseña. • Instrucción: Generar casos de prueba al estilo Gherkin para la historia de usuario y el criterio de aceptación. Utilizar los siguientes ejemplos predefinidos como guía: << ejemplos predefinidos >>. • Datos de entrada: <<< historia de usuario >>> y <<< criterio de aceptación >>>. • Restricciones: Basarse en la buena práctica para crear casos de prueba. • Formato de salida: Generar casos de prueba con el resultado esperado.

b) • Instrucción: B • Rol: Actuar como analista de prueba especializado en casos de prueba en formato Gherkin. • Contexto: Usted está probando una funcionalidad de restablecimiento de contraseña. • Instrucción: Generar casos de prueba al estilo Gherkin para la historia de usuario y el criterio de aceptación. Utilizar los siguientes ejemplos predefinidos como guía: << ejemplos predefinidos >>. • Datos de entrada: <<< historia de usuario >>> y <<< criterio de aceptación >>>. • Restricciones: Utilizar la sintaxis “Dado-Cuando-Entonces” (Given-When-Then) y asegurar la alineación con el criterio de aceptación. • Formato de salida: Respetar el formato de caso de prueba estilo Gherkin proporcionado.

c) • Instrucción: C • Rol: Actuar como analista de prueba. • Contexto: Usted está probando una funcionalidad de restablecimiento de contraseña. • Instrucción: Generar casos de prueba al estilo Gherkin para la historia de usuario y el criterio de aceptación. Basarse en buenas prácticas para crear casos de prueba. • Datos de entrada: <<< historia de usuario >>> y <<< criterio de aceptación >>>. • Restricciones: Utilizar la sintaxis “Dado-Cuando-Entonces” (Given-When-Then) y asegurar la alineación con el criterio de aceptación. • Formato de salida: Respetar el formato de caso de prueba estilo Gherkin proporcionado.

d) • Rol: Actuar como analista de prueba. • Contexto:Usted está probando una funcionalidad de restablecimiento de contraseña. • Instrucción: Generar, al menos, dos casos de prueba de estilo Gherkin para la historia de usuario y el criterio de aceptación. Concentrarse en los casos extremos.•Datos de entrada: <<< historia de usuario >>> y <<< criterio de aceptación >>>. •Restricciones: Asegurar que todos los casos de prueba sigan la sintaxis “Dado-Cuando-Entonces” (Given-When-Then). •Formato de salida: Respetar el formato de caso de prueba estilo Gherkin proporcionado.

Pregunta: 14
Puntos: 01
Se le ha encomendado la tarea de aplicar instrucción estructurada para analizar los resultados de las pruebas de regresión. A continuación se muestra un borrador inicial de la instrucción:
• Rol: Actuar como analista de prueba.
• Contexto: Analizar los resultados sin procesar de las pruebas de regresión de un ciclo de ejecución de prueba reciente.
• Instrucción: Identificar discrepancias en los resultados de las pruebas.
• Datos de entrada: Utilizar el archivo adjunto que contiene los resultados sin procesar de las pruebas.
• Restricciones: Utilizar la lista de anomalías conocidas para realizar una verificación cruzada.
• Formato de salida: Proporcionar una lista de discrepancias en formato de tabla.

Se le pide que mejore esta instrucción. ¿Cuál de las siguientes mejoras se ajustaría MEJOR a la buena práctica de ingeniería de instrucciones estructuradas para el análisis exhaustivo de informes de pruebas de regresión?

a) Añadir un paso para agrupar problemas similares y cotejar los hallazgos con la lista de anomalías conocidas.
b) Especificar que el rol es el de analista de pruebas de regresión especializado en información útil.
c) Ampliar la instrucción para incluir la separación de los resultados esperados y los resultados reales, el agrupamiento de dificultades y el resaltado de discrepancias.
d) Incluir referencias a principios de la prueba de regresión, como “Dado-Cuando-Entonces (“Given-When-Then”)” en las restricciones.

Pregunta: 15
Puntos: 01
Está utilizando un MLG para ayudar a preparar métricas de prueba procesables a partir de datos sin procesar. Las métricas incluyen el avance de la prueba, las tendencias de defectos y la cobertura, que se muestran gráficamente y se explican con texto. Su objetivo es mejorar el proceso de prueba para asegurar que las métricas generadas sean precisas, procesables y fácilmente interpretables por los implicados.
A continuación se muestra un borrador inicial de una instrucción utilizada para instruir a la IA:
• Rol: Actuar como gestor de pruebas.
• Contexto: Se le proporcionan datos sin procesar procedentes de herramientas de prueba.
• Instrucción: Generar métricas de avance de la prueba, métricas de tendencia de defectos y métricas de cobertura a partir de los datos sin procesar.
• Datos de entrada: Utilizar el archivo adjunto que contiene los resultados sin procesar de la prueba.
• Restricciones: Asegurarse de que el resultado sea conciso y comprensible.
• Formato de salida: Mostrar las métricas en un cuadro de mando (panel de control).

Se le pide que mejore esta instrucción. ¿Cuál de las siguientes mejoras potenciaría en MAYOR MEDIDA la capacidad del MLG para generar métricas precisas y aplicables?

a) Especificar que la función es la de un gestor de prueba centrado en la obtención de información útil y el apoyo a la toma de decisiones, asegurando un análisis en profundidad de los datos de prueba.
b) Añadir una instrucción para incluir los riesgos potenciales identificados a partir de las tendencias en las métricas generadas, junto con su evaluación de impacto y niveles de prioridad.
c) Ampliar el formato de salida para incluir un resumen en lenguaje sencillo que interprete las métricas y describa los siguientes pasos para los implicados.
d) Enfatizar las restricciones de que la salida también sea fácilmente interpretable por los implicados, utilizando un lenguaje claro y evitando la jerga técnica en toda la respuesta.

Pregunta: 16
Puntos: 01
Su objetivo es crear casos de prueba para un sistema basado en IA que adolece del problema del oráculo de prueba, lo que le impide determinar los resultados esperados. Solo puede contar con unos pocos casos de prueba existentes con resultados esperados conocidos. Mediante un análisis adecuado, ha identificado un conjunto de reglas de transformation bien definidas que especifican cómo los cambios en las entradas afectan a los resultados esperados. Estas reglas se pueden aplicar a todos los casos de prueba existentes. Ha decidido apoyarse en la IA generativa, proporcionando a un MLG determinado la siguiente información: los casos de prueba existentes con sus entradas y resultados esperados, una descripción clara de las reglas de transformación y directrices para generar casos de prueba adicionales aplicando con precisión estas reglas a los casos de prueba existentes pertinentes. Con la información especificada, el MLG elegido puede generar directamente casos de prueba adicionales en línea con sus expectativas.

¿Cuál de las siguientes técnicas de formulación de instrucciones es la MÁS adecuada para alcanzar su objetivo en este escenario?

a) Formulación de instrucciones con pocos ejemplos
b) Encadenamiento de instrucciones
c) Metainstrucción
d) Formulación de instrucciones sin ejemplos

Pregunta: 17
Puntos: 01
Usted está utilizando la IA generativa para ayudar a probar una aplicación de software de entretenimiento. El modelo de IA generativa genera casos de prueba para escenarios de interacción con el usuario, scripts de prueba para interacciones con la IPA (Interfaz de Programación de Aplicaciones) y datos de prueba sintéticos para abordar casos extremos.

Para evaluar eficazmente el rendimiento del modelo de IA generativa y perfeccionar las indicaciones, ¿qué combinación de métricas y acciones asegura en MAYOR MEDIDA una evaluación y una mejora más completas?

a) Evaluar la diversidad de los casos de prueba para asegurar la variedad de los escenarios de entrada y utilizar la tasa de éxito de la ejecución de las pruebas para validar la funcionalidad de los guiones de prueba de IPA generados.
b) Aplicar métricas de exactitud y completitud para validar los casos de prueba con respecto a los requisitos del software de entretenimiento y confiar en la eficiencia temporal para comparar los guiones de prueba generados por IA con los esfuerzos de prueba manuales.
c) Concentrarse en la precisión para asegurar que los datos de prueba generados cumplan con los estándares de conformidad del software de entretenimiento, mientras que que la adecuación contextual y la tasa de éxito en la ejecución de las pruebas evalúan la alineación y la usabilidad de los guiones de prueba.
d) Priorizar la relevancia y la adecuación contextual de todos los resultados para mantener la consistencia con los requisitos del software de entretenimiento e incluir métricas de diversidad para ampliar la cobertura de los casos extremos.

Pregunta: 18
Puntos: 01
¿Cuál de las siguientes técnicas para evaluar y perfeccionar de forma iterativa las instrucciones es la MÁS adecuada para determinar por qué un MLG genera de forma CONSISTENTE casos de prueba con resultados esperados erróneos que contradicen los requisitos de entrada, proporcionando así información para optimizar la instrucción y evitar errores similares?

a) Análisis de resultados.
b) Prueba A/B de instrucciones.
c) Ajuste de la longitud y la especificidad de las instrucciones.
d) Integración de la retroalimentación de usuario.

Pregunta: 19
Puntos: 01
¿Qué es una alucinación en el contexto de las salidas de un MLG?

a) Un error lógico en el que el MLG falla a la hora de seguir con precisión un proceso de razonamiento de varios pasos.
b) Un sesgo en la salida del MLG causado por los datos de entrenamiento que favorecen ciertas perspectivas.
c) Una generación de resultados irrelevantes o objetivamente incorrectos por parte del MLG para una tarea determinada.
d) Una limitación del MLG para comprender perspectivas que no sean en inglés en tareas de generación de pruebas.

Pregunta: 20
Puntos: 01
Usted está utilizando IA generativa para crear casos de prueba para una aplicación de comercio electrónico (tienda electrónica). Las siguientes prestaciones se han mencionado explícitamente en la descripción del proyecto:
• gestión del carro de la compra.
• uso de códigos de descuento.
• generación de correos electrónicos de confirmación de pedidos.

Basándose en estos detalles, ¿cuál de los siguientes casos de prueba generados por IA es MÁS PROBABLE que represente una alucinación?

a) Verificar que un usuario puede añadir varios elementos a su carro de la compra y proceder al pago.
b) Verificar que un usuario no puede aplicar un código de descuento caducado durante el proceso de pago.
c) Verificar que un usuario recibe un correo electrónico de confirmación después de realizar correctamente un pedido.
d) Verificar que un usuario puede crear una lista de deseos para guardar sus artículos favoritos para más adelante.

Pregunta: 21
Puntos: 01
¿Cuál de las siguientes opciones se refiere a un beneficio que está MÁS directamente asociado con el uso de formatos de entrada de datos claros y estructurados cuando se trabaja con MLG para tareas de prueba?

a) Ayuda a reducir el esfuerzo necesario para lograr un ajuste fino de los MLG para tareas de prueba.
b) Ayuda a los MLG a generar resultados menos ambiguos para tareas de prueba.
c) Ayuda a los MLG a generar resultados más relevantes para el contexto en las tareas de prueba.
d) Ayuda a los MLG a generar resultados más creativos en las tareas de prueba.

Pregunta: 22
Puntos: 01
¿Qué estrategia puede ayudar a reducir la variable en los resultados del MLG al reducir la distribución de probabilidad durante la inferencia?

a) Aumentar la tasa de aprendizaje.
b) Reducir la configuración de temperatura.
c) Aumentar la semilla aleatoria.
d) Reducir la semilla aleatoria.

Pregunta: 23
Puntos: 01
¿Cuál de los siguientes enunciados sobre los asuntos de interés relacionados con la privacidad de los datos en el uso de la IA generativa para la prueba de software es INCORRECTO?

a) La IA generativa puede exponer involuntariamente datos confidenciales a través de sus salida.
b) Las herramientas de IA generativa pueden almacenar y someter a proceso datos confidenciales sin el consentimiento explícito del usuario, lo que puede dar lugar a un uso indebido.
c) El uso de herramientas de IA generativa sin cumplir con las normativas de protección de datos, como el Reglamento General de Protección de Datos (RGPD), puede dar lugar a disputas legales.
d) Es probable que un MLG exponga datos confidenciales reales si tiene una alucinación mientras genera datos de prueba sintéticos, independientemente de los datos con los que se haya entrenado.


Pregunta: 24
Puntos: 01
Un atacante inyecta resultados de pruebas falsificados en el conjunto de datos de entrenamiento de un MLG destinado a recomendar estrategias óptimas de cobertura de la prueba.

¿A qué tipo de vector de ataque se refiere de forma MÁS ACERTADA esta descripción?

a) Generación de código malicioso.
b) Exfiltración de datos.
c) Manipulación de solicitudes.
d) Envenenamiento de datos.

Pregunta: 25
Puntos: 01
Identificar la correspondencia entre cada tipo de vector de ataque contra un MLG (1-4) y el ejemplo correspondiente (A-D):
1. Exfiltración de datos
2. Manipulación de solicitudes
3. Envenenamiento de datos
4. Generación de código malicioso

A. Un atacante modifica, de forma maliciosa, los datos asociados a los enlaces de trazabilidad entre los requisitos y los casos de prueba en el conjunto de datos utilizado para el ajuste fino de un MLG, comprometiendo su exactitud en la generación de casos de prueba a partir de los requisitos.
B. Un atacante crea y proporciona de forma maliciosa instrucciones engañosas que inducen a un MLG, con un ajuste fino para ayudar a los probadores en la generación automatizada de guiones de prueba, a producir guiones de prueba vulnerables con desperfectos de seguridad ocultos.
C. Un atacante proporciona de forma maliciosa instrucciones de gran tamaño especialmente diseñadas para inducir a un MLG, con un ajuste fino para ayudar a los probadores a generar casos de prueba, a revelar accidentalmente claves de la IPA (Interfaz de Programación de Aplicaciones) confidenciales heredadas de proyectos de prueba anteriores.
D. Un atacante envía de forma maliciosa capturas de pantalla de referencia cuidadosamente modificadas a un marco de trabajo de pruebas visuales que utiliza un MLG para el análisis visual comparativo, con el fin de engañar al MLG para que ignore sistemáticamente los problemas reales de la interfaz de usuario durante las pruebas de regresión.

a) 1C, 2D, 3A, 4B
b) 1B, 2D, 3A, 4C
c) 1D, 2C, 3B, 4A
d) 1C, 2B, 3D, 4A

Pregunta: 26
Puntos: 01
¿Cuál de las siguientes estrategias aborda MEJOR los riesgos de privacidad de los datos en el contexto de la prueba de software impulsada por IA generativa?

a) Utilizar varios MLG para evaluar y comparar los resultados de las pruebas con el fin de mejorar la precisión.
b) Reemplazar los datos de prueba confidenciales por una versión anónima de los mismos.
c) Permitir el acceso sin restricciones a los datos de prueba confidenciales para mejorar el entrenamiento del modelo de IA generativa.
d) Desactivar el cifrado de los datos de prueba confidenciales para agilizar los procesos de almacenamiento y transmisión de datos.

Pregunta: 27
Puntos: 01
¿Cuál de las siguientes opciones sobre el impacto del uso de MLG en el consumo de energía y las emisiones de CO2 es CORRECTA?

a) Las tareas de generación de imágenes consumen mucha más energía que las tareas de generación de texto, pero producen menos emisiones de CO2.
b) Las búsquedas impulsadas por IA generativa consumen mucha menos energía que las búsquedas web tradicionales debido a sus algoritmos optimizados.
c) Las tareas de generación de imágenes consumen mucha más energía que las de generación de texto debido a su mayor complejidad en términos de procesamiento.
d) Las tareas de generación de texto consumen muy poca energía, lo que permite que millones de usuarios las realicen sin un consumo energético significativo.

Pregunta: 28
Puntos: 01
¿Cuáles DOS de las siguientes normas, o partes de ellas, son MÁS relevantes para el uso de la IA generativa en la prueba de software?

a) ISO/IEC 25010:2023
b) ISO/IEC 23053:2022
c) ISO/IEC/IEEE 29119-2:2021
d) ISO/IEC 42001:2023
e) ISO/IEC/IEEE 29119-3:2021

Pregunta: 29
Puntos: 01
¿Cuál de los siguientes componentes de una aplicación impulsada por MLG se encarga de combinar la entrada del usuario con datos estructurados y semánticamente similares para preparar una instrucción para el MLG?

a) capa de servicios
b) capa de presentación (“front end”)
c) componente de autenticación
d) componente de posprocesamiento

Pregunta: 30
Puntos: 01
Usted es un probador que trabaja en una aplicación bancaria que incluye prestaciones como el inicio de sesión de usuarios, la gestión de cuentas y las transacciones seguras. La documentación del sistema, incluidas las especificaciones de la IPA (Interfaz de Programación de Aplicaciones) y los requisitos de seguridad, se almacena en una base de datos vectorial, mientras que los casos de prueba históricos se almacenan en una base de datos relacional. Su tarea consiste en generar casos de prueba utilizando un marco de trabajo de generación aumentada por recuperación (GAR) para asegurar la alineación con las últimas especificaciones y requisitos.

¿Cuál de las siguientes opciones representa el uso MÁS adecuado del marco GAR en este escenario?

a) Lanzar una consulta especificando una función que se vaya a probar. El marco GAR recuperará las especificaciones y requisitos relevantes de la base de datos vectorial, los combinará con casos de prueba históricos y generará automáticamente casos de prueba precisos y sensibles al contexto a través del MLG.
b) Lanzar una consulta especificando todas las funciones que se van a probar. El marco GAR recuperará las especificaciones y requisitos relevantes de la base de datos vectorial, los combinará con casos de prueba históricos y generará automáticamente casos de prueba precisos y sensibles al contexto a través del MLG.
c) Utilizar el marco RAG para recuperar casos de prueba históricos de la base de datos relacional y requisitos de seguridad de la base de datos vectorial. Revisar manualmente la información recuperada antes de refinar la consulta para que el MLG genere casos de prueba específicos.
d) Apoyarse en los datos de entrenamiento internos del MLG para generar casos de prueba mientras se utiliza el marco GAR o la recuperación de referencias sin integrar directamente la información recuperada en el proceso de generación.

Pregunta: 31
Puntos: 01
¿Cuál de las siguientes opciones describe MEJOR las mejoras que los agentes autónomos y semiautónomos impulsados por MLG aportan a la automatización de procesos de prueba?

a) Pueden mejorar tanto la eficiencia como la calidad en la automatización del proceso de prueba mediante un uso equilibrado de sistemas de agente único y multiagente.
b) Pueden mejorar la calidad en la automatización de los procesos de prueba añadiendo comprobaciones de verificación complejas, aunque a expensas de la eficiencia.
c) Pueden mejorar tanto la eficiencia como la calidad en la automatización del proceso de prueba aprovechando su capacidad para operar con diferentes niveles de interacción humana.
d) Pueden mejorar tanto la eficiencia como la calidad en la automatización del proceso de prueba, al tiempo que eliminan la necesidad de verificación dentro de estos procesos de prueba.

Pregunta: 32
Puntos: 01
¿Cuál de los siguientes enunciados sobre el ajuste fino de modelos de lenguaje para tareas de prueba específicas es INCORRECTO?

a) El ajuste fino implica entrenar un modelo preentrenado con datos específicos de la tarea para mejorar su rendimiento y su conocimiento del dominio.
b) El ajuste fino dota al modelo de lenguaje de nuevas capacidades al sustituir su conocimiento general por un razonamiento específico para la tarea, lo que asegura la ausencia de sobreajuste.
c) El ajuste fino modifica los parámetros de un modelo preentrenado utilizando un conjunto de datos específico para adaptarlo a un dominio o tarea concretos.
d) El ajuste fino requiere conjuntos de datos de alta calidad y específicos para la tarea, a fin de evitar resultados sesgados o inexactos.

Pregunta: 33
Puntos: 01
¿Cuál de las siguientes opciones describe MEJOR el objetivo principal de las operaciones del modelo de lenguaje grande (OpsMLG) a la hora de implementar y gestionar los MLG para tareas de prueba?

a) Evitar la dependencia de la IA generativa en los procesos de prueba.
b) Gestionar los MLG de forma eficaz a lo largo de su ciclo de vida, teniendo en cuenta aspectos como la privacidad, la seguridad y los costes.
c) Limitar el uso de los MLG a soluciones de prueba basadas en chatbot para reducir la complejidad.
d) Automatizar completamente todas las tareas de prueba sin necesidad de supervisión humana.

Pregunta: 34
Puntos: 01
¿Cuál de los siguientes enunciados sobre la IA en la sombra es CORRECTO?

a) La IA en la sombra garantiza la conformidad con las políticas de datos de la organización y las normativas generales sobre IA.
b) La IA en la sombra garantiza la conformidad con las políticas de datos de la organización y las normativas generales sobre IA.
c) La IA en la sombra reduce el riesgo de disputas sobre propiedad intelectual.
d) La IA en la sombra puede dar lugar a accesos no autorizados a información confidencial.

Pregunta: 35
Puntos: 01
¿Cuál de las siguientes opciones es un aspecto clave a tener en cuenta al definir una estrategia de IA generativa para la prueba de software?

a) Preparar programas de formación diseñados para asegurar que los miembros del equipo obtengan una certificación específica para cada MLG que utilicen.
b) Seleccionar MLG que puedan integrarse adecuadamente con los entornos de prueba y las herramientas de prueba existentes.
c) Asegurar que se dispone de la mayor cantidad posible de datos de entrada para aumentar la probabilidad de obtener resultados efectivos del MLG.
d) Recopilar métricas estándar de aprendizaje automático supervisado para la evaluación de la efectividad de los resultados del MLG.

Pregunta: 36
Puntos: 01
¿Cuál de los siguientes enunciados describe MEJOR uno de los criterios clave para seleccionar un MLG adecuado para tareas de prueba específicas dentro de una organización de prueba?

a) Un criterio de selección clave consiste en evaluar el rendimiento del MLG en las tareas de prueba en comparación con los puntos de referencia disponibles públicamente para los MLG en la generación de código.
b) Un criterio de selección clave consiste en evaluar los costes recurrentes, como los asociados a los recursos computacionales necesarios para utilizar el MLG.
c) Un criterio de selección clave consiste en evaluar el MLG en comparación con los puntos de referencia comunitarios disponibles públicamente para asegurar su total compatibilidad con ellos.
d) Un criterio de selección clave consiste en evaluar los costes recurrentes, como los asociados a una prueba de concepto destinada a demostrar la idoneidad de un MLG para las tareas de prueba.

Pregunta: 37
Puntos: 01
¿Cuáles son las fases clave en la adopción de la IA generativa en una organización de prueba?

a) Descubrimiento, inicio y definición del uso, utilización e iteración.
b) Concienciación, priorización del uso, monitorización del rendimiento.
c) Planificación, experimentación, evaluación y perfeccionamiento.
d) Formación, prueba, implementación y escalado.

Pregunta: 38
Puntos: 01
¿Cuál de las siguientes opciones es la MEJOR referencia a un ejemplo de conocimientos y/o habilidades necesarios para que los probadores trabajen de forma efectiva con MLG en el proceso de prueba?

a) Dominar técnicas específicas destinadas a evitar que los MLG sufran alucinaciones y cometan errores de razonamiento al realizar tareas de prueba específicas.
b) Seleccionar e implementar enfoques de automatización de prueba adecuados, como la automatización de pruebas guiada por palabra clave, para automatizar los procesos de prueba.
c) Elegir el MLG más adecuado basándose en criterios como su capacidad para adaptarse o personalizarse para realizar tareas de prueba específicas.
d) Asegurar que los datos de validación y prueba utilizados en el desarrollo del MLG sean de la más alta calidad.

Pregunta: 39
Puntos: 01
¿Cuál es el MEJOR enfoque para desarrollar habilidades dentro de los equipos de prueba con el fin de apoyar específicamente la adopción de la IA generativa?

a) Confiar principalmente en cursos impartidos por expertos externos con actividades que incluyan aprendizaje a través de experiencia práctica, con el objetivo de integrar la IA en todas las tareas de prueba diarias de una sola vez.
b) Fomentar la experimentación independiente con varios MLG sin seguir un proceso estructurado.
c) Adoptar un proceso de aprendizaje práctico y gradual respaldado por ejercicios guiados, aprendizaje entre pares y comunidades de intercambio de conocimientos.
d) Confiar principalmente en cursos teóricos impartidos por expertos externos, con el objetivo de lograr la integración gradual de la IA en las tareas diarias de prueba en línea con el aprendizaje actual.

Pregunta: 40
Puntos: 01
¿Cuál de las siguientes respuestas describe MEJOR cómo la adopción de la IA generativa para la prueba de software afecta a los roles y responsabilidades de probadores y jefes de prueba dentro de una organización de prueba?

a) Los probadores cambian su enfoque de concentrarse en el diseño manual de los casos de prueba a guiar y verificar el producto de prueba generado por la IA.
b) Los jefes de prueba cambian su enfoque de la gestión de proyectos de de prueba a la comprensión del funcionamiento interno de las tecnologías de IA generativa.
c) Los probadores cambian su enfoque del diseño manual de casos de prueba a la supervisión de los procesos de prueba basados en IA.
d) Los jefes de prueba cambian su enfoque de depender de las personas a depender únicamente de la IA generativa para aumentar la productividad en las tareas de prueba.
        `.trim(),
		answers: `
1: D
2: C
3: B
4: D
5: B
6: AE
7: D
8: B
9: C
10: B
11: A
12: A
13: B
14: C
15: C
16: A
17: A
18: A
19: C
20: d
21: B
22: B
23: D
24: D
25: A
26: B
27: C
28: BD
29: A
30: A
31: C
32: B
33: B
34: D
35: B
36: B
37: A
38: C
39: C
40: A
        `.trim()
	},
	"ctfl_sample_set_a_2025": {
		certId: "ctfl",
		name: "CTFL Foundation Level Sample Exam (Set A, v1.7 / 2025-04-01)",
		text: `
Pregunta 1 (1 Punto)
¿Cuál de las siguientes afirmaciones describe un objetivo válido de pruebas?
a) Demostrar que no existen defectos sin corregir en el sistema bajo prueba
b) Demostrar que no habrá fallos tras la implantación del sistema en producción
c) Reducir el nivel de riesgo del objeto de prueba y generar confianza en el nivel de calidad
d) Verificar que no existen combinaciones de entradas sin probar
Seleccione UNA opción.

Pregunta 2 (1 Punto)
¿Cuál de las siguientes opciones muestra un ejemplo de actividades de prueba que contribuyen al éxito?
a) Involucrar a los testers en diversas actividades del ciclo de vida del desarrollo del software (SDLC) ayuda a detectar defectos en los productos de trabajo
b) Los testers intentan no molestar a los desarrolladores mientras programan para que escriban mejor código
c) Los testers colaboran con los usuarios finales para mejorar la calidad de los informes de defectos durante la integración de componentes y las pruebas de sistema
d) Los testers certificados diseñarán casos de prueba mucho mejores que los no certificados
Seleccione UNA opción.

Pregunta 3 (1 Punto)
Has sido asignado como tester a un equipo que produce un nuevo sistema de forma incremental. Has observado que no se han realizado cambios en los casos de prueba de regresión existentes durante varias iteraciones y que no se han identificado nuevos defectos de regresión. Tu responsable está satisfecho, pero tú no. ¿Qué principio de pruebas explica tu escepticismo?
a) Las pruebas se desgastan
b) La falacia de ausencia de defectos
c) Los defectos se agrupan
d) Las pruebas exhaustivas son imposibles
Seleccione UNA opción.

Pregunta 4 (1 Punto)
Trabajas en un equipo que desarrolla una aplicación móvil para pedidos de comida. En la iteración actual el equipo ha decidido implementar la funcionalidad de pago.

- Estimar que probar la integración con el servicio de pago llevará 8 días-persona
- Decidir que el equipo debe probar si es posible compartir correctamente el pago entre muchos usuarios

¿Cuál de las siguientes actividades forma parte del análisis de pruebas?
a) Usar análisis de valores límite (BVA) para derivar los datos de prueba de los casos que verifican el procesamiento correcto del pago para el importe mínimo permitido
b) Analizar la discrepancia entre el resultado real y el esperado tras ejecutar un caso de prueba del pago con tarjeta de crédito e informar de un defecto
Seleccione UNA opción.

Pregunta 5 (1 Punto)
¿Cuáles de los siguientes factores tienen una influencia SIGNIFICATIVA en el enfoque de pruebas?
i. El SDLC
ii. El número de defectos detectados en proyectos anteriores
iii. Los riesgos del producto identificados
iv. Nuevos requisitos regulatorios que obligan a pruebas formales de caja blanca
v. La configuración del entorno de pruebas
a) i, ii tienen influencia significativa
b) i, iii, iv tienen influencia significativa
c) ii, iv, v tienen influencia significativa
d) iii, v tienen influencia significativa
Seleccione UNA opción.

Pregunta 6 (1 Punto)
¿Cuáles DOS de las siguientes tareas pertenecen PRINCIPALMENTE al rol de pruebas?
a) Configurar entornos de prueba
b) Mantener el product backlog
c) Diseñar soluciones para nuevos requisitos
d) Crear el plan de pruebas
e) Analizar la base de pruebas
Seleccione DOS opciones.

Pregunta 7 (1 Punto)
¿Cuáles de las siguientes habilidades (i–v) son las MÁS importantes para un tester?
i. Conocimiento del dominio
ii. Crear una visión de producto
iii. Ser un buen jugador de equipo
iv. Planificar y organizar el trabajo del equipo
v. Pensamiento crítico
a) ii y iv son importantes
b) i, iii y v son importantes
c) i, ii y v son importantes
d) iii y iv son importantes
Seleccione UNA opción.

Pregunta 8 (1 Punto)
¿Cómo está presente el enfoque de equipo completo en las interacciones entre testers y representantes del negocio?
a) Los representantes del negocio deciden los enfoques de automatización de pruebas
b) Los testers ayudan a los representantes del negocio a definir una estrategia de pruebas
c) Los representantes del negocio no forman parte del enfoque de equipo completo
d) Los testers ayudan a los representantes del negocio a crear pruebas de aceptación adecuadas
Seleccione UNA opción.

Pregunta 9 (1 Punto)
Considera la siguiente regla: «para cada actividad del SDLC existe una actividad de pruebas correspondiente». ¿En qué modelos de SDLC se cumple esta regla?
a) Solo en modelos de desarrollo secuenciales
b) Solo en modelos de desarrollo iterativos
c) Solo en modelos de desarrollo iterativos e incrementales
d) En modelos de desarrollo secuenciales, incrementales e iterativos
Seleccione UNA opción.

Pregunta 10 (1 Punto)
¿Cuál de las siguientes afirmaciones describe MEJOR el enfoque de desarrollo guiado por pruebas de aceptación (ATDD)?
a) En ATDD, los criterios de aceptación se crean normalmente usando el formato dado/cuando/entonces
b) En ATDD, los casos de prueba se crean principalmente en pruebas de componentes y están orientados al código
c) En ATDD, las pruebas se crean a partir de los criterios de aceptación para guiar el desarrollo del software relacionado
d) En ATDD, las pruebas se basan en el comportamiento deseado del software, lo que facilita su comprensión por parte del equipo
Seleccione UNA opción.

Pregunta 11 (1 Punto)
¿Cuál de los siguientes NO es un ejemplo del enfoque shift-left?
a) Revisar los requisitos de usuario antes de que sean aceptados formalmente por los interesados
b) Escribir una prueba de componente antes de que se escriba el código correspondiente
c) Ejecutar una prueba de eficiencia del rendimiento para un componente durante las pruebas de componentes
d) Escribir un script de prueba antes de configurar el proceso de gestión de la configuración
Seleccione UNA opción.

Pregunta 12 (1 Punto)
¿Cuál de los siguientes argumentos usarías para convencer a tu responsable de organizar retrospectivas al final de cada ciclo de entrega?
a) Las retrospectivas son muy populares actualmente y los clientes las apreciarían
b) Organizar retrospectivas ahorrará dinero a la organización porque sin ellas los usuarios finales no proporcionan feedback inmediato
c) Las debilidades del proceso identificadas durante la retrospectiva pueden analizarse y servir como lista de tareas para el programa de mejora continua de la organización
d) Las retrospectivas adoptan cinco valores, incluyendo valentía y respeto, cruciales para la mejora continua
Seleccione UNA opción.

Pregunta 13 (1 Punto)
¿Qué tipos de fallos (1–4) encajan MEJOR con qué niveles de prueba (A–D)?
1. Fallos en el comportamiento del sistema que se desvía de las necesidades del negocio del usuario
2. Fallos en la comunicación entre componentes
3. Fallos en la lógica del código
4. Fallos en reglas de negocio mal implementadas
A. Pruebas de componentes
B. Pruebas de integración de componentes
C. Pruebas de sistema
D. Pruebas de aceptación
a) 1D, 2B, 3A, 4C
b) 1D, 2B, 3C, 4A
c) 1B, 2A, 3D, 4C
d) 1C, 2B, 3A, 4D
Seleccione UNA opción.

Pregunta 14 (1 Punto)
Estás probando una historia de usuario con tres criterios de aceptación: AC1, AC2 y AC3. AC1 está cubierto por el caso de prueba TC1, AC2 por TC2 y AC3 por TC3. El historial de ejecución tuvo tres ejecuciones en versiones consecutivas:
TC1: (1) Falló / (4) Pasó / (7) Pasó
TC2: (2) Pasó / (5) Falló / (8) Pasó
TC3: (3) Falló / (6) Falló / (9) Pasó
Las pruebas se repiten cuando se informa que todos los defectos han sido corregidos y hay una nueva versión disponible.
¿Cuáles de las pruebas anteriores se ejecutan como pruebas de regresión?
a) Solo 4, 7, 8, 9
b) Solo 5, 7
c) Solo 4, 6, 8, 9
d) Solo 5, 6
Seleccione UNA opción.

Pregunta 15 (1 Punto)
¿Cuál de los siguientes NO es un beneficio de las pruebas estáticas?
a) Gestión de defectos menos costosa debido a la facilidad de detección de defectos más adelante en el SDLC
b) Corregir defectos encontrados durante pruebas estáticas suele ser mucho menos costoso que durante pruebas dinámicas
c) Encontrar defectos de codificación que podrían no detectarse solo con pruebas dinámicas
d) Detectar huecos e inconsistencias en los requisitos
Seleccione UNA opción.

Pregunta 16 (1 Punto)
¿Cuál de los siguientes es un beneficio del feedback temprano y frecuente?
a) Mejora el proceso de pruebas para proyectos futuros
b) Obliga a los clientes a priorizar requisitos según riesgos acordados
c) Proporciona una medida de la calidad de los cambios
d) Ayuda a evitar malentendidos de requisitos
Seleccione UNA opción.

Pregunta 17 (1 Punto)
Las revisiones usadas en tu organización tienen los siguientes atributos:
- Existe el rol de secretario
- El propósito principal es evaluar la calidad
- La reunión está liderada por el autor del producto de trabajo
- Existe preparación individual
- Se produce un informe de revisión
¿Qué tipo de revisión es MÁS probable que se esté usando?
a) Revisión informal
b) Walkthrough
c) Revisión técnica
d) Inspección
Seleccione UNA opción.

Pregunta 18 (1 Punto)
¿Cuál de las siguientes afirmaciones NO contribuye al éxito de las revisiones?
a) Los participantes deben dedicar tiempo suficiente a la revisión
b) Dividir productos de trabajo grandes en partes pequeñas
c) Evitar comportamientos de aburrimiento u hostilidad
d) Reconocer y tratar los fallos de forma objetiva
Seleccione UNA opción.

Pregunta 19 (1 Punto)
¿Cuál es una característica de las técnicas de prueba basadas en la experiencia?
a) Los casos de prueba se crean a partir de información de diseño detallado
b) Los elementos probados en el código de interfaz se usan para medir cobertura
c) Las técnicas se basan en el conocimiento del tester sobre el software y el dominio
d) Los casos de prueba identifican desviaciones de los requisitos
Seleccione UNA opción.

Pregunta 20 (1 Punto)
Estás probando un formulario de búsqueda de apartamentos con dos criterios:
- Planta: baja, primera, segunda o superior
- Tipo de jardín: sin jardín, jardín pequeño, jardín grande
Solo los apartamentos en planta baja tienen jardín. El formulario bloquea combinaciones inválidas.
¿Cuál es el número mínimo de casos de prueba para cubrir el 100% de particiones válidas mediante partición de equivalencia?
a) 3
b) 4
c) 5
d) 6
Seleccione UNA opción.

Pregunta 21 (1 Punto)
Estás probando un sistema que calcula la nota final de un curso:
0–50 suspenso, 51–60 suficiente, 61–70 satisfactorio, 71–80 bien, 81–90 notable, 91–100 sobresaliente.
¿Cuál es la cobertura de BVA de 2 valores alcanzada con los casos existentes?
a) 50%
b) 60%
c) 33,3%
d) 100%
Seleccione UNA opción.

Pregunta 22 (1 Punto)
Un sistema CRM de alquiler de bicicletas aplica descuentos y regalos según reglas. ¿Qué regla describe una situación imposible?
a) R4
b) R2
c) R6
d) R8
Seleccione UNA opción.

Pregunta 23 (1 Punto)
Un sistema modelado con un diagrama de estados empieza en INIT y termina en OFF.
¿Cuál es el número MÍNIMO de casos para cubrir todas las transiciones válidas?
a) 4
b) 2
c) 7
d) 3
Seleccione UNA opción.

Pregunta 24 (1 Punto)
Tu conjunto de pruebas logra 100% de cobertura de sentencias. ¿Cuál es la consecuencia?
a) Cada instrucción con defecto se ejecutó al menos una vez
b) Cualquier conjunto con más pruebas también logrará 100%
c) Cada camino del código se ejecutó al menos una vez
d) Todas las combinaciones de entrada fueron probadas
Seleccione UNA opción.

Pregunta 25 (1 Punto)
¿Cuál de las siguientes NO es verdadera sobre pruebas de caja blanca?
a) Se considera toda la implementación
b) Las métricas ayudan a identificar pruebas adicionales
c) Pueden usarse en pruebas estáticas
d) Ayudan a identificar huecos en requisitos
Seleccione UNA opción.

Pregunta 26 (1 Punto)
¿Cuál describe MEJOR el concepto de adivinación de errores?
a) Uso de conocimiento y experiencia de defectos pasados y errores típicos
b) Uso de experiencia personal como desarrollador
c) Imaginar errores del usuario
d) Replicar rápidamente tareas de desarrollo
Seleccione UNA opción.

Pregunta 27 (1 Punto)
Las pruebas comienzan tarde, los requisitos están incompletos y se requieren resultados rápidos. ¿Qué técnica encaja MEJOR?
a) Pruebas basadas en checklist
b) Adivinación de errores
c) Pruebas exploratorias
d) Pruebas de ramas
Seleccione UNA opción.

Pregunta 28 (1 Punto)
¿Cuál describe MEJOR cómo documentar criterios de aceptación?
a) Retrospectivas
b) Formato dado/cuando/entonces
c) Comunicación verbal
d) Documentar riesgos en el plan
Seleccione UNA opción.

Pregunta 29 (1 Punto)
Dada una historia de usuario de Editor con criterios de aceptación, ¿cuál es el MEJOR ejemplo de prueba ATDD?
a) Probar que el editor puede guardar tras editar
b) Probar que el content owner puede modificar
c) Probar planificación de publicación
d) Probar reasignación a otro editor
Seleccione UNA opción.

Pregunta 30 (1 Punto)
¿Cómo aportan valor los testers a la planificación de iteraciones y releases?
a) Priorizando historias
b) Centrándose solo en funcionalidad
c) Identificando y evaluando riesgos
d) Garantizando calidad por diseño temprano
Seleccione UNA opción.

Pregunta 31 (1 Punto)
¿Cuáles DOS opciones son criterios de salida de pruebas?
a) Entorno listo
b) El tester puede iniciar sesión
c) Se alcanza densidad de defectos estimada
d) Requisitos en GWT
e) Regresión automatizada
Seleccione DOS opciones.

Pregunta 32 (1 Punto)
Estimación de tres puntos: optimista 2h, más probable 11h, pesimista 14h. ¿Estimación final?
a) 9h
b) 14h
c) 11h
d) 10h
Seleccione UNA opción.

Pregunta 33 (1 Punto)
Dadas prioridades y dependencias, ¿qué caso debe ejecutarse en tercer lugar?
a) TC003
b) TC005
c) TC002
d) TC001
Seleccione UNA opción.

Pregunta 34 (1 Punto)
¿Cómo se mapean categorías de prueba con cuadrantes ágiles?
a) 1C, 2A, 3B, 4D
b) 1D, 2A, 3C, 4B
c) 1C, 2B, 3D, 4A
d) 1D, 2B, 3C, 4A
Seleccione UNA opción.

Pregunta 35 (1 Punto)
Ante un riesgo de rendimiento alto, ¿qué medida se propone?
a) Aceptación
b) Plan de contingencia
c) Mitigación
d) Transferencia
Seleccione UNA opción.

Pregunta 36 (1 Punto)
¿Qué producto muestra trabajo completado y pendiente en una iteración?
a) Criterios de aceptación
b) Informe de defectos
c) Informe de finalización de pruebas
d) Burndown chart
Seleccione UNA opción.

Pregunta 37 (1 Punto)
Actualizar un script automatizado implica crear nueva versión mediante:
a) Trazabilidad
b) Pruebas de mantenimiento
c) Gestión de la configuración
d) Ingeniería de requisitos
Seleccione UNA opción.

Pregunta 38 (1 Punto)
Un defecto no es reproducible. ¿Qué información crítica falta?
a) Resultado esperado y real
b) Referencias y estado
c) Entorno de prueba y elemento probado
d) Prioridad y severidad
Seleccione UNA opción.

Pregunta 39 (1 Punto)
¿Qué actividad soporta una herramienta de preparación de datos?
a) Monitorización y control
b) Análisis
c) Diseño e implementación
d) Cierre
Seleccione UNA opción.

Pregunta 40 (1 Punto)
¿Cuál es un riesgo potencial de la automatización de pruebas?
a) Introducir regresiones en producción
b) No asignar esfuerzo suficiente al mantenimiento
c) Falta de confianza en herramientas
d) Reducir tiempo de pruebas manuales
Seleccione UNA opción.
		`.trim(),
		answers: `
1: C
2: A
3: A
4: B
5: B
6: AE
7: B
8: D
9: D
10: C
11: D
12: C
13: A
14: B
15: A
16: D
17: B
18: D
19: C
20: B
21: A
22: D
23: D
24: A
25: D
26: A
27: C
28: B
29: A
30: C
31: CE
32: D
33: A
34: A
35: C
36: D
37: C
38: C
39: C
40: B
		`.trim()
	}
	,
	"ct_tas_official": {
		certId: "ct_tas",
		name: "ISTQB CT-TAS Oficial (A v1.2)",
		text: `
1. (1 pto) Usted analiza la introducción de la automatización de pruebas con la gestión del proyecto. ¿Qué afirmaciones sobre las ventajas y limitaciones de la automatización de pruebas son correctas?

a) Los casos de prueba automatizados son consistentes y pueden repetirse cualquier número de veces en diferentes versiones del sistema bajo prueba (SUT) y/o entornos.
b) Los recursos limitados en su asignación solo a la automatización de pruebas ya no están disponibles para las pruebas manuales.
c) Las herramientas de automatización de pruebas deben mantenerse continuamente para estar al día. Este esfuerzo de mantenimiento tiene un impacto negativo en los costes de las pruebas.
d) Con la automatización de pruebas, se pueden realizar pruebas que no pueden ejecutarse manualmente o que solo se pueden hacer con un esfuerzo significativo.
e) El feedback sobre la calidad del software tarda mucho más porque los resultados de las pruebas suelen tener que ser evaluados por un probador.

Seleccione DOS opciones.

---

2. (1 pto) ¿Cuál de las siguientes afirmaciones describe un factor técnico de éxito importante para cualquier proyecto de automatización de pruebas de gran envergadura?

a) La estrategia de automatización de pruebas debe garantizar que las diferentes áreas del SUT puedan probarse de la misma manera.
b) En las pruebas automatizadas de GUI, los datos de prueba y los controles de interacción deben estar muy estrechamente acoplados al diseño de la GUI.
c) Asegurarse de que los scripts de prueba automatizados puedan aislarse y retirarse fácilmente cuando ya no sean útiles o necesarios en una ejecución de prueba actual.
d) El proyecto de automatización de pruebas debe soportar la automatización de todas las pruebas manuales para que la automatización de pruebas logre un valor a largo plazo.

Seleccione UNA opción.

---

3. (1 pto) ¿Cuál de los siguientes NO es un enfoque recomendado para establecer un Marco de Automatización de Pruebas (TAF) que sea fácil de usar y mantener?

a) Definir e implementar facilidades para la elaboración de informes de prueba (test reporting).
b) Facilitar la resolución de problemas (troubleshooting).
c) Incluir automatización de pruebas que sea sensible a los cambios en la interfaz de usuario (UI).
d) Mantener actualizadas las pruebas automatizadas.

Seleccione UNA opción.

---

4. (1 pto) ¿Qué NO es un factor de éxito para un Proyecto de Automatización de Pruebas?

a) Pruebas que soporten la automatización de las mismas.
b) Desacoplamiento de la interacción de la GUI y los datos de prueba.
c) Los desafíos de automatización de pruebas del SUT deben abordarse primero.
d) Exponer las APIs como públicas.

Seleccione UNA opción.

---

5. (1 pto) Su empresa planea introducir la automatización de pruebas y le ha pedido que lidere el proyecto. Para probar la efectividad de la automatización de pruebas, ¿qué proyecto debería elegir para realizar un piloto?

a) Proyecto Alpha: muy pequeño, adición funcional mínima.
b) Proyecto Beta: aplicación estándar madura.
c) Proyecto Gamma: prototipo temprano e inestable.
d) Proyecto Delta: ya lleva retraso, automatización para tratar de ponerse al día.

Seleccione UNA opción.

---

6. (1 pto) ¿Cuál de los siguientes NO es un buen argumento para externalizar (outsource) su automatización de pruebas?

a) Software muy especializado, se necesita enfoque interno en otros aspectos.
b) El conocimiento ya está disponible internamente.
c) Existen especialistas en automatización de pruebas (TAEs) pero no están disponibles temporalmente.
d) No se necesita hardware ni software adicional.

Seleccione UNA opción.

---

7. (1 pto) ¿Cuál es la principal ventaja de una licencia flotante (floating license)?

a) Pagar solo por el tiempo de uso.
b) Es más fácil obtener soporte.
c) Se puede modificar fácilmente.
d) Puede ser utilizada por muchos empleados en diferentes sistemas.

Seleccione UNA opción.

---

8. (1 pto) ¿Qué factor de coste NO debería influir en su decisión sobre una estrategia de implementación de automatización de pruebas?

a) Hardware y licencias.
b) Limitaciones de tiempo.
c) Número de Arquitecturas de Automatización de Pruebas (TASs).
d) Mantenimiento.

Seleccione UNA opción.

---

9. (1 pto) Usted es un líder de pruebas y quiere fortalecer su equipo de pruebas. ¿En qué habilidades debería centrarse?

a) Sólidos conocimientos técnicos del SDLC (Ciclo de Vida de Desarrollo de Software).
b) Confianza en sí mismo.
c) Buen programador pero prefiere trabajar solo.
d) Buenas habilidades de equipo y comunicación.
e) Experiencia liderando equipos de prueba.

Seleccione DOS opciones.

---

10. (1 pto) Relacione las afirmaciones con la forma correcta de la pirámide de automatización de pruebas.

Formas:
1. Forma de Pirámide
2. Forma de Cono de Helado (Ice cream cone)
3. Forma de Reloj de Arena (Hourglass)
4. Forma de Paraguas (Umbrella)

Afirmaciones:
A. Principalmente pruebas de UI.
B. Fuertes pruebas de API y UI, detección tardía de defectos.
C. Más pruebas de bajo nivel, feedback rápido.
D. Pocas pruebas de integración, muchas pruebas en la parte superior e inferior.

Opciones:
a) 1A, 2B, 3C, 4D
b) 1C, 2B, 3D, 4A
c) 1B, 2D, 3C, 4A
d) 1D, 2A, 3D, 4C

Seleccione UNA opción.

---

11. (2 ptos) Usted define una estrategia de prueba con capas de UI, API, integración y componentes. ¿Qué afirmaciones son verdaderas?

1. Las configuraciones de UI poco comunes pueden seguir siendo relevantes.
2. Las pruebas de API incluyen pruebas aisladas e integradas.
3. Las pruebas de GUI necesitan poco mantenimiento en comparación con las de API.
4. Se recomiendan las pruebas de API para la mayoría de los esfuerzos de automatización.
5. Las pruebas de componentes validan casos de uso a nivel de sistema.
6. Las pruebas de integración validan las interacciones entre componentes.
7. Las pruebas de componentes permiten una detección de defectos temprana y precisa.
8. Las pruebas de componentes son menos importantes para funcionalidades complejas.

Opciones:
a) 1, 2, 4, 6, 7
b) 1, 2, 5, 6, 8
c) 1, 3, 5, 7, 8
d) 2, 4, 5, 6, 7

Seleccione UNA opción.

---

12. (1 pto) Proporcione DOS razones para considerar el "shift right" (desplazamiento a la derecha).

a) Ahorrar recursos de probadores.
b) Ampliar el alcance de la automatización.
c) Mover las pruebas a fases más tempranas.
d) Identificar problemas de producción de forma temprana.
e) Lanzamientos canario (Canary releases).

Seleccione DOS opciones.

---

13. (1 pto) Como líder de pruebas que trabaja con software heredado (legacy software), ¿cuáles son DOS aspectos importantes?

a) Convertir primero a microservicios.
b) Reescribir todas las pruebas.
c) Aumentar la cobertura de integración del sistema.
d) Centrarse únicamente en las pruebas de sistema.
e) Añadir pruebas de componentes significativas.

Seleccione DOS opciones.

---

14. (1 pto) ¿Qué afirmación describe mejor cómo se alinea la automatización de pruebas con Agile?

a) La automatización es más técnica.
b) El equilibrio de las pruebas automatizadas soporta la sostenibilidad.
c) Agile no estima el esfuerzo de prueba.
d) La excelencia técnica mejora la agilidad.

Seleccione UNA opción.

---

15. (2 ptos) ¿Qué NO debería considerar al mejorar pipelines largos?

a) Reducir las pruebas de UI a pruebas de humo (smoke tests).
b) Ejecutar la regresión fuera del pipeline.
c) Realizar pruebas de valores frontera manualmente.
d) Reemplazar la herramienta de automatización.

Seleccione UNA opción.

---

16. (1 pto) ¿Por qué preguntar si un caso de prueba es altamente repetible?

a) Es más fácil de implementar.
b) No debería automatizarse.
c) Buen potencial de ROI.
d) Ya está probado.

Seleccione UNA opción.

---

17. (1 pto) ¿Qué desafío solo puede ser abordado mediante la automatización de pruebas?

a) Integrar resultados en el pipeline.
b) Licencias de herramientas disponibles.
c) Se necesita intervención manual.
d) Especificaciones poco claras.

Seleccione UNA opción.

---

18. (1 pto) ¿Qué condición de prueba es difícil de automatizar?

a) Muchas combinaciones de datos.
b) Consistencia de la UI en diferentes plataformas.
c) Miles de usuarios concurrentes.
d) Idoneidad funcional en dispositivos.

Seleccione UNA opción.

---

19. (1 pto) ¿Cómo ayuda la automatización de pruebas a acelerar el tiempo de salida al mercado (time-to-market)?

a) Shift-left (desplazamiento a la izquierda) y ejecución en paralelo.
b) Reducir la creación manual de casos de prueba.
c) Reducir el esfuerzo de las pruebas manuales.
d) Cubrir más combinaciones de datos.

Seleccione UNA opción.

---

20. (1 pto) ¿Cuál es la mejor razón para automatizar las pruebas de confirmación de defectos?

a) Cerrar brechas de automatización.
b) Asegurar que la corrección funciona y permanece corregida.
c) Justificar la severidad del defecto.
d) Probar la gestión de la configuración.

Seleccione UNA opción.

---

21. (1 pto) ¿Cuál es el enfoque más adecuado para probar la "Actualización del software"?

a) Pruebas de failover.
b) Pruebas de backup y restauración.
c) Pruebas de seguridad.
d) Revisión de documentación.

Seleccione UNA opción.

---

22. (1 pto) ¿Cuál incluye todos los elementos necesarios para una buena estrategia de despliegue de automatización?

a) Entorno, personas, accesos, scripts, datos.
b) Herramientas, datos, accesos, scripts, licencias.
c) Entorno, herramientas, requisitos, scripts, datos.
d) Entorno, herramientas, accesos, scripts, datos.

Seleccione UNA opción.

---

23. (1 pto) ¿Qué NO es una consideración de la TAS (Arquitectura de Automatización de Pruebas)?

a) Configuración del entorno de prueba.
b) Licenciamiento de herramientas.
c) Almacenamiento central de scripts.
d) Técnicas de diseño de pruebas manuales.

Seleccione UNA opción.

---

24. (1 pto) ¿Qué problema técnico puede crear un riesgo para el proyecto?

a) Introducción tardía de la automatización.
b) Palabras clave (keywords) incorrectas.
c) Problemas de personal.
d) Actualizaciones tardías de la TAS.

Seleccione UNA opción.

---

25. (1 pto) ¿Qué es importante para mitigar los riesgos de despliegue?

a) Personas adecuadas disponibles.
b) El momento adecuado del día.
c) TAS bajo gestión de configuración.
d) SUT instalado.

Seleccione UNA opción.

---

26. (1 pto) ¿Qué NO forma parte del entorno de automatización?

a) Herramientas.
b) SUT.
c) Suites de prueba.
d) Arquitectura de Automatización de Pruebas.

Seleccione UNA opción.

---

27. (1 pto) ¿Cuál contiene TODOS los componentes principales de la infraestructura?

a) Red, interfaz del SUT, hosts.
b) Plataforma, red, código.
c) Hosts, plataforma, proxy.
d) Código, hosts, red.

Seleccione UNA opción.

---

28. (1 pto) ¿Qué afirmación NO es correcta con respecto a los datos y las interfaces de automatización de pruebas?

a) UI del navegador + API para pruebas de base de datos.
b) La TAA (Arquitectura de Automatización de Pruebas) define todas las condiciones de prueba.
c) Las pruebas de contrato garantizan la compatibilidad.
d) Pruebas de UI en escritorio y móviles.

Seleccione UNA opción.

---

29. (2 ptos) Basándose en la tabla de ROI (Retorno de Inversión), ¿qué sprint es el punto de inflexión?

a) Sprint 6.
b) Sprint 7.
c) Sprint 8.
d) Sprint 9.

Seleccione UNA opción.

---

30. (2 ptos) ¿Qué entradas se necesitan para el cálculo del ROI?

1. Coste de las herramientas.
2. Número de casos de prueba manuales.
3. Experiencia del equipo.
4. Esfuerzo de mantenimiento de scripts.
5. Tiempo de ejecución manual vs automatizada.
6. Satisfacción del cliente.

Opciones:
a) 1, 2, 5
b) 2, 3, 5
c) 4, 5, 6
d) 1, 4, 6
e) 3, 4, 6

Seleccione DOS opciones.

---

31. (1 pto) ¿Qué métrica rastrea los requisitos cubiertos por la automatización?

a) Número de pruebas.
b) Cobertura funcional.
c) Ratio de aprobadas/fallidas.
d) Cobertura de código.

Seleccione UNA opción.

---

32. (2 ptos) ¿Qué consideración organizacional se pasó por alto?

a) Políticas de desarrollo.
b) Proyectos de automatización existentes.
c) Herramientas y licencias.
d) Datos de prueba y entornos separados.

Seleccione UNA opción.

---

33. (2 ptos) ¿Qué característica del proyecto ayuda a definir los objetivos de automatización?

a) Apoyo de la gestión.
b) Madurez del proyecto.
c) Experiencia del equipo.
d) Nueva arquitectura.

Seleccione UNA opción.

---

34. (2 ptos) ¿Qué característica de calidad debe evaluarse primero?

a) Portabilidad.
b) Fiabilidad.
c) Mantenibilidad.
d) Completitud funcional.

Seleccione UNA opción.

---

35. (1 pto) ¿Qué decisión NO se toma habitualmente durante la consolidación de informes?

a) Asesorar al negocio sobre nuevas funcionalidades.
b) Asesorar a los desarrolladores.
c) Identificar tendencias y causas raíz.
d) Asesorar sobre los procesos de desarrollo.

Seleccione UNA opción.

---

36. (1 pto) ¿Qué análisis evita pasos de automatización repetidos?

a) Transición de costes.
b) Compartir datos.
c) Solapamiento funcional.
d) Precondiciones de ejecución.

Seleccione UNA opción.

---

37. (1 pto) ¿Qué factor ayuda a la transición de pruebas manuales a automatizadas?

a) Licencias de herramientas.
b) Cobertura de componentes.
c) Cobertura.
d) Disponibilidad de CI/CD.

Seleccione UNA opción.

---

38. (1 pto) ¿Qué proceso de CI/CD añade pruebas de UI automatizadas?

a) Herramienta de orquestación de construcción.
b) Pipelines.
c) Arnés de pruebas (test harness).
d) Repositorio de código.

Seleccione UNA opción.

---

39. (2 ptos) ¿Qué cambios abordan mejor los problemas observados?

a) Usuario único, sin pruebas de página de inicio, más hardware.
b) Precondiciones automatizadas, modularización, reducir alcance del pipeline.
c) Virtualizar la base de datos, detener cambios en la UI, una prueba de pipeline.
d) Creación de usuarios por lotes, más TAEs, sin UI en el pipeline.

Seleccione UNA opción.

---

40. (2 ptos) ¿Qué pasos deben considerarse al refactorizar una TAS?

i. Ignorar la documentación.
ii. Desactivar las suites que fallan.
iii. Enumerar posibles mejoras.
iv. Actualizar la documentación.
v. Cambiar dependencias a ciegas.

Opciones:
a) i, ii, v
b) ii, iv
c) i, iii, v
d) iii, iv

Seleccione UNA opción.
`.trim(),
		answers: `
1: AD
2: C
3: C
4: C
5: B
6: A
7: D
8: C
9: AD
10: B
11: A
12: BD
13: CE
14: B
15: D
16: C
17: A
18: B
19: A
20: B
21: D
22: D
23: D
24: B
25: C
26: D
27: A
28: B
29: C
30: BD
31: B
32: D
33: C
34: D
35: A
36: C
37: C
38: B
39: B
40: D
`.trim()
	}
};
