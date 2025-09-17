
'use server';

/**
 * @fileOverview Analyzes attachment style based on quiz answers using AI.
 *
 * - analyzeAttachmentStyle - A function that handles the attachment style analysis process.
 * - AnalyzeAttachmentStyleInput - The input type for the analyzeAttachmentStyle function.
 * - AnalyzeAttachmentStyleOutput - The return type for the analyzeAttachmentStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAttachmentStyleInputSchema = z.object({
  answers: z
    .record(z.number())
    .describe('A map of question IDs to the user provided answers (1-5 scale)'),
  scores: z
    .object({
      anxious: z.number().describe('The anxious score.'),
      avoidant: z.number().describe('The avoidant score.'),
      secure: z.number().describe('The secure score.'),
    })
    .describe('The precalculated attachment style scores.'),
});
export type AnalyzeAttachmentStyleInput = z.infer<
  typeof AnalyzeAttachmentStyleInputSchema
>;

const AnalyzeAttachmentStyleOutputSchema = z.object({
  dominantStyle: z.string().describe('The dominant attachment style.'),
  secondaryStyle: z.string().describe('The secondary attachment style (if any).'),
  analysis: z
    .string()
    .describe('A personalized narrative analysis of the attachment style.'),
  tips: z.array(z.string()).describe('Practical tips for self-improvement.'),
});
export type AnalyzeAttachmentStyleOutput = z.infer<
  typeof AnalyzeAttachmentStyleOutputSchema
>;

export async function analyzeAttachmentStyle(
  input: AnalyzeAttachmentStyleInput
): Promise<AnalyzeAttachmentStyleOutput> {
  return analyzeAttachmentStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAttachmentStylePrompt',
  input: {schema: AnalyzeAttachmentStyleInputSchema},
  output: {schema: AnalyzeAttachmentStyleOutputSchema},
  prompt: `Anda adalah seorang psikolog ahli dalam teori kelekatan. Berdasarkan jawaban kuis dan skor pengguna, berikan analisis dalam Bahasa Indonesia.

Jawaban Pengguna (diterjemahkan):
{% for question, answer in answers %}\n{{question}}: {{answer}}\n{% endfor %}\n\nSkor Gaya Kelekatan:
Cemas (Anxious): {{scores.anxious}}
Menghindar (Avoidant): {{scores.avoidant}}
Aman (Secure): {{scores.secure}}

Tugas:
- Tentukan gaya kelekatan dominan dan sekunder (jika ada). Gaya kelekatan meliputi: Aman (Secure), Cemas (Anxious), Menghindar (Avoidant), Takut/Tidak Teratur (Fearful/Disorganized).
- Buat analisis naratif singkat (3-4 kalimat) yang dipersonalisasi tentang gaya kelekatan pengguna, berikan wawasan mendalam dan contoh kehidupan nyata jika relevan.
- Berikan 2-3 tips praktis dan dapat ditindaklanjuti untuk pengembangan diri, yang disesuaikan dengan gaya kelekatan pengguna.
- Semua output harus dalam Bahasa Indonesia.`,
});

const analyzeAttachmentStyleFlow = ai.defineFlow(
  {
    name: 'analyzeAttachmentStyleFlow',
    inputSchema: AnalyzeAttachmentStyleInputSchema,
    outputSchema: AnalyzeAttachmentStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
