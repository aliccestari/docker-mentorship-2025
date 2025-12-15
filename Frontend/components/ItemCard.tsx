'use client';

import { Item } from '@/types/item';

interface ItemCardProps {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
}

export default function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-200 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800 break-words flex-1">
          {item.name}
        </h3>
        <span className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full ml-2">
          ${item.price.toFixed(2)}
        </span>
      </div>
      
      {item.description && (
        <p className="text-gray-600 mb-6 min-h-[3rem]">
          {item.description}
        </p>
      )}
      
      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
        <button
          onClick={() => onEdit(item)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

