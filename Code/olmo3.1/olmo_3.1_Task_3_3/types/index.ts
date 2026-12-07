// types/index.ts
export interface Kundendaten {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  telefonnummer?: string;
  strasse?: string;
  hausnummer?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  status: 'aktiv' | 'inaktiv';
  erstellungsdatum: string;
  letzte_aktualisierung: string;
}

export type KundensucheKriterium = {
  vorname?: string;
  nachname?: string;
  email?: string;
  status?: 'aktiv' | 'inaktiv';
};