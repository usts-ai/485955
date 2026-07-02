export interface Promo {
  id: number;
  title: string;
  brand: string;
  discount: string;
  originalPrice: number;
  salePrice: number;
  image: string;
  category: string;
  expiresIn: string;
  isHot: boolean;
}

export interface Brand {
  id: number;
  name: string;
  logo: string;
  promoCount: number;
}

export const trendingSearches = [
  'iPhone 16',
  'Nike Air Max',
  'Vacances été',
  'Électroménager',
  'Mode femme',
  'PlayStation 5',
];

export const promos: Promo[] = [
  {
    id: 1,
    title: 'Smartphone Galaxy S25',
    brand: 'Samsung',
    discount: '-35%',
    originalPrice: 899,
    salePrice: 584,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
    category: 'High-Tech',
    expiresIn: '2j 14h',
    isHot: true,
  },
  {
    id: 2,
    title: 'Sneakers Air Max 90',
    brand: 'Nike',
    discount: '-40%',
    originalPrice: 150,
    salePrice: 90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    category: 'Mode',
    expiresIn: '5j 8h',
    isHot: true,
  },
  {
    id: 3,
    title: 'Canapé scandinave 3 places',
    brand: 'Maisons du Monde',
    discount: '-25%',
    originalPrice: 799,
    salePrice: 599,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    category: 'Maison',
    expiresIn: '3j 2h',
    isHot: false,
  },
  {
    id: 4,
    title: 'Set cosmétiques premium',
    brand: 'Sephora',
    discount: '-30%',
    originalPrice: 89,
    salePrice: 62,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    category: 'Beauté',
    expiresIn: '1j 6h',
    isHot: false,
  },
  {
    id: 5,
    title: 'TV OLED 55 pouces',
    brand: 'LG',
    discount: '-28%',
    originalPrice: 1299,
    salePrice: 935,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
    category: 'High-Tech',
    expiresIn: '4j 12h',
    isHot: true,
  },
  {
    id: 6,
    title: 'Valise cabine rigide',
    brand: 'Samsonite',
    discount: '-45%',
    originalPrice: 199,
    salePrice: 109,
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600&q=80',
    category: 'Voyage',
    expiresIn: '6j 3h',
    isHot: false,
  },
];

export const brands: Brand[] = [
  {
    id: 1,
    name: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253046-599a48d876ca?w=200&q=80',
    promoCount: 1240,
  },
  {
    id: 2,
    name: 'Fnac',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&q=80',
    promoCount: 856,
  },
  {
    id: 3,
    name: 'Zalando',
    logo: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&q=80',
    promoCount: 2103,
  },
  {
    id: 4,
    name: 'Carrefour',
    logo: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=200&q=80',
    promoCount: 567,
  },
  {
    id: 5,
    name: 'Decathlon',
    logo: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200&q=80',
    promoCount: 432,
  },
  {
    id: 6,
    name: 'Darty',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&q=80',
    promoCount: 389,
  },
];

export const stats = [
  { label: 'Promotions actives', value: '12 400+', icon: 'tag' },
  { label: 'Enseignes partenaires', value: '350+', icon: 'store' },
  { label: 'Utilisateurs satisfaits', value: '98%', icon: 'heart' },
  { label: 'Économies moyennes', value: '127€', icon: 'wallet' },
];

export const features = [
  {
    title: 'Recherche intelligente',
    description:
      'Trouvez les meilleures offres en un clic grâce à notre moteur de recherche optimisé pour vos besoins.',
    icon: 'search',
    color: '#E60023',
  },
  {
    title: 'Alertes WhatsApp',
    description:
      'Recevez vos notifications directement sur WhatsApp dès qu\'une promo correspond à vos critères.',
    icon: 'whatsapp',
    color: '#4CAF50',
  },
  {
    title: 'Suivi des enseignes',
    description:
      'Suivez vos marques préférées et ne manquez plus jamais une réduction sur vos produits favoris.',
    icon: 'bell',
    color: '#FF6F00',
  },
  {
    title: 'Données en temps réel',
    description:
      'Accédez aux promotions les plus récentes grâce à notre système de mise à jour instantanée.',
    icon: 'bolt',
    color: '#007BFF',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Recherchez',
    description: 'Saisissez un produit, une marque ou une catégorie pour explorer les offres disponibles.',
  },
  {
    number: '02',
    title: 'Activez vos alertes',
    description: 'Connectez WhatsApp et configurez vos alertes personnalisées en quelques secondes.',
  },
  {
    number: '03',
    title: 'Économisez',
    description: 'Cliquez sur une enseigne et profitez des meilleurs prix du marché immédiatement.',
  },
];
