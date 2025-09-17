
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
  prompt: `You are an AI expert in attachment theory, analyzing a user's attachment style changes over time. All responses should be in English.

Compare the user's previous and current quiz results to identify meaningful shifts and areas for growth. Higher 'secure' scores are better. Lower 'anxious' and 'avoidant' scores are better.

Previous Scores:
- Anxious: {{previousScores.anxious}}
- Avoidant: {{previousScores.avoidant}}
- Secure: {{previousScores.secure}}

Current Scores:
- Anxious: {{currentScores.anxious}}
- Avoidant: {{currentScores.avoidant}}
- Secure: {{currentScores.secure}}

Task:
- Provide a brief, encouraging narrative analysis (3-4 sentences) of the user's progress. Highlight positive changes (e.g., increased security, decreased anxiety/avoidance) and explain what they mean. If things have worsened, be gentle and frame it as an opportunity for awareness.
- Identify 1-2 specific areas for continued growth based on the score changes. For example, if avoidance decreased but anxiety increased, suggest focusing on managing anxiety.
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
