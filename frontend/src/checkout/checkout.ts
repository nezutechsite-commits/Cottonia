import { useUserAuth } from "../context/UserAuthContext";
import { useCart } from "../context/CartContext";
import { loadStripe } from "@stripe/stripe-js";

export const useCheckout = () => {
  const { state } = useCart();
  const { email, isAuthenticated, signIn } = useUserAuth();

  const checkout = async () => {
    if (!isAuthenticated) {
      signIn(); // 未ログインならサインイン
      return;
    }
    
    const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY!);

    console.log(email)
    const res = await fetch("/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: state.items,
        email: email, // Cognitoのユーザー情報を渡すことも可能
      }),
    });

    const data = await res.json();
    await stripePromise;

    if (data.url) {
      window.location.href = data.url; // Checkoutページへ飛ぶ
    } else {
      console.error("セッション作成失敗", data);
    }  
  }

   return { checkout }
};
