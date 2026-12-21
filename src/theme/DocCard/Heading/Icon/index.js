import React from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import CardIcon from '@site/src/components/CardIcon';

import styles from './styles.module.css';

/**
 * Card icon on section landing pages (Portfolio, CV and Recommendations).
 *
 * Replaces the Docusaurus default emoji (a page or a file box) with a Lucide
 * icon. Each page chooses its icon in its frontmatter; see
 * src/components/CardIcon for how.
 */
export default function DocCardHeadingIcon({item}) {
  return (
    <CardIcon
      name={item.customProps?.icon}
      fallback={item.type === 'category' ? 'folder' : 'file-text'}
      className={clsx(ThemeClassNames.docs.docCard.icon, styles.icon)}
    />
  );
}
