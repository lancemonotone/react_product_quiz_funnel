import { html } from '../data/html';
import useQuiz from '../contexts/useQuiz';
import styles from '../assets/scss/Html.module.scss';

export default function HTML() {
  const { selectedChoices, pageId } = useQuiz();
  const match = html.find(item => item.id_page === pageId && [...selectedChoices].some(choice =>
    choice.id_page === item.id_question && choice.id_choice === item.id_choice));

  if (!match) return <p tabIndex={-1} data-quiz-focus>No matching HTML content found</p>;

  // Follow-up copy is authored locally in src/data/html.tsx.
  return <div className={styles.html} tabIndex={-1} data-quiz-focus dangerouslySetInnerHTML={{ __html: match.content }}/>;
}
