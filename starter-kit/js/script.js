// Os eventos e as seleções iniciais já estão conectados.
// Investigue os comportamentos indicados nas pistas e complete a rotina.
const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto; // Variável para armazenar o texto da mensagem
  let botaoSelecionado; // Variável para armazenar o botão selecionado
  let caminhoImagem; // Variável para armazenar o caminho da imagem
  let textoAlternativo; // Variável para armazenar o texto alternativo da imagem

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
    caminhoImagem = "img/desenvolvimento.svg";
    textoAlternativo =
      "Ilustração de uma estação de desenvolvimento com editor de código.";
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
    caminhoImagem = "img/producao.svg";
    textoAlternativo =
      "Ilustração de servidores de produção em funcionamento.";
  }

  mensagem.textContent = texto;

  botaoDesenvolvimento.classList.remove("ativo");
  botaoProducao.classList.remove("ativo");
  botaoSelecionado.classList.add("ativo");

  imagem.src = caminhoImagem;
  imagem.alt = textoAlternativo;
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});
