// ============================================================
//  MENU DATA
// ============================================================
const menuData = {
  pizzas: [
    { emoji: '🍕', img: 'assets/pizzas/Margherita-classica.webp',   name: 'Margherita Clássica',   desc: 'Molho de tomate San Marzano, mussarela de búfala e manjericão fresco.',        price: 'R$ 52,00', tag: 'Favorita' },
    { emoji: '🍕', img: 'assets/pizzas/pepperoni-artesanal.jfif',   name: 'Pepperoni Artesanal',   desc: 'Generosas fatias de pepperoni italiano sobre molho vermelho e queijo.',         price: 'R$ 62,00', tag: 'Popular' },
    { emoji: '🍕', img: 'assets/pizzas/quatro-queijos.jfif',        name: 'Quatro Queijos',         desc: 'Mussarela, gorgonzola, parmesão e catupiry sobre molho branco cremoso.',       price: 'R$ 65,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/frango-catupiry.jfif',       name: 'Frango com Catupiry',   desc: 'Frango desfiado temperado, catupiry cremoso e azeitonas pretas.',               price: 'R$ 58,00', tag: 'Popular' },
    { emoji: '🍕', img: 'assets/pizzas/portuguesa.jfif',            name: 'Portuguesa',             desc: 'Presunto, ovo, cebola, pimentão, azeitona e mussarela.',                       price: 'R$ 56,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/calabresa.jfif',             name: 'Calabresa Artesanal',   desc: 'Calabresa moída e fatiada, cebola roxa marinada e molho de tomate.',            price: 'R$ 54,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/camarao-alho.jfif',          name: 'Camarão ao Alho',       desc: 'Camarões salteados no alho e azeite, mussarela e tomate cereja.',               price: 'R$ 72,00', tag: 'Premium' },
    { emoji: '🍕', img: 'assets/pizzas/atum-cebola.jfif',           name: 'Atum com Cebola',       desc: 'Atum em lascas, cebola roxa, azeitonas e molho de tomate especial.',            price: 'R$ 55,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/brocolis-bacon.jfif',        name: 'Brócolis com Bacon',    desc: 'Brócolis refogado, bacon crocante, mussarela e alho dourado.',                  price: 'R$ 57,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/bianca.jfif',                name: 'Pizza Bianca',          desc: 'Molho branco de ricota, rúcula, tomate seco e lascas de parmesão.',             price: 'R$ 60,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/napolitana.jfif',            name: 'Napolitana',            desc: 'Tomate fresco, anchovas, azeitonas pretas, orégano e azeite extra virgem.',     price: 'R$ 54,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/vegana.jfif',                name: 'Pizza Vegana',          desc: 'Molho pesto, legumes assados, rúcula fresca e azeite trufado.',                 price: 'R$ 59,00', tag: 'Vegana' },
    { emoji: '🍕', img: 'assets/pizzas/bbq-chedar.jfif',            name: 'BBQ com Cheddar',       desc: 'Molho barbecue defumado, blend de carne, cebola crispy e queijo cheddar.',      price: 'R$ 63,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/da-casa.png',                name: 'Especial da Casa',      desc: 'Presunto, champignon, palmito, mussarela e molho de tomate artesanal.',          price: 'R$ 61,00', tag: 'Exclusiva' },
    { emoji: '🍕', img: 'assets/pizzas/toscana.jfif',               name: 'Toscana',               desc: 'Linguiça toscana, pimentão grelhado, cebola roxa e queijo provolone.',          price: 'R$ 58,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/prosciuto-rucula.jpg',       name: 'Prosciutto e Rúcula',   desc: 'Presunto parma cru, rúcula fresca, tomate cereja e parmesão em lascas.',        price: 'R$ 68,00', tag: 'Italiana' },
    { emoji: '🍕', img: 'assets/pizzas/frango-requeijao.jfif',      name: 'Frango com Requeijão',  desc: 'Frango temperado, requeijão cremoso, milho e azeitonas verdes.',                price: 'R$ 56,00', tag: null },
    { emoji: '🍕', img: 'assets/pizzas/mexicana.jfif',              name: 'Mexicana',              desc: 'Carne moída temperada, jalapeño, pimentão colorido, milho e queijo cheddar.',   price: 'R$ 60,00', tag: 'Picante' },
    { emoji: '🍕', img: 'assets/pizzas/morango-nutella.jfif',       name: 'Nutella & Morango',     desc: 'Pizza doce com Nutella, morangos frescos e açúcar de confeiteiro.',             price: 'R$ 48,00', tag: 'Sobremesa' },
    { emoji: '🍕', img: 'assets/pizzas/romeu-julieta.jfif',         name: 'Romeu e Julieta',       desc: 'Pizza doce com goiabada cremosa e queijo minas derretido.',                     price: 'R$ 44,00', tag: 'Sobremesa' },
    { emoji: '🍕', img: 'assets/pizzas/banana-canela.jfif',         name: 'Banana com Canela',     desc: 'Banana caramelizada, canela, leite condensado e farofa de biscoito.',           price: 'R$ 42,00', tag: 'Sobremesa' },
    { emoji: '🍕', img: 'assets/pizzas/dois-amores.jfif',           name: 'Dois Amores',           desc: 'Metade calabresa e metade frango com catupiry. A clássica divisão brasileira!', price: 'R$ 58,00', tag: 'Combo' },
  ],
  hamburgueres: [
    { emoji: '🍔', img: 'assets/hamburgueres/classic-smash.jfif',        name: 'Classic Smash',          desc: '180g de blend angus smashado, cheddar, alface, tomate e molho especial da casa.',   price: 'R$ 42,00', tag: 'Popular' },
    { emoji: '🍔', img: 'assets/hamburgueres/double-smash.jfif',          name: 'Double Bacon',            desc: 'Dois blends de 120g, bacon crocante, queijo gouda, picles e molho barbecue.',       price: 'R$ 55,00', tag: 'Best Seller' },
    { emoji: '🍔', img: 'assets/hamburgueres/mushroom-swiss.jfif',        name: 'Mushroom Swiss',          desc: 'Blend 180g, cogumelos salteados na manteiga, queijo suíço e maionese de ervas.',    price: 'R$ 49,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/crispy-chicken.jfif',        name: 'Crispy Chicken',          desc: 'Frango empanado crocante, coleslaw artesanal, picles e molho honey mustard.',        price: 'R$ 44,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/bbq-smokehouse.jfif',        name: 'BBQ Smokehouse',          desc: 'Blend 200g, cebola crispy, jalapeño, queijo cheddar e molho smoky BBQ.',            price: 'R$ 52,00', tag: 'Picante' },
    { emoji: '🍔', img: 'assets/hamburgueres/truffle-burguer.jfif',       name: 'Truffle Burger',          desc: 'Blend premium 200g, queijo brie, cogumelos, rúcula e maionese trufada.',            price: 'R$ 62,00', tag: 'Premium' },
    { emoji: '🍔', img: 'assets/hamburgueres/veggie-burguer.jfif',        name: 'Veggie Burger',           desc: 'Hambúrguer de grão-de-bico e beterraba, queijo vegano, rúcula e maionese de limão.', price: 'R$ 40,00', tag: 'Vegetariano' },
    { emoji: '🍔', img: 'assets/hamburgueres/philly-cheesesteak.jfif',    name: 'Philly Cheesesteak',      desc: 'Fatias de picanha, queijo provolone derretido, pimentões e cebola caramelizada.',    price: 'R$ 58,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/habanero-fire.jfif',         name: 'Habanero Fire',           desc: 'Blend 180g, molho habanero, jalapeño, cheddar e cebola crispy. Muito picante!',    price: 'R$ 50,00', tag: '🌶 Ardido' },
    { emoji: '🍔', img: 'assets/hamburgueres/hawaiian-burguer.jfif',      name: 'Hawaiian Burger',         desc: 'Blend 180g, abacaxi grelhado, bacon, queijo gouda e molho teriaki.',               price: 'R$ 48,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/smash-ovo.jfif',             name: 'Smash com Ovo',           desc: 'Smash 160g, ovo frito, bacon, queijo cheddar e maionese temperada.',               price: 'R$ 46,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/burguer-salmao.jfif',        name: 'Burger de Salmão',        desc: 'Posta de salmão grelhada, cream cheese, rúcula, alcaparras e limão siciliano.',    price: 'R$ 59,00', tag: 'Premium' },
    { emoji: '🍔', img: 'assets/hamburgueres/trio-sliders.jfif',          name: 'Trio de Sliders',         desc: '3 mini blends de 80g com cheddar, picles e molho especial. Ideal para dividir!',   price: 'R$ 45,00', tag: 'Combo' },
    { emoji: '🍔', img: 'assets/hamburgueres/burguer-caprese.jfif',       name: 'Burger Caprese',          desc: 'Blend 180g, tomate fresco, mussarela de búfala, manjericão e molho pesto.',        price: 'R$ 52,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/chorizo-burguer.jfif',       name: 'Chorizo Burger',          desc: 'Blend de chorizo argentino 200g, chimichurri, queijo gouda e cebola grelhada.',     price: 'R$ 54,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/black-burguer.jfif',         name: 'Black Burger',            desc: 'Pão preto de carvão, blend 180g, queijo edam, cebola caramelizada e sriracha.',    price: 'R$ 53,00', tag: 'Especial' },
    { emoji: '🍔', img: 'assets/hamburgueres/costela-burguer.png',        name: 'Burger de Costela',       desc: 'Costela bovina desfiada, queijo cheddar, picles e molho barbecue artesanal.',      price: 'R$ 56,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/frango-parmegiana.jfif',     name: 'Frango Parmegiana Burger', desc: 'Frango empanado, molho de tomate, mussarela gratinada, alface e tomate.',         price: 'R$ 46,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/monte-burguer.jfif',         name: 'Monte Burger',            desc: 'Blend 200g, presunto, queijo prato, alface, tomate e ovo frito. Imponente!',      price: 'R$ 58,00', tag: 'Popular' },
    { emoji: '🍔', img: 'assets/hamburgueres/smash-duplo-cheddar.jfif',   name: 'Smash Duplo Cheddar',     desc: 'Dois smash de 90g, duplo cheddar cremoso, picles, cebola e molho especial.',       price: 'R$ 49,00', tag: null },
    { emoji: '🍔', img: 'assets/hamburgueres/kids-burguer.jfif',          name: 'Kids Burger',             desc: 'Mini blend 100g, queijo, ketchup e batata frita. Perfeito para os pequenos!',      price: 'R$ 29,00', tag: 'Kids' },
  ],
  entradas: [
    { emoji: '🥗', img: 'assets/entradas/salada caesar.jfif',         name: 'Salada Caesar',         desc: 'Alface romana, croutons, parmesão e molho caesar artesanal.',                      price: 'R$ 32,00', tag: 'Leve' },
    { emoji: '🥗', img: 'assets/entradas/salada-caprese.jfif',        name: 'Salada Caprese',        desc: 'Tomate italiano, mussarela de búfala, manjericão e azeite extra virgem.',          price: 'R$ 36,00', tag: null },
    { emoji: '🥗', img: 'assets/entradas/salada-mediterranea.jfif',   name: 'Salada Mediterrânea',   desc: 'Folhas verdes, pepino, azeitona, feta, tomate cereja e vinagrete de limão.',        price: 'R$ 34,00', tag: 'Vegana' },
    { emoji: '🥗', img: 'assets/entradas/salada-tropical.jfif',       name: 'Salada Tropical',       desc: 'Manga, abacate, rúcula, tomate cereja e vinagrete de maracujá.',                    price: 'R$ 35,00', tag: null },
    { emoji: '🥗', img: 'assets/entradas/salada-nicoise.jfif',        name: 'Salada Nicoise',        desc: 'Atum, ovos cozidos, azeitonas, tomate, vagem e molho de mostarda.',                 price: 'R$ 42,00', tag: null },
    { emoji: '🍲', img: 'assets/entradas/sopa de cebola.jfif',        name: 'Sopa de Cebola',        desc: 'Cebola caramelizada, caldo de carne, queijo gruyère gratinado.',                    price: 'R$ 28,00', tag: null },
    { emoji: '🍲', img: 'assets/entradas/creme-abobora.jfif',         name: 'Creme de Abóbora',      desc: 'Abóbora butternut, gengibre, leite de coco e sementes de abóbora torradas.',        price: 'R$ 26,00', tag: 'Vegano' },
    { emoji: '🍲', img: 'assets/entradas/caldo-verde.jfif',           name: 'Caldo Verde',           desc: 'Couve, linguiça portuguesa e batata. Receita tradicional portuguesa.',               price: 'R$ 24,00', tag: null },
    { emoji: '🧆', img: 'assets/entradas/bolinho de bacalhau.jpg',    name: 'Bolinho de Bacalhau',   desc: '6 unidades crocantes servidas com aioli de ervas finas.',                          price: 'R$ 38,00', tag: 'Popular' },
    { emoji: '🧆', img: 'assets/entradas/croquete-carne.jfif',        name: 'Croquete de Carne',     desc: '6 croquetes de carne moída temperada com crosta crocante e molho vinagrete.',       price: 'R$ 34,00', tag: null },
    { emoji: '🧆', img: 'assets/entradas/bolinho-mandioca.jpg',       name: 'Bolinho de Mandioca',   desc: '6 bolinhos crocantes de mandioca recheados com queijo coalho e ervas.',             price: 'R$ 30,00', tag: 'Veggie' },
    { emoji: '🫕', img: 'assets/entradas/carpaccio de salmao.jfif',   name: 'Carpaccio de Salmão',   desc: 'Salmão fatiado fino, alcaparras, limão siciliano e azeite.',                        price: 'R$ 45,00', tag: null },
    { emoji: '🫕', img: 'assets/entradas/carpaccio-file.jfif',        name: 'Carpaccio de Filé',     desc: 'Filé mignon fatiado fino, rúcula, parmesão em lascas e azeite trufado.',            price: 'R$ 49,00', tag: 'Premium' },
    { emoji: '🥟', img: 'assets/entradas/gyoza-frango.jfif',          name: 'Gyoza de Frango',       desc: '6 gyozas recheadas com frango e gengibre, servidas com shoyu de gergelim.',         price: 'R$ 36,00', tag: null },
    { emoji: '🥟', img: 'assets/entradas/pastel-frito.jfif',          name: 'Pastéis Fritos (4un)',  desc: 'Carne moída, queijo ou frango com catupiry. Crocantes e saborosos.',                 price: 'R$ 28,00', tag: 'Popular' },
    { emoji: '🫙', img: 'assets/entradas/burrata-tomate.jfif',        name: 'Burrata ao Tomate',     desc: 'Burrata fresca sobre coulis de tomate, tomate cereja e pesto de manjericão.',       price: 'R$ 52,00', tag: 'Premium' },
    { emoji: '🦐', img: 'assets/entradas/camarao-empanado.jfif',      name: 'Camarão Empanado',      desc: '8 camarões empanados no coco com molho agridoce e limão.',                         price: 'R$ 58,00', tag: null },
    { emoji: '🥚', img: 'assets/entradas/ovos-beneditina.jfif',       name: 'Ovos à Beneditina',     desc: 'Muffin inglês, presunto, ovo pochê e molho hollandaise artesanal.',                 price: 'R$ 38,00', tag: null },
    { emoji: '🍢', img: 'assets/entradas/espetinho-misto.jfif',       name: 'Espetinho Misto (4un)', desc: 'Espetinhos de frango, carne e queijo coalho na brasa com chimichurri.',              price: 'R$ 32,00', tag: null },
    { emoji: '🥓', img: 'assets/entradas/tabua-frios.jfif',           name: 'Tábua de Frios',        desc: 'Mix de queijos artesanais, embutidos, torradas, mel e geleia de pimenta.',          price: 'R$ 65,00', tag: 'Compartilhar' },
    { emoji: '🫔', img: 'assets/entradas/mini-tacos.jfif',            name: 'Mini Tacos (3un)',      desc: 'Tortilhas crocantes com carne temperada, guacamole, pico de gallo e creme azedo.', price: 'R$ 36,00', tag: 'Mexicano' },
  ],
  pratos: [
    { emoji: '🥩', img: 'https://images.unsplash.com/photo-1558030006-25e2fef6f97e?w=400&h=250&fit=crop&q=80', name: 'Filé Mignon ao Molho',      desc: 'Filé grelhado com molho de vinho tinto reduzido e batatas rústicas.',              price: 'R$ 89,00', tag: "Chef's Choice" },
    { emoji: '🥩', img: 'https://images.unsplash.com/photo-1544025162-bda2ff8d4bc0?w=400&h=250&fit=crop&q=80', name: 'Picanha na Chapa',           desc: 'Picanha grelhada ao ponto certo, farofa artesanal e vinagrete.',                    price: 'R$ 95,00', tag: null },
    { emoji: '🥩', img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=250&fit=crop&q=80', name: 'Costela Assada',           desc: 'Costela bovina assada por 12 horas, mandioca cremosa e salsa verde.',               price: 'R$ 98,00', tag: 'Especialidade' },
    { emoji: '🥩', img: 'https://images.unsplash.com/photo-1607116667981-ff40de2dd01c?w=400&h=250&fit=crop&q=80', name: 'Contra-Filé Acebolado',   desc: 'Contra-filé grelhado, cebola caramelizada, arroz branco e feijão tropeiro.',        price: 'R$ 68,00', tag: null },
    { emoji: '🥩', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=250&fit=crop&q=80', name: 'Strogonoff de Carne',      desc: 'Filé ao molho cremoso de champignon, ketchup e mostarda. Com arroz e batata.',     price: 'R$ 65,00', tag: 'Clássico' },
    { emoji: '🍗', img: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400&h=250&fit=crop&q=80', name: 'Frango à Parmegiana',      desc: 'Frango empanado, molho de tomate fresco e queijo mussarela gratinado.',              price: 'R$ 55,00', tag: 'Popular' },
    { emoji: '🍗', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=250&fit=crop&q=80', name: 'Frango ao Limão Siciliano', desc: 'Peito de frango grelhado, molho de alcaparras e limão, com legumes al dente.',    price: 'R$ 58,00', tag: null },
    { emoji: '🍗', img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=250&fit=crop&q=80', name: 'Frango ao Curry Thai',     desc: 'Frango em molho de curry tailandês, leite de coco e arroz basmati.',               price: 'R$ 56,00', tag: null },
    { emoji: '🍗', img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=250&fit=crop&q=80', name: 'Coxa e Sobrecoxa Assada',  desc: 'Marinada no alho e ervas por 24h, assada lentamente. Acompanha batata e salada.', price: 'R$ 52,00', tag: null },
    { emoji: '🐟', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=250&fit=crop&q=80', name: 'Salmão com Risoto',        desc: 'Salmão ao forno com risoto de aspargos e limão siciliano.',                        price: 'R$ 75,00', tag: null },
    { emoji: '🐟', img: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400&h=250&fit=crop&q=80', name: 'Bacalhau à Brás',          desc: 'Bacalhau desfiado, batata palha, ovos mexidos, azeitonas e salsinha.',               price: 'R$ 79,00', tag: 'Português' },
    { emoji: '🐟', img: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&h=250&fit=crop&q=80', name: 'Tilápia Grelhada',         desc: 'Tilápia temperada com ervas finas, azeite, limão e legumes grelhados.',              price: 'R$ 58,00', tag: null },
    { emoji: '🦐', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=250&fit=crop&q=80', name: 'Moqueca de Camarão',       desc: 'Camarões frescos em moqueca baiana, leite de coco e dendê. Acompanha arroz.',       price: 'R$ 82,00', tag: 'Baiano' },
    { emoji: '🦐', img: 'https://images.unsplash.com/photo-1559742811-822873691df8?w=400&h=250&fit=crop&q=80', name: 'Camarão na Moranga',         desc: 'Camarões ao molho de cream cheese e creme de leite, servidos dentro da abóbora.',   price: 'R$ 88,00', tag: 'Especial' },
    { emoji: '🥦', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=250&fit=crop&q=80', name: 'Moqueca Vegana',              desc: 'Legumes frescos em caldeirão de leite de coco e azeite de dendê.',                  price: 'R$ 48,00', tag: 'Vegano' },
    { emoji: '🫕', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=250&fit=crop&q=80', name: 'Risoto de Funghi',          desc: 'Arroz arbóreo, mix de cogumelos, vinho branco, manteiga e parmesão.',               price: 'R$ 62,00', tag: 'Vegetariano' },
    { emoji: '🫕', img: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c0?w=400&h=250&fit=crop&q=80', name: 'Risoto de Camarão',         desc: 'Arroz arbóreo cremoso com camarões grelhados, vinho branco e raspas de limão.',     price: 'R$ 79,00', tag: 'Popular' },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=250&fit=crop&q=80', name: 'Feijoada Completa',         desc: 'Feijoada tradicional com carnes nobres, couve, laranja e farofa. Sexta e Sábado.', price: 'R$ 72,00', tag: 'Sab/Sex' },
    { emoji: '🍛', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=250&fit=crop&q=80', name: 'PF do Chef',                  desc: 'Prato do dia com arroz, feijão, proteína escolhida, salada e sobremesa.',            price: 'R$ 45,00', tag: 'PF' },
    { emoji: '🥗', img: 'https://images.unsplash.com/photo-1512621776951-a57ef244e0a3?w=400&h=250&fit=crop&q=80', name: 'Bowl Proteico',             desc: 'Grãos, frango grelhado, ovos, abacate, legumes e molho tahine.',                    price: 'R$ 49,00', tag: 'Saudável' },
    { emoji: '🌮', img: 'https://images.unsplash.com/photo-1565299585323-18d62b5f39e2?w=400&h=250&fit=crop&q=80', name: 'Tacos de Carnitas (3un)',   desc: 'Tortilhas com porco desfiado marinado, guacamole, coentro e cebola roxa.',          price: 'R$ 48,00', tag: 'Mexicano' },
  ],
  massas: [
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1612358405580-0b8c89a2c44f?w=400&h=250&fit=crop&q=80', name: 'Carbonara Clássico',        desc: 'Espaguete com pancetta, ovo caipira, parmesão e pimenta-do-reino.',                price: 'R$ 52,00', tag: null },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1621996346565-ead5c8e3abb4?w=400&h=250&fit=crop&q=80', name: 'Bolonhesa Artesanal',       desc: 'Tagliatelle com ragù de carne bovina e suína cozido lentamente por 4 horas.',     price: 'R$ 56,00', tag: 'Popular' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=400&h=250&fit=crop&q=80', name: 'Espaguete Alho e Óleo',     desc: 'Espaguete ao azeite extravirgem, alho frito, pimenta e salsinha.',                 price: 'R$ 42,00', tag: 'Vegano' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=250&fit=crop&q=80', name: 'Espaguete ao Frutos do Mar', desc: 'Espaguete com mix de frutos do mar, vinho branco, tomate e azeite.',              price: 'R$ 72,00', tag: 'Premium' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=250&fit=crop&q=80', name: 'Fettuccine Alfredo',         desc: 'Fettuccine com molho cremoso de manteiga, parmesão e noz-moscada.',               price: 'R$ 54,00', tag: null },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1598866594230-a7c12d4fde3c?w=400&h=250&fit=crop&q=80', name: 'Fettuccine ao Salmão',      desc: 'Fettuccine com salmão defumado, creme de leite, alcaparras e dill.',              price: 'R$ 66,00', tag: null },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=250&fit=crop&q=80', name: 'Lasanha Bolonhesa',           desc: 'Molho à bolonhesa clássico, béchamel artesanal e queijo gratinado.',              price: 'R$ 62,00', tag: null },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=250&fit=crop&q=80', name: 'Lasanha Vegetariana',       desc: 'Camadas de legumes assados, ricota temperada e molho de tomate fresco.',          price: 'R$ 55,00', tag: 'Veggie' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=250&fit=crop&q=80', name: 'Lasanha de Frango',          desc: 'Frango desfiado, catupiry cremoso, molho branco e queijo gratinado.',             price: 'R$ 58,00', tag: 'Popular' },
    { emoji: '🫕', img: 'https://images.unsplash.com/photo-1548869190-2e9a823cd16f?w=400&h=250&fit=crop&q=80', name: 'Nhoque ao Gorgonzola',         desc: 'Nhoque de batata artesanal com creme de gorgonzola e nozes caramelizadas.',      price: 'R$ 58,00', tag: 'Popular' },
    { emoji: '🫕', img: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=400&h=250&fit=crop&q=80', name: 'Nhoque ao Sugo',             desc: 'Nhoque de batata com molho de tomate fresco, manjericão e azeite.',              price: 'R$ 50,00', tag: null },
    { emoji: '🫕', img: 'https://images.unsplash.com/photo-1559301836-5b7f5b1e3b5c?w=400&h=250&fit=crop&q=80', name: 'Nhoque de Mandioquinha',       desc: 'Nhoque de mandioquinha com manteiga de sálvia e parmesão ralado.',               price: 'R$ 54,00', tag: 'Veggie' },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1704886637027-8d5e1c2e14cc?w=400&h=250&fit=crop&q=80', name: 'Penne ao Pesto',             desc: 'Penne com pesto de manjericão fresco, tomate cereja e pinholi.',                 price: 'R$ 46,00', tag: 'Vegetariano' },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1669292683439-fdd3cd62b3a2?w=400&h=250&fit=crop&q=80', name: "Penne all'Arrabbiata",       desc: 'Penne com molho picante de tomate, alho, pimenta calabresa e salsinha.',        price: 'R$ 46,00', tag: 'Picante' },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1632802173427-56f81a76bf44?w=400&h=250&fit=crop&q=80', name: 'Rigatoni à Vodka',           desc: 'Rigatoni com molho rosé de vodka, cebola caramelizada e presunto parma.',       price: 'R$ 58,00', tag: null },
    { emoji: '🥟', img: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=400&h=250&fit=crop&q=80', name: 'Tortellini de Ricota',       desc: 'Tortellini recheado com ricota e espinafre, ao molho de manteiga e sálvia.',   price: 'R$ 59,00', tag: null },
    { emoji: '🥟', img: 'https://images.unsplash.com/photo-1651842190834-33e24818c5d5?w=400&h=250&fit=crop&q=80', name: 'Ravioli de Abóbora',         desc: 'Ravioli recheado com purê de abóbora ao molho de manteiga, sálvia e amêndoas.', price: 'R$ 62,00', tag: 'Veggie' },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1548600916-dc8492f8e845?w=400&h=250&fit=crop&q=80', name: 'Macarrão de Panela',           desc: 'Massa caseira cozida na panela com molho de carne e queijo parmesão.',          price: 'R$ 48,00', tag: 'Caseiro' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=250&fit=crop&q=80', name: 'Tagliatelle ao Funghi',         desc: 'Tagliatelle com creme de funghi porcini, vinho branco e parmesão.',             price: 'R$ 64,00', tag: null },
    { emoji: '🥘', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop&q=80', name: 'Orzo Mediterrâneo',             desc: 'Massa orzo com tomate seco, espinafre, azeitonas kalamata e queijo feta.',      price: 'R$ 52,00', tag: 'Mediterrâneo' },
    { emoji: '🍝', img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=400&h=250&fit=crop&q=80', name: "Bucatini all'Amatriciana",   desc: 'Bucatini com guanciale, tomate pelado, queijo pecorino e pimenta.',             price: 'R$ 58,00', tag: 'Romano' },
  ],
  sobremesas: [
    { emoji: '🍮', img: 'https://images.unsplash.com/photo-1488477181228-f83a02bd8649?w=400&h=250&fit=crop&q=80', name: 'Pudim de Leite',             desc: 'Pudim cremoso de leite condensado com calda de caramelo dourado.',              price: 'R$ 18,00', tag: 'Favorito' },
    { emoji: '🎂', img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=250&fit=crop&q=80', name: 'Brownie com Sorvete',        desc: 'Brownie quente de chocolate 70% com sorvete de creme artesanal.',               price: 'R$ 24,00', tag: null },
    { emoji: '🍰', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=250&fit=crop&q=80', name: 'Cheesecake de Frutas',       desc: 'Base de biscoito amanteigado, creme de queijo e geleia de frutas vermelhas.',  price: 'R$ 26,00', tag: null },
    { emoji: '🍮', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=250&fit=crop&q=80', name: 'Tiramisù',                   desc: 'Clássico italiano com camadas de mascarpone, café e biscoito savoiardi.',      price: 'R$ 29,00', tag: 'Italiano' },
    { emoji: '🍫', img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=250&fit=crop&q=80', name: 'Petit Gâteau',               desc: 'Bolinho de chocolate com centro derretido e sorvete de baunilha.',             price: 'R$ 32,00', tag: 'Popular' },
    { emoji: '🍨', img: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400&h=250&fit=crop&q=80', name: 'Açaí Artesanal',             desc: 'Açaí puro batido na hora, granola, banana, mel e frutas da estação. 400ml.',   price: 'R$ 28,00', tag: 'Saudável' },
    { emoji: '🍧', img: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&h=250&fit=crop&q=80', name: 'Pavlova de Frutas',          desc: 'Merengue crocante com chantilly suíço e mix de frutas frescas.',               price: 'R$ 30,00', tag: null },
    { emoji: '🍰', img: 'https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?w=400&h=250&fit=crop&q=80', name: 'Torta de Limão',             desc: 'Base de biscoito, creme de limão siciliano e merengue italiano.',              price: 'R$ 24,00', tag: null },
    { emoji: '🍮', img: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=250&fit=crop&q=80', name: 'Panna Cotta',                desc: 'Creme italiano suave com calda de maracujá fresco.',                           price: 'R$ 22,00', tag: null },
    { emoji: '🧁', img: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=400&h=250&fit=crop&q=80', name: 'Cupcake do Dia',             desc: 'Sabor surpresa criado pelo confeiteiro. Pergunte ao garçom!',                  price: 'R$ 16,00', tag: 'Surpresa' },
    { emoji: '🍦', img: 'https://images.unsplash.com/photo-1563805042-7eccaed7a33c?w=400&h=250&fit=crop&q=80', name: 'Sundae Caramelo',               desc: '2 bolas de sorvete artesanal, calda de caramelo, chantilly e amendoim.',      price: 'R$ 20,00', tag: null },
    { emoji: '🥞', img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=250&fit=crop&q=80', name: 'Crepe Doce',                 desc: 'Crepe fininho com Nutella, banana, morangos e açúcar de confeiteiro.',         price: 'R$ 22,00', tag: null },
    { emoji: '🍰', img: 'https://images.unsplash.com/photo-1555424221-250de2a343ad?w=400&h=250&fit=crop&q=80', name: 'Torta de Maracujá',             desc: 'Base crocante de biscoito, creme de maracujá e geleia ácida por cima.',       price: 'R$ 24,00', tag: null },
    { emoji: '🍫', img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=250&fit=crop&q=80', name: 'Fondue de Chocolate',         desc: 'Chocolate belga derretido com frutas, marshmallow e biscoitos para mergulhar.', price: 'R$ 38,00', tag: 'Compartilhar' },
    { emoji: '🍩', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=250&fit=crop&q=80', name: 'Donuts Artesanais (2un)',       desc: 'Donuts frescos cobertos de chocolate, morango ou doce de leite.',              price: 'R$ 20,00', tag: null },
    { emoji: '🍰', img: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=250&fit=crop&q=80', name: 'Bolo de Cenoura',            desc: 'Fatia generosa de bolo de cenoura com cobertura de brigadeiro de chocolate.',  price: 'R$ 16,00', tag: 'Caseiro' },
    { emoji: '🥮', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&h=250&fit=crop&q=80', name: 'Mousse de Chocolate',         desc: 'Mousse aerado de chocolate 70% com raspas de chocolate e chantilly.',         price: 'R$ 22,00', tag: null },
    { emoji: '🍓', img: 'https://images.unsplash.com/photo-1488315572-fdb8c823e762?w=400&h=250&fit=crop&q=80', name: 'Romeu & Julieta Gelado',        desc: 'Goiabada cremosa quente com sorvete de queijo coalho.',                        price: 'R$ 20,00', tag: 'Brasileiro' },
    { emoji: '🎂', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=250&fit=crop&q=80', name: 'Bolo de Pote (3 camadas)',    desc: 'Brigadeiro, Ninho com morango ou Oreo. Pedido com 1h de antecedência.',       price: 'R$ 28,00', tag: null },
    { emoji: '🍨', img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=250&fit=crop&q=80', name: 'Sorvete Artesanal (2 bolas)', desc: 'Sabores do dia feitos na casa. Chocolate, creme, limão siciliano e mais.',     price: 'R$ 18,00', tag: null },
    { emoji: '🍰', img: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=400&h=250&fit=crop&q=80', name: 'Torta Alemã',                   desc: 'Bolo de massa folhada com creme de baunilha, chocolate e amêndoas laminadas.', price: 'R$ 27,00', tag: null },
  ],
  bebidas: [
    { emoji: '🥤', img: 'https://images.unsplash.com/photo-1621506289937-a8e6df9e7e72?w=400&h=250&fit=crop&q=80', name: 'Suco Natural',        desc: 'Laranja, limão, maracujá, abacaxi ou melancia. Sem adição de açúcar. 400ml.',   price: 'R$ 14,00', tag: null },
    { emoji: '🥤', img: 'https://images.unsplash.com/photo-1553530666-c4b40b787b14?w=400&h=250&fit=crop&q=80', name: 'Vitamina de Frutas',    desc: 'Banana, morango ou mamão batido com leite. Cremoso e nutritivo. 400ml.',         price: 'R$ 16,00', tag: null },
    { emoji: '🥤', img: 'https://images.unsplash.com/photo-1610970881699-44a5587ec427?w=400&h=250&fit=crop&q=80', name: 'Detox Verde',         desc: 'Couve, maçã verde, pepino, gengibre e limão. Refrescante e saudável. 350ml.',   price: 'R$ 16,00', tag: 'Saudável' },
    { emoji: '🍹', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=250&fit=crop&q=80', name: 'Caipirinha Clássica',   desc: 'Cachaça premium, limão taiti ou frutas da estação, gelo e açúcar.',             price: 'R$ 22,00', tag: 'Popular' },
    { emoji: '🍹', img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=250&fit=crop&q=80', name: 'Caipiroska',          desc: 'Vodka importada, limão, maracujá ou morango, gelo e açúcar.',                   price: 'R$ 25,00', tag: null },
    { emoji: '🍹', img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=250&fit=crop&q=80', name: 'Mojito',               desc: 'Rum branco, hortelã fresca, limão, açúcar e água com gás. Muito refrescante!',  price: 'R$ 26,00', tag: null },
    { emoji: '🍹', img: 'https://images.unsplash.com/photo-1629380597569-d7f86cde1e3e?w=400&h=250&fit=crop&q=80', name: 'Aperol Spritz',      desc: 'Aperol, prosecco, água com gás e laranja. O clássico italiano.',               price: 'R$ 32,00', tag: 'Italiano' },
    { emoji: '🍹', img: 'https://images.unsplash.com/photo-1606867000393-8a28a9c70f7f?w=400&h=250&fit=crop&q=80', name: 'Piña Colada',        desc: 'Rum, leite de coco e abacaxi. Cremoso e tropical. 400ml.',                     price: 'R$ 28,00', tag: null },
    { emoji: '🍷', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=250&fit=crop&q=80', name: 'Taça de Vinho Tinto', desc: 'Malbec argentino Reserva. Encorpado com notas de ameixa. 150ml.',              price: 'R$ 28,00', tag: null },
    { emoji: '🍷', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop&q=80', name: 'Taça de Vinho Branco',  desc: 'Sauvignon Blanc chileno. Frescor cítrico e mineral. 150ml.',                   price: 'R$ 28,00', tag: null },
    { emoji: '🍷', img: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&h=250&fit=crop&q=80', name: 'Vinho Rosé',            desc: 'Rosé português Mateus. Suave e levemente frutado. 150ml.',                     price: 'R$ 26,00', tag: null },
    { emoji: '🍺', img: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=250&fit=crop&q=80', name: 'Cerveja Artesanal',  desc: 'IPA, Weiss, Pilsen ou Porter. Garrafa 500ml. Pergunte as opções do dia.',     price: 'R$ 22,00', tag: 'Craft' },
    { emoji: '🍺', img: 'https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=400&h=250&fit=crop&q=80', name: 'Chope Gelado',       desc: 'Chope Brahma ou Heineken bem gelado. Caneca 400ml.',                           price: 'R$ 16,00', tag: null },
    { emoji: '🧃', img: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=400&h=250&fit=crop&q=80', name: 'Limonada Suíça',     desc: 'Limão cremoso com leite condensado e gelo raspado. 500ml.',                   price: 'R$ 18,00', tag: null },
    { emoji: '🧃', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&h=250&fit=crop&q=80', name: 'Água de Coco',       desc: 'Água de coco natural gelada. Direto do coco. 300ml.',                         price: 'R$ 12,00', tag: 'Natural' },
    { emoji: '🧃', img: 'https://images.unsplash.com/photo-1597481499750-3e6b22637536?w=400&h=250&fit=crop&q=80', name: 'Kombucha',           desc: 'Bebida probiótica fermentada. Gengibre-limão ou frutas vermelhas. 350ml.',   price: 'R$ 18,00', tag: 'Saudável' },
    { emoji: '☕', img: 'https://images.unsplash.com/photo-1509042239860-f55ce3f2f8e0?w=400&h=250&fit=crop&q=80', name: 'Café Especial',      desc: 'Grãos selecionados, moagem na hora. Espresso, americano ou cappuccino.',     price: 'R$ 12,00', tag: null },
    { emoji: '☕', img: 'https://images.unsplash.com/photo-1561882079-a67a3a2e1046?w=400&h=250&fit=crop&q=80', name: 'Café com Leite',         desc: 'Espresso duplo com leite vaporizado. Latte, flat white ou macchiato.',       price: 'R$ 15,00', tag: null },
    { emoji: '🍵', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=250&fit=crop&q=80', name: 'Chá Artesanal',         desc: 'Camomila, hortelã, erva-cidreira ou hibisco. Com mel da Serra. 400ml.',     price: 'R$ 10,00', tag: null },
    { emoji: '🧋', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=250&fit=crop&q=80', name: 'Milk Shake',         desc: 'Chocolate, morango, baunilha ou Oreo. Batido grosso e cremoso. 400ml.',     price: 'R$ 24,00', tag: 'Popular' },
    { emoji: '🥛', img: 'https://images.unsplash.com/photo-1542990253-ade5dc0eb34d?w=400&h=250&fit=crop&q=80', name: 'Chocolate Quente',       desc: 'Cacau 70% com leite integral vaporizado. Cremoso e reconfortante. 300ml.',  price: 'R$ 16,00', tag: null },
  ],
};

// ============================================================
//  RENDER MENU
// ============================================================
function renderMenu(category) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[category] || [];

  grid.innerHTML = items.map((item, idx) => {
    const uid = `item_${idx}_${Date.now()}`;
    const imgHtml = item.img
      ? `<img src="${item.img}" alt="${item.name}"
              loading="lazy"
              onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />`
      : '';
    const emojiHtml = `<span class="card-emoji-fallback" style="${item.img ? 'display:none' : ''}">${item.emoji}</span>`;
    return `
    <article class="menu-card fade-in">
      <div class="menu-card-img">
        ${item.tag ? `<span class="menu-badge-tag">${item.tag}</span>` : ''}
        ${imgHtml}
        ${emojiHtml}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="price">${item.price}</span>
          <button class="add-btn" id="addbtn_${uid}"
            onclick="handleAddClick('${uid}', '${item.name.replace(/'/g,"\\'")}', '${item.emoji}', '${item.price}')">
            + Adicionar
          </button>
        </div>
        <div class="obs-input-wrap" id="obs_${uid}">
          <input class="obs-input" id="obsinput_${uid}" type="text"
            placeholder="Alguma observação? (opcional)" maxlength="80" />
          <button class="obs-confirm-btn"
            onclick="confirmAdd('${uid}', '${item.name.replace(/'/g,"\\'")}', '${item.emoji}', '${item.price}')">
            ✅ Confirmar e adicionar
          </button>
        </div>
      </div>
    </article>`;
  }).join('');

  // Trigger fade-in after small delay
  setTimeout(() => {
    document.querySelectorAll('.menu-card.fade-in').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
    });
  }, 50);
}

// ============================================================
//  CART STATE
// ============================================================
const TAXA_DELIVERY  = 5.00;
const WHATSAPP_PHONE = '5511999999999';
const COUPONS = {
  'PRIMEIRODELIVERY': { type: 'free_delivery', label: 'Frete grátis' },
  'SABOR10':          { type: 'percent', value: 10, label: '10% de desconto' },
  'WELCOME15':        { type: 'percent', value: 15, label: '15% de desconto' },
};

let cart         = [];     // [{id, name, emoji, price, qty, obs}]
let deliveryType = 'delivery'; // 'delivery' | 'retirada'
let appliedCoupon = null;
let lastOrderMsg  = '';

// helpers
const fmt = n => 'R$ ' + n.toFixed(2).replace('.', ',');
const parsePrice = str => parseFloat(str.replace('R$ ', '').replace(',', '.'));

// ── ADD TO CART (called from menu card) ──────────────────────
function addToOrder(name, emoji, priceStr, obs = '') {
  const price = parsePrice(priceStr);
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: Date.now(), name, emoji, price, qty: 1, obs });
  }
  renderCart();
  openCart();
  saveCartStorage();
}

// ── RENDER CART ──────────────────────────────────────────────
function renderCart() {
  const empty    = document.getElementById('cartEmpty');
  const items    = document.getElementById('cartItems');
  const footer   = document.getElementById('cartFooter');
  const countEl  = document.getElementById('cartCount');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);

  // badge
  if (totalQty > 0) {
    countEl.textContent = totalQty;
    countEl.hidden = false;
  } else {
    countEl.hidden = true;
  }

  if (cart.length === 0) {
    empty.style.display  = '';
    items.style.display  = 'none';
    footer.hidden        = true;
    return;
  }

  empty.style.display  = 'none';
  items.style.display  = '';
  footer.hidden        = false;

  items.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <strong title="${item.name}">${item.name}</strong>
        <span>${fmt(item.price * item.qty)}</span>
        ${item.obs ? `<span class="ci-obs" title="${item.obs}">📝 ${item.obs}</span>` : ''}
      </div>
      <div class="ci-controls">
        <div class="qty-controls">
          <button class="qty-btn minus" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn plus"  onclick="changeQty(${item.id}, +1)">+</button>
        </div>
        <button class="ci-remove" onclick="removeItem(${item.id})">🗑 remover</button>
      </div>
    </div>
  `).join('');

  renderTotals();
}

function renderTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  let taxa = deliveryType === 'delivery' ? TAXA_DELIVERY : 0;
  let discount = 0;

  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    if (c.type === 'free_delivery') taxa = 0;
    if (c.type === 'percent') discount = subtotal * (c.value / 100);
  }

  const total = subtotal + taxa - discount;

  document.getElementById('cartSubtotal').textContent = fmt(subtotal);
  document.getElementById('cartTaxa').textContent     = taxa === 0 ? 'Grátis 🎉' : fmt(taxa);
  document.getElementById('cartTotal').textContent    = fmt(total);

  const rowTaxa = document.getElementById('rowTaxa');
  rowTaxa.style.display = deliveryType === 'delivery' ? '' : 'none';
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
  saveCartStorage();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
  saveCartStorage();
}

function saveCartStorage() {
  try { localStorage.setItem('sa_cart', JSON.stringify(cart)); } catch {}
}
function loadCartStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem('sa_cart') || '[]');
    if (Array.isArray(saved)) { cart = saved; renderCart(); }
  } catch {}
}

// ── OPEN / CLOSE CART ────────────────────────────────────────
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('backdrop').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  if (!document.getElementById('checkoutModal').classList.contains('open')) {
    document.getElementById('backdrop').classList.remove('show');
    document.body.style.overflow = '';
  }
}

// ── DELIVERY TOGGLE ──────────────────────────────────────────
document.getElementById('btnDelivery').addEventListener('click', () => {
  deliveryType = 'delivery';
  document.getElementById('btnDelivery').classList.add('active');
  document.getElementById('btnRetirada').classList.remove('active');
  renderTotals();
});
document.getElementById('btnRetirada').addEventListener('click', () => {
  deliveryType = 'retirada';
  document.getElementById('btnRetirada').classList.add('active');
  document.getElementById('btnDelivery').classList.remove('active');
  renderTotals();
});

// ── COUPON ───────────────────────────────────────────────────
document.getElementById('couponBtn').addEventListener('click', () => {
  const val = document.getElementById('couponInput').value.trim().toUpperCase();
  const msg = document.getElementById('couponMsg');
  if (COUPONS[val]) {
    appliedCoupon = val;
    msg.textContent = `✅ Cupom aplicado: ${COUPONS[val].label}`;
    msg.className   = 'coupon-msg success';
    renderTotals();
  } else {
    appliedCoupon = null;
    msg.textContent = '❌ Cupom inválido ou expirado.';
    msg.className   = 'coupon-msg error';
    renderTotals();
  }
});

// ── CART BTN ─────────────────────────────────────────────────
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartGoMenu').addEventListener('click', () => {
  closeCart();
  document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});

// ── BACKDROP click ───────────────────────────────────────────
document.getElementById('backdrop').addEventListener('click', () => {
  closeCart();
  closeCheckout();
});

// ============================================================
//  CHECKOUT FLOW
// ============================================================
let currentStep = 1;

function openCheckout() {
  closeCart();
  document.getElementById('checkoutModal').classList.add('open');
  document.getElementById('backdrop').classList.add('show');
  document.body.style.overflow = 'hidden';
  goToStep(1);
}
function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('open');
  document.getElementById('backdrop').classList.remove('show');
  document.body.style.overflow = '';
}

function goToStep(n) {
  currentStep = n;
  [1, 2, 3].forEach(i => {
    const el = document.getElementById('step' + i);
    if (el) el.hidden = (i !== n);
  });
  // Update step indicators
  document.querySelectorAll('.cstep').forEach(el => {
    const s = parseInt(el.dataset.step);
    el.classList.remove('active', 'done');
    if (s === n) el.classList.add('active');
    if (s < n)   el.classList.add('done');
  });
  // Sync delivery mode on step 2
  if (n === 2) syncDeliveryStep();
  // Build summary on step 3
  if (n === 3) buildSummary();
}

function syncDeliveryStep() {
  const dmi = document.getElementById('dmiDelivery');
  const dre = document.getElementById('dmiRetirada');
  if (deliveryType === 'delivery') {
    dmi.hidden = false; dre.hidden = true;
  } else {
    dmi.hidden = true;  dre.hidden = false;
  }
}

function buildSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  let taxa = deliveryType === 'delivery' ? TAXA_DELIVERY : 0;
  let discount = 0;
  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    if (c.type === 'free_delivery') taxa = 0;
    if (c.type === 'percent') discount = subtotal * (c.value / 100);
  }
  const total = subtotal + taxa - discount;

  const items = cart.map(i =>
    `<div class="cs-item"><span>${i.qty}x ${i.name}</span><span>${fmt(i.price * i.qty)}</span></div>`
  ).join('');

  const taxaRow = deliveryType === 'delivery'
    ? `<div class="cs-item"><span>Taxa de entrega</span><span>${taxa === 0 ? 'Grátis' : fmt(taxa)}</span></div>`
    : '';
  const discountRow = discount > 0
    ? `<div class="cs-item" style="color:#27ae60"><span>Desconto (${appliedCoupon})</span><span>−${fmt(discount)}</span></div>`
    : '';

  document.getElementById('checkoutSummary').innerHTML = `
    <h4>Resumo do pedido</h4>
    ${items}
    ${taxaRow}
    ${discountRow}
    <div class="cs-total"><span>Total</span><strong>${fmt(total)}</strong></div>
  `;
}

// Step validations
function validateStep1() {
  let ok = true;
  const nome = document.getElementById('cfNome');
  const tel  = document.getElementById('cfTel');
  [nome, tel].forEach(el => {
    if (!el.value.trim()) { el.classList.add('error'); ok = false; }
    else el.classList.remove('error');
  });
  if (!ok) {
    nome.scrollIntoView({ behavior: 'smooth', block: 'center' });
    nome.focus();
  }
  return ok;
}
function validateStep2() {
  if (deliveryType === 'retirada') return true;
  let ok = true;
  const required = ['cfRua', 'cfNum', 'cfBairro', 'cfCidade'];
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) { el.classList.add('error'); ok = false; }
    else el.classList.remove('error');
  });
  return ok;
}

// Step navigation
document.getElementById('step1Next').addEventListener('click', () => {
  if (validateStep1()) goToStep(2);
});
document.getElementById('step2Next').addEventListener('click', () => {
  if (validateStep2()) goToStep(3);
});
document.getElementById('step2Back').addEventListener('click', () => goToStep(1));
document.getElementById('step3Back').addEventListener('click', () => goToStep(2));

// Payment — show troco field
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener('change', () => {
    document.getElementById('trocoGroup').hidden = (radio.value !== 'dinheiro');
  });
});

// Checkout back / close
document.getElementById('checkoutBack').addEventListener('click', () => {
  if (currentStep > 1) goToStep(currentStep - 1);
  else closeCheckout();
});
document.getElementById('checkoutClose').addEventListener('click', closeCheckout);

// Finalizar pedido
document.getElementById('checkoutForm').addEventListener('submit', e => {
  e.preventDefault();

  const nome     = document.getElementById('cfNome').value.trim();
  const tel      = document.getElementById('cfTel').value.trim();
  const email    = document.getElementById('cfEmail').value.trim();
  const obs      = document.getElementById('cfObs').value.trim();
  const payment  = document.querySelector('input[name="payment"]:checked').value;
  const troco    = document.getElementById('cfTroco').value.trim();

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  let taxa = deliveryType === 'delivery' ? TAXA_DELIVERY : 0;
  let discount = 0;
  if (appliedCoupon) {
    const c = COUPONS[appliedCoupon];
    if (c.type === 'free_delivery') taxa = 0;
    if (c.type === 'percent') discount = subtotal * (c.value / 100);
  }
  const total = subtotal + taxa - discount;

  // Build address string
  let enderecoStr = '';
  if (deliveryType === 'delivery') {
    const rua    = document.getElementById('cfRua').value.trim();
    const num    = document.getElementById('cfNum').value.trim();
    const comp   = document.getElementById('cfComp').value.trim();
    const bairro = document.getElementById('cfBairro').value.trim();
    const cidade = document.getElementById('cfCidade').value.trim();
    const cep    = document.getElementById('cfCep').value.trim();
    enderecoStr  = `${rua}, ${num}${comp ? ', ' + comp : ''} — ${bairro}, ${cidade}${cep ? ' — CEP ' + cep : ''}`;
  }

  // Build WhatsApp message
  const payLabels = { pix: 'Pix', credito: 'Cartão de Crédito', debito: 'Cartão de Débito', dinheiro: 'Dinheiro' };
  const orderNum  = '#' + String(Date.now()).slice(-6);

  const itemLines = cart.map(i =>
    `  • ${i.qty}x ${i.name} — ${fmt(i.price * i.qty)}${i.obs ? ' _(obs: ' + i.obs + ')_' : ''}`
  ).join('\n');

  lastOrderMsg = [
    `🍽️ *NOVO PEDIDO — Sabor & Arte* ${orderNum}`,
    ``,
    `👤 *Cliente:* ${nome}`,
    `📞 *Telefone:* ${tel}`,
    email ? `📧 *E-mail:* ${email}` : '',
    ``,
    `📋 *Itens:*`,
    itemLines,
    ``,
    deliveryType === 'delivery'
      ? `🛵 *Entrega:* Delivery\n📍 *Endereço:* ${enderecoStr}`
      : `🏠 *Entrega:* Retirada no local`,
    ``,
    `💳 *Pagamento:* ${payLabels[payment]}${payment === 'dinheiro' && troco ? ' (troco p/ ' + troco + ')' : ''}`,
    discount > 0 ? `🎟️ *Cupom:* ${appliedCoupon} (−${fmt(discount)})` : '',
    taxa > 0 ? `🛵 *Taxa de entrega:* ${fmt(taxa)}` : '',
    `💰 *Total: ${fmt(total)}*`,
    obs ? `\n📝 *Obs gerais:* ${obs}` : '',
    ``,
    `_Pedido enviado pelo site Sabor & Arte_`,
  ].filter(Boolean).join('\n');

  // Show success
  document.getElementById('checkoutForm').hidden  = true;
  document.getElementById('checkoutSuccess').hidden = false;
  document.getElementById('successOrderNum').textContent = `Pedido ${orderNum}`;
  document.querySelector('.checkout-steps').style.display = 'none';

  // Clear cart
  cart = [];
  appliedCoupon = null;
  saveCartStorage();
  renderCart();
});

// Success actions
document.getElementById('successWhatsapp').addEventListener('click', () => {
  window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lastOrderMsg)}`, '_blank');
});
document.getElementById('successClose').addEventListener('click', () => {
  closeCheckout();
  // Reset modal state
  setTimeout(() => {
    document.getElementById('checkoutForm').hidden    = false;
    document.getElementById('checkoutSuccess').hidden = true;
    document.querySelector('.checkout-steps').style.display = '';
    document.getElementById('checkoutForm').reset();
    goToStep(1);
  }, 400);
});

// Checkout button in cart
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return;
  openCheckout();
});

// CEP auto-format
document.getElementById('cfCep').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 8);
  if (v.length > 5) v = v.slice(0,5) + '-' + v.slice(5);
  e.target.value = v;
});

// Tel auto-format
document.getElementById('cfTel').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6) v = '(' + v.slice(0,2) + ') ' + v.slice(2,7) + '-' + v.slice(7);
  else if (v.length > 2) v = '(' + v.slice(0,2) + ') ' + v.slice(2);
  e.target.value = v;
});

// ============================================================
//  MENU CARD INTERACTIONS
// ============================================================
function handleAddClick(uid, name, emoji, price) {
  // toggle obs input
  const wrap = document.getElementById('obs_' + uid);
  const btn  = document.getElementById('addbtn_' + uid);
  if (wrap.classList.contains('show')) {
    // second click without obs — add directly
    confirmAdd(uid, name, emoji, price);
  } else {
    wrap.classList.add('show');
    btn.textContent = 'Pular obs →';
    document.getElementById('obsinput_' + uid).focus();
  }
}

function confirmAdd(uid, name, emoji, price) {
  const obs  = (document.getElementById('obsinput_' + uid)?.value || '').trim();
  const btn  = document.getElementById('addbtn_' + uid);
  const wrap = document.getElementById('obs_' + uid);

  addToOrder(name, emoji, price, obs);

  // feedback visual
  btn.textContent = '✅ Adicionado!';
  btn.classList.add('added');
  wrap.classList.remove('show');

  setTimeout(() => {
    btn.textContent = '+ Adicionar';
    btn.classList.remove('added');
    if (document.getElementById('obsinput_' + uid))
      document.getElementById('obsinput_' + uid).value = '';
  }, 1800);
}

// ============================================================
//  TABS
// ============================================================
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});

// Initial render
renderMenu('pizzas');

// ============================================================
//  NAVBAR — scroll effect
// ============================================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ============================================================
//  HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }
});

// ============================================================
//  INTERSECTION OBSERVER — fade-in
// ============================================================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function observeElements() {
  document.querySelectorAll('.feature-card, .depoimento-card, .sobre-text, .sobre-image, .contato-info, .contato-form').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

observeElements();

// ============================================================
//  FORM SUBMIT
// ============================================================
document.getElementById('contatoForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Enviando...';
  btn.disabled = true;

  // Simula envio
  setTimeout(() => {
    e.target.reset();
    btn.textContent = 'Enviar Mensagem';
    btn.disabled = false;
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
});

// ============================================================
//  SMOOTH SCROLL para links âncora
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============================================================
//  PWA — INSTALL PROMPT
// ============================================================
let deferredInstallPrompt = null;
const pwaBanner     = document.getElementById('pwaBanner');
const pwaInstallBtn = document.getElementById('pwaInstallBtn');
const pwaCancelBtn  = document.getElementById('pwaCancelBtn');

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;

  // Mostra o banner após 3 s se o usuário ainda não instalou
  const dismissed = sessionStorage.getItem('pwa-banner-dismissed');
  if (!dismissed) {
    setTimeout(() => {
      pwaBanner.hidden = false;
      pwaBanner.classList.add('pwa-banner--visible');
    }, 3000);
  }
});

pwaInstallBtn?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  pwaBanner.hidden = true;
  deferredInstallPrompt.prompt();
  const { outcome } = await deferredInstallPrompt.userChoice;
  console.log('[PWA] Install outcome:', outcome);
  deferredInstallPrompt = null;
});

pwaCancelBtn?.addEventListener('click', () => {
  pwaBanner.hidden = true;
  sessionStorage.setItem('pwa-banner-dismissed', '1');
});

// Oculta banner se o app já foi instalado
window.addEventListener('appinstalled', () => {
  pwaBanner.hidden = true;
  deferredInstallPrompt = null;
  console.log('[PWA] App instalado com sucesso!');
});

// ============================================================
//  ANIMAÇÃO HAMBURGER
// ============================================================
const style = document.createElement('style');
style.textContent = `
  .hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.active span:nth-child(2) { opacity: 0; }
  .hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
`;
document.head.appendChild(style);

// ============================================================
//  RESTORE CART FROM STORAGE
// ============================================================
loadCartStorage();
