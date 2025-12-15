'use client';

import { useState, useEffect } from 'react';
import { Item, ItemCreate } from '@/types/item';
import { getItems, createItem, updateItem, deleteItem } from '@/lib/api';
import ItemCard from './ItemCard';
import ItemForm from './ItemForm';

export default function ItemsManager() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getItems();
      setItems(data);
    } catch (err) {
      setError('Failed to load items. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (itemData: ItemCreate) => {
    try {
      setError(null);
      await createItem(itemData);
      await loadItems();
      setShowForm(false);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create item';
      setError(errorMessage);
      console.error('Error creating item:', err);
    }
  };

  const handleUpdate = async (id: number, itemData: ItemCreate) => {
    try {
      await updateItem(id, itemData);
      await loadItems();
      setEditingItem(null);
      setShowForm(false);
    } catch (err) {
      setError('Failed to update item');
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) {
      return;
    }
    
    try {
      await deleteItem(id);
      await loadItems();
    } catch (err) {
      setError('Failed to delete item');
      console.error(err);
    }
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="mb-8 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          {items.length} {items.length === 1 ? 'Item' : 'Items'}
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105"
        >
          {showForm ? '✕ Cancel' : '+ Add New Item'}
        </button>
      </div>

      {showForm && (
        <div className="mb-8">
          <ItemForm
            item={editingItem}
            onSubmit={(data) => {
              if (editingItem) {
                handleUpdate(editingItem.id, data);
              } else {
                handleCreate(data);
              }
            }}
            onCancel={handleCancelEdit}
          />
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-500 mb-4">No items yet</p>
          <p className="text-gray-400">Click "Add New Item" to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

