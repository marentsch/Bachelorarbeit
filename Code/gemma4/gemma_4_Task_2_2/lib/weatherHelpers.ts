export function getWeatherDescription(code: number): string {
  const mapping: { [key: number]: string } = {
    0: "Klarer Himmel",
    1: "Überwiegend klar",
    2: "Teilweise bewölkt",
    3: "Bewölkt",
    45: "Neblig",
    48: "Raureifnebel",
    51: "Leichter Nieselregen",
    61: "Leichter Regen",
    63: "Regen",
    65: "Starker Regen",
    71: "Leichter Schneefall",
    73: "Schneefall",
    75: "Starker Schneefall",
    80: "Regenschauer",
    81: "Schwere Regenschauer",
    82: "Heftige Regenschauer",
    95: "Gewitter",
  };
  return mapping[code] || "Unbekannter Zustand";
}