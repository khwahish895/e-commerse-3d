export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  color: string;
  shape: 'box' | 'sphere' | 'torus' | 'cylinder';
}

export interface CartItem extends Product {
  quantity: number;
}
