import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import ProductListing from "./components/ProductListing";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import CartPage from "./components/CartPage";
import PaymentDetails from "./components/PaymentDetails";
import OrderSuccess from "./components/OrderSuccess";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ProductListing />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/payment" element={<PaymentDetails />} />
          <Route path="/ordersuccessfull" element={<OrderSuccess />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
