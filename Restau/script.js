
const menuData = {
    entrees: [
        { id: "e1", name: "Foie Gras Poêlé au Porto", price: 28, desc: "Pain d'épices maison grillé, réduction de figues fraîches.", ingredients: "Foie gras de canard IGP Sud-Ouest, farine de seigle, figues, Porto rouge, mélange 5 épices.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhDtlYyIQKUT55rzVhfSweuIRdRPHApPA16rqS-4u05w&s=10" },
        { id: "e2", name: "Carpaccio de Saint-Jacques au Yuzu", price: 24, desc: "Zestes de yuzu confits, huile de truffe blanche sauvage.", ingredients: "Noix de Saint-Jacques, yuzu bio, huile d'olive infusée à la truffe blanche, fleur de sel, baies roses.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvcIsr3Ycmhc6qZqjmmbor1nSVTOnx-R457ZLcjVfuuA&s=10" },
        { id: "e3", name: "Velouté de Potimarron aux Châtaignes", price: 18, desc: "Émulsion de châtaignes des bois, éclats de noisettes.", ingredients: "Potimarron local, crème d'Isigny, châtaignes grillées, huile de noisette, cerfeuil.", img: "https://www.healthyfoodcreation.fr/wp-content/uploads/2025/10/veloutepotichataigne-1.jpg" },
        { id: "e4", name: "Œuf Parfait et Émulsion de Sous-Bois", price: 19, desc: "Cuit à 64°C, mousseline de topinambour et champignons.", ingredients: "Œuf bio, topinambours, cèpes et girolles fraîches, beurre de baratte, tuile de pain.", img: "data:image/jpeg;base64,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" },
        { id: "e5", name: "Tartare de Thon Rouge et Avocat", price: 22, desc: "Thon de ligne, avocat infusé à la lime, gingembre confit.", ingredients: "Thon rouge, avocat, jus de lime, huile de sésame grillé, coriandre fraîche, gingembre.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" },
        { id: "e6", name: "Asperges Vertes et Sabayon Agrumes", price: 21, desc: "Asperges rôties, sabayon léger à l'orange sanguine.", ingredients: "Asperges vertes, jaunes d'œufs, réduction d'orange sanguine, beurre clarifié, poivre de Timut.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "e7", name: "Ravioles de Homard Bleu", price: 29, desc: "Pâte fine maison, bisque corsée parfumée à l'estragon.", ingredients: "Homard bleu, farine de blé tendre, ricotta, carottes, céleri, cognac, estragon frais.", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80" },
        { id: "e8", name: "Escargots de Bourgogne en Coque", price: 20, desc: "Beurre persillé traditionnel à l'ail des ours croustillant.", ingredients: "Escargots gros gris, beurre de baratte, persil plat, ail des ours, chapelure panko.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80" },
        { id: "e9", name: "Ceviche de Dorade Royale", price: 23, desc: "Lait de tigre à la noix de coco, patate douce confite.", ingredients: "Filet de dorade, lait de coco, jus de citron vert, piment doux, oignons rouges, coriandre.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" },
        { id: "e10", name: "Burrata Crémeuse et Tomates d'Antan", price: 19, desc: "Cœur coulant, pesto de basilic et pignons torréfiés.", ingredients: "Burrata des Pouilles, tomates anciennes, huile d'olive d'exception, basilic, pignons de pin.", img: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80" },
        { id: "e11", name: "Tataki de Saumon d'Écosse", price: 22, desc: "Croûte de sésame noir, réduction de soja caramélisée.", ingredients: "Saumon Label Rouge, sésame blanc et noir, sauce soja, mirin, jeunes pousses de daikon.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "e12", name: "Consommé de Volaille aux Truffes", price: 25, desc: "Bouillon clarifié, brunoise de légumes et lamelles de truffe.", ingredients: "Volaille fermière, truffe noire d'hiver, carottes, poireaux, céleri, aromates.", img: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&w=600&q=80" },
        { id: "e13", name: "Poulpe Grillé et Crème de Chorizo", price: 24, desc: "Tentacule croustillante, émulsion douce au chorizo ibérique.", ingredients: "Poulpe de roche, chorizo Bellota, pommes de terre safranées, piment d'Espelette.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80" },
        { id: "e14", name: "Gyoza de Canard Confit", price: 21, desc: "Raviolis japonais farcis à l'effiloché de canard, sauce ponzu.", ingredients: "Cuisse de canard confite, oignons, chou chinois, sauce soja, agrumes, gingembre.", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80" },
        { id: "e15", name: "Fine Tarte aux Cèpes Rôtis", price: 23, desc: "Feuilletage inversé, crème de parmesan et cèpes frais.", ingredients: "Cèpes, pâte feuilletée, crème liquide, Parmesan AOP, gousse d'ail, thym frais.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "e16", name: "Langoustines Royales Snackées", price: 31, desc: "Purée d'artichaut, écume de verveine du jardin.", ingredients: "Langoustines fraîches, artichauts Camus, feuilles de verveine, beurre doux, citron.", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80" },
        { id: "e17", name: "Compression de Poireaux et Crabe", price: 22, desc: "Poireaux crayons fondants, chair de tourteau, vinaigrette iodée.", ingredients: "Tourteau frais, poireaux, huile de pépins de raisin, vinaigre de Xérès, œufs de saumon.", img: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80" },
        { id: "e18", name: "Sweetbread (Ris de Veau) Croustillant", price: 26, desc: "Doré au sautoir, fine mousseline de céleri-rave.", ingredients: "Ris de veau, lait, céleri-rave, fond de veau, chapelure maison, beurre noisette.", img: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&w=600&q=80" },
        { id: "e19", name: "Huîtres N°3 Gélifiée Hibiscus", price: 25, desc: "Marennes Oléron, perles d'hibiscus et vinaigre d'échalote.", ingredients: "Huîtres spéciales N°3, fleurs d'hibiscus séchées, agar-agar, vinaigre de vin rouge, échalotes.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" },
        { id: "e20", name: "Mendians de Légumes Racines", price: 17, desc: "Betteraves, navets et radis glacés au jus d'argousier.", ingredients: "Betteraves multicolores, navets boules d'or, radis noir, jus d'argousier, sirop d'érable.", img: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&w=600&q=80" }
    ],
    plats: [
        { id: "p1", name: "Filet de Bœuf Rossini Moderne", price: 45, desc: "Tranche de foie gras poêlé, truffe fraîche, écrasé de vitelotte.", ingredients: "Filet de bœuf Charolais, médaillon de foie gras, truffe noire, pommes de terre vitelotte, jus corsé.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: "p2", name: "Risotto Crémeux aux Morilles", price: 32, desc: "Riz Carnaroli, copeaux de parmesan affiné 30 mois.", ingredients: "Riz Carnaroli, morilles fraîches, bouillon de légumes, Parmesan Reggiano AOP, ail des ours.", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80" },
        { id: "p3", name: "Bar de Ligne Rôti sur Peau", price: 38, desc: "Asperges vertes croquantes, émulsion au beurre blanc agrumes.", ingredients: "Filet de bar sauvage, asperges, beurre blanc fouetté au jus d'orange sanguine et citron.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "p4", name: "Magret de Canard Laqué au Miel", price: 36, desc: "Polenta crémeuse au romarin, déclinaison de carottes fanes.", ingredients: "Magret de canard, miel de châtaignier, polenta, carottes de couleur, jus réduit aux épices.", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80" },
        { id: "p5", name: "Côte d'Agneau en Croûte d'Herbes", price: 39, desc: "Jus d'agneau réduit, étuvée de petits pois à la menthe.", ingredients: "Carré d'agneau, chapelure, romarin, thym, persil, petits pois frais, menthe, oignons grelots.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: "p6", name: "Sole Meunière Réinventée", price: 42, desc: "Filets de sole dorés, câpres frites et suprêmes de citron bicolore.", ingredients: "Sole commune, beurre noisette, farine, citron jaune et vert, câpres de Pantelleria.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "p7", name: "Pigeonneau des Landes en Deux Cuissons", price: 41, desc: "Suprême rôti, cuisse confite, déclinaison de panais.", ingredients: "Pigeonneau entier, panais en purée et rôti, jus de carcasse au cacao, pousses d'épinard.", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80" },
        { id: "p8", name: "Turbot Poche au Lait de Noisette", price: 46, desc: "Poireaux crayons étuvés, caviar de Sologne.", ingredients: "Filet de turbot sauvage, lait de noisette, poireaux, beurre blanc, caviar esturgeon.", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80" },
        { id: "p9", name: "Pluma Ibérique de Pata Negra", price: 37, desc: "Saisie à la plancha, pommes grenailles confites à l'ail rose.", ingredients: "Pluma de porc ibérique, pommes de terre grenailles, gousses d'ail rose de Billom, thym.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: "p10", name: "Homard Entier Thermidor Modernisé", price: 55, desc: "Sauce onctueuse moutardée, estragon et gratin léger.", ingredients: "Homard breton, crème fraîche, moutarde à l'ancienne, vin blanc, gruyère suisse, estragon.", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80" },
        { id: "p11", name: "Filet de Saint-Pierre aux Artichauts", price: 44, desc: "Artichauts poivrade tournés, émulsion de coquillages.", ingredients: "Saint-Pierre sauvage, artichauts poivrade, coques, moules, crème, vin blanc, safran.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "p12", name: "Poitrine de Cochon de Lait Croustillante", price: 34, desc: "Cuite 24h à basse température, mousseline de patate douce pique.", ingredients: "Cochon de lait, patate douce, piment d'Espelette, sirop d'érable pour le laquage.", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80" },
        { id: "p13", name: "Gnocchis Maison à la Truffe d'Alba", price: 35, desc: "Gnocchis de pomme de terre légers, crème au pecorino romain.", ingredients: "Pommes de terre bintje, farine, truffe blanche d'Alba, Pecorino Romano, poivre noir moulu.", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80" },
        { id: "p14", name: "Chevreuil Sauce Grand Veneur", price: 43, desc: "Pavé de biche, purée de céleri aux pommes, sauce groseille.", ingredients: "Viande de chevreuil, os de gibier, vin rouge, gelée de groseilles, céleri-rave, pommes Gala.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: "p15", name: "Lieu Jaune de Ligne en Papillote", price: 33, desc: "Légumes d'hiver croquants, huile de livèche parfumée.", ingredients: "Lieu jaune, topinambours, panais, carottes, huile de livèche faite maison, fleur de sel.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "p16", name: "Quasi de Veau Rôti au Foin", price: 38, desc: "Infusé au foin de montagne, fricassée de girolles d'automne.", ingredients: "Quasi de veau, foin bio, girolles, échalotes, beurre de baratte, fond de veau réduit.", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80" },
        { id: "p17", name: "Déclinaison de Courges et Tofu Fumé", price: 29, desc: "Assiette 100% végétale, textures de butternut et potiron au curry.", ingredients: "Butternut, potiron, tofu fumé au bois de hêtre, lait de coco, graines de courge grillées.", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80" },
        { id: "p18", name: "Caneton Challandais aux Cerises", price: 42, desc: "Filets saignants, cerises griottes confites au vinaigre balsamique.", ingredients: "Caneton de Challans, cerises griottes, vinaigre balsamique de Modène, fond de canard.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
        { id: "p19", name: "Flétan Blanc de Norvège Éuvé", price: 41, desc: "Mousseline de chou-fleur blanc, réduction de bière ambrée.", ingredients: "Flétan blanc, chou-fleur, crème double, bière ambrée artisanale, beurre, mini-poireaux.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
        { id: "p20", name: "Noix de Ris de Veau Braisées", price: 47, desc: "Glacées au jus de truffe, macaroni zita farcis aux cèpes.", ingredients: "Ris de veau, truffe noire, pâtes zita, cèpes séchés, crème fraîche, fond de veau blanc.", img: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80" }
    ],
    desserts: [
        { id: "d1", name: "Soufflé au Chocolat Noir 70%", price: 16, desc: "Cœur coulant intense, glace artisanale vanille de Madagascar.", ingredients: "Chocolat noir 70%, œufs de plein air, gousse de vanille Bourbon, sucre pure canne.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
        { id: "d2", name: "Tarte Tatin Revisitée et Isigny", price: 14, desc: "Pommes confites de longues heures, crème fraîche crue cannelle.", ingredients: "Pommes Pink Lady, beurre de sarrasin, pâte feuilletée, crème crue d'Isigny, cannelle.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "d3", name: "Sphère Surprise aux Fruits Rouges", price: 15, desc: "Coque en sucre soufflé, meringue craquante, coulis chaud.", ingredients: "Sucre d'art, fraises gariguettes, framboises, meringue légère, coulis chaud de mûres.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
        { id: "d4", name: "Mille-Feuille Vanille et Caramel", price: 15, desc: "Feuilletage caramélisé, crème diplomate vanille de Tahiti.", ingredients: "Pâte feuilletée maison, gousses de vanille de Tahiti, sucre, crème fouettée, fleur de sel.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
        { id: "d5", name: "Baba au Rhum Vieux Agricole", price: 16, desc: "Pâte briochée imbibée, chantilly légère gousse de vanille.", ingredients: "Farine, beurre, œufs, Rhum vieux ambré 12 ans d'âge, crème 35% de matières grasses, sucre.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
        { id: "d6", name: "Citron en Trompe-l'Œil Créatif", price: 17, desc: "Coque chocolat blanc craquante, mousse citron intense et menthe.", ingredients: "Citron jaune, chocolat blanc Yuzu Valrhona, menthe fraîche, biscuit dacquoise amande.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
        { id: "d7", name: "Paris-Brest Signature au Praliné", price: 15, desc: "Pâte à choux légère, crème mousseline praliné noisette coulant.", ingredients: "Pâte à choux, noisettes du Piémont caramélisées, amandes, beurre blanc, fleur de sel.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
        { id: "d8", name: "Pavlova Légère aux Figues et Miel", price: 14, desc: "Meringue craquante, crème montée, figues fraîches rôties au miel.", ingredients: "Blancs d'œufs, sucre glace, figues de saison, miel de lavande, crème fouettée.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "d9", name: "Le Café Gourmand de L'Étoile", price: 18, desc: "Sélection d'un expresso Grand Cru accompagné de 4 mini-créations.", ingredients: "Café Arabica d'Éthiopie, mini-éclair, mini-macaron, carré chocolat, mini-tartelette.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
        { id: "d10", name: "Finger Framboise et Pistache", price: 16, desc: "Biscuit financier pistache d'Iran, ganache montée framboise.", ingredients: "Pistaches vertes moulues, brisures de framboises, beurre, chocolat blanc, gélatine.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
        { id: "d11", name: "Eclair XXL à la Noisette Sauvage", price: 15, desc: "Pâte à choux fine, crème pâtissière noisette, glaçage miroir.", ingredients: "Pâte à choux, noisettes grillées, lait entier, œufs, sucre de canne, chocolat au lait.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
        { id: "d12", name: "Croustillant Poire et Caramel Salé", price: 14, desc: "Feuilles de brick croustillantes, poires pochées et caramel.", ingredients: "Poires Conférence, feuilles de brick, beurre, sucre, crème fraîche, sel de l'Himalaya.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "d13", name: "Verrine Douceur d'Exotisme", price: 13, desc: "Mousse mangue, brunoise d'ananas, crumble spéculoos épicé.", ingredients: "Mangue mûre, ananas Victoria, biscuits spéculoos, mascarpone, citron vert.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
        { id: "d14", name: "Macaron Géant à la Truffe Noire", price: 19, desc: "Coques macaron amande, ganache au chocolat noir infusée truffe.", ingredients: "Poudre d'amande, blancs d'œufs, sucre glace, truffe noire d'hiver, crème double.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
        { id: "d15", name: "Crème Brûlée Infusée au Thé Matcha", price: 14, desc: "Grand classique revisité au thé vert matcha de cérémonie.", ingredients: "Crème liquide, jaunes d'œufs, sucre roux pour caraméliser, poudre de thé matcha bio.", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
        { id: "d16", name: "Moelleux Châtaigne et Glace Yaourt", price: 15, desc: "Biscuit fondant à la farine de châtaigne ardennaise, glace acide.", ingredients: "Farine de châtaigne, purée de marrons, beurre, œufs, yaourt grec fermier pour la glace.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "d17", name: "Carpaccio d'Ananas et Coriandre", price: 13, desc: "Fines tranches d'ananas marinées, sorbet citron vert maison.", ingredients: "Ananas, sirop de sucre de canne, feuilles de coriandre, citron vert.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" },
        { id: "d18", name: "Ganache Intense Kawa et Cardamome", price: 16, desc: "Chocolat noir crémeux parfumé, tuile croustillante au grué.", ingredients: "Chocolat de couverture 65%, infusion de café, graines de cardamome verte, grué de cacao.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80" },
        { id: "d19", name: "Assiette de Fromages Affinés d'Auteurs", price: 18, desc: "Sélection de 4 fromages d'exception et confiture de cerises.", ingredients: "Comté 24 mois, Roquefort artisanal, Chèvre du Berry, Brillat-Savarin, confiture noire.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80" },
        { id: "d20", name: "Sorbet Récolte du Verger", price: 12, desc: "Trois boules de sorbets de fruits plein fruit cueillis à maturité.", ingredients: "Plein fruit de saison (Poire, Pomme, Abricot), eau purifiée, sucre de canne biologique.", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80" }
    ],
    boissons: [
        { id: "b1", name: "Cocktail Signature 'L'Étoile'", price: 18, desc: "Champagne millésimé, liqueur de sureau, infusion basilic.", ingredients: "Champagne Grand Cru, liqueur de fleur de sureau, basilic frais, citron.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
        { id: "b2", name: "Château Margaux 2015 (Au verre)", price: 32, desc: "Un nectar d'un équilibre absolu pour vos viandes.", ingredients: "Cépages Cabernet Sauvignon, Merlot. Notes de fruits noirs et épices fines.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b3", name: "Nectar de Poire Artisanale", price: 10, desc: "Pressé à froid par un producteur local, sans sucres.", ingredients: "100% Poires Williams d'ateliers éco-responsables, pulpe préservée.", img: "https://images.unsplash.com/photo-1623065422902-30a2d299dd4d?auto=format&fit=crop&w=600&q=80" },
        { id: "b4", name: "Eau Fine de Clarté Filtrée (75cl)", price: 7, desc: "Micro-filtrée sur place, plate ou pétillante intense.", ingredients: "Eau locale pure filtrée sur charbon actif, gazéifiée à la demande.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" },
        { id: "b5", name: "Mocktail 'Virgin Garden'", price: 12, desc: "Distillat sans alcool, eau de concombre, menthe et aloe vera.", ingredients: "Seedlip Garden non-alcoolisé, jus de concombre frais, menthe, sirop d'aloe vera.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
        { id: "b6", name: "Puligny-Montrachet Boissonneau 2020", price: 28, desc: "Vin blanc de Bourgogne élégant, idéal sur les poissons fins.", ingredients: "Cépage 100% Chardonnay. Notes de beurre frais, de noisette grillée et minérales.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b7", name: "Champagne Dom Pérignon Brut", price: 45, desc: "La coupe. Bulles ultra fines, attaque vive et finale briochée.", ingredients: "Pinot Noir et Chardonnay sélection Grand Cru, bouteille vieillie en cave de craie.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
        { id: "b8", name: "Cocktail Vieux Carré Historique", price: 20, desc: "Seigle whiskey, Cognac VSOP, Bénédictine, bitters.", ingredients: "Rye Whiskey, Cognac, Vermouth rouge doux, liqueur de Bénédictine, Angostura.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b9", name: "Saint-Émilion Grand Cru 2018", price: 21, desc: "Verre de vin rouge de Bordeaux, structuré et charnu.", ingredients: "Cépage majoritaire Merlot. Arômes de cerise noire mûre, de sous-bois et de tanins fondus.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b10", name: "Bière Artisanale IPA Blonde", price: 9, desc: "Bière brassée localement, amertume franche, notes agrumes.", ingredients: "Eau, malt d'orge caramélisé, houblons Citra et Mosaic, levures de haute fermentation.", img: "https://images.unsplash.com/photo-1623065422902-30a2d299dd4d?auto=format&fit=crop&w=600&q=80" },
        { id: "b11", name: "Cold Brew Café Glacé Maison", price: 8, desc: "Café infusé à froid pendant 16h, servi sur glace.", ingredients: "Grains de café Bourbon rond de Colombie torréfiés, eau purifiée glacée.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" },
        { id: "b12", name: "Jus de Pomme Trouble Bio", price: 9, desc: "Pommes anciennes de vergers haute-tige normands.", ingredients: "100% pur jus de pommes pressées sans clarification pour garder les nutriments.", img: "https://images.unsplash.com/photo-1623065422902-30a2d299dd4d?auto=format&fit=crop&w=600&q=80" },
        { id: "b13", name: "Thé Vert Sencha de Kyoto", price: 9, desc: "Thé d'origine japonaise servi dans les règles de l'art.", ingredients: "Feuilles de thé vert Sencha de première récolte printanière, eau chauffée à 75°C.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" },
        { id: "b14", name: "Infusion Réconfort Saisonnier", price: 8, desc: "Mélange de plantes sèches et fraîches issues du potager.", ingredients: "Verveine, menthe poivrée, camomille matricaire, miel de fleurs sauvages.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" },
        { id: "b15", name: "Cocktail Negroni au Gin Vieilli", price: 18, desc: "Gin de distillation traditionnelle, Campari, vermouth rouge.", ingredients: "Gin distillé vieilli en fût de chêne, Campari amer, Vermouth doux artisanal, zeste d'orange.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
        { id: "b16", name: "Whisky Single Malt 18 ans d'âge", price: 26, desc: "Le verre de 4cl. Notes tourbées intenses et fumées salines.", ingredients: "Distillat d'orge maltée d'Écosse (Islay), eau de source locale, vieillissement en fût de Bourbon.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b17", name: "Nectar Mandarine de Sicile", price: 10, desc: "Agrumes cueillis à la main, douceur acidulée équilibrée.", ingredients: "Pur jus de mandarines de Sicile bio, juste quantité de sirop de sucre bio.", img: "https://images.unsplash.com/photo-1623065422902-30a2d299dd4d?auto=format&fit=crop&w=600&q=80" },
        { id: "b18", name: "Kombucha Maison au Gingembre", price: 9, desc: "Boisson vivante fermentée sur place, fine pétillance naturelle.", ingredients: "Thé noir infusé, culture symbiotique de bactéries et levures, jus de gingembre frais.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" },
        { id: "b19", name: "Châteauneuf-du-Pape Élevé 2017", price: 24, desc: "Vin rouge puissant de la Vallée du Rhône méridionale.", ingredients: "Cépages Grenache, Syrah, Mourvèdre. Notes de fruits mûrs, de poivre et de garrigue.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80" },
        { id: "b20", name: "Café Expresso Blend Maison Ristretto", price: 5, desc: "Torréfaction artisanale foncée pour un corps puissant.", ingredients: "Mélange exclusif 80% Arabica d'Amérique Centrale et 20% Robusta de qualité supérieure.", img: "https://images.unsplash.com/photo-1608885898957-a599fb1698d6?auto=format&fit=crop&w=600&q=80" }
    ]
};

// ÉTAT GLOBAL DE L'APPLICATION (Le Panier)
let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    
    // Éléments du DOM
    const menuGrid = document.getElementById("menuGrid");
    const tabButtons = document.querySelectorAll(".tab-btn");
    
    const cartToggleBtn = document.getElementById("cartToggleBtn");
    const cartSidebar = document.getElementById("cartSidebar");
    const cartOverlay = document.getElementById("cartOverlay");
    const closeCartBtn = document.getElementById("closeCartBtn");
    
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const cartTotalAmount = document.getElementById("cartTotalAmount");
    const cartCount = document.getElementById("cartCount");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const productModal = document.getElementById("productModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalProductContent = document.getElementById("modalProductContent");

    // --- 1. AFFICHAGE DE LA CARTE COMMERCIALE ---
    let currentCategory = "entrees";
    let showAll = false; // Permet de savoir si on a cliqué sur "Voir plus"
    const ITEMS_PER_PAGE = 6; // Nombre de plats affichés au départ

    const loadMoreBtn = document.getElementById("loadMoreBtn");

    const renderMenu = (category) => {
        if(!menuGrid) return; 
        menuGrid.innerHTML = "";
        currentCategory = category;
        
        const allItems = menuData[category];
        // Si showAll est faux, on coupe le tableau pour n'avoir que les 6 premiers
        const itemsToRender = showAll ? allItems : allItems.slice(0, ITEMS_PER_PAGE);
        
        itemsToRender.forEach(item => {
            const card = document.createElement("div");
            card.className = "product-card animate-card";
            card.innerHTML = `
                <div style="overflow:hidden;">
                    <img src="${item.img}" alt="${item.name}" class="product-card-img">
                </div>
                <div class="product-card-body">
                    <h3 class="product-card-title">${item.name}</h3>
                    <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:15px;">${item.desc}</p>
                    <div class="product-card-price">${item.price.toFixed(2)} €</div>
                </div>
            `;
            
            card.addEventListener("click", () => openProductDetails(item));
            menuGrid.appendChild(card);
        });

        // Gestion de la visibilité du bouton "Voir plus"
        if (loadMoreBtn) {
            if (showAll || allItems.length <= ITEMS_PER_PAGE) {
                loadMoreBtn.classList.add("hidden-btn"); // On cache le bouton si tout est affiché
            } else {
                loadMoreBtn.classList.remove("hidden-btn");
                loadMoreBtn.innerText = `Voir plus (${allItems.length - ITEMS_PER_PAGE} restants)`;
            }
        }
    };

    // Clic sur le bouton "Voir plus"
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", () => {
            showAll = true; // On change l'état pour tout afficher
            renderMenu(currentCategory); // On rafraîchit la grille
        });
    }

    // Changement d'onglets (Entrées, Plats, etc.)
    tabButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabButtons.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            
            showAll = false; // On réinitialise la limite à 6 quand on change de catégorie
            renderMenu(e.target.getAttribute("data-target"));
        });
    });

    // Chargement initial
    renderMenu("entrees");

    // Changement d'onglets
    tabButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabButtons.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            renderMenu(e.target.getAttribute("data-target"));
        });
    });

    document.addEventListener("DOMContentLoaded", () => {
    const resDateInput = document.getElementById("resDate");
    const resTimeSelect = document.getElementById("resTime");

    // 1. Définir la date minimale du calendrier à "Aujourd'hui" pour éviter les réservations passées
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayString = `${yyyy}-${mm}-${dd}`;
    
    if (resDateInput) {
        resDateInput.min = todayString;
        // Optionnel : mettre par défaut la date d'aujourd'hui
        resDateInput.value = todayString;
    }

    // 2. Fonction pour filtrer les heures en temps réel
    function filterHours() {
        if (!resDateInput || !resTimeSelect) return;

        const selectedDate = resDateInput.value;
        const now = new Date();
        
        // Récupérer l'heure et les minutes actuelles
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        // Parcourir toutes les options du select (sauf la première "Choisir l'heure...")
        const options = resTimeSelect.options;
        
        for (let i = 1; i < options.length; i++) {
            const option = options[i];
            const timeValue = option.value; // Ex: "12:30"
            const [optionHour, optionMinute] = timeValue.split(':').map(Number);

            // Si la date choisie est aujourd'hui, on compare les heures
            if (selectedDate === todayString) {
                if (optionHour < currentHour || (optionHour === currentHour && optionMinute <= currentMinute)) {
                    option.disabled = true;  // Désactive l'option passée
                    option.style.display = "none"; // La masque visuellement sur certains navigateurs
                } else {
                    option.disabled = false;
                    option.style.display = "block";
                }
            } else {
                // Si c'est un autre jour (futur), toutes les options sont disponibles
                option.disabled = false;
                option.style.display = "block";
            }
        }

        // Si l'option actuellement sélectionnée vient d'être désactivée, on remet le select à zéro
        if (resTimeSelect.selectedOptions[0] && resTimeSelect.selectedOptions[0].disabled) {
            resTimeSelect.value = "";
        }
    }

    // Écouter les changements sur le champ Date pour rafraîchir les heures disponibles
    if (resDateInput) {
        resDateInput.addEventListener("change", filterHours);
    }

    // Exécuter la fonction une première fois au chargement
    filterHours();
});

    // Chargement initial
    renderMenu("entrees");

    // --- 2. GESTION DE LA FENÊTRE DÉTAILS (MODALE) ---
    const openProductDetails = (item) => {
        modalProductContent.innerHTML = `
            <div class="modal-grid">
                <img src="${item.img}" alt="${item.name}" class="modal-img">
                <div>
                    <h3 class="modal-title">${item.name}</h3>
                    <div class="modal-price">${item.price.toFixed(2)} €</div>
                    <div class="modal-ingredients">
                        <h5>Ingrédients & Composition :</h5>
                        <p>${item.ingredients}</p>
                    </div>
                    <button class="btn btn-primary btn-block" id="modalAddBtn">
                        <i class="fa-solid fa-plus"></i> Ajouter à la commande
                    </button>
                </div>
            </div>
        `;
        
        productModal.classList.add("open");
        modalOverlay.classList.add("open");

        // Action d'ajout depuis la modale
        document.getElementById("modalAddBtn").addEventListener("click", () => {
            addToCart(item);
            closeModal();
            openCart(); // Ouvre le panier pour montrer l'action de succès UI
        });
    };

    const closeModal = () => {
        productModal.classList.remove("open");
        modalOverlay.classList.remove("open");
    };

    if(closeModalBtn) {
        closeModalBtn.addEventListener("click", closeModal);
        modalOverlay.addEventListener("click", closeModal);
    }

    // --- 3. LOGIQUE DU PANIER ---
    const openCart = () => { cartSidebar.classList.add("open"); cartOverlay.classList.add("open"); };
    const closeCart = () => { cartSidebar.classList.remove("open"); cartOverlay.classList.remove("open"); };

    if(cartToggleBtn) {
        cartToggleBtn.addEventListener("click", openCart);
        closeCartBtn.addEventListener("click", closeCart);
        cartOverlay.addEventListener("click", closeCart);
    }

    const addToCart = (item) => {
        // Vérifie si le plat est déjà présent
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        updateCartUI();
    };

    window.removeItem = (itemId) => {
        cart = cart.filter(item => item.id !== itemId);
        updateCartUI();
    };

    const updateCartUI = () => {
        cartItemsContainer.innerHTML = "";
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Votre panier est vide.</p>';
            cartTotalAmount.innerText = "0.00 €";
            cartCount.innerText = "0";
            checkoutBtn.disabled = true;
            return;
        }

        let total = 0;
        let count = 0;

        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const itemRow = document.createElement("div");
            itemRow.className = "cart-item";
            itemRow.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price.toFixed(2)} € x ${item.quantity}</p>
                </div>
                <button class="remove-item-btn" onclick="removeItem('${item.id}')" aria-label="Supprimer">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemRow);
        });

        cartTotalAmount.innerText = `${total.toFixed(2)} €`;
        cartCount.innerText = count;
        checkoutBtn.disabled = false;
    };

    

    // --- 4. ACTION DE PASSAGE DE COMMANDE ---

        if (checkoutBtn) {
            checkoutBtn.addEventListener("click", () => {
                // Optionnel : vérifie si le panier n'est pas vide avant de rediriger
                // ex: if (panier.length === 0) { alert("Votre panier est vide"); return; }
                
                // Redirection vers la page de paiement
                window.location.href = "checkout.html";
            });
        }

    document.addEventListener("DOMContentLoaded", () => {
        const resDateInput = document.getElementById("resDate");
        const resTimeInput = document.getElementById("resTime");
    
        // 1. Configuration de la date d'aujourd'hui
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const todayString = `${yyyy}-${mm}-${dd}`;
        
        if (resDateInput) {
            resDateInput.min = todayString;
            resDateInput.value = todayString; // Date du jour par défaut
        }
    
        // 2. Gestion des limites de l'heure en temps réel
        function updateTimeLimits() {
            if (!resDateInput || !resTimeInput) return;
    
            const selectedDate = resDateInput.value;
            const now = new Date();
    
            // Si c'est aujourd'hui, on restreint l'heure minimale à l'heure actuelle
            if (selectedDate === todayString) {
                const currentHour = String(now.getHours()).padStart(2, '0');
                const currentMinute = String(now.getMinutes()).padStart(2, '0');
                const minTime = `${currentHour}:${currentMinute}`;
                
                resTimeInput.min = minTime;
    
                // Si l'heure entrée par l'utilisateur est déjà passée, on réinitialise le champ
                if (resTimeInput.value && resTimeInput.value < minTime) {
                    resTimeInput.value = "";
                }
            } else {
                // Si c'est un jour futur, on supprime la limite minimale de temps
                resTimeInput.removeAttribute('min');
            }
        }
    
        // Écouter les changements de date et de saisie d'heure
        if (resDateInput) {
            resDateInput.addEventListener("change", updateTimeLimits);
        }
        if (resTimeInput) {
            resTimeInput.addEventListener("input", updateTimeLimits);
        }
    
        // Initialisation au chargement
        updateTimeLimits();
    });

    // --- 5. CODE MENUS BURGER MOBILE (Rappel compatibilité globale) ---
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");
    if(burgerBtn) {
        burgerBtn.addEventListener("click", () => {
            burgerBtn.classList.toggle("open");
            navMenu.classList.toggle("open");
        });
    }
});