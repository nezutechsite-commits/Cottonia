import { Link } from "react-router-dom";
import { useCart } from '../context/CartContext';
import { useUserAuth } from "../context/UserAuthContext";

type Cart = {
  onCartOpen: () => void;
};

const LoginInfo = () => {
  const { user, signIn, signOut, isAuthenticated } = useUserAuth();

  if (isAuthenticated) {
    return (
      <>
        <span className="text-sm text-gray-600">{user}</span>
        <button
          onClick={signOut}
          className="px-3 py-1.5 rounded-full border hover:bg-gray-50">
          ログアウト
        </button>
      </>
    )
  } else {
    return (
      <button
        onClick={signIn}
        className="px-3 py-1.5 rounded-full border hover:bg-gray-50">
        ログイン
      </button>
    )
  }
}

const Header = ({ onCartOpen }: Cart) => {
  const { count } = useCart();

  return (
    <header className="top-0 bg-white/80 backdrop-blur border-b z-40">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="text-2xl md:text-4xl">
          <Link to="/">Cottonia</Link>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink">
          <button
            onClick={onCartOpen}
            className="relative px-2 sm:px-3 py-1.5 rounded-full border text-sm sm:text-base">
            カート
            {count > 0 && (
              <span className="absolute -top-1 -right-1 text-xs bg-blue-600 text-white rounded-full px-1.5">
                {count}
              </span>
            )}
          </button>
          <LoginInfo />
        </div>
      </div>
    </header>
  );
};

export default Header;