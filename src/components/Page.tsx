import { useEffect, useRef } from 'react';
import { pages } from '../data/pages';
import useQuiz from '../contexts/useQuiz';
import Pagination from './Pagination';
import styles from '../assets/scss/Page.module.scss';

export default function Page() {
  const { pageId, direction, canAdvance, canGoBack, goNext, goBack, restart } = useQuiz();
  const content = useRef<HTMLDivElement>(null);
  const page = pages.find(item => item.id_page === pageId);
  const isResults = page === pages[pages.length - 1];
  const animation = direction === 'right' ? styles.fadeSlideInRight
    : direction === 'left' ? styles.fadeSlideInLeft : '';

  useEffect(() => {
    if (direction) content.current?.querySelector<HTMLElement>('[data-quiz-focus]')?.focus();
  }, [pageId, direction]);

  if (!page) return null;

  return (
    <>
      <Pagination id_page_current={pageId}/>
      <div key={pageId} ref={content} className={styles.content + ' ' + animation}>
        {page.html1 && <p>{page.html1}</p>}
        {page.component(pageId)}
        {page.html2 && <p>{page.html2}</p>}
      </div>
      <nav className={styles.navButtons} aria-label="Quiz navigation">
        {isResults ? (
          <button type="button" onClick={restart}>Go to start</button>
        ) : (
          <>
            <button type="button" onClick={goBack} disabled={!canGoBack}
              className={!canGoBack ? styles.hidden : ''}>
              {'<'} Previous
            </button>
            <button type="button" onClick={goNext} disabled={!canAdvance}
              className={!canAdvance ? styles.hidden : ''}>
              Next {'>'}
            </button>
          </>
        )}
      </nav>
    </>
  );
}
