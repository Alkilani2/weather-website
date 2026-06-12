import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const apiKey = process.env.REACT_APP_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=de`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Stadt nicht gefunden");
      }

      const data = await response.json();

      setWeather({
        city: data.name,
        temperature: data.main.temp,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>🌤️ Weather App</h1>
      <SearchBar onSearch={fetchWeather} />

      {loading && <p>Lade...</p>}
      {error && <ErrorMessage message={error} />}
      {weather && (
        <WeatherCard
          city={weather.city}
          temperature={weather.temperature}
          description={weather.description}
          icon={weather.icon}
        />
      )}
    </div>
  );
}

export default App;
