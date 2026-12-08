import { questions } from './data/questions';
import type { ChoiceProps, ScoresProps } from './types';

export function getNextPage(pageIds: number[], pageId: number, selectedChoices: ReadonlySet<ChoiceProps>) {
  const question = questions.find(item => item.id_page === pageId);
  const branch = question && [...question.choices].find(choice =>
    selectedChoices.has(choice) && choice.next_page !== undefined);
  return branch?.next_page ?? question?.default_next_page ?? pageIds[pageIds.indexOf(pageId) + 1];
}

export function getReachableChoices(pageIds: number[], selectedChoices: ReadonlySet<ChoiceProps>) {
  const reachable = new Set<number>();
  let pageId: number | undefined = pageIds[0];
  while (pageId !== undefined && !reachable.has(pageId)) {
    reachable.add(pageId);
    pageId = getNextPage(pageIds, pageId, selectedChoices);
  }
  return new Set([...selectedChoices].filter(choice => reachable.has(choice.id_page)));
}

export function getScores(selectedChoices: ReadonlySet<ChoiceProps>): ScoresProps {
  const scores = { budget: 0, highVolume: 0, specialty: 0 };
  for (const { weights: [budget, highVolume, specialty] } of selectedChoices) {
    scores.budget += budget;
    scores.highVolume += highVolume;
    scores.specialty += specialty;
  }
  return scores;
}

export function getRecommendation(scores: ScoresProps) {
  // Keep the first category on ties: Budget, High Volume, then Specialty.
  const priority = ['budget', 'highVolume', 'specialty'] as const;
  return priority.reduce((best, category) => scores[category] > scores[best] ? category : best);
}
