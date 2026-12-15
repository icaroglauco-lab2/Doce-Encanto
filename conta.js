import { abrirCarrinho, selecionarCarrinho } from "./carrinho.js";

const chavePerfil = "doce-encanto:perfil";
const menu = document.getElementById("conta-menu");
const resumo = document.getElementById("conta-resumo");
const entrar = document.getElementById("conta-entrar");
const perfil = document.getElementById("conta-perfil");
const identificacao = document.getElementById("conta-identificacao");
const cartaoCarrinho = document.getElementById("carrinho-resumo");
const carrinho = document.getElementById("carrinho");
const dialogo = document.getElementById("conta-dialogo");
const formulario = document.getElementById("conta-formulario");
const telefone = document.getElementById("conta-numero");
const erro = document.getElementById("conta-erro");
let numeroAtivo = "";
let aoEntrar;

function normalizarNumero(valor) {
    const texto = valor.trim();
    if (!/^\+?[\d\s().-]+$/.test(texto)) return "";
    const digitos = texto.replace(/\D/g, "");
    const numero = /^[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(digitos) && !texto.startsWith("+")
        ? `55${digitos}`
        : digitos;
    return /^55[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(numero) ? numero : "";
}

function exibirPerfil(numero) {
    numeroAtivo = numero;
    selecionarCarrinho(numero);
    entrar.hidden = Boolean(numero);
    perfil.hidden = !numero;
    identificacao.textContent = numero ? `WhatsApp final ${numero.slice(-4)}` : "";
}

function salvarPerfil(numero) {
    exibirPerfil(numero);
    try {
        if (numero) localStorage.setItem(chavePerfil, numero);
        else localStorage.removeItem(chavePerfil);
    } catch {
        // O perfil continua disponível nesta aba, mesmo sem armazenamento persistente.
    }
}

function limparErro() {
    erro.textContent = "";
    telefone.removeAttribute("aria-invalid");
}

export function comPerfil(acao) {
    if (numeroAtivo) {
        acao?.();
        return;
    }
    aoEntrar = acao;
    formulario.reset();
    limparErro();
    dialogo.showModal();
}

entrar.addEventListener("click", () => {
    menu.open = false;
    resumo.focus({ preventScroll: true });
    comPerfil();
});

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const numero = normalizarNumero(telefone.value);
    if (!numero) {
        erro.textContent = "Informe um número brasileiro de WhatsApp com DDD.";
        telefone.setAttribute("aria-invalid", "true");
        telefone.focus();
        return;
    }
    salvarPerfil(numero);
    dialogo.close();
    const continuar = aoEntrar;
    aoEntrar = undefined;
    continuar?.();
});

telefone.addEventListener("input", limparErro);
dialogo.addEventListener("close", () => { aoEntrar = undefined; });

cartaoCarrinho.addEventListener("click", () => {
    menu.open = false;
    resumo.focus({ preventScroll: true });
    abrirCarrinho();
});
carrinho.addEventListener("close", () => resumo.focus({ preventScroll: true }));

document.getElementById("conta-sair").addEventListener("click", () => {
    salvarPerfil("");
    menu.open = false;
    resumo.focus({ preventScroll: true });
});

menu.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.open) {
        menu.open = false;
        resumo.focus();
    }
});

document.addEventListener("click", (evento) => {
    if (!menu.contains(evento.target)) menu.open = false;
});

window.addEventListener("storage", (evento) => {
    if (evento.key === chavePerfil || evento.key === null) {
        exibirPerfil(normalizarNumero(evento.newValue ?? ""));
    }
});

try {
    exibirPerfil(normalizarNumero(localStorage.getItem(chavePerfil) ?? ""));
} catch {
    exibirPerfil("");
}
