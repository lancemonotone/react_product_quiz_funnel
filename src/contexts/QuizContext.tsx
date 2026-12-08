import { useState, type PropsWithChildren } from 'react';
import { pages } from '../data/pages';
import { questions } from '../data/questions';
import { getNextPage, getReachableChoices, getScores } from '../quiz';
import type { ChoiceProps } from '../types';
import { QuizContext } from './useQuiz';

const pageIds = pages.map(page => page.id_page);
const initialState = {
  selectedChoices: new Set<ChoiceProps>(),
  history: [pageIds[0]],
  direction: '' as '' | 'left' | 'right',
};

export function QuizProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState(initialState);
  const pageId = state.history[state.history.length - 1];
  const question = questions.find(item => item.id_page === pageId);
  const hasAnswer = [...state.selectedChoices].some(choice => choice.id_page === pageId);
  const canAdvance = (!question || hasAnswer) && getNextPage(pageIds, pageId, state.selectedChoices) !== undefined;

  function selectChoice(choice: ChoiceProps) {
    setState(current => {
      const currentPage = current.history[current.history.length - 1];
      const question = questions.find(item => item.id_page === currentPage);
      if (!question?.choices.has(choice)) return current;

      const selectedChoices = new Set(current.selectedChoices);
      if (selectedChoices.has(choice)) {
        selectedChoices.delete(choice);
      } else {
        if (!question.multiSelect) {
          for (const selected of selectedChoices) {
            if (selected.id_page === currentPage) selectedChoices.delete(selected);
          }
        }
        selectedChoices.add(choice);
      }

      return { ...current, selectedChoices: getReachableChoices(pageIds, selectedChoices) };
    });
  }

  function goNext() {
    setState(current => {
      const currentPage = current.history[current.history.length - 1];
      const isQuestion = questions.some(item => item.id_page === currentPage);
      if (isQuestion && ![...current.selectedChoices].some(choice => choice.id_page === currentPage)) return current;

      const nextPage = getNextPage(pageIds, currentPage, current.selectedChoices);
      if (nextPage === undefined) return current;
      return { ...current, history: [...current.history, nextPage], direction: 'right' };
    });
  }

  function goBack() {
    setState(current => current.history.length > 1
      ? { ...current, history: current.history.slice(0, -1), direction: 'left' }
      : current);
  }

  return (
    <QuizContext.Provider value={{
      pageId,
      direction: state.direction,
      selectedChoices: state.selectedChoices,
      scores: getScores(state.selectedChoices),
      canGoBack: state.history.length > 1,
      canAdvance,
      selectChoice,
      goNext,
      goBack,
      restart: () => setState({ ...initialState, direction: 'left' }),
    }}>
      {children}
    </QuizContext.Provider>
  );
}
