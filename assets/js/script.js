const aboutDiv = document.getElementById("about-container");
const filterDiv = document.getElementById("filter-container");
const searchDiv = document.getElementById("search-container");
const resultDiv = document.getElementById("result-container");
const data =
{
  "cascavel": {
    "1": {
      "nome": "Ecoponto Manaus",
      "endereco": "Rua Manaus, 1524 - Country, Cascavel",
      "funcionamento": "De segunda a sexta, das 08h às 12h e das 13h30 às 17h30",
      "maps": "https://maps.app.goo.gl/Cev765xHmqsC6MZTA"
    }
  },
  "curitiba": {
    "1": {
      "nome": "Rua da Cidadania Tatuquara",
      "endereco": "Rua Olivardo Konoroski Bueno, 700 - Tatuquara, Curitiba",
      "funcionamento": "De segunda a sexta, das 08h às 17h",
      "maps": "https://maps.app.goo.gl/LUKYEzd2jAQLtUem7"
    },
    "2": {
      "nome": "Ecoponto Caiuá",
      "endereco": "Avenida Juscelino Kubitschek de Oliveira, 6800 - CIC, Curitiba",
      "funcionamento": "De segunda a sábado, das 08h às 12h e das 13h às 17h",
      "maps": "https://maps.app.goo.gl/QDHse9RNfDUAyWzf7"
    },
    "3": {
      "nome": "Ecoponto Cajuru",
      "endereco": "Rua Neusa Vieira Bet, 255 - Cajuru, Curitiba",
      "funcionamento": "De segunda a sábado, das 08h às 12h e das 13h às 17h",
      "maps": "https://maps.app.goo.gl/2aTiLwonkDVa2N148"
    }
  },
  "foz-do-iguacu": {
    "1": {
      "nome": "Lixotec",
      "endereco": "Avenida Bonito-Lindo, 720 - Portal da Foz, Foz do Iguaçu",
      "funcionamento": "De segunda a sábado, das 8h às 16h",
      "maps": "https://maps.app.goo.gl/2hat4PjwNUTkKNye6"
    }
  },
  "londrina": {
    "1": {
      "nome": "E-LETRO",
      "endereco": "Rua Ermelindo Leão, 385 - Vila Casoni, Londrina",
      "funcionamento": "De segunda a sexta, das 08h30 às 12h e das 13h30 às 18h",
      "maps": "https://maps.app.goo.gl/UsmNi5iVLgbqUU5s8"
    },
    "2": {
      "nome": "PUCPR Londrina - Drive-thru de coleta",
      "endereco": "Avenida Jockei Club, 485 - Hipica, Londrina",
      "funcionamento": "Somente durante eventos de drive-thru das 9h às 17h.",
      "maps": "https://maps.app.goo.gl/e2HfuSELgGrLtoJh8"
    }
  },
  "pinhais": {
    "1": {
      "nome": "Ecoponto Jerivá",
      "endereco": "Rua Floral, 2257 - Alto Tarumã, Pinhais",
      "funcionamento": "De segunda a sexta, das 08h às 16h45 / Aos sábados, das 09h às 15h45",
      "maps": "https://maps.app.goo.gl/StTE5N6FdeAoTPiG8"
    },
    "2": {
      "nome": "Ecoponto Central",
      "endereco": "Rua Quênia, 123 - Centro, Pinhais",
      "funcionamento": "De segunda a sexta, das 08h às 11h45 e das 13h às 16h45 / Aos sábados, das 09h às 11h45 e das 13h às 15h45",
      "maps": "https://maps.app.goo.gl/3ZX3Wi3dXyKoKRF67"
    }
  },
  "piraquara": {
    "1": {
      "nome": "Secretaria Municipal de Meio Ambiente",
      "endereco": "Rua Barão do Cerro Azul, 361 - Centro, Piraquara",
      "funcionamento": "De segunda a sexta, das 08h às 12h e das 13h às 17h",
      "maps": "https://maps.app.goo.gl/VqdZerXJoLwvM5DR6"
    },
    "2": {
      "nome": "Regional do Guarituba",
      "endereco": "Avenida Betonex, 314-346 - Holandez, Piraquara",
      "funcionamento": "De segunda a sexta, das 08h às 12h e das 13h às 17h",
      "maps": "https://maps.app.goo.gl/VAksMyqQKv6zN7126"
    }
  },
  "sao-jose-dos-pinhais": {
    "1": {
      "nome": "Sete Ambiental",
      "endereco": "Rua Sebastiana Santana Fraga, 512 - Guatupê, São José dos Pinhais",
      "funcionamento": "De segunda a sexta, das 08h às 12h e das 13h às 17h30 / Aos sábados, das 09h às 13h",
      "maps": "https://maps.app.goo.gl/KuBReaZFKu5AjDg38"
    }
  }
}

function updateResult() {
  let numOfResults = 0;
  const cities = [];

  resultDiv.innerHTML = '';

  for (const checkbox of document.getElementsByClassName("checkbox-city")) {
    if (checkbox.checked) {
      cities.push(checkbox.value);
    }
  }

  for (const city of cities) {
    const locations = data[city];

    for (const key of Object.keys(locations)) {
      addTemplate(locations[key]);
      numOfResults++;
    }
  }

  document.getElementById("num-of-results").innerText = numOfResults + " resultados";

  closeFilter();
}

function showAbout() {
  const display = window.getComputedStyle(aboutDiv)["display"];

  if (display === "none") {
    aboutDiv.style.display = "block";
  } else {
    closeAbout();
  }
}

function closeAbout() {
  aboutDiv.style.display = "none";
}

function showFilter() {
  const display = window.getComputedStyle(filterDiv)["display"];

  if (display === "none") {
    filterDiv.style.display = "block";
  } else {
    closeFilter();
  }
}

function closeFilter() {
  for (const element of document.getElementsByClassName("filter-options")) {
    element.style.display = "none";
  }

  for (const element of document.getElementsByClassName("arrow-icon")) {
    element.innerText = "keyboard_arrow_down";
  }

  filterDiv.style.display = "none";
}

function addTemplate(location) {
  const template =
  `<div class="location-container">
    <div class="info-container">
      <span class="location-name">${location.nome}</span>
      <div class="location-info">
        <span class="material-symbols-outlined info-icon">distance</span>
        <span>${location.endereco}</span>
      </div>
      <div class="location-info">
        <span class="material-symbols-outlined info-icon">nest_clock_farsight_analog</span>
        <span>${location.funcionamento}</span>
      </div>
    </div>
    <div class="map-container">
      <a class="map-button" target="_blank" href="${location.maps}">
        <span class="material-symbols-outlined map-icon">map_search</span>
      </a>
    </div>
  </div>`;

  resultDiv.innerHTML += template;
}

function changeOptionsDisplay(optionsId, arrowId) {
  const options = document.getElementById(optionsId);
  const arrow = document.getElementById(arrowId);
  const display = window.getComputedStyle(options)["display"];

  if (display === "none") {
    options.style.display = "block";
    arrow.innerText = "keyboard_arrow_up";
  } else {
    options.style.display = "none";
    arrow.innerText = "keyboard_arrow_down";
  }
}

updateResult();