
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image Div */}
      <div className="absolute inset-0 z-0">
          <Image
              src="/hero-background.jpg"
              alt="Fundo da clínica"
              fill
              className="object-cover"
              quality={80}
              priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>


      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight font-headline text-foreground sm:text-5xl md:text-6xl">
              O sorriso que você sempre sonhou, <span className="text-primary">agora é realidade</span>.
            </h1>
            <p className="mt-6 text-lg text-foreground/90 max-w-lg mx-auto md:mx-0">
              Combinamos tecnologia de ponta e cuidado humanizado para transformar seu sorriso e sua autoestima.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Button size="lg" asChild>
                <Link href="#agendamento-rapido">Agende sua Avaliação</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#servicos">Nossos Serviços</Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative -ml-16">
                <Image 
                    src="/image-hero.png"
                    alt="Mulher sorrindo"
                    width={800}
                    height={800}
                    className="rounded-xl object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
