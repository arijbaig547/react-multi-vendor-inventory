import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../config/firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';

function Dashboard() {
  const [stats, setStats] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      alert('Error logging out: ' + error.message);
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setLoading(false);
        navigate('/login'); // optional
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

        const totalProducts = productList.length;
        const totalCategories = [...new Set(productList.map(p => p.category))].length;
        const totalQuantity = productList.reduce((sum, p) => sum + (p.quantity || 0), 0);
        const totalValue = productList.reduce((sum, p) => sum + ((p.price || 0) * (p.quantity || 0)), 0);

        setStats([
          { label: 'Total Products', value: totalProducts, change: '+5%', trend: 'up' },
          { label: 'Categories', value: totalCategories, change: '+2%', trend: 'up' },
          { label: 'Total Stock', value: totalQuantity, change: '-1%', trend: 'down' },
          { label: 'Inventory Value', value: `$${totalValue.toFixed(2)}`, change: '+3%', trend: 'up' },
        ]);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);






  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900">
      {/* Premium Navbar */}
      <nav className="bg-white/10 backdrop-blur-lg border-b border-amber-500/20 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-amber-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-amber-50">InventoryPro</h1>
              <p className="text-amber-200/60 text-sm">Multi-Vendor Dashboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-amber-200 hover:text-amber-100 transition-colors duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.24 8.56a5.97 5.97 0 01-4.66-7.5 1 1 0 00-1.14-1.14 7.97 7.97 0 006.16 9.49 5.97 5.97 0 01-4.66 7.5 1 1 0 001.14 1.14 7.97 7.97 0 006.16-9.49z" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">V</span>
              </div>
              <div className="hidden md:block">
                <p className="text-amber-50 font-medium text-sm">Vendor Account</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-700/30 hover:bg-red-600/40 text-amber-100 px-4 py-2 rounded-xl border border-amber-500/20 hover:border-amber-500/40 transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        <div className="bg-gradient-to-r from-red-700/20 to-amber-600/20 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-amber-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-600/10 rounded-full translate-y-12 -translate-x-12"></div>
          <div className="relative">
            <h1 className="text-3xl font-bold text-amber-50 mb-2">Welcome back, Vendor! 👋</h1>
            <p className="text-amber-200/80 text-lg">Manage your products and track your inventory performance.</p>
          </div>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="text-center text-amber-200 text-xl py-10">
            Loading...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/10 hover:border-amber-500/30 transition-all duration-200">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-amber-200/60 text-sm font-medium">{stat.label}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-3xl font-bold text-amber-50 mb-2">{stat.value}</p>
                <div className="w-full bg-amber-500/20 rounded-full h-1">
                  <div className={`h-1 rounded-full ${stat.trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: '75%' }}></div>
                </div>
              </div>
            ))}
          </div>
        )}


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/10">
              <h2 className="text-xl font-semibold text-amber-50 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => navigate('/add-product')}
                  className="bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-amber-50 font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-3 group"
                >
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add New Product</span>
                </button>

                <button
                  onClick={() => navigate('/products')}
                  className="bg-gradient-to-r from-red-700/80 to-amber-600/80 hover:from-red-700 hover:to-amber-600 text-amber-50 font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-3 group border border-amber-500/30"
                >
                  <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span>View Inventory</span>
                </button>
              </div>
            </div>
          </div>

       
        </div>

        <div className="mt-8 text-center">
          <p className="text-amber-200/40 text-sm">
            InventoryPro Dashboard • {new Date().getFullYear()} •
            <span className="text-amber-400 ml-1">Premium Edition</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
