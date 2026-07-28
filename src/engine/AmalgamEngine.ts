import { ARCANOS, STAGES, PERSONALITY_32 } from './constants';

export interface Entity {
  id: string;
  name: string;
  description: string;
  type: 'character' | 'location' | 'item';
  arcano?: string;
}

export interface WorldMap {
  locations: Entity[];
  currentLocationId: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'failed';
  giverName?: string;
}

export interface WorldEvent {
  id: string;
  type: 'environmental' | 'social' | 'mystical' | 'cataclysm';
  level: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  duration: number; // steps remaining
}

export interface EngineState {
  cp: number[];
  k: number[][];
  step: number;
  arcano: string;
  seed: string;
  complementarySeeds: string;
  playerName: string;
  birthDate: string;
  inventory: Entity[];
  worldMap: WorldMap;
  npcs: Entity[];
  quests: Quest[];
  activeEvents: WorldEvent[];
}

export class AmalgamEngine {
  private state: EngineState;

  constructor(birthDate: string, seed: string, playerName: string = 'Anónimo', complementarySeeds: string = '', initialWorld?: { locations: Entity[], npcs: Entity[], items: Entity[] }) {
    this.state = {
      cp: Array(7).fill(0).map(() => 0.4 + Math.random() * 0.2),
      k: Array(7).fill(0).map(() => Array(7).fill(0)),
      step: 0,
      arcano: this.calculateArcano(birthDate),
      seed,
      complementarySeeds,
      playerName,
      birthDate,
      inventory: [],
      worldMap: {
        locations: initialWorld?.locations || [],
        currentLocationId: initialWorld?.locations[0]?.id || 'start',
      },
      npcs: initialWorld?.npcs || [],
      quests: [],
      activeEvents: [],
    };
  }

  private calculateArcano(dateStr: string): string {
    const nums = dateStr.match(/\d/g)?.map(Number) || [];
    let total = nums.reduce((acc, n) => acc + n, 0);
    while (total > 21) {
      total = String(total).split('').map(Number).reduce((acc, n) => acc + n, 0);
    }
    return ARCANOS[total as keyof typeof ARCANOS];
  }

  public update(actionValue: number): number {
    const mean = this.state.cp.reduce((a, b) => a + b, 0) / 7;
    const flow = this.state.cp.map(val => -0.1 * (val - mean));
    
    this.state.cp = this.state.cp.map((val, i) => {
      const newVal = val + flow[i] + actionValue;
      return Math.max(0, Math.min(1, newVal));
    });

    const variance = this.state.cp.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / 7;
    const coherence = 1 - variance;

    const error = 0.5 - coherence;
    this.state.k = this.state.k.map(row => row.map(val => Math.max(0, Math.min(1, val + 0.01 * error))));

    this.state.step++;
    
    // Manage active events duration
    this.state.activeEvents = this.state.activeEvents
      .map(event => ({ ...event, duration: event.duration - 1 }))
      .filter(event => event.duration > 0);

    return coherence;
  }

  public addWorldEvent(event: WorldEvent) {
    if (!this.state.activeEvents.find(e => e.id === event.id)) {
      this.state.activeEvents.push(event);
    }
  }

  public removeWorldEvent(eventId: string) {
    this.state.activeEvents = this.state.activeEvents.filter(e => e.id !== eventId);
  }

  public addToInventory(item: Entity) {
    if (!this.state.inventory.find(i => i.id === item.id)) {
      this.state.inventory.push(item);
    }
  }

  public removeFromInventory(itemId: string) {
    this.state.inventory = this.state.inventory.filter(i => i.id !== itemId);
  }

  public moveTo(locationId: string) {
    if (this.state.worldMap.locations.find(l => l.id === locationId)) {
      this.state.worldMap.currentLocationId = locationId;
    }
  }

  public addQuest(quest: Quest) {
    if (!this.state.quests.find(q => q.id === quest.id)) {
      this.state.quests.push(quest);
    }
  }

  public completeQuest(questId: string) {
    const quest = this.state.quests.find(q => q.id === questId);
    if (quest) {
      quest.status = 'completed';
    }
  }

  public getState(): EngineState {
    return { ...this.state };
  }

  public getCoherence(): number {
    const mean = this.state.cp.reduce((a, b) => a + b, 0) / 7;
    const variance = this.state.cp.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / 7;
    return 1 - variance;
  }

  public getMode(): 'INTEGRACION' | 'RUPTURA' | 'TRANSICION' {
    const coh = this.getCoherence();
    if (coh > 0.6) return 'INTEGRACION';
    if (coh < 0.4) return 'RUPTURA';
    return 'TRANSICION';
  }

  public getStage(): string {
    return STAGES[this.state.step % STAGES.length];
  }

  public getPersonality(): string {
    const mean = this.state.cp.reduce((a, b) => a + b, 0) / 7;
    const idx = Math.floor(mean * 31);
    const keys = Object.keys(PERSONALITY_32);
    const key = keys[idx % keys.length];
    return PERSONALITY_32[key as keyof typeof PERSONALITY_32];
  }
}
