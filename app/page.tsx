import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";

export default async function Home() {
  const allProducts = await db.select().from(products);

  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold mb-8">Nike Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProducts.map((product) => (
          <div key={product.id} className="border rounded-xl p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
              {product.category}
            </p>
            <h2 className="text-lg font-bold mb-1">{product.name}</h2>
            <p className="text-sm text-gray-500 mb-3 line-clamp-2">
              {product.description}
            </p>
            <p className="text-base font-semibold">${product.price}</p>
            <p className="text-xs text-gray-400 mt-1">
              Sizes: {product.sizes.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
