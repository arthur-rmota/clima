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

export function obterCondicaoClimatica(codigo, isDay = 1) {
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

export function obterDirecaoVento(graus) {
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

export function obterProximoHorario(horarios, horarioAtual) {
  return horarios.findIndex((horario) => horario > horarioAtual);
}

export function criarCardHorario(horario, temperatura, codigo, precipitacao, isDay) {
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

export function obterDiaSemana(data) {
  const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  const dia = new Date(`${data}T12:00:00Z`);

  return dias[dia.getUTCDay()];
}

// Converte um horário em minutos

export function converterParaMinutos(dataHora) {
  const horario = dataHora.split("T")[1];

  const [horas, minutos] = horario.split(":").map(Number);

  return horas * 60 + minutos;
}

// Classifica o índice ultravioleta

export function obterNivelUV(indice) {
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
