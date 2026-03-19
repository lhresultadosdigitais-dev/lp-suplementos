export interface Product {
    id: string;
    name: string;
    tagline: string;
    purpose: string;
    benefits: string[];
    price: {
        current: number;
        original: number;
    };
    image: string;
    color: string;
    features: {
        title: string;
        description: string;
    }[];
}

export const PRODUCTS: Product[] = [
    {
        id: 'cabelo-pele-unhas',
        name: 'Cabelo, Pele e Unhas Premium',
        tagline: 'Recupere a Firmeza da sua Pele',
        purpose: 'Combinação potente de Ácido Hialurônico, Silício e Cisteína para nutrição celular profunda.',
        benefits: [
            'Redução da queda capilar',
            'Fortalecimento de unhas',
            'Hidratação intensa da pele'
        ],
        price: {
            current: 229.00,
            original: 269.70
        },
        image: '/produto.png',
        color: '#7B61FF',
        features: [
            {
                title: 'Bio-Tech Softgel',
                description: 'Cápsulas de rápida absorção que superam comprimidos tradicionais.'
            },
            {
                title: 'Protocolo Unicodose',
                description: 'Tudo o que você precisa em apenas uma dose diária simplificada.'
            },
            {
                title: 'Pureza Farmacêutica',
                description: 'Ativos rigorosamente selecionados com padrão de segurança hospitalar.'
            }
        ]
    },
    {
        id: 'colageno-tipo-ii',
        name: 'Colágeno Tipo II Premium',
        tagline: 'Liberdade de Movimento e Ossos Fortes',
        purpose: 'Fórmula sinérgica com Magnésio, Cálcio, Vitamina D e K para regeneração articular e densidade óssea.',
        benefits: [
            'Manutenção da função articular',
            'Fortalecimento da estrutura óssea',
            'Alta absorção com Tecnologia Softgel',
            'Ação regeneradora de cartilagens'
        ],
        price: {
            current: 107.80,
            original: 119.80
        },
        image: '/colageno-1.png',
        color: '#005596',
        features: [
            {
                title: 'Bio-Tech Softgel',
                description: 'Cápsulas lisinhas e fáceis de engolir com entrega nutricional superior.'
            },
            {
                title: 'Protocolo de Regeneração',
                description: 'Apenas uma cápsula ao dia para proteger sua mobilidade.'
            },
            {
                title: 'Sinergia Mineral',
                description: 'Cálcio e Magnésio em proporções ideais para a saúde esquelética.'
            }
        ]
    },
    {
        id: 'coenzima-q10',
        name: 'Coenzima Q10 + Vit E Premium',
        tagline: 'Energia Vital e Juventude Prolongada',
        purpose: 'Combinação sinérgica de CoQ10 e alta concentração de Vitamina E para blindar suas células e dar um up na sua energia diária.',
        benefits: [
            'Maior disposição e fôlego',
            'Pele mais firme (combate o envelhecimento)',
            'Coração protegido',
            'Sistema imune blindado'
        ],
        price: {
            current: 107.80, // Using same price as Colageno for now, adjust if wrong, it's 107.80? No price info explicit in chunks for 60 coenzima.
            original: 119.80
        },
        image: '/coenzima-1.png',
        color: '#D97706', // Amber color fits Q10
        features: [
            {
                title: 'Energia que Não Acaba',
                description: 'A Coenzima Q10 liga o motor das suas células para você ter disposição de sobra do início ao fim do dia.'
            },
            {
                title: 'Coração de Ferro',
                description: 'Protege seu sistema cardiovascular e ajuda a manter tudo funcionando no ritmo certo.'
            },
            {
                title: 'Pele Mais Firme',
                description: 'Ação antioxidante potente que trava o envelhecimento precoce de dentro pra fora.'
            }
        ]
    },
    {
        id: 'melatonina',
        name: 'Melatonina Premium',
        tagline: 'Noites Profundas e Mente Tranquila',
        purpose: 'O quarteto fantástico (Melatonina, Triptofano, Inositol e Magnésio) para desligar a ansiedade e reprogramar o seu sono natural.',
        benefits: [
            'Adormecer mais rápido',
            'Sono profundo sem interrupções',
            'Controle da ansiedade noturna',
            'Despertar com máxima energia'
        ],
        price: {
            current: 69.50,
            original: 75.20
        },
        image: '/melatonina-1.png',
        color: '#4F46E5', // Indigo color fits Night/Sleep
        features: [
            {
                title: 'Botão de Desligar',
                description: 'A união da Melatonina com Triptofano mostra para o seu cérebro que é hora de relaxar, facilitando pegar no sono.'
            },
            {
                title: 'Desliga a Ansiedade',
                description: 'O Inositol age reduzindo a tensão e os pensamentos acelerados que te impedem de dormir.'
            },
            {
                title: 'Corpo Relaxado',
                description: 'O Magnésio relaxa a musculatura, evitando as tensões que deixam seu corpo travado.'
            }
        ]
    },
    {
        id: 'trimagnesio-curcuma',
        name: 'Trimagnesio + Curcuma',
        tagline: 'Alívio Natural e Ossos Blindados',
        purpose: 'Combinação poderosa de 3 tipos de Magnésio com Cúrcuma, Vitaminas D3 e K2 para desinflamar o corpo e fortalecer a estrutura óssea.',
        benefits: [
            'Adeus às dores articulares',
            'Desinflamação natural e potente',
            'Ossos muito mais resistentes',
            'Imunidade em dia'
        ],
        price: {
            current: 79.90,
            original: 89.90
        },
        image: '/trimagnesio-1.png',
        color: '#f59e0b', // Yellow/Amber for Curcuma
        features: [
            {
                title: 'Alívio que você sente',
                description: 'A força da Cúrcuma unida a 3 tipos de Magnésio para atacar a inflamação e as dores de frente.'
            },
            {
                title: 'Ossos de Ferro',
                description: 'Vitaminas D3 e K2 trabalhando juntas para colocar o cálcio no lugar certo: nos seus ossos.'
            },
            {
                title: 'Absorção Ninja',
                description: 'Nossa cápsula Softgel garante que seu corpo absorva tudo, sem desperdício e sem agredir o estômago.'
            }
        ]
    },
    {
        id: 'omega-3-premium',
        name: 'Ômega 3 Concentrado Premium',
        tagline: 'Coração de Ferro e Mente de Gênio',
        purpose: 'Ômega 3 1.100mg ultra concentrado com alto teor de EPA e DHA. O combustível essencial que seu corpo não produz, mas precisa para funcionar no topo.',
        benefits: [
            'Coração protegido e forte',
            'Mente focada e memória de gênio',
            'Combate inflamações silenciosas',
            'Disposição máxima para o dia a dia'
        ],
        price: {
            current: 98.50,
            original: 110.70
        },
        image: '/omega-1.png',
        color: '#06b6d4', // Cyan for Ocean/Oil
        features: [
            {
                title: 'Coração de Ferro',
                description: 'Protege suas artérias e mantém o ritmo do seu coração sempre estável e seguro.'
            },
            {
                title: 'Mente de Gênio',
                description: 'O DHA concentrado turbina sua memória e mantém sua mente afiada para os desafios do dia.'
            },
            {
                title: 'Escudo Anti-Inflamação',
                description: 'Age como uma faxina interna eliminando inflamações que causam dores e cansaço excessivo.'
            }
        ]
    }
];

