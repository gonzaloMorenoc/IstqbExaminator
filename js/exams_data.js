/**
 * Hardcoded exam data
 */

export const EXAMS = {
        "astqb_genai": {
                name: "Examen ASTQB CT-GenAI",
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
                name: "Examen ISTQB CT-GenAI",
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
Un probador está examinando una instrucción estructurada que se utiliza para obtener asistencia de un MLG para el análisis de una prueba de rendimiento. Uno de los componentes de esta instrucción dice: “Informes de prueba de herramientas de prueba de rendimiento, registros de monitorización del sistema durante los periodos de máximo uso y comparativas de rendimiento de aplicaciones de entregas anteriores”. ¿En qué componente de la estructura de seis partes de la instrucción es MÁS PROBABLE que aparezca esta descripción?
a) Contexto.
b) Datos de entrada.
c) Restricciones.
d) Formato de salida.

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
Considere la historia de usuario: “Como usuario, quiero restablecer mi contraseña...”. Criterio de aceptación: “Recibe un correo electrónico...”. ¿Cuál de las siguientes instrucciones es la MÁS adecuada para esta tarea?
a) Instrucción A (Analista de prueba, contexto restablecimiento, ejemplos guía, entrada historia y criterio, salida casos con resultado esperado).
b) Instrucción B (Analista especializado en Gherkin, contexto restablecimiento, ejemplos guía, entrada historia y criterio, restricciones sintaxis Given-When-Then, salida formato Gherkin).
c) Instrucción C (Analista de prueba, contexto restablecimiento, entrada historia y criterio, restricciones sintaxis Given-When-Then, salida formato Gherkin).
d) Instrucción D (Analista de prueba, contexto restablecimiento, instrucción generar al menos dos casos, entrada historia y criterio, restricciones sintaxis Given-When-Then, salida formato Gherkin).

Pregunta: 14
Puntos: 01
Mejora de instrucción para análisis de regresión. ¿Cuál de las siguientes mejoras se ajustaría MEJOR a la buena práctica?
a) Añadir un paso para agrupar problemas similares y cotejar los hallazgos con la lista de anomalías conocidas.
b) Especificar que el rol es el de analista de pruebas de regresión especializado en información útil.
c) Ampliar la instrucción para incluir la separación de los resultados esperados y los resultados reales, el agrupamiento de dificultades y el resaltado de discrepancias.
d) Incluir referencias a principios de la prueba de regresión en las restricciones.

Pregunta: 15
Puntos: 01
Mejora de métricas procesables. ¿Cuál potencia en MAYOR MEDIDA la capacidad del MLG?
a) Especificar la función de un gestor centrado en información útil.
b) Añadir instrucción para incluir riesgos potenciales identificados.
c) Ampliar el formato de salida para incluir un resumen en lenguaje sencillo que interprete las métricas y describa pasos siguientes.
d) Enfatizar las restricciones de lenguaje claro y evitar jerga técnica.

Pregunta: 16
Puntos: 01
Sistema basado en IA con problema del oráculo. Se dispone de reglas de transformación. ¿Técnica de prompting MÁS adecuada?
a) Formulación de instrucciones con pocos ejemplos
b) Encadenamiento de instrucciones
c) Metainstrucción
d) Formulación de instrucciones sin ejemplos

Pregunta: 17
Puntos: 01
Evaluación de rendimiento del modelo IA para software de entretenimiento. ¿Qué combinación de métricas y acciones asegura una evaluación más completa?
a) Evaluar la diversidad de casos de prueba y utilizar la tasa de éxito de ejecución.
b) Aplicar métricas de exactitud y completitud para validar casos con requisitos y confiar en eficiencia temporal.
c) Concentrarse en precisión para conformidad y adecuación contextual con tasa de éxito para alineación.
d) Priorizar relevancia y adecuación contextual de todos los resultados e incluir métricas de diversidad.

Pregunta: 18
Puntos: 01
Determinar por qué un MLG genera consistentemente errores. ¿Técnica MÁS adecuada?
a) Análisis de resultados.
b) Prueba A/B de instrucciones.
c) Ajuste de la longitud y especificidad.
d) Integración de retroalimentación de usuario.

Pregunta: 19
Puntos: 01
¿Qué es una alucinación en el contexto de las salidas de un MLG?
a) Un error lógico en el razonamiento de varios pasos.
b) Un sesgo en la salida causado por datos de entrenamiento.
c) Una generación de resultados irrelevantes o objetivamente incorrectos.
d) Una limitación para comprender perspectivas no inglesas.

Pregunta: 20
Puntos: 01
Tienda electrónica. Prestaciones: carro, códigos descuento, confirmación pedidos. ¿Cuál es MÁS PROBABLE que sea una alucinación?
a) Verificar añadir elementos al carrito.
b) Verificar no poder aplicar código caducado.
c) Verificar recibo de correo tras pedido.
d) Verificar creación de lista de deseos.

Pregunta: 21
Puntos: 01
Beneficio de formatos de entrada claros y estructurados.
a) Ayuda a reducir el esfuerzo del ajuste fino.
b) Ayuda a los MLG a generar resultados menos ambiguos.
c) Ayuda a generar resultados más relevantes.
d) Ayuda a generar resultados más creativos.

Pregunta: 22
Puntos: 01
Estrategia para reducir la variable en los resultados.
a) Aumentar la tasa de aprendizaje.
b) Reducir la configuración de temperatura.
c) Aumentar la semilla aleatoria.
d) Reducir la semilla aleatoria.

Pregunta: 23
Puntos: 01
Enunciado INCORRECTO sobre privacidad de datos.
a) Puede exponer involuntariamente datos confidenciales.
b) Pueden almacenar datos sin consentimiento explícito.
c) El uso sin cumplir el RGPD puede dar lugar a disputas legales.
d) Es probable que exponga datos confidenciales reales si alucina, independientemente de los datos entrenados.

Pregunta: 24
Puntos: 01
Atacante inyecta resultados falsificados en entrenamiento. ¿Tipo de vector de ataque?
a) Generación de código malicioso.
b) Exfiltración de datos.
c) Manipulación de solicitudes.
d) Envenenamiento de datos.

Pregunta: 25
Puntos: 01
Correspondencia de ataque (1-4) con ejemplo (A-D).
1. Exfiltración. 2. Manipulación solicitudes. 3. Envenenamiento datos. 4. Código malicioso.
A. Modifica trazabilidad en ajuste fino.
B. Instrucciones engañosas para guiones vulnerables.
C. Revelar claves IPA confidenciales.
D. Capturas de pantalla modificadas para ignorar problemas reales.
a) 1C, 2D, 3A, 4B
b) 1B, 2D, 3A, 4C
c) 1D, 2C, 3B, 4A
d) 1C, 2B, 3D, 4A

Pregunta: 26
Puntos: 01
Estrategia que aborda MEJOR los riesgos de privacidad.
a) Utilizar varios MLG para comparar.
b) Reemplazar datos confidenciales por versión anónima.
c) Permitir acceso sin restricciones para entrenamiento.
d) Desactivar cifrado para agilizar.

Pregunta: 27
Puntos: 01
Consumo de energía y emisiones de CO2. Enunciado CORRECTO.
a) Generación de imágenes consume más pero produce menos CO2.
b) Búsquedas GenAI consumen mucho menos que tradicionales.
c) Generación de imágenes consume mucha más energía que texto por complejidad de proceso.
d) Tareas de texto consumen muy poca energía sin impacto significativo.

Pregunta: 28
Puntos: 01
Marco legal que aborda riesgos y clasifica aplicaciones. (marca las correctas)
a) ISO/IEC 25010
b) ISO/IEC 23053
c) Ley de IA de la UE (EU AI Act)
d) ISO/IEC 42001
e) ISO/IEC/IEEE 29119-3

Pregunta: 29
Puntos: 01
Componente de arquitectura responsable de integrar múltiples fuentes de datos.
a) capa de servicios
b) capa de presentación
c) componente de autenticación
d) componente de posprocesamiento

Pregunta: 30
Puntos: 01
Uso MÁS adecuado del marco GAR (RAG).
a) Consulta especificando una función, recupera de base vectorial y combina con históricos.
b) Consulta especificando todas las funciones, recupera todo el conjunto de datos.
c) Revisar manualmente información recuperada antes de refinar consulta.
d) Apoyarse en datos internos sin integrar directamente información recuperada.

Pregunta: 31
Puntos: 01
Mejoras de agentes autónomos y semiautónomos.
a) Eficiencia y calidad mediante uso equilibrado de sistemas agente único/multiagente.
b) Calidad añadiendo comprobaciones complejas a expensas de la eficiencia.
c) Eficiencia y calidad aprovechando capacidad con diferentes niveles de interacción humana.
d) Eficiencia y calidad eliminando necesidad de verificación.

Pregunta: 32
Puntos: 01
Ajuste fino (fine-tuning). Enunciado INCORRECTO.
a) Implica entrenar con datos específicos para mejorar rendimiento.
b) Sustituye conocimiento general por razonamiento específico y asegura ausencia de sobreajuste.
c) Modifica parámetros para adaptar a un dominio o tarea.
d) Requiere conjuntos de datos de alta calidad para evitar sesgos.

Pregunta: 33
Puntos: 01
Objetivo principal de OpsMLG.
a) Evitar dependencia de GenAI.
b) Gestionar MLG en su ciclo de vida (privacidad, seguridad, costes).
c) Limitar a soluciones basadas en chatbot.
d) Automatizar sin supervisión humana.

Pregunta: 34
Puntos: 01
IA en la sombra. Enunciado CORRECTO.
a) Garantiza conformidad con políticas.
b) Elimina necesidad de licencias claras.
c) Reduce riesgo de disputas de propiedad intelectual.
d) Puede dar lugar a accesos no autorizados a información confidencial.

Pregunta: 35
Puntos: 01
Estrategia de GenAI. Aspecto clave.
a) Asegurar certificación específica para miembros.
b) Seleccionar MLG que se integren con entornos y herramientas existentes.
c) Disponer de la mayor cantidad de datos posible.
d) Recopilar métricas estándar de ML supervisado clásico.

Pregunta: 36
Puntos: 01
Criterio clave para seleccionar un MLG.
a) Comparar con puntos de referencia de generación de código.
b) Evaluar costes recurrentes (recursos computacionales).
c) Comparar con puntos de referencia comunitarios para total compatibilidad.
d) Evaluar costes recurrentes de una prueba de concepto.

Pregunta: 37
Puntos: 01
Fases clave en la adopción de GenAI.
a) Descubrimiento, inicio y definición del uso, utilización e iteración.
b) Concienciación, priorización, monitorización.
c) Planificación, experimentación, evaluación.
d) Formación, prueba, implementación.

Pregunta: 38
Puntos: 01
Ejemplo de conocimiento/habilidad necesario.
a) Dominar técnicas para evitar que los MLG sufran alucinaciones.
b) Seleccionar enfoques de automatización adecuados.
c) Elegir el MLG más adecuado basándose en capacidad de adaptarse.
d) Asegurar que datos de validación sean de alta calidad.

Pregunta: 39
Puntos: 01
Enfoque para desarrollar habilidades.
a) Cursos con expertos para integrar la IA de una sola vez.
b) Fomentar experimentación independiente sin proceso estructurado.
c) Aprendizaje práctico y gradual con ejercicios guiados y comunidades.
d) Cursos teóricos con expertos para integración gradual.

Pregunta: 40
Puntos: 01
Adopción de GenAI y roles.
a) Probadores se convierten en especialistas asistidos por IA para perfeccionar indicaciones y verificar.
b) Jefes cambian de gestión de proyectos a comprensión interna técnica compleja.
c) Probadores cambian a supervisión de procesos (responsabilidad de jefes).
d) Jefes dependen únicamente de IA para productividad.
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
        }
};
