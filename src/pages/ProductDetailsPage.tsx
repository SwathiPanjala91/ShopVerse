import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw, ArrowLeft, Plus, Minus, Send } from 'lucide-react';
import { Product, Review } from '../types';
import API from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');
  const [loading, setLoading] = useState(true);

  // New review form
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProductAndReviews = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const [pRes, rRes] = await Promise.all([
          API.get(`/products/${id}`),
          API.get(`/reviews/product/${id}`),
        ]);
        setProduct(pRes.data);
        setReviews(rRes.data || []);
      } catch (err) {
        console.error('Error loading product details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndReviews();
  }, [id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast('Please login to write a customer review.', 'info');
      navigate('/login');
      return;
    }
    if (!newComment.trim()) {
      showToast('Please enter your review comments.', 'error');
      return;
    }

    try {
      setSubmittingReview(true);
      const { data } = await API.post('/reviews', {
        productId: id,
        rating: newRating,
        comment: newComment,
      });

      setReviews((prev) => [data, ...prev]);
      setNewComment('');
      showToast('Thank you! Your review has been submitted.', 'success');
      // Refresh product to update avg rating
      const { data: updatedProduct } = await API.get(`/products/${id}`);
      setProduct(updatedProduct);
    } catch (err: any) {
      showToast(err.message || 'Could not submit review.', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-4 space-y-8 animate-pulse">
        <div className="h-6 w-32 bg-slate-900 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-96 bg-slate-900 rounded-2xl"></div>
          <div className="space-y-4">
            <div className="h-8 w-3/4 bg-slate-900 rounded"></div>
            <div className="h-4 w-1/2 bg-slate-900 rounded"></div>
            <div className="h-24 bg-slate-900 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-bold text-white">Product Not Found</h2>
        <p className="text-xs text-slate-400">The product you are looking for may have been removed or is unavailable.</p>
        <Link to="/products" className="inline-block bg-blue-600 text-white font-semibold text-xs px-5 py-2.5 rounded-xl">
          Back to Shop
        </Link>
      </div>
    );
  }

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);
  const isSaved = isInWishlist(product._id);

  return (
    <div className="space-y-8 pb-16">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Results
      </button>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left: Product Images Gallery */}
        <div className="space-y-4">
          <div className="aspect-square w-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 relative">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white font-bold text-xs uppercase px-3 py-1 rounded-lg shadow-md">
                -{product.discount}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-slate-950 ${
                    selectedImageIndex === idx ? 'border-blue-500 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Purchase Controls */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-blue-400 font-semibold uppercase tracking-wider">
              <span>{product.category}</span>
              <span className="text-slate-400 font-normal">SKU: {product.sku}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{product.name}</h1>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-slate-300">Brand: {product.brand}</span>
              <span className="text-slate-600">•</span>
              <div className="flex items-center text-amber-400 gap-1 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-slate-500 font-normal">({product.numReviews} customer reviews)</span>
              </div>
            </div>
          </div>

          {/* Price Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">${discountedPrice}</span>
            {product.discount > 0 && (
              <span className="text-sm text-slate-500 line-through">${product.price.toFixed(2)}</span>
            )}
            <div className="ml-auto">
              {product.stock > 0 ? (
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="bg-rose-950 text-rose-400 border border-rose-800 text-xs font-semibold px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>

          {/* Quantity & Buy Actions */}
          <div className="space-y-4 border-t border-b border-slate-800 py-6">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-slate-300">Quantity:</span>
              <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={product.stock === 0}
                  className="p-2 text-slate-300 hover:text-white disabled:opacity-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                  disabled={product.stock === 0 || quantity >= product.stock}
                  className="p-2 text-slate-300 hover:text-white disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock === 0}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(product, quantity);
                  navigate('/checkout');
                }}
                disabled={product.stock === 0}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-lg shadow-indigo-600/20 transition-all disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-xl border transition-colors ${
                  isSaved
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>

          {/* Value Props Badges */}
          <div className="grid grid-cols-3 gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-2 p-3 bg-slate-900 rounded-xl border border-slate-800">
              <Truck className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Fast Shipping</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-900 rounded-xl border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>2-Year Warranty</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-900 rounded-xl border border-slate-800">
              <RefreshCw className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Easy 30d Return</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information & Reviews Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex border-b border-slate-800 gap-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'desc' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Product Description & Details
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'reviews' ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
        </div>

        {activeTab === 'desc' ? (
          <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <p>{product.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div>
                <span className="text-slate-400 font-semibold text-xs block">Brand</span>
                <span className="text-white font-medium">{product.brand}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold text-xs block">Category</span>
                <span className="text-white font-medium">{product.category}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold text-xs block">SKU / Code</span>
                <span className="text-white font-medium">{product.sku}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold text-xs block">Availability</span>
                <span className="text-white font-medium">{product.isAvailable ? 'Available' : 'Unavailable'}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Write a review form */}
            <form onSubmit={handleReviewSubmit} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <h4 className="font-bold text-white text-sm">Write a Customer Review</h4>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-semibold">Your Rating:</span>
                <div className="flex gap-1 text-amber-400 cursor-pointer">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-0.5 focus:outline-none"
                    >
                      <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                placeholder="Share your experience with this product..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              ></textarea>

              <button
                type="submit"
                disabled={submittingReview}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>

            {/* Existing Reviews List */}
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No reviews written yet. Be the first to review this product!</p>
              ) : (
                reviews.map((rev) => (
                  <div key={rev._id} className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{rev.userName}</span>
                      <span className="text-slate-500">{new Date(rev.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-700'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
