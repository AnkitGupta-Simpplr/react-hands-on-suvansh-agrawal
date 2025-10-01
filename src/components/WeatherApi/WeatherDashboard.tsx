import React, { useState } from "react";
import { WeatherCard } from "./WeatherCard";
import { SearchCity } from "./SearchCity";
import { WeatherData, fetchWeatherData } from "./api";

export const WeatherDashboard: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const error = "";
  const handleSearch = async (city: string) => {
    try {
      // TODO: Fetch weather data for the specified city and update state
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      // TODO: Handle error by setting an appropriate error message
    } finally {
    }
  };

  return (
    <div>
      <h1>Weather Dashboard</h1>
      <SearchCity onSearch={handleSearch} />
      {loading && <p className="loading-message">Loading...</p>}
      {error && <p className="error-message">{error}</p>}
      {!error && !loading && weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
};
