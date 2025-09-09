'use client';

import { useState, useRef, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getFaqAnswer } from '@/app/actions';
import { Send, User, Bot, Loader } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { LogoIcon } from '../icons/logo-icon';

type Message = {
  role: 'user' | 'bot' | 'loading';
  content: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending} aria-label="Enviar pergunta">
      {pending ? <Loader className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
    </Button>
  );
}

export default function Faq() {
  const [messages, setMessages] = useState<Message[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [state, formAction] = useFormState(async (prevState: any, formData: FormData) => {
    const question = formData.get('question') as string;
    if (!question || question.trim().length < 3) return;

    setMessages((prev) => [...prev, { role: 'user', content: question }, { role: 'loading', content: '' }]);
    
    const result = await getFaqAnswer(prevState, formData);
    
    setMessages((prev) => {
      const newMessages = prev.filter(m => m.role !== 'loading');
      if (result.data?.answer) {
        return [...newMessages, { role: 'bot', content: result.data.answer }];
      }
      if (result.error) {
        return [...newMessages, { role: 'bot', content: result.error }];
      }
      if(result.errors?.question) {
        return [...newMessages, { role: 'bot', content: result.errors.question[0] }];
      }
      return newMessages;
    });

    return result;
  }, { data: null, error: null, errors: null });

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await formAction(new FormData(e.currentTarget));
    formRef.current?.reset();
  };

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Tem alguma dúvida? Nosso assistente de IA está pronto para ajudar 24/7.
          </p>
        </div>
        <div className="max-w-2xl mx-auto border rounded-lg shadow-lg bg-card">
          <ScrollArea className="h-[400px] w-full p-4" ref={scrollAreaRef}>
            <div className="space-y-6">
              {messages.map((message, index) => (
                <div key={index} className={cn('flex items-start gap-3', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                  {message.role !== 'user' && (
                    <Avatar className="w-8 h-8 bg-primary text-primary-foreground flex-shrink-0">
                      <AvatarFallback className="bg-transparent"><LogoIcon className="w-6 h-6 text-foreground p-1"/></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn('max-w-[85%] rounded-lg p-3 text-sm shadow-sm', message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                    {message.role === 'loading' ? (
                       <div className="flex items-center gap-2">
                        <Loader className="h-4 w-4 animate-spin flex-shrink-0" /> <span>Digitando...</span>
                       </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    )}
                  </div>
                  {message.role === 'user' && (
                     <Avatar className="w-8 h-8 bg-secondary flex-shrink-0">
                      <AvatarFallback><User className="w-4 h-4"/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <p>Digite sua pergunta sobre nossos serviços, políticas ou saúde bucal.</p>
                  <p className="text-xs mt-2">Ex: "Vocês aceitam plano de saúde?"</p>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="p-4 border-t bg-background/50 rounded-b-lg">
            <form ref={formRef} onSubmit={handleFormSubmit} className="flex gap-2">
              <Input name="question" placeholder="Faça uma pergunta..." className="flex-1" autoComplete="off" />
              <SubmitButton />
            </form>
             {state?.errors?.question && <p className="text-sm font-medium text-destructive mt-2">{state.errors.question[0]}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
