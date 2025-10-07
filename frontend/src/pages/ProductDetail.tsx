import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Product } from "../types";
import { useCart } from '../context/CartContext';
import RelativeCard from '../components/RelativeCard';
import Review from "../components/Review";
import { formatCurrency } from '../utils/currency';

type ReviewType = {
  id: number;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { add } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<ReviewType[]>([]);
  const [activeTab, setActiveTab] = useState<"description" | "reviews" | "shipping">("description");
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<"S" | "M" | "L">("M"); // デフォルトM
  const API_BASE = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_BASE}/products/${id}`)
      .then(res => res.json())
      .then((data: Product) => setProduct(data))
      .catch(console.error);
  }, [id]);

  // /api/products
  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then(res => res.json())
      .then((data: Product[]) => setProducts(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/reviews/${id}`)
      .then(res => res.json())
      .then((data: ReviewType[]) => setReviews(data))
      .catch(console.error);
  }, [product]);

  if (!product) {
   return <p>読み込み中...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* 左：商品画像ギャラリー */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          className="rounded-2xl shadow-lg w-full"
        />
      </div>

      {/* 右：商品情報 */}
      <div className="flex flex-col gap-6 w-full max-w-md">
        {/* 商品情報 */}
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.subtitle}</p>
          <p className="text-3xl font-bold mb-4 text-red-600">{formatCurrency(product.price)}</p>
          <p className="text-green-600 font-semibold">在庫あり</p>
        </div>

        {/* サイズ */}
        <div className="flex items-center gap-3 mt-4">
          <label>サイズ</label>
          {["S", "M", "L"].map((s) => (
            <button
              key={s}
              className={`px-4 py-2 rounded-lg border font-semibold transition 
              ${size === s ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"}`}
              onClick={() => setSize(s as "S" | "M" | "L")}>
              {s}
            </button>
          ))}
        </div>

        {/* 数量 */}
        <div className="flex items-center justify-between gap-3 rounded-lg p-2">
          <label className="whitespace-nowrap">数量</label>

          <div className="flex items-center border rounded-lg overflow-hidden w-full">
            <button
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-center"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}>
              −
            </button>
            <span className="flex-1 text-center font-semibold">{quantity}</span>
            <button
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-center"
              onClick={() => setQuantity(q => q + 1)}>
              ＋
            </button>
          </div>
        </div>

        {/* カートボタン */}
        <button
          className="px-4 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          onClick={() => {
            add(product, quantity)
          }}>
          カートに追加
        </button>
      </div>

      {/* タブ */}
      <div className="md:col-span-2 mt-10">
        {/* タブヘッダ */}
        <div className="border-b flex gap-6">
          <button
           className={`pb-2 mb-2 transition-all ${
            activeTab === "description"
            ? "border-b-2 border-blue-600 text-blue-600 font-bold"
            : "text-gray-500 text-base"
            }`}
           onClick={() => setActiveTab("description")}>商品説明</button>
          <button 
           className={`pb-2 mb-2 transition-all ${
            activeTab === "reviews"
            ? "border-b-2 border-blue-600 text-blue-600 font-bold"
            : "text-gray-500 text-base"
            }`}
            onClick={() => setActiveTab("reviews")}>レビュー</button>
          <button
           className={`pb-2 mb-2 transition-all ${
            activeTab === "shipping"
            ? "border-b-2 border-blue-600 text-blue-600 font-bold"
            : "text-gray-500 text-base"
            }`}
           onClick={() => setActiveTab("shipping")}>配送情報</button>
        </div>

        {/* タブ内容 */}
        <div className="mt-4 text-gray-700 text-left">
          {/* 商品説明 */}
          {activeTab === "description" && <p>{product.description}</p>}

          {/* レビュー */}
          {activeTab === "reviews" && (
            <>
              {reviews.length === 0 ? (
                <p className="text-gray-600">レビューはまだありません。</p>
              ) : (
                reviews.map((r) => (
                  <Review
                    key={r.id}
                    author={r.author}
                    rating={r.rating}
                    comment={r.comment}
                    date={new Date(r.created_at).toLocaleDateString()} // 日付整形
                  />
                ))
              )}
            </>
          )}            

          {/* 配送情報 */}
          {activeTab === "shipping" && (
            <div>
              <p>通常 3〜5 営業日で発送します。</p>
              <p>返品は到着から7日以内にご連絡ください。</p>
            </div>
          )}
        </div>
      </div>

      {/* 関連商品 */}
      <div className="md:col-span-2 mt-8 flex flex-col items-center justify-center">
        <h2 className="text-xl font-bold mb-8">関連商品</h2>

        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {products
            .filter((p) => p.id !== product.id)
            .map((p) => (
              <RelativeCard key={p.id} product={p} />
            ))}
        </div>
      </div>
  </div>
  );
};

export default ProductDetail;
