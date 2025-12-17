import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Send } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { getPerfumeRecommendation } from '../services/geminiService';
import { useStore } from '../context/StoreContext';

const Home: React.FC = () => {
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { addToCart } = useStore();

  const handleAiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setIsLoading(true);
    setAiResponse('');
    const result = await getPerfumeRecommendation(aiQuery, MOCK_PRODUCTS);
    setAiResponse(result);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full bg-slate-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Perfume" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif text-white tracking-tight">
              Essence of <span className="italic text-brand-300">Elegance</span>
            </h1>
            <p className="text-xl text-gray-200 font-light">
              Discover artisanal fragrances crafted for the modern soul.
            </p>
            <div className="pt-8">
              <Link to="/shop" className="bg-white text-brand-900 px-8 py-3 rounded-sm font-medium hover:bg-brand-50 transition-colors inline-block">
                Shop Collection
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* AI Sommelier Section */}
      <section className="py-20 bg-brand-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 text-brand-100 opacity-20">
              <Sparkles size={120} />
            </div>
            
            <div className="relative z-10 text-center mb-8">
              <h2 className="text-3xl font-serif text-gray-900 mb-3">AI Fragrance Concierge</h2>
              <p className="text-gray-600">Describe a mood, a memory, or a scent profile, and let our AI curate the perfect match for you.</p>
            </div>

            <form onSubmit={handleAiSearch} className="relative max-w-2xl mx-auto mb-8">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="e.g., 'I want something for a summer wedding in Italy...'"
                className="w-full bg-gray-50 border border-gray-200 rounded-full py-4 px-6 pr-14 focus:outline-none focus:ring-2 focus:ring-brand-400 shadow-inner"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="absolute right-2 top-2 bg-brand-800 text-white p-2 rounded-full hover:bg-brand-700 transition-colors disabled:opacity-50"
              >
                <Send size={20} className={isLoading ? "animate-pulse" : ""} />
              </button>
            </form>

            {aiResponse && (
              <div className="bg-brand-50 rounded-lg p-6 border border-brand-100 animate-fade-in">
                <div className="flex gap-3">
                   <div className="bg-brand-200 p-2 rounded-full h-fit"><Sparkles size={16} className="text-brand-800"/></div>
                   <div className="prose prose-brand text-gray-700">
                     <p className="whitespace-pre-line leading-relaxed">{aiResponse}</p>
                     <div className="mt-4">
                        <Link to="/shop" className="text-brand-700 font-medium hover:underline text-sm">Find these in the shop &rarr;</Link>
                     </div>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif text-gray-900">Curated Favorites</h2>
              <p className="text-gray-500 mt-2">Our most loved scents this season</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center gap-2 text-brand-700 hover:text-brand-900 font-medium">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.slice(0, 4).map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                     <button 
                       onClick={(e) => {
                         e.preventDefault(); // prevent navigation if wrapped in Link
                         addToCart(product);
                       }}
                       className="w-full bg-white/90 backdrop-blur text-brand-900 py-3 font-medium hover:bg-white shadow-lg"
                     >
                       Quick Add
                     </button>
                  </div>
                </div>
                <h3 className="text-lg font-serif text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                <p className="font-medium text-gray-900">${product.price}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
            <Link to="/shop" className="text-brand-700 font-medium">View All Collections</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
