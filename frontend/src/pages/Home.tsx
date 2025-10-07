import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const API_BASE = import.meta.env.VITE_API_URL;
  const { add } = useCart();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then(res => res.json())
      .then((data: Product[]) => setProducts(data))
      .catch(console.error);
  }, []);

  return (
    <>
      {/* 商品一覧 */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">商品一覧</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onAdd={add} />
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;