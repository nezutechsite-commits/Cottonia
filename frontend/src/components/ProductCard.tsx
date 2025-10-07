import type { Product } from '../types';
import { formatCurrency } from '../utils/currency';
import { Link } from "react-router-dom";

type Props = {
  product: Product;
  onAdd: (p: Product) => void;
};

const ProductCard = ({ product, onAdd }: Props) => {
  return (
    <div className="rounded-2xl border shadow-sm overflow-hidden bg-white flex flex-col hover:shadow-md transition w-56">
      {/* 商品画像 */}
      {product.image && (
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover cursor-pointer"
          />
        </Link>
      )}

      {/* 商品情報 */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-base font-semibold">{product.name}</h3>
        
        {/* 下部（価格 + ボタン） */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-bold">{formatCurrency(product.price)}</span>
          <button
            onClick={() => onAdd(product)}
            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition">
            カートに追加
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
