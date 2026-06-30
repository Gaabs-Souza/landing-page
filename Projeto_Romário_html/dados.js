const catalogo = [
    {
        genero: "Fantasia",
        cor: "#4B3F72",
        livros: [
            {
                titulo: "O Senhor dos anéis: A sociedade do anel",
                autor: "J. R. R. Tolkien",
                preco: 49.90,
                descricao: "O início da épica jornada de Frodo e seus companheiros para destruir o Um Anel.",
                sinopse: "Tudo começa no Shire, onde o jovem hobbit Frodo Bolseiro herda um anel mágico de seu tio Bilbo. Mas esse não é um anel qualquer — é o Um Anel, forjado pelo Senhor das Trevas Sauron para dominar todos os outros anéis de poder e escravizar os povos da Terra-média. Frodo e seus amigos partem em uma jornada perigosa rumo às terras élfica de Valfenda, onde se forma a Irmandade do Anel: nove companheiros unidos com a missão de destruir o Um Anel nas chamas da Montanha da Perdição, em Mordor. O grupo enfrenta criaturas sombrias, traições e o peso crescente do poder do Anel sobre Frodo, em uma aventura épica que deu origem ao gênero fantasia moderno.",
                imagem: "imgs/livros/ASociedadeDoAnel.jpg",
                linkCompra: "https://www.amazon.com.br/Senhor-dos-An%C3%A9is-Sociedade-Anel/dp/8595084750/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "O Senhor dos anéis: As duas torres",
                autor: "J. R. R. Tolkien",
                preco: 39.90,
                descricao: "A Irmandade se separa. Frodo e Sam seguem em direção a Mordor, enquanto os outros travam batalhas épicas.",
                sinopse: "Após a dissolução da Irmandade, a história se divide em duas frentes. Frodo e Sam continuam sua jornada solitária em direção a Mordor, guiados pela criatura ambígua e traiçoeira Gollum, que conhece o caminho mas possui seus próprios planos para recuperar o Anel. Enquanto isso, Aragorn, Legolas e Gimli perseguem os orcs que capturaram Merry e Pippin, adentrando o reino de Rohan, onde o Rei Théoden é libertado da influência de Saruman. A batalha do Abismo de Helm coloca os destinos da Terra-média em jogo, enquanto Frodo e Sam se aproximam das Portas Negras de Mordor, sem saber que o pior ainda está por vir.",
                imagem: "imgs/livros/AsDuasTorres.jpg",
                linkCompra: "https://www.amazon.com.br/Senhor-dos-An%C3%A9is-duas-torres/dp/8595084769/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "O Senhor dos anéis: O retorno do rei",
                autor: "J. R. R. Tolkien",
                preco: 54.50,
                descricao: "A conclusão da trilogia. Frodo chega ao Monte da Perdição enquanto os exércitos da luz travam a batalha final.",
                sinopse: "Na conclusão épica da trilogia, as forças do bem se unem para a batalha final nos Campos de Pelennor, enquanto Aragorn reivindica seu legado como herdeiro de Gondor. A cidade de Minas Tirith é sitiada pelos exércitos de Sauron, e apenas uma aliança improvável pode virar o jogo da guerra. Paralelamente, Frodo e Sam, exaustos e desorientados, avançam pelo território inimigo de Mordor com Gollum os guiando traiçoeiramente. Frodo carrega o peso crescente do Anel, que o consome a cada passo. O clímax na Montanha da Perdição decidirá o destino de toda a Terra-média, em um desfecho inesquecível sobre amizade, sacrifício e a força que nasce nos lugares mais improváveis.",
                imagem: "imgs/livros/OretornoDorei.jpg",
                linkCompra: "https://www.amazon.com.br/Senhor-dos-An%C3%A9is-retorno-rei/dp/8595084777/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "The Witcher: O último desejo",
                autor: "Andrzej Sapkowski",
                preco: 44.90,
                descricao: "Geralt de Rívia, o bruxo, navega por um mundo sombrio de monstros e dilemas morais.",
                sinopse: "Geralt de Rívia é um bruxo — um caçador de monstros mutante, treinado desde criança para combater as criaturas que assombram o mundo dos homens. Neste primeiro volume da saga, apresentado em formato de contos interligados, Geralt enfrenta strígas, djinns, fadas corrompidas e humanos que muitas vezes se revelam mais monstruosos que os próprios monstros. Em meio a batalhas e dilemas morais, Geralt cruza o caminho de Yennefer, uma poderosa feiticeira com quem viverá uma paixão tumultuada, e de Jaskier, o bardo que imortalizará suas aventuras em canções. Uma obra que desconstruiu os contos de fadas e reinventou a fantasia adulta europeia.",
                imagem: "imgs/livros/UltimoDesejo.jpg",
                linkCompra: "https://www.amazon.com.br/%C3%9Altimo-Desejo-WITCHER-Bruxo-Geralt-ebook/dp/B013RCB3VM/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "The Witcher: A espada do destino",
                autor: "Andrzej Sapkowski",
                preco: 37.00,
                descricao: "Geralt enfrenta novos monstros e encontra Ciri, a criança do destino que mudará sua vida.",
                sinopse: "No segundo volume de contos da saga The Witcher, Geralt continua suas andanças pelo Continente enfrentando contratos perigosos e questões filosóficas sobre o que significa ser humano. O volume é marcado pelo encontro definitivo com Ciri — a Criança Surpresa vinculada a Geralt pela Lei do Destino desde o seu nascimento. Quando Geralt finalmente aceita a responsabilidade por ela, a dinâmica da saga muda para sempre. Os contos exploram com profundidade os temas de identidade, livre-arbítrio e destino, enquanto o mundo ao redor de Geralt se torna cada vez mais político e perigoso. Uma leitura essencial para entender o que está por vir na série principal.",
                imagem: "imgs/livros/EspadaDoDestino.jpg",
                linkCompra: "https://www.amazon.com.br/Espada-Destino-WITCHER-Bruxo-Geralt-ebook/dp/B013RCC9U6/ref=sr_1_1?dib=eyJ2IjoiMSJ9.PvbJtt_Y6YUTgjNoO7EUTB6ojwcNdII9VAG_i01g09K-06Bn-qMTQ5CM1fYTjG0CxjWXmHmTqmpMlG9wsah9uiREEsTQeUxYx7qjqld6IdYjBXv4QsC7itBu94JqQVzi3xpgH94kWzgQY_f3QTNIv2UMqwO58bs6cVnhudE3UmcofL9kCgYGT-lIzPKphknYYt4fEn4sZ9yHSShiuhD0SOT1AayLcl975BS19g-Y0HRuTcp_4vzJp7u-qv_7fQ-2j6oDiyJIUSxMFDnEOIplt98hzIalyWnwEgu2D1pNFas.RmOc1CE5Rti1Q8pe5RhgDG9xUS04b2w67dS_XBatP3Q&dib_tag=se&keywords=The+Witcher+A+Espada+do+Destino+Andrzej+Sapkowski&qid=1781829976&sr=8-1"
            }
        ]
    },
    {
        genero: "Romance",
        cor: "#8C3B4A",
        livros: [
            {
                titulo: "Um homem de sorte",
                autor: "Nicholas Sparks",
                preco: 32.90,
                descricao: "Um marine que sobreviveu à guerra descobre que a foto de uma mulher pode ser o seu talismã da sorte.",
                sinopse: "Logan Thibault, um marine que sobreviveu a três turnos de serviço no Iraque sem um arranhão, acredita que sua sorte vem de uma fotografia encontrada na areia do deserto — a foto de uma mulher sorridente que ele nunca conheceu. Movido por uma intuição que não consegue explicar, Logan atravessa o país a pé para encontrá-la. Beth Clayton, a mulher da foto, é uma veterinária divorciada que vive com o filho e a avó em uma pequena cidade da Louisiana. O encontro entre os dois dá início a um romance delicado, mas o passado sombrio de Beth e os segredos que Logan guarda ameaçam o que estão construindo juntos.",
                imagem: "imgs/livros/UmHsorte.jpg",
                linkCompra: "https://www.amazon.com.br/Um-homem-sorte-Nicholas-Sparks/dp/8580418097/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "Sons de ferrugem e ecos de borboleta",
                autor: "Noemi Nicoletti",
                preco: 29.90,
                descricao: "Dois jovens que se encontram nas margens da vida e descobrem que a música pode curar as feridas mais profundas.",
                sinopse: "Lara cresceu aprendendo a não confiar nas pessoas. Mateus cresceu aprendendo a não confiar em si mesmo. Quando os dois se cruzam por acaso em uma cidade do interior, o que começa como uma relutância mútua se transforma em algo que nenhum dos dois esperava. Através da música — ele com o violão, ela com a voz que escondia há anos — constroem uma conexão que vai além das palavras. Mas cicatrizes antigas e medos do presente ameaçam silenciar tudo antes que tenha a chance de florir. Uma história sobre recomeços, sobre a coragem de ser vulnerável e sobre encontrar harmonia no caos.",
                imagem: "imgs/livros/SonsFerrugem.jpg",
                linkCompra: "https://www.amazon.com.br/Sons-ferrugem-borboleta-Noemi-Nicoletti-ebook/dp/B0G6R4HR43/ref=sr_1_1?sr=8-1"

            },
            {
                titulo: "Mil beijos de garoto",
                autor: "Tillie Cole",
                preco: 35.50,
                descricao: "Dois jovens de mundos opostos se apaixonam, mas famílias rivais ameaçam destruir tudo que construíram.",
                sinopse: "Romeo Prince e Juliet Chapel nasceram para ser inimigos — filhos de famílias que se odeiam há gerações em uma pequena cidade do Alabama. Quando se conhecem por acidente, sem saber das origens um do outro, a atração é imediata e avassaladora. Mas quando a verdade vem à tona, o preço do amor parece alto demais. Inspirado livremente em Shakespeare, o livro traz uma história de amor intensa com tensão, drama e personagens marcantes que ficam na memória muito depois da última página. Inclui capítulo extra inédito.",
                imagem: "imgs/livros/MilBeijos.jpg",
                linkCompra: "https://www.amazon.com.br/Mil-beijos-garoto-Tillie-Cole-ebook/dp/B072BMNFF1/ref=sr_1_2?sr=8-2"            },
            {
                titulo: "Querido John",
                autor: "Nicholas Sparks",
                preco: 27.90,
                descricao: "John e Savannah se apaixonam num verão, mas a guerra os separa. Cartas testam os limites do amor.",
                sinopse: "John Tyree é um soldado do Exército dos Estados Unidos que, durante uma licença em Carolina do Norte, conhece Savannah Curtis, uma universitária idealista e apaixonada por cavalos. Em duas semanas intensas, os dois se apaixonam profundamente. Mas o dever chama John de volta para o serviço, e o que resta é uma troca de cartas que atravessa oceanos e anos. Quando o mundo muda após o 11 de setembro e John realistende seu serviço, as cartas vão ficando mais esparsas, e Savannah precisa tomar uma decisão que vai mudar a vida dos dois para sempre. Uma história sobre amor, sacrifício e o que significa realmente se dedicar a alguém.",
                imagem: "imgs/livros/QueridoJohn.jpg",
                linkCompra: "https://www.amazon.com.br/Querido-John-Nicholas-Sparks/dp/8580417716/ref=sr_1_1?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-1"
            }
        ]
    },
    {
        genero: "Ficção Científica",
        cor: "#2A6F77",
        livros: [
            {
                titulo: "Perdido em Marte",
                autor: "Andy Weir",
                preco: 189.90,
                descricao: "A história combina humor, ciência e sobrevivência. O protagonista resolve problemas usando matemática, física e engenharia, tornando a leitura divertida e bastante realista.",
                sinopse: "Após ser dado como morto por sua equipe, o astronauta Mark Watney fica sozinho em Marte e precisa usar toda sua criatividade e conhecimento científico para sobreviver até que possa ser resgatado.",
                imagem: "imgs/livros/PMart.jpg",
                linkCompra: "https://www.amazon.com.br/Perdido-em-Marte-Andy-Weir/dp/8580414482/ref=sr_1_1?sr=8-1"
            },
            {
                titulo: "Duna: livro 1" ,
                autor: "Frank Herbert" ,
                preco: 72.13,
                descricao: "Misturando política, religião, ecologia e filosofia, Duna acompanha a ascensão de Paul Atreides e a luta pelo controle de Arrakis. É uma das obras mais influentes da ficção científica e inspirou filmes, séries e diversos autores.",
                sinopse: "Uma estonteante mistura de aventura e misticismo, ecologia e política, este romance ganhador dos prêmios Hugo e Nebula deu início a uma das mais épicas histórias de toda a ficção científica. Duna é um triunfo da imaginação, que influenciará a literatura para sempre.Esta edição inédita, com introdução de Neil Gaiman, apresenta ao leitor o universo fantástico criado por Herbert e que será adaptado ao cinema por Denis Villeneuve, diretor de A chegada e de Blade Runner 2049.",
                imagem: "imgs/livros/Duna1.jpg",
                linkCompra: "https://www.amazon.com.br/Duna-Frank-Herbert/dp/857657313X/ref=sr_1_5?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-5"
            },   
            {
                titulo: "Matéria Escura",
                autor: "Blake Crouch",
                preco: 46.45,
                descricao: "Uma mistura de thriller psicológico e multiverso. A narrativa é extremamente rápida e cheia de reviravoltas.",
                sinopse: "O fim de tudo que Jason Dessen conhece e ama começa em uma noite fria de outubro. É apenas uma saída casual para celebrar a conquista de um amigo no bar perto de casa. Ao se despedir da esposa e do filho, ele não olha para trás. Pouco tempo depois, raptado por um homem mascarado, Jason é levado para uma usina abandonada e deixado inconsciente. Quando acorda, um estranho sorri para ele, dizendo: “Bem-vindo de volta, amigo.”",
                imagem: "imgs/livros/Escura.jpg",
                linkCompra: "https://www.amazon.com.br/Mat%C3%A9ria-escura-Blake-Crouch/dp/655560655X/ref=sr_1_1?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1PCVED7G8Q909&dib=eyJ2IjoiMSJ9.Z0ukHO6L_0ay-Iszgpfyh_-Dlv2qiR-1p9WMwQtK0hws3fKIWepZyB-eEp75uWRbaosRl3H_Aju9-6nrNlY5kd2ASteTr-p3gsrUa_p2S-CfxruPnNhsWlSfNscgc603MWgoMZ0eg0jtig9OlSLU7BdbG_-VgJ0yl1rTLEeMEDqa4zqJBcGGGlzJy-nd-uUAC7s_gYgSxuqLRW7fDAvwyQgksMCC_6rDwITwLJLXPi1z3gZb1yhIs5bHkHqx9lNdjbv6LOHDtAui4ZTMp0yI8xtAOeBdMcnkNG1zlqDLcJ0.PsP3IGFXSVVGD8U8yf79q5vXdNjB32PcYU6JnmpHG30&dib_tag=se&keywords=mat%C3%A9ria+escura&qid=1781970430&sprefix=mat%C3%A9ria+escu%2Caps%2C269&sr=8-1"
            }
        ]
    },
    {
        genero: "Suspense",
        cor: "#33363B",
        livros: [
            {
                titulo: "As memórias de Sherlock Holmes",
                autor: "Arthur Conan Doyle",
                preco: 49.92,
                descricao: "Os casos mais intrigantes de Sherlock Holmes, incluindo seu confronto final com o Professor Moriarty.",
                sinopse: "Nesta coletânea clássica, Arthur Conan Doyle reúne alguns dos casos mais brilhantes e sombrios já registrados pelo Dr. Watson sobre seu companheiro Sherlock Holmes. Das investigações sobre identidades ocultas ao desmascaramento de conspirações que chegam aos mais altos escalões do governo britânico, cada conto é um exercício magistral de lógica dedutiva e narrativa de suspense. O volume culmina em 'O Último Problema', o confronto definitivo entre Holmes e o Professor Moriarty — o Napoleão do Crime — nas cataratas de Reichenbach, em um desfecho que chocou leitores do mundo inteiro quando foi publicado pela primeira vez.",
                imagem: "imgs/livros/SherlockHolmes.jpg",
                linkCompra: "https://www.amazon.com.br/As-Mem%C3%B3rias-Sherlock-Holmes-Cl%C3%A1ssicos/dp/8537812803/ref=sr_1_3?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-3"
            }
        ]
    }
];