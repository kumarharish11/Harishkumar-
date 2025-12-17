import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Sparkles } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useStore } from '../context/StoreContext';
import { getProductEnhancement } from '../services/geminiService';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  const [aiHook, setAiHook] = useState<string>("");
  
  const product = MOCK_PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    if (product) {
       // Fetch AI enhancement
       getProductEnhancement(product.name, product.notes).then(setAiHook);
    }
  }, [product]);

  if (!product) {
    return <div className="p-10 text-center">Product not found <button onClick={() => navigate('/shop')} className="underline">Go Back</button></div>;
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded cursor-pointer hover:ring-2 ring-brand-500">
                  <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-2">
              <span className="text-brand-600 font-medium tracking-wide text-sm uppercase">{product.brand}</span>
            </div>
            <h1 className="text-4xl font-serif text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-gray-500 text-sm">{product.reviews} reviews</span>
            </div>

            <div className="text-3xl font-light text-gray-900 mb-6">
              ${product.price}
            </div>

            <div className="prose text-gray-600 mb-8">
              <p>{product.description}</p>
              
              {aiHook && (
                  <div className="mt-4 p-4 bg-brand-50 border-l-4 border-brand-300 rounded-r text-brand-800 italic flex gap-3 items-start">
                    <Sparkles size={20} className="mt-1 flex-shrink-0" />
                    <p className="m-0 text-sm">"{aiHook}"</p>
                  </div>
              )}
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-900 mb-3 uppercase tracking-wider">Fragrance Notes</h3>
              <div className="flex flex-wrap gap-2">
                {product.notes.map(note => (
                  <span key={note} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-brand-800 text-white py-4 px-6 rounded hover:bg-brand-900 transition-colors font-medium text-lg shadow-lg hover:shadow-xl"
              >
                Add to Cart
              </button>
            </div>

            <div className="border-t border-gray-200 pt-8 space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Truck size={20} />
                <span className="text-sm">Free shipping on orders over $150</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <ShieldCheck size={20} />
                <span className="text-sm">Authenticity Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
