import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img 
              src="/Logo de TribeSafe avec arbre et bouclier.png" 
              alt="TribeSafe Logo" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400 max-w-md">
              The world's first digital survivalist hub. Connecting prepared minds with the tools and community needed to thrive in any situation.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Secure Network</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Gear Marketplace</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">AI Assistant</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Local Tribes</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; 2024 TribeSafe. All rights reserved. Built for those who stay ready.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;