// Configurações

const LATITUDE = -10.18;
const LONGITUDE = -48.33;
const TIMEZONE = "America/Araguaina";

const API_URL = "https://api.open-meteo.com/v1/forecast";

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
});

const url = `${API_URL}?${parametros}`;

console.log(url);

async function buscarClima() {
  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const dados = await resposta.json();

    console.log(dados);
  } catch (erro) {
    console.error("Erro ao buscar clima:", erro);
  }
}

buscarClima();
