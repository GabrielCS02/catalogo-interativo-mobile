type ProductTranslation = {
  title: string;
  description: string;
};

const productTranslations: Record<string, ProductTranslation> = {
  // ======================================================
  // CAMISAS MASCULINAS
  // ======================================================

  "Blue & Black Check Shirt": {
    title: "Camisa Xadrez Azul e Preta",
    description:
      "Camisa masculina xadrez azul e preta, confortável e estilosa. Produzida com tecido de qualidade, é adequada tanto para ocasiões casuais quanto para situações mais formais.",
  },

  "Gigabyte Aorus Men Tshirt": {
    title: "Camiseta Masculina Gigabyte Aorus",
    description:
      "Camiseta masculina casual com estampa Aorus, ideal para fãs de tecnologia e jogos que procuram conforto e um visual moderno.",
  },

  "Man Plaid Shirt": {
    title: "Camisa Masculina Xadrez",
    description:
      "Camisa masculina xadrez clássica e versátil, com modelagem confortável e estilo casual para diferentes ocasiões.",
  },

  "Man Short Sleeve Shirt": {
    title: "Camisa Masculina de Manga Curta",
    description:
      "Camisa masculina de manga curta, leve e confortável, ideal para dias mais quentes e para um visual casual.",
  },

  "Men Check Shirt": {
    title: "Camisa Masculina Xadrez Clássica",
    description:
      "Camisa masculina versátil com padrão xadrez, adequada para diferentes ocasiões e combinações.",
  },

  // ======================================================
  // CALÇADOS MASCULINOS
  // ======================================================

  "Nike Air Jordan 1 Red And Black": {
    title: "Tênis Nike Air Jordan 1 Vermelho e Preto",
    description:
      "Tênis Nike Air Jordan 1 nas cores vermelho e preto, conhecido pelo design marcante, conforto e desempenho.",
  },

  "Nike Baseball Cleats": {
    title: "Chuteira Nike para Baseball",
    description:
      "Calçado esportivo Nike desenvolvido para oferecer maior tração, estabilidade e suporte durante jogos e treinamentos.",
  },

  "Puma Future Rider Trainers": {
    title: "Tênis Puma Future Rider",
    description:
      "Tênis Puma Future Rider que combina estilo retrô com conforto moderno, ideal para uso casual no dia a dia.",
  },

  "Sports Sneakers Off White & Red": {
    title: "Tênis Esportivo Off-White e Vermelho",
    description:
      "Tênis esportivo nas cores off-white e vermelho, combinando estilo, conforto e uma aparência moderna.",
  },

  "Sports Sneakers Off White Red": {
    title: "Tênis Casual Off-White e Vermelho",
    description:
      "Tênis casual com design diferenciado nas cores off-white e vermelho, oferecendo conforto para o uso cotidiano.",
  },

  // ======================================================
  // RELÓGIOS MASCULINOS
  // ======================================================

  "Brown Leather Belt Watch": {
    title: "Relógio Masculino com Pulseira de Couro Marrom",
    description:
      "Relógio masculino com pulseira de couro marrom e design clássico, adequado para ocasiões casuais e formais.",
  },

  "Longines Master Collection": {
    title: "Relógio Longines Master Collection",
    description:
      "Relógio Longines da linha Master Collection, com acabamento sofisticado e design elegante.",
  },

  "Rolex Cellini Date Black Dial": {
    title: "Relógio Rolex Cellini com Mostrador Preto",
    description:
      "Relógio Rolex Cellini com mostrador preto, acabamento refinado e visual clássico.",
  },

  "Rolex Cellini Moonphase": {
    title: "Relógio Rolex Cellini Moonphase",
    description:
      "Relógio Rolex Cellini Moonphase com design sofisticado e detalhes elegantes para um visual refinado.",
  },

  "Rolex Datejust": {
    title: "Relógio Rolex Datejust",
    description:
      "Relógio Rolex Datejust com design clássico e acabamento de alta qualidade.",
  },

  "Rolex Submariner Watch": {
    title: "Relógio Rolex Submariner",
    description:
      "Relógio Rolex Submariner com design icônico, robusto e sofisticado.",
  },

  // ======================================================
  // BOLSAS FEMININAS
  // ======================================================

  "Blue Women's Handbag": {
    title: "Bolsa Feminina Azul",
    description:
      "Bolsa feminina azul elegante e espaçosa para o dia a dia, combinando praticidade, estilo e funcionalidade.",
  },

  "Heshe Women's Leather Bag": {
    title: "Bolsa Feminina de Couro Heshe",
    description:
      "Bolsa feminina de couro com acabamento sofisticado e alta qualidade, oferecendo elegância e versatilidade.",
  },

  "Prada Women Bag": {
    title: "Bolsa Feminina Prada",
    description:
      "Bolsa feminina Prada com design elegante e acabamento sofisticado, ideal para quem procura uma peça marcante e refinada.",
  },

  "White Faux Leather Backpack": {
    title: "Mochila Feminina Branca",
    description:
      "Mochila feminina branca em couro sintético, moderna e prática, com espaço adequado para o uso diário.",
  },

  "Women Handbag Black": {
    title: "Bolsa Feminina Preta",
    description:
      "Bolsa feminina preta com design clássico e versátil, adequada para diferentes ocasiões e combinações.",
  },

  // ======================================================
  // VESTIDOS FEMININOS
  // ======================================================

  "Black Women's Gown": {
    title: "Vestido Longo Feminino Preto",
    description:
      "Vestido longo preto elegante e atemporal, ideal para eventos formais e ocasiões especiais.",
  },

  "Corset Leather With Skirt": {
    title: "Conjunto de Corset de Couro com Saia",
    description:
      "Conjunto feminino composto por corset de couro e saia combinando, com estilo moderno e marcante.",
  },

  "Corset With Black Skirt": {
    title: "Corset com Saia Preta",
    description:
      "Conjunto feminino com corset e saia preta clássica, oferecendo um visual moderno e versátil.",
  },

  "Dress Pea": {
    title: "Vestido Feminino Estampado",
    description:
      "Vestido feminino confortável e descontraído, ideal para passeios casuais e uso no dia a dia.",
  },

  "Marni Red & Black Suit": {
    title: "Conjunto Feminino Marni Vermelho e Preto",
    description:
      "Conjunto feminino Marni nas cores vermelho e preto, com design moderno e sofisticado.",
  },

  // ======================================================
  // JOIAS FEMININAS
  // ======================================================

  "Green Crystal Earring": {
    title: "Brinco de Cristal Verde",
    description:
      "Brinco com cristal verde vibrante e design clássico, ideal para adicionar elegância a ocasiões especiais.",
  },

  "Green Oval Earring": {
    title: "Brinco Oval Verde",
    description:
      "Brinco verde com formato oval e design contemporâneo, adequado tanto para ocasiões casuais quanto formais.",
  },

  "Tropical Earring": {
    title: "Brinco Tropical",
    description:
      "Brinco inspirado em elementos tropicais, com design descontraído e marcante para complementar o visual.",
  },

  // ======================================================
  // CALÇADOS FEMININOS
  // ======================================================

  "Black & Brown Slipper": {
    title: "Sapato Feminino Preto e Marrom",
    description:
      "Sapato feminino nas cores preto e marrom, confortável e elegante para o uso casual, combinando praticidade e estilo.",
  },

  "Black & White Heel": {
    title: "Salto Feminino Preto e Branco",
    description:
      "Sapato feminino de salto nas cores preto e branco, com design elegante para diferentes ocasiões.",
  },

  "Calvin Klein Heel Shoes": {
    title: "Sapato de Salto Calvin Klein",
    description:
      "Sapato feminino Calvin Klein com salto e design sofisticado, indicado para ocasiões formais e sociais.",
  },

  "Golden Shoes Woman": {
    title: "Sapato Feminino Dourado",
    description:
      "Sapato feminino dourado com visual elegante e marcante, ideal para eventos e ocasiões especiais.",
  },

  "Pampi Shoes": {
    title: "Sapato Feminino Pampi",
    description:
      "Sapato feminino Pampi com design moderno e confortável para diferentes ocasiões.",
  },

  "Red Shoes": {
    title: "Sapato Feminino Vermelho",
    description:
      "Sapato feminino vermelho com design elegante e marcante, ideal para complementar diferentes produções.",
  },

  // ======================================================
  // RELÓGIOS FEMININOS
  // ======================================================

  "IWC Ingenieur Automatic Steel": {
    title: "Relógio Feminino IWC Ingenieur em Aço",
    description:
      "Relógio IWC Ingenieur em aço com design sofisticado, movimento automático e acabamento refinado.",
  },

  "Blue & Black Check Watch": {
    title: "Relógio Feminino Azul e Preto",
    description:
      "Relógio feminino nas cores azul e preto, combinando um visual moderno com praticidade.",
  },

  "Luxury Digital Watch": {
    title: "Relógio Digital Feminino de Luxo",
    description:
      "Relógio digital feminino com acabamento sofisticado e visual moderno.",
  },

  "Rolex Datejust Women": {
    title: "Relógio Feminino Rolex Datejust",
    description:
      "Relógio feminino Rolex Datejust com design clássico e acabamento refinado.",
  },

  "Watch Gold for Women": {
    title: "Relógio Feminino Dourado",
    description:
      "Relógio feminino dourado com design elegante, ideal para ocasiões casuais ou formais.",
  },

  "Women's Wrist Watch": {
    title: "Relógio de Pulso Feminino",
    description:
      "Relógio de pulso feminino com visual elegante e versátil para o uso diário.",
  },
};

export function getProductTranslation(
  originalTitle: string,
  originalDescription: string,
) {
  const translation = productTranslations[originalTitle];

  return {
    title: translation?.title ?? originalTitle,
    description: translation?.description ?? originalDescription,
  };
}
