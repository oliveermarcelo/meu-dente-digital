
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '../ui/button';
import Link from 'next/link';

const faqItems = [
  {
    question: "Quais são os horários de funcionamento da clínica?",
    answer: "Nossas clínicas funcionam de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Recomendamos agendar sua consulta com antecedência.",
  },
  {
    question: "Vocês aceitam planos de saúde?",
    answer: "Sim, aceitamos uma variedade de planos de saúde. Para confirmar se o seu plano é aceito, por favor, entre em contato com a unidade mais próxima ou verifique a lista de convênios em nosso site.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "Aceitamos pagamentos em dinheiro, cartões de crédito (Visa, MasterCard, Elo), cartões de débito e PIX. Oferecemos também opções de parcelamento para tratamentos mais longos.",
  },
  {
    question: "É necessário agendar ou posso ser atendido por ordem de chegada?",
    answer: "Para garantir o melhor atendimento e evitar longas esperas, trabalhamos exclusivamente com agendamento. Você pode agendar sua consulta facilmente através do nosso site, telefone ou WhatsApp.",
  },
  {
    question: "O que devo fazer em caso de uma emergência odontológica?",
    answer: "Para emergências odontológicas, como dor de dente intensa, fraturas ou sangramentos, entre em contato conosco imediatamente. Faremos o possível para agendar um atendimento prioritário no mesmo dia.",
  },
];

export default function Faq() {
  const whatsappUrl = `https://api.whatsapp.com/send?phone=5575982441309&text=${encodeURIComponent("Olá! Vim pelo site e tenho uma dúvida.")}`;

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0 lg:order-last">
                <div className="relative w-full aspect-square max-w-md mx-auto">
                    <Image 
                        src="/image-faq.jpg"
                        alt="Mulher sorrindo satisfeita com o atendimento da clínica"
                        fill
                        className="object-cover rounded-xl shadow-xl"
                    />
                </div>
            </div>
            <div>
                <div className="text-left mb-8">
                <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
                    Tem alguma dúvida?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Encontre respostas para as perguntas mais comuns sobre nossos serviços e funcionamento. Se sua dúvida não estiver aqui, entre em contato!
                </p>
                </div>
                <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="w-full space-y-2">
                    {faqItems.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className='bg-card border rounded-lg px-6'>
                        <AccordionTrigger className="text-left font-semibold text-base hover:no-underline py-5">
                        {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-sm pt-0 pb-5">
                        {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
                </div>
                 <div className="mt-8 text-left">
                    <Button asChild size="lg">
                        <Link href={whatsappUrl} target="_blank">Fale Conosco</Link>
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
