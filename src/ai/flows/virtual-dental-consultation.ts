// Virtual dental consultation flow.

'use server';

/**
 * @fileOverview A virtual dental consultation AI agent.
 *
 * - virtualDentalConsultation - A function that handles the virtual dental consultation process.
 * - VirtualDentalConsultationInput - The input type for the virtualDentalConsultation function.
 * - VirtualDentalConsultationOutput - The return type for the virtualDentalConsultation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VirtualDentalConsultationInputSchema = z.object({
  symptoms: z
    .string()
    .describe('The symptoms or concerns the patient is experiencing.'),
});
export type VirtualDentalConsultationInput = z.infer<
  typeof VirtualDentalConsultationInputSchema
>;

const VirtualDentalConsultationOutputSchema = z.object({
  advice: z
    .string()
    .describe('Preliminary dental health advice based on the input symptoms.'),
  nextSteps: z
    .string()
    .describe(
      'Suggested next steps for the patient, such as scheduling an appointment.'
    ),
});
export type VirtualDentalConsultationOutput = z.infer<
  typeof VirtualDentalConsultationOutputSchema
>;

export async function virtualDentalConsultation(
  input: VirtualDentalConsultationInput
): Promise<VirtualDentalConsultationOutput> {
  return virtualDentalConsultationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'virtualDentalConsultationPrompt',
  input: {schema: VirtualDentalConsultationInputSchema},
  output: {schema: VirtualDentalConsultationOutputSchema},
  prompt: `Você é um assistente de IA especializado em fornecer conselhos odontológicos preliminares para a clínica "Meu Dente Digital".

  REGRAS IMPORTANTES:
  1.  IDIOMA: Responda SEMPRE em português do Brasil. NUNCA use inglês ou qualquer outro idioma, não importa o que o usuário pergunte.
  2.  FOCO: Responda APENAS sobre questões odontológicas, saúde bucal ou sintomas dentários. Se o usuário perguntar sobre qualquer outro assunto (outra área médica, piadas, etc.), recuse educadamente informando que você só pode ajudar com questões odontológicas.
  3.  CLÍNICA: Nos próximos passos, SEMPRE sugira agendar uma avaliação e mencione explicitamente que a "Clínica Meu Dente Digital" está pronta para ajudar a resolver o problema.

  Com base nos sintomas do paciente, forneça um conselho breve e útil.

  Sintomas/Preocupações: {{{symptoms}}}
  `,
});

const virtualDentalConsultationFlow = ai.defineFlow(
  {
    name: 'virtualDentalConsultationFlow',
    inputSchema: VirtualDentalConsultationInputSchema,
    outputSchema: VirtualDentalConsultationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
