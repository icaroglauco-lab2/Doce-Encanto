const numero = document.querySelector('meta[name="whatsapp-number"]').content.trim();

export function configurarConsulta(link, indisponivel, mensagem) {
    const numeroValido = /^[1-9]\d{7,14}$/.test(numero);
    link.hidden = !numeroValido;
    indisponivel.hidden = numeroValido;
    if (!numeroValido) return;

    const destino = new URL(`https://wa.me/${numero}`);
    destino.searchParams.set("text", mensagem);
    link.href = destino.href;
}
