import React from 'react';
import Card from './Card';

interface Role {
  nombre: string;
  descripcion: string;
  arquetipos?: {
    nombre: string;
    descripcion?: string;
    subtipos?: {
      nombre: string;
      ejemplos: string;
      descripcion: string;
    }[];
  }[];
  subclases?: {
    nombre: string;
    ejemplos: string;
    descripcion: string;
  }[];
}

const RoleCard = ({ role, className }: { role: Role; className?: string }) => {
  return (
    <Card className={`mb-8 ${className}`}>
      <h3 className="text-2xl font-bold mb-2">{role.nombre}</h3>
      <p className="text-gray-300 mb-4">{role.descripcion}</p>

      {role.arquetipos && (
        <div>
          <h4 className="text-xl font-bold mb-2">Arquetipos</h4>
          {role.arquetipos.map((arquetipo, index) => (
            <div key={index} className="ml-4 mb-4">
              <h5 className="text-lg font-bold">{arquetipo.nombre}</h5>
              {arquetipo.descripcion && <p className="text-gray-400">{arquetipo.descripcion}</p>}
              {arquetipo.subtipos && (
                <div className="ml-4 mt-2">
                  {arquetipo.subtipos.map((subtipo, subIndex) => (
                    <div key={subIndex} className="mb-2">
                      <h6 className="font-bold">{subtipo.nombre}</h6>
                      <p className="text-sm text-gray-400">
                        <span className="font-bold">Ejemplos:</span> {subtipo.ejemplos}
                      </p>
                      <p className="text-sm text-gray-400">{subtipo.descripcion}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {role.subclases && (
        <div>
          <h4 className="text-xl font-bold mb-2">Subclases de Support</h4>
          {role.subclases.map((subclase, index) => (
            <div key={index} className="ml-4 mb-2">
              <h5 className="font-bold">{subclase.nombre}</h5>
              <p className="text-sm text-gray-400">
                <span className="font-bold">Ejemplos:</span> {subclase.ejemplos}
              </p>
              <p className="text-sm text-gray-400">{subclase.descripcion}</p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RoleCard;