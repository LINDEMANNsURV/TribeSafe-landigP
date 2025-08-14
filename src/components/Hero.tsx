import React from 'react';
import { Shield, Users, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('https://images.pexels.com/photos/1061640/pexels-photo-1061640.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
          JOIN THE WORLD'S FIRST
          <span className="block text-orange-500">DIGITAL SURVIVALIST</span>
          <span className="block text-green-400">CAMP</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-medium leading-relaxed">
          Private network, gear marketplace, offline AI — all-in-one platform designed for those who stay ready.
        </p>
        
        <button className="group relative inline-flex items-center px-8 py-4 text-lg font-bold text-black bg-orange-500 rounded-lg hover:bg-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl">
          <span className="relative z-10">REQUEST EARLY ACCESS</span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-400 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
        
        <div className="mt-8 flex justify-center items-center space-x-6 text-sm text-gray-400">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span>Encrypted & Secure</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></div>
            <span>Works Offline</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span>Expert Validated</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;