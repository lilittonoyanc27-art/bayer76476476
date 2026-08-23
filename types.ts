export type TenseType = 'perfecto' | 'indefinido' | 'imperfecto';

export interface Exercise {
  id: number;
  question: string; // e.g. "Hoy Lucía ______ mucho español. (estudiar)"
  translationArm: string; // "Այսօր Լուսիան շատ իսպաներեն է սովորել։"
  verbPrompt: string; // "(estudiar)"
  tense: TenseType;
  triggerKeyword: string; // "Hoy", "Ayer", "Cuando era niño", etc.
  options: string[]; // ["estudió", "estudiaba", "ha estudiado", "estudia"]
  correctOptionIndex: number; // 2
  explanation: {
    arm: string;
    es: string;
    ru: string;
  };
}

export interface WheelSector {
  id: string;
  label: string;
  type: 'points' | 'double' | 'plus' | 'prize' | 'chance';
  value: number;
  color: string;
  textColor: string;
  description: string;
}

export interface GameState {
  hiddenWord: string; // "APROXIMADAMENTE"
  revealedLetters: string[]; // e.g. ['A', 'M']
  guessedLetters: string[]; // all tried letters
  score: number;
  currentSector: WheelSector | null;
  isSpinning: boolean;
  canGuessLetter: boolean;
  freeLetterActive: boolean;
  wordGuessed: boolean;
  solvedExercisesCount: number;
  correctAnswers: number;
  streak: number;
}
