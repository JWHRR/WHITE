// Menu transcribed faithfully from the house menu (prices in TND).
// Edit freely — the Menu component renders whatever is here.

export type MenuItem = {
  name: string;
  description?: string;
  price: string; // string to allow variants like "38 / 48 / 42"
  variants?: { label: string; price: string }[];
};

export type MenuCategory = {
  id: string;
  title: string;
  kicker?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "bowls",
    title: "Bowls",
    kicker: "Nourishing & bright",
    items: [
      {
        name: "Vegetarian Bowl",
        description: "Bulgur base, avocado, spinach, cucumber, kefta",
        price: "22",
      },
      {
        name: "Mexican Bowl",
        description:
          "Rice base, guacamole, peppers, carrot, corn, red beans, grilled chicken, cheese sauce",
        price: "26",
      },
      {
        name: "Thai Bowl",
        description:
          "Rice base, carrot, peppers, sirloin, red cabbage, broccoli, peanut sauce",
        price: "28",
      },
    ],
  },
  {
    id: "salads",
    title: "Les Salades",
    kicker: "Garden & sea",
    items: [
      {
        name: "Salade César",
        description:
          "Mixed leaves, tomato, grilled chicken, croutons, grana, caesar dressing, grilled beef bacon",
        price: "18",
      },
      {
        name: "Salade de Poulet Avocat",
        description: "Chicken, avocado, baby mozzarella, raspberry vinaigrette",
        price: "25",
      },
      {
        name: "Salade de Chèvre Chaud Panée",
        description:
          "Rocket, breaded goat cheese, raspberry vinaigrette, pita chips",
        price: "26",
      },
      {
        name: "Salade Burrata Pêche",
        description:
          "Rocket, grilled peach, cherry tomato, burrata, pesto, walnuts",
        price: "32",
      },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    kicker: "To share",
    items: [
      {
        name: "Potato Cheese Balls",
        description: "3 pcs · tartare sauce",
        price: "12",
      },
      {
        name: "Mozza Sticks",
        description: "3 pcs · tomato basil sauce",
        price: "13",
      },
      {
        name: "Chicken Nuggets",
        description: "6 pcs · spicy sauce, ketchup",
        price: "18",
      },
      {
        name: "Spicy Chicken Wings",
        description: "6 pcs · spicy sauce, ketchup",
        price: "22",
      },
      { name: "Frites", price: "4.5" },
      { name: "Potatoes", price: "6" },
    ],
  },
  {
    id: "pasta",
    title: "Pâtes",
    kicker: "House pasta",
    items: [
      { name: "Spaghetti Bolognese", price: "20" },
      { name: "Penne Puttanesca", price: "22" },
      {
        name: "Penne Poulet Panné",
        description: "Spinach, pesto, blue cheese",
        price: "28",
      },
      {
        name: "Penne au Saumon",
        description: "Sauce rosé",
        price: "28",
      },
      {
        name: "Spaghetti Faux Filet",
        description: "Truffle sauce",
        price: "38",
      },
      { name: "Spaghetti Fruits de Mer", price: "39" },
    ],
  },
  {
    id: "plates",
    title: "Les Plats",
    kicker: "From the kitchen",
    items: [
      {
        name: "Émincé de Poulet",
        description:
          "Baby potatoes, rocket, cherry tomato, classic vinaigrette, rice, chicken & mushroom cream",
        price: "22",
      },
      {
        name: "Émincé de Bœuf",
        description:
          "Baby potatoes, rocket, cherry tomato, rice, sirloin & mushroom cream",
        price: "28",
      },
      {
        name: "Filet de Daurade au Guacamole",
        description: "Guacamole, sea bream fillet, pita chips",
        price: "35",
      },
      {
        name: "Filet de Bœuf",
        description: "Choose your finish",
        price: "38",
        variants: [
          { label: "Grilled", price: "38" },
          { label: "Truffle", price: "48" },
          { label: "Pepper", price: "42" },
        ],
      },
      {
        name: "Suprême de Poulet Grillé",
        description:
          "Baby potatoes, rocket, cherry tomato, rice, grilled chicken supreme, melted mozzarella",
        price: "22",
      },
      {
        name: "Brochette de Bœuf",
        description:
          "Baby potatoes, rocket, cherry tomato, rice, beef skewer, chimichurri",
        price: "22",
      },
      {
        name: "Brochette de Poulet",
        description:
          "Baby potatoes, rocket, cherry tomato, rice, peanut chicken skewer, peanut-butter yogurt sauce",
        price: "28",
      },
      {
        name: "Plat Poulet Panné",
        description:
          "Baby potatoes, rocket, cherry tomato, rice, panko chicken, melted mozzarella",
        price: "24",
      },
    ],
  },
];
