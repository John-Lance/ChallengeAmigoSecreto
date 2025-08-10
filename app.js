let amigos = [];

function adicionarAmigo() {
  try {
    const inputNome = document.getElementById("nomeAmigo");
    const nome = inputNome.value.trim();

    hideError();

    if (!nome) {
      showError("Por favor, digite um nome válido!");
      inputNome.focus();
      return;
    }

    if (nome.length < 2) {
      showError("O nome deve ter pelo menos 2 caracteres!");
      inputNome.focus();
      return;
    }

    if (
      amigos.some(function (amigo) {
        return amigo.toLowerCase() === nome.toLowerCase();
      })
    ) {
      showError("Este nome já foi adicionado!");
      inputNome.focus();
      return;
    }

    if (amigos.length >= 50) {
      showError("Limite máximo de 50 amigos atingido!");
      return;
    }

    amigos.push(nome);
    console.log("Amigo adicionado:", nome, "Total:", amigos.length);

    inputNome.value = "";
    inputNome.focus();

    atualizarListaAmigos();
    atualizarContador();
    verificarBotaoSortear();

    const resultadoElement = document.getElementById("resultadoSorteio");
    if (resultadoElement) {
      resultadoElement.classList.remove("show");
    }
  } catch (error) {
    console.error("Erro ao adicionar amigo:", error);
    showError("Erro ao adicionar amigo. Tente novamente.");
  }
}

function atualizarListaAmigos() {
  try {
    const listaContainer = document.getElementById("listaAmigos");

    if (!listaContainer) return;

    if (amigos.length === 0) {
      listaContainer.innerHTML =
        '<div class="lista-vazia" id="listaVazia">Nenhum amigo adicionado ainda... 🤷‍♀️</div>';
      return;
    }

    let listaHTML = "";
    for (let i = 0; i < amigos.length; i++) {
      listaHTML +=
        '<div class="amigo-item">' +
        '<span class="amigo-nome">' +
        escapeHtml(amigos[i]) +
        "</span>" +
        '<span class="amigo-numero">#' +
        (i + 1) +
        "</span>" +
        "</div>";
    }

    listaContainer.innerHTML = listaHTML;
    console.log("Lista atualizada com", amigos.length, "amigos");
  } catch (error) {
    console.error("Erro ao atualizar lista:", error);
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function atualizarContador() {
  try {
    const contador = document.getElementById("contadorAmigos");
    if (!contador) return;

    const total = amigos.length;

    if (total === 0) {
      contador.textContent = "Nenhum amigo adicionado";
    } else if (total === 1) {
      contador.textContent = "1 amigo adicionado";
    } else {
      contador.textContent = total + " amigos adicionados";
    }
  } catch (error) {
    console.error("Erro ao atualizar contador:", error);
  }
}

function verificarBotaoSortear() {
  try {
    const botaoSortear = document.getElementById("botaoSortear");
    if (!botaoSortear) return;

    botaoSortear.disabled = amigos.length < 2;

    if (amigos.length >= 2) {
      botaoSortear.textContent =
        "🎯 Sortear Amigo Secreto (" + amigos.length + " participantes)";
    } else {
      botaoSortear.textContent = "🎯 Adicione pelo menos 2 amigos para sortear";
    }
  } catch (error) {
    console.error("Erro ao verificar botão:", error);
  }
}

function sortearAmigo() {
  try {
    if (amigos.length < 2) {
      showError("É necessário pelo menos 2 amigos para realizar o sorteio!");
      return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    const resultadoSection = document.getElementById("resultadoSorteio");
    const nomeResultado = document.getElementById("nomeResultado");

    if (!resultadoSection || !nomeResultado) return;

    nomeResultado.textContent = "";
    resultadoSection.classList.add("show");

    let i = 0;
    const texto = amigoSorteado;
    const intervalo = setInterval(function () {
      if (i < texto.length) {
        nomeResultado.textContent += texto.charAt(i);
        i++;
      } else {
        clearInterval(intervalo);
      }
    }, 100);
  } catch (error) {
    console.error("Erro ao sortear amigo:", error);
    showError("Erro ao realizar sorteio. Tente novamente.");
  }
}

function showError(message) {
  try {
    const errorDiv = document.getElementById("errorMessage");
    if (!errorDiv) return;

    errorDiv.textContent = message;
    errorDiv.style.display = "block";

    setTimeout(function () {
      hideError();
    }, 4000);
  } catch (error) {
    console.error("Erro ao mostrar mensagem:", error);
  }
}

function hideError() {
  try {
    const errorDiv = document.getElementById("errorMessage");
    if (errorDiv) {
      errorDiv.style.display = "none";
    }
  } catch (error) {
    console.error("Erro ao ocultar mensagem:", error);
  }
}

function inicializarApp() {
  try {
    const inputNome = document.getElementById("nomeAmigo");
    if (inputNome) {
      inputNome.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
          adicionarAmigo();
        }
      });
      inputNome.focus();
    }

    atualizarListaAmigos();
    atualizarContador();
    verificarBotaoSortear();

    console.log("App inicializada com sucesso");
  } catch (error) {
    console.error("Erro ao inicializar:", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}
