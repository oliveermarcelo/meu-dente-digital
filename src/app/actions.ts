'use server';

import { virtualDentalConsultation } from '@/ai/flows/virtual-dental-consultation';
import { answerQuestion } from '@/ai/flows/ai-powered-faq';
import { z } from 'zod';

const consultationSchema = z.object({
  symptoms: z
    .string()
    .min(10, 'Por favor, descreva seus sintomas com mais detalhes.'),
});

type ConsultationState = {
  data?: { advice: string; nextSteps: string; } | null;
  error?: string | null;
  errors?: { symptoms?: string[] } | null;
};

export async function getVirtualConsultation(
  prevState: ConsultationState,
  formData: FormData
): Promise<ConsultationState> {
  const validatedFields = consultationSchema.safeParse({
    symptoms: formData.get('symptoms'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await virtualDentalConsultation({
      symptoms: validatedFields.data.symptoms,
    });
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: 'Ocorreu um erro ao processar sua consulta. Tente novamente.' };
  }
}

const faqSchema = z.object({
  question: z.string().min(3, 'Sua pergunta é muito curta.'),
});

type FaqState = {
    data?: { answer: string; } | null;
    error?: string | null;
    errors?: { question?: string[] } | null;
};


export async function getFaqAnswer(prevState: FaqState, formData: FormData) : Promise<FaqState> {
  const validatedFields = faqSchema.safeParse({
    question: formData.get('question'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await answerQuestion({ question: validatedFields.data.question });
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: 'Não foi possível encontrar uma resposta. Tente reformular sua pergunta.' };
  }
}

const appointmentSchema = z.object({
  name: z.string().min(2, 'Nome é obrigatório.'),
  phone: z.string().min(10, 'Número de WhatsApp inválido.'),
  city: z.string().min(1, 'Cidade é obrigatória.'),
  unit: z.string().min(1, 'Unidade é obrigatória.'),
  date: z.string().min(1, 'Data é obrigatória.'),
  time: z.string().min(1, 'Horário é obrigatório.'),
  treatment: z.string().min(1, 'Selecione um tratamento.'),
});

type AppointmentState = {
    success: boolean;
    message?: string | null;
    errors?: {
        name?: string[];
        phone?: string[];
        city?: string[];
        unit?: string[];
        date?: string[];
        time?: string[];
        treatment?: string[];
    } | null;
}

async function verifyRecaptcha(token: string) {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
        console.error("RECAPTCHA_SECRET_KEY is not set");
        return false;
    }

    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;
    
    try {
        const response = await fetch(verificationUrl, {
            method: 'POST',
        });
        const data = await response.json();
        return data.success;
    } catch (error) {
        console.error("Recaptcha verification failed:", error);
        return false;
    }
}


export async function scheduleAppointment(prevState: AppointmentState, formData: FormData): Promise<AppointmentState> {

  const recaptchaToken = formData.get('g-recaptcha-response') as string;
    if (!recaptchaToken) {
        return { success: false, message: 'Verificação reCAPTCHA falhou. Tente novamente.' };
    }

    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) {
        return { success: false, message: 'Verificação reCAPTCHA inválida.' };
    }


  const validatedFields = appointmentSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    city: formData.get('city'),
    unit: formData.get('unit'),
    date: formData.get('date'),
    time: formData.get('time'),
    treatment: formData.get('treatment'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Por favor, corrija os erros no formulário.',
    };
  }

  // Here you would integrate with n8n or another service
  console.log('New Appointment:', validatedFields.data);

  return { success: true, message: 'Agendamento solicitado com sucesso! Entraremos em contato em breve.' };
}
