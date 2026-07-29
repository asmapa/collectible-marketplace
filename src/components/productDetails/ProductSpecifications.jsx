const ProductSpecifications = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">
        Product Specifications
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Condition:</strong> {product.condition}
        </p>

        <p>
          <strong>Seller:</strong> {product.seller}
        </p>

        <p>
          <strong>Location:</strong> {product.location}
        </p>

        <p>
          <strong>Price:</strong> ${product.price}
        </p>

        <p>
          <strong>Product ID:</strong> #{product.id}
        </p>
      </div>
    </div>
  );
};

export default ProductSpecifications;