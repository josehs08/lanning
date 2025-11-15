import React from 'react';
import Card from './Card';

interface Tematica {
  nombre: string;
  descripcion: string;
  fortaleza: string;
  debilidad: string;
}

const CompositionCard = ({ tematica, className }: { tematica: Tematica; className?: string }) => {
  return (
    <Card className={`mb-4 ${className}`}>
      <h4 className="text-xl font-bold mb-2">{tematica.nombre}</h4>
      <p className="text-gray-300 mb-2">{tematica.descripcion}</p>
      <p className="text-green-400 mb-1">
        <span className="font-bold">Fortaleza:</span> {tematica.fortaleza}
      </p>
      <p className="text-red-400">
        <span className="font-bold">Debilidad:</span> {tematica.debilidad}
      </p>
    </Card>
  );
};

export default CompositionCard;