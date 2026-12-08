import { QuizProvider } from './contexts/QuizContext';
import styles from './assets/scss/App.module.scss';
import Page from './components/Page';

export default function App() {
  return (
    <QuizProvider>
      <button type="button" className={`popup-toggle ${styles.closeButton}`} data-target="product-quiz-popup">
        Exit
      </button>
      <div className={styles.app}>
        <Page/>
      </div>
    </QuizProvider>
  );
}
