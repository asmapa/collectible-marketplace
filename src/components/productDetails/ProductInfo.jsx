const ProductInfo = ({ product }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        {product.title}
      </h1>

      <p className="text-gray-500 mt-2">
        {product.category}
      </p>

      <p className="text-4xl font-bold text-indigo-600 mt-5">
        ${product.price}
      </p>

      <div className="mt-5 space-y-2">
        <p>
          <strong>Condition:</strong> {product.condition}
        </p>

        <p>
          <strong>Seller:</strong> {product.seller}
        </p>

        <p>
          <strong>Location:</strong> {product.location}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold text-lg">
          Description
        </h3>

        <p className="text-gray-600 mt-2 leading-7">
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;