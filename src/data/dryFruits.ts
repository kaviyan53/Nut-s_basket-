import { DryFruit } from '../types';

export const dryFruitsData: DryFruit[] = [
  {
    id: 'almonds',
    name: 'Almonds',
    tamilName: 'பாதாம்',
    image: '/almonds.jpeg',
    dailyAmount: '5-10 pieces',
    primaryBenefit: 'Brain Boosters',
    description: 'Rich in vitamin E, healthy fats, and protein. Perfect for cognitive function and memory enhancement.',
    nutritionFacts: {
      calories: 7,
      protein: 0.26,
      fat: 0.61,
      carbs: 0.24,
      fiber: 0.14,
      vitamins: ['Vitamin E', 'Riboflavin', 'Niacin'],
      minerals: ['Magnesium', 'Calcium', 'Iron', 'Zinc']
    },
    healthBenefits: [
      'Improves brain function and memory',
      'Supports heart health',
      'Helps manage weight',
      'Strengthens bones',
      'Boosts skin health'
    ],
    recipes: [
      'Almond butter smoothie',
      'Almond-crusted chicken',
      'Almond milk latte',
      'Honey roasted almonds'
    ],
    funFacts: [
      'Almonds are actually seeds, not nuts!',
      'It takes 1 gallon of water to grow 1 almond',
      'Ancient Romans threw almonds at newlyweds for good luck'
    ],
    bestTimeToEat: 'Morning or as mid-day snack',
    storageTime: '1 year in airtight container'
  },
  {
    id: 'walnuts',
    name: 'Walnuts',
    tamilName: 'அக்ரூட்',
    image: '/walnuts.jpeg',
    dailyAmount: '2-3 pieces',
    primaryBenefit: 'Heart Healthy',
    description: 'Packed with omega-3 fatty acids, perfect for cardiovascular health and brain function.',
    nutritionFacts: {
      calories: 26,
      protein: 0.61,
      fat: 2.61,
      carbs: 0.55,
      fiber: 0.28,
      vitamins: ['Vitamin E', 'Folate', 'Vitamin B6'],
      minerals: ['Magnesium', 'Phosphorus', 'Copper', 'Manganese']
    },
    healthBenefits: [
      'Reduces heart disease risk',
      'Improves brain health',
      'Helps reduce inflammation',
      'Supports weight management',
      'May help prevent cancer'
    ],
    recipes: [
      'Walnut banana bread',
      'Greek salad with walnuts',
      'Walnut pesto pasta',
      'Maple glazed walnut salmon'
    ],
    funFacts: [
      'Walnuts look like tiny brains!',
      'They contain more antioxidants than most other nuts',
      'Walnut trees can live for over 200 years'
    ],
    bestTimeToEat: 'Evening or with meals',
    storageTime: '6 months in refrigerator'
  },
  {
    id: 'cashews',
    name: 'Cashews',
    tamilName: 'முந்திரி',
    image: '/cashews.jpeg',
    dailyAmount: '4-5 pieces',
    primaryBenefit: 'Energy Dense',
    description: 'Creamy texture with healthy fats and minerals. Great for energy and bone health.',
    nutritionFacts: {
      calories: 8,
      protein: 0.26,
      fat: 0.66,
      carbs: 0.45,
      fiber: 0.05,
      vitamins: ['Vitamin K', 'Thiamine', 'Vitamin B6'],
      minerals: ['Copper', 'Magnesium', 'Zinc', 'Iron']
    },
    healthBenefits: [
      'Boosts energy levels',
      'Supports bone health',
      'Improves heart health',
      'Aids in weight management',
      'Enhances immune system'
    ],
    recipes: [
      'Cashew cream sauce',
      'Cashew chicken stir-fry',
      'Vegan cashew cheese',
      'Cashew energy balls'
    ],
    funFacts: [
      'Cashews grow attached to cashew apples',
      'They are actually seeds, not nuts',
      'Brazil is the largest producer of cashews'
    ],
    bestTimeToEat: 'Pre-workout or afternoon snack',
    storageTime: '1 year in cool, dry place'
  },
  {
    id: 'pistachios',
    name: 'Pistachios',
    tamilName: 'பிஸ்தா',
    image: '/pistachios.jpeg',
    dailyAmount: '10-12 pieces',
    primaryBenefit: 'Protein Rich',
    description: 'High in protein and fiber. The perfect snack for muscle building and weight management.',
    nutritionFacts: {
      calories: 4,
      protein: 0.2,
      fat: 0.34,
      carbs: 0.17,
      fiber: 0.08,
      vitamins: ['Vitamin B6', 'Thiamine', 'Folate'],
      minerals: ['Copper', 'Manganese', 'Phosphorus']
    },
    healthBenefits: [
      'High in protein for muscle health',
      'Supports eye health',
      'Helps control blood sugar',
      'Promotes healthy gut bacteria',
      'May improve cholesterol levels'
    ],
    recipes: [
      'Pistachio ice cream',
      'Pistachio crusted lamb',
      'Pistachio baklava',
      'Pistachio trail mix'
    ],
    funFacts: [
      'Pistachios are naturally beige, not red or green',
      'They are one of the oldest nuts in the world',
      'The shell naturally splits when ripe'
    ],
    bestTimeToEat: 'Post-workout or evening snack',
    storageTime: '1 year in airtight container'
  },
  {
    id: 'raisins',
    name: 'Raisins',
    tamilName: 'உலர் திராட்சை',
    image: '/raisins.jpeg',
    dailyAmount: '8-10 pieces',
    primaryBenefit: 'Iron Source',
    description: 'Sweet and chewy, packed with iron and antioxidants. Great for preventing anemia.',
    nutritionFacts: {
      calories: 3,
      protein: 0.03,
      fat: 0.01,
      carbs: 0.79,
      fiber: 0.04,
      vitamins: ['Vitamin C', 'Vitamin K'],
      minerals: ['Iron', 'Potassium', 'Copper', 'Manganese']
    },
    healthBenefits: [
      'Prevents iron deficiency anemia',
      'Supports digestive health',
      'Provides quick energy',
      'Rich in antioxidants',
      'Helps regulate blood pressure'
    ],
    recipes: [
      'Raisin oatmeal cookies',
      'Moroccan couscous with raisins',
      'Raisin bread pudding',
      'Trail mix with raisins'
    ],
    funFacts: [
      'Raisins are just dried grapes',
      'They can be stored for up to 15 months',
      'Ancient Phoenicians traded raisins as currency'
    ],
    bestTimeToEat: 'Pre-workout or with breakfast',
    storageTime: '15 months in cool, dry place'
  },
  {
    id: 'dates',
    name: 'Dates',
    tamilName: 'பேரீச்சம்பழம்',
    image: '/dates.jpeg',
    dailyAmount: '1-2 pieces',
    primaryBenefit: 'Natural Sweetener',
    description: 'Nature\'s candy with fiber and potassium. Perfect natural sweetener and energy booster.',
    nutritionFacts: {
      calories: 20,
      protein: 0.17,
      fat: 0.03,
      carbs: 5.33,
      fiber: 0.53,
      vitamins: ['Vitamin B6', 'Niacin', 'Folate'],
      minerals: ['Potassium', 'Copper', 'Manganese']
    },
    healthBenefits: [
      'Natural energy booster',
      'Supports digestive health',
      'Rich in antioxidants',
      'Helps regulate blood pressure',
      'May support brain health'
    ],
    recipes: [
      'Date and nut energy balls',
      'Stuffed dates with cream cheese',
      'Date syrup as sweetener',
      'Moroccan tagine with dates'
    ],
    funFacts: [
      'Date palms can live for over 100 years',
      'Dates are mentioned in religious texts',
      'They can survive in desert conditions'
    ],
    bestTimeToEat: 'Morning for sustained energy',
    storageTime: '6-12 months properly stored'
  },
  {
    id: 'figs',
    name: 'Figs',
    tamilName: 'அத்திப்பழம்',
    image: '/figs.jpeg',
    dailyAmount: '1-2 pieces',
    primaryBenefit: 'Digestive Aid',
    description: 'High in fiber and calcium. Excellent for digestive health and bone strength.',
    nutritionFacts: {
      calories: 21,
      protein: 0.27,
      fat: 0.09,
      carbs: 5.07,
      fiber: 0.98,
      vitamins: ['Vitamin K', 'Vitamin B6'],
      minerals: ['Calcium', 'Iron', 'Magnesium', 'Potassium']
    },
    healthBenefits: [
      'Promotes healthy digestion',
      'Supports bone health',
      'May help control blood sugar',
      'Rich in antioxidants',
      'Supports heart health'
    ],
    recipes: [
      'Fig and goat cheese salad',
      'Fig jam',
      'Baked figs with honey',
      'Fig and almond tart'
    ],
    funFacts: [
      'Figs are actually inverted flowers',
      'They are one of the first plants cultivated by humans',
      'Fig wasps are essential for fig reproduction'
    ],
    bestTimeToEat: 'After meals for digestion',
    storageTime: '2-3 months in refrigerator'
  },
  {
    id: 'brazil-nuts',
    name: 'Brazil Nuts',
    tamilName: 'பிரேசில் நட்ஸ்',
    image: '/brazil-nuts.jpeg',
    dailyAmount: '1-2 pieces',
    primaryBenefit: 'Selenium Power',
    description: 'Extremely high in selenium. Just one nut provides your daily selenium needs.',
    nutritionFacts: {
      calories: 33,
      protein: 0.72,
      fat: 3.31,
      carbs: 0.57,
      fiber: 0.38,
      vitamins: ['Vitamin E', 'Thiamine'],
      minerals: ['Selenium', 'Magnesium', 'Phosphorus', 'Zinc']
    },
    healthBenefits: [
      'Excellent source of selenium',
      'Supports thyroid function',
      'Boosts immune system',
      'May reduce inflammation',
      'Supports heart health'
    ],
    recipes: [
      'Brazil nut parmesan',
      'Brazil nut milk',
      'Chocolate Brazil nut brownies',
      'Brazil nut granola'
    ],
    funFacts: [
      'Just one Brazil nut contains your daily selenium needs',
      'They grow only in the Amazon rainforest',
      'The trees can live for 500-800 years'
    ],
    bestTimeToEat: 'Once daily, any time',
    storageTime: '9 months in shell, 3 months shelled'
  },
  {
    id: 'apricots',
    name: 'Apricots',
    tamilName: 'ஆப்ரிகாட்',
    image: '/apricots.jpeg',
    dailyAmount: '2-3 pieces',
    primaryBenefit: 'Skin Glow',
    description: 'Rich in beta-carotene and vitamin A. Perfect for healthy, glowing skin.',
    nutritionFacts: {
      calories: 8,
      protein: 0.14,
      fat: 0.01,
      carbs: 2.01,
      fiber: 0.22,
      vitamins: ['Vitamin A', 'Vitamin C', 'Vitamin E'],
      minerals: ['Potassium', 'Iron', 'Calcium']
    },
    healthBenefits: [
      'Promotes healthy, glowing skin',
      'Supports eye health',
      'Rich in antioxidants',
      'May help prevent cancer',
      'Supports immune system'
    ],
    recipes: [
      'Apricot energy bars',
      'Moroccan chicken with apricots',
      'Apricot jam',
      'Dried apricot trail mix'
    ],
    funFacts: [
      'Apricots were called "golden eggs of the sun" in ancient times',
      'They originated in China over 4000 years ago',
      'The kernel inside apricot pits is also edible'
    ],
    bestTimeToEat: 'Morning or mid-afternoon',
    storageTime: '1 year in airtight container'
  },
  {
    id: 'mulberry',
    name: 'Mulberry',
    tamilName: 'மல்பெரி',
    image: '/mulberry.jpeg',
    dailyAmount: '6-8 pieces',
    primaryBenefit: 'Antioxidant Rich',
    description: 'Sweet and tangy superfruit packed with antioxidants, vitamin C, and iron. Perfect for immune support.',
    nutritionFacts: {
      calories: 4,
      protein: 0.14,
      fat: 0.04,
      carbs: 0.88,
      fiber: 0.17,
      vitamins: ['Vitamin C', 'Vitamin K', 'Vitamin E'],
      minerals: ['Iron', 'Potassium', 'Calcium', 'Magnesium']
    },
    healthBenefits: [
      'Boosts immune system',
      'Rich in antioxidants',
      'Supports heart health',
      'Improves digestion',
      'Helps regulate blood sugar'
    ],
    recipes: [
      'Mulberry smoothie bowl',
      'Mulberry jam',
      'Dried mulberry trail mix',
      'Mulberry yogurt parfait'
    ],
    funFacts: [
      'Mulberries are technically not berries but aggregate fruits',
      'Silkworms exclusively eat mulberry leaves',
      'They come in white, red, and black varieties'
    ],
    bestTimeToEat: 'Morning or as afternoon snack',
    storageTime: '6 months in refrigerator'
  },
  {
    id: 'pecans',
    name: 'Pecans',
    tamilName: 'பெக்கான்',
    image: '/pecans.png',
    dailyAmount: '4-5 pieces',
    primaryBenefit: 'Heart Healthy',
    description: 'Buttery, rich nuts loaded with healthy monounsaturated fats and antioxidants for cardiovascular health.',
    nutritionFacts: {
      calories: 20,
      protein: 0.26,
      fat: 2.04,
      carbs: 0.39,
      fiber: 0.27,
      vitamins: ['Vitamin E', 'Thiamine', 'Vitamin A'],
      minerals: ['Manganese', 'Copper', 'Zinc', 'Magnesium']
    },
    healthBenefits: [
      'Supports heart health',
      'Rich in antioxidants',
      'Helps lower cholesterol',
      'Supports brain function',
      'Anti-inflammatory properties'
    ],
    recipes: [
      'Pecan pie',
      'Candied pecans',
      'Pecan butter',
      'Pecan crusted salmon'
    ],
    funFacts: [
      'Pecans are the only major tree nut native to North America',
      'The name comes from an Algonquin word meaning "nut requiring a stone to crack"',
      'Georgia produces about 80% of the world\'s pecans'
    ],
    bestTimeToEat: 'Evening or with meals',
    storageTime: '6 months in refrigerator'
  },
  {
    id: 'pumpkin-seeds',
    name: 'Pumpkin Seeds',
    tamilName: 'பூசணி விதைகள்',
    image: '/pumpkin-seeds.jpeg',
    dailyAmount: '1 tablespoon',
    primaryBenefit: 'Zinc Powerhouse',
    description: 'Crunchy seeds packed with zinc, magnesium, and healthy fats. Excellent for immune function and sleep.',
    nutritionFacts: {
      calories: 94,
      protein: 5.0,
      fat: 7.6,
      carbs: 2.4,
      fiber: 1.8,
      vitamins: ['Vitamin K', 'Vitamin E', 'Niacin'],
      minerals: ['Zinc', 'Magnesium', 'Iron', 'Phosphorus']
    },
    healthBenefits: [
      'Boosts immune system',
      'Supports prostate health',
      'Improves sleep quality',
      'Rich in antioxidants',
      'Supports heart health'
    ],
    recipes: [
      'Roasted pumpkin seeds',
      'Pumpkin seed butter',
      'Granola with pumpkin seeds',
      'Pumpkin seed pesto'
    ],
    funFacts: [
      'Pumpkin seeds are also called pepitas',
      'They contain more zinc than most other seeds',
      'Archaeological evidence shows they were eaten 7,000 years ago'
    ],
    bestTimeToEat: 'Evening for better sleep',
    storageTime: '1 year in airtight container'
  },
  {
    id: 'goji-berries',
    name: 'Goji Berries',
    tamilName: 'கோஜி பெர்ரி',
    image: '/goji-berries.jpeg',
    dailyAmount: '1-2 tablespoons',
    primaryBenefit: 'Superfood Antioxidants',
    description: 'Ancient superfruit with exceptional antioxidant levels, vitamin A, and immune-boosting properties.',
    nutritionFacts: {
      calories: 23,
      protein: 0.9,
      fat: 0.1,
      carbs: 5.8,
      fiber: 0.9,
      vitamins: ['Vitamin A', 'Vitamin C', 'Riboflavin'],
      minerals: ['Iron', 'Zinc', 'Selenium', 'Potassium']
    },
    healthBenefits: [
      'Extremely high in antioxidants',
      'Supports eye health',
      'Boosts immune system',
      'May improve energy levels',
      'Supports healthy aging'
    ],
    recipes: [
      'Goji berry smoothie',
      'Goji berry tea',
      'Trail mix with goji berries',
      'Goji berry energy balls'
    ],
    funFacts: [
      'Also known as wolfberries',
      'Used in Traditional Chinese Medicine for over 2,000 years',
      'Contain all essential amino acids'
    ],
    bestTimeToEat: 'Morning for energy boost',
    storageTime: '1 year in cool, dry place'
  },
  {
    id: 'prunes',
    name: 'Prunes',
    tamilName: 'உலர் பிளம்',
    image: '/prunes.png',
    dailyAmount: '2-3 pieces',
    primaryBenefit: 'Digestive Health',
    description: 'Sweet dried plums rich in fiber, potassium, and antioxidants. Excellent for digestive health and bone strength.',
    nutritionFacts: {
      calories: 20,
      protein: 0.18,
      fat: 0.03,
      carbs: 5.37,
      fiber: 0.6,
      vitamins: ['Vitamin K', 'Vitamin A', 'Niacin'],
      minerals: ['Potassium', 'Copper', 'Manganese', 'Boron']
    },
    healthBenefits: [
      'Promotes digestive health',
      'Supports bone health',
      'Rich in antioxidants',
      'Helps regulate blood pressure',
      'May reduce cholesterol'
    ],
    recipes: [
      'Prune and walnut bread',
      'Moroccan tagine with prunes',
      'Prune juice smoothie',
      'Stuffed prunes with nuts'
    ],
    funFacts: [
      'Prunes are just dried plums',
      'California produces 99% of US prunes',
      'They were called "dried plums" until 2001 for marketing reasons'
    ],
    bestTimeToEat: 'Morning for digestive benefits',
    storageTime: '6-12 months in airtight container'
  }
];

export const motivationalQuotes = [
  "A handful of dry fruits a day keeps the doctor away! 🌟",
  "Your body is your temple. Feed it the best nature has to offer. 🏛️",
  "Small changes, big results. Start with our premium collection today! 🌱",
  "Healthy eating is a form of self-respect. You deserve the best! 💪",
  "Our premium superfoods are nature's sweetest medicine for your body. 🍯",
  "Invest in your health today, reap the benefits tomorrow! 📈",
  "Every superfood in our collection is packed with love from nature. 💚",
  "Your future self will thank you for the healthy choices you make today! 🙏",
  "From mulberries to goji berries - discover nature's premium wellness! 🫐",
  "14 superfoods, endless health benefits. Your wellness journey starts here! ✨"
];