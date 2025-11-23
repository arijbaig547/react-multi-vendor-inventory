import React, { useState, useEffect } from 'react';
import { auth, db } from '../config/firebase';
import { collection, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const q = query(collection(db, 'products'), where('vendorId', '==', user.uid));
        const productsSnapshot = await getDocs(q);
        const productList = productsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productList);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [navigate]);

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-amber-500 rounded-2xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-amber-50">Your Products</h1>
            <p className="text-amber-200/60 mt-1">Manage your inventory items</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/add-product')}
          className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-amber-50 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Add Product</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-amber-200 text-lg">Loading your products...</p>
          </div>
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 text-center border border-amber-500/20">
          <div className="w-20 h-20 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-amber-50 mb-2">No products found</h3>
          <p className="text-amber-200/60 mb-6">Get started by adding your first product to the inventory</p>
          <button 
            onClick={() => navigate('/add-product')}
            className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-amber-50 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105"
          >
            Add Your First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map(product => {
            const quantity = product.quantity || 0;
            const stockStatus = quantity === 0 ? 'out-of-stock' : quantity <= 10 ? 'low-stock' : 'in-stock';
            const statusColors = {
              'in-stock': { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' },
              'low-stock': { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
              'out-of-stock': { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' }
            };

            return (
              <div
                key={product.id}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-900/10 group"
              >
                {/* Product Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold text-amber-50 truncate group-hover:text-amber-100 transition-colors">
                      {product.name}
                    </h2>
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-2 ${statusColors[stockStatus].bg} ${statusColors[stockStatus].text} ${statusColors[stockStatus].border}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-current mr-1"></div>
                      {stockStatus === 'in-stock' ? 'In Stock' : stockStatus === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-amber-200/60 hover:text-red-400 transition-all duration-200 p-2 hover:bg-red-500/20 rounded-xl group/delete"
                    title="Delete Product"
                  >
                    <svg className="w-5 h-5 group-hover/delete:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                {/* Product Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-200/60 text-sm">Category</span>
                    <span className="text-amber-50 font-medium">{product.category}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-amber-200/60 text-sm">Quantity</span>
                    <span className={`text-lg font-bold ${
                      quantity === 0 ? 'text-red-400' : quantity <= 10 ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {quantity}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-amber-200/60 text-sm">Price</span>
                    <span className="text-amber-50 text-lg font-bold">${product.price || 0}</span>
                  </div>
                </div>

                {/* Stock Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-amber-200/60 mb-2">
                    <span>Stock Level</span>
                    <span>{Math.min(quantity, 100)}%</span>
                  </div>
                  <div className="w-full bg-amber-500/20 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        quantity === 0 ? 'bg-red-500' : 
                        quantity <= 10 ? 'bg-yellow-500' : 'bg-green-500'
                      }`} 
                      style={{ width: `${Math.min(quantity, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Action Buttons */}
               
              </div>
            );
          })}
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('/add-product')}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-red-900/30 transition-all duration-200 transform hover:scale-110 hover:rotate-90 group"
      >
        <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
    </div>
  );
}

export default ProductList;