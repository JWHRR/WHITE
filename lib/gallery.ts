// Curated gallery — sequenced as a visual story, not a dump.
// Aspect spans create an editorial, asymmetric grid.

export type GalleryImage = {
  src: string;
  alt: string;
  span: "tall" | "wide" | "square";
};

export const gallery: GalleryImage[] = [
  {
    src: "/images/cocktails.jpg",
    alt: "Three sunlit signature cocktails on a terrace at White, Sidi Bou Said",
    span: "wide",
  },
  {
    src: "/images/milkshake.jpg",
    alt: "Chocolate freakshake crowned with a doughnut, held in the afternoon sun",
    span: "tall",
  },
  {
    src: "/images/eggs-benedict.jpg",
    alt: "Eggs Benedict over golden waffles on a blue-rimmed plate",
    span: "square",
  },
  {
    src: "/images/french-toast.jpg",
    alt: "Berry-glazed French toast with mint and blueberries",
    span: "square",
  },
  {
    src: "/images/burrata.jpg",
    alt: "Burrata with cherry tomatoes, basil and toasted bread",
    span: "tall",
  },
  {
    src: "/images/breakfast.jpg",
    alt: "Signature White breakfast spread with coffee on a warm wood table",
    span: "wide",
  },
  {
    src: "/images/burgers.jpg",
    alt: "Two house burgers lifted over their plates",
    span: "square",
  },
  {
    src: "/images/chocolate-dessert.jpg",
    alt: "Chocolate dessert bowl with a centre of vanilla cream",
    span: "square",
  },
];
