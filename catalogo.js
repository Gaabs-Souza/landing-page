function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function gerarSlug(titulo) {
    return titulo
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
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
            const card = document.createElement("a");
            card.className = "livro-card";
            card.href = `produto.html?titulo=${gerarSlug(livro.titulo)}`;

            const capa = document.createElement("div");
            capa.className = "livro-capa";
            capa.style.backgroundColor = grupo.cor || "navy";
            if (livro.imagem) {
                capa.style.backgroundImage = `url('${livro.imagem}')`;
            } else {
                capa.textContent = livro.titulo;
            }

            const overlay = document.createElement("div");
            overlay.className = "livro-capa-overlay";
            overlay.textContent = livro.descricao || "";
            capa.appendChild(overlay);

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

renderizarCatalogo(catalogo);
