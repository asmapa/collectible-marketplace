import { useParams } from "react-router-dom";
import products from "../data/product";

import Breadcrumb from "../components/productDetails/Breadcrumb";
import ImageGallery from "../components/productDetails/ImageGallery";
import ProductInfo from "../components/productDetails/ProductInfo";
import PurchaseCard from "../components/productDetails/PurchaseCard";
import ProductSpecifications from "../components/productDetails/ProductSpecifications";
import ProductRelated from "../components/productDetails/ProductRelated";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1 className="text-center mt-10">Product not found</h1>;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">

  <Breadcrumb product={product} />

  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">

    {/* LEFT IMAGE */}
    <div className="lg:col-span-4">
      <div className="sticky top-24">
        <ImageGallery product={product} />
      </div>
    </div>

    {/* MIDDLE CONTENT */}
    <div className="lg:col-span-5 space-y-8">

      <ProductInfo product={product} />

      <ProductSpecifications product={product} />

      

    </div>

    {/* RIGHT PURCHASE CARD */}
    <div className="lg:col-span-3">
      <div className="sticky top-24">
        <PurchaseCard product={product} />
      </div>
    </div>

  </div>

  <ProductRelated product={product} />

</main>
  );
};

export default ProductDetails;