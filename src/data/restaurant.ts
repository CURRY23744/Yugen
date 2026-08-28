export const restaurant = {
  name: 'Yūgen',
  nameJp: '幽玄',
  tagline: 'L\'art de la cuisine japonaise',
  taglineJp: '日本料理の芸術',
  description:
    'Une expérience culinaire où chaque geste du chef devient poésie. Yūgen vous invite à découvrir l\'essence de la gastronomie japonaise, entre tradition millénaire et créativité contemporaine.',
  address: '12 Rue de la Paix, 75002 Paris',
  phone: '+33 1 42 60 00 00',
  email: 'contact@yugen-restaurant.com',
  hours: [
    { day: 'Lundi — Vendredi', time: '12h00 — 14h30 / 19h00 — 23h00' },
    { day: 'Samedi', time: '19h00 — 23h30' },
    { day: 'Dimanche', time: 'Fermé' },
  ],
  social: [
    { name: 'Instagram', url: '#' },
    { name: 'Facebook', url: '#' },
    { name: 'Twitter', url: '#' },
  ],
};

export type MenuItem = {
  id: string;
  name: string;
  nameJp: string;
  description: string;
  price: string;
  image: string;
  category: string;
  ingredients: string[];
  allergens: string[];
};

export const menuItems: MenuItem[] = [
  // Entrées
  {
    id: 'e1',
    name: 'Edamame',
    nameJp: '枝豆',
    description: 'Fèves de soja vapeur, fleur de sel de l\'Himalaya.',
    price: '8€',
    image: 'https://images.pexels.com/photos/32027901/pexels-photo-32027901.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Entrées',
    ingredients: ['Fèves de soja', 'Fleur de sel'],
    allergens: ['Soja'],
  },
  {
    id: 'e2',
    name: 'Wagyu Tataki',
    nameJp: '牛肉たたき',
    description: 'Finitions brûlées au chalumeau, sauce ponzu maison, oignon nouveau.',
    price: '24€',
    image: 'https://images.pexels.com/photos/20891777/pexels-photo-20891777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Entrées',
    ingredients: ['Bœuf Wagyu', 'Sauce ponzu', 'Oignon nouveau'],
    allergens: ['Soja', 'Poisson'],
  },
  {
    id: 'e3',
    name: 'Tempura de Crevettes',
    nameJp: '海老天ぷら',
    description: 'Crevettes tempura croustillantes, sauce tentsuyu légère.',
    price: '18€',
    image: 'https://images.pexels.com/photos/8953713/pexels-photo-8953713.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Entrées',
    ingredients: ['Crevettes', 'Pâte tempura', 'Sauce tentsuyu'],
    allergens: ['Gluten', 'Crustacés', 'Soja'],
  },
  {
    id: 'e4',
    name: 'Gyoza',
    nameJp: '餃子',
    description: 'Raviolis japonais poêlés, farce porc et gingembre, sauce soja vinaigrée.',
    price: '14€',
    image: 'https://images.pexels.com/photos/34088054/pexels-photo-34088054.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Entrées',
    ingredients: ['Pâte à gyoza', 'Porc', 'Gingembre', 'Sauce soja'],
    allergens: ['Gluten', 'Soja'],
  },

  // Sushi & Sashimi
  {
    id: 's1',
    name: 'Omakase Nigiri',
    nameJp: 'お任せ握り',
    description: 'Sélection du chef : thon, saumon, hamachi, anguille, œuf de caille.',
    price: '48€',
    image: 'https://images.pexels.com/photos/7719911/pexels-photo-7719911.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Sushi & Sashimi',
    ingredients: ['Riz à sushi', 'Thon rouge', 'Saumon', 'Hamachi', 'Anguille'],
    allergens: ['Poisson', 'Soja'],
  },
  {
    id: 's2',
    name: 'Sashimi de Saumon',
    nameJp: '鮭の刺身',
    description: 'Tranches de saumon Hokkaido, daikon râpé, shiso frais.',
    price: '26€',
    image: 'https://images.pexels.com/photos/10432463/pexels-photo-10432463.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Sushi & Sashimi',
    ingredients: ['Saumon Hokkaido', 'Daikon', 'Shiso'],
    allergens: ['Poisson'],
  },
  {
    id: 's3',
    name: 'Uramaki Signature',
    nameJp: '裏巻き',
    description: 'Riz extérieur, saumon, avocat, sauce yuzu-kosho, graines de sésame.',
    price: '22€',
    image: 'https://images.pexels.com/photos/30776226/pexels-photo-30776226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Sushi & Sashimi',
    ingredients: ['Riz à sushi', 'Saumon', 'Avocat', 'Yuzu-kosho', 'Sésame'],
    allergens: ['Poisson', 'Sésame', 'Soja'],
  },
  {
    id: 's4',
    name: 'Sashimi Mixte',
    nameJp: '刺身盛り合わせ',
    description: 'Assortiment de cinq poissons : thon, saumon, dorade, hamachi, poulpe.',
    price: '38€',
    image: 'https://images.pexels.com/photos/31393446/pexels-photo-31393446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Sushi & Sashimi',
    ingredients: ['Thon', 'Saumon', 'Dorade', 'Hamachi', 'Poulpe'],
    allergens: ['Poisson', 'Mollusques'],
  },

  // Plats
  {
    id: 'p1',
    name: 'Ramen Tonkotsu',
    nameJp: '豚骨ラーメン',
    description: 'Bouillon de porc mijoté 18 heures, nouilles artisanales, œuf mariné, chashu.',
    price: '24€',
    image: 'https://images.pexels.com/photos/13015753/pexels-photo-13015753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Plats',
    ingredients: ['Bouillon tonkotsu', 'Nouilles', 'Œuf mariné', 'Chashu', 'Oignon nouveau'],
    allergens: ['Gluten', 'Soja', 'Œuf'],
  },
  {
    id: 'p2',
    name: 'Ramen Miso Épicé',
    nameJp: '味噌ラーメン',
    description: 'Bouillon miso rouge, pâte de piment, maïs, beurre, nori.',
    price: '22€',
    image: 'https://images.pexels.com/photos/31264126/pexels-photo-31264126.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Plats',
    ingredients: ['Bouillon miso', 'Nouilles', 'Maïs', 'Beurre', 'Nori'],
    allergens: ['Gluten', 'Soja', 'Lait'],
  },
  {
    id: 'p3',
    name: 'Soba Froid',
    nameJp: '冷やしそば',
    description: 'Nouilles de sarrasin, sauce tsuyu, wasabi, oignon nouveau.',
    price: '18€',
    image: 'https://images.pexels.com/photos/24186433/pexels-photo-24186433.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Plats',
    ingredients: ['Nouilles soba', 'Sauce tsuyu', 'Wasabi', 'Oignon nouveau'],
    allergens: ['Gluten', 'Soja', 'Poisson'],
  },
  {
    id: 'p4',
    name: 'Poisson Grillé',
    nameJp: '焼き魚',
    description: 'Dorade royale entière, sel de Maldon, yuzu, légumes de saison.',
    price: '32€',
    image: 'https://images.pexels.com/photos/20802564/pexels-photo-20802564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Plats',
    ingredients: ['Dorade royale', 'Sel de Maldon', 'Yuzu', 'Légumes de saison'],
    allergens: ['Poisson'],
  },

  // Accompagnements
  {
    id: 'a1',
    name: 'Riz Gohan',
    nameJp: 'ご飯',
    description: 'Riz japonais Koshihikari cuit à la perfection.',
    price: '4€',
    image: 'https://images.pexels.com/photos/8136881/pexels-photo-8136881.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Accompagnements',
    ingredients: ['Riz Koshihikari'],
    allergens: [],
  },
  {
    id: 'a2',
    name: 'Salade Wakame',
    nameJp: 'わかめサラダ',
    description: 'Algues wakame, concombre, graines de sésame, vinaigre de riz.',
    price: '8€',
    image: 'https://images.pexels.com/photos/24604630/pexels-photo-24604630.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Accompagnements',
    ingredients: ['Wakame', 'Concombre', 'Sésame', 'Vinaigre de riz'],
    allergens: ['Sésame'],
  },
  {
    id: 'a3',
    name: 'Légumes Tempura',
    nameJp: '野菜天ぷら',
    description: 'Assortiment de légumes de saison en tempura croustillante.',
    price: '12€',
    image: 'https://images.pexels.com/photos/20891777/pexels-photo-20891777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Accompagnements',
    ingredients: ['Légumes de saison', 'Pâte tempura'],
    allergens: ['Gluten'],
  },

  // Desserts
  {
    id: 'd1',
    name: 'Mochi Matcha',
    nameJp: '抹茶餅',
    description: 'Mochi artisanal, glace au thé matcha, coulis de fruits rouges.',
    price: '10€',
    image: 'https://images.pexels.com/photos/8963453/pexels-photo-8963453.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Desserts',
    ingredients: ['Pâte de riz', 'Glace matcha', 'Fruits rouges'],
    allergens: ['Lait'],
  },
  {
    id: 'd2',
    name: 'Mochi Assortis',
    nameJp: '餅盛り合わせ',
    description: 'Trois mochis : fraise, sésame noir, thé vert.',
    price: '12€',
    image: 'https://images.pexels.com/photos/6645975/pexels-photo-6645975.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Desserts',
    ingredients: ['Pâte de riz', 'Fraise', 'Sésame noir', 'Thé vert'],
    allergens: ['Sésame', 'Lait'],
  },
  {
    id: 'd3',
    name: 'Mochi Fraise',
    nameJp: '苺餅',
    description: 'Mochi à la fraise fraîche, crème pâtissière légère.',
    price: '9€',
    image: 'https://images.pexels.com/photos/10676682/pexels-photo-10676682.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Desserts',
    ingredients: ['Pâte de riz', 'Fraise', 'Crème pâtissière'],
    allergens: ['Lait', 'Œuf'],
  },

  // Boissons
  {
    id: 'b1',
    name: 'Sake Junmai Daiginjo',
    nameJp: '純米大吟醸',
    description: 'Sake premium, notes florales, servi frais. Verre / bouteille.',
    price: '14€',
    image: 'https://images.pexels.com/photos/18341856/pexels-photo-18341856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Boissons',
    ingredients: ['Riz polishé', 'Eau de source', 'Koji'],
    allergens: [],
  },
  {
    id: 'b2',
    name: 'Thé Matcha',
    nameJp: '抹茶',
    description: 'Thé vert matcha premium, fouetté à la tradition.',
    price: '7€',
    image: 'https://images.pexels.com/photos/6249717/pexels-photo-6249717.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Boissons',
    ingredients: ['Poudre de matcha', 'Eau chaude'],
    allergens: [],
  },
  {
    id: 'b3',
    name: 'Sake Yuzu Cocktail',
    nameJp: '柚子カクテル',
    description: 'Cocktail sake, yuzu frais, menthe shiso, tonic.',
    price: '12€',
    image: 'https://images.pexels.com/photos/23985881/pexels-photo-23985881.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    category: 'Boissons',
    ingredients: ['Sake', 'Yuzu', 'Menthe shiso', 'Tonic'],
    allergens: [],
  },
];

export const categories = [
  'Tous',
  'Entrées',
  'Sushi & Sashimi',
  'Plats',
  'Accompagnements',
  'Desserts',
  'Boissons',
];

export type Specialty = {
  id: string;
  name: string;
  nameJp: string;
  description: string;
  price: string;
  image: string;
};

export const specialties: Specialty[] = [
  {
    id: 'sp1',
    name: 'Omakase du Chef',
    nameJp: 'お任せ',
    description:
      'Une expérience unique où le chef compose un menu de 15 pièces selon l\'arrivage du jour. Chaque bouchée raconte une histoire, chaque saison s\'exprime dans une harmonie parfaite de saveurs et de textures.',
    price: '120€',
    image: 'https://images.pexels.com/photos/8951104/pexels-photo-8951104.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'sp2',
    name: 'Toro Tartare',
    nameJp: 'とろタルタル',
    description:
      'Ventre de thon rouge haché au couteau, caviar d\'oursin, jaune d\'œuf de caille confit, huile de truffe noire. Un équilibre entre la pureté du produit et l\'audace de l\'assaisonnement.',
    price: '54€',
    image: 'https://images.pexels.com/photos/59782/pexels-photo-59782.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'sp3',
    name: 'Wagyu A5 Sukiyaki',
    nameJp: 'すき焼き',
    description:
      'Bœuf Wagyu A5 de Kobe, légèrement saisi, plongé dans un bouillon sukiyaki traditionnel, œuf de caille cru, tofu soyeux, shirataki. La fonte du gras dans le bouillon crée une expérience inoubliable.',
    price: '88€',
    image: 'https://images.pexels.com/photos/20802553/pexels-photo-20802553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: 'sv1',
    icon: 'Utensils',
    title: 'Dîner sur place',
    description: 'Une expérience gastronomique immersive dans notre salle au design épuré, face au comptoir du chef.',
  },
  {
    id: 'sv2',
    icon: 'ShoppingBag',
    title: 'Vente à emporter',
    description: 'Commandez vos plats signature et savourez l\'excellence de Yūgen chez vous.',
  },
  {
    id: 'sv3',
    icon: 'Bike',
    title: 'Livraison',
    description: 'Livraison soignée dans un rayon de 5 km, emballage premium pour préserver chaque détail.',
  },
  {
    id: 'sv4',
    icon: 'Users',
    title: 'Événements privés',
    description: 'Privatisez notre espace pour vos dîners d\'entreprise, anniversaires et célébrations.',
  },
  {
    id: 'sv5',
    icon: 'PartyPopper',
    title: 'Repas de groupe',
    description: 'Menus spécialement conçus pour les groupes, avec options omakase et dégustation de sake.',
  },
  {
    id: 'sv6',
    icon: 'ChefHat',
    title: 'Service traiteur',
    description: 'Le chef et son équipe se déplacent pour sublimer vos événements avec une cuisine live.',
  },
];

export const galleryImages = [
  { url: 'https://images.pexels.com/photos/8951147/pexels-photo-8951147.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Chef slicing salmon sushi roll', span: 'lg' },
  { url: 'https://images.pexels.com/photos/18859064/pexels-photo-18859064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Minimalist Tokyo restaurant interior', span: 'sm' },
  { url: 'https://images.pexels.com/photos/7719906/pexels-photo-7719906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Sushi platter with nigiri and uramaki', span: 'sm' },
  { url: 'https://images.pexels.com/photos/8092571/pexels-photo-8092571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Chef in dark kitchen with bamboo steamer', span: 'lg' },
  { url: 'https://images.pexels.com/photos/3687447/pexels-photo-3687447.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Sushi rolls with steam', span: 'sm' },
  { url: 'https://images.pexels.com/photos/29266927/pexels-photo-29266927.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Modern Asian tea shop at night', span: 'sm' },
  { url: 'https://images.pexels.com/photos/8951181/pexels-photo-8951181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Chef preparing fresh salmon sushi rolls', span: 'lg' },
  { url: 'https://images.pexels.com/photos/941193/pexels-photo-941193.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Wooden menu board with Japanese text', span: 'sm' },
];

export const navLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'L\'expérience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Réservation', href: '#reservation' },
  { label: 'Contact', href: '#contact' },
];
