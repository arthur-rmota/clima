
// ==============================
// 01 - CONFIGURAÇÕES
// ==============================

const LATITUDE = -10.18;
const LONGITUDE = -48.33;
const TIMEZONE = "America/Araguaina";

const API_URL = "https://api.open-meteo.com/v1/forecast";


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
});

const url = `${API_URL}?${parametros}`;


// ==============================
// 03 - ELEMENTOS DO DOM
// ==============================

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


// ==============================
// 04 - CONDIÇÕES METEOROLÓGICAS
// ==============================

const condicoesClimaticas = {
  0: {
    descricao: "Céu limpo",
    icone: "bi-sun-fill",
    iconeNoite: "bi-moon-stars-fill",
  },

  1: {
    descricao: "Predominantemente limpo",
    icone: "bi-sun-fill",
    iconeNoite: "bi-moon-stars-fill",
  },

  2: {
    descricao: "Parcialmente nublado",
    icone: "bi-cloud-sun-fill",
    iconeNoite: "bi-cloud-moon-fill",
  },

  3: {
    descricao: "Nublado",
    icone: "bi-cloud-fill",
  },

  45: {
    descricao: "Neblina",
    icone: "bi-cloud-fog-fill",
  },

  48: {
    descricao: "Neblina com geada",
    icone: "bi-cloud-fog-fill",
  },

  51: {
    descricao: "Garoa leve",
    icone: "bi-cloud-drizzle-fill",
  },

  53: {
    descricao: "Garoa moderada",
    icone: "bi-cloud-drizzle-fill",
  },

  55: {
    descricao: "Garoa intensa",
    icone: "bi-cloud-drizzle-fill",
  },

  61: {
    descricao: "Chuva leve",
    icone: "bi-cloud-rain-fill",
  },

  63: {
    descricao: "Chuva moderada",
    icone: "bi-cloud-rain-fill",
  },

  65: {
    descricao: "Chuva intensa",
    icone: "bi-cloud-rain-heavy-fill",
  },

  80: {
    descricao: "Pancadas de chuva leves",
    icone: "bi-cloud-rain-fill",
  },

  81: {
    descricao: "Pancadas de chuva moderadas",
    icone: "bi-cloud-rain-fill",
  },

  82: {
    descricao: "Pancadas de chuva intensas",
    icone: "bi-cloud-rain-heavy-fill",
  },

  95: {
    descricao: "Tempestade",
    icone: "bi-cloud-lightning-rain-fill",
  },

  96: {
    descricao: "Tempestade com granizo",
    icone: "bi-cloud-lightning-rain-fill",
  },

  97: {
    descricao: "Tempestade intensa",
    icone: "bi-cloud-lightning-rain-fill",
  },

  99: {
    descricao: "Tempestade com granizo intenso",
    icone: "bi-cloud-lightning-rain-fill",
  },
};


// ==============================
// 05 - FUNÇÕES AUXILIARES
// ==============================

// Retorna a descrição e o ícone do clima

function obterCondicaoClimatica(codigo, isDay = 1) {
  const condicao = condicoesClimaticas[codigo] ?? {
    descricao: "Condição desconhecida",
    icone: "bi-cloud",
  };

  const icone =
    isDay === 0 && condicao.iconeNoite
      ? condicao.iconeNoite
      : condicao.icone;

  return {
    descricao: condicao.descricao,
    icone: icone,
  };
}


// Converte graus em direção do vento

function obterDirecaoVento(graus) {
  const direcoes = [
    "Norte",
    "Nordeste",
    "Leste",
    "Sudeste",
    "Sul",
    "Sudoeste",
    "Oeste",
    "Noroeste",
  ];

  const indice = Math.round(graus / 45) % 8;

  return direcoes[indice];
}


// ==============================
// 06 - RENDERIZAÇÃO DO CLIMA ATUAL
// ==============================

function renderizarClimaAtual(clima) {

  // Temperatura

  elementos.temperatura.textContent =
    `${Math.round(clima.temperature_2m)}°`;


  // Sensação térmica

  elementos.sensacao.textContent =
    `${Math.round(clima.apparent_temperature)}°`;


  // Umidade

  elementos.umidade.textContent =
    `${clima.relative_humidity_2m}%`;

  elementos.umidadeBarra.style.width =
    `${clima.relative_humidity_2m}%`;

  elementos.umidadeMedidor.setAttribute(
    "aria-valuenow",
    clima.relative_humidity_2m
  );


  // Condição meteorológica

  const condicao = obterCondicaoClimatica(
    clima.weather_code,
    clima.is_day
  );

  elementos.descricao.textContent =
    condicao.descricao;

  const icone = elementos.icone.querySelector("i");

  icone.className = `bi ${condicao.icone}`;


  // Velocidade do vento

  elementos.vento.textContent =
    Math.round(clima.wind_speed_10m);


  // Direção do vento

  const graus = clima.wind_direction_10m;

  const direcao = obterDirecaoVento(graus);

  elementos.ventoDirecao.textContent = direcao;

  elementos.ventoGraus.textContent = `${graus}°`;

  elementos.ventoSeta.setAttribute(
    "transform",
    `rotate(${graus} 100 100)`
  );

  elementos.ventoTitulo.textContent =
    `Vento vindo de ${direcao}`;


  // Horário dos dados

  const horario = clima.time.split("T")[1];

  elementos.ultimaAtualizacao.textContent =
    `Dados das ${horario} · Horário local`;
}


// ==============================
// 07 - REQUISIÇÃO À API
// ==============================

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

    elementos.erro.textContent = "";

  } catch (erro) {

    console.error("Erro ao buscar clima:", erro);

    elementos.erro.textContent =
      "Não foi possível carregar os dados meteorológicos.";
  }
}


// ==============================
// 08 - INICIALIZAÇÃO
// ==============================

buscarClima();
