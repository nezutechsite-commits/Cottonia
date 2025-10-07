import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';
import { useCheckout } from "../checkout/checkout"

type Props = {
  open: boolean;
  onClose: () => void;
};

const CartPanel = ({ open, onClose }: Props) => {
  const { state, inc, dec, remove, clear, total } = useCart();
  const { checkout } = useCheckout();

  return (
    <div
      className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl transition-transform duration-300 z-50
      ${open ? 'translate-x-0' : 'translate-x-full'}`}
      aria-hidden={!open}>
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">カート</h2>
          <button className="text-sm text-gray-600 hover:underline" onClick={onClose}>
            閉じる
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          {state.items.length === 0 ? (
            <p className="p-4 text-gray-600">カートは空です。</p>
          ) : (
            <ul className="divide-y">
              {state.items.map(({ product, qty }) => (
                <li key={product.id} className="p-4 flex items-center gap-3">
                  {product.image && (
                    <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                  )}
                  <div className="flex-1">
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-gray-600">{formatCurrency(product.price)}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      className="px-2 py-1 rounded border hover:bg-gray-50"
                      onClick={() => dec(product.id)}
                      aria-label="decrement"
                    >
                      −
                    </button>
                    <span className="w-8 text-center">{qty}</span>
                    <button
                      className="px-2 py-1 rounded border hover:bg-gray-50"
                      onClick={() => inc(product.id)}
                      aria-label="increment"
                    >
                      ＋
                    </button>
                  </div>

                  <button
                    className="ml-3 text-xs text-red-600 hover:underline"
                    onClick={() => remove(product.id)}>
                    削除
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-4 border-t">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">合計</span>
            <span className="text-lg font-bold">{formatCurrency(total)}</span>
          </div>
          <div className="flex gap-2">
            <button
              className="flex-1 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              onClick={clear}
              disabled={state.items.length === 0}
            >
              カートを空にする
            </button>
            <button
              className="flex-1 px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
              disabled={state.items.length === 0}
              onClick={checkout}>
              購入手続きへ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPanel;
