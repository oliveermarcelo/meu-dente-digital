import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Layers, HeartPulse, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Sparkles className="h-8 w-8 text-white" />,
    title: "Clareamento Dental",
    description: "Técnicas seguras para um sorriso mais branco e radiante.",
    image: "https://picsum.photos/600/800",
    hint: "teeth whitening"
  },
  {
    icon: <Layers className="h-8 w-8 text-white" />,
    title: "Lentes de Contato",
    description: "Corrija imperfeições e transforme seu sorriso com facetas de porcelana.",
    image: "https://picsum.photos/601/801",
    hint: "dental veneers"
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-white" />,
    title: "Implantes Dentários",
    description: "Substitua dentes perdidos com tecnologia de ponta, restaurando a função.",
    image: "https://picsum.photos/602/802",
    hint: "dental implant"
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-white" />,
    title: "Ortodontia Moderna",
    description: "Alinhe seu sorriso com aparelhos estéticos e transparentes.",
    image: "https://picsum.photos/603/803",
    hint: "orthodontics"
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
            Soluções completas para sua saúde bucal
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de tratamentos odontológicos para garantir o seu melhor sorriso.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="relative group overflow-hidden rounded-xl text-white shadow-2xl transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
              <Image
                src={service.image}
                alt={service.title}
                data-ai-hint={service.hint}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
              <div className="relative flex flex-col h-full p-6 justify-end">
                <div className="mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold font-headline mb-2">{service.title}</h3>
                <p className="text-white/80 text-sm">{service.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
