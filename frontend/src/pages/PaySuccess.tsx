import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

const Success = () => {
  const { clear } = useCart();

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h1 className="text-2xl font-bold text-green-700 mb-4">
        デモ購入ありがとうございました！
      </h1>
      <p className="text-gray-700 mb-6">
        ご注文が正常に完了しました。
      </p>
      <a
        href="/ec"
        className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
        トップに戻る
      </a>
    </div>
  );
};

export default Success;
