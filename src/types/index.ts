export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  path: string;
  description?: string;
}
