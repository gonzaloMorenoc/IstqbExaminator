# Sistema de Explicaciones Bilingües - ISTQB Examinator

## ✅ Implementación Completada

Se ha implementado un sistema completo de explicaciones contextuales **bilingües** (Español/Inglés) basado exclusivamente en el syllabus oficial ISTQB CT-GenAI v1.0.

### 🌐 Soporte Multiidioma

#### Idioma por Defecto: **Español** 🇪🇸
- Todas las explicaciones se muestran en español por defecto
- Los puntos clave están traducidos al español
- Las etiquetas de la interfaz están en español

#### Cambio Automático al Inglés 🇬🇧
- Al cambiar el idioma de la aplicación a inglés (botón "🌐 Idioma")
- Las explicaciones se muestran automáticamente en inglés
- Los puntos clave cambian al inglés
- Las etiquetas de la interfaz cambian al inglés

### ✨ Características

1. **Explicaciones Detalladas Bilingües**:
   - **Texto explicativo** en ES e EN basado en el syllabus oficial
   - **Referencia exacta** a la sección del syllabus (ej: "1.1.1", "2.2.1")
   - **Puntos clave** traducidos en ambos idiomas
   - **Cita textual** del syllabus (siempre en inglés original)

2. **Integración con Syllabus**:
   - Estructura completa del syllabus en `js/syllabus.js`
   - 7 capítulos principales con todas sus secciones
   - Referencias cruzadas entre preguntas y contenido del syllabus
   - Títulos de secciones en español e inglés

3. **UI Mejorada y Bilingüe**:
   - Botón "📖 Ver Explicación" / "📖 View Explanation"
   - Diseño elegante con animaciones suaves
   - Sección desplegable de "Puntos Clave" / "Key Points"
   - Cita del syllabus desplegable opcional
   - Soporte completo para tema claro y oscuro

### 📁 Archivos del Sistema

```
js/
├── syllabus.js         # Estructura del syllabus ISTQB CT-GenAI v1.0
├── explanations.js     # Explicaciones bilingües (ES/EN)
├── app.js              # Lógica de renderizado bilingüe
└── i18n.js             # Sistema de internacionalización
```

### 🎯 Estado Actual

**Examen ASTQB CT-GenAI**: 3 de 40 preguntas con explicaciones bilingües completas (ejemplo)

Las primeras 3 preguntas tienen explicaciones completas en español e inglés como demostración del sistema. El resto se puede añadir siguiendo el mismo formato.

### 📖 Cómo Usar

1. **Responde el examen** normalmente
2. **Corrige** haciendo clic en "✅ Corregir"
3. **Aparecerá el botón** "📖 Ver Explicación" en cada pregunta
4. **Haz clic** para ver la explicación detallada
5. **Expande** "🔑 Puntos Clave" para ver conceptos importantes
6. **Opcional**: Expande "📖 Cita del Syllabus" para ver el texto original
7. **Cambia idioma**: Usa el botón "🌐 Idioma" para ver todo en inglés

### 🔧 Estructura de una Explicación

```javascript
1: {
    correctAnswer: "D",
    text: {
        es: "Explicación en español basada en el syllabus...",
        en: "Explanation in English based on the syllabus..."
    },
    syllabusRef: "1.1.1",
    syllabusQuote: "Direct quote from syllabus (always English)",
    keyPoints: {
        es: [
            "Punto clave 1 en español",
            "Punto clave 2 en español"
        ],
        en: [
            "Key point 1 in English",
            "Key point 2 in English"
        ]
    }
}
```

### 🚀 Próximos Pasos

#### Fase 1: Completar Explicaciones ✓ (En Progreso)
- [x] Sistema bilingüe implementado
- [x] 3 explicaciones de ejemplo
- [ ] Completar 37 explicaciones restantes del examen ASTQB
- [ ] Añadir 40 explicaciones del examen ISTQB

#### Fase 2: Modo Estudio (Planificado)
- Toggle para activar/desactivar temporizador
- Feedback inmediato en modo estudio
- Explicaciones visibles antes de corregir

#### Fase 3: Estadísticas por Tema (Planificado)
- Dashboard con progreso por capítulo del syllabus
- Filtros para practicar temas específicos
- Gráfico de radar con fortalezas/debilidades

### 💡 Funciones Helper

#### `getLocalizedText(textObj, lang)`
Obtiene el texto en el idioma especificado:
```javascript
const text = getLocalizedText(explanation.text, 'es'); // Español
const text = getLocalizedText(explanation.text, 'en'); // Inglés
```

#### `getExplanation(examId, questionNumber)`
Obtiene la explicación completa para una pregunta:
```javascript
const expl = getExplanation('astqb_genai', 1);
// Returns: { correctAnswer, text: {es, en}, syllabusRef, ... }
```

#### `hasExplanation(examId, questionNumber)`
Verifica si existe explicación para una pregunta:
```javascript
if (hasExplanation('astqb_genai', 1)) {
    // Mostrar botón de explicación
}
```

### 📊 Cobertura del Syllabus

| Capítulo | Secciones | Preguntas Ejemplo |
|----------|-----------|-------------------|
| **1**: Intro to GenAI | 1.1.1 - 1.2.2 | 1-3 ✓ |
| **2**: Prompt Engineering | 2.1.1 - 2.3.2 | Pendiente |
| **3**: Managing Risks | 3.1.1 - 3.4.1 | Pendiente |
| **4**: LLM Infrastructure | 4.1.1 - 4.2.1 | Pendiente |
| **5**: Deployment | 5.1.1 - 5.2.3 | Pendiente |

### 🎨 Personalización

#### Cambiar Idioma por Defecto
En `js/i18n.js`, línea 142:
```javascript
let currentLang = localStorage.getItem('app_lang') || 'es'; // Cambiar 'es' por 'en'
```

#### Añadir Nuevas Explicaciones
1. Abre `js/explanations.js`
2. Añade una nueva entrada siguiendo el formato bilingüe
3. Asegúrate de incluir `text.es`, `text.en`, `keyPoints.es`, `keyPoints.en`
4. Incluye la cita textual del syllabus en `syllabusQuote`

### ⚠️ Importante

- **Todas las explicaciones** están basadas exclusivamente en el syllabus oficial
- **No se inventa contenido**: cada explicación cita la sección exacta del syllabus
- **Citas textuales**: siempre en inglés (idioma original del syllabus)
- **Traducciones**: realizadas manteniendo fidelidad al contenido técnico

---

**Desarrollado para**: ISTQB Examinator  
**Versión**: 2.0 (Bilingüe)  
**Fecha**: Enero 2026  
**Basado en**: ISTQB CT-GenAI v1.0 Syllabus (25/07/2025)
