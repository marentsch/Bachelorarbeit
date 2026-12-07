export function getWeatherDescription(weatherCode: number): string {
  const descriptions: { [key: number]: string } = {
    0: 'Klar',
    1: 'Wolkenlos',
    2: 'Wenig bewölkt',
    3: 'Leicht bewölkt',
    45: 'Nebel',
    48: 'Nebel mit Regen',
    51: 'Leichter Regen',
    53: 'Mittlerer Regen',
    55: 'Starker Regen',
    61: 'Leichter Regen',
    63: 'Mittlerer Regen',
    65: 'Starker Regen',
    66: 'Eisregen',
    67: 'Starker Eisregen',
    71: 'Leichter Schnee',
    73: 'Mittlerer Schnee',
    75: 'Starker Schnee',
    77: 'Schneegriesel',
    80: 'Leichte Regenschauer',
    81: 'Mittlere Regenschauer',
    82: 'Starke Regenschauer',
    85: 'Leichte Schneeschauer',
    86: 'Starke Schneeschauer',
    95: 'Gewitter',
    96: 'Gewitter mit leichtem Hagel',
    99: 'Gewitter mit starkem Hagel',
  }

  return descriptions[weatherCode] || 'Unbekannt'
}