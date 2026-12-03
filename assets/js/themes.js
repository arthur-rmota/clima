// Identifica o tema climático

export function obterTemaClimatico(codigo, isDay) {
  if ([95, 96, 99].includes(codigo)) {
    return "theme-storm";
  }

  if (codigo >= 51) {
    return "theme-rainy";
  }

  if (isDay === 0) {
    return "theme-night";
  }

  if ([3, 45, 48].includes(codigo)) {
    return "theme-cloudy";
  }

  if (codigo === 2) {
    return "theme-partly-cloudy";
  }

  return "theme-sunny";
}

// Aplica o tema climático à página

export function aplicarTemaClimatico(clima) {
  const tema = obterTemaClimatico(clima.weather_code, clima.is_day);

  const temas = [
    "theme-sunny",
    "theme-partly-cloudy",
    "theme-cloudy",
    "theme-rainy",
    "theme-storm",
    "theme-night",
  ];

  document.body.classList.remove(...temas);

  document.body.classList.add(tema);
}
