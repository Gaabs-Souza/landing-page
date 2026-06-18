// ===========================================================
// BASE DE DADOS DO CATÁLOGO
//
// Cada objeto deste array representa um gênero, com:
//   - genero: nome exibido na tela
//   - cor:    cor de identificação do gênero (usada no título e na capa placeholder)
//   - livros: lista de livros desse gênero, cada um com:
//       - titulo: nome do livro
//       - preco:  número (use ponto, não vírgula. Ex: 39.90)
//       - imagem: opcional. Caminho de uma capa real, ex: "imgs/reino-esquecido.jpg"
//                 Enquanto não houver imagem, aparece um retângulo colorido
//                 com o título escrito por cima.
//
// COMO ADICIONAR UM LIVRO:
//   Vá até o gênero desejado e adicione um objeto na lista "livros":
//   { titulo: "Nome do Livro", preco: 45.00 }
//
// COMO ADICIONAR UM GÊNERO:
//   Copie um bloco inteiro { genero, cor, livros } e cole antes do
//   colchete "]" final, ajustando os valores.
// ===========================================================

const catalogo = [
    {
        genero: "Fantasia",
        cor: "#4B3F72",
        livros: [
            { titulo: "O Senhor dos anéis: A sociedade do anel", autor: "J. R. R. Tolkien",  preco: 49.90, imagem: "imgs/ASociedadeDoAnel.jpg" },
            { titulo: "O Senhor dos anéis: As duas torres", autor: "J. R. R. Tolkien", preco: 39.90, imagem: "imgs/AsDuasTorres.jpg" },
            { titulo: "O Senhor dos anéis: O retorno do rei", autor: "J. R. R. Tolkien", preco: 54.50, imagem: "imgs/OretornoDorei.jpg" },
            { titulo: "The Withcer: O ultimo desejo", autor: "Andrzej Sapkowski", preco: 44.90, imagem: "imgs/UltimoDesejo.jpg" },
            { titulo: "The Witcher: A espada do destino", autor: "Andrzej Sapkowski", preco: 37.00, imagem: "imgs/EspadaDoDestino.jpg" }
        ]
    },
    {
        genero: "Romance",
        cor: "#8C3B4A",
        livros: [
            { titulo: "Um homem de sorte", autor : "Nicholas Sparks", preco: 32.90, imagem: "imgs/UmHsorte.jpg" },
            { titulo: "Sons de ferrugem e ecos de borboleta", autor: "Noemi Nicoletti", preco: 29.90, imagem: "imgs/SonsFerrugem.jpg" },
            { titulo: "Mil beijos de garoto", autor: "Tillie Cole", preco: 35.50, imagem: "imgs/MilBeijos.jpg" },
            { titulo: "Querido john", autor: "Nicholas Sparks", preco: 27.90, imagem: "imgs/QueridoJohn.jpg" }
        ]
    },
    {
        genero: "Ficção Científica",
        cor: "#2A6F77",
        livros: [
            { titulo: "Estação Orion", preco: 42.00, imagem:"" },

        ]
    },
    {
        genero: "Suspense",
        cor: "#33363B",
        livros: [
            { titulo: "As memórias de Sherlock Holmes", autor: "Arthur Conan Doyle", preco: 36.90, imagem: "imgs/Sherlock Holmes.jpg" },

        ]
    }
];
