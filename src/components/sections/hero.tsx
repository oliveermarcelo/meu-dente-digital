
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image Div */}
      <div
        className="absolute inset-0 bg-cover bg-top"
        style={{ backgroundImage: "url('/hero-background.jpg')" }}
        data-ai-hint="clinic interior"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col justify-center items-center h-full pb-40">
         <div className="max-w-2xl mx-auto -mt-20">
           <h1 className="text-4xl font-extrabold tracking-tight font-headline text-foreground sm:text-5xl md:text-6xl">
            O sorriso que você sempre sonhou, <span className="text-primary">agora é realidade</span>.
          </h1>
          <p className="mt-6 text-lg text-foreground/90 max-w-lg mx-auto">
            Combinamos tecnologia de ponta e cuidado humanizado para transformar seu sorriso e sua autoestima.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="#agendamento-rapido">Agende sua Avaliação</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#servicos">Nossos Serviços</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
