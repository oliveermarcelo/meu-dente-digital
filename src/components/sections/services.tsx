'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { WhatsappIcon } from "../icons/whatsapp-icon";

const services = [
  {
    title: "Prótese",
    description: "Recupere a função e a estética do seu sorriso com próteses dentárias personalizadas e de alta qualidade.",
    image: "https://picsum.photos/600/800",
    hint: "dental prosthesis",
  },
  {
    title: "Aparelho",
    description: "Soluções ortodônticas modernas e discretas para um sorriso perfeitamente alinhado em qualquer idade.",
    image: "https://picsum.photos/601/801",
    hint: "orthodontic braces",
  },
  {
    title: "Clareamento",
    description: "Conquiste um sorriso mais branco e radiante com nossas técnicas de clareamento dental seguras e eficazes.",
    image: "https://picsum.photos/602/802",
    hint: "teeth whitening",
  },
  {
    title: "Periodontia",
    description: "Cuidado especializado para a saúde das suas gengivas, prevenindo e tratando doenças periodontais.",
    image: "https://picsum.photos/603/803",
    hint: "periodontics gum",
  },
  {
    title: "Implante",
    description: "A solução definitiva para a perda de dentes, com implantes que se parecem e funcionam como dentes naturais.",
    image: "https://picsum.photos/604/804",
    hint: "dental implant",
  },
  {
    title: "Prevenção",
    description: "Mantenha seu sorriso saudável com limpezas regulares, exames e orientação profissional de higiene bucal.",
    image: "https://picsum.photos/605/805",
    hint: "dental checkup",
  },
  {
    title: "Cirurgias",
    description: "Procedimentos cirúrgicos realizados com a máxima segurança e conforto por nossa equipe de especialistas.",
    image: "https://picsum.photos/606/806",
    hint: "dental surgery",
  },
  {
    title: "Extrações em Geral",
    description: "Extrações dentárias realizadas de forma segura e cuidadosa, visando sempre o seu bem-estar.",
    image: "https://picsum.photos/607/807",
    hint: "tooth extraction",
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
                 <Card className="overflow-hidden h-full rounded-lg shadow-lg group-hover:shadow-primary/20 transition-shadow duration-300 flex flex-col">
                  <div className="relative h-64 w-full">
                    <Image
                      src={service.image}
                      alt={`Imagem do serviço ${service.title}`}
                      data-ai-hint={service.hint}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold font-headline text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm flex-grow mb-4">{service.description}</p>
                    <Button variant="link" asChild className="p-0 h-auto self-start text-primary">
                       <Link href="#agendamento-rapido">
                            Saiba Mais <WhatsappIcon className="ml-2 h-4 w-4" />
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
