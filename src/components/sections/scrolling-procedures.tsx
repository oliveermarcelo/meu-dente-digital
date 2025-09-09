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
    <div className="absolute bottom-10 left-0 w-full overflow-hidden">
      <div className="relative h-full">
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(to right, hsl(var(--background)) 0%, transparent 10%, transparent 90%, hsl(var(--background)) 100%)',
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
