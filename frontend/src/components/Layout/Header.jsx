import React from 'react';
import { Code2, Zap, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white px-6 py-4 shadow-lg border-b border-purple-700/50">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
            <Code2 className="w-6 h-6 text-purple-300" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              CipherStudio Pro
            </h1>
            <p className="text-purple-200 text-sm flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Advanced React IDE by Sahil
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="text-sm font-medium">Sahil</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;