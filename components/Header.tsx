
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 pb-2">
        AI Prompt Maker
      </h1>
      <p className="text-lg text-gray-400 mt-2">
        Yapay zeka modelleri için mükemmel promptları kolayca oluşturun.
      </p>
    </header>
  );
};

export default Header;
