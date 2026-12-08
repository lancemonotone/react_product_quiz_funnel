import { createContext, useContext } from 'react';
import type { ChoiceProps, ScoresProps } from '../types';

type QuizState = {
  pageId: number;
  direction: '' | 'left' | 'right';
  selectedChoices: ReadonlySet<ChoiceProps>;
  scores: ScoresProps;
  canGoBack: boolean;
  canAdvance: boolean;
  selectChoice: (choice: ChoiceProps) => void;
  goNext: () => void;
  goBack: () => void;
  restart: () => void;
};

export const QuizContext = createContext<QuizState | undefined>(undefined);

export default function useQuiz() {
  const quiz = useContext(QuizContext);
  if (!quiz) throw new Error('QuizProvider is required');
  return quiz;
}
