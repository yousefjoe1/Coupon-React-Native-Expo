export interface SliderItem {
  id: string;
  title: string;
  image: string;
  type: 'internal' | 'external';
  link: string;
}

export interface CouponItem {
  id: string;
  storeName: string;
  discount: string;
  code: string;
  expiryDate: string;
  logo: string; // رابط لوجو المتجر
}

// تعريف المنتج (Product)
export interface Product {
  id: string;
  name: string;
  image: string;
  storeName: string; // اسم المتجر التابع له المنتج
  link: string;
  price: string;
}