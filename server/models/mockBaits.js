// Banco de dados em memória para Iscas e Massas
let baits = [
    {
        id: 1,
        name: "Massa de Banana e Mel",
        type: "Massa",
        targetSpecies: ["Pacu", "Tambaqui", "Matrinxã"],
        description: "Massa doce muito atrativa para peixes redondos em pesqueiros.",
        recipe: {
            ingredients: [
                "2 bananas nanicas bem maduras",
                "2 colheres de mel",
                "Farinha de trigo até dar o ponto",
                "2 colheres de açúcar"
            ],
            preparation: "Amasse as bananas, misture o mel e o açúcar. vá adicionando a farinha de trigo aos poucos até a massa desgrudar da mão, mas mantendo-se macia."
        },
        image: "https://images.unsplash.com/photo-1623943362142-6e2c34aa047d?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Minhoca",
        type: "Natural",
        targetSpecies: ["Tilápia", "Lambari", "Bagre", "Piau"],
        description: "A isca universal. Funciona para a maioria dos peixes de água doce.",
        image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=2574&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Isca Artificial de Superfície (Zara)",
        type: "Artificial",
        targetSpecies: ["Tucunaré", "Traíra", "Dourado"],
        description: "Imita um peixe ferido na superfície. Trabalho em 'Z' (Zara).",
        image: "https://images.unsplash.com/photo-1528646083091-f925180cb9d7?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Massa de Maracujá",
        type: "Massa",
        targetSpecies: ["Pacu", "Tambaqui"],
        description: "Excelente para dias mais quentes. O aroma cítrico atrai grandes exemplares.",
        recipe: {
            ingredients: [
                "Suco de 2 maracujás concentrado",
                "Farinha de Mandioca crua",
                "Farinha de Trigo",
                "4 colheres de groselha"
            ],
            preparation: "Misture o suco com a groselha. Adicione partes iguais das farinhas até dar liga. O ponto ideal é elástico."
        },
        image: "https://images.unsplash.com/photo-1615486511484-92e10416e471?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Lambari Vivo",
        type: "Natural",
        targetSpecies: ["Tucunaré", "Corvina", "Dourado"],
        description: "Isca viva muito eficiente para predadores.",
        image: "https://images.unsplash.com/photo-1549480376-880c5df6ee47?q=80&w=2670&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Spinner",
        type: "Artificial",
        targetSpecies: ["Truta", "Tilápia", "Saicanga"],
        description: "Gera vibração e brilho na água, atraindo peixes curiosos ou territoriais.",
        image: "https://images.unsplash.com/photo-1527022137279-843d043cd8f1?q=80&w=2670&auto=format&fit=crop"
    }
];

module.exports = baits;
