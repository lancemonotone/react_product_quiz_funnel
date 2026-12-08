import { pages } from '../data/pages';
import styles from '../assets/scss/Pagination.module.scss';
import type { PaginationProps } from '../types';

const titles = [...new Set(pages.map(page => page.paginationTitle))];

export default function Pagination({ id_page_current }: PaginationProps) {
  const currentTitle = pages.find(page => page.id_page === id_page_current)?.paginationTitle;

  return (
    <div className={styles.pagination}>
      {titles.map(title => (
        <div key={title} aria-current={title === currentTitle ? 'step' : undefined}
          className={styles.pageNumber + (title === currentTitle ? ' ' + styles.active : '')}>
          {title}
        </div>
      ))}
    </div>
  );
}
