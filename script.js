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

    // Atualiza a interface
    renderizarClimaAtual(dados.current);
  } catch (erro) {
    console.error("Erro ao buscar clima:", erro);

    elementos.erro.textContent =
      "Não foi possível carregar os dados meteorológicos.";
  }
}

buscarClima();

// RENDERIZAÇÃO DO CLIMA ATUAL

function renderizarClimaAtual(clima) {
  elementos.temperatura.textContent = `${Math.round(clima.temperature_2m)}°`;

  elementos.sensacao.textContent = `${Math.round(clima.apparent_temperature)}°`;

  elementos.umidade.textContent = `${clima.relative_humidity_2m}%`;

  elementos.vento.textContent = Math.round(clima.wind_speed_10m);
  
  elementos.umidadeBarra.style.width = `${clima.relative_humidity_2m}%`;

  elementos.umidadeMedidor.setAttribute(
    "aria-valuenow",
    clima.relative_humidity_2m,
  );
}

buscarClima();

// ELEMENTOS DO DOM

const elementos = {
  temperatura: document.getElementById("temperature"),
  descricao: document.getElementById("description"),
  icone: document.getElementById("weather-icon"),
  sensacao: document.getElementById("feels-like"),
  umidade: document.getElementById("humidity"),
  umidadeBarra: document.getElementById("humidity-fill"),
  umidadeMedidor: document.getElementById("humidity-meter"),
  vento: document.getElementById("wind-speed"),
  ventoDirecao: document.getElementById("wind-direction"),
  ventoGraus: document.getElementById("wind-degrees"),
  ventoSeta: document.getElementById("wind-arrow"),
  ventoTitulo: document.getElementById("compass-title"),
  ultimaAtualizacao: document.getElementById("last-update"),
  erro: document.getElementById("error-message"),
};
