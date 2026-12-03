import axios from "axios";
import { defer } from "rxjs";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL =
  "https://api.openweathermap.org/data/2.5/weather";

export async function getWeather(city) {
  const response = await axios.get(BASE_URL, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric"
    }
  });

  return response.data;
}

export function getWeatherObservable(city) {
  return defer(() => getWeather(city));
}