export const fetchCoordinates = async (cityName: string) => {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching coordinates:", error);
    throw error;
  }
};