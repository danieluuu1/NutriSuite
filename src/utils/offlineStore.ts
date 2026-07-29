import Dexie, { type Table } from 'dexie';
import type { Supplement, FoodItem, BarcodeProduct, ClinicalPatient } from '../types';

export class NutriSuiteDatabase extends Dexie {
  supplements!: Table<Supplement>;
  customFoods!: Table<FoodItem>;
  barcodes!: Table<BarcodeProduct>;
  patients!: Table<ClinicalPatient>;

  constructor() {
    super('NutriSuiteDB');
    this.version(1).stores({
      supplements: 'id, name, brand, category, channel',
      customFoods: 'id, name, tableSource, category',
      barcodes: 'barcode, name, novaGroup',
      patients: 'id, name, clinicalCondition, screeningRiskLevel'
    });
  }
}

export const db = new NutriSuiteDatabase();

export async function initOfflineStorage() {
  try {
    const count = await db.supplements.count();
    if (count === 0) {
      console.log('Inicializando datos locales para funcionamiento offline...');
    }
  } catch (err) {
    console.error('Error al inicializar IndexedDB:', err);
  }
}
