import React from 'react';
import { CircleUserRound } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 py-3 flex justify-center items-center">
        <a href="/" className="flex items-center gap-2 text-gray-900" aria-label="Creator - início">
          <CircleUserRound className="text-[#ff764c]" size={28} strokeWidth={2.2} />
          <span className="text-xl font-semibold tracking-tight">Creator</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
