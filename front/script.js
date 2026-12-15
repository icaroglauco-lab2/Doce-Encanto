import { criarCartoes } from "./criarcards/cards.js";
import { abrirDetalhes } from "./detalhes.js";
import { atualizarProdutos } from "./carrinho.js";

const catalogo = new URL("./dados/produtos.json", import.meta.url);
const compararSabores = new Intl.Collator("pt-BR", { sensitivity: "base" });
const formulario = document.querySelector(".input-sabores");
const filtro = document.getElementById("filtro");
const lista = document.getElementById("lista-doces");
const status = document.getElementById("catalogo-status");
const recuperar = document.getElementById("catalogo-recuperar");
let solicitacao;

async function carregarDoces(sabor = "", focoNoStatus = false) {
    solicitacao?.abort();
    const controle = new AbortController();
    solicitacao = controle;
    lista.setAttribute("aria-busy", "true");
    lista.replaceChildren();
    recuperar.hidden = true;
    status.textContent = "Carregando produtos…";
    if (focoNoStatus) status.focus({ preventScroll: true });

    try {
        const resposta = await fetch(catalogo, { signal: controle.signal, cache: "no-cache" });
        if (!resposta.ok) throw new Error("Falha ao carregar o catálogo");

        const produtos = await resposta.json();
        if (controle.signal.aborted) return;
        if (!Array.isArray(produtos)) throw new Error("Formato de catálogo inesperado");
        atualizarProdutos(produtos);
        const doces = sabor
            ? produtos.filter((doce) => compararSabores.compare(doce.sabor, sabor) === 0)
            : produtos;

        status.textContent = doces.length
            ? ""
            : sabor ? "Nenhum doce encontrado." : "Nenhum produto disponível no momento.";
        if (doces.length) {
            lista.replaceChildren(criarCartoes(doces, abrirDetalhes));
        } else if (sabor) {
            recuperar.textContent = "Ver todos os produtos";
            recuperar.onclick = () => {
                filtro.value = "";
                carregarDoces("", true);
            };
            recuperar.hidden = false;
        }
    } catch {
        if (controle.signal.aborted) return;
        status.textContent = "Não foi possível carregar os produtos.";
        recuperar.textContent = "Tentar novamente";
        recuperar.onclick = () => carregarDoces(sabor, true);
        recuperar.hidden = false;
    } finally {
        if (solicitacao === controle) lista.removeAttribute("aria-busy");
    }
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    carregarDoces(filtro.value.trim());
});

carregarDoces();
