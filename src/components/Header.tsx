
import React from 'react';

const Header = ({ title }: { title: string }) => {
  return (
    <header className="py-8">
      <h1 className="text-4xl font-bold text-center text-white">{title}</h1>
    </header>
  );
};

export default Header;
