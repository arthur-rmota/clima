# ClimaPalmas

Dashboard meteorológico para Palmas, TO, com HTML, CSS, Bootstrap e JavaScript Vanilla. Dados da Open-Meteo.

## Execução local

Abra a pasta no VS Code e inicie o Live Server a partir de `index.html`. Não abra pelo protocolo `file://`, pois o projeto usa módulos ES.

## Estrutura

- `index.html`: página principal.
- `assets/css/style.css`: layout e componentes.
- `assets/css/themes.css`: temas meteorológicos.
- `assets/js/config.js`: coordenadas, fuso horário e endereço da API.
- `assets/js/api.js`: parâmetros e requisição à Open-Meteo.
- `assets/js/dom.js`: referências ao HTML.
- `assets/js/utils.js`: funções auxiliares e códigos meteorológicos.
- `assets/js/render.js`: renderização dos indicadores e previsões.
- `assets/js/themes.js`: seleção e aplicação de temas.
- `assets/js/main.js`: inicialização e coordenação da interface.

## Teste de temas no console

```js
aplicarTemaClimatico({ weather_code: 95, is_day: 1 });
buscarClima(); // restaura o tema correspondente à previsão atual
```

Para publicar no GitHub Pages, mantenha `index.html` na raiz da pasta publicada. Os caminhos dos arquivos são relativos.

Fonte: [Open-Meteo](https://open-meteo.com/).
