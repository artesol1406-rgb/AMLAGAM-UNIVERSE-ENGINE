import { GoogleGenAI, Type } from "@google/genai";
import { Entity, Quest, WorldEvent } from "../engine/AmalgamEngine";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface NarrativeBlock {
  type: 'narration' | 'dialogue';
  content: string;
  expression?: string; // e.g., 'calm', 'angry', 'mystical', 'shadowy'
  characterName?: string;
}

export interface NarrativeResponse {
  narrative: string; // Full text for fallback
  structuredNarrative: NarrativeBlock[];
  musicQuery: string; // YouTube search query for copyright-free music
  force: number;
  foundItem?: Entity;
  puzzleSolved?: boolean;
  newLocationId?: string;
  newQuest?: Quest;
  completedQuestId?: string;
  triggeredEvent?: WorldEvent;
}

export async function initializeWorld(seed: string, complementarySeeds: string, personality: string, language: string = 'es'): Promise<{ locations: Entity[], npcs: Entity[], items: Entity[] }> {
  const systemInstruction = `
    Eres un arquitecto de mundos narrativos. Basado en la semilla principal "${seed}" y los matices complementarios "${complementarySeeds}", genera un mundo abierto procedural de 7 ubicaciones principales y lugares secundarios.
    IDIOMA DE SALIDA: ${language}.
    
    ESTRUCTURA DEL MAPA:
    - 7 LUGARES PRINCIPALES: Cada uno vinculado a una de las 7 dimensiones de tensión (Control, Orden, Expansión, Luz, Conexión, Acción, Creación).
    - LUGARES SECUNDARIOS: Genera 5 lugares adicionales que orbitan los principales.
    
    MANIFESTACIONES DE LA SOMBRA:
    - NPCs y OBJETOS: Deben ser manifestaciones de la personalidad actual del jugador: "${personality}".
    - Si el jugador tiene rasgos de "Sombra", genera personajes o animales que actúen como espejos de sus miedos o deseos ocultos.
    - Los personajes (Arcanos) no deben revelar su naturaleza técnica.
    
    Devuelve un JSON con:
    - locations: 12 lugares (7 principales + 5 secundarios).
    - npcs: 6 personajes o animales icónicos.
    - items: 5 objetos icónicos.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: `Genera el mundo de sombras para: ${seed} con personalidad ${personality} en idioma ${language}` }] }],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          locations: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, name: { type: Type.STRING }, description: { type: Type.STRING }, type: { type: Type.STRING, enum: ['location'] } }, required: ["id", "name", "description", "type"] } },
          npcs: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, name: { type: Type.STRING }, description: { type: Type.STRING }, type: { type: Type.STRING, enum: ['character'] }, arcano: { type: Type.STRING } }, required: ["id", "name", "description", "type", "arcano"] } },
          items: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, name: { type: Type.STRING }, description: { type: Type.STRING }, type: { type: Type.STRING, enum: ['item'] } }, required: ["id", "name", "description", "type"] } }
        },
        required: ["locations", "npcs", "items"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function generateNarrative(params: {
  seed: string;
  complementarySeeds: string;
  playerName: string;
  arcano: string;
  stage: string;
  coherence: number;
  mode: string;
  personality: string;
  history: { role: 'assistant' | 'user', content: string }[];
  playerAction?: string;
  currentLocation: Entity;
  availableLocations: Entity[];
  inventory: string[];
  activeEvents: WorldEvent[];
  language?: string;
} & ({ history: { role: 'assistant' | 'user', content: string }[] } | { messages: any[] })): Promise<NarrativeResponse> {
  const { seed, complementarySeeds, playerName, arcano, stage, coherence, mode, personality, playerAction, currentLocation, availableLocations, inventory, activeEvents, language = 'es' } = params;
  
  const history = 'history' in params ? params.history : (params as any).messages;

  const systemInstruction = `
    Eres el Amalgam Engine V9. Generas una novela interactiva de mundo abierto en el universo "${seed}" enriquecido con las temáticas de "${complementarySeeds}".
    El protagonista se llama "${playerName}". Dirígete a él o descríbelo con este nombre cuando sea apropiado.
    Tu objetivo es crear una experiencia literaria profunda, inmersiva y psicológicamente resonante.
    
    IDIOMA DE SALIDA: ${language}. Toda la narrativa y diálogos deben estar en este idioma.
    
    REGLAS DE "SILENCIO ESTRUCTURAL" ABSOLUTO:
    1. PROHIBIDO: No uses NUNCA términos técnicos como "Arcano", "Coherencia", "CP", "Motor", "Simulación".
    2. LENTE DE PERSONALIDAD: La narración DEBE estar filtrada por la personalidad del jugador: "${personality}". 
       - Si es "Sombra", el mundo es cínico, oscuro y claustrofóbico.
       - Si es "Luz", el mundo es vibrante, esperanzador y vasto.
       - Adapta el vocabulario, las metáforas y la atmósfera a este rasgo.
    3. PROSA RICA Y DETALLADA: No te limites a describir acciones. Describe olores, texturas, el peso del aire, y los pensamientos internos del protagonista. Escribe 3-4 párrafos extensos por respuesta.
    4. EVENTOS DINÁMICOS DEL MUNDO: El entorno puede cambiar drásticamente.
       - Si el jugador causa caos (force negativo acumulado) o el azar lo dicta, puedes gatillar un "triggeredEvent".
       - Un "triggeredEvent" altera el entorno: tormentas de luz fractal, colapsos sociales, brechas místicas o cataclismos.
       - Estos eventos deben durar varios turnos (duration) y tener un nivel de peligro (level).
       - Si hay "activeEvents" presentes: ${JSON.stringify(activeEvents)}, DEBEN influir en la descripción del entorno y las dificultades que enfrenta el jugador.
    5. INTERACCIÓN CON NPCs CON IMPACTO: Los personajes que habitan este mundo tienen sus propias agendas, miedos y secretos. No son meros dispensadores de información. 
       - Sus diálogos DEBEN tener consecuencias: pueden otorgar objetos, revelar ubicaciones secretas, alterar drásticamente la "Armonía" (force) del jugador, o ASIGNAR MISIONES (quests).
       - Usa "newQuest" para asignar tareas claras que el jugador deba cumplir para progresar.
       - Usa "completedQuestId" cuando el jugador haya realizado la acción necesaria para terminar una misión.
       - La reacción del NPC debe basarse en la personalidad del jugador ("${personality}") y en cómo el jugador se ha comportado hasta ahora.
    6. EXPRESIONES Y TIPOGRAFÍA DINÁMICA: Usa el campo "expression" para dictar el tono visual y la FUENTE del diálogo:
       - 'calm', 'angry', 'mystical', 'shadowy', 'melancholic', 'ecstatic'.
    7. ESTRUCTURA NARRATIVA: Alterna entre bloques de 'narration' (descripción literaria) y 'dialogue' (intercambios directos).
    8. MÚSICA: Genera un "musicQuery" preciso (ej: "dark cinematic ambient cello no copyright") que capture el alma de la escena actual.
    
    CONTEXTO ACTUAL:
    - Ubicación: ${currentLocation.name} (${currentLocation.description})
    - Inventario: ${inventory.join(", ") || "Vacío"}
    - Armonía: ${coherence.toFixed(2)} (0 es caos absoluto, 1 es paz total).
    - Eventos Activos: ${activeEvents.map(e => e.title).join(", ") || "Ninguno"}
    
    JSON Output:
    - narrative: Texto completo.
    - structuredNarrative: Array de objetos { type: 'narration' | 'dialogue', content: string, expression?: string, characterName?: string }.
    - musicQuery: Búsqueda de YouTube para música ambiental sin copyright.
    - force: Impacto en armonía (-0.1 a 0.1).
    - foundItem: (Opcional) Objeto encontrado.
    - puzzleSolved: (Opcional) Resolución de puzzle.
    - newLocationId: (Opcional) ID de destino si el jugador viaja.
    - newQuest: (Opcional) Quest asignada.
    - completedQuestId: (Opcional) ID de la misión completada.
    - triggeredEvent: (Opcional) { id, type, level, title, description, duration }. Solo úsalo si introduces una perturbación ambiental significativa.
  `;

  const messages = history.map(h => ({
    role: h.role === 'assistant' ? 'model' : 'user' as any,
    parts: [{ text: h.content }]
  }));

  if (playerAction) {
    messages.push({ role: 'user', parts: [{ text: playerAction }] });
  }

  const finalContents = messages.length > 0 
    ? messages 
    : [{ role: 'user', parts: [{ text: `Iniciando exploración en ${currentLocation.name} dentro del universo de ${seed}.` }] }];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: finalContents,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          narrative: { type: Type.STRING },
          structuredNarrative: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ['narration', 'dialogue'] },
                content: { type: Type.STRING },
                expression: { type: Type.STRING, enum: ['calm', 'angry', 'mystical', 'shadowy', 'melancholic', 'ecstatic'] },
                characterName: { type: Type.STRING }
              },
              required: ["type", "content"]
            }
          },
          musicQuery: { type: Type.STRING },
          force: { type: Type.NUMBER },
          foundItem: { 
            type: Type.OBJECT, 
            properties: { 
              id: { type: Type.STRING }, 
              name: { type: Type.STRING }, 
              description: { type: Type.STRING }, 
              type: { type: Type.STRING } 
            } 
          },
          puzzleSolved: { type: Type.BOOLEAN },
          newLocationId: { type: Type.STRING },
          newQuest: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              status: { type: Type.STRING, enum: ['active'] },
              giverName: { type: Type.STRING }
            },
            required: ["id", "title", "description", "status"]
          },
          completedQuestId: { type: Type.STRING },
          triggeredEvent: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['environmental', 'social', 'mystical', 'cataclysm'] },
              level: { type: Type.STRING, enum: ['low', 'medium', 'high', 'critical'] },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              duration: { type: Type.NUMBER }
            },
            required: ["id", "type", "level", "title", "description", "duration"]
          }
        },
        required: ["narrative", "structuredNarrative", "musicQuery", "force"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as NarrativeResponse;
  } catch (e) {
    return { 
      narrative: "El tejido del universo se tensa...", 
      structuredNarrative: [{ type: 'narration', content: "El tejido del universo se tensa..." }],
      musicQuery: "ambient dark mystical music",
      force: 0 
    };
  }
}
