/* Base local de alimentos do dia a dia, valores por 100 g.
   Fonte de referência: TACO (Tabela Brasileira de Composição de Alimentos),
   arredondados; alguns itens (salmão, atum, grão-de-bico) vêm do USDA.
   Servem para a busca responder na hora e funcionar sem internet; o que não
   estiver aqui vai para a base Open Food Facts (produtos de mercado).
   p = porção típica em gramas, u = como a pessoa fala essa porção.
   Formato: [nome, kcal, prot, carb, gord, fibra, p, u] */
var Alimentos = (function () {
  'use strict';

  var LISTA = [
    /* cereais e massas */
    ['Arroz branco cozido', 128, 2.5, 28.1, 0.2, 1.6, 100, '1 escumadeira rasa'],
    ['Arroz integral cozido', 124, 2.6, 25.8, 1.0, 2.7, 100, '1 escumadeira rasa'],
    ['Macarrão cozido', 102, 3.4, 19.9, 0.5, 1.3, 110, '1 pegador'],
    ['Aveia em flocos', 394, 13.9, 66.6, 8.5, 9.1, 30, '3 colheres de sopa'],
    ['Pão francês', 300, 8.0, 58.6, 3.1, 2.3, 50, '1 unidade'],
    ['Pão de forma integral', 253, 9.4, 49.9, 3.7, 6.9, 25, '1 fatia'],
    ['Cuscuz de milho cozido', 113, 2.2, 25.3, 0.7, 2.1, 120, '1 fatia'],
    /* leguminosas */
    ['Feijão carioca cozido', 76, 4.8, 13.6, 0.5, 8.5, 100, '1 concha'],
    ['Feijão preto cozido', 77, 4.5, 14.0, 0.5, 8.4, 100, '1 concha'],
    ['Lentilha cozida', 93, 6.3, 16.3, 0.5, 7.9, 100, '1 concha'],
    ['Grão-de-bico cozido', 164, 8.9, 27.4, 2.6, 7.6, 100, '1 concha'],
    /* carnes, aves, peixes, ovos */
    ['Peito de frango grelhado', 159, 32.0, 0, 2.5, 0, 120, '1 filé médio'],
    ['Coxa de frango cozida sem pele', 167, 26.9, 0, 5.8, 0, 90, '1 coxa'],
    ['Patinho grelhado', 219, 35.9, 0, 7.3, 0, 100, '1 bife médio'],
    ['Alcatra grelhada', 241, 31.9, 0, 11.5, 0, 100, '1 bife médio'],
    ['Carne moída refogada', 212, 26.7, 0, 10.9, 0, 80, '3 colheres de sopa'],
    ['Ovo cozido', 146, 13.3, 0.6, 9.5, 0, 50, '1 unidade'],
    ['Ovo frito', 240, 15.6, 1.2, 18.6, 0, 50, '1 unidade'],
    ['Tilápia grelhada', 128, 26.2, 0, 2.7, 0, 120, '1 filé'],
    ['Salmão grelhado', 206, 22.1, 0, 12.4, 0, 120, '1 posta'],
    ['Atum em lata (natural)', 116, 25.5, 0, 0.8, 0, 80, '1/2 lata'],
    ['Presunto fatiado', 129, 14.3, 1.4, 7.4, 0, 30, '2 fatias'],
    /* tubérculos */
    ['Batata inglesa cozida', 52, 1.2, 11.9, 0, 1.3, 130, '1 batata média'],
    ['Batata-doce cozida', 77, 0.6, 18.4, 0.1, 2.2, 130, '1 batata média'],
    ['Mandioca cozida', 125, 0.6, 30.1, 0.3, 1.6, 100, '1 pedaço'],
    /* frutas */
    ['Banana prata', 98, 1.3, 26.0, 0.1, 2.0, 70, '1 unidade'],
    ['Maçã', 56, 0.3, 15.2, 0, 1.3, 130, '1 unidade'],
    ['Laranja', 37, 1.0, 8.9, 0.1, 0.8, 180, '1 unidade'],
    ['Mamão papaia', 40, 0.5, 10.4, 0.1, 1.0, 170, '1/2 mamão'],
    ['Manga', 64, 0.4, 16.7, 0.3, 1.6, 140, '1 fatia grande'],
    ['Uva', 53, 0.7, 13.6, 0.2, 0.9, 100, '1 cacho pequeno'],
    ['Morango', 30, 0.9, 6.8, 0.3, 1.7, 100, '6 unidades'],
    ['Melancia', 33, 0.9, 8.1, 0, 0.1, 200, '1 fatia'],
    ['Abacaxi', 48, 0.9, 12.3, 0.1, 1.0, 120, '2 fatias'],
    ['Abacate', 96, 1.2, 6.0, 8.4, 6.3, 100, '4 colheres de sopa'],
    /* verduras e legumes */
    ['Alface', 11, 1.3, 1.7, 0.2, 1.8, 30, '1 prato de sobremesa'],
    ['Tomate', 15, 1.1, 3.1, 0.2, 1.2, 80, '1/2 tomate'],
    ['Cenoura crua', 34, 1.3, 7.7, 0.2, 3.2, 60, '1/2 cenoura'],
    ['Pepino', 10, 0.9, 2.0, 0.1, 1.1, 60, '1/2 pepino'],
    ['Brócolis cozido', 25, 2.1, 4.4, 0.5, 3.4, 80, '1 ramo'],
    ['Couve refogada', 90, 1.7, 8.7, 6.6, 5.7, 50, '1 escumadeira'],
    /* laticínios */
    ['Leite integral', 61, 3.2, 4.7, 3.3, 0, 200, '1 copo'],
    ['Leite desnatado', 35, 3.4, 4.9, 0.1, 0, 200, '1 copo'],
    ['Iogurte natural integral', 51, 4.1, 1.9, 3.0, 0, 170, '1 pote'],
    ['Queijo mussarela', 330, 22.6, 3.0, 25.2, 0, 20, '1 fatia'],
    ['Queijo minas frescal', 264, 17.4, 3.2, 20.2, 0, 30, '1 fatia'],
    ['Requeijão cremoso', 257, 9.6, 2.4, 23.4, 0, 30, '1 colher de sopa cheia'],
    /* gorduras, oleaginosas, doces */
    ['Manteiga', 726, 0.4, 0.1, 82.4, 0, 10, '1 colher de sobremesa'],
    ['Azeite de oliva', 884, 0, 0, 100, 0, 13, '1 colher de sopa'],
    ['Pasta de amendoim', 588, 25.0, 20.0, 50.0, 6.0, 15, '1 colher de sopa'],
    ['Castanha-do-pará', 643, 14.5, 15.1, 63.5, 7.9, 15, '3 unidades'],
    ['Amendoim torrado', 585, 23.0, 21.0, 50.0, 8.0, 30, '1 punhado'],
    ['Açúcar refinado', 387, 0.3, 99.5, 0, 0, 10, '1 colher de sobremesa'],
    ['Mel', 309, 0.4, 84.0, 0, 0, 20, '1 colher de sopa'],
    ['Chocolate ao leite', 540, 7.2, 59.4, 30.3, 2.2, 25, '3 quadradinhos'],
    ['Café sem açúcar', 1, 0.1, 0.0, 0, 0, 50, '1 xícara de cafezinho'],

    /* ovos */
    ['Ovo cru (inteiro)', 143, 13.0, 1.6, 8.9, 0, 50, '1 unidade'],
    ['Clara de ovo cozida', 52, 10.9, 0.7, 0.2, 0, 33, '1 clara'],
    ['Gema de ovo cozida', 355, 15.9, 1.6, 31.9, 0, 17, '1 gema'],
    ['Ovo de codorna cozido', 158, 13.0, 0.4, 11.1, 0, 10, '1 unidade'],
    /* frutas */
    ['Banana nanica', 92, 1.4, 23.8, 0.1, 1.9, 90, '1 unidade'],
    ['Pera', 57, 0.4, 15.2, 0.1, 3.1, 150, '1 unidade'],
    ['Kiwi', 51, 1.3, 11.5, 0.6, 2.7, 70, '1 unidade'],
    ['Melão', 29, 0.7, 7.5, 0, 0.3, 150, '1 fatia'],
    ['Goiaba vermelha', 54, 1.1, 13.0, 0.4, 6.2, 100, '1 unidade pequena'],
    ['Maracujá (polpa)', 68, 2.0, 12.3, 2.1, 1.1, 50, '1/2 maracujá'],
    ['Tangerina (mexerica)', 38, 0.8, 9.6, 0.1, 0.9, 130, '1 unidade'],
    ['Mamão formosa', 45, 0.8, 11.6, 0.1, 1.8, 170, '1 fatia'],
    ['Açaí (polpa sem açúcar)', 58, 0.8, 6.2, 3.9, 2.6, 100, '1 pacote pequeno'],
    ['Uva-passa', 299, 3.1, 79.2, 0.5, 3.7, 20, '1 punhado'],
    ['Tâmara', 282, 2.5, 75.0, 0.4, 8.0, 24, '3 unidades'],
    /* verduras e legumes */
    ['Abobrinha cozida', 15, 1.1, 3.0, 0.2, 1.4, 80, '3 colheres de sopa'],
    ['Beterraba cozida', 32, 1.3, 7.2, 0.1, 1.9, 60, '3 fatias'],
    ['Chuchu cozido', 19, 0.4, 4.8, 0, 1.0, 80, '3 colheres de sopa'],
    ['Couve-flor cozida', 23, 1.9, 4.5, 0.2, 2.1, 80, '1 ramo'],
    ['Espinafre cozido', 23, 3.0, 3.8, 0.3, 2.4, 60, '3 colheres de sopa'],
    ['Cebola crua', 39, 1.7, 8.9, 0.1, 2.2, 30, '3 rodelas'],
    ['Milho verde cozido', 96, 3.4, 21.0, 1.5, 2.4, 80, '1 espiga pequena'],
    ['Repolho cru', 17, 0.9, 3.9, 0.1, 1.9, 40, '1 prato de sobremesa'],
    /* cereais, farinhas, salgados */
    ['Tapioca (goma hidratada)', 240, 0, 60.0, 0, 0, 50, '1 tapioca pequena'],
    ['Pão de queijo', 363, 5.1, 34.2, 24.6, 0.6, 30, '1 unidade'],
    ['Farinha de mandioca', 361, 1.6, 87.9, 0.3, 6.4, 20, '1 colher de sopa cheia'],
    ['Biscoito cream cracker', 432, 10.1, 68.7, 14.4, 2.5, 18, '3 biscoitos'],
    /* proteínas */
    ['Sardinha em lata', 208, 24.6, 0, 11.5, 0, 60, '1/2 lata'],
    ['Camarão cozido', 99, 24.0, 0.2, 0.3, 0, 80, '8 unidades'],
    ['Bacon frito', 541, 37.0, 1.4, 42.0, 0, 15, '2 fatias'],
    ['Tofu', 76, 8.1, 1.9, 4.8, 0.3, 100, '1 fatia grande'],
    /* laticínios */
    ['Iogurte grego natural', 97, 9.0, 3.9, 5.0, 0, 170, '1 pote'],
    ['Queijo parmesão ralado', 431, 38.0, 4.1, 29.0, 0, 10, '1 colher de sopa'],
    ['Ricota', 140, 12.6, 3.8, 8.1, 0, 40, '1 fatia'],
    ['Cream cheese', 342, 6.0, 4.0, 34.0, 0, 20, '1 colher de sopa'],
    /* oleaginosas e sementes */
    ['Amêndoa', 579, 21.2, 21.6, 49.9, 12.5, 20, '1 punhado'],
    ['Noz', 654, 15.2, 13.7, 65.2, 6.7, 20, '3 unidades'],
    ['Castanha de caju', 553, 18.2, 30.2, 43.9, 3.3, 20, '1 punhado'],
    ['Chia', 486, 16.5, 42.1, 30.7, 34.4, 10, '1 colher de sopa'],
    ['Linhaça', 534, 18.3, 28.9, 42.2, 27.3, 10, '1 colher de sopa'],
    /* bebidas (por 100 ml, 1 ml ≈ 1 g) */
    ['Suco de laranja natural', 45, 0.7, 10.4, 0.2, 0.2, 200, '1 copo'],
    ['Refrigerante de cola', 42, 0, 10.6, 0, 0, 350, '1 lata'],
    ['Cerveja', 43, 0.5, 3.6, 0, 0, 350, '1 lata'],
    ['Água de coco', 22, 0, 5.3, 0, 0, 200, '1 copo'],
    /* fast food genérico */
    ['Batata frita (tipo fast food)', 312, 3.4, 41.0, 15.0, 3.8, 110, '1 porção média']
  ].map(function (a, i) {
    return {
      id: 'taco-' + i, origem: 'base', nome: a[0],
      kcal: a[1], prot: a[2], carb: a[3], gord: a[4], fibra: a[5],
      porcao: a[6], unidade: a[7], marca: ''
    };
  });

  /* Redes de fast food — valores POR UNIDADE VENDIDA.
     McDonald's: tabela do site oficial brasileiro (cópias de jan–set/2026 no Web Archive;
       o site quase nunca informa o peso, então esses itens contam por unidade).
     Burger King: PDF oficial "Tabela Nutricional Geral" (bk-media.burgerking.com.br, revisão jan/2024).
     Demais redes: bases de terceiros (FatSecret Brasil), marcadas como aproximadas.
     Todos conferidos: kcal ≈ 4·prot + 4·carb + 9·gord (até 15%).
     Formato: [rede, item, gramas (0 = não informado), kcal, prot, carb, gord, fibra, sódio mg,
               'o' oficial | 't' terceiros, alérgenos/composição] */
  var REDES_DADOS = [
    ["McDonald's", 'Big Mac', 0, 524, 26, 43, 27, 1.9, 928, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Quarterão com Queijo', 0, 566, 32, 39, 31, 2.8, 1052, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Duplo Quarterão', 0, 836, 52, 39, 52, 3.2, 1257, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McNífico Bacon', 0, 595, 32, 40, 34, 4, 1101, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Cheeseburger', 0, 291, 15, 30, 12, 1.7, 647, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Hamburger', 101, 242, 13, 29, 8, 1.7, 469, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Duplo Cheeseburger', 0, 428, 25, 31, 22, 2, 963, 'o', 'gluten leite carne'],
    ["McDonald's", 'Cheddar McMelt', 0, 509, 29, 33, 29, 3.2, 906, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Duplo Cheddar McMelt', 0, 854, 52, 36, 56, 4.7, 1482, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Duplo Burger Bacon', 0, 441, 27, 35, 22, 2.6, 958, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Triplo Burger', 0, 549, 34, 36, 29, 3, 1152, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Tasty Turbo 1 carne', 0, 800, 36, 41, 55, 3.9, 851, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Tasty Turbo Bacon 1 carne', 0, 888, 43, 41, 61, 4, 1358, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McChicken', 0, 403, 17, 42, 18, 3, 712, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McChicken Bacon', 0, 409, 18, 42, 19, 2.9, 778, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McChicken Duplo', 0, 665, 31, 53, 36, 4.2, 1408, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Chicken Jr.', 171, 349, 12, 43, 15, 2.4, 739, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McCrispy Chicken Deluxe', 303, 593, 32, 53, 28, 4.8, 1125, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McCrispy Chicken Legend', 0, 900, 37, 65, 55, 4.3, 1636, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McCrispy Chicken Bacon Ranch', 0, 730, 35, 65, 37, 5.4, 1567, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Chicken Cheddar McMelt', 0, 391, 19, 41, 19, 3.4, 938, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'McFish', 0, 391, 17, 39, 19, 1.9, 819, 'o', 'gluten leite ovo soja peixe'],
    ["McDonald's", 'Chicken McNuggets 4 unidades', 64, 155, 9.1, 10, 8.6, 0.77, 300, 'o', 'gluten leite soja carne'],
    ["McDonald's", 'Chicken McNuggets 6 unidades', 0, 232, 14, 16, 13, 1.2, 450, 'o', 'gluten leite soja carne'],
    ["McDonald's", 'Chicken McNuggets 10 unidades', 0, 387, 23, 26, 21, 1.9, 750, 'o', 'gluten leite soja carne'],
    ["McDonald's", 'Chicken McNuggets 15 unidades', 0, 581, 34, 39, 32, 2.9, 1126, 'o', 'gluten leite soja carne'],
    ["McDonald's", 'Batata P', 0, 171, 2, 25, 7, 2, 174, 'o', 'soja'],
    ["McDonald's", 'McFritas Média', 0, 295, 4.8, 35, 15, 4.1, 262, 'o', 'soja'],
    ["McDonald's", 'McFritas Grande', 0, 422, 6.9, 50, 22, 5.8, 375, 'o', 'soja'],
    ["McDonald's", 'McFritas Kids', 0, 92, 1.5, 11, 4.7, 1.3, 82, 'o', 'soja'],
    ["McDonald's", 'McFritas Cheddar Bacon', 0, 431, 12, 38, 26, 4.2, 996, 'o', 'leite ovo soja carne'],
    ["McDonald's", 'Casquinha Baunilha', 0, 170, 3.2, 31, 3.9, 0.37, 62, 'o', 'gluten leite'],
    ["McDonald's", 'Casquinha Mista', 0, 167, 3.3, 30, 3.9, 0.4, 62, 'o', 'gluten leite'],
    ["McDonald's", 'Sundae chocolate', 0, 302, 5.2, 45, 12, 2.8, 156, 'o', 'gluten leite soja amendoim'],
    ["McDonald's", 'Sundae caramelo', 0, 307, 5.4, 51, 9.2, 0.97, 154, 'o', 'gluten leite soja amendoim'],
    ["McDonald's", 'Sundae morango', 0, 273, 4.8, 46, 8, 0.76, 85, 'o', 'leite'],
    ["McDonald's", 'Top Sundae chocolate', 0, 396, 6.9, 60, 14, 3.1, 193, 'o', 'gluten leite soja amendoim castanhas'],
    ["McDonald's", "McFlurry M&M's chocolate", 0, 502, 6.2, 81, 17, 3.6, 196, 'o', 'gluten leite soja amendoim'],
    ["McDonald's", 'McFlurry Ovomaltine Rocks chocolate', 0, 468, 5.8, 81, 13, 3.6, 254, 'o', 'gluten leite soja castanhas'],
    ["McDonald's", 'McFlurry Ovomaltine Rocks morango', 226, 453, 5.6, 86, 9.8, 2.3, 187, 'o', 'gluten leite soja castanhas'],
    ["McDonald's", 'McShake Ovomaltine', 0, 562, 8.3, 106, 9.7, 1.9, 259, 'o', 'gluten leite soja'],
    ["McDonald's", 'McShake Morango', 0, 575, 8, 111, 11, 0, 213, 'o', 'gluten leite soja'],
    ["McDonald's", 'Torta de Maçã', 0, 205, 1.8, 29, 8.9, 1, 68, 'o', 'gluten'],
    ["McDonald's", 'Torta de Banana', 0, 198, 2.4, 26, 9.3, 1.8, 87, 'o', 'gluten'],
    ["McDonald's", 'McColosso Chocolate', 0, 265, 4.3, 48, 6.1, 1.5, 103, 'o', 'gluten leite soja'],
    ["McDonald's", 'Egg Burger', 0, 414, 22, 41, 18, 1.8, 635, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Egg Cheese Bacon', 0, 383, 20, 41, 16, 1.7, 942, 'o', 'gluten leite ovo soja carne'],
    ["McDonald's", 'Queijo Quente', 0, 314, 12, 41, 11, 1.7, 719, 'o', 'gluten leite ovo soja'],
    ["McDonald's", 'Pão de Queijo (McCafé)', 45, 136, 3.9, 15, 6.9, 0.34, 277, 'o', 'gluten leite ovo soja amendoim castanhas'],
    ["McDonald's", 'Capuccino 300 ml', 0, 119, 6.9, 17, 2.1, 3.5, 94, 'o', 'leite soja'],
    ["McDonald's", 'Café com Leite 300 ml', 0, 79, 6.4, 10, 1.4, 0.6, 113, 'o', 'leite'],
    ["McDonald's", 'Chocolate Quente 300 ml', 0, 178, 12, 24, 3.4, 2.7, 175, 'o', 'leite soja'],
    ["McDonald's", 'Coca-Cola 500 ml', 0, 209, 0, 53, 0, 0, 24, 'o', ''],
    ["McDonald's", 'Coca-Cola 300 ml', 0, 125, 0, 32, 0, 0, 15, 'o', ''],
    ["McDonald's", 'Coca-Cola Zero Açúcar 500 ml', 0, 0, 0, 0, 0, 0, 70, 'o', ''],
    ["McDonald's", 'Fanta Guaraná 500 ml', 0, 200, 0, 48, 0, 0, 46, 'o', ''],

    ['Burger King', 'Whopper', 364, 819, 39, 48, 51, 6, 1135, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Whopper Duplo', 477, 1167, 65, 48, 76, 6, 1179, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Whopper Furioso', 405, 1067, 50, 55, 64, 5, 1793, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Whopper Jr.', 202, 469, 22, 31, 27, 3, 566, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Whopper Barbecue Bacon', 216, 579, 27, 41, 33, 3, 1239, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Whopper Rodeio', 279, 765, 20, 83, 39, 7, 2233, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Whopper de Plantas', 333, 702, 26, 54, 42, 11, 1707, 'o', 'gluten leite ovo soja'],
    ['Burger King', 'Pão, Carne e Queijo', 132, 363, 21, 28, 18, 2, 379, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Cheeseburger', 158, 408, 22, 31, 20, 2, 723, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Cheeseburger Bacon', 165, 467, 27, 30, 25, 2, 958, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Cheddar', 148, 378, 19, 30, 19, 2, 525, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Cheddar Duplo', 229, 607, 35, 32, 36, 2, 690, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Big King', 266, 739, 35, 44, 46, 2, 1038, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Stacker Duplo Bacon', 249, 864, 49, 46, 53, 1, 1685, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Stacker Triplo', 493, 1675, 108, 47, 113, 4, 2274, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Mega Stacker 2.0', 409, 1311, 75, 50, 87, 4, 2117, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Mega Stacker 3.0', 587, 1913, 113, 54, 134, 4, 3212, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Mega Stacker Cheddar 2.0', 416, 1274, 73, 51, 84, 4, 2020, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'BK Original', 238, 714, 39, 32, 50, 4, 811, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Rodeio', 174, 588, 23, 50, 32, 3, 1252, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Chicken Jr.', 154, 345, 16, 35, 16, 3, 733, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'BK Chicken Crispy', 170, 406, 19, 42, 18, 1, 944, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'Chicken Duplo', 231, 591, 28, 45, 33, 4, 1339, 'o', 'gluten leite ovo soja carne'],
    ['Burger King', 'BK Chicken 4 unidades', 74, 149, 9, 13, 7, 1, 296, 'o', 'gluten leite soja carne'],
    ['Burger King', 'BK Chicken 6 unidades', 111, 223, 14, 20, 10, 1, 444, 'o', 'gluten leite soja carne'],
    ['Burger King', 'BK Chicken 10 unidades', 186, 373, 23, 33, 17, 2, 744, 'o', 'gluten leite soja carne'],
    ['Burger King', 'Batata Frita pequena', 74, 203, 3, 24, 10, 3, 360, 'o', 'gluten'],
    ['Burger King', 'Batata Frita média', 98, 346, 3, 27, 24, 5, 194, 'o', 'gluten'],
    ['Burger King', 'Batata Frita grande', 142, 389, 6, 46, 20, 6, 692, 'o', 'gluten'],
    ['Burger King', 'Balde de Batatas', 284, 778, 12, 92, 40, 12, 1384, 'o', 'gluten'],
    ['Burger King', 'Onion Rings média', 91, 319, 5, 36, 17, 4, 570, 'o', 'gluten'],
    ['Burger King', 'Onion Rings grande', 130, 455, 7, 52, 24, 5, 814, 'o', 'gluten'],
    ['Burger King', 'Batata Suprema média', 221, 368, 9, 36, 20, 3, 337, 'o', 'gluten leite carne'],
    ['Burger King', 'Casquinha de Baunilha', 119, 243, 4, 44, 6, 1, 170, 'o', 'gluten leite soja'],
    ['Burger King', 'Casquinha Mista', 129, 254, 4, 44, 7, 1, 153, 'o', 'gluten leite soja'],
    ['Burger King', 'Casquinha Recheada de Chocolate', 148, 451, 2, 77, 14, 0, 266, 'o', 'gluten leite soja'],
    ['Burger King', 'Sundae de Chocolate', 163, 368, 5, 50, 16, 1, 189, 'o', 'leite soja'],
    ['Burger King', 'Sundae de Morango', 173, 345, 5, 52, 13, 1, 129, 'o', 'leite soja'],
    ['Burger King', 'Sundae de Doce de Leite', 180, 411, 8, 59, 16, 1, 215, 'o', 'leite soja'],
    ['Burger King', 'BK Mix de Ovomaltine', 199, 505, 5, 72, 22, 1, 173, 'o', 'gluten leite soja'],
    ['Burger King', 'BK Mix de Brownie', 193, 406, 6, 60, 15, 1, 199, 'o', 'gluten leite ovo soja'],
    ['Burger King', 'Brownie de Brigadeiro', 50, 181, 3, 22, 9, 1.5, 26, 'o', 'gluten leite ovo'],
    ['Burger King', 'Shake de Chocolate', 390, 752, 6, 122, 25, 0, 511, 'o', 'leite soja'],
    ['Burger King', 'Shake de Morango', 345, 547, 6, 94, 16, 0, 330, 'o', 'leite soja'],
    ['Burger King', 'Shake de Baunilha', 306, 475, 6, 76, 16, 0, 326, 'o', 'leite soja'],
    ['Burger King', 'Baldão de Ovomaltine', 501, 1210, 12, 166, 55, 2, 456, 'o', 'gluten leite soja'],
    ['Burger King', 'Pepsi 200 ml', 0, 87, 0, 22, 0, 0, 0, 'o', ''],
    ['Burger King', 'Guaraná Antarctica 200 ml', 0, 80, 0, 20, 0, 0, 11, 'o', ''],

    ['KFC', 'Crunch Jr', 172, 498, 13.7, 34.4, 34, 0, 0, 't', 'gluten carne'],
    ['KFC', 'Sanduíche Filet Crocante', 211, 512, 24, 39, 32, 0, 0, 't', 'gluten carne'],
    ['Popeyes', 'Double Cheddar', 268, 536, 35, 51, 20, 0, 0, 't', 'gluten leite carne'],
    ['Subway', 'B.M.T. 15 cm', 225, 380, 20.3, 47.1, 12.6, 0, 0, 't', 'gluten carne'],
    ['Subway', 'Presunto e Peito de Peru 15 cm', 245, 312, 22.1, 46.5, 4.4, 0, 0, 't', 'gluten carne'],
    ['Pizza Hut', 'Super Fatia Pepperoni', 255, 617, 25, 73, 24, 0, 0, 't', 'gluten leite carne'],
    ['Pizza Hut', 'Pizza de brigadeiro (1 fatia)', 68, 198, 4, 34, 4, 0, 0, 't', 'gluten leite'],
    ["Domino's", 'Pizza Mussarela Massa Tradicional (1 fatia)', 88, 206, 8, 26, 8, 0, 0, 't', 'gluten leite'],
    ["Domino's", 'Pizza Pepperoni Média Massa Tradicional (1 fatia)', 98, 232, 10, 26, 11, 0, 0, 't', 'gluten leite carne'],
    ["Habib's", 'Esfiha de Carne', 75, 152, 5.5, 22, 4.6, 0, 0, 't', 'gluten carne'],
    ['China in Box', 'Yakisoba de Frango Júnior', 400, 604, 36.5, 79, 16.9, 0, 0, 't', 'gluten soja carne']
  ];

  /* sobremesas, sorvetes, shakes e refrigerantes com açúcar: alto em açúcar pela composição */
  var DOCE = /sundae|mcflurry|shake|casquinha|torta|colosso|mix de|brownie|bald[aã]o de|coca-cola \d|fanta|pepsi|guaran[aá]|chocolate quente|brigadeiro/i;

  /* ícone de cada item de rede pelo nome */
  function emojiRede(nome) {
    var n = nome.toLowerCase();
    if (/nuggets|bk chicken \d/.test(n)) return 'Poultry leg';
    if (/fritas|batata|balde de batatas/.test(n)) return 'French fries';
    if (/onion/.test(n)) return 'Onion';
    if (/casquinha/.test(n)) return 'Soft ice cream';
    if (/sundae|mcflurry|mix de|bald[aã]o/.test(n)) return 'Ice cream';
    if (/shake/.test(n)) return 'Bubble tea';
    if (/torta/.test(n)) return 'Pie';
    if (/brownie|colosso/.test(n)) return 'Chocolate bar';
    if (/capuccino|caf[eé] com leite|chocolate quente/.test(n)) return 'Hot beverage';
    if (/coca|fanta|pepsi|guaran/.test(n)) return 'Cup with straw';
    if (/pizza|fatia pepperoni/.test(n)) return 'Pizza';
    if (/esfiha/.test(n)) return 'Flatbread';
    if (/yakisoba/.test(n)) return 'Takeout box';
    if (/p[aã]o de queijo/.test(n)) return 'Bread';
    if (/queijo quente|15 cm|sandu[ií]che|mcfish|chicken jr|crispy|mcchicken|chicken cheddar|chicken duplo|crunch|filet/.test(n)) return 'Sandwich';
    return 'Hamburger';
  }

  var REDES = REDES_DADOS.map(function (r, i) {
    var ml = /(\d+)\s*ml/i.exec(r[1]);
    var peso = r[2] || (ml ? +ml[1] : 0);   /* bebida: 1 ml ≈ 1 g */
    var base = peso || 100;                  /* sem peso informado: valores guardados "por unidade" */
    var k = 100 / base;
    var marcas = r[10] ? r[10].split(' ') : [];
    /* sódio: ≥ 600 mg por 100 g (lupa ANVISA) ou ≥ 600 mg na unidade (~30% do limite diário de 2 g) */
    if (r[8] >= 600 || (peso && r[8] / peso * 100 >= 600)) marcas.push('sodio');
    if (DOCE.test(r[1]) && r[5] > 0) marcas.push('acucar');
    if (/leite|ovo|carne|peixe/.test(r[10])) marcas.push('animal');
    return {
      id: 'rede-' + i, origem: 'rede', conf: r[9] === 'o' ? 'oficial' : 'terceiros',
      nome: r[1], marca: r[0],
      kcal: r[3] * k, prot: r[4] * k, carb: r[5] * k, gord: r[6] * k, fibra: (r[7] || 0) * k,
      porcao: base, semPeso: !peso,
      unidade: !peso ? '1 unidade' : '1 unidade (' + peso + (ml ? ' ml' : ' g') + ')',
      marcasRede: marcas, emoji: emojiRede(r[1])
    };
  });
  REDES.forEach(function (a) { LISTA.push(a); });

  /* Ampliação da base, valores por 100 g (bebidas por 100 ml).
     Sem marcação: TACO 4ª ed. (NEPA/Unicamp), arredondados.
     "(U)": USDA FoodData Central, SR Legacy (2018), para o que a TACO não tem.
     Marcas: alérgenos e dieta pela composição; "sodio" com ≥ 600 mg/100 g;
     "acucar" em doces, frutas secas e bebidas adoçadas (lupa da ANVISA).
     Formato: [nome, kcal, prot, carb, gord, fibra, porção g, como se fala, marcas, ícone] */
  var MAIS = [
    /* frutas */
    ['Abiu', 62, 0.8, 14.9, 0.7, 1.7, 100, '1 unidade', '', ''],
    ['Acerola', 34, 0.9, 8.0, 0.2, 1.5, 100, '10 unidades', '', 'Cherries'],
    ['Polpa de acerola congelada', 22, 0.6, 5.5, 0, 0.7, 100, '1 pacote', '', 'Cherries'],
    ['Ameixa fresca', 53, 0.8, 13.9, 0, 2.4, 70, '1 unidade', '', ''],
    ['Ameixa em calda', 177, 1.0, 47.7, 0.3, 4.5, 40, '3 unidades', 'acucar', ''],
    ['Ameixa seca (U)', 240, 2.2, 63.9, 0.4, 7.1, 30, '3 unidades', 'acucar', ''],
    ['Amora-preta (U)', 43, 1.4, 9.6, 0.5, 5.3, 70, '1/2 xícara', '', 'Blueberries'],
    ['Amora do pé (U)', 43, 1.4, 9.8, 0.4, 1.7, 70, '1/2 xícara', '', 'Blueberries'],
    ['Atemoia', 97, 1.0, 25.3, 0.3, 2.1, 100, '1/2 unidade', '', ''],
    ['Banana-da-terra', 128, 1.4, 33.7, 0.2, 1.5, 100, '1/2 unidade', '', 'Banana'],
    ['Banana-da-terra cozida (U)', 121, 1.1, 29.2, 0.1, 2.6, 100, '1/2 unidade', '', 'Banana'],
    ['Banana-da-terra assada (U)', 155, 1.5, 41.4, 0.2, 2.2, 100, '1/2 unidade', '', 'Banana'],
    ['Banana maçã', 87, 1.8, 22.3, 0.1, 2.6, 60, '1 unidade', '', 'Banana'],
    ['Banana ouro', 112, 1.5, 29.3, 0.2, 2.0, 40, '1 unidade', '', 'Banana'],
    ['Banana figo', 105, 1.1, 27.8, 0.1, 2.8, 70, '1 unidade', '', 'Banana'],
    ['Banana pacova', 78, 1.2, 20.3, 0.1, 2.0, 150, '1 unidade', '', 'Banana'],
    ['Bananada (doce em barra)', 280, 2.2, 75.7, 0, 3.8, 30, '1 barrinha', 'acucar', 'Candy'],
    ['Cacau (polpa da fruta)', 74, 1.0, 19.4, 0.1, 2.2, 50, '1 porção pequena', '', ''],
    ['Cajá-manga', 46, 1.3, 11.4, 0, 2.6, 100, '1 unidade', '', ''],
    ['Polpa de cajá congelada', 26, 0.6, 6.4, 0.2, 1.4, 100, '1 pacote', '', ''],
    ['Caju (fruta)', 43, 1.0, 10.3, 0.3, 1.7, 100, '1 unidade', '', ''],
    ['Polpa de caju congelada', 37, 0.5, 9.4, 0.2, 0.8, 100, '1 pacote', '', ''],
    ['Caqui', 71, 0.4, 19.3, 0.1, 6.5, 110, '1 unidade', '', ''],
    ['Carambola', 46, 0.9, 11.5, 0.2, 2.0, 100, '1 unidade', '', ''],
    ['Cereja (U)', 63, 1.1, 16.0, 0.2, 2.1, 50, '10 unidades', '', 'Cherries'],
    ['Ciriguela (seriguela)', 76, 1.4, 18.9, 0.4, 3.9, 50, '5 unidades', '', ''],
    ['Clementina (U)', 47, 0.9, 12.0, 0.2, 1.7, 75, '1 unidade', '', 'Tangerine'],
    ['Cranberry desidratado (U)', 308, 0.2, 82.8, 1.1, 5.3, 20, '1 punhado', 'acucar', 'Cherries'],
    ['Cupuaçu', 49, 1.2, 10.4, 1.0, 3.1, 100, '1 porção', '', ''],
    ['Polpa de cupuaçu congelada', 49, 0.8, 11.4, 0.6, 1.6, 100, '1 pacote', '', ''],
    ['Damasco fresco (U)', 48, 1.4, 11.1, 0.4, 2.0, 35, '1 unidade', '', 'Peach'],
    ['Damasco seco (U)', 241, 3.4, 62.6, 0.5, 7.3, 30, '4 unidades', 'acucar', 'Peach'],
    ['Figo', 41, 1.0, 10.2, 0.2, 1.8, 50, '1 unidade', '', ''],
    ['Figo em calda', 184, 0.6, 50.3, 0.2, 2.0, 50, '1 unidade', 'acucar', ''],
    ['Figo seco (U)', 249, 3.3, 63.9, 0.9, 9.8, 30, '2 unidades', 'acucar', ''],
    ['Framboesa (U)', 52, 1.2, 11.9, 0.7, 6.5, 60, '1/2 xícara', '', ''],
    ['Fruta-do-conde (pinha)', 89, 1.5, 22.4, 0.3, 3.4, 100, '1/2 unidade', '', ''],
    ['Fruta-pão', 67, 1.1, 17.2, 0.2, 5.5, 100, '1 fatia', '', ''],
    ['Goiaba branca', 52, 0.9, 12.4, 0.5, 6.3, 100, '1 unidade pequena', '', ''],
    ['Goiabada', 269, 0.6, 74.1, 0, 3.7, 30, '1 fatia', 'acucar', 'Candy'],
    ['Goiabada cascão', 286, 0.4, 78.7, 0.1, 4.4, 30, '1 fatia', 'acucar', 'Candy'],
    ['Graviola', 62, 0.8, 15.8, 0.2, 1.9, 100, '1 porção', '', ''],
    ['Polpa de graviola congelada', 38, 0.6, 9.8, 0.1, 1.2, 100, '1 pacote', '', ''],
    ['Groselha (U)', 56, 1.4, 13.8, 0.2, 4.3, 50, '1/2 xícara', '', 'Cherries'],
    ['Jabuticaba', 58, 0.6, 15.3, 0.1, 2.3, 100, '20 unidades', '', 'Grapes'],
    ['Jaca', 88, 1.4, 22.5, 0.3, 2.4, 100, '6 bagos', '', ''],
    ['Jambo', 27, 0.9, 6.5, 0.1, 5.1, 100, '2 unidades', '', ''],
    ['Jamelão', 41, 0.5, 10.6, 0.1, 1.8, 100, '1 punhado', '', 'Grapes'],
    ['Kinkan (U)', 71, 1.9, 15.9, 0.9, 6.5, 20, '1 unidade', '', 'Tangerine'],
    ['Laranja-baía', 45, 1.0, 11.5, 0.1, 1.1, 180, '1 unidade', '', 'Tangerine'],
    ['Laranja-lima', 46, 1.1, 11.5, 0.1, 1.8, 150, '1 unidade', '', 'Tangerine'],
    ['Laranja-valência', 46, 0.8, 11.7, 0.2, 1.7, 180, '1 unidade', '', 'Tangerine'],
    ['Lichia (U)', 66, 0.8, 16.5, 0.4, 1.3, 100, '10 unidades', '', ''],
    ['Limão taiti', 32, 0.9, 11.1, 0.1, 1.2, 70, '1 unidade', '', 'Lemon'],
    ['Limão siciliano (U)', 29, 1.1, 9.3, 0.3, 2.8, 60, '1/2 unidade', '', 'Lemon'],
    ['Suco de limão', 22, 0.6, 7.3, 0.1, 0, 15, '1 colher de sopa', '', 'Lemon'],
    ['Longan (olho-de-dragão) (U)', 60, 1.3, 15.1, 0.1, 1.1, 100, '15 unidades', '', ''],
    ['Maçã argentina', 63, 0.2, 16.6, 0.2, 2.0, 130, '1 unidade', '', 'Red apple'],
    ['Maçã verde (U)', 58, 0.4, 13.6, 0.2, 2.8, 130, '1 unidade', '', 'Green apple'],
    ['Maçã desidratada (U)', 243, 0.9, 65.9, 0.3, 8.7, 30, '1 punhado', 'acucar', 'Red apple'],
    ['Manga palmer', 73, 0.4, 19.4, 0.2, 1.6, 140, '1 fatia grande', '', 'Mango'],
    ['Manga tommy', 51, 0.9, 12.8, 0.2, 2.1, 140, '1 fatia grande', '', 'Mango'],
    ['Polpa de manga congelada', 48, 0.4, 12.5, 0.2, 1.1, 100, '1 pacote', '', 'Mango'],
    ['Polpa de maracujá congelada', 39, 0.8, 9.6, 0.2, 0.5, 100, '1 pacote', '', ''],
    ['Marmelo (U)', 57, 0.4, 15.3, 0.1, 1.9, 100, '1 unidade pequena', '', 'Pear'],
    ['Melão cantalupe (U)', 34, 0.8, 8.2, 0.2, 0.9, 150, '1 fatia', '', 'Melon'],
    ['Mexerica murcote', 58, 0.9, 14.9, 0.1, 3.1, 130, '1 unidade', '', 'Tangerine'],
    ['Mirtilo (blueberry) (U)', 57, 0.7, 14.5, 0.3, 2.4, 70, '1/2 xícara', '', 'Blueberries'],
    ['Nectarina (U)', 44, 1.1, 10.6, 0.3, 1.7, 140, '1 unidade', '', 'Peach'],
    ['Nêspera', 43, 0.3, 11.5, 0, 3.0, 25, '1 unidade', '', ''],
    ['Pequi', 205, 2.3, 13.0, 18.0, 19.0, 40, '2 caroços', '', ''],
    ['Pera asiática (nashi) (U)', 42, 0.5, 10.7, 0.2, 3.6, 120, '1/2 unidade', '', 'Pear'],
    ['Pêssego', 36, 0.8, 9.3, 0, 1.4, 100, '1 unidade', '', 'Peach'],
    ['Pêssego em calda', 63, 0.7, 16.9, 0, 1.0, 80, '2 metades', 'acucar', 'Peach'],
    ['Physalis (U)', 53, 1.9, 11.2, 0.7, 0, 50, '10 unidades', '', ''],
    ['Pitanga', 41, 0.9, 10.2, 0.2, 3.2, 100, '15 unidades', '', 'Cherries'],
    ['Polpa de pitanga congelada', 19, 0.3, 4.8, 0.1, 0.7, 100, '1 pacote', '', 'Cherries'],
    ['Romã', 56, 0.4, 15.1, 0, 0.4, 100, '1/2 unidade', '', ''],
    ['Tamarindo', 276, 3.2, 72.5, 0.5, 6.4, 20, '3 vagens', '', ''],
    ['Toranja (grapefruit) (U)', 42, 0.8, 10.7, 0.1, 1.6, 120, '1/2 unidade', '', 'Tangerine'],
    ['Tucumã', 262, 2.1, 26.5, 19.1, 12.7, 30, '3 unidades', '', ''],
    ['Umbu', 37, 0.8, 9.4, 0, 2.0, 100, '5 unidades', '', ''],
    ['Uva rubi (roxa)', 49, 0.6, 12.7, 0.2, 0.9, 100, '1 cacho pequeno', '', 'Grapes'],
    ['Tâmara medjool (U)', 277, 1.8, 75.0, 0.2, 6.7, 24, '1 unidade', 'acucar', ''],
    ['Coco fresco (polpa)', 407, 3.7, 10.4, 42.0, 5.4, 30, '1 pedaço', '', 'Coconut'],
    ['Coco ralado sem açúcar (U)', 660, 6.9, 23.7, 64.5, 16.3, 10, '1 colher de sopa', '', 'Coconut'],
    ['Coco ralado adoçado (U)', 501, 2.9, 47.7, 35.5, 4.5, 10, '1 colher de sopa', 'acucar', 'Coconut'],
    ['Leite de coco', 166, 1.0, 2.2, 18.4, 0.7, 15, '1 colher de sopa', '', 'Coconut'],
    ['Açaí com xarope de guaraná', 110, 0.7, 21.5, 3.7, 1.7, 200, '1 tigela pequena', 'acucar', 'Bowl with spoon'],

    /* verduras e folhas */
    ['Acelga', 21, 1.4, 4.6, 0.1, 1.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Acelga chinesa (pak choi) (U)', 13, 1.5, 2.2, 0.2, 1.0, 50, '1 prato de sobremesa', '', 'Leafy green'],
    ['Agrião', 17, 2.7, 2.3, 0.2, 2.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Alface americana', 9, 0.6, 1.7, 0.1, 1.0, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Alface lisa', 14, 1.7, 2.4, 0.1, 2.3, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Alface roxa', 13, 0.9, 2.5, 0.2, 2.0, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Alface romana (U)', 17, 1.2, 3.3, 0.3, 2.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Almeirão', 18, 1.8, 3.3, 0.2, 2.6, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Almeirão refogado', 65, 1.7, 5.7, 4.8, 3.4, 50, '2 colheres de sopa', '', 'Leafy green'],
    ['Broto de alfafa (U)', 23, 4.0, 2.1, 0.7, 1.9, 20, '1 punhado', '', 'Seedling'],
    ['Broto de feijão (moyashi)', 39, 4.2, 7.8, 0.1, 2.0, 50, '2 colheres de sopa', '', 'Seedling'],
    ['Caruru', 34, 3.2, 6.0, 0.6, 4.5, 50, '2 colheres de sopa', '', 'Leafy green'],
    ['Catalonha refogada', 63, 2.0, 4.8, 4.8, 3.6, 50, '2 colheres de sopa', '', 'Leafy green'],
    ['Chicória (escarola)', 14, 1.1, 2.9, 0.1, 2.2, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Couve crua (salada)', 27, 2.9, 4.3, 0.5, 3.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Couve cozida sem óleo (U)', 33, 2.7, 5.7, 0.7, 4.0, 50, '2 colheres de sopa', '', 'Leafy green'],
    ['Couve kale (U)', 35, 2.9, 4.4, 1.5, 4.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Couve kale cozida (U)', 36, 2.9, 5.3, 1.2, 4.0, 50, '2 colheres de sopa', '', 'Leafy green'],
    ['Endívia (U)', 17, 1.3, 3.4, 0.2, 3.1, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Espinafre cru (U)', 23, 2.9, 3.6, 0.4, 2.2, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Espinafre refogado', 67, 2.7, 4.2, 5.4, 2.5, 60, '3 colheres de sopa', '', 'Leafy green'],
    ['Mostarda (folha)', 18, 2.1, 3.2, 0.2, 1.9, 30, '1 prato de sobremesa', '', 'Leafy green'],
    ['Repolho roxo', 31, 1.9, 7.2, 0.1, 2.0, 40, '1 prato de sobremesa', '', 'Leafy green'],
    ['Repolho roxo refogado', 42, 1.8, 7.6, 1.2, 1.8, 60, '3 colheres de sopa', '', 'Leafy green'],
    ['Rúcula', 13, 1.8, 2.2, 0.1, 1.7, 20, '1 prato de sobremesa', '', 'Leafy green'],
    ['Taioba', 34, 2.9, 5.4, 0.9, 4.5, 50, '2 colheres de sopa', '', 'Leafy green'],
    /* temperos frescos */
    ['Alho', 113, 7.0, 23.9, 0.2, 4.3, 5, '1 dente', '', 'Garlic'],
    ['Cebolinha', 20, 1.9, 3.4, 0.4, 3.6, 5, '1 colher de sopa', '', 'Herb'],
    ['Salsinha', 33, 3.3, 5.7, 0.6, 1.8, 5, '1 colher de sopa', '', 'Herb'],
    ['Manjericão', 21, 2.0, 3.6, 0.4, 3.3, 5, '10 folhas', '', 'Herb'],
    ['Gengibre (U)', 80, 1.8, 17.8, 0.8, 2.0, 5, '1 colher de chá', '', 'Ginger root'],
    ['Pimenta jalapeño (U)', 29, 0.9, 6.5, 0.4, 2.8, 15, '1 unidade', '', 'Hot pepper'],
    /* legumes */
    ['Abóbora cabotiá cozida', 48, 1.4, 10.8, 0.7, 2.5, 100, '3 colheres de sopa', '', ''],
    ['Abóbora moranga refogada', 29, 0.4, 6.0, 0.8, 1.5, 100, '3 colheres de sopa', '', ''],
    ['Abóbora cozida (U)', 20, 0.7, 4.9, 0.1, 1.1, 100, '3 colheres de sopa', '', ''],
    ['Abóbora-pescoço assada (U)', 40, 0.9, 10.5, 0.1, 3.2, 100, '3 colheres de sopa', '', ''],
    ['Abobrinha crua', 19, 1.1, 4.3, 0.1, 1.4, 80, '1/2 unidade', '', 'Cucumber'],
    ['Abobrinha refogada', 24, 1.1, 4.2, 0.8, 1.4, 80, '3 colheres de sopa', '', 'Cucumber'],
    ['Aipo (salsão)', 19, 0.8, 4.3, 0.1, 1.0, 40, '1 talo', '', 'Leafy green'],
    ['Alcachofra cozida (U)', 53, 2.9, 12.0, 0.3, 5.7, 120, '1 unidade', '', ''],
    ['Alho-poró', 32, 1.4, 6.9, 0.1, 2.5, 30, '1/2 talo', '', 'Onion'],
    ['Aspargo cru (U)', 20, 2.2, 3.9, 0.1, 2.1, 60, '5 talos', '', ''],
    ['Aspargo cozido (U)', 22, 2.4, 4.1, 0.2, 2.0, 60, '5 talos', '', ''],
    ['Berinjela cozida', 19, 0.7, 4.5, 0.1, 2.5, 80, '3 colheres de sopa', '', 'Eggplant'],
    ['Beterraba crua (ralada)', 49, 1.9, 11.1, 0.1, 3.4, 40, '2 colheres de sopa', '', ''],
    ['Brócolis cru', 26, 3.6, 4.0, 0.3, 2.9, 50, '1 ramo', '', 'Broccoli'],
    ['Cebola cozida (U)', 44, 1.4, 10.2, 0.2, 1.4, 30, '2 colheres de sopa', '', 'Onion'],
    ['Cenoura cozida', 30, 0.8, 6.7, 0.2, 2.6, 60, '3 colheres de sopa', '', 'Carrot'],
    ['Minicenoura (baby carrot) (U)', 35, 0.6, 8.2, 0.1, 2.9, 50, '5 unidades', '', 'Carrot'],
    ['Couve-de-bruxelas cozida (U)', 36, 2.6, 7.1, 0.5, 2.6, 60, '5 unidades', '', 'Broccoli'],
    ['Couve-flor crua', 23, 1.9, 4.5, 0.2, 2.4, 60, '1 ramo', '', 'Broccoli'],
    ['Erva-doce (bulbo) (U)', 31, 1.2, 7.3, 0.2, 3.1, 50, '1/2 xícara', '', ''],
    ['Ervilha fresca cozida (U)', 84, 5.4, 15.6, 0.2, 5.5, 30, '2 colheres de sopa', '', 'Pea pod'],
    ['Ervilha em lata', 74, 4.6, 13.4, 0.4, 5.1, 30, '2 colheres de sopa', '', 'Pea pod'],
    ['Ervilha-torta (U)', 42, 2.8, 7.6, 0.2, 2.6, 50, '10 vagens', '', 'Pea pod'],
    ['Jiló', 27, 1.4, 6.2, 0.2, 4.8, 50, '1 unidade', '', 'Eggplant'],
    ['Maxixe', 14, 1.4, 2.7, 0.1, 2.2, 50, '2 unidades', '', 'Cucumber'],
    ['Milho verde em lata', 98, 3.2, 17.1, 2.4, 4.6, 30, '2 colheres de sopa', '', 'Ear of corn'],
    ['Nabo', 18, 1.2, 4.1, 0.1, 2.6, 40, '1/2 xícara', '', ''],
    ['Palmito pupunha em conserva', 29, 2.5, 5.5, 0.4, 2.6, 50, '2 toletes', '', ''],
    ['Palmito juçara em conserva', 23, 1.8, 4.3, 0.4, 3.2, 50, '2 toletes', '', ''],
    ['Pimentão amarelo', 28, 1.2, 6.0, 0.4, 1.9, 30, '1/4 de pimentão', '', 'Bell pepper'],
    ['Pimentão verde', 21, 1.1, 4.9, 0.2, 2.6, 30, '1/4 de pimentão', '', 'Bell pepper'],
    ['Pimentão vermelho', 23, 1.0, 5.5, 0.1, 1.6, 30, '1/4 de pimentão', '', 'Bell pepper'],
    ['Quiabo cozido (U)', 22, 1.9, 4.5, 0.2, 2.5, 60, '3 colheres de sopa', '', ''],
    ['Rabanete', 14, 1.4, 2.7, 0.1, 2.2, 30, '3 unidades', '', ''],
    ['Seleta de legumes em lata', 57, 3.4, 12.7, 0.4, 3.1, 60, '3 colheres de sopa', '', 'Canned food'],
    ['Tomate seco (U)', 258, 14.1, 55.8, 3.0, 12.3, 15, '3 pedaços', '', 'Tomato'],
    ['Vagem crua', 25, 1.8, 5.3, 0.2, 2.4, 60, '1/2 xícara', '', 'Pea pod'],
    ['Vagem cozida (U)', 35, 1.9, 7.9, 0.3, 3.2, 60, '3 colheres de sopa', '', 'Pea pod'],
    ['Edamame (U)', 121, 11.9, 8.9, 5.2, 5.2, 80, '1/2 xícara', 'soja', 'Pea pod'],
    ['Picles de pepino (U)', 12, 0.5, 2.4, 0.3, 1.0, 30, '3 rodelas', 'sodio', 'Cucumber'],
    ['Chucrute (U)', 19, 0.9, 4.3, 0.1, 2.9, 30, '2 colheres de sopa', 'sodio', 'Leafy green'],
    ['Alga wakame (U)', 45, 3.0, 9.1, 0.6, 0.5, 20, '1 colher de sopa cheia', 'sodio', ''],
    ['Azeitona verde', 137, 0.9, 4.1, 14.2, 3.8, 15, '4 unidades', 'sodio', 'Olive'],
    ['Azeitona preta', 194, 1.2, 5.5, 20.3, 4.6, 15, '4 unidades', 'sodio', 'Olive'],
    /* cogumelos */
    ['Champignon cru (U)', 22, 3.1, 3.3, 0.3, 1.0, 50, '5 unidades', '', 'Mushroom'],
    ['Champignon cozido (U)', 28, 2.2, 5.3, 0.5, 2.2, 50, '3 colheres de sopa', '', 'Mushroom'],
    ['Shiitake cozido (U)', 56, 1.6, 14.4, 0.2, 2.1, 50, '3 colheres de sopa', '', 'Mushroom'],
    ['Cogumelo hiratake (ostra) cru (U)', 33, 3.3, 6.1, 0.4, 2.3, 50, '1/2 xícara', '', 'Mushroom'],
    ['Cogumelo portobello grelhado (U)', 29, 3.3, 4.4, 0.6, 2.2, 80, '1 unidade', '', 'Mushroom'],
    /* tubérculos e raízes */
    ['Mandioquinha (batata-baroa) cozida', 80, 0.9, 18.9, 0.2, 1.8, 100, '1 unidade média', '', 'Potato'],
    ['Cará cozido', 78, 1.5, 18.9, 0.1, 2.6, 100, '1 pedaço', '', 'Potato'],
    ['Inhame cozido (U)', 142, 0.5, 34.6, 0.1, 5.1, 100, '1 unidade média', '', 'Potato'],
    ['Batata assada com casca (U)', 93, 2.5, 21.2, 0.1, 2.2, 150, '1 batata média', '', 'Potato'],
    ['Batata-doce assada (U)', 90, 2.0, 20.7, 0.2, 3.3, 130, '1 batata média', '', 'Roasted sweet potato'],
    ['Batata sauté', 68, 1.3, 14.1, 0.9, 1.4, 100, '4 colheres de sopa', '', 'Potato'],
    ['Batata frita caseira', 267, 5.0, 35.6, 13.1, 8.1, 100, '1 porção pequena', '', 'French fries'],
    ['Batata chips (pacote)', 543, 5.6, 51.2, 36.6, 2.5, 25, '1 pacotinho', 'sodio', 'French fries'],
    ['Mandioca frita', 300, 1.4, 50.3, 11.2, 1.9, 100, '1 porção pequena', '', 'French fries'],
    ['Farofa de mandioca temperada', 406, 2.1, 80.3, 9.1, 7.8, 20, '1 colher de sopa cheia', '', 'Bowl with spoon'],

    /* cereais, pães e massas */
    ['Arroz selvagem cozido (U)', 101, 4.0, 21.3, 0.3, 1.8, 100, '1 escumadeira rasa', '', 'Cooked rice'],
    ['Quinoa cozida (U)', 120, 4.4, 21.3, 1.9, 2.8, 100, '4 colheres de sopa', '', 'Cooked rice'],
    ['Cuscuz marroquino cozido (U)', 112, 3.8, 23.2, 0.2, 1.4, 100, '4 colheres de sopa', 'gluten', 'Cooked rice'],
    ['Trigo para quibe cozido (bulgur) (U)', 83, 3.1, 18.6, 0.2, 4.5, 100, '4 colheres de sopa', 'gluten', 'Cooked rice'],
    ['Cevadinha cozida (U)', 123, 2.3, 28.2, 0.4, 3.8, 100, '4 colheres de sopa', 'gluten', 'Cooked rice'],
    ['Painço cozido (U)', 119, 3.5, 23.7, 1.0, 1.3, 100, '4 colheres de sopa', '', 'Cooked rice'],
    ['Trigo sarraceno cozido (U)', 92, 3.4, 19.9, 0.6, 2.7, 100, '4 colheres de sopa', '', 'Cooked rice'],
    ['Amaranto cozido (U)', 102, 3.8, 18.7, 1.6, 2.1, 100, '4 colheres de sopa', '', 'Cooked rice'],
    ['Granola caseira (U)', 489, 13.7, 53.9, 24.3, 8.9, 40, '4 colheres de sopa', 'gluten castanhas acucar', 'Bowl with spoon'],
    ['Flocos de milho com açúcar', 377, 4.7, 88.8, 0.7, 2.1, 30, '1 xícara', 'acucar', 'Bowl with spoon'],
    ['Flocos de milho sem açúcar', 365, 7.2, 83.8, 1.0, 4.1, 30, '1 xícara', 'sodio', 'Bowl with spoon'],
    ['Farinha láctea', 415, 11.9, 77.8, 5.8, 1.9, 30, '3 colheres de sopa', 'gluten leite acucar', 'Bowl with spoon'],
    ['Canjica com leite', 113, 2.4, 23.6, 1.2, 1.2, 150, '1 tigela pequena', 'leite acucar', 'Bowl with spoon'],
    ['Curau de milho', 78, 2.4, 13.9, 1.6, 0.5, 100, '1 tigela pequena', 'leite', 'Custard'],
    ['Pamonha', 171, 2.6, 30.7, 4.8, 2.4, 150, '1 unidade', '', 'Ear of corn'],
    ['Polenta cozida', 103, 2.3, 23.3, 0.3, 2.4, 100, '2 fatias', '', 'Ear of corn'],
    ['Fubá', 354, 7.2, 78.9, 1.9, 4.7, 30, '2 colheres de sopa', '', 'Ear of corn'],
    ['Amido de milho (maisena)', 361, 0.6, 87.1, 0, 0.7, 10, '1 colher de sopa', '', 'Ear of corn'],
    ['Farinha de trigo', 361, 9.8, 75.1, 1.4, 2.3, 30, '2 colheres de sopa', 'gluten', 'Bread'],
    ['Pão de forma branco (U)', 266, 8.9, 49.4, 3.3, 2.7, 25, '1 fatia', 'gluten', 'Bread'],
    ['Pão de forma de aveia', 343, 12.4, 59.6, 5.7, 6.0, 25, '1 fatia', 'gluten sodio', 'Bread'],
    ['Pão de milho de forma', 292, 8.3, 56.4, 3.1, 4.3, 25, '1 fatia', 'gluten', 'Bread'],
    ['Pão sovado', 311, 8.4, 61.5, 2.8, 2.4, 50, '1 unidade', 'gluten', 'Bread'],
    ['Pão sírio (U)', 275, 9.1, 55.7, 1.2, 2.2, 60, '1 unidade', 'gluten', 'Flatbread'],
    ['Tortilha de trigo (wrap) (U)', 306, 8.2, 49.4, 8.0, 3.5, 40, '1 unidade', 'gluten sodio', 'Flatbread'],
    ['Torrada', 377, 10.5, 74.6, 3.3, 3.4, 15, '2 unidades', 'gluten sodio', 'Bread'],
    ['Biscoito de polvilho', 438, 1.3, 80.5, 12.2, 1.2, 15, '1 punhado', '', 'Cookie'],
    ['Biscoito maisena', 443, 8.1, 75.2, 12.0, 2.1, 20, '4 biscoitos', 'gluten acucar', 'Cookie'],
    ['Biscoito recheado de chocolate', 472, 6.4, 70.5, 19.6, 3.0, 30, '3 biscoitos', 'gluten leite soja acucar', 'Cookie'],
    ['Biscoito recheado de morango', 471, 5.7, 71.0, 19.6, 1.5, 30, '3 biscoitos', 'gluten leite soja acucar', 'Cookie'],
    ['Biscoito wafer de chocolate', 503, 5.6, 67.5, 24.7, 1.8, 30, '4 biscoitos', 'gluten leite soja acucar', 'Cookie'],
    ['Pipoca (com óleo, sem sal)', 448, 9.9, 70.3, 15.9, 14.3, 25, '1 saquinho (3 xícaras)', '', 'Popcorn'],
    ['Lasanha (massa cozida)', 164, 5.8, 32.5, 1.2, 1.6, 100, '1 escumadeira', 'gluten ovo', 'Spaghetti'],
    ['Macarrão instantâneo', 436, 8.8, 62.4, 17.2, 5.6, 80, '1 pacote', 'gluten sodio', 'Spaghetti'],
    ['Nhoque de batata', 181, 5.9, 36.8, 1.9, 1.8, 150, '1 prato raso', 'gluten ovo', 'Spaghetti'],
    ['Pizza de mussarela (U)', 268, 10.4, 29.0, 12.3, 2.2, 110, '1 fatia', 'gluten leite', 'Pizza'],
    ['Bolo de chocolate', 410, 6.2, 54.7, 18.5, 1.4, 60, '1 fatia', 'gluten leite ovo acucar', 'Shortcake'],
    ['Bolo de milho', 311, 4.8, 45.1, 12.4, 0.7, 60, '1 fatia', 'gluten leite ovo acucar', 'Shortcake'],
    ['Bolo de coco', 333, 5.7, 52.3, 11.3, 1.1, 60, '1 fatia', 'gluten leite ovo acucar', 'Shortcake'],
    ['Bolo de aipim (mandioca)', 324, 4.4, 47.9, 12.7, 0.7, 60, '1 fatia', 'leite ovo acucar', 'Shortcake'],

    /* salgados e pratos prontos */
    ['Coxinha de frango', 283, 9.6, 34.5, 11.8, 5.0, 80, '1 unidade média', 'gluten leite carne', 'Dumpling'],
    ['Pastel de carne', 388, 10.1, 43.8, 20.1, 1.0, 80, '1 unidade', 'gluten carne sodio', 'Dumpling'],
    ['Pastel de queijo', 422, 8.7, 48.1, 22.7, 0.9, 80, '1 unidade', 'gluten leite sodio', 'Dumpling'],
    ['Empada de frango', 358, 6.9, 47.5, 15.6, 2.2, 50, '1 unidade', 'gluten leite ovo carne', 'Pie'],
    ['Croquete de carne', 347, 16.9, 18.1, 22.7, 0, 40, '1 unidade', 'gluten ovo carne sodio', 'Falafel'],
    ['Quibe frito', 254, 14.9, 12.3, 15.8, 0, 50, '1 unidade', 'gluten carne sodio', 'Falafel'],
    ['Quibe assado', 136, 14.6, 12.9, 2.7, 1.9, 100, '1 pedaço', 'gluten carne', 'Falafel'],
    ['Bolinho de arroz', 274, 8.0, 41.7, 8.3, 2.7, 60, '2 unidades', 'gluten leite ovo', 'Falafel'],
    ['Acarajé', 289, 8.3, 19.1, 19.9, 9.4, 100, '1 unidade', 'crustaceo', 'Falafel'],
    ['Tapioca com manteiga', 348, 0.1, 63.6, 10.9, 0, 70, '1 tapioca média', 'leite', 'Flatbread'],
    ['Omelete de queijo', 268, 15.6, 0.4, 22.0, 0, 120, '1 omelete (2 ovos)', 'ovo leite', 'Cooking'],
    ['Ovo mexido (U)', 149, 10.0, 1.6, 11.0, 0, 60, '1 ovo', 'ovo leite', 'Cooking'],
    ['Feijoada', 117, 8.7, 11.6, 6.5, 5.1, 200, '1 concha cheia', 'carne', 'Pot of food'],
    ['Feijão tropeiro', 152, 10.2, 19.6, 6.8, 3.6, 100, '1 escumadeira', 'carne ovo', 'Pot of food'],
    ['Baião de dois', 136, 6.2, 20.4, 3.2, 5.1, 150, '1 escumadeira cheia', 'carne leite', 'Pot of food'],
    ['Arroz carreteiro', 154, 10.8, 11.6, 7.1, 1.5, 150, '1 escumadeira cheia', 'carne sodio', 'Cooked rice'],
    ['Estrogonofe de carne', 173, 15.0, 3.0, 10.8, 0, 150, '1 concha', 'carne leite', 'Curry rice'],
    ['Estrogonofe de frango', 157, 17.6, 2.6, 8.0, 0, 150, '1 concha', 'carne leite', 'Curry rice'],
    ['Macarrão à bolonhesa', 120, 4.9, 22.5, 0.9, 0.8, 200, '1 prato raso', 'gluten carne', 'Spaghetti'],
    ['Yakisoba caseiro', 113, 7.5, 18.3, 2.6, 1.1, 200, '1 prato raso', 'gluten soja carne sodio', 'Takeout box'],
    ['Bife a cavalo', 291, 23.7, 0, 21.1, 0, 150, '1 bife com ovo', 'carne ovo', 'Cut of meat'],
    ['Charuto de repolho', 78, 6.8, 10.1, 1.1, 1.5, 150, '2 unidades', 'carne', 'Burrito'],
    ['Dobradinha', 125, 19.8, 0, 4.4, 0, 150, '1 concha', 'carne', 'Pot of food'],
    ['Vaca atolada', 145, 5.1, 10.1, 9.3, 2.3, 200, '1 concha cheia', 'carne', 'Pot of food'],
    ['Virado à paulista', 307, 10.2, 14.1, 25.6, 2.2, 200, '1 prato raso', 'carne ovo', 'Shallow pan of food'],
    ['Quibebe', 86, 8.6, 6.6, 2.7, 1.7, 150, '1 concha', 'carne', 'Pot of food'],
    ['Barreado', 165, 18.3, 0.2, 9.5, 0.1, 200, '1 concha cheia', 'carne', 'Pot of food'],
    ['Maniçoba', 134, 10.0, 3.4, 8.7, 2.2, 200, '1 concha cheia', 'carne', 'Pot of food'],
    ['Sarapatel', 123, 18.5, 1.1, 4.4, 0, 150, '1 concha', 'carne', 'Pot of food'],
    ['Vatapá', 255, 6.0, 9.7, 23.2, 1.7, 100, '3 colheres de sopa', 'crustaceo gluten amendoim castanhas sodio', 'Shallow pan of food'],
    ['Tacacá', 47, 7.0, 3.4, 0.4, 0.2, 300, '1 cuia', 'crustaceo sodio', 'Bowl with spoon'],
    ['Camarão à baiana', 101, 7.9, 3.2, 6.0, 0.4, 150, '1 concha', 'crustaceo', 'Shrimp'],
    ['Cuscuz paulista', 142, 2.6, 22.5, 4.6, 2.4, 100, '1 fatia', 'peixe ovo', ''],
    ['Salada de legumes no vapor', 35, 2.0, 7.1, 0.3, 2.5, 100, '1 prato de sobremesa', '', 'Green salad'],
    ['Salada de legumes com maionese', 96, 1.0, 8.9, 7.0, 2.2, 100, '3 colheres de sopa', 'ovo', 'Green salad'],
    ['Salpicão de frango', 148, 13.9, 4.6, 7.8, 0.4, 100, '3 colheres de sopa', 'carne ovo', 'Green salad'],
    ['Tabule', 58, 2.0, 10.6, 1.2, 2.1, 100, '3 colheres de sopa', 'gluten', 'Green salad'],
    ['Homus (pasta de grão-de-bico) (U)', 237, 7.8, 15.0, 17.8, 5.5, 30, '2 colheres de sopa', '', 'Bowl with spoon'],

    /* leguminosas */
    ['Feijão fradinho cozido', 78, 5.1, 13.5, 0.6, 7.5, 100, '1 concha', '', 'Beans'],
    ['Feijão jalo cozido', 93, 6.1, 16.5, 0.5, 13.9, 100, '1 concha', '', 'Beans'],
    ['Feijão rajado cozido', 85, 5.5, 15.3, 0.4, 9.3, 100, '1 concha', '', 'Beans'],
    ['Feijão rosinha cozido', 68, 4.5, 11.8, 0.5, 4.8, 100, '1 concha', '', 'Beans'],
    ['Feijão roxo cozido', 77, 5.7, 12.9, 0.5, 11.5, 100, '1 concha', '', 'Beans'],
    ['Tremoço em conserva', 121, 11.1, 12.4, 3.8, 14.4, 30, '1 punhado', 'sodio', 'Beans'],
    ['Leite de soja (bebida de soja)', 39, 2.4, 4.3, 1.6, 0.4, 200, '1 copo', 'soja', 'Glass of milk'],
    ['Tempeh (U)', 192, 20.3, 7.6, 10.8, 0, 100, '1 fatia grande', 'soja', ''],

    /* carnes */
    ['Picanha grelhada', 289, 26.4, 0, 19.5, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Picanha sem gordura grelhada', 239, 31.9, 0, 11.3, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Contrafilé grelhado', 278, 32.4, 0, 15.5, 0, 100, '1 bife médio', 'carne', 'Cut of meat'],
    ['Contrafilé sem gordura grelhado', 194, 35.9, 0, 4.5, 0, 100, '1 bife médio', 'carne', 'Cut of meat'],
    ['Filé mignon grelhado', 220, 32.8, 0, 8.8, 0, 100, '1 medalhão', 'carne', 'Cut of meat'],
    ['Maminha grelhada', 153, 30.7, 0, 2.4, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Fraldinha cozida', 338, 24.2, 0, 26.0, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Costela bovina assada', 373, 28.8, 0, 27.7, 0, 100, '1 pedaço', 'carne', 'Meat on bone'],
    ['Cupim assado', 330, 28.6, 0, 23.0, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Coxão mole cozido', 219, 32.4, 0, 8.9, 0, 100, '1 bife médio', 'carne', 'Cut of meat'],
    ['Coxão duro cozido', 217, 31.9, 0, 8.9, 0, 100, '1 bife médio', 'carne', 'Cut of meat'],
    ['Lagarto cozido', 223, 32.9, 0, 9.1, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Músculo cozido', 194, 31.2, 0, 6.7, 0, 100, '3 pedaços', 'carne', 'Cut of meat'],
    ['Acém cozido', 215, 27.3, 0, 10.9, 0, 100, '3 pedaços', 'carne', 'Cut of meat'],
    ['Fígado bovino grelhado', 225, 29.9, 4.2, 9.0, 0, 100, '1 bife médio', 'carne', 'Cut of meat'],
    ['Língua bovina cozida', 315, 21.4, 0, 24.8, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Carne-seca cozida', 313, 26.9, 0, 21.9, 0, 60, '3 colheres de sopa', 'carne sodio', 'Cut of meat'],
    ['Charque cozido', 263, 36.4, 0, 11.9, 0, 60, '3 colheres de sopa', 'carne sodio', 'Cut of meat'],
    ['Bife à milanesa', 352, 20.6, 12.2, 24.0, 0.4, 100, '1 bife médio', 'gluten ovo carne', 'Cut of meat'],
    ['Almôndega frita', 272, 18.2, 14.3, 15.8, 0, 60, '3 unidades', 'gluten carne sodio', 'Falafel'],
    ['Hambúrguer bovino grelhado', 210, 13.2, 11.3, 12.4, 0, 56, '1 unidade', 'carne sodio', 'Hamburger'],
    ['Frango desfiado (peito cozido)', 163, 31.5, 0, 3.2, 0, 60, '3 colheres de sopa', 'carne', 'Poultry leg'],
    ['Peito de frango assado com pele', 212, 33.4, 0, 7.6, 0, 120, '1 filé médio', 'carne', 'Poultry leg'],
    ['Coxa de frango assada com pele', 215, 28.5, 0.1, 10.4, 0, 90, '1 coxa', 'carne', 'Poultry leg'],
    ['Sobrecoxa de frango assada com pele', 260, 28.7, 0, 15.2, 0, 100, '1 sobrecoxa', 'carne', 'Poultry leg'],
    ['Sobrecoxa de frango assada sem pele', 233, 29.2, 0, 12.0, 0, 100, '1 sobrecoxa', 'carne', 'Poultry leg'],
    ['Frango assado sem pele', 187, 28.0, 0, 7.5, 0, 100, '1 pedaço', 'carne', 'Poultry leg'],
    ['Coração de frango grelhado', 207, 22.4, 0.6, 12.1, 0, 50, '5 unidades', 'carne', 'Poultry leg'],
    ['Filé de frango à milanesa', 221, 28.5, 7.5, 7.8, 1.1, 120, '1 filé médio', 'gluten ovo carne', 'Poultry leg'],
    ['Peito de peru assado (U)', 147, 30.1, 0, 2.1, 0, 30, '2 fatias', 'carne', 'Poultry leg'],
    ['Peru assado', 163, 26.2, 0, 5.7, 0, 100, '1 fatia grossa', 'carne sodio', 'Poultry leg'],
    ['Bisteca de porco grelhada', 280, 28.9, 0, 17.4, 0, 100, '1 bisteca', 'carne', 'Meat on bone'],
    ['Lombo de porco assado', 210, 35.7, 0, 6.4, 0, 100, '2 fatias', 'carne', 'Cut of meat'],
    ['Pernil assado', 262, 32.1, 0, 13.9, 0, 100, '2 fatias', 'carne', 'Meat on bone'],
    ['Costela de porco assada', 402, 30.2, 0, 30.3, 0, 100, '1 pedaço', 'carne', 'Meat on bone'],
    ['Torresmo (toucinho frito)', 697, 27.3, 0, 64.3, 0, 20, '3 pedaços', 'carne', 'Bacon'],
    ['Linguiça de porco grelhada', 297, 23.2, 0, 21.9, 0, 50, '1 gomo', 'carne sodio', 'Hot dog'],
    ['Linguiça de frango grelhada', 244, 18.2, 0, 18.4, 0, 50, '1 gomo', 'carne sodio', 'Hot dog'],
    ['Mortadela', 269, 12.0, 5.8, 21.6, 0, 15, '1 fatia', 'carne sodio', 'Bacon'],
    ['Salame', 398, 25.8, 2.9, 30.6, 0, 15, '5 fatias finas', 'carne sodio', 'Bacon'],
    ['Apresuntado', 129, 13.4, 2.9, 6.7, 0, 30, '2 fatias', 'carne sodio', 'Bacon'],
    ['Presunto magro (sem capa de gordura)', 94, 14.3, 2.1, 2.7, 0, 30, '2 fatias', 'carne sodio', 'Bacon'],

    /* peixes e frutos do mar */
    ['Merluza assada', 122, 26.6, 0, 0.9, 0, 120, '1 filé', 'peixe', 'Fish'],
    ['Merluza frita', 192, 26.9, 0, 8.5, 0, 120, '1 filé', 'peixe', 'Fish'],
    ['Pescada frita', 154, 28.6, 0, 3.6, 0, 120, '1 filé', 'peixe', 'Fish'],
    ['Pescada à milanesa', 283, 21.4, 5.0, 19.1, 0, 120, '1 filé', 'peixe gluten', 'Fish'],
    ['Abadejo grelhado', 130, 27.6, 0, 1.3, 0, 120, '1 filé', 'peixe', 'Fish'],
    ['Cação cozido', 116, 25.6, 0, 0.7, 0, 120, '1 posta', 'peixe', 'Fish'],
    ['Corvina assada', 147, 26.8, 0, 3.6, 0, 120, '1 posta', 'peixe', 'Fish'],
    ['Pintado grelhado', 152, 30.8, 0, 2.3, 0, 120, '1 posta', 'peixe', 'Fish'],
    ['Sardinha assada', 164, 32.2, 0, 3.0, 0, 80, '2 unidades', 'peixe', 'Fish'],
    ['Sardinha frita', 257, 33.4, 0, 12.7, 0, 80, '2 unidades', 'peixe', 'Fish'],
    ['Manjuba frita', 349, 30.1, 0, 24.5, 0, 80, '1 porção pequena', 'peixe', 'Fish'],
    ['Bacalhau refogado', 140, 24.0, 1.2, 3.6, 0, 120, '1 porção', 'peixe sodio', 'Fish'],
    ['Atum em lata (em óleo)', 166, 26.2, 0, 6.0, 0, 80, '1/2 lata', 'peixe', 'Canned food'],
    ['Atum cru (sashimi)', 118, 25.7, 0, 0.9, 0, 50, '5 fatias', 'peixe', 'Sushi'],
    ['Salmão cru (sashimi)', 170, 19.3, 0, 9.7, 0, 50, '5 fatias', 'peixe', 'Sushi'],
    ['Camarão frito', 231, 18.4, 2.9, 15.6, 0, 80, '8 unidades', 'crustaceo', 'Fried shrimp'],
    ['Caranguejo cozido', 83, 18.5, 0, 0.4, 0, 100, '1 unidade', 'crustaceo', 'Crab'],

    /* leite e derivados */
    ['Iogurte natural desnatado', 42, 3.8, 5.8, 0.3, 0, 170, '1 pote', 'leite', 'Bowl with spoon'],
    ['Iogurte de morango', 70, 2.7, 9.7, 2.3, 0.2, 170, '1 pote', 'leite', 'Bowl with spoon'],
    ['Leite fermentado', 70, 1.9, 15.7, 0.1, 0, 80, '1 frasco', 'leite acucar', 'Glass of milk'],
    ['Bebida láctea', 55, 2.1, 7.6, 1.9, 0.3, 200, '1 copo', 'leite', 'Glass of milk'],
    ['Leite achocolatado', 83, 2.1, 14.2, 2.2, 0.6, 200, '1 caixinha', 'leite acucar', 'Beverage box'],
    ['Leite de cabra', 66, 3.1, 5.2, 3.8, 0, 200, '1 copo', 'leite', 'Glass of milk'],
    ['Leite em pó integral', 497, 25.4, 39.2, 26.9, 0, 26, '2 colheres de sopa', 'leite', 'Glass of milk'],
    ['Leite condensado', 313, 7.7, 57.0, 6.7, 0, 20, '1 colher de sopa', 'leite acucar', 'Jar'],
    ['Creme de leite', 222, 1.5, 4.5, 22.5, 0, 15, '1 colher de sopa', 'leite', 'Glass of milk'],
    ['Queijo prato', 360, 22.7, 1.9, 29.1, 0, 20, '1 fatia', 'leite', 'Cheese wedge'],
    ['Queijo minas meia cura', 321, 21.2, 3.6, 24.6, 0, 30, '1 fatia', 'leite', 'Cheese wedge'],
    ['Queijo cottage (U)', 81, 10.5, 4.8, 2.3, 0, 30, '2 colheres de sopa', 'leite', 'Cheese wedge'],
    ['Petit suisse', 121, 5.8, 18.5, 2.8, 0, 45, '1 potinho', 'leite acucar', 'Bowl with spoon'],
    ['Sorvete de creme (U)', 207, 3.5, 23.6, 11.0, 0.7, 60, '1 bola', 'leite acucar', 'Ice cream'],

    /* óleos, sementes e castanhas */
    ['Óleo de soja', 884, 0, 0, 100, 0, 13, '1 colher de sopa', 'soja', ''],
    ['Óleo de canola', 884, 0, 0, 100, 0, 13, '1 colher de sopa', '', ''],
    ['Óleo de coco (U)', 892, 0, 0, 99.1, 0, 13, '1 colher de sopa', '', 'Coconut'],
    ['Azeite de dendê', 884, 0, 0, 100, 0, 13, '1 colher de sopa', '', ''],
    ['Margarina', 595, 0, 0, 67.2, 0, 10, '1 colher de sobremesa', '', 'Butter'],
    ['Maionese', 302, 0.6, 7.9, 30.5, 0, 12, '1 colher de sopa', 'ovo sodio', 'Jar'],
    ['Gergelim', 584, 21.2, 21.6, 50.4, 11.9, 10, '1 colher de sopa', '', 'Seedling'],
    ['Tahine (pasta de gergelim) (U)', 595, 17.0, 21.2, 53.8, 9.3, 15, '1 colher de sopa', '', 'Jar'],
    ['Semente de abóbora (U)', 559, 30.2, 10.7, 49.1, 6.0, 15, '1 colher de sopa cheia', '', 'Seedling'],
    ['Semente de girassol (U)', 584, 20.8, 20.0, 51.5, 8.6, 15, '1 colher de sopa cheia', '', 'Seedling'],
    ['Pistache (U)', 560, 20.2, 27.2, 45.3, 10.6, 20, '1 punhado', 'castanhas', 'Chestnut'],
    ['Avelã (U)', 628, 15.0, 16.7, 60.8, 9.7, 20, '1 punhado', 'castanhas', 'Chestnut'],
    ['Macadâmia (U)', 718, 7.9, 13.8, 75.8, 8.6, 20, '1 punhado', 'castanhas', 'Chestnut'],
    ['Bebida de amêndoas sem açúcar (U)', 15, 0.4, 1.3, 1.0, 0.2, 200, '1 copo', 'castanhas', 'Glass of milk'],
    ['Pinhão cozido', 174, 3.0, 43.9, 0.7, 15.6, 50, '10 unidades', '', 'Chestnut'],
    ['Pupunha cozida', 219, 2.5, 29.6, 12.8, 4.3, 50, '2 unidades', '', ''],

    /* doces */
    ['Achocolatado em pó', 401, 4.2, 91.2, 2.2, 3.9, 20, '2 colheres de sopa', 'acucar', 'Chocolate bar'],
    ['Cacau em pó (U)', 228, 19.6, 57.9, 13.7, 37.0, 5, '1 colher de sopa', '', 'Chocolate bar'],
    ['Chocolate meio amargo', 475, 4.9, 62.4, 29.9, 4.9, 25, '3 quadradinhos', 'leite acucar', 'Chocolate bar'],
    ['Chocolate ao leite com castanha', 559, 7.4, 55.4, 34.2, 2.5, 25, '3 quadradinhos', 'leite castanhas acucar', 'Chocolate bar'],
    ['Açúcar mascavo', 369, 0.8, 94.4, 0.1, 0, 10, '1 colher de sobremesa', 'acucar', 'Honey pot'],
    ['Melado de cana', 297, 0, 76.6, 0, 0, 20, '1 colher de sopa', 'acucar', 'Honey pot'],
    ['Rapadura', 352, 1.0, 90.8, 0.1, 0, 25, '1 pedaço', 'acucar', 'Candy'],
    ['Doce de leite', 306, 5.5, 59.5, 6.0, 0, 20, '1 colher de sopa', 'leite acucar', 'Jar'],
    ['Doce de abóbora', 199, 0.9, 54.6, 0.2, 2.3, 40, '2 colheres de sopa', 'acucar', 'Jar'],
    ['Marmelada', 257, 0.4, 70.8, 0.1, 4.1, 30, '1 fatia', 'acucar', 'Candy'],
    ['Cocada', 449, 1.1, 81.4, 13.6, 3.6, 30, '1 unidade', 'acucar', 'Candy'],
    ['Quindim', 411, 4.7, 46.3, 24.4, 3.2, 50, '1 unidade', 'ovo acucar', 'Custard'],
    ['Maria-mole', 301, 3.8, 73.6, 0.2, 0.7, 30, '1 unidade', 'animal acucar', 'Candy'],
    ['Paçoca', 487, 16.0, 52.4, 26.1, 7.3, 22, '1 unidade', 'amendoim acucar', 'Peanuts'],
    ['Pé de moleque', 503, 13.2, 54.7, 28.0, 3.4, 25, '1 unidade', 'amendoim acucar', 'Peanuts'],

    /* bebidas (por 100 ml) */
    ['Suco de laranja-lima', 39, 0.7, 9.2, 0.1, 0.4, 200, '1 copo', '', 'Tropical drink'],
    ['Suco de uva integral', 58, 0, 14.7, 0, 0.2, 200, '1 copo', 'acucar', 'Tropical drink'],
    ['Caldo de cana', 65, 0, 18.2, 0, 0.1, 300, '1 copo grande', 'acucar', 'Tropical drink'],
    ['Chá mate', 3, 0, 0.6, 0.1, 0, 200, '1 copo', '', 'Teacup without handle'],
    ['Chá preto', 2, 0, 0.6, 0, 0, 200, '1 xícara', '', 'Teacup without handle'],
    ['Chá de erva-doce', 1, 0, 0.4, 0, 0, 200, '1 xícara', '', 'Teacup without handle'],
    ['Bebida isotônica', 26, 0, 6.4, 0, 0, 500, '1 garrafa', '', 'Cup with straw'],
    ['Refrigerante de guaraná', 39, 0, 10.0, 0, 0, 350, '1 lata', 'acucar', 'Cup with straw'],
    ['Refrigerante de laranja', 46, 0, 11.8, 0, 0, 350, '1 lata', 'acucar', 'Cup with straw'],
    ['Refrigerante de limão', 40, 0, 10.3, 0, 0, 350, '1 lata', 'acucar', 'Cup with straw'],
    ['Água tônica', 31, 0, 8.0, 0, 0, 350, '1 lata', 'acucar', 'Cup with straw'],
    ['Cachaça', 216, 0, 0, 0, 0, 50, '1 dose', 'alcool', 'Tumbler glass'],

    /* milkshakes. De lanchonete: USDA. Caseiros: calculados pela receita base
       (2 bolas de sorvete de creme, 120 g + 150 ml de leite integral) mais o sabor:
       chocolate 2 c. sopa de achocolatado (20 g); morango 100 g da fruta;
       doce de leite 20 g; paçoca 1 unidade (22 g); banana prata 70 g;
       café 50 ml + 10 g de açúcar; maracujá 50 g de polpa + 10 g de açúcar */
    ['Milkshake de chocolate (lanchonete) (U)', 119, 3.1, 21.2, 2.7, 0.3, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake de baunilha (lanchonete) (U)', 112, 3.9, 17.8, 3.0, 0, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake de morango (lanchonete) (U)', 113, 3.4, 18.9, 2.8, 0.4, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de baunilha (creme)', 126, 3.3, 13.1, 6.7, 0.3, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de chocolate', 145, 3.4, 18.5, 6.4, 0.6, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de morango', 100, 2.7, 11.4, 5.0, 0.7, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de doce de leite', 138, 3.5, 16.3, 6.7, 0.3, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de paçoca', 153, 4.3, 16.1, 8.2, 0.8, 300, '1 copo (300 ml)', 'leite amendoim acucar', 'Bubble tea'],
    ['Milkshake caseiro de banana', 120, 2.9, 15.8, 5.4, 0.7, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de café', 115, 2.8, 13.7, 5.5, 0.3, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],
    ['Milkshake caseiro de maracujá', 121, 2.9, 15.2, 5.5, 0.3, 300, '1 copo (300 ml)', 'leite acucar', 'Bubble tea'],

    /* molhos e condimentos */
    ['Molho de tomate pronto', 38, 1.4, 7.7, 0.9, 3.1, 60, '3 colheres de sopa', '', 'Tomato'],
    ['Extrato de tomate', 61, 2.4, 15.0, 0.2, 2.8, 15, '1 colher de sopa', '', 'Tomato'],
    ['Ketchup (U)', 101, 1.0, 27.4, 0.1, 0.3, 15, '1 colher de sopa', 'sodio acucar', 'Tomato'],
    ['Mostarda (U)', 60, 3.7, 5.8, 3.3, 4.0, 10, '1 colher de chá cheia', 'sodio', 'Jar'],
    ['Shoyu', 61, 3.3, 11.6, 0.3, 0, 15, '1 colher de sopa', 'gluten soja sodio', 'Jar']
  ];
  var ICONE_MAIS = {};
  MAIS.forEach(function (r, i) {
    var usda = / \(U\)$/.test(r[0]), nome = r[0].replace(/ \(U\)$/, '');
    ICONE_MAIS[nome] = r[9];
    LISTA.push({
      id: 'mais-' + i, origem: 'base', nome: nome, fonte: usda ? 'USDA' : 'TACO',
      kcal: r[1], prot: r[2], carb: r[3], gord: r[4], fibra: r[5],
      porcao: r[6], unidade: r[7], marca: '',
      marcasMais: r[8] ? r[8].split(' ') : [], emoji: r[9]
    });
  });

  /* marcas para o filtro de saúde (ver saude.js). "acucar" e "sodio" só onde o
     alimento passa do limite da lupa da ANVISA por 100 g/100 ml. */
  var MARCAS = {
    'Macarrão cozido': ['gluten'], 'Aveia em flocos': ['gluten'], 'Pão francês': ['gluten'],
    'Pão de forma integral': ['gluten'], 'Biscoito cream cracker': ['gluten', 'sodio'],
    'Peito de frango grelhado': ['carne'], 'Coxa de frango cozida sem pele': ['carne'], 'Patinho grelhado': ['carne'],
    'Alcatra grelhada': ['carne'], 'Carne moída refogada': ['carne'], 'Presunto fatiado': ['carne', 'sodio'],
    'Bacon frito': ['carne', 'sodio'],
    'Ovo cozido': ['ovo'], 'Ovo frito': ['ovo'], 'Ovo cru (inteiro)': ['ovo'], 'Clara de ovo cozida': ['ovo'],
    'Gema de ovo cozida': ['ovo'], 'Ovo de codorna cozido': ['ovo'],
    'Tilápia grelhada': ['peixe'], 'Salmão grelhado': ['peixe'], 'Atum em lata (natural)': ['peixe'],
    'Sardinha em lata': ['peixe'], 'Camarão cozido': ['crustaceo'],
    'Leite integral': ['leite'], 'Leite desnatado': ['leite'], 'Iogurte natural integral': ['leite'],
    'Iogurte grego natural': ['leite'], 'Queijo mussarela': ['leite'], 'Queijo minas frescal': ['leite'],
    'Requeijão cremoso': ['leite'], 'Queijo parmesão ralado': ['leite', 'sodio'], 'Ricota': ['leite'],
    'Cream cheese': ['leite'], 'Manteiga': ['leite'], 'Pão de queijo': ['leite', 'ovo'],
    'Chocolate ao leite': ['leite', 'acucar'],
    'Pasta de amendoim': ['amendoim'], 'Amendoim torrado': ['amendoim'],
    'Castanha-do-pará': ['castanhas'], 'Amêndoa': ['castanhas'], 'Noz': ['castanhas'], 'Castanha de caju': ['castanhas'],
    'Tofu': ['soja'], 'Mel': ['animal', 'acucar'], 'Açúcar refinado': ['acucar'],
    'Uva-passa': ['acucar'], 'Tâmara': ['acucar'], 'Refrigerante de cola': ['acucar'], 'Cerveja': ['alcool']
  };
  /* itens de rede já trazem as marcas da própria tabela (ver REDES acima) */
  LISTA.forEach(function (a) { a.marcas = a.marcasRede || a.marcasMais || MARCAS[a.nome] || []; });

  /* miniaturas: Fluent Emoji 3D (Microsoft, licença MIT), num commit fixo do
     repositório servido pelo jsDelivr. Sem ícone fiel, usa o prato genérico. */
  var EMOJI_BASE = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@1ffb34c752ecf5d402f04cfb4b392c77f57c54bc/assets/';
  var GENERICO = 'Fork and knife with plate';
  var ICONES = {
    'Cooked rice': ['Arroz branco cozido', 'Arroz integral cozido'],
    'Spaghetti': ['Macarrão cozido'],
    'Bowl with spoon': ['Aveia em flocos', 'Açaí (polpa sem açúcar)', 'Iogurte natural integral', 'Iogurte grego natural'],
    'Baguette bread': ['Pão francês'],
    'Bread': ['Pão de forma integral', 'Pão de queijo'],
    'Ear of corn': ['Cuscuz de milho cozido', 'Milho verde cozido'],
    'Beans': ['Feijão carioca cozido', 'Feijão preto cozido', 'Lentilha cozida', 'Grão-de-bico cozido'],
    'Poultry leg': ['Peito de frango grelhado', 'Coxa de frango cozida sem pele'],
    'Cut of meat': ['Patinho grelhado', 'Alcatra grelhada', 'Carne moída refogada'],
    'Egg': ['Ovo cozido', 'Ovo cru (inteiro)', 'Clara de ovo cozida', 'Gema de ovo cozida', 'Ovo de codorna cozido'],
    'Cooking': ['Ovo frito'],
    'Fish': ['Tilápia grelhada', 'Salmão grelhado'],
    'Canned food': ['Atum em lata (natural)', 'Sardinha em lata'],
    'Bacon': ['Presunto fatiado', 'Bacon frito'],
    'Potato': ['Batata inglesa cozida', 'Mandioca cozida'],
    'Roasted sweet potato': ['Batata-doce cozida'],
    'Banana': ['Banana prata', 'Banana nanica'],
    'Red apple': ['Maçã'],
    'Tangerine': ['Laranja', 'Tangerina (mexerica)'],
    'Mango': ['Manga'],
    'Grapes': ['Uva', 'Uva-passa'],
    'Strawberry': ['Morango'],
    'Watermelon': ['Melancia'],
    'Pineapple': ['Abacaxi'],
    'Avocado': ['Abacate'],
    'Pear': ['Pera'],
    'Kiwi fruit': ['Kiwi'],
    'Melon': ['Melão'],
    'Leafy green': ['Alface', 'Couve refogada', 'Espinafre cozido', 'Repolho cru'],
    'Tomato': ['Tomate'],
    'Carrot': ['Cenoura crua'],
    'Cucumber': ['Pepino', 'Abobrinha cozida', 'Chuchu cozido'],
    'Broccoli': ['Brócolis cozido', 'Couve-flor cozida'],
    'Onion': ['Cebola crua'],
    'Glass of milk': ['Leite integral', 'Leite desnatado'],
    'Cheese wedge': ['Queijo mussarela', 'Queijo minas frescal', 'Requeijão cremoso', 'Queijo parmesão ralado', 'Ricota', 'Cream cheese'],
    'Butter': ['Manteiga'],
    'Olive': ['Azeite de oliva'],
    'Peanuts': ['Pasta de amendoim', 'Amendoim torrado'],
    'Chestnut': ['Castanha-do-pará', 'Amêndoa', 'Noz', 'Castanha de caju'],
    'Seedling': ['Chia', 'Linhaça'],
    'Honey pot': ['Mel'],
    'Chocolate bar': ['Chocolate ao leite'],
    'Hot beverage': ['Café sem açúcar'],
    'Tropical drink': ['Suco de laranja natural'],
    'Cup with straw': ['Refrigerante de cola'],
    'Beer mug': ['Cerveja'],
    'Coconut': ['Água de coco'],
    'Flatbread': ['Tapioca (goma hidratada)'],
    'Cookie': ['Biscoito cream cracker'],
    'Fried shrimp': ['Camarão cozido'],
    'French fries': ['Batata frita (tipo fast food)']
  };
  var ICONE_DE = {};
  Object.keys(ICONES).forEach(function (emoji) { ICONES[emoji].forEach(function (nome) { ICONE_DE[nome] = emoji; }); });
  Object.keys(ICONE_MAIS).forEach(function (nome) { ICONE_DE[nome] = ICONE_MAIS[nome]; });

  function urlEmoji(emoji) {
    return EMOJI_BASE + encodeURIComponent(emoji) + '/3D/' + emoji.toLowerCase().replace(/ /g, '_') + '_3d.png';
  }
  /* ícone de um alimento pelo nome (base local); o genérico para o resto */
  function icone(nome) { return urlEmoji(ICONE_DE[nome] || GENERICO); }
  var ICONE_GENERICO = urlEmoji(GENERICO);
  LISTA.forEach(function (a) { a.img = a.emoji ? urlEmoji(a.emoji) : icone(a.nome); });

  /* tira acento e caixa: "Pão" casa com "pao" */
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function textoDe(a) { return norm(a.nome + ' ' + (a.marca || '')).replace(/'/g, ''); }
  LISTA.forEach(function (a) { a._n = textoDe(a); });

  /* todas as palavras da busca precisam aparecer (nome ou marca); quem começa com a
     busca vem antes. "extras" são os alimentos que a própria pessoa cadastrou. */
  function buscar(q, extras) {
    var palavras = norm(q).replace(/'/g, '').split(/\s+/).filter(Boolean);
    if (!palavras.length) return [];
    var todos = (extras || []).map(function (a) { a._n = textoDe(a); return a; }).concat(LISTA);
    var achados = todos.filter(function (a) {
      return palavras.every(function (w) { return a._n.indexOf(w) !== -1; });
    });
    var inicio = norm(q).trim();
    achados.sort(function (x, y) {
      var a = x._n.indexOf(inicio) === 0 ? 0 : 1;
      var b = y._n.indexOf(inicio) === 0 ? 0 : 1;
      return a - b || x.nome.length - y.nome.length;
    });
    return achados.slice(0, 10);
  }

  return { LISTA: LISTA, buscar: buscar, norm: norm, icone: icone, ICONE_GENERICO: ICONE_GENERICO };
})();
