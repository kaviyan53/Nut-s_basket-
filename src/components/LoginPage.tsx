import React, { useState } from 'react';
import { Eye, EyeOff, Check, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    console.log('Login credentials:', formData);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLogin();
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Interactive Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, -90, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/2 -left-1/2 w-[1000px] h-[1000px] bg-gradient-to-tr from-blue-200/30 to-purple-200/30 rounded-full blur-3xl -z-10"
      />

      {/* Main Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Side - Visuals & Phone Mockup */}
        <div className="relative hidden lg:flex justify-center items-center">
          {/* Decorative Circles */}
          <div className="absolute w-[500px] h-[500px] border border-dashed border-purple-200 rounded-full animate-spin-slow"></div>
          <div className="absolute w-[350px] h-[350px] border border-dashed border-purple-200 rounded-full animate-reverse-spin-slow"></div>

          {/* Floating Images Removed */}

          {/* Phone Mockup */}
          <div className="relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-900 shadow-2xl overflow-hidden z-20">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-30"></div>

            {/* Screen Content */}
            <div className="w-full h-full bg-white flex flex-col items-center pt-12 px-4">
              {/* Logo in Phone */}
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-md">
                <span className="text-2xl font-bold text-white">N</span>
              </div>
              <h3 className="text-gray-900 font-bold text-lg">Nut's Basket</h3>
              <p className="text-gray-500 text-xs mb-8">DEFINE YOUR HEALTH</p>

              {/* Mock App UI */}
              <div className="w-full space-y-4 overflow-hidden">
                {/* Search Bar */}
                <div className="h-10 bg-gray-50 rounded-xl w-full flex items-center px-3 space-x-2 border border-gray-100">
                  <div className="w-4 h-4 rounded-full border-2 border-300"></div>
                  <div className="h-2 bg-gray-200 rounded w-24"></div>
                </div>

                {/* Categories */}
                <div className="flex space-x-2 overflow-x-hidden">
                  <div className="h-8 bg-purple-600 rounded-lg w-20 flex-shrink-0"></div>
                  <div className="h-8 bg-gray-50 rounded-lg w-20 flex-shrink-0"></div>
                  <div className="h-8 bg-gray-50 rounded-lg w-20 flex-shrink-0"></div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {/* Product 1 */}
                  <div className="bg-gray-50 p-2 rounded-xl border border-gray-100">
                    <div className="h-24 bg-white rounded-lg mb-2 overflow-hidden relative">
                      <img src="/almonds.jpeg" alt="Almonds" className="w-full h-full object-cover" />
                      <div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-sm flex items-center justify-center">
                        <div className="w-3 h-3 text-red-500">♥</div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 mb-1"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-3 bg-purple-200 rounded w-1/3"></div>
                      <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xs">+</div>
                    </div>
                  </div>

                  {/* Product 2 */}
                  <div className="bg-gray-50 p-2 rounded-xl border border-gray-100">
                    <div className="h-24 bg-white rounded-lg mb-2 overflow-hidden relative">
                      <img src="/walnuts.jpeg" alt="Walnuts" className="w-full h-full object-cover" />
                      <div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow-sm flex items-center justify-center">
                        <div className="w-3 h-3 text-gray-300">♥</div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 mb-1"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-3 bg-purple-200 rounded w-1/3"></div>
                      <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xs">+</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto mb-6 w-full px-4 py-3 bg-white/80 backdrop-blur-md absolute bottom-0 border-t border-gray-100 flex justify-around items-center">
                <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex flex-col justify-center max-w-md mx-auto w-full">
          {/* Logo & Header */}
          <div className="text-center lg:text-left mb-10">
            <div className="flex justify-center lg:justify-start mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-700 to-indigo-800 rounded-tl-2xl rounded-br-2xl flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">N</span>
              </div>
            </div>
            <h2 className="text-gray-500 text-sm font-semibold tracking-widest mb-1">NUT'S BASKET</h2>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Sign In</h1>
            <p className="text-gray-600">
              Welcome to <span className="font-bold text-purple-700">Nut's Basket</span>. Now enter your credentials for login successfully.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-gray-700 placeholder-gray-400"
                  placeholder="Email or Username"
                  required
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Mail className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-gray-700 placeholder-gray-400"
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepSignedIn}
                  onChange={() => setKeepSignedIn(!keepSignedIn)}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700 font-medium">Keep me signed in</span>
              </label>
              <button type="button" className="text-sm text-purple-800 font-bold hover:underline">
                Forget Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#5D2C6F] text-white font-bold py-3.5 rounded-lg shadow-lg hover:bg-[#4a235a] transition-all duration-300 flex items-center justify-center disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm font-medium">
              Dont have an account?{' '}
              <button className="text-purple-800 font-bold hover:underline">
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-2xl"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Login Successful!</h3>
            <p className="text-gray-600">Redirecting to your dashboard...</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default LoginPage;