/*
  NEOCART PRODUCT CATALOGUE
  Edit the demo prices below in Naira (NGN). Prices are placeholders, not live quotes.
  Add or remove products by copying one product object and changing its details.
  Keep colour names and storage options aligned with the exact model being sold.
*/
window.NEOCART_PRODUCTS = [
  
{
  id: 'iphone-17-pro-max',
  name: 'iPhone 17 Pro Max',
  brand: 'Apple',
  category: 'iPhone',
  tag: 'THE POWER PICK',
  price: 2450000,
  description: 'A pro-level iPhone experience with an expansive display, advanced camera system and powerful performance.',
  image: 'images/iphone-17-pro-max.jpg',
  colours: [
    { name: 'Silver', hex: '#c9cbd0' },
    { name: 'Cosmic Orange', hex: '#d87537' },
    { name: 'Deep Blue', hex: '#243b69' }
  ],
  storage: [
    { name: '256GB', price: 2450000 },
    { name: '512GB', price: 2700000 },
    { name: '1TB', price: 3000000 },
    { name: '2TB', price: 3350000 }
  ],
  sizes: [],
  featured: true
},

  {
    id: 'galaxy-s21+-5G', name: 'Samsung Galaxy S21+ 5G', brand: 'Samsung', category: 'Samsung', tag: 'GALAXY FLAGSHIP',
    price: 2180000, description: 'A premium Galaxy experience built for productivity, creativity and next-level everyday performance.',
    image: 'images/samsung-reference.jpg',
    colours: [{name:'Cobalt Violet',hex:'#66518d'},{name:'Sky Blue',hex:'#a8c8e4'},{name:'Black',hex:'#252525'},{name:'White',hex:'#e9e9e7'}],
    storage: ['256GB','512GB','1TB'], sizes: [], featured: true
  },
  {
    id: 'ipad-pro-m5', name: 'iPad Pro M5', brand: 'Apple', category: 'iPad', tag: 'CREATE WITHOUT LIMITS',
    price: 1950000, description: 'A beautifully capable tablet for creative work, entertainment, multitasking and everything in between.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1100&q=88',
    colours: [{name:'Silver',hex:'#c9cbd0'},{name:'Space Black',hex:'#343434'}],
    storage: ['256GB','512GB','1TB','2TB'], sizes: ['11-inch','13-inch'], featured: true
  },
  {
    id: 'apple-watch-series-12', name: 'Apple Watch Series 12', brand: 'Apple', category: 'Watch', tag: 'MADE FOR YOUR DAY',
    price: 780000, description: 'A refined smartwatch for staying connected, tracking activity and keeping useful insights close.',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=1100&q=88',
    colours: [{name:'Dark Bronze',hex:'#756052'},{name:'Light Gold',hex:'#d9c5a2'},{name:'Black',hex:'#252525'},{name:'Space Gray',hex:'#777b80'},{name:'Radiant Gold',hex:'#c8a66a'},{name:'Natural',hex:'#aaa9a4'},{name:'Pearl White',hex:'#eeeae2'},{name:'Night Blue',hex:'#27364e'}],
    storage: [], sizes: ['42mm','46mm'], featured: true
  },
  {
    id: 'galaxy-watch', name: 'Samsung Galaxy Watch', brand: 'Samsung', category: 'Watch', tag: 'SMARTER EVERY DAY',
    price: 520000, description: 'A versatile Galaxy wearable for everyday convenience, activity tracking and a connected routine.',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1100&q=88',
    colours: [{name:'Graphite',hex:'#45484c'},{name:'Silver',hex:'#c5c8ca'},{name:'Cream',hex:'#e7dfd1'}],
    storage: [], sizes: ['40mm','44mm'], featured: false
  },
  {
    id: 'galaxy-tab-s11-ultra', name: 'Samsung Galaxy Tab S11 Ultra', brand: 'Samsung', category: 'Samsung', tag: 'BIG SCREEN ENERGY',
    price: 1650000, description: 'A large-screen Galaxy tablet made for immersive entertainment, focused work and creative flow.',
    image: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=1100&q=88',
    colours: [{name:'Gray',hex:'#777a7d'},{name:'Silver',hex:'#c7c9ca'}],
    storage: ['256GB','512GB','1TB'], sizes: ['14.6-inch'], featured: false
  }
];
