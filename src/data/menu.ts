export type MenuCategory = 'Heritage' | 'Fit' | 'Quick' | 'Café';
export interface MenuItem { id: string; name: string; category: MenuCategory; description: string; price: number; isVeg: boolean; isFeatured?: boolean; }
export const MENU_CATEGORIES: MenuCategory[] = ['Heritage', 'Fit', 'Quick', 'Café'];
export const menuItems: MenuItem[] = [
  { id: 'kccr', name: 'Kashmiri Chicken Curry Rice', category: 'Heritage', description: 'Slow-simmered Kashmiri-style chicken curry with steamed rice.', price: 149, isVeg: false, isFeatured: true },
  { id: 'cyr', name: 'Chicken Yakhni Rice', category: 'Heritage', description: 'Delicate yoghurt-based Kashmiri yakhni infused with fennel and cardamom.', price: 149, isVeg: false, isFeatured: true },
  { id: 'rjr', name: 'Rogan Josh Rice', category: 'Heritage', description: 'Rich traditional Kashmiri rogan josh served over steamed rice.', price: 229, isVeg: false },
  { id: 'rr', name: 'Rista Rice', category: 'Heritage', description: 'Classic Kashmiri minced meatballs simmered in aromatic crimson gravy.', price: 199, isVeg: false },
  { id: 'mw', name: 'Mini Wazwan', category: 'Heritage', description: 'Curated personal Wazwan-inspired platter for weekend cravings.', price: 349, isVeg: false, isFeatured: true },
  { id: 'epb', name: 'Egg Protein Bowl', category: 'Fit', description: 'Clean everyday bowl with spiced boiled eggs and seasoned rice.', price: 99, isVeg: false },
  { id: 'cpb', name: 'Chicken Protein Bowl', category: 'Fit', description: 'Tender spiced chicken breast with rice and clean kitchen greens.', price: 149, isVeg: false, isFeatured: true },
  { id: 'ppb', name: 'Paneer Protein Bowl', category: 'Fit', description: 'Grilled paneer lightly tossed in herbs with steamed rice.', price: 139, isVeg: true, isFeatured: true },
  { id: 'dcb', name: 'Double Chicken Bowl', category: 'Fit', description: 'Extra-portion chicken bowl built for post-workout recovery.', price: 199, isVeg: false },
  { id: 'spb', name: 'Soya Protein Bowl', category: 'Fit', description: 'Budget-friendly vegetarian protein bowl with spiced soya chunks.', price: 99, isVeg: true },
  { id: 'be', name: 'Boiled Eggs', category: 'Quick', description: 'Freshly boiled eggs with cracked pepper and rock salt.', price: 39, isVeg: false },
  { id: 'om', name: 'Omelette', category: 'Quick', description: 'Fluffy homestyle omelette folded with onions and mild spices.', price: 59, isVeg: false },
  { id: 'es', name: 'Egg Sandwich', category: 'Quick', description: 'Toasted sandwich layered with seasoned egg filling.', price: 69, isVeg: false },
  { id: 'cs', name: 'Chicken Sandwich', category: 'Quick', description: 'Grilled sandwich packed with shredded spiced chicken.', price: 99, isVeg: false },
  { id: 'sp', name: 'Sprouts', category: 'Quick', description: 'Freshly tossed spiced sprouts salad with lemon.', price: 79, isVeg: true },
  { id: 'hc', name: 'Hot Coffee', category: 'Café', description: 'Warm freshly brewed classic coffee.', price: 39, isVeg: true },
  { id: 'cc', name: 'Cold Coffee', category: 'Café', description: 'Chilled blended coffee for Bengaluru afternoons.', price: 69, isVeg: true },
  { id: 'bs', name: 'Banana Shake', category: 'Café', description: 'Smooth banana blend for everyday energy.', price: 69, isVeg: true },
  { id: 'kk', name: 'Kashmiri Kahwa', category: 'Café', description: 'Traditional aromatic green tea with cardamom and cinnamon.', price: 49, isVeg: true, isFeatured: true },
  { id: 'sd', name: 'Sattu Drink', category: 'Café', description: 'Cooling roasted gram-flour beverage with cumin and citrus.', price: 49, isVeg: true },
];
