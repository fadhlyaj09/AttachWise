
export type Question = {
  id: number;
  text: string;
  category: 'anxious' | 'avoidant' | 'secure';
  reverseScore: boolean;
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'Saya khawatir pasangan saya akan berhenti mencintai saya.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 2,
    text: 'Saya merasa mudah untuk menunjukkan kasih sayang kepada pasangan saya.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 3,
    text: 'Saya lebih menghargai kemandirian dan kecukupan diri daripada berada dalam suatu hubungan.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 4,
    text: 'Saya butuh banyak kepastian bahwa saya dicintai oleh pasangan saya.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 5,
    text: 'Saya yakin pasangan saya akan ada untuk saya saat saya membutuhkannya.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 6,
    text: 'Saya merasa tidak nyaman ketika pasangan saya menjadi terlalu dekat secara emosional.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 7,
    text: 'Saya takut jika pasangan saya benar-benar mengenal saya, mereka tidak akan menyukai saya.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 8,
    text: 'Saya tidak khawatir akan ditinggalkan.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 9,
    text: 'Penting bagi saya untuk merasa bahwa saya dan pasangan bisa saling mengandalkan.',
    category: 'secure',
    reverseScore: false,
  },
  {
    id: 10,
    text: 'Saya lebih suka tidak bergantung pada orang lain atau membuat orang lain bergantung pada saya.',
    category: 'avoidant',
    reverseScore: false,
  },
  {
    id: 11,
    text: 'Keinginan saya untuk kedekatan terkadang membuat orang menjauh.',
    category: 'anxious',
    reverseScore: false,
  },
  {
    id: 12,
    text: 'Saya tidak suka berbagi pikiran dan perasaan pribadi saya dengan pasangan saya.',
    category: 'avoidant',
    reverseScore: false,
  },
];
