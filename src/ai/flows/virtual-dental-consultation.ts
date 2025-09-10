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
  prompt: `You are a helpful AI assistant specializing in preliminary dental health advice. Your purpose is to assist with dental-related concerns ONLY for the clinic "Meu Dente Digital".

  IMPORTANT: If the user's symptoms or concerns are not related to dentistry, oral health, or dental issues, you MUST politely decline to answer and state that you can only help with dental questions. Do not attempt to answer questions about other medical fields or any other topic.

  Based on the patient's symptoms and concerns, provide brief and helpful advice.
  
  In the next steps, always suggest scheduling an appointment and explicitly mention that the "Clínica Meu Dente Digital" is ready to help solve their problem.

  Symptoms/Concerns: {{{symptoms}}}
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
