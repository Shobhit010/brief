
import React from 'react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 mb-12 border-b border-gray-100 pb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`text-sm font-medium transition-colors duration-300 ${
            activeCategory === cat 
              ? 'text-ink border-b-2 border-accent pb-1' 
              : 'text-muted hover:text-ink'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
