import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Layers, HeartPulse, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: "Clareamento Dental",
    description: "Recupere a cor natural dos seus dentes com nossas técnicas de clareamento seguras e eficazes.",
  },
  {
    icon: <Layers className="h-10 w-10 text-primary" />,
    title: "Lentes de Contato",
    description: "Transforme seu sorriso com facetas de porcelana ultrafinas, corrigindo imperfeições e cor.",
  },
  {
    icon: <HeartPulse className="h-10 w-10 text-primary" />,
    title: "Implantes Dentários",
    description: "Substitua dentes perdidos com implantes de alta tecnologia, restaurando função e estética.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Ortodontia Moderna",
    description: "Alinhe seu sorriso com aparelhos estéticos e transparentes, para todas as idades.",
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
            <Card key={service.title} className="text-center bg-card hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  {service.icon}
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
