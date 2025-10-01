import React from "react";
import { WeatherData } from "./api";
import "./weather.css";
interface Props {
  data: WeatherData;
}

export const WeatherCard: React.FC<Props> = ({ data }) => {
  return (
    <div className="weather-container">
      <h2 className="city-name">{data.city}</h2>
      <p className="temperature">Temperature: {data.temperature}°C</p>
      <p className="condition">Condition: {data.description}</p>
    </div>
  );
};
