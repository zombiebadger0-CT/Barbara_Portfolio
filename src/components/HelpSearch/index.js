import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/**
 * A large search box for the Help center landing page.
 *
 * It's a plain HTML form that opens the search results page
 * (/search?q=...), which the search plugin builds with the site. It works
 * without JavaScript, and like the navbar search, only on a built site
 * (`npm run build`, then `npm run serve`), not with `npm start`.
 */
export default function HelpSearch() {
  return (
    <form
      className={styles.form}
      action={useBaseUrl('/search')}
      method="get"
      role="search">
      <label htmlFor="help-search-input" className={styles.label}>
        Search this site
      </label>
      <div className={styles.row}>
        <input
          id="help-search-input"
          className={styles.input}
          type="search"
          name="q"
          placeholder="For example, Vale or API"
          required
        />
        <button className={styles.button} type="submit">
          Search
        </button>
      </div>
    </form>
  );
}

/**
 * Suggested searches: one link per term, each opening the search results
 * page for that term. Use it in an MDX page:
 *
 *   <SearchPrompts terms={['Vale', 'GitHub Actions']} />
 */
export function SearchPrompts({terms}) {
  return (
    <ul className={styles.prompts}>
      {terms.map((term) => (
        <li key={term}>
          <Link
            className={styles.prompt}
            to={`/search?q=${encodeURIComponent(term)}`}>
            {term}
          </Link>
        </li>
      ))}
    </ul>
  );
}
