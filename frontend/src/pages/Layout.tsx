import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useState } from "react";
import CartPanel from "../components/CartPanel";

const Layout = () => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      {/* ヘッダー */}
      <Header onCartOpen={() => setCartOpen(true)} />

      {/* ページごとの中身 */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* カートパネルが開いたら背景操作不可にするオーバーレイ */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-40 bg-transparent pointer-events-auto"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* カートパネル */}
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Layout;
