'use client';

import { CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const procedures = [
  "Prótese",
  "Aparelho",
  "Clareamento",
  "Periodontia",
  "Implante",
  "Prevenção",
  "Cirurgias",
  "Extrações em Geral",
  "Odontopediatria",
  "Endodontia",
  "Restaurações",
];

const ScrollingProcedures = () => {
  // Duplicar a lista para criar o efeito de loop infinito
  const duplicatedProcedures = [...procedures, ...procedures, ...procedures];

  return (
    <div className="w-full max-w-4xl mx-auto overflow-hidden relative h-10">
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, hsl(var(--background)) 0%, transparent 15%, transparent 85%, hsl(var(--background)) 100%)',
        }}
      />
      <div className="absolute top-0 left-0 flex animate-scroll">
        {duplicatedProcedures.map((procedure, index) => (
          <div key={index} className="flex-shrink-0 flex items-center gap-2 mx-6">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span className="text-lg font-medium text-foreground/80 whitespace-nowrap">
              {procedure}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingProcedures;
