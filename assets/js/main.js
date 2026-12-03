import { obterDadosMeteorologicos } from "./api.js";
import { elementos } from "./dom.js";
import { aplicarTemaClimatico } from "./themes.js";
import {
  renderizarClimaAtual,
  renderizarPrevisaoHoraria,
  renderizarPrevisaoSemanal,
  renderizarTemperaturasDiarias,
  renderizarIndiceUV,
  renderizarTrajetoriaSolar,
} from "./render.js";

// Carrega os dados e coordena a interface.
export async function buscarClima() {
  try {
    const dados = await obterDadosMeteorologicos();

    renderizarClimaAtual(dados.current);
    aplicarTemaClimatico(dados.current);
    renderizarPrevisaoHoraria(dados.hourly, dados.current);
    renderizarPrevisaoSemanal(dados.daily, dados.current);
    renderizarTemperaturasDiarias(dados.daily);
    renderizarIndiceUV(dados.hourly, dados.current);
    renderizarTrajetoriaSolar(dados.daily, dados.current);

    elementos.erro.textContent = "";
  } catch (erro) {
    console.error("Erro ao buscar clima:", erro);
    elementos.erro.textContent =
      "Não foi possível carregar os dados meteorológicos.";
  }
}

// Mantém os comandos de teste disponíveis no console do navegador.
window.aplicarTemaClimatico = aplicarTemaClimatico;
window.buscarClima = buscarClima;

// Inicialização. Módulos são executados após a leitura do HTML.
buscarClima();
