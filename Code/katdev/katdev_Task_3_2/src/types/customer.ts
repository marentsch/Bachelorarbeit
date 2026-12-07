export interface Customer {
  id: number;
  vorname: string;
  nachname: string;
  email: string;
  telefon?: string;
  strasse?: string;
  hausnummer?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  kundenstatus: 'Aktiv' | 'Inaktiv';
  erstellungsdatum: string;
  letzte_aktualisierung: string;
}

export interface CustomerFormData {
  vorname: string;
  nachname: string;
  email: string;
  telefon?: string;
  strasse?: string;
  hausnummer?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  kundenstatus: 'Aktiv' | 'Inaktiv';
}