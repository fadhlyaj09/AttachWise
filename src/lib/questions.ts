
export type Question = {
  id: number;
  text: string;
  category: 'anxious' | 'avoidant' | 'secure';
  reverseScore: boolean;
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'I worry that my partner will stop loving me.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 2,
    text: 'I find it easy to show affection to my partner.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 3,
    text: 'I value independence and self-sufficiency more than being in a relationship.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 4,
    text: 'I need a lot of reassurance that I am loved by my partner.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 5,
    text: 'I am confident my partner will be there for me when I need them.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 6,
    text: 'I feel uncomfortable when my partner gets too emotionally close.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 7,
    text: "I'm afraid that if my partner really got to know me, they wouldn't like me.",
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 8,
    text: "I don't worry about being abandoned.",
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 9,
    text: 'It is important to me to feel that my partner and I can rely on each other.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 10,
    text: 'I prefer not to depend on others or have others depend on me.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 11,
    text: 'My desire for closeness sometimes scares people away.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 12,
    text: "I don't like sharing my private thoughts and feelings with my partner.",
    category: 'avoidant',
    reverseScore: false,
  },
];
