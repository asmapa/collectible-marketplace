import ProductCard from "../marketplace/ProductCard";
import products from "../../data/product";

const ProductRelated = ({ product }) => {
  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Related Products
      </h2>

      {relatedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">
          No related products found.
        </p>
      )}
    </div>
  );
};

export default ProductRelated;