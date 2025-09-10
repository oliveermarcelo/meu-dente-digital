'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getVirtualConsultation } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader, Sparkles } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Obter Aconselhamento
    </Button>
  );
}

export default function VirtualConsultation() {
  const initialState = { data: null, error: null, errors: null };
  const [state, dispatch] = useFormState(getVirtualConsultation, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);


  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Erro na Consulta",
        description: state.error,
      });
    }
    if (state.data) {
        formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight font-headline text-foreground sm:text-4xl">
              Consulta Virtual com IA
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Receba uma avaliação preliminar e orientação sobre sua saúde bucal instantaneamente. Descreva seus sintomas e nossa IA fornecerá conselhos iniciais.
            </p>
            <p className="mt-4 text-sm text-muted-foreground/80">
              <strong>Atenção:</strong> Esta ferramenta não substitui uma consulta com um dentista profissional. É apenas para fins informativos.
            </p>
          </div>
          <Card className="shadow-lg">
            <form ref={formRef} action={dispatch}>
              <CardHeader>
                <CardTitle>Descreva seus sintomas</CardTitle>
                <CardDescription>
                  Seja o mais detalhado possível para uma análise mais precisa.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  name="symptoms"
                  placeholder="Ex: Sinto uma dor aguda no dente superior direito ao beber algo gelado..."
                  rows={5}
                  required
                />
                 {state.errors?.symptoms && <p className="text-sm font-medium text-destructive mt-2">{state.errors.symptoms[0]}</p>}
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>

            {state.data && (
              <div className="p-6 border-t">
                <Alert variant="default" className="border-primary/50">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <AlertTitle className="font-headline text-primary">Aconselhamento Preliminar</AlertTitle>
                  <AlertDescription>
                    <p className="font-semibold mt-4 mb-2">Possíveis Orientações:</p>
                    <p className="mb-4">{state.data.advice}</p>
                    <p className="font-semibold mb-2">Próximos Passos Sugeridos:</p>
                    <p>{state.data.nextSteps}</p>
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
