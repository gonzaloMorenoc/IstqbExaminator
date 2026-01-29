/**
 * ISTQB CT-GenAI Syllabus v1.0 - Structured Content
 * Based on official ISTQB Certified Tester - Generative AI syllabus
 */

const SYLLABUS = {
    "1": {
        id: "1",
        title: "Fundamentos de IA Generativa para Pruebas",
        titleEN: "Generative AI Fundamentals for Testing",
        sections: {
            "1.1": {
                id: "1.1",
                title: "Introducción a la IA y la IA Generativa",
                titleEN: "Introduction to AI and Generative AI",
                learningObjectives: [
                    "Distinguir entre diferentes tipos de IA",
                    "Comprender los conceptos básicos de IA Generativa"
                ],
                keywords: ["IA Simbólica", "Aprendizaje Automático", "Aprendizaje Profundo", "IA Generativa", "LLM"]
            },
            "1.2": {
                id: "1.2",
                title: "Modelos de Lenguaje Grande (LLM)",
                titleEN: "Large Language Models (LLM)",
                learningObjectives: [
                    "Comprender la arquitectura y funcionamiento de los LLM",
                    "Conocer los diferentes tipos de LLM"
                ],
                keywords: ["Tokenización", "Embeddings", "Ventana de Contexto", "Foundation LLM", "Instruction-tuned LLM", "Reasoning LLM", "Temperatura", "Semilla Aleatoria"]
            },
            "1.3": {
                id: "1.3",
                title: "Modelos Multimodales",
                titleEN: "Multimodal Models",
                learningObjectives: [
                    "Comprender los modelos de visión-lenguaje",
                    "Aplicar modelos multimodales en pruebas"
                ],
                keywords: ["Modelos de Visión-Lenguaje", "Entrada Multimodal", "Generación de Imágenes"]
            },
            "1.4": {
                id: "1.4",
                title: "Capacidades de GenAI en Pruebas",
                titleEN: "GenAI Capabilities in Testing",
                learningObjectives: [
                    "Identificar casos de uso de GenAI en pruebas",
                    "Comprender las limitaciones de GenAI"
                ],
                keywords: ["Generación de Casos de Prueba", "Generación de Datos", "Análisis de Requisitos", "Automatización"]
            },
            "1.5": {
                id: "1.5",
                title: "Modelos de Interacción con LLM",
                titleEN: "LLM Interaction Models",
                learningObjectives: [
                    "Distinguir entre chatbots y APIs",
                    "Seleccionar el modelo de interacción apropiado"
                ],
                keywords: ["Chatbot", "API", "Integración", "Interfaz Conversacional"]
            }
        }
    },
    "2": {
        id: "2",
        title: "Ingeniería de Prompts para Pruebas",
        titleEN: "Prompt Engineering for Testing",
        sections: {
            "2.1": {
                id: "2.1",
                title: "Estructura de Prompts Efectivos",
                titleEN: "Effective Prompt Structure",
                learningObjectives: [
                    "Comprender los componentes de un prompt efectivo",
                    "Crear prompts estructurados"
                ],
                keywords: ["Rol", "Contexto", "Instrucción", "Datos de Entrada", "Restricciones", "Formato de Salida"]
            },
            "2.2": {
                id: "2.2",
                title: "Técnicas de Prompting",
                titleEN: "Prompting Techniques",
                learningObjectives: [
                    "Aplicar diferentes técnicas de prompting",
                    "Seleccionar la técnica apropiada según el contexto"
                ],
                keywords: ["Zero-shot", "Few-shot", "Prompt Chaining", "Meta Prompting"]
            },
            "2.3": {
                id: "2.3",
                title: "Prompts de Sistema vs Usuario",
                titleEN: "System vs User Prompts",
                learningObjectives: [
                    "Distinguir entre prompts de sistema y usuario",
                    "Comprender el ciclo de vida de los prompts"
                ],
                keywords: ["System Prompt", "User Prompt", "Contexto de Conversación"]
            }
        }
    },
    "3": {
        id: "3",
        title: "Aplicación de GenAI en Actividades de Prueba",
        titleEN: "Applying GenAI in Testing Activities",
        sections: {
            "3.1": {
                id: "3.1",
                title: "Generación y Priorización de Casos de Prueba",
                titleEN: "Test Case Generation and Prioritization",
                learningObjectives: [
                    "Usar GenAI para generar casos de prueba",
                    "Aplicar GenAI para priorización basada en riesgo"
                ],
                keywords: ["Generación de Casos de Prueba", "Priorización", "Análisis de Riesgo", "Cobertura"]
            },
            "3.2": {
                id: "3.2",
                title: "Análisis de Defectos y Mejora de Procesos",
                titleEN: "Defect Analysis and Process Improvement",
                learningObjectives: [
                    "Aplicar GenAI para análisis de causa raíz",
                    "Usar GenAI para identificar tendencias"
                ],
                keywords: ["Análisis de Causa Raíz", "Tendencias", "Mejora Continua", "Métricas"]
            },
            "3.3": {
                id: "3.3",
                title: "Reporting y Comunicación",
                titleEN: "Reporting and Communication",
                learningObjectives: [
                    "Generar informes con GenAI",
                    "Analizar métricas de prueba"
                ],
                keywords: ["Dashboards", "Informes", "Análisis de Tendencias", "Comunicación"]
            }
        }
    },
    "4": {
        id: "4",
        title: "Evaluación y Mejora de Prompts",
        titleEN: "Prompt Evaluation and Improvement",
        sections: {
            "4.1": {
                id: "4.1",
                title: "Métricas de Evaluación",
                titleEN: "Evaluation Metrics",
                learningObjectives: [
                    "Comprender métricas de calidad de salida",
                    "Evaluar la efectividad de prompts"
                ],
                keywords: ["Accuracy", "Precision", "Recall", "Relevancia", "Diversidad"]
            },
            "4.2": {
                id: "4.2",
                title: "Técnicas de Refinamiento",
                titleEN: "Refinement Techniques",
                learningObjectives: [
                    "Aplicar técnicas de mejora iterativa",
                    "Realizar pruebas A/B de prompts"
                ],
                keywords: ["Iteración", "A/B Testing", "Análisis de Salida", "Especificidad"]
            }
        }
    },
    "5": {
        id: "5",
        title: "Riesgos y Consideraciones de GenAI",
        titleEN: "GenAI Risks and Considerations",
        sections: {
            "5.1": {
                id: "5.1",
                title: "Limitaciones y Errores",
                titleEN: "Limitations and Errors",
                learningObjectives: [
                    "Identificar tipos de errores en GenAI",
                    "Mitigar riesgos de alucinaciones y sesgos"
                ],
                keywords: ["Alucinaciones", "Sesgos", "Errores de Razonamiento", "Temperatura", "Reproducibilidad"]
            },
            "5.2": {
                id: "5.2",
                title: "Privacidad y Seguridad",
                titleEN: "Privacy and Security",
                learningObjectives: [
                    "Comprender riesgos de privacidad de datos",
                    "Aplicar medidas de seguridad"
                ],
                keywords: ["Privacidad de Datos", "Anonimización", "Cifrado", "Vectores de Ataque", "Data Poisoning"]
            },
            "5.3": {
                id: "5.3",
                title: "Consideraciones Éticas y Legales",
                titleEN: "Ethical and Legal Considerations",
                learningObjectives: [
                    "Comprender implicaciones éticas",
                    "Conocer marcos regulatorios"
                ],
                keywords: ["Sostenibilidad", "Consumo Energético", "EU AI Act", "ISO/IEC 42001", "Propiedad Intelectual"]
            }
        }
    },
    "6": {
        id: "6",
        title: "Infraestructura y Arquitectura de GenAI",
        titleEN: "GenAI Infrastructure and Architecture",
        sections: {
            "6.1": {
                id: "6.1",
                title: "Componentes de Arquitectura",
                titleEN: "Architecture Components",
                learningObjectives: [
                    "Comprender componentes de infraestructura LLM",
                    "Conocer el patrón RAG"
                ],
                keywords: ["Front-end", "Back-end", "RAG", "Recuperación", "Generación", "Base de Datos Vectorial"]
            },
            "6.2": {
                id: "6.2",
                title: "Agentes y Orquestación",
                titleEN: "Agents and Orchestration",
                learningObjectives: [
                    "Comprender agentes autónomos y semi-autónomos",
                    "Aplicar orquestación de agentes"
                ],
                keywords: ["Agentes", "Orquestación", "Multi-agente", "Autonomía"]
            },
            "6.3": {
                id: "6.3",
                title: "Fine-tuning y LLMOps",
                titleEN: "Fine-tuning and LLMOps",
                learningObjectives: [
                    "Comprender el proceso de fine-tuning",
                    "Conocer prácticas de LLMOps"
                ],
                keywords: ["Fine-tuning", "Overfitting", "LLMOps", "Ciclo de Vida", "Despliegue"]
            }
        }
    },
    "7": {
        id: "7",
        title: "Adopción de GenAI en Organizaciones de Prueba",
        titleEN: "GenAI Adoption in Testing Organizations",
        sections: {
            "7.1": {
                id: "7.1",
                title: "Estrategia y Selección de LLM",
                titleEN: "Strategy and LLM Selection",
                learningObjectives: [
                    "Definir estrategia de adopción",
                    "Seleccionar LLM apropiado"
                ],
                keywords: ["Estrategia", "Selección de LLM", "Criterios de Evaluación", "Integración", "Costes"]
            },
            "7.2": {
                id: "7.2",
                title: "Fases de Adopción",
                titleEN: "Adoption Phases",
                learningObjectives: [
                    "Comprender las fases de adopción",
                    "Planificar la implementación"
                ],
                keywords: ["Descubrimiento", "Iniciación", "Definición de Uso", "Explotación", "Iteración"]
            },
            "7.3": {
                id: "7.3",
                title: "Desarrollo de Habilidades",
                titleEN: "Skills Development",
                learningObjectives: [
                    "Identificar habilidades necesarias",
                    "Planificar formación del equipo"
                ],
                keywords: ["Ingeniería de Prompts", "Alfabetización en IA", "Formación", "Roles", "Responsabilidades"]
            }
        }
    }
};

/**
 * Helper function to get section by ID
 */
function getSyllabusSection(sectionId) {
    const parts = sectionId.split('.');
    const chapter = SYLLABUS[parts[0]];
    if (!chapter) return null;
    if (parts.length === 1) return chapter;
    return chapter.sections[sectionId] || null;
}

/**
 * Helper function to get all keywords for a section
 */
function getSyllabusKeywords(sectionId) {
    const section = getSyllabusSection(sectionId);
    return section ? section.keywords || [] : [];
}
