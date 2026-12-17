import type { Instrument, Component } from '../types/models';
import type { InstrumentDataModuleKey } from '../data/instrumentCatalog';
import {
  ADMIN_SESSION_STORAGE_KEY,
  isAdminAuthenticated,
  setAdminAuthenticated,
} from '../utils/adminSession';
import { safeLocalStorage } from '../utils/safeStorage';

export { ADMIN_SESSION_STORAGE_KEY, isAdminAuthenticated, setAdminAuthenticated };

const STORAGE_KEY = 'lab_guide_instruments_v25';

const LEGACY_KEYS = [
  'qc_lab_instruments_v2',
  'lab_guide_instruments_v3',
  'lab_guide_instruments_v4',
  'lab_guide_instruments_v5',
  'lab_guide_instruments_v6',
  'lab_guide_instruments_v9',
  'lab_guide_instruments_v14',
  'lab_guide_instruments_v18',
  'lab_guide_instruments_v23',
];

function extractInstrumentsFromModule(mod: Record<string, unknown>): Instrument[] {
  const result: Instrument[] = [];
  for (const val of Object.values(mod)) {
    if (Array.isArray(val)) {
      for (const el of val) {
        if (el && typeof el === 'object' && 'id' in el && 'components' in el) {
          result.push(el as Instrument);
        }
      }
    } else if (val && typeof val === 'object' && 'id' in val && 'components' in val) {
      result.push(val as Instrument);
    }
  }
  return result;
}

const MODULE_LOADERS: Record<InstrumentDataModuleKey, () => Promise<Record<string, unknown>>> = {
  genericHplcData: () => import('../data/genericHplcData'),
  genericUhplcData: () => import('../data/genericUhplcData'),
  genericGcData: () => import('../data/genericGcData'),
  genericIcData: () => import('../data/genericIcData'),
  genericIcpData: () => import('../data/genericIcpData'),
  genericUvVisData: () => import('../data/genericUvVisData'),
  genericFtirData: () => import('../data/genericFtirData'),
  genericAasData: () => import('../data/genericAasData'),
  genericRamanData: () => import('../data/genericRamanData'),
  genericDissolutionData: () => import('../data/genericDissolutionData'),
  genericHardnessData: () => import('../data/genericHardnessData'),
  genericViscometerData: () => import('../data/genericViscometerData'),
  genericParticleSizeData: () => import('../data/genericParticleSizeData'),
  genericDisintegrationData: () => import('../data/genericDisintegrationData'),
  genericFriabilityData: () => import('../data/genericFriabilityData'),
  genericDensityRefractometerData: () => import('../data/genericDensityRefractometerData'),
  genericMeltingPointData: () => import('../data/genericMeltingPointData'),
  genericAnalyticalBalanceData: () => import('../data/genericAnalyticalBalanceData'),
  genericSamplePrepData: () => import('../data/genericSamplePrepData'),
  genericReagentPrepData: () => import('../data/genericReagentPrepData'),
  genericTitrationData: () => import('../data/genericTitrationData'),
  genericPhConductivityData: () => import('../data/genericPhConductivityData'),
  genericStabilityData: () => import('../data/genericStabilityData'),
  genericElementalAshingData: () => import('../data/genericElementalAshingData'),
  genericChemicalAuxiliaryData: () => import('../data/genericChemicalAuxiliaryData'),
  genericPhysicalAuxiliaryData: () => import('../data/genericPhysicalAuxiliaryData'),
  genericMedicalDiagnosticData: () => import('../data/genericMedicalDiagnosticData'),
  genericMultiIndustryExtraData: () => import('../data/genericMultiIndustryExtraData'),
  genericMicrobiologyData: () => import('../data/genericMicrobiologyData'),
  genericPetrochemicalData: () => import('../data/genericPetrochemicalData'),
  genericEnvironmentalData: () => import('../data/genericEnvironmentalData'),
  genericFoodData: () => import('../data/genericFoodData'),
  genericMedicalExtraData: () => import('../data/genericMedicalExtraData'),
  genericPharmaMicroExtraData: () => import('../data/genericPharmaMicroExtraData'),
};

export interface IInstrumentRepository {
  getInstrumentCatalog(): Promise<Instrument[]>;
  getInstrumentById(id: string): Promise<Instrument | null>;
  getAllInstruments(): Promise<Instrument[]>;
  getComponentById(instrumentId: string, componentId: string): Promise<Component | null>;
  saveInstrument(instrument: Instrument): Promise<void>;
  deleteInstrument(id: string): Promise<void>;
  saveComponent(instrumentId: string, component: Component): Promise<void>;
  addComponent(instrumentId: string, component: Component): Promise<void>;
  deleteComponent(instrumentId: string, componentId: string): Promise<void>;
  resetToDefaults(): Promise<void>;
  exportData(): string;
  importData(jsonData: string): Promise<boolean>;
  subscribe(listener: () => void): () => void;
}

class LazyInstrumentRepository implements IInstrumentRepository {
  private fullInstruments: Map<string, Instrument> = new Map();
  private customOverrides: Map<string, Instrument> = new Map();
  private loadedModules: Set<InstrumentDataModuleKey> = new Set();
  private modulePromises: Map<InstrumentDataModuleKey, Promise<void>> = new Map();
  private listeners: Set<() => void> = new Set();
  private storageLoaded = false;
  private allLoaded = false;
  private catalogModulePromise: Promise<typeof import('../data/instrumentCatalog')> | null = null;

  private loadCatalogModule() {
    if (!this.catalogModulePromise) {
      this.catalogModulePromise = import('../data/instrumentCatalog');
    }
    return this.catalogModulePromise;
  }

  private ensureStorageLoaded() {
    if (this.storageLoaded) return;
    this.storageLoaded = true;
    try {
      for (const k of LEGACY_KEYS) {
        safeLocalStorage.removeItem(k);
      }
      const saved = safeLocalStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          for (const inst of parsed) {
            if (inst && typeof inst.id === 'string' && Array.isArray(inst.components)) {
              this.customOverrides.set(inst.id, inst);
              this.fullInstruments.set(inst.id, inst);
            }
          }
        }
      }
    } catch (e) {
      console.warn('Failed to load saved instruments from storage, using defaults', e);
    }
  }

  private async ensureModuleLoaded(moduleKey: InstrumentDataModuleKey): Promise<void> {
    if (this.loadedModules.has(moduleKey)) return;
    const inflight = this.modulePromises.get(moduleKey);
    if (inflight) return inflight;

    const loader = MODULE_LOADERS[moduleKey];
    if (!loader) return;

    const p = loader()
      .then((mod) => {
        const extracted = extractInstrumentsFromModule(mod);
        for (const inst of extracted) {
          if (!this.customOverrides.has(inst.id)) {
            this.fullInstruments.set(inst.id, inst);
          } else {
            // Merge latest default rich sections into stale saved overrides if needed
            const saved = this.customOverrides.get(inst.id)!;
            if (Array.isArray(saved.components) && Array.isArray(inst.components)) {
              saved.components = saved.components.map((c: Component) => {
                const defComp = inst.components.find((dc) => dc.id === c.id);
                if (
                  defComp &&
                  (!c.informationSections ||
                    c.informationSections.length < defComp.informationSections.length)
                ) {
                  return { ...defComp, ...c, informationSections: defComp.informationSections };
                }
                return c;
              });
            }
            this.fullInstruments.set(inst.id, saved);
          }
        }
        this.loadedModules.add(moduleKey);
      })
      .finally(() => {
        this.modulePromises.delete(moduleKey);
      });

    this.modulePromises.set(moduleKey, p);
    return p;
  }

  private async ensureAllLoaded(): Promise<void> {
    this.ensureStorageLoaded();
    if (this.allLoaded) return;
    const keys = Object.keys(MODULE_LOADERS) as InstrumentDataModuleKey[];
    await Promise.all(keys.map((k) => this.ensureModuleLoaded(k)));
    this.allLoaded = true;
  }

  private persist() {
    try {
      const list = Array.from(this.customOverrides.values());
      if (list.length > 0) {
        safeLocalStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } else {
        safeLocalStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to persist instruments to storage', e);
    }
    this.notify();
  }

  private notify() {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error('Error in repository listener:', err);
      }
    });
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Ultra-fast lightweight catalog for Lab Floor Plans, Room Cards, and 3D Lab Pins.
   * Never downloads the 2.4+ MB full instrument component files.
   */
  async getInstrumentCatalog(): Promise<Instrument[]> {
    this.ensureStorageLoaded();
    const { INSTRUMENT_CATALOG_STUBS } = await this.loadCatalogModule();
    if (this.customOverrides.size === 0 && this.fullInstruments.size === 0) {
      return INSTRUMENT_CATALOG_STUBS;
    }
    const merged: Instrument[] = [];
    const seen = new Set<string>();
    for (const stub of INSTRUMENT_CATALOG_STUBS) {
      seen.add(stub.id);
      merged.push(this.fullInstruments.get(stub.id) || stub);
    }
    for (const [id, inst] of this.customOverrides.entries()) {
      if (!seen.has(id)) {
        merged.push(inst);
      }
    }
    return merged;
  }

  /**
   * Loads ONLY the single data chunk containing the requested instrument ID on demand.
   */
  async getInstrumentById(id: string): Promise<Instrument | null> {
    this.ensureStorageLoaded();
    const cached = this.fullInstruments.get(id);
    if (cached && cached.components.length > 0) {
      return cached;
    }

    const { INSTRUMENT_MODULE_BY_ID } = await this.loadCatalogModule();
    const moduleKey = INSTRUMENT_MODULE_BY_ID[id];
    if (moduleKey) {
      await this.ensureModuleLoaded(moduleKey);
      const loaded = this.fullInstruments.get(id);
      if (loaded) return loaded;
    }

    // Fallback: check custom override or full load if unknown custom ID
    if (this.customOverrides.has(id)) {
      return this.customOverrides.get(id) || null;
    }

    return null;
  }

  async getAllInstruments(): Promise<Instrument[]> {
    await this.ensureAllLoaded();
    return Array.from(this.fullInstruments.values());
  }

  async getComponentById(
    instrumentId: string,
    componentId: string
  ): Promise<Component | null> {
    const inst = await this.getInstrumentById(instrumentId);
    if (!inst) return null;
    return inst.components.find((c) => c.id === componentId) || null;
  }

  async saveInstrument(instrument: Instrument): Promise<void> {
    this.ensureStorageLoaded();
    const cloned = JSON.parse(JSON.stringify(instrument)) as Instrument;
    this.customOverrides.set(cloned.id, cloned);
    this.fullInstruments.set(cloned.id, cloned);
    this.persist();
  }

  async deleteInstrument(id: string): Promise<void> {
    await this.ensureAllLoaded();
    if (this.fullInstruments.size <= 1) {
      throw new Error('Cannot delete the last remaining instrument.');
    }
    this.customOverrides.delete(id);
    this.fullInstruments.delete(id);
    this.persist();
  }

  async saveComponent(instrumentId: string, component: Component): Promise<void> {
    const existing = await this.getInstrumentById(instrumentId);
    if (!existing) throw new Error(`Instrument ${instrumentId} not found`);

    const inst: Instrument = JSON.parse(JSON.stringify(existing));
    const idx = inst.components.findIndex((c) => c.id === component.id);
    if (idx >= 0) {
      inst.components[idx] = JSON.parse(JSON.stringify(component));
    } else {
      inst.components.push(JSON.parse(JSON.stringify(component)));
    }

    this.customOverrides.set(instrumentId, inst);
    this.fullInstruments.set(instrumentId, inst);
    this.persist();
  }

  async addComponent(instrumentId: string, component: Component): Promise<void> {
    const existing = await this.getInstrumentById(instrumentId);
    if (!existing) throw new Error(`Instrument ${instrumentId} not found`);

    const inst: Instrument = JSON.parse(JSON.stringify(existing));
    let finalId = component.id;
    if (inst.components.some((c) => c.id === finalId)) {
      finalId = `${component.id}_${Date.now()}`;
      component.id = finalId;
    }

    inst.components.push(JSON.parse(JSON.stringify(component)));

    if (!inst.structuralHotspots.some((h) => h.componentId === component.id)) {
      inst.structuralHotspots.push({
        id: `hotspot_${component.id}`,
        x: 0.5,
        y: 0.5,
        componentId: component.id,
        labelEn: component.nameEn,
        labelAr: component.nameAr,
        roleType: component.roleType || 'core',
      });
    }

    this.customOverrides.set(instrumentId, inst);
    this.fullInstruments.set(instrumentId, inst);
    this.persist();
  }

  async deleteComponent(instrumentId: string, componentId: string): Promise<void> {
    const existing = await this.getInstrumentById(instrumentId);
    if (!existing) throw new Error(`Instrument ${instrumentId} not found`);

    const inst: Instrument = JSON.parse(JSON.stringify(existing));
    inst.components = inst.components.filter((c) => c.id !== componentId);
    inst.structuralHotspots = inst.structuralHotspots.filter(
      (h) => h.componentId !== componentId
    );

    this.customOverrides.set(instrumentId, inst);
    this.fullInstruments.set(instrumentId, inst);
    this.persist();
  }

  async resetToDefaults(): Promise<void> {
    this.customOverrides.clear();
    this.fullInstruments.clear();
    this.loadedModules.clear();
    this.allLoaded = false;
    safeLocalStorage.removeItem(STORAGE_KEY);
    this.notify();
  }

  exportData(): string {
    const list = Array.from(this.fullInstruments.values());
    return JSON.stringify(list, null, 2);
  }

  async importData(jsonData: string): Promise<boolean> {
    try {
      if (typeof jsonData !== 'string' || jsonData.length === 0 || jsonData.length > 10 * 1024 * 1024) {
        return false;
      }
      const parsed = JSON.parse(jsonData, (key, value) => {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
          return undefined;
        }
        return value;
      });
      if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 500) {
        return false;
      }

      const validItems: Instrument[] = [];
      for (const item of parsed) {
        if (
          item &&
          typeof item === 'object' &&
          !Array.isArray(item) &&
          typeof item.id === 'string' &&
          item.id.trim().length > 0 &&
          item.id.length <= 120 &&
          Array.isArray(item.components)
        ) {
          validItems.push(item as Instrument);
        }
      }
      if (validItems.length === 0) return false;

      this.customOverrides.clear();
      for (const item of validItems) {
        this.customOverrides.set(item.id, item);
        this.fullInstruments.set(item.id, item);
      }
      this.persist();
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }
}

export const instrumentRepository = new LazyInstrumentRepository();
