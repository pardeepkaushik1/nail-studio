// Homepage content: featured designs, services, products, and studio gallery.
export type GalleryItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type ServiceItem = {
  title: string;
  mobileTitle: string;
  icon: "extensions" | "manicure" | "brush" | "sparkles";
  price: string;
};

export type ProductItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type StudioGalleryItem = Pick<GalleryItem, "image" | "alt">;

// These are Stitch reference images and sample content. Replace them with the
// nail artist's real work, services and products before the website goes live.
export const featuredDesigns: GalleryItem[] = [
  {
    title: "Micro-French Nails",
    description:
      "A soft, clean look with a sheer base and delicate French tips.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    alt: "Micro-French nail design on a sheer milky pink base",
  },
  {
    title: "Pearl Bridal Nails",
    description:
      "A luminous finish with delicate details for a special occasion.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    alt: "Pearl bridal nails with delicate floral nail art",
  },
  {
    title: "Rose-Gold Aura",
    description:
      "A soft blush gradient with fine metallic accents and subtle art.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_ToU7uUhc1jFDqJh8Rp-lujSLbrug3m9eMC5K_l5bg&s=10",
    alt: "Rose-gold aura nail art with botanical details",
  },
  {
    title: "Blush Ombre",
    description:
      "A seamless fade from soft blush to a delicate, natural-looking tip.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfzMmZBpya2XL82Zu-91ngUbE7cruUM_t4YNhCtEsThw&s=10",
    alt: "Soft blush ombre nail design",
  },
];

export const services: ServiceItem[] = [
  {
    title: "Gel Nail Extensions",
    mobileTitle: "Gel Extensions",
    icon: "extensions",
    price: "From ₹599",
  },
  {
    title: "Manicure & Nail Care",
    mobileTitle: "Manicure",
    icon: "manicure",
    price: "From ₹699",
  },
  {
    title: "Custom Nail Art",
    mobileTitle: "Custom Art",
    icon: "brush",
    price: "From ₹899",
  },
  {
    title: "Nail Art Add-On",
    mobileTitle: "Art Add-On",
    icon: "sparkles",
    price: "From ₹1199",
  },
];

export const products: ProductItem[] = [
  {
    title: "Nail Polish",
    description:
      "Explore shades and finishes selected for your nail-care routine.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe9embsuiiR6SscuzdIPplk6OYzxajIa_pnHKVFYIwYw&s",
    alt: "Blush nail polish bottle",
  },
  {
    title: "Cuticle Oil",
    description: "A simple addition to your daily cuticle-care routine.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpNcfr0899cprrEh7g_87yE3D5Sc2ElXLlbCAeKQ9VsSDhBO4WHF7n3xk&s=10",
    alt: "Cuticle oil bottle",
  },
  {
    title: "Press-On Nail Set",
    description:
      "Reusable nail sets in styles that can be tailored to your taste.",
    image:
      "https://m.media-amazon.com/images/I/51034x+fY4L._AC_UF1000,1000_QL80_.jpg",
    alt: "Handmade press-on nail set in a gift box",
  },
  {
    title: "Nail Care Kit",
    description:
      "A handy collection of essentials for maintaining your nails at home.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLi-XCzw-35aaCMRCTPAKYXlLVRZktOJVwJuHgBJvk_Q&s=10",
    alt: "Nail care kit in a blush pouch",
  },
];

export const studioGallery: StudioGalleryItem[] = [
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlBkkdQtahXn51ypE_4NlYo1VzrOR33O7NjdsemorAgQ&s=10",
    alt: "Minimal nude oval nail design",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkiCp5aZH06m2i-XQrJFMPcKpAD9PLfDygrMQ9xHpPQ&s=10",
    alt: "Glossy dusty rose manicure",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfzMmZBpya2XL82Zu-91ngUbE7cruUM_t4YNhCtEsThw&s=10",
    alt: "Soft blush ombre nail design",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_ToU7uUhc1jFDqJh8Rp-lujSLbrug3m9eMC5K_l5bg&s=10",
    alt: "Pearl bridal nail art",
  },
];
