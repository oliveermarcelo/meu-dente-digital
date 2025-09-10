'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "../ui/button";
import Link from "next/link";
import { AlignHorizontalJustifyCenter, Smile, ShieldCheck, Scissors, HeartPulse, Gem } from 'lucide-react';
import React from "react";
import { ToothIcon } from "../icons/tooth-icon";

export const services = [
  {
    title: "Implante",
    description: "A solução definitiva para a perda de dentes, com implantes que se parecem e funcionam como dentes naturais.",
    icon: <ToothIcon />,
  },
  {
    title: "Prevenção",
    description: "Mantenha seu sorriso saudável com limpezas regulares, exames e orientação profissional de higiene bucal.",
    icon: <ShieldCheck />,
  },
    {
    title: "Cirurgias",
    description: "Procedimentos cirúrgicos realizados com a máxima segurança e conforto por nossa equipe de especialistas.",
    icon: <Scissors />,
  },
  {
    title: "Odontopediatria",
    description: "Cuidado especial e carinhoso para os sorrisos das crianças, garantindo uma base saudável para a vida toda.",
    icon: <HeartPulse />,
  },
  {
    title: "Aparelho",
    description: "Soluções ortodônticas modernas e discretas para um sorriso perfeitamente alinhado em qualquer idade.",
    icon: <AlignHorizontalJustifyCenter />,
  },
  {
    title: "Clareamento",
    description: "Conquiste um sorriso mais branco e radiante com nossas técnicas de clareamento dental seguras e eficazes.",
    icon: <Smile />,
  },
  {
    title: "Prótese",
    description: "Recupere a função e a estética do seu sorriso com próteses dentárias personalizadas e de alta qualidade.",
    icon: <ToothIcon />,
  },
];

export default function Services() {
  const phoneNumber = "5575982441309";
  
  const generateWhatsAppLink = (serviceTitle: string) => {
    const message = encodeURIComponent(`Olá, gostaria de saber mais sobre o procedimento de ${serviceTitle}...`);
    return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
  }

  return (
    <section id="servicos" className="py-20 lg:py-24 bg-secondary relative overflow-hidden">
      <div className="bg-pattern-overlay"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
            Tratamentos odontológicos de excelência
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore nossas especialidades e descubra como podemos transformar o seu sorriso com tecnologia e cuidado.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {services.map((service, index) => (
              <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 group">
                 <Card className="h-full rounded-lg shadow-sm hover:border-primary transition-colors duration-300 flex flex-col text-center bg-card border">
                   <CardContent className="p-8 flex flex-col flex-grow items-center justify-start">
                    <div className="mb-6 bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center">
                      {React.cloneElement(service.icon, { className: "w-8 h-8", strokeWidth: 1.5 })}
                    </div>
                    <h3 className="text-xl font-bold font-headline text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm flex-grow mb-6">{service.description}</p>
                    <Button variant="link" asChild className="p-0 h-auto text-primary font-semibold">
                       <Link href={generateWhatsAppLink(service.title)} target="_blank">
                            Saiba Mais
                       </Link>
                    </Button>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden xl:flex" />
          <CarouselNext className="hidden xl:flex" />
        </Carousel>
      </div>
    </section>
  );
}
