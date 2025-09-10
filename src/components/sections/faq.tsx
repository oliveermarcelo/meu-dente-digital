
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    question: "É necessário agendar uma consulta ou posso ser atendido por ordem de chegada?",
    answer: "Para garantir o melhor atendimento e evitar longas esperas, trabalhamos exclusivamente com agendamento. Você pode agendar sua consulta facilmente através do nosso site, telefone ou WhatsApp.",
  },
  {
    question: "O que devo fazer em caso de uma emergência odontológica?",
    answer: "Para emergências odontológicas, como dor de dente intensa, fraturas ou sangramentos, entre em contato conosco imediatamente. Faremos o possível para agendar um atendimento prioritário no mesmo dia.",
  },
];

export default function Faq() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossos serviços e funcionamento.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
           <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
