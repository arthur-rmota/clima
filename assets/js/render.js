import { elementos } from "./dom.js";
import { obterCondicaoClimatica, obterDirecaoVento, obterProximoHorario, criarCardHorario, obterDiaSemana, obterNivelUV, converterParaMinutos } from "./utils.js";

// ==============================
// 06 - RENDERIZAÇÃO DO CLIMA ATUAL
// ==============================

export function renderizarClimaAtual(clima) {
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

export function renderizarPrevisaoHoraria(hourly, current) {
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

export function renderizarPrevisaoSemanal(daily, current) {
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

export function renderizarTemperaturasDiarias(daily) {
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
// RENDERIZAÇÃO DO ÍNDICE UV
// ==============================

export function renderizarIndiceUV(hourly, current) {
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

export function renderizarTrajetoriaSolar(daily, current) {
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
