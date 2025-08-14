import React from 'react';
import { Award, Users, Shield, CheckCircle } from 'lucide-react';

const Authority = () => {
  const credentials = [
    "Military Special Operations",
    "Bushcraft Experts",
    "Emergency Management",
    "Cybersecurity Specialists"
  ];

  return (
    <section id="authority" className="py-20 bg-gradient-to-b from-gray-900 to-black relative">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-green-800/5"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-orange-500/20 to-green-800/20 rounded-full border border-orange-500/30">
              <Award className="w-12 h-12 text-orange-500" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            VALIDATED BY <span className="text-orange-500">EXPERTS</span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Trusted and validated by professionals in military operations, bushcraft, and emergency management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {credentials.map((credential, index) => (
            <div key={index} className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center hover:border-orange-500/50 transition-all duration-300">
              <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <h3 className="text-white font-bold text-sm">{credential}</h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-black text-orange-500 mb-2">15+</div>
              <div className="text-gray-400 font-semibold">Years Combined Experience</div>
            </div>
            <div>
              <div className="text-3xl font-black text-green-400 mb-2">500+</div>
              <div className="text-gray-400 font-semibold">Gear Items Tested</div>
            </div>
            <div>
              <div className="text-3xl font-black text-orange-500 mb-2">24/7</div>
              <div className="text-gray-400 font-semibold">Expert Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Authority;