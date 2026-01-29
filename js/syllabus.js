/**
 * ISTQB CT-GenAI Syllabus v1.0 - Structured Content
 * Updated to match user-defined 5-chapter structure
 */

const SYLLABUS = {
    "1": {
        id: "1",
        title: "Introducción a la IAGen",
        titleEN: "Introduction to GenAI",
        sections: {
            // Secciones simplificadas o mantenidas genéricas para compatibilidad
            "1.1": { title: "Conceptos Básicos", keywords: [] }
        }
    },
    "2": {
        id: "2",
        title: "Ingeniería de Instrucciones",
        titleEN: "Prompt Engineering",
        sections: {
            "2.1": { title: "Estructura de Prompts", keywords: [] }
        }
    },
    "3": {
        id: "3",
        title: "Gestión de Riesgos",
        titleEN: "Risk Management",
        sections: {
            "3.1": { title: "Alucinaciones y Sesgos", keywords: [] }
        }
    },
    "4": {
        id: "4",
        title: "Aplicaciones en el Proceso de Prueba",
        titleEN: "GenAI in Testing Processes",
        sections: {
            "4.1": { title: "Casos de Uso", keywords: [] }
        }
    },
    "5": {
        id: "5",
        title: "Infraestructura y Despliegue",
        titleEN: "Infrastructure and Deployment",
        sections: {
            "5.1": { title: "Arquitectura", keywords: [] }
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
    return chapter.sections && chapter.sections[sectionId] ? chapter.sections[sectionId] : chapter;
}

/**
 * Helper function to get all keywords for a section
 */
function getSyllabusKeywords(sectionId) {
    const section = getSyllabusSection(sectionId);
    return section ? section.keywords || [] : [];
}
