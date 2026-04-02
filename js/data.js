// =============================================
//  data.js — All menu items data in one place
//  Change prices, add items, remove items here
// =============================================

const menuData = {

  veg: [
    {
      id: 'v1',
      name: 'Paneer Tikka',
      emoji: '🧀',
      category: 'Starters',
      price: 220,
      desc: 'Marinated cottage cheese grilled in tandoor with spiced yogurt.',
      veg: true
    },
    {
      id: 'v2',
      name: 'Veg Spring Rolls',
      emoji: '🌯',
      category: 'Starters',
      price: 160,
      desc: 'Crispy rolls stuffed with spiced vegetables and glass noodles.',
      veg: true
    },
    {
      id: 'v3',
      name: 'Dal Makhani',
      emoji: '🥘',
      category: 'Main Course',
      price: 260,
      desc: 'Slow-cooked black lentils in creamy buttery tomato gravy.',
      veg: true
    },
    {
      id: 'v4',
      name: 'Palak Paneer',
      emoji: '🍃',
      category: 'Main Course',
      price: 280,
      desc: 'Cottage cheese cubes in smooth spinach and spice gravy.',
      veg: true
    },
    {
      id: 'v5',
      name: 'Veg Biryani',
      emoji: '🍚',
      category: 'Main Course',
      price: 240,
      desc: 'Fragrant basmati rice cooked with seasonal vegetables and saffron.',
      veg: true
    },
    {
      id: 'v6',
      name: 'Shahi Paneer',
      emoji: '🍛',
      category: 'Main Course',
      price: 300,
      desc: 'Rich royal paneer curry in cashew and cream based gravy.',
      veg: true
    },
    {
      id: 'v7',
      name: 'Garlic Naan',
      emoji: '🫓',
      category: 'Breads',
      price: 60,
      desc: 'Soft leavened bread with roasted garlic and fresh butter.',
      veg: true
    },
    {
      id: 'v8',
      name: 'Stuffed Paratha',
      emoji: '🥙',
      category: 'Breads',
      price: 80,
      desc: 'Whole wheat bread stuffed with spiced aloo or paneer filling.',
      veg: true
    },
    {
      id: 'v9',
      name: 'Gulab Jamun',
      emoji: '🍮',
      category: 'Desserts',
      price: 120,
      desc: 'Soft milk-solid dumplings soaked in rose-flavored sugar syrup.',
      veg: true
    },
    {
      id: 'v10',
      name: 'Kulfi',
      emoji: '🍦',
      category: 'Desserts',
      price: 100,
      desc: 'Traditional Indian ice cream with pistachio and cardamom.',
      veg: true
    },
    {
      id: 'v11',
      name: 'Mango Lassi',
      emoji: '🥭',
      category: 'Drinks',
      price: 90,
      desc: 'Chilled yogurt drink blended with fresh Alphonso mangoes.',
      veg: true
    },
    {
      id: 'v12',
      name: 'Masala Chai',
      emoji: '☕',
      category: 'Drinks',
      price: 50,
      desc: 'Spiced milk tea with fresh ginger, cardamom and cinnamon.',
      veg: true
    }
  ],

  nonveg: [
    {
      id: 'nv1',
      name: 'Chicken Wings',
      emoji: '🍗',
      category: 'Starters',
      price: 280,
      desc: 'Crispy spiced wings tossed in house sauce with mint chutney.',
      veg: false
    },
    {
      id: 'nv2',
      name: 'Seekh Kebab',
      emoji: '🍢',
      category: 'Starters',
      price: 320,
      desc: 'Minced mutton skewers with herbs and spices, grilled in tandoor.',
      veg: false
    },
    {
      id: 'nv3',
      name: 'Butter Chicken',
      emoji: '🍛',
      category: 'Main Course',
      price: 340,
      desc: 'Tender chicken in rich buttery tomato sauce, mildly spiced.',
      veg: false
    },
    {
      id: 'nv4',
      name: 'Mutton Rogan Josh',
      emoji: '🍖',
      category: 'Main Course',
      price: 380,
      desc: 'Slow-braised mutton in authentic Kashmiri spice blend.',
      veg: false
    },
    {
      id: 'nv5',
      name: 'Chicken Biryani',
      emoji: '🍚',
      category: 'Main Course',
      price: 320,
      desc: 'Aromatic basmati rice layered with tender chicken and caramelized onions.',
      veg: false
    },
    {
      id: 'nv6',
      name: 'Fish Curry',
      emoji: '🐟',
      category: 'Main Course',
      price: 360,
      desc: 'Fresh fish cooked in coastal-style tangy coconut and tamarind gravy.',
      veg: false
    },
    {
      id: 'nv7',
      name: 'Chicken Tikka',
      emoji: '🔥',
      category: 'Starters',
      price: 300,
      desc: 'Boneless chicken marinated overnight in spiced yogurt, tandoor-roasted.',
      veg: false
    },
    {
      id: 'nv8',
      name: 'Prawn Masala',
      emoji: '🦐',
      category: 'Main Course',
      price: 400,
      desc: 'Juicy prawns in a bold onion-tomato-spice gravy.',
      veg: false
    },
    {
      id: 'nv9',
      name: 'Mutton Keema',
      emoji: '🫕',
      category: 'Main Course',
      price: 340,
      desc: 'Minced mutton cooked with peas, ginger and aromatic spices.',
      veg: false
    },
    {
      id: 'nv10',
      name: 'Chicken Soup',
      emoji: '🍵',
      category: 'Starters',
      price: 140,
      desc: 'Clear chicken broth with herbs, ginger and lemon — soul warming.',
      veg: false
    },
    {
      id: 'nv11',
      name: 'Egg Curry',
      emoji: '🥚',
      category: 'Main Course',
      price: 200,
      desc: 'Boiled eggs cooked in spiced onion-tomato masala gravy.',
      veg: false
    },
    {
      id: 'nv12',
      name: 'Chicken Lollipop',
      emoji: '🍡',
      category: 'Starters',
      price: 260,
      desc: 'Frenched chicken wings deep fried and tossed in chili sauce.',
      veg: false
    }
  ]

}
