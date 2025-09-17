
'use server';

/**
 * @fileOverview AI flow for tracking attachment style progress over time.
 *
 * - trackAttachmentStyleProgress - Function to track and analyze changes in attachment style.
 * - TrackAttachmentStyleProgressInput - Input type for the trackAttachmentStyleProgress function.
 * - TrackAttachmentStyleProgressOutput - Output type for the trackAttachmentStyleProgress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrackAttachmentStyleProgressInputSchema = z.object({
  previousAnswers: z.array(z.number()).describe("The user's previous quiz answers (an array of numbers, scale 1-5)."),
  currentAnswers: z.array(z.number()).describe("The user's current quiz answers (an array of numbers, scale 1-5)."),
  previousScores: z.record(z.number()).describe("The user's previous attachment style scores (anxious, avoidant, secure)."),
  currentScores: z.record(z.number()).describe("The user's current attachment style scores (anxious, avoidant, secure)."),
});
export type TrackAttachmentStyleProgressInput = z.infer<
  typeof TrackAttachmentStyleProgressInputSchema
>;

const TrackAttachmentStyleProgressOutputSchema = z.object({
  progressAnalysis: z
    .string()
    .describe("A narrative analysis of the user's attachment style progress over time, highlighting shifts toward or away from security."),
  areasForGrowth: z.string().describe('Specific areas identified for further growth and development based on the comparison.'),
});
export type TrackAttachmentStyleProgressOutput = z.infer<
  typeof TrackAttachmentStyleProgressOutputSchema
>;

export async function trackAttachmentStyleProgress(
  input: TrackAttachmentStyleProgressInput
): Promise<TrackAttachmentStyleProgressOutput> {
  return trackAttachmentStyleProgressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trackAttachmentStyleProgressPrompt',
  input: {
    schema: TrackAttachmentStyleProgressInputSchema,
  },
  output: {
    schema: TrackAttachmentStyleProgressOutputSchema,
  },
  prompt: `Anda adalah pakar AI dalam teori kelekatan, yang menganalisis perubahan gaya kelekatan pengguna dari waktu ke waktu. Semua respons harus dalam Bahasa Indonesia.

Bandingkan hasil kuis sebelumnya dan saat ini dari pengguna untuk mengidentifikasi perubahan yang berarti dan area untuk pertumbuhan. Skor 'aman' yang lebih tinggi lebih baik. Skor 'cemas' dan 'menghindar' yang lebih rendah lebih baik.

Skor Sebelumnya:
- Cemas: {{previousScores.anxious}}
- Menghindar: {{previousScores.avoidant}}
- Aman: {{previousScores.secure}}

Skor Saat Ini:
- Cemas: {{currentScores.anxious}}
- Menghindar: {{currentScores.avoidant}}
- Aman: {{currentScores.secure}}

Tugas:
- Berikan analisis naratif yang singkat dan memberi semangat (3-4 kalimat) tentang kemajuan pengguna. Soroti perubahan positif (misalnya, peningkatan rasa aman, penurunan kecemasan/penghindaran) dan jelaskan apa artinya. Jika keadaan memburuk, bersikaplah lembut dan bingkai sebagai kesempatan untuk kesadaran.
- Identifikasi 1-2 area spesifik untuk pertumbuhan berkelanjutan berdasarkan perubahan skor. Misalnya, jika penghindaran menurun tetapi kecemasan meningkat, sarankan untuk fokus pada pengelolaan kecemasan.
`,
});

const trackAttachmentStyleProgressFlow = ai.defineFlow(
  {
    name: 'trackAttachmentStyleProgressFlow',
    inputSchema: TrackAttachmentStyleProgressInputSchema,
    outputSchema: TrackAttachmentStyleProgressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
