'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "../ui/button";
import Link from "next/link";
import { Stethoscope, Scissors, Syringe, ShieldCheck, HeartPulse, Microscope } from 'lucide-react';
import { ToothIcon } from '../icons/tooth-icon';
import React from "react";

const services = [
  {
    title: "Prótese",
    description: "Recupere a função e a estética do seu sorriso com próteses dentárias personalizadas e de alta qualidade.",
    icon: <ToothIcon className="w-10 h-10" />,
  },
  {
    title: "Aparelho",
    description: "Soluções ortodônticas modernas e discretas para um sorriso perfeitamente alinhado em qualquer idade.",
    icon: <Stethoscope className="w-10 h-10" />, // Alternative for braces
  },
  {
    title: "Clareamento",
    description: "Conquiste um sorriso mais branco e radiante com nossas técnicas de clareamento dental seguras e eficazes.",
    icon: <HeartPulse className="w-10 h-10" />, // Represents cosmetic care
  },
  {
    title: "Periodontia",
    description: "Cuidado especializado para a saúde das suas gengivas, prevenindo e tratando doenças periodontais.",
    icon: <ShieldCheck className="w-10 h-10" />, // Represents protection
  },
  {
    title: "Implante",
    description: "A solução definitiva para a perda de dentes, com implantes que se parecem e funcionam como dentes naturais.",
    icon: <ToothIcon className="w-10 h-10" />,
  },
  {
    title: "Prevenção",
    description: "Mantenha seu sorriso saudável com limpezas regulares, exames e orientação profissional de higiene bucal.",
    icon: <Microscope className="w-10 h-10" />, // Represents examination
  },
  {
    title: "Cirurgias",
    description: "Procedimentos cirúrgicos realizados com a máxima segurança e conforto por nossa equipe de especialistas.",
    icon: <Scissors className="w-10 h-10" />,
  },
  {
    title: "Extrações em Geral",
    description: "Extrações dentárias realizadas de forma segura e cuidadosa, visando sempre o seu bem-estar.",
    icon: <Syringe className="w-10 h-10" />,
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
            loop: true,
          }}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {services.map((service, index) => (
              <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 group">
                 <Card className="overflow-hidden h-full rounded-lg shadow-sm hover:shadow-lg hover:border-primary/50 transition-all duration-300 flex flex-col text-center bg-card">
                   <CardContent className="p-8 flex flex-col flex-grow items-center justify-center">
                    <div className="mb-6 bg-primary/10 text-primary p-4 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {React.cloneElement(service.icon, { className: "w-8 h-8" })}
                    </div>
                    <h3 className="text-xl font-bold font-headline text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm flex-grow mb-6">{service.description}</p>
                    <Button variant="link" asChild className="p-0 h-auto text-primary">
                       <Link href="#agendamento-rapido">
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
