'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { ImageComparison } from "../ui/image-comparison";

const testimonials = [
  {
    name: "Mariana Costa",
    avatar: "MC",
    text: "Experiência incrível! A equipe é super atenciosa e o resultado do meu clareamento ficou perfeito. Recomendo de olhos fechados!",
    image: "https://picsum.photos/100/100",
    hint: "woman smiling",
  },
  {
    name: "João Almeida",
    avatar: "JA",
    text: "Fiz um implante e todo o processo foi muito tranquilo e sem dor. O Dr. Carlos é um profissional excepcional. Estou muito satisfeito.",
    image: "https://picsum.photos/101/101",
    hint: "man smiling",
  },
  {
    name: "Fernanda Lima",
    avatar: "FL",
    text: "Meu tratamento ortodôntico foi mais rápido do que eu imaginava e os resultados são fantásticos. A clínica é moderna e aconchegante.",
    image: "https://picsum.photos/102/102",
    hint: "happy person"
  },
  {
    name: "Lucas Martins",
    avatar: "LM",
    text: "Atendimento de primeira, desde a recepção até o consultório. Me senti seguro e bem cuidado durante todo o tratamento. ",
    image: "https://picsum.photos/103/103",
    hint: "smiling man"
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 lg:py-24 bg-secondary relative overflow-hidden">
      <div className="bg-pattern-overlay"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="row-start-2 lg:row-start-auto">
                 <div className="text-center lg:text-left mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
                        O que nossos pacientes dizem
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                        A satisfação de quem confia em nosso trabalho é nossa maior recompensa.
                    </p>
                </div>
                <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full max-w-xl mx-auto"
                >
                <CarouselContent className="-ml-4">
                    {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2">
                        <div className="p-1 h-full">
                        <Card className="h-full flex flex-col shadow-lg">
                            <CardContent className="p-8 flex flex-col flex-grow items-center text-center">
                            <Avatar className="w-20 h-20 mb-4 border-2 border-primary">
                                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                            </Avatar>
                            <p className="font-bold text-foreground text-lg">{testimonial.name}</p>
                            <div className="flex gap-1 text-yellow-400 my-4">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                            </div>
                            <p className="text-muted-foreground flex-grow">"{testimonial.text}"</p>
                            </CardContent>
                        </Card>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex -left-4" />
                <CarouselNext className="hidden sm:flex -right-4" />
                </Carousel>
            </div>
            <div className="row-start-1 lg:row-start-auto flex justify-center">
               <ImageComparison 
                    before="/image-01.jpg"
                    after="/image-02.jpg"
               />
            </div>
        </div>
      </div>
    </section>
  );
}
