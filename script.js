function escolherFilme() {
  const opcao = parseInt(document.getElementById("inputFilme").value);
  const display = document.getElementById("resFilme");
  let estilo = "";

  switch (opcao) {
    case 1:
      estilo = "Ação";
      break;
    case 2:
      estilo = "Comédia";
      break;
    case 3:
      estilo = "Drama";
      break;
    case 4:
      estilo = "Terror";
      break;
    case 5:
      estilo = "Ficção Científica";
      break;
    case 6:
      estilo = "Romance";
      break;
    default:
      display.innerText = "Opção inválida! Escolha de 1 a 6.";
      display.style.color = "red";
      return;
  }
  display.innerText = "Seu estilo de filme favorito é: " + estilo;
  display.style.color = "blue";
}

function escolherMusica() {
  const opcao = parseInt(document.getElementById("inputMusica").value);
  const display = document.getElementById("resMusica");
  let genero = "";

  switch (opcao) {
    case 1:
      genero = "Rock";
      break;
    case 2:
      genero = "Pop";
      break;
    case 3:
      genero = "Hip Hop";
      break;
    case 4:
      genero = "Eletrônica";
      break;
    case 5:
      genero = "Jazz";
      break;
    case 6:
      genero = "Clássica";
      break;
    default:
      display.innerText = "Opção inválida! Tente novamente.";
      display.style.color = "red";
      return;
  }
  display.innerText = "Seu gênero musical preferido é: " + genero;
  display.style.color = "blue";
}

function escolherTema() {
  const opcao = parseInt(document.getElementById("inputTema").value);
  const display = document.getElementById("resTema");
  let mensagem = "";

  switch (opcao) {
    case 1:
      mensagem =
        "Você escolheu Futebol! O esporte das multidões. Continue treinando seus dribles!";
      break;
    case 2:
      mensagem =
        "Você escolheu Basquete! Excelente escolha para desenvolver agilidade e foco.";
      break;
    case 3:
      mensagem =
        "Você escolheu Natação! Um dos esportes mais completos para o corpo e mente.";
      break;
    default:
      display.innerText = "Opção de tema inexistente.";
      display.style.color = "red";
      return;
  }
  display.innerText =
    mensagem + " Explore e desenvolva suas habilidades nesta área!";
  display.style.color = "green";
}
