// ==============================
// 03 - ELEMENTOS DO DOM
// ==============================

export const elementos = {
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
  previsaoHoraria: document.getElementById("hourly-list"),
  resumoHorario: document.getElementById("hourly-summary"),
  previsaoSemanal: document.getElementById("forecast-list"),
  temperaturaMaxima: document.getElementById("temp-max"),
  temperaturaMinima: document.getElementById("temp-min"),
  // Índice UV
  indiceUV: document.getElementById("uv-index"),
  nivelUV: document.getElementById("uv-level"),
  medidorUV: document.getElementById("uv-meter"),
  marcadorUV: document.getElementById("uv-marker"),
  descricaoUV: document.getElementById("uv-description"),

  // Trajetória solar
  nascerSol: document.getElementById("sunrise"),
  porSol: document.getElementById("sunset"),
  porSolLabel: document.getElementById("sunset-label"),
  posicaoSol: document.getElementById("solar-position"),
};
