'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { scheduleAppointment } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Loader, User, CalendarDays } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/whatsapp-icon';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto" size="lg">
      {pending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
      Agendar Agora
    </Button>
  );
}


export default function QuickAppointment() {
    const initialState = { success: false, message: null, errors: null };
    const [state, dispatch] = useFormState(scheduleAppointment, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const [date, setDate] = useState<Date>();

    useEffect(() => {
        if (state.success && state.message) {
            toast({
                title: "Sucesso!",
                description: state.message,
            });
            formRef.current?.reset();
            setDate(undefined);
        } else if (state.errors) {
            // No toast for validation errors, they are displayed inline
        }
        else if (!state.success && state.message) {
            toast({
                variant: "destructive",
                title: "Erro no Agendamento",
                description: state.message,
            });
        }
    }, [state, toast]);

    return (
        <section id="agendamento-rapido" className="relative -mt-24 z-20 pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-card p-8 rounded-xl shadow-2xl border max-w-5xl mx-auto">
                    <h3 className="text-2xl font-bold text-center mb-1 font-headline text-foreground">Agende sua avaliação</h3>
                    <p className="text-muted-foreground text-center mb-8">É rápido, fácil e o primeiro passo para um novo sorriso.</p>
                     <form ref={formRef} action={dispatch} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                        <input type="hidden" name="time" value="qualquer" />
                        <input type="hidden" name="date" value={date ? format(date, 'yyyy-MM-dd') : ''} />
                        <div className="space-y-2">
                            <Label htmlFor="quick-name" className="flex items-center gap-2"><User size={16}/> Nome</Label>
                            <Input id="quick-name" name="name" placeholder="Seu nome completo" />
                            {state.errors?.name && <p className="text-xs text-destructive pt-1">{state.errors.name[0]}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="quick-phone" className="flex items-center gap-2"><WhatsappIcon className="w-4 h-4"/> WhatsApp</Label>
                            <Input id="quick-phone" name="phone" placeholder="(XX) XXXXX-XXXX" />
                            {state.errors?.phone && <p className="text-xs text-destructive pt-1">{state.errors.phone[0]}</p>}
                        </div>
                        <div className="space-y-2">
                             <Label className="flex items-center gap-2"><CalendarDays size={16}/> Data de Preferência</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal h-11 text-base md:text-sm",
                                        !date && "text-muted-foreground"
                                    )}
                                    >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP", { locale: ptBR }) : <span>Escolha uma data</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                    locale={ptBR}
                                    disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
                                    />
                                </PopoverContent>
                            </Popover>
                            {state.errors?.date && <p className="text-xs text-destructive pt-1">{state.errors.date[0]}</p>}
                        </div>
                         <SubmitButton />
                    </form>
                </div>
            </div>
        </section>
    )
}