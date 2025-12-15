export interface Item {
  id: number;
  name: string;
  description: string | null;
  price: number;
}

export interface ItemCreate {
  name: string;
  description?: string;
  price: number;
}

