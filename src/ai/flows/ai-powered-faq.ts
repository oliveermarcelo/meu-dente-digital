'use server';

/**
 * @fileOverview This file implements the AI-powered FAQ functionality for the dental clinic.
 *
 * It includes:
 * - `answerQuestion`: A function that takes a user's question and returns an answer using dental knowledge and clinic-specific information.
 * - `AnswerQuestionInput`: The input type for the `answerQuestion` function.
 * - `AnswerQuestionOutput`: The output type for the `answerQuestion` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The question to be answered.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const getDentalKnowledge = ai.defineTool({
  name: 'getDentalKnowledge',
  description: 'Retrieves general information about dental topics and procedures.',
  inputSchema: z.object({
    query: z.string().describe('The dental-related query to research.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  // Dummy implementation for dental knowledge retrieval
  return `Dental knowledge for: ${input.query} (This is a placeholder).`;
});

const getClinicInformation = ai.defineTool({
  name: 'getClinicInformation',
  description: 'Retrieves information about the dental clinic, such as services, policies, and contact details.',
  inputSchema: z.object({
    query: z.string().describe('The query related to the clinic information.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  // Dummy implementation for clinic information retrieval
  return `Clinic information for: ${input.query} (This is a placeholder).`;
});

const answerQuestionPrompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  tools: [getDentalKnowledge, getClinicInformation],
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  prompt: `You are a helpful AI assistant providing information to patients of a dental clinic.

  Use the available tools to answer the following question:

  {{question}}

  If the question relates to dental procedures or general dental knowledge, use the 'getDentalKnowledge' tool.
  If the question relates to the clinic's services, policies, or contact details, use the 'getClinicInformation' tool.

  Provide a comprehensive and informative answer, referencing the source of the information where appropriate.`,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await answerQuestionPrompt(input);
    return output!;
  }
);
