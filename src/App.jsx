import { Routes, Route } from "react-router-dom";

import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import CategoryBar from "./components/layout/CategoryBar";
import Community from "./pages/Community";
import Marketplace from "./pages/Marketplace";
import ProductDetails from "./pages/ProductDetails";
import MyCollection from "./pages/MyCollection";
import Footer from "./components/layout/Footer";
import PostDetails from "./components/community/PostDetails";
function App() {
  return (
    <div className="bg-slate-100 min-h-screen">

      <div className="sticky top-0 z-50">
  <TopBar />
  <Navbar />
  <CategoryBar />
</div>

      <Routes>
        <Route path="/" element={<Marketplace />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/collection" element={<MyCollection />} />
         <Route path="/community" element={<Community />} />
          <Route path="/community/:id" element={<PostDetails />} />
      </Routes>
      <Footer/>

    </div>
  );
}

export default App;