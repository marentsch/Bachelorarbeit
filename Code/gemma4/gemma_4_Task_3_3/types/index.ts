export interface Kunde {
  id?: number;
  vorname: string;
  nachname: string;
  email: string;
  telefon?: string;
  strasse?: string;
  plz?: string;
  stadt?: string;
  unternehmen?: string;
  status: 'Aktiv' | 'Inaktiv';
  erstellt_am?: string;
  aktualisiert_am?: string;
}