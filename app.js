const KEY = "pantree-recipes";
const $ = (id) => document.getElementById(id);
let recipes = [];
let editingId = null;
let viewingId = null;

const SAMPLES = [
  { id: "s1", name: "Fluffy Pancakes",
    ingredients: ["1 1/2 cups flour", "3 1/2 tsp baking powder", "1 tbsp sugar", "1 1/4 cups milk", "1 egg", "3 tbsp melted butter"],
    steps: ["Mix the flour, baking powder and sugar.", "Whisk in the milk, egg and butter until just combined.", "Cook 1/4 cup of batter at a time on a hot, lightly oiled pan.", "Flip when bubbles form, and cook until golden."] },
  { id: "s2", name: "Spaghetti Aglio e Olio",
    ingredients: ["200 g spaghetti", "4 cloves garlic, sliced", "1/3 cup olive oil", "1/2 tsp chilli flakes", "Fresh parsley", "Salt"],
    steps: ["Boil the spaghetti in salted water until al dente.", "Gently fry the garlic in olive oil until pale golden.", "Add the chilli flakes, then the drained pasta and a splash of pasta water.", "Toss well and finish with parsley."] },
  { id: "s3", name: "Simple Guacamole",
    ingredients: ["2 ripe avocados", "1/2 small onion, finely chopped", "1 lime, juiced", "1 tomato, diced", "Handful of coriander", "Salt"],
    steps: ["Mash the avocados in a bowl.", "Stir in the onion, tomato, coriander and lime juice.", "Season with salt and serve right away."] },
  { id: "s4", name: "Creamy Tomato Soup",
    ingredients: ["1 onion, chopped", "2 cloves garlic", "800 g canned tomatoes", "2 cups vegetable stock", "1/2 cup cream", "Basil, salt and pepper"],
    steps: ["Soften the onion and garlic in a little oil.", "Add the tomatoes and stock, and simmer for 20 minutes.", "Blend until smooth.", "Stir in the cream and basil, and season to taste."] }
];

// Recipes brought over from the old Saltwell app.
const SALTWELL = [
  {
    "id": "sw-chicken-tikka-masala",
    "name": "Chicken Tikka Masala",
    "ingredients": [
      "600g Chicken thigh, cubed",
      "150g Yogurt",
      "2 tbsp Tikka masala spice",
      "1 Onion, diced",
      "3 Garlic cloves",
      "400g Crushed tomatoes",
      "100ml Cream",
      "Basmati rice & naan (to serve)"
    ],
    "steps": [
      "Marinate chicken in yogurt and half the spice for 30 min.",
      "Grill or pan-sear chicken until charred; set aside.",
      "Fry onion and garlic, add remaining spice and tomatoes; simmer 15 min.",
      "Stir in cream and chicken; simmer 5 min. Garnish with coriander."
    ]
  },
  {
    "id": "sw-lasagne",
    "name": "Classic Beef Lasagne",
    "ingredients": [
      "500g Minced beef",
      "1 Onion",
      "2 Garlic cloves",
      "700g Passata",
      "250g Lasagne sheets",
      "500ml Béchamel",
      "200g Mozzarella",
      "Parmesan & fresh basil (to top)"
    ],
    "steps": [
      "Brown beef with onion and garlic; add passata and simmer 20 min.",
      "Layer sauce, pasta and béchamel in a baking dish.",
      "Top with mozzarella and parmesan.",
      "Bake at 180°C for 40 min until golden. Rest 10 min."
    ]
  },
  {
    "id": "sw-grilled-salmon",
    "name": "Grilled Salmon with Asparagus",
    "ingredients": [
      "2 Salmon fillets",
      "1 bunch Asparagus",
      "2 tbsp Olive oil",
      "1 tsp Paprika",
      "1 Lemon",
      "Mixed salad, cherry tomatoes, red onion (to serve)",
      "Parsley, salt & pepper (to taste)"
    ],
    "steps": [
      "Rub salmon with oil, paprika, salt and pepper.",
      "Grill 4–5 min per side.",
      "Roast or grill asparagus for 6–8 min.",
      "Serve with salad, lemon wedges and parsley."
    ]
  },
  {
    "id": "sw-fish-tacos",
    "name": "Blackened Fish Tacos",
    "ingredients": [
      "500g White fish fillets",
      "2 tbsp Blackening spice",
      "8 Small corn tortillas",
      "Red cabbage slaw",
      "1 Avocado, diced",
      "Tomato salsa",
      "Lime-yogurt crema",
      "Coriander & lime (to serve)"
    ],
    "steps": [
      "Coat fish in spice and sear 3 min per side.",
      "Warm tortillas in a dry pan.",
      "Fill with slaw, flaked fish, avocado and salsa.",
      "Drizzle with crema and serve with lime."
    ]
  },
  {
    "id": "sw-spaghetti-carbonara",
    "name": "Spaghetti Carbonara",
    "ingredients": [
      "400g Spaghetti",
      "150g Beef bacon (or smoked turkey bacon), diced",
      "1 tbsp Olive oil",
      "3 Eggs + 2 yolks",
      "80g Pecorino or parmesan",
      "Black pepper",
      "Parsley"
    ],
    "steps": [
      "Fry the beef bacon in the olive oil until crisp.",
      "Boil spaghetti; reserve a cup of pasta water.",
      "Whisk eggs, cheese and plenty of pepper.",
      "Off the heat, toss pasta with the bacon and egg mix, loosening with pasta water until creamy."
    ]
  },
  {
    "id": "sw-vegetable-stir-fry",
    "name": "Vegetable Stir Fry",
    "ingredients": [
      "1 head Broccoli",
      "2 Carrot",
      "1 Bell pepper",
      "3 tbsp Soy sauce",
      "1 thumb Ginger",
      "1 tsp Sesame oil"
    ],
    "steps": [
      "Cut vegetables into even, bite-size pieces.",
      "Stir fry ginger in a very hot wok for 15 seconds.",
      "Add carrots and broccoli first, then pepper; cook 4 to 5 minutes.",
      "Season with soy sauce and finish with sesame oil."
    ]
  },
  {
    "id": "sw-mushroom-risotto",
    "name": "Mushroom Risotto",
    "ingredients": [
      "300 g Arborio rice",
      "300 g Mushrooms",
      "1 L Vegetable stock",
      "100 ml White wine",
      "50 g Parmesan"
    ],
    "steps": [
      "Keep the stock hot in a pan beside the stove.",
      "Brown the mushrooms; set aside.",
      "Toast rice with onion, add wine, then stock a ladle at a time, stirring.",
      "After about 18 minutes fold in mushrooms and parmesan."
    ]
  },
];
SAMPLES.push(...SALTWELL);

// Indonesian recipes (added in built-in version 2).
const INDONESIAN = [
  {
    "id": "id-nasi-goreng",
    "name": "Nasi Goreng",
    "ingredients": [
      "3 cups cooked rice, cold",
      "3 shallots, sliced",
      "3 cloves garlic, minced",
      "2 red chillies, sliced",
      "2 tbsp kecap manis (sweet soy sauce)",
      "1 tbsp soy sauce",
      "1 tsp shrimp paste (terasi)",
      "2 eggs",
      "200 g chicken or shrimp, diced",
      "Cucumber, tomato and fried shallots (to serve)"
    ],
    "steps": [
      "Fry the shallots, garlic, chillies and shrimp paste in oil until fragrant.",
      "Add the chicken or shrimp and cook through.",
      "Add the cold rice and stir fry on high heat, breaking up clumps.",
      "Season with kecap manis and soy sauce.",
      "Push the rice aside, scramble an egg, then mix it in.",
      "Serve topped with a fried egg, cucumber, tomato and fried shallots."
    ]
  },
  {
    "id": "id-mie-goreng",
    "name": "Mie Goreng",
    "ingredients": [
      "250 g egg noodles",
      "2 cloves garlic, minced",
      "3 shallots, sliced",
      "150 g chicken, sliced",
      "1 cup cabbage or choy sum",
      "1 carrot, thinly sliced",
      "3 tbsp kecap manis",
      "1 tbsp oyster sauce",
      "1 egg",
      "Fried shallots and chilli (to serve)"
    ],
    "steps": [
      "Boil the noodles for 2 minutes, drain and toss with a little oil.",
      "Fry the garlic and shallots until golden, then add the chicken.",
      "Add the vegetables and stir fry for 2 minutes.",
      "Push everything aside, scramble the egg, then mix together.",
      "Add the noodles, kecap manis and oyster sauce, and toss until coated.",
      "Serve with fried shallots and sliced chilli."
    ]
  },
  {
    "id": "id-soto-ayam",
    "name": "Soto Ayam",
    "ingredients": [
      "1 whole chicken, or 800 g thighs",
      "2 L water",
      "3 lemongrass stalks, bruised",
      "4 lime leaves",
      "1 tbsp ground turmeric",
      "5 shallots",
      "4 cloves garlic",
      "2 cm ginger",
      "Rice vermicelli or rice",
      "Boiled eggs, bean sprouts, celery leaf and fried shallots (to serve)",
      "Lime and sambal (to serve)"
    ],
    "steps": [
      "Blend the shallots, garlic, ginger and turmeric into a paste, and fry it until fragrant.",
      "Add the chicken, water, lemongrass and lime leaves, and simmer for 45 minutes.",
      "Remove the chicken, shred the meat, and strain the broth.",
      "Season the broth with salt and pepper.",
      "Place noodles in a bowl, add chicken, egg and sprouts, then pour over the hot broth.",
      "Top with fried shallots, celery leaf, lime and sambal."
    ]
  },
  {
    "id": "id-beef-rendang",
    "name": "Beef Rendang",
    "ingredients": [
      "1 kg beef chuck, cubed",
      "400 ml coconut milk",
      "5 shallots",
      "4 cloves garlic",
      "3 cm ginger",
      "3 cm galangal",
      "8 dried red chillies, soaked",
      "2 lemongrass stalks, bruised",
      "4 lime leaves",
      "1 tbsp tamarind paste",
      "2 tbsp toasted grated coconut",
      "Salt and palm sugar"
    ],
    "steps": [
      "Blend the shallots, garlic, ginger, galangal and chillies into a paste.",
      "Fry the paste for 5 minutes, then add the beef, lemongrass and lime leaves.",
      "Pour in the coconut milk and tamarind, and bring to a boil.",
      "Simmer gently for 2.5 to 3 hours, stirring often, until the sauce is thick and dark.",
      "Stir in the toasted coconut near the end.",
      "Season with salt and palm sugar, and serve with rice."
    ]
  },
  {
    "id": "id-gado-gado",
    "name": "Gado-Gado",
    "ingredients": [
      "200 g green beans",
      "2 potatoes, boiled",
      "1 cup bean sprouts",
      "1/2 cabbage, shredded",
      "200 g tofu or tempeh, fried",
      "2 boiled eggs",
      "1 cucumber, sliced",
      "Prawn crackers (krupuk)",
      "150 g roasted peanuts",
      "2 cloves garlic",
      "1 red chilli",
      "2 tbsp palm sugar",
      "1 tbsp tamarind water",
      "200 ml warm water"
    ],
    "steps": [
      "Blanch the green beans, sprouts and cabbage for 1 to 2 minutes each, then cool.",
      "Grind the peanuts, garlic, chilli, palm sugar and a pinch of salt into a rough paste.",
      "Stir in the tamarind water and warm water to make a thick sauce.",
      "Arrange the vegetables, potato, tofu, egg and cucumber on a plate.",
      "Pour over the peanut sauce and top with prawn crackers."
    ]
  },
  {
    "id": "id-sate-ayam",
    "name": "Chicken Satay (Sate Ayam)",
    "ingredients": [
      "600 g chicken thigh, cubed",
      "2 tbsp kecap manis",
      "1 tbsp vegetable oil",
      "2 cloves garlic, minced",
      "1 tsp ground coriander",
      "20 bamboo skewers, soaked",
      "150 g peanut butter",
      "2 tbsp kecap manis (for sauce)",
      "1 tbsp lime juice",
      "1 chilli, chopped",
      "100 ml warm water",
      "Rice cakes (lontong), sliced shallots and cucumber (to serve)"
    ],
    "steps": [
      "Marinate the chicken in kecap manis, oil, garlic and coriander for at least 30 minutes.",
      "Thread the chicken onto the skewers.",
      "Mix the peanut butter, kecap manis, lime juice, chilli and warm water into a sauce.",
      "Grill the skewers for 8 to 10 minutes, turning, until charred and cooked through.",
      "Serve with the peanut sauce, lontong, shallots and cucumber."
    ]
  },
  {
    "id": "id-ayam-goreng",
    "name": "Ayam Goreng",
    "ingredients": [
      "1 kg chicken pieces",
      "4 shallots",
      "4 cloves garlic",
      "2 cm turmeric, or 1 tsp ground",
      "2 candlenuts or macadamias",
      "1 tsp ground coriander",
      "2 lemongrass stalks, bruised",
      "3 bay leaves",
      "500 ml water",
      "Oil for frying",
      "Sambal and cucumber (to serve)"
    ],
    "steps": [
      "Blend the shallots, garlic, turmeric, candlenuts and coriander into a paste.",
      "Simmer the chicken with the paste, lemongrass, bay leaves, water and salt for 30 minutes.",
      "Drain the chicken and pat it dry.",
      "Deep fry until deep golden and crisp.",
      "Serve with rice, sambal and cucumber."
    ]
  },
  {
    "id": "id-pisang-goreng",
    "name": "Pisang Goreng",
    "ingredients": [
      "6 ripe bananas (pisang raja or plantains)",
      "100 g plain flour",
      "50 g rice flour",
      "2 tbsp sugar",
      "1/4 tsp salt",
      "1/2 tsp baking powder",
      "150 ml cold water",
      "Oil for frying",
      "Grated cheese, chocolate sauce or palm sugar (to serve)"
    ],
    "steps": [
      "Mix the flours, sugar, salt and baking powder.",
      "Whisk in the cold water to make a thin batter.",
      "Slice the bananas lengthways and dip them in the batter.",
      "Fry in hot oil for 2 to 3 minutes per side until golden and crisp.",
      "Drain, and serve warm with cheese, chocolate sauce or palm sugar."
    ]
  }
];
const MORE_INDONESIAN = [
  {
    "id": "id-pempek",
    "name": "Pempek Palembang",
    "ingredients": [
      "300 g white fish fillet, minced (ikan tenggiri or mackerel)",
      "200 g tapioca starch",
      "150 ml ice-cold water",
      "2 cloves garlic, minced",
      "1 tsp salt",
      "1/2 tsp sugar",
      "1 hard-boiled egg per pempek (for pempek kapal selam)",
      "Oil for frying",
      "3 tbsp palm sugar",
      "2 cloves garlic",
      "3 bird's eye chillies",
      "3 tbsp tamarind water",
      "300 ml water",
      "1 tbsp rice vinegar",
      "Cucumber and yellow noodles (to serve)"
    ],
    "steps": [
      "Mix the minced fish, garlic, salt and sugar. Add the ice-cold water gradually.",
      "Knead in the tapioca starch until you have a smooth dough that does not stick to your hands.",
      "Shape into logs or ovals. For pempek kapal selam, wrap the dough around a peeled boiled egg.",
      "Boil in water until they float, about 10 minutes, then drain.",
      "Fry the boiled pempek in hot oil until golden.",
      "For the cuko sauce, boil the palm sugar, garlic, chillies, tamarind water and water for 10 minutes, then add the vinegar and strain.",
      "Serve the pempek sliced, with cuko, cucumber and noodles."
    ]
  },
  {
    "id": "id-bakso",
    "name": "Sambal Bakso (Spicy Meatballs)",
    "ingredients": [
      "500 g beef mince",
      "100 g tapioca starch",
      "4 cloves garlic, minced",
      "2 shallots, minced",
      "1 tsp salt",
      "1 tsp white pepper",
      "1 egg white",
      "100 g crushed ice",
      "8 to 10 red chillies (use fewer for less heat)",
      "3 to 5 bird's eye chillies (optional, for extra heat)",
      "5 shallots",
      "3 cloves garlic",
      "2 tomatoes, chopped",
      "3 tbsp oil",
      "1 tbsp palm sugar or brown sugar",
      "1 tbsp kecap manis",
      "1/2 tsp salt",
      "1 tsp lime juice",
      "100 ml water",
      "Fried shallots (to serve)",
      "Coriander or celery leaf (to serve)"
    ],
    "steps": [
      "Blend the beef, minced garlic, minced shallots, salt, white pepper, egg white and ice into a smooth paste.",
      "Mix in the tapioca starch until sticky.",
      "Bring a pot of salted water to a gentle simmer. Form the paste into balls by squeezing it through your fist, and drop them in.",
      "Cook until the balls float, about 8 minutes, then lift them out and drain.",
      "For the sambal, blend the chillies, shallots, garlic and tomatoes into a rough paste.",
      "Fry the paste in the oil over medium heat for 8 to 10 minutes, stirring, until darker and the oil separates.",
      "Stir in the palm sugar, kecap manis, salt and water and simmer for 2 minutes until thick and glossy.",
      "Add the meatballs and toss for 2 to 3 minutes until coated and heated through, then stir in the lime juice.",
      "Serve topped with plenty of fried shallots and a few herb leaves."
    ]
  }
];
const EVEN_MORE = [
  {
    "id": "id-es-campur",
    "name": "Es Campur",
    "ingredients": [
      "200 g jackfruit, sliced",
      "1 avocado, cubed",
      "1 young coconut, flesh scraped",
      "100 g grass jelly (cincau), cubed",
      "50 g tapioca pearls, cooked",
      "4 tbsp sweet corn kernels",
      "200 ml sweet condensed milk",
      "400 ml coconut milk or evaporated milk",
      "4 tbsp rose syrup or cocoa syrup",
      "Shaved or crushed ice"
    ],
    "steps": [
      "Prepare all the fruit and toppings and keep them chilled.",
      "Divide the jackfruit, avocado, young coconut, grass jelly, tapioca and corn between four tall glasses.",
      "Fill the glasses with plenty of shaved or crushed ice.",
      "Pour over the milk, then drizzle with condensed milk and rose syrup.",
      "Serve right away with a long spoon."
    ]
  },
  {
    "id": "id-es-cendol",
    "name": "Es Cendol",
    "ingredients": [
      "100 g rice flour",
      "2 tbsp tapioca starch",
      "1 tsp pandan paste, or 10 pandan leaves blended with water",
      "500 ml water",
      "1/4 tsp salt",
      "200 g palm sugar (gula merah)",
      "150 ml water (for syrup)",
      "1 pandan leaf, knotted",
      "400 ml coconut milk",
      "Pinch of salt (for coconut milk)",
      "Shaved ice",
      "Jackfruit or red beans (optional)"
    ],
    "steps": [
      "Whisk the rice flour, tapioca, pandan, water and salt in a pot, and cook over medium heat, stirring, until thick and glossy.",
      "Press the hot dough through a colander or cendol mould into a bowl of ice water to form short green noodles.",
      "Boil the palm sugar, water and knotted pandan leaf until the sugar dissolves, then strain.",
      "Warm the coconut milk gently with a pinch of salt. Do not boil.",
      "Put cendol into glasses and add shaved ice.",
      "Pour over the coconut milk and palm sugar syrup, and top with jackfruit or red beans."
    ]
  },
  {
    "id": "id-dodol",
    "name": "Dodol",
    "ingredients": [
      "250 g glutinous rice flour",
      "1 L thick coconut milk",
      "500 g palm sugar, chopped",
      "100 g white sugar",
      "2 pandan leaves, knotted",
      "1/2 tsp salt",
      "Banana leaf or lined tray"
    ],
    "steps": [
      "Dissolve the palm sugar and white sugar in the coconut milk over low heat, then strain out any bits.",
      "Whisk in the glutinous rice flour and salt until completely smooth.",
      "Add the pandan leaves and cook over low heat, stirring constantly, for about 2 to 3 hours.",
      "The dodol is ready when it is very thick, dark and glossy and pulls away from the pot.",
      "Spread it into a lightly oiled tray or banana leaf and let it cool completely.",
      "Cut into pieces and wrap each one."
    ]
  },
  {
    "id": "id-martabak-manis",
    "name": "Martabak Manis (Sweet Pancake)",
    "ingredients": [
      "300 g plain flour",
      "1 tsp instant yeast",
      "1 tbsp sugar",
      "1 egg",
      "300 ml warm water",
      "1/2 tsp salt",
      "1/2 tsp baking soda",
      "Butter or margarine for the pan",
      "Chocolate sprinkles",
      "Crushed roasted peanuts",
      "Grated cheese",
      "Sweetened condensed milk"
    ],
    "steps": [
      "Mix the flour, yeast, sugar, egg, warm water and salt into a smooth batter, and rest for 1 hour until bubbly.",
      "Stir in the baking soda just before cooking.",
      "Heat a thick pan on medium-low and grease it generously with butter.",
      "Pour in the batter. Cook until bubbles form on the surface and the underside is golden.",
      "Add chocolate sprinkles, peanuts and cheese, then drizzle with condensed milk.",
      "Fold in half, brush with butter, and cut into squares."
    ]
  }
];
const KOREAN = [
  {
    "id": "id-cheese-tteokbokki",
    "name": "Cheese Tteokbokki",
    "video": "https://www.youtube.com/watch?v=aGKMwZS6zCM",
    "ingredients": [
      "500 g cylinder rice cakes (tteok)",
      "1 L anchovy stock, or water",
      "3 tbsp gochujang (Korean chilli paste)",
      "1 tbsp gochugaru (Korean chilli flakes)",
      "1 tbsp soy sauce",
      "1 tbsp sugar",
      "1 tbsp minced garlic",
      "2 fish cake sheets (eomuk), cut into pieces",
      "2 spring onions, cut into lengths",
      "2 boiled eggs, peeled",
      "1 cup shredded mozzarella",
      "1 tsp sesame seeds"
    ],
    "steps": [
      "If the rice cakes are hard or refrigerated, soak them in warm water for 10 minutes, then drain.",
      "Bring the stock to a boil in a wide pan and stir in the gochujang, gochugaru, soy sauce, sugar and garlic until dissolved.",
      "Add the rice cakes and fish cakes and simmer for 10 to 12 minutes, stirring often, until the rice cakes are soft and the sauce is thick.",
      "Add the spring onions and boiled eggs and cook for 1 more minute.",
      "Sprinkle the mozzarella over the top, cover, and cook on low for 2 minutes until melted.",
      "Sprinkle with sesame seeds and serve hot."
    ]
  }
];
const DRINKS_AND_MOCHI = [
  {
    "id": "id-bubble-tea",
    "name": "Brown Sugar Bubble Tea",
    "ingredients": [
      "1/2 cup (80 g) tapioca pearls (boba)",
      "4 cups water, for boiling the pearls",
      "1/4 cup brown sugar",
      "1/4 cup water, for the syrup",
      "2 black tea bags",
      "1 cup hot water",
      "1 cup cold milk",
      "Ice cubes",
      "A wide boba straw"
    ],
    "steps": [
      "Boil the 4 cups of water, add the tapioca pearls and stir until they float. Cook following the packet time (usually 5 to 7 minutes), then cover and rest for 5 minutes.",
      "Drain the pearls and rinse briefly under warm water.",
      "Simmer the brown sugar and 1/4 cup water for 3 minutes into a syrup, add the pearls and cook 3 more minutes. Take off the heat and let them soak.",
      "Steep the tea bags in the hot water for 5 minutes, then remove the bags and let the tea cool.",
      "Spoon the pearls and syrup into two tall glasses, tilting the glass so the syrup streaks the sides.",
      "Add ice, pour in the tea, then the milk. Stir and drink with a wide straw."
    ]
  },
  {
    "id": "id-ice-cream-mochi",
    "name": "Ice Cream Mochi",
    "ingredients": [
      "6 small scoops ice cream, frozen hard (vanilla, matcha or strawberry)",
      "100 g glutinous rice flour (mochiko or shiratamako)",
      "40 g sugar",
      "150 ml water",
      "Cornstarch or potato starch, for dusting",
      "Plastic wrap"
    ],
    "steps": [
      "Scoop the ice cream into 6 balls onto a lined tray and freeze for at least 1 hour, until very hard.",
      "Whisk the rice flour, sugar and water in a microwave-safe bowl until smooth.",
      "Cover and microwave for 1 minute, stir, then microwave for another 1 minute until the dough is thick, glossy and translucent.",
      "Dust a tray generously with cornstarch and tip the hot dough onto it. Dust the top, and let it cool for 5 minutes.",
      "Roll the dough about 3 mm thick and cut it into 6 circles.",
      "Place a frozen ice cream ball in the middle of each circle, stretch the mochi up and around, and pinch the seam closed.",
      "Wrap each mochi in plastic wrap and freeze for at least 1 hour. Rest for 2 minutes at room temperature before eating."
    ]
  }
];
const MORE_RECIPES = [
  {
    "id": "id-falafel",
    "name": "Falafel",
    "ingredients": [
      "250 g dried chickpeas, soaked overnight (not canned)",
      "1 small onion, roughly chopped",
      "4 cloves garlic",
      "1 cup fresh parsley",
      "1/2 cup fresh coriander",
      "2 tsp ground cumin",
      "1 tsp ground coriander",
      "1 tsp salt",
      "1/2 tsp baking powder",
      "2 tbsp flour",
      "Oil for frying",
      "Pita, tahini sauce and salad (to serve)"
    ],
    "steps": [
      "Drain the soaked chickpeas and pat dry.",
      "Blitz the chickpeas, onion, garlic and herbs in a food processor into a coarse, crumbly mixture, not a paste.",
      "Mix in the spices, salt, baking powder and flour, and chill for 30 minutes.",
      "Shape into small balls or patties.",
      "Fry in hot oil for 3 to 4 minutes, turning, until deep golden and crisp.",
      "Drain on paper and serve in pita with tahini sauce and salad."
    ]
  },
  {
    "id": "id-cheese-sticks",
    "name": "Cheese Sticks",
    "ingredients": [
      "8 mozzarella string cheese sticks",
      "1/2 cup plain flour",
      "2 eggs, beaten",
      "1 cup breadcrumbs",
      "1/2 tsp garlic powder",
      "1/2 tsp dried oregano",
      "Oil for frying",
      "Marinara sauce (to serve)"
    ],
    "steps": [
      "Cut each cheese stick in half and freeze for 1 hour so they hold their shape.",
      "Set up three bowls: flour, beaten eggs, and breadcrumbs mixed with the garlic powder and oregano.",
      "Coat each stick in flour, then egg, then breadcrumbs. Dip again in egg and breadcrumbs for a thick coating.",
      "Freeze for another 30 minutes.",
      "Fry in hot oil for 1 to 2 minutes until golden, turning once.",
      "Drain and serve straight away with warm marinara sauce."
    ]
  },
  {
    "id": "id-cinnamon-roll-biscuits",
    "name": "Cinnamon Roll Biscuits",
    "ingredients": [
      "2 cups plain flour",
      "1 tbsp baking powder",
      "1/2 tsp salt",
      "1 tbsp sugar",
      "1/3 cup cold butter, cubed",
      "3/4 cup milk",
      "3 tbsp melted butter",
      "1/3 cup brown sugar",
      "1 tbsp ground cinnamon",
      "1/2 cup icing sugar",
      "1 to 2 tbsp milk, for the glaze"
    ],
    "steps": [
      "Heat the oven to 220°C and grease a baking tin.",
      "Mix the flour, baking powder, salt and sugar, and rub in the cold butter until crumbly.",
      "Stir in the milk to form a soft dough.",
      "Roll the dough into a rectangle about 1 cm thick and brush with melted butter.",
      "Mix the brown sugar and cinnamon, sprinkle over the dough, and roll up from the long side.",
      "Cut into 8 slices, place cut side up in the tin, and bake for 15 to 18 minutes until golden.",
      "Whisk the icing sugar with the milk and drizzle over the warm rolls."
    ]
  },
  {
    "id": "id-cabbage-rolls",
    "name": "Cabbage Rolls (Golabki)",
    "ingredients": [
      "1 large head of cabbage",
      "500 g minced beef",
      "1/2 cup cooked rice",
      "1 onion, finely chopped",
      "1 egg",
      "1 tsp salt",
      "1/2 tsp pepper",
      "700 ml tomato sauce or passata",
      "1 cup beef stock"
    ],
    "steps": [
      "Cook the whole cabbage in boiling water for about 8 minutes, then peel off the softened leaves.",
      "Mix the mince, rice, onion, egg, salt and pepper.",
      "Place a spoonful of filling on each leaf, fold in the sides, and roll up tightly.",
      "Pack the rolls seam side down in a deep pan or baking dish.",
      "Pour over the tomato sauce and stock.",
      "Cover and simmer, or bake at 180°C, for 1 hour 15 minutes until tender."
    ]
  },
  {
    "id": "id-nalesniki",
    "name": "Nalesniki (Polish Crepes)",
    "ingredients": [
      "1 cup plain flour",
      "1 cup milk",
      "1/2 cup water",
      "2 eggs",
      "1 tbsp oil",
      "Pinch of salt",
      "250 g sweet curd cheese or ricotta",
      "2 tbsp sugar",
      "1 tsp vanilla",
      "Butter for frying",
      "About 6 tbsp strawberry or raspberry jam (for the filling)",
      "Icing sugar, fresh berries and mint (to serve)"
    ],
    "steps": [
      "Whisk the flour, milk, water, eggs, oil and salt into a smooth thin batter, and rest for 15 minutes.",
      "Mix the cheese with the sugar and vanilla until smooth and creamy.",
      "Fry thin crepes in a buttered pan, about 1 minute per side.",
      "Spread a layer of the sweet cheese over half of each crepe and spoon a line of jam on top.",
      "Fold each crepe in half, then in half again into a triangle.",
      "Fry the filled crepes in butter for 1 minute per side until golden.",
      "Serve dusted with icing sugar, with fresh berries and a sprig of mint."
    ]
  },
  {
    "id": "id-arepa",
    "name": "Sweet Arepas with Jam and Chocolate",
    "ingredients": [
      "2 cups pre-cooked white cornmeal (masarepa)",
      "2 1/2 cups warm water (or half water, half milk)",
      "1/2 tsp salt",
      "2 tbsp sugar",
      "1 tbsp butter, melted",
      "Strawberry jam (to fill)",
      "Chocolate hazelnut spread (to fill)"
    ],
    "steps": [
      "Stir the salt and sugar into the warm water, then mix in the cornmeal and melted butter until a soft, smooth dough forms.",
      "Rest the dough for 5 minutes.",
      "Shape into 6 to 8 thick discs, about 1.5 cm high.",
      "Cook on a lightly oiled pan or grill pan over medium heat for 5 minutes per side until golden with charred grill marks.",
      "Bake at 180°C for 10 minutes so the centre cooks through.",
      "While still warm, split each arepa open like a pocket.",
      "Fill some with a generous spoonful of strawberry jam and some with chocolate hazelnut spread, and serve warm."
    ]
  },
  {
    "id": "id-flatbread",
    "name": "Khubz (Arab Flatbread)",
    "ingredients": [
      "3 cups (400 g) plain flour",
      "1 tsp instant yeast",
      "1 tsp sugar",
      "1 tsp salt",
      "1 tbsp olive oil",
      "About 1 1/4 cups warm water"
    ],
    "steps": [
      "Mix the flour, yeast, sugar and salt, then add the oil and enough warm water to make a soft dough.",
      "Knead for 8 to 10 minutes until smooth and elastic.",
      "Cover and let it rise for 1 hour until doubled.",
      "Divide into 8 balls and rest them for 10 minutes.",
      "Roll each ball into a round about 5 mm thick, and let them rest for 15 minutes.",
      "Heat the oven to 250°C with a baking tray or pizza stone inside until very hot.",
      "Bake the rounds 1 or 2 at a time for 3 to 4 minutes, until they puff up like a balloon and turn lightly golden.",
      "Wrap in a clean cloth to keep soft, and serve warm with dips, kebabs or shawarma."
    ]
  },
  {
    "id": "id-shawarma",
    "name": "Chicken Shawarma",
    "ingredients": [
      "700 g chicken thigh, sliced",
      "3 tbsp olive oil",
      "3 tbsp lemon juice",
      "4 cloves garlic, minced",
      "2 tsp ground cumin",
      "2 tsp paprika",
      "1 tsp ground turmeric",
      "1 tsp cinnamon",
      "1/2 tsp ground cardamom",
      "Salt and pepper",
      "Flatbread or pita",
      "Garlic sauce, pickles, tomato and cucumber (to serve)"
    ],
    "steps": [
      "Mix the oil, lemon juice, garlic and all the spices with salt and pepper.",
      "Coat the chicken in the marinade and chill for at least 2 hours, or overnight.",
      "Cook the chicken in a very hot pan or under a grill for 4 to 5 minutes per side until charred and cooked through.",
      "Rest for 5 minutes, then slice thinly.",
      "Warm the flatbread and fill with chicken, garlic sauce, pickles, tomato and cucumber."
    ]
  }
];
const ARAB_FOOD = [
  {
    "id": "id-hummus",
    "name": "Hummus",
    "ingredients": [
      "2 cups cooked chickpeas (one 400 g can, drained)",
      "1/3 cup tahini",
      "3 tbsp lemon juice",
      "1 clove garlic",
      "1/2 tsp salt",
      "1/2 tsp ground cumin",
      "3 to 4 tbsp ice-cold water",
      "Olive oil, paprika and parsley (to serve)"
    ],
    "steps": [
      "Blend the tahini and lemon juice for 1 minute until pale and creamy.",
      "Add the garlic, salt, cumin and half the chickpeas, and blend until smooth.",
      "Add the remaining chickpeas and blend again, adding the cold water a spoonful at a time until very smooth and fluffy.",
      "Spread in a shallow bowl, make a well in the centre with a spoon, and fill with olive oil.",
      "Finish with paprika and parsley, and serve with khubz or vegetables."
    ]
  },
  {
    "id": "id-tabbouleh",
    "name": "Tabbouleh",
    "ingredients": [
      "3 large bunches flat-leaf parsley, very finely chopped",
      "1/4 cup fine bulgur, soaked in water for 15 minutes",
      "3 ripe tomatoes, finely diced",
      "1/2 cup fresh mint, finely chopped",
      "4 spring onions, finely sliced",
      "1/4 cup lemon juice",
      "1/4 cup olive oil",
      "1/2 tsp allspice",
      "Salt"
    ],
    "steps": [
      "Wash the parsley well and dry it thoroughly, then chop it very finely.",
      "Drain the bulgur and squeeze out the extra water.",
      "Toss the parsley, mint, tomatoes, spring onions and bulgur together.",
      "Whisk the lemon juice, olive oil, allspice and salt, and pour over the salad.",
      "Toss well and serve fresh with lettuce leaves."
    ]
  },
  {
    "id": "id-fattoush",
    "name": "Fattoush",
    "ingredients": [
      "2 pita or khubz, torn into pieces",
      "Oil for frying or brushing",
      "1 romaine lettuce, chopped",
      "2 tomatoes, diced",
      "1 cucumber, diced",
      "4 radishes, sliced",
      "4 spring onions, sliced",
      "1/2 cup mint and parsley leaves",
      "3 tbsp olive oil",
      "2 tbsp lemon juice",
      "1 tbsp pomegranate molasses",
      "1 clove garlic, crushed",
      "1 tbsp sumac",
      "Salt"
    ],
    "steps": [
      "Fry or bake the bread pieces with a little oil until crisp and golden.",
      "Whisk the olive oil, lemon juice, pomegranate molasses, garlic, half the sumac and salt.",
      "Toss the lettuce, tomatoes, cucumber, radishes, spring onions and herbs in a large bowl.",
      "Pour the dressing over and toss.",
      "Add the crispy bread just before serving and sprinkle with the remaining sumac."
    ]
  },
  {
    "id": "id-chicken-kabsa",
    "name": "Chicken Kabsa",
    "ingredients": [
      "1 kg chicken pieces",
      "2 cups basmati rice, soaked for 30 minutes",
      "3 tbsp oil or ghee",
      "2 onions, sliced",
      "4 cloves garlic, minced",
      "3 tomatoes, grated",
      "2 tbsp tomato paste",
      "2 tbsp kabsa spice mix",
      "3 cardamom pods",
      "1 cinnamon stick",
      "3 dried limes (loomi), pierced",
      "3 1/2 cups chicken stock",
      "Toasted almonds and raisins (to serve)"
    ],
    "steps": [
      "Brown the chicken in the oil in a large pot, then set it aside.",
      "Fry the onions until golden, then add the garlic, tomatoes, tomato paste, spice mix, cardamom and cinnamon, and cook for 5 minutes.",
      "Return the chicken, add the dried limes and stock, and simmer for 30 minutes until the chicken is tender.",
      "Lift out the chicken and stir the drained rice into the broth.",
      "Cook, covered, on low heat for about 20 minutes until the rice is fluffy.",
      "Grill or oven-roast the chicken for 10 minutes until golden, place it over the rice, and top with almonds and raisins."
    ]
  },
  {
    "id": "id-shorbat-adas",
    "name": "Lentil Soup (Shorbat Adas)",
    "ingredients": [
      "1 1/2 cups red lentils, rinsed",
      "1 onion, chopped",
      "2 carrots, chopped",
      "1 potato, diced",
      "3 cloves garlic",
      "1 tsp ground cumin",
      "1/2 tsp turmeric",
      "6 cups vegetable or chicken stock",
      "2 tbsp olive oil",
      "Lemon wedges and parsley (to serve)"
    ],
    "steps": [
      "Soften the onion, carrots and garlic in the olive oil for 5 minutes.",
      "Stir in the cumin and turmeric for 30 seconds.",
      "Add the lentils, potato and stock, and simmer for 25 to 30 minutes until everything is soft.",
      "Blend until smooth and season with salt and pepper.",
      "Serve hot with a squeeze of lemon and parsley."
    ]
  },
  {
    "id": "id-kunafa",
    "name": "Kunafa",
    "ingredients": [
      "400 g kataifi (shredded pastry)",
      "150 g melted butter",
      "500 g mozzarella or akkawi cheese, shredded",
      "1 cup sugar",
      "1/2 cup water",
      "1 tsp lemon juice",
      "1 tsp rose water",
      "Crushed pistachios (to serve)"
    ],
    "steps": [
      "Boil the sugar, water and lemon juice for 8 minutes, add the rose water, and let the syrup cool.",
      "Pull the kataifi apart, mix it with the melted butter, and rub until every strand is coated.",
      "Press half of the pastry into a greased round tin and cover it with the cheese.",
      "Top with the rest of the pastry and press down firmly.",
      "Bake at 190°C for 35 to 40 minutes until deep golden.",
      "Turn it onto a plate, pour over the cool syrup right away, and scatter with pistachios. Serve warm."
    ]
  },
  {
    "id": "id-umm-ali",
    "name": "Umm Ali",
    "ingredients": [
      "2 sheets puff pastry",
      "2 cups milk",
      "1 cup cream",
      "1/2 cup sugar",
      "1/2 cup mixed chopped nuts",
      "1/4 cup raisins",
      "1/4 cup shredded coconut",
      "1 tsp vanilla",
      "Cinnamon"
    ],
    "steps": [
      "Bake the puff pastry until golden and crisp, then break it into pieces.",
      "Heat the oven to 200°C.",
      "Layer the pastry, nuts, raisins and coconut in a baking dish.",
      "Heat the milk, cream, sugar and vanilla until the sugar dissolves, and pour it over the pastry.",
      "Sprinkle with cinnamon and bake for 15 to 20 minutes until bubbling and golden on top.",
      "Serve warm."
    ]
  }
];
const SHAKSHUKA = [
  {
    "id": "id-shakshuka",
    "name": "Shakshuka",
    "ingredients": [
      "6 eggs",
      "2 cans (about 160 g each) tuna, drained",
      "2 ripe tomatoes, cut into very tiny cubes",
      "2 tbsp olive oil",
      "1 small onion, finely chopped (optional)",
      "1 to 2 cloves garlic, minced",
      "1/2 to 1 tsp chilli flakes, plus extra to finish",
      "Salt and pepper",
      "A small handful of parsley, finely chopped",
      "Khubz or pita bread (to serve)"
    ],
    "steps": [
      "Drain the tuna well and break it into flakes with a fork.",
      "Beat the eggs with a pinch of salt and pepper.",
      "Warm the olive oil in a frying pan over medium heat and soften the onion, if using, for 3 to 4 minutes. Add the garlic and chilli flakes and cook for 30 seconds.",
      "Add the tiny tomato cubes and cook for 2 to 3 minutes, until soft and most of the juice has cooked off.",
      "Stir in the tuna and warm it through for 1 to 2 minutes.",
      "Turn the heat to low, pour in the eggs and stir gently until softly scrambled and just set.",
      "Take off the heat, fold in most of the parsley, and finish with the rest of the parsley and a pinch of chilli flakes.",
      "Serve warm from the pan with bread."
    ]
  }
];
const ITALIAN_POLISH = [
  {
    "id": "it-margherita-pizza",
    "name": "Margherita Pepperoni Pizza",
    "ingredients": [
      "500 g strong bread flour",
      "1 tsp instant yeast",
      "2 tsp salt",
      "1 tbsp olive oil",
      "320 ml warm water",
      "400 g canned tomatoes, crushed",
      "2 balls fresh mozzarella",
      "About 30 slices beef pepperoni (halal, no pork)",
      "Fresh basil leaves",
      "1/2 tsp dried oregano",
      "Olive oil, to finish"
    ],
    "steps": [
      "Mix the flour, yeast and salt, then add the oil and water and knead for 10 minutes until smooth.",
      "Cover and let the dough rise for 1 to 2 hours until doubled.",
      "Heat the oven to its highest setting (250°C or more) with a tray or stone inside.",
      "Divide the dough into 2 or 3 balls and stretch each into a thin round.",
      "Spread with a thin layer of crushed tomatoes seasoned with salt.",
      "Top with torn mozzarella and the pepperoni slices, then sprinkle with oregano.",
      "Bake for 6 to 8 minutes until the crust is blistered and the pepperoni edges crisp.",
      "Finish with basil and a drizzle of olive oil."
    ]
  },
  {
    "id": "it-spaghetti-bolognese",
    "name": "Spaghetti Bolognese",
    "ingredients": [
      "500 g beef mince",
      "1 onion, finely chopped",
      "1 carrot, finely chopped",
      "1 celery stick, finely chopped",
      "3 cloves garlic",
      "2 tbsp tomato paste",
      "400 g canned tomatoes",
      "1/2 cup red wine",
      "1/2 cup milk",
      "1 tsp dried oregano",
      "400 g spaghetti",
      "Parmesan, to serve"
    ],
    "steps": [
      "Soften the onion, carrot and celery in olive oil for 8 minutes, then add the garlic.",
      "Add the mince and brown it well, breaking it up.",
      "Stir in the tomato paste and cook for 2 minutes, then pour in the wine and let it bubble away.",
      "Add the tomatoes, milk and oregano, and simmer gently for at least 1 hour, stirring now and then.",
      "Season well with salt and pepper.",
      "Boil the spaghetti until al dente, toss with the sauce, and serve with plenty of parmesan."
    ]
  },
  {
    "id": "it-chicken-parmigiana",
    "name": "Chicken Parmigiana",
    "ingredients": [
      "2 chicken breasts, halved and flattened",
      "1/2 cup plain flour",
      "2 eggs, beaten",
      "1 cup breadcrumbs",
      "1/2 cup grated parmesan",
      "1 1/2 cups tomato passata",
      "1 clove garlic, minced",
      "1 cup grated mozzarella",
      "Basil leaves",
      "Oil for frying"
    ],
    "steps": [
      "Coat the chicken in flour, then egg, then the breadcrumbs mixed with half the parmesan.",
      "Shallow fry for 3 minutes per side until golden and place in a baking dish.",
      "Simmer the passata with the garlic and a pinch of salt for 10 minutes.",
      "Spoon the sauce over the chicken and top with mozzarella and the remaining parmesan.",
      "Bake at 200°C for 12 to 15 minutes until the cheese is bubbling.",
      "Scatter with basil and serve with salad or pasta."
    ]
  },
  {
    "id": "it-minestrone",
    "name": "Minestrone",
    "ingredients": [
      "2 tbsp olive oil",
      "1 onion, diced",
      "2 carrots, diced",
      "2 celery sticks, diced",
      "3 cloves garlic",
      "1 courgette, diced",
      "400 g canned tomatoes",
      "1 L vegetable stock",
      "1 can cannellini beans, drained",
      "1 cup small pasta",
      "2 cups chopped cabbage or kale",
      "Parmesan and basil, to serve"
    ],
    "steps": [
      "Soften the onion, carrots, celery and garlic in the olive oil for 8 minutes.",
      "Add the courgette, tomatoes and stock, and simmer for 15 minutes.",
      "Add the beans, pasta and greens, and cook for 10 minutes until the pasta is tender.",
      "Season well and serve topped with parmesan and basil."
    ]
  },
  {
    "id": "it-tiramisu",
    "name": "Tiramisu",
    "ingredients": [
      "500 g mascarpone",
      "4 eggs, separated",
      "100 g sugar",
      "300 ml strong cold coffee",
      "3 tbsp marsala or coffee liqueur (optional)",
      "24 savoiardi (ladyfinger biscuits)",
      "Cocoa powder, for dusting"
    ],
    "steps": [
      "Whisk the egg yolks and sugar until pale and thick, then fold in the mascarpone.",
      "Whisk the egg whites to stiff peaks and gently fold them in.",
      "Mix the coffee with the liqueur and quickly dip each biscuit, so they are soaked but not falling apart.",
      "Layer half the biscuits in a dish, cover with half the cream, then repeat.",
      "Chill for at least 6 hours, preferably overnight.",
      "Dust with cocoa just before serving."
    ]
  },
  {
    "id": "it-panna-cotta",
    "name": "Panna Cotta",
    "ingredients": [
      "500 ml double cream",
      "250 ml milk",
      "80 g sugar",
      "1 vanilla pod or 1 tsp vanilla",
      "1 1/2 tsp agar-agar powder (about 4 g)",
      "Berry sauce or caramel, to serve"
    ],
    "steps": [
      "Pour the milk into a saucepan and whisk in the agar-agar powder. Leave for 5 minutes.",
      "Bring the milk to a boil, stirring, and simmer gently for 2 minutes so the agar dissolves completely.",
      "Add the cream, sugar and vanilla and heat until just steaming, but not boiling hard.",
      "Strain into 6 moulds or glasses. Agar starts to set as it cools, so work quickly.",
      "Cool for 10 minutes, then chill for at least 2 hours until set. Agar sets firmer than gelatine, so the texture is a little less wobbly.",
      "Turn out or serve in the glasses with berry sauce."
    ]
  },
  {
    "id": "pl-pierogi-ruskie",
    "name": "Pierogi Ruskie",
    "ingredients": [
      "3 cups plain flour",
      "1 cup warm water",
      "1 egg",
      "1 tbsp oil",
      "1/2 tsp salt",
      "500 g potatoes, boiled",
      "250 g farmer's cheese or ricotta",
      "1 onion, finely chopped and fried",
      "Salt and pepper",
      "Butter, fried onion and sour cream (to serve)"
    ],
    "steps": [
      "Mix the flour, water, egg, oil and salt into a smooth dough, knead for 5 minutes, and rest for 30 minutes.",
      "Mash the potatoes and mix with the cheese, fried onion, salt and pepper for the filling.",
      "Roll out the dough thinly and cut out circles with a glass.",
      "Put a spoonful of filling on each circle, fold over and press the edges firmly to seal.",
      "Boil in salted water until they float, then simmer for 3 minutes.",
      "Serve with melted butter, fried onion and sour cream."
    ]
  },
  {
    "id": "pl-barszcz",
    "name": "Barszcz (Beetroot Soup)",
    "ingredients": [
      "500 g beetroot, peeled and grated",
      "1.5 L vegetable or beef stock",
      "1 carrot",
      "1 onion",
      "3 cloves garlic",
      "2 bay leaves",
      "4 allspice berries",
      "2 tbsp lemon juice or vinegar",
      "1 tsp sugar",
      "Sour cream and dill, to serve"
    ],
    "steps": [
      "Simmer the stock with the carrot, onion, bay leaves and allspice for 20 minutes.",
      "Add the beetroot and cook gently for 20 minutes, without boiling hard so the colour stays bright.",
      "Strain the soup and season with garlic, lemon juice, sugar, salt and pepper.",
      "Serve hot with sour cream and dill, or with small dumplings (uszka)."
    ]
  },
  {
    "id": "pl-placki-ziemniaczane",
    "name": "Placki Ziemniaczane (Potato Pancakes)",
    "ingredients": [
      "600 g potatoes, peeled",
      "1 small onion",
      "1 egg",
      "3 tbsp plain flour",
      "1 tsp salt",
      "Pepper",
      "Oil for frying",
      "Sour cream or sugar (to serve)"
    ],
    "steps": [
      "Grate the potatoes and onion, squeeze out the liquid, and pour off the water.",
      "Mix with the egg, flour, salt and pepper.",
      "Fry spoonfuls in hot oil for 3 to 4 minutes per side until crisp and golden.",
      "Drain on paper and serve with sour cream, or sprinkle with sugar."
    ]
  },
  {
    "id": "pl-sernik",
    "name": "Sernik (Polish Cheesecake)",
    "ingredients": [
      "1 kg farmer's cheese or twarog, ground (or ricotta)",
      "6 eggs, separated",
      "200 g sugar",
      "200 g butter, softened",
      "3 tbsp potato starch",
      "1 tsp vanilla",
      "Zest of 1 lemon",
      "100 g raisins (optional)"
    ],
    "steps": [
      "Heat the oven to 170°C and line a 24 cm tin.",
      "Beat the butter and sugar until fluffy, then add the yolks one at a time.",
      "Mix in the cheese, starch, vanilla and lemon zest.",
      "Whisk the egg whites to stiff peaks and gently fold them in, along with the raisins.",
      "Pour into the tin and bake for 60 to 70 minutes until set and golden.",
      "Let it cool in the oven with the door ajar, then chill before serving."
    ]
  },
  {
    "id": "pl-paczki",
    "name": "Paczki (Polish Doughnuts)",
    "ingredients": [
      "500 g plain flour",
      "7 g instant yeast",
      "80 g sugar",
      "250 ml warm milk",
      "4 egg yolks",
      "60 g melted butter",
      "1 tbsp spirit or vinegar",
      "Pinch of salt",
      "Rose jam or plum jam, for filling",
      "Oil for deep frying",
      "Icing sugar, to dust"
    ],
    "steps": [
      "Mix the flour, yeast, sugar and salt, then add the milk, yolks, butter and spirit, and knead for 10 minutes until smooth.",
      "Cover and let it rise for 1 hour until doubled.",
      "Roll out to 2 cm thick and cut out rounds. Let them rise for 30 minutes.",
      "Fry in oil at 170°C for 2 to 3 minutes per side until golden, with a pale band around the middle.",
      "Pipe jam into each doughnut once cooled slightly.",
      "Dust with icing sugar."
    ]
  }
];
const FLAN_AND_KATSU = [
  {
    "id": "es-flan",
    "name": "Flan (Crème Caramel)",
    "ingredients": [
      "3/4 cup sugar, for the caramel",
      "2 tbsp water",
      "4 eggs",
      "1 can (395 g) sweetened condensed milk",
      "1 can (360 ml) evaporated milk, or whole milk",
      "1 tsp vanilla",
      "Pinch of salt"
    ],
    "steps": [
      "Heat the oven to 160°C and boil a kettle of water.",
      "Melt the sugar with the 2 tbsp water in a pan over medium heat, without stirring, until it turns a deep amber caramel.",
      "Pour the caramel quickly into a 20 cm cake tin or ramekins, tilting to coat the base.",
      "Blend the eggs, condensed milk, evaporated milk, vanilla and salt until smooth, and strain it over the caramel.",
      "Place the tin in a deep roasting dish and pour hot water halfway up the sides.",
      "Bake for 50 to 60 minutes until set with a slight wobble in the centre.",
      "Cool, then chill for at least 4 hours.",
      "Run a knife around the edge and flip onto a plate so the caramel sauce pours over."
    ]
  },
  {
    "id": "jp-katsu-chicken-curry",
    "name": "Katsu Chicken Curry",
    "ingredients": [
      "2 chicken breasts, halved and flattened",
      "1/2 cup plain flour",
      "2 eggs, beaten",
      "1 1/2 cups panko breadcrumbs",
      "Oil for frying",
      "1 onion, sliced",
      "2 carrots, cut into chunks",
      "2 potatoes, cut into chunks",
      "1 tbsp oil",
      "600 ml chicken stock",
      "4 blocks Japanese curry roux, or 2 tbsp curry powder and 2 tbsp flour",
      "1 tbsp soy sauce",
      "1 small apple, grated",
      "Cooked rice, to serve"
    ],
    "steps": [
      "Fry the onion in the oil until soft, then add the carrots and potatoes.",
      "Pour in the stock and simmer for 15 minutes until the vegetables are tender.",
      "Turn the heat low and stir in the curry roux (or curry powder and flour), soy sauce and apple until thick and smooth.",
      "Coat the chicken in flour, then egg, then panko.",
      "Fry in hot oil for 3 to 4 minutes per side until golden and cooked through, then drain.",
      "Slice the chicken katsu.",
      "Serve over rice with the curry sauce poured alongside."
    ]
  }
];
const LUPIS_AND_SPREAD = [
  {
    "id": "id-lupis",
    "name": "Lupis (Pandan Sticky Rice Cake)",
    "ingredients": [
      "250 g glutinous rice flour",
      "1/4 tsp salt",
      "10 pandan leaves, or 1 tsp pandan paste",
      "About 250 ml water, for the dough",
      "Banana leaves, for wrapping (or baking paper and foil)",
      "150 g young coconut, freshly grated",
      "Pinch of salt, for the coconut",
      "150 g palm sugar (gula merah), chopped",
      "100 ml water, for the syrup",
      "1 pandan leaf, knotted"
    ],
    "steps": [
      "Blend the pandan leaves with about 250 ml water and strain through a sieve to get a bright green liquid (or mix in the pandan paste).",
      "Mix the glutinous rice flour and salt, then add the green liquid gradually, kneading into a soft dough that does not stick to your hands.",
      "Shape the dough into logs about 3 cm thick and 12 cm long.",
      "Soften the banana leaves by passing them over a flame or dipping them in hot water, then wrap each log tightly and tie the ends with string.",
      "Boil in plenty of water for 45 minutes (or steam for 40 minutes), then cool completely.",
      "Steam the grated coconut with a pinch of salt for 10 minutes and let it cool.",
      "Simmer the palm sugar, 100 ml water and the pandan leaf until the sugar dissolves and the syrup thickens slightly, then strain.",
      "Unwrap the lupis, slice into rounds, roll them in the grated coconut, and pour the palm sugar syrup over."
    ]
  },
  {
    "id": "it-hazelnut-chocolate-spread",
    "name": "Hazelnut Chocolate Spread",
    "ingredients": [
      "300 g hazelnuts",
      "150 g milk chocolate, melted",
      "3 tbsp unsweetened cocoa powder",
      "80 g icing sugar",
      "3 tbsp neutral oil (or more, if too thick)",
      "1/2 tsp vanilla extract",
      "Pinch of salt"
    ],
    "steps": [
      "Roast the hazelnuts on a tray at 180°C for 10 to 12 minutes until fragrant and the skins start to crack.",
      "Wrap the warm nuts in a clean towel and rub to remove most of the skins.",
      "Blend the nuts in a strong food processor for 10 to 15 minutes, scraping down the sides, until they turn into a smooth runny nut butter.",
      "Add the cocoa, icing sugar, vanilla and salt, and blend again.",
      "Pour in the melted chocolate and the oil, and blend until glossy and completely smooth.",
      "Spoon into a clean jar. Keep it in a cool place for up to 2 weeks, or in the fridge for up to a month. Stir before using."
    ]
  }
];
const CHEESECAKES = [
  {
    "id": "us-peanut-butter-cheesecake",
    "name": "Peanut Butter Cheesecake",
    "ingredients": [
      "200 g chocolate sandwich biscuits (or digestive biscuits)",
      "80 g butter, melted",
      "500 g full-fat cream cheese, at room temperature",
      "200 g smooth peanut butter",
      "120 g icing sugar",
      "1 tsp vanilla extract",
      "300 ml double cream, whipped to soft peaks",
      "Chopped roasted peanuts and melted chocolate, to decorate"
    ],
    "steps": [
      "Crush the biscuits to fine crumbs, mix with the melted butter and press firmly into the base of a lined 20 cm springform tin. Chill for 30 minutes.",
      "Beat the cream cheese, peanut butter, icing sugar and vanilla until completely smooth.",
      "Gently fold in the whipped cream until no streaks remain.",
      "Spread the filling over the base and smooth the top.",
      "Chill for at least 6 hours, or overnight, until set.",
      "Loosen the tin, remove the cheesecake and top with chopped peanuts and a drizzle of melted chocolate. Slice with a hot knife."
    ]
  },
  {
    "id": "dessert-banana-sour-cream-cheese-cake",
    "name": "Banana Sour Cream Cheesecake",
    "ingredients": [
      "3 very ripe bananas, mashed",
      "200 g plain flour",
      "1 1/2 tsp baking powder",
      "1/2 tsp bicarbonate of soda",
      "1/4 tsp salt",
      "150 g butter, softened",
      "150 g sugar",
      "3 eggs",
      "120 g sour cream",
      "1 tsp vanilla extract",
      "250 g cream cheese, softened, for the frosting",
      "150 ml sour cream, for the frosting",
      "60 g icing sugar",
      "100 g cheddar or processed cheese, finely grated, for the top",
      "Chocolate cereal balls, to decorate"
    ],
    "steps": [
      "Heat the oven to 170°C. Grease and line a rectangular cake tin.",
      "Mix the flour, baking powder, bicarbonate of soda and salt.",
      "Beat the butter and sugar until pale and fluffy, then beat in the eggs one at a time.",
      "Stir in the mashed bananas, the sour cream and the vanilla, then fold in the dry ingredients until just combined.",
      "Pour into the tin and bake for 35 to 40 minutes, until a skewer comes out clean. Cool completely.",
      "Beat the cream cheese, sour cream and icing sugar into a smooth, thick frosting.",
      "Cover the top and sides of the cake with the frosting.",
      "Cover the top thickly with the grated cheese and decorate the edges with chocolate cereal balls. Chill for at least 1 hour before slicing."
    ]
  },
  {
    "id": "es-san-sebastian-cheesecake",
    "name": "San Sebastián Cheesecake (Basque Burnt Cheesecake)",
    "ingredients": [
      "800 g full-fat cream cheese, at room temperature",
      "200 g caster sugar",
      "5 eggs",
      "400 ml double cream",
      "1 tbsp plain flour",
      "1 tsp vanilla extract",
      "Pinch of salt"
    ],
    "steps": [
      "Heat the oven to 220°C. Line a 20 cm springform tin with two overlapping sheets of baking paper, letting it stand well above the rim; creases are fine.",
      "Beat the cream cheese and sugar until completely smooth.",
      "Beat in the eggs one at a time, then the cream, vanilla and salt.",
      "Sift in the flour and mix until just combined. The batter will be very runny.",
      "Pour into the tin and bake for 40 to 45 minutes, until deeply browned on top and still very wobbly in the middle.",
      "Cool in the tin, then chill for at least 4 hours or overnight. The centre will firm up as it chills.",
      "Serve slightly chilled or at room temperature."
    ]
  }
];
const ASIAN_FOOD = [
  {
    "id": "th-pad-thai",
    "name": "Pad Thai",
    "ingredients": [
      "200 g flat rice noodles",
      "2 tbsp tamarind paste",
      "2 tbsp fish sauce",
      "2 tbsp palm sugar (or brown sugar)",
      "2 tbsp vegetable oil",
      "200 g prawns or chicken, sliced",
      "2 eggs",
      "2 garlic cloves, minced",
      "100 g bean sprouts",
      "3 spring onions, cut into pieces",
      "3 tbsp roasted peanuts, crushed",
      "Lime wedges, to serve"
    ],
    "steps": [
      "Soak the noodles in warm water for 20 to 30 minutes until flexible but still firm, then drain.",
      "Mix the tamarind paste, fish sauce and sugar to make the sauce.",
      "Heat the oil in a wok over high heat and fry the garlic and prawns or chicken until nearly cooked.",
      "Push everything aside, scramble the eggs in the gap, then stir them in.",
      "Add the noodles and sauce and toss for 2 to 3 minutes until the noodles are tender and have absorbed the sauce.",
      "Stir in the bean sprouts and spring onions, then serve topped with peanuts and a lime wedge."
    ]
  },
  {
    "id": "th-green-curry",
    "name": "Thai Green Curry",
    "ingredients": [
      "2 tbsp vegetable oil",
      "3 tbsp green curry paste",
      "400 ml coconut milk",
      "400 g chicken thigh, sliced",
      "1 tbsp fish sauce",
      "1 tbsp palm sugar (or brown sugar)",
      "1 small aubergine, cut into chunks",
      "100 g green beans",
      "A handful of Thai basil leaves",
      "Jasmine rice, to serve"
    ],
    "steps": [
      "Heat the oil in a pan and fry the curry paste for 1 minute until fragrant.",
      "Add half the coconut milk and cook until the oil starts to separate.",
      "Add the chicken and cook for 5 minutes, stirring.",
      "Pour in the rest of the coconut milk with the fish sauce and sugar and bring to a gentle simmer.",
      "Add the aubergine and green beans and simmer for 10 to 12 minutes until tender.",
      "Stir in the basil, taste and adjust the seasoning, then serve with rice."
    ]
  },
  {
    "id": "th-tom-yum",
    "name": "Tom Yum Soup",
    "ingredients": [
      "1 litre chicken or prawn stock",
      "2 stalks lemongrass, bruised and cut up",
      "4 kaffir lime leaves",
      "3 slices galangal (or ginger)",
      "200 g mushrooms, halved",
      "250 g prawns, peeled",
      "2 tbsp fish sauce",
      "3 tbsp lime juice",
      "1 to 2 red chillies, sliced",
      "Fresh coriander, to serve"
    ],
    "steps": [
      "Bring the stock to a simmer with the lemongrass, lime leaves and galangal for 10 minutes.",
      "Add the mushrooms and cook for 3 minutes.",
      "Add the prawns and cook for 2 to 3 minutes until pink.",
      "Turn off the heat and stir in the fish sauce, lime juice and chillies.",
      "Taste: it should be sour, salty and hot. Adjust to your liking.",
      "Serve in bowls topped with coriander. The lemongrass and leaves are for flavour and are not eaten."
    ]
  },
  {
    "id": "jp-chicken-teriyaki",
    "name": "Chicken Teriyaki",
    "ingredients": [
      "4 chicken thighs, skin on",
      "3 tbsp soy sauce",
      "3 tbsp mirin",
      "2 tbsp sake (or water)",
      "1 tbsp sugar",
      "1 tsp grated ginger",
      "1 tbsp vegetable oil",
      "Sesame seeds and sliced spring onion, to serve",
      "Steamed rice, to serve"
    ],
    "steps": [
      "Mix the soy sauce, mirin, sake, sugar and ginger to make the teriyaki sauce.",
      "Heat the oil in a frying pan and cook the chicken skin-side down for 6 to 7 minutes until golden, then turn over and cook for 5 minutes.",
      "Pour away excess fat from the pan.",
      "Add the sauce and let it bubble, turning the chicken, for 3 to 4 minutes until thick and glossy.",
      "Rest the chicken for a few minutes, slice, and spoon the sauce over.",
      "Serve on rice, topped with sesame seeds and spring onion."
    ]
  },
  {
    "id": "jp-miso-soup",
    "name": "Miso Soup",
    "ingredients": [
      "600 ml dashi stock (or water with 1 tsp dashi powder)",
      "3 tbsp miso paste",
      "150 g silken tofu, cubed",
      "1 tbsp dried wakame seaweed",
      "2 spring onions, sliced"
    ],
    "steps": [
      "Soak the wakame in cold water for 5 minutes, then drain.",
      "Heat the dashi until steaming, but do not let it boil hard.",
      "Add the tofu and wakame and warm through for 2 minutes.",
      "Put the miso in a ladle, dip it into the soup and whisk until dissolved, then stir it in.",
      "Turn off the heat straight away, because boiling spoils the flavour of the miso.",
      "Serve in bowls topped with spring onion."
    ]
  },
  {
    "id": "kr-bibimbap",
    "name": "Bibimbap",
    "ingredients": [
      "300 g cooked short-grain rice",
      "200 g beef mince (or sliced beef)",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tsp sugar",
      "1 carrot, cut into matchsticks",
      "150 g spinach",
      "100 g bean sprouts",
      "1 courgette, cut into matchsticks",
      "2 eggs",
      "2 tbsp gochujang",
      "Sesame seeds, to serve"
    ],
    "steps": [
      "Cook the beef with half the soy sauce, the sugar and half the sesame oil until browned, then set aside.",
      "Separately stir-fry the carrot and courgette for 2 minutes each, with a pinch of salt.",
      "Blanch the spinach and bean sprouts for 1 minute, drain, squeeze dry and season with the rest of the soy sauce and sesame oil.",
      "Fry the eggs sunny-side up.",
      "Divide the warm rice between two bowls and arrange the vegetables and beef in sections on top.",
      "Add an egg, a spoonful of gochujang and sesame seeds, then mix everything together before eating."
    ]
  },
  {
    "id": "cn-kung-pao-chicken",
    "name": "Kung Pao Chicken",
    "ingredients": [
      "500 g chicken breast or thigh, diced",
      "1 tbsp soy sauce",
      "1 tsp cornflour",
      "2 tbsp vegetable oil",
      "6 dried red chillies",
      "1 tsp Sichuan peppercorns",
      "3 garlic cloves, sliced",
      "1 tbsp grated ginger",
      "1 red pepper, diced",
      "3 tbsp roasted peanuts",
      "SAUCE: 2 tbsp soy sauce, 1 tbsp black vinegar, 1 tbsp sugar, 1 tsp cornflour, 2 tbsp water"
    ],
    "steps": [
      "Toss the chicken with the soy sauce and cornflour and leave for 15 minutes.",
      "Mix all the sauce ingredients in a small bowl.",
      "Heat the oil in a wok over high heat and stir-fry the chicken until golden and cooked, then remove.",
      "In the same wok, fry the chillies and Sichuan peppercorns for 30 seconds until fragrant.",
      "Add the garlic, ginger and red pepper and stir-fry for 1 minute.",
      "Return the chicken, pour in the sauce and toss until glossy, then stir in the peanuts and serve with rice."
    ]
  },
  {
    "id": "ph-chicken-adobo",
    "name": "Chicken Adobo",
    "ingredients": [
      "1 kg chicken thighs and drumsticks",
      "100 ml soy sauce",
      "100 ml white or cane vinegar",
      "1 head garlic, cloves crushed",
      "3 bay leaves",
      "1 tsp black peppercorns",
      "1 tbsp brown sugar",
      "150 ml water",
      "1 tbsp vegetable oil",
      "Steamed rice, to serve"
    ],
    "steps": [
      "Combine the chicken, soy sauce, vinegar, garlic, bay leaves and peppercorns and marinate for at least 30 minutes.",
      "Lift the chicken from the marinade and brown it in the oil in a heavy pan, then pour in the marinade and the water.",
      "Bring to a simmer without stirring for the first few minutes, so the vinegar mellows.",
      "Cover and cook gently for 30 to 35 minutes until the chicken is tender.",
      "Stir in the sugar, uncover and simmer for 10 minutes until the sauce reduces and thickens.",
      "Serve over rice with plenty of sauce."
    ]
  },
  {
    "id": "in-chicken-biryani",
    "name": "Chicken Biryani",
    "ingredients": [
      "500 g chicken, cut into pieces",
      "200 g plain yoghurt",
      "2 tbsp biryani masala (or garam masala)",
      "1 tsp turmeric",
      "2 tbsp ginger-garlic paste",
      "2 onions, thinly sliced",
      "3 tbsp oil or ghee",
      "300 g basmati rice, rinsed",
      "4 cloves, 4 cardamom pods, 1 cinnamon stick",
      "Fresh mint and coriander",
      "A pinch of saffron soaked in 3 tbsp warm milk"
    ],
    "steps": [
      "Marinate the chicken with the yoghurt, masala, turmeric, ginger-garlic paste and 1 tsp salt for at least 1 hour.",
      "Fry the sliced onions in the oil until deep golden, then set half aside for the top.",
      "Add the chicken with its marinade to the pan and cook for 15 minutes until almost done.",
      "Boil the rice in salted water with the whole spices until 70% cooked, about 6 minutes, then drain.",
      "Layer the rice over the chicken, scatter with the reserved onions, herbs and saffron milk.",
      "Cover tightly and cook on the lowest heat for 20 minutes, rest for 10 minutes, then gently fluff and serve."
    ]
  }
];
const KIMBAP = [
  {
    "id": "kr-kimbap",
    "name": "Kimbap (Korean Rice Rolls)",
    "ingredients": [
      "3 cups cooked short-grain rice, warm",
      "1 tbsp sesame oil, plus extra for brushing",
      "1 tsp salt",
      "1 tsp toasted sesame seeds",
      "4 sheets nori (seaweed)",
      "200 g beef (bulgogi-style, sliced thin), or imitation crab",
      "2 tsp soy sauce, 1 tsp sugar and 1 garlic clove, for the beef",
      "1 carrot, cut into matchsticks",
      "1 cucumber, cut into long strips",
      "100 g spinach, blanched and squeezed dry",
      "3 eggs, beaten and cooked as a thin omelette, cut into strips",
      "4 strips pickled yellow radish (danmuji)"
    ],
    "steps": [
      "Mix the warm rice with the sesame oil, salt and sesame seeds, and let it cool slightly.",
      "Cook the sliced beef with the soy sauce, sugar and garlic until browned and dry. Leave to cool.",
      "Stir-fry the carrot for 2 minutes with a pinch of salt. Season the spinach with a little sesame oil and salt.",
      "Lay a nori sheet shiny-side down on a bamboo mat and spread a thin, even layer of rice over it, leaving 2 cm bare at the far edge.",
      "Arrange a strip of each filling across the rice near the near edge.",
      "Roll up tightly using the mat, pressing firmly, and seal the edge with a few grains of rice.",
      "Brush the roll with sesame oil, sprinkle with sesame seeds and slice into rounds with a sharp, damp knife. Serve with extra pickled radish."
    ]
  }
];
const TAIYAKI = [
  {
    "id": "jp-taiyaki",
    "name": "Taiyaki (Japanese Fish-Shaped Cakes)",
    "ingredients": [
      "200 g plain flour",
      "1 1/2 tsp baking powder",
      "3 tbsp sugar",
      "1 egg",
      "250 ml milk",
      "1 tbsp melted butter or oil, plus extra for the pan",
      "Pinch of salt",
      "200 g sweet red bean paste (anko), or custard or chocolate spread, for the filling"
    ],
    "steps": [
      "Whisk the flour, baking powder, sugar and salt together in a bowl.",
      "Beat the egg with the milk and melted butter, then pour into the dry ingredients and whisk until just smooth. Rest the batter for 15 minutes.",
      "Heat a taiyaki pan over medium heat and brush both sides of the moulds with oil.",
      "Fill each fish mould about two-thirds with batter.",
      "Add a spoonful of red bean paste in the middle of each, then cover with a little more batter.",
      "Close the pan and cook for 3 minutes, flip, and cook for 3 more minutes until golden and crisp on the outside.",
      "Trim any batter that has leaked out, and serve warm. If you have no taiyaki pan, a waffle iron or small round pancakes with the filling folded inside also work."
    ]
  }
];
const SWEET_TREATS = [
  {
    "id": "es-churros",
    "name": "Churros with Chocolate Sauce",
    "ingredients": [
      "250 ml water",
      "2 tbsp sugar",
      "1/2 tsp salt",
      "2 tbsp butter or vegetable oil",
      "150 g plain flour",
      "1 egg",
      "Vegetable oil, for deep-frying",
      "For the coating: 100 g sugar mixed with 1 tsp ground cinnamon",
      "For the sauce: 100 g dark chocolate, chopped, and 150 ml cream or milk"
    ],
    "steps": [
      "Bring the water, sugar, salt and butter to the boil in a saucepan.",
      "Take the pan off the heat, add the flour all at once and stir hard until you have a smooth dough that pulls away from the sides.",
      "Leave the dough to cool for 5 minutes, then beat in the egg until smooth and glossy.",
      "Spoon the dough into a piping bag fitted with a large star nozzle.",
      "Heat about 5 cm of oil in a deep pan to 180°C. Pipe 10 cm lengths straight into the oil, snipping them off with scissors.",
      "Fry a few at a time for 2 to 3 minutes, turning, until deep golden. Drain on kitchen paper.",
      "Roll the warm churros in the cinnamon sugar.",
      "For the sauce, heat the cream until steaming, pour it over the chocolate, wait 1 minute, then stir until smooth. Serve the churros warm with the sauce for dipping."
    ]
  },
  {
    "id": "us-cookies-and-cream-ice-cream",
    "name": "Cookies 'n' Cream Ice Cream (No-Churn)",
    "ingredients": [
      "300 ml cold double (heavy) cream",
      "200 g sweetened condensed milk (about half a 397 g tin)",
      "1 tsp vanilla extract",
      "Pinch of salt",
      "12 chocolate sandwich cookies (about 150 g), roughly chopped"
    ],
    "steps": [
      "Whip the cold cream to soft peaks in a large bowl.",
      "In another bowl, stir the condensed milk, vanilla and salt together.",
      "Fold a spoonful of the cream into the condensed milk to loosen it, then gently fold in the rest of the cream.",
      "Fold in most of the chopped cookies, keeping a handful back.",
      "Spread the mixture in a loaf tin or freezer box and scatter the remaining cookies on top.",
      "Cover and freeze for at least 6 hours, or overnight, until firm.",
      "Let it soften for 5 minutes at room temperature before scooping."
    ]
  },
  {
    "id": "ca-nanaimo-bars",
    "name": "Nanaimo Bars",
    "ingredients": [
      "Bottom layer: 115 g butter",
      "Bottom layer: 50 g sugar",
      "Bottom layer: 5 tbsp cocoa powder",
      "Bottom layer: 1 egg, beaten",
      "Bottom layer: 200 g graham cracker or digestive biscuit crumbs",
      "Bottom layer: 85 g desiccated coconut",
      "Bottom layer: 60 g walnuts or almonds, finely chopped",
      "Middle layer: 115 g butter, softened",
      "Middle layer: 3 tbsp milk",
      "Middle layer: 2 tbsp custard powder",
      "Middle layer: 250 g icing sugar",
      "Top layer: 115 g semi-sweet or dark chocolate",
      "Top layer: 2 tbsp butter"
    ],
    "steps": [
      "Line a 20 cm square tin with baking paper.",
      "For the bottom layer, melt the butter, sugar and cocoa in a heatproof bowl set over a pan of simmering water.",
      "Whisk in the beaten egg and keep stirring for 1 to 2 minutes until the mixture thickens.",
      "Take it off the heat and stir in the biscuit crumbs, coconut and nuts. Press firmly into the tin and chill for 15 minutes.",
      "For the middle layer, beat the soft butter, milk, custard powder and icing sugar until light and fluffy. Spread evenly over the base and chill for 30 minutes.",
      "For the top layer, melt the chocolate and butter together, let it cool for a few minutes, then spread it over the custard layer.",
      "Chill until the chocolate is set, about 1 hour.",
      "Cut into squares with a knife dipped in hot water and wiped dry. Keep in the fridge."
    ]
  },
  {
    "id": "fr-macarons",
    "name": "French Macarons",
    "ingredients": [
      "100 g ground almonds (almond flour)",
      "100 g icing sugar",
      "75 g egg whites (about 2 large eggs), at room temperature",
      "75 g caster sugar",
      "A few drops of gel food colouring (optional)",
      "For the filling: 75 g butter, softened",
      "For the filling: 150 g icing sugar",
      "For the filling: 1 tbsp milk",
      "For the filling: 1/2 tsp vanilla extract"
    ],
    "steps": [
      "Line two baking trays with baking paper. Sift the ground almonds and icing sugar together and throw away any large bits left in the sieve.",
      "Whisk the egg whites until foamy, then add the caster sugar a spoonful at a time and whisk to stiff, glossy peaks. Whisk in the food colouring, if using.",
      "Fold the almond mixture into the meringue in two batches. Keep folding until the batter flows slowly off the spatula like lava, and a ribbon of it sinks back into the bowl in about 20 seconds. Don't overmix.",
      "Spoon into a piping bag with a 1 cm round nozzle and pipe 3.5 cm circles, spaced apart, onto the trays.",
      "Bang the trays firmly on the worktop a few times to knock out air bubbles, and pop any left with a toothpick.",
      "Leave the shells to rest for 30 to 60 minutes, until a skin forms and they no longer feel sticky when touched.",
      "Heat the oven to 150°C (140°C fan). Bake one tray at a time for 14 to 16 minutes, until the shells have frilly 'feet' and don't wobble when touched.",
      "Let the shells cool completely on the tray before peeling them off.",
      "Beat the butter, icing sugar, milk and vanilla until smooth. Pipe or spread onto half the shells and sandwich with the rest.",
      "They taste best after a night in the fridge in a closed box. Bring them to room temperature before eating."
    ]
  },
  {
    "id": "arab-maamoul",
    "name": "Maamoul (Date-Filled Semolina Cookies)",
    "ingredients": [
      "300 g fine semolina",
      "50 g plain flour",
      "150 g ghee or butter, melted",
      "2 tbsp sugar",
      "1/2 tsp mahlab (optional)",
      "1/2 tsp baking powder",
      "2 tbsp orange blossom water",
      "2 tbsp rose water",
      "3 to 4 tbsp milk",
      "For the filling: 250 g date paste",
      "For the filling: 1 tbsp butter, softened",
      "For the filling: 1/2 tsp ground cinnamon",
      "Icing sugar, for dusting"
    ],
    "steps": [
      "Mix the semolina, flour, sugar and mahlab in a bowl. Pour in the melted ghee and rub it in with your fingers until the mixture feels like damp sand.",
      "Cover and leave to rest for at least 2 hours, or overnight, so the semolina softens.",
      "Mix in the baking powder, orange blossom water and rose water, then add milk a spoonful at a time until the dough holds together. Rest for 30 minutes.",
      "Knead the date paste with the butter and cinnamon, then roll it into about 20 small balls.",
      "Take a walnut-sized piece of dough, flatten it in your palm, put a date ball in the middle and close the dough around it. Roll it smooth.",
      "Press into a maamoul mould and tap it out onto a lined baking tray, or flatten slightly and make a pattern on top with a fork.",
      "Bake at 180°C for 15 to 20 minutes, until the bottoms are golden but the tops are still pale.",
      "Let them cool completely on the tray, as they are fragile when warm, then dust with icing sugar."
    ]
  },
  {
    "id": "latam-dulce-de-leche",
    "name": "Dulce de Leche",
    "ingredients": [
      "1 litre whole milk",
      "300 g sugar",
      "1/2 tsp bicarbonate of soda (baking soda)",
      "1 tsp vanilla extract",
      "Pinch of salt"
    ],
    "steps": [
      "Put the milk, sugar and salt in a wide, heavy pan and stir over medium heat until the sugar dissolves.",
      "Stir in the bicarbonate of soda. It will foam up, so use a big enough pan.",
      "Bring to a gentle simmer and cook uncovered for 1 1/2 to 2 hours, stirring often and scraping the bottom. It will slowly turn golden, then caramel brown.",
      "For the last 20 minutes, stir all the time, as it thickens and can catch on the bottom.",
      "It's ready when it is caramel brown and thickly coats the back of a spoon. It will thicken more as it cools.",
      "Stir in the vanilla, pour into a clean jar and let it cool.",
      "Keep it in the fridge for up to 2 weeks. Spread it on toast, use it in cakes, or eat it with a spoon. Don't heat an unopened tin of condensed milk to make this, as it can burst."
    ]
  }
];
const DRINKS_AND_BREAKFAST = [
  {
    "id": "id-bubur-ayam",
    "name": "Bubur Ayam",
    "ingredients": [
      "1 cup (200 g) jasmine rice, rinsed",
      "8 cups (2 litres) chicken stock or water",
      "500 g chicken breasts or boneless thighs",
      "2 cm fresh ginger, sliced",
      "2 bay leaves (salam leaves if you have them)",
      "1 stalk lemongrass, bruised",
      "1 tsp salt",
      "1/2 tsp ground white pepper",
      "4 boiled eggs, halved (optional)",
      "2 spring onions, thinly sliced",
      "A small handful of celery leaves, chopped",
      "4 tbsp fried shallots",
      "Sweet soy sauce (kecap manis) and soy sauce, to drizzle",
      "Crackers (kerupuk) and sambal, to serve"
    ],
    "steps": [
      "Put the chicken, ginger, bay leaves, lemongrass and stock in a large pot. Bring to a boil, then simmer gently for 20 minutes until the chicken is cooked through.",
      "Lift out the chicken and let it cool a little, then shred it with two forks. Keep the stock in the pot.",
      "Add the rice to the stock and bring it back to a boil. Turn the heat to low and simmer for 30 to 40 minutes, stirring often so it doesn't stick, until the rice breaks down into a thick, soft porridge. Add a splash of hot water if it gets too thick.",
      "Take out the ginger, bay leaves and lemongrass. Stir in the salt and white pepper, and taste.",
      "Ladle into bowls and top with the shredded chicken, boiled egg, spring onions, celery leaves and fried shallots. Drizzle with sweet soy sauce and a little soy sauce.",
      "Serve hot, with crackers and sambal on the side."
    ]
  },
  {
    "id": "in-mango-lassi",
    "name": "Mango Lassi",
    "ingredients": [
      "1 cup (250 g) ripe mango, chopped, or tinned mango pulp",
      "1 cup (250 g) plain yoghurt",
      "1/2 cup (120 ml) cold milk",
      "1 to 2 tbsp sugar or honey",
      "1/4 tsp ground cardamom",
      "A handful of ice cubes",
      "Chopped pistachios, to serve (optional)"
    ],
    "steps": [
      "Put the mango, yoghurt, milk, sugar, cardamom and ice in a blender.",
      "Blend for about 1 minute until smooth and frothy.",
      "Taste. Add a little more sugar if the mango isn't very sweet, or a splash of milk if it's too thick.",
      "Pour into 2 glasses, sprinkle with a pinch of cardamom and the pistachios, and serve cold."
    ]
  },
  {
    "id": "arab-jallab",
    "name": "Jallab",
    "ingredients": [
      "4 tbsp jallab syrup, or 2 tbsp date syrup and 2 tbsp grape molasses",
      "1 tsp rose water",
      "2 cups (500 ml) cold water",
      "Crushed ice",
      "2 tbsp pine nuts",
      "2 tbsp golden raisins"
    ],
    "steps": [
      "Cover the raisins with warm water for a few minutes so they plump up, then drain.",
      "Toast the pine nuts in a dry pan for 2 to 3 minutes, shaking the pan, until golden.",
      "Stir the syrup, rose water and cold water together until mixed. Taste, and add more syrup if you like it sweeter.",
      "Fill 2 glasses with crushed ice and pour the jallab over.",
      "Top with the raisins and pine nuts, and serve with a spoon."
    ]
  },
  {
    "id": "arab-karak-chai",
    "name": "Karak Chai",
    "ingredients": [
      "1 cup (250 ml) water",
      "2 tbsp loose black tea, or 3 strong black tea bags",
      "4 green cardamom pods, lightly crushed",
      "A small pinch of saffron threads",
      "2 thin slices of fresh ginger (optional)",
      "3 tbsp sugar, or to taste",
      "1 cup (250 ml) evaporated milk, or full-fat milk"
    ],
    "steps": [
      "Bring the water to a boil with the cardamom, saffron and ginger, and boil for 2 minutes.",
      "Add the tea and sugar and boil for 2 to 3 minutes, until the tea is very dark.",
      "Pour in the evaporated milk and bring it back to a boil. When it rises up the pan, lower the heat until it settles, then let it rise again. Do this 2 or 3 times to make it creamy.",
      "Simmer for 2 more minutes, then strain into cups and serve hot."
    ]
  },
  {
    "id": "id-wedang-jahe",
    "name": "Wedang Jahe",
    "ingredients": [
      "60 g fresh ginger (about a thumb and a half), unpeeled",
      "3 cups (750 ml) water",
      "60 g palm sugar (gula merah), chopped, or brown sugar",
      "1 stalk lemongrass, bruised and tied in a knot",
      "2 pandan leaves, tied in a knot (optional)",
      "1 cinnamon stick (optional)",
      "A pinch of salt"
    ],
    "steps": [
      "Wash the ginger. Roast it in a dry pan or over a flame until the skin is charred in spots, then smash it with a pestle or the flat side of a knife. This makes the drink stronger.",
      "Put the ginger, water, lemongrass, pandan and cinnamon in a pot. Bring to a boil, then simmer for 10 minutes.",
      "Add the palm sugar and salt and stir until the sugar dissolves. Simmer for 2 more minutes, then taste.",
      "Strain into cups and drink it warm."
    ]
  },
  {
    "id": "arab-lemon-mint-slush",
    "name": "Lemon Mint Slush",
    "ingredients": [
      "2 lemons, juiced (about 1/2 cup / 120 ml)",
      "A large handful of fresh mint leaves (about 20 g)",
      "4 tbsp sugar or honey, or to taste",
      "1 cup (250 ml) cold water",
      "2 cups ice cubes",
      "Lemon slices and mint sprigs, to serve"
    ],
    "steps": [
      "Put the lemon juice, mint, sugar and water in a blender and blend until the mint is very fine and the drink turns bright green.",
      "Add the ice and blend again until thick and slushy.",
      "Taste, and add more sugar or lemon if you like.",
      "Pour into 2 glasses, add a lemon slice and a mint sprig, and drink straight away before it separates."
    ]
  },
  {
    "id": "es-hot-chocolate",
    "name": "Spanish Hot Chocolate",
    "ingredients": [
      "2 cups (500 ml) whole milk",
      "100 g dark chocolate (50 to 70%), chopped",
      "2 tbsp sugar",
      "1 tbsp cornstarch (cornflour)",
      "A pinch of salt",
      "A pinch of cinnamon (optional)"
    ],
    "steps": [
      "Whisk the cornstarch into 1/2 cup of the cold milk until there are no lumps.",
      "Heat the rest of the milk in a saucepan over medium heat until steaming, but not boiling.",
      "Add the chocolate, sugar, salt and cinnamon, and whisk until the chocolate melts.",
      "Whisk in the cornstarch milk. Keep whisking over low to medium heat for 3 to 5 minutes, until it is thick enough to coat a spoon.",
      "Pour into cups and serve straight away, with churros for dipping. It thickens more as it cools."
    ]
  }
];
const NEW_RECIPES = [
  {
    id: "dessert-chocolate-profiteroles",
    name: "Chocolate Profiteroles",
    ingredients: [
      "1/2 cup water", "1/2 cup milk", "85 g unsalted butter", "1 tsp sugar", "1/4 tsp salt",
      "1 cup plain flour", "4 large eggs", "1 cup whipped cream", "150 g dark chocolate", "1/2 cup heavy cream"
    ],
    steps: [
      "Heat the water, milk, butter, sugar and salt in a saucepan until the butter melts and the mixture comes to a boil.",
      "Remove from the heat. Add the flour all at once and stir until a smooth dough forms.",
      "Return to low heat and stir for 1 to 2 minutes to dry the dough slightly. Cool for 5 minutes.",
      "Beat in the eggs one at a time until the dough is glossy and thick enough to pipe or spoon.",
      "Spoon small mounds onto a lined baking tray, leaving space between them. Bake at 200°C for 10 minutes, then 180°C for 15 to 20 minutes until puffed and golden. Cool completely.",
      "Whip the cream until soft peaks form. Split each profiterole and fill with cream.",
      "Warm the heavy cream until steaming, pour over the chopped chocolate, wait 2 minutes and stir smooth. Drizzle over the filled profiteroles."
    ]
  },
  {
    id: "dessert-banana-rice-pudding",
    name: "Banana Rice Pudding",
    ingredients: [
      "1/2 cup short-grain rice", "2 cups milk", "1/2 cup water", "2 tbsp sugar or honey", "1/4 tsp ground cinnamon",
      "1 ripe banana, mashed", "1/2 tsp vanilla extract", "Extra banana slices and cinnamon (to serve)"
    ],
    steps: [
      "Rinse the rice under cool water until the water runs mostly clear.",
      "Put the rice, milk and water in a saucepan. Bring to a gentle simmer, stirring often.",
      "Cook over low heat for 25 to 30 minutes, stirring regularly, until the rice is tender and creamy. Add a splash of milk if it becomes too thick.",
      "Stir in the sugar, cinnamon, mashed banana and vanilla. Cook for 2 more minutes.",
      "Serve warm, or cool and refrigerate for a chilled pudding. Top with banana slices and a little cinnamon."
    ]
  },  {
    id: "drink-horchata",
    name: "Horchata",
    ingredients: [
      "1 cup long-grain white rice", "4 cups water, divided", "1 cinnamon stick", "1 cup milk", "1/3 cup sugar (or to taste)",
      "1 tsp vanilla extract", "Ice (to serve)", "Ground cinnamon (optional)"
    ],
    steps: [
      "Rinse the rice. Add it to a bowl with 2 cups of water and the cinnamon stick.",
      "Cover and soak for at least 4 hours, or overnight in the refrigerator.",
      "Remove the cinnamon stick. Blend the rice and soaking water until the rice is very finely broken down.",
      "Strain through a fine sieve or clean cloth into a jug, pressing gently to extract the liquid. Discard the rice solids.",
      "Stir in the remaining 2 cups water, milk, sugar and vanilla until the sugar dissolves.",
      "Chill well. Stir before serving over ice, with a little ground cinnamon if desired."
    ]
  },
  {
    id: "snack-corn-dogs",
    name: "Corn Dogs",
    ingredients: [
      "8 beef or chicken hot dogs", "8 wooden skewers", "3/4 cup plain flour", "3/4 cup fine cornmeal", "2 tbsp sugar",
      "2 tsp baking powder", "1/2 tsp salt", "1 egg", "3/4 cup milk", "Oil for frying", "Mustard or ketchup (to serve)"
    ],
    steps: [
      "Pat the hot dogs dry. Insert a skewer into each one and set aside.",
      "Whisk the flour, cornmeal, sugar, baking powder and salt in a tall jug or bowl.",
      "Beat the egg with the milk, then stir into the dry ingredients until a thick batter forms. Let it rest for 5 minutes.",
      "Heat oil in a deep, heavy pot to 175°C. Keep the pot stable and do not fill it more than halfway.",
      "Dip each hot dog into the batter, turning to coat. Carefully lower into the hot oil and fry in small batches, turning, until evenly golden and the sausage is hot throughout.",
      "Drain on a rack or paper towel. Serve warm with mustard or ketchup."
    ]
  },
  {
    id: "snack-samosas",
    name: "Vegetable Samosas",
    ingredients: [
      "2 medium potatoes, peeled and diced", "1/2 cup peas", "1 tbsp oil", "1 tsp cumin seeds", "1 tsp grated ginger",
      "1/2 tsp ground coriander", "1/2 tsp garam masala", "1/4 tsp turmeric", "2 tbsp chopped coriander leaves", "Salt to taste",
      "8 samosa pastry sheets or spring-roll wrappers", "2 tbsp flour mixed with water (to seal)", "Oil for frying or brushing"
    ],
    steps: [
      "Boil the potatoes until just tender. Drain and lightly mash, leaving some small pieces.",
      "Heat 1 tablespoon oil in a pan. Add cumin seeds, then ginger and the ground spices; stir briefly until fragrant.",
      "Add the peas and potatoes. Mix well, season with salt, and cook for 2 to 3 minutes. Stir in the coriander leaves and cool completely.",
      "Cut or fold each pastry sheet into a cone, fill with the potato mixture, then seal the edge with the flour paste.",
      "For fried samosas, cook in batches in medium-hot oil until crisp and golden. For a lighter option, brush with oil and bake at 200°C for 20 to 25 minutes, turning once.",
      "Cool slightly and serve with chutney."
    ]
  },  {
    id: "snack-spring-rolls",
    name: "Vegetable Spring Rolls",
    ingredients: [
      "8 spring-roll wrappers", "1 cup finely shredded cabbage", "1 small carrot, grated", "1/2 cup bean sprouts", "2 spring onions, sliced",
      "1 clove garlic, minced", "1 tsp grated ginger", "1 tbsp soy sauce", "1 tsp sesame oil", "1 tbsp neutral oil, plus more for cooking",
      "1 tbsp flour mixed with water (to seal)"
    ],
    steps: [
      "Heat 1 tablespoon oil in a pan. Add garlic and ginger and stir for 30 seconds.",
      "Add cabbage, carrot, bean sprouts and spring onions. Stir-fry for 2 to 3 minutes until just softened.",
      "Stir in soy sauce and sesame oil. Spread the filling on a plate and let it cool completely.",
      "Place a wrapper like a diamond. Add filling near one corner, fold that corner over, fold in the sides, then roll snugly. Seal the final edge with flour paste.",
      "Shallow-fry or deep-fry in batches until crisp and golden, turning as needed. Alternatively, brush lightly with oil and bake at 200°C until crisp, turning once.",
      "Drain briefly and serve warm with a dipping sauce."
    ]
  },
  {
    id: "side-garlic-bread",
    name: "Garlic Bread",
    ingredients: [
      "1 baguette or small crusty loaf", "100 g softened butter", "3 garlic cloves, finely grated or minced", "2 tbsp chopped parsley",
      "Pinch of salt", "2 tbsp grated parmesan (optional)"
    ],
    steps: [
      "Heat the oven to 190°C. Slice the baguette in half lengthways, or cut it into thick slices.",
      "Mix the softened butter with the garlic, parsley and salt. Stir in parmesan if using.",
      "Spread the garlic butter evenly over the cut sides of the bread.",
      "Place on a baking tray and bake for 10 to 12 minutes until hot and lightly golden at the edges.",
      "For a crispier top, place under the grill briefly, watching carefully so it does not burn.",
      "Slice if needed and serve warm."
    ]
  }
];
const BUILTIN_VER = 25;
const REMOVED_IDS = ["pl-bigos", "pl-kotlet-schabowy", "jp-gyoza", "cn-mapo-tofu", "kr-kimchi-fried-rice", "pl-zurek", "sw-lemon-roast-chicken", "id-maqluba", "id-shish-taouk", "in-dal-tadka", "vn-pho-bo", "sg-hainanese-chicken-rice", "it-bruschetta"];   // deleted recipes (pork, or removed on request), also dropped from saved lists
const FIX_VERS = { "sw-spaghetti-carbonara": 15, "id-cabbage-rolls": 15, "it-panna-cotta": 16, "id-shakshuka": 18, "it-margherita-pizza": 19, "id-bakso": 20, "id-arepa": 21, "id-nalesniki": 22 };   // recipe corrected in this built-in version (no pork products; Shakshuka changed to tuna scramble; beef pepperoni added to pizza; Bakso changed to sambal meatballs; Arepas changed to sweet jam and chocolate; Nalesniki filled with sweet cheese and jam)
const BUILTINS = [...SAMPLES.map((r) => ({ ...r, v: 1 })), ...INDONESIAN.map((r) => ({ ...r, v: 2 })), ...MORE_INDONESIAN.map((r) => ({ ...r, v: 3 })), ...EVEN_MORE.map((r) => ({ ...r, v: 4 })), ...KOREAN.map((r) => ({ ...r, v: 5 })), ...DRINKS_AND_MOCHI.map((r) => ({ ...r, v: 6 })), ...MORE_RECIPES.map((r) => ({ ...r, v: 7 })), ...ARAB_FOOD.map((r) => ({ ...r, v: 8 })), ...SHAKSHUKA.map((r) => ({ ...r, v: 9 })), ...ITALIAN_POLISH.map((r) => ({ ...r, v: 10 })), ...FLAN_AND_KATSU.map((r) => ({ ...r, v: 11 })), ...LUPIS_AND_SPREAD.map((r) => ({ ...r, v: 12 })), ...CHEESECAKES.map((r) => ({ ...r, v: 13 })), ...ASIAN_FOOD.map((r) => ({ ...r, v: 14 })), ...KIMBAP.map((r) => ({ ...r, v: 15 })), ...TAIYAKI.map((r) => ({ ...r, v: 17 })), ...SWEET_TREATS.map((r) => ({ ...r, v: 23 })), ...DRINKS_AND_BREAKFAST.map((r) => ({ ...r, v: 24 })), ...NEW_RECIPES.map((r) => ({ ...r, v: 25 }))];

// Favorites are personal and saved on this device only.
const FAV_KEY = "pantree-favs";
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY)) || []); } catch {}
const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch {} };
let favView = false;

// Recently opened recipes are personal and saved on this device only: { id: time last opened }.
// The list shows them first (newest first); recipes never opened keep their usual order below.
const RECENT_KEY = "pantree-recent";
let recent = {};
try { const r = JSON.parse(localStorage.getItem(RECENT_KEY)); if (r && typeof r === "object" && !Array.isArray(r)) recent = r; } catch {}
let order = { ...recent };   // the order used on screen; only refreshed when the app is opened or comes back, so cards don't jump while browsing
const markOpened = (id) => { recent[id] = Date.now(); try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch {} };
const byRecent = (list) => list.map((r, i) => [r, i]).sort(([a, i], [b, j]) => (order[b.id] || 0) - (order[a.id] || 0) || i - j).map(([r]) => r);
// A link like ?addfav=id1,id2 saves those recipes as favorites on this device, then tidies the address.
try {
  const sp = new URLSearchParams(location.search);
  const add = (sp.get("addfav") || "").split(",").map((s) => s.trim()).filter((s) => /^[\w-]{1,80}$/.test(s));
  if (add.length) {
    add.forEach((id) => favs.add(id));
    saveFavs();
    sp.delete("addfav");
    sp.set("fav", "1");
    history.replaceState(null, "", location.pathname + "?" + sp.toString());
  }
} catch {}
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9.1C1 8.6 2.9 5 6.4 5c2 0 3.600 1.100 4.600 2.700h2C14 6.100 15.600 5 17.600 5c3.500 0 5.400 3.600 3.700 6.900C19 16.400 12 21 12 21z"/></svg>';
function toggleFav(id) {
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  saveFavs(); render();
  if (viewingId === id) updateFavDetail();
}
function updateFavDetail() {
  const on = favs.has(viewingId);
  $("fav-detail").setAttribute("aria-pressed", on);
  $("fav-detail").textContent = on ? "♥ Saved" : "♡ Save";
}

const ADMIN_KEY = "pantree-admin-code";
let admin = false;
let adminCode = "";
try { adminCode = sessionStorage.getItem(ADMIN_KEY) || localStorage.getItem(ADMIN_KEY) || ""; } catch {}

// Offline owner mode. After the server accepts a code, this device keeps a fingerprint (SHA-256) of it,
// so the same code can sign in again with no internet. Changes made offline are kept on this device
// and uploaded the next time it is online; the server still checks the real code before saving anything.
const VERIFIED_KEY = "pantree-owner-verified";
const PENDING_KEY = "pantree-unsaved";
let pending = false;
try { pending = localStorage.getItem(PENDING_KEY) === "1"; } catch {}
let pendingProblem = "";
const fingerprint = async (code) => {
  try {
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("pantree:" + code));
    return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch { return ""; }
};
const rememberVerified = async (code) => { const f = await fingerprint(code); if (f) try { localStorage.setItem(VERIFIED_KEY, f); } catch {} };
const isVerified = async (code) => { let v = ""; try { v = localStorage.getItem(VERIFIED_KEY) || ""; } catch {} const f = await fingerprint(code); return !!v && !!f && v === f; };
// A code already kept from an earlier online sign-in counts as verified.
if (adminCode) { try { if (!localStorage.getItem(VERIFIED_KEY)) rememberVerified(adminCode); } catch {} }
function setPending(on, problem) {
  pending = on;
  pendingProblem = on ? problem || "" : "";
  try { if (on) localStorage.setItem(PENDING_KEY, "1"); else localStorage.removeItem(PENDING_KEY); } catch {}
  showSync();
}
function showSync() {
  const el = $("sync");
  if (!el) return;
  el.hidden = !pending;
  el.textContent = pending ? (pendingProblem || "Your changes are saved on this device. They will upload when you're back online.") : "";
}

const CACHE_KEY = "pantree-last-list";
recipes = BUILTINS.map(({ v, ...r }) => r);   // built-in recipes until the shared list loads
try { const c = JSON.parse(localStorage.getItem(CACHE_KEY)); if (Array.isArray(c)) recipes = c.filter((r) => !REMOVED_IDS.includes(r.id)); } catch {}  // last list seen, so it works offline

async function load() {
  if (pending) await uploadPending();
  try {
    const r = await fetch("/api/recipes", { cache: "no-store" });
    const j = await r.json();
    serverInfo = j.configured || null;
    if (pending) throw "keep";   // changes on this device haven't uploaded yet: keep showing them
    const have = Array.isArray(j.recipes) ? new Set(j.recipes.map((x) => x.id)) : null;
    const ver = Number(j.ver) || 0;
    // Built-in recipes newer than what the owner last saved still show up for everyone.
    const extra = BUILTINS.filter((b) => !(have && have.has(b.id)) && (!have || b.v > ver)).map(({ v, ...r }) => r);
    recipes = [...(j.recipes || []), ...extra];
    recipes = recipes.filter((r) => !REMOVED_IDS.includes(r.id));
    // Corrected built-in recipes replace older saved copies, until the owner saves again.
    for (const fx of BUILTINS.filter((b) => FIX_VERS[b.id] > ver)) {
      const i = recipes.findIndex((x) => x.id === fx.id);
      const { v, ...clean } = fx;
      if (i >= 0) recipes[i] = clean;
    }   try { localStorage.setItem(CACHE_KEY, JSON.stringify(recipes)); } catch {}
  } catch {}
  if (adminCode) await checkAdmin(adminCode, true);
  render();
}

let lastStatus = 0, lastWasOurs = false, lastError = "";
let serverInfo = null;
async function api(body) {
  const r = await fetch("/api/recipes", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-code": adminCode },
    body: JSON.stringify(body),
  });
  lastStatus = r.status;
  lastWasOurs = false; lastError = "";
  try { const j = await r.clone().json(); lastWasOurs = typeof j === "object" && j !== null; lastError = (j && j.error) || ""; } catch {}
  return r.ok;
}

function signInProblem(failed) {
  if (failed) {
    let known = false;
    try { known = !!localStorage.getItem(VERIFIED_KEY); } catch {}
    return known ? "You're offline, and that isn't the code last used on this device. Use that code, or try again when you're online."
                 : "You're offline. Sign in once while online on this device, then you can sign in offline too.";
  }
  if (serverInfo && !serverInfo.code) return "The owner code isn't set on the server yet. Add ADMIN_CODE in Vercel, then redeploy.";
  if (lastStatus === 401 && lastWasOurs) return "Wrong code.";
  if (lastStatus === 401) return "Vercel blocked the request (Deployment Protection is probably on). Turn off Vercel Authentication in Settings → Deployment Protection.";
  return "Sign-in failed (server error " + lastStatus + "). If this persists, check Vercel's Deployment Protection and logs.";
}

async function checkAdmin(code, quiet) {
  const prev = adminCode;
  adminCode = code;
  let ok = false;
  let failed = false;
  try { ok = await api({ action: "check" }); } catch { failed = true; }
  if (failed && (await isVerified(code))) ok = true;   // offline: accept the code this device last signed in with
  admin = ok;
  if (ok) {
    try { localStorage.setItem(ADMIN_KEY, code); } catch {}
    if (!failed) { await rememberVerified(code); if (pending) await uploadPending(); }
  } else if (failed && quiet) {
    // offline and can't check yet: keep the saved code and try again when back online
  } else { adminCode = quiet ? "" : prev; try { localStorage.removeItem(ADMIN_KEY); } catch {} if (!quiet) alert(signInProblem(failed)); }
  return ok;
}

// Why the server didn't take the changes, in plain words.
function uploadProblem() {
  if (lastError === "storage not set up" || (serverInfo && !serverInfo.storage)) return "Your changes are saved on this device only: recipe storage isn't set up on Vercel yet (add the Upstash keys, then redeploy).";
  if (lastStatus === 401) return "Your changes are saved on this device only: the server didn't accept the owner code. Sign in again with the current code (sign out first if needed) to upload them.";
  return "Your changes are saved on this device only: the server had a problem (error " + lastStatus + "). They will upload next time the app opens.";
}
// Send this device's list to the server. Returns true when it is uploaded.
async function upload() {
  let ok = false, failed = false;
  try { ok = await api({ recipes, ver: BUILTIN_VER }); } catch { failed = true; }
  if (ok) setPending(false);
  else setPending(true, failed ? "" : uploadProblem());
  return ok;
}
async function uploadPending() {
  if (!pending || !adminCode || !navigator.onLine) return;
  await upload();
}
// Every change is kept on this device first, then uploaded when there's internet.
async function save() {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(recipes)); } catch {}
  await upload();
}

// A short line shown under each built-in recipe's name. Owner-added or edited recipes can have their own (r.subtitle).
const SUBTITLES = {
  s1: "Soft, golden breakfast pancakes",
  s2: "Simple spaghetti with garlic, olive oil and chilli",
  s3: "Fresh avocado dip with lime and coriander",
  s4: "Smooth tomato soup with cream and basil",
  "sw-chicken-tikka-masala": "Charred chicken in a creamy, spiced tomato sauce",
  "sw-lasagne": "Layers of beef sauce, pasta and creamy béchamel",
  "sw-grilled-salmon": "Juicy salmon with tender asparagus",
  "sw-fish-tacos": "Spiced fish in soft corn tortillas with crunchy slaw",
  "sw-spaghetti-carbonara": "Creamy egg and cheese spaghetti with beef bacon",
  "sw-vegetable-stir-fry": "Crunchy vegetables tossed in a savoury soy sauce",
  "sw-mushroom-risotto": "Creamy Italian rice with mushrooms",
  "id-nasi-goreng": "Indonesian fried rice with sweet soy and chilli",
  "id-mie-goreng": "Indonesian fried noodles with chicken and vegetables",
  "id-soto-ayam": "Golden turmeric chicken soup with noodles",
  "id-beef-rendang": "Slow-cooked beef in rich coconut and spices",
  "id-gado-gado": "Vegetable salad with a peanut sauce",
  "id-sate-ayam": "Grilled chicken skewers with peanut sauce",
  "id-ayam-goreng": "Crispy Indonesian fried chicken",
  "id-pisang-goreng": "Crispy fried bananas",
  "id-pempek": "Chewy fish cakes in a sweet and sour sauce",
  "id-bakso": "Bouncy beef meatballs in spicy sambal",
  "id-es-campur": "Mixed fruit and jelly over shaved ice",
  "id-es-cendol": "Pandan jelly in coconut milk and palm sugar",
  "id-dodol": "Chewy coconut and palm sugar sweet",
  "id-martabak-manis": "Thick, fluffy pancake with chocolate and cheese",
  "id-cheese-tteokbokki": "Spicy Korean rice cakes with melted cheese",
  "id-bubble-tea": "Milk tea with chewy brown sugar pearls",
  "id-ice-cream-mochi": "Ice cream wrapped in soft, chewy mochi",
  "id-falafel": "Crispy chickpea fritters with fresh herbs",
  "id-cheese-sticks": "Crispy breaded mozzarella sticks",
  "id-cinnamon-roll-biscuits": "Quick cinnamon swirls with a sweet glaze",
  "id-cabbage-rolls": "Cabbage leaves filled with beef and rice",
  "id-nalesniki": "Thin crepes filled with sweet cheese and jam",
  "id-arepa": "Sweet corn cakes with jam and chocolate",
  "id-flatbread": "Soft, puffy Arab bread",
  "id-shawarma": "Spiced, juicy chicken for wraps",
  "id-hummus": "Smooth chickpea and tahini dip",
  "id-tabbouleh": "Fresh parsley salad with bulgur and lemon",
  "id-fattoush": "Crunchy salad with crispy bread",
  "id-chicken-kabsa": "Spiced chicken and rice in one pot",
  "id-shorbat-adas": "Warm, smooth red lentil soup with lemon",
  "id-kunafa": "Crispy pastry with melted cheese and syrup",
  "id-umm-ali": "Warm Egyptian bread pudding with nuts and coconut",
  "id-shakshuka": "Soft scrambled eggs with tuna and tomato",
  "it-margherita-pizza": "Homemade pizza with mozzarella and beef pepperoni",
  "it-spaghetti-bolognese": "Spaghetti with a slow-cooked beef sauce",
  "it-chicken-parmigiana": "Crispy chicken with tomato sauce and melted cheese",
  "it-minestrone": "Hearty Italian vegetable soup",
  "it-tiramisu": "Coffee-soaked layers with mascarpone cream",
  "it-panna-cotta": "Silky set cream with vanilla",
  "pl-pierogi-ruskie": "Dumplings filled with potato and cheese",
  "pl-barszcz": "Bright red beetroot soup",
  "pl-placki-ziemniaczane": "Crispy Polish potato pancakes",
  "pl-sernik": "Rich baked Polish cheesecake",
  "pl-paczki": "Fluffy filled Polish doughnuts",
  "es-flan": "Silky custard with caramel sauce",
  "jp-katsu-chicken-curry": "Crispy chicken with a mild Japanese curry sauce",
  "id-lupis": "Sticky rice cakes with coconut and palm sugar syrup",
  "it-hazelnut-chocolate-spread": "Homemade chocolate hazelnut spread",
  "us-peanut-butter-cheesecake": "Creamy no-bake cheesecake with peanut butter",
  "dessert-banana-sour-cream-cheese-cake": "Soft banana cake with cream cheese frosting",
  "es-san-sebastian-cheesecake": "Creamy cheesecake with a caramelised top",
  "th-pad-thai": "Thai stir-fried rice noodles with tamarind and peanuts",
  "th-green-curry": "Creamy coconut curry with chicken and vegetables",
  "th-tom-yum": "Hot and sour Thai soup with lemongrass",
  "jp-chicken-teriyaki": "Chicken in a sweet, glossy soy glaze",
  "jp-miso-soup": "Light Japanese soup with tofu and seaweed",
  "kr-bibimbap": "Rice bowl with beef, vegetables and an egg",
  "cn-kung-pao-chicken": "Spicy chicken stir-fry with peanuts",
  "ph-chicken-adobo": "Chicken braised in soy, vinegar and garlic",
  "in-chicken-biryani": "Fragrant layered rice with spiced chicken",
  "kr-kimbap": "Korean seaweed rice rolls with fillings",
  "jp-taiyaki": "Fish-shaped cakes with a sweet filling",
  "es-churros": "Crispy cinnamon sugar churros with chocolate dip",
  "us-cookies-and-cream-ice-cream": "Easy no-churn ice cream with cookie pieces",
  "ca-nanaimo-bars": "No-bake layered chocolate and custard bars",
  "fr-macarons": "Delicate almond cookies with a buttercream filling",
  "arab-maamoul": "Buttery semolina cookies filled with dates",
  "latam-dulce-de-leche": "Thick, sweet milk caramel",
  "id-bubur-ayam": "Soft rice porridge with shredded chicken and crunchy toppings",
  "in-mango-lassi": "Thick, cold mango and yoghurt drink",
  "arab-jallab": "Date and grape syrup with rose water, pine nuts and raisins",
  "arab-karak-chai": "Strong spiced milk tea with cardamom and saffron",
  "id-wedang-jahe": "Warm ginger drink with palm sugar and lemongrass",
  "arab-lemon-mint-slush": "Frosty lemon and mint, blended with ice",
  "es-hot-chocolate": "Thick hot chocolate for dipping churros",
  "dessert-chocolate-profiteroles": "Cream-filled choux puffs with warm chocolate sauce",
  "dessert-banana-rice-pudding": "Creamy rice cooked in milk with banana and cinnamon",
  "drink-horchata": "Cold, creamy rice and cinnamon drink",
  "snack-corn-dogs": "Beef or chicken hot dogs in a crispy cornmeal batter",
  "snack-samosas": "Crispy pastry filled with spiced potato and peas",
  "snack-spring-rolls": "Crispy rolls filled with crunchy vegetables",
  "side-garlic-bread": "Warm, crusty bread with garlic and parsley butter",
};
const subtitleOf = (r) => (typeof r.subtitle === "string" ? r.subtitle : SUBTITLES[r.id] || "").trim();

// Category and cuisine tags (and photos) for the built-in recipes. Owner-added recipes carry their own tags.
const META = {
  s1: ["Dessert", "American", "img/fluffy-pancakes.jpg"], s2: ["Pasta", "Italian", "img/aglio-e-olio.jpg"], s3: ["Sides", "Mexican", "img/guacamole.jpg"], s4: ["Soup", "International", "img/tomato-soup.jpg"],
  "sw-chicken-tikka-masala": ["Chicken", "Indian", "img/sw-chicken-tikka-masala.jpg"],
  "sw-classic-beef-lasagne": ["Pasta", "Italian"],
  "sw-lasagne": ["Pasta", "Italian", "img/sw-lasagne.jpg"],
  "sw-grilled-salmon": ["Seafood", "Modern", "img/sw-grilled-salmon.jpg"],
  "sw-fish-tacos": ["Seafood", "Mexican", "img/sw-fish-tacos.jpg"],
  "sw-spaghetti-carbonara": ["Pasta", "Italian", "img/sw-spaghetti-carbonara.jpg"],
  "sw-vegetable-stir-fry": ["Vegetarian", "Chinese", "img/vegetable-stir-fry.jpg"], "sw-mushroom-risotto": ["Vegetarian", "Italian", "img/mushroom-risotto.jpg"],
  "id-nasi-goreng": ["Rice & Noodles", "Indonesian", "img/nasi-goreng.jpg"], "id-mie-goreng": ["Rice & Noodles", "Indonesian", "img/mie-goreng.jpg"], "id-soto-ayam": ["Soup", "Indonesian", "img/soto-ayam.jpg"],
  "id-beef-rendang": ["Beef", "Indonesian", "img/beef-rendang.jpg"], "id-gado-gado": ["Vegetarian", "Indonesian", "img/gado-gado.jpg"], "id-sate-ayam": ["Chicken", "Indonesian", "img/sate-ayam.jpg"],
  "id-ayam-goreng": ["Chicken", "Indonesian", "img/ayam-goreng.jpg"], "id-pisang-goreng": ["Dessert", "Indonesian", "img/pisang-goreng.jpg"], "id-pempek": ["Seafood", "Indonesian", "img/pempek.jpg"],
  "id-bakso": ["Beef", "Indonesian", "img/bakso.jpg"], "id-es-campur": ["Dessert", "Indonesian", "img/es-campur.jpg"], "id-es-cendol": ["Dessert", "Indonesian", "img/es-cendol.jpg"],
  "id-dodol": ["Dessert", "Indonesian", "img/dodol.jpg"], "id-cheese-tteokbokki": ["Snacks", "Korean", "img/cheese-tteokbokki.jpg"], "id-bubble-tea": ["Drinks", "Taiwanese", "img/bubble-tea.jpg"],
  "id-hummus": ["Sides", "Arab", "img/hummus.jpg"], "id-lupis": ["Dessert", "Indonesian", "img/lupis.jpg"], "us-peanut-butter-cheesecake": ["Dessert", "American", "img/peanut-butter-cheesecake.jpg"], "dessert-banana-sour-cream-cheese-cake": ["Dessert", "International", "img/banana-sour-cream-cheese-cake.jpg"], "es-san-sebastian-cheesecake": ["Dessert", "Spanish", "img/san-sebastian-cheesecake.jpg"], "kr-kimbap": ["Snacks", "Korean", "img/kimbap.jpg"], "jp-taiyaki": ["Dessert", "Japanese", "img/taiyaki.jpg"], "th-pad-thai": ["Rice & Noodles", "Thai", "img/pad-thai.jpg"], "th-green-curry": ["Chicken", "Thai", "img/green-curry.jpg"], "th-tom-yum": ["Soup", "Thai", "img/tom-yum.jpg"], "jp-chicken-teriyaki": ["Chicken", "Japanese", "img/chicken-teriyaki.jpg"], "jp-miso-soup": ["Soup", "Japanese", "img/miso-soup.jpg"], "kr-bibimbap": ["Rice & Noodles", "Korean", "img/bibimbap.jpg"], "cn-kung-pao-chicken": ["Chicken", "Chinese", "img/kung-pao-chicken.jpg"], "ph-chicken-adobo": ["Chicken", "Filipino", "img/chicken-adobo.jpg"], "in-chicken-biryani": ["Chicken", "Indian", "img/chicken-biryani.jpg"], "it-hazelnut-chocolate-spread": ["Dessert", "Italian", "img/hazelnut-chocolate-spread.jpg"], "es-flan": ["Dessert", "Spanish", "img/flan.jpg"], "jp-katsu-chicken-curry": ["Chicken", "Japanese", "img/katsu-chicken-curry.jpg"],
  "it-margherita-pizza": ["Pizza", "Italian", "img/margherita-pizza.jpg"], "it-spaghetti-bolognese": ["Pasta", "Italian", "img/spaghetti-bolognese.jpg"], "it-chicken-parmigiana": ["Chicken", "Italian", "img/chicken-parmigiana.jpg"],
  "it-minestrone": ["Soup", "Italian", "img/minestrone.jpg"], "it-tiramisu": ["Dessert", "Italian", "img/tiramisu.jpg"], "it-panna-cotta": ["Dessert", "Italian", "img/panna-cotta.jpg"],
  "pl-pierogi-ruskie": ["Vegetarian", "Polish", "img/pierogi-ruskie.jpg"], "pl-barszcz": ["Soup", "Polish", "img/barszcz.jpg"],
  "pl-placki-ziemniaczane": ["Sides", "Polish", "img/placki-ziemniaczane.jpg"], "pl-sernik": ["Dessert", "Polish", "img/sernik.jpg"], "pl-paczki": ["Dessert", "Polish", "img/paczki.jpg"], "id-shakshuka": ["Breakfast", "Arab", "img/shakshuka.jpg"], "id-tabbouleh": ["Sides", "Arab", "img/tabbouleh.jpg"], "id-fattoush": ["Sides", "Arab", "img/fattoush.jpg"],
  "id-chicken-kabsa": ["Chicken", "Arab", "img/chicken-kabsa.jpg"],
  "id-shorbat-adas": ["Soup", "Arab", "img/lentil-soup.jpg"], "id-kunafa": ["Dessert", "Arab", "img/kunafa.jpg"], "id-umm-ali": ["Dessert", "Arab", "img/umm-ali.jpg"],
  "id-falafel": ["Vegetarian", "Arab", "img/falafel.jpg"], "id-cheese-sticks": ["Snacks", "American", "img/cheese-sticks.jpg"], "id-cinnamon-roll-biscuits": ["Dessert", "American", "img/cinnamon-roll-biscuits.jpg"],
  "id-cabbage-rolls": ["Beef", "Polish", "img/cabbage-rolls.jpg"], "id-nalesniki": ["Dessert", "Polish", "img/nalesniki.jpg"], "id-arepa": ["Breakfast", "Venezuelan", "img/arepas.jpg"],
  "id-flatbread": ["Sides", "Arab", "img/khubz.jpg"], "id-shawarma": ["Chicken", "Arab", "img/shawarma.jpg"], "id-ice-cream-mochi": ["Dessert", "Japanese", "img/ice-cream-mochi.jpg"], "id-martabak-manis": ["Dessert", "Indonesian", "img/martabak-manis.jpg"],
  "es-churros": ["Dessert", "Spanish", "img/churros.jpg"], "us-cookies-and-cream-ice-cream": ["Dessert", "American", "img/cookies-and-cream-ice-cream.jpg"], "ca-nanaimo-bars": ["Dessert", "Canadian", "img/nanaimo-bars.jpg"], "fr-macarons": ["Dessert", "French", "img/macarons.jpg"], "arab-maamoul": ["Dessert", "Arab", "img/maamoul.jpg"], "latam-dulce-de-leche": ["Dessert", "Latin American", "img/dulce-de-leche.jpg"],
  "id-bubur-ayam": ["Breakfast", "Indonesian"], "in-mango-lassi": ["Drinks", "Indian"], "arab-jallab": ["Drinks", "Arab"], "arab-karak-chai": ["Drinks", "Arab"], "id-wedang-jahe": ["Drinks", "Indonesian"], "arab-lemon-mint-slush": ["Drinks", "Arab"], "es-hot-chocolate": ["Drinks", "Spanish"],
  "dessert-chocolate-profiteroles": ["Dessert", "French"], "dessert-banana-rice-pudding": ["Dessert", "International"], "drink-horchata": ["Drinks", "Mexican"], "snack-corn-dogs": ["Snacks", "American"], "snack-samosas": ["Snacks", "Indian"], "snack-spring-rolls": ["Snacks", "Chinese"], "side-garlic-bread": ["Sides", "Italian"],
  // photos for recipes the owner added in the app (their own category and cuisine still come first)
  "1796822868258": ["Sides", "United Kingdom", "img/toffee-caramel-candy.jpg"], "1796819841260": ["Dessert", "Spanish", "img/avocado-cream.jpg"]
};
const ICONS = { Meal:"🍛", Dessert:"🍨", Soup:"🍲", Pasta:"🍝", Seafood:"🐟", Chicken:"🍗", Beef:"🥩", Vegetarian:"🥗", Snacks:"🥟", Breakfast:"🥞", "Rice & Noodles":"🍜", Drinks:"🥤", Sides:"🥑", Pizza:"🍕", Pork:"🥓" };
const YT_OK = /^https:\/\/((www|m)\.)?(youtube\.com|youtu\.be)\//i;
const validVideo = (u) => (typeof u === "string" && YT_OK.test(u.trim()) ? u.trim() : "");
// The owner's link if there is one, otherwise a YouTube search for the recipe.
const videoUrl = (r) => validVideo(r.video) || "https://www.youtube.com/results?search_query=" + encodeURIComponent(r.name + " recipe");
const rawCategoryOf = (r) => r.category || (META[r.id] && META[r.id][0]) || "";
// Rice and noodle dishes, soups, Bakso and Pempek are all shown as "Meal" (the old names still work if a saved recipe has them).
// "Beverages" (or "Drink") is shown as "Drinks".
const MEAL_IDS = { "id-bakso": "Beef", "id-pempek": "Seafood" };   // id: the category it had before
const categoryOf = (r) => {
  const c = rawCategoryOf(r);
  if (c === "Rice & Noodles" || c === "Soup") return "Meal";
  if (/^(drinks?|beverages?)$/i.test(c)) return "Drinks";   // the owner's own "Beverages" recipes belong with the drinks
  if (MEAL_IDS[r.id] && (!r.category || r.category === MEAL_IDS[r.id])) return "Meal";
  return c;
};
const areaOf = (r) => r.area || (META[r.id] && META[r.id][1]) || "";
const imageOf = (r) => r.image || (META[r.id] && META[r.id][2]) || "";
const tagsOf = (r) => [categoryOf(r), areaOf(r)].filter(Boolean);
const hue = (s) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 360, 7);
const coverHtml = (r) => {
  const img = imageOf(r);
  if (img) return `<img src="${esc(img)}" alt="${esc(r.name)}" loading="lazy" onload="this.parentElement.classList.add('loaded')" onerror="this.parentElement.classList.add('loaded','broken')">`;
  return `<span aria-hidden="true">${ICONS[categoryOf(r)] || "🍽️"}</span>`;
};
// Broad words people type, matched to groups of recipes (for example "meal" = everything except desserts and drinks).
const SWEET = ["Dessert"], SIP = ["Drinks"], SIDE = ["Sides"];
const GROUPS = [
  { words: ["meal", "meals", "dinner", "lunch", "main", "mains", "food"], test: (r) => ![...SWEET, ...SIP, ...SIDE].includes(categoryOf(r)) },
  { words: ["sweet", "sweets", "treat", "treats", "dessert", "desserts"], test: (r) => SWEET.includes(categoryOf(r)) },
  { words: ["side", "sides", "snack", "snacks"], test: (r) => [...SIDE, "Snacks"].includes(categoryOf(r)) },
  { words: ["arabic", "arabian", "middle eastern", "middle-eastern"], test: (r) => areaOf(r) === "Arab" },
  { words: ["drink", "drinks", "beverage", "beverages"], test: (r) => SIP.includes(categoryOf(r)) },
  { words: ["soup", "soups"], test: (r) => rawCategoryOf(r) === "Soup" || /soup/i.test(r.name) },
];
// Alternate spellings people type.
const ALIASES = { satee: "satay", sate: "satay", lasagna: "lasagne", lasagnia: "lasagne", katsu: "katsu", flan: "flan", mamoul: "maamoul", "ma'amoul": "maamoul", "cookies n cream": "cookies 'n' cream", "cookies n' cream": "cookies 'n' cream", "cookies and cream": "cookies 'n' cream", "cookie and cream": "cookies 'n' cream", jalab: "jallab", jellab: "jallab", limonana: "lemon mint", "lemon and mint": "lemon mint", "hot choc": "hot chocolate", "ginger tea": "wedang jahe", porridge: "bubur", congee: "bubur" };
const groupFor = (q) => GROUPS.find((g) => g.words.includes(q));
// Search: "eggs" also finds "egg"; several things can be typed at once ("yeast, milk" or "eggs and flour") to find recipes that use all of them.
const variants = (t) => { const v = [t]; if (t.length > 4 && t.endsWith("es")) v.push(t.slice(0, -2)); if (t.length > 3 && t.endsWith("s")) v.push(t.slice(0, -1)); return v; };
const termsOf = (q) => q.split(/\s*(?:,|\+|&|\band\b)\s*/).map((t) => ALIASES[t] || t).filter(Boolean);
function hitTerm(r, t) {
  const g = groupFor(t);
  if (g && g.test(r)) return true;
  const vs = variants(t);
  const has = (s) => { const low = s.toLowerCase(); return vs.some((v) => low.includes(v)); };
  return has(r.name) || r.ingredients.some(has) || tagsOf(r).some(has);
}
function matches(r, q) {
  if (!q || hitTerm(r, q)) return true;
  const ts = termsOf(q);
  return ts.length > 1 && ts.every((t) => hitTerm(r, t));
}
// The ingredient lines that matched what was typed (shown on the card), unless the recipe's name already says it.
function usesFor(r, q) {
  if (!q) return [];
  const out = [];
  for (const t of termsOf(q)) {
    const vs = variants(t);
    if (vs.some((v) => r.name.toLowerCase().includes(v))) continue;
    const ing = r.ingredients.find((i) => vs.some((v) => i.toLowerCase().includes(v)));
    if (ing && !out.includes(ing)) out.push(ing);
  }
  return out.slice(0, 2);
}
const coverClass = (r) => "thumb" + (imageOf(r) ? " skel" : "");
const coverStyle = (r) => imageOf(r) ? "" : `background:linear-gradient(135deg,hsl(${hue(r.id)} 45% 40%),hsl(${(hue(r.id) + 40) % 360} 50% 28%))`;
function addLine(container, value) {
  const div = document.createElement("div");
  div.className = "line";
  const input = document.createElement("input");
  input.value = value || "";
  const x = document.createElement("button");
  x.type = "button"; x.className = "x"; x.textContent = "✕"; x.setAttribute("aria-label", "Remove");
  x.onclick = () => div.remove();
  div.append(input, x);
  container.append(div);
  return input;
}
const fill = (container, items) => { container.innerHTML = ""; (items.length ? items : [""]).forEach((v) => addLine(container, v)); };
const lines = (container) => [...container.querySelectorAll("input")].map((i) => i.value.trim()).filter(Boolean);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

function render() {
  const q0 = $("search").value.trim().toLowerCase();
  const q = ALIASES[q0] || q0;
  const shown = byRecent(recipes).filter((r) => (!favView || favs.has(r.id)) && matches(r, q));
  $("clear").hidden = !$("search").value;
  $("add").hidden = !admin;
  showSync();
  $("owner").textContent = admin ? "Owner: sign out" : "Owner sign in";
  $("menu-owner-text").textContent = admin ? "Owner: sign out" : "Owner sign in";
  const cats = [...new Set(recipes.map(categoryOf).filter(Boolean))].sort();
  const areas = [...new Set(recipes.map(areaOf).filter(Boolean))].sort();
  $("dl-categories").innerHTML = cats.map((c) => `<option value="${esc(c)}">`).join("");
  $("dl-areas").innerHTML = areas.map((c) => `<option value="${esc(c)}">`).join("");
  $("favn").textContent = recipes.filter((r) => favs.has(r.id)).length;
  $("tHome").setAttribute("aria-pressed", !favView);
  $("tFav").setAttribute("aria-pressed", favView);
  $("heading").textContent = favView ? "Favorites" : q ? `Results for “${$("search").value.trim()}”` : "Browse recipes";
  $("empty").textContent = favView && !q ? "No favorites yet. Tap the heart on a recipe to save it." : "No recipes found. Try another search.";
  $("empty").hidden = shown.length > 0;
  $("list").innerHTML = shown.map((r) =>
    `<li><div class="card"><button class="open" data-id="${esc(r.id)}">
      <div class="${coverClass(r)}" style="${coverStyle(r)}">${coverHtml(r)}</div>
      <div class="meta"><h3>${esc(r.name)}</h3><p>${r.ingredients.length} ingredients · ${r.steps.length} steps</p>${usesFor(r, q).map((i) => `<p class="uses">Uses: ${esc(i)}</p>`).join("")}</div></button>
      <div class="tags">${tagsOf(r).map((t) => `<button class="tag" data-q="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      <button class="fav" data-fav="${esc(r.id)}" aria-pressed="${favs.has(r.id)}" aria-label="${favs.has(r.id) ? "Remove from" : "Add to"} favorites: ${esc(r.name)}">${HEART}</button></div></li>`).join("");
  updateMenuCounts();
}
function openForm(recipe) {
  editingId = recipe ? recipe.id : null;
  $("form-title").textContent = recipe ? "Edit recipe" : "New recipe";
  $("f-name").value = recipe ? recipe.name : "";
  $("f-subtitle").value = recipe ? subtitleOf(recipe) : "";
  $("f-category").value = recipe ? categoryOf(recipe) : "";
  $("f-area").value = recipe ? areaOf(recipe) : "";
  $("f-video").value = recipe ? validVideo(recipe.video) : "";
  fill($("f-ingredients"), recipe ? recipe.ingredients : []);
  fill($("f-steps"), recipe ? recipe.steps : []);
  $("form-dialog").showModal();
}

function openView(id) {
  const r = recipes.find((x) => x.id === id);
  if (!r) return;
  viewingId = id;
  markOpened(id);
  $("view-cover").className = coverClass(r);
  $("view-cover").setAttribute("style", coverStyle(r));
  $("view-cover").innerHTML = coverHtml(r);
  $("view-head").innerHTML =
    `<h2>${esc(r.name)}</h2>${subtitleOf(r) ? `<p class="subtitle">${esc(subtitleOf(r))}</p>` : ""}<div class="tags">${tagsOf(r).map((t) => `<button class="tag" data-q="${esc(t)}">${esc(t)}</button>`).join("")}</div><a class="yt" href="${esc(videoUrl(r))}" target="_blank" rel="noopener noreferrer">▶ Watch on YouTube</a>`;
  renderViewBody(r);
  $("edit").hidden = !admin;
  $("delete").hidden = !admin;
  updateFavDetail();
  if (!$("view-dialog").open) $("view-dialog").showModal();
  $("view-dialog").scrollTop = 0;
  updateTimerViews();
  updateWakeLock();
}
// Servings: ½×, 1× (as written), 2× or 3× the amounts. Numbers in the ingredient lines are changed to match.
let scale = 1;
const SCALES = [0.5, 1, 2, 3];
const scaleName = (k) => (k === 0.5 ? "½" : String(k)) + "×";
const UNI = { "½": 1 / 2, "¼": 1 / 4, "¾": 3 / 4, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 1 / 8 };
const QTY = /(^|[^\w.\/])(\d+(?:\.\d+)?\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?[½¼¾⅓⅔⅛]?|[½¼¾⅓⅔⅛])(?![\d\/])/g;   // (no lookbehind, so older iPhones can run it)
function qtyVal(s) {
  let m;
  if ((m = s.match(/^(\d+(?:\.\d+)?)\s+(\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = s.match(/^(\d+)\/(\d+)$/))) return m[1] / m[2];
  if ((m = s.match(/^(\d+(?:\.\d+)?)?([½¼¾⅓⅔⅛])?$/))) return +(m[1] || 0) + (m[2] ? UNI[m[2]] : 0);
  return NaN;
}
function fmtQty(v, decimal) {
  if (v >= 20) return String(Math.round(v));
  if (decimal) return String(+v.toFixed(2));
  const w = Math.floor(v), f = v - w;
  const F = [[0, ""], [1 / 8, "1/8"], [1 / 4, "1/4"], [1 / 3, "1/3"], [1 / 2, "1/2"], [2 / 3, "2/3"], [3 / 4, "3/4"], [1, ""]].filter((o) => w > 0 || o[0] > 0);
  const [fv, fs] = F.reduce((b, o) => (Math.abs(f - o[0]) < Math.abs(f - b[0]) ? o : b));
  if (Math.abs(f - fv) > 0.07) return String(+v.toFixed(2));
  const whole = w + (fv === 1 ? 1 : 0);
  return fs ? (whole ? whole + " " + fs : fs) : String(whole);
}
const scaleOne = (s, k) => { const v = qtyVal(s.trim()); return isFinite(v) && v > 0 ? fmtQty(v * k, s.includes(".")) : s; };
const scaledText = (text, k) => (k === 1 ? text : text.replace(QTY, (all, pre, n) => pre + scaleOne(n, k)));
function scaledHtml(text, k) {
  if (k === 1) return esc(text);
  let out = "", last = 0;
  for (const m of text.matchAll(QTY)) {
    out += esc(text.slice(last, m.index) + m[1]) + `<strong>${esc(scaleOne(m[2], k))}</strong>`;
    last = m.index + m[0].length;
  }
  return out + esc(text.slice(last));
}
function renderViewBody(r) {
  const note = { 0.5: "half", 2: "double", 3: "triple" }[scale];
  $("view-body").innerHTML =
    `<div class="ing-head"><h3>Ingredients</h3><div class="serv" role="group" aria-label="Servings"><span>Servings</span>${SCALES.map((k) => `<button class="chip" data-scale="${k}" aria-pressed="${k === scale}" aria-label="${k === 1 ? "As written" : (note && k === scale ? note : scaleName(k))}">${scaleName(k)}</button>`).join("")}</div></div>` +
    (note ? `<p class="scale-note">Showing ${note} amounts. Pan size and cooking times may need changing too.</p>` : "") +
    `<ul>${r.ingredients.map((i) => `<li>${scaledHtml(i, scale)}</li>`).join("")}</ul>` +
    `<button class="small add-shop" id="add-shop">🛒 Add to shopping list</button>` +
    `<h3>Steps</h3><ol>${r.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
}

// Opening a recipe adds a history step, so the Back button returns to the same search.
const urlFor = (hash) => location.pathname + (location.search || "") + (hash || "");
function showRecipe(id) {
  scale = 1;
  history.pushState({ recipe: id }, "", urlFor("#recipe=" + encodeURIComponent(id)));
  openView(id);
}
function closeView() {
  return new Promise((done) => {
    if (history.state && history.state.recipe) { addEventListener("popstate", () => done(), { once: true }); history.back(); }
    else { $("view-dialog").close(); done(); }
  });
}
window.addEventListener("popstate", () => {
  const id = history.state && history.state.recipe;
  if (id) openView(id); else if ($("view-dialog").open) $("view-dialog").close();
});
$("view-dialog").addEventListener("cancel", (e) => { e.preventDefault(); closeView(); });

// Keep the search in the address so it survives Back and reloads.
function syncSearchToUrl() {
  const p = new URLSearchParams();
  const q = $("search").value.trim();
  if (q) p.set("q", q);
  if (favView) p.set("fav", "1");
  const s = p.toString();
  history.replaceState(history.state, "", location.pathname + (s ? "?" + s : "") + location.hash);
}

$("add").onclick = () => openForm(null);
$("add-ingredient").onclick = () => addLine($("f-ingredients")).focus();
$("add-step").onclick = () => addLine($("f-steps")).focus();
$("cancel").onclick = () => $("form-dialog").close();
$("back").onclick = () => closeView();
$("fav-detail").onclick = () => toggleFav(viewingId);
// Browse goes back to the home screen: clears the search, leaves Favorites, puts recently opened recipes on top.
$("tHome").onclick = () => { $("search").value = ""; favView = false; order = { ...recent }; syncSearchToUrl(); render(); scrollTo({ top: 0 }); };
$("tFav").onclick = () => { favView = true; syncSearchToUrl(); render(); scrollTo({ top: 0 }); };
$("search").oninput = () => { syncSearchToUrl(); render(); };
// The ✕ in the search box clears it and keeps the cursor there, so the phone's keyboard stays up for typing again.
$("clear").addEventListener("pointerdown", (e) => e.preventDefault());   // don't take the focus away from the search box
$("clear").onclick = () => { $("search").value = ""; syncSearchToUrl(); render(); $("search").focus(); };
// Tapping a tag searches for it, just as if you had typed it.
function searchFor(text) {
  $("search").value = text;
  favView = false;
  syncSearchToUrl();
  render();
  scrollTo({ top: 0 });
}
$("view").onclick = async (e) => {
  const sc = e.target.closest("[data-scale]");
  if (sc) { scale = +sc.dataset.scale; const r = recipes.find((x) => x.id === viewingId); if (r) renderViewBody(r); return; }
  if (e.target.closest("#add-shop")) { addToShopping(e.target.closest("#add-shop")); return; }
  const tag = e.target.closest(".tag");
  if (!tag) return;
  const text = tag.dataset.q;
  await closeView();
  searchFor(text);
};
$("list").onclick = (e) => {
  const tag = e.target.closest(".tag");
  if (tag) { searchFor(tag.dataset.q); return; }
  const fav = e.target.closest(".fav");
  if (fav) { toggleFav(fav.dataset.fav); return; }
  const open = e.target.closest(".open");
  if (open) showRecipe(open.dataset.id);
};
try { const t = localStorage.getItem("pantree-theme"); if (t) document.documentElement.dataset.theme = t; } catch {}
$("edit").onclick = async () => { const r = recipes.find((x) => x.id === viewingId); await closeView(); openForm(r); };
$("delete").onclick = async () => {
  if (!confirm("Delete this recipe?")) return;
  const id = viewingId;
  await closeView();
  recipes = recipes.filter((x) => x.id !== id);
  save(); render();
};
$("owner").onclick = async () => {
  if (admin) { admin = false; adminCode = ""; try { localStorage.removeItem(ADMIN_KEY); } catch {} render(); return; }
  const code = prompt("Owner code:");
  if (code && (await checkAdmin(code.trim()))) render();
};
$("form").onsubmit = () => {
  const data = { name: $("f-name").value.trim(), subtitle: $("f-subtitle").value.trim(), category: $("f-category").value.trim(), area: $("f-area").value.trim(), video: validVideo($("f-video").value), ingredients: lines($("f-ingredients")), steps: lines($("f-steps")) };
  if ($("f-video").value.trim() && !data.video) { alert("Use a YouTube link that starts with https://youtube.com or https://youtu.be"); return false; }
  if (!data.ingredients.length || !data.steps.length) { alert("Add at least one ingredient and one step."); return false; }
  if (editingId) recipes = recipes.map((r) => (r.id === editingId ? { ...r, ...data } : r));
  else recipes.unshift({ id: String(Date.now()), ...data });
  save(); render();
};

// ---------- Settings (personal, saved on this device) ----------
const SETTINGS_KEY = "pantree-settings";
const settings = { sound: true, vibrate: true, awake: true, clicks: false, alarm: "oven" };
try { const v = JSON.parse(localStorage.getItem(SETTINGS_KEY)); if (v && typeof v === "object") Object.assign(settings, v); } catch {}
const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {} };
const themeNow = () => { try { return localStorage.getItem("pantree-theme") || "auto"; } catch { return "auto"; } };
function setTheme(t) {
  if (t === "light" || t === "dark") { document.documentElement.dataset.theme = t; try { localStorage.setItem("pantree-theme", t); } catch {} }
  else { delete document.documentElement.dataset.theme; try { localStorage.removeItem("pantree-theme"); } catch {} }
}
function renderSettings() {
  const t = themeNow();
  $("set-theme").querySelectorAll("[data-theme]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.theme === t));
  $("set-sound").checked = !!settings.sound;
  $("set-vibrate").checked = !!settings.vibrate;
  $("set-awake").checked = !!settings.awake;
  $("set-clicks").checked = !!settings.clicks;
  const pick = ALARMS[settings.alarm] ? settings.alarm : "oven";
  $("set-alarm").innerHTML = Object.entries(ALARMS).map(([k, a]) =>
    `<div class="sound-opt"><label><input type="radio" name="alarm" value="${k}"${k === pick ? " checked" : ""}> ${a.name} <small class="hint">${a.about}</small></label><button type="button" data-play="${k}" aria-label="Play ${a.name}">▶</button></div>`).join("");
  $("set-clear-recent").textContent = Object.keys(recent).length ? "Clear recently opened recipes" : "No recently opened recipes";
  $("set-clear-recent").disabled = !Object.keys(recent).length;
}
$("set-theme").onclick = (e) => { const b = e.target.closest("[data-theme]"); if (b) { setTheme(b.dataset.theme); renderSettings(); } };
$("set-sound").onchange = (e) => { settings.sound = e.target.checked; saveSettings(); };
$("set-vibrate").onchange = (e) => { settings.vibrate = e.target.checked; saveSettings(); };
$("set-awake").onchange = (e) => { settings.awake = e.target.checked; saveSettings(); updateWakeLock(); };
$("set-alarm").onchange = (e) => { if (e.target.name === "alarm") { settings.alarm = e.target.value; saveSettings(); previewAlarm(settings.alarm); } };
$("set-alarm").onclick = (e) => { const b = e.target.closest("[data-play]"); if (b) previewAlarm(b.dataset.play); };
$("set-clicks").onchange = (e) => { settings.clicks = e.target.checked; saveSettings(); if (settings.clicks) sfx("on"); };
$("set-clicks-try").onclick = () => { ["tap", "on", "off", "add"].forEach((k, i) => setTimeout(() => sfx(k, true), i * 450)); };
$("set-clear-recent").onclick = () => {
  if (!confirm("Clear your recently opened recipes? The list goes back to its usual order.")) return;
  recent = {}; order = {};
  try { localStorage.removeItem(RECENT_KEY); } catch {}
  render(); renderSettings();
};

// ---------- Menu (the ☰ button) ----------
const PANELS = { main: "Menu", shopping: "Shopping list", timers: "Timers", settings: "Settings" };
let menuFromRecipe = false;   // the timers were opened from a recipe's ⏱ button
function showPanel(p) {
  for (const k of Object.keys(PANELS)) $("panel-" + k).hidden = k !== p;
  $("menu-title").textContent = PANELS[p];
  $("menu-back").hidden = p === "main";
  if (p === "shopping") renderShop();
  if (p === "timers") renderTimers();
  if (p === "settings") renderSettings();
  $("menu").scrollTop = 0;
}
function openMenu(p) {
  showPanel(p || "main");
  updateMenuCounts();
  if (!$("menu").open) $("menu").showModal();
}
const closeMenu = () => { if ($("menu").open) $("menu").close(); };
function updateMenuCounts() {
  const left = shop.filter((x) => !x.done).length;
  $("shop-n").textContent = left || "";
  $("timer-n").textContent = timers.length || "";
}
$("menu-btn").onclick = () => { menuFromRecipe = false; openMenu("main"); };
$("menu-close").onclick = closeMenu;
$("menu-back").onclick = () => showPanel("main");
$("menu").addEventListener("click", (e) => { if (e.target === $("menu")) closeMenu(); });   // tapping outside the drawer closes it
$("panel-main").onclick = async (e) => {
  const b = e.target.closest("[data-go]");
  if (!b) return;
  const go = b.dataset.go;
  if (PANELS[go]) { if (go === "timers") { menuFromRecipe = false; $("t-name").value = ""; } showPanel(go); return; }
  closeMenu();
  if ($("view-dialog").open) await closeView();
  if (go === "favorites") $("tFav").click();
  if (go === "owner") $("owner").click();
};

// ---------- Shopping list (saved on this device) ----------
const SHOP_KEY = "pantree-shopping";
let shop = [];
try { const v = JSON.parse(localStorage.getItem(SHOP_KEY)); if (Array.isArray(v)) shop = v.filter((x) => x && typeof x.text === "string"); } catch {}
const saveShop = () => { try { localStorage.setItem(SHOP_KEY, JSON.stringify(shop)); } catch {} updateMenuCounts(); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function addToShopping(btn) {
  const r = recipes.find((x) => x.id === viewingId);
  if (!r) return;
  const from = r.name + (scale !== 1 ? ` (${scaleName(scale)})` : "");
  let added = 0;
  for (const i of r.ingredients) {
    const text = scaledText(i, scale);
    if (shop.some((x) => !x.done && x.text === text && x.from === from)) continue;
    shop.push({ id: uid(), text, from, done: false });
    added++;
  }
  saveShop();
  btn.textContent = added ? `✓ Added ${added} item${added === 1 ? "" : "s"} to your shopping list` : "✓ Already on your shopping list";
  setTimeout(() => { if (btn.isConnected) btn.textContent = "🛒 Add to shopping list"; }, 2500);
}
function renderShop() {
  const groups = new Map();
  for (const x of shop) { const g = x.from || ""; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(x); }
  $("shop-list").innerHTML = [...groups].map(([g, items]) =>
    `<div class="shop-group"><span>${esc(g || "My items")}</span><button data-delgroup="${esc(g)}" aria-label="Remove all of ${esc(g || "My items")}">Remove</button></div>` +
    items.map((x) => `<div class="shop-item${x.done ? " done" : ""}"><label><input type="checkbox" data-tick="${esc(x.id)}"${x.done ? " checked" : ""}><span>${esc(x.text)}</span></label><button class="x" data-del="${esc(x.id)}" aria-label="Remove ${esc(x.text)}">✕</button></div>`).join("")
  ).join("");
  $("shop-empty").hidden = shop.length > 0;
  $("shop-actions").hidden = !shop.length;
  $("shop-clear-done").disabled = !shop.some((x) => x.done);
}
$("shop-list").onchange = (e) => {
  const id = e.target.dataset.tick;
  const x = shop.find((y) => y.id === id);
  if (!x) return;
  x.done = e.target.checked;
  saveShop();
  e.target.closest(".shop-item").classList.toggle("done", x.done);
  $("shop-clear-done").disabled = !shop.some((y) => y.done);
};
$("shop-list").onclick = (e) => {
  const del = e.target.closest("[data-del]");
  if (del) { shop = shop.filter((x) => x.id !== del.dataset.del); saveShop(); renderShop(); return; }
  const grp = e.target.closest("[data-delgroup]");
  if (grp) { shop = shop.filter((x) => (x.from || "") !== grp.dataset.delgroup); saveShop(); renderShop(); }
};
$("shop-form").onsubmit = (e) => {
  e.preventDefault();
  const text = $("shop-input").value.trim();
  if (!text) return;
  shop.push({ id: uid(), text, from: "", done: false });
  saveShop(); renderShop();
  $("shop-input").value = "";
  $("shop-input").focus();
};
$("shop-clear-done").onclick = () => { shop = shop.filter((x) => !x.done); saveShop(); renderShop(); };
$("shop-clear").onclick = () => { if (confirm("Clear the whole shopping list?")) { shop = []; saveShop(); renderShop(); } };

// ---------- Timers (saved on this device, so they keep counting if the app is closed and opened again) ----------
const TIMERS_KEY = "pantree-timers";
let timers = [];        // running or paused: { id, label, total, end } — end is null while paused, with the time left kept in left
let recentTimers = [];  // the last timers started: { label, total }
try {
  const v = JSON.parse(localStorage.getItem(TIMERS_KEY)) || {};
  if (Array.isArray(v.active)) timers = v.active.filter((t) => t && t.id && t.total > 0);
  if (Array.isArray(v.recent)) recentTimers = v.recent.filter((t) => t && t.total > 0);
} catch {}
const saveTimers = () => { try { localStorage.setItem(TIMERS_KEY, JSON.stringify({ active: timers, recent: recentTimers })); } catch {} updateMenuCounts(); };
const leftOf = (t) => (t.end ? t.end - Date.now() : t.left);
function clock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0");
}
function durationText(ms) {
  const s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return [h && h + " hr", m && m + " min", x && x + " sec"].filter(Boolean).join(" ") || "0 sec";
}
function startTimer(label, total) {
  unlockAudio();
  timers.push({ id: uid(), label, total, end: Date.now() + total });
  recentTimers = [{ label, total }, ...recentTimers.filter((t) => !(t.label === label && t.total === total))].slice(0, 8);
  saveTimers(); renderTimers(); tick();
}
const QUICK = [1, 3, 5, 10, 15, 20, 30, 45, 60];
$("t-quick").innerHTML = QUICK.map((m) => `<button type="button" class="chip" data-min="${m}">${m === 60 ? "1 hr" : m + " min"}</button>`).join("");
$("t-quick").onclick = (e) => {
  const b = e.target.closest("[data-min]");
  if (!b) return;
  const m = +b.dataset.min;
  $("t-h").value = Math.floor(m / 60) || ""; $("t-m").value = m % 60 || ""; $("t-s").value = "";
  $("t-msg").hidden = true;
  $("t-quick").querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
};
["t-h", "t-m", "t-s"].forEach((id) => $(id).addEventListener("input", () => $("t-quick").querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", false))));
$("timer-form").onsubmit = (e) => {
  e.preventDefault();
  const n = (id) => Math.max(0, Math.floor(+$(id).value || 0));
  const total = (n("t-h") * 3600 + n("t-m") * 60 + n("t-s")) * 1000;
  if (!total) { $("t-msg").textContent = "Pick a time first: tap one of the times above, or type the minutes."; $("t-msg").hidden = false; return; }
  if (total > 24 * 3600 * 1000) { $("t-msg").textContent = "A timer can be up to 24 hours."; $("t-msg").hidden = false; return; }
  $("t-msg").hidden = true;
  startTimer($("t-name").value.trim() || "Timer", total);
  ["t-h", "t-m", "t-s"].forEach((id) => ($(id).value = ""));
  if (!menuFromRecipe) $("t-name").value = "";
  $("t-quick").querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", false));
  if (menuFromRecipe) closeMenu();   // back to the recipe; its ⏱ button shows the time left
};
function renderTimers() {
  $("timer-list").innerHTML = timers.map((t) =>
    `<div class="timer${t.end ? "" : " paused"}" data-id="${esc(t.id)}"><div class="tl"><span class="name">${esc(t.label)}</span><span class="time" data-time="${esc(t.id)}">${clock(leftOf(t))}</span></div>` +
    `<button data-act="pause">${t.end ? "Pause" : "Resume"}</button><button data-act="plus">+1 min</button><button class="x" data-act="cancel" aria-label="Cancel timer ${esc(t.label)}">Cancel</button></div>`).join("");
  $("timer-none").hidden = timers.length > 0;
  $("timer-recent").innerHTML = recentTimers.map((t, i) =>
    `<div class="recent-timer"><span>${esc(t.label)}<small class="hint">${durationText(t.total)}</small></span><button data-again="${i}">↻ Start again</button></div>`).join("");
  $("timer-recent-none").hidden = recentTimers.length > 0;
}
$("timer-list").onclick = (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const t = timers.find((x) => x.id === b.closest("[data-id]").dataset.id);
  if (!t) return;
  const act = b.dataset.act;
  if (act === "pause") { if (t.end) { t.left = Math.max(0, t.end - Date.now()); t.end = null; } else { unlockAudio(); t.end = Date.now() + t.left; delete t.left; } }
  if (act === "plus") { t.total += 60000; if (t.end) t.end += 60000; else t.left += 60000; }
  if (act === "cancel") timers = timers.filter((x) => x !== t);
  saveTimers(); renderTimers(); tick();
};
$("timer-recent").onclick = (e) => {
  const b = e.target.closest("[data-again]");
  const t = b && recentTimers[+b.dataset.again];
  if (t) startTimer(t.label, t.total);
};
$("timer-open").onclick = () => {
  const r = recipes.find((x) => x.id === viewingId);
  $("t-name").value = r ? r.name : "";
  menuFromRecipe = true;
  openMenu("timers");
};
$("timer-chip").onclick = () => { menuFromRecipe = false; $("t-name").value = ""; openMenu("timers"); };

// Count down; ring when a timer reaches zero.
let ticker = 0;
function tick() {
  const now = Date.now();
  const done = timers.filter((t) => t.end && t.end <= now);
  if (done.length) { timers = timers.filter((t) => !done.includes(t)); saveTimers(); if ($("menu").open && !$("panel-timers").hidden) renderTimers(); ring(done); }
  updateTimerViews();
  if (timers.length && !ticker) ticker = setInterval(tick, 500);
  if (!timers.length && ticker) { clearInterval(ticker); ticker = 0; }
}
function updateTimerViews() {
  const next = timers.slice().sort((a, b) => (!a.end - !b.end) || leftOf(a) - leftOf(b))[0];
  const txt = next ? clock(leftOf(next)) + (timers.length > 1 ? ` +${timers.length - 1}` : "") : "";
  $("timer-chip").hidden = !next;
  $("timer-chip-time").textContent = txt;
  $("timer-open").textContent = next ? "⏱ " + txt : "⏱ Timer";
  for (const t of timers) { const el = document.querySelector(`[data-time="${CSS.escape(t.id)}"]`); if (el) el.textContent = t.end ? clock(leftOf(t)) : clock(leftOf(t)) + " paused"; }
  updateWakeLock();
}

// The alarm: a beeping sound (made in the app, so it works offline) and a vibration, until Stop is tapped (or for a minute).
let actx = null, beeping = 0, ringing = [];
function unlockAudio() {   // phones only allow sound after a tap, so get it ready whenever a timer is started
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch { actx = null; }
}
// Sound effects for tapping buttons (Settings → Sounds; off unless turned on). Made in the app, so they work offline.
function tone(freq, at, len, vol, type, endFreq) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type || "sine";
  o.frequency.setValueAtTime(freq, at);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, at + len);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g); g.connect(actx.destination);
  o.start(at); o.stop(at + len + 0.02);
}
function sfx(kind, always) {
  if (!settings.clicks && !always) return;
  unlockAudio();
  if (!actx) return;
  try {
    const t = actx.currentTime + 0.01;
    if (kind === "on") { tone(660, t, 0.09, 0.18); tone(990, t + 0.07, 0.12, 0.18); }          // turned something on (a heart, a tick)
    else if (kind === "off") { tone(700, t, 0.09, 0.15); tone(470, t + 0.07, 0.12, 0.15); }    // turned something off
    else if (kind === "add") { tone(1320, t, 0.25, 0.16, "triangle"); tone(1760, t + 0.08, 0.3, 0.12, "triangle"); }   // added to the list, timer started
    else tone(1500, t, 0.035, 0.12, "triangle", 900);                                           // a soft tap
  } catch {}
}
document.addEventListener("click", (e) => {
  if (!settings.clicks) return;
  const el = e.target.closest("button, input[type=checkbox]");
  if (!el || el.disabled || el.id === "set-clicks-try" || el.id === "set-clicks" || el.matches("[data-play]")) return;
  if (el.matches("input[type=checkbox]")) return sfx(el.checked ? "on" : "off");
  if (el.matches(".fav, #fav-detail")) return sfx(favs.has(el.dataset.fav || viewingId) ? "on" : "off");   // (runs after the heart has changed)
  if (el.matches("#add-shop, #shop-form button, #timer-form button[type=submit], [data-again]")) return sfx("add");
  sfx("tap");
});
function beep(at) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = "sine"; o.frequency.value = 880;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(0.5, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
  o.connect(g); g.connect(actx.destination);
  o.start(at); o.stop(at + 0.35);
}
// Timer sounds people can choose from (Settings → Timers). They are PanTree's own: the app makes them from simple tones
// (no recordings, no ringtones from phone makers), so they also work offline. Each plays for under 2 seconds, then repeats.
const note = (f, at, len, vol) => { tone(f, at, len, vol); tone(f * 4, at, len * 0.3, vol * 0.25); };   // a soft wooden note
const bell = (f, at, len, vol) => { tone(f, at, len, vol); tone(f * 2.76, at, len * 0.45, vol * 0.3); tone(f * 5.4, at, len * 0.2, vol * 0.12); };   // a struck metal bell
const ALARMS = {
  oven: { name: "Oven Ding", about: "ding… ding", play: (t) => [0, 0.9].forEach((d) => bell(880, t + d, 1.4, 0.3)) },
  spoon: { name: "Wooden Spoon", about: "tap-tap on a bowl", play: (t) => [[659, 0], [659, 0.14], [784, 0.36], [587, 0.6], [523, 0.84]].forEach(([f, d]) => note(f, t + d, 0.3, 0.35)) },
  kitchen: { name: "Kitchen Timer", about: "a wind-up timer's ring", play: (t) => { for (let i = 0; i < 24; i++) bell(1320, t + i * 0.05, 0.12, 0.12); } },
  lid: { name: "Pot Lid", about: "clink, clink", play: (t) => [0, 0.32, 0.9, 1.22].forEach((d) => { tone(1870, t + d, 0.35, 0.16); tone(3130, t + d, 0.22, 0.08); tone(4410, t + d, 0.12, 0.05); }) },
  glass: { name: "Glass Tap", about: "a spoon on a glass", play: (t) => [0, 0.22, 0.44].forEach((d) => { tone(2350, t + d, 0.7, 0.2); tone(5640, t + d, 0.2, 0.04); }) },
  microwave: { name: "Microwave", about: "three long beeps", play: (t) => [0, 0.55, 1.1].forEach((d) => tone(1050, t + d, 0.4, 0.18, "square")) },
  beep: { name: "Simple Beep", about: "plain and loud", play: (t) => { beep(t); beep(t + 0.4); beep(t + 0.8); } },
};
const playAlarm = (k, at) => (ALARMS[k] || ALARMS.oven).play(at);
function previewAlarm(k) { unlockAudio(); if (actx) try { playAlarm(k, actx.currentTime + 0.02); } catch {} }
function startBeeping() {
  stopBeeping();
  if (settings.sound) unlockAudio();
  let n = 0;
  const burst = () => {
    if (settings.sound && actx) { try { playAlarm(settings.alarm, actx.currentTime + 0.02); } catch {} }
    if (settings.vibrate && navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
    if (++n >= 24) stopBeeping();
  };
  burst();
  beeping = setInterval(burst, 2500);
}
function stopBeeping() { clearInterval(beeping); beeping = 0; try { navigator.vibrate && navigator.vibrate(0); } catch {} }
function ring(list) {
  ringing.push(...list);
  $("alarm-text").textContent = ringing.map((t) => `${t.label} (${durationText(t.total)})`).join("\n") + (ringing.length > 1 ? "\nare done." : "\nis done.");
  if (!$("alarm").open) $("alarm").showModal();
  startBeeping();
}
function stopAlarm() { stopBeeping(); ringing = []; if ($("alarm").open) $("alarm").close(); }
$("alarm-stop").onclick = stopAlarm;
$("alarm").addEventListener("cancel", (e) => { e.preventDefault(); stopAlarm(); });
$("alarm-plus").onclick = () => { const again = ringing.slice(); stopAlarm(); again.forEach((t) => startTimer(t.label, 60000)); };
document.addEventListener("pointerdown", () => { if (timers.length) unlockAudio(); }, { passive: true });

// Keep the screen on while cooking (a recipe is open or a timer is counting down), if the setting is on.
let wake = null, wakeBusy = false;
async function updateWakeLock() {
  const want = !!settings.awake && document.visibilityState === "visible" && ($("view-dialog").open || timers.some((t) => t.end));
  if (wakeBusy || !("wakeLock" in navigator) || want === !!wake) return;
  wakeBusy = true;
  try {
    if (want) { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); }
    else { const w = wake; wake = null; await w.release(); }
  } catch { wake = null; }
  wakeBusy = false;
}

// Restore the search (and an open recipe) from the address.
try { const sp = new URLSearchParams(location.search); $("search").value = sp.get("q") || ""; favView = sp.get("fav") === "1"; } catch {}
render();
load();
tick();
{
  const m = location.hash.match(/^#recipe=(.+)$/);
  if (m) { const id = decodeURIComponent(m[1]); history.replaceState({ recipe: id }, "", location.href); openView(id); }
}
// Keep the saved list fresh: refresh when the device reconnects or the app comes back to the front.
window.addEventListener("online", load);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  order = { ...recent };   // coming back to the app puts recently opened recipes on top
  if (navigator.onLine) load(); else render();
});
document.addEventListener("visibilitychange", () => { tick(); updateWakeLock(); });
$("view-dialog").addEventListener("close", () => updateWakeLock());
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}   // ask the browser not to clear offline data
