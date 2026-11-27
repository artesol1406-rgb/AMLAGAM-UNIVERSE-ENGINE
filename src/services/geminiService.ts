import { GoogleGenAI, Type } from "@google/genai";
import { Entity, Quest, WorldEvent } from "../engine/AmalgamEngine";

let aiInstance: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }
  return aiInstance;
}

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

function generateFallbackWorld(seed: string): { locations: Entity[], npcs: Entity[], items: Entity[] } {
  return {
    locations: [
      { id: "loc_1", name: "El Umbral Primordial", description: `Un nexo de realidades donde converge la esencia de ${seed}.`, type: "location" },
      { id: "loc_2", name: "La Aguja de Cristal", description: "Una torre monolítica que refleja frecuencias olvidadas.", type: "location" },
      { id: "loc_3", name: "El Abismo Resonante", description: "Un valle donde el silencio tiene peso y sustancia.", type: "location" },
      { id: "loc_4", name: "La Cripta Fractal", description: "Corredores geométricos que desafían el espacio convencional.", type: "location" },
      { id: "loc_5", name: "El Bosque de Silicio", description: "Estructuras vivas que emiten pulsos de luz cálida.", type: "location" },
      { id: "loc_6", name: "El Santuario Oculto", description: "Un refugio donde descansan memorias de eras pasadas.", type: "location" },
      { id: "loc_7", name: "El Horizonte Sin Fin", description: "El límite donde la realidad se disuelve en posibilidad pura.", type: "location" }
    ],
    npcs: [
      { id: "npc_1", name: "El Guardián del Vórtice", description: "Una figura encapuchada que observa las corrientes del tiempo.", type: "character", arcano: "Vórtice" },
      { id: "npc_2", name: "La Tejedora de Ecos", description: "Un ser enigmático cuyas palabras moldean la penumbra.", type: "character", arcano: "Eco" },
      { id: "npc_3", name: "El Errante de Ceniza", description: "Un viajero que ha caminado por mundos colapsados.", type: "character", arcano: "Ceniza" }
    ],
    items: [
      { id: "item_1", name: "Cristal Kármico", description: "Una gema que resuena con la armonía del portador.", type: "item" },
      { id: "item_2", name: "Fragmento Fractal", description: "Un vestigio geométrico que pulsa con energía latente.", type: "item" }
    ]
  };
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

  try {
    const response = await getAi().models.generateContent({
      model: "gemini-3.8-flash",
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

    const parsed = JSON.parse(response.text || "{}");
    if (parsed && Array.isArray(parsed.locations) && parsed.locations.length > 0) {
      return parsed;
    }
    throw new Error("Invalid world structure");
  } catch (error) {
    console.error("Error in initializeWorld:", error);
    return generateFallbackWorld(seed);
  }
}

/**
 * Builds a strictly valid contents array for the Gemini API:
 * 1. Every Part must contain non-empty, non-whitespace string in `text`.
 * 2. The conversation must start with role 'user'.
 * 3. Consecutive turns with the same role are merged to enforce alternation.
 * 4. The final turn must be role 'user' so the model can generate the assistant response.
 */
function buildGeminiContents(
  history: any[],
  playerAction: string | undefined,
  currentLocationName: string,
  seed: string
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const turns: Array<{ role: 'user' | 'model'; text: string }> = [];

  if (Array.isArray(history)) {
    for (const h of history) {
      if (!h) continue;

      let text = typeof h.content === 'string' ? h.content.trim() : '';
      if (!text && Array.isArray(h.structured)) {
        text = h.structured
          .map((b: any) => (b && typeof b.content === 'string' ? b.content.trim() : ''))
          .filter((s: string) => s.length > 0)
          .join('\n\n');
      }

      // CRITICAL: Never include empty or whitespace-only messages in contents,
      // as Gemini protobuf rejects them with "required oneof field 'data' must have one initialized field".
      if (!text) continue;

      const role: 'user' | 'model' = h.role === 'assistant' || h.role === 'model' ? 'model' : 'user';
      turns.push({ role, text });
    }
  }

  // Add the current player action if provided and non-empty
  if (playerAction && typeof playerAction === 'string' && playerAction.trim().length > 0) {
    turns.push({ role: 'user', text: playerAction.trim() });
  }

  // If no turns yet, supply an initial user seed prompt
  if (turns.length === 0) {
    return [{
      role: 'user',
      parts: [{ text: `Iniciando exploración en ${currentLocationName} dentro del universo de ${seed}.` }]
    }];
  }

  // Gemini requires the conversation to start with a 'user' turn
  if (turns[0].role !== 'user') {
    turns.unshift({
      role: 'user',
      text: `Iniciando la crónica en ${currentLocationName}, dentro del universo ${seed}.`
    });
  }

  // Merge consecutive turns with the same role to strictly satisfy alternation:
  // user -> model -> user -> model ...
  const merged: Array<{ role: 'user' | 'model'; text: string }> = [];
  for (const turn of turns) {
    if (merged.length > 0 && merged[merged.length - 1].role === turn.role) {
      merged[merged.length - 1].text += `\n\n${turn.text}`;
    } else {
      merged.push({ role: turn.role, text: turn.text });
    }
  }

  // Ensure the last message is from 'user' so the model can respond
  if (merged.length > 0 && merged[merged.length - 1].role === 'model') {
    merged.push({
      role: 'user',
      text: 'Continúa describiendo los acontecimientos y el entorno.'
    });
  }

  // Map to final Gemini request format, ensuring every part has non-empty text
  return merged.map(t => ({
    role: t.role,
    parts: [{ text: t.text }]
  }));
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
  history: { role: 'assistant' | 'user'; content: string; structured?: NarrativeBlock[] }[];
  playerAction?: string;
  currentLocation: Entity;
  availableLocations: Entity[];
  inventory: string[];
  activeEvents: WorldEvent[];
  language?: string;
} & ({ history: { role: 'assistant' | 'user'; content: string }[] } | { messages: any[] })): Promise<NarrativeResponse> {
  const { seed, complementarySeeds, playerName, coherence, personality, playerAction, currentLocation, inventory, activeEvents, language = 'es' } = params;
  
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

  const finalContents = buildGeminiContents(
    history,
    playerAction,
    currentLocation.name,
    seed
  );

  try {
    const response = await getAi().models.generateContent({
      model: "gemini-3.8-flash",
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

    const parsedText = response.text || "{}";
    let data: any = {};
    try {
      data = JSON.parse(parsedText);
    } catch {
      const match = parsedText.match(/\{[\s\S]*\}/);
      if (match) {
        data = JSON.parse(match[0]);
      }
    }

    // Ensure narrative and structuredNarrative are always populated and synced
    if (!data.narrative && Array.isArray(data.structuredNarrative) && data.structuredNarrative.length > 0) {
      data.narrative = data.structuredNarrative
        .map((b: any) => b?.content || '')
        .filter(Boolean)
        .join('\n\n');
    }

    if (!data.narrative || typeof data.narrative !== 'string' || !data.narrative.trim()) {
      data.narrative = `El eco de tus pasos resuena en ${currentLocation.name}. Una quietud densa se asienta sobre el entorno mientras observas las sombras proyectarse en la arquitectura fractal.`;
    }

    if (!Array.isArray(data.structuredNarrative) || data.structuredNarrative.length === 0) {
      data.structuredNarrative = [{ type: 'narration', content: data.narrative }];
    }

    if (!data.musicQuery || typeof data.musicQuery !== 'string') {
      data.musicQuery = `${seed} dark cinematic ambient cello no copyright`;
    }

    if (typeof data.force !== 'number' || isNaN(data.force)) {
      data.force = 0;
    }

    return data as NarrativeResponse;
  } catch (error) {
    console.error("Error in generateNarrative:", error);
    const fallbackText = `Una fluctuación en el tejido de ${currentLocation.name} altera el continuo. Las corrientes místicas se reconfiguran mientras te adaptas a la nueva vibración.`;
    return { 
      narrative: fallbackText, 
      structuredNarrative: [{ type: 'narration', content: fallbackText }],
      musicQuery: `${seed} dark mystical ambient`,
      force: 0 
    };
  }
}

