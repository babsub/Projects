import { HomePage } from "./pages/homepage/homepage";
import { Checkout } from "./pages/checkout/checkout";
import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import {Orders} from './pages/orders/orders'
import axios from "axios";
import { Tracking } from "./pages/tracking/tracking";
export function App() {
  const reset = async () => {
    await axios.post("/api/reset");
  };
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let fetchCart = async () => {
      let cart = await axios.get("/api/cart-items?expand=product");
      setCart(cart.data);
    };
    fetchCart();
  }, [cart]);
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="/checkout" element={<Checkout cart={cart} />} />
      <Route path="/orders" element={<Orders cart={cart} />} />
      <Route
        path="/tracking/:trackingId/:producId"
        element={<Tracking cart={cart} />}
      />
    </Routes>
  );
}
