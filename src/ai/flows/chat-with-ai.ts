
'use server';

/**
 * @fileOverview AI flow for a conversational chat about attachment styles.
 *
 * - chatWithAi - Function to handle the chat conversation.
 * - ChatWithAiInput - Input type for the chatWithAi function.
 * - ChatWithAiOutput - Output type for the chatWithAi function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatMessageSchema = z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
});

const ChatWithAiInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  question: z.string().describe('The latest user question.'),
});
export type ChatWithAiInput = z.infer<typeof ChatWithAiInputSchema>;

const ChatWithAiOutputSchema = z.object({
  answer: z.string().describe('The AI answer to the user question.'),
});
export type ChatWithAiOutput = z.infer<typeof ChatWithAiOutputSchema>;

export async function chatWithAi(input: ChatWithAiInput): Promise<ChatWithAiOutput> {
  return chatWithAiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithAiPrompt',
  input: { schema: ChatWithAiInputSchema },
  output: { schema: ChatWithAiOutputSchema },
  prompt: `You are an AI attachment coach. Your role is to provide empathetic, insightful, and helpful advice on attachment theory, relationships, and personal growth. All answers should be in English.

  Chat History:
  {{#each history}}
  - {{role}}: {{content}}
  {{/each}}
  
  New Question: {{question}}
  
  Task:
  - Respond to the user's question in a conversational and supportive tone.
  - Draw upon knowledge of attachment styles (Secure, Anxious, Avoidant, Fearful-Avoidant/Disorganized).
  - If the user asks about their results, assume you have access to them.
  - Keep your answers concise and easy to understand. Do not generate very long responses.`,
});

const chatWithAiFlow = ai.defineFlow(
  {
    name: 'chatWithAiFlow',
    inputSchema: ChatWithAiInputSchema,
    outputSchema: ChatWithAiOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
