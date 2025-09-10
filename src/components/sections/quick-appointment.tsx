
'use client';

import { useState, useTransition } from 'react';
import { scheduleAppointment, AppointmentState, AppointmentData } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Loader, User, CalendarDays, MapPin, Clock, ArrowRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/whatsapp-icon';
import { ToothIcon } from '@/components/icons/tooth-icon';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { unitsData } from '@/lib/units';
import { nationalHolidays } from '@/lib/holidays';
import { services } from './services';


declare global {
    interface Window {
        grecaptcha: any;
    }
}

export default function QuickAppointment() {
    const { toast } = useToast();
    const [step, setStep] = useState(1);
    const [isPending, startTransition] = useTransition();
    const [state, setState] = useState<AppointmentState>({ success: false, errors: null, message: null });

    // Form fields state
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [selectedCity, setSelectedCity] = useState<string>('');
    const [selectedUnit, setSelectedUnit] = useState<string>('');
    const [date, setDate] = useState<Date>();
    const [selectedTime, setSelectedTime] = useState<string>('');
    const [selectedTreatment, setSelectedTreatment] = useState<string>('');


    const availableUnits = selectedCity ? unitsData[selectedCity] || [] : [];
    
    const isHoliday = (day: Date) => {
        return nationalHolidays.some(holiday => 
            holiday.getDate() === day.getDate() &&
            holiday.getMonth() === day.getMonth() &&
            holiday.getFullYear() === day.getFullYear()
        );
    }
    
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, '');
        let formattedValue = rawValue;

        if (rawValue.length > 0) {
            formattedValue = `(${rawValue.substring(0, 2)}`;
        }
        if (rawValue.length > 2) {
            const isMobile = rawValue.length > 10;
            if (isMobile) {
                formattedValue = `(${rawValue.substring(0, 2)}) ${rawValue.substring(2, 7)}-${rawValue.substring(7, 11)}`;
            } else {
                 formattedValue = `(${rawValue.substring(0, 2)}) ${rawValue.substring(2, 6)}-${rawValue.substring(6, 10)}`;
            }
        }
        
        if (rawValue.length <= 11) {
            setPhone(formattedValue);
        }
    };
    
    const handleSubmit = async () => {
        const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
        if (!window.grecaptcha || !siteKey) {
            console.error("reCAPTCHA não carregado ou chave do site não configurada");
            toast({
                variant: "destructive",
                title: "Erro de Configuração",
                description: "O reCAPTCHA não pôde ser carregado. Tente novamente mais tarde.",
            });
            return;
        }

        startTransition(() => {
            window.grecaptcha.ready(() => {
                window.grecaptcha.execute(siteKey, { action: 'submit' }).then(async (token: string) => {
                    
                    const formData: AppointmentData = {
                        name,
                        phone,
                        city: selectedCity,
                        unit: selectedUnit,
                        date: date ? format(date, 'yyyy-MM-dd') : undefined,
                        time: selectedTime,
                        treatment: selectedTreatment,
                        recaptchaToken: token,
                    };

                    const result = await scheduleAppointment(formData);
                    setState(result);

                    if (result.success) {
                        toast({
                            title: "Sucesso!",
                            description: result.message,
                        });
                        setName('');
                        setPhone('');
                        setDate(undefined);
                        setSelectedCity('');
                        setSelectedUnit('');
                        setSelectedTime('');
                        setSelectedTreatment('');
                        setStep(1);
                    } else {
                        toast({
                            variant: "destructive",
                            title: "Erro no Agendamento",
                            description: result.message || "Por favor, corrija os erros e tente novamente.",
                        });
                    }
                }).catch((error: any) => {
                    console.error("Erro ao executar o reCAPTCHA:", error);
                     toast({
                        variant: "destructive",
                        title: "Erro de Verificação",
                        description: "Não foi possível verificar o reCAPTCHA. Verifique sua conexão e tente novamente.",
                    });
                });
            });
        });
    };
    
    const handleCityChange = (city: string) => {
        setSelectedCity(city);
        setSelectedUnit('');
    }

    const nextStep = () => {
        let isValid = true;
        let errors: any = {};
        if (step === 1) {
            if (!name) { 
                isValid = false;
                errors.name = ["Nome é obrigatório."];
            }
            if (!phone.match(/^\(\d{2}\) \d{4,5}-\d{4}$/)) {
                 isValid = false;
                errors.phone = ["Número de WhatsApp inválido."];
            }
        } else if (step === 2) {
             if (!selectedCity) {
                isValid = false;
                errors.city = ["Cidade é obrigatória."];
             }
             if (!selectedUnit) {
                isValid = false;
                errors.unit = ["Unidade é obrigatória."];
             }
        }
        
        if (isValid) {
            setState({ success: false, errors: null }); // Clear previous errors
            setStep((s) => s + 1)
        } else {
            setState({ success: false, errors });
             toast({
                variant: "destructive",
                title: "Campos obrigatórios",
                description: "Por favor, preencha os campos corretamente para continuar.",
            });
        }
    };

    const prevStep = () => setStep((s) => s - 1);

    return (
        <section id="agendamento-rapido" className="pb-16 md:pb-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-card text-card-foreground p-8 md:p-12 rounded-xl shadow-2xl border max-w-5xl mx-auto">
                    <h3 className="text-2xl font-bold mb-1 font-headline text-foreground">Agende sua avaliação</h3>
                    <p className="text-muted-foreground mb-8">É rápido, fácil e o primeiro passo para um novo sorriso.</p>
                    
                     <div className="space-y-6">
                        
                        {step === 1 && (
                            <div className="space-y-4 animate-in fade-in">
                                <Label className="text-sm font-medium block">Seus Contatos</Label>
                                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 items-end">
                                  <div className="space-y-2">
                                      <Label htmlFor="quick-name" className="flex items-center gap-2 text-sm font-medium"><User size={16}/> Nome</Label>
                                      <Input id="quick-name" name="name" placeholder="Seu nome completo" value={name} onChange={(e) => setName(e.target.value)} />
                                      {state.errors?.name && <p className="text-xs text-destructive pt-1">{state.errors.name[0]}</p>}
                                  </div>
                                  <div className="space-y-2">
                                      <Label htmlFor="quick-phone" className="flex items-center gap-2 text-sm font-medium"><WhatsappIcon className="w-4 h-4"/> WhatsApp</Label>
                                      <Input id="quick-phone" name="phone" placeholder="(XX) XXXXX-XXXX" value={phone} onChange={handlePhoneChange} maxLength={15} />
                                      {state.errors?.phone && <p className="text-xs text-destructive pt-1">{state.errors.phone[0]}</p>}
                                  </div>
                                   <Button type="button" onClick={nextStep} size="lg" className="w-full md:w-auto">
                                        Próximo <ArrowRight className="ml-2 h-4 w-4"/>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                             <div className="space-y-4 animate-in fade-in">
                                <Label className="text-sm font-medium block">Onde nos encontrar</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="quick-city" className="flex items-center gap-2 text-sm font-medium"><MapPin size={16}/> Cidade</Label>
                                        <Select name="city" value={selectedCity} onValueChange={handleCityChange}>
                                            <SelectTrigger id="quick-city">
                                                <SelectValue placeholder="Selecione a cidade" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Object.keys(unitsData).map(city => (
                                                    <SelectItem key={city} value={city}>{city}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {state.errors?.city && <p className="text-xs text-destructive pt-1">{state.errors.city[0]}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="quick-unit" className="flex items-center gap-2 text-sm font-medium"><MapPin size={16}/> Unidade</Label>
                                        <Select name="unit" value={selectedUnit} onValueChange={setSelectedUnit} disabled={!selectedCity}>
                                            <SelectTrigger id="quick-unit">
                                                <SelectValue placeholder="Selecione a unidade" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {availableUnits.map(unit => (
                                                    <SelectItem key={unit.address} value={unit.address}>{unit.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {state.errors?.unit && <p className="text-xs text-destructive pt-1">{state.errors.unit[0]}</p>}
                                    </div>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <Button type="button" variant="outline" onClick={prevStep}>
                                        Voltar
                                    </Button>
                                    <Button type="button" onClick={nextStep}>
                                        Próximo <ArrowRight className="ml-2 h-4 w-4"/>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                             <div className="space-y-4 animate-in fade-in">
                                <Label className="text-sm font-medium block">Detalhes do Agendamento</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                        <Label className="flex items-center gap-2 text-sm font-medium"><CalendarDays size={16}/> Data de Preferência</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal",
                                                    !date && "text-muted-foreground"
                                                )}
                                                >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {date ? format(date, "PPP", { locale: ptBR }) : <span>Escolha uma data (opcional)</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0">
                                                <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={setDate}
                                                initialFocus
                                                locale={ptBR}
                                                disabled={(day) => day.getDay() === 0 || day < new Date(new Date().setDate(new Date().getDate() - 1)) || isHoliday(day)}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {state.errors?.date && <p className="text-xs text-destructive pt-1">{state.errors.date[0]}</p>}
                                    </div>
                                    
                                    <div className="space-y-2">
                                    <Label htmlFor="quick-time" className="flex items-center gap-2 text-sm font-medium"><Clock size={16}/> Horário de Preferência</Label>
                                    <Select name="time" value={selectedTime} onValueChange={setSelectedTime}>
                                        <SelectTrigger id="quick-time">
                                            <SelectValue placeholder="Selecione" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="manha">Manhã</SelectItem>
                                            <SelectItem value="tarde">Tarde</SelectItem>
                                            <SelectItem value="qualquer">Qualquer Horário</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {state.errors?.time && <p className="text-xs text-destructive pt-1">{state.errors.time[0]}</p>}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="quick-treatment" className="flex items-center gap-2 text-sm font-medium"><ToothIcon className="w-4 h-4"/> Tratamento de Interesse</Label>
                                    <Select name="treatment" value={selectedTreatment} onValueChange={setSelectedTreatment}>
                                    <SelectTrigger id="quick-treatment">
                                        <SelectValue placeholder="Selecione um tratamento" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {services.map(service => (
                                            <SelectItem key={service.title} value={service.title}>{service.title}</SelectItem>
                                        ))}
                                        <SelectItem value="outros">Outro / Avaliação</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    {state.errors?.treatment && <p className="text-xs text-destructive pt-1">{state.errors.treatment[0]}</p>}
                                </div>
                                 <div className="flex justify-between pt-4 gap-2">
                                     <Button type="button" variant="outline" onClick={prevStep}>
                                            Voltar
                                     </Button>
                                     <Button 
                                        type="button" 
                                        onClick={handleSubmit} 
                                        disabled={isPending}
                                        size="lg"
                                        className="w-full md:w-auto"
                                    >
                                      {isPending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                                      Agendar Agora
                                    </Button>
                                 </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

    