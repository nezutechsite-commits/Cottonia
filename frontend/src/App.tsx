import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import './App.css'
import { UserAuthProvider } from "./context/UserAuthContext";
import ProductDetail from "./pages/ProductDetail"
import Layout from "./pages/Layout";
import PaySuccess from "./pages/PaySuccess"
import PayCancel from "./pages/PayCancel";

const basename = import.meta.env.VITE_BASENAME;

const App = () => (
  <UserAuthProvider>
    <CartProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/success" element={<PaySuccess />} />
            <Route path="/cancel" element={<PayCancel />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </UserAuthProvider>
  );

export default App;
