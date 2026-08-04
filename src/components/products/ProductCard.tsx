import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);
  const isSaved = isInWishlist(product._id);

  return (
    <div className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-square overflow-hidden bg-zinc-950">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.discount > 0 && (
              <span className="bg-rose-600 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded-md shadow-md">
                -{product.discount}% OFF
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="bg-amber-600 text-white font-semibold text-[10px] px-2 py-0.5 rounded-md shadow-md">
                Low Stock ({product.stock})
              </span>
            )}
            {product.stock === 0 && (
              <span className="bg-zinc-800/90 text-zinc-300 font-semibold text-[10px] px-2 py-0.5 rounded-md backdrop-blur-sm">
                Out of Stock
              </span>
            )}
          </div>

          {/* Quick Actions (Wishlist & View) */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-90 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                isSaved
                  ? 'bg-rose-600 text-white shadow-lg'
                  : 'bg-zinc-900/80 text-zinc-300 hover:text-white hover:bg-zinc-900'
              }`}
              title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>

            <Link
              to={`/products/${product._id}`}
              className="p-2 rounded-xl bg-zinc-900/80 text-zinc-300 hover:text-white hover:bg-zinc-900 backdrop-blur-md transition-colors"
              title="Quick view details"
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Product Meta & Title */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="font-semibold text-indigo-400">{product.category}</span>
            <span>{product.brand}</span>
          </div>

          <Link to={`/products/${product._id}`}>
            <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2 hover:text-indigo-400 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="ml-1 font-bold text-zinc-200">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-zinc-500">({product.numReviews})</span>
          </div>
        </div>
      </div>

      {/* Price & Add to Cart Footer */}
      <div className="p-4 pt-0 space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-white">${discountedPrice}</span>
          {product.discount > 0 && (
            <span className="text-xs text-zinc-500 line-through">${product.price.toFixed(2)}</span>
          )}
        </div>

        <button
          onClick={() => addToCart(product, 1)}
          disabled={product.stock === 0}
          className={`w-full flex items-center justify-center gap-2 text-xs font-semibold py-2.5 px-4 rounded-xl transition-all shadow-md ${
            product.stock > 0
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 active:scale-[0.98]'
              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock > 0 ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  );
};
