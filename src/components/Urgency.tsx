import React from 'react';
import { TrendingUp, AlertTriangle, Clock } from 'lucide-react';

const Urgency = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-red-900/20 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 to-orange-900/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500 mr-3" />
              <h2 className="text-3xl md:text-4xl font-black text-white">
                CRISES ARE <span className="text-red-500">ACCELERATING</span>
              </h2>
            </div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              What you prepare today could save tomorrow. The time for preparation is now, not when disaster strikes.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-gray-300">Supply chain disruptions increasing globally</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-gray-300">Natural disasters at record frequency</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-gray-300">Economic uncertainty rising worldwide</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
            <div className="flex items-center mb-6">
              <TrendingUp className="w-8 h-8 text-green-400 mr-3" />
              <h3 className="text-2xl font-bold text-white">Preparedness Interest Rising</h3>
            </div>
            
            {/* Simulated trending chart */}
            <div className="relative h-48 bg-gray-900/50 rounded-lg p-4 mb-6">
              <div className="absolute bottom-4 left-4 right-4">
                <svg className="w-full h-32" viewBox="0 0 300 100">
                  <polyline
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3"
                    points="0,80 50,70 100,60 150,45 200,30 250,15 300,10"
                  />
                  <circle cx="300" cy="10" r="4" fill="#10B981" />
                </svg>
              </div>
              <div className="absolute top-2 left-4 text-xs text-gray-400">Search Interest</div>
              <div className="absolute bottom-2 right-4 text-xs text-green-400 font-bold">+340% Growth</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-black text-orange-500 mb-2">Don't Wait</div>
              <div className="text-gray-400">Join thousands preparing for an uncertain future</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Urgency;