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
    isDay === 0 && condicao.iconeNoite ? condicao.iconeNoite : condicao.icone;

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

function obterProximoHorario(horarios, horarioAtual) {
  return horarios.findIndex((horario) => horario > horarioAtual);
}

function criarCardHorario(horario, temperatura, codigo, precipitacao, isDay) {
  const condicao = obterCondicaoClimatica(codigo, isDay);

  let classeClima = "";

  if (codigo >= 51) {
    classeClima = "rainy";
  } else if (codigo === 3 || codigo === 45 || codigo === 48) {
    classeClima = "cloudy";
  } else if (isDay === 0) {
    classeClima = "night";
  }

  const chanceChuva = precipitacao > 0 ? `${precipitacao}%` : "";

  return `
    <div class="hourly-item d-flex flex-column
                align-items-center flex-shrink-0">

      <span class="hourly-time">
        ${horario}
      </span>

      <i class="bi ${condicao.icone}
         hourly-icon ${classeClima}"
         aria-hidden="true"></i>

      <span class="hourly-rain">
        ${chanceChuva}
      </span>

      <span class="hourly-temp">
        ${Math.round(temperatura)}°
      </span>

    </div>
  `;
}

function obterDiaSemana(data) {
  const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  const dia = new Date(`${data}T12:00:00Z`);

  return dias[dia.getUTCDay()];
}

// Converte um horário em minutos

function converterParaMinutos(dataHora) {
  const horario = dataHora.split("T")[1];

  const [horas, minutos] = horario.split(":").map(Number);

  return horas * 60 + minutos;
}

// Classifica o índice ultravioleta

function obterNivelUV(indice) {
  if (indice < 3) {
    return {
      nivel: "Baixo",
      descricao: "Baixo risco de exposição solar.",
    };
  }

  if (indice < 6) {
    return {
      nivel: "Moderado",
      descricao: "Use proteção solar.",
    };
  }

  if (indice < 8) {
    return {
      nivel: "Alto",
      descricao: "Use protetor solar e procure sombra.",
    };
  }

  if (indice < 11) {
    return {
      nivel: "Muito alto",
      descricao: "Evite exposição solar prolongada.",
    };
  }

  return {
    nivel: "Extremo",
    descricao: "Evite exposição direta ao sol.",
  };
}

// ==============================
// 06 - RENDERIZAÇÃO DO CLIMA ATUAL
// ==============================

function renderizarClimaAtual(clima) {
  // Temperatura

  elementos.temperatura.textContent = `${Math.round(clima.temperature_2m)}°`;

  // Sensação térmica

  elementos.sensacao.textContent = `${Math.round(clima.apparent_temperature)}°`;

  // Umidade

  elementos.umidade.textContent = `${clima.relative_humidity_2m}%`;

  elementos.umidadeBarra.style.width = `${clima.relative_humidity_2m}%`;

  elementos.umidadeMedidor.setAttribute(
    "aria-valuenow",
    clima.relative_humidity_2m,
  );

  // Condição meteorológica

  const condicao = obterCondicaoClimatica(clima.weather_code, clima.is_day);

  elementos.descricao.textContent = condicao.descricao;

  const icone = elementos.icone.querySelector("i");

  icone.className = `bi ${condicao.icone}`;

  // Velocidade do vento

  elementos.vento.textContent = Math.round(clima.wind_speed_10m);

  // Direção do vento

  const graus = clima.wind_direction_10m;

  const direcao = obterDirecaoVento(graus);

  elementos.ventoDirecao.textContent = direcao;

  elementos.ventoGraus.textContent = `${graus}°`;

  elementos.ventoSeta.setAttribute("transform", `rotate(${graus} 100 100)`);

  elementos.ventoTitulo.textContent = `Vento vindo de ${direcao}`;

  // Horário dos dados

  const horario = clima.time.split("T")[1];

  elementos.ultimaAtualizacao.textContent = `Dados das ${horario} · Horário local`;
}

// ==============================
// RENDERIZAÇÃO DA PREVISÃO HORÁRIA
// ==============================

function renderizarPrevisaoHoraria(hourly, current) {
  const indiceInicial = obterProximoHorario(hourly.time, current.time);

  // Card com os dados atuais

  let html = criarCardHorario(
    "Agora",
    current.temperature_2m,
    current.weather_code,
    0,
    current.is_day,
  );

  // Próximas 24 horas

  if (indiceInicial !== -1) {
    const limite = Math.min(indiceInicial + 24, hourly.time.length);

    for (let i = indiceInicial; i < limite; i++) {
      const horario = hourly.time[i].split("T")[1].slice(0, 2) + "h";

      html += criarCardHorario(
        horario,
        hourly.temperature_2m[i],
        hourly.weather_code[i],
        hourly.precipitation_probability[i],
        hourly.is_day[i],
      );
    }
  }

  // Atualiza o HTML

  elementos.previsaoHoraria.innerHTML = html;

  elementos.resumoHorario.textContent =
    indiceInicial === -1
      ? "Previsão horária indisponível."
      : "Agora e previsão para as próximas 24 horas.";
}

// ==============================
// RENDERIZAÇÃO DA PREVISÃO SEMANAL
// ==============================

function renderizarPrevisaoSemanal(daily, current) {
  // Limites da escala de temperatura

  const temperaturaAtual = current.temperature_2m;

  const menorTemperatura = Math.min(
    ...daily.temperature_2m_min.filter(Number.isFinite),
    temperaturaAtual,
  );

  const maiorTemperatura = Math.max(
    ...daily.temperature_2m_max.filter(Number.isFinite),
    temperaturaAtual,
  );

  const amplitude = maiorTemperatura - menorTemperatura || 1;

  let html = "";

  // Percorre os dias da previsão

  for (let i = 0; i < daily.time.length; i++) {
    const data = daily.time[i];

    const minima = daily.temperature_2m_min[i];
    const maxima = daily.temperature_2m_max[i];

    const codigo = daily.weather_code[i];

    const precipitacao = daily.precipitation_probability_max[i];

    const condicao = obterCondicaoClimatica(codigo);

    const dia = i === 0 ? "Hoje" : obterDiaSemana(data);

    // Calcula a posição e largura da barra

    const esquerda = ((minima - menorTemperatura) / amplitude) * 100;

    const largura = ((maxima - minima) / amplitude) * 100;

    // Cor do ícone

    let classeClima = "sunny";

    if (codigo >= 51) {
      classeClima = "rainy";
    } else if ([3, 45, 48].includes(codigo)) {
      classeClima = "cloudy";
    }

    // Probabilidade de precipitação

    const chanceChuva =
      precipitacao > 0
        ? `<span class="forecast-rain">${precipitacao}%</span>`
        : "";

    // Indicador da temperatura atual

    let indicador = "";

    if (i === 0) {
      const posicaoAtual =
        ((temperaturaAtual - menorTemperatura) / amplitude) * 100;

      indicador = `
        <span
          class="current-temp-dot"
          style="left: ${posicaoAtual}%"
          title="Temperatura atual"
        ></span>
      `;
    }

    // Gera a linha da previsão

    html += `
      <div class="forecast-row">

        <span class="forecast-day">
          ${dia}
        </span>

        <div class="forecast-condition">

          <i class="bi ${condicao.icone}
             forecast-icon ${classeClima}"
             aria-hidden="true"></i>

          ${chanceChuva}

        </div>

        <span class="forecast-min">
          ${Number.isFinite(minima) ? Math.round(minima) : "--"}°
        </span>

        <div class="range-track">

          ${
            Number.isFinite(minima) && Number.isFinite(maxima)
              ? `<div
                  class="range-fill"
                  style="left: ${esquerda}%;
                         width: ${largura}%"
                ></div>`
              : ""
          }

          ${indicador}

        </div>

        <span class="forecast-max">
          ${Number.isFinite(maxima) ? Math.round(maxima) : "--"}°
        </span>

      </div>
    `;
  }

  elementos.previsaoSemanal.innerHTML = html;
}

function renderizarTemperaturasDiarias(daily) {
  const maxima = daily.temperature_2m_max[0];
  const minima = daily.temperature_2m_min[0];

  elementos.temperaturaMaxima.textContent = Number.isFinite(maxima)
    ? `${Math.round(maxima)}°`
    : "--°";

  elementos.temperaturaMinima.textContent = Number.isFinite(minima)
    ? `${Math.round(minima)}°`
    : "--°";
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

    // Clima atual
    renderizarClimaAtual(dados.current);

    // Previsão por hora
    renderizarPrevisaoHoraria(dados.hourly, dados.current);

    // Previsão semanal
    renderizarPrevisaoSemanal(dados.daily, dados.current);

    // Temperaturas máxima e mínima
    renderizarTemperaturasDiarias(dados.daily);

    // Índice UV
    renderizarIndiceUV(dados.hourly, dados.current);

    // Trajetória solar
    renderizarTrajetoriaSolar(dados.daily, dados.current);

    elementos.erro.textContent = "";
  } catch (erro) {
    console.error("Erro ao buscar clima:", erro);

    elementos.erro.textContent =
      "Não foi possível carregar os dados meteorológicos.";
  }
}

// ==============================
// RENDERIZAÇÃO DO ÍNDICE UV
// ==============================

function renderizarIndiceUV(hourly, current) {
  const indice = obterProximoHorario(hourly.time, current.time);

  const valorUV = hourly.uv_index[indice];

  // Verifica se o dado está disponível

  if (!Number.isFinite(valorUV)) {
    elementos.indiceUV.textContent = "--";
    elementos.nivelUV.textContent = "Indisponível";
    elementos.descricaoUV.textContent = "Dados de radiação UV indisponíveis.";

    elementos.medidorUV.hidden = true;

    return;
  }

  const uv = Math.max(0, Math.round(valorUV));

  const classificacao = obterNivelUV(uv);

  // Atualiza os textos

  elementos.indiceUV.textContent = uv;

  elementos.nivelUV.textContent = classificacao.nivel;

  elementos.descricaoUV.textContent = classificacao.descricao;

  // Calcula a posição do marcador

  const posicao = Math.min(uv / 11, 1) * 100;

  elementos.marcadorUV.style.left = `${posicao}%`;

  // Acessibilidade

  elementos.medidorUV.hidden = false;

  elementos.medidorUV.setAttribute("aria-valuenow", Math.min(uv, 11));

  elementos.medidorUV.setAttribute(
    "aria-valuetext",
    `${uv} - ${classificacao.nivel}`,
  );
}

// ==============================
// RENDERIZAÇÃO DA TRAJETÓRIA SOLAR
// ==============================

function renderizarTrajetoriaSolar(daily, current) {
  const nascer = daily.sunrise[0];
  const por = daily.sunset[0];

  // Verifica a disponibilidade dos dados

  if (!nascer || !por) {
    elementos.nascerSol.textContent = "--:--";
    elementos.porSol.textContent = "--:--";
    elementos.porSolLabel.textContent = "--:--";

    elementos.posicaoSol.style.display = "none";

    return;
  }

  // Atualiza os horários

  elementos.nascerSol.textContent = nascer.split("T")[1];

  elementos.porSol.textContent = por.split("T")[1];

  elementos.porSolLabel.textContent = por.split("T")[1];

  // Converte os horários em minutos

  const inicio = converterParaMinutos(nascer);

  const fim = converterParaMinutos(por);

  const agora = converterParaMinutos(current.time);

  // Oculta o sol durante a noite

  if (agora < inicio || agora > fim || fim <= inicio) {
    elementos.posicaoSol.style.display = "none";
    return;
  }

  elementos.posicaoSol.style.display = "";

  // Calcula o progresso do período diurno

  const progresso = (agora - inicio) / (fim - inicio);

  // Calcula a posição na curva Bézier

  const x = 10 + 220 * progresso;

  const y = 95 - 320 * progresso * (1 - progresso);

  // Atualiza a posição do sol no SVG

  elementos.posicaoSol.setAttribute("transform", `translate(${x} ${y})`);
}

// ==============================
// 08 - INICIALIZAÇÃO
// ==============================

buscarClima();
