import ProductCard from "./ProductCard";

const ProductGrid = ({
  products,
  title = "Marketplace",
  view = "marketplace",
}) => {
  return (
    <section className="max-w-[1500px] mx-auto px-4 py-10">
      {title && (
        <h2 className="text-3xl font-bold text-slate-800 mb-8">
          {title}
        </h2>
      )}

      {products.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              view={view}
            />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center py-20">
          <p className="text-lg text-gray-500">
            No products found.
          </p>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;