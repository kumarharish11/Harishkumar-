import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Check, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [loading, setLoading] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      clearCart();
    }, 2000);
  };

  if (cart.length === 0 && step !== 'success') {
    return <div className="p-10 text-center">Cart is empty. <button onClick={() => navigate('/shop')} className="text-brand-700 underline">Go Shop</button></div>;
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-brand-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-serif text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 mb-6">Thank you for your purchase. Your order #7821 is being processed.</p>
          <button onClick={() => navigate('/')} className="w-full bg-brand-800 text-white py-3 rounded hover:bg-brand-900">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif text-gray-900 mb-8 text-center">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          {step === 'shipping' && (
             <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
               <h2 className="text-xl font-medium mb-4">Shipping Information</h2>
               <form onSubmit={(e) => { e.preventDefault(); setStep('payment'); }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="md:col-span-2">
                   <label className="block text-sm text-gray-700 mb-1">Full Name</label>
                   <input required type="text" className="w-full border p-2 rounded" />
                 </div>
                 <div className="md:col-span-2">
                   <label className="block text-sm text-gray-700 mb-1">Address</label>
                   <input required type="text" className="w-full border p-2 rounded" />
                 </div>
                 <div>
                   <label className="block text-sm text-gray-700 mb-1">City</label>
                   <input required type="text" className="w-full border p-2 rounded" />
                 </div>
                 <div>
                   <label className="block text-sm text-gray-700 mb-1">Postal Code</label>
                   <input required type="text" className="w-full border p-2 rounded" />
                 </div>
                 <div className="md:col-span-2 mt-4">
                   <button type="submit" className="w-full bg-brand-800 text-white py-3 rounded hover:bg-brand-900">
                     Continue to Payment
                   </button>
                 </div>
               </form>
             </div>
          )}

          {step === 'payment' && (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl font-medium mb-4">Payment Details</h2>
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                   <label className="block text-sm text-gray-700 mb-1">Card Number</label>
                   <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border p-2 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm text-gray-700 mb-1">Expiry</label>
                     <input required type="text" placeholder="MM/YY" className="w-full border p-2 rounded" />
                   </div>
                   <div>
                     <label className="block text-sm text-gray-700 mb-1">CVC</label>
                     <input required type="text" placeholder="123" className="w-full border p-2 rounded" />
                   </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 my-4">
                  <Shield size={16} /> Secured by Stripe (Simulated)
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep('shipping')} className="px-6 py-3 border rounded text-gray-700 hover:bg-gray-50">Back</button>
                  <button type="submit" disabled={loading} className="flex-1 bg-brand-800 text-white py-3 rounded hover:bg-brand-900 flex justify-center">
                    {loading ? "Processing..." : `Pay $${cartTotal}`}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="lg:w-1/3">
           <div className="bg-gray-50 p-6 rounded-lg sticky top-24">
             <h3 className="font-serif text-lg mb-4">Order Summary</h3>
             <div className="space-y-4 mb-4">
               {cart.map(item => (
                 <div key={item.id} className="flex justify-between text-sm">
                   <span className="text-gray-600">{item.name} x{item.quantity}</span>
                   <span className="font-medium">${item.price * item.quantity}</span>
                 </div>
               ))}
             </div>
             <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
               <span>Total</span>
               <span>${cartTotal}</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
