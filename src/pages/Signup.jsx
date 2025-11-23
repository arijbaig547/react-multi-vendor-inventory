import React, { useEffect, useRef, useState } from 'react';
import { auth } from '../config/firebase';
import { createUserWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate=useNavigate()

    const handleSignUp = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            alert("Account Created Successfully");


            await signOut(auth)
            navigate("/login")
            
        } catch (error) {
            alert("Error Creating Account: " + error.message);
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
                        {/* Subtle pattern overlay */}
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="relative">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-300/30">
                                <svg className="w-8 h-8 text-amber-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-amber-50">Create Your Account</h1>
                            <p className="text-amber-100/80 text-sm mt-2">Join our exclusive community</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8">
                        <form onSubmit={handleSignUp} className="space-y-6">
                            {/* Email Input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-amber-100 flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Email Address
                                </label>
                                <input 
                                    type="email" 
                                    placeholder="Enter your work email"
                                    value={email} 
                                    onChange={e => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-amber-50/5 border border-amber-500/20 rounded-xl text-amber-50 placeholder-amber-200/40 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                                    required
                                />
                            </div>

                            {/* Password Input */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-amber-100 flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    Password
                                </label>
                                <input 
                                    type="password" 
                                    placeholder="Create a strong password"
                                    value={password} 
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 bg-amber-50/5 border border-amber-500/20 rounded-xl text-amber-50 placeholder-amber-200/40 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                                    required
                                />
                            </div>

                            {/* Sign Up Button */}
                            <button 
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-800 hover:to-amber-700 text-amber-50 font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-red-900/30"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-amber-200/30 border-t-amber-200 rounded-full animate-spin mr-2"></div>
                                        Creating Account...
                                    </div>
                                ) : (
                                    "Create Account"
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-amber-500/20"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-transparent text-amber-200/40">Enterprise-grade security</span>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="text-center">
                            <p className="text-amber-200/60 text-sm">
                                Already have an account?{" "}
                                <Link to="/login" className="text-amber-400 hover:text-amber-300 font-medium transition-colors duration-200">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-red-900/20 px-8 py-4 border-t border-amber-500/10">
                        <p className="text-amber-200/40 text-xs text-center">
                            By continuing, you agree to our{" "}
                            <a href="#" className="text-amber-400 hover:text-amber-300">Terms of Service</a>{" "}
                            and{" "}
                            <a href="#" className="text-amber-400 hover:text-amber-300">Privacy Policy</a>
                        </p>
                    </div>
                </div>

                {/* Premium Badge */}
                <div className="text-center mt-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-800/30 border border-amber-600/30 text-amber-300 text-xs font-medium">
                        <svg className="w-3 h-3 mr-1 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        Enterprise Ready • SOC 2 Compliant
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Signup;