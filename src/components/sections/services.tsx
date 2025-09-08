import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Layers, HeartPulse, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Clareamento Dental",
    description: "Técnicas seguras e eficazes para um sorriso visivelmente mais branco e radiante.",
  },
  {
    icon: <Layers className="h-8 w-8 text-primary" />,
    title: "Lentes de Contato",
    description: "Corrija imperfeições e transforme seu sorriso com facetas de porcelana ultrafinas.",
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: "Implantes Dentários",
    description: "Substitua dentes perdidos com tecnologia de ponta, restaurando a função e a estética.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Ortodontia Moderna",
    description: "Alinhe seu sorriso de forma discreta e confortável com nossos aparelhos estéticos.",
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
            <Card key={service.title} className="bg-card text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full">
                    {service.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-xl font-headline mb-3">{service.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}