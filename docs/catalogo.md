# Catálogo da Doce Encanto

## Atualizar produtos

A vitrine lê [`front/dados/produtos.json`](../front/dados/produtos.json). A cópia inicial veio do catálogo público da Doce Encanto. Para atualizar o site, edite o JSON, revise a alteração no GitHub e publique a versão aprovada. O navegador obtém os dados como um arquivo do próprio site. O serviço Railway continua no projeto para referência e não é necessário para servir o catálogo desta versão.

Cada produto tem um `id` único e estável, `sabor`, `categoria`, `preco` e `imagem`. Use números ou strings decimais com ponto para o preço. Para hospedar imagens junto do site, salve os arquivos em `front/img/` e use caminhos como `img/bolo.jpg` no JSON. Endereços públicos de imagem também funcionam e exibem um estado de contingência se a origem falhar.

A busca compara o sabor completo, sem diferenciar maiúsculas, minúsculas ou acentos. Por “Minha conta”, informe um número brasileiro de WhatsApp com DDD. Depois de continuar, o menu mostra “Carrinho” e “Sair”. O primeiro perfil que abrir um carrinho novo no mesmo navegador herda os itens salvos antes desta versão.

O número, os itens e as quantidades ficam no armazenamento do próprio navegador. Esse cadastro local não comprova a posse do número. Preços e nomes vêm do catálogo da versão publicada. O repositório guarda os produtos e o histórico de revisões.

## Configurar e revisar o WhatsApp

Em `front/index.html`, preencha o valor da meta tag `whatsapp-number` com o número comercial aprovado no formato internacional, só com dígitos. O número é um contato público da vitrine. Com a configuração vazia ou fora do formato esperado, a página exibe o estado de consulta indisponível.

Abra uma prévia por HTTP. Cadastre um número de teste, adicione dois produtos e abra “Minha conta” → “Carrinho”. Ajuste uma quantidade e recarregue a página. Saia e entre com outro número para confirmar que a seleção fica separada. Abra a consulta de um produto e a do carrinho para conferir destino e texto sem enviar mensagens. Confira o fluxo também em tela estreita e por teclado.

## Publicar no Cloudflare Pages com repositório privado

Um fork de upstream público continua público. Para manter o código privado, use um repositório privado independente para os arquivos autorizados. No Cloudflare Pages, escolha a integração Git e conceda ao aplicativo do Cloudflare acesso somente a esse repositório. O Pages usa a branch configurada para produção e pode gerar prévias para outras branches. [Visibilidade de forks no GitHub](https://docs.github.com/en/pull-requests/reference/forks#visibility-of-forks) · [Integração Git do Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/)

Configure o Pages com o preset **None**, raiz do repositório, branch de produção `main` e diretório de saída `dist`. Use este comando de build para publicar somente os arquivos da vitrine.

```sh
mkdir -p dist && cp -R front/index.html front/style.css front/script.js front/detalhes.js front/carrinho.js front/contato.js front/conta.js front/criarcards front/dados front/img dist/
```

O catálogo JSON e os arquivos publicados ficam disponíveis a quem puder abrir o site. A visibilidade privada do GitHub protege a origem do código. Para restringir o acesso à prévia, configure o Cloudflare Access nas implantações de prévia do Pages. [Pré-visualizações do Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
