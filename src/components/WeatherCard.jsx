import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <section className="weather-card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h1>{Math.round(weather.main.temp)} °C</h1>

      <p>{weather.weather[0].description}</p>

      <div className="weather-details">
        <p>💧 Humidity: {weather.main.humidity}%</p>

        <p>🌡️ Feels like: {weather.main.feels_like} °C</p>

        <p>💨 Wind speed: {weather.wind.speed} m/s</p>

        <p>📊 Pressure: {weather.main.pressure} hPa</p>

        <p>👁️ Visibility: {weather.visibility / 1000} km</p>

        <p>❄️ Minimum: {weather.main.temp_min} °C</p>

        <p>☀️ Maximum: {weather.main.temp_max} °C</p>

        <p>☁️ Cloud coverage: {weather.clouds.all}%</p>
      </div>
    </section>
  );
}