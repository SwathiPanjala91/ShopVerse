import React from 'react';
import { Filter, RotateCcw, Check } from 'lucide-react';
import { Category } from '../../types';

interface ProductFilterProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedBrand: string;
  setSelectedBrand: (brand: string) => void;
  minPrice: number;
  setMinPrice: (val: number) => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
  inStockOnly: boolean;
  setInStockOnly: (val: boolean) => void;
  onReset: () => void;
  brands: string[];
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  inStockOnly,
  setInStockOnly,
  onReset,
  brands,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-6 text-sm">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 font-bold text-slate-100">
          <Filter className="w-4 h-4 text-blue-400" />
          <span>Filter Products</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-slate-400 hover:text-blue-400 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Categories Filter */}
      <div className="space-y-2">
        <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Categories</h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
              selectedCategory === 'All'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span>All Categories</span>
            {selectedCategory === 'All' && <Check className="w-3.5 h-3.5 text-blue-400" />}
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                selectedCategory.toLowerCase() === cat.name.toLowerCase()
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span>{cat.name}</span>
              {selectedCategory.toLowerCase() === cat.name.toLowerCase() && (
                <Check className="w-3.5 h-3.5 text-blue-400" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3 border-t border-slate-800 pt-4">
        <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Price Range ($)</h4>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-1">Min Price</label>
            <input
              type="number"
              min="0"
              value={minPrice || ''}
              onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
              placeholder="0"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
            />
          </div>
          <span className="text-slate-500 pt-4">-</span>
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-1">Max Price</label>
            <input
              type="number"
              min="0"
              value={maxPrice || ''}
              onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
              placeholder="1000"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Brand Filter */}
      {brands.length > 0 && (
        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Brands</h4>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            <button
              onClick={() => setSelectedBrand('All')}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                selectedBrand === 'All'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span>All Brands</span>
              {selectedBrand === 'All' && <Check className="w-3.5 h-3.5 text-blue-400" />}
            </button>
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                  selectedBrand === b
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <span>{b}</span>
                {selectedBrand === b && <Check className="w-3.5 h-3.5 text-blue-400" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Availability Toggle */}
      <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-300">In-Stock Only</span>
        <button
          onClick={() => setInStockOnly(!inStockOnly)}
          className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
            inStockOnly ? 'bg-blue-600 justify-end' : 'bg-slate-800 justify-start'
          }`}
        >
          <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
        </button>
      </div>
    </div>
  );
};
