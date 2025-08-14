import React from 'react';
import { Shield, ShoppingBag, Bot, Lock, Wifi, Target } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Network",
      subtitle: "Military-Grade Privacy",
      description: "Encrypted discussions, local communities, tactical missions. Connect with verified survivalists in your area while maintaining operational security.",
      highlights: ["End-to-end encryption", "Local tribe formation", "Mission coordination", "Anonymous profiles"]
    },
    {
      icon: ShoppingBag,
      title: "Expert Gear Marketplace",
      subtitle: "Validated Equipment",
      description: "Expert-validated survival gear accessible even offline. Every item tested by military, bushcraft, and emergency management professionals.",
      highlights: ["Expert-tested gear", "Offline catalog access", "Local supplier network", "Bulk group purchases"]
    },
    {
      icon: Bot,
      title: "AI Survivalist Assistant",
      subtitle: "Your Digital Mentor",
      description: "Tactical advice, survival checklists, weather alerts — even without network connection. Your personal survival expert, always ready.",
      highlights: ["Offline AI capability", "Weather monitoring", "Tactical checklists", "Emergency protocols"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF6B00' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            TACTICAL <span className="text-orange-500">ADVANTAGE</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Three core systems designed for maximum preparedness and community resilience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center mb-6">
                  <div className="p-4 bg-gradient-to-br from-orange-500/20 to-green-800/20 rounded-lg border border-orange-500/30">
                    <feature.icon className="w-8 h-8 text-orange-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="text-sm text-orange-400 font-semibold">{feature.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                <ul className="space-y-2">
                  {feature.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-400">
                      <Target className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;