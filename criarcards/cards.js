const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const categorias = { bolo: "Bolo", cupcake: "Cupcake" };

export function lerPreco(preco) {
    const numero = typeof preco === "string" && /^\d+(\.\d+)?$/.test(preco.trim())
        ? Number(preco)
        : preco;
    return Number.isFinite(numero) && numero >= 0 ? numero : null;
}

export function formatarPreco(preco) {
    const numero = lerPreco(preco);
    return numero === null ? null : real.format(numero);
}

export function rotuloCategoria(categoria) {
    const nome = typeof categoria === "string" ? categoria.trim() : "";
    return Object.hasOwn(categorias, nome.toLowerCase()) ? categorias[nome.toLowerCase()] : nome;
}

export function criarImagem(doce) {
    const midia = document.createElement("div");
    midia.className = "produto-midia";
    const aviso = document.createElement("span");
    aviso.textContent = "Foto indisponível";
    midia.append(aviso);

    const fonte = typeof doce.imagem === "string" ? doce.imagem.trim() : "";
    if (!fonte) return midia;

    let url;
    try {
        url = new URL(fonte, document.baseURI);
    } catch {
        return midia;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return midia;

    const foto = document.createElement("img");
    foto.alt = [rotuloCategoria(doce.categoria), doce.sabor].filter(Boolean).join(" de ");
    foto.hidden = true;
    foto.addEventListener("load", () => {
        aviso.hidden = true;
        foto.hidden = false;
    }, { once: true });
    foto.addEventListener("error", () => foto.remove(), { once: true });
    midia.prepend(foto);
    foto.src = url.href;
    return midia;
}

export function criarCartoes(doces, abrirDetalhes) {
    const cartoes = document.createDocumentFragment();
    for (const doce of doces) {
        const cartao = document.createElement("article");
        cartao.className = "blocoDoces";
        cartao.dataset.produtoId = doce.id;

        const conteudo = document.createElement("div");
        conteudo.className = "cartao-conteudo";
        const sabor = document.createElement("h3");
        sabor.textContent = doce.sabor;
        conteudo.append(sabor);

        const categoria = rotuloCategoria(doce.categoria);
        if (categoria) {
            const rotulo = document.createElement("p");
            rotulo.className = "cartao-categoria";
            rotulo.textContent = categoria;
            conteudo.append(rotulo);
        }

        const preco = document.createElement("p");
        preco.className = "produto-preco";
        preco.textContent = formatarPreco(doce.preco) ?? "Preço sob consulta";
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "produto-acao";
        botao.textContent = "Ver detalhes";
        botao.addEventListener("click", () => abrirDetalhes(doce, botao));
        conteudo.append(preco, botao);

        cartao.append(criarImagem(doce), conteudo);
        cartoes.append(cartao);
    }
    return cartoes;
}
