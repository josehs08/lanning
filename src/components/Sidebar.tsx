
'use client';

import React from 'react';
import { lolData } from '@/data';

const Sidebar = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-gray-900 p-8 text-white">
      <h2 className="text-2xl font-bold mb-8">Navegación</h2>
      <nav>
        <ul>
          <li className="mb-4">
            <button onClick={() => scrollTo('resumen')} className="hover:text-purple-400">
              Resumen
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('introduccion')} className="hover:text-purple-400">
              Introducción
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('roles')} className="hover:text-purple-400">
              Roles
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('composiciones')} className="hover:text-purple-400">
              Composiciones
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('triangulo')} className="hover:text-purple-400">
              Triángulo Estratégico
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('dano')} className="hover:text-purple-400">
              Tipos de Daño
            </button>
          </li>
          <li className="mb-4">
            <button onClick={() => scrollTo('counter-picking')} className="hover:text-purple-400">
              Counter Picking
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
