import React, { useState } from 'react';
import { Mail, MessageCircle, Shield, Users } from 'lucide-react';

const OptIn = () => {
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="access" className="py-20 bg-gradient-to-b from-red-900/20 to-black relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-green-800/20 to-green-900/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-12">
            <Shield className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-black text-white mb-4">WELCOME TO THE TRIBE</h2>
            <p className="text-xl text-gray-300 mb-6">
              Your early access request has been secured. You'll receive priority notification when TribeSafe launches.
            </p>
            <div className="flex justify-center items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span>Position Reserved</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></div>
                <span>Notifications Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="access" className="py-20 bg-gradient-to-b from-red-900/20 to-black relative">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-green-800/5"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-orange-500/20 to-green-800/20 rounded-full border border-orange-500/30">
              <Users className="w-12 h-12 text-orange-500" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            YOUR PLACE IN THE <span className="text-orange-500">CAMP</span> AWAITS
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join the exclusive early access list and be among the first to experience the future of survivalist networking.
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  <MessageCircle className="w-4 h-4 inline mr-2" />
                  Telegram Username (Optional)
                </label>
                <input
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="@username"
                />
              </div>
            </div>
            
            <div className="text-center">
              <button
                type="submit"
                className="group relative inline-flex items-center px-12 py-4 text-lg font-bold text-black bg-gradient-to-r from-orange-500 to-orange-400 rounded-lg hover:from-orange-400 hover:to-orange-300 transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                <span className="relative z-10">RESERVE MY EARLY ACCESS</span>
              </button>
            </div>
            
            <div className="text-center text-sm text-gray-500">
              <p>By joining, you agree to receive updates about TribeSafe. Unsubscribe anytime.</p>
              <p className="mt-2">🔒 Your information is encrypted and never shared.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default OptIn;