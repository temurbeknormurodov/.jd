import { Routes, Route } from "react-router-dom";
import ProtectedPage from "./components/ProtectedPage"; 
import HomePage from "./pages/homepage";
import LoginPage from "./pages/loginpage";
import ProductsPage from "./pages/ProductsPage";
import ProfilePage from "./pages/profile";
import SingleProduct from "./pages/singleProduct";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Главная */}
        <Route path="/" element={<HomePage />} />

        {/* Логин */}
        <Route path="/login" element={<LoginPage />} />

        {/* Продукты */}
        <Route path="/products" element={<ProductsPage />} />

        {/* Один продукт */}
        <Route path="/product/:id" element={<SingleProduct />} />

        {/* Профиль (защищённая страница) */}
        <Route
          path="/profile"
          element={
            <ProtectedPage>
              <ProfilePage />
            </ProtectedPage>
          }
        />
      </Routes>
    </>
  );
}

export default App;
