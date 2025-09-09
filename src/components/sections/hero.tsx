import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center bg-background">
      <div className="absolute inset-0">
        <Image
          src="/hero-background.jpg"
          alt="Paciente sorrindo"
          data-ai-hint="clinic interior"
          fill
          className="object-cover"
          style={{
            backgroundImage: 'linear-gradient(to top, hsl(var(--secondary)), hsl(var(--background) / 0.8), transparent), linear-gradient(hsl(var(--background) / 0.3), hsl(var(--background) / 0.3))',
          }}
        />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl text-center mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight font-headline text-foreground sm:text-5xl md:text-6xl">
            O sorriso que você sempre sonhou, <span className="text-primary">agora é realidade</span>.
          </h1>
          <p className="mt-6 text-lg text-foreground/90 max-w-lg mx-auto">
            Combinamos tecnologia de ponta e cuidado humanizado para transformar seu sorriso e sua autoestima.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="#agendar">Agende sua Avaliação</Link>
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
