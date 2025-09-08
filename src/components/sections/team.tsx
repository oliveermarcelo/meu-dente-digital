import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Dr. Ana Silva",
    role: "Ortodontista",
    image: "https://picsum.photos/400/400",
    hint: "professional woman"
  },
  {
    name: "Dr. Carlos Oliveira",
    role: "Implantodontista",
    image: "https://picsum.photos/401/401",
    hint: "professional man"
  },
  {
    name: "Dr. Sofia Martins",
    role: "Endodontista",
    image: "https://picsum.photos/402/402",
    hint: "professional woman smiling"
  },
  {
    name: "Dr. Rafael Pereira",
    role: "Clínico Geral",
    image: "https://picsum.photos/403/403",
    hint: "professional man smiling"
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
            Conheça nossa equipe de especialistas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Profissionais dedicados e apaixonados por criar sorrisos saudáveis e felizes.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="overflow-hidden text-center group">
              <CardHeader className="p-0">
                <div className="relative h-80 w-full">
                  <Image
                    src={member.image}
                    alt={`Foto de ${member.name}`}
                    data-ai-hint={member.hint}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-headline">{member.name}</CardTitle>
                <CardDescription className="text-primary font-medium mt-1">{member.role}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
