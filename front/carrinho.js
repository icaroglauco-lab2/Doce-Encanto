import { formatarPreco, lerPreco, rotuloCategoria } from "./criarcards/cards.js";
import { configurarConsulta } from "./contato.js";

const chave = "doce-encanto:carrinho";
const resumo = document.getElementById("carrinho-resumo");
const lista = document.getElementById("carrinho-itens");
const vazio = document.getElementById("carrinho-vazio");
const rodape = document.getElementById("carrinho-rodape");
const subtotal = document.getElementById("carrinho-subtotal");
const contato = document.getElementById("carrinho-whatsapp");
const indisponivel = document.getElementById("carrinho-contato-indisponivel");
const itens = lerItens();
let produtosPorId = new Map();

function lerItens() {
    try {
        const dados = JSON.parse(localStorage.getItem(chave)) ?? {};
        return new Map(Object.entries(dados).filter(([, quantidade]) =>
            Number.isInteger(quantidade) && quantidade > 0 && quantidade <= 99
        ));
    } catch {
        return new Map();
    }
}

function salvarItens() {
    try {
        localStorage.setItem(chave, JSON.stringify(Object.fromEntries(itens)));
    } catch {
        // O carrinho continua funcionando na aba quando o armazenamento está indisponível.
    }
}

export function atualizarProdutos(produtos) {
    produtosPorId = new Map(produtos.map((produto) => [String(produto.id), produto]));
    renderizarCarrinho();
}

export function adicionarProduto(doce) {
    const id = String(doce.id);
    const quantidade = itens.get(id) ?? 0;
    if (quantidade === 99) return "O limite é de 99 unidades por produto.";
    itens.set(id, quantidade + 1);
    salvarItens();
    renderizarCarrinho();
    return `${doce.sabor} no carrinho: ${quantidade + 1} ${quantidade === 0 ? "unidade" : "unidades"}.`;
}

function renderizarCarrinho() {
    const linhas = document.createDocumentFragment();

    for (const [id, quantidade] of itens) {
        const produto = produtosPorId.get(id);
        if (!produto) continue;
        const nome = nomeDoProduto(produto);

        const linha = document.createElement("li");
        const descricao = document.createElement("span");
        descricao.textContent = `${nome} · ${formatarPreco(produto.preco) ?? "Preço sob consulta"}`;

        const quantidadeInput = document.createElement("input");
        quantidadeInput.type = "number";
        quantidadeInput.min = "1";
        quantidadeInput.max = "99";
        quantidadeInput.value = quantidade;
        quantidadeInput.setAttribute("aria-label", `Quantidade de ${nome}`);
        quantidadeInput.addEventListener("input", () => {
            const valor = quantidadeInput.valueAsNumber;
            if (!quantidadeInput.validity.valid || !Number.isInteger(valor)) return;
            itens.set(id, valor);
            salvarItens();
            atualizarResumo();
        });
        quantidadeInput.addEventListener("change", () => {
            quantidadeInput.value = itens.get(id);
        });

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "produto-fechar";
        remover.textContent = "Remover";
        remover.setAttribute("aria-label", `Remover ${nome}`);
        remover.addEventListener("click", () => {
            itens.delete(id);
            salvarItens();
            renderizarCarrinho();
            resumo.focus({ preventScroll: true });
        });

        linha.append(descricao, quantidadeInput, remover);
        linhas.append(linha);
    }

    lista.replaceChildren(linhas);
    atualizarResumo();
}

function nomeDoProduto(produto) {
    const categoria = rotuloCategoria(produto.categoria);
    return categoria ? `${produto.sabor} (${categoria})` : produto.sabor;
}

function atualizarResumo() {
    const consulta = [];
    let totalItens = 0;
    let totalCentavos = 0;
    let precoPendente = false;

    for (const [id, quantidade] of itens) {
        const produto = produtosPorId.get(id);
        if (!produto) continue;
        const preco = lerPreco(produto.preco);
        precoPendente ||= preco === null;
        if (preco !== null) totalCentavos += Math.round(preco * 100) * quantidade;
        totalItens += quantidade;
        consulta.push(`${quantidade} × ${nomeDoProduto(produto)} — ${formatarPreco(preco) ?? "preço sob consulta"}`);
    }

    resumo.textContent = `Carrinho (${totalItens})`;
    vazio.hidden = totalItens > 0;
    rodape.hidden = totalItens === 0;
    subtotal.textContent = precoPendente
        ? "Subtotal sob consulta"
        : `Subtotal: ${formatarPreco(totalCentavos / 100)}`;
    configurarConsulta(contato, indisponivel,
        `Olá! Gostaria de consultar a disponibilidade destes produtos da Doce Encanto:\n${consulta.join("\n")}`);
}
