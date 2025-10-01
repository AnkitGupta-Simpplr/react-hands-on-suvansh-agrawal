export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
}

const apiKey = "8ff28091abd8294dd9c4a657a4cbcea9";

export const fetchWeatherData = async (city: string): Promise<WeatherData> => {
  const api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  try {
    // call api here

    return {
      city: "Delhi",
      temperature: 23,
      description: "humid",
    };
  } catch (error) {
    // TODO: Implement proper error handling
    throw new Error("Failed to fetch weather data");
  }
};
