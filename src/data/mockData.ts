export interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  rating?: number;
  image: string;
  tag?: string;
  isSale?: boolean;
}

export interface Relation {
  id: string;
  name: string;
  image: string;
}

export interface Occasion {
  id: string;
  name: string;
  image: string;
}

export interface CategoryCard {
  id: string;
  title: string;
  image: string;
  buttonText: string;
  link: string;
}

export const RELATIONS_DATA: Relation[] = [
  { id: '1', name: 'Mother', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
  { id: '2', name: 'Father', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { id: '3', name: 'Sister', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
  { id: '4', name: 'Brother', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
  { id: '5', name: 'Daughter', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80' },
  { id: '6', name: 'Son', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
  { id: '7', name: 'Husband', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
  { id: '8', name: 'Wife', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { id: '9', name: 'Friend', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80' },
];

export const WATCHES_DATA: Product[] = [
  { id: 'w1', name: 'Onyx Chrono Marine', price: 'AED 1,450', originalPrice: 'AED 2,100', rating: 4.8, image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=500&q=80', isSale: true, tag: 'Sale' },
  { id: 'w2', name: 'Gold Classic Horizon', price: 'AED 2,100', rating: 4.9, image: 'https://images.unsplash.com/photo-1524805444758-0890d3466736?auto=format&fit=crop&w=500&q=80', tag: 'Exclusive' },
  { id: 'w3', name: 'Silver Steel Prestige', price: 'AED 1,800', rating: 4.7, image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=500&q=80', tag: 'New' },
  { id: 'w4', name: 'Black Stealth Active', price: 'AED 1,200', originalPrice: 'AED 1,600', rating: 4.6, image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=500&q=80', isSale: true, tag: 'Sale' },
];

export const PERFUMES_DATA: Product[] = [
  { id: 'p1', name: 'Amber Elixir Intense', price: 'AED 380', rating: 4.8, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80', tag: 'Hot' },
  { id: 'p2', name: 'Rouge Velvet Parfum', price: 'AED 450', rating: 4.9, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80', tag: 'Best Seller' },
  { id: 'p3', name: 'Rose & Oud Royale', price: 'AED 510', originalPrice: 'AED 600', rating: 4.7, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=500&q=80', isSale: true, tag: 'Sale' },
  { id: 'p4', name: 'Oceanic Breeze Fresh', price: 'AED 320', rating: 4.5, image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80', tag: 'New' },
];

export const JEWELRY_DATA: Product[] = [
  { id: 'j1', name: 'Butterfly Silver Anklet', price: 'AED 240', originalPrice: 'AED 350', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80', isSale: true, tag: 'Sale' },
  { id: 'j2', name: 'Golden Solitaire Ring', price: 'AED 1,150', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80' },
  { id: 'j3', name: 'Blue Topaz Diamond Pendant', price: 'AED 850', image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=500&q=80' },
  { id: 'j4', name: 'Pearl Drop Link Bracelet', price: 'AED 620', originalPrice: 'AED 750', image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=500&q=80', isSale: true, tag: 'Sale' },
];

export const FLOWERS_DATA: Product[] = [
  { id: 'f1', name: 'Red Desire Rose Bouquet', price: 'AED 180', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80', tag: 'Best Seller' },
  { id: 'f2', name: 'Pink Elegance Tulips', price: 'AED 210', image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=500&q=80' },
  { id: 'f3', name: 'Spring Symphony Mixed', price: 'AED 250', image: 'https://images.unsplash.com/photo-1562207129-408a0d4aa6f3?auto=format&fit=crop&w=500&q=80' },
  { id: 'f4', name: 'White Serenade Lilies', price: 'AED 195', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=500&q=80' },
];

export const CHOCOLATES_DATA: Product[] = [
  { id: 'c1', name: 'Premium Dark Truffles Box', price: 'AED 150', image: 'https://images.unsplash.com/photo-1548907040-4d42b52125b0?auto=format&fit=crop&w=500&q=80', tag: 'New' },
  { id: 'c2', name: 'Signature Praline Collection', price: 'AED 220', image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=500&q=80' },
  { id: 'c3', name: 'Assorted Gourmet Selection', price: 'AED 180', image: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b057?auto=format&fit=crop&w=500&q=80' },
  { id: 'c4', name: 'Milk Chocolate & Nuts Tray', price: 'AED 135', image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=500&q=80' },
];

export const CATEGORY_CARDS: CategoryCard[] = [
  { id: 'cat1', title: 'For the Gentlemen', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=500&q=80', buttonText: 'Explore', link: '#gentlemen' },
  { id: 'cat2', title: 'For the Ladies', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80', buttonText: 'Explore', link: '#ladies' },
  { id: 'cat3', title: 'For the Kids', image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=500&q=80', buttonText: 'Explore', link: '#kids' },
];

export const OCCASIONS_DATA: Occasion[] = [
  { id: 'o1', name: 'Happy Birthday', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80' },
  { id: 'o2', name: 'Anniversary', image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&w=300&q=80' },
  { id: 'o3', name: 'Love & Romance', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=300&q=80' },
  { id: 'o4', name: 'Baby Shower', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=300&q=80' },
  { id: 'o5', name: 'Graduation', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=300&q=80' },
  { id: 'o6', name: 'New Home', image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=300&q=80' },
];

export const FRIENDSHIP_IDEAS = [
  { id: 'f_i1', name: 'Chocolates', image: 'https://images.unsplash.com/photo-1548907040-4d42b52125b0?auto=format&fit=crop&w=150&q=80' },
  { id: 'f_i2', name: 'Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=150&q=80' },
  { id: 'f_i3', name: 'Perfume', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=150&q=80' },
  { id: 'f_i4', name: 'Plants', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=150&q=80' },
  { id: 'f_i5', name: 'Flower Bouquet', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=150&q=80' },
  { id: 'f_i6', name: 'Toys', image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&w=150&q=80' },
];
