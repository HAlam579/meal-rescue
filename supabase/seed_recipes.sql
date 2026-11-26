INSERT INTO public.recipes (
    id,
    name,
    ingredients,
    dietary_tags,
    instructions,
    cuisine,
    time_minutes,
    servings,
    image_url,
    created_by
)
OVERRIDING SYSTEM VALUE
VALUES
(
    1,
    'Spinach and Feta Omelette',
    ARRAY['Eggs', 'Spinach', 'Feta Cheese', 'Olive Oil', 'Salt','Black Pepper']::text[],
    ARRAY['vegetarian', 'gluten-free', 'halal']::text[],
    '1. Whisk the eggs in a small bowl and season with a pinch of salt and pepper.
2. Heat olive oil in a non-stick pan over medium heat.
3. Add the fresh spinach and cook until just wilted (about 1-2 minutes).
4. Pour the eggs over the spinach and let them set slightly.
5. Sprinkle crumbled feta cheese over one half of the omelette.
6. Fold the omelette in half and cook for another minute until the cheese is warm.',
    'Greek',
    15,
    1,
    'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?w=800&q=80',
    NULL
),
(
    2,
    'Tomato and Garlic Pasta',
    ARRAY['Pasta', 'Tomatoes', 'Garlic', 'Olive Oil', 'Salt','Black Pepper']::text[],
    ARRAY['vegan', 'vegetarian', 'halal']::text[],
    '1. Boil a large pot of salted water and cook the pasta according to package directions until al dente.
2. While the pasta cooks, thinly slice the garlic and heat olive oil in a large skillet over medium-low heat.
3. Sauté the garlic until fragrant and golden (do not burn it!).
4. Add the crushed tomatoes, salt, and pepper to the skillet. Simmer for 10 minutes.
5. Drain the pasta (reserving a little pasta water) and add it to the skillet.
6. Toss well, adding a splash of pasta water if needed to thicken the sauce. Serve hot.',
    'Italian',
    25,
    2,
    'https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=692&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    3,
    'Chicken and Rice Bowl',
    ARRAY['Chicken', 'Rice', 'Broccoli', 'Gluten-Free Tamari', 'Salt','Black Pepper','Honey']::text[],
    ARRAY['gluten-free', 'halal']::text[],
    '1. Cook the rice according to package instructions.
2. While the rice cooks, cut the chicken into bite-sized pieces and season with salt and pepper.
3. Heat a pan over medium-high heat and cook the chicken until golden brown and cooked through.
4. In the last few minutes of cooking, add the broccoli to the pan to steam lightly.
5. In a small bowl, mix gluten-free tamari and a little water (or honey) to make a quick sauce.
6. Assemble the bowl with rice on the bottom, topped with chicken and broccoli, and drizzle with the sauce.',
    'American',
    30,
    2,
    'https://images.unsplash.com/photo-1579619002916-88cd4c81a70c?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    4,
    'Egg and Tomato Stir Fry',
    ARRAY['Eggs', 'Tomatoes', 'Green Onions', 'Olive Oil', 'Salt', 'Black Pepper','Sugar']::text[],
    ARRAY['vegetarian', 'gluten-free', 'halal']::text[],
    '1. Whisk the eggs in a bowl. Chop the tomatoes into wedges and slice the green onions.
2. Heat oil in a wok or large skillet over medium-high heat.
3. Pour in the eggs and scramble them until just set. Remove eggs and set aside.
4. Add a little more oil to the pan and stir-fry the tomatoes until they start to soften and release their juices.
5. Return the scrambled eggs to the pan and gently mix with the tomatoes.
6. Season with salt (and a pinch of sugar if the tomatoes are tart), garnish with green onions, and serve.',
    'Chinese',
    15,
    2,
    'https://images.unsplash.com/photo-1629180052394-bedb0e4445fd?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    5,
    'Lentil and Vegetable Soup',
    ARRAY['Lentils', 'Carrots', 'Celery', 'Onion', 'Vegetable Broth', 'Tomatoes', 'Olive Oil','Salt','Black Pepper']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'halal']::text[],
    '1. Rinse the lentils and chop the carrots, celery, and onion.
2. In a large pot, sauté the onion, carrots, and celery in olive oil for 5 minutes.
3. Add the lentils, vegetable broth, and tomatoes. Bring to a boil.
4. Reduce heat and simmer for 25-30 minutes until lentils are tender.
5. Season with salt and pepper to taste.',
    'Middle Eastern',
    40,
    4,
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800',
    NULL
),
(
    6,
    'Grilled Lemon Herb Chicken',
    ARRAY['Chicken Breast', 'Lemon', 'Garlic', 'Olive Oil', 'Rosemary', 'Thyme', 'Salt','Black Pepper']::text[],
    ARRAY['gluten-free', 'halal', 'high-protein']::text[],
    '1. Whisk together lemon juice, minced garlic, olive oil, chopped rosemary, and thyme.
2. Marinate the chicken breasts in the mixture for at least 15 minutes.
3. Preheat the grill or grill pan to medium-high heat.
4. Grill chicken for 6-7 minutes per side, until cooked through.
5. Let rest for 5 minutes before slicing.',
    'Mediterranean',
    25,
    2,
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80',
    NULL
),
(
    7,
    'Avocado Toast with Egg',
    ARRAY['Bread', 'Avocado', 'Egg', 'Salt', 'Pepper', 'Chili Flakes']::text[],
    ARRAY['vegetarian', 'high-protein']::text[],
    '1. Toast a slice of bread until golden brown.
2. Mash half an avocado with a fork and spread it on the toast.
3. Fry or poach an egg to your liking.
4. Place the egg on top of the avocado.
5. Sprinkle with salt, pepper, and chili flakes.',
    'Australian',
    10,
    1,
    'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80',
    NULL
),
(
    8,
    'Beef and Broccoli Stir-Fry',
    ARRAY['Beef Strips', 'Broccoli', 'Soy Sauce', 'Ginger', 'Garlic', 'Cornstarch', 'Oil']::text[],
    ARRAY['halal', 'high-protein']::text[],
    '1. Toss the beef strips in cornstarch.
2. Heat oil in a wok or large skillet over high heat.
3. Sear the beef until browned, then remove and set aside.
4. Stir-fry broccoli, ginger, and garlic for 3-4 minutes.
5. Return beef to the pan, add soy sauce, and cook for another 2 minutes until sauce thickens.',
    'Chinese',
    25,
    3,
    'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80',
    NULL
),
(
    9,
    'Chickpea Curry (Chana Masala)',
    ARRAY['Chickpeas', 'Canned Tomatoes', 'Onion', 'Curry Powder', 'Coconut Milk', 'Rice', 'Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'halal']::text[],
    '1. Sauté chopped onion in a large pan until soft.
2. Add curry powder and cook for 1 minute to release flavors.
3. Add canned tomatoes, coconut milk, and drained chickpeas.
4. Simmer for 15-20 minutes until the sauce thickens.
5. Serve hot over cooked rice.',
    'Indian',
    35,
    4,
    'https://images.unsplash.com/photo-1736680056470-948527554276?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    10,
    'Classic Caprese Salad',
    ARRAY['Tomatoes', 'Fresh Mozzarella', 'Fresh Basil', 'Olive Oil', 'Balsamic Glaze', 'Salt', 'Black Pepper']::text[],
    ARRAY['vegetarian', 'gluten-free', 'quick']::text[],
    '1. Slice the tomatoes and fresh mozzarella into thick rounds.
2. Arrange them on a plate, alternating tomato and mozzarella slices.
3. Tuck fresh basil leaves between the slices.
4. Drizzle generously with olive oil and balsamic glaze.
5. Sprinkle with salt and cracked black pepper just before serving.',
    'Italian',
    10,
    2,
    'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&q=80',
    NULL
),
(
    11,
    'Quick Beef Tacos',
    ARRAY['Ground Beef', 'Taco Seasoning', 'Corn Tortillas', 'Shredded Lettuce', 'Diced Tomatoes', 'Cheddar Cheese']::text[],
    ARRAY['halal', 'quick']::text[],
    '1. Brown the ground beef in a skillet over medium-high heat.
2. Add taco seasoning and a splash of water. Simmer for 5 minutes.
3. Warm the corn tortillas in a dry pan for 30 seconds per side.
4. Fill the tortillas with the seasoned beef.
5. Top with lettuce, tomatoes, and shredded cheese. Serve immediately.',
    'Mexican',
    20,
    4,
    'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?q=80&w=1194&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    12,
    'Japanese Miso Soup',
    ARRAY['Miso Paste', 'Tofu', 'Dried Wakame Seaweed', 'Green Onions', 'Water', 'Vegan Dashi Powder']::text[],
    ARRAY['vegan', 'vegetarian', 'quick']::text[],
    '1. Bring 4 cups of water to a gentle simmer and dissolve the vegan dashi powder.
2. Add the dried wakame and cubed tofu. Simmer for 2 minutes.
3. Turn off the heat. In a small bowl, whisk the miso paste with a little hot broth until smooth.
4. Stir the miso mixture back into the pot.
5. Garnish with sliced green onions and serve hot.',
    'Japanese',
    15,
    2,
    'https://images.unsplash.com/photo-1680137248903-7af5d51a3350?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    13,
    'Greek Chicken Souvlaki',
    ARRAY['Chicken Breast', 'Greek Yogurt', 'Lemon', 'Garlic', 'Oregano', 'Pita Bread', 'Cucumber', 'Olive Oil']::text[],
    ARRAY['halal', 'high-protein']::text[],
    '1. Cut chicken into cubes. Marinate in yogurt, lemon juice, minced garlic, and oregano for 15 minutes.
2. Thread the chicken onto skewers.
3. Grill or pan-fry the skewers over medium-high heat for 8-10 minutes, turning occasionally.
4. Warm the pita bread.
5. Serve the chicken inside the pita with sliced cucumber and extra yogurt sauce.',
    'Greek',
    30,
    2,
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80',
    NULL
),
(
    14,
    'Vietnamese Summer Rolls',
    ARRAY['Rice Paper Wrappers', 'Shrimp', 'Vermicelli Noodles', 'Carrots', 'Cucumber', 'Fresh Mint', 'Peanut Butter', 'Gluten-Free Tamari']::text[],
    ARRAY['gluten-free', 'quick']::text[],
    '1. Cook the vermicelli noodles according to package instructions, then rinse with cold water.
2. Julienne the carrots and cucumber. Cook the shrimp.
3. Dip a rice paper wrapper in warm water for 5 seconds and lay it flat.
4. Place noodles, veggies, mint, and shrimp in the center. Fold the sides in and roll tightly.
5. Mix peanut butter with warm water and a splash of gluten-free tamari for a quick dipping sauce.',
    'Vietnamese',
    25,
    2,
    'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80',
    NULL
),
(
    15,
    'Spicy Spanish Garlic Shrimp (Gambas al Ajillo)',
    ARRAY['Shrimp', 'Garlic', 'Olive Oil', 'Chili Flakes', 'Parsley', 'Lemon', 'Bread']::text[],
    ARRAY['halal', 'quick']::text[],
    '1. Peel and devein the shrimp. Mince the garlic.
2. Heat a generous amount of olive oil in a skillet over medium heat.
3. Add the garlic and chili flakes. Sauté for 1 minute until fragrant.
4. Increase heat, add the shrimp, and cook for 2-3 minutes per side until pink.
5. Squeeze fresh lemon juice over the top, garnish with parsley, and serve with crusty bread.',
    'Spanish',
    15,
    2,
    'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=800&q=80',
    NULL
),
(
    16,
    'Indian Chickpea Salad (Chana Chaat)',
    ARRAY['Canned Chickpeas', 'Red Onion', 'Tomato', 'Cilantro', 'Lemon Juice', 'Chaat Masala']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'quick']::text[],
    '1. Drain and rinse the chickpeas. Finely chop the red onion, tomato, and cilantro.
2. In a large bowl, combine the chickpeas, onion, and tomato.
3. Squeeze fresh lemon juice over the mixture.
4. Sprinkle with chaat masala (or a mix of cumin, coriander, and salt) and toss well.
5. Garnish with cilantro and serve fresh.',
    'Indian',
    10,
    2,
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    NULL
),
(
    17,
    'Korean Beef Bibimbap (Quick Version)',
    ARRAY['Ground Beef', 'Cooked Rice', 'Spinach', 'Carrots', 'Eggs', 'Soy Sauce', 'Sesame Oil']::text[],
    ARRAY['halal', 'high-protein']::text[],
    '1. Cook the ground beef in a pan with soy sauce and sesame oil until browned.
2. Sauté the shredded carrots and spinach quickly in the same pan.
3. Divide cooked rice between bowls.
4. Arrange the beef and veggies on top of the rice.
5. Fry the eggs sunny-side up and place one on top of each bowl. Mix everything together before eating.',
    'Korean',
    25,
    2,
    'https://images.unsplash.com/photo-1741295017668-c8132acd6fc0?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    18,
    'French Ratatouille',
    ARRAY['Eggplant', 'Zucchini', 'Bell Pepper', 'Onion', 'Tomato', 'Olive Oil', 'Herbs de Provence']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free']::text[],
    '1. Chop all vegetables into bite-sized cubes.
2. In a large pot, sauté the onion and bell pepper in olive oil until soft.
3. Add the eggplant and zucchini. Cook for 5 minutes.
4. Add the tomatoes and herbs. Cover and simmer for 20 minutes, stirring occasionally.
5. Serve hot on its own or as a side dish.',
    'French',
    45,
    4,
    'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?q=80&w=1070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    19,
    'Thai Coconut Veggie Curry',
    ARRAY['Coconut Milk', 'Vegan Red Curry Paste', 'Broccoli', 'Bell Pepper', 'Tofu', 'Jasmine Rice']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'halal']::text[],
    '1. Cook the jasmine rice according to package instructions.
2. In a large skillet, heat a splash of oil and fry the vegan red curry paste for 1 minute.
3. Slowly pour in the coconut milk and whisk until smooth.
4. Add the chopped tofu, broccoli, and bell pepper. Simmer for 10-15 minutes until veggies are tender.
5. Serve the curry over the hot rice.',
    'Thai',
    30,
    4,
    'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80',
    NULL
),
(
    20,
    'Chicken Karahi',
    ARRAY['Chicken', 'Tomatoes', 'Ginger', 'Garlic', 'Green Chilies', 'Cumin Powder', 'Coriander Powder', 'Oil', 'Salt','Fresh Coriander']::text[],
    ARRAY['halal', 'gluten-free', 'high-protein']::text[],
    '1. Heat oil in a wok (karahi) and sauté the chicken pieces until they change color.
2. Add minced ginger and garlic, and sauté for another minute.
3. Add chopped tomatoes and cook until they break down and release their juices.
4. Stir in cumin powder, coriander powder, and salt. Cook until the oil separates from the masala.
5. Add sliced green chilies and a splash of water if needed. Cover and simmer until the chicken is cooked through.
6. Garnish with fresh ginger slivers and coriander leaves. Serve with naan or rice.',
    'Pakistani',
    40,
    4,
    'https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    21,
    'Chana Masala',
    ARRAY['Chickpeas', 'Onion', 'Tomatoes', 'Ginger', 'Garlic', 'Garam Masala', 'Turmeric', 'Cilantro', 'Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'halal']::text[],
    '1. Sauté chopped onions in oil until golden brown.
2. Add ginger-garlic paste and cook for a minute until fragrant.
3. Add chopped tomatoes, turmeric, and garam masala. Cook until the tomatoes are soft.
4. Add the drained chickpeas and a little water. Simmer for 15-20 minutes.
5. Mash a few chickpeas with the back of a spoon to thicken the gravy.
6. Garnish with fresh cilantro and serve with rice or roti.',
    'Pakistani',
    35,
    4,
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
    NULL
),
(
    22,
    'Aloo Keema',
    ARRAY['Ground Beef', 'Potatoes', 'Onion', 'Tomatoes', 'Ginger', 'Garlic', 'Cumin', 'Coriander', 'Oil','Fresh Coriander']::text[],
    ARRAY['halal', 'gluten-free', 'high-protein']::text[],
    '1. Heat oil in a pan and sauté onions until soft.
2. Add ginger, garlic, cumin, and coriander powder. Sauté for 1 minute.
3. Add the ground beef and cook until browned.
4. Add chopped tomatoes and cook until the moisture evaporates.
5. Add diced potatoes and a cup of water. Cover and simmer until the potatoes are tender.
6. Garnish with fresh coriander and serve with roti.',
    'Pakistani',
    45,
    4,
    'https://images.unsplash.com/photo-1680529669043-9a7777b798bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    23,
    'Daal Tarka',
    ARRAY['Red Lentils', 'Onion', 'Tomatoes', 'Garlic', 'Cumin Seeds', 'Turmeric', 'Red Chili Powder', 'Oil','Salt']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'halal']::text[],
    '1. Boil the red lentils in water with turmeric and salt until soft and mushy.
2. In a separate pan, heat oil and fry cumin seeds until they crackle.
3. Add chopped onions and sauté until golden.
4. Add garlic, tomatoes, and red chili powder. Cook until the tomatoes are soft.
5. Pour this "tarka" (tempered oil mixture) over the cooked lentils and stir well.
6. Serve hot with rice or roti.',
    'Pakistani',
    30,
    3,
    'https://images.unsplash.com/photo-1605909388460-74ec8b204127?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    24,
    'Chicken Tikka',
    ARRAY['Chicken', 'Yogurt', 'Lemon Juice', 'Tikka Masala', 'Ginger', 'Garlic', 'Red Chili Powder', 'Mint Chutney','Onion']::text[],
    ARRAY['halal', 'gluten-free', 'high-protein']::text[],
    '1. In a bowl, mix yogurt, lemon juice, ginger, garlic, red chili powder, and tikka masala.
2. Score the chicken pieces and coat them thoroughly in the marinade.
3. Let the chicken marinate for at least 30 minutes (overnight is best).
4. Thread the chicken onto skewers.
5. Grill or bake at 400°F (200°C) for 15-20 minutes, turning halfway through, until slightly charred and cooked through.
6. Serve with mint chutney and sliced onions.',
    'Pakistani',
    30,
    4,
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
    NULL
),
(
    25,
    'Jollof Rice',
    ARRAY['Rice', 'Tomato Paste', 'Bell Peppers', 'Onion', 'Scotch Bonnet', 'Thyme', 'Curry Powder', 'Chicken Broth', 'Oil','Salt']::text[],
    ARRAY['halal', 'gluten-free']::text[],
    '1. Blend the bell peppers, onion, and scotch bonnet into a smooth paste.
2. Fry tomato paste in hot oil for 3 minutes, then add the blended pepper mix and fry until the oil separates.
3. Stir in curry powder, thyme, and salt.
4. Add washed rice and chicken broth. Stir well, cover, and simmer on low heat for 25-30 minutes until the rice is cooked and fluffy.
5. Fluff with a fork and serve.',
    'Nigerian',
    50,
    6,
    'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800',
    NULL
),
(
    26,
    'Feijoada (Black Bean Stew)',
    ARRAY['Black Beans', 'Pork Sausage', 'Bacon', 'Onion', 'Garlic', 'Bay Leaves', 'Orange']::text[],
    ARRAY['high-protein', 'gluten-free']::text[],
    '1. Soak the black beans overnight (or use canned beans for a quick version).
2. In a large pot, brown the sausage and bacon. Remove and set aside.
3. Sauté onions and garlic in the same pot, then add the beans, meats, and bay leaves.
4. Cover with water and simmer for at least 1 hour (or 20 minutes if using canned beans).
5. Add a squeeze of orange juice at the end to brighten the flavors. Serve with rice.',
    'Brazilian',
    80,
    6,
    'https://images.unsplash.com/photo-1591386767153-987783380885?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    27,
    'Shakshuka',
    ARRAY['Eggs', 'Canned Tomatoes', 'Bell Pepper', 'Onion', 'Garlic', 'Cumin', 'Paprika', 'Feta Cheese', 'Olive Oil']::text[],
    ARRAY['vegetarian', 'gluten-free', 'halal', 'quick']::text[],
    '1. Sauté chopped onion and bell pepper in a skillet until soft.
2. Add garlic, cumin, and paprika. Cook for 1 minute.
3. Pour in the canned tomatoes and simmer for 10 minutes until thickened.
4. Make small wells in the sauce and crack the eggs into them.
5. Cover and cook for 5-8 minutes until the eggs are set. Top with crumbled feta.',
    'Israeli',
    25,
    3,
    'https://images.unsplash.com/photo-1590412200988-a436970781fa?w=800&q=80',
    NULL
),
(
    28,
    'Falafel Wrap',
    ARRAY['Canned Chickpeas', 'Garlic', 'Parsley', 'Cumin', 'Flour', 'Pita Bread', 'Tahini', 'Lettuce', 'Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'halal']::text[],
    '1. Blend chickpeas, garlic, parsley, cumin, and flour in a food processor until it forms a coarse paste.
2. Shape into small patties.
3. Fry in hot oil for 3-4 minutes until golden brown and crispy.
4. Warm the pita bread and spread with tahini sauce.
5. Add lettuce and the falafel, roll up, and serve.',
    'Lebanese',
    30,
    3,
    'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800',
    NULL
),
(
    29,
    'Peruvian Ceviche',
    ARRAY['Sushi-Grade White Fish', 'Lime Juice', 'Red Onion', 'Cilantro', 'Aji Amarillo Paste', 'Sweet Potato', 'Salt']::text[],
    ARRAY['gluten-free', 'quick']::text[],
    '1. Cut the fish into small cubes and place in a bowl.
2. Pour freshly squeezed lime juice over the fish (enough to cover it). Leave it to marinate in the refrigerator for 10-15 minutes. The lime juice will change the texture of the fish but does not make raw fish risk-free.
3. Mix in thinly sliced red onion, chopped cilantro, and aji amarillo paste.
4. Season with salt.
5. Serve immediately with boiled sweet potato on the side. Use fish suitable for raw consumption and keep it refrigerated until serving.',
    'Peruvian',
    20,
    2,
    'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=800&q=80',
    NULL
),
(
    30,
    'Borscht (Beet Soup)',
    ARRAY['Beets', 'Cabbage', 'Potatoes', 'Carrots', 'Onion', 'Vegetable Broth', 'Sour Cream', 'Fresh Dill','Olive Oil']::text[],
    ARRAY['vegetarian', 'gluten-free']::text[],
    '1. Sauté chopped onion and grated carrots in a large pot.
2. Add grated beets and cook for 5 minutes.
3. Add chopped potatoes, shredded cabbage, and vegetable broth.
4. Bring to a boil, then simmer for 30 minutes until the vegetables are tender.
5. Serve hot with a dollop of sour cream and fresh dill.',
    'Ukrainian',
    50,
    6,
    'https://images.unsplash.com/photo-1526401363794-c96708fb8089?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    31,
    'Chicken Shawarma',
    ARRAY['Chicken Thighs', 'Yogurt', 'Lemon Juice', 'Garlic', 'Cumin', 'Coriander', 'Turmeric', 'Pita Bread', 'Lettuce','Tomatoes','Garlic Sauce']::text[],
    ARRAY['halal', 'high-protein']::text[],
    '1. Mix yogurt, lemon juice, garlic, and spices in a bowl.
2. Add chicken thighs and marinate for at least 30 minutes.
3. Pan-fry or bake the chicken at 400°F (200°C) for 20 minutes until cooked through and slightly charred.
4. Slice the chicken thinly.
5. Serve in warm pita bread with garlic sauce, lettuce, and tomatoes.',
    'Syrian',
    35,
    4,
    'https://images.unsplash.com/photo-1728657824680-f2ab468f5578?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    32,
    'Garlic Butter Shrimp Pasta',
    ARRAY['Pasta', 'Shrimp', 'Garlic', 'Butter', 'Heavy Cream', 'Parmesan Cheese', 'Parsley']::text[],
    ARRAY['quick']::text[],
    '1. Cook pasta according to package instructions.
2. In a large skillet, melt butter and sauté minced garlic for 1 minute.
3. Add shrimp and cook for 2-3 minutes per side until pink.
4. Pour in heavy cream and bring to a gentle simmer.
5. Toss in the cooked pasta and parmesan cheese. Garnish with parsley.',
    'Italian',
    20,
    2,
    'https://images.unsplash.com/photo-1709096723102-327e4187cc15?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    33,
    'Chicken Satay with Peanut Sauce',
    ARRAY['Chicken', 'Gluten-Free Tamari', 'Turmeric', 'Peanut Butter', 'Coconut Milk', 'Garlic', 'Lime']::text[],
    ARRAY['halal', 'gluten-free', 'high-protein']::text[],
    '1. Marinate chicken strips in gluten-free tamari, turmeric, and minced garlic for 15 minutes.
2. Thread onto skewers and grill for 3-4 minutes per side.
3. For the sauce: whisk peanut butter, coconut milk, a splash of gluten-free tamari, and lime juice in a small saucepan over low heat until smooth.
4. Serve the skewers with the peanut sauce.',
    'Indonesian',
    25,
    4,
    'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80',
    NULL
),
(
    34,
    'Hawaiian Poke Bowl',
    ARRAY['Sushi Rice', 'Sushi-Grade Fresh Tuna', 'Soy Sauce', 'Sesame Oil', 'Avocado', 'Cucumber', 'Edamame']::text[],
    ARRAY['high-protein', 'quick']::text[],
    '1. Cook the sushi rice and let it cool slightly.
2. Cut sushi-grade fresh tuna into cubes and toss with soy sauce and sesame oil.
3. Assemble the bowls: place rice at the bottom.
4. Top with the marinated tuna, sliced avocado, cucumber, and edamame.
5. Use tuna suitable for raw consumption and keep it refrigerated until serving.
6. Drizzle with extra sesame oil and serve.',
    'Hawaiian',
    15,
    2,
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800',
    NULL
),
(
    35,
    'Single-Serve Mac and Cheese',
    ARRAY['Elbow Macaroni', 'Milk', 'Cheddar Cheese', 'Butter', 'Flour', 'Salt', 'Pepper']::text[],
    ARRAY['vegetarian']::text[],
    '1. Boil a small pot of salted water and cook the macaroni until tender. Drain.
2. In the same pot, melt 1 tablespoon of butter. Whisk in 1 tablespoon of flour to make a paste.
3. Slowly pour in 1/2 cup of milk while whisking until smooth.
4. Stir in 1/2 cup of shredded cheddar cheese until melted.
5. Add the cooked macaroni back to the pot and stir to coat. Season with salt and pepper.',
    'American',
    15,
    1,
    'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?q=80&w=800',
    NULL
),
(
    36,
    'Quick Egg Fried Rice',
    ARRAY['Cooked Rice', 'Egg', 'Frozen Peas', 'Soy Sauce', 'Sesame Oil', 'Green Onions']::text[],
    ARRAY['vegetarian', 'quick']::text[],
    '1. Heat a splash of sesame oil in a skillet over medium-high heat.
2. Add 1 cup of leftover cooked rice and fry for 2 minutes.
3. Push the rice to the side and crack an egg into the pan. Scramble the egg.
4. Mix the egg and rice together. Add a handful of frozen peas.
5. Drizzle with soy sauce and stir-fry for another minute. Top with sliced green onions.',
    'Chinese',
    10,
    1,
    'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800',
    NULL
),
(
    37,
    'Personal Quesadilla',
    ARRAY['Flour Tortilla', 'Shredded Cheese', 'Black Beans', 'Salsa', 'Butter']::text[],
    ARRAY['vegetarian', 'quick']::text[],
    '1. Spread a thin layer of butter on one side of the tortilla.
2. Place the tortilla butter-side down in a skillet over medium heat.
3. Sprinkle half the cheese over the tortilla, add a scoop of black beans and a spoonful of salsa, then top with the remaining cheese.
4. Fold the tortilla in half and cook for 2-3 minutes per side until golden brown and the cheese is melted.
5. Slice and serve.',
    'Mexican',
    10,
    1,
    'https://images.unsplash.com/photo-1618040996337-56904b7850b9?q=80&w=800',
    NULL
),
(
    38,
    'Single-Serve Chicken Caesar Wrap',
    ARRAY['Large Tortilla', 'Cooked Chicken Breast', 'Romaine Lettuce', 'Halal Caesar Dressing', 'Parmesan Cheese']::text[],
    ARRAY['quick', 'high-protein', 'halal']::text[],
    '1. Slice half a cooked chicken breast into strips.
2. Toss the chicken and chopped romaine lettuce with Caesar dressing in a bowl.
3. Lay a large tortilla flat and spoon the chicken and lettuce mixture into the center.
4. Sprinkle with parmesan cheese.
5. Fold the sides of the tortilla in and roll it up tightly.',
    'Mediterranean',
    5,
    1,
    'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800',
    NULL
),
(
    39,
    'Tomato Basil Omelette',
    ARRAY['Eggs', 'Cherry Tomatoes', 'Fresh Basil', 'Olive Oil', 'Salt', 'Black Pepper']::text[],
    ARRAY['vegetarian', 'gluten-free', 'halal', 'quick']::text[],
    '1. Whisk 2-3 eggs with a pinch of salt and pepper.
2. Heat a little olive oil in a non-stick pan over medium heat.
3. Slice a few cherry tomatoes in half and sauté them for 1 minute.
4. Pour the eggs over the tomatoes.
5. When almost set, sprinkle with fresh basil leaves, fold in half, and serve.',
    'Italian',
    10,
    1,
    'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?q=80&w=800',
    NULL
),
(
    40,
    'Single-Serve Garlic Parmesan Pasta',
    ARRAY['Spaghetti', 'Butter', 'Garlic', 'Vegetarian Parmesan Cheese', 'Parsley']::text[],
    ARRAY['vegetarian', 'quick']::text[],
    '1. Boil a small pot of salted water and cook a portion of spaghetti.
2. While the pasta cooks, melt 1 tablespoon of butter in a pan and sauté 1 minced garlic clove until fragrant.
3. Reserve a splash of pasta water, then drain the spaghetti.
4. Add the spaghetti to the pan with the garlic butter and a splash of pasta water.
5. Toss with grated vegetarian Parmesan cheese and chopped parsley. Serve hot.',
    'Italian',
    15,
    1,
    'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800',
    NULL
),
(
    51,
    'Crispy Chickpea Snack Bites',
    ARRAY['Chickpeas', 'Olive Oil', 'Paprika', 'Garlic Powder', 'Cumin', 'Salt']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free']::text[],
    '1. Preheat the oven to 200°C. 2. Drain and rinse the chickpeas, then pat them completely dry with a clean tea towel. 3. Place the chickpeas in a bowl and add the olive oil, paprika, garlic powder, cumin and salt. Mix until evenly coated. 4. Spread the chickpeas across a baking tray in a single layer. 5. Roast for 25–30 minutes, shaking the tray halfway through, until golden and crispy. 6. Allow to cool slightly before serving.',
    'Mediterranean',
    35,
    2,
    'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    52,
    'Hummus and Roasted Vegetable Sandwich',
    ARRAY['Vegan Bread', 'Hummus', 'Bell Pepper', 'Zucchini', 'Red Onion', 'Olive Oil', 'Lettuce']::text[],
    ARRAY['vegan', 'vegetarian']::text[],
    '1. Preheat the oven to 200°C. 2. Slice the bell pepper, zucchini and red onion into thin strips. 3. Place the vegetables on a baking tray, drizzle with olive oil and roast for 15–20 minutes until tender. 4. Toast the bread if desired. 5. Spread a generous layer of hummus over one slice of bread. 6. Add the roasted vegetables and fresh lettuce. 7. Top with the second slice of bread, cut in half and serve.',
    'Mediterranean',
    25,
    1,
    'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    53,
    'Three-Bean Tomato Soup',
    ARRAY['Kidney Beans', 'Cannellini Beans', 'Black Beans', 'Canned Tomatoes', 'Onion', 'Garlic', 'Vegetable Broth', 'Paprika', 'Olive Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'high-protein']::text[],
    '1. Drain and rinse the kidney beans, cannellini beans and black beans. 2. Finely chop the onion and garlic. 3. Heat a little olive oil in a large saucepan over medium heat. 4. Add the onion and cook for 4–5 minutes until softened. 5. Add the garlic and paprika and cook for another minute. 6. Stir in the canned tomatoes, vegetable broth and all three types of beans. 7. Bring to the boil, then reduce the heat and simmer for 20 minutes. 8. Season to taste and serve warm.',
    'Mexican',
    35,
    4,
    'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    54,
    'Lentil and Cucumber Salad',
    ARRAY['Green Lentils', 'Cucumber', 'Cherry Tomatoes', 'Red Onion', 'Fresh Parsley', 'Lemon Juice', 'Olive Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'high-protein']::text[],
    '1. Rinse the green lentils and cook according to the packet instructions until tender. 2. Drain the lentils and allow them to cool. 3. Dice the cucumber, halve the cherry tomatoes and finely chop the red onion. 4. Roughly chop the fresh parsley. 5. Add the cooled lentils, cucumber, tomatoes, red onion and parsley to a large bowl. 6. Drizzle with lemon juice and olive oil. 7. Mix everything together, season to taste and serve.',
    'Mediterranean',
    25,
    2,
    'https://images.unsplash.com/photo-1702650657375-934239d8b472?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    55,
    'Sweet Potato and Black Bean Wrap',
    ARRAY['Sweet Potato', 'Black Beans', 'Gluten-Free Tortilla Wrap', 'Red Onion', 'Cumin', 'Paprika', 'Lime Juice']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free']::text[],
    '1. Preheat the oven to 200°C. 2. Peel and dice the sweet potato into small cubes. 3. Place the sweet potato on a baking tray, drizzle with olive oil and season with cumin and paprika. 4. Roast for 20–25 minutes until tender and lightly golden. 5. Drain and rinse the black beans. 6. Finely chop the red onion. 7. Warm the tortilla wrap and add the roasted sweet potato, black beans and red onion. 8. Squeeze over the lime juice, fold the wrap and serve.',
    'Mexican',
    35,
    2,
    'https://images.unsplash.com/photo-1666819615040-eff5e52c778a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    56,
    'Garlic Mushroom Toast',
    ARRAY['Vegan Bread', 'Mushrooms', 'Garlic', 'Olive Oil', 'Fresh Parsley', 'Salt', 'Black Pepper']::text[],
    ARRAY['vegan', 'vegetarian']::text[],
    '1. Clean the mushrooms and slice them. 2. Finely chop the garlic and fresh parsley. 3. Heat olive oil in a frying pan over medium heat. 4. Add the mushrooms and cook for 5–7 minutes until softened and golden. 5. Add the garlic and cook for another minute, stirring regularly. 6. Season with salt and black pepper. 7. Stir through the fresh parsley. 8. Toast the bread and spoon the garlic mushrooms over each slice. 9. Serve immediately.',
    'British',
    15,
    2,
    'https://images.unsplash.com/photo-1708725741805-390cb4f3319f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    57,
    'Carrot and Coriander Soup',
    ARRAY['Carrots', 'Onion', 'Garlic', 'Vegetable Broth', 'Fresh Coriander', 'Ground Coriander', 'Olive Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free']::text[],
    '1. Peel and chop the carrots into small pieces. 2. Finely chop the onion and garlic. 3. Heat olive oil in a large saucepan over medium heat. 4. Add the onion and cook for 4–5 minutes until softened. 5. Add the garlic and ground coriander and cook for another minute. 6. Add the carrots and vegetable broth. Bring to the boil, then reduce the heat and simmer for 20–25 minutes until the carrots are tender. 7. Blend the soup until smooth using a hand blender. 8. Stir through the fresh coriander and season to taste. 9. Serve warm.',
    'British',
    35,
    4,
    'https://images.unsplash.com/photo-1605909388460-74ec8b204127?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    58,
    'Greek Chickpea Salad',
    ARRAY['Chickpeas', 'Cucumber', 'Cherry Tomatoes', 'Red Onion', 'Kalamata Olives', 'Fresh Parsley', 'Lemon Juice', 'Olive Oil']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free', 'high-protein']::text[],
    '1. Drain and rinse the chickpeas. 2. Dice the cucumber and halve the cherry tomatoes. 3. Thinly slice the red onion and halve the Kalamata olives. 4. Roughly chop the fresh parsley. 5. Add the chickpeas, cucumber, tomatoes, red onion, olives and parsley to a large bowl. 6. Drizzle with lemon juice and olive oil. 7. Toss everything together until well combined. 8. Season to taste and serve immediately or chill before serving.',
    'Greek',
    15,
    2,
    'https://images.unsplash.com/photo-1688923131207-395f1f519ab8?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    59,
    'Cheese and Tomato Toastie',
    ARRAY['Bread', 'Cheddar Cheese', 'Tomato', 'Butter', 'Black Pepper']::text[],
    ARRAY['vegetarian']::text[],
    '1. Slice the tomato into thin rounds. 2. Grate or thinly slice the cheddar cheese. 3. Butter one side of each slice of bread. 4. Place one slice of bread butter-side down in a frying pan or sandwich toaster. 5. Add the cheddar cheese and tomato slices. 6. Season with black pepper. 7. Place the second slice of bread on top with the buttered side facing outwards. 8. Cook over medium heat for 3–4 minutes on each side until the bread is golden and the cheese has melted. 9. Cut in half and serve warm.',
    'British',
    10,
    1,
    'https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=1254&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
),
(
    60,
    'Banana Oat Bites',
    ARRAY['Banana', 'Certified Gluten-Free Rolled Oats', 'Peanut Butter', 'Cinnamon']::text[],
    ARRAY['vegan', 'vegetarian', 'gluten-free']::text[],
    '1. Preheat the oven to 180°C and line a baking tray with baking paper. 2. Mash the banana in a mixing bowl until smooth. 3. Add the rolled oats, peanut butter and cinnamon. 4. Mix until all the ingredients are combined into a thick mixture. 5. Scoop small portions onto the baking tray and shape them into bite-sized rounds. 6. Flatten each round slightly with the back of a spoon. 7. Bake for 12–15 minutes until lightly golden and firm. 8. Allow to cool before serving.',
    'American',
    20,
    2,
    'https://images.unsplash.com/photo-1573653333959-ef3461b049c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    NULL
);

-- Add ingredient quantities to the 50 preloaded recipes

UPDATE public.recipes AS r
SET ingredient_quantities = v.ingredient_quantities
FROM (
    VALUES
    (1, '{"Eggs":"2","Salt":"To taste","Spinach":"30g","Olive Oil":"1 tsp","Feta Cheese":"30g","Black Pepper":"To taste"}'::jsonb),
    (2, '{"Salt":"To taste","Pasta":"200g","Garlic":"2 cloves","Tomatoes":"400g","Olive Oil":"2 tbsp","Black Pepper":"To taste"}'::jsonb),
    (3, '{"Rice":"150g","Salt":"To taste","Honey":"1 tbsp (optional)","Chicken":"300g","Broccoli":"150g","Black Pepper":"To taste","Gluten-Free Tamari":"2 tbsp"}'::jsonb),
    (4, '{"Eggs":"4","Salt":"To taste","Sugar":"A pinch (optional)","Tomatoes":"3 medium","Olive Oil":"1 tbsp","Black Pepper":"To taste","Green Onions":"2"}'::jsonb),
    (5, '{"Salt":"To taste","Onion":"1","Celery":"2 stalks","Carrots":"2","Lentils":"300g","Tomatoes":"400g","Olive Oil":"1 tbsp","Black Pepper":"To taste","Vegetable Broth":"1 litre"}'::jsonb),
    (6, '{"Salt":"To taste","Lemon":"1","Thyme":"1 tsp","Garlic":"2 cloves","Rosemary":"1 tsp","Olive Oil":"2 tbsp","Black Pepper":"To taste","Chicken Breast":"2 (approximately 300–350g)"}'::jsonb),
    (7, '{"Egg":"1","Salt":"To taste","Bread":"1 slice","Pepper":"To taste","Avocado":"1/2","Chili Flakes":"1/4 tsp"}'::jsonb),
    (8, '{"Oil":"1 tbsp","Garlic":"2 cloves","Ginger":"1 tbsp, grated","Broccoli":"300g","Soy Sauce":"3 tbsp","Cornstarch":"1 tbsp","Beef Strips":"300g"}'::jsonb),
    (9, '{"Oil":"1 tbsp","Rice":"200g","Onion":"1","Chickpeas":"2 x 400g cans, drained","Coconut Milk":"400ml","Curry Powder":"2 tbsp","Canned Tomatoes":"400g"}'::jsonb),
    (10, '{"Salt":"To taste","Tomatoes":"2 large","Olive Oil":"2 tbsp","Fresh Basil":"A handful","Black Pepper":"To taste","Balsamic Glaze":"1 tbsp","Fresh Mozzarella":"125g"}'::jsonb),
    (11, '{"Ground Beef":"500g","Taco Seasoning":"2 tbsp","Corn Tortillas":"8","Shredded Lettuce":"100g","Diced Tomatoes":"2 medium","Cheddar Cheese":"100g"}'::jsonb),
    (12, '{"Miso Paste":"2 tbsp","Tofu":"150g","Dried Wakame Seaweed":"1 tbsp","Green Onions":"2","Water":"1 litre","Vegan Dashi Powder":"1 tsp"}'::jsonb),
    (13, '{"Chicken Breast":"300g","Greek Yogurt":"100g","Lemon":"1","Garlic":"2 cloves","Oregano":"1 tsp","Pita Bread":"2","Cucumber":"1/2","Olive Oil":"1 tbsp"}'::jsonb),
    (14, '{"Rice Paper Wrappers":"8","Shrimp":"200g","Vermicelli Noodles":"100g","Carrots":"1","Cucumber":"1/2","Fresh Mint":"A small handful","Peanut Butter":"2 tbsp","Gluten-Free Tamari":"1 tbsp"}'::jsonb),
    (15, '{"Shrimp":"300g","Garlic":"4 cloves","Olive Oil":"4 tbsp","Chili Flakes":"1/2 tsp","Parsley":"2 tbsp, chopped","Lemon":"1/2","Bread":"4 slices"}'::jsonb),
    (16, '{"Canned Chickpeas":"1 x 400g can, drained","Red Onion":"1/2","Tomato":"1 medium","Cilantro":"A small handful","Lemon Juice":"2 tbsp","Chaat Masala":"1 tsp"}'::jsonb),
    (17, '{"Ground Beef":"250g","Cooked Rice":"300g","Spinach":"100g","Carrots":"2","Eggs":"2","Soy Sauce":"2 tbsp","Sesame Oil":"1 tbsp"}'::jsonb),
    (18, '{"Eggplant":"1 large","Zucchini":"2 medium","Bell Pepper":"1","Onion":"1","Tomato":"3 medium","Olive Oil":"3 tbsp","Herbs de Provence":"1 tsp"}'::jsonb),
    (19, '{"Coconut Milk":"400ml","Vegan Red Curry Paste":"2 tbsp","Broccoli":"1 small head","Bell Pepper":"1","Tofu":"300g","Jasmine Rice":"300g"}'::jsonb),
    (20, '{"Chicken":"800g","Tomatoes":"3 medium","Ginger":"1 tbsp, grated","Garlic":"4 cloves","Green Chilies":"2","Cumin Powder":"1 tsp","Coriander Powder":"2 tsp","Oil":"3 tbsp","Salt":"To taste","Fresh Coriander":"A small handful"}'::jsonb),
    (21, '{"Chickpeas":"2 x 400g cans, drained","Onion":"2","Tomatoes":"3 medium","Ginger":"1 tbsp, grated","Garlic":"3 cloves","Garam Masala":"1 tsp","Turmeric":"1/2 tsp","Cilantro":"A small handful","Oil":"2 tbsp"}'::jsonb),
    (22, '{"Ground Beef":"500g","Potatoes":"3 medium","Onion":"1 large","Tomatoes":"2 medium","Ginger":"1 tbsp, grated","Garlic":"3 cloves","Cumin":"1 tsp","Coriander":"1 tsp","Oil":"3 tbsp","Fresh Coriander":"A small handful"}'::jsonb),
    (23, '{"Red Lentils":"250g","Onion":"1 large","Tomatoes":"2 medium","Garlic":"4 cloves","Cumin Seeds":"1 tsp","Turmeric":"1/2 tsp","Red Chili Powder":"1/2 tsp","Oil":"3 tbsp","Salt":"To taste"}'::jsonb),
    (24, '{"Chicken":"800g","Yogurt":"150g","Lemon Juice":"2 tbsp","Tikka Masala":"2 tbsp","Ginger":"1 tbsp, grated","Garlic":"3 cloves","Red Chili Powder":"1/2 tsp","Mint Chutney":"4 tbsp","Onion":"1"}'::jsonb),
    (25, '{"Rice":"500g","Tomato Paste":"3 tbsp","Bell Peppers":"2","Onion":"1 large","Scotch Bonnet":"1","Thyme":"1 tsp","Curry Powder":"2 tsp","Chicken Broth":"750ml","Oil":"4 tbsp","Salt":"To taste"}'::jsonb),
    (26, '{"Black Beans":"500g dried or 3 x 400g cans, drained","Pork Sausage":"300g","Bacon":"150g","Onion":"1 large","Garlic":"4 cloves","Bay Leaves":"2","Orange":"1"}'::jsonb),
    (27, '{"Eggs":"3","Canned Tomatoes":"400g","Bell Pepper":"1","Onion":"1","Garlic":"2 cloves","Cumin":"1 tsp","Paprika":"1 tsp","Feta Cheese":"50g","Olive Oil":"1 tbsp"}'::jsonb),
    (28, '{"Canned Chickpeas":"2 x 400g cans, drained","Garlic":"2 cloves","Parsley":"A small bunch","Cumin":"1 tsp","Flour":"2 tbsp","Pita Bread":"3","Tahini":"3 tbsp","Lettuce":"A handful","Oil":"For frying"}'::jsonb),
    (29, '{"Sushi-Grade White Fish":"300g","Lime Juice":"120ml","Red Onion":"1/2","Cilantro":"A small handful","Aji Amarillo Paste":"1 tbsp","Sweet Potato":"1 medium","Salt":"To taste"}'::jsonb),
    (30, '{"Beets":"500g","Cabbage":"200g","Potatoes":"2 medium","Carrots":"2","Onion":"1","Vegetable Broth":"1.5 litres","Sour Cream":"4 tbsp","Fresh Dill":"A small handful","Olive Oil":"2 tbsp"}'::jsonb),
    (31, '{"Chicken Thighs":"800g","Yogurt":"150g","Lemon Juice":"2 tbsp","Garlic":"4 cloves","Cumin":"1 tsp","Coriander":"1 tsp","Turmeric":"1/2 tsp","Pita Bread":"4","Lettuce":"A handful","Tomatoes":"2 medium","Garlic Sauce":"4 tbsp"}'::jsonb),
    (32, '{"Pasta":"200g","Shrimp":"200g","Garlic":"3 cloves","Butter":"30g","Heavy Cream":"150ml","Parmesan Cheese":"40g","Parsley":"2 tbsp, chopped"}'::jsonb),
    (33, '{"Chicken":"600g","Gluten-Free Tamari":"3 tbsp","Turmeric":"1 tsp","Peanut Butter":"4 tbsp","Coconut Milk":"200ml","Garlic":"3 cloves","Lime":"1"}'::jsonb),
    (34, '{"Sushi Rice":"150g","Sushi-Grade Fresh Tuna":"200g","Soy Sauce":"2 tbsp","Sesame Oil":"1 tsp","Avocado":"1","Cucumber":"1/2","Edamame":"100g"}'::jsonb),
    (35, '{"Elbow Macaroni":"75g","Milk":"120ml","Cheddar Cheese":"60g","Butter":"1 tbsp","Flour":"1 tbsp","Salt":"To taste","Pepper":"To taste"}'::jsonb),
    (36, '{"Cooked Rice":"1 cup","Egg":"1","Frozen Peas":"30g","Soy Sauce":"1 tbsp","Sesame Oil":"1 tsp","Green Onions":"1"}'::jsonb),
    (37, '{"Flour Tortilla":"1 large","Shredded Cheese":"50g","Black Beans":"50g","Salsa":"2 tbsp","Butter":"1 tsp"}'::jsonb),
    (38, '{"Large Tortilla":"1","Cooked Chicken Breast":"1/2 breast","Romaine Lettuce":"A handful","Halal Caesar Dressing":"2 tbsp","Parmesan Cheese":"15g"}'::jsonb),
    (39, '{"Eggs":"2–3","Cherry Tomatoes":"5–6","Fresh Basil":"A few leaves","Olive Oil":"1 tsp","Salt":"To taste","Black Pepper":"To taste"}'::jsonb),
    (40, '{"Spaghetti":"75g","Butter":"1 tbsp","Garlic":"1 clove","Vegetarian Parmesan Cheese":"20g","Parsley":"1 tbsp, chopped"}'::jsonb),
    (51, '{"Chickpeas":"1 x 400g can, drained","Olive Oil":"1 tbsp","Paprika":"1 tsp","Garlic Powder":"1/2 tsp","Cumin":"1/2 tsp","Salt":"To taste"}'::jsonb),
    (52, '{"Vegan Bread":"2 slices","Hummus":"3 tbsp","Bell Pepper":"1/2","Zucchini":"1/2","Red Onion":"1/4","Olive Oil":"1 tsp","Lettuce":"A handful"}'::jsonb),
    (53, '{"Kidney Beans":"1 x 400g can, drained","Cannellini Beans":"1 x 400g can, drained","Black Beans":"1 x 400g can, drained","Canned Tomatoes":"400g","Onion":"1","Garlic":"3 cloves","Vegetable Broth":"750ml","Paprika":"1 tsp","Olive Oil":"1 tbsp"}'::jsonb),
    (54, '{"Green Lentils":"150g","Cucumber":"1/2","Cherry Tomatoes":"150g","Red Onion":"1/4","Fresh Parsley":"2 tbsp, chopped","Lemon Juice":"2 tbsp","Olive Oil":"1 tbsp"}'::jsonb),
    (55, '{"Sweet Potato":"1 medium","Black Beans":"1 x 400g can, drained","Gluten-Free Tortilla Wrap":"2","Red Onion":"1/2","Cumin":"1 tsp","Paprika":"1 tsp","Lime Juice":"1 tbsp"}'::jsonb),
    (56, '{"Vegan Bread":"2 slices","Mushrooms":"150g","Garlic":"2 cloves","Olive Oil":"1 tbsp","Fresh Parsley":"1 tbsp, chopped","Salt":"To taste","Black Pepper":"To taste"}'::jsonb),
    (57, '{"Carrots":"500g","Onion":"1","Garlic":"2 cloves","Vegetable Broth":"1 litre","Fresh Coriander":"A small handful","Ground Coriander":"1 tsp","Olive Oil":"1 tbsp"}'::jsonb),
    (58, '{"Chickpeas":"1 x 400g can, drained","Cucumber":"1/2","Cherry Tomatoes":"150g","Red Onion":"1/4","Kalamata Olives":"50g","Fresh Parsley":"1 tbsp, chopped","Lemon Juice":"1 tbsp","Olive Oil":"1 tbsp"}'::jsonb),
    (59, '{"Bread":"2 slices","Cheddar Cheese":"40g","Tomato":"1/2","Butter":"1 tsp","Black Pepper":"To taste"}'::jsonb),
    (60, '{"Banana":"1","Certified Gluten-Free Rolled Oats":"80g","Peanut Butter":"2 tbsp","Cinnamon":"1/2 tsp"}'::jsonb)
) AS v(id, ingredient_quantities)
WHERE r.id = v.id;

-- Reset the identity sequence so future recipe IDs
-- continue after the highest inserted ID.

SELECT setval(
    pg_get_serial_sequence('public.recipes', 'id'),
    COALESCE((SELECT MAX(id) FROM public.recipes), 1),
    EXISTS (SELECT 1 FROM public.recipes)
);
