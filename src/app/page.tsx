
'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Section from '@/components/Section';
import AnimatedCard from '@/components/AnimatedCard';
import { lolData } from '@/data';
import RoleCard from '@/components/RoleCard';
import CompositionCard from '@/components/CompositionCard';
import AnimatedTitle from '@/components/AnimatedTitle';

export default function Home() {
  const [selectedRole, setSelectedRole] = useState(lolData.roles[0]);
  const [selectedComposition, setSelectedComposition] = useState(lolData.composiciones.tematicas[0]);

  return (
    <main className="container mx-auto px-4">
      <Header title={lolData.resumen.titulo} />

      <Section id="resumen">
        <AnimatedCard>
          <h2 className="text-2xl font-bold mb-4">Resumen Ejecutivo</h2>
          <p className="text-gray-300">{lolData.resumen.resumenEjecutivo}</p>
        </AnimatedCard>
      </Section>

      <Section id="introduccion">
        <AnimatedCard>
          <h2 className="text-2xl font-bold mb-4">{lolData.introduccion.titulo}</h2>
          <p className="text-gray-300">{lolData.introduccion.contenido}</p>
        </AnimatedCard>
      </Section>

      <Section id="roles">
        <AnimatedTitle>
          <h2 className="text-3xl font-bold text-center mb-8">Los Cinco Roles Fundamentales</h2>
        </AnimatedTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <ul>
              {lolData.roles.map((role, index) => (
                <li key={index} className="mb-4">
                  <button
                    onClick={() => setSelectedRole(role)}
                    className={`w-full text-left p-4 rounded-lg transition-colors duration-300 ${
                      selectedRole.nombre === role.nombre
                        ? 'bg-purple-700'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    {role.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2">
            <AnimatedCard>
              <RoleCard role={selectedRole} />
            </AnimatedCard>
          </div>
        </div>
      </Section>

      <Section id="composiciones">
        <AnimatedTitle>
          <h2 className="text-3xl font-bold text-center mb-8">{lolData.composiciones.titulo}</h2>
        </AnimatedTitle>
        <p className="text-center text-gray-300 mb-8">{lolData.composiciones.descripcion}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <ul>
              {lolData.composiciones.tematicas.map((tematica, index) => (
                <li key={index} className="mb-4">
                  <button
                    onClick={() => setSelectedComposition(tematica)}
                    className={`w-full text-left p-4 rounded-lg transition-colors duration-300 ${
                      selectedComposition.nombre === tematica.nombre
                        ? 'bg-purple-700'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    {tematica.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2">
            <AnimatedCard>
              <CompositionCard tematica={selectedComposition} />
            </AnimatedCard>
          </div>
        </div>
      </Section>

      <Section id="triangulo">
        <AnimatedTitle>
          <h2 className="text-3xl font-bold text-center mb-8">{lolData.trianguloEstrategico.titulo}</h2>
        </AnimatedTitle>
        <p className="text-center text-gray-300 mb-8">{lolData.trianguloEstrategico.descripcion}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lolData.trianguloEstrategico.interacciones.map((interaccion, index) => (
            <AnimatedCard key={index}>
              <h4 className="text-xl font-bold mb-2">{interaccion.nombre}</h4>
              <p className="text-gray-300">{interaccion.descripcion}</p>
            </AnimatedCard>
          ))}
        </div>
      </Section>

      <Section id="dano">
        <AnimatedTitle>
          <h2 className="text-3xl font-bold text-center mb-8">{lolData.tiposDeDano.titulo}</h2>
        </AnimatedTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {lolData.tiposDeDano.tipos.map((tipo, index) => (
            <AnimatedCard key={index}>
              <h4 className="text-xl font-bold mb-2">{tipo.nombre}</h4>
              <p className="text-gray-300">{tipo.descripcion}</p>
            </AnimatedCard>
          ))}
        </div>
        <AnimatedCard>
          <h3 className="text-2xl font-bold mb-4">{lolData.tiposDeDano.perfiles.titulo}</h3>
          <ul className="list-disc list-inside">
            {lolData.tiposDeDano.perfiles.puntos.map((punto, index) => (
              <li key={index} className="text-gray-300 mb-2" dangerouslySetInnerHTML={{ __html: punto }}></li>
            ))}
          </ul>
        </AnimatedCard>
      </Section>

      <Section id="counter-picking">
        <AnimatedTitle>
          <h2 className="text-3xl font-bold text-center mb-8">{lolData.counterPicking.titulo}</h2>
        </AnimatedTitle>
        <p className="text-center text-gray-300 mb-8">{lolData.counterPicking.descripcion}</p>
        <div className="flex flex-col gap-4">
          {lolData.counterPicking.ranking.map((item, index) => (
            <AnimatedCard key={index}>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl font-bold mr-4">{item.rango}</span>
                  <div>
                    <h4 className="text-xl font-bold">{item.rol}</h4>
                    <p className="text-gray-400">Impacto: {item.impacto}</p>
                  </div>
                </div>
                <p className="text-gray-300 hidden md:block">{item.justificacion}</p>
              </div>
              <p className="text-gray-300 mt-2 md:hidden">{item.justificacion}</p>
            </AnimatedCard>
          ))}
        </div>
      </Section>
    </main>
  );
}
