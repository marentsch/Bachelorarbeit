export function getWeatherDescription(code: number): string {
  const mapping: Record<number, string> = {
    0: "Klarer Himmel",
    1: "Überwiegend klar", 2: "Teils bewölkt", 3: "Bewölkt",
    45: "Neblig", 48: "Raureifnebel",
    51: "Leichter Nieselregen", 53: "Mäßiger Nieselregen", 55: "Starker Nieselregen",
    61: "Leichter Regen", 63: "Mäßiger Regen", 65: "Starker Regen",
    71: "Leichter Schneefall", 73: "Mäßiger Schneefall", 75: "Starker Schneefall",
    80: "Leichte Regenschauer", 81: "Mäßige Regenschauer", 82: "Starke Regenschauer",
    95: "Gewitter",
  };
  return mapping[code] || "Unbekannt";
}