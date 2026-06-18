// ===========================================================
// LÓGICA DE RENDERIZAÇÃO DO CATÁLOGO
//
// Este arquivo lê o array "catalogo" (definido em dados.js) e monta
// na tela uma seção por gênero, cada uma com uma linha de cards de livro.
// Não precisa mexer aqui para adicionar livros — isso é feito em dados.js.
// ===========================================================

function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function renderizarCatalogo(dados) {
    const container = document.getElementById("generos-container");
    container.innerHTML = "";

    dados.forEach(grupo => {
        const secao = document.createElement("section");
        secao.className = "genero-secao";

        const titulo = document.createElement("h2");
        titulo.className = "genero-titulo";
        titulo.textContent = grupo.genero;
        titulo.style.backgroundColor = grupo.cor || "navy";
        secao.appendChild(titulo);

        const linha = document.createElement("div");
        linha.className = "genero-linha";

        grupo.livros.forEach(livro => {
            const card = document.createElement("div");
            card.className = "livro-card";

            const capa = document.createElement("div");
            capa.className = "livro-capa";
            capa.style.backgroundColor = grupo.cor || "navy";
            if (livro.imagem) {
                capa.style.backgroundImage = `url('${livro.imagem}')`;
            } else {
                capa.textContent = livro.titulo;
            }

            const nome = document.createElement("p");
            nome.className = "livro-titulo";
            nome.textContent = livro.titulo;

            const autor = document.createElement("p");
            autor.className = "livro-autor";
            autor.textContent = livro.autor || "";

            const preco = document.createElement("p");
            preco.className = "livro-preco";
            preco.textContent = formatarPreco(livro.preco);

            card.appendChild(capa);
            card.appendChild(nome);
            card.appendChild(autor);
            card.appendChild(preco);
            linha.appendChild(card);
        });

        secao.appendChild(linha);
        container.appendChild(secao);
    });
}

// catalogo vem de dados.js, que precisa ser carregado ANTES deste arquivo
renderizarCatalogo(catalogo);