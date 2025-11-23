import React, { useEffect, useState } from 'react';
import { auth } from '../config/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate=useNavigate()

    useEffect(()=>{
        onAuthStateChanged(auth,(user)=>{
            if(user) navigate("/dashboard")
        })
    },[])

    const handleSignIn = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Logged In Successfully");
        } catch (error) {
            alert("Error Signing In: " + error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                
                {/* Card Container */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-amber-500/20 overflow-hidden">

                    {/* Premium Header */}
                    <div className="bg-gradient-to-r from-red-700 to-amber-600 p-6 text-center relative">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="relative">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-300/30">
                                <svg className="w-8 h-8 text-amber-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7m-4-4h8" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-amber-50">Welcome Back</h1>
                            <p className="text-amber-100/80 text-sm mt-2">Sign in to continue</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8">
                        <form onSubmit={handleSignIn} className="space-y-6">

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-amber-100 flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-amber-50/5 border border-amber-500/20 rounded-xl text-amber-50 placeholder-amber-200/40 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-200"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-amber-100 flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    Password
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 bg-amber-50/5 border border-amber-500/20 rounded-xl text-amber-50 placeholder-amber-200/40 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-200"
                                    required
                                />
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-amber-50 font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 shadow-lg shadow-red-900/30"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-amber-200/30 border-t-amber-200 rounded-full animate-spin mr-2"></div>
                                        Signing In...
                                    </div>
                                ) : (
                                    "Sign In"
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-amber-500/20"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 text-amber-200/40">Enterprise-grade security</span>
                            </div>
                        </div>

                        {/* Link */}
                        <p className="text-center text-amber-200/60 text-sm">
                            Don't have an account?{" "}
                            <Link to="/signup" className="text-amber-400 hover:text-amber-300 font-medium">
                                Create account
                            </Link>
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="bg-red-900/20 px-8 py-4 border-t border-amber-500/10">
                        <p className="text-amber-200/40 text-xs text-center">
                            Protected by next-generation authentication protocols.
                        </p>
                    </div>
                </div>

                {/* Premium Badge */}
                <div className="text-center mt-6">
                    <span className="px-3 py-1 text-xs rounded-full bg-red-800/30 border border-amber-600/30 text-amber-300">
                        Secure Login • SOC 2 Compliant
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Login;
