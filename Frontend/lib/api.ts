import { Item, ItemCreate } from '@/types/item';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function getItems(): Promise<Item[]> {
  const response = await fetch(`${API_URL}/api/v1/items`, {
    cache: 'no-store',
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch items');
  }
  
  return response.json();
}

export async function getItem(id: number): Promise<Item> {
  const response = await fetch(`${API_URL}/api/v1/items/${id}`, {
    cache: 'no-store',
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch item');
  }
  
  return response.json();
}

export async function createItem(item: ItemCreate): Promise<Item> {
  console.log('Creating item with data:', item);
  console.log('API URL:', API_URL);
  
  const response = await fetch(`${API_URL}/api/v1/items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  });
  
  console.log('Response status:', response.status);
  console.log('Response ok:', response.ok);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('Failed to create item. Status:', response.status);
    console.error('Error response:', errorText);
    throw new Error(`Failed to create item: ${response.status} - ${errorText}`);
  }
  
  const data = await response.json();
  console.log('Created item:', data);
  return data;
}

export async function updateItem(id: number, item: ItemCreate): Promise<Item> {
  const response = await fetch(`${API_URL}/api/v1/items/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item),
  });
  
  if (!response.ok) {
    throw new Error('Failed to update item');
  }
  
  return response.json();
}

export async function deleteItem(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/v1/items/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete item');
  }
}

