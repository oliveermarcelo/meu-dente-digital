
'use server';

import { virtualDentalConsultation } from '@/ai/flows/virtual-dental-consultation';
import { z } from 'zod';

const consultationSchema = z.object({
  symptoms: z
    .string()
    .min(10, 'Por favor, descreva seus sintomas com mais detalhes.'),
});

type ConsultationState = {
  data?: { advice: string; nextSteps:string; } | null;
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

const appointmentSchema = z.object({
  name: z.string().min(2, { message: 'Nome é obrigatório.'}),
  phone: z.string().regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Número de WhatsApp inválido.'),
  city: z.string().min(1, { message: 'Cidade é obrigatória.'}),
  unit: z.string().min(1, { message: 'Unidade é obrigatória.'}),
  date: z.string().min(1, { message: 'Data é obrigatória.'}).optional(),
  time: z.string().min(1, { message: 'Horário é obrigatório.'}),
  treatment: z.string().min(1, { message: 'Selecione um tratamento.'}),
  recaptchaToken: z.string().min(1, { message: 'Verificação reCAPTCHA falhou.'})
});

export type AppointmentData = z.infer<typeof appointmentSchema>;

export type AppointmentState = {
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
        recaptchaToken?: string[];
    } | null;
}

async function verifyRecaptcha(token: string) {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
        console.error("RECAPTCHA_SECRET_KEY is not set");
        return { success: false, message: 'Erro de configuração do servidor.' };
    }

    const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;
    
    try {
        const response = await fetch(verificationUrl, { method: 'POST' });
        if (!response.ok) {
          console.error("Recaptcha verification request failed:", response.status, response.statusText);
          const errorText = await response.text();
          console.error("Response Body:", errorText);
          return { success: false, message: 'Falha ao verificar reCAPTCHA com o serviço do Google.' };
        }
        const data = await response.json();
        if(!data.success) {
            console.error("Recaptcha verification failed with error codes:", data['error-codes']);
        }
        return { success: data.success, message: data.success ? 'reCAPTCHA verificado.' : 'Verificação reCAPTCHA inválida.' };
    } catch (error) {
        console.error("Recaptcha verification failed with error:", error);
        return { success: false, message: 'Erro ao conectar-se ao serviço reCAPTCHA.' };
    }
}


export async function scheduleAppointment(formData: AppointmentData): Promise<AppointmentState> {
  const validatedFields = appointmentSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Por favor, corrija os erros no formulário.',
    };
  }
  
  const recaptchaResult = await verifyRecaptcha(validatedFields.data.recaptchaToken);
    if (!recaptchaResult.success) {
        return { success: false, message: recaptchaResult.message };
    }

  const webhookUrl = process.env.N8N_WHATSAPP_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error('N8N_WHATSAPP_WEBHOOK_URL is not set.');
    return { success: false, message: 'Erro de configuração do servidor. Por favor, contate o suporte.' };
  }

  try {
     const { recaptchaToken, ...dataToSend } = validatedFields.data;
    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
    });

    if (!response.ok) {
        const errorData = await response.text();
        console.error('Failed to send data to n8n:', response.status, errorData);
        return { success: false, message: 'Ocorreu um erro ao enviar seu agendamento. Tente novamente mais tarde.' };
    }
    
    return { success: true, message: 'Agendamento solicitado com sucesso! Entraremos em contato em breve.' };

  } catch(error) {
    console.error('Error sending data to n8n:', error);
    return { success: false, message: 'Não foi possível conectar ao serviço de agendamento. Verifique sua conexão.' };
  }
}

    