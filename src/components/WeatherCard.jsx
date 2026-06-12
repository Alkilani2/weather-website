import React from "react";

function WeatherCard({ city, temperature, description, icon }) {
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{city}</h2>
      <img src={iconUrl} alt={description} />
      <p className="temperature">{Math.round(temperature)}°C</p>
      <p className="description">{description}</p>
    </div>
  );
}

export default WeatherCard;
