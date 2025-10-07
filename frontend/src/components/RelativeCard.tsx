import type { Product } from '../types';
import { formatCurrency } from '../utils/currency';
import { Link } from "react-router-dom";

type Props = {
  product: Product;
};

const RelativeCard = ({ product }: Props) => {
  return (
    <div className="rounded-2xl border shadow-sm overflow-hidden bg-white flex flex-col hover:shadow-md transition w-56">

      {/* 商品画像 */}
      <Link to={`/products/${product.id}`} className="block">
         {/* 商品画像 */}
         {product.image && (
            <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover cursor-pointer"
          />
         )}

         {/* 商品情報 */}
         <div className="p-4 flex flex-col gap-2 flex-1">
            <h3 className="text-base font-semibold truncate">{product.name}</h3>    
            <div className="mt-auto">
               <span className="font-bold">{formatCurrency(product.price)}</span>
            </div>
         </div>
      </Link>

    </div>
  );
};

export default RelativeCard;
