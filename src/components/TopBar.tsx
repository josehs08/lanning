
'use client';

import React from 'react';

const TopBar = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900 bg-opacity-50 backdrop-blur-md z-10">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <h1 className="text-2xl font-bold">Guía de Estrategia</h1>
          <ul className="flex items-center space-x-8">
            <li>
              <button onClick={() => scrollTo('resumen')} className="hover:text-purple-400">
                Resumen
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('introduccion')} className="hover:text-purple-400">
                Introducción
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('roles')} className="hover:text-purple-400">
                Roles
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('composiciones')} className="hover:text-purple-400">
                Composiciones
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('triangulo')} className="hover:text-purple-400">
                Triángulo
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('dano')} className="hover:text-purple-400">
                Daño
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo('counter-picking')} className="hover:text-purple-400">
                Counter
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default TopBar;
