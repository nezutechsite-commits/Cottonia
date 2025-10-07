export type Product = {
  id: number;
  name: string;
  subtitle: string;
  price: number; // 通貨は整数（最小通貨単位）で管理
  image?: string;
  description?: string;
};

export type CartItem = {
  product: Product;
  qty: number;
};

