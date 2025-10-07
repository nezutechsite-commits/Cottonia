import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { CartItem, Product } from '../types';

// カートの中の状態
type CartState = { items: CartItem[] };

// 操作内容
type Action =
  | { type: 'ADD'; product: Product; qty?: number }
  | { type: 'INC'; id: number }
  | { type: 'DEC'; id: number }
  | { type: 'REMOVE'; id: number }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; state: CartState };

// Contextの定義。カートのデータを共有する
const CartContext = createContext<{
  state: CartState;
  add: (p: Product, qty?: number) => void;
  inc: (id: number) => void;
  dec: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  count: number;
  total: number;
} | null>(null);

const STORAGE_KEY = 'cart_v1';

// カートの状態をどう変えるかを定義する
const reducer = (state: CartState, action: Action): CartState => {
  switch (action.type) {
    case 'HYDRATE':
      return action.state;
    case 'ADD': {
      const qty = action.qty ?? 1;
      const exists = state.items.find(i => i.product.id === action.product.id);
      if (exists) {
        return {
          items: state.items.map(i =>
            i.product.id === action.product.id ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { items: [...state.items, { product: action.product, qty: qty }] };
    }
    case 'INC':
      return {
        items: state.items.map(i => (i.product.id === action.id ? { ...i, qty: i.qty + 1 } : i)),
      };
    case 'DEC':
      return {
        items: state.items
          .map(i => (i.product.id === action.id ? { ...i, qty: i.qty - 1 } : i))
          .filter(i => i.qty > 0),
      };
    case 'REMOVE':
      return { items: state.items.filter(i => i.product.id !== action.id) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

type Toast = { message: string; id: number };

export const CartProvider = ({ children }: React.PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  // 初回にlocalStorageから復元
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as CartState;
        dispatch({ type: 'HYDRATE', state: parsed });
      } catch {/* noop */}
    }
  }, []);

  // 変更があれば保存
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // トーストを表示
  const showToast = (message: string, duration = 2000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { message, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  };

  const add = (p: Product, qty: number = 1) => {
    dispatch({ type: 'ADD', product: p, qty });
    showToast(`カートに追加しました`);
  }
  const inc = (id: number) => dispatch({ type: 'INC', id });
  const dec = (id: number) => dispatch({ type: 'DEC', id });
  const remove = (id: number) => dispatch({ type: 'REMOVE', id });
  const clear = () => dispatch({ type: 'CLEAR' });

  const { count, total } = useMemo(() => {
    const count = state.items.reduce((acc, it) => acc + it.qty, 0);
    const total = state.items.reduce((acc, it) => acc + it.qty * it.product.price, 0);
    return { count, total };
  }, [state.items]);

  const value = { state, add, inc, dec, remove, clear, count, total };
  return (
    <CartContext.Provider value={value}>
      {children}
      {/* トースト表示用コンポーネント */}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        {toasts.map(t => (
          <div
            key={t.id}
            className="bg-green-500 text-white px-4 py-2 rounded shadow-lg"
          >
            {t.message}
          </div>
        ))}
      </div>
    </CartContext.Provider>
  )
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx){
    throw new Error('useCart must be used within CartProvider');
  }

  return ctx;
};
