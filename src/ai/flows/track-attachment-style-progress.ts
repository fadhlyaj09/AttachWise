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
  previousAnswers: z.array(z.number()).describe('The user\'s previous quiz answers (an array of numbers).'),
  currentAnswers: z.array(z.number()).describe('The user\'s current quiz answers (an array of numbers).'),
  previousScores: z.record(z.number()).describe('The user\'s previous attachment style scores.'),
  currentScores: z.record(z.number()).describe('The user\'s current attachment style scores.'),
});
export type TrackAttachmentStyleProgressInput = z.infer<
  typeof TrackAttachmentStyleProgressInputSchema
>;

const TrackAttachmentStyleProgressOutputSchema = z.object({
  progressAnalysis: z
    .string()
    .describe('A narrative analysis of the user\'s attachment style progress over time.'),
  areasForGrowth: z.string().describe('Specific areas identified for further growth and development.'),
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
  prompt: `You are an AI expert in attachment theory, analyzing changes in a user's attachment style over time.

Analyze the user's previous and current quiz answers and scores to identify meaningful changes and areas for growth.

Previous Answers: {{{previousAnswers}}}
Current Answers: {{{currentAnswers}}}
Previous Scores: {{{previousScores}}}
Current Scores: {{{currentScores}}}

Task:
- Provide a concise narrative analysis (3-4 sentences) of the user's attachment style progress, highlighting any significant changes.
- Identify 2-3 specific areas where the user can focus their efforts for further growth and development.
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
