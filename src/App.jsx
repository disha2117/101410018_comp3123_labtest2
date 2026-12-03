import React, { useState, useEffect } from "react";
import { firstValueFrom } from "rxjs";
import { getWeatherObservable } from "./services/weatherService";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(cityName) {
    if (!cityName.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await firstValueFrom(
        getWeatherObservable(cityName.trim())
      );

      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError("Unable to fetch weather data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather("Toronto");
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    fetchWeather(city);
  }

  return (
    <main className="weather-app">
      <h1>Weather App</h1>

      <p>Check the current weather in any city.</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </main>
  );
}