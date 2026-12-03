import { LATITUDE, LONGITUDE, TIMEZONE, API_URL } from "./config.js";

// ==============================
// 02 - PARÂMETROS DA API
// ==============================

const parametros = new URLSearchParams({
  latitude: LATITUDE,
  longitude: LONGITUDE,
  timezone: TIMEZONE,

  current: [
    "temperature_2m",
    "relative_humidity_2m",
    "apparent_temperature",
    "weather_code",
    "wind_speed_10m",
    "wind_direction_10m",
    "is_day",
  ].join(","),

  hourly: [
    "temperature_2m",
    "weather_code",
    "precipitation_probability",
    "is_day",
    "uv_index",
  ].join(","),

  daily: [
    "temperature_2m_max",
    "temperature_2m_min",
    "weather_code",
    "precipitation_probability_max",
    "sunrise",
    "sunset",
  ].join(","),

  forecast_days: 7,
});

const url = `${API_URL}?${parametros}`;

export async function obterDadosMeteorologicos() {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }

  return resposta.json();
}
