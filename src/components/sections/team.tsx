
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

const teamMembers = [
  {
    name: "Dr. Ana Silva",
    role: "Ortodontista",
    image: "/dra-ana.jpg",
    hint: "professional woman"
  },
  {
    name: "Dr. Carlos Oliveira",
    role: "Implantodontista",
    image: "/dr-carlos.jpg",
    hint: "professional man"
  },
  {
    name: "Dr. Sofia Martins",
    role: "Endodontista",
    image: "/dra-sofia.jpg",
    hint: "professional woman smiling"
  },
  {
    name: "Dr. Rafael Pereira",
    role: "Clínico Geral",
    image: "/dr-rafael.jpg",
    hint: "professional man smiling"
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-16 lg:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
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
              <CardContent className="p-6 bg-foreground text-card-foreground relative h-28">
                 <div className="absolute inset-0 p-6 flex flex-col justify-center items-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                    <CardTitle className="text-xl font-headline text-background">{member.name}</CardTitle>
                    <CardDescription className="text-primary font-medium mt-1">{member.role}</CardDescription>
                </div>
                <div className="absolute inset-0 p-6 flex justify-center items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link href="#" className="text-background/80 hover:text-primary transition-colors"><Instagram size={24} /></Link>
                    <Link href="#" className="text-background/80 hover:text-primary transition-colors"><Facebook size={24} /></Link>
                    <Link href="#" className="text-background/80 hover:text-primary transition-colors"><Linkedin size={24} /></Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
