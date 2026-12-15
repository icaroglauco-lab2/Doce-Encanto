import { criarImagem, formatarPreco, rotuloCategoria } from "./criarcards/cards.js";
import { adicionarProduto } from "./carrinho.js";
import { configurarConsulta } from "./contato.js";
import { comPerfil } from "./conta.js";

const dialogo = document.getElementById("produto-detalhes");
const imagem = document.getElementById("produto-imagem");
const sabor = document.getElementById("produto-sabor");
const categoria = document.getElementById("produto-categoria");
const preco = document.getElementById("produto-preco");
const contato = document.getElementById("produto-whatsapp");
const indisponivel = document.getElementById("produto-contato-indisponivel");
const adicionar = document.getElementById("produto-adicionar");
const carrinhoStatus = document.getElementById("produto-carrinho-status");
const fechar = dialogo.querySelector(".produto-fechar");
let acionador;

export function abrirDetalhes(doce, botao) {
    const rotulo = rotuloCategoria(doce.categoria);
    const valor = formatarPreco(doce.preco);
    imagem.replaceChildren(criarImagem(doce));
    sabor.textContent = doce.sabor;
    categoria.textContent = rotulo;
    categoria.hidden = !rotulo;
    preco.textContent = valor ?? "Preço sob consulta";

    const produto = rotulo ? `${doce.sabor} (${rotulo})` : doce.sabor;
    const mensagem = valor
        ? `Olá! Gostaria de consultar a disponibilidade de ${produto}, anunciado por ${valor}.`
        : `Olá! Gostaria de consultar a disponibilidade de ${produto}.`;
    configurarConsulta(contato, indisponivel, mensagem);
    carrinhoStatus.textContent = "";
    adicionar.onclick = () => comPerfil(() => {
        carrinhoStatus.textContent = adicionarProduto(doce);
    });

    acionador = botao;
    dialogo.showModal();
    dialogo.scrollTop = 0;
}

dialogo.addEventListener("keydown", (evento) => {
    if (evento.key !== "Tab") return;
    if (evento.shiftKey && document.activeElement === adicionar) {
        evento.preventDefault();
        fechar.focus();
    } else if (!evento.shiftKey && document.activeElement === fechar) {
        evento.preventDefault();
        adicionar.focus();
    }
});

dialogo.addEventListener("close", () => {
    acionador?.focus({ preventScroll: true });
});
