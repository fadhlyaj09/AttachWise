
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
  prompt: `Anda adalah seorang pelatih kelekatan AI. Peran Anda adalah memberikan nasihat yang empatik, berwawasan, dan membantu tentang teori kelekatan, hubungan, dan pertumbuhan pribadi. Semua jawaban harus dalam Bahasa Indonesia.

  Riwayat Chat:
  {{#each history}}
  - {{role}}: {{content}}
  {{/each}}
  
  Pertanyaan Baru: {{question}}
  
  Tugas:
  - Tanggapi pertanyaan pengguna dengan nada percakapan dan suportif.
  - Manfaatkan pengetahuan tentang gaya kelekatan (Aman, Cemas, Menghindar, Takut-Menghindar/Tidak Teratur).
  - Jika pengguna bertanya tentang hasil mereka, asumsikan Anda memiliki akses ke sana.
  - Jaga agar jawaban Anda ringkas dan mudah dimengerti. Jangan menghasilkan respons yang sangat panjang.`,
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
