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
  const duplicatedProcedures = [...procedures, ...procedures, ...procedures];

  return (
    <div className="w-full overflow-hidden container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative h-full">
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, hsl(var(--background)) 0%, transparent 20%, transparent 80%, hsl(var(--background)) 100%)',
          }}
        />
        <div className="animate-scroll flex gap-12">
          {duplicatedProcedures.map((procedure, index) => (
            <div key={index} className="flex-shrink-0 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span className="text-lg font-medium text-foreground/80 whitespace-nowrap">
                {procedure}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScrollingProcedures;
