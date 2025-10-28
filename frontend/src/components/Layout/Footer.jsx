import React from 'react';
import { Heart, Code2, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-4 border-t border-purple-700/50">
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-purple-300" />
          <span className="text-white text-sm">Crafted with</span>
          <Heart size={14} className="text-pink-400 animate-pulse" fill="currentColor" />
          <span className="text-white text-sm">by</span>
          <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text font-bold text-sm flex items-center gap-1">
            <Sparkles size={12} className="text-purple-300" />
            Sahil
          </span>
        </div>
        <p className="text-purple-200 text-xs text-center">
          © 2024 CipherStudio Pro. Empowering developers worldwide.
        </p>
      </div>
    </footer>
  );
};

export default Footer;