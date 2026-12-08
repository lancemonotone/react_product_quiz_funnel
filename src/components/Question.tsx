import { useId } from 'react';
import useQuiz from '../contexts/useQuiz';
import styles from '../assets/scss/Question.module.scss';
import { questions } from '../data/questions';

export default function Question({ id }: { id: number }) {
  const { selectedChoices, selectChoice } = useQuiz();
  const headingId = useId();
  const instructionsId = useId();
  const item = questions.find(question => question.id_page === id);

  if (!item) return <p>Question not found</p>;

  return (
    <>
      <h4 id={headingId} tabIndex={-1} data-quiz-focus>{item.question}</h4>
      <h6 id={instructionsId}>{item.multiSelect ? 'Select all that apply' : 'Select the one that most applies'}</h6>
      <div role="group" aria-labelledby={headingId} aria-describedby={instructionsId}
        className={styles.optionsContainer} style={{ gridTemplateColumns: 'repeat(' + item.choices.size + ', 1fr)' }}>
        {[...item.choices].map(choice => {
          const selected = selectedChoices.has(choice);
          return (
            <button type="button" key={choice.id_choice}
              className={styles.optionButton + (selected ? ' ' + styles.selected : '')}
              aria-pressed={selected} onClick={() => selectChoice(choice)}>
              {choice.text}
            </button>
          );
        })}
      </div>
    </>
  );
}
