/**
 * Conteúdo da DEMONSTRAÇÃO de página de produto (/demo/produto).
 *
 * Referência de estrutura: attuadesign.com.br/products/poltrona-tartaruga-giratoria,
 * mapeada em 2026-12-11. A demo copia a ARQUITETURA da página (ordem dos
 * blocos, hierarquia de preço, coluna fixa, acordeões, prova social), não a
 * marca — cores, tipografia, raio e espaçamento saem de styles/tokens.css.
 *
 * Dados REAIS (print da loja atual do cliente): nome, linha, preço cheio,
 * SKU e as quatro listas de opções.
 *
 * Dados de EXEMPLO (marcados com `placeholder: true` e sinalizados na tela):
 * condições de pagamento, prazos, garantia e depoimentos. Nada disso pode ir
 * ao ar sem confirmação do cliente — 07-development-rules.md §77.
 */

export type ProductOption = {
  id: string;
  label: string;
  values: { id: string; label: string; swatch?: string; note?: string }[];
  defaultValue: string;
};

export const demoProduct = {
  breadcrumb: [
    { label: "Início", href: "#" },
    { label: "Camas retráteis", href: "#" },
    { label: "Linha Prime", href: "#" },
  ],
  name: "Cama Retrátil de Parede Prime",
  line: "Linha Prime",
  shortSpec: "Casal · 1,38 m · mecanismo de pistão a gás",
  sku: "CCVP-SH-casal-horizontal-carvalho",
  priceFull: "R$ 7.130",
  // PLACEHOLDER — condição comercial ainda não confirmada pelo cliente.
  pricePix: "R$ 6.773",
  pixNote: "à vista no PIX",
  pixSave: "Economize R$ 357",
  installments: "ou R$ 7.130 em 10x sem juros",
  promo: "Projeto de marcenaria sob medida? Fale com um consultor",
  availability: "Disponível por encomenda",
} as const;

export const productOptions: ProductOption[] = [
  {
    id: "tamanho",
    label: "Tamanho",
    defaultValue: "casal",
    values: [
      { id: "solteiro", label: "Solteiro", note: "0,88 m" },
      { id: "casal", label: "Casal", note: "1,38 m" },
      { id: "queen", label: "Queen", note: "1,58 m" },
      { id: "beliche", label: "Beliche", note: "2 camas" },
    ],
  },
  {
    id: "posicionamento",
    label: "Posicionamento",
    defaultValue: "horizontal",
    values: [
      { id: "vertical", label: "Vertical", note: "pé da cama para fora" },
      { id: "horizontal", label: "Horizontal", note: "lateral para fora" },
    ],
  },
  {
    id: "cor",
    label: "Cor",
    defaultValue: "carvalho",
    values: [
      { id: "branco", label: "Branco", swatch: "#f2efe9" },
      { id: "carvalho", label: "Carvalho", swatch: "#9a6334" },
      { id: "preto", label: "Preto", swatch: "#1b1b1b" },
      { id: "cinza", label: "Cinza", swatch: "#8b8f93" },
    ],
  },
  {
    id: "complemento",
    label: "Complemento",
    defaultValue: "nenhum",
    values: [
      { id: "nenhum", label: "Nenhum" },
      { id: "mesa", label: "Mesa articulada" },
      { id: "sofa-bracos", label: "Sofá com braços" },
      { id: "sofa-sem-bracos", label: "Sofá sem braços" },
    ],
  },
];

export type GalleryItem = {
  id: string;
  alt: string;
  desktop: { avif?: string; webp?: string; png?: string };
  mobile?: { avif: string; webp: string };
};

// Reaproveita as imagens já otimizadas do one-page — nenhuma nova peça de
// arte foi criada para a demo.
export const gallery: GalleryItem[] = [
  {
    id: "produto",
    alt: "Cama Retrátil de Parede Prime Casal, acabamento carvalho, aberta",
    desktop: { png: "/produtos/prime-casal.png" },
  },
  {
    id: "ambiente-aberto",
    alt: "Dormitório compacto com a cama retrátil aberta, pronta para a noite",
    desktop: {
      avif: "/floors/floor-01/open-desktop.avif",
      webp: "/floors/floor-01/open-desktop.webp",
    },
    mobile: {
      avif: "/floors/floor-01/open-mobile.avif",
      webp: "/floors/floor-01/open-mobile.webp",
    },
  },
  {
    id: "ambiente-fechado",
    alt: "O mesmo dormitório com a cama recolhida, liberando o piso",
    desktop: {
      avif: "/floors/floor-01/closed-desktop.avif",
      webp: "/floors/floor-01/closed-desktop.webp",
    },
    mobile: {
      avif: "/floors/floor-01/closed-mobile.avif",
      webp: "/floors/floor-01/closed-mobile.webp",
    },
  },
  {
    id: "recebendo",
    alt: "Sala integrada com a cama recolhida, ambiente pronto para receber",
    desktop: {
      avif: "/floors/floor-03/hosting.avif",
      webp: "/floors/floor-03/hosting.webp",
    },
    mobile: {
      avif: "/floors/floor-03/hosting-mobile.avif",
      webp: "/floors/floor-03/hosting-mobile.webp",
    },
  },
];

export type SpecSection = {
  id: string;
  title: string;
  summary: string;
  body: { heading?: string; text?: string; items?: string[] }[];
  placeholder?: boolean;
};

export const specSections: SpecSection[] = [
  {
    id: "descricao",
    title: "Descrição",
    summary: "Como funciona, acabamento e para quem é",
    body: [
      {
        text: "A Cama Retrátil de Parede Prime recolhe o colchão para dentro de um painel de marcenaria e devolve o piso inteiro ao ambiente. O mesmo quarto vira escritório de manhã e volta a ser quarto à noite, sem nada para desmontar.",
      },
      {
        text: "O movimento é feito por pistões a gás calibrados pelo peso do colchão: a cama desce com uma mão e sobe sozinha até travar. Sem trilhos aparentes, sem esforço e sem barulho.",
      },
      {
        heading: "O que define a linha Prime",
        items: [
          "Painel em MDF de 18 mm com acabamento em lâmina natural ou laca.",
          "Mecanismo de pistão a gás com trava de segurança nas duas posições.",
          "Estrutura dimensionada para colchão de até 30 cm de altura.",
          "Pés de apoio retráteis que acompanham a abertura, sem arrastar no piso.",
        ],
      },
    ],
  },
  {
    id: "medidas",
    title: "Medidas",
    summary: "Vão necessário, profundidade fechada e aberta",
    body: [
      {
        items: [
          "Largura do módulo — 1,52 m",
          "Altura do módulo — 2,20 m",
          "Profundidade fechada — 0,42 m",
          "Profundidade aberta — 2,18 m",
        ],
      },
      {
        text: "Confira o pé-direito e a largura do vão antes de fechar o pedido. A equipe faz essa conferência junto com você, no projeto.",
      },
    ],
    placeholder: true,
  },
  {
    id: "prazo",
    title: "Prazo e entrega",
    summary: "Produção sob medida e instalação",
    body: [
      {
        text: "Cada peça é produzida sob encomenda, na medida e no acabamento escolhidos.",
      },
      {
        text: "O prazo varia conforme a região e o acabamento. A instalação é feita por equipe própria na Grande São Paulo.",
      },
    ],
    placeholder: true,
  },
  {
    id: "importante",
    title: "Importante",
    summary: "Garantia, variação de cor e instalação",
    body: [
      {
        text: "O tom da madeira pode variar conforme a iluminação do ambiente, o lote da lâmina e a calibração da sua tela.",
      },
      {
        text: "O produto exige instalação fixada à parede. Içamento e remoção de móveis existentes não estão inclusos.",
      },
    ],
    placeholder: true,
  },
];

export type Step = { number: string; title: string; text: string };

export const purchaseSteps: Step[] = [
  {
    number: "01",
    title: "Você escolhe a configuração",
    text: "Tamanho, posicionamento, acabamento e complemento — aqui no site ou junto com um consultor, pelo WhatsApp.",
  },
  {
    number: "02",
    title: "Conferimos as medidas do seu ambiente",
    text: "Antes de produzir, revisamos o vão, o pé-direito e os acessos do imóvel. É a etapa que evita a surpresa na instalação.",
  },
  {
    number: "03",
    title: "Produção sob encomenda",
    text: "A peça é fabricada na medida e no acabamento escolhidos, com acompanhamento do consultor do começo ao fim.",
  },
  {
    number: "04",
    title: "Instalação e garantia",
    text: "Equipe própria instala, nivela e testa o mecanismo na sua casa, e explica o uso no dia da entrega.",
  },
];

export type Pairing = { name: string; detail: string; image: string };

export const pairings: Pairing[] = [
  {
    name: "Prime Solteiro",
    detail: "Solteiro — 0,88 m",
    image: "/produtos/prime-solteiro.png",
  },
  {
    name: "Prime Casal",
    detail: "Casal — 1,38 m",
    image: "/produtos/prime-casal.png",
  },
];

export type Testimonial = { quote: string; author: string; context: string };

// EXEMPLO DE LAYOUT — textos escritos para a demonstração, não são
// depoimentos reais de clientes. Substituir por avaliações verificadas
// antes de qualquer publicação.
export const testimonials: Testimonial[] = [
  {
    quote:
      "O quarto de hóspedes virou meu escritório e continua sendo quarto de hóspedes. Era exatamente isso que eu precisava em 42 m².",
    author: "Depoimento de exemplo",
    context: "Texto fictício · Prime Casal",
  },
  {
    quote:
      "A conferência de medidas antes de produzir fez diferença. Chegou e encaixou sem ajuste nenhum na obra.",
    author: "Depoimento de exemplo",
    context: "Texto fictício · Prime Casal",
  },
  {
    quote:
      "Abre e fecha com uma mão. Minha mãe usa todo dia sem precisar de ajuda.",
    author: "Depoimento de exemplo",
    context: "Texto fictício · Prime Solteiro",
  },
];
