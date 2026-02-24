import { db } from "../lib/db";
import { products } from "../lib/db/schema";

const sampleProducts = [
  {
    name: "Nike Air Force 1 '07",
    description:
      "The Nike Air Force 1 '07 is a timeless classic that blends style and comfort. Featuring a durable leather upper and Air-Sole unit, this iconic silhouette delivers all-day cushioning for a smooth, comfortable ride.",
    price: "90.00",
    brand: "Nike",
    category: "Lifestyle",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae3c13142/air-force-1-07-shoes-WrLlWX.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/9a696953-1b43-4a1e-86b9-8e3a54ac7fb1/air-force-1-07-shoes-WrLlWX.png",
    ],
    sizes: ["6", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
  },
  {
    name: "Nike Air Max 270",
    description:
      "The Nike Air Max 270 features Nike's biggest heel Air unit yet, delivering all-day comfort. The bold design showcases the large Air unit and a mixed-material upper for a modern, sporty look.",
    price: "150.00",
    brand: "Nike",
    category: "Lifestyle",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/42c8d1e1-de51-4b4c-8f71-f0f9e0ce0854/air-max-270-shoes-2V5C4p.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/5d3b64de-8d06-48ab-b4b5-79e4e5a84e7f/air-max-270-shoes-2V5C4p.png",
    ],
    sizes: ["6", "7", "8", "9", "10", "11", "12", "13"],
  },
  {
    name: "Air Jordan 1 Retro High OG",
    description:
      "The Air Jordan 1 Retro High OG recreates the iconic design that started it all. Premium leather upper, Air-Sole unit, and the classic Wings logo make this a must-have for sneaker enthusiasts and basketball fans alike.",
    price: "180.00",
    brand: "Jordan",
    category: "Basketball",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/c4b7e4b4-f4c1-4b73-8c57-5e4e6a4fcd5a/air-jordan-1-retro-high-og-shoes.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/d2e3a4b5-f5c2-4c84-9d68-6f5f7b5ged6b/air-jordan-1-retro-high-og-shoes.png",
    ],
    sizes: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
  },
  {
    name: "Nike React Infinity Run Flyknit 3",
    description:
      "Designed to help reduce injury and keep you on the run, the Nike React Infinity Run Flyknit 3 features more foam and an improved upper for a secure and stable ride. The React foam midsole delivers a smooth, cushioned feel.",
    price: "160.00",
    brand: "Nike",
    category: "Running",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/a5c6d7e8-g6d3-4d95-ae79-7g6g8c6hfe7c/react-infinity-run-flyknit-3-road-running-shoes.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/b6d7e8f9-h7e4-5ea6-bf8a-8h7h9d7igf8d/react-infinity-run-flyknit-3-road-running-shoes.png",
    ],
    sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "11"],
  },
  {
    name: "Nike Dunk Low Retro",
    description:
      "Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and classic team colors. Its padded, low-cut collar lets you hit the court in comfort and style.",
    price: "110.00",
    brand: "Nike",
    category: "Lifestyle",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/c7e8f9g1-i8f5-5fb7-cg9b-9i8i1e8jhg9e/dunk-low-retro-shoes.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/d8f9g1h2-j9g6-6gc8-dh1c-1j9j2f9kih1f/dunk-low-retro-shoes.png",
    ],
    sizes: ["5", "6", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
  },
  {
    name: "Nike Air Max 90",
    description:
      "Lace up and feel the legacy. The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle outsole, stitched overlays, and classic TPU accents. The Max Air cushioning delivers all-day comfort.",
    price: "120.00",
    brand: "Nike",
    category: "Lifestyle",
    images: [
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/e9g1h2i3-k1h7-7hd9-ei2d-2k1k3g1lji2g/air-max-90-shoes.png",
      "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/f1h2i3j4-l2i8-8ie1-fj3e-3l2l4h2mkj3h/air-max-90-shoes.png",
    ],
    sizes: ["6", "7", "8", "9", "9.5", "10", "10.5", "11", "12", "13"],
  },
];

async function seed() {
  console.log("Seeding products...");
  await db.delete(products);
  await db.insert(products).values(sampleProducts);
  console.log(`Successfully seeded ${sampleProducts.length} products.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
