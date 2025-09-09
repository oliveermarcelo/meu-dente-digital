'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef, useState, useCallback } from 'react';
import { scheduleAppointment } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Loader, User, CalendarDays, MapPin, Clock } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/whatsapp-icon';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { unitsData } from '@/lib/units';
import { nationalHolidays } from '@/lib/holidays';

declare global {
    interface Window {
        onSubmit: (token: string) => void;
        grecaptcha: any;
    }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (window.grecaptcha) {
        window.grecaptcha.ready(() => {
            window.grecaptcha.execute(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY, {action: 'submit'}).then((token: string) => {
                if (window.onSubmit) {
                    window.onSubmit(token);
                }
            });
        });
    }
  }

  return (
     <Button 
        type="submit" 
        disabled={pending} 
        className="w-full" 
        size="lg"
        onClick={handleClick}
    >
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
    const [selectedCity, setSelectedCity] = useState<string>('');
    const [selectedUnit, setSelectedUnit] = useState<string>('');
    const [selectedTime, setSelectedTime] = useState<string>('');

    const availableUnits = selectedCity ? unitsData[selectedCity] || [] : [];
    
    const isHoliday = (day: Date) => {
        return nationalHolidays.some(holiday => 
            holiday.getDate() === day.getDate() &&
            holiday.getMonth() === day.getMonth() &&
            holiday.getFullYear() === day.getFullYear()
        );
    }
    
    const handleFormSubmit = useCallback((token: string) => {
        if (formRef.current) {
            const formData = new FormData(formRef.current);
            formData.append('g-recaptcha-response', token);
            const currentAction = formRef.current.action;
            
            // Temporarily change action to dispatch, then revert.
            // This is a workaround to allow server action to be called programmatically.
            const form = formRef.current;
            const originalAction = form.getAttribute('action');
            
            // Create a new function to dispatch the action
            const dispatchAction = () => dispatch(formData);

            // Call the action
            dispatchAction();

        }
    }, [dispatch]);

    useEffect(() => {
        window.onSubmit = handleFormSubmit;
    }, [handleFormSubmit]);


    useEffect(() => {
        if (state.success && state.message) {
            toast({
                title: "Sucesso!",
                description: state.message,
            });
            formRef.current?.reset();
            setDate(undefined);
            setSelectedCity('');
            setSelectedUnit('');
            setSelectedTime('');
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
    
    const handleCityChange = (city: string) => {
        setSelectedCity(city);
        setSelectedUnit('');
    }
    
    // We are not using the form's action directly, but it's good practice to have it.
    // The actual submission is handled via the SubmitButton's onClick and the handleFormSubmit callback.
    const formAction = async (formData: FormData) => {
        // This is a dummy action. The real action is dispatched in handleFormSubmit.
    };

    return (
        <section id="agendamento-rapido" className="relative -mt-24 z-20 pb-0">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-zinc-800 text-zinc-300 p-8 rounded-xl shadow-2xl border max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-center mb-1 font-headline text-white">Agende sua avaliação</h3>
                    <p className="text-zinc-400 text-center mb-8">É rápido, fácil e o primeiro passo para um novo sorriso.</p>
                     <form ref={formRef} action={formAction} className="space-y-6">
                        <input type="hidden" name="date" value={date ? format(date, 'yyyy-MM-dd') : ''} />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="quick-name" className="flex items-center gap-2 text-zinc-300"><User size={16}/> Nome</Label>
                                <Input id="quick-name" name="name" placeholder="Seu nome completo" className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500" />
                                {state.errors?.name && <p className="text-xs text-destructive pt-1">{state.errors.name[0]}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="quick-phone" className="flex items-center gap-2 text-zinc-300"><WhatsappIcon className="w-4 h-4"/> WhatsApp</Label>
                                <Input id="quick-phone" name="phone" placeholder="(XX) XXXXX-XXXX" className="bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500" />
                                {state.errors?.phone && <p className="text-xs text-destructive pt-1">{state.errors.phone[0]}</p>}
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="quick-city" className="flex items-center gap-2 text-zinc-300"><MapPin size={16}/> Cidade</Label>
                                <Select name="city" value={selectedCity} onValueChange={handleCityChange}>
                                    <SelectTrigger id="quick-city" className="bg-zinc-900 border-zinc-700 text-white">
                                        <SelectValue placeholder="Selecione a cidade" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {Object.keys(unitsData).map(city => (
                                            <SelectItem key={city} value={city}>{city}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {state.errors?.city && <p className="text-xs text-destructive pt-1">{state.errors.city[0]}</p>}
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="quick-unit" className="flex items-center gap-2 text-zinc-300"><MapPin size={16}/> Unidade</Label>
                                <Select name="unit" value={selectedUnit} onValueChange={setSelectedUnit} disabled={!selectedCity}>
                                    <SelectTrigger id="quick-unit" className="bg-zinc-900 border-zinc-700 text-white">
                                        <SelectValue placeholder="Selecione a unidade" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                        {availableUnits.map(unit => (
                                            <SelectItem key={unit.address} value={unit.address}>{unit.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {state.errors?.unit && <p className="text-xs text-destructive pt-1">{state.errors.unit[0]}</p>}
                            </div>
                             <div className="space-y-2">
                                 <Label className="flex items-center gap-2 text-zinc-300"><CalendarDays size={16}/> Data de Preferência</Label>
                                 <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal bg-zinc-900 border-zinc-700 text-white hover:bg-zinc-800 hover:text-white",
                                            !date && "text-zinc-500"
                                        )}
                                        >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date ? format(date, "PPP", { locale: ptBR }) : <span>Escolha uma data</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0 bg-zinc-900 border-zinc-700 text-white">
                                        <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        initialFocus
                                        locale={ptBR}
                                        disabled={(day) => day.getDay() === 0 || day < new Date(new Date().setDate(new Date().getDate() - 1)) || isHoliday(day)}
                                        className="[&_button:hover]:!bg-primary/80 [&_button[aria-selected]]:!bg-primary/80"
                                        />
                                    </PopoverContent>
                                </Popover>
                                {state.errors?.date && <p className="text-xs text-destructive pt-1">{state.errors.date[0]}</p>}
                            </div>
                            <div className="space-y-2">
                               <Label htmlFor="quick-time" className="flex items-center gap-2 text-zinc-300"><Clock size={16}/> Horário de Preferência</Label>
                               <Select name="time" value={selectedTime} onValueChange={setSelectedTime}>
                                  <SelectTrigger id="quick-time" className="bg-zinc-900 border-zinc-700 text-white">
                                     <SelectValue placeholder="Selecione um horário" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                                     <SelectItem value="manha">Manhã</SelectItem>
                                     <SelectItem value="tarde">Tarde</SelectItem>
                                     <SelectItem value="qualquer">Qualquer Horário</SelectItem>
                                  </SelectContent>
                               </Select>
                               {state.errors?.time && <p className="text-xs text-destructive pt-1">{state.errors.time[0]}</p>}
                            </div>
                        </div>
                        
                         <SubmitButton />
                    </form>
                </div>
            </div>
        </section>
    )
}
